#!/usr/bin/env python3
"""Voice lab: makes an experimental copy of Kokoro's fp32 model with prosody controls.

Kokoro predicts, inside its ONNX graph, a duration for every phoneme token, then a pitch curve (F0, in Hz) and an
energy curve (N) for every audio frame. The stock export only lets you set one global `speed`. This script copies
the model and adds four extra inputs that steer those predictions before the decoder turns them into sound:

  dur_scale    float [1, tokens]  multiplies each token's predicted duration (vowel elongation, clipped consonants)
  pitch_scale  float [1, tokens]  multiplies the pitch of each token's frames (accents, rising/falling contours)
  energy_add   float [1, tokens]  adds to the energy curve on each token's frames (projection, punch)
  f0_range     float [1]          widens (>1) or flattens (<1) the pitch curve around its own voiced average

Token-level values are spread onto audio frames with the model's own alignment and lightly smoothed, so a change
doesn't click at phoneme boundaries. With all-ones / zeros / 1 the output is identical to the original model.

Nothing is retrained: these only move the predicted pitch, energy and timing. Timbre comes from the voice (style) vector.

Usage:  pip install onnx   then   python make-prosody-model.py
Reads  hf-cache/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/onnx/model.onnx  (the fp32 model; load fp32 on
the test page once so serve.py downloads it), writes  model_prosody.onnx  next to it (served to the page as
/hf/.../onnx/model_prosody.onnx; the page loads it with dtype "prosody").
"""
import os, sys
try:
    import onnx
    from onnx import helper, TensorProto
except ImportError:
    sys.exit("This needs the onnx package:  pip install onnx")

HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(HERE, "hf-cache", "onnx-community", "Kokoro-82M-v1.0-ONNX", "resolve", "main", "onnx")
SRC = os.path.join(D, "model.onnx")
DST = os.path.join(D, "model_prosody.onnx")

# tensors in the exported graph (names come from the PyTorch export; checked below)
DUR_SUM = "/encoder/predictor/ReduceSum_output_0"   # [1, T] predicted frames per token, before / speed
DUR_DIV = "/encoder/Div"                              # node: DUR_SUM / speed
ALIGN = "/encoder/Cast_4_output_0"                    # [T, F] 0/1: which token each frame belongs to
F0_SQ = "/encoder/Squeeze"                            # node: F0 curve [1, 2F] (Hz)
N_SQ = "/encoder/Squeeze_1"                           # node: energy curve [1, 2F]
CLIP = "/encoder/Clip_output_0"                       # [1, T] whole frames per token, after / speed


def main():
    if not os.path.isfile(SRC):
        sys.exit(f"Not found: {SRC}\nLoad the fp32 model once on the test page so serve.py downloads it.")
    m = onnx.load(SRC)
    g = m.graph
    nodes = {n.name: n for n in g.node}
    outs = {o for n in g.node for o in n.output}
    for need in (DUR_SUM, ALIGN, CLIP):
        if need not in outs:
            sys.exit(f"This model's graph doesn't have {need}; it isn't the export this script knows.")
    for need in (DUR_DIV, F0_SQ, N_SQ):
        if need not in nodes:
            sys.exit(f"This model's graph doesn't have node {need}; it isn't the export this script knows.")
    f0_raw, n_raw = nodes[F0_SQ].output[0], nodes[N_SQ].output[0]
    new = []

    def c(name, vals, dims=None, dt=TensorProto.FLOAT):
        g.initializer.append(helper.make_tensor(name, dt, dims if dims is not None else [len(vals)], vals))
        return name

    def node(op, ins, out, **kw):
        new.append(helper.make_node(op, ins, [out], name="lab/" + out, **kw))
        return out

    for name, shape in (("dur_scale", [1, "tokens"]), ("pitch_scale", [1, "tokens"]), ("energy_add", [1, "tokens"]), ("f0_range", [1])):
        g.input.append(helper.make_tensor_value_info(name, TensorProto.FLOAT, shape))

    # 1) durations: DUR_SUM * dur_scale, then the existing / speed
    scaled = node("Mul", [DUR_SUM, "dur_scale"], "lab_dur")
    nodes[DUR_DIV].input[0] = scaled

    # token values → frame values: [1,T] @ [T,F] → [1,F] → repeat ×2 → [1,2F] → smooth (avg over 7)
    c("lab_ax2", [2], [1], TensorProto.INT64)
    c("lab_shape_flat", [1, -1], [2], TensorProto.INT64)
    c("lab_ax1", [1], [1], TensorProto.INT64)

    def frames(tok, tag):
        f = node("MatMul", [tok, ALIGN], f"lab_{tag}_f")
        u = node("Unsqueeze", [f, "lab_ax2"], f"lab_{tag}_u")
        cc = node("Concat", [u, u], f"lab_{tag}_c", axis=2)
        r = node("Reshape", [cc, "lab_shape_flat"], f"lab_{tag}_r")
        u3 = node("Unsqueeze", [r, "lab_ax1"], f"lab_{tag}_u3")
        p = node("AveragePool", [u3], f"lab_{tag}_p", kernel_shape=[7], pads=[3, 3], count_include_pad=0)
        return node("Squeeze", [p, "lab_ax1"], f"lab_{tag}_fr")

    pmul = frames("pitch_scale", "pitch")
    eadd = frames("energy_add", "energy")

    # 2) pitch: widen/flatten around the voiced mean, then per-token multiply
    c("lab_vthr", [40.0], [])
    c("lab_one", [1.0], [])
    mask_b = node("Greater", [f0_raw, "lab_vthr"], "lab_vmask_b")
    mask = node("Cast", [mask_b], "lab_vmask", to=TensorProto.FLOAT)
    s = node("ReduceSum", [node("Mul", [f0_raw, mask], "lab_f0m")], "lab_f0sum", keepdims=1)
    k = node("Max", [node("ReduceSum", [mask], "lab_vcount", keepdims=1), "lab_one"], "lab_vcount1")
    mean = node("Div", [s, k], "lab_f0mean")
    dev = node("Sub", [f0_raw, mean], "lab_f0dev")
    wid = node("Add", [mean, node("Mul", [dev, "f0_range"], "lab_f0dev_r")], "lab_f0wide")
    f0r = node("Where", [mask_b, wid, f0_raw], "lab_f0r")
    f0_new = node("Mul", [f0r, pmul], "lab_f0_out")

    # 3) energy: add per token
    n_new = node("Add", [n_raw, eadd], "lab_n_out")

    # rewire everything that read the original curves
    for n in g.node:
        for i, x in enumerate(n.input):
            if x == f0_raw:
                n.input[i] = f0_new
            elif x == n_raw:
                n.input[i] = n_new
    # insert the new nodes right after the energy Squeeze (all their inputs exist by then; ONNX wants topological order)
    idx = max(list(g.node).index(nodes[F0_SQ]), list(g.node).index(nodes[N_SQ]))
    for j, nn in enumerate(new):
        g.node.insert(idx + 1 + j, nn)
    # the duration Mul must come before /encoder/Div: move Div after it
    div = nodes[DUR_DIV]
    g.node.remove(div)
    mul_i = [i for i, n in enumerate(g.node) if n.name == "lab/lab_dur"][0]
    # lab_dur needs DUR_SUM only, which exists long before F0; move lab_dur up to just after ReduceSum instead
    lab_dur = g.node[mul_i]
    g.node.remove(lab_dur)
    rs = [i for i, n in enumerate(g.node) if DUR_SUM in n.output][0]
    g.node.insert(rs + 1, lab_dur)
    g.node.insert(rs + 2, div)
    # extra outputs, so the lab can draw exactly what the model was told: pitch (Hz) and energy per 12.5 ms
    # (300 samples), and the frames each token got. They cost nothing; the stock page never asks for them.
    for src, name in ((f0_new, "f0_curve"), (n_new, "energy_curve"), (CLIP, "token_frames")):
        g.node.append(helper.make_node("Identity", [src], [name], name="lab/" + name))
        g.output.append(helper.make_tensor_value_info(name, TensorProto.FLOAT, [1, None]))
    onnx.checker.check_model(m)
    onnx.save(m, DST)
    print(f"wrote {DST} ({os.path.getsize(DST) / 1e6:.0f} MB)")


if __name__ == "__main__":
    main()

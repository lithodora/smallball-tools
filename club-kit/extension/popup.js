// The toolbar pop-up for the Club Kit's self-updates (see updater.js).
const $ = (id) => document.getElementById(id);
$("ver").textContent = chrome.runtime.getManifest().version;
// Store edition (Chrome Web Store / Firefox Add-ons, built by scripts/build-store.py): no updater.js and no downloads
// permission. The browser itself keeps it up to date, so the pop-up just says so.
const STORE_ED = !(chrome.runtime.getManifest().permissions || []).includes("downloads");
if (STORE_ED) {
  $("st").textContent = "Up to date: your browser installs new versions by itself.";
  ["go", "auto", "hint", "when", "prob"].forEach((id) => { const el = $(id); if (el) (el.closest("label") || el).style.display = "none"; });
}
function paint() {
  chrome.storage.local.get(["sbxUpdStatus", "sbxUpdChecked", "sbxAutoUpd", "sbxUpdProblem"], (s) => {
    $("st").textContent = s.sbxUpdStatus || "Ready.";
    $("when").textContent = s.sbxUpdChecked ? "Last checked " + new Date(s.sbxUpdChecked).toLocaleString() : "";
    $("auto").checked = s.sbxAutoUpd !== false;
    $("prob").style.display = s.sbxUpdProblem ? "block" : "none";
    $("prob").textContent = s.sbxUpdProblem || "";
  });
}
if (!STORE_ED) paint();
if (!STORE_ED) chrome.runtime.sendMessage({ sbxUpd: "seen" });
if (!STORE_ED) chrome.storage.onChanged.addListener(paint);
$("go").onclick = () => { $("st").textContent = "Checking…"; chrome.runtime.sendMessage({ sbxUpd: "check" }, () => paint()); };
$("auto").onchange = () => chrome.storage.local.set({ sbxAutoUpd: $("auto").checked });

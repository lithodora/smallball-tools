# 🧢 SmallBall Club Kit

A free make-over for play.smallball.com: your clubs, your stars and your records, on every page.
Website with screenshots: **https://slipnsliders.github.io/smallball-tools/club-kit/**

- `extension/` is the browser extension (Chrome, Edge, Brave). `extension/README.txt` has the full feature guide.
- `phone/SmallBall-Club-Kit.user.js` is the phone edition (Safari + Userscripts on iPhone, Firefox + Tampermonkey on Android).
- `ipad/SmallBall-Club-Kit-iPad.user.js` is the iPad edition (Safari + Userscripts).
- The zip, phone and iPad files in `downloads/` are built from these folders by `scripts/build-release.sh`; edit here, not there.

**Download the latest:** [SmallBall-Club-Kit.zip](https://github.com/slipnsliders/smallball-tools/raw/main/downloads/SmallBall-Club-Kit.zip) ·
[phone script](https://github.com/slipnsliders/smallball-tools/raw/main/downloads/SmallBall-Club-Kit.user.js)

`extension/radio.js` is built from the Broadcast Kit's radio booth (`broadcast-kit/tk.js`), so both kits share one radio.
The radio's optional Enhanced voices (Kokoro) live in `extension/kokoro/` (engine frame, worker and vendored kokoro-js / ONNX Runtime Web); `extension/kokoro/README.md` has the design notes. They're Club Kit only for now.

`extension/po3-interceptor.js` and `extension/po3-content.js` are **PlayerOptimizer III by Jon2s**, included with his blessing (his notes: `extension/PlayerOptimizer-III-README.txt`). 🙌

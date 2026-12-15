// SmallBall Home Screen widget for Scriptable (iPhone / iPad).
// Get your own copy from the SB Alerts app: 📱 Home Screen widget → Copy widget script.
// It has your alerts sign-in filled in below. Keep it to yourself, like your sign-in link.
// This small script loads the widget itself from SmallBall.club each time, so updates arrive by themselves.
const ME = { e: "__SBX_EMAIL__", k: "__SBX_KEY__" };
const SAFARI = true;   // open links in Safari, even if Chrome is your default
const CORE = "https://smallball.club/alerts/widget-core.js";
const fm = FileManager.local(), keep = fm.joinPath(fm.documentsDirectory(), "smallball-widget-core.js");
let code = "";
try { const r = new Request(CORE + "?t=" + Math.floor(Date.now() / 6e5)); r.timeoutInterval = 20; code = await r.loadString(); if (!/ListWidget/.test(code)) code = ""; else fm.writeString(keep, code); } catch (e) { code = ""; }
if (!code && fm.fileExists(keep)) code = fm.readString(keep);
if (!code) { const w = new ListWidget(); w.backgroundColor = new Color("#0e1b33"); const t = w.addText("Can't reach SmallBall.club yet. It will try again soon."); t.textColor = new Color("#f4ebd9"); t.font = Font.boldSystemFont(12); w.refreshAfterDate = new Date(Date.now() + 15 * 60000); if (config.runsInWidget) Script.setWidget(w); else await w.presentSmall(); Script.complete(); }
else await new (Object.getPrototypeOf(async function () { }).constructor)("ME", "SAFARI", "ARGS", code)(ME, SAFARI, typeof args !== "undefined" ? args : null);

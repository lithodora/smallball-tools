// The toolbar pop-up for the Club Kit's self-updates (see updater.js).
const $ = (id) => document.getElementById(id);
$("ver").textContent = chrome.runtime.getManifest().version;
function paint() {
  chrome.storage.local.get(["sbxUpdStatus", "sbxUpdChecked", "sbxAutoUpd", "sbxUpdProblem"], (s) => {
    $("st").textContent = s.sbxUpdStatus || "Ready.";
    $("when").textContent = s.sbxUpdChecked ? "Last checked " + new Date(s.sbxUpdChecked).toLocaleString() : "";
    $("auto").checked = s.sbxAutoUpd !== false;
    $("prob").style.display = s.sbxUpdProblem ? "block" : "none";
    $("prob").textContent = s.sbxUpdProblem || "";
  });
}
paint();
chrome.runtime.sendMessage({ sbxUpd: "seen" });
chrome.storage.onChanged.addListener(paint);
$("go").onclick = () => { $("st").textContent = "Checking…"; chrome.runtime.sendMessage({ sbxUpd: "check" }, () => paint()); };
$("auto").onchange = () => chrome.storage.local.set({ sbxAutoUpd: $("auto").checked });

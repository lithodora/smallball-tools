// Toolbar button → the test page in a tab.
const api = globalThis.browser || globalThis.chrome;
api.action.onClicked.addListener(() => api.tabs.create({ url: api.runtime.getURL("engine.html") }));

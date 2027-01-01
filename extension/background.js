// Copyright (c) 2027 Bjoern Fluegel | Freeware; see LICENSE.md and NOTICE.md.
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({url: chrome.runtime.getURL("dashboard.html")});
});

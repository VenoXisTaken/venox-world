// Oyun kendi penceresinde durur: forum yenilense, kapansa, gezilse de oyuna bir şey olmaz. Pencere zaten açıksa öne gelir, davet varsa ona iletilir.
const SAYFA = chrome.runtime.getURL('game.html');
async function ac({ room = '', db = '' } = {}) {
  const url = `${SAYFA}#${new URLSearchParams({ oda: room, db })}`;
  if (!chrome.windows?.create || !chrome.runtime.getContexts || /Android/i.test(navigator.userAgent)) {
    return chrome.tabs.create({ url });
  }
  const [v] = await chrome.runtime.getContexts({ contextTypes: ['TAB'] }).then((L) => L.filter((c) => c.documentUrl?.startsWith(SAYFA) && c.frameId === 0));
  if (v) { await chrome.windows.update(v.windowId, { focused: true }); await chrome.tabs.update(v.tabId, { active: true }); if (room) chrome.runtime.sendMessage({ som: 'davet', room, db }).catch(() => {}); return; }
  try { await chrome.windows.create({ url, type: 'popup', state: 'maximized' }); }
  catch { await chrome.tabs.create({ url }); }
}
chrome.runtime.onMessage.addListener((m) => { if (m?.som === 'ayri') ac(m); else if (m?.som === 'otoyol') chrome.tabs.create({url:chrome.runtime.getURL('otoyol.html')}); });
chrome.action.onClicked.addListener(() => ac());
// güncelleme bitince eklenti kendini yeniler; açık olan oyun geri gelir. İşçi yenilenmeden sonra yalnız dinlediği bir olayla uyanır: onInstalled bu yüzden var
const geriAc = async () => { const { guncAc: g } = await chrome.storage.local.get('guncAc'); if (!g) return; await chrome.storage.local.remove('guncAc'); if (Date.now() - g.t > 6e4) return; if (g.sayfa === 'otoyol.html') await chrome.tabs.create({ url: chrome.runtime.getURL('otoyol.html') }); else await ac(); };
chrome.runtime.onInstalled.addListener(() => { geriAc().catch(() => {}); });

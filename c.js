/* Counts visits and taps as daily totals. No cookies, no names, nothing that says who you are. */
(function () {
  var n = navigator, mine = false, q = new URLSearchParams(location.search);
  try { if (q.get('me') === '1') { localStorage.setItem('snip-me', '1'); alertBar(); } mine = !!localStorage.getItem('snip-me'); } catch (e) {}
  function alertBar() { addEventListener('DOMContentLoaded', function () { var d = document.createElement('div'); d.textContent = 'Done. This device isn’t counted any more.'; d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99;background:#2b1a16;color:#fff;padding:14px 20px;border-radius:20px;font:600 15px system-ui;box-shadow:0 14px 30px -10px #000a'; document.body.append(d); setTimeout(function () { d.remove(); }, 6000); }); }
  var ua = n.userAgent, r = ''; try { r = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
  var has = function (x) { return r.indexOf(x) > -1; };
  var s = /musical_ly|Bytedance|TikTok/i.test(ua) || has('tiktok') ? 'tiktok' : /Instagram/.test(ua) || has('instagram') ? 'instagram' : has('youtu') ? 'youtube' : /FBAN|FBAV/.test(ua) || has('facebook') ? 'facebook' : has('pinterest') ? 'pinterest' : has('google.') ? 'google' : has('snipmitt.com') ? 'site' : r ? 'other' : 'direct';
  window.snipCount = function (e) { if (mine || n.globalPrivacyControl || n.webdriver || !/(^|\.)snipmitt\.com$/.test(location.hostname)) return; try { n.sendBeacon('https://snipmitt-count.madihajabbar147.workers.dev/c', e + '|' + s); } catch (x) {} };
  snipCount(location.pathname.indexOf('/try') === 0 ? 'try' : 'view');
})();

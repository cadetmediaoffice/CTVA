// Voting countdown banner. It disappears by itself when voting closes.
(function () {
  var END = Date.UTC(2026, 11, 31, 23, 59, 59);
  function start() {
    var css = document.createElement('style');
    css.textContent = '@keyframes vbBlink{0%,55%{opacity:1}60%,95%{opacity:.15}100%{opacity:1}}@keyframes vbPulse{50%{transform:scale(1.08);box-shadow:0 0 22px #FFD700}}.vb-blink{animation:vbBlink 1.2s infinite}.vb-pulse{animation:vbPulse 1.2s infinite}@media(prefers-reduced-motion:reduce){.vb-blink,.vb-pulse{animation:none}}';
    document.head.appendChild(css);
    var b = document.createElement('div');
    b.style.cssText = 'background:linear-gradient(135deg,#06173a,#2456b8);color:#fff;text-align:center;padding:16px 12px;border-top:4px solid #FFD700;border-bottom:4px solid #FFD700;font-family:Arial,sans-serif;';
    var top = document.querySelector('header') || document.querySelector('nav');
    if (top) top.parentNode.insertBefore(b, top.nextSibling); else document.body.insertBefore(b, document.body.firstChild);
    function tick() {
      var ms = END - Date.now();
      if (ms <= 0) { b.remove(); return; }
      var days = Math.floor(END / 86400000) - Math.floor(Date.now() / 86400000); // days after today (Ghana = GMT)
      var head = days > 1 ? 'ONLY ' + days + ' DAYS LEFT TO VOTE!' : days === 1 ? 'VOTING ENDS TOMORROW!' : 'LAST DAY TO VOTE!';
      b.innerHTML = '<div class="vb-blink" style="color:#FFD700;font-weight:900;font-size:clamp(20px,6vw,34px)">\uD83C\uDF89 ' + head + ' \uD83C\uDF89</div>' +
        '<div style="margin:6px 0 10px">Your vote can make your star a champion. GHS 5 per vote.</div>' +
        '<a class="vb-pulse" href="tel:*920*5%23" style="display:inline-block;background:#FFD700;color:#06173a;font-weight:900;font-size:22px;padding:10px 26px;border-radius:30px;text-decoration:none">DIAL *920*5#</a>' +
        '<div style="font-size:12px;margin-top:8px;opacity:.85">Voting closes 31 December 2026, 11:59 PM GMT</div>';
    }
    tick(); setInterval(tick, 60000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

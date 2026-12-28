(function () {
  var KEY = 'arif-theme';
  var css = [
    'html[data-theme="dark"]{--paper:#14161a;--ivory:#14161a;--cream:#1e2126;--card:#1e2126;--ink:#ece7db;--muted:#aaa294;--line:#363c46;--green:#8fd0b2;--gold:#e0b45c;color-scheme:dark}',
    'html[data-theme="dark"] body{background:#14161a;color:#ece7db}',
    'html[data-theme="dark"] .intro{color:#d8d2c4}',
    'html[data-theme="dark"] .btn,html[data-theme="dark"] .contact-links a{background:#1d4d3a;color:#fff;border-color:#2c6b50}',
    'html[data-theme="dark"] .btn.alt,html[data-theme="dark"] .contact-links a.alt{background:transparent;color:#8fd0b2;border-color:#8fd0b2}',
    'html[data-theme="dark"] .frame{background:linear-gradient(160deg,#23262d,#1a1d22)}',
    'html[data-theme="dark"] input{background:#1e2126;color:#ece7db;border-color:#363c46}',
    '#theme-toggle{position:fixed;right:16px;bottom:16px;z-index:9999;width:48px;height:48px;border-radius:50%;border:1px solid var(--line,#e6ddcb);background:var(--card,#fff);color:var(--ink,#20231f);font-size:1.25rem;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.22);display:grid;place-items:center}',
    '.new-badge{display:inline-block;background:#c0392b;color:#fff;font-size:.72rem;font-weight:700;padding:2px 10px;border-radius:999px;vertical-align:middle;margin-left:8px;letter-spacing:.03em}'
  ].join('\n');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন');
      btn.title = btn.getAttribute('aria-label');
    }
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var initial = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  apply(initial);
  function addButton() {
    if (document.getElementById('theme-toggle')) return;
    var btn = document.createElement('button');
    btn.id = 'theme-toggle';
    btn.type = 'button';
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    document.body.appendChild(btn);
    apply(document.documentElement.getAttribute('data-theme') || initial);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton);
  else addButton();
})();

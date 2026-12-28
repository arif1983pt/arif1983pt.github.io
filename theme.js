(function () {
  var KEY = 'arif-theme';
  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@500;600;700;800&family=Hind+Siliguri:wght@400;500;600;700&display=swap';
  document.head.appendChild(font);
  var css = [
    ':root{--paper:#fbf7ee;--ivory:#fbf7ee;--cream:#f4ecd9;--card:#fffdf8;--ink:#1e241f;--muted:#71695a;--line:#e7dcc3;--gold:#b08a3c;--gold-2:#d9b96a;--green:#123f2e;--green-2:#1d5c43;--shadow:0 18px 44px rgba(74,58,24,.10),0 3px 10px rgba(74,58,24,.06)}',
    'html{scroll-behavior:smooth}',
    'body{background:radial-gradient(1100px 520px at 50% -120px,rgba(217,185,106,.28),transparent 65%),linear-gradient(180deg,#fdfaf2 0%,#f8f2e3 55%,#fbf7ee 100%);color:var(--ink);font-family:"Hind Siliguri",system-ui,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
    '::selection{background:rgba(176,138,60,.32)}',
    '.wrap{max-width:920px!important;padding-left:22px;padding-right:22px}',
    '.top{position:sticky;top:0;z-index:50;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);background:rgba(251,247,238,.82);border-bottom:1px solid rgba(176,138,60,.35)!important;padding:14px 4px!important}',
    '.brand{letter-spacing:.02em;font-size:1.12rem!important}',
    '.back{border:1px solid rgba(176,138,60,.55);border-radius:999px;padding:5px 16px;background:rgba(255,253,248,.7)}',
    '.hero{padding-top:64px!important;padding-bottom:18px!important}',
    '.eyebrow{letter-spacing:.34em!important;color:var(--gold)!important}',
    'h1{font-family:"Noto Serif Bengali",serif!important;font-weight:800!important;letter-spacing:.01em;line-height:1.22!important}',
    'h2{font-family:"Noto Serif Bengali",serif!important;font-weight:700!important}',
    '.section{margin-top:52px!important}',
    '.section>h2{position:relative;padding-bottom:14px;margin-bottom:8px!important;font-size:1.65rem!important}',
    '.section>h2::after{content:"";position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:72px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,var(--gold),transparent)}',
    '.rule{background:linear-gradient(90deg,transparent,var(--gold),transparent)!important;height:2px!important;width:110px!important}',
    '.profile-photo{border:3px solid var(--gold-2)!important;outline:1px solid rgba(176,138,60,.5);outline-offset:6px;box-shadow:0 24px 54px rgba(74,58,24,.24)!important}',
    '.contact,.story-teaser,.guestbook,.info-card,.link-card,.book-card,.photo,.video,.reel,.card{background:linear-gradient(180deg,#fffefa,#fffaf0)!important;border:1px solid rgba(176,138,60,.34)!important;border-radius:22px!important;box-shadow:var(--shadow)!important;transition:transform .35s cubic-bezier(.22,.8,.32,1),box-shadow .35s,border-color .35s!important}',
    '.link-card:hover,.book-card:hover,.photo:hover,.reel:hover{transform:translateY(-5px)!important;border-color:rgba(176,138,60,.75)!important;box-shadow:0 28px 60px rgba(74,58,24,.16),0 6px 16px rgba(74,58,24,.08)!important}',
    '.btn,.contact-links a{background:linear-gradient(160deg,var(--green-2),var(--green))!important;color:#fdf8ea!important;border:1px solid rgba(217,185,106,.65)!important;box-shadow:0 12px 28px rgba(18,63,46,.28);transition:transform .3s,box-shadow .3s!important}',
    '.btn:hover,.contact-links a:hover{transform:translateY(-2px);box-shadow:0 18px 36px rgba(18,63,46,.34)}',
    '.btn.alt,.contact-links a.alt{background:transparent!important;color:var(--green)!important;border-color:rgba(18,63,46,.55)!important;box-shadow:none}',
    '.share-btn{border-color:rgba(176,138,60,.5)!important;box-shadow:0 8px 22px rgba(74,58,24,.08);transition:transform .3s,border-color .3s!important}',
    '.share-btn:hover{transform:translateY(-2px);border-color:var(--gold)!important}',
    'img{max-width:100%}',
    '.frame,.video-frame{border-radius:16px!important;box-shadow:0 16px 40px rgba(30,36,31,.16)}',
    'input.book-search{box-shadow:inset 0 2px 8px rgba(74,58,24,.06),0 10px 26px rgba(74,58,24,.07);border-color:rgba(176,138,60,.5)!important;outline:none}',
    'input.book-search:focus{border-color:var(--gold)!important;box-shadow:0 0 0 4px rgba(217,185,106,.28)}',
    'footer{border-top:1px solid rgba(176,138,60,.4)!important;letter-spacing:.02em;padding-bottom:56px!important}',
    '.nav .btn{margin:4px}',
    '.reveal{opacity:0;transform:translateY(26px);transition:opacity .8s ease,transform .8s cubic-bezier(.22,.8,.32,1)}',
    '.reveal.visible{opacity:1;transform:none}',
    '@media (prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}}',
    '@media (max-width:640px){.hero{padding-top:44px!important}.section{margin-top:42px!important}.section>h2{font-size:1.45rem!important}.wrap{padding-left:18px;padding-right:18px}}',
    'html[data-theme="dark"]{--paper:#10130f;--ivory:#10130f;--cream:#1b201a;--card:#171c16;--ink:#f0ead9;--muted:#b3ab97;--line:#39402f;--green:#9fd8bb;--gold:#e3bc67;--gold-2:#e3bc67;--shadow:0 18px 44px rgba(0,0,0,.45);color-scheme:dark}',
    'html[data-theme="dark"] body{background:radial-gradient(1100px 520px at 50% -120px,rgba(227,188,103,.14),transparent 65%),linear-gradient(180deg,#12160f,#0e110d 60%,#10130f);color:#f0ead9}',
    'html[data-theme="dark"] .top{background:rgba(16,19,15,.85)}',
    'html[data-theme="dark"] .back{background:rgba(23,28,22,.7)}',
    'html[data-theme="dark"] .intro{color:#ddd5bf}',
    'html[data-theme="dark"] .contact,html[data-theme="dark"] .story-teaser,html[data-theme="dark"] .guestbook,html[data-theme="dark"] .info-card,html[data-theme="dark"] .link-card,html[data-theme="dark"] .book-card,html[data-theme="dark"] .photo,html[data-theme="dark"] .video,html[data-theme="dark"] .reel,html[data-theme="dark"] .card{background:linear-gradient(180deg,#1a2018,#141912)!important;border-color:rgba(227,188,103,.28)!important}',
    'html[data-theme="dark"] .btn,html[data-theme="dark"] .contact-links a{background:linear-gradient(160deg,#1d5c43,#123f2e)!important;color:#fdf8ea!important}',
    'html[data-theme="dark"] .btn.alt,html[data-theme="dark"] .contact-links a.alt{background:transparent!important;color:#9fd8bb!important;border-color:rgba(159,216,187,.55)!important}',
    'html[data-theme="dark"] .frame{background:linear-gradient(160deg,#20261e,#161b14)}',
    'html[data-theme="dark"] input{background:#171c16;color:#f0ead9}',
    '#theme-toggle{position:fixed;right:16px;bottom:16px;z-index:9999;width:50px;height:50px;border-radius:50%;border:1px solid rgba(176,138,60,.65);background:var(--card,#fffdf8);color:var(--ink,#1e241f);font-size:1.25rem;cursor:pointer;box-shadow:0 14px 34px rgba(30,36,31,.28);display:grid;place-items:center;transition:transform .3s}',
    '#theme-toggle:hover{transform:translateY(-2px) scale(1.04)}',
    '.new-badge{display:inline-block;background:linear-gradient(160deg,#c94f38,#a93226);color:#fff;font-size:.72rem;font-weight:700;padding:2px 11px;border-radius:999px;vertical-align:middle;margin-left:9px;letter-spacing:.04em;box-shadow:0 6px 16px rgba(169,50,38,.35)}'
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
  function init() {
    if (!document.getElementById('theme-toggle')) {
      var btn = document.createElement('button');
      btn.id = 'theme-toggle';
      btn.type = 'button';
      btn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(KEY, next); } catch (e) {}
        apply(next);
      });
      document.body.appendChild(btn);
    }
    apply(document.documentElement.getAttribute('data-theme') || initial);
    var targets = document.querySelectorAll('.section,.contact,.links,.link-card,.book-card,.photo,.video,.reel,.info-card,.guestbook,.story-teaser');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.08 });
      targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
(function(){var s=document.createElement('style');s.textContent='body{background-color:#fbf7ee!important;background-image:radial-gradient(900px 460px at 50% -140px,rgba(217,185,106,.30),rgba(217,185,106,0) 70%)!important;background-repeat:no-repeat!important;background-size:100% 620px!important}html[data-theme="dark"] body{background-color:#10130f!important;background-image:radial-gradient(900px 460px at 50% -140px,rgba(227,188,103,.16),rgba(227,188,103,0) 70%)!important}';document.head.appendChild(s);})();
(function(){var s=document.createElement('style');s.textContent='html{background:#fbf7ee}body{background:#fbf7ee!important;background-image:none!important}html[data-theme="dark"]{background:#10130f}html[data-theme="dark"] body{background:#10130f!important;background-image:none!important}.hero{background:linear-gradient(180deg,rgba(217,185,106,.22),rgba(217,185,106,0));border-radius:0 0 36px 36px}';document.head.appendChild(s);})();
(function(){var s=document.createElement('style');s.textContent='.hero{background:#f6ecd4!important}html[data-theme="dark"] .hero{background:#1a2016!important}';document.head.appendChild(s);})();
;(function(){function addHome(){var links=document.querySelector('.links');if(!links||document.getElementById('archive-shortcuts'))return;var card=document.createElement('a');card.className='link-card';card.href='raisnagar.html';card.innerHTML='<span class="icon">🎓</span><h2>রাইস নগর স্কুল</h2><p>রাইস নগর হাই স্কুল ব্যাচ-২০০৩ গ্রুপ।</p>';links.appendChild(card);var items=[['বাংলা সিনেমা','bangla+movie'],['হিন্দি সিনেমা','hindi+movie'],['বাংলা গান','bangla+song'],['হিন্দি গান','hindi+song'],['বাংলা বই','bangla+book'],['ইংরেজি সিনেমা','english+movie'],['কার্টুন','cartoon'],['পুরনো বিজ্ঞাপন','old+advertisement'],['লাইভ কনসার্ট','live+concert']];var s=document.createElement('section');s.className='section';s.id='archive-shortcuts';s.setAttribute('aria-label','Internet Archive শর্টকাট');s.innerHTML='<h2>🏛️ Internet Archive শর্টকাট</h2><p class="lead">সিনেমা, গান, বই ও আরও অনেক কিছু archive.org-এ খুঁজুন।</p><div class="group-buttons">'+items.map(function(it,i){return '<a class="btn'+(i%2?' alt':'')+'" href="https://archive.org/search?query='+it[1]+'" target="_blank" rel="noopener">'+it[0]+'</a>';}).join('')+'</div>';var books=document.querySelector('section[aria-label="ফ্রি বই"]');if(books&&books.parentNode){books.parentNode.insertBefore(s,books);}else if(links.parentNode){links.parentNode.insertBefore(s,links.nextSibling);}}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',addHome);}else{addHome();}})();

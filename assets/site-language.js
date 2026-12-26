/* One local preference; no analytics, network translation or app-data access. */
(() => {
  'use strict';
  const preferenceKey = 'timeborns.site.language';
  const copy = window.TimeBornsCopy || {};
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const mobile = matchMedia('(max-width: 768px)');
  const closeMenu = () => {
    links?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  };
  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links?.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && links?.classList.contains('open')) {
      event.preventDefault(); closeMenu(); toggle.focus();
    }
  });
  mobile.addEventListener('change', closeMenu);
  const translated = [...document.querySelectorAll('[data-i18n], [data-ko][data-en]')];
  const originalLang = new Map([...document.querySelectorAll('[lang]')].map(e=>[e,e.lang]));
  const originalTitle = document.title;
  const sourceLang = document.body.dataset.sourceLang;
  const policyLang = document.body.dataset.policySource;
  const messages = {
    ko: {menu:'메뉴 열기·닫기',nav:'주 메뉴',home:'TimeBorns 홈페이지',footer:'하단 링크',toc:'이 페이지 목차',breadcrumb:'현재 위치'},
    en: {menu:'Open or close menu',nav:'Main navigation',home:'TimeBorns home',footer:'Footer links',toc:'On this page',breadcrumb:'Breadcrumb'}
  };
  const titles = {
    '/': {ko:'TimeBorns — 매일의 작은 순간을 위한 앱',en:'TimeBorns — Born through time.'},
    '/dayfall/': {ko:'Dayfall — 지나간 하루를 기억하는 캘린더 · TimeBorns',en:'Dayfall — Memory Calendar on Android and Toss · TimeBorns'},
    '/the-rules/': {ko:'The Rules — 나만의 규칙 · Android & Toss · TimeBorns',en:'The Rules — Your own rules · Android & Toss · TimeBorns'},
    '/collectormate/': {ko:'컬렉터메이트 · 좋아하는 것을 위한 자리 — TimeBorns',en:'CollectorMate · A place for what you love — TimeBorns'},
    '/collectormate/guide/': {ko:'컬렉터메이트 사용 설명서 — TimeBorns',en:'CollectorMate user guide — TimeBorns'},
    '/collectormate/support/': {ko:'컬렉터메이트 지원 — TimeBorns',en:'CollectorMate support — TimeBorns'},
    '/w2/': {ko:'W² · 하루 동시 다국어 암기 — TimeBorns',en:'W² · World & Word — TimeBorns'},
    '/timeassistor/': {ko:'TimeAssistor · 빠른 기록과 일정 정리 — TimeBorns',en:'TimeAssistor · Quick capture and planning — TimeBorns'},
    '/fortunecookie/': {ko:'운세쿠지 · 오늘의 운세 한 장 — TimeBorns',en:'Fortune Kuji · A fortune for today — TimeBorns'},
    '/fortunecookie/guide/': {ko:'운세쿠지 사용 가이드 — TimeBorns',en:'Fortune Kuji guide — TimeBorns'},
    '/fortunecookie/support/': {ko:'운세쿠지 고객지원 — TimeBorns',en:'Fortune Kuji support — TimeBorns'},
    '/contact/': {ko:'문의 · TimeBorns',en:'Contact · TimeBorns'}
  };
  function setLanguage(lang, persist = false) {
    lang = lang === 'ko' ? 'ko' : 'en';
    document.documentElement.lang = lang;
    document.body.dataset.language = lang;
    translated.forEach(el => {
      const pair = el.dataset.i18n ? copy[el.dataset.i18n] : {ko:el.dataset.ko,en:el.dataset.en};
      if (pair?.[lang] !== undefined) { el.innerHTML = pair[lang]; el.lang = lang; }
    });
    // Keep unchanged policy text and intentional Korean brand slogans correctly labelled.
    for (const [el, original] of originalLang) {
      if (!el.isConnected || el === document.documentElement || el.matches('[data-set-language]')) continue;
      if (policyLang && el.closest('main') && !el.closest('.policy-language-note')) el.lang = original;
      else if (!el.matches('[data-i18n],[data-ko]')) el.lang = lang;
    }
    if (policyLang) document.querySelector('main').lang = policyLang;
    document.querySelectorAll('.hero-tagline-kr,#dfQuestion,#rulesIntroTitle,.cm-hero h1').forEach(el=>{
      if (/[가-힣]/.test(el.textContent)) el.lang='ko';
    });
    document.querySelectorAll('[data-set-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.setLanguage===lang)));
    document.querySelectorAll('[data-alt-ko][data-alt-en]').forEach(image=>image.alt=image.getAttribute('data-alt-'+lang));
    document.querySelectorAll('[data-aria-ko][data-aria-en]').forEach(el=>el.setAttribute('aria-label',el.getAttribute('data-aria-'+lang)));
    const m=messages[lang];
    toggle?.setAttribute('aria-label',m.menu);
    document.querySelector('.nav')?.setAttribute('aria-label',m.nav);
    document.querySelector('.nav-logo')?.setAttribute('aria-label',m.home);
    document.querySelector('.footer-links')?.setAttribute('aria-label',m.footer);
    document.querySelector('.cm-toc')?.setAttribute('aria-label',m.toc);
    document.querySelectorAll('.breadcrumb').forEach(el=>el.setAttribute('aria-label',m.breadcrumb));
    document.querySelector('.hero-title')?.setAttribute('lang','en');
    document.querySelectorAll('a[aria-label]').forEach(a=>{
      if (a.classList.contains('nav-logo')) return;
      // Text labels follow translated content; image-only links retain their explicit label.
      if (a.textContent.trim()) a.removeAttribute('aria-label');
    });
    document.title = titles[location.pathname]?.[lang] || originalTitle;
    if (!policyLang) document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);
    if (persist) { try { localStorage.setItem(preferenceKey,lang); } catch (_) { /* private modes may block storage */ } }
    document.dispatchEvent(new CustomEvent('timeborns:language',{detail:{language:lang}}));
  }
  let saved;
  try { saved = localStorage.getItem(preferenceKey); } catch (_) {}
  const initial = ['ko','en'].includes(saved) ? saved : (navigator.language || sourceLang).toLowerCase().startsWith('ko') ? 'ko':'en';
  document.querySelectorAll('[data-set-language]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.setLanguage,true)));
  setLanguage(initial);
})();

// 바인더 공유 링크 안내 화면. 링크의 # 뒤 글자를 이 기기 안에서만 읽는다: 저장·전송·추적 없음.
// 글자 모양은 앱(src/app/shareBinder.ts)과 같다: '1' + base64url(JSON) + 'z'. 여기서는 이름(n)과 소개 한 줄(L)만 쓴다.
(() => {
  'use strict';
  const PACKAGE = 'com.timeborns.collectormate';
  const STORE = `https://play.google.com/store/apps/details?id=${PACKAGE}`;
  const $ = (id) => document.getElementById(id);
  const show = (id, on) => { $(id).hidden = !on; };

  const codeIn = () => {
    const frag = /^#([A-Za-z0-9_-]+)/.exec(location.hash);
    if (frag) return frag[1];
    const q = /^[A-Za-z0-9_-]+/.exec(new URLSearchParams(location.search).get('b') || '');
    return q ? q[0] : '';
  };

  // 보이지 않는 글자·방향 바꿈 글자를 빼고, 주소처럼 보이는 글은 보여 주지 않는다 (링크는 누구나 고쳐 쓸 수 있다)
  const clean = (v, max) => {
    if (typeof v !== 'string') return '';
    const t = v.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ' ').replace(/\s+/g, ' ').trim();
    return /:\/\/|www\.|\.(com|net|org|kr|io|me|gg|ly|co|app|link|shop|xyz)(\b|\/)/i.test(t) ? '' : [...t].slice(0, max).join('').trim();
  };

  const read = (code) => {
    if (/^[2-9]/.test(code)) return { newer: true };
    if (!/^1[A-Za-z0-9_-]+z$/.test(code) || code.length > 1500) return null;
    try {
      const bin = atob(code.slice(1, -1).replace(/-/g, '+').replace(/_/g, '/'));
      const o = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
      if (!o || typeof o !== 'object' || typeof o.n !== 'string' || typeof o.c !== 'string') return null;
      return { name: clean(o.n, 40) || '친구가 보낸 바인더', line: clean(o.L, 80) };
    } catch {
      return null;
    }
  };

  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);

  const render = () => {
    const code = codeIn();
    const got = code ? read(code) : null;
    show('got', !!got);
    show('bad', !got);
    show('actions', !!got && (android || ios));
    show('desktop', !!got && !android && !ios);
    show('after', false);
    if (!got) {
      $('bad-title').textContent = code ? '바인더 링크가 온전하지 않아요' : '바인더 링크로 여는 화면이에요';
      return;
    }
    $('name').textContent = got.newer ? '새 버전에서 만든 바인더예요' : got.name;
    $('line').textContent = got.newer ? '앱을 최신 버전으로 업데이트한 뒤 열어 주세요.' : got.line;
    const app = $('open-app');
    const toss = $('open-toss');
    app.href = `intent://timeborns.com/collectormate/share/?b=${code}#Intent;scheme=https;package=${PACKAGE};S.browser_fallback_url=${encodeURIComponent(STORE)};end`;
    toss.href = `intoss://collectormate?b=${code}`;
    // 아이폰에는 앱이 없으므로 토스만 보여 준다
    app.hidden = ios;
    app.classList.toggle('primary', !ios);
    toss.classList.toggle('primary', ios);
    toss.textContent = ios ? '토스에서 열기' : '토스에서 열기 (아이폰도 가능)';
  };

  $('open-app').addEventListener('click', () => setTimeout(show, 1200, 'after', true));
  $('open-toss').addEventListener('click', () => setTimeout(show, 1200, 'after', true));
  addEventListener('hashchange', render);
  render();
})();

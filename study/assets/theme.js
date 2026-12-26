/* 라이트/다크 모드: 저장된 선택 → 없으면 OS 설정을 따름. <head>에서 바로 실행해 깜빡임을 막습니다. */
(function () {
  var KEY = 'lte-study-theme';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function current() { return saved() || (media && media.matches ? 'dark' : 'light'); }
  function apply(t) { root.setAttribute('data-theme', t); updateButton(); }

  var btn = null;
  function updateButton() {
    if (!btn) return;
    var dark = root.getAttribute('data-theme') === 'dark';
    btn.textContent = dark ? '☀️ 라이트 모드' : '🌙 다크 모드';
    btn.setAttribute('aria-label', dark ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기');
  }

  apply(current());
  root.setAttribute('data-fold', '');   // 접기 준비 전 깜빡임 방지 (style.css의 [data-fold])

  /* 트랙: 주소로 판단 (/radio/ = 무선 프로토콜, /security/ = LTE Security, 그 밖 = 홈). 색과 머리줄에 씀 */
  var path = location.pathname;
  var track = /\/radio\//.test(path) ? "radio" : /\/security\//.test(path) ? "security" : /\/idle\//.test(path) ? "idle" : /\/ntn\//.test(path) ? "ntn" : /\/neteng\//.test(path) ? "neteng" : /\/thinking\//.test(path) ? "thinking" : "home";
  root.setAttribute("data-track", track);

  // 사용자가 직접 고르지 않았다면 OS 설정이 바뀔 때 따라감
  if (media && media.addEventListener) {
    media.addEventListener('change', function () { if (!saved()) apply(current()); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    btn.title = '화면 모드 바꾸기 (선택은 이 브라우저에 저장됩니다)';
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    document.body.appendChild(btn);
    updateButton();
    siteBar();
    wrapTables();
    tocToggle();
    foldBlocks();
    fixLinksOnline();
  });

  /* 모든 페이지 맨 위: 홈 · 무선 프로토콜 · LTE Security 이동 줄 */
  function siteBar() {
    var up = track === "home" ? "" : "../";
    var items = [["home", up + "index.html", "🏠 홈"], ["radio", up + "radio/index.html", "📡 무선 프로토콜"], ["idle", up + "idle/index.html", "🌙 Idle Mode"], ["security", up + "security/index.html", "🔐 LTE Security"], ["ntn", up + "ntn/index.html", "🛰️ NTN"], ["neteng", up + "neteng/index.html", "🧭 네트워크 공학"], ["thinking", up + "thinking/index.html", "🔍 Critical Thinking"]];
    var bar = document.createElement("div"); bar.className = "sitebar";
    for (var i = 0; i < items.length; i++) {
      var a = document.createElement("a"); a.href = items[i][1]; a.textContent = items[i][2];
      if (items[i][0] === track) a.className = "on";
      bar.appendChild(a);
    }
    document.body.insertBefore(bar, document.body.firstChild);
  }

  /* 스마트폰: 표를 감싸서 표만 옆으로 밀리게 함 */
  function wrapTables() {
    var ts = document.querySelectorAll("main table");
    for (var i = 0; i < ts.length; i++) {
      var t = ts[i];
      if (t.parentNode.classList && t.parentNode.classList.contains("tbl-wrap")) continue;
      var w = document.createElement("div"); w.className = "tbl-wrap";
      t.parentNode.insertBefore(w, t); w.appendChild(t);
    }
  }
  /* 스마트폰: 장 목차를 접어 두고 버튼으로 펼침 (넓은 화면에서는 CSS가 버튼을 숨김) */
  function tocToggle() {
    var nav = document.querySelector("nav.toc"), ol = nav && nav.querySelector("ol");
    if (!ol) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "toc-toggle"; b.textContent = "☰ 이 장 목차";
    b.addEventListener("click", function () { nav.classList.toggle("open"); });
    nav.insertBefore(b, nav.firstChild);
    nav.classList.add("has-toggle");
    ol.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("open"); });
  }

  /* 🤔 왜 · ⚖️ 맞바꿈 · 📚 관련 자료 · 🎬 강의 · 💡 특허 도메인 블록(본문과 🏠 비유가 아닌 것): 처음에는 제목 한 줄로 접어 두고, 제목을 누르면 펼침.
     HTML은 그대로 두고 여기서만 접으므로 새 페이지에도 자동으로 적용됩니다.
     hidden="until-found": 접힌 글도 Ctrl+F로 찾으면 브라우저(Chrome 등)가 알아서 펼칩니다. */
  function foldBlocks() {
    var SEL = '.block.why, .block.trade, .block.ref, .block.video, .block.idea', refresh = [];
    var blocks = [].slice.call(document.querySelectorAll(SEL));

    function set(b, open) {
      var body = b.querySelector('.fold-body');
      if (open) body.removeAttribute('hidden'); else body.setAttribute('hidden', 'until-found');
      b.classList.toggle('folded', !open);
      b.querySelector('.tag').setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) [].forEach.call(body.querySelectorAll('svg'), function (s) { if (s.setCurrentTime) s.setCurrentTime(0); });  // 움직이는 그림을 처음부터
      refresh.forEach(function (f) { f(); });
    }

    blocks.forEach(function (b, i) {
      var tag = b.querySelector('.tag'), body = document.createElement('div');
      if (!tag) { b.classList.add('fold-ready'); return; }
      body.className = 'fold-body'; body.id = 'fold-' + (i + 1);
      while (tag.nextSibling) body.appendChild(tag.nextSibling);
      b.appendChild(body);
      tag.setAttribute('role', 'button'); tag.setAttribute('tabindex', '0'); tag.setAttribute('aria-controls', body.id);
      tag.addEventListener('click', function (e) { if (!e.target.closest('a')) set(b, b.classList.contains('folded')); });
      tag.addEventListener('keydown', function (e) {
        if (e.target === tag && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); set(b, b.classList.contains('folded')); }
      });
      var close = document.createElement('button');
      close.type = 'button'; close.className = 'fold-close'; close.textContent = '▲ 접기';
      close.addEventListener('click', function () {
        set(b, false); tag.focus({ preventScroll: true });
        if (b.getBoundingClientRect().top < 0) b.scrollIntoView({ block: 'center' });   // 긴 블록을 접어도 읽던 자리를 잃지 않게
      });
      body.appendChild(close);
      body.addEventListener('beforematch', function () { set(b, true); });
      set(b, false);
      b.classList.add('fold-ready');
    });
    blocks = blocks.filter(function (b) { return b.querySelector('.fold-body'); });

    /* 한 묶음을 한꺼번에 펼치고 접는 버튼: 🤔⚖️📚🎬는 범례 끝, 💡는 특허 절 머리 */
    function allButton(place, icon, group) {
      if (!place || !group.length) return;
      var btn = document.createElement('button');
      function anyFolded() { return group.some(function (b) { return b.classList.contains('folded'); }); }
      function label() { btn.textContent = icon + (anyFolded() ? ' 모두 펼치기' : ' 모두 접기'); }
      btn.type = 'button'; btn.className = 'fold-all';
      btn.addEventListener('click', function () { var open = anyFolded(); group.forEach(function (b) { set(b, open); }); });
      place.appendChild(btn); refresh.push(label); label();
    }
    function isIdea(b) { return b.classList.contains('idea'); }
    var rest = blocks.filter(function (b) { return !isIdea(b); });
    function hasKind(k) { return rest.some(function (b) { return b.classList.contains(k); }); }
    allButton(document.querySelector('.legend'), [['why', '🤔'], ['trade', '⚖️'], ['ref', '📚'], ['video', '🎬']].filter(function (p) { return hasKind(p[0]); }).map(function (p) { return p[1]; }).join(''), rest);
    var patent = document.getElementById('patent'), bar = null;
    if (patent) { bar = document.createElement('p'); patent.parentNode.insertBefore(bar, patent.nextSibling); }
    allButton(bar, '💡', blocks.filter(isIdea));

    /* 접힌 블록 안(또는 블록 자체)을 가리키는 링크로 오면 펼친 뒤 그 자리로 */
    function reveal() {
      var id = location.hash.slice(1), t = null;
      try { t = id && document.getElementById(decodeURIComponent(id)); } catch (e) {}
      var b = t && t.closest(SEL);
      if (b && b.classList.contains('folded')) { set(b, true); t.scrollIntoView(); }
    }
    window.addEventListener('hashchange', reveal);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="#"]');
      if (a && a.hash && a.hash === location.hash && a.pathname === location.pathname) reveal();
    });
    reveal();
  }

  /* 웹(https)에서 열었을 때 PDF 링크 바꾸기. PC(file://)에서는 그대로 로컬 PDF를 엽니다.
     - spec: ../specs/4G/ts_136304v100900p.pdf#page=30
             → https://www.etsi.org/deliver/etsi_ts/136300_136399/136304/10.09.00_60/ts_136304v100900p.pdf#page=30
     - 책 PDF: 저작권 때문에 웹에 올리지 않으므로 링크를 끄고 "PC에서만 열림" 표시 */
  function fixLinksOnline() {
    if (location.protocol === 'file:') return;
    var links = document.querySelectorAll('a[href^="../"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], href = a.getAttribute('href');
      var m = href.match(/\/(t[sr])_(\d{6}(?:\d{2})?)v(\d{2})(\d{2})(\d{2})p\.pdf(#.*)?$/);
      if (m) {
        var n = parseInt(m[2].substring(0, 6), 10), lo = Math.floor(n / 100) * 100;
        a.href = 'https://www.etsi.org/deliver/etsi_' + m[1] + '/' + lo + '_' + (lo + 99) + '/' + m[2] + '/' +
                 m[3] + '.' + m[4] + '.' + m[5] + '_60/' + m[1] + '_' + m[2] + 'v' + m[3] + m[4] + m[5] + 'p.pdf' + (m[6] || '');
        a.target = '_blank'; a.rel = 'noopener';
      } else if (/\.pdf(#.*)?$/i.test(href)) {
        a.removeAttribute('href');
        a.className += ' local-only';
        a.title = '책 PDF는 PC에서만 열립니다 (저작권 때문에 웹에 올리지 않음)';
      }
    }
  }
})();

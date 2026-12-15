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

  /* 트랙: 주소로 판단 (/radio/ = 무선 프로토콜, /security/ = LTE Security, 그 밖 = 홈). 색과 머리줄에 씀 */
  var path = location.pathname;
  var track = /\/radio\//.test(path) ? "radio" : /\/security\//.test(path) ? "security" : /\/idle\//.test(path) ? "idle" : /\/ntn\//.test(path) ? "ntn" : /\/neteng\//.test(path) ? "neteng" : "home";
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
    fixLinksOnline();
  });

  /* 모든 페이지 맨 위: 홈 · 무선 프로토콜 · LTE Security 이동 줄 */
  function siteBar() {
    var up = track === "home" ? "" : "../";
    var items = [["home", up + "index.html", "🏠 홈"], ["radio", up + "radio/index.html", "📡 무선 프로토콜"], ["idle", up + "idle/index.html", "🌙 Idle Mode"], ["security", up + "security/index.html", "🔐 LTE Security"], ["ntn", up + "ntn/index.html", "🛰️ NTN"], ["neteng", up + "neteng/index.html", "🧭 네트워크 공학"]];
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

  /* 웹(https)에서 열었을 때 PDF 링크 바꾸기. PC(file://)에서는 그대로 로컬 PDF를 엽니다.
     - spec: ../specs/4G/ts_136304v100900p.pdf#page=30
             → https://www.etsi.org/deliver/etsi_ts/136300_136399/136304/10.09.00_60/ts_136304v100900p.pdf#page=30
     - 책 PDF: 저작권 때문에 웹에 올리지 않으므로 링크를 끄고 "PC에서만 열림" 표시 */
  function fixLinksOnline() {
    if (location.protocol === 'file:') return;
    var links = document.querySelectorAll('a[href^="../"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], href = a.getAttribute('href');
      var m = href.match(/\/ts_(\d{6}(?:\d{2})?)v(\d{2})(\d{2})(\d{2})p\.pdf(#.*)?$/);
      if (m) {
        var n = parseInt(m[1].substring(0, 6), 10), lo = Math.floor(n / 100) * 100;
        a.href = 'https://www.etsi.org/deliver/etsi_ts/' + lo + '_' + (lo + 99) + '/' + m[1] + '/' +
                 m[2] + '.' + m[3] + '.' + m[4] + '_60/ts_' + m[1] + 'v' + m[2] + m[3] + m[4] + 'p.pdf' + (m[5] || '');
        a.target = '_blank'; a.rel = 'noopener';
      } else if (/\.pdf(#.*)?$/i.test(href)) {
        a.removeAttribute('href');
        a.className += ' local-only';
        a.title = '책 PDF는 PC에서만 열립니다 (저작권 때문에 웹에 올리지 않음)';
      }
    }
  }
})();

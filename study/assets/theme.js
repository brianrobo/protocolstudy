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
    fixLinksOnline();
  });

  /* 웹(https)에서 열었을 때 PDF 링크 바꾸기. PC(file://)에서는 그대로 로컬 PDF를 엽니다.
     - spec: ../specs/4G/ts_136304v100900p.pdf#page=30
             → https://www.etsi.org/deliver/etsi_ts/136300_136399/136304/10.09.00_60/ts_136304v100900p.pdf#page=30
     - 책 PDF: 저작권 때문에 웹에 올리지 않으므로 링크를 끄고 "PC에서만 열림" 표시 */
  function fixLinksOnline() {
    if (location.protocol === 'file:') return;
    var links = document.querySelectorAll('a[href^="../"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], href = a.getAttribute('href');
      var m = href.match(/\/ts_(\d{6})v(\d{2})(\d{2})(\d{2})p\.pdf(#.*)?$/);
      if (m) {
        var n = parseInt(m[1], 10), lo = Math.floor(n / 100) * 100;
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

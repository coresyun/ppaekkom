/* 세 시안 공통 동작. 주소는 여기 한 곳에서만 정한다. */
var LINKS = {
  repo: 'https://github.com/coresyun/ppaekkom',      /* GitHub 저장소 주소. 정해지면 넣는다. */
  download: 'https://github.com/coresyun/ppaekkom/releases/latest/download/Ppaekkom.dmg'   /* Ppaekkom.dmg 내려받기 주소 (보통 저장소의 Releases). */
};
(function () {
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  document.querySelectorAll('[data-link]').forEach(function (a) {
    var url = LINKS[a.dataset.link];
    if (url) a.href = url;
  });

  /* 등장 */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  /* 스크롤 진행 바 + 스크롤에 맞춰 바뀌는 값(--p: 0~1) */
  var bar = document.querySelector('.prog'), tracked = [].slice.call(document.querySelectorAll('[data-track]')), tick = false;
  function frame() {
    tick = false;
    var max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
    tracked.forEach(function (el) {
      var r = el.getBoundingClientRect(), span = r.height - innerHeight;
      /* data-track="top": 맨 위에서 0, 자기 높이만큼 지나가면 1 */
      var p = el.dataset.track === 'top' ? -r.top / r.height : span > 0 ? -r.top / span : (innerHeight - r.top) / (innerHeight + r.height);
      el.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4));
    });
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener('resize', frame); frame();

  /* 자석 버튼: 마우스가 있는 기기에서만 */
  if (!calm && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('[data-magnet]').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* 마퀴: 내용을 한 번 더 붙여 끊김 없이 */
  document.querySelectorAll('.mq-t').forEach(function (t) { t.innerHTML += t.innerHTML; });

  /* 기능 고르기: [data-pick="탭"] 버튼이 [data-nd] 화면을 바꾼다 */
  document.querySelectorAll('[data-picker]').forEach(function (box) {
    var nd = document.querySelector(box.dataset.picker), btns = [].slice.call(box.querySelectorAll('[data-pick]')), auto = null;
    function go(t) {
      nd.ndTab(t);
      btns.forEach(function (b) { var on = b.dataset.pick === t; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      box.dispatchEvent(new CustomEvent('picked', { detail: t }));
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { clearInterval(auto); go(b.dataset.pick); }); });
    nd.addEventListener('nd-pick', function (e) { clearInterval(auto); go(e.detail); });
    go(btns[0].dataset.pick);
    if (box.hasAttribute('data-auto') && !calm) {
      var i = 0;
      auto = setInterval(function () { i = (i + 1) % btns.length; go(btns[i].dataset.pick); }, 3200);
    }
  });

  /* 스크롤 단계: 화면 가운데에 온 [data-step]이 고정된 노치 화면을 바꾼다 */
  document.querySelectorAll('[data-steps]').forEach(function (box) {
    var nd = document.querySelector(box.dataset.steps), steps = [].slice.call(box.querySelectorAll('[data-step]'));
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        steps.forEach(function (s) { s.classList.toggle('on', s === e.target); });
        nd.ndTab(e.target.dataset.step);
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(function (s) { so.observe(s); });
  });

  /* 탭이 저절로 넘어가는 노치 */
  if (!calm) document.querySelectorAll('[data-nd][data-cycle]').forEach(function (el) {
    var order = ['music', 'cal', 'memo', 'shelf', 'sound', 'net'], i = 0;
    setInterval(function () { if (el.classList.contains('is-open')) { i = (i + 1) % order.length; el.ndTab(order[i]); } }, 3200);
  });

  /* 화면에 들어오면 열리는 노치 */
  var oo = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.target.ndOpen) e.target.ndOpen(e.isIntersecting); });
  }, { threshold: .35 });
  document.querySelectorAll('[data-nd][data-open-inview]').forEach(function (el) { oo.observe(el); });
})();

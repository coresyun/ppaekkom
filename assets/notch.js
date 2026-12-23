/* 노치 화면 부품. <div class="nd" data-nd data-tab="music" data-open></div> 자리에 그린다.
   밖에서 쓰는 것: el.ndOpen(true|false), el.ndTab('music'|'sound'|'cal'|'memo'|'shelf'|'net') */
(function () {
  var TABS = ['music', 'sound', 'cal', 'memo', 'shelf', 'net'];
  var ICON = { music: 'music_note_2', sound: 'speaker_2_fill', cal: 'calendar', memo: 'doc_text_fill', shelf: 'tray_fill', net: 'wifi' };
  var MEMO = '오후 3시 회의\n견적서 다시 보내기';
  function ic(n, c) { return '<svg class="ic' + (c ? ' ' + c : '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function tab(t, x) { return '<button type="button" class="nd-tab" style="--x:' + x + 'px" data-t="' + t + '" tabindex="-1" aria-hidden="true">' + ic(ICON[t]) + '</button>'; }

  function calendar() {
    var now = new Date(), y = now.getFullYear(), m = now.getMonth(), today = now.getDate();
    var first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    var g = ['일', '월', '화', '수', '목', '금', '토'].map(function (d) { return '<b>' + d + '</b>'; }).join('');
    for (var i = 0; i < first; i++) g += '<span></span>';
    for (var d = 1; d <= days; d++) g += '<span' + (d === today ? ' class="nd-today"' : '') + '>' + d + '</span>';
    function ev(c, t, a, z) { return '<div class="ev"><i style="background:' + c + '"></i><div class="n">' + t + '</div><div class="h">' + a + '<small>' + z + '</small></div></div>'; }
    return '<div class="day">' + ev('#0a84ff', '주간 회의', '오전 10:00', '오전 11:00') + ev('#ff9f0a', '자료 보내기', '오후 3:00', '오후 3:30') + '</div>' +
      '<div class="mon"><div class="mh"><strong>' + (m + 1) + '월</strong>' + ic('chevron_left') + ic('chevron_right') + '</div><div class="grid">' + g + '</div></div>';
  }
  function dev(icon, name, on, extra) { return '<div class="nd-row' + (on ? ' on' : '') + '"><i>' + ic(icon) + '</i><span>' + name + '</span>' + (extra || '') + '</div>'; }
  function file(icon, name, cls) { return '<div class="f' + (cls || '') + '"><i>' + ic(icon) + '</i><span>' + name + '</span></div>'; }

  function html() {
    var seg = ''; for (var i = 0; i < 16; i++) seg += '<i' + (i < 10 ? ' class="f"' : '') + '></i>';
    return '<div class="nd-in"><i class="nd-ear l"></i><i class="nd-ear r"></i><i class="nd-hw"></i><div class="nd-body">' +
      '<div class="nd-closed"><div class="l"><i class="nd-art"></i></div><div class="r"><div class="nd-bars"><i></i><i></i><i></i><i></i></div></div></div>' +
      '<div class="nd-open"><div class="nd-head"><span class="nd-tab" style="--x:27.5px">' + ic('gear') + '</span>' + tab('music', 90.5) + tab('sound', 127) + tab('cal', 166.5) +
      tab('memo', 413.5) + tab('shelf', 453.5) + tab('net', 493) + '<div class="nd-batt" style="--x:554px"><b>87</b><i></i></div></div>' +
      '<div class="nd-pages">' +
      '<div class="nd-page p-music" data-p="music"><div class="art">' + ic('music_note_2') + '</div><div class="meta"><div class="mtop"><div><h5>새벽 산책</h5><div class="nd-sub">예시로 넣은 곡</div></div><div class="x">' + ic('shuffle') + ic('headphones') + '</div></div>' +
      '<div class="ctl">' + ic('backward_fill') + ic('pause_fill', 'big') + ic('forward_fill') + '</div><div><div class="bar"><i></i></div><div class="time nd-sub"><span>1:12</span><span>3:40</span></div></div></div></div>' +
      '<div class="nd-page p-sound" data-p="sound"><div class="vol">' + ic('speaker_fill') + '<div class="sl"><i></i><b></b></div>' + ic('speaker_3_fill') + '</div><h6>출력</h6><div class="two">' +
      dev('device_laptop', 'MacBook 스피커') + dev('headphones', 'AirPods', 1, '<em>80%' + ic('battery_100') + '</em>') + dev('desktopcomputer', '모니터') + '</div></div>' +
      '<div class="nd-page p-cal" data-p="cal">' + calendar() + '</div>' +
      '<div class="nd-page p-memo" data-p="memo"><div class="pad"><span class="txt"></span><i class="caret"></i></div><div class="btns"><i>' + ic('square_arrow_up') + '</i><i>' + ic('text_badge_plus') + '</i></div></div>' +
      '<div class="nd-page p-shelf" data-p="shelf"><div class="drop"><i>' + ic('antenna_radiowaves_left_right') + '</i><span>AirDrop</span></div><div class="box">' +
      file('photo_fill', '시안.png') + file('doc_fill', '견적서.pdf') + file('doc_fill', '회의록.txt', ' in') + '</div></div>' +
      '<div class="nd-page p-net" data-p="net"><div class="nh"><h6>Wi-Fi</h6><span>Wi-Fi 설정…</span></div><div class="two">' +
      dev('wifi', '우리 집', 1) + dev('wifi', '사무실 5G', 0, ic('lock_fill', 'lk')) + dev('wifi', '카페 손님용') + dev('wifi', '회의실', 0, ic('lock_fill', 'lk')) + dev('wifi', '옆집', 0, ic('lock_fill', 'lk')) + '</div></div>' +
      '</div><i class="nd-pin"></i></div></div></div>';
  }

  function setup(el) {
    var maxK = parseFloat(el.dataset.max || 1);
    function fit() { el.style.setProperty('--k', Math.min(maxK, el.clientWidth / 628).toFixed(4)); }
    el.ndOpen = function (on) { el.classList.toggle('is-open', on); };
    el.innerHTML = html();
    var typer = null;
    function type() {
      var out = el.querySelector('.p-memo .txt'), n = 0;
      clearInterval(typer); out.textContent = '';
      if (matchMedia('(prefers-reduced-motion:reduce)').matches) { out.textContent = MEMO; return; }
      typer = setInterval(function () { out.textContent = MEMO.slice(0, ++n); if (n >= MEMO.length) clearInterval(typer); }, 75);
    }
    el.ndTab = function (t) {
      if (TABS.indexOf(t) < 0 || el.dataset.tab === t && el.querySelector('.nd-page.on')) return;
      el.dataset.tab = t;
      el.querySelectorAll('.nd-tab[data-t]').forEach(function (b) { b.classList.toggle('on', b.dataset.t === t); });
      el.querySelectorAll('.nd-page').forEach(function (p) { p.classList.toggle('on', p.dataset.p === t); });
      if (t === 'memo') type(); else clearInterval(typer);
    };
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.nd-tab[data-t]');
      if (b && !el.hasAttribute('data-locked')) { el.ndTab(b.dataset.t); el.dispatchEvent(new CustomEvent('nd-pick', { detail: b.dataset.t })); }
    });
    fit(); new ResizeObserver(fit).observe(el);
    el.ndTab(el.dataset.tab || 'music');
    if (el.hasAttribute('data-open')) el.ndOpen(true);
  }
  document.querySelectorAll('[data-nd]').forEach(setup);
})();

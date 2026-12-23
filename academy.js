/* 목수이야기 출발지점 배경 — 목공 학원 정문 (지어낸 학원)
 * 크기 1400 × 400, 가운데(x=700)가 출발 간판 자리, 맨 아래(y=400)가 땅.
 * 간판 글씨는 아래 「목공 학원」을 바꾸면 된다. window.ACADEMY = SVG 글 */
(function () {
  var K = '#23262B', O = 'stroke="' + K + '" stroke-width="4" stroke-linejoin="round"';
  function planksV(x, y, w, h, c1, c2, step) {   /* 세로 널빤지 */
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c1 + '"/>';
    for (var i = x + step; i < x + w; i += step) s += '<rect x="' + i + '" y="' + y + '" width="3" height="' + h + '" fill="' + c2 + '"/>';
    return s;
  }
  function planksH(x, y, w, h, c1, c2, step) {   /* 가로 널빤지 */
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c1 + '"/>';
    for (var i = y + step; i < y + h; i += step) s += '<rect x="' + x + '" y="' + i + '" width="' + w + '" height="3" fill="' + c2 + '"/>';
    return s;
  }
  function tree(cx, cy, r, c) {                  /* 뭉게 나무 (도트풍 원 묶음) */
    return '<g fill="' + c + '" ' + O + '><circle cx="' + (cx - r * .7) + '" cy="' + (cy + r * .2) + '" r="' + r * .7 + '"/><circle cx="' + (cx + r * .7) + '" cy="' + (cy + r * .25) + '" r="' + r * .72 + '"/><circle cx="' + cx + '" cy="' + (cy - r * .25) + '" r="' + r * .85 + '"/></g>' +
           '<g fill="' + c + '"><circle cx="' + (cx - r * .7) + '" cy="' + (cy + r * .2) + '" r="' + (r * .7 - 2) + '"/><circle cx="' + (cx + r * .7) + '" cy="' + (cy + r * .25) + '" r="' + (r * .72 - 2) + '"/></g>' +
           '<circle cx="' + (cx - r * .25) + '" cy="' + (cy - r * .45) + '" r="' + r * .22 + '" fill="#fff" opacity=".18"/>';
  }
  var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 400" class="academy-svg">';

  /* 뒤 숲 */
  s += tree(250, 150, 90, '#4E9A55') + tree(470, 120, 110, '#3F8A4A') + tree(900, 110, 120, '#3F8A4A') + tree(1130, 140, 95, '#4E9A55') + tree(700, 150, 90, '#5BAA5E');

  /* 오른쪽 차고 (열린 지붕 창고) — 각재 기둥 + 널빤지 지붕, 안에 쌓인 목재 */
  s += '<rect x="1000" y="262" width="360" height="138" fill="#5A4636"/>';
  s += planksH(1040, 330, 120, 50, '#D9A66A', '#B07B45', 10) + '<rect x="1040" y="330" width="120" height="50" fill="none" ' + O + '/>';
  s += planksH(1180, 350, 70, 30, '#E2B57E', '#B07B45', 10) + '<rect x="1180" y="350" width="70" height="30" fill="none" ' + O + '/>';
  s += planksH(990, 236, 380, 30, '#A9774A', '#7E5432', 10) + '<rect x="990" y="236" width="380" height="30" fill="none" ' + O + '/>';
  [1004, 1180, 1352].forEach(function (x) { s += '<rect x="' + x + '" y="266" width="14" height="134" fill="#8A5A30" ' + O + '/>'; });

  /* 나무 전봇대 + 전선 */
  s += '<rect x="1100" y="20" width="16" height="380" fill="#8A6A4A" ' + O + '/>' + '<rect x="1084" y="46" width="48" height="10" fill="#8A6A4A" ' + O + '/>';
  s += '<path d="M1092,50 Q1060,60 1040,40 M1124,50 Q1250,80 1400,64 M1108,50 Q1250,10 1400,30" stroke="' + K + '" stroke-width="2" fill="none"/>';

  /* 왼쪽 컨테이너 — 회청색으로 칠한 세로 널빤지 */
  s += planksV(40, 268, 300, 132, '#7C8D9C', '#5F7080', 14) + '<rect x="40" y="268" width="300" height="132" fill="none" ' + O + '/>';
  s += '<rect x="34" y="258" width="312" height="14" fill="#6A7B8A" ' + O + '/>';
  s += '<rect x="250" y="300" width="56" height="40" fill="#BFE4F7" ' + O + '/><path d="M278,300 v40" stroke="' + K + '" stroke-width="3"/>';
  s += planksV(70, 310, 50, 90, '#9AAAB8', '#7C8D9C', 12) + '<rect x="70" y="310" width="50" height="90" fill="none" ' + O + '/><circle cx="110" cy="356" r="4" fill="' + K + '"/>';
  /* 파란 물탱크(나무통) */
  s += planksV(10, 300, 40, 100, '#5B9FD0', '#3E80B0', 10) + '<rect x="10" y="300" width="40" height="100" rx="6" fill="none" ' + O + '/><rect x="6" y="292" width="48" height="10" fill="#3E80B0" ' + O + '/>';

  /* 정문 — 굵은 각재 기둥 두 개 */
  s += '<rect x="352" y="24" width="24" height="376" fill="#B9824F" ' + O + '/><rect x="360" y="24" width="5" height="376" fill="#D9A66A"/>';
  s += '<rect x="1024" y="24" width="24" height="376" fill="#B9824F" ' + O + '/><rect x="1032" y="24" width="5" height="376" fill="#D9A66A"/>';
  s += '<rect x="346" y="388" width="36" height="12" fill="#8A5A30" ' + O + '/><rect x="1018" y="388" width="36" height="12" fill="#8A5A30" ' + O + '/>';
  /* 보 + 받침 */
  s += '<rect x="340" y="16" width="720" height="14" fill="#8A5A30" ' + O + '/>';
  s += '<path d="M376,110 l26,-26 M1024,110 l-26,-26" stroke="#8A5A30" stroke-width="10"/><path d="M376,110 l26,-26 M1024,110 l-26,-26" stroke="' + K + '" stroke-width="2" fill="none"/>';

  /* 간판 — 브라운으로 칠한 가로 널빤지, 크림색 글씨 */
  s += planksH(376, 30, 648, 76, '#6F4524', '#573418', 25);
  s += '<rect x="376" y="30" width="648" height="76" fill="none" ' + O + '/><rect x="384" y="38" width="632" height="60" fill="none" stroke="#E3C08F" stroke-width="2" stroke-dasharray="6 5"/>';
  /* 못 자국 */
  [[392, 46], [1008, 46], [392, 90], [1008, 90]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#E3C08F"/>'; });
  /* 톱 그림 (간판 왼쪽) */
  s += '<g transform="translate(440,68)" fill="#F3E6C8"><path d="M-14,-10 L44,2 V12 H-14Z"/><path d="M-14,12 l4,6 4,-6 4,6 4,-6 4,6 4,-6 4,6 4,-6 4,6 4,-6 4,6 4,-6 4,6 4,-6z"/><path fill-rule="evenodd" d="M-40,-16 H-12 V18 H-40Z M-32,-7 V9 H-21 V-7Z"/></g>';
  s += '<text x="720" y="72" text-anchor="middle" font-family="Galmuri14,Galmuri11,sans-serif" font-size="34" fill="#FFF6E2" stroke="#2E1A0C" stroke-width="5" paint-order="stroke" letter-spacing="3">목공 학원</text>';
  s += '<text x="720" y="94" text-anchor="middle" font-family="Galmuri11,sans-serif" font-size="12" fill="#F0D9B5" letter-spacing="2">WOODWORKING ACADEMY</text>';

  /* 노란 승합차 — 노랗게 칠한 나무 상자 차 */
  s += planksH(1150, 300, 230, 84, '#F2C230', '#D4A21C', 14) + '<path d="M1150,300 H1380 V384 H1150Z" fill="none" ' + O + '/>';
  s += '<path d="M1150,300 Q1150,284 1170,284 H1360 Q1380,284 1380,300" fill="#F2C230" ' + O + '/>';
  s += '<rect x="1164" y="306" width="60" height="34" fill="#BFE4F7" ' + O + '/><rect x="1236" y="306" width="60" height="34" fill="#BFE4F7" ' + O + '/><rect x="1308" y="306" width="60" height="34" fill="#BFE4F7" ' + O + '/>';
  s += '<rect x="1160" y="350" width="34" height="10" fill="#fff" ' + O + '/>';
  s += '<circle cx="1196" cy="386" r="16" fill="#3A3A3A" ' + O + '/><circle cx="1196" cy="386" r="6" fill="#B9824F"/><circle cx="1334" cy="386" r="16" fill="#3A3A3A" ' + O + '/><circle cx="1334" cy="386" r="6" fill="#B9824F"/>';
  s += '<rect x="1180" y="278" width="12" height="8" fill="#F28C28" ' + O + '/><rect x="1340" y="278" width="12" height="8" fill="#F28C28" ' + O + '/>';

  /* 앞 흰 볼라드 (나무 말뚝) */
  s += '<rect x="900" y="300" width="16" height="100" fill="#F3EEE4" ' + O + '/><rect x="900" y="318" width="16" height="8" fill="#E25B4B"/>';

  s += '</svg>';
  window.ACADEMY = s;
})();

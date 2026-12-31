/* 억지 설득기 — 「오늘의 억지 판결문」 Canvas PNG 카드 렌더러 (외부 이미지/폰트 없음) */
(function () {
  'use strict';

  var W = 1080;
  var H = 1350;
  var FONT = "'Noto Sans CJK KR', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Nanum Gothic', sans-serif";
  var INK = '#1c1a17';
  var INK_SOFT = '#5f574c';
  var PAPER = '#f7f1e3';
  var PAPER_2 = '#fffdf6';
  var YELLOW = '#ffd447';
  var RED = '#e0352b';
  var GOLD = '#c99400';

  function roundRect(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/);
    var lines = [];
    var cur = '';
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (!w) continue;
      var test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width <= maxWidth) {
        cur = test;
      } else {
        if (cur) lines.push(cur);
        if (ctx.measureText(w).width > maxWidth) {
          var chunk = '';
          for (var j = 0; j < w.length; j++) {
            var t2 = chunk + w[j];
            if (ctx.measureText(t2).width <= maxWidth) {
              chunk = t2;
            } else {
              if (chunk) lines.push(chunk);
              chunk = w[j];
            }
          }
          cur = chunk;
        } else {
          cur = w;
        }
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function fitFont(ctx, text, weight, size, maxWidth, minSize) {
    var s = size;
    while (s > minSize) {
      ctx.font = weight + ' ' + s + 'px ' + FONT;
      if (ctx.measureText(text).width <= maxWidth) break;
      s -= 2;
    }
    return s;
  }

  /* 손그림 낙서 훈수꾼 얼굴 (캔버스 벡터) */
  function drawDoodle(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // antenna
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(60, 16);
    ctx.lineTo(60, 2);
    ctx.stroke();
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.arc(60, 2, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // head (wobbly rounded CRT)
    ctx.fillStyle = PAPER_2;
    ctx.beginPath();
    ctx.moveTo(14, 28);
    ctx.quadraticCurveTo(12, 14, 28, 13);
    ctx.quadraticCurveTo(60, 9, 92, 13);
    ctx.quadraticCurveTo(108, 14, 106, 28);
    ctx.lineTo(105, 86);
    ctx.quadraticCurveTo(105, 106, 84, 108);
    ctx.quadraticCurveTo(60, 112, 36, 108);
    ctx.quadraticCurveTo(15, 106, 15, 86);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // cheeks
    ctx.fillStyle = 'rgba(224, 53, 43, 0.22)';
    ctx.beginPath();
    ctx.ellipse(28, 76, 9, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(92, 76, 9, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // smug eyes
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(42, 48, 5, 0, Math.PI * 2);
    ctx.fillStyle = INK;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(78, 48, 5, 0, Math.PI * 2);
    ctx.fill();
    // eyelids
    ctx.beginPath();
    ctx.moveTo(33, 42);
    ctx.quadraticCurveTo(42, 37, 51, 42);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(69, 42);
    ctx.quadraticCurveTo(78, 37, 87, 42);
    ctx.stroke();
    // smirk
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(36, 76);
    ctx.quadraticCurveTo(60, 88, 84, 70);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(84, 70);
    ctx.quadraticCurveTo(92, 66, 90, 76);
    ctx.stroke();

    ctx.restore();
  }

  function drawStamp(ctx, cx, cy, r, mainText, subText) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-12 * Math.PI / 180);
    ctx.lineCap = 'round';

    ctx.fillStyle = 'rgba(255, 250, 230, 0.94)';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r - 20, 0, Math.PI * 2);
    ctx.stroke();

    // small diamonds
    ctx.fillStyle = GOLD;
    [0, 60, 120, 180, 240, 300].forEach(function (deg) {
      var a = (deg - 90) * Math.PI / 180;
      var dx = Math.cos(a) * (r - 10);
      var dy = Math.sin(a) * (r - 10);
      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(a + Math.PI / 4);
      ctx.fillRect(-5, -5, 10, 10);
      ctx.restore();
    });

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = GOLD;
    var ms = fitFont(ctx, mainText, '900', Math.round(r * 0.36), (r - 34) * 1.72, 24);
    ctx.font = '900 ' + ms + 'px ' + FONT;
    ctx.fillText(mainText, 0, -r * 0.12);

    ctx.fillStyle = INK;
    var ss = fitFont(ctx, subText, '900', Math.round(r * 0.2), (r - 30) * 1.75, 16);
    ctx.font = '900 ' + ss + 'px ' + FONT;
    ctx.fillText(subText, 0, r * 0.26);

    ctx.restore();
  }

  function drawSparkle(ctx, x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-s, 0); ctx.lineTo(s, 0);
    ctx.moveTo(0, -s); ctx.lineTo(0, s);
    ctx.moveTo(-s * 0.6, -s * 0.6); ctx.lineTo(s * 0.6, s * 0.6);
    ctx.moveTo(s * 0.6, -s * 0.6); ctx.lineTo(-s * 0.6, s * 0.6);
    ctx.stroke();
    ctx.restore();
  }

  /* data: { dateText, rankTitle, tierLabel, rounds, quote, quoteQuestion, quoteChoice, stampMain, stampSub, disclaimer } */
  function draw(canvas, data) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return false;
    canvas.width = W;
    canvas.height = H;
    ctx.clearRect(0, 0, W, H);

    // paper
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(28, 26, 23, 0.05)';
    ctx.lineWidth = 2;
    for (var ly = 60; ly < H; ly += 36) {
      ctx.beginPath();
      ctx.moveTo(0, ly);
      ctx.lineTo(W, ly);
      ctx.stroke();
    }
    // accent blobs
    ctx.fillStyle = 'rgba(255, 212, 71, 0.32)';
    ctx.beginPath();
    ctx.arc(960, 120, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(47, 111, 237, 0.08)';
    ctx.beginPath();
    ctx.arc(90, 1260, 170, 0, Math.PI * 2);
    ctx.fill();

    // border
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    roundRect(ctx, 26, 26, W - 52, H - 52, 32);
    ctx.stroke();

    // header
    drawDoodle(ctx, 62, 64, 0.98);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = INK;
    ctx.font = '900 58px ' + FONT;
    ctx.fillText('오늘의 억지 판결문', 202, 116);
    ctx.fillStyle = INK_SOFT;
    ctx.font = '800 26px ' + FONT;
    ctx.fillText('억지 설득기 · AI 훈수 차단소', 206, 158);

    ctx.textAlign = 'right';
    ctx.fillStyle = INK;
    ctx.font = '800 27px ' + FONT;
    ctx.fillText(data.dateText || '', 1010, 112);
    ctx.fillStyle = INK_SOFT;
    ctx.font = '700 22px ' + FONT;
    ctx.fillText('훈수 방어 ' + (data.rounds || 0) + '회 · 억지 게이지 100%', 1010, 148);

    // dashed divider
    ctx.strokeStyle = 'rgba(28, 26, 23, 0.55)';
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 12]);
    ctx.beginPath();
    ctx.moveTo(66, 198);
    ctx.lineTo(1014, 198);
    ctx.stroke();
    ctx.setLineDash([]);

    // rank section
    ctx.textAlign = 'left';
    ctx.fillStyle = INK_SOFT;
    ctx.font = '800 30px ' + FONT;
    ctx.fillText('오늘의 칭호', 74, 262);

    // tier badge (right)
    var badge = '방어 등급 · ' + (data.tierLabel || '');
    ctx.font = '900 28px ' + FONT;
    var bw = ctx.measureText(badge).width + 44;
    roundRect(ctx, 1012 - bw, 228, bw, 50, 25);
    ctx.fillStyle = YELLOW;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badge, 1012 - bw / 2, 254);
    ctx.textBaseline = 'alphabetic';

    // rank title with highlighter
    ctx.textAlign = 'left';
    var rankText = data.rankTitle || '';
    var rs = fitFont(ctx, rankText, '900', 78, 900, 40);
    ctx.font = '900 ' + rs + 'px ' + FONT;
    var rw = ctx.measureText(rankText).width;
    ctx.fillStyle = 'rgba(255, 212, 71, 0.78)';
    roundRect(ctx, 68, 326, Math.min(920, rw + 22), 34, 8);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.fillText(rankText, 76, 352);

    // stats boxes
    var boxes = [
      { label: '억지 게이지', value: '100%' },
      { label: '훈수 방어', value: (data.rounds || 0) + '회' },
      { label: '최종 판정', value: data.stampSub || '오늘 방송 종료 승인' }
    ];
    var bx = 72, by = 392, bwid = 300, bh = 122, bgap = 18;
    for (var i = 0; i < boxes.length; i++) {
      var x = bx + i * (bwid + bgap);
      roundRect(ctx, x, by, bwid, bh, 18);
      ctx.fillStyle = PAPER_2;
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = INK_SOFT;
      ctx.font = '800 25px ' + FONT;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(boxes[i].label, x + 22, by + 40);
      ctx.fillStyle = INK;
      var vs = fitFont(ctx, boxes[i].value, '900', 46, bwid - 40, 26);
      ctx.font = '900 ' + vs + 'px ' + FONT;
      ctx.fillText(boxes[i].value, x + 22, by + 98);
    }

    // quote box
    var qx = 72, qy = 538, qw = 936;
    var qPad = 36;
    var quote = data.quote || '';
    var qFont = 46;
    ctx.font = '900 ' + qFont + 'px ' + FONT;
    var qLines = wrapText(ctx, quote, qw - qPad * 2 - 18);
    if (qLines.length > 3) {
      qFont = 38;
      ctx.font = '900 ' + qFont + 'px ' + FONT;
      qLines = wrapText(ctx, quote, qw - qPad * 2 - 18);
    }
    if (qLines.length > 4) {
      qFont = 32;
      ctx.font = '900 ' + qFont + 'px ' + FONT;
      qLines = wrapText(ctx, quote, qw - qPad * 2 - 18);
    }
    var qLineH = Math.round(qFont * 1.42);
    var qh = 82 + qLines.length * qLineH + 46;
    roundRect(ctx, qx, qy, qw, qh, 22);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.stroke();
    // accent bar
    ctx.fillStyle = RED;
    roundRect(ctx, qx, qy, 20, qh, 8);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = RED;
    ctx.font = '900 28px ' + FONT;
    ctx.fillText('오늘의 억지 명언', qx + qPad + 14, qy + 48);

    ctx.fillStyle = INK;
    ctx.font = '900 ' + qFont + 'px ' + FONT;
    for (var li = 0; li < qLines.length; li++) {
      ctx.fillText(qLines[li], qx + qPad + 14, qy + 48 + 26 + (li + 1) * qLineH - 12);
    }
    ctx.fillStyle = INK_SOFT;
    ctx.font = '800 26px ' + FONT;
    ctx.textAlign = 'right';
    ctx.fillText('— AI 훈수꾼', qx + qw - qPad, qy + qh - 26);

    // question line under quote box
    var qyEnd = qy + qh + 26;
    if (data.quoteQuestion) {
      ctx.textAlign = 'left';
      ctx.fillStyle = INK_SOFT;
      ctx.font = '700 27px ' + FONT;
      var ql = wrapText(ctx, 'Q. ' + data.quoteQuestion, qw);
      if (ql.length > 2) ql = ql.slice(0, 2);
      for (var qi = 0; qi < ql.length; qi++) {
        ctx.fillText(ql[qi], qx + 6, qyEnd + qi * 38);
      }
      qyEnd += ql.length * 38;
    }

    // stamp (lower right)
    var stampR = 128;
    var stampCy = Math.max(qyEnd + 130, 1040);
    if (stampCy + stampR > 1200) stampCy = 1200 - stampR;
    drawStamp(ctx, 842, stampCy, stampR, data.stampMain || '억지 판결 확정', data.stampSub || '오늘 방송 종료 승인');

    // doodle sparkles + handwritten line (lower left)
    drawSparkle(ctx, 140, stampCy - 82, 14, GOLD);
    drawSparkle(ctx, 640, stampCy - 108, 10, RED);
    drawSparkle(ctx, 660, stampCy + 40, 8, GOLD);

    ctx.save();
    ctx.translate(92, stampCy + 4);
    ctx.rotate(-3 * Math.PI / 180);
    ctx.textAlign = 'left';
    ctx.fillStyle = INK;
    ctx.font = '900 34px ' + FONT;
    ctx.fillText('오늘도 억지에 당첨되셨습니다 ㅋㅋ', 0, 0);
    ctx.fillStyle = INK_SOFT;
    ctx.font = '800 26px ' + FONT;
    ctx.fillText('방어 ' + (data.rounds || 0) + '회 · 판정 「' + (data.stampSub || '오늘 방송 종료 승인') + '」', 0, 46);
    ctx.restore();

    // footer
    ctx.strokeStyle = 'rgba(28, 26, 23, 0.55)';
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 12]);
    ctx.beginPath();
    ctx.moveTo(66, 1222);
    ctx.lineTo(1014, 1222);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = 'center';
    ctx.fillStyle = INK;
    ctx.font = '900 25px ' + FONT;
    ctx.fillText('억지 설득기 · AI 훈수 차단소', W / 2, 1268);
    ctx.fillStyle = INK_SOFT;
    ctx.font = '700 21px ' + FONT;
    ctx.fillText(data.disclaimer || '팬메이드 오리지널 패러디 게임 · 광고 없음 · 데이터 수집 없음 · 특정 인물과 공식 제휴 없음', W / 2, 1304);

    return true;
  }

  window.ChimCard = { WIDTH: W, HEIGHT: H, draw: draw };
})();

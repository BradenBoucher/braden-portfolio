// ColorCoded Music "Play" demo: the opening of Burgmuller's Arabesque (public domain) as falling notes.
// Ported from the color-coded.app site (PlaySection.tsx), which uses the same note data as the iOS app.
// Event: [start, duration, midi, letter, alter, hand, gap]. Times are sixteenth notes.
(function () {
  "use strict";
  var BAR_UNITS = 8, TOTAL_UNITS = 80, TEMPO_BPM = 152;
  var EVENTS = [[0.0,4.0,57,"A",0,"L",4.0],[0.0,4.0,60,"C",0,"L",4.0],[0.0,4.0,64,"E",0,"L",4.0],[4.0,4.0,57,"A",0,"L",4.0],[4.0,4.0,60,"C",0,"L",4.0],[4.0,4.0,64,"E",0,"L",4.0],[8.0,4.0,57,"A",0,"L",4.0],[8.0,4.0,60,"C",0,"L",4.0],[8.0,4.0,64,"E",0,"L",4.0],[12.0,4.0,57,"A",0,"L",4.0],[12.0,4.0,60,"C",0,"L",4.0],[12.0,4.0,64,"E",0,"L",4.0],[16.0,4.0,57,"A",0,"L",4.0],[16.0,4.0,60,"C",0,"L",4.0],[16.0,4.0,64,"E",0,"L",4.0],[16.0,1.0,69,"A",0,"R",4.0],[17.0,1.0,71,"B",0,"R",2.0],[18.0,1.0,72,"C",0,"R",8.0],[19.0,1.0,71,"B",0,"R",6.0],[20.0,4.0,57,"A",0,"L",4.0],[20.0,4.0,60,"C",0,"L",4.0],[20.0,4.0,64,"E",0,"L",4.0],[20.0,2.0,69,"A",0,"R",4.0],[24.0,4.0,57,"A",0,"L",4.0],[24.0,4.0,60,"C",0,"L",4.0],[24.0,4.0,64,"E",0,"L",4.0],[24.0,1.0,69,"A",0,"R",56.0],[25.0,1.0,71,"B",0,"R",56.0],[26.0,1.0,72,"C",0,"R",46.0],[27.0,1.0,74,"D",0,"R",5.0],[28.0,4.0,57,"A",0,"L",4.0],[28.0,4.0,60,"C",0,"L",12.0],[28.0,4.0,64,"E",0,"L",12.0],[28.0,2.0,76,"E",0,"R",5.0],[32.0,4.0,57,"A",0,"L",4.0],[32.0,4.0,62,"D",0,"L",4.0],[32.0,4.0,65,"F",0,"L",4.0],[32.0,1.0,74,"D",0,"R",24.0],[33.0,1.0,76,"E",0,"R",17.0],[34.0,1.0,77,"F",0,"R",20.0],[35.0,1.0,79,"G",0,"R",31.0],[36.0,4.0,57,"A",0,"L",4.0],[36.0,4.0,62,"D",0,"L",60.0],[36.0,4.0,65,"F",0,"L",20.0],[36.0,2.0,81,"A",0,"R",4.0],[40.0,4.0,57,"A",0,"L",4.0],[40.0,4.0,60,"C",0,"L",4.0],[40.0,4.0,64,"E",0,"L",4.0],[40.0,1.0,81,"A",0,"R",60.0],[41.0,1.0,83,"B",0,"R",64.0],[42.0,1.0,84,"C",0,"R",64.0],[43.0,1.0,86,"D",0,"R",64.0],[44.0,4.0,57,"A",0,"L",36.0],[44.0,4.0,60,"C",0,"L",4.0],[44.0,4.0,64,"E",0,"L",4.0],[44.0,2.0,88,"E",0,"R",64.0],[48.0,4.0,55,"G",0,"L",4.0],[48.0,4.0,60,"C",0,"L",4.0],[48.0,4.0,64,"E",0,"L",4.0],[50.0,2.0,76,"E",0,"R",2.0],[52.0,4.0,55,"G",0,"L",4.0],[52.0,4.0,60,"C",0,"L",20.0],[52.0,4.0,64,"E",0,"L",20.0],[52.0,2.0,76,"E",0,"R",18.0],[54.0,2.0,77,"F",0,"R",44.0],[56.0,4.0,55,"G",0,"L",4.0],[56.0,4.0,59,"B",0,"L",4.0],[56.0,4.0,65,"F",0,"L",4.0],[56.0,2.0,74,"D",0,"R",4.0],[60.0,4.0,55,"G",0,"L",4.0],[60.0,4.0,59,"B",0,"L",4.0],[60.0,4.0,65,"F",0,"L",4.0],[60.0,4.0,74,"D",0,"R",4.0],[64.0,4.0,55,"G",0,"L",4.0],[64.0,4.0,59,"B",0,"L",4.0],[64.0,4.0,65,"F",0,"L",4.0],[64.0,2.0,74,"D",0,"R",4.0],[66.0,2.0,79,"G",0,"R",33.0],[68.0,4.0,55,"G",0,"L",44.0],[68.0,4.0,59,"B",0,"L",52.0],[68.0,4.0,65,"F",0,"L",28.0],[68.0,2.0,74,"D",0,"R",23.0],[70.0,2.0,76,"E",0,"R",6.0],[72.0,2.0,60,"C",0,"L",8.0],[72.0,2.0,64,"E",0,"L",4.0],[72.0,2.0,72,"C",0,"R",10.0],[76.0,4.0,64,"E",0,"L",4.0],[76.0,4.0,76,"E",0,"R",16.0]];
  var NOTE = { C: "#E0292E", D: "#F28014", E: "#F7D11F", F: "#33B83D", G: "#00ADC7", A: "#1F5CEB", B: "#B838DB" };
  var INK = "#1b1b1f", PAPER = "#f4f6ff", BAR = "#d9deed", NUM = "#8287a3", BLACK_KEY = "#2b2b36";
  var LINE_W = 2.5, LIFT = 3, LEAD_IN = 5, TAIL = 3;
  var FONT = "'Hind', ui-rounded, system-ui, sans-serif";
  var BLACK_STEPS = [1, 3, 6, 8, 10];
  function isBlack(m) { return BLACK_STEPS.indexOf(((m % 12) + 12) % 12) >= 0; }

  function rrect(x, y, w, h, r) {
    return function (ctx, dy) {
      var rr = Math.max(0, Math.min(r, w / 2, h / 2));
      ctx.beginPath();
      ctx.moveTo(x + rr, y + dy);
      ctx.arcTo(x + w, y + dy, x + w, y + h + dy, rr);
      ctx.arcTo(x + w, y + h + dy, x, y + h + dy, rr);
      ctx.arcTo(x, y + h + dy, x, y + dy, rr);
      ctx.arcTo(x, y + dy, x + w, y + dy, rr);
      ctx.closePath();
    };
  }
  // Letter chip; kind > 0 points up (sharp), kind < 0 points down (flat).
  function chip(cx, y, w, h, kind) {
    var x = cx - w / 2, r = Math.min(w, h) * 0.34, p = Math.min(h, w * 1.1) * 0.34;
    if (kind === 0) return rrect(x, y, w, h, r * 1.25);
    return function (ctx, dy) {
      var Y = y + dy;
      ctx.beginPath();
      if (kind > 0) {
        ctx.moveTo(x, Y + h - r); ctx.lineTo(x, Y + p); ctx.lineTo(cx, Y - p * 0.55); ctx.lineTo(x + w, Y + p); ctx.lineTo(x + w, Y + h - r);
        ctx.quadraticCurveTo(x + w, Y + h, x + w - r, Y + h); ctx.lineTo(x + r, Y + h); ctx.quadraticCurveTo(x, Y + h, x, Y + h - r);
      } else {
        ctx.moveTo(x, Y + r); ctx.quadraticCurveTo(x, Y, x + r, Y); ctx.lineTo(x + w - r, Y); ctx.quadraticCurveTo(x + w, Y, x + w, Y + r);
        ctx.lineTo(x + w, Y + h - p); ctx.lineTo(cx, Y + h + p * 0.55); ctx.lineTo(x, Y + h - p);
      }
      ctx.closePath();
    };
  }
  function keyShape(x, y, w, h, r) {
    return function (ctx, dy) {
      var Y = y + dy;
      ctx.beginPath();
      ctx.moveTo(x, Y); ctx.lineTo(x + w, Y); ctx.lineTo(x + w, Y + h - r);
      ctx.quadraticCurveTo(x + w, Y + h, x + w - r, Y + h); ctx.lineTo(x + r, Y + h);
      ctx.quadraticCurveTo(x, Y + h, x, Y + h - r); ctx.closePath();
    };
  }
  // Hard shadow, flat fill, thick outline.
  function sticker(ctx, path, fill) {
    path(ctx, LIFT); ctx.fillStyle = INK; ctx.fill();
    path(ctx, 0); ctx.fillStyle = fill; ctx.fill();
    ctx.lineWidth = LINE_W; ctx.lineJoin = "round"; ctx.strokeStyle = INK; ctx.stroke();
  }

  var loMidi = 127, hiMidi = 0, i;
  for (i = 0; i < EVENTS.length; i++) { loMidi = Math.min(loMidi, EVENTS[i][2]); hiMidi = Math.max(hiMidi, EVENTS[i][2]); }
  var LO = Math.floor(loMidi / 12) * 12, HI = Math.floor(hiMidi / 12) * 12 + 11;
  var WHITES = [], WHITE_INDEX = {};
  for (var m0 = LO; m0 <= HI; m0++) if (!isBlack(m0)) { WHITE_INDEX[m0] = WHITES.length; WHITES.push(m0); }

  function draw(ctx, W, H, t) {
    ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
    var ww = W / WHITES.length;
    function keyRect(m) {
      var idx = WHITE_INDEX[m];
      if (idx !== undefined) return [idx * ww, ww];
      var left = WHITE_INDEX[m - 1] || 0;
      return [(left + 1) * ww - ww * 0.3, ww * 0.6];
    }
    var kh = Math.min(130, H * 0.26), top = H - kh - 6;
    var span = BAR_UNITS * 1.6, px = top / span;

    ctx.font = "700 12px " + FONT;
    ctx.textBaseline = "middle";
    for (var b = 0; b * BAR_UNITS <= TOTAL_UNITS; b++) {
      var bt = b * BAR_UNITS;
      if (bt + BAR_UNITS < t || bt > t + span) continue;
      var y = top - (bt - t) * px;
      ctx.save(); ctx.setLineDash([2, 7]); ctx.lineCap = "round"; ctx.lineWidth = 2; ctx.strokeStyle = BAR;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); ctx.restore();
      if (bt < TOTAL_UNITS) { ctx.fillStyle = NUM; ctx.textAlign = "left"; ctx.fillText(String(b + 1), 6, y - 10); }
    }

    // White-key notes first, black-key notes on top; later notes under earlier ones.
    var visible = EVENTS.filter(function (e) { return e[0] <= t + span && e[0] + e[1] >= t - 1; });
    var rev = visible.slice().reverse();
    var ordered = rev.filter(function (e) { return !isBlack(e[2]); }).concat(rev.filter(function (e) { return isBlack(e[2]); }));
    var down = {};
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, top); ctx.clip();
    ordered.forEach(function (e) {
      var et = e[0], dur = e[1], midi = e[2], letter = e[3], alter = e[4], hand = e[5], gap = e[6];
      var kr = keyRect(midi), kx = kr[0], kw = kr[1];
      var blk = isBlack(midi), cx = kx + kw / 2, col = NOTE[letter] || "#888";
      var hw = blk ? Math.max(16, Math.min(26, ww * 0.72)) : Math.max(20, Math.min(34, ww - 3));
      var room = gap > 0 ? gap * px - LIFT - 2 : 1000;
      var natural = blk ? hw * 1.15 : hw * 0.95;
      var hh = Math.max(12, Math.min(22, natural, room));
      var tw = hw - 4;
      var y1 = top - (et - t) * px;
      var len = Math.max(dur * px - 1.5, hh);
      if (et <= t && t < et + dur) down[midi] = col;
      if (len > hh + 3) sticker(ctx, rrect(cx - tw / 2, y1 - len, tw, len - hh / 2, Math.min(8, tw / 2)), col);
      var kind = alter > 0 ? 1 : alter < 0 ? -1 : 0;
      sticker(ctx, chip(cx, y1 - hh - LIFT, hw, hh, kind), col);
      if (hand === "L") {
        chip(cx, y1 - hh - LIFT + 3.2, hw - 6.4, hh - 6.4, kind)(ctx, 0);
        ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.stroke();
      }
      var fs = Math.min(hh * 0.66, hw * 0.62);
      ctx.font = "700 " + fs + "px " + FONT;
      ctx.fillStyle = INK; ctx.textAlign = "center"; ctx.fillText(letter, cx, y1 - hh / 2 - LIFT + 0.5);
    });
    ctx.restore();

    // Keyboard: outlined keys that take the note's color and drop onto their shadow when played.
    WHITES.forEach(function (m) {
      var kr = keyRect(m), kx = kr[0], kw = kr[1], on = down[m], d = on ? 4 : 0;
      keyShape(kx + 1.5, top, kw - 3, kh + 2, 7)(ctx, 0); ctx.fillStyle = INK; ctx.fill();
      keyShape(kx + 1.5, top + d - 4, kw - 3, kh - 2, 7)(ctx, 0); ctx.fillStyle = on || "#fff"; ctx.fill();
      ctx.lineWidth = LINE_W; ctx.strokeStyle = INK; ctx.stroke();
    });
    for (var m = LO; m <= HI; m++) {
      if (!isBlack(m)) continue;
      var kr2 = keyRect(m), bx = kr2[0], bw = kr2[1], on2 = down[m], d2 = on2 ? 3 : 0;
      keyShape(bx, top - 4, bw, kh * 0.62 + 3, 5)(ctx, 0); ctx.fillStyle = INK; ctx.fill();
      keyShape(bx, top - 4 + d2, bw, kh * 0.62, 5)(ctx, 0); ctx.fillStyle = on2 || BLACK_KEY; ctx.fill();
      ctx.lineWidth = LINE_W; ctx.strokeStyle = INK; ctx.stroke();
    }
    ctx.fillStyle = INK; ctx.fillRect(0, top - 5, W, 3);
  }

  // ---- Window wiring ----
  var dlg = document.getElementById("demo");
  var opener = document.getElementById("open-demo");
  if (!dlg || !opener || !dlg.showModal) return;
  var canvas = document.getElementById("demo-canvas");
  var wrap = canvas.parentNode;
  var ctx = canvas.getContext("2d");
  var bPlay = document.getElementById("demo-play"), bTempo = document.getElementById("demo-tempo"), bRestart = document.getElementById("demo-restart");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var s = { t: -LEAD_IN, playing: !reduced, fast: false, last: 0 }, W = 0, H = 0, raf = 0;

  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = wrap.clientWidth; H = Math.round(Math.max(280, Math.min(420, W * 0.52)));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(ctx, W, H, s.t);
  }
  function labels() {
    bPlay.textContent = s.playing ? "Pause" : "Play";
    bPlay.setAttribute("aria-pressed", String(s.playing));
    bTempo.textContent = s.fast ? "Full tempo" : "Half tempo";
    bTempo.setAttribute("aria-pressed", String(s.fast));
  }
  function tick(now) {
    var dt = s.last ? Math.min(now - s.last, 100) / 1000 : 0;
    s.last = now;
    if (s.playing) {
      s.t += dt * (TEMPO_BPM * 4) / 60 * (s.fast ? 1 : 0.5);
      if (s.t > TOTAL_UNITS + TAIL) s.t = -LEAD_IN;
      draw(ctx, W, H, s.t);
    }
    raf = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  opener.addEventListener("click", function () {
    dlg.showModal();
    s.t = reduced ? 20 : -LEAD_IN; s.playing = !reduced; s.last = 0;
    labels(); sizeCanvas();
    raf = requestAnimationFrame(tick);
  });
  dlg.addEventListener("close", stop);
  document.getElementById("demo-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  bPlay.addEventListener("click", function () { s.playing = !s.playing; s.last = 0; labels(); });
  bTempo.addEventListener("click", function () { s.fast = !s.fast; labels(); });
  bRestart.addEventListener("click", function () { s.t = -LEAD_IN; s.playing = true; s.last = 0; labels(); });
  window.addEventListener("resize", function () { if (dlg.open) sizeCanvas(); });
})();

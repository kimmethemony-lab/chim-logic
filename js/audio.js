/* 억지 설득기 — Web Audio API 합성 효과음 (외부 파일 없음, 사용자 제스처 전 무음) */
(function () {
  'use strict';

  var ctx = null;
  var master = null;
  var muted = false;

  function ensureCtx() {
    try {
      if (!ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.55;
        master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        var p = ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function tone(opt) {
    if (muted) return;
    var c = ensureCtx();
    if (!c) return;
    try {
      var t0 = c.currentTime + (opt.delay || 0);
      var dur = opt.dur || 0.12;
      var osc = c.createOscillator();
      var g = c.createGain();
      osc.type = opt.type || 'square';
      osc.frequency.setValueAtTime(Math.max(20, opt.freq || 440), t0);
      if (opt.to) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, opt.to), t0 + dur);
      }
      var vol = opt.vol || 0.1;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(master);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (e) { /* 조용히 무시 */ }
  }

  var api = {
    /* 첫 제스처에서 오디오 잠금 해제 시도 */
    unlock: function () {
      if (muted) return;
      ensureCtx();
    },

    isMuted: function () { return muted; },

    setMuted: function (v) {
      muted = !!v;
      if (!muted) ensureCtx();
      return muted;
    },

    toggle: function () {
      return api.setMuted(!muted);
    },

    /* 선택지 성격별 블립 */
    choice: function (type) {
      if (type === 'aggressive') {
        tone({ type: 'sawtooth', freq: 210, to: 120, dur: 0.16, vol: 0.12 });
        tone({ type: 'square', freq: 150, to: 90, dur: 0.14, vol: 0.08, delay: 0.1 });
      } else if (type === 'calm') {
        tone({ type: 'triangle', freq: 523, dur: 0.1, vol: 0.11 });
        tone({ type: 'triangle', freq: 659, dur: 0.1, vol: 0.1, delay: 0.07 });
        tone({ type: 'triangle', freq: 784, dur: 0.16, vol: 0.1, delay: 0.14 });
      } else {
        tone({ type: 'sine', freq: 440, dur: 0.09, vol: 0.12 });
        tone({ type: 'sine', freq: 587, dur: 0.12, vol: 0.11, delay: 0.07 });
      }
    },

    /* 억지 게이지 상승 */
    gain: function (amount) {
      var base = 560 + Math.min(300, (amount || 12) * 14);
      tone({ type: 'square', freq: base, to: base * 1.5, dur: 0.1, vol: 0.07, delay: 0.05 });
    },

    /* 다음 라운드 넘침 */
    next: function () {
      tone({ type: 'triangle', freq: 660, dur: 0.07, vol: 0.09 });
    },

    /* 채팅 투표 틱 */
    tick: function () {
      tone({ type: 'square', freq: 880, dur: 0.04, vol: 0.045 });
    },

    /* 채팅 투표 종료 */
    pollDone: function () {
      tone({ type: 'square', freq: 660, dur: 0.12, vol: 0.1 });
      tone({ type: 'square', freq: 880, dur: 0.16, vol: 0.1, delay: 0.12 });
      tone({ type: 'square', freq: 1100, dur: 0.22, vol: 0.1, delay: 0.24 });
    },

    /* 금빛 판결 스탬프 */
    stamp: function () {
      tone({ type: 'sawtooth', freq: 120, to: 42, dur: 0.5, vol: 0.22 });
      tone({ type: 'square', freq: 880, dur: 0.08, vol: 0.09, delay: 0.02 });
      tone({ type: 'triangle', freq: 659, dur: 0.14, vol: 0.1, delay: 0.16 });
      tone({ type: 'triangle', freq: 880, dur: 0.14, vol: 0.1, delay: 0.27 });
      tone({ type: 'triangle', freq: 1175, dur: 0.3, vol: 0.1, delay: 0.38 });
    },

    /* 복사/저장 알림 */
    blip: function () {
      tone({ type: 'sine', freq: 880, dur: 0.06, vol: 0.09 });
    },

    /* 테스트/디버그용 상태 읽기 (소리 없음) */
    state: function () {
      return ctx ? ctx.state : 'none';
    }
  };

  window.ChimAudio = api;
})();

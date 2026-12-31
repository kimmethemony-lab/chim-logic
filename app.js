/* 억지 설득기 · AI 훈수 차단소 — 게임 로직 (외부 요청/저장/추적 없음) */
(function () {
  'use strict';

  var D = window.CHIM_LOGIC_DATA;
  var Audio2 = window.ChimAudio;
  var Card = window.ChimCard;

  function $(id) { return document.getElementById(id); }

  var el = {
    app: $('app'),
    stage: $('stage'),
    gaugeBar: $('gaugeBar'),
    gaugeFill: $('gaugeFill'),
    gaugeText: $('gaugeText'),
    gainPop: $('gainPop'),
    defenseCount: $('defenseCount'),
    btnChat: $('btnChat'),
    btnSound: $('btnSound'),
    soundLabel: $('soundLabel'),
    mascotWrap: $('mascotWrap'),
    speechBubble: $('speechBubble'),
    retortTag: $('retortTag'),
    retortText: $('retortText'),
    chatPanel: $('chatPanel'),
    chatStatus: $('chatStatus'),
    chatTimer: $('chatTimer'),
    chatBar: $('chatBar'),
    btnPollStart: $('btnPollStart'),
    roundLabel: $('roundLabel'),
    dilemmaTag: $('dilemmaTag'),
    dilemmaCard: $('dilemmaCard'),
    dilemmaText: $('dilemmaText'),
    choices: $('choices'),
    choiceBtns: Array.prototype.slice.call(document.querySelectorAll('.choice-btn')),
    roundHint: $('roundHint'),
    btnNext: $('btnNext'),
    stampOverlay: $('stampOverlay'),
    goldStamp: $('goldStamp'),
    verdictScreen: $('verdictScreen'),
    verdictCard: $('verdictCard'),
    verdictRank: $('verdictRank'),
    verdictGauge: $('verdictGauge'),
    verdictRounds: $('verdictRounds'),
    verdictDate: $('verdictDate'),
    verdictQuote: $('verdictQuote'),
    verdictQuoteSrc: $('verdictQuoteSrc'),
    verdictHeadline: $('verdictHeadline'),
    btnDownload: $('btnDownload'),
    btnCopy: $('btnCopy'),
    btnRestart: $('btnRestart'),
    shareStatus: $('shareStatus'),
    footer: $('footer')
  };

  var state = {
    queue: [],
    roundIndex: 0,
    gauge: 0,
    defense: 0,
    phase: 'playing', // playing | answered | verdict
    current: null,
    history: [],
    pendingVerdict: false,
    chatMode: false,
    poll: { status: 'idle', remaining: 0, total: 10, timerId: null, lastSecond: -1 },
    muted: false,
    verdict: null,
    lastPromptIndex: -1,
    stampTimeout: null,
    verdictTimeout: null
  };

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function kstParts(d) {
    var k = new Date(d.getTime() + 9 * 3600 * 1000);
    return {
      y: k.getUTCFullYear(),
      m: pad2(k.getUTCMonth() + 1),
      d: pad2(k.getUTCDate()),
      hh: pad2(k.getUTCHours()),
      mm: pad2(k.getUTCMinutes())
    };
  }

  /* ---------- Gauge & counters ---------- */
  function setGauge(value, animate) {
    state.gauge = Math.max(0, Math.min(100, value));
    el.gaugeFill.style.width = state.gauge + '%';
    el.gaugeText.textContent = state.gauge + '%';
    el.gaugeBar.setAttribute('aria-valuenow', String(state.gauge));
    if (state.gauge >= 75) el.gaugeBar.classList.add('hot');
    else el.gaugeBar.classList.remove('hot');
    if (animate) {
      el.gaugeBar.classList.remove('pulse');
      void el.gaugeBar.offsetWidth;
      el.gaugeBar.classList.add('pulse');
    }
  }

  function setDefense(n) {
    state.defense = n;
    el.defenseCount.textContent = String(n);
  }

  function showGainPop(amount) {
    el.gainPop.textContent = '+' + amount + '%';
    el.gainPop.classList.remove('show');
    void el.gainPop.offsetWidth;
    el.gainPop.classList.add('show');
  }

  function shake(level) {
    var cls = 'shake-' + Math.max(1, Math.min(3, level || 1));
    el.stage.classList.remove('shake-1', 'shake-2', 'shake-3');
    void el.stage.offsetWidth;
    el.stage.classList.add(cls);
    window.setTimeout(function () { el.stage.classList.remove(cls); }, 560);
  }

  function setFace(face) {
    el.mascotWrap.setAttribute('data-face', face);
    el.mascotWrap.classList.remove('face-pop');
    void el.mascotWrap.offsetWidth;
    el.mascotWrap.classList.add('face-pop');
  }

  function setBubble(label, text, isOpening) {
    el.retortTag.textContent = label;
    el.retortText.textContent = text;
    if (isOpening) el.speechBubble.classList.add('is-opening');
    else el.speechBubble.classList.remove('is-opening');
    el.speechBubble.classList.remove('pop');
    void el.speechBubble.offsetWidth;
    el.speechBubble.classList.add('pop');
    el.speechBubble.scrollTop = 0;
  }

  /* ---------- Round rendering ---------- */
  function nextPromptText() {
    var prompts = D.roundPrompts;
    var idx = Math.floor(Math.random() * prompts.length);
    if (idx === state.lastPromptIndex) idx = (idx + 1) % prompts.length;
    state.lastPromptIndex = idx;
    return prompts[idx];
  }

  function renderRound() {
    state.current = state.queue[state.roundIndex % state.queue.length];
    state.phase = 'playing';
    state.pendingVerdict = false;

    el.roundLabel.textContent = '라운드 ' + pad2(state.defense + 1);
    el.dilemmaTag.textContent = state.current.tag;
    el.dilemmaText.textContent = state.current.q;
    el.dilemmaCard.classList.remove('swap');
    void el.dilemmaCard.offsetWidth;
    el.dilemmaCard.classList.add('swap');

    el.choices.classList.remove('locked');
    el.choiceBtns.forEach(function (btn) {
      btn.disabled = false;
      btn.classList.remove('selected');
      btn.setAttribute('aria-pressed', 'false');
    });

    el.btnNext.hidden = true;
    el.btnNext.classList.remove('final');
    el.roundHint.hidden = false;

    if (state.defense === 0) {
      setBubble('출근 준비', D.openingLine, true);
      setFace('smug');
    } else {
      setBubble('훈수꾼 한마디', nextPromptText(), false);
      setFace('smug');
    }

    resetPoll();
  }

  /* ---------- Choice handling ---------- */
  function onChoice(type) {
    if (state.phase !== 'playing') return;
    var meta = D.choiceMeta[type];
    var retort = state.current && state.current.retorts[type];
    if (!meta || !retort) return;

    if (Audio2) { Audio2.unlock(); Audio2.choice(type); }

    resetPoll();

    var prevGauge = state.gauge;
    state.phase = 'answered';
    state.history.push({
      id: state.current.id,
      tag: state.current.tag,
      question: state.current.q,
      choice: type,
      choiceTitle: meta.title,
      retortText: retort.text,
      face: retort.face,
      gain: retort.gain
    });

    setDefense(state.defense + 1);
    setGauge(state.gauge + retort.gain, true);
    showGainPop(retort.gain);
    if (Audio2) Audio2.gain(retort.gain);

    el.choices.classList.add('locked');
    el.choiceBtns.forEach(function (btn) {
      btn.disabled = true;
      var isSel = btn.getAttribute('data-choice') === type;
      btn.classList.toggle('selected', isSel);
      btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
    });

    var labels = { normal: '정석 훈수', aggressive: '빡침 훈수', calm: '초월 훈수' };
    setBubble(labels[type], retort.text, false);
    setFace(retort.face || 'smug');
    shake(retort.shake || 1);

    state.pendingVerdict = state.gauge >= 100;
    el.roundHint.hidden = true;
    el.btnNext.hidden = false;
    el.btnNext.classList.toggle('final', state.pendingVerdict);
    el.btnNext.textContent = state.pendingVerdict ? '억지 판결 보기 ▶' : '다음 훈수 듣기 ▶';

    void prevGauge;
  }

  function onNext() {
    if (state.phase !== 'answered') return;
    if (Audio2) Audio2.next();
    if (state.pendingVerdict) {
      showVerdict();
      return;
    }
    state.roundIndex += 1;
    renderRound();
  }

  /* ---------- Chat poll (visual only) ---------- */
  function setPollUI(status, remainingMs) {
    state.poll.status = status;
    el.chatPanel.setAttribute('data-state', status);
    if (status === 'idle') {
      el.chatStatus.textContent = '대기 중';
      el.chatTimer.textContent = String(D.chatPollSeconds);
      el.chatTimer.setAttribute('data-state', 'idle');
      el.chatBar.style.width = '100%';
      el.btnPollStart.textContent = '투표 시작';
      el.btnPollStart.disabled = false;
      return;
    }
    if (status === 'running') {
      var secs = Math.max(0, Math.ceil(remainingMs / 1000));
      el.chatTimer.textContent = String(secs);
      el.chatTimer.setAttribute('data-state', 'running');
      el.chatBar.style.width = Math.max(0, Math.min(100, (remainingMs / (state.poll.total * 1000)) * 100)) + '%';
      el.chatStatus.textContent = '투표 중! 채팅에 1·2·3을 외쳐주세요';
      el.btnPollStart.textContent = '투표 중…';
      el.btnPollStart.disabled = true;
      return;
    }
    if (status === 'done') {
      el.chatTimer.textContent = '0';
      el.chatTimer.setAttribute('data-state', 'done');
      el.chatBar.style.width = '0%';
      el.chatStatus.textContent = '투표 종료! 채팅이 고른 번호를 누르세요';
      el.btnPollStart.textContent = '한 번 더';
      el.btnPollStart.disabled = false;
    }
  }

  function clearPollTimer() {
    if (state.poll.timerId !== null) {
      window.clearInterval(state.poll.timerId);
      state.poll.timerId = null;
    }
  }

  function resetPoll() {
    clearPollTimer();
    state.poll.remaining = D.chatPollSeconds * 1000;
    state.poll.total = D.chatPollSeconds;
    state.poll.lastSecond = -1;
    setPollUI('idle', state.poll.remaining);
  }

  function startPoll() {
    if (state.poll.status === 'running') return;
    if (Audio2) Audio2.unlock();
    clearPollTimer();
    state.poll.total = D.chatPollSeconds;
    state.poll.remaining = D.chatPollSeconds * 1000;
    state.poll.lastSecond = D.chatPollSeconds;
    setPollUI('running', state.poll.remaining);
    state.poll.timerId = window.setInterval(function () {
      state.poll.remaining -= 100;
      if (state.poll.remaining <= 0) {
        state.poll.remaining = 0;
        clearPollTimer();
        setPollUI('done', 0);
        if (Audio2) Audio2.pollDone();
        return;
      }
      var secs = Math.ceil(state.poll.remaining / 1000);
      if (secs !== state.poll.lastSecond) {
        state.poll.lastSecond = secs;
        if (Audio2) Audio2.tick();
      }
      setPollUI('running', state.poll.remaining);
    }, 100);
  }

  function toggleChatMode(force) {
    state.chatMode = typeof force === 'boolean' ? force : !state.chatMode;
    el.btnChat.setAttribute('aria-pressed', state.chatMode ? 'true' : 'false');
    el.chatPanel.hidden = !state.chatMode;
    resetPoll();
    if (Audio2) Audio2.blip();
    return state.chatMode;
  }

  /* ---------- Verdict ---------- */
  function pickTier(rounds) {
    for (var i = 0; i < D.rankTiers.length; i++) {
      if (rounds <= D.rankTiers[i].maxRounds) return D.rankTiers[i];
    }
    return D.rankTiers[D.rankTiers.length - 1];
  }

  function pickFunniest(history) {
    var best = history[0];
    for (var i = 1; i < history.length; i++) {
      if (history[i].gain > best.gain) best = history[i];
    }
    return best;
  }

  function buildShareText(v) {
    return [
      '[오늘의 억지 판결문]',
      '억지 설득기 · AI 훈수 차단소',
      '칭호: ' + v.rankTitle + ' (방어 등급 · ' + v.tierLabel + ')',
      '억지 게이지 100% · 훈수 방어 ' + v.rounds + '회',
      '오늘의 억지 명언: "' + v.quote + '"',
      'Q. ' + v.quoteQuestion,
      '— ' + v.dateText,
      '광고 없음 · 로그인 없음 · 팬메이드 오리지널 패러디'
    ].join('\n');
  }

  function showVerdict() {
    if (state.phase === 'verdict') return;
    state.phase = 'verdict';
    clearPollTimer();

    var now = new Date();
    var p = kstParts(now);
    var tier = pickTier(state.defense);
    var titleIdx = (Number(p.d) + state.defense + state.history.length) % tier.titles.length;
    var rankTitle = tier.titles[titleIdx];
    var fun = pickFunniest(state.history);

    var verdict = {
      dateObj: now,
      dateText: p.y + '.' + p.m + '.' + p.d + ' ' + p.hh + ':' + p.mm + ' KST',
      dateShort: p.y + '.' + p.m + '.' + p.d + ' ' + p.hh + ':' + p.mm,
      fileStamp: '' + p.y + p.m + p.d + '-' + p.hh + p.mm,
      tierLabel: tier.tier,
      rankTitle: rankTitle,
      rounds: state.defense,
      gauge: 100,
      stampMain: D.verdictStamp.main,
      stampSub: D.verdictStamp.sub,
      quote: fun.retortText,
      quoteQuestion: fun.question,
      quoteChoiceTitle: fun.choiceTitle,
      disclaimer: D.disclaimer,
      shareText: ''
    };
    verdict.shareText = buildShareText(verdict);
    state.verdict = verdict;

    if (Card) Card.draw(el.verdictCard, verdict);

    el.verdictRank.textContent = verdict.rankTitle;
    el.verdictGauge.textContent = '100%';
    el.verdictRounds.textContent = verdict.rounds + '회';
    el.verdictDate.textContent = verdict.dateShort;
    el.verdictQuote.textContent = '“' + verdict.quote + '”';
    el.verdictQuoteSrc.textContent = '— AI 훈수꾼 · 선택: ' + verdict.quoteChoiceTitle;
    el.verdictHeadline.textContent = verdict.stampSub;
    el.shareStatus.textContent = '';

    var stampMainEl = el.goldStamp.querySelector('.gold-main');
    var stampSubEl = el.goldStamp.querySelector('.gold-sub');
    if (stampMainEl) stampMainEl.textContent = verdict.stampMain;
    if (stampSubEl) stampSubEl.textContent = verdict.stampSub;

    el.stampOverlay.hidden = false;
    shake(3);
    if (Audio2) Audio2.stamp();

    window.clearTimeout(state.verdictTimeout);
    state.verdictTimeout = window.setTimeout(function () {
      el.stampOverlay.hidden = true;
      el.verdictScreen.hidden = false;
      el.app.setAttribute('aria-hidden', 'true');
      el.verdictScreen.scrollTop = 0;
      el.btnRestart.focus({ preventScroll: true });
    }, 950);
  }

  function onDownload() {
    if (!state.verdict || !el.verdictCard) return;
    var filename = '억지-판결문-' + state.verdict.fileStamp + '.png';
    function trigger(url, revoke) {
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (revoke) window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    }
    try {
      if (typeof el.verdictCard.toBlob === 'function') {
        el.verdictCard.toBlob(function (blob) {
          if (blob) {
            trigger(URL.createObjectURL(blob), true);
          } else {
            trigger(el.verdictCard.toDataURL('image/png'), false);
          }
          el.shareStatus.textContent = '판결문 PNG를 저장했어요! (' + filename + ')';
          if (Audio2) Audio2.blip();
        }, 'image/png');
      } else {
        trigger(el.verdictCard.toDataURL('image/png'), false);
        el.shareStatus.textContent = '판결문 PNG를 저장했어요! (' + filename + ')';
      }
    } catch (e) {
      el.shareStatus.textContent = 'PNG 저장이 막혔어요. 판결문을 길게 눌러 저장해 주세요.';
    }
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function onCopy() {
    if (!state.verdict) return;
    var text = state.verdict.shareText;
    function done(ok) {
      if (ok) {
        el.shareStatus.textContent = '공유 문구를 복사했어요! 채팅창에 붙여넣으세요 ㅋㅋ';
        if (Audio2) Audio2.blip();
      } else {
        el.shareStatus.textContent = '클립보드가 막혔어요. 공유 문구: ' + text.replace(/\n/g, ' / ');
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
        return;
      } catch (e) { /* fall through */ }
    }
    done(fallbackCopy(text));
  }

  function restart() {
    window.clearTimeout(state.verdictTimeout);
    window.clearTimeout(state.stampTimeout);
    clearPollTimer();
    el.stampOverlay.hidden = true;
    el.verdictScreen.hidden = true;
    el.app.removeAttribute('aria-hidden');

    state.queue = shuffle(D.dilemmas);
    state.roundIndex = 0;
    state.defense = 0;
    state.history = [];
    state.pendingVerdict = false;
    state.verdict = null;
    state.phase = 'playing';

    setGauge(0, false);
    setDefense(0);
    el.shareStatus.textContent = '';
    renderRound();
    if (Audio2) Audio2.blip();
    window.scrollTo(0, 0);
  }

  /* ---------- Sound toggle ---------- */
  function toggleSound(forceMuted) {
    if (!Audio2) return;
    var muted = typeof forceMuted === 'boolean' ? Audio2.setMuted(forceMuted) : Audio2.toggle();
    state.muted = muted;
    el.btnSound.setAttribute('aria-pressed', muted ? 'false' : 'true');
    el.soundLabel.textContent = muted ? '끔' : '켬';
    if (!muted) Audio2.blip();
  }

  /* ---------- Events ---------- */
  el.choiceBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      onChoice(btn.getAttribute('data-choice'));
    });
  });

  el.btnNext.addEventListener('click', function (e) {
    e.preventDefault();
    onNext();
  });

  el.btnChat.addEventListener('click', function () { toggleChatMode(); });
  el.btnSound.addEventListener('click', function () { toggleSound(); });

  el.btnPollStart.addEventListener('click', function () {
    if (state.poll.status === 'running') return;
    if (state.poll.status === 'done') resetPoll();
    startPoll();
  });

  el.btnDownload.addEventListener('click', onDownload);
  el.btnCopy.addEventListener('click', onCopy);
  el.btnRestart.addEventListener('click', restart);

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || '';
    var isButton = tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'TEXTAREA';
    var key = e.key;

    if (key === '1' || key === '2' || key === '3') {
      if (!el.verdictScreen.hidden) return;
      var map = { '1': 'normal', '2': 'aggressive', '3': 'calm' };
      e.preventDefault();
      onChoice(map[key]);
      return;
    }
    if ((key === 'Enter' || key === ' ') && !isButton) {
      if (state.phase === 'answered') {
        e.preventDefault();
        onNext();
      }
      return;
    }
    if (key === 'm' || key === 'M') {
      toggleSound();
      return;
    }
    if (key === 'c' || key === 'C') {
      if (el.verdictScreen.hidden) toggleChatMode();
    }
  });

  /* ---------- Init ---------- */
  function init() {
    el.footer.textContent = D.disclaimer;
    state.queue = shuffle(D.dilemmas);
    state.roundIndex = 0;
    state.defense = 0;
    state.history = [];
    state.phase = 'playing';
    setGauge(0, false);
    setDefense(0);
    el.btnSound.setAttribute('aria-pressed', 'true');
    el.soundLabel.textContent = '켬';
    el.btnChat.setAttribute('aria-pressed', 'false');
    el.chatPanel.hidden = true;
    renderRound();
    resetPoll();
  }

  init();

  /* 테스트/디버그용 읽기 전용 핸들 */
  window.__chimLogic = {
    getState: function () {
      return {
        phase: state.phase,
        gauge: state.gauge,
        defense: state.defense,
        roundIndex: state.roundIndex,
        pendingVerdict: state.pendingVerdict,
        chatMode: state.chatMode,
        poll: state.poll.status,
        muted: state.muted,
        dilemmas: D.dilemmas.length,
        verdict: state.verdict
      };
    },
    restart: restart
  };
})();

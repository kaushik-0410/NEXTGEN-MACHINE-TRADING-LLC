/* ==========================================================================
   NextGen Machine Trading LLC — Product Showcase Opening Intro
   Pacing inspired by the real Ricoma EM-10S footage (~19.2 s total):
     1. JUKI DDL-8000C
     2. RICOMA EM-10S  (real attached footage, restyled for dark theme)
     3. GALAXY GX1206
     4. XINFLYING XF-702E
     5. BATTISTELLA Saturnino
   Plays once per browser session (use ?intro=1 to replay during preview).
   Respects prefers-reduced-motion and handles muted autoplay cleanly.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'nextgen_intro_seen';

  const SCENES = [
    {
      index: 0,
      label: '01 / 05',
      title: 'JUKI DDL-8000C',
      spec: '5,000 sti/min max · Electronic feed · Auto trimming',
      durationMs: 3800,
      assembleAt: 200,
      videoAt: 1200,
      holdAt: 2100,
      closeupAt: 2450,
      videoId: 'juki',
      playbackRate: 1.0,
      phases: {
        exploded: 'Exploded components',
        assembling: 'Assembling hook drive & head',
        assembled: 'Assembled machine',
        closeup: 'Operation close-up · Shirt cuff stitching'
      }
    },
    {
      index: 1,
      label: '02 / 05',
      title: 'RICOMA EM-10S',
      spec: '10-needle single-head embroidery · Real footage',
      durationMs: 5400,
      assembleAt: 180,
      videoAt: 0,
      holdAt: 4200,
      videoId: 'ricoma',
      playbackRate: 1.85,
      phases: {
        exploded: 'Thread drive & tension levers',
        assembling: '10-needle embroidery in operation',
        assembled: 'RICOMA EM-10S · Full machine reveal'
      }
    },
    {
      index: 2,
      label: '03 / 05',
      title: 'GALAXY GX1206',
      spec: '6 Heads · 9 / 12 / 15 Needles · 400 × 450 mm',
      durationMs: 3600,
      assembleAt: 220,
      holdAt: 1550,
      closeupAt: 2150,
      phases: {
        exploded: '6-head exterior assembly',
        assembling: 'Aligning multi-head frame',
        assembled: 'Assembled machine',
        closeup: 'Operation close-up · Multi-head embroidery'
      }
    },
    {
      index: 3,
      label: '04 / 05',
      title: 'XINFLYING XF-702E',
      spec: 'Catalogue stage, product photo & video needed',
      durationMs: 2200,
      assembleAt: 240,
      holdAt: 1300,
      phases: {
        exploded: 'Awaiting supplied photo / video',
        assembling: 'Aligning model plate',
        assembled: 'XINFLYING XF-702E'
      }
    },
    {
      index: 4,
      label: '05 / 05',
      title: 'BATTISTELLA Saturnino',
      spec: '5 L Boiler · 2.8 bar · 800 W EOS steam iron',
      durationMs: 4200,
      assembleAt: 220,
      videoAt: 1250,
      holdAt: 2200,
      closeupAt: 2650,
      videoId: 'battistella',
      playbackRate: 1.0,
      phases: {
        exploded: 'Exploded boiler & EOS iron',
        assembling: 'Seating rest, safety plug & iron',
        assembled: 'Assembled machine',
        closeup: 'Operation close-up · Steam-on-demand pressing'
      }
    }
  ];

  let cursor = 0;
  SCENES.forEach(function (scene) {
    scene.startMs = cursor;
    cursor += scene.durationMs;
    scene.endMs = cursor;
  });
  const TOTAL_MS = cursor;

  const introEl = document.getElementById('ng-intro');
  if (!introEl) return;

  const params = new URLSearchParams(window.location.search);
  const forceReplay = params.get('intro') === '1' || params.get('replay') === '1';
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let alreadySeen = false;
  try {
    alreadySeen = window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch (err) {
    alreadySeen = false;
  }

  function removeImmediately() {
    document.documentElement.classList.remove('ng-intro-active');
    introEl.hidden = true;
    introEl.remove();
  }

  if (prefersReduced || (alreadySeen && !forceReplay)) {
    removeImmediately();
    return;
  }

  document.documentElement.classList.add('ng-intro-active');
  introEl.hidden = false;

  const sceneEls = Array.prototype.slice.call(introEl.querySelectorAll('[data-scene]'));
  const tabEls = Array.prototype.slice.call(introEl.querySelectorAll('[data-intro-tab]'));
  const fillEls = Array.prototype.slice.call(introEl.querySelectorAll('[data-intro-fill]'));
  const indexEl = introEl.querySelector('[data-intro-index]');
  const modelEl = introEl.querySelector('[data-intro-model]');
  const phaseEl = introEl.querySelector('[data-intro-phase]');
  const specEl = introEl.querySelector('[data-intro-spec]');
  const skipBtn = introEl.querySelector('[data-intro-skip]');

  const videos = {
    juki: introEl.querySelector('[data-intro-video="juki"]'),
    ricoma: introEl.querySelector('[data-intro-video="ricoma"]'),
    battistella: introEl.querySelector('[data-intro-video="battistella"]')
  };

  let closed = false;
  let rafId = null;
  let timelineStart = performance.now();
  let currentIdx = -1;
  let currentState = '';

  function markSeen() {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch (err) {
      // Ignore storage errors (private browsing, etc.).
    }
  }

  function pauseAllVideos(exceptId) {
    Object.keys(videos).forEach(function (id) {
      const v = videos[id];
      if (!v || id === exceptId) return;
      try {
        v.pause();
      } catch (err) {
        // Ignore pause errors.
      }
    });
  }

  function dismissIntro() {
    if (closed) return;
    closed = true;
    markSeen();
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    pauseAllVideos(null);
    introEl.classList.add('is-exiting');
    document.documentElement.classList.remove('ng-intro-active');
    window.setTimeout(function () {
      introEl.hidden = true;
      introEl.remove();
    }, 780);
  }

  function playMutedVideo(id, startSec, rate) {
    const v = videos[id];
    if (!v) return;
    pauseAllVideos(id);
    v.muted = true;
    v.playsInline = true;
    v.playbackRate = rate || 1.0;
    try {
      if (Math.abs((v.currentTime || 0) - (startSec || 0)) > 0.3) {
        v.currentTime = startSec || 0;
      }
    } catch (err) {
      // Metadata not yet ready; harmless.
    }
    const attempt = v.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(function () {
        // Autoplay may be blocked; keep visual layers visible seamlessly.
      });
    }
  }

  function activateScene(idx) {
    currentIdx = idx;
    currentState = '';
    const scene = SCENES[idx];

    if (indexEl) indexEl.textContent = scene.label;
    if (modelEl) modelEl.textContent = scene.title;
    if (phaseEl) phaseEl.textContent = scene.phases.exploded;
    if (specEl) specEl.textContent = scene.spec || '';

    sceneEls.forEach(function (el, i) {
      el.classList.remove('is-assembling', 'is-assembled', 'is-video', 'is-hold', 'is-closeup');
      el.classList.toggle('is-active', i === idx);
      el.classList.toggle('is-exit', i < idx);
    });

    tabEls.forEach(function (tab, i) {
      tab.classList.toggle('is-active', i === idx);
      tab.classList.toggle('is-done', i < idx);
      tab.setAttribute('aria-current', i === idx ? 'step' : 'false');
    });

    // If this scene is pure continuous video (Ricoma EM-10S), start playing immediately
    if (scene.videoId && scene.videoAt === 0) {
      playMutedVideo(scene.videoId, 0, scene.playbackRate || 1.0);
    } else {
      pauseAllVideos(null);
    }
  }

  function applySubState(scene, localElapsed) {
    const el = sceneEls[scene.index];
    if (!el) return;

    if (typeof scene.closeupAt === 'number' && localElapsed >= scene.closeupAt) {
      if (currentState !== 'closeup') {
        currentState = 'closeup';
        el.classList.add('is-assembling', 'is-assembled', 'is-hold', 'is-closeup');
        el.classList.remove('is-video');
        pauseAllVideos(null);
        if (phaseEl && scene.phases.closeup) phaseEl.textContent = scene.phases.closeup;
      }
    } else if (localElapsed >= scene.holdAt) {
      if (currentState !== 'hold') {
        currentState = 'hold';
        el.classList.add('is-assembling', 'is-assembled', 'is-hold');
        el.classList.remove('is-closeup');
        // Keep Ricoma continuous video visible through its full-machine pull-back
        if (scene.videoId !== 'ricoma') {
          el.classList.remove('is-video');
          pauseAllVideos(null);
        }
        if (phaseEl) phaseEl.textContent = scene.phases.assembled;
      }
    } else if (scene.videoId && typeof scene.videoAt === 'number' && scene.videoAt > 0 && localElapsed >= scene.videoAt) {
      if (currentState !== 'video') {
        currentState = 'video';
        el.classList.add('is-assembling', 'is-assembled', 'is-video');
        el.classList.remove('is-closeup');
        playMutedVideo(scene.videoId, 0, scene.playbackRate || 1.0);
        if (phaseEl) phaseEl.textContent = scene.phases.assembling;
      }
    } else if (localElapsed >= scene.assembleAt) {
      if (currentState !== 'assembling') {
        currentState = 'assembling';
        el.classList.add('is-assembling');
        if (scene.index === 1 || scene.index === 2 || scene.index === 3) {
          el.classList.add('is-assembled');
        }
        if (phaseEl) phaseEl.textContent = scene.phases.assembling;
      }
    }
  }

  function tick(now) {
    if (closed) return;
    const elapsed = now - timelineStart;

    if (elapsed >= TOTAL_MS) {
      fillEls.forEach(function (f) { f.style.width = '100%'; });
      dismissIntro();
      return;
    }

    let scene = SCENES[SCENES.length - 1];
    for (let i = 0; i < SCENES.length; i += 1) {
      if (elapsed >= SCENES[i].startMs && elapsed < SCENES[i].endMs) {
        scene = SCENES[i];
        break;
      }
    }

    if (currentIdx !== scene.index) {
      activateScene(scene.index);
    }

    const localElapsed = elapsed - scene.startMs;
    applySubState(scene, localElapsed);

    fillEls.forEach(function (f, i) {
      if (i < scene.index) {
        f.style.width = '100%';
      } else if (i === scene.index) {
        const pct = Math.min(100, Math.max(0, (localElapsed / scene.durationMs) * 100));
        f.style.width = pct.toFixed(1) + '%';
      } else {
        f.style.width = '0%';
      }
    });

    rafId = requestAnimationFrame(tick);
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', dismissIntro);
  }

  document.addEventListener('keydown', function (e) {
    if (!closed && e.key === 'Escape') {
      dismissIntro();
    }
  });

  tabEls.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const idx = Number(tab.getAttribute('data-intro-tab'));
      if (!Number.isNaN(idx) && SCENES[idx]) {
        timelineStart = performance.now() - SCENES[idx].startMs;
        activateScene(idx);
      }
    });
  });

  activateScene(0);
  rafId = requestAnimationFrame(tick);
})();

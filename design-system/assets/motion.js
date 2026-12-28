/* Elemental Design — motion runtime.
   Vanilla, dependency-free, safe to load in any page that links styles.css.
   Drives: scroll reveal + stagger, halo bloom, parallax, magnetic tilt, spotlight,
   edge-light orbit, and unified five-state energy transitions.
   Re-scans on DOM mutation so React-rendered screens are picked up. */
(function () {
  var root = document.documentElement;
  root.classList.add('motion-ready');

  /* Graceful reduced motion: preserve opacity/color/border cues while pausing spatial motion and idle loops. */
  var mqReduce = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(mqReduce && mqReduce.matches); }

  var REVEAL = '[data-reveal],[data-stagger],[data-choreo],[data-clip-reveal],[data-path-draw]';
  var seenBy = {};
  /* One WeakSet per feature so a single element can register for several effects. */
  function once(el, key) { var s = seenBy[key] || (seenBy[key] = new WeakSet()); if (s.has(el)) return false; s.add(el); return true; }
  var pendingReveal = [];

  /* ---- Scroll reveal + stagger ---- */
  function reveal(el) {
    el.classList.add('is-revealed');
    if (el.dataset.revealOnce !== 'false') revealIO.unobserve(el);
    var i = pendingReveal.indexOf(el);
    if (i > -1) pendingReveal.splice(i, 1);
  }
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) reveal(e.target);
    });
  }, { threshold: 0.02, rootMargin: '0px 0px -2% 0px' });

  /* Anything the viewport has already moved PAST never gets a forward crossing
     of the threshold — anchor jumps, restored scroll, tab switches and fast
     scrolls all land there. Reveal those immediately so no section can stick
     at opacity 0. */
  function catchUp() {
    for (var i = pendingReveal.length - 1; i >= 0; i--) {
      var el = pendingReveal[i];
      if (!el.isConnected) { pendingReveal.splice(i, 1); continue; }
      var r = el.getBoundingClientRect();
      if (r.top <= window.innerHeight * 0.96) reveal(el);
    }
  }

  /* ---- Halo bloom: --bloom tracks viewport crossing ---- */
  var bloomEls = [];
  function updateBloom() {
    var vh = window.innerHeight;
    for (var i = bloomEls.length - 1; i >= 0; i--) {
      var el = bloomEls[i];
      if (!el.isConnected) { bloomEls.splice(i, 1); continue; }
      var r = el.getBoundingClientRect();
      var center = r.top + r.height / 2;
      /* 1 at viewport centre, easing to 0 by one viewport away */
      var d = Math.min(Math.abs(center - vh / 2) / (vh * 0.75), 1);
      el.style.setProperty('--bloom', (1 - d * d).toFixed(3));
    }
  }

  /* ---- Parallax ---- */
  var parallaxEls = [];
  function updateParallax() {
    if (reduced()) return;
    var vh = window.innerHeight;
    for (var i = parallaxEls.length - 1; i >= 0; i--) {
      var el = parallaxEls[i];
      if (!el.isConnected) { parallaxEls.splice(i, 1); continue; }
      var depth = parseFloat(el.dataset.parallax) || 0.15;
      var r = el.getBoundingClientRect();
      var progress = (r.top + r.height / 2 - vh / 2) / vh; /* -1..1-ish */
      var range = parseFloat(getComputedStyle(el).getPropertyValue('--motion-parallax-range')) || 80;
      el.style.setProperty('--parallax-y', (-progress * depth * range).toFixed(2) + 'px');
    }
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { updateBloom(); updateParallax(); catchUp(); ticking = false; });
  }

  /* ---- Magnetic tilt ---- */
  function bindTilt(el) {
    var max = parseFloat(getComputedStyle(el).getPropertyValue('--motion-tilt-max')) || 7;
    var strength = parseFloat(el.dataset.tilt) || 1;
    el.addEventListener('pointermove', function (ev) {
      if (reduced()) return;
      var r = el.getBoundingClientRect();
      var px = (ev.clientX - r.left) / r.width;
      var py = (ev.clientY - r.top) / r.height;
      el.classList.add('is-tilting');
      el.style.setProperty('--tilt-y', ((px - 0.5) * 2 * max * strength).toFixed(2) + 'deg');
      el.style.setProperty('--tilt-x', ((0.5 - py) * 2 * max * strength).toFixed(2) + 'deg');
      el.style.setProperty('--pointer-x', (px * 100).toFixed(1) + '%');
      el.style.setProperty('--pointer-y', (py * 100).toFixed(1) + '%');
    });
    el.addEventListener('pointerleave', function () {
      el.classList.remove('is-tilting');
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    });
  }

  /* ---- Cursor spotlight ----
     [data-spotlight] lights on its own hover. [data-spotlight-group] tracks the
     pointer across a whole grid so neighbouring cards' borders catch the light. */
  function setSpot(el, ev) {
    var r = el.getBoundingClientRect();
    el.style.setProperty('--pointer-x', (ev.clientX - r.left).toFixed(1) + 'px');
    el.style.setProperty('--pointer-y', (ev.clientY - r.top).toFixed(1) + 'px');
  }
  function bindSpotlight(el) {
    if (el.closest('[data-spotlight-group]')) return;
    el.addEventListener('pointermove', function (ev) { setSpot(el, ev); el.classList.add('is-lit'); el.style.setProperty('--spot-on', '1'); });
    el.addEventListener('pointerleave', function () { el.classList.remove('is-lit'); el.style.setProperty('--spot-on', '0'); });
  }
  function bindSpotGroup(g) {
    g.addEventListener('pointermove', function (ev) {
      g.querySelectorAll('[data-spotlight]').forEach(function (el) { setSpot(el, ev); el.classList.add('is-lit'); el.style.setProperty('--spot-on', '1'); });
    });
    g.addEventListener('pointerleave', function () {
      g.querySelectorAll('[data-spotlight]').forEach(function (el) { el.classList.remove('is-lit'); el.style.setProperty('--spot-on', '0'); });
    });
  }

  /* ---- Edge light orbit: lazy rAF loop runs only when visible .edge-light elements exist ---- */
  var edgeEls = [];
  var orbitRaf = 0;
  function syncOrbit() {
    for (var i = edgeEls.length - 1; i >= 0; i--) {
      if (!edgeEls[i].el.isConnected) edgeEls.splice(i, 1);
    }
    var shouldRun = edgeEls.length > 0 && !reduced() && !document.hidden;
    if (shouldRun && !orbitRaf) {
      orbitRaf = requestAnimationFrame(orbit);
    } else if (!shouldRun && orbitRaf) {
      cancelAnimationFrame(orbitRaf);
      orbitRaf = 0;
    }
  }
  function orbit(now) {
    orbitRaf = 0;
    if (reduced() || document.hidden) return;
    for (var i = edgeEls.length - 1; i >= 0; i--) {
      var item = edgeEls[i];
      if (!item.el.isConnected) { edgeEls.splice(i, 1); continue; }
      item.el.style.setProperty('--edge-angle', ((now / (item.dur * 1000)) * 360 % 360).toFixed(1) + 'deg');
    }
    if (edgeEls.length > 0) orbitRaf = requestAnimationFrame(orbit);
  }
  document.addEventListener('visibilitychange', syncOrbit);
  if (mqReduce) {
    if (typeof mqReduce.addEventListener === 'function') mqReduce.addEventListener('change', syncOrbit);
    else if (typeof mqReduce.addListener === 'function') mqReduce.addListener(syncOrbit);
  }

  function scan() {
    document.querySelectorAll('[data-vt]').forEach(function (el) { el.style.viewTransitionName = el.dataset.vt; });
    document.querySelectorAll('.edge-light').forEach(function (el) {
      if (!once(el, 'f0')) return;
      var dur = parseFloat(getComputedStyle(el).getPropertyValue('--edge-light-duration')) || 6;
      edgeEls.push({ el: el, dur: dur });
    });
    document.querySelectorAll('[data-spotlight-group]').forEach(function (el) {
      if (!once(el, 'f1')) return; bindSpotGroup(el);
    });
    document.querySelectorAll('[data-spotlight]').forEach(function (el) {
      if (!once(el, 'f2')) return; bindSpotlight(el);
    });
    document.querySelectorAll(REVEAL).forEach(function (el) {
      if (!once(el, 'f3')) return;
      if (el.hasAttribute('data-stagger')) {
        Array.prototype.forEach.call(el.children, function (child, i) {
          child.style.setProperty('--i', Math.min(i, 5));
        });
      }
      revealIO.observe(el);
      pendingReveal.push(el);
    });
    document.querySelectorAll('[data-halo-bloom]').forEach(function (el) {
      if (!once(el, 'f4')) return; bloomEls.push(el);
    });
    document.querySelectorAll('[data-parallax]').forEach(function (el) {
      if (!once(el, 'f5')) return; parallaxEls.push(el);
    });
    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      if (!once(el, 'f6')) return; bindTilt(el);
    });
    /* Specimen-card helper: loop a reveal so it is visible in a static frame. */
    document.querySelectorAll('[data-reveal-loop]').forEach(function (el) {
      if (!once(el, 'f7')) return;
      var period = parseInt(el.dataset.revealLoop, 10) || 2800;
      setInterval(function () {
        el.classList.remove('is-revealed');
        setTimeout(function () { el.classList.add('is-revealed'); }, 220);
      }, period);
      setTimeout(function () { el.classList.add('is-revealed'); }, 120);
    });
    syncOrbit();
    onScroll();
    requestAnimationFrame(catchUp);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();

  /* ---- Unified five-state energy flow ----
     Canonical JS motion fallback constants: kept in 1:1 parity with tokens/motion.css by check-tokens.mjs.
     Default click particle bursts are retired in v2.0.0. */
  var MOTION_TOKENS = {
    durInstant: 120,
    durFast: 240,
    durBase: 320,
    durModerate: 500,
    durSlow: 560,
    durSlower: 1100,
    durAmbient: 6000,
    durEnergyFocus: 4200,
    durEnergyActive: 2400,
    easeEnter: 'cubic-bezier(0.16,1,0.3,1)',
    easeExit: 'cubic-bezier(0.7,0,0.84,0)',
    easeStandard: 'cubic-bezier(0.65,0,0.35,1)',
    easeSpring: 'linear(0,0.009,0.035 2.1%,0.141,0.281 6.7%,0.723 12.9%,0.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,0.991,0.977 51%,0.974 53.8%,0.975 57.1%,0.997 69.8%,1.003 76.9%,1)'
  };
  var VALID_STATES = ['idle', 'focus', 'active', 'complete', 'error'];
  function setEnergyState(el, state) {
    if (!el || !el.dataset || VALID_STATES.indexOf(state) === -1) return;
    el.dataset.energyState = state;
  }

  /* ---- Page transitions (View Transitions API, instant fallback) ---- */
  var canVT = typeof document.startViewTransition === 'function';
  if (canVT) root.classList.add('vt-supported');
  function transition(update) {
    var run = function () {
      if (window.ReactDOM && window.ReactDOM.flushSync) window.ReactDOM.flushSync(update); else update();
      scan();
    };
    if (!canVT || reduced()) { run(); return Promise.resolve(); }
    return document.startViewTransition(run).finished.catch(function () {});
  }

  window.ElementalMotion = { TOKENS: MOTION_TOKENS, scan: scan, transition: transition, setEnergyState: setEnergyState };
})();

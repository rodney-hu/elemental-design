/* Elemental Design — motion runtime.
   Vanilla, dependency-free, safe to load in any page that links styles.css.
   Drives: scroll reveal + stagger, halo bloom, parallax, magnetic tilt, spotlight,
   edge-light orbit, and unified five-state energy transitions.
   Re-scans on DOM mutation so React-rendered screens are picked up. */
(function () {
  var root = document.documentElement;
  root.classList.add('motion-ready');

  /* Reduced motion: no tilt, parallax, edge-light orbit, bursts or view
     transitions. Read live, so changing the OS setting applies at once. */
  var rmq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(rmq && rmq.matches); }

  var REVEAL = '[data-reveal],[data-stagger],[data-choreo]';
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
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  /* Anything the viewport has already moved PAST never gets a forward crossing
     of the threshold — anchor jumps, restored scroll, tab switches and fast
     scrolls all land there. Reveal those immediately so no section can stick
     at opacity 0. */
  function catchUp() {
    for (var i = pendingReveal.length - 1; i >= 0; i--) {
      var el = pendingReveal[i];
      var r = el.getBoundingClientRect();
      if (r.top <= 0 || r.bottom <= window.innerHeight * 0.92) reveal(el);
    }
  }

  /* ---- Halo bloom: --bloom tracks viewport crossing ---- */
  var bloomEls = [];
  function updateBloom() {
    var vh = window.innerHeight;
    for (var i = 0; i < bloomEls.length; i++) {
      var el = bloomEls[i];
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
    for (var i = 0; i < parallaxEls.length; i++) {
      var el = parallaxEls[i];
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

  /* ---- Edge light orbit: one rAF loop writes --edge-angle ---- */
  var edgeEls = [];
  function orbit(now) {
    if (reduced()) { requestAnimationFrame(orbit); return; }
    for (var i = 0; i < edgeEls.length; i++) {
      var el = edgeEls[i];
      var d = parseFloat(getComputedStyle(el).getPropertyValue('--edge-light-duration')) || 6;
      el.style.setProperty('--edge-angle', ((now / (d * 1000)) * 360 % 360).toFixed(1) + 'deg');
    }
    requestAnimationFrame(orbit);
  }
  requestAnimationFrame(orbit);

  function scan() {
    document.querySelectorAll('[data-vt]').forEach(function (el) { el.style.viewTransitionName = el.dataset.vt; });
    document.querySelectorAll('.edge-light').forEach(function (el) {
      if (!once(el, 'f0')) return; edgeEls.push(el);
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
          child.style.setProperty('--i', i);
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
    onScroll();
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
    easeStandard: 'cubic-bezier(0.65,0,0.35,1)'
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

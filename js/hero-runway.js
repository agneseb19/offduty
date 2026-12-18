/* ==========================================================================
   HERO "Try the Look." — script del carosello runway
   - costruisce la sezione a partire da js/catalog.js
   - desktop: anello 3D ("ring") · telefono: fila diagonale ("classic")
   ========================================================================== */
(function () {
  'use strict';

  var C = window.OFFDUTY;
  var MQ_M = window.matchMedia('(max-width: 749px)');
  var MQ_RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  var MQ_FINE = window.matchMedia('(hover: hover) and (pointer: fine)');
  var TAU = Math.PI * 2;

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var SVG = {
    prev: '<svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M25 7H1M7 1L1 7l6 6"/></svg>',
    next: '<svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>',
    play: '<svg class="rw__i-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
    pause: '<svg class="rw__i-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z"/></svg>',
    plus: '<svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>',
    check: '<svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7"/></svg>',
    spin: '<svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>',
    spinCta: '<svg class="rw__i-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>',
    arrow: '<svg class="rw__i-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'
  };

  /* ------------------------------------------------------------------------
     1. COSTRUZIONE DELL'HTML DELLA SEZIONE
     ------------------------------------------------------------------------ */
  function modelImg(look, attrs) {
    return '<img src="' + look.model.src + '" srcset="' + look.model.src + ' 640w, ' + look.model.large + ' 1080w" ' +
      'sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" ' +
      'width="1100" height="1956" draggable="false" data-model-image alt="' + esc(look.name) + '"' + (attrs || '') + '>';
  }

  function buildMarkup(sid) {
    var looks = C.looks;
    var bodies = '', heroes = '', ticks = '', panels = '';

    looks.forEach(function (look, i) {
      var label = 'Look ' + (i + 1) + ': ' + look.name;

      bodies += '<div class="rw__model" data-rw-model data-index="' + i + '" aria-hidden="true">' +
        '<span class="rw__shadow"></span><div class="rw__figure" style="--rw-ar:0.5625"><div class="rw__art">' +
        modelImg(look) +
        '<button class="rw__hit" type="button" data-rw-go="' + i + '" aria-label="' + esc(label) + '" tabindex="-1"></button>' +
        '</div></div></div>';

      var pins = look.products.map(function (pid, k) {
        var p = C.byId[pid], n = k + 1, pos = look.pins[k];
        return '<button class="rw__pin" type="button" data-rw-pin="' + n + '" data-tip="' + esc(p.name) + '" style="left:' + pos[0] + '%;top:' + pos[1] + '%;--pi:' + n + '" aria-label="' + n + ': ' + esc(p.name) + '" tabindex="-1"><span class="rw__pin-dot">' + n + '</span></button>';
      }).join('');

      heroes += '<div class="rw__hero' + (i === 0 ? ' is-on' : '') + '" data-rw-hero data-index="' + i + '" data-name="' + esc(look.name) + '" data-label="' + esc(label) + '" data-probe="' + look.model.src + '"' + (i === 0 ? '' : ' aria-hidden="true"') + '>' +
        '<div class="rw__morph"><span class="rw__shadow"></span><div class="rw__figure" style="--rw-ar:0.5625"><div class="rw__art">' +
        modelImg(look) +
        '<button class="rw__zoom" type="button" data-rw-zoom aria-label="View look: ' + esc(look.name) + '" tabindex="' + (i === 0 ? '0' : '-1') + '"></button>' +
        '<div class="rw__pins">' + pins + '</div>' +
        '</div></div></div></div>';

      ticks += '<button class="rw__tick" type="button" data-rw-tick="' + i + '" aria-current="' + (i === 0) + '" aria-label="' + esc(label) + '">' +
        '<span class="rw__tick-bar"></span><span class="rw__tick-label">' + pad(i + 1) + '<span class="rw__tick-name">&nbsp;&nbsp;' + esc(look.name) + '</span></span></button>';

      var full = 0;
      var items = look.products.map(function (pid, k) {
        var p = C.byId[pid], n = k + 1;
        full += p.price;
        var pickerId = 'Picker-' + sid + '-' + look.key + '-' + n;
        var optName = 'Opt-' + sid + '-' + look.key + '-' + n + '-1';
        var tag = look.tags[pid] ? '<span class="rw__tag"><span class="rw__tag-text">' + esc(look.tags[pid]) + '</span></span>' : '';
        var pills = p.sizes.map(function (s, j) {
          return '<label class="rw__pill"><input type="radio" name="' + optName + '" value="' + esc(s) + '" data-rw-option="0"' + (j === 0 ? ' checked' : '') + '><span class="rw__pill-label">' + esc(s) + '</span></label>';
        }).join('');
        var thumbH = Math.round(p.imageH * 160 / 400);
        return '<li class="rw__item" data-rw-card="' + n + '" style="--i:' + n + '" data-title="' + esc(p.name) + '">' + tag +
          '<a class="rw__media" href="' + p.url + '" tabindex="-1" aria-hidden="true"><img src="' + p.image + '" width="400" height="' + p.imageH + '" loading="lazy" decoding="async" alt=""><span class="rw__num">' + n + '</span></a>' +
          '<div class="rw__info"><span class="rw__type">' + esc(p.category) + '</span><a class="rw__name" href="' + p.url + '">' + esc(p.name) + '</a><span class="rw__price"><span>' + C.formatMoney(p.price) + '</span></span></div>' +
          '<button class="rw__add" type="button" data-rw-add aria-expanded="false" aria-controls="' + pickerId + '" aria-label="Add to bag: ' + esc(p.name) + '" data-added-label="Added to bag: ' + esc(p.name) + '">' + SVG.plus + SVG.check + SVG.spin + '</button>' +
          '<div class="rw__picker" data-rw-picker id="' + pickerId + '" hidden>' +
            '<div class="rw__picker-head"><img src="' + p.image + '" width="160" height="' + thumbH + '" alt=""><div><span class="rw__pt">' + esc(p.name) + '</span><span class="rw__pp">' + C.formatMoney(p.price) + '</span></div>' +
            '<button class="rw__pick-close" type="button" data-rw-pick-close aria-label="Close">' + SVG.close + '</button></div>' +
            '<fieldset class="rw__opt"><legend class="rw__opt-name">' + esc(p.legend) + '</legend><div class="rw__vals">' + pills + '</div></fieldset>' +
            '<button class="rw__confirm" type="button" data-rw-confirm><span data-rw-confirm-label data-add="Add to bag">Add to bag</span><span class="rw__sr"> — ' + esc(p.name) + '</span></button>' +
            '<script type="application/json" data-rw-variants>' + JSON.stringify(p.variants) + '<\/script>' +
          '</div></li>';
      }).join('');

      var bundle = Math.round(full * (1 - C.bundleDiscount) * 100) / 100;
      var count = look.products.length + ' pieces';
      panels += '<div class="rw__look-panel' + (i === 0 ? ' is-in' : '') + '" data-rw-panel="' + i + '"' + (i === 0 ? '' : ' hidden') + '>' +
        '<div class="rw__mhead"><span class="rw__mhead-title">' + esc(look.name) + '</span><span class="rw__label">' + count + '</span></div>' +
        '<ul class="rw__items" role="list">' + items + '</ul>' +
        '<div class="rw__bundle has-rule">' +
          '<p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p>' +
          '<div class="rw__bundle-row"><div class="rw__bundle-copy"><span class="rw__bundle-title">Complete the look</span><span class="rw__bundle-note">Bundle all ' + look.products.length + ' and save ' + Math.round(C.bundleDiscount * 100) + '%</span></div>' +
          '<div class="rw__bundle-price"><s>' + C.formatMoney(full) + '</s><strong>' + C.formatMoney(bundle) + '</strong></div></div>' +
          '<button class="rw__cta" type="button" data-rw-all><span class="rw__cta-add">Add full look to bag</span><span class="rw__cta-m">Add full look — ' + C.formatMoney(bundle) + '</span><span class="rw__cta-done">Full look in your bag</span>' + SVG.arrow + SVG.spinCta + '</button>' +
        '</div>' +
        '<template data-rw-pieces-text>' + count + '</template>' +
        '</div>';
    });

    return '<div class="rw__sticky"><div class="rw__grid">' +
      '<div class="rw__left">' +
        '<div class="rw__head"><div class="rw__intro"><h2 class="rw__title">Try the Look.</h2><p class="rw__sub">Six looks, styled head to toe. Tap a pin to see the piece.</p></div>' +
        '<span class="rw__sr" aria-live="polite" aria-atomic="true" data-rw-live></span></div>' +
        '<div class="rw__stage" data-rw-stage tabindex="0" role="region" aria-roledescription="carousel" aria-label="Try the Look. — use arrow keys or swipe to change look">' +
          '<div class="rw__actors" data-rw-actors>' + bodies + '</div>' +
          '<div class="rw__heroes" data-rw-heroes>' + heroes + '</div>' +
          '<span class="rw__sweep"></span>' +
          '<span class="rw__cursor" data-rw-cursor><span class="rw__cursor-in"><span class="rw__cursor-label rw__cursor-drag">Drag</span><span class="rw__cursor-label rw__cursor-view">View</span></span></span>' +
          '<span class="rw__walk"><span class="rw__walk-line"></span></span>' +
        '</div>' +
        '<div class="rw__controls">' +
          '<button class="rw__icon" type="button" data-rw-prev aria-label="Previous look">' + SVG.prev + '</button>' +
          '<div class="rw__ticks">' + ticks + '</div>' +
          '<button class="rw__icon rw__auto" type="button" data-rw-auto aria-pressed="false" aria-label="Autoplay">' + SVG.play + SVG.pause + '</button>' +
          '<button class="rw__icon" type="button" data-rw-next aria-label="Next look">' + SVG.next + '</button>' +
        '</div>' +
        '<div class="rw__lb" data-rw-lb data-word="Look" role="region" aria-label="View look" aria-hidden="true">' +
          '<div class="rw__lb-stage" data-rw-lb-stage></div>' +
          '<div class="rw__lb-top"><p class="rw__lb-cap"><span class="rw__lb-kicker" data-rw-lb-kicker></span><span class="rw__lb-name" data-rw-lb-name></span></p>' +
          '<button class="rw__lb-close" type="button" data-rw-zoom-close aria-label="Close">' + SVG.close + '</button></div>' +
          '<p class="rw__lb-hint">Tap a dot to shop the piece</p>' +
        '</div>' +
      '</div>' +
      '<aside class="rw__panel has-rule" aria-label="In this look"><div class="rw__panel-inner">' +
        '<div class="rw__panel-head"><h3 class="rw__panel-title">In this look</h3><span class="rw__label" data-rw-pieces>3 pieces</span></div>' +
        panels +
      '</div></aside>' +
    '</div></div>';
  }

  /* ------------------------------------------------------------------------
     2. COMPONENTE <runway-section>
     ------------------------------------------------------------------------ */
  var FEEL = { balanced: { K: 95, lag: 0.04 } };

  class RunwaySection extends HTMLElement {}

  var P = RunwaySection.prototype;

  P.connectedCallback = function () {
    if (this._ready) return;
    this._ready = true;
    var self = this;
    if (!this.querySelector('.rw__sticky')) this.innerHTML = buildMarkup(this.id || 'runway');
    // aspetta che il layout esista prima di misurare
    requestAnimationFrame(function () { self.init(); });
  };

  P.disconnectedCallback = function () {
    cancelAnimationFrame(this._raf); cancelAnimationFrame(this._craf);
    clearTimeout(this._timer); clearTimeout(this._rsz);
    if (this._io) this._io.disconnect();
    if (this._io2) this._io2.disconnect();
    if (this._ro) this._ro.disconnect();
    window.removeEventListener('resize', this._onResize);
    document.removeEventListener('visibilitychange', this._onVis);
    this.dockAll();
    if (this._host) this._host.remove();
    this._ready = false;
  };

  P.init = function () {
    var s = this, d = this.dataset;
    s.rm = MQ_RM.matches;
    s.feel = FEEL[d.feel] || FEEL.balanced;
    s.K = s.feel.K; s.Cd = 2 * Math.sqrt(s.K);
    s.speed = parseInt(d.speed, 10) || 5000;
    s.stage = s.querySelector('[data-rw-stage]');
    s.actors = s.querySelector('[data-rw-actors]');
    s.heroes = Array.prototype.slice.call(s.querySelectorAll('[data-rw-hero]'));
    s.ticks = Array.prototype.slice.call(s.querySelectorAll('[data-rw-tick]'));
    s.panels = Array.prototype.slice.call(s.querySelectorAll('[data-rw-panel]'));
    s.live = s.querySelector('[data-rw-live]');
    s.piecesLabel = s.querySelector('[data-rw-pieces]');
    s.autoBtn = s.querySelector('[data-rw-auto]');
    s.lb = s.querySelector('[data-rw-lb]');
    s.lbStage = s.querySelector('[data-rw-lb-stage]');
    s.cursor = s.querySelector('[data-rw-cursor]');
    s.n = s.heroes.length;

    // corpi: 6 originali + 6 copie = 12 (per un anello pieno)
    var originals = Array.prototype.slice.call(s.actors.querySelectorAll('[data-rw-model]'));
    s.N = s.n * Math.ceil(8 / s.n);
    for (var a = s.n; a < s.N; a++) {
      var cl = originals[a % s.n].cloneNode(true);
      cl.setAttribute('data-rw-clone', '');
      cl.dataset.index = a;
      cl.querySelectorAll('img').forEach(function (im) { im.loading = 'lazy'; });
      s.actors.appendChild(cl);
    }
    s.start = s.rm ? 0 : 1.15;
    s.index = 0; s.target = 0; s.cur = -s.start; s.vel = 0;
    s.bodies = Array.prototype.slice.call(s.actors.querySelectorAll('[data-rw-model]')).map(function (el, i) {
      var goal = i; // posto nella fila (classic)
      return { el: el, a: i, look: i % s.n, w: 0, x: goal + s.start, g: goal + s.start, v: 0, goal: goal, trip: false, from: 0, blur: -1, hit: el.querySelector('.rw__hit') };
    });
    s.still = false; s.dragging = false; s.visible = false; s.playing = false;
    s.engaged = false; s.panelHover = false; s.zoomed = false; s.vh = 0; s.lastW = 0;

    s.classList.add('rw--js');
    s.decodeImages(s);
    s.probeFeet();
    s.measure();
    s.setIndex(0, true);
    s.bind();
    s.setupCursor();

    // ingresso
    if (s.rm) s.classList.add('is-revealed');
    else {
      s._io2 = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) {
          requestAnimationFrame(function () { requestAnimationFrame(function () { s.classList.add('is-revealed'); }); });
          s._io2.disconnect();
        }
      }, { threshold: 0, rootMargin: '0px 0px -22% 0px' });
      s._io2.observe(s);
    }
    s._io = new IntersectionObserver(function (en) {
      s.visible = en[0].isIntersecting;
      if (s.visible) s.kick();
    }, { threshold: 0 });
    s._io.observe(s);

    if (d.autoplay === 'true' && !s.rm) s.play(true);
  };

  P.decodeImages = function (root) {
    root.querySelectorAll('img[data-model-image]').forEach(function (img) {
      if (img.classList.contains('is-decoded')) return;
      function ok() { img.classList.add('is-decoded'); }
      if (img.decode) img.decode().then(ok, function () { if (img.naturalWidth) ok(); else img.addEventListener('load', ok, { once: true }); });
      else if (img.complete && img.naturalWidth) ok();
      else img.addEventListener('load', ok, { once: true });
    });
  };

  /* Trova dove finiscono i piedi nella foto, così toccano il pavimento */
  P.probeFeet = function () {
    var s = this;
    s.heroes.forEach(function (hero, i) {
      var img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function () {
        try {
          var w = 48, h = Math.round(w * img.naturalHeight / img.naturalWidth);
          var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          var cx = cv.getContext('2d'); cx.drawImage(img, 0, 0, w, h);
          var data = cx.getImageData(0, 0, w, h).data, last = h - 1;
          outer: for (var y = h - 1; y >= 0; y--) {
            for (var x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 40) { last = y; break outer; }
          }
          var f = clamp((h - 1 - last) / h, 0, 0.4).toFixed(4);
          hero.style.setProperty('--rw-foot', f);
          s.bodies.forEach(function (b) { if (b.look === i) b.el.style.setProperty('--rw-foot', f); });
        } catch (e) { /* immagine non leggibile: nessuno spostamento */ }
      };
      img.src = hero.dataset.probe;
    });
  };

  P.headerH = function () {
    var s = this, h = 0;
    document.querySelectorAll('.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar').forEach(function (el) {
      if (el.contains(s)) return;
      if (el.offsetParent !== null || getComputedStyle(el).position === 'fixed') h += el.offsetHeight;
    });
    return h;
  };

  P.measure = function () {
    var s = this;
    s.mobile = MQ_M.matches;
    var mode = s.mobile ? (s.dataset.mstyle || 'classic') : (s.dataset.style || 'ring');
    if (mode !== s.mode) {
      var switching = !!s.mode;
      s.mode = mode;
      s.classList.toggle('rw--ring', mode === 'ring');
      s.classList.toggle('rw--classic', mode === 'classic');
      if (!s.mobile) s.dockAll();
      // ricomincia le posizioni della fila (solo quando si passa da desktop a telefono o viceversa)
      if (switching) s.bodies.forEach(function (b) { b.goal = s.wrapN(b.a - s.target); b.x = b.g = b.goal; b.v = 0; b.trip = false; });
    }
    var frameH;
    if (s.mobile) {
      if (!s.vh || window.innerWidth !== s.lastW || Math.abs(window.innerHeight - s.vh) >= 160) s.vh = window.innerHeight;
      s.lastW = window.innerWidth;
      frameH = s.vh * clamp(parseFloat(s.dataset.mheightVh) || 109, 50, 120) / 100;
    } else {
      frameH = Math.max(380, window.innerHeight - s.headerH());
    }
    s.style.setProperty('--rw-frame-h', Math.round(frameH) + 'px');
    var r = s.stage.getBoundingClientRect();
    s.W = r.width; s.H = r.height;
    var ring = s.mode === 'ring';
    s.fs = ring ? 1.08 : 1;
    s.style.setProperty('--rw-fs', s.fs);
    var modelH = ring ? Math.max(200, Math.round((s.H - 34 - 18) / 1.08)) : Math.max(200, Math.round(s.H - (s.mobile ? 24 : 36) - 18));
    s.stage.style.setProperty('--rw-model-h', modelH + 'px');
    var hx, hy;
    if (ring) { hx = 0.5 * s.W; hy = 34; }
    else if (s.mobile) { hx = 0.3 * s.W; hy = 22; }
    else { hx = 0.4 * s.W; hy = 36; }
    s.stage.style.setProperty('--rw-hx', hx + 'px');
    s.stage.style.setProperty('--rw-hy', hy + 'px');
    s.style.setProperty('--rw-ax', (s.W ? hx / s.W * 100 : 40).toFixed(2) + '%');
    s.bodies.forEach(function (b) { b.w = b.el.offsetWidth || modelH * 0.5625; });
    s.unit = ring ? Math.max(s.mobile ? 90 : 120, 0.3 * s.W) : Math.max(90, s.W * 0.32 * 1.6);
    s.renderAll();
  };

  P.wrapN = function (v) { var N = this.N; return ((v % N) + N) % N; };

  /* posiziona un corpo */
  P.put = function (b, x, bottom, scale, op, blur, z) {
    var W = this.W, hw = b.w * scale / 2;
    if (x + hw < -4 || x - hw > W + 4) op = 0;
    var st = b.el.style;
    st.transform = 'translate3d(' + x.toFixed(2) + 'px,' + (-bottom).toFixed(2) + 'px,0) translateX(-50%) scale(' + scale.toFixed(4) + ')';
    st.opacity = op.toFixed(3);
    st.zIndex = z;
    st.visibility = op < 0.01 ? 'hidden' : '';
    st.pointerEvents = op < 0.5 ? 'none' : '';
    var bl = blur <= 0.05 ? 0 : Math.round(blur * 10) / 10;
    if (bl !== b.blur) { st.filter = bl ? 'blur(' + bl + 'px)' : ''; b.blur = bl; }
  };

  P.renderAll = function () {
    var s = this;
    if (!s.W) return;
    if (s.mode === 'ring') s.renderRing(); else s.renderClassic();
  };

  P.renderRing = function () {
    var s = this, W = s.W, H = s.H, step = TAU / s.N;
    var cx = 0.5 * W, R = (s.mobile ? 0.72 : 0.62) * W, Pp = (s.mobile ? 1.9 : 1.65) * W;
    var floor = H - 34, hor = 0.36 * H;
    s.bodies.forEach(function (b) {
      var phi = ((b.a - s.cur) * step) % TAU;
      if (phi > Math.PI) phi -= TAU; else if (phi <= -Math.PI) phi += TAU;
      var z = R * (1 - Math.cos(phi));
      var persp = Pp / (Pp + z);
      var sl = Math.abs(phi) / step;
      var scale = persp * (1 + (s.fs - 1) * clamp(1 - sl, 0, 1));
      var x = cx + R * Math.sin(phi) * persp;
      var feet = hor + (floor - hor) * persp;
      var blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
      var op = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
      if (s.still && sl < 0.02) op = 0;
      s.put(b, x, H - feet, scale, op, blur, Math.round(scale * 1000));
    });
  };

  P.renderClassic = function () {
    var s = this, W = s.W, m = s.mobile;
    var ax = m ? 0.3 : 0.4, ay = m ? 22 : 36, sx = m ? 0.32 : 0.125, sy = m ? 22 : 58, sr = 0.76, ex = m ? 0.55 : 0.38, d = m ? 4 : 5;
    s.bodies.forEach(function (b) {
      var k = b.x, e = -1;
      if (b.trip) {
        var span = Math.abs(b.goal - b.from) || 1;
        var u = clamp(Math.abs(b.x - b.from) / span, 0, 1);
        if (b.goal > b.from) { if (u < 0.5) e = 2 * u * 1.4; else k = b.goal + 2 * (1 - u); }
        else { if (u < 0.5) k = b.from + 2 * u; else e = 2 * (1 - u) * 1.4; }
      } else if (k < 0) e = Math.min(-k, 1.4);
      if (e >= 0) {
        s.put(b, W * (ax - ex * e), ay - 22 * e, 1 + 0.14 * e, Math.max(0, 1 - 1.05 * e), 4 * Math.min(e, 1), 1100);
      } else {
        var op = k <= d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (d - k));
        if (s.still && k < 0.02) op = 0;
        s.put(b, W * (ax + sx * k), ay + sy * k, Math.pow(sr, k), op, Math.min(0.9 * k, 3.2), 1000 - Math.round(10 * k));
      }
    });
  };

  /* ciclo di animazione */
  P.kick = function () {
    var s = this;
    if (s._raf || !s.visible || document.hidden) return;
    s._last = 0;
    s._raf = requestAnimationFrame(function f(t) { s.frame(t); });
  };

  P.frame = function (t) {
    var s = this;
    s._raf = 0;
    var dt = s._last ? Math.min(0.034, (t - s._last) / 1000) : 1 / 60;
    s._last = t;
    var settled = true, i, h = dt / 3;
    if (s.mode === 'ring') {
      if (s.rm && !s.dragging) { s.cur = s.target; s.vel = 0; }
      else for (i = 0; i < 3; i++) {
        var acc = -s.K * (s.cur - s.target) - s.Cd * s.vel;
        s.vel += acc * h; s.cur += s.vel * h;
      }
      if (Math.abs(s.cur - s.target) <= 0.0005 && Math.abs(s.vel) <= 0.0005) { s.cur = s.target; s.vel = 0; }
      else settled = false;
    } else {
      s.bodies.forEach(function (b) {
        var goal = s.wrapN(b.a - s.target);
        if (Math.abs(goal - b.goal) > s.N / 2) { b.trip = true; b.from = b.x; }
        b.goal = goal;
        if (s.rm && !s.dragging) { b.x = b.g = goal; b.v = 0; b.trip = false; return; }
        var tau = s.dragging ? 0.016 : b.trip ? 0.1 : 0.03 + s.feel.lag * Math.min(goal, 4);
        b.g += (goal - b.g) * (1 - Math.exp(-dt / tau));
        for (var j = 0; j < 3; j++) {
          var a = -s.K * (b.x - b.g) - s.Cd * b.v;
          b.v += a * h; b.x += b.v * h;
        }
        if (b.trip && Math.abs(b.x - goal) < 0.02) b.trip = false;
        if (Math.abs(b.x - goal) < 0.0006 && Math.abs(b.v) < 0.0006 && Math.abs(b.g - goal) < 0.0006) { b.x = b.g = goal; b.v = 0; }
        else settled = false;
      });
    }
    if (s.dragging) settled = false;
    s.setStill(settled);
    s.renderAll();
    if (!settled && s.visible && !document.hidden) s._raf = requestAnimationFrame(function f(t2) { s.frame(t2); });
  };

  P.setStill = function (v) {
    if (this.still === v) return;
    this.still = v;
    this.classList.toggle('rw--still', v);
  };

  /* rango (distanza dal davanti) di un corpo */
  P.rank = function (b) {
    var k = this.wrapN(b.a - Math.round(this.target));
    if (this.mode === 'ring' && k > this.N / 2) k -= this.N;
    return k;
  };

  /* ------------------------------------------------------------------------
     3. CAMBIO DI LOOK
     ------------------------------------------------------------------------ */
  P.setIndex = function (i, silent) {
    var s = this, changed = i !== s.index || silent;
    var old = s.index;
    s.index = i;
    s.kick();
    // accessibilità dei corpi in coda
    s.bodies.forEach(function (b) {
      var k = s.rank(b), lim = s.mode === 'ring' ? 2 : 3;
      var on = k !== 0 && Math.abs(k) <= lim;
      b.hit.tabIndex = on ? 0 : -1;
      if (on) b.el.removeAttribute('aria-hidden'); else b.el.setAttribute('aria-hidden', 'true');
    });
    if (!changed) return;
    if (!silent) { s.closeZoom(); s.closeSheet(); }
    s.style.setProperty('--rw-progress', ((i + 1) / s.n).toFixed(3));
    s.heroes.forEach(function (h, j) {
      h.classList.toggle('is-on', j === i);
      h.classList.toggle('was', j === old && j !== i);
      if (j === i) h.removeAttribute('aria-hidden'); else h.setAttribute('aria-hidden', 'true');
      h.querySelector('[data-rw-zoom]').tabIndex = j === i ? 0 : -1;
    });
    if (!silent && !s.rm) {
      s.stage.classList.remove('is-sweep'); void s.stage.offsetWidth; s.stage.classList.add('is-sweep');
    }
    if (!silent) s.live.textContent = s.heroes[i].dataset.label;
    s.ticks.forEach(function (t, j) {
      t.setAttribute('aria-current', String(j === i));
      t.classList.toggle('is-past', j < i);
    });
    var panel = s.panels[i];
    s.panels.forEach(function (p, j) { p.hidden = j !== i; if (!silent) p.classList.remove('is-in'); });
    if (!silent) { void panel.offsetWidth; panel.classList.add('is-in'); }
    var tpl = panel.querySelector('[data-rw-pieces-text]');
    s.piecesLabel.textContent = tpl ? tpl.innerHTML : '';
    if (!silent) { s.piecesLabel.classList.remove('is-swap'); void s.piecesLabel.offsetWidth; s.piecesLabel.classList.add('is-swap'); }
    s.hot(0);
    s.restartBar();
  };

  P.moveTo = function (T) {
    var s = this;
    s.target = T;
    s.setStill(false);
    s.setIndex(((T % s.n) + s.n) % s.n);
    s.kick();
  };
  P.next = function () { this.moveTo(Math.round(this.target) + 1); };
  P.prev = function () { this.moveTo(Math.round(this.target) - 1); };
  P.go = function (i) {
    var d = ((i - this.index) % this.n + this.n) % this.n;
    if (d > this.n / 2) d -= this.n;
    if (d) this.moveTo(Math.round(this.target) + d);
  };

  /* ------------------------------------------------------------------------
     4. AUTOPLAY
     ------------------------------------------------------------------------ */
  P.play = function (on) {
    var s = this;
    s.playing = on;
    s.classList.toggle('is-playing', on);
    s.autoBtn.classList.toggle('is-playing', on);
    s.autoBtn.setAttribute('aria-pressed', String(on));
    s.restartBar();
  };
  P.restartBar = function () {
    var s = this;
    clearTimeout(s._timer);
    s.ticks.forEach(function (t) { t.classList.remove('is-run'); });
    if (!s.playing) return;
    void s.offsetWidth;
    var cur = s.ticks[s.index];
    if (cur) cur.classList.add('is-run');
    s._timer = setTimeout(function () {
      if (s.playing && s.visible && !s.dragging && !document.hidden && !s.panelHover && !s.zoomed && !s.engaged) s.next();
      else s.restartBar();
    }, s.speed);
  };
  P.engage = function () {
    this.engaged = true;
    if (this.playing) this.play(false);
  };

  /* ------------------------------------------------------------------------
     5. EVENTI
     ------------------------------------------------------------------------ */
  P.bind = function () {
    var s = this, stage = s.stage;

    s._onResize = function () { clearTimeout(s._rsz); s._rsz = setTimeout(function () { s.measure(); s.kick(); }, 120); };
    window.addEventListener('resize', s._onResize);
    s._onVis = function () { if (!document.hidden) { s.kick(); s.restartBar(); } };
    document.addEventListener('visibilitychange', s._onVis);
    if (window.ResizeObserver) { s._ro = new ResizeObserver(function () { s._onResize(); }); s._ro.observe(stage); }

    // --- trascinamento / swipe ---
    var drag = null, suppress = 0;
    stage.addEventListener('pointerdown', function (e) {
      if (s.zoomed) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, t: s.target, id: e.pointerId, on: false, samples: [{ x: e.clientX, time: e.timeStamp }] };
    });
    stage.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (e.pointerType === 'mouse' && !(e.buttons & 1)) { end(e); return; }
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
        if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
          drag.on = true; s.dragging = true; s.classList.add('is-dragging');
          try { stage.setPointerCapture(e.pointerId); } catch (err) { /* niente */ }
        } else return;
      }
      drag.samples.push({ x: e.clientX, time: e.timeStamp });
      if (drag.samples.length > 6) drag.samples.shift();
      s.target = drag.t - dx / s.unit;
      var idx = ((Math.round(s.target) % s.n) + s.n) % s.n;
      if (idx !== s.index) s.setIndex(idx);
      s.setStill(false);
      s.kick();
    });
    function end(e) {
      if (!drag) return;
      var dd = drag; drag = null;
      if (!dd.on) return;
      s.dragging = false; s.classList.remove('is-dragging');
      suppress = performance.now() + 60;
      var f = dd.samples[0], l = dd.samples[dd.samples.length - 1];
      var vx = (l.time - f.time) > 0 ? (l.x - f.x) / (l.time - f.time) : 0;
      var dx = (e && e.clientX != null ? e.clientX : l.x) - dd.x;
      var from = Math.round(dd.t), sign = -1;
      if (s.mobile) {
        if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) s.moveTo(from + sign * (dx > 0 ? 1 : -1));
        else s.moveTo(from);
      } else {
        var i = Math.round(s.target + sign * vx * 160 / s.unit);
        if (i === from && Math.abs(vx) > 0.3) i = from + sign * (vx > 0 ? 1 : -1);
        i = clamp(i, from - 2, from + 2);
        s.moveTo(i);
      }
    }
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    s.addEventListener('click', function (e) { if (performance.now() < suppress) { e.preventDefault(); e.stopPropagation(); } }, true);

    // --- trackpad orizzontale ---
    var acc = 0, lock = 0;
    stage.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || s.zoomed) return;
      e.preventDefault();
      if (performance.now() < lock) return;
      acc += e.deltaX;
      if (Math.abs(acc) > 45) { if (acc > 0) s.next(); else s.prev(); acc = 0; lock = performance.now() + 520; }
    }, { passive: false });

    // --- tastiera ---
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); s.next(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); s.prev(); }
    });
    s.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (s._sheetCard) { var c = s._sheetCard; s.closeSheet(); c.querySelector('[data-rw-add]').focus(); }
      else if (s.zoomed) s.closeZoom();
    });

    // --- clic ---
    s.addEventListener('click', function (e) { s.onClick(e); });

    // --- pannello: hover, engage, cambio taglia ---
    var panel = s.querySelector('.rw__panel');
    panel.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') s.panelHover = true; });
    panel.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { s.panelHover = false; s.restartBar(); } });
    panel.addEventListener('click', function (e) { if (e.target.closest('button, a, input, select, label')) s.engage(); });
    panel.addEventListener('change', function (e) { s.engage(); s.onOption(e); });
    panel.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse') return;
      var card = e.target.closest('[data-rw-card]');
      if (card && !card.classList.contains('is-hot')) s.hot(+card.dataset.rwCard);
    });
    panel.addEventListener('pointerout', function (e) {
      if (e.pointerType !== 'mouse') return;
      var card = e.target.closest('[data-rw-card]');
      if (card && !card.contains(e.relatedTarget)) s.hot(0);
    });

    // valori iniziali delle taglie
    s.querySelectorAll('[data-rw-card]').forEach(function (card) { s.syncCard(card, true); });
  };

  P.onClick = function (e) {
    var s = this, t = e.target, el;
    if ((el = t.closest('[data-rw-pick-close]'))) { s.closeSheet(); return; }
    if ((el = t.closest('[data-rw-zoom-close]'))) { s.closeZoom(); return; }
    if (s.zoomed && (t === s.lb || t === s.lbStage || t.closest('.rw__lb') && !t.closest('.rw__lb-model, .rw__lb-top'))) { s.closeZoom(); return; }
    if ((el = t.closest('[data-rw-zoom]'))) { s.openZoom(); return; }
    if (t.closest('[data-rw-next]')) { s.next(); return; }
    if (t.closest('[data-rw-prev]')) { s.prev(); return; }
    if ((el = t.closest('[data-rw-tick]'))) { s.go(+el.dataset.rwTick); return; }
    if (t.closest('[data-rw-auto]')) { if (!s.playing) s.engaged = false; s.play(!s.playing); return; }
    if ((el = t.closest('[data-rw-pin]'))) { s.engage(); s.hot(+el.dataset.rwPin, true); return; }
    if ((el = t.closest('[data-rw-go]'))) {
      var body = el.closest('[data-rw-model]');
      var b = s.bodies[+body.dataset.index];
      var k = s.rank(b);
      if (k !== 0 && Math.abs(k) < 6) s.moveTo(Math.round(s.target) + k);
      else if (k === 0) s.openZoom();
      return;
    }
    if ((el = t.closest('[data-rw-confirm]'))) { s.confirm(el); return; }
    if ((el = t.closest('[data-rw-add]'))) { s.togglePicker(el.closest('[data-rw-card]')); return; }
    if ((el = t.closest('[data-rw-all]'))) { s.addAll(el); return; }
  };

  /* evidenzia pin + riga corrispondenti */
  P.hot = function (n, reveal) {
    var s = this;
    s.querySelectorAll('.is-hot').forEach(function (el) { el.classList.remove('is-hot'); });
    if (!n) return;
    var scope = s.zoomed ? s.lbStage : s.heroes[s.index];
    var pin = scope && scope.querySelector('[data-rw-pin="' + n + '"]');
    if (pin) pin.classList.add('is-hot');
    var card = s.panels[s.index].querySelector('[data-rw-card="' + n + '"]');
    if (!card) return;
    card.classList.add('is-hot');
    if (reveal) s.reveal(card);
  };
  P.reveal = function (card) {
    var list = card.parentElement, beh = this.rm ? 'auto' : 'smooth';
    var lr = list.getBoundingClientRect(), cr = card.getBoundingClientRect();
    if (list.scrollWidth > list.clientWidth + 1) list.scrollTo({ left: list.scrollLeft + cr.left - lr.left - 20, behavior: beh });
    else if (list.scrollHeight > list.clientHeight + 1) list.scrollTo({ top: card.offsetTop - list.offsetTop - 12, behavior: beh });
    else if (cr.top < 0 || cr.bottom > window.innerHeight - 140) window.scrollBy({ top: cr.top - 0.3 * window.innerHeight, behavior: beh });
  };

  /* ------------------------------------------------------------------------
     6. POPUP "VIEW LOOK"
     ------------------------------------------------------------------------ */
  P.openZoom = function () {
    var s = this;
    if (s.zoomed) return;
    s.engage(); s.hot(0);
    var hero = s.heroes[s.index];
    var srcFig = hero.querySelector('.rw__figure');
    var wrap = document.createElement('div');
    wrap.className = 'rw__lb-model';
    wrap.appendChild(hero.querySelector('.rw__shadow').cloneNode(true));
    var fig = srcFig.cloneNode(true);
    var z = fig.querySelector('[data-rw-zoom]'); if (z) z.remove();
    fig.querySelectorAll('[data-rw-pin]').forEach(function (p) { p.tabIndex = 0; });
    fig.querySelectorAll('img').forEach(function (im) { im.loading = 'eager'; im.classList.add('is-decoded'); });
    var foot = hero.style.getPropertyValue('--rw-foot');
    if (foot) wrap.style.setProperty('--rw-foot', foot);
    wrap.appendChild(fig);
    s.lbStage.innerHTML = '';
    s.lbStage.appendChild(wrap);
    s.querySelector('[data-rw-lb-kicker]').textContent = s.lb.dataset.word + ' ' + pad(s.index + 1);
    s.querySelector('[data-rw-lb-name]').textContent = hero.dataset.name;

    s.zoomed = true;
    s.classList.add('rw--zoom');
    s.lb.setAttribute('aria-hidden', 'false');
    var sr = s.lbStage.getBoundingClientRect();
    var h = Math.max(160, Math.min(sr.height, sr.width / 0.5625));
    wrap.style.setProperty('--rw-model-h', Math.round(h) + 'px');
    fig.querySelectorAll('img').forEach(function (im) { im.sizes = Math.round(h * 0.5625) + 'px'; });

    if (!s.rm) {
      var a = srcFig.getBoundingClientRect(), b = fig.getBoundingClientRect();
      s._at = 'translate3d(' + (a.left - b.left) + 'px,' + (a.bottom - b.bottom) + 'px,0) scale(' + (a.height / b.height) + ')';
      wrap.style.transformOrigin = '0 100%';
      wrap.style.transition = 'none';
      wrap.style.transform = s._at;
      void wrap.offsetWidth;
      wrap.style.transition = '';
      wrap.style.transform = '';
    }
    s.querySelector('[data-rw-zoom-close]').focus({ preventScroll: true });
  };

  P.closeZoom = function () {
    var s = this;
    if (!s.zoomed) return;
    s.zoomed = false;
    var wrap = s.lbStage.querySelector('.rw__lb-model');
    var hero = s.heroes[s.index];
    if (wrap && !s.rm && hero) {
      var fig = wrap.querySelector('.rw__figure');
      wrap.style.transform = '';
      var a = hero.querySelector('.rw__figure').getBoundingClientRect(), b = fig.getBoundingClientRect();
      if (a.height && b.height) wrap.style.transform = 'translate3d(' + (a.left - b.left) + 'px,' + (a.bottom - b.bottom) + 'px,0) scale(' + (a.height / b.height) + ')';
    }
    var hadFocus = s.lb.contains(document.activeElement);
    s.classList.remove('rw--zoom');
    s.lb.setAttribute('aria-hidden', 'true');
    s.hot(0);
    clearTimeout(s._lbT);
    s._lbT = setTimeout(function () { if (!s.zoomed) s.lbStage.innerHTML = ''; }, 950);
    if (hadFocus) s.stage.focus({ preventScroll: true });
    s.restartBar();
  };

  /* ------------------------------------------------------------------------
     7. TAGLIE E AGGIUNTA ALLA BAG
     ------------------------------------------------------------------------ */
  P.variantsOf = function (card) {
    if (!card._variants) {
      var sc = card.querySelector('[data-rw-variants]') || (card._picker && card._picker.querySelector('[data-rw-variants]'));
      card._variants = sc ? JSON.parse(sc.textContent) : [];
    }
    return card._variants;
  };
  P.pickerOf = function (card) { return card._picker || card.querySelector('[data-rw-picker]'); };

  P.syncCard = function (card, initial) {
    var s = this, picker = s.pickerOf(card);
    if (!picker) return;
    card._picker = picker;
    var variants = s.variantsOf(card);
    var sel = [];
    picker.querySelectorAll('fieldset').forEach(function (fs, i) {
      var c = fs.querySelector('input:checked'); sel[i] = c ? c.value : null;
    });
    picker.querySelectorAll('fieldset').forEach(function (fs, i) {
      fs.querySelectorAll('input').forEach(function (inp) {
        var ok = variants.some(function (v) {
          return v.a && v.o[i] === inp.value && v.o.every(function (o, j) { return j === i || !sel[j] || o === sel[j]; });
        });
        inp.closest('.rw__pill').classList.toggle('is-unavailable', !ok);
      });
    });
    var match = variants.find(function (v) { return v.a && v.o.every(function (o, j) { return o === sel[j]; }); });
    var btn = picker.querySelector('[data-rw-confirm]'), lbl = picker.querySelector('[data-rw-confirm-label]');
    btn.disabled = !match;
    lbl.textContent = match ? lbl.dataset.add : (this.dataset.msgSoldout || 'Sold out');
    card.dataset.selected = match ? match.id : '';
    if (!initial) card.dataset.touched = '1';
  };

  P.onOption = function (e) {
    var card = e.target.closest('[data-rw-card]') || (e.target.closest('[data-rw-picker]') || {})._card;
    if (card) this.syncCard(card);
  };

  P.togglePicker = function (card, forceOpen) {
    var s = this;
    if (!card || card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
    var picker = s.pickerOf(card);
    card._picker = picker;
    var add = card.querySelector('[data-rw-add]');
    var open = card.classList.contains('is-picking');
    if (open && !forceOpen) {
      if (s.mobile) s.closeSheet(); else s.closePicker(card);
      return;
    }
    if (open) return;
    if (s.mobile) {
      s.closeSheet();
      s.openSheet(card);
    } else {
      picker.hidden = false;
      card.classList.add('is-picking');
      add.setAttribute('aria-expanded', 'true');
      s.reveal(card);
    }
    var c = picker.querySelector('input:checked') || picker.querySelector('input');
    if (c) c.focus({ preventScroll: true });
  };
  P.closePicker = function (card) {
    var picker = this.pickerOf(card);
    if (picker) picker.hidden = true;
    card.classList.remove('is-picking');
    var add = card.querySelector('[data-rw-add]');
    if (add && !card.classList.contains('is-added')) add.setAttribute('aria-expanded', 'false');
  };

  /* foglio dal basso su telefono */
  P.ensureHost = function () {
    var s = this;
    if (s._host) return s._host;
    var host = document.createElement('div');
    host.className = 'rw-sheet-host';
    host.innerHTML = '<button class="rw__pick-scrim" type="button" data-rw-pick-close tabindex="-1" aria-hidden="true"></button>';
    var cs = getComputedStyle(s);
    ['--rw-panel', '--rw-text', '--rw-muted', '--rw-line', '--rw-accent', '--rw-on-accent', '--rw-btn-bg', '--rw-btn-fg', '--rw-btn-radius', '--rw-pill-radius', '--rw-bar-r', '--rw-thumb-radius', '--rw-pt-size', '--rw-price', '--rw-opt', '--rw-ease', '--rw-ease-sheet', '--rw-ease-spring']
      .forEach(function (v) { host.style.setProperty(v, cs.getPropertyValue(v)); });
    host.style.fontFamily = cs.fontFamily; host.style.color = cs.color;
    host.addEventListener('click', function (e) { s.engage(); s.onClick(e); });
    host.addEventListener('change', function (e) { s.engage(); if (s._sheetCard) s.syncCard(s._sheetCard); });
    host.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && s._sheetCard) { var c = s._sheetCard; s.closeSheet(); c.querySelector('[data-rw-add]').focus(); }
    });
    document.body.appendChild(host);
    s._host = host;
    return host;
  };
  P.openSheet = function (card) {
    var s = this, host = s.ensureHost(), picker = s.pickerOf(card);
    s.variantsOf(card);
    picker._card = card;
    host.appendChild(picker);
    picker.hidden = false;
    card.classList.add('is-picking');
    card.querySelector('[data-rw-add]').setAttribute('aria-expanded', 'true');
    s._sheetCard = card;
    s.classList.add('rw--picking');
    void host.offsetWidth;
    host.classList.add('is-open');
  };
  P.closeSheet = function () {
    var s = this, card = s._sheetCard;
    if (!card) return;
    s._sheetCard = null;
    s.dock(card);
    s.closePicker(card);
    if (s._host) s._host.classList.remove('is-open');
    s.classList.remove('rw--picking');
  };
  P.dock = function (card) {
    var picker = card._picker;
    if (picker && picker.parentElement !== card) card.appendChild(picker);
  };
  P.dockAll = function () {
    var s = this;
    if (s._sheetCard) s.closeSheet();
    s.querySelectorAll('[data-rw-card]').forEach(function (c) { s.dock(c); });
  };

  P.confirm = function (btn) {
    var s = this;
    var picker = btn.closest('[data-rw-picker]');
    var card = picker._card || picker.closest('[data-rw-card]');
    if (!card || btn.disabled) return;
    card.dataset.touched = '1';
    var id = +card.dataset.selected;
    if (!id) return;
    var panel = card.closest('[data-rw-panel]');
    var msg = panel.querySelector('[data-rw-msg]');
    msg.textContent = '';
    card.classList.add('is-loading');
    if (s.mobile) s.closeSheet();
    window.OffdutyBag.add([{ id: id, quantity: 1 }]).then(function () {
      card.classList.remove('is-loading');
      s.markAdded(card);
      s.checkComplete(panel);
    }, function () {
      card.classList.remove('is-loading');
      msg.textContent = s.dataset.msgError || 'Couldn’t add to bag. Please try again.';
    });
  };

  P.markAdded = function (card) {
    var s = this;
    s.dock(card);
    s.closePicker(card);
    card.classList.add('is-added');
    var add = card.querySelector('[data-rw-add]');
    add.setAttribute('aria-label', add.dataset.addedLabel);
    add.removeAttribute('aria-expanded');
    if (s.mobile && !s.rm && navigator.vibrate) { try { navigator.vibrate(12); } catch (e) { /* niente */ } }
  };

  P.checkComplete = function (panel) {
    var cards = panel.querySelectorAll('[data-rw-card]');
    var done = Array.prototype.every.call(cards, function (c) { return c.classList.contains('is-added'); });
    if (cards.length >= 2 && done) {
      panel.classList.add('is-complete');
      panel.querySelector('[data-rw-msg]').textContent = '';
    }
  };

  P.addAll = function (btn) {
    var s = this;
    var panel = btn.closest('[data-rw-panel]');
    if (panel.classList.contains('is-complete') || btn.classList.contains('is-loading')) return;
    var msg = panel.querySelector('[data-rw-msg]');
    msg.textContent = '';
    var cards = Array.prototype.filter.call(panel.querySelectorAll('[data-rw-card]'), function (c) { return !c.classList.contains('is-added'); });
    var ready = [], pending = [];
    cards.forEach(function (c) { if (c.dataset.touched === '1' && c.dataset.selected) ready.push(c); else pending.push(c); });
    if (ready.length) {
      btn.classList.add('is-loading');
      ready.forEach(function (c) { c.classList.add('is-loading'); });
      window.OffdutyBag.add(ready.map(function (c) { return { id: +c.dataset.selected, quantity: 1 }; })).then(function () {
        ready.forEach(function (c) { c.classList.remove('is-loading'); s.markAdded(c); });
        btn.classList.remove('is-loading');
        s.checkComplete(panel);
      }, function () {
        ready.forEach(function (c) { c.classList.remove('is-loading'); });
        btn.classList.remove('is-loading');
        msg.textContent = s.dataset.msgError || 'Couldn’t add to bag. Please try again.';
      });
    }
    if (pending.length) {
      if (s.mobile) s.togglePicker(pending[0], true);
      else pending.forEach(function (c) { s.togglePicker(c, true); });
      if (!s.mobile) s.reveal(pending[0]);
      var names = pending.map(function (c) { return c.dataset.title; }).join(', ');
      msg.textContent = (s.dataset.msgChoose || 'Pick a size for: [items]').replace('[items]', names);
    }
  };

  /* ------------------------------------------------------------------------
     8. CURSORE "DRAG / VIEW"
     ------------------------------------------------------------------------ */
  P.setupCursor = function () {
    var s = this, cur = s.cursor;
    if (!MQ_FINE.matches) { if (cur) cur.remove(); s.cursor = null; return; }
    s.classList.add('rw--cursor');
    var x = 0, y = 0, tx = 0, ty = 0, first = true;
    function loop() {
      var k = s.rm ? 1 : 0.18;
      x += (tx - x) * k; y += (ty - y) * k;
      cur.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      if (Math.abs(tx - x) > 0.2 || Math.abs(ty - y) > 0.2) s._craf = requestAnimationFrame(loop);
      else s._craf = 0;
    }
    s.stage.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = s.stage.getBoundingClientRect();
      tx = e.clientX - r.left; ty = e.clientY - r.top;
      if (first) { x = tx; y = ty; first = false; }
      cur.classList.add('is-on');
      var t = e.target;
      var view = !s.dragging && !!t.closest('.rw__hero.is-on [data-rw-zoom]');
      var link = !s.dragging && !view && !!t.closest('[data-rw-pin], .rw__hit');
      cur.classList.toggle('is-view', view);
      cur.classList.toggle('is-link', link);
      if (!s._craf) s._craf = requestAnimationFrame(loop);
    });
    s.stage.addEventListener('pointerleave', function () {
      cur.classList.remove('is-on', 'is-link', 'is-view');
      first = true;
    });
  };

  customElements.define('runway-section', RunwaySection);
})();

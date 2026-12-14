/* Navigation entre univers, transition en nuages, carrousels et modale. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var universes = Array.prototype.slice.call(document.querySelectorAll('.universe'));
  var ids = universes.map(function (u) { return u.id; });
  var dots = Array.prototype.slice.call(document.querySelectorAll('#dots button'));
  var cloudsEl = document.getElementById('clouds');
  var modal = document.getElementById('modal');

  var current = 0;
  var locked = false;
  /* Logo d'une entreprise, retrouvé dans les expériences du profil. */
  function companyLogo(name) {
    var xs = (window.PORTFOLIO && window.PORTFOLIO.profile && window.PORTFOLIO.profile.experiences) || [];
    for (var i = 0; i < xs.length; i++) if (xs[i].company === name) return xs[i].logo || '';
    return '';
  }

  var calmUntil = 0; // ignore les évènements de molette résiduels (inertie)

  /* ------------------------------------------------------------------
     Carrousel
     ------------------------------------------------------------------ */
  function Carousel(root, items, onOpen) {
    this.root = root;
    this.items = items;
    this.track = root.querySelector('.track');
    this.viewport = root.querySelector('.viewport');
    this.prevBtn = root.querySelector('.prev');
    this.nextBtn = root.querySelector('.next');
    this.barsEl = root.querySelector('.bars');
    this.page = 0;
    this.onOpen = onOpen;
    this.build();
    this.bind();
    this.layout();
  }

  Carousel.prototype.build = function () {
    var self = this;
    this.items.forEach(function (item, i) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'card';
      card.setAttribute('aria-haspopup', 'dialog');

      var chrome = document.createElement('span');
      chrome.className = 'chrome';
      chrome.setAttribute('aria-hidden', 'true');
      chrome.innerHTML = '<i></i><i></i><i></i>';
      var url = document.createElement('em');
      url.textContent = item.title.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.dev';
      chrome.appendChild(url);

      var thumb = document.createElement('span');
      thumb.className = 'thumb';
      thumb.setAttribute('aria-hidden', 'true');
      var num = document.createElement('b');
      num.textContent = String(i + 1).padStart(2, '0');
      thumb.appendChild(num);

      var body = document.createElement('span');
      body.className = 'card-body';
      var title = document.createElement('span');
      title.className = 'card-title';
      title.textContent = item.title;
      var desc = document.createElement('span');
      desc.className = 'card-desc';
      desc.textContent = item.short;
      var tags = document.createElement('span');
      tags.className = 'tags';
      item.tags.forEach(function (t) {
        var s = document.createElement('span');
        s.textContent = t;
        tags.appendChild(s);
      });
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(tags);

      card.appendChild(chrome);
      card.appendChild(thumb);
      card.appendChild(body);
      card.addEventListener('click', function () { self.onOpen(item, card); });
      self.track.appendChild(card);
    });
  };

  Carousel.prototype.perView = function () {
    var pv = parseInt(getComputedStyle(this.root).getPropertyValue('--pv'), 10);
    return pv > 0 ? pv : 1;
  };

  Carousel.prototype.pageCount = function () {
    return Math.max(1, Math.ceil(this.items.length / this.perView()));
  };

  Carousel.prototype.layout = function () {
    var pages = this.pageCount();
    if (this.page > pages - 1) this.page = pages - 1;
    // barres cliquables
    var self = this;
    this.barsEl.innerHTML = '';
    if (pages > 1) {
      for (var p = 0; p < pages; p++) {
        (function (p) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', 'Page ' + (p + 1) + ' sur ' + pages);
          b.addEventListener('click', function () { self.goTo(p); });
          self.barsEl.appendChild(b);
        })(p);
      }
    }
    this.update(true);
  };

  Carousel.prototype.update = function (instant) {
    var pv = this.perView();
    var pages = this.pageCount();
    var first = this.track.children[0];
    if (!first) return;
    var gap = parseFloat(getComputedStyle(this.track).columnGap) || 0;
    var index = Math.min(this.page * pv, Math.max(0, this.items.length - pv));
    var x = index * (first.getBoundingClientRect().width + gap);
    if (instant) {
      var prev = this.track.style.transition;
      this.track.style.transition = 'none';
      this.track.style.transform = 'translateX(' + (-x) + 'px)';
      void this.track.offsetWidth;
      this.track.style.transition = prev;
    } else {
      this.track.style.transform = 'translateX(' + (-x) + 'px)';
    }
    var bars = this.barsEl.children;
    for (var i = 0; i < bars.length; i++) {
      bars[i].setAttribute('aria-current', i === this.page ? 'true' : 'false');
    }
    this.prevBtn.disabled = this.page <= 0;
    this.nextBtn.disabled = this.page >= pages - 1;
    // Les cartes hors écran ne doivent pas être atteignables au clavier.
    var firstVisible = index, lastVisible = index + pv - 1;
    for (var c = 0; c < this.track.children.length; c++) {
      var visible = c >= firstVisible && c <= lastVisible;
      this.track.children[c].tabIndex = visible ? 0 : -1;
      this.track.children[c].setAttribute('aria-hidden', visible ? 'false' : 'true');
    }
  };

  Carousel.prototype.goTo = function (p) {
    p = Math.max(0, Math.min(this.pageCount() - 1, p));
    if (p === this.page) return;
    this.page = p;
    this.update(false);
  };
  Carousel.prototype.next = function () { this.goTo(this.page + 1); };
  Carousel.prototype.prev = function () { this.goTo(this.page - 1); };

  Carousel.prototype.bind = function () {
    var self = this;
    this.prevBtn.addEventListener('click', function () { self.prev(); });
    this.nextBtn.addEventListener('click', function () { self.next(); });

    // Glisser au doigt (horizontal)
    var sx = 0, sy = 0;
    this.viewport.addEventListener('touchstart', function (e) {
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    this.viewport.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) self.next(); else self.prev();
      }
    }, { passive: true });

    // Défilement horizontal au pavé tactile / molette latérale
    var lastH = 0;
    this.viewport.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 12) {
        e.preventDefault();
        var now = performance.now();
        if (now - lastH > 450) {
          lastH = now;
          if (e.deltaX > 0) self.next(); else self.prev();
        }
      }
    }, { passive: false });
  };


  /* ------------------------------------------------------------------
     Carrousel « coverflow » 3D infini (page Roblox).
     Défilement continu à vitesse constante ; la carte sélectionnée est celle
     la plus proche du centre. Pause (en douceur) au survol des cartes, des
     flèches et du bouton « Voir le projet ».
     ------------------------------------------------------------------ */
  var SPEED = 0.24;  // cartes par seconde (vitesse constante, à ajuster)
  var PERSP = 1100;  // doit correspondre à la propriété perspective du CSS
  var EXTRA = 2;     // cartes supplémentaires rendues de chaque côté (elles sortent de l'écran)
  var canHover = window.matchMedia('(hover: hover)').matches;
  function mod(x, m) { return ((x % m) + m) % m; }
  function circ(x, m) { x = mod(x, m); return x > m / 2 ? x - m : x; }

  function Coverflow(root, items, onOpen) {
    this.root = root;
    this.items = items;
    this.n = items.length;
    this.onOpen = onOpen;
    this.viewport = root.querySelector('.viewport');
    this.track = root.querySelector('.track');
    this.prevBtn = root.querySelector('.prev');
    this.nextBtn = root.querySelector('.next');
    this.barsEl = root.querySelector('.bars');
    // On duplique la liste pour avoir assez de cartes pour une boucle sans "trou".
    var reps = Math.max(1, Math.ceil(14 / Math.max(1, this.n)));
    this.list = [];
    for (var r = 0; r < reps; r++) {
      for (var i = 0; i < this.n; i++) this.list.push({ item: items[i], idx: i, clone: r > 0 });
    }
    this.m = this.list.length;
    this.pos = 0;          // position fractionnaire (en cartes)
    this.tween = null;     // cible d'un déplacement manuel (flèches, clic...)
    this.v = 0;            // vitesse courante (cartes/s)
    this.paused = false;
    this.nearest = -1;
    this.last = 0;
    this.cards = [];
    this.captionReady = false;
    this.capTimer = null;
    this.caption = document.createElement('div');
    this.caption.className = 'cf-caption';
    root.insertBefore(this.caption, this.barsEl);
    this.build();
    this.bind();
    this.layout();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  Coverflow.prototype.build = function () {
    var self = this;
    this.list.forEach(function (entry, i) {
      var item = entry.item;
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'cf-card';
      card.setAttribute('aria-label', item.title);
      if (entry.clone) card.setAttribute('aria-hidden', 'true');
      card.style.setProperty('--h', String(200 + entry.idx * 26));
      card._hs = 0;

      var ph = document.createElement('span');
      ph.className = 'cf-ph';
      ph.setAttribute('aria-hidden', 'true');
      var n = document.createElement('b');
      n.textContent = String(entry.idx + 1).padStart(2, '0');
      var t = document.createElement('span');
      t.textContent = item.title;
      ph.appendChild(n);
      ph.appendChild(t);
      card.appendChild(ph);

      if (item.icon) {
        var img = document.createElement('img');
        img.alt = '';
        img.draggable = false;
        img.addEventListener('error', function () { img.remove(); });
        img.src = item.icon;
        card.appendChild(img);
      }
      if (item.company) {
        var logo = companyLogo(item.company);
        var badge = document.createElement('span');
        badge.className = 'cf-company';
        badge.title = 'Réalisé chez ' + item.company;
        if (logo) {
          var li = document.createElement('img');
          li.alt = item.company;
          li.draggable = false;
          li.src = logo;
          badge.appendChild(li);
        } else {
          badge.textContent = item.company;
        }
        card.appendChild(badge);
      } else {
        var perso = document.createElement('span');
        perso.className = 'cf-perso';
        perso.textContent = 'Projet perso';
        card.appendChild(perso);
      }
      card.addEventListener('click', function () {
        var d = circ(i - self.pos, self.m);
        if (Math.abs(d) >= 0.5) self.moveBy(Math.round(d)); // la carte glisse au centre...
        self.onOpen(item, card);                              // ...et la modale s'ouvre
      });
      self.track.appendChild(card);
      self.cards.push(card);
    });
  };

  Coverflow.prototype.layout = function () {
    var self = this;
    var W = this.viewport.clientWidth || 800;
    var small = window.innerWidth < 640;
    this.vis = small ? 3 : 4;
    var cw = small ? Math.min(190, window.innerWidth * 0.34) : Math.max(170, Math.min(340, W / 3.6));
    // La hauteur totale (cartes les plus hautes) doit tenir à l'écran avec le texte.
    var maxCw = (window.innerHeight - (small ? 560 : 460)) / 2.05;
    this.cw = Math.max(small ? 100 : 130, Math.min(cw, maxCw));
    this.ch = this.cw; // la carte centrale est un carré parfait
    // Géométrie « salle entourée d'écrans » : à l'écran, les bords haut et bas des cartes
    // suivent deux paraboles (plus hautes sur les côtés) et leurs bords verticaux se
    // rapprochent vers l'extérieur (cartes de plus en plus étroites).
    this.beta = small ? 0.26 : 0.17;                 // compression horizontale : largeur d'une carte ~ cos(beta * distance)
    this.gapf = 0.07;                 // espace entre deux cartes (en largeur de carte)
    this.kc = (small ? 0.05 : 0.03) / this.cw;        // courbure des paraboles
    this.hc = this.cw / 2 - this.kc * (this.cw / 2) * (this.cw / 2); // la carte centrale est carrée
    this.root.style.setProperty('--cw', this.cw + 'px');
    this.root.style.setProperty('--ch', this.ch + 'px');
    this.root.style.setProperty('--stage-h', Math.round(this.ch * 2.05) + 'px');
    this.barsEl.innerHTML = '';
    if (this.n > 1) {
      this.items.forEach(function (it, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', it.title);
        b.addEventListener('click', function () { self.goToItem(i); });
        self.barsEl.appendChild(b);
      });
    }
    this.nearest = -1;
    this.captionReady = false;
    this.clipToPage();
    this.render(0);
  };

  // Les cartes doivent sortir jusqu'aux bords de la page, mais jamais au-delà :
  // sinon la page devient défilable horizontalement. On coupe donc le carrousel
  // pile au bord de la zone visible (overflow: clip + marge jusqu'au bord).
  Coverflow.prototype.clipToPage = function () {
    var vp = this.viewport;
    var sc = this.root.closest('.scroller');
    if (!sc || !(window.CSS && CSS.supports('overflow-clip-margin: 1px'))) return;
    // Recalcule aussi quand la zone visible change (barre de défilement, redimensionnement).
    if (!this._clipObs && window.ResizeObserver) {
      var self = this;
      this._clipObs = new ResizeObserver(function () { self.clipToPage(); });
      this._clipObs.observe(sc);
    }
    vp.style.overflow = '';
    vp.style.overflowClipMargin = '';
    var v = vp.getBoundingClientRect(), s = sc.getBoundingClientRect();
    var zoom = vp.offsetWidth ? v.width / vp.offsetWidth : 1;
    var gap = Math.min(v.left - s.left, s.left + sc.clientWidth - v.right) / zoom;
    if (!(gap >= 0)) return;
    vp.style.overflow = 'clip';
    vp.style.overflowClipMargin = Math.floor(gap) + 'px';
  };

  // Abscisse à l'écran (par rapport au centre) pour une position s exprimée en nombre de cartes.
  Coverflow.prototype.sx = function (s) {
    var b = this.beta, lim = Math.PI / 2 / b * 0.995;
    s = Math.max(-lim, Math.min(lim, s));
    return this.cw * Math.sin(b * s) / b;
  };

  // Homographie qui envoie le carré (0,0)-(1,1) sur un quadrilatère quelconque (Heckbert).
  function quadMatrix(p, size) {
    var x0 = p[0][0], y0 = p[0][1], x1 = p[1][0], y1 = p[1][1], x2 = p[2][0], y2 = p[2][1], x3 = p[3][0], y3 = p[3][1];
    var dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
    var dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    var a, b, c, d, e, f, g, h;
    if (Math.abs(dx3) < 1e-9 && Math.abs(dy3) < 1e-9) {
      a = x1 - x0; b = x2 - x1; c = x0; d = y1 - y0; e = y2 - y1; f = y0; g = 0; h = 0;
    } else {
      var den = dx1 * dy2 - dx2 * dy1;
      g = (dx3 * dy2 - dx2 * dy3) / den;
      h = (dx1 * dy3 - dx3 * dy1) / den;
      a = x1 - x0 + g * x1; b = x3 - x0 + h * x3; c = x0;
      d = y1 - y0 + g * y1; e = y3 - y0 + h * y3; f = y0;
    }
    var k = 1 / size; // l'élément fait size x size pixels
    return 'matrix3d(' + [a * k, d * k, 0, g * k, b * k, e * k, 0, h * k, 0, 0, 1, 0, c, f, 0, 1].map(function (v) { return v.toFixed(5); }).join(',') + ')';
  }

  // Dessine toutes les cartes pour la position courante.
  Coverflow.prototype.render = function (dt) {
    var self = this;
    var half = 0.5 - this.gapf / 2;
    this.cards.forEach(function (card, i) {
      var d = circ(i - self.pos, self.m), a = Math.abs(d);
      if (a > self.vis + EXTRA) {
        if (card._shown !== false) { card.style.visibility = 'hidden'; card._shown = false; }
        return;
      }
      if (card._shown !== true) { card.style.visibility = 'visible'; card._shown = true; }
      // Pas de fondu : les cartes restent opaques et sortent simplement de l'écran.
      // o sert seulement à savoir si la carte est assez proche pour être cliquable.
      var o = Math.max(0, Math.min(1, (self.vis + 0.5 - a) / 0.5));
      var xl = self.sx(d - half), xr = self.sx(d + half);
      var hl = self.hc + self.kc * xl * xl, hr = self.hc + self.kc * xr * xr;
      // Zoom au survol / à l'approche du centre : appliqué au quadrilatère déformé lui-même.
      var hover = canHover && o > 0.5 && card.matches(':hover') ? 1 : 0;
      card._hs += (hover - card._hs) * Math.min(1, dt * 12);
      var sc = 1 + 0.05 * Math.max(0, 1 - a) + 0.07 * card._hs;
      var cx = (xl + xr) / 2;
      var off = self.cw / 2;
      function P(x, y) { return [cx + (x - cx) * sc + off, y * sc + off]; }
      var q = [P(xl, -hl), P(xr, -hr), P(xr, hr), P(xl, hl)]; // haut-gauche, haut-droit, bas-droit, bas-gauche
      card.style.transform = quadMatrix(q, self.cw);
      card.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
      card.style.zIndex = String(100 - Math.round(a * 10));
    });
    var near = mod(Math.round(this.pos), this.m);
    if (near !== this.nearest) { this.nearest = near; this.select(); }
  };

  // Met à jour la sélection (carte la plus proche du centre).
  Coverflow.prototype.select = function () {
    var self = this;
    var cur = this.list[this.nearest];
    this.cards.forEach(function (card, i) {
      var d = circ(i - self.nearest, self.m);
      card.classList.toggle('is-active', d === 0);
      card.tabIndex = (Math.abs(d) <= self.vis && !self.list[i].clone) ? 0 : -1;
    });
    var bars = this.barsEl.children;
    for (var i = 0; i < bars.length; i++) bars[i].setAttribute('aria-current', i === cur.idx ? 'true' : 'false');
    this.showCaption(cur.item, this.captionReady);
    this.captionReady = true;
  };

  Coverflow.prototype.buildCaption = function (item) {
    var self = this;
    var h = document.createElement('h3');
    h.textContent = item.title;
    var p = document.createElement('p');
    p.textContent = item.short;
    var tags = document.createElement('div');
    tags.className = 'tags';
    item.tags.forEach(function (t, j) {
      var s = document.createElement('span');
      s.textContent = t;
      s.style.setProperty('--j', String(j));
      tags.appendChild(s);
    });
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn primary';
    btn.textContent = 'Voir le projet';
    btn.addEventListener('click', function () { self.onOpen(item, btn); });
    this.caption.innerHTML = '';
    [h, p, tags, btn].forEach(function (el, k) {
      el.style.setProperty('--i', String(k));
      self.caption.appendChild(el);
    });
  };

  // Changement de texte animé : sortie rapide, puis entrée en cascade (titre, description, pastilles, bouton).
  Coverflow.prototype.showCaption = function (item, animate) {
    var self = this;
    clearTimeout(this.capTimer);
    if (!animate || reduceMotion) {
      this.buildCaption(item);
      this.caption.classList.remove('swap');
      return;
    }
    this.caption.classList.add('swap');
    this.capTimer = setTimeout(function () {
      self.buildCaption(item);
      void self.caption.offsetWidth; // les nouveaux éléments démarrent masqués...
      self.caption.classList.remove('swap'); // ...puis apparaissent en cascade
    }, 200);
  };

  Coverflow.prototype.loop = function (t) {
    requestAnimationFrame(this.loop);
    var u = this.root.closest('.universe');
    if (!u || !u.classList.contains('active') || document.hidden) { this.last = 0; return; }
    var dt = this.last ? Math.min(0.05, (t - this.last) / 1000) : 0;
    this.last = t;
    if (this.tween !== null) {
      // Déplacement manuel : on glisse en douceur vers la cible.
      var diff = this.tween - this.pos;
      this.pos += diff * Math.min(1, dt * 7);
      if (Math.abs(diff) < 0.002) { this.pos = this.tween; this.tween = null; }
      this.v = 0;
    } else {
      // Défilement automatique à vitesse constante (lissé seulement au départ et à l'arrêt).
      var target = (this.paused || modal.open || reduceMotion || this.n < 2) ? 0 : SPEED;
      this.v += (target - this.v) * Math.min(1, dt * 3);
      this.pos += this.v * dt;
    }
    this.render(dt);
  };

  Coverflow.prototype.moveBy = function (s) {
    if (!s) return;
    var base = this.tween !== null ? this.tween : Math.round(this.pos);
    this.tween = base + s;
  };
  Coverflow.prototype.goToItem = function (t) {
    var base = this.tween !== null ? this.tween : Math.round(this.pos);
    var cur = this.list[mod(base, this.m)].idx;
    var delta = mod(t - cur, this.n);
    if (delta > this.n / 2) delta -= this.n;
    this.moveBy(delta);
  };
  Coverflow.prototype.next = function () { this.moveBy(1); };
  Coverflow.prototype.prev = function () { this.moveBy(-1); };

  Coverflow.prototype.bind = function () {
    var self = this;
    this.prevBtn.addEventListener('click', function () { self.prev(); });
    this.nextBtn.addEventListener('click', function () { self.next(); });

    // Pause quand la souris survole une carte, une flèche ou « Voir le projet ».
    function hot(el) { return !!(el && el.closest && el.closest('.cf-card, .arrow, .cf-caption .btn')); }
    this.root.addEventListener('pointerover', function (e) {
      if (e.pointerType === 'mouse' && hot(e.target)) self.paused = true;
    });
    this.root.addEventListener('pointerout', function (e) {
      if (e.pointerType === 'mouse' && hot(e.target) && !hot(e.relatedTarget)) self.paused = false;
    });
    // Navigation au clavier : pause tant que le focus visible est dans le carrousel.
    this.root.addEventListener('focusin', function (e) {
      if (e.target.matches && e.target.matches(':focus-visible')) self.paused = true;
    });
    this.root.addEventListener('focusout', function () { self.paused = false; });

    var sx = 0, sy = 0;
    this.viewport.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    this.viewport.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) self.next(); else self.prev(); }
    }, { passive: true });
    var lastH = 0;
    this.viewport.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 12) {
        e.preventDefault();
        var now = performance.now();
        if (now - lastH > 350) { lastH = now; if (e.deltaX > 0) self.next(); else self.prev(); }
      }
    }, { passive: false });
  };

  /* ------------------------------------------------------------------
     Inventaire (page Minecraft) : grille de cases à gauche, détail du
     projet sélectionné à droite, bouton « Découvrir le projet » → modale.
     Chaque projet peut avoir  icon: "img/minecraft/xxx.png"  (image) ;
     à défaut, l'emoji  emoji: "🌱"  est affiché.
     ------------------------------------------------------------------ */
  var INV_MIN_SLOTS = 9; // 3 colonnes × 3 lignes minimum

  function Inventory(root, items, onOpen) {
    this.root = root;
    this.items = items;
    this.onOpen = onOpen;
    this.grid = root.querySelector('.inv-grid');
    this.panel = root.querySelector('.inv-panel');
    this.slots = [];
    this.sel = 0;
    this.build();
    this.select(0);
  }

  Inventory.prototype.build = function () {
    var self = this;
    var total = Math.max(INV_MIN_SLOTS, Math.ceil(this.items.length / 3) * 3);
    for (var i = 0; i < total; i++) {
      var item = this.items[i];
      var slot = document.createElement(item ? 'button' : 'div');
      slot.className = 'slot' + (item ? '' : ' empty');
      if (item) {
        slot.type = 'button';
        slot.setAttribute('aria-label', item.title);
        var glyph = document.createElement('span');
        glyph.className = 'glyph';
        glyph.setAttribute('aria-hidden', 'true');
        glyph.textContent = item.emoji || '📦';
        slot.appendChild(glyph);
        if (item.icon) {
          var img = document.createElement('img');
          img.alt = '';
          img.draggable = false;
          img.addEventListener('error', function () { this.remove(); });
          img.src = item.icon;
          slot.appendChild(img);
        }
        (function (i) {
          slot.addEventListener('click', function () { self.select(i); });
          slot.addEventListener('focus', function () { self.select(i); });
          slot.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') self.select(i); });
        })(i);
      } else {
        slot.setAttribute('aria-hidden', 'true');
      }
      this.grid.appendChild(slot);
      this.slots.push(slot);
    }
  };

  Inventory.prototype.select = function (i) {
    var self = this;
    var item = this.items[i];
    if (!item) return;
    var changed = i !== this.sel || !this.panel.firstChild;
    this.sel = i;
    this.slots.forEach(function (s, k) {
      s.classList.toggle('is-active', k === i);
      if (s.tagName === 'BUTTON') s.setAttribute('aria-pressed', k === i ? 'true' : 'false');
    });
    if (!changed) return;

    function el(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text) e.textContent = text;
      return e;
    }
    this.panel.innerHTML = '';
    var ic = el('div', 'inv-icon');
    ic.setAttribute('aria-hidden', 'true');
    if (item.icon) {
      var im = document.createElement('img');
      im.alt = ''; im.src = item.icon;
      im.addEventListener('error', function () { im.remove(); ic.textContent = item.emoji || '📦'; });
      ic.appendChild(im);
    } else {
      ic.textContent = item.emoji || '📦';
    }
    var btn = el('button', 'btn primary', 'Découvrir le projet');
    btn.type = 'button';
    btn.addEventListener('click', function () { self.onOpen(item, btn); });
    this.panel.appendChild(ic);
    this.panel.appendChild(el('h3', '', item.title));
    this.panel.appendChild(el('p', 'inv-desc', item.short));
    this.panel.appendChild(el('p', 'inv-meta', item.tags.join(' · ')));
    this.panel.appendChild(btn);
    if (!reduceMotion) {
      this.panel.classList.remove('pop');
      void this.panel.offsetWidth;
      this.panel.classList.add('pop');
    }
  };

  Inventory.prototype.layout = function () {};
  // Flèches ← / → : navigation dans la grille (par ordre de lecture).
  Inventory.prototype.next = function () { this.select(Math.min(this.items.length - 1, this.sel + 1)); };
  Inventory.prototype.prev = function () { this.select(Math.max(0, this.sel - 1)); };

  /* ------------------------------------------------------------------
     Navigateur à onglets (page Web) : un onglet = un projet, décrit directement
     dans la page du navigateur (pas de modale).
     ------------------------------------------------------------------ */
  function BrowserTabs(root, items) {
    this.root = root;
    this.items = items;
    this.tabsEl = root.querySelector('.br-tabs');
    this.pageEl = root.querySelector('.br-page');
    this.urlEl = root.querySelector('.br-url-text');
    this.prevBtn = root.querySelector('.br-nav.prev');
    this.nextBtn = root.querySelector('.br-nav.next');
    this.sel = -1;
    this.tabs = [];
    this.build();
    this.bind();
    this.select(0, true);
  }

  function slugOf(title) {
    return title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  BrowserTabs.prototype.build = function () {
    var self = this;
    this.items.forEach(function (item, i) {
      var tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'br-tab';
      tab.setAttribute('role', 'tab');
      var fav = document.createElement('i');
      fav.className = 'br-fav';
      fav.setAttribute('aria-hidden', 'true');
      fav.textContent = item.title.charAt(0).toUpperCase();
      fav.style.setProperty('--h', String(250 + i * 47));
      var label = document.createElement('span');
      label.textContent = item.title;
      tab.appendChild(fav);
      tab.appendChild(label);
      tab.addEventListener('click', function () { self.select(i); });
      self.tabsEl.appendChild(tab);
      self.tabs.push(tab);
    });
  };

  BrowserTabs.prototype.bind = function () {
    var self = this;
    this.prevBtn.addEventListener('click', function () { self.prev(); });
    this.nextBtn.addEventListener('click', function () { self.next(); });
    // Flèches ← → quand le focus est sur la barre d'onglets (comportement ARIA standard).
    this.tabsEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); self.next(); self.tabs[self.sel].focus(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); self.prev(); self.tabs[self.sel].focus(); }
    });
    // Swipe horizontal sur la page du navigateur (mobile)
    var sx = 0, sy = 0;
    this.pageEl.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    this.pageEl.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { if (dx < 0) self.next(); else self.prev(); }
    }, { passive: true });
  };

  BrowserTabs.prototype.render = function (item, dir) {
    var page = this.pageEl;
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
    var inner = el('div', 'br-inner');
    var main = el('div', 'br-main');
    main.appendChild(el('p', 'br-year', item.year));
    main.appendChild(el('h3', '', item.title));
    main.appendChild(el('p', 'br-lead', item.short));
    item.details.forEach(function (d) { main.appendChild(el('p', 'br-text', d)); });
    if (item.highlights && item.highlights.length) {
      var ul = el('ul', 'br-list');
      item.highlights.forEach(function (x) { ul.appendChild(el('li', '', x)); });
      main.appendChild(ul);
    }
    var tags = el('div', 'tags');
    item.tags.forEach(function (t) { tags.appendChild(el('span', '', t)); });
    main.appendChild(tags);
    if (item.links && item.links.length) {
      var links = el('div', 'links');
      item.links.forEach(function (l, i) {
        var a = el('a', 'btn' + (i === 0 ? ' primary' : ''), l.label);
        a.href = l.href;
        if (l.href !== '#') { a.target = '_blank'; a.rel = 'noopener'; }
        links.appendChild(a);
      });
      main.appendChild(links);
    }
    var shot = el('div', 'br-shot');
    if (item.image) {
      var img = document.createElement('img');
      img.alt = 'Capture d\u2019écran de ' + item.title;
      img.src = item.image;
      img.addEventListener('error', function () { img.remove(); shot.appendChild(el('span', '', 'Capture d\u2019écran à venir')); });
      shot.appendChild(img);
    } else {
      shot.appendChild(el('span', '', 'Capture d\u2019écran à venir'));
    }
    inner.appendChild(main);
    inner.appendChild(shot);
    page.innerHTML = '';
    page.appendChild(inner);
    page.scrollTop = 0;
    inner.classList.add(dir < 0 ? 'in-left' : 'in-right');
  };

  BrowserTabs.prototype.select = function (i, first) {
    i = Math.max(0, Math.min(this.items.length - 1, i));
    if (i === this.sel) return;
    var dir = i > this.sel ? 1 : -1;
    this.sel = i;
    var item = this.items[i];
    this.tabs.forEach(function (t, k) {
      t.classList.toggle('active', k === i);
      t.setAttribute('aria-selected', k === i ? 'true' : 'false');
      t.tabIndex = k === i ? 0 : -1;
    });
    this.urlEl.textContent = 'https://' + slugOf(item.title) + '.dev';
    this.pageEl.setAttribute('aria-label', item.title);
    this.render(item, first ? 1 : dir);
    this.prevBtn.disabled = i <= 0;
    this.nextBtn.disabled = i >= this.items.length - 1;
    // L'onglet actif doit rester visible dans la barre d'onglets
    var t = this.tabs[i];
    if (!first && t.scrollIntoView) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  BrowserTabs.prototype.layout = function () {};
  BrowserTabs.prototype.next = function () { this.select(this.sel + 1); };
  BrowserTabs.prototype.prev = function () { this.select(this.sel - 1); };

  var carousels = {};
  Array.prototype.forEach.call(document.querySelectorAll('.carousel, .inventory, .browser'), function (root) {
    var id = root.getAttribute('data-universe');
    var items = (window.PORTFOLIO && window.PORTFOLIO.projects[id]) || [];
    var Impl = root.classList.contains('browser') ? BrowserTabs : root.classList.contains('inventory') ? Inventory : root.classList.contains('coverflow') ? Coverflow : Carousel;
    carousels[id] = new Impl(root, items, function (item, card) { openModal(id, item); });
  });

  /* Sur ordinateur, l'accueil doit tenir dans l'écran
     sans défiler : si le contenu dépasse, on le réduit (zoom) juste assez. */
  var FIT = ['presentation']; // pas Roblox : le carrousel doit garder sa taille
  function fitScreens() {
    FIT.forEach(function (id) {
      var scroller = document.querySelector('#' + id + ' .scroller');
      var inner = scroller && scroller.querySelector('.inner');
      if (!inner) return;
      inner.style.zoom = '';
      if (window.innerWidth <= 720) return; // mobile : on garde le défilement
      // offsetHeight ignore l'animation d'entrée (transform) et le zoom.
      for (var pass = 0; pass < 2; pass++) {
        var z0 = parseFloat(inner.style.zoom) || 1;
        var need = inner.offsetHeight * z0, have = scroller.clientHeight;
        if (need <= have + 1) return;
        inner.style.zoom = Math.max(0.65, z0 * have / need - 0.005).toFixed(3);
      }
    });
  }
  function fitAll() { fitScreens(); }
  fitAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  window.addEventListener('load', fitAll);

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      Object.keys(carousels).forEach(function (k) { carousels[k].layout(); });
      fitAll();
    }, 120);
  });

  /* ------------------------------------------------------------------
     Modale
     ------------------------------------------------------------------ */
  function openModal(theme, item) {
    var body = modal.querySelector('.modal-body');
    body.innerHTML = '';
    modal.setAttribute('data-theme', theme);

    function el(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text) e.textContent = text;
      return e;
    }
    var h = el('h3', '', item.title);
    h.id = 'modal-title';
    body.appendChild(h);
    if (item.year) body.appendChild(el('p', 'year', item.year));
    if (item.company) body.appendChild(el('p', 'company', 'Réalisé chez ' + item.company));
    var tags = el('div', 'tags');
    item.tags.forEach(function (t) { tags.appendChild(el('span', '', t)); });
    body.appendChild(tags);
    // Roblox : la description du jeu (coupée sous le carrousel) est donnée en entier ici.
    if (theme === 'roblox' && item.short) body.appendChild(el('p', 'lead', item.short));
    item.details.forEach(function (d) { body.appendChild(el('p', '', d)); });
    if (item.highlights && item.highlights.length) {
      var ul = el('ul');
      item.highlights.forEach(function (x) { ul.appendChild(el('li', '', x)); });
      body.appendChild(ul);
    }
    // Bouton vers le jeu seulement si gameLink est rempli ; autres liens seulement s'ils pointent quelque part.
    var list = [];
    if (item.gameLink) list.push({ label: item.gameLabel || 'Voir le jeu', href: item.gameLink });
    (item.links || []).forEach(function (l) { if (l.href && l.href !== '#') list.push(l); });
    if (list.length) {
      var links = el('div', 'links');
      list.forEach(function (l, i) {
        var a = el('a', 'btn' + (i === 0 ? ' primary' : ''), l.label);
        a.href = l.href;
        a.target = '_blank'; a.rel = 'noopener';
        links.appendChild(a);
      });
      body.appendChild(links);
    }
    modal.querySelector('.modal-card').scrollTop = 0;
    modal.showModal();
  }

  /* Modale générique de la page d'accueil (formations, expériences). */
  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function openInfo(build) {
    var body = modal.querySelector('.modal-body');
    body.innerHTML = '';
    modal.setAttribute('data-theme', 'presentation');
    build(body);
    modal.querySelector('.modal-card').scrollTop = 0;
    modal.showModal();
  }
  function openFormations(list) {
    openInfo(function (body) {
      var h = mk('h3', '', 'Formation');
      h.id = 'modal-title';
      body.appendChild(h);
      list.forEach(function (f) {
        var box = mk('div', 'entry');
        box.appendChild(mk('h4', '', f.title));
        box.appendChild(mk('p', 'when', f.period));
        if (f.status) box.appendChild(mk('p', 'edu-status' + (f.obtained ? ' ok' : ''), f.status));
        box.appendChild(mk('p', 'role', f.degree));
        f.details.forEach(function (t) { box.appendChild(mk('p', '', t)); });
        body.appendChild(box);
      });
    });
  }
  function openExperience(x) {
    openInfo(function (body) {
      var h = mk('h3', '', x.company);
      h.id = 'modal-title';
      body.appendChild(h);
      body.appendChild(mk('p', 'year', x.period));
      var tags = mk('div', 'tags');
      x.tags.forEach(function (t) { tags.appendChild(mk('span', '', t)); });
      body.appendChild(tags);
      body.appendChild(mk('p', 'role', x.role));
      x.details.forEach(function (t) { body.appendChild(mk('p', '', t)); });
      if (x.highlights && x.highlights.length) {
        var ul = mk('ul');
        x.highlights.forEach(function (t) { ul.appendChild(mk('li', '', t)); });
        body.appendChild(ul);
      }
      var r = x.recommendation;
      if (r && (r.excerpt || (r.text && r.text.length))) {
        var q = mk('blockquote', 'reco');
        q.appendChild(mk('h4', '', 'Lettre de recommandation'));
        (r.text && r.text.length ? r.text : [r.excerpt]).forEach(function (t) { q.appendChild(mk('p', '', t)); });
        if (r.author) q.appendChild(mk('footer', '', '— ' + r.author + (r.authorRole ? ', ' + r.authorRole : '')));
        body.appendChild(q);
        if (r.file) {
          var a = mk('a', 'btn primary', 'Lire la lettre complète (PDF)');
          a.href = r.file; a.target = '_blank'; a.rel = 'noopener';
          body.appendChild(a);
        }
      }
    });
  }
  (function initProfile() {
    var prof = (window.PORTFOLIO && window.PORTFOLIO.profile) || { formations: [], experiences: [] };
    var BUILDING = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5l8-2v18M12 9h8v12M4 21h16M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/></svg>';
    function logoEl(x) {
      if (!x.logo) { var s = mk('span', 'xp-icon'); s.innerHTML = BUILDING; return s; }
      var logo = mk('span', 'xp-logo');
      var img = new Image();
      img.alt = '';
      img.decoding = 'async';
      img.addEventListener('error', function () { logo.innerHTML = BUILDING; });
      img.src = x.logo;
      logo.appendChild(img);
      return logo;
    }

    // Dernière expérience (la première de la liste), mise en avant.
    var feat = prof.experiences[0];
    var featEl = document.querySelector('.pi-feat');
    if (feat && featEl) {
      var head = mk('div', 'feat-head');
      head.appendChild(logoEl(feat));
      var ht = mk('div', 'feat-title');
      ht.appendChild(mk('p', 'pi-kicker', 'Dernière expérience'));
      var h2 = mk('h2', '', feat.company);
      h2.id = 'feat-title';
      ht.appendChild(h2);
      head.appendChild(ht);
      featEl.appendChild(head);
      featEl.appendChild(mk('p', 'feat-meta', [feat.role, feat.contract, feat.period].filter(Boolean).join(' · ')));
      if (feat.tags && feat.tags.length) {
        var ft = mk('div', 'feat-tags');
        feat.tags.forEach(function (t) { ft.appendChild(mk('span', '', t)); });
        featEl.appendChild(ft);
      }
      (feat.details || []).forEach(function (t) { featEl.appendChild(mk('p', 'feat-desc', t)); });
      var r = feat.recommendation;
      if (r && r.excerpt) {
        var q = mk('blockquote', 'feat-reco');
        q.appendChild(mk('p', 'feat-reco-label', 'Lettre de recommandation'));
        q.appendChild(mk('p', 'feat-quote', '« ' + r.excerpt + ' »'));
        if (r.author) q.appendChild(mk('footer', '', '— ' + r.author + (r.authorRole ? ', ' + r.authorRole : '')));
        featEl.appendChild(q);
      }
      var more = mk('button', 'feat-more', r && r.excerpt ? 'Lire la suite ›' : 'Voir le détail ›');
      more.type = 'button';
      more.setAttribute('aria-haspopup', 'dialog');
      featEl.appendChild(more);
      // Tout le post-it est cliquable ; le bouton reste le point d'accès au clavier.
      featEl.addEventListener('click', function () { openExperience(feat); });
    }

    // Autres expériences.
    var list = document.querySelector('.xp-list');
    prof.experiences.slice(1).forEach(function (x) {
      var b = mk('button', 'xp');
      b.type = 'button';
      b.setAttribute('aria-haspopup', 'dialog');
      b.appendChild(logoEl(x));
      var name = mk('span', 'xp-name');
      name.appendChild(mk('span', 'xp-company', x.company));
      if (x.contract) name.appendChild(mk('span', 'xp-contract', x.contract));
      if (x.period) name.appendChild(mk('span', 'xp-period', x.period));
      b.appendChild(name);
      b.addEventListener('click', function () { openExperience(x); });
      list.appendChild(b);
    });

    // Résumé des formations.
    var eduList = document.querySelector('.edu-list');
    if (eduList) prof.formations.forEach(function (f) {
      var row = mk('span', 'edu-item');
      var top = mk('span', 'edu-top');
      top.appendChild(mk('span', 'edu-school', f.title));
      if (f.status) top.appendChild(mk('span', 'edu-status' + (f.obtained ? ' ok' : ''), f.status));
      row.appendChild(top);
      row.appendChild(mk('span', 'edu-degree', [f.short || f.degree, f.period].filter(Boolean).join(' · ')));
      eduList.appendChild(row);
    });
    var edu = document.querySelector('[data-info="formation"]');
    if (edu) edu.addEventListener('click', function () { openFormations(prof.formations); });
    var photo = document.querySelector('.pi-photo .photo');
    if (photo) {
      photo.addEventListener('load', function () { photo.hidden = false; var ph = document.querySelector('.photo-ph'); if (ph) ph.hidden = true; });
      photo.src = photo.getAttribute('src');
    }
  })();

  modal.querySelector('.close').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });

  /* ------------------------------------------------------------------
     Transition en nuages
     ------------------------------------------------------------------ */
  var band = document.createElement('div');
  band.className = 'band';
  var clouds = [];
  (function buildClouds() {
    var N = 44;
    for (var i = 0; i < N; i++) {
      var c = document.createElement('div');
      c.className = 'cloud';
      var w = 180 + Math.random() * 280;
      c.style.setProperty('--w', w + 'px');
      c.style.setProperty('--h', w * (0.22 + Math.random() * 0.1) + 'px');
      c.style.left = (-8 + (i * 97 % 100) + Math.random() * 6) + '%';
      c.style.top = (i / N * 100 + (Math.random() * 3 - 1.5)) + '%';
      c.style.opacity = String(0.9 + Math.random() * 0.1);
      band.appendChild(c);
      clouds.push({ el: c, par: 0.4 + Math.random() * 0.9 });
    }
    cloudsEl.appendChild(band);
  })();

  function runClouds(dir, onCovered, onDone) {
    if (reduceMotion) {
      cloudsEl.style.background = '#fff';
      cloudsEl.style.opacity = '0';
      cloudsEl.classList.add('run');
      var a = cloudsEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, fill: 'forwards' });
      a.finished.then(function () {
        onCovered();
        var b = cloudsEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
        return b.finished;
      }).then(function () {
        cloudsEl.classList.remove('run');
        cloudsEl.style.background = '';
        cloudsEl.getAnimations().forEach(function (x) { x.cancel(); });
        onDone();
      });
      return;
    }
    var DURATION = 1500;
    var ease = 'cubic-bezier(.45,.05,.55,.95)';
    var from = dir > 0 ? 'translateY(100vh)' : 'translateY(-260vh)';
    var to = dir > 0 ? 'translateY(-260vh)' : 'translateY(100vh)';
    cloudsEl.classList.add('run');
    var anim = band.animate([{ transform: from }, { transform: to }], { duration: DURATION, easing: ease, fill: 'both' });
    // Parallaxe : chaque nuage avance un peu plus ou moins vite que la bande.
    var subs = clouds.map(function (c) {
      var d = dir * c.par * 38;
      return c.el.animate(
        [{ transform: 'translateY(' + (d) + 'vh)' }, { transform: 'translateY(' + (-d) + 'vh)' }],
        { duration: DURATION, easing: ease, fill: 'both' }
      );
    });
    setTimeout(onCovered, DURATION / 2);
    anim.finished.then(function () {
      cloudsEl.classList.remove('run');
      anim.cancel();
      subs.forEach(function (s) { s.cancel(); });
      onDone();
    });
  }

  /* ------------------------------------------------------------------
     Changement d'univers
     ------------------------------------------------------------------ */
  function applyUniverse(index) {
    universes.forEach(function (u, i) {
      var on = i === index;
      u.classList.toggle('active', on);
      if (on) u.removeAttribute('inert'); else u.setAttribute('inert', '');
    });
    dots.forEach(function (d, i) { d.setAttribute('aria-current', i === index ? 'true' : 'false'); });
    document.body.setAttribute('data-theme', ids[index]);
    document.title = 'Portfolio — ' + universes[index].getAttribute('aria-label');
    if (window.history && history.replaceState) history.replaceState(null, '', '#' + ids[index]);
    if (carousels[ids[index]]) carousels[ids[index]].layout();
    var sc = universes[index].querySelector('.scroller');
    if (sc) sc.scrollTop = 0;
    current = index;
  }

  function go(index) {
    if (locked || modal.open) return;
    if (index < 0 || index >= universes.length || index === current) return;
    locked = true;
    var dir = index > current ? 1 : -1;
    runClouds(dir, function () { applyUniverse(index); }, function () {
      locked = false;
      calmUntil = performance.now() + 250;
    });
  }

  dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
  var hint = document.querySelector('.scroll-hint');
  if (hint) hint.addEventListener('click', function () { go(1); });

  /* ------------------------------------------------------------------
     Entrées : molette, tactile, clavier
     ------------------------------------------------------------------ */
  // Si le contenu de l'univers dépasse l'écran, on le laisse défiler
  // avant de passer à l'univers suivant.
  function innerCanScroll(target, dir) {
    for (var el = target; el && el.nodeType === 1 && el !== document.body; el = el.parentElement) {
      if (el.classList.contains('scroller')) break;
      if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) {
        if (dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
      }
    }
    return false;
  }

  function contentCanScroll(dir, target) {
    if (target && innerCanScroll(target, dir)) return true;
    var sc = universes[current].querySelector('.scroller');
    if (!sc || sc.scrollHeight <= sc.clientHeight + 1) return false;
    if (dir > 0) return sc.scrollTop + sc.clientHeight < sc.scrollHeight - 1;
    return sc.scrollTop > 0;
  }

  window.addEventListener('wheel', function (e) {
    if (modal.open) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    var dir = e.deltaY > 0 ? 1 : -1;
    if (contentCanScroll(dir, e.target)) return; // défilement natif
    e.preventDefault();
    var now = performance.now();
    if (locked || now < calmUntil) {
      if (!locked) calmUntil = now + 120; // inertie du trackpad
      return;
    }
    if (Math.abs(e.deltaY) < 4) return;
    go(current + dir);
  }, { passive: false });

  var ty = 0, tx = 0;
  window.addEventListener('touchstart', function (e) {
    ty = e.touches[0].clientY; tx = e.touches[0].clientX;
  }, { passive: true });
  window.addEventListener('touchend', function (e) {
    if (modal.open) return;
    var t = e.changedTouches[0];
    var dy = t.clientY - ty, dx = t.clientX - tx;
    if (Math.abs(dy) < 60 || Math.abs(dy) < Math.abs(dx) * 1.3) return;
    var dir = dy < 0 ? 1 : -1;
    if (contentCanScroll(dir, e.target)) return;
    go(current + dir);
  }, { passive: true });

  window.addEventListener('keydown', function (e) {
    if (modal.open || e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    var dir = 0;
    switch (e.key) {
      case 'ArrowDown': case 'PageDown': dir = 1; break;
      case 'ArrowUp': case 'PageUp': dir = -1; break;
      case 'Home': e.preventDefault(); go(0); return;
      case 'End': e.preventDefault(); go(universes.length - 1); return;
      case 'ArrowRight': if (carousels[ids[current]]) { carousels[ids[current]].next(); } return;
      case 'ArrowLeft': if (carousels[ids[current]]) { carousels[ids[current]].prev(); } return;
      default: return;
    }
    if (contentCanScroll(dir)) return;
    e.preventDefault();
    go(current + dir);
  });

  window.addEventListener('hashchange', function () {
    var i = ids.indexOf(location.hash.slice(1));
    if (i >= 0 && i !== current) go(i);
  });

  /* ------------------------------------------------------------------
     Démarrage
     ------------------------------------------------------------------ */
  var start = ids.indexOf(location.hash.slice(1));
  applyUniverse(start >= 0 ? start : 0);
})();

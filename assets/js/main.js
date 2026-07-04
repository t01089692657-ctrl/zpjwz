/* 曹源忠 — AIGC Portfolio · interactions
   vanilla JS only: intro, nav, reveals, deck, wall, dialog, parallax */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------------- project data ----------------
     tiles: [index, width, height] of assets/img/work/{slug}-{ii}.jpg */
  var PROJECTS = {
    fazhi: {
      title: '国家安全的法治之光',
      client: '国家安全局 · 法治宣传视频',
      role: 'AI 视频生成 / AI 设计',
      year: '2025.11',
      tools: 'Midjourney · AI video platforms · Photoshop',
      cat: 'culture',
      desc: '以法治理念的具象化设计，结合地理标志与文化符号，以「长城、鼎、剑盾、天平」为核心元素，主导 AIGC 视觉创意与分镜设计。',
      hint: '视频号搜索「国家安全的法治之光」',
      key: 11,
      tiles: [[0,628,353],[1,628,356],[2,629,353],[3,626,353],[4,628,358],[5,628,358],[6,629,355],[7,626,353],[8,628,353],[9,628,353],[10,627,353],[11,626,353]]
    },
    babaodan: {
      title: '八宝丹',
      client: '夏中药厂 · 宣传视频',
      role: '美术指导 / AI 视频生成 / 剪辑 / AI 设计',
      year: '2025.11',
      tools: 'Midjourney · AI video platforms · Photoshop',
      cat: 'brand',
      desc: '中药文化与视觉创意的融合：围绕《八宝丹》古方背景，挖掘「中药炮制工艺、药材道地生长、传统医理意象」等核心元素，主导 AIGC 视觉创意与分镜设计。',
      hint: '视频号搜索「夏门中药厂八宝丹」',
      key: 0,
      tiles: [[0,1200,674],[1,633,357],[2,635,361],[3,633,357],[4,632,356],[5,632,356],[6,634,356],[7,633,356],[8,635,356]]
    },
    toshiba: {
      title: '东芝玉兔 3.0',
      client: 'TOSHIBA · 人宠共居 AIGC 创意视频',
      role: 'AI 视频生成 / AI 设计 / 剪辑',
      year: '2025.11',
      tools: 'Midjourney · AI video platforms · Photoshop',
      cat: 'brand',
      desc: '毛孩子的脚步，与家人呼吸自在同行。以猫猫的视角结合 AIGC 创作，用 AI 生成替代实拍并与特效结合，探索广告制作的一种新方式。',
      link: { href: 'https://v.douyin.com/HvbFvLXzL68/', label: '抖音观看正片 ↗' },
      key: 0,
      tiles: [[0,1200,516],[1,842,362],[2,842,362],[3,846,363],[4,858,362],[5,842,362]]
    },
    qilu: {
      title: '探寻齐鲁大地上的文化标识',
      client: '山东电视台出品',
      role: 'AI 视频生成 / AI 设计',
      year: '2025.11',
      tools: 'Midjourney · AI video platforms · Photoshop',
      cat: 'culture',
      desc: '齐风鲁韵漫润山河，泰山雄峙、三孔文脉流淌。探寻齐鲁大地千年文化标识，解锁圣贤底蕴与山河古韵，沉浸式领略中华文脉的齐鲁风骨。',
      key: 0,
      tiles: [[0,1200,500],[1,1110,612],[2,839,470],[3,840,467],[4,848,472]]
    },
    dianji: {
      title: '典籍中国 · 春秋',
      client: '山东电视台出品',
      role: 'AI 视频生成 / AI 设计',
      year: '2025.11',
      tools: 'Midjourney · AI video platforms · Photoshop',
      cat: 'culture',
      desc: '春秋有义，文脉不息。以水墨风格的分镜语言，用古今共鸣解锁经典密码，主导 AIGC 视觉创意与分镜设计。',
      hint: '视频号搜索「典籍中国春秋」',
      key: 18,
      tiles: [[0,506,285],[1,508,285],[2,509,283],[3,502,283],[4,507,283],[5,505,283],[6,511,286],[7,508,283],[8,506,287],[9,507,287],[10,506,285],[11,505,283],[12,508,283],[13,506,283],[14,502,286],[15,502,264],[16,506,264],[17,506,265],[18,506,264],[19,504,264]]
    },
    lenovo: {
      title: '联想会员乐碳圈两周年',
      client: 'LENOVO · 品牌宣传视频',
      role: '美术指导 / AI 视频生成 / 剪辑 / AI 设计',
      year: '2026.02',
      tools: 'Midjourney · AI video platforms · Photoshop',
      cat: 'brand',
      desc: '每一份热爱，都是新春的回响。马年启新，春意渐浓 —— 以热 AI 为翼，让每一份公益的奔赴，都化作照亮远方的烟火。',
      hint: '视频号搜索「联想会员乐碳圈」',
      key: 0,
      tiles: [[0,1200,675],[1,642,353],[2,626,348],[3,643,350],[4,626,352],[5,631,355],[6,635,355],[7,639,357],[8,623,355]]
    },
    changan: {
      title: '长安系列汽车宣传视频',
      client: '长安汽车 · 25 年国庆系列',
      role: '美术指导 / AI 视频生成 / AI 设计',
      year: '2025.09',
      tools: 'Midjourney · AI video platforms · Photoshop',
      cat: 'brand',
      desc: '大漠、胡杨与草原之间，以 AIGC 构建横跨山河的驾驶叙事，在统一的金沙色调下把控车型质感与光影表现。',
      key: 0,
      tiles: [[0,636,1107],[1,317,557],[2,313,556],[3,318,554],[4,312,554],[5,312,554],[6,314,553],[7,316,559],[8,313,559],[9,318,553],[10,313,554],[11,314,554],[12,314,552]]
    },
    lieguoji: {
      title: '列国纪 · IP 宇宙',
      client: '剧本杀 IP 宇宙系列',
      role: '美术指导 / AI 视频生成 / AI 设计',
      year: '2025.10',
      tools: 'Midjourney · AI video platforms · Photoshop',
      cat: 'fantasy',
      desc: '庞大的 IP 宇宙系列作品：以 AIGC 创作多种风格、多种系列剧集，从蚩尤二创战争到穿越列国纪宇宙的多线剧情共同发展。',
      key: 0,
      tiles: [[0,1200,654],[1,635,346],[2,635,346],[3,636,346],[4,635,346],[5,637,347],[6,636,346],[7,636,347],[8,635,346]]
    },
    dino: {
      title: '纪元回响',
      client: '个人创作 · AI 短片概念',
      role: '全流程 AI 生成',
      year: '2025',
      tools: 'Midjourney · AI video platforms',
      cat: 'personal',
      desc: '恐龙纪元的最后一日 —— 从一只眼瞳中的火光，到划破天际的陨星。追求电影级光影与镜头语言的个人分镜习作。',
      key: 0,
      tiles: [[0,623,333],[1,622,333],[2,623,333],[3,623,333],[4,623,338],[5,622,338],[6,623,336],[7,624,341],[8,623,332],[9,622,332],[10,623,333],[11,624,331],[12,623,338],[13,622,342],[14,623,339],[15,622,340]]
    },
    dream: {
      title: '紫夜漫游',
      client: '个人创作 · 视觉概念系列',
      role: '全流程 AI 生成',
      year: '2025',
      tools: 'Midjourney · Photoshop',
      cat: 'personal',
      desc: '星云、穹顶都市与紫色旷野 —— 一场关于远方的梦境漫游，探索柔光质感与叙事氛围的个人视觉系列。',
      key: 6,
      tiles: [[0,825,392],[1,822,395],[2,846,391],[3,825,393],[5,846,395],[6,826,409],[7,822,411],[8,838,408]]
    }
  };

  var WALL_ORDER = ['fazhi', 'dino', 'babaodan', 'dream', 'dianji', 'toshiba', 'qilu', 'lieguoji', 'lenovo', 'changan'];

  function tileSrc(slug, i) {
    return 'assets/img/work/' + slug + '-' + (i < 10 ? '0' + i : i) + '.jpg';
  }

  /* ---------------- intro ---------------- */
  var intro = document.getElementById('intro');
  (function runIntro() {
    if (!intro) return;
    if (reduceMotion || sessionStorage.getItem('introSeen')) { intro.remove(); return; }
    sessionStorage.setItem('introSeen', '1');
    intro.classList.add('is-on');
    var countEl = document.getElementById('introCount');
    var start = performance.now();
    var DURATION = 1000;
    function tick(now) {
      var t = Math.min((now - start) / DURATION, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      countEl.textContent = String(Math.round(eased * 100)).padStart(2, '0');
      if (t < 1) { requestAnimationFrame(tick); } else { leave(); }
    }
    function leave() {
      intro.classList.add('is-leaving');
      setTimeout(function () { intro.remove(); }, 1100);
    }
    requestAnimationFrame(tick);
  })();

  /* ---------------- reveal on scroll ---------------- */
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        revealIO.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal, .reveal-line').forEach(function (el) { revealIO.observe(el); });

  /* ---------------- nav: active section + mobile menu ---------------- */
  var navLinks = document.getElementById('navLinks');
  var burger = document.getElementById('navBurger');
  var linkMap = {};
  navLinks.querySelectorAll('a').forEach(function (a, i) {
    linkMap[a.dataset.sec] = a;
    a.style.setProperty('--i', i);
    a.addEventListener('click', function () { closeMenu(); });
  });
  var secIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var link = linkMap[en.target.id];
      if (link && en.isIntersecting) {
        navLinks.querySelectorAll('a').forEach(function (a) { a.classList.remove('is-active'); });
        link.classList.add('is-active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  ['works', 'wall', 'about', 'contact'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) secIO.observe(el);
  });
  function closeMenu() {
    navLinks.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });

  /* ---------------- deck: settle previous cards ---------------- */
  var deckCards = Array.prototype.slice.call(document.querySelectorAll('.deck-card'));
  if (deckCards.length && !reduceMotion) {
    var deckIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var idx = deckCards.indexOf(en.target);
        // when card N is well on screen, cards < N settle back
        if (en.isIntersecting) {
          deckCards.forEach(function (c, i) {
            c.classList.toggle('is-behind', i < idx);
          });
        }
      });
    }, { threshold: 0.55 });
    deckCards.forEach(function (c) { deckIO.observe(c); });
  }

  /* ---------------- wall ---------------- */
  var wallGrid = document.getElementById('wallGrid');
  var wallItems = []; // {slug, i, fig}
  (function buildWall() {
    if (!wallGrid) return;
    var frag = document.createDocumentFragment();
    WALL_ORDER.forEach(function (slug) {
      var p = PROJECTS[slug];
      p.tiles.forEach(function (t) {
        var fig = document.createElement('figure');
        fig.dataset.cat = p.cat;
        fig.dataset.slug = slug;
        fig.dataset.i = t[0];
        var img = document.createElement('img');
        img.src = tileSrc(slug, t[0]);
        img.width = t[1];
        img.height = t[2];
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = p.title + ' — 分镜 ' + (t[0] + 1);
        var cap = document.createElement('figcaption');
        cap.textContent = p.title;
        fig.appendChild(img);
        fig.appendChild(cap);
        fig.tabIndex = 0;
        fig.setAttribute('role', 'button');
        fig.setAttribute('aria-label', '放大查看：' + img.alt);
        frag.appendChild(fig);
        wallItems.push({ slug: slug, i: t[0], fig: fig });
      });
    });
    wallGrid.appendChild(frag);
    wallGrid.addEventListener('click', function (e) {
      var fig = e.target.closest('figure');
      if (fig) openLightbox(fig);
    });
    wallGrid.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.tagName === 'FIGURE') {
        e.preventDefault();
        openLightbox(e.target);
      }
    });
  })();

  /* wall filters */
  var filterWrap = document.getElementById('wallFilters');
  filterWrap.addEventListener('click', function (e) {
    var btn = e.target.closest('.chip');
    if (!btn) return;
    filterWrap.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('is-active'); });
    btn.classList.add('is-active');
    var cat = btn.dataset.cat;
    wallItems.forEach(function (it) {
      it.fig.classList.toggle('is-hidden', cat !== 'all' && it.fig.dataset.cat !== cat);
    });
  });

  /* ---------------- shared viewer dialog ---------------- */
  var viewer = document.getElementById('viewer');
  var viewerBody = document.getElementById('viewerBody');
  var viewerNav = document.getElementById('viewerNav');
  var viewerCount = document.getElementById('viewerCount');
  var lightList = [];   // current lightbox list of {slug, i}
  var lightIdx = 0;
  var lastFocus = null;

  function openViewer(mode) {
    viewer.classList.toggle('is-light', mode === 'light');
    viewerNav.hidden = mode !== 'light';
    lastFocus = document.activeElement;
    if (!viewer.open) viewer.showModal();
  }
  function closeViewer() {
    viewer.close();
  }
  viewer.addEventListener('close', function () {
    viewerBody.innerHTML = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });
  document.getElementById('viewerClose').addEventListener('click', closeViewer);
  viewer.addEventListener('click', function (e) {
    // click on backdrop closes
    if (e.target === viewer) closeViewer();
  });

  /* case mode */
  function openCase(slug) {
    var p = PROJECTS[slug];
    if (!p) return;
    var html = '<div class="case-head"><h3>' + p.title + '</h3>' +
      '<div class="case-meta">' +
      '<span><b>客户</b>' + p.client + '</span>' +
      '<span><b>角色</b>' + p.role + '</span>' +
      '<span><b>时间</b>' + p.year + '</span>' +
      '<span><b>工具</b>' + p.tools + '</span>' +
      '</div>' +
      '<p class="case-desc">' + p.desc + '</p>' +
      (p.link ? '<p class="case-hint"><a href="' + p.link.href + '" target="_blank" rel="noopener">' + p.link.label + '</a></p>' : '') +
      (p.hint ? '<p class="case-hint">' + p.hint + '</p>' : '') +
      '</div><div class="case-grid">';
    p.tiles.forEach(function (t) {
      var span = t[0] === p.key ? ' class="span2"' : '';
      html += '<figure' + span + ' data-slug="' + slug + '" data-i="' + t[0] + '">' +
        '<img src="' + tileSrc(slug, t[0]) + '" width="' + t[1] + '" height="' + t[2] + '" loading="lazy" decoding="async" alt="' + p.title + ' 分镜 ' + (t[0] + 1) + '"></figure>';
    });
    html += '</div>';
    viewerBody.innerHTML = html;
    openViewer('case');
    viewerBody.scrollTop = 0;
    // clicking a still inside the case opens the lightbox over the same list
    viewerBody.querySelector('.case-grid').addEventListener('click', function (e) {
      var fig = e.target.closest('figure');
      if (!fig) return;
      lightList = p.tiles.map(function (t) { return { slug: slug, i: t[0] }; });
      lightIdx = p.tiles.findIndex(function (t) { return String(t[0]) === fig.dataset.i; });
      renderLight();
      openViewer('light');
    });
  }
  document.querySelectorAll('[data-project]').forEach(function (btn) {
    btn.addEventListener('click', function () { openCase(btn.dataset.project); });
  });

  /* lightbox mode */
  function visibleWallItems() {
    return wallItems.filter(function (it) { return !it.fig.classList.contains('is-hidden'); });
  }
  function openLightbox(fig) {
    var list = visibleWallItems();
    lightList = list.map(function (it) { return { slug: it.slug, i: it.i }; });
    lightIdx = list.findIndex(function (it) { return it.fig === fig; });
    if (lightIdx < 0) lightIdx = 0;
    renderLight();
    openViewer('light');
  }
  function renderLight() {
    var cur = lightList[lightIdx];
    var p = PROJECTS[cur.slug];
    viewerBody.innerHTML = '<img src="' + tileSrc(cur.slug, cur.i) + '" alt="' + p.title + ' 分镜 ' + (cur.i + 1) + '">';
    viewerCount.textContent = (lightIdx + 1) + ' / ' + lightList.length + ' — ' + p.title;
    // preload neighbours
    [lightIdx - 1, lightIdx + 1].forEach(function (n) {
      if (n >= 0 && n < lightList.length) {
        var im = new Image();
        im.src = tileSrc(lightList[n].slug, lightList[n].i);
      }
    });
  }
  function stepLight(d) {
    if (!lightList.length || viewerNav.hidden) return;
    lightIdx = (lightIdx + d + lightList.length) % lightList.length;
    renderLight();
  }
  document.getElementById('viewerPrev').addEventListener('click', function () { stepLight(-1); });
  document.getElementById('viewerNext').addEventListener('click', function () { stepLight(1); });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') stepLight(-1);
    if (e.key === 'ArrowRight') stepLight(1);
  });
  /* swipe */
  var touchX = null;
  viewer.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) stepLight(dx > 0 ? -1 : 1);
    touchX = null;
  }, { passive: true });

  /* ---------------- boards strip ---------------- */
  var strip = document.getElementById('strip');
  function stripStep(d) {
    var frame = strip.querySelector('.frame');
    var w = frame ? frame.getBoundingClientRect().width + 14 : 600;
    strip.scrollBy({ left: d * w, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  document.getElementById('stripPrev').addEventListener('click', function () { stripStep(-1); });
  document.getElementById('stripNext').addEventListener('click', function () { stripStep(1); });
  strip.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); stripStep(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stripStep(1); }
  });

  /* ---------------- stats counters ---------------- */
  var statIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      statIO.unobserve(en.target);
      var el = en.target;
      var target = parseInt(el.dataset.count, 10);
      if (reduceMotion) { el.textContent = target; return; }
      var start = performance.now();
      var DUR = 1400;
      (function tick(now) {
        var t = Math.min((now - start) / DUR, 1);
        var eased = 1 - Math.pow(1 - t, 4);
        el.textContent = Math.round(eased * target);
        if (t < 1) requestAnimationFrame(tick);
      })(performance.now());
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.stat-num').forEach(function (el) { statIO.observe(el); });

  /* ---------------- hero mouse parallax ---------------- */
  if (finePointer && !reduceMotion) {
    var layers = document.querySelectorAll('.parallax-layer');
    var mx = 0, my = 0, cx = 0, cy = 0, raf = null;
    document.getElementById('hero').addEventListener('mousemove', function (e) {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    function apply() {
      raf = null;
      cx += (mx - cx) * 0.12;
      cy += (my - cy) * 0.12;
      layers.forEach(function (l) {
        var d = parseFloat(l.dataset.depth || 0.3) * 26;
        l.style.transform = 'translate3d(' + (-cx * d) + 'px,' + (-cy * d) + 'px,0)';
      });
      if (Math.abs(cx - mx) > 0.002 || Math.abs(cy - my) > 0.002) {
        raf = requestAnimationFrame(apply);
      }
    }
  }

  /* ---------------- year ---------------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();

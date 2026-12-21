'use strict';

/* ─────────────────────────────────────────
   MOBILE VIEWPORT HEIGHT FIX
───────────────────────────────────────── */
function setVH() {
  document.documentElement.style.setProperty('--vh', (window.innerHeight * 0.01) + 'px');
}
setVH();
window.addEventListener('resize', setVH, { passive: true });

/* ─────────────────────────────────────────
   HERO CANVAS PARTICLES
───────────────────────────────────────── */
function initCanvas() {
  var canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function makeParticle(init) {
    return {
      x:       Math.random() * W,
      y:       init ? Math.random() * H : H + 10,
      r:       Math.random() * 1.5 + 0.3,
      speed:   Math.random() * 0.3 + 0.08,
      drift:   (Math.random() - 0.5) * 0.15,
      alpha:   Math.random() * 0.5 + 0.1,
      life:    0,
      maxLife: Math.random() * 300 + 200,
      curAlpha: 0
    };
  }

  function updateParticle(p) {
    p.y -= p.speed;
    p.x += p.drift;
    p.life++;
    var prog = p.life / p.maxLife;
    p.curAlpha = p.alpha * Math.sin(Math.PI * prog);
    if (p.y < -10) { var n = makeParticle(false); Object.assign(p, n); }
  }

  function drawParticle(p) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(200,168,107,' + p.curAlpha + ')';
    ctx.fill();
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(function(p) { updateParticle(p); drawParticle(p); });
    requestAnimationFrame(animate);
  }

  try {
    resize();
    particles = [];
    for (var i = 0; i < 80; i++) particles.push(makeParticle(true));
    animate();
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(function() {
        resize();
        particles = [];
        for (var i = 0; i < 80; i++) particles.push(makeParticle(true));
      }).observe(canvas);
    }
  } catch(e) { console.warn('Canvas error:', e); }
}
initCanvas();

/* ─────────────────────────────────────────
   SCROLL PROGRESS BAR
───────────────────────────────────────── */
var scrollBar = document.getElementById('scrollProgress');
if (scrollBar) {
  window.addEventListener('scroll', function() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
  }, { passive: true });
}

/* ─────────────────────────────────────────
   NAVBAR
───────────────────────────────────────── */
var navbar      = document.getElementById('navbar');
var allNavLinks = document.querySelectorAll('.nav-link');
var allSections = document.querySelectorAll('section[id]');

function handleNavbar() {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  var current = '';
  allSections.forEach(function(sec) {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  allNavLinks.forEach(function(l) {
    l.classList.toggle('active', l.getAttribute('href') === ('#' + current));
  });
}
window.addEventListener('scroll', handleNavbar, { passive: true });
handleNavbar();

/* ─────────────────────────────────────────
   HAMBURGER / MOBILE NAV
───────────────────────────────────────── */
var hamburger  = document.getElementById('hamburger');
var navOverlay = document.getElementById('navOverlay');

function closeMenu() {
  if (hamburger)  hamburger.classList.remove('open');
  if (navOverlay) navOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (hamburger && navOverlay) {
  hamburger.addEventListener('click', function() {
    var isOpen = hamburger.classList.toggle('open');
    navOverlay.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  navOverlay.querySelectorAll('a').forEach(function(a) {
    a.addEventListener('click', closeMenu);
  });
}

/* ─────────────────────────────────────────
   SMOOTH SCROLL
───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    var id = anchor.getAttribute('href');
    if (!id || id === '#') return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    var navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
    window.scrollTo({ top: target.offsetTop - navH, behavior: 'smooth' });
    closeMenu();
  });
});

/* ─────────────────────────────────────────
   SCROLL REVEAL
───────────────────────────────────────── */
if (typeof IntersectionObserver !== 'undefined') {
  var revealObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.07 });
  document.querySelectorAll('.reveal').forEach(function(el) { revealObs.observe(el); });
} else {
  // Fallback: show all immediately
  document.querySelectorAll('.reveal').forEach(function(el) { el.classList.add('visible'); });
}

/* ─────────────────────────────────────────
   COUNTERS
───────────────────────────────────────── */
function initCounters() {
  document.querySelectorAll('.stat-num[data-count]').forEach(function(el) {
    var target   = +el.dataset.count;
    var start    = performance.now();
    var duration = 1600;
    function tick(now) {
      var pct  = Math.min((now - start) / duration, 1);
      var ease = 1 - Math.pow(1 - pct, 3);
      el.textContent = Math.floor(ease * target);
      if (pct < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  });
}
initCounters();

/* Native mouse pointer stays visible across the page. */
var isPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ─────────────────────────────────────────
   HERO BG TEXT PARALLAX
───────────────────────────────────────── */
var heroBgTxt = document.querySelector('.hero-bg-text');
if (heroBgTxt && isPointer) {
  window.addEventListener('scroll', function() {
    if (window.scrollY < window.innerHeight) {
      heroBgTxt.style.transform = 'translateY(calc(-50% + ' + (window.scrollY * 0.28) + 'px))';
    }
  }, { passive: true });
}

/* ─────────────────────────────────────────
   DATA-DRIVEN PROJECT REGISTRY + VIEWER
───────────────────────────────────────── */
var projectGrid = document.getElementById('projectGrid');
var projectModal = document.getElementById('projectModal');
var projectDialog = projectModal ? projectModal.querySelector('.project-dialog') : null;
var projectModalClose = document.getElementById('projectModalClose');
var activeProject = null;
var returnFocus = null;
var modalCloseTimer = null;
var previewFrame = null;
var previewIsMobile = false;
var activeGalleryIndex = 0;
var activeGalleryDevice = 'desktop';
var projectData = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];

function domainOf(url) {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch (error) { return url; }
}

function makeProjectCard(project) {
  var card = document.createElement('button');
  card.type = 'button';
  // These cards are rendered after the initial reveal observer setup, so keep
  // them visible immediately instead of inheriting the hidden reveal state.
  card.className = 'registry-card';
  card.dataset.projectId = project.id;
  card.setAttribute('aria-haspopup', 'dialog');
  card.setAttribute('aria-label', project.title + ', ' + project.type + ', ' + project.category + '. Open project details.');
  card.innerHTML = '<span class="project-art" aria-hidden="true"><span class="art-window"><i></i><i></i><i></i></span><span class="art-content"><i></i><i></i><i></i></span><span class="art-mark">WDM / BUILD</span></span>' +
    '<span class="registry-card-body"><span class="project-badges"><span class="project-type"></span><span class="project-category"></span></span><span class="registry-card-title"></span><span class="registry-domain"></span><span class="registry-card-action">View screenshots &amp; details ↗</span></span>';
  var art = card.querySelector('.project-art');
  art.dataset.category = project.category;
  if (project.desktopScreenshot && project.desktopScreenshot.src) {
    var screenshot = document.createElement('img');
    screenshot.className = 'project-card-screenshot';
    screenshot.src = project.desktopScreenshot.src;
    screenshot.alt = project.desktopScreenshot.alt || project.title + ' desktop screenshot';
    screenshot.width = project.desktopScreenshot.width;
    screenshot.height = project.desktopScreenshot.height;
    screenshot.loading = 'lazy';
    screenshot.decoding = 'async';
    screenshot.addEventListener('error', function() { screenshot.remove(); });
    art.appendChild(screenshot);
  }
  card.querySelector('.project-type').textContent = project.type;
  card.querySelector('.project-category').textContent = project.category;
  card.querySelector('.registry-card-title').textContent = project.title;
  card.querySelector('.registry-domain').textContent = domainOf(project.liveUrl);
  card.addEventListener('click', function() { openProject(project, card); });
  return card;
}

function renderProjects(category) {
  if (!projectGrid) return;
  projectGrid.replaceChildren();
  projectData.filter(function(project) { return category === 'all' || project.category === category; })
    .forEach(function(project) { projectGrid.appendChild(makeProjectCard(project)); });
}

function setProjectTab(tab) {
  var isPreview = tab === 'preview';
  var overviewTab = document.getElementById('overviewTab');
  var previewTab = document.getElementById('previewTab');
  var overviewPanel = document.getElementById('overviewPanel');
  var previewPanel = document.getElementById('previewPanel');
  overviewTab.classList.toggle('is-active', !isPreview);
  previewTab.classList.toggle('is-active', isPreview);
  overviewTab.setAttribute('aria-selected', String(!isPreview));
  previewTab.setAttribute('aria-selected', String(isPreview));
  overviewTab.tabIndex = isPreview ? -1 : 0;
  previewTab.tabIndex = isPreview ? 0 : -1;
  overviewPanel.hidden = isPreview;
  previewPanel.hidden = !isPreview;
  (isPreview ? previewTab : overviewTab).focus();
}

function renderProjectGallery() {
  if (!activeProject) return;
  var gallery = activeProject.gallery || [];
  var navigation = document.getElementById('projectGalleryNavigation');
  var thumbs = document.getElementById('projectGalleryThumbs');
  var image = document.getElementById('projectGalleryImage');
  var frame = document.getElementById('projectGalleryFrame');
  var caption = document.getElementById('projectGalleryCaption');
  var position = document.getElementById('projectGalleryPosition');
  if (!gallery.length) {
    document.getElementById('projectGallery').hidden = true;
    return;
  }
  document.getElementById('projectGallery').hidden = false;
  activeGalleryIndex = Math.max(0, Math.min(activeGalleryIndex, gallery.length - 1));
  var item = gallery[activeGalleryIndex];
  var shot = item[activeGalleryDevice] || item.desktop || item.mobile;
  frame.dataset.device = activeGalleryDevice;
  image.hidden = false;
  image.alt = shot.alt || activeProject.title + ' ' + activeGalleryDevice + ' screenshot';
  image.width = shot.width;
  image.height = shot.height;
  image.loading = 'eager';
  image.decoding = 'async';
  image.onerror = function() {
    image.hidden = true;
    caption.textContent = 'This screenshot could not be loaded.';
  };
  image.src = shot.src;
  caption.textContent = item.title + ' — ' + (activeGalleryDevice === 'mobile' ? 'Mobile' : 'Desktop');
  position.textContent = item.title + ' · ' + (activeGalleryIndex + 1) + ' of ' + gallery.length;
  navigation.hidden = gallery.length < 2;
  thumbs.replaceChildren();
  gallery.forEach(function(entry, index) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-gallery-thumb' + (index === activeGalleryIndex ? ' is-active' : '');
    button.setAttribute('aria-pressed', String(index === activeGalleryIndex));
    button.setAttribute('aria-label', entry.title + ' screenshot');
    var thumbImage = document.createElement('img');
    thumbImage.src = entry.desktop.src;
    thumbImage.alt = '';
    thumbImage.width = entry.desktop.width;
    thumbImage.height = entry.desktop.height;
    thumbImage.loading = 'lazy';
    thumbImage.decoding = 'async';
    thumbImage.addEventListener('error', function() { thumbImage.remove(); });
    var label = document.createElement('span');
    label.textContent = entry.title;
    button.appendChild(thumbImage);
    button.appendChild(label);
    button.addEventListener('click', function() {
      activeGalleryIndex = index;
      renderProjectGallery();
    });
    thumbs.appendChild(button);
  });
}

document.querySelectorAll('.gallery-device').forEach(function(button) {
  button.addEventListener('click', function() {
    activeGalleryDevice = button.dataset.galleryDevice;
    document.querySelectorAll('.gallery-device').forEach(function(deviceButton) {
      var selected = deviceButton === button;
      deviceButton.classList.toggle('is-active', selected);
      deviceButton.setAttribute('aria-pressed', String(selected));
    });
    renderProjectGallery();
  });
});
document.getElementById('projectGalleryPrev').addEventListener('click', function() {
  if (!activeProject || !activeProject.gallery) return;
  activeGalleryIndex = (activeGalleryIndex + activeProject.gallery.length - 1) % activeProject.gallery.length;
  renderProjectGallery();
});
document.getElementById('projectGalleryNext').addEventListener('click', function() {
  if (!activeProject || !activeProject.gallery) return;
  activeGalleryIndex = (activeGalleryIndex + 1) % activeProject.gallery.length;
  renderProjectGallery();
});

function openProject(project, trigger) {
  if (!projectModal || !projectDialog) return;
  activeProject = project;
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'project_open', {
      page: 'home',
      project: project.title,
      project_id: project.id
    });
  }
  returnFocus = trigger || document.activeElement;
  window.clearTimeout(modalCloseTimer);
  projectModal.hidden = false;
  projectModal.classList.remove('open');
  document.getElementById('modalTitle').textContent = project.title;
  document.getElementById('modalType').textContent = project.type;
  document.getElementById('modalCategory').textContent = project.category;
  document.getElementById('modalSummary').textContent = project.shortSummary;
  activeGalleryIndex = 0;
  activeGalleryDevice = 'desktop';
  document.querySelectorAll('.gallery-device').forEach(function(button) {
    var selected = button.dataset.galleryDevice === activeGalleryDevice;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderProjectGallery();
  var url = document.getElementById('modalUrl');
  url.href = project.liveUrl;
  url.textContent = project.liveUrl;
  url.dataset.analyticsProjectLive = 'true';
  url.dataset.projectName = project.title;
  url.dataset.projectId = project.id;
  var openSite = document.getElementById('modalOpenSite');
  openSite.href = project.liveUrl;
  openSite.dataset.analyticsProjectLive = 'true';
  openSite.dataset.projectName = project.title;
  openSite.dataset.projectId = project.id;
  var whatsapp = document.getElementById('modalWhatsapp');
  whatsapp.href = 'https://wa.me/2349018214632?text=' + encodeURIComponent(project.whatsappText);
  var stackWrap = document.getElementById('modalStackWrap');
  var stack = document.getElementById('modalStack');
  stack.replaceChildren();
  (project.stack || []).forEach(function(item) {
    var chip = document.createElement('span');
    chip.className = 'project-stack-chip';
    chip.textContent = item;
    stack.appendChild(chip);
  });
  stackWrap.hidden = !(project.stack && project.stack.length);
  document.getElementById('previewDomain').textContent = domainOf(project.liveUrl);
  document.getElementById('previewStatus').textContent = 'Embedding support has not been verified here. Select the button to try the live site in this frame.';
  document.getElementById('loadPreview').disabled = false;
  document.getElementById('loadPreview').textContent = 'Load Live Preview';
  setProjectTab('overview');
  if (previewFrame) previewFrame.remove();
  previewFrame = null;
  document.getElementById('previewFrameShell').replaceChildren();
  document.body.dataset.modalOpen = 'true';
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(function() { projectModal.classList.add('open'); });
  projectModalClose.focus();
}

function closeProject() {
  if (!projectModal || projectModal.hidden) return;
  projectModal.classList.remove('open');
  document.body.style.overflow = '';
  delete document.body.dataset.modalOpen;
  modalCloseTimer = window.setTimeout(function() { projectModal.hidden = true; }, 220);
  if (returnFocus && typeof returnFocus.focus === 'function') returnFocus.focus();
}

function loadProjectPreview() {
  if (!activeProject) return;
  var shell = document.getElementById('previewFrameShell');
  var status = document.getElementById('previewStatus');
  var button = document.getElementById('loadPreview');
  if (previewFrame && previewFrame.dataset.url === activeProject.liveUrl) {
    status.textContent = 'Reloading live preview…';
    previewFrame.src = activeProject.liveUrl;
    return;
  }
  shell.replaceChildren();
  status.textContent = 'Loading live preview…';
  button.disabled = true;
  var frame = document.createElement('iframe');
  frame.title = activeProject.title + ' live site preview';
  frame.src = activeProject.liveUrl;
  frame.loading = 'lazy';
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups');
  frame.dataset.url = activeProject.liveUrl;
  frame.addEventListener('load', function() {
    status.textContent = 'Preview loaded. If the page is blank, use Open Full Site below.';
    button.disabled = false;
    button.textContent = 'Reload Live Preview';
  }, { once: true });
  shell.appendChild(frame);
  previewFrame = frame;
  window.setTimeout(function() {
    if (previewFrame === frame && button.disabled) {
      button.disabled = false;
      button.textContent = 'Reload Live Preview';
      status.textContent = 'The site did not confirm a usable in-page preview. Use Open Full Site below if the frame looks blank.';
    }
  }, 12000);
}

if (projectGrid) renderProjects('all');
document.querySelectorAll('.registry-filter').forEach(function(button) {
  button.addEventListener('click', function() {
    document.querySelectorAll('.registry-filter').forEach(function(item) {
      var selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    renderProjects(button.dataset.filter);
  });
});
document.querySelectorAll('.project-tab').forEach(function(button) {
  button.addEventListener('click', function() { setProjectTab(button.id === 'previewTab' ? 'preview' : 'overview'); });
  button.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      var next = event.key === 'Home' ? 'overview' : event.key === 'End' ? 'preview' :
        (button.id === 'overviewTab' ? (event.key === 'ArrowRight' ? 'preview' : 'overview') : (event.key === 'ArrowLeft' ? 'overview' : 'preview'));
      setProjectTab(next);
    }
  });
});
if (projectModalClose) projectModalClose.addEventListener('click', closeProject);
if (projectModal) projectModal.addEventListener('click', function(event) { if (event.target === projectModal) closeProject(); });
document.addEventListener('keydown', function(event) {
  if (!projectModal || projectModal.hidden) return;
  if (event.key === 'Escape') { event.preventDefault(); closeProject(); return; }
  if (event.key !== 'Tab') return;
  var focusable = Array.prototype.slice.call(projectDialog.querySelectorAll('a[href], button:not([disabled]), iframe'))
    .filter(function(el) { return !el.closest('[hidden]'); });
  if (!focusable.length) { event.preventDefault(); projectDialog.focus(); return; }
  var first = focusable[0];
  var last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});
var loadPreviewButton = document.getElementById('loadPreview');
if (loadPreviewButton) loadPreviewButton.addEventListener('click', loadProjectPreview);
document.querySelectorAll('.preview-size').forEach(function(button) {
  button.addEventListener('click', function() {
    previewIsMobile = button.dataset.previewSize === 'mobile';
    document.querySelectorAll('.preview-size').forEach(function(sizeButton) {
      var selected = sizeButton === button;
      sizeButton.classList.toggle('is-active', selected);
      sizeButton.setAttribute('aria-pressed', String(selected));
    });
    if (previewFrame) previewFrame.classList.toggle('is-mobile-preview', previewIsMobile);
  });
});

/* ─────────────────────────────────────────
   AUTOMATION BUILD GALLERIES + LIGHTBOX
───────────────────────────────────────── */
var lightbox   = document.getElementById('lightbox');
var lbImg      = document.getElementById('lbImg');
var lbCaption  = document.getElementById('lbCaption');
var lbClose    = document.getElementById('lbClose');
var lbPrevBtn  = document.getElementById('lbPrev');
var lbNextBtn  = document.getElementById('lbNext');

var lbShots = [];   // <img> list of the gallery currently open
var lbIndex = 0;

function lbRender() {
  if (!lbShots.length || !lbImg) return;
  var shot = lbShots[lbIndex];
  lbImg.src = shot.getAttribute('src');
  lbImg.alt = shot.getAttribute('alt') || '';
  if (lbCaption) lbCaption.innerHTML = shot.getAttribute('data-caption') || '';
}

function lbOpen(shots, index) {
  if (!lightbox || !shots.length) return;
  lbShots = shots;
  lbIndex = index || 0;
  lbRender();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (lbClose) lbClose.focus();
}

function lbCloseFn() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function lbStep(dir) {
  if (!lbShots.length) return;
  lbIndex = (lbIndex + dir + lbShots.length) % lbShots.length;
  lbRender();
}

if (lbClose)   lbClose.addEventListener('click', lbCloseFn);
if (lbPrevBtn) lbPrevBtn.addEventListener('click', function() { lbStep(-1); });
if (lbNextBtn) lbNextBtn.addEventListener('click', function() { lbStep(1); });
if (lightbox) {
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox || e.target.classList.contains('lb-figure')) lbCloseFn();
  });
}

document.addEventListener('keydown', function(e) {
  if (!lightbox || !lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     { lbCloseFn(); }
  if (e.key === 'ArrowLeft')  { lbStep(-1); }
  if (e.key === 'ArrowRight') { lbStep(1); }
});

document.querySelectorAll('[data-gallery]').forEach(function(gal) {
  var shots  = Array.prototype.slice.call(gal.querySelectorAll('.ab-shot'));
  var thumbs = Array.prototype.slice.call(gal.querySelectorAll('.ab-thumb'));
  if (!shots.length) return;

  var captionEl = gal.querySelector('.ab-caption');
  var curEl     = gal.querySelector('.ab-cur');
  var stage     = gal.querySelector('.ab-stage');
  var index     = 0;

  function show(i) {
    index = (i + shots.length) % shots.length;
    shots.forEach(function(s, n) { s.classList.toggle('is-active', n === index); });
    thumbs.forEach(function(t, n) {
      t.classList.toggle('is-active', n === index);
      t.setAttribute('aria-selected', n === index ? 'true' : 'false');
    });
    if (captionEl) captionEl.innerHTML = shots[index].getAttribute('data-caption') || '';
    if (curEl)     curEl.textContent   = index + 1;
  }

  thumbs.forEach(function(t, n) {
    t.addEventListener('click', function() { show(n); });
  });

  var prevBtn = gal.querySelector('.ab-prev');
  var nextBtn = gal.querySelector('.ab-next');
  if (prevBtn) prevBtn.addEventListener('click', function(e) { e.stopPropagation(); show(index - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function(e) { e.stopPropagation(); show(index + 1); });

  var zoomBtn = gal.querySelector('.ab-zoom');
  if (zoomBtn) zoomBtn.addEventListener('click', function(e) { e.stopPropagation(); lbOpen(shots, index); });

  var frame = gal.querySelector('.ab-frame');
  if (frame) frame.addEventListener('click', function() { lbOpen(shots, index); });

  // Swipe between steps on touch devices
  if (stage) {
    var startX = 0, startY = 0, tracking = false;
    stage.addEventListener('touchstart', function(e) {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    }, { passive: true });
    stage.addEventListener('touchend', function(e) {
      if (!tracking) return;
      tracking = false;
      var t  = e.changedTouches[0];
      var dx = t.clientX - startX;
      var dy = t.clientY - startY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  show(0);
});

/* ─────────────────────────────────────────
   FLOATING WHATSAPP
───────────────────────────────────────── */
var waFloat = document.getElementById('waFloat');
if (waFloat) {
  function toggleWa() { waFloat.classList.toggle('visible', window.scrollY > 400); }
  window.addEventListener('scroll', toggleWa, { passive: true });
  toggleWa();
}

/* ─────────────────────────────────────────
   BACK TO TOP
───────────────────────────────────────── */
var backTop = document.getElementById('backTop');
if (backTop) {
  window.addEventListener('scroll', function() {
    backTop.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
  backTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─────────────────────────────────────────
   CONTACT FORM
───────────────────────────────────────── */
var contactForm = document.getElementById('contactForm');
var submitBtn   = document.getElementById('submitBtn');
var formSuccess = document.getElementById('formSuccess');

if (contactForm && submitBtn) {
  contactForm.addEventListener('submit', function(e) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'form_submit', { page: 'home' });
    }
    e.preventDefault();
    var label = submitBtn.querySelector('.btn-label');
    var dots  = submitBtn.querySelector('.btn-dots');

    // Show loading dots
    if (label) label.style.display = 'none';
    if (dots)  dots.style.display  = 'flex';
    submitBtn.disabled = true;

    // Submit to Formspree
    var data = new FormData(contactForm);
    fetch('https://formspree.io/f/xjgeznpg', {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
    .then(function(response) {
      if (label) label.style.display = '';
      if (dots)  dots.style.display  = 'none';
      submitBtn.disabled = false;

      if (response.ok) {
        // Success
        contactForm.reset();
        if (formSuccess) {
          formSuccess.style.display    = 'flex';
          formSuccess.style.opacity    = '0';
          formSuccess.style.transform  = 'translateY(6px)';
          formSuccess.style.transition = 'opacity .45s, transform .45s';
          requestAnimationFrame(function() {
            formSuccess.style.opacity  = '1';
            formSuccess.style.transform = 'none';
          });
          setTimeout(function() {
            formSuccess.style.opacity = '0';
            setTimeout(function() { formSuccess.style.display = 'none'; }, 400);
          }, 5000);
        }
      } else {
        // Server error
        alert('Oops! Something went wrong. Please email me directly at 1wesleydm@gmail.com');
      }
    })
    .catch(function() {
      // Network error
      if (label) label.style.display = '';
      if (dots)  dots.style.display  = 'none';
      submitBtn.disabled = false;
      alert('No internet connection. Please email me directly at 1wesleydm@gmail.com');
    });
  });
}

/* ─────────────────────────────────────────
   GA4 LINK CLICK TRACKING
   Never intercept or delay link navigation.
───────────────────────────────────────── */
document.addEventListener('click', function(event) {
  var target = event.target;
  var link = target && typeof target.closest === 'function' ? target.closest('a[href]') : null;
  if (!link) return;

  var whatsappLocation = link.getAttribute('data-analytics-whatsapp');
  if (whatsappLocation && typeof window.gtag === 'function') {
    window.gtag('event', 'whatsapp_click', {
      page: 'home',
      button_location: whatsappLocation
    });
    return;
  }

  if (link.getAttribute('data-analytics-project-live') === 'true' && typeof window.gtag === 'function') {
    window.gtag('event', 'live_demo_click', {
      page: 'home',
      project: link.dataset.projectName,
      project_id: link.dataset.projectId
    });
  }
});

/* ─────────────────────────────────────────
   FOOTER YEAR
───────────────────────────────────────── */
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ─────────────────────────────────────────
   EMAIL LINK — built at runtime so Cloudflare
   email obfuscation cannot touch it
───────────────────────────────────────── */
(function() {
  var u = '1wesleydm';
  var d = 'gmail.com';
  var email = u + '@' + d;
  var link  = document.getElementById('emailLink');
  var disp  = document.getElementById('emailDisplay');
  if (link) link.href = 'mailto:' + email;
  if (disp) disp.textContent = email;
})();

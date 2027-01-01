/* Pratinjau besar: navigasi, informasi, zoom/pinch, geser, dan menu unduh. */
(function (G) {
  "use strict";

  const $ = G.$;
  const lb = $("#lb");
  const sheet = $("#sheet");
  const viewport = $("#viewport");
  const card = $("#lbCard");
  const ph = $("#lbPh");
  const img = $("#lbImg");
  const preview = $("#lbPreview");
  const loaderr = $("#lbLoaderr");
  const info = $("#lbInfo");
  const lbAlbum = $("#lbAlbum");
  const pos = $("#pos");
  const lbType = $("#lbType");
  const lbDetail = $("#lbDetail");
  const prevBtn = $("#prev");
  const nextBtn = $("#next");
  const closeBtn = $("#closeLb");
  const zoomInBtn = $("#zoomIn");
  const zoomOutBtn = $("#zoomOut");
  const zoomResetBtn = $("#zoomReset");
  const zoomVal = $("#zoomVal");
  const dlWrap = $("#dlWrap");
  const dlBtn = $("#dlBtn");
  const dlMenu = $("#dlMenu");

  let opened = false;
  let list = [];
  let idx = 0;
  let loadToken = 0;
  let openFocusTimer = 0;
  let zoom = { s: 1, x: 0, y: 0 };
  let gesture = null;
  const pointers = new Map();
  let lastTap = { t: 0, x: 0, y: 0 };
  let touchZoomAt = 0;
  const preloaded = new Set();
  const MIN_S = 1, MAX_S = 5;

  /* ---------- Zoom ---------- */
  function clampPan() {
    const w = ph.clientWidth, h = ph.clientHeight;
    const maxX = Math.max(0, (w * zoom.s - w) / 2);
    const maxY = Math.max(0, (h * zoom.s - h) / 2);
    zoom.x = Math.max(-maxX, Math.min(maxX, zoom.x));
    zoom.y = Math.max(-maxY, Math.min(maxY, zoom.y));
  }
  function applyZoom(animate) {
    clampPan();
    const smooth = animate && !G.reducedMotion();
    img.style.transition = smooth ? "transform .28s cubic-bezier(.22,.8,.2,1)" : "none";
    img.style.transform = `translate3d(${zoom.x.toFixed(2)}px,${zoom.y.toFixed(2)}px,0) scale(${zoom.s.toFixed(4)})`;
    ph.classList.toggle("is-zoomed", zoom.s > 1.001);
    zoomVal.textContent = Math.round(zoom.s * 100) + "%";
    zoomInBtn.disabled = zoom.s >= MAX_S - 0.001;
    zoomOutBtn.disabled = zoom.s <= 1.001;
    zoomResetBtn.disabled = zoom.s <= 1.001 && Math.abs(zoom.x) < 0.5 && Math.abs(zoom.y) < 0.5;
  }
  function syncZoomUI() {
    zoom = { s: 1, x: 0, y: 0 };
    applyZoom(false);
  }
  function resetZoom(animate) {
    zoom = { s: 1, x: 0, y: 0 };
    applyZoom(animate);
  }
  function zoomTo(target, clientX, clientY, animate) {
    target = Math.max(MIN_S, Math.min(MAX_S, target));
    const rect = ph.getBoundingClientRect();
    const cx = (clientX != null ? clientX - rect.left : rect.width / 2) - rect.width / 2;
    const cy = (clientY != null ? clientY - rect.top : rect.height / 2) - rect.height / 2;
    const s1 = zoom.s;
    const ix = (cx - zoom.x) / s1;
    const iy = (cy - zoom.y) / s1;
    zoom.s = target;
    zoom.x = cx - ix * target;
    zoom.y = cy - iy * target;
    if (target <= 1.001) { zoom.s = 1; zoom.x = 0; zoom.y = 0; }
    applyZoom(animate);
  }
  function zoomBy(factor) {
    zoomTo(zoom.s * factor, null, null, true);
  }
  function toggleZoomAt(x, y) {
    if (zoom.s > 1.05) resetZoom(true);
    else zoomTo(2.5, x, y, true);
  }

  /* ---------- Tata letak kartu ---------- */
  function fitCard() {
    if (!opened) return;
    const f = list[idx];
    if (!f) return;
    const csVp = getComputedStyle(viewport);
    const availW = viewport.clientWidth - parseFloat(csVp.paddingLeft) - parseFloat(csVp.paddingRight);
    const availH = viewport.clientHeight - parseFloat(csVp.paddingTop) - parseFloat(csVp.paddingBottom);
    if (availW <= 0 || availH <= 0) return;
    const csCard = getComputedStyle(card);
    const pad = parseFloat(csCard.paddingLeft) || 0;
    const border = parseFloat(csCard.borderLeftWidth) || 0;
    const extra = pad * 2 + border * 2;
    const r = f.w / f.h;
    const infoEl = info.firstElementChild;
    let cw = Math.min(availW, availH * r);
    for (let k = 0; k < 8; k++) {
      card.style.width = cw.toFixed(2) + "px";
      const infoH = infoEl ? infoEl.getBoundingClientRect().height : 0;
      const phH = availH - extra - infoH;
      if (phH <= 40) break;
      const nw = Math.min(availW, phH * r + extra);
      if (Math.abs(nw - cw) < 0.5) { cw = nw; break; }
      cw = nw;
    }
    card.style.width = cw.toFixed(2) + "px";
    applyZoom(false);
  }

  /* ---------- Gambar ---------- */
  function loadImage(f) {
    const token = ++loadToken;
    img.classList.remove("is-ready");
    loaderr.hidden = true;
    preview.src = G.thumbUrl(f.kode);
    img.dataset.fallback = "0";
    img.onload = () => {
      if (token === loadToken) img.classList.add("is-ready");
    };
    img.onerror = () => {
      if (token !== loadToken) return;
      if (img.dataset.fallback === "0") {
        img.dataset.fallback = "1";
        img.src = G.unduhUrl(f.kode);
      } else {
        img.classList.remove("is-ready");
        loaderr.hidden = false;
      }
    };
    img.src = G.webUrl(f.kode);
    if (img.complete && img.naturalWidth > 0) img.classList.add("is-ready");
  }
  function preloadNeighbors() {
    [idx - 1, idx + 1].forEach(i => {
      const f = list[i];
      if (!f) return;
      const url = G.webUrl(f.kode);
      if (preloaded.has(url)) return;
      preloaded.add(url);
      const im = new Image();
      im.decoding = "async";
      im.src = url;
    });
    if (preloaded.size > 30) preloaded.clear();
  }

  /* ---------- Render ---------- */
  function render(opts) {
    opts = opts || {};
    const f = list[idx];
    if (!f) return;
    if (typeof card.getAnimations === "function") card.getAnimations().forEach(a => a.cancel());
    card.style.transform = "";
    card.style.opacity = "";
    card.style.transition = "";

    lbAlbum.textContent = `${G.tglID(f.album.tanggal)} — ${f.album.kegiatan}`;
    pos.textContent = `${idx + 1} / ${list.length}`;
    lbType.textContent = `Foto ${f.jenis}`;
    const e = f.exif || {};
    const spec = [e.fl, e.ap, e.ss, e.iso].filter(Boolean).join(" ");
    lbDetail.textContent = [
      `Foto ${f.jenis}`,
      `Kode ${f.kode}`,
      f.kamera || "Kamera belum diisi",
      spec,
      G.tglID(f.tanggal)
    ].filter(Boolean).join(" · ");

    info.innerHTML = G.frameInfo(f, true);
    img.alt = f.ket || `Foto ${f.jenis} ${f.kode}`;
    preview.alt = "";
    ph.style.aspectRatio = `${f.w} / ${f.h}`;
    zoom = { s: 1, x: 0, y: 0 };
    ph.classList.remove("is-zoomed", "is-dragging");
    loadImage(f);
    prevBtn.disabled = G.isBusy() || idx === 0;
    nextBtn.disabled = G.isBusy() || idx === list.length - 1;
    fitCard();

    if (opts.animate && !G.reducedMotion()) {
      const d = opts.dir || 1;
      card.animate(
        [
          { transform: `perspective(1400px) translateX(${d * 46}px) rotateY(${d * -7}deg) scale(.97)`, opacity: 0.3 },
          { transform: "perspective(1400px) translateX(0) rotateY(0deg) scale(1)", opacity: 1 }
        ],
        { duration: 300, easing: "cubic-bezier(.22,.8,.2,1)" }
      );
    }
    preloadNeighbors();
  }

  /* ---------- Navigasi ---------- */
  function snapCardBack() {
    card.style.transition = G.reducedMotion() ? "none" : "transform .25s var(--ease), opacity .25s var(--ease)";
    card.style.transform = "";
    card.style.opacity = "";
    const t = setTimeout(() => { card.style.transition = ""; }, 280);
    if (t && t.unref) t.unref();
  }
  function navigate(delta, dir) {
    if (!opened) return;
    if (G.isBusy()) { snapCardBack(); return; }
    const target = idx + delta;
    if (target < 0 || target >= list.length) { snapCardBack(); return; }
    closeMenu(false);
    idx = target;
    render({ dir: dir || Math.sign(delta) || 1, animate: true });
  }

  /* ---------- Gestur (geser, pan, pinch, ketuk dua kali) ---------- */
  function onPointerDown(e) {
    if (!opened) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { ph.setPointerCapture(e.pointerId); } catch (_) {}
    img.style.transition = "none";
    if (card.getAnimations) card.getAnimations().forEach(a => a.cancel());
    card.style.transition = "";
    if (pointers.size === 1) {
      if (zoom.s > 1.001) {
        gesture = { type: "pan", startX: e.clientX, startY: e.clientY, tx: zoom.x, ty: zoom.y };
        ph.classList.add("is-dragging");
      } else {
        gesture = { type: "swipe", startX: e.clientX, startY: e.clientY, dx: 0, dy: 0, moved: false };
      }
    } else if (pointers.size === 2) {
      const pts = Array.from(pointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const rect = ph.getBoundingClientRect();
      const midX = (pts[0].x + pts[1].x) / 2, midY = (pts[0].y + pts[1].y) / 2;
      gesture = {
        type: "pinch",
        startDist: Math.max(1, dist),
        startScale: zoom.s,
        startX: zoom.x,
        startY: zoom.y,
        fx: midX - rect.left - rect.width / 2,
        fy: midY - rect.top - rect.height / 2
      };
      card.style.transform = "";
      card.style.opacity = "";
      ph.classList.add("is-dragging");
    }
  }
  function onPointerMove(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!gesture) return;
    if (gesture.type === "pan") {
      zoom.x = gesture.tx + (e.clientX - gesture.startX);
      zoom.y = gesture.ty + (e.clientY - gesture.startY);
      applyZoom(false);
    } else if (gesture.type === "swipe") {
      const dx = e.clientX - gesture.startX;
      const dy = e.clientY - gesture.startY;
      gesture.dx = dx;
      gesture.dy = dy;
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        gesture.moved = true;
        const limit = Math.max(70, Math.min(150, viewport.clientWidth * 0.26));
        const shifted = Math.max(-limit, Math.min(limit, dx * 0.55));
        const rot = -(shifted / limit) * 6;
        card.style.transform = `perspective(1400px) translateX(${shifted.toFixed(1)}px) rotateY(${rot.toFixed(2)}deg)`;
        card.style.opacity = String(1 - Math.min(0.35, Math.abs(shifted) / (limit * 3)));
      }
    } else if (gesture.type === "pinch") {
      const pts = Array.from(pointers.values());
      if (pts.length < 2) return;
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const newScale = Math.max(MIN_S, Math.min(MAX_S, gesture.startScale * dist / gesture.startDist));
      const ix = (gesture.fx - gesture.startX) / gesture.startScale;
      const iy = (gesture.fy - gesture.startY) / gesture.startScale;
      zoom.s = newScale;
      zoom.x = gesture.fx - ix * newScale;
      zoom.y = gesture.fy - iy * newScale;
      applyZoom(false);
    }
  }
  function onPointerEnd(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    try { ph.releasePointerCapture(e.pointerId); } catch (_) {}
    if (!gesture) return;
    if (gesture.type === "pan") {
      if (pointers.size === 0) { gesture = null; ph.classList.remove("is-dragging"); }
      return;
    }
    if (gesture.type === "pinch") {
      if (pointers.size === 0) {
        gesture = null;
        ph.classList.remove("is-dragging");
        if (zoom.s <= 1.001) resetZoom(false);
      } else if (pointers.size === 1) {
        const p = Array.from(pointers.values())[0];
        gesture = { type: "pan", startX: p.x, startY: p.y, tx: zoom.x, ty: zoom.y };
      }
      return;
    }
    if (gesture.type === "swipe") {
      const g = gesture;
      if (pointers.size > 0) return;
      gesture = null;
      const dx = g.dx || 0, dy = g.dy || 0;
      if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.1) {
        card.style.transform = "";
        card.style.opacity = "";
        navigate(dx < 0 ? 1 : -1, dx < 0 ? 1 : -1);
        return;
      }
      snapCardBack();
      if (e.pointerType === "touch" && !g.moved) {
        const now = performance.now();
        if (now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 32) {
          lastTap.t = 0;
          touchZoomAt = now;
          toggleZoomAt(e.clientX, e.clientY);
        } else {
          lastTap = { t: now, x: e.clientX, y: e.clientY };
        }
      }
    }
  }
  function onPointerCancel(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pointers.size === 0) {
      gesture = null;
      ph.classList.remove("is-dragging");
      card.style.transition = "";
      card.style.transform = "";
      card.style.opacity = "";
      if (zoom.s <= 1.001) resetZoom(false);
    }
  }

  ph.addEventListener("pointerdown", onPointerDown);
  ph.addEventListener("pointermove", onPointerMove);
  ph.addEventListener("pointerup", onPointerEnd);
  ph.addEventListener("pointercancel", onPointerCancel);
  ph.addEventListener("dragstart", e => e.preventDefault());
  ph.addEventListener("dblclick", e => {
    e.preventDefault();
    if (performance.now() - touchZoomAt < 700) return;
    toggleZoomAt(e.clientX, e.clientY);
  });
  ph.addEventListener("wheel", e => {
    if (!opened) return;
    if (!e.ctrlKey && zoom.s <= 1.001) return;
    e.preventDefault();
    const factor = Math.exp(-e.deltaY * 0.0022);
    zoomTo(zoom.s * factor, e.clientX, e.clientY, false);
  }, { passive: false });

  zoomInBtn.addEventListener("click", () => zoomBy(1.5));
  zoomOutBtn.addEventListener("click", () => zoomBy(1 / 1.5));
  zoomResetBtn.addEventListener("click", () => resetZoom(true));

  /* ---------- Menu unduh ---------- */
  function openMenu(i) {
    if (G.isBusy()) return;
    dlMenu.hidden = false;
    dlBtn.setAttribute("aria-expanded", "true");
    const items = Array.from(dlMenu.querySelectorAll('[role="menuitem"]'));
    (items[i] || items[0]).focus();
  }
  function closeMenu(focus) {
    if (dlMenu.hidden) return;
    dlMenu.hidden = true;
    dlBtn.setAttribute("aria-expanded", "false");
    if (focus !== false) dlBtn.focus();
  }
  dlBtn.addEventListener("click", () => {
    if (G.isBusy()) return;
    if (dlMenu.hidden) openMenu(0); else closeMenu(true);
  });
  dlBtn.addEventListener("keydown", e => {
    if (G.isBusy()) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openMenu(e.key === "ArrowDown" ? 0 : 1);
    }
  });
  dlMenu.addEventListener("click", e => {
    const b = e.target.closest('[role="menuitem"]');
    if (!b) return;
    closeMenu(false);
    const f = list[idx];
    if (!f) return;
    G.download.single(f, b.dataset.fr === "1").then(() => {
      if (opened && !G.isBusy()) dlBtn.focus();
    });
  });
  dlMenu.addEventListener("keydown", e => {
    const items = Array.from(dlMenu.querySelectorAll('[role="menuitem"]'));
    const k = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(k + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(k - 1 + items.length) % items.length].focus(); }
    else if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
    else if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeMenu(true); }
    else if (e.key === "Tab") { e.preventDefault(); closeMenu(true); }
  });
  document.addEventListener("pointerdown", e => {
    if (!dlMenu.hidden && !dlWrap.contains(e.target)) closeMenu(false);
  });

  /* ---------- Buka / tutup ---------- */
  function open(daftar, mulai) {
    if (G.isBusy() || !daftar || !daftar.length) return;
    list = daftar.slice();
    idx = Math.max(0, Math.min(mulai || 0, list.length - 1));
    opened = true;
    G.hideToast();
    closeMenu(false);
    lb.inert = false;
    lb.classList.add("is-open");
    sheet.inert = true;
    render({ animate: false });
    if (!G.reducedMotion() && typeof card.animate === "function") {
      card.animate(
        [
          { transform: "perspective(1400px) translateY(16px) rotateX(3deg) scale(.97)", opacity: 0 },
          { transform: "perspective(1400px) translateY(0) rotateX(0deg) scale(1)", opacity: 1 }
        ],
        { duration: 340, easing: "cubic-bezier(.22,.8,.2,1)" }
      );
    }
    clearTimeout(openFocusTimer);
    openFocusTimer = setTimeout(() => { if (opened) closeBtn.focus(); }, 60);
  }
  function close() {
    if (!opened || G.isBusy()) return;
    closeMenu(false);
    pointers.clear();
    gesture = null;
    opened = false;
    clearTimeout(openFocusTimer);
    lb.classList.remove("is-open");
    lb.inert = true;
    card.style.transform = "";
    card.style.opacity = "";
    zoom = { s: 1, x: 0, y: 0 };
    img.style.transition = "none";
    img.style.transform = "none";
    const finalIdx = idx;
    if (sheet.classList.contains("is-open")) sheet.inert = false;
    if (G.gallery && typeof G.gallery.lightboxClosed === "function") G.gallery.lightboxClosed(finalIdx);
  }

  prevBtn.addEventListener("click", () => navigate(-1, -1));
  nextBtn.addEventListener("click", () => navigate(1, 1));
  closeBtn.addEventListener("click", close);

  document.addEventListener("keydown", e => {
    if (!opened) return;
    if (e.key === "Escape") {
      if (!dlMenu.hidden) { e.preventDefault(); closeMenu(true); return; }
      if (G.isBusy()) return;
      e.preventDefault();
      close();
      return;
    }
    if (G.isBusy()) return;
    if (!dlMenu.hidden) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); navigate(-1, -1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); navigate(1, 1); }
    else if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomBy(1.5); }
    else if (e.key === "-" || e.key === "_") { e.preventDefault(); zoomBy(1 / 1.5); }
    else if (e.key === "0") { e.preventDefault(); resetZoom(true); }
  });

  let resizeTimer = 0;
  addEventListener("resize", () => {
    if (!opened) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (opened) fitCard(); }, 80);
  });
  if (typeof ResizeObserver === "function") {
    const ro = new ResizeObserver(() => { if (opened) fitCard(); });
    ro.observe(viewport);
  }

  G.onBusy(busy => {
    if (!opened) return;
    if (busy) { closeMenu(false); pointers.clear(); gesture = null; ph.classList.remove("is-dragging"); }
    closeBtn.disabled = busy;
    prevBtn.disabled = busy || idx === 0;
    nextBtn.disabled = busy || idx === list.length - 1;
    dlBtn.disabled = busy;
    const label = dlBtn.querySelector("span");
    if (label) label.textContent = busy ? "Menyiapkan…" : "Unduh";
  });

  G.lightbox = {
    open,
    close,
    isOpen: () => opened,
    navigate,
    currentIndex: () => idx
  };
})(window.Galeri = window.Galeri || {});

/* Inti aplikasi: normalisasi data, helper bersama, toast, dan status sibuk. */
(function (G) {
  "use strict";

  const BULAN = "Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember".split(" ");
  const KODE_RE = /^(?:IND|KLP)-\d{6}-\d{3}$/;
  const TANGGAL_RE = /^\d{4}-\d{2}-\d{2}$/;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ESC_MAP[c]);

  function BRAND(cam) {
    const m = /^\s*(canon|nikon|sony)\b/i.exec(cam || "");
    return m ? m[1].toLowerCase() : "";
  }
  function tglID(t) {
    if (!t) return "";
    const [y, m, d] = t.split("-");
    return `${+d} ${BULAN[+m - 1]} ${y}`;
  }
  function judul(a) {
    const [y, m, d] = a.tanggal.split("-");
    return `${+d} - ${BULAN[+m - 1]} - ${y} | ${a.kegiatan}`;
  }
  function slug(s) {
    return String(s || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  const tidur = ms => new Promise(r => setTimeout(r, ms));

  const LOGO_URL = {
    canon: "galeri/assets/images/logos/canon.png",
    nikon: "galeri/assets/images/logos/nikon.png",
    sony: "galeri/assets/images/logos/sony.png"
  };
  const LOGO_SIZE = { canon: [320, 67], nikon: [256, 256], sony: [256, 180] };

  /* HTML informasi kamera di dalam kartu bingkai (logo + kamera + EXIF + tanggal + kode). */
  function frameInfo(f, eager) {
    const e = f.exif || {};
    const br = BRAND(f.kamera);
    const logo = br && LOGO_URL[br] ? LOGO_URL[br] : "";
    const spec = [e.fl, e.ap, e.ss, e.iso].filter(Boolean).join(" ");
    const atas = (f.kamera ? `<b class="cam">${esc(f.kamera)}</b>` : "") + (spec ? `<span class="spec">${esc(spec)}</span>` : "");
    const logoSz = LOGO_SIZE[br] || [1, 1];
    const r1 = atas
      ? `<span class="r1">${logo ? `<span class="lgbox"><img class="lg ${br}" src="${logo}" alt="" width="${logoSz[0]}" height="${logoSz[1]}"${eager ? "" : ' loading="lazy"'} decoding="async"></span><span class="vr"></span>` : ""}<span class="txt">${atas}</span></span>`
      : "";
    const tgl = tglID(f.tanggal);
    const kode = f.kode || "";
    const r2 = (tgl || kode)
      ? `<span class="r2">${tgl ? `<span>${esc(tgl)}</span>` : ""}${kode ? `<b class="kode">${esc(kode).replaceAll("-", "-<wbr>")}</b>` : ""}</span>`
      : "";
    if (!r1 && !r2) return "";
    return `<span class="info">${r1}${r1 && r2 ? '<span class="hl"></span>' : ""}${r2}</span>`;
  }

  /* ---------- Data ---------- */
  const raw = Array.isArray(window.GALERI_DATA) ? window.GALERI_DATA : [];
  const albums = raw.map(a => {
    const album = {
      id: 0,
      tanggal: a.tanggal,
      kegiatan: a.kegiatan,
      deskripsi: a.deskripsi || "",
      sampul: a.sampul || "",
      foto: []
    };
    ["individu", "kelompok"].forEach(jenis => {
      (a[jenis] || []).forEach(row => {
        const [asli, ket, kamera, kode, exif, w, h] = row;
        if (!KODE_RE.test(kode)) {
          console.warn("Kode foto tidak valid, dilewati:", kode);
          return;
        }
        album.foto.push({
          jenis,
          ket: ket || "",
          kamera: kamera || "",
          kode,
          exif: exif || {},
          tanggal: a.tanggal,
          asli: asli || "",
          w: Math.max(1, Number(w) || 1),
          h: Math.max(1, Number(h) || 1),
          album
        });
      });
    });
    return album;
  }).sort((a, b) => b.tanggal.localeCompare(a.tanggal));
  albums.forEach((a, i) => { a.id = i; });

  const allPhotos = albums.flatMap(a => a.foto);
  const stats = {
    album: albums.length,
    foto: allPhotos.length,
    individu: allPhotos.filter(f => f.jenis === "individu").length,
    kelompok: allPhotos.filter(f => f.jenis === "kelompok").length
  };

  const kodeValid = kode => typeof kode === "string" && KODE_RE.test(kode);
  const thumbUrl = kode => `galeri/thumbnail/${kode}.webp`;
  const webUrl = kode => `galeri/web/${kode}.webp`;
  const unduhUrl = kode => `galeri/unduh/${encodeURIComponent(kode)}.jpg`;

  function albumByDate(tanggal) {
    return albums.find(a => a.tanggal === tanggal) || null;
  }
  function sampulAlbum(album) {
    const f = album.foto.find(p => p.kode === album.sampul) || album.foto[0] || null;
    return f;
  }
  /* ---------- Status sibuk (dipakai saat unduhan berjalan) ---------- */
  let busy = false;
  const busyListeners = [];
  function isBusy() { return busy; }
  function onBusy(fn) { busyListeners.push(fn); }
  function setBusy(v) {
    busy = !!v;
    document.body.classList.toggle("is-busy", busy);
    busyListeners.forEach(fn => {
      try { fn(busy); } catch (err) { console.error(err); }
    });
  }

  /* ---------- Toast & posisi elemen mengambang ---------- */
  let toastTimer = 0;
  function positionToast() {
    const toastEl = $("#toast");
    const taskbar = $("#taskbar");
    const selBar = $("#selBar");
    const lb = $("#lb");
    const sheet = $("#sheet");
    if (!toastEl) return;
    const taskVisible = !!(taskbar && !taskbar.hidden);
    const lbOpen = !!(lb && lb.classList.contains("is-open"));
    let bottom = 26;
    if (taskVisible) {
      bottom = taskbar.offsetHeight + (parseFloat(getComputedStyle(taskbar).bottom) || 20) + 12;
    } else if (lbOpen) {
      bottom = 88;
    } else if (sheet && sheet.classList.contains("is-open") && selBar && !selBar.hidden) {
      bottom = selBar.offsetHeight + 18;
    }
    toastEl.style.setProperty("--toast-bottom", Math.round(bottom) + "px");
  }
  function layoutOverlays() {
    const taskbar = $("#taskbar");
    const selBar = $("#selBar");
    const lb = $("#lb");
    const sheet = $("#sheet");
    if (taskbar) {
      const lbOpen = !!(lb && lb.classList.contains("is-open"));
      const sheetOpen = !!(sheet && sheet.classList.contains("is-open"));
      let taskBottom = 20;
      if (lbOpen) {
        const cap = lb.querySelector(".lb__caption");
        taskBottom = (cap ? cap.offsetHeight : 70) + 10;
      } else if (sheetOpen && selBar && !selBar.hidden) {
        taskBottom = selBar.offsetHeight + 12;
      }
      taskbar.style.setProperty("--task-bottom", Math.round(taskBottom) + "px");
    }
    positionToast();
  }
  function toast(msg, opts) {
    opts = opts || {};
    const el = $("#toast");
    if (!el) return;
    clearTimeout(toastTimer);
    el.textContent = msg;
    el.classList.toggle("is-err", !!opts.error);
    el.setAttribute("role", opts.error ? "alert" : "status");
    el.hidden = false;
    positionToast();
    toastTimer = setTimeout(() => { el.hidden = true; }, opts.duration || (opts.error ? 8000 : 3800));
  }
  function hideToast() {
    clearTimeout(toastTimer);
    const el = $("#toast");
    if (el) el.hidden = true;
  }

  const reducedMotion = () => {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; }
  };

  addEventListener("resize", layoutOverlays);

  Object.assign(G, {
    BULAN, KODE_RE, TANGGAL_RE,
    $, $$, esc, BRAND, tglID, judul, slug, tidur, frameInfo,
    LOGO_URL, LOGO_SIZE,
    albums, allPhotos, stats,
    kodeValid, thumbUrl, webUrl, unduhUrl,
    albumByDate, sampulAlbum,
    isBusy, onBusy, setBusy,
    toast, hideToast, layoutOverlays, reducedMotion
  });
})(window.Galeri = window.Galeri || {});

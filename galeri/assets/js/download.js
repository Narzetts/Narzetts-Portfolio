/* Unduhan: satu foto, banyak foto, dan ZIP album; bingkai digambar di canvas. */
(function (G) {
  "use strict";

  const $ = G.$;
  const taskbar = $("#taskbar");
  const taskText = $("#taskText");
  const taskProgress = $("#taskProgress");
  const taskPct = $("#taskPct");
  const taskCancel = $("#taskCancel");

  const isFile = location.protocol === "file:";
  let job = null;
  let jszipPromise = null;

  const abortError = () => {
    try { return new DOMException("Dibatalkan", "AbortError"); } catch (_) {
      const e = new Error("Dibatalkan"); e.name = "AbortError"; return e;
    }
  };
  const isAbort = err => !!(err && err.name === "AbortError");

  /* ---------- Taskbar ---------- */
  function showTask(text, opts) {
    opts = opts || {};
    taskbar.hidden = false;
    const cancellable = !!opts.cancellable;
    taskCancel.hidden = !cancellable;
    taskCancel.disabled = false;
    taskCancel.textContent = "Batalkan";
    if (opts.indeterminate) {
      taskProgress.removeAttribute("value");
      taskPct.hidden = true;
    } else {
      taskProgress.max = 100;
      taskProgress.value = Math.max(0, Math.min(100, opts.value || 0));
      taskPct.hidden = false;
      taskPct.textContent = Math.round(opts.value || 0) + "%";
    }
    taskText.textContent = text;
    G.layoutOverlays();
  }
  function updateTask(text, pct) {
    if (taskbar.hidden) return;
    if (text != null) taskText.textContent = text;
    if (typeof pct === "number") {
      const v = Math.max(0, Math.min(100, pct));
      taskProgress.value = v;
      taskPct.hidden = false;
      taskPct.textContent = Math.round(v) + "%";
    }
  }
  function hideTask() {
    taskbar.hidden = true;
    taskCancel.hidden = true;
    taskProgress.removeAttribute("value");
    G.layoutOverlays();
  }
  taskCancel.addEventListener("click", () => {
    if (!job) return;
    taskCancel.disabled = true;
    taskCancel.textContent = "Membatalkan…";
    job.cancel();
  });

  /* ---------- Sumber lokal untuk halaman file:// ---------- */
  function ambilBlobLokal(kode, signal) {
    return new Promise((resolve, reject) => {
      if (signal && signal.aborted) { reject(abortError()); return; }
      const s = document.createElement("script");
      let beres = false;
      const selesai = (fn, nilai) => {
        if (beres) return;
        beres = true;
        if (signal) signal.removeEventListener("abort", saatBatal);
        s.onload = s.onerror = null;
        if (s.parentNode) s.parentNode.removeChild(s);
        fn(nilai);
      };
      const saatBatal = () => selesai(reject, abortError());
      if (signal) signal.addEventListener("abort", saatBatal, { once: true });
      s.onload = () => {
        const b64 = window.__GALERI_UNDUH && window.__GALERI_UNDUH[kode];
        if (b64) {
          try { delete window.__GALERI_UNDUH[kode]; } catch (_) { window.__GALERI_UNDUH[kode] = undefined; }
        }
        if (!b64) {
          selesai(reject, new Error(`Data unduhan lokal tidak ditemukan (${kode}.js).`));
          return;
        }
        try {
          const bin = atob(b64);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          selesai(resolve, new Blob([bytes], { type: "image/jpeg" }));
        } catch (_) {
          selesai(reject, new Error("Data unduhan lokal rusak."));
        }
      };
      s.onerror = () => {
        selesai(reject, new Error(`Data unduhan lokal tidak ditemukan (${kode}.js). Pastikan folder galeri/data-lokal ada di samping index.html.`));
      };
      s.async = true;
      s.src = `galeri/data-lokal/${kode}.js`;
      document.head.appendChild(s);
    });
  }

  /* ---------- Nama file & error ---------- */
  const namaFile = (f, frame) => {
    if (!G.kodeValid(f.kode)) throw new Error("Kode foto tidak valid.");
    return `${f.kode}${frame ? "-frame" : ""}.jpg`;
  };
  const namaZip = album => {
    const tgl = album && G.TANGGAL_RE.test(album.tanggal) ? album.tanggal : "album";
    return `${tgl}-${G.slug(album && album.kegiatan) || "kegiatan"}.zip`;
  };
  function pesanError(e) {
    return e && e.message ? e.message : String(e || "Terjadi kesalahan");
  }

  /* ---------- Ambil sumber ---------- */
  async function ambilBlob(f, signal) {
    if (!G.kodeValid(f.kode)) throw new Error("Kode foto tidak valid.");
    if (signal && signal.aborted) throw abortError();
    if (isFile) return ambilBlobLokal(f.kode, signal);
    const url = G.unduhUrl(f.kode);
    let r;
    try {
      r = await fetch(url, { signal });
    } catch (err) {
      if (isAbort(err) || (signal && signal.aborted)) throw abortError();
      throw new Error("Gagal mengambil file unduhan. Periksa koneksi atau server.");
    }
    if (!r.ok) throw new Error(`File unduhan tidak ditemukan (HTTP ${r.status}).`);
    const blob = await r.blob();
    if (signal && signal.aborted) throw abortError();
    return blob;
  }

  function simpanBlob(blob, nama) {
    const aman = String(nama).replace(/[\\/:*?"<>|]+/g, "_");
    const a = document.createElement("a");
    const u = URL.createObjectURL(blob);
    a.href = u;
    a.download = aman;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 60000);
  }

  /* ---------- JSZip dimuat saat dibutuhkan ---------- */
  function loadJSZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    if (!jszipPromise) {
      jszipPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "galeri/assets/js/vendor/jszip.min.js";
        s.async = true;
        s.onload = () => {
          if (window.JSZip) resolve(window.JSZip);
          else { jszipPromise = null; reject(new Error("Pustaka ZIP tidak tersedia.")); }
        };
        s.onerror = () => {
          jszipPromise = null;
          s.remove();
          reject(new Error("Pustaka ZIP gagal dimuat."));
        };
        document.head.appendChild(s);
      });
    }
    return jszipPromise;
  }

  /* ---------- Bingkai foto (canvas) ---------- */
  const LOGO_SRC = Object.assign({}, G.LOGO_URL, window.GALERI_LOGOS || {});
  const LOGO_IMG = {};
  function muatLogo(br) {
    if (!LOGO_SRC[br]) return Promise.resolve(null);
    if (!LOGO_IMG[br]) {
      LOGO_IMG[br] = new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => reject(new Error("Logo tidak dapat dimuat."));
        im.src = LOGO_SRC[br];
      });
    }
    return LOGO_IMG[br];
  }
  let fontSiap = null;
  function siapFont() {
    if (!fontSiap) {
      fontSiap = Promise.race([
        Promise.all([
          document.fonts && document.fonts.load ? document.fonts.load('600 64px "Nunito Sans"') : null,
          document.fonts && document.fonts.load ? document.fonts.load('400 64px "Nunito Sans"') : null
        ]).catch(() => {}),
        G.tidur(2500)
      ]);
    }
    return fontSiap;
  }
  function dekode(blob) {
    return new Promise((resolve, reject) => {
      const u = URL.createObjectURL(blob);
      const im = new Image();
      im.onload = () => { URL.revokeObjectURL(u); resolve(im); };
      im.onerror = () => { URL.revokeObjectURL(u); reject(new Error("Gambar unduhan tidak dapat dibaca.")); };
      im.src = u;
    });
  }
  const setFont = (ctx, weight, size) => { ctx.font = `${weight} ${size}px "Nunito Sans","Avenir Next",sans-serif`; };
  function garisDasar(ctx, weight, size, lh, top) {
    setFont(ctx, weight, size);
    const m = ctx.measureText("Hg");
    const asc = Number.isFinite(m.fontBoundingBoxAscent) ? m.fontBoundingBoxAscent : size * 0.9;
    const desc = Number.isFinite(m.fontBoundingBoxDescent) ? m.fontBoundingBoxDescent : size * 0.25;
    return top + (lh - (asc + desc)) / 2 + asc;
  }
  function pasText(ctx, s, weight, size, maxW) {
    setFont(ctx, weight, size);
    const w = ctx.measureText(s).width;
    return w > maxW ? size * maxW / w : size;
  }
  function gambarFrame(ctx, img, f, pad, logo) {
    const W = img.naturalWidth, H = img.naturalHeight, pb = pad + H;
    const e = f.exif || {}, kam = f.kamera || "";
    const specs = [e.fl, e.ap, e.ss, e.iso].filter(Boolean).join(" ");
    const tgl = G.tglID(f.tanggal), kode = f.kode || "";
    const br = G.BRAND(kam);
    const adaAtas = !!(kam || specs), adaBawah = !!(tgl || kode), adaLogo = !!(kam && logo);
    const logoBox = W * 0.25, textX = pad + (adaLogo ? W / 3 : 0), maxTeks = W - (textX - pad);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, pad, pad, W, H);
    if (adaAtas) {
      const yc = pb + W * 0.1179;
      if (adaLogo) {
        const frac = { sony: .64, nikon: .55, canon: .99 }[br] || 1;
        const lw = logoBox * frac, lh = lw * logo.naturalHeight / logo.naturalWidth;
        ctx.drawImage(logo, pad + (logoBox - lw) / 2, yc - lh / 2, lw, lh);
        const vw = Math.max(1, Math.round(W * 0.00454)), vh = W * 0.1293;
        ctx.fillStyle = "#d5d5d5";
        ctx.fillRect(pad + W * 0.2902, yc - vh / 2, vw, vh);
      }
      const T = kam ? pasText(ctx, kam, 600, W * 0.0585, maxTeks) : 0;
      const S = specs ? pasText(ctx, specs, 400, W * 0.0425, maxTeks) : 0;
      const gap = W * 0.010;
      const row1H = (kam ? 1.22 * T : 0) + (kam && specs ? gap : 0) + (specs ? 1.35 * S : 0);
      let top = yc - row1H / 2;
      if (kam) {
        const lh = 1.22 * T, base = garisDasar(ctx, 600, T, lh, top);
        setFont(ctx, 600, T);
        ctx.fillStyle = "#111";
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(kam, textX, base);
        top += lh + (specs ? gap : 0);
      }
      if (specs) {
        const lh = 1.35 * S, base = garisDasar(ctx, 400, S, lh, top);
        setFont(ctx, 400, S);
        ctx.fillStyle = "#1c1c1c";
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(specs, textX, base);
      }
      const hlH = Math.max(1, Math.round(W * 0.00227));
      ctx.fillStyle = "#e4e4e4";
      ctx.fillRect(pad, pb + W * 0.2313, W, hlH);
    }
    if (adaBawah) {
      const lineTop = adaAtas ? pb + W * 0.2673 : pb + W * 0.0544, gap = W * 0.02;
      let S2 = W * 0.0395, SK = W * 0.0413;
      setFont(ctx, 400, S2);
      const dw = tgl ? ctx.measureText(tgl).width : 0;
      setFont(ctx, 600, SK);
      const cw = kode ? ctx.measureText(kode).width : 0;
      const total = dw + cw + (tgl && kode ? gap : 0);
      if (total > W) { const f2 = W / total; S2 *= f2; SK *= f2; }
      const lh = 1.35 * S2;
      if (tgl) {
        const base = garisDasar(ctx, 400, S2, lh, lineTop);
        setFont(ctx, 400, S2);
        ctx.fillStyle = "#666";
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(tgl, pad, base);
      }
      if (kode) {
        const base = garisDasar(ctx, 600, SK, lh, lineTop);
        setFont(ctx, 600, SK);
        ctx.fillStyle = "#111";
        ctx.textAlign = "right";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(kode, pad + W, base);
      }
    }
  }
  async function buatFoto(f, pakaiFrame, signal) {
    const blob = await ambilBlob(f, signal);
    if (!pakaiFrame) return blob;
    if (signal && signal.aborted) throw abortError();
    const img = await dekode(blob);
    const br = G.BRAND(f.kamera || "");
    const logo = br && LOGO_SRC[br] ? await muatLogo(br) : null;
    await siapFont();
    if (signal && signal.aborted) throw abortError();
    const W = img.naturalWidth, H = img.naturalHeight, e = f.exif || {};
    const adaAtas = !!((f.kamera || "") || [e.fl, e.ap, e.ss, e.iso].some(Boolean));
    const adaBawah = !!(G.tglID(f.tanggal) || f.kode);
    const pad = Math.round(W * 0.0454);
    const infoH = Math.round(W * (adaAtas ? 0.3633 : adaBawah ? 0.15035 : 0));
    const c = document.createElement("canvas");
    c.width = W + 2 * pad;
    c.height = pad + H + infoH;
    const ctx = c.getContext("2d");
    if (!ctx) throw new Error("Canvas tidak didukung peramban ini.");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    gambarFrame(ctx, img, f, pad, logo);
    return new Promise((resolve, reject) => {
      c.toBlob(b => b ? resolve(b) : reject(new Error("Gagal membuat JPG frame.")), "image/jpeg", 0.92);
    });
  }

  /* ---------- Unduh satu foto ---------- */
  async function single(f, pakaiFrame, opts) {
    if (G.isBusy() || !f) return { ok: false };
    const notify = !opts || opts.notify !== false;
    let nama;
    try { nama = namaFile(f, pakaiFrame); } catch (err) {
      if (notify) G.toast(`Gagal mengunduh: ${pesanError(err)}`, { error: true });
      return { ok: false, error: pesanError(err) };
    }
    G.setBusy(true);
    showTask(`Menyiapkan ${nama}…`, { indeterminate: true });
    try {
      const blob = await buatFoto(f, pakaiFrame);
      hideTask();
      simpanBlob(blob, nama);
      const msg = `${nama} diunduh.`;
      if (notify) G.toast(msg);
      return { ok: true, message: msg };
    } catch (err) {
      hideTask();
      const msg = `Gagal mengunduh ${nama}: ${pesanError(err)}`;
      if (notify) G.toast(msg, { error: true });
      return { ok: false, error: msg };
    } finally {
      G.setBusy(false);
      G.layoutOverlays();
    }
  }

  /* ---------- Unduh banyak foto sebagai ZIP ---------- */
  async function zipUnduh(opts) {
    if (G.isBusy()) return { ok: false };
    const daftar = (opts.fotos || []).filter(f => f && G.kodeValid(f.kode));
    if (!daftar.length) return { ok: false };
    const notify = opts.notify !== false;
    const pakaiFrame = !!opts.withFrame;
    const zipName = opts.nama || namaZip(opts.album);
    const total = daftar.length;

    const myJob = {
      cancelled: false,
      controller: null,
      cancel() {
        this.cancelled = true;
        if (this.controller) this.controller.abort();
      }
    };
    job = myJob;
    G.setBusy(true);
    const gagal = [];
    let selesai = 0;
    let zblob = null;

    showTask(`Menyiapkan ${total} foto…`, { value: 0, cancellable: true });
    try {
      updateTask("Memuat pustaka ZIP…", 0);
      const JSZip = await loadJSZip();
      if (myJob.cancelled) throw abortError();
      const zip = new JSZip();
      for (let i = 0; i < total; i++) {
        if (myJob.cancelled) throw abortError();
        const f = daftar[i];
        updateTask(`Memproses ${i + 1} dari ${total} · ${f.kode}`, Math.round((i / total) * 90));
        await G.tidur(0);
        if (myJob.cancelled) throw abortError();
        try {
          const ctrl = new AbortController();
          myJob.controller = ctrl;
          const blob = await buatFoto(f, pakaiFrame, ctrl.signal);
          myJob.controller = null;
          zip.file(namaFile(f, pakaiFrame), blob);
          selesai++;
        } catch (err) {
          myJob.controller = null;
          if (myJob.cancelled || isAbort(err)) throw abortError();
          gagal.push({ kode: f.kode, alasan: pesanError(err) });
        }
      }
      if (selesai === 0) {
        hideTask();
        const msg = `Gagal: tidak ada foto yang berhasil diproses. ${gagal.map(g => `${g.kode} (${g.alasan})`).join("; ")}`;
        if (notify) G.toast(msg, { error: true });
        return { ok: false, error: msg };
      }
      updateTask(`Membuat ZIP (${selesai} foto)…`, 91);
      await G.tidur(20);
      if (myJob.cancelled) throw abortError();
      zblob = await zip.generateAsync({ type: "blob", compression: "STORE" }, meta => {
        if (myJob.cancelled) return;
        const p = meta && typeof meta.percent === "number" ? meta.percent : 100;
        updateTask(`Membuat ZIP (${selesai} foto)…`, 91 + (p / 100) * 8);
      });
      if (myJob.cancelled) throw abortError();
      updateTask(`Menyimpan ${zipName}…`, 100);
      simpanBlob(zblob, zipName);
      hideTask();
      if (gagal.length) {
        const msg = `${selesai} foto berhasil diunduh (${zipName}). ${gagal.length} gagal: ${gagal.map(g => `${g.kode} (${g.alasan})`).join("; ")}`;
        if (notify) G.toast(msg, { error: true });
        return { ok: true, partial: true, message: msg, failed: gagal, count: selesai };
      }
      const msg = `Selesai: ${zipName} (${selesai} foto) diunduh.`;
      if (notify) G.toast(msg);
      return { ok: true, message: msg, count: selesai };
    } catch (err) {
      hideTask();
      if (myJob.cancelled || isAbort(err)) {
        const msg = "Unduhan dibatalkan.";
        if (notify) G.toast(msg);
        return { ok: false, cancelled: true, message: msg };
      }
      const msg = `Gagal membuat ZIP: ${pesanError(err)}`;
      if (notify) G.toast(msg, { error: true });
      return { ok: false, error: msg };
    } finally {
      if (myJob.controller) { try { myJob.controller.abort(); } catch (_) {} }
      job = null;
      G.setBusy(false);
      G.layoutOverlays();
    }
  }

  G.download = {
    single,
    zip: zipUnduh,
    buatFoto,
    namaFile,
    namaZip,
    loadJSZip,
    pesanError,
    ambilBlob
  };
})(window.Galeri = window.Galeri || {});

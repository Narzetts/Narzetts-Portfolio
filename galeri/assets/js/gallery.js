/* Halaman utama, lembar album, grid justified, pencarian, dan mode pilih. */
(function (G) {
  "use strict";

  const $ = G.$;
  const MAX_ZIP = 50;
  const page = $("#page");
  const sheet = $("#sheet");
  const sheetScroll = $("#sheetScroll");

  const albumsEl = $("#albums");
  const cari = $("#cari");
  const cariClear = $("#cariClear");
  const kosong = $("#kosong");
  const albumResult = $("#albumResult");

  const sheetClose = $("#sheetClose");
  const sheetCrumb = $("#sheetCrumb");
  const sheetCount = $("#sheetCount");
  const sheetDate = $("#sheetDate");
  const sheetTitle = $("#sheetTitle");
  const sheetDesc = $("#sheetDesc");
  const sheetStats = $("#sheetStats");
  const tabsEl = $("#tabs");
  const albumZipBtn = $("#albumZipBtn");
  const albumZipMenu = $("#albumZipMenu");
  const albumZipWrap = $("#albumZipWrap");
  const pilihBtn = $("#pilihBtn");
  const pilihSemua = $("#pilihSemua");
  const batalBtn = $("#batalBtn");
  const cariAlbum = $("#cariAlbum");
  const cariAlbumClear = $("#cariAlbumClear");
  const resultInfo = $("#resultInfo");
  const groupsEl = $("#groups");
  const selBar = $("#selBar");
  const selCount = $("#selCount");
  const selUnduh = $("#selUnduh");
  const selMsg = $("#selMsg");

  const view = {
    album: null,
    filter: "semua",
    query: "",
    list: [],
    selecting: false,
    selected: new Set(),
    opener: null
  };

  /* ---------- Efek 3D mengikuti pointer ---------- */
  const TILT_ALBUM = { rx: 9, ry: 12 };
  const TILT_FOTO = { rx: 7, ry: 10 };
  let albumTilt = null, albumRect = null;
  let itemTilt = null, itemRect = null;

  function bolehTilt(e) {
    return e.pointerType === "mouse" && !G.reducedMotion();
  }
  function pasangTilt(el, e, rect, sudut) {
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    el.style.setProperty("--rx", ((0.5 - py) * sudut.rx).toFixed(2) + "deg");
    el.style.setProperty("--ry", ((px - 0.5) * sudut.ry).toFixed(2) + "deg");
    el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
    el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    el.classList.add("is-tilting");
  }
  function lepasTilt(el) {
    if (!el) return;
    el.classList.remove("is-tilting");
    el.style.removeProperty("--rx");
    el.style.removeProperty("--ry");
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
  }
  function lepasTiltAlbum() {
    lepasTilt(albumTilt);
    albumTilt = null;
    albumRect = null;
  }
  function lepasTiltItem() {
    lepasTilt(itemTilt);
    itemTilt = null;
    itemRect = null;
  }
  function ikutiTiltAlbum(e) {
    if (!bolehTilt(e)) { lepasTiltAlbum(); return; }
    const el = e.target.closest ? e.target.closest(".album") : null;
    if (!el || !albumsEl.contains(el)) { lepasTiltAlbum(); return; }
    if (el !== albumTilt) {
      lepasTiltAlbum();
      albumTilt = el;
      albumRect = el.getBoundingClientRect();
    }
    pasangTilt(el, e, albumRect, TILT_ALBUM);
  }
  function ikutiTiltItem(e) {
    if (!bolehTilt(e)) { lepasTiltItem(); return; }
    const el = e.target.closest ? e.target.closest(".item") : null;
    if (!el || !groupsEl.contains(el)) { lepasTiltItem(); return; }
    if (el !== itemTilt) {
      lepasTiltItem();
      itemTilt = el;
      itemRect = el.getBoundingClientRect();
    }
    pasangTilt(el, e, itemRect, TILT_FOTO);
  }

  /* ---------- Halaman utama ---------- */
  function initHome() {
    renderAlbums();
    filterAlbums();

    albumsEl.addEventListener("click", e => {
      const btn = e.target.closest(".album__open");
      if (!btn) return;
      const a = G.albums[+btn.dataset.i];
      if (a) openAlbum(a, btn);
    });
    albumsEl.addEventListener("pointermove", ikutiTiltAlbum);
    albumsEl.addEventListener("pointerleave", lepasTiltAlbum);
    albumsEl.addEventListener("pointercancel", lepasTiltAlbum);
    groupsEl.addEventListener("pointermove", ikutiTiltItem);
    groupsEl.addEventListener("pointerleave", lepasTiltItem);
    groupsEl.addEventListener("pointercancel", lepasTiltItem);
    cari.addEventListener("input", filterAlbums);
    cariClear.addEventListener("click", () => {
      cari.value = "";
      filterAlbums();
      cari.focus();
    });
    $("#resetCari").addEventListener("click", () => {
      cari.value = "";
      filterAlbums();
      cari.focus();
    });
  }

  function renderAlbums() {
    albumsEl.innerHTML = G.albums.map((a, i) => {
      const cover = G.sampulAlbum(a);
      const ind = a.foto.filter(f => f.jenis === "individu").length;
      const klp = a.foto.filter(f => f.jenis === "kelompok").length;
      const img = cover
        ? `<img src="${G.thumbUrl(cover.kode)}" alt="" width="${cover.w}" height="${cover.h}" loading="lazy" decoding="async">`
        : "";
      return `<article class="album" data-i="${i}">
        <div class="album__cover">${img}<span class="album__badge">${a.foto.length} foto</span></div>
        <div class="album__body">
          <p class="album__date">${G.esc(G.tglID(a.tanggal))}</p>
          <h3 class="album__title"><button class="album__open" type="button" data-i="${i}" aria-describedby="adesc-${i}">${G.esc(a.kegiatan)}</button></h3>
          <p class="album__desc" id="adesc-${i}">${G.esc(a.deskripsi)}</p>
          <p class="album__meta"><span>${ind} individu · ${klp} kelompok</span><span class="album__arrow" aria-hidden="true"><svg focusable="false" viewBox="0 0 24 24" width="16" height="16"><path d="M5 12h13m0 0l-5-5m5 5l-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span></p>
        </div>
      </article>`;
    }).join("");
  }

  function filterAlbums() {
    lepasTiltAlbum();
    const raw = cari.value;
    const q = raw.trim().toLowerCase();
    cariClear.hidden = !raw;
    let shown = 0;
    G.$$(".album", albumsEl).forEach((el, i) => {
      const a = G.albums[i];
      const cocok = !q || G.judul(a).toLowerCase().includes(q);
      el.hidden = !cocok;
      if (cocok) shown++;
    });
    kosong.hidden = shown > 0;
    albumResult.textContent = q
      ? `Menampilkan ${shown} dari ${G.albums.length} album`
      : `${G.albums.length} album · ${G.stats.foto} foto`;
  }

  /* ---------- Lembar album ---------- */
  function openAlbum(album, opener) {
    if (!album || G.isBusy()) return;
    lepasTiltAlbum();
    view.album = album;
    view.filter = "semua";
    view.query = "";
    view.selecting = false;
    view.selected.clear();
    view.opener = opener || null;

    sheetDate.textContent = G.tglID(album.tanggal);
    sheetTitle.textContent = album.kegiatan;
    sheetDesc.textContent = album.deskripsi || "";
    sheetCrumb.textContent = `${G.tglID(album.tanggal)} — ${album.kegiatan}`;
    sheetCount.textContent = `${album.foto.length} foto`;
    const ind = album.foto.filter(f => f.jenis === "individu").length;
    const klp = album.foto.filter(f => f.jenis === "kelompok").length;
    sheetStats.innerHTML = `<li>${album.foto.length} foto</li><li>${ind} individu</li><li>${klp} kelompok</li>`;

    cariAlbum.value = "";
    cariAlbumClear.hidden = true;
    resetSelectionUI();
    closeAlbumMenu(false);

    renderTabs();
    renderGrid();
    sheetScroll.scrollTop = 0;

    page.inert = true;
    sheet.inert = false;
    document.documentElement.classList.add("galeri-locked");
    sheet.classList.add("is-open");
    syncBusyUI(G.isBusy());
    G.layoutOverlays();
    setTimeout(() => {
      if (sheet.classList.contains("is-open") && !G.isBusy()) sheetClose.focus();
    }, 60);
    scheduleLayout();
  }

  function closeAlbum() {
    if (!view.album || G.isBusy()) return;
    closeAlbumMenu(false);
    lepasTiltItem();
    if (view.selecting) resetSelectionUI();
    sheet.classList.remove("is-open");
    sheet.inert = true;
    page.inert = false;
    document.documentElement.classList.remove("galeri-locked");
    const opener = view.opener;
    view.album = null;
    view.list = [];
    G.hideToast();
    G.layoutOverlays();
    setTimeout(() => {
      if (opener && document.contains(opener) && typeof opener.focus === "function") {
        opener.focus({ preventScroll: true });
      }
    }, 40);
  }

  function resetSelectionUI() {
    view.selecting = false;
    view.selected.clear();
    sheet.classList.remove("selecting");
    groupsEl.classList.remove("selecting");
    pilihBtn.hidden = false;
    pilihSemua.hidden = true;
    batalBtn.hidden = true;
    selBar.hidden = true;
    setSelMsg("");
    segarkanPilih();
    G.layoutOverlays();
  }

  function renderTabs() {
    const a = view.album;
    if (!a) return;
    const counts = {
      semua: a.foto.length,
      individu: a.foto.filter(f => f.jenis === "individu").length,
      kelompok: a.foto.filter(f => f.jenis === "kelompok").length
    };
    const labels = { semua: "Semua", individu: "Individu", kelompok: "Kelompok" };
    tabsEl.innerHTML = ["semua", "individu", "kelompok"].map(t =>
      `<button type="button" data-t="${t}" aria-pressed="${t === view.filter}">${labels[t]} <span class="count">${counts[t]}</span></button>`
    ).join("");
  }

  function computeList() {
    const a = view.album;
    if (!a) return [];
    const tokens = view.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return a.foto.filter(f => {
      if (view.filter !== "semua" && f.jenis !== view.filter) return false;
      if (!tokens.length) return true;
      const e = f.exif || {};
      const hay = `${f.kode} ${f.ket} ${f.kamera} ${f.jenis} ${[e.fl, e.ap, e.ss, e.iso].filter(Boolean).join(" ")}`.toLowerCase();
      return tokens.every(t => hay.includes(t));
    });
  }

  function renderGrid() {
    const album = view.album;
    if (!album) return;
    lepasTiltItem();
    view.list = computeList();
    const list = view.list;
    const q = view.query.trim();
    const qActive = q.length > 0;
    const groups = ["individu", "kelompok"].filter(j => view.filter === "semua" || view.filter === j);
    let html = "";

    if (!list.length) {
      const msg = qActive
        ? "Tidak ada foto yang cocok dengan pencarian di album ini."
        : (view.filter === "individu" ? "Belum ada foto individu untuk kegiatan ini." : "Belum ada foto kelompok untuk kegiatan ini.");
      html = `<div class="album-empty"><p>${msg}</p>${qActive ? `<button class="btn btn--line" type="button" data-act="reset-cari-album">Hapus pencarian</button>` : ""}${!qActive && view.filter !== "semua" ? `<button class="btn btn--line" type="button" data-act="tab-semua">Tampilkan semua foto</button>` : ""}</div>`;
    } else {
      const indexed = list.map((f, i) => ({ f, i }));
      groups.forEach(j => {
        const items = indexed.filter(x => x.f.jenis === j);
        const allJenis = album.foto.filter(f => f.jenis === j).length;
        const label = j === "individu" ? "Foto individu" : "Foto kelompok";
        html += `<section class="group" aria-labelledby="grp-${j}"><h3 class="grouphead" id="grp-${j}">${label} <span class="gcount">${items.length}${qActive ? ` / ${allJenis}` : ""}</span></h3>`;
        if (items.length) {
          html += `<div class="grid" data-jenis="${j}">` + items.map(({ f, i }) => {
            const pressed = view.selecting ? ` aria-pressed="${view.selected.has(f.kode) ? "true" : "false"}"` : "";
            return `<button class="item fr" type="button" data-i="${i}"${pressed}>
              <span class="ph" style="aspect-ratio:${f.w}/${f.h}"><img src="${G.thumbUrl(f.kode)}" alt="${G.esc(f.ket)}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async"></span>
              <span class="chk" aria-hidden="true"></span>
              ${G.frameInfo(f)}
            </button>`;
          }).join("") + `</div>`;
        } else {
          html += `<p class="groupnote">Belum ada foto ${j} untuk kegiatan ini.</p>`;
        }
        html += `</section>`;
      });
    }
    groupsEl.innerHTML = html;

    if (qActive || view.filter !== "semua") resultInfo.textContent = `Menampilkan ${list.length} dari ${album.foto.length} foto`;
    else resultInfo.textContent = `${album.foto.length} foto`;

    doLayoutGrid();
  }

  /* ---------- Grid justified ---------- */
  function doLayoutGrid() {
    const grids = G.$$(".grid", groupsEl);
    for (const g of grids) {
      const items = Array.from(g.children);
      const W = g.clientWidth;
      if (!W || !items.length) continue;
      const cs = getComputedStyle(g);
      const gap = parseFloat(cs.columnGap || cs.gap) || 0;
      const is = getComputedStyle(items[0]);
      const extra = (parseFloat(is.paddingLeft) || 0) + (parseFloat(is.paddingRight) || 0) +
        (parseFloat(is.borderLeftWidth) || 0) + (parseFloat(is.borderRightWidth) || 0);
      const target = Math.max(170, Math.min(240, W / 2));
      const minW = Math.min(100, W * 0.33);
      const tinggi = (n, sumR) => (W - (n - 1) * gap - n * extra) / sumR;
      const rows = [];
      let row = [], sum = 0;
      for (const b of items) {
        const f = view.list[+b.dataset.i];
        const r = f ? f.w / f.h : 1.5;
        b._r = r;
        if (row.length) {
          const hNow = tinggi(row.length, sum);
          const hNext = tinggi(row.length + 1, sum + r);
          if (hNext <= target && hNow <= target * 2.2) {
            let minNext = hNext * r + extra;
            for (const x of row) minNext = Math.min(minNext, hNext * x._r + extra);
            if (minNext < minW) {
              rows.push({ row, h: hNow, fill: false });
              row = []; sum = 0;
            }
          }
        }
        row.push(b);
        sum += r;
        const h = tinggi(row.length, sum);
        if (h <= target) {
          rows.push({ row, h, fill: true });
          row = []; sum = 0;
        }
      }
      if (row.length) {
        const hFill = tinggi(row.length, sum);
        const fill = hFill <= target * 1.6;
        rows.push({ row, h: fill ? hFill : target, fill });
      }
      for (const { row: rlist, h, fill } of rows) {
        let used = 0;
        rlist.forEach((b, k) => {
          let w = h * b._r + extra;
          if (fill && k === rlist.length - 1) w = W - used - (rlist.length - 1) * gap - 0.05;
          used += w;
          b.style.width = Math.max(1, w).toFixed(3) + "px";
        });
      }
    }
  }
  let layoutRaf = 0;
  function scheduleLayout() {
    cancelAnimationFrame(layoutRaf);
    layoutRaf = requestAnimationFrame(doLayoutGrid);
  }
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(scheduleLayout).observe(groupsEl);
  }

  /* ---------- Pilih foto ---------- */
  function perbaruiBar() {
    if (!selCount || !selUnduh) return;
    selCount.textContent = `${view.selected.size} foto dipilih`;
    const busy = G.isBusy();
    selUnduh.disabled = busy || view.selected.size === 0;
    selUnduh.textContent = busy ? "Memproses…" : "Unduh";
  }
  function setSelMsg(t, err) {
    selMsg.textContent = t || "";
    selMsg.classList.toggle("is-err", !!err);
    selMsg.setAttribute("role", err ? "alert" : "status");
    selMsg.scrollTop = 0;
    G.layoutOverlays();
  }
  function segarkanPilih() {
    G.$$(".item", groupsEl).forEach(b => {
      const f = view.list[+b.dataset.i];
      if (!f) return;
      if (view.selecting) b.setAttribute("aria-pressed", view.selected.has(f.kode) ? "true" : "false");
      else b.removeAttribute("aria-pressed");
    });
    perbaruiBar();
  }
  function mulaiPilih() {
    if (G.isBusy() || !view.album) return;
    closeAlbumMenu(false);
    view.selecting = true;
    view.selected.clear();
    sheet.classList.add("selecting");
    groupsEl.classList.add("selecting");
    pilihBtn.hidden = true;
    pilihSemua.hidden = false;
    batalBtn.hidden = false;
    selBar.hidden = false;
    setSelMsg("");
    segarkanPilih();
    G.layoutOverlays();
    pilihSemua.focus();
  }
  function batalPilih() {
    if (G.isBusy()) return;
    resetSelectionUI();
    pilihBtn.focus();
  }
  function toggleSelect(f, btn) {
    if (!f || G.isBusy()) return;
    if (view.selected.has(f.kode)) view.selected.delete(f.kode);
    else if (view.selected.size >= MAX_ZIP) {
      setSelMsg(`Maksimal ${MAX_ZIP} foto per ZIP. Batalkan centang lain dulu.`, true);
      return;
    } else view.selected.add(f.kode);
    btn.setAttribute("aria-pressed", view.selected.has(f.kode) ? "true" : "false");
    setSelMsg("");
    perbaruiBar();
  }

  pilihBtn.addEventListener("click", mulaiPilih);
  batalBtn.addEventListener("click", batalPilih);
  pilihSemua.addEventListener("click", () => {
    if (G.isBusy() || !view.selecting) return;
    const belum = view.list.filter(f => !view.selected.has(f.kode));
    const sisa = Math.max(0, MAX_ZIP - view.selected.size);
    const tambah = Math.min(sisa, belum.length);
    for (let i = 0; i < tambah; i++) view.selected.add(belum[i].kode);
    segarkanPilih();
    if (!belum.length) setSelMsg("Semua foto pada filter ini sudah dipilih.");
    else if (sisa === 0) setSelMsg(`Maksimal ${MAX_ZIP} foto per ZIP. Batalkan centang lain dulu.`, true);
    else if (tambah < belum.length) setSelMsg(`Maksimal ${MAX_ZIP} foto per ZIP — ${view.selected.size} dari ${view.list.length} foto pada filter ini dipilih.`);
    else setSelMsg("");
  });
  G.$$('input[name="selFrame"]').forEach(r => r.addEventListener("change", () => {
    if (view.selecting && !G.isBusy()) setSelMsg("");
  }));

  selUnduh.addEventListener("click", async () => {
    if (G.isBusy() || !view.selecting || !view.album) return;
    const album = view.album;
    const foto = album.foto.filter(f => view.selected.has(f.kode));
    if (!foto.length) return;
    if (foto.length > MAX_ZIP) { setSelMsg(`Maksimal ${MAX_ZIP} foto per ZIP.`, true); return; }
    const checked = document.querySelector('input[name="selFrame"]:checked');
    const pakaiFrame = (checked ? checked.value : "frame") === "frame";
    let res;
    if (foto.length === 1) {
      setSelMsg(`Memproses ${foto[0].kode}…`);
      res = await G.download.single(foto[0], pakaiFrame, { notify: false });
      if (view.album !== album) return;
      if (res && res.ok) setSelMsg(`Selesai: ${res.message}`);
      else setSelMsg((res && res.error) || "Gagal mengunduh foto.", true);
    } else {
      const nama = G.download.namaZip(album);
      res = await G.download.zip({ fotos: foto, album, withFrame: pakaiFrame, nama, notify: false });
      if (view.album !== album) return;
      if (res && res.ok) {
        if (res.partial) setSelMsg(res.message, true);
        else setSelMsg(`Selesai: ${nama} (${res.count} foto) diunduh.`);
      } else if (res && res.cancelled) setSelMsg("Unduhan dibatalkan.");
      else setSelMsg((res && res.error) || "Gagal membuat ZIP.", true);
    }
    if (view.selecting && !selUnduh.disabled) selUnduh.focus();
  });

  /* ---------- Menu unduh album ---------- */
  function openAlbumMenu(i) {
    if (G.isBusy()) return;
    albumZipMenu.hidden = false;
    albumZipBtn.setAttribute("aria-expanded", "true");
    const items = Array.from(albumZipMenu.querySelectorAll('[role="menuitem"]'));
    (items[i] || items[0]).focus();
  }
  function closeAlbumMenu(focus) {
    if (albumZipMenu.hidden) return;
    albumZipMenu.hidden = true;
    albumZipBtn.setAttribute("aria-expanded", "false");
    if (focus !== false) albumZipBtn.focus();
  }
  albumZipBtn.addEventListener("click", () => {
    if (G.isBusy()) return;
    if (albumZipMenu.hidden) openAlbumMenu(0); else closeAlbumMenu(true);
  });
  albumZipBtn.addEventListener("keydown", e => {
    if (G.isBusy()) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openAlbumMenu(e.key === "ArrowDown" ? 0 : 1);
    }
  });
  albumZipMenu.addEventListener("click", async e => {
    const b = e.target.closest('[role="menuitem"]');
    if (!b) return;
    closeAlbumMenu(false);
    const album = view.album;
    if (!album || G.isBusy()) return;
    const pakaiFrame = b.dataset.fr === "1";
    await G.download.zip({ fotos: album.foto.slice(), album, withFrame: pakaiFrame });
    if (view.album === album && sheet.classList.contains("is-open") && !G.isBusy()) albumZipBtn.focus();
  });
  albumZipMenu.addEventListener("keydown", e => {
    const items = Array.from(albumZipMenu.querySelectorAll('[role="menuitem"]'));
    const k = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(k + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(k - 1 + items.length) % items.length].focus(); }
    else if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
    else if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeAlbumMenu(true); }
    else if (e.key === "Tab") { e.preventDefault(); closeAlbumMenu(true); }
  });
  document.addEventListener("pointerdown", e => {
    if (!albumZipMenu.hidden && !albumZipWrap.contains(e.target)) closeAlbumMenu(false);
  });

  /* ---------- Toolbar & pencarian album ---------- */
  tabsEl.addEventListener("click", e => {
    const t = e.target.closest("button[data-t]");
    if (!t || G.isBusy()) return;
    const f = t.dataset.t;
    if (view.filter === f) { t.focus(); return; }
    view.filter = f;
    renderTabs();
    renderGrid();
    const next = tabsEl.querySelector(`[data-t="${f}"]`);
    if (next) next.focus();
  });

  function onAlbumSearch() {
    view.query = cariAlbum.value;
    cariAlbumClear.hidden = !cariAlbum.value;
    renderGrid();
  }
  cariAlbum.addEventListener("input", onAlbumSearch);
  cariAlbumClear.addEventListener("click", () => {
    cariAlbum.value = "";
    onAlbumSearch();
    cariAlbum.focus();
  });

  groupsEl.addEventListener("click", e => {
    const act = e.target.closest("[data-act]");
    if (act) {
      if (act.dataset.act === "reset-cari-album") {
        cariAlbum.value = "";
        onAlbumSearch();
        cariAlbum.focus();
      } else if (act.dataset.act === "tab-semua") {
        view.filter = "semua";
        renderTabs();
        renderGrid();
        const next = tabsEl.querySelector('[data-t="semua"]');
        if (next) next.focus();
      }
      return;
    }
    const b = e.target.closest(".item");
    if (!b || G.isBusy()) return;
    const i = +b.dataset.i;
    if (view.selecting) { toggleSelect(view.list[i], b); return; }
    G.lightbox.open(view.list, i);
  });

  function lightboxClosed(finalIdx) {
    if (!view.album) return;
    const item = groupsEl.querySelector(`.item[data-i="${finalIdx}"]`);
    if (item) {
      item.scrollIntoView({ block: "nearest" });
      item.focus({ preventScroll: true });
    } else {
      cariAlbum.focus({ preventScroll: true });
    }
  }

  sheetClose.addEventListener("click", closeAlbum);

  /* ---------- Status sibuk ---------- */
  function syncBusyUI(busy) {
    if (!view.album) return;
    sheetClose.disabled = busy;
    G.$$("button", tabsEl).forEach(t => { t.disabled = busy; });
    cariAlbum.disabled = busy;
    cariAlbumClear.disabled = busy;
    albumZipBtn.disabled = busy;
    pilihBtn.disabled = busy;
    pilihSemua.disabled = busy;
    batalBtn.disabled = busy;
    G.$$('input[name="selFrame"]').forEach(i => { i.disabled = busy; });
    perbaruiBar();
    const label = albumZipBtn.querySelector("span");
    if (label) label.textContent = busy ? "Memproses…" : "Unduh album";
    if (busy) closeAlbumMenu(false);
  }
  G.onBusy(syncBusyUI);

  /* ---------- Papan ketik ---------- */
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented) return;
    if (G.lightbox && G.lightbox.isOpen()) return;
    if (!sheet.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      if (!albumZipMenu.hidden) { e.preventDefault(); closeAlbumMenu(true); return; }
      if (G.isBusy()) return;
      if (view.selecting) { e.preventDefault(); batalPilih(); return; }
      if (document.activeElement === cariAlbum && cariAlbum.value) {
        e.preventDefault();
        cariAlbum.value = "";
        onAlbumSearch();
        return;
      }
      e.preventDefault();
      closeAlbum();
    }
  });

  G.gallery = { openAlbum, closeAlbum, lightboxClosed, view };

  initHome();
})(window.Galeri = window.Galeri || {});

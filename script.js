/* =========================================================
   Thiệp cưới Ngọc Ánh & Đại Nghĩa — script.js
   ========================================================= */
(function () {
  "use strict";

  const CFG = window.WEDDING_CONFIG || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } }
  };

  /* ---------- Toast ---------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  /* ---------- Nhạc nền (thử lần lượt các nguồn) ---------- */
  const audio = $("#bgm");
  const musicBtn = $("#musicBtn");
  const sources = [].concat(CFG.music || []).filter(Boolean);
  let srcIdx = 0;
  if (sources.length) audio.src = sources[0];
  else musicBtn.classList.add("hidden");
  audio.addEventListener("error", () => {
    srcIdx++;
    if (srcIdx < sources.length) {
      audio.src = sources[srcIdx];
      if (wantMusic) playMusic();
    } else musicBtn.classList.add("hidden");
  });

  let wantMusic = false;
  function fadeVolume(to, ms = 1800) {
    const from = audio.volume, start = performance.now();
    return new Promise((res) => {
      (function step(t) {
        const k = Math.min(1, (t - start) / ms);
        audio.volume = from + (to - from) * k;
        k < 1 ? requestAnimationFrame(step) : res();
      })(start);
    });
  }
  async function playMusic() {
    wantMusic = true;
    try {
      audio.volume = 0;
      await audio.play();
      musicBtn.classList.add("playing");
      fadeVolume(0.55);
    } catch (e) { /* trình duyệt chặn tự phát hoặc nguồn lỗi */ }
  }
  musicBtn.addEventListener("click", async () => {
    if (audio.paused) playMusic();
    else { wantMusic = false; await fadeVolume(0, 600); audio.pause(); musicBtn.classList.remove("playing"); }
  });

  /* ---------- Mở thiệp ---------- */
  const cover = $("#cover");
  $("#openBtn").addEventListener("click", () => {
    cover.classList.add("opened");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    playMusic();
    setTimeout(() => {
      document.body.classList.add("ready");
      startPetals();
      observeReveals();
    }, 450);
    setTimeout(() => cover.remove(), 1600);
  });

  /* ---------- Cánh hoa rơi (ít, chậm) ---------- */
  function startPetals() {
    if (reduceMotion) return;
    const box = $("#petals");
    const count = window.innerWidth < 600 ? 8 : 12;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const size = 9 + Math.random() * 8;
      p.style.left = Math.random() * 100 + "vw";
      p.style.width = size + "px";
      p.style.height = size * 1.25 + "px";
      p.style.animationDuration = 16 + Math.random() * 12 + "s";
      p.style.animationDelay = Math.random() * 14 + "s";
      p.style.setProperty("--drift", (Math.random() * 140 - 50).toFixed(0) + "px");
      box.appendChild(p);
    }
  }

  /* ---------- Hiệu ứng cuộn 2 chiều ----------
     Phần tử ra khỏi màn hình thì ẩn lại; khi quay lại sẽ hiện dần
     từ đúng hướng người xem đang cuộn (dưới lên hoặc trên xuống). */
  function observeReveals() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const el = en.target;
        if (en.isIntersecting) {
          el.classList.add("in");
        } else {
          el.dataset.from = en.boundingClientRect.top < 0 ? "top" : "bottom";
          el.classList.remove("in");
        }
      });
    }, { threshold: 0.12, rootMargin: "-4% 0px -4% 0px" });
    els.forEach((el) => io.observe(el));
  }
  // nhóm phần tử cạnh nhau xuất hiện so le nhẹ
  $$(".families .family, .arches .arch, .envelopes .envelope").forEach((el, i) => {
    el.style.transitionDelay = (i % 2) * 0.15 + "s";
  });

  /* ---------- Album (10 ảnh) ---------- */
  const PHOTOS = [
    ["photo-01.jpg", "1QH4LpMWZ5tCVVBP3Dzh6aQhEn9xikwk8"],
    ["photo-02.jpg", "1S1MLnDk4vMfc9NWgtmCKIhEZPTafywKa"],
    ["photo-03.jpg", "132nxV5gUayqpVOKJiGdP5nEb_rF3K9KW"],
    ["album-1529.jpg", "1MVsERqv85dEn6HCnGvigG5D9luH0Eapn"],
    ["photo-05.jpg", "1xCHYi2tG7I9Kk5_yuFkzKC4QwC2OPdiX"],
    ["album-1505.jpg", "1sat3Sw9mXUW5zISozi77cj4ZV4Xn2B3L", "landscape"],
    ["photo-07.jpg", "1cCoLEyNhB1VIZTKbPaOfGdxP_uWwYgQA"],
    ["album-1599.jpg", "1dAGhWn5X2qVCQgCx-TWsaQGh8M8jeUqC"],
    ["photo-09.jpg", "1ZvuUM2igMMeJUhuH4XKUbGREf6Ua1Mrw"],
    ["photo-10.jpg", "1-hA34uLGIJdmaFlawaYZCDx8GA9AvDIu", "landscape"]
  ];
  const track = $("#track");
  PHOTOS.forEach(([file, id, kind], i) => {
    const s = document.createElement("div");
    s.className = "slide" + (kind ? " " + kind : "");
    const img = document.createElement("img");
    img.alt = "Ảnh cưới " + (i + 1);
    img.loading = i < 2 ? "eager" : "lazy";
    img.dataset.cdn = "https://lh3.googleusercontent.com/d/" + id + "=w1400";
    img.onerror = function () { window.fb(this); };
    img.onload = function () { if (kind) s.style.backgroundImage = "url('" + this.currentSrc + "')"; };
    img.src = "assets/images/" + file;
    s.appendChild(img);
    track.appendChild(s);
  });
  const slides = $$("#track .slide");
  const dotsBox = $("#dots");
  let cur = 0, autoTimer;
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Ảnh " + (i + 1));
    b.addEventListener("click", () => go(i, true));
    dotsBox.appendChild(b);
  });
  const dots = $$("button", dotsBox);
  function go(i, user) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === cur));
    dots.forEach((d, k) => d.classList.toggle("active", k === cur));
    const nx = slides[(cur + 1) % slides.length].querySelector("img");
    if (nx.loading === "lazy") nx.loading = "eager";
    if (user) restartAuto();
  }
  function restartAuto() {
    clearInterval(autoTimer);
    if (!reduceMotion) autoTimer = setInterval(() => go(cur + 1), 5000);
  }
  $("#prevBtn").addEventListener("click", () => go(cur - 1, true));
  $("#nextBtn").addEventListener("click", () => go(cur + 1, true));
  go(0); restartAuto();

  let sx = null;
  track.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1), true);
    sx = null;
  });

  const lb = $("#lightbox"), lbImg = $("#lightboxImg");
  slides.forEach((s) => s.addEventListener("click", () => {
    const img = s.querySelector("img");
    lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
  }));
  lb.addEventListener("click", () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); });

  /* ---------- Đếm ngược ---------- */
  const target = new Date(CFG.countdownTo || "2026-12-14T00:00:00+07:00").getTime();
  const cdEls = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    cdEls.d.textContent = d; cdEls.h.textContent = h;
    cdEls.m.textContent = m; cdEls.s.textContent = s;
    if (target <= Date.now()) {
      $("#cdNote").textContent = "Ngày vui đã đến — cảm ơn bạn đã chung vui cùng chúng mình!";
      return false;
    }
    return true;
  }
  if (tick()) { const t = setInterval(() => { if (!tick()) clearInterval(t); }, 1000); }

  /* ---------- Lịch tháng 12/2026 ---------- */
  (function buildCalendar() {
    const grid = $("#calGrid");
    const year = 2026, month = 11; // tháng 12 (0-based)
    const marks = { 13: "mark", 14: "mark" };
    ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].forEach((d) => grid.insertAdjacentHTML("beforeend", `<span class="dow">${d}</span>`));
    const first = (new Date(year, month, 1).getDay() + 6) % 7; // thứ 2 = 0
    const days = new Date(year, month + 1, 0).getDate();
    for (let i = 0; i < first; i++) grid.insertAdjacentHTML("beforeend", "<span></span>");
    for (let d = 1; d <= days; d++) grid.insertAdjacentHTML("beforeend", `<span class="d ${marks[d] || ""}"><span>${d}</span></span>`);
  })();

  /* ---------- Thêm vào lịch ----------
     iPhone/iPad: mở file .ics → hiện hộp "Thêm tất cả" của ứng dụng Lịch.
     Android & máy tính: mở màn hình thêm sự kiện của Google Calendar. */
  const EVENTS = [
    { uid: "tiec", title: "Tiệc cưới Ngọc Ánh & Đại Nghĩa", start: "20261213T030000Z", end: "20261213T060000Z", loc: "Tư gia nhà gái, Thôn Đào Lâm, Xã Đại Hoàng, Tỉnh Ninh Bình" },
    { uid: "an-hoi", title: "Lễ Ăn Hỏi Ngọc Ánh & Đại Nghĩa", start: "20261213T073000Z", end: "20261213T093000Z", loc: "Tư gia nhà gái, Thôn Đào Lâm, Xã Đại Hoàng, Tỉnh Ninh Bình" },
    { uid: "thanh-hon", title: "Lễ Thành Hôn Ngọc Ánh & Đại Nghĩa", start: "20261214T020000Z", end: "20261214T040000Z", loc: "Tư gia nhà trai, Thôn Đào Lâm, Xã Đại Hoàng, Tỉnh Ninh Bình" }
  ];
  function buildICS() {
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//NgocAnh-DaiNghia//Wedding//VI", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    EVENTS.forEach((e) => {
      lines.push("BEGIN:VEVENT", "UID:" + e.uid + "@ngocanh-dainghia", "DTSTAMP:20261130T000000Z",
        "DTSTART:" + e.start, "DTEND:" + e.end, "SUMMARY:" + e.title, "LOCATION:" + e.loc.replace(/,/g, "\\,"),
        "BEGIN:VALARM", "TRIGGER:-PT3H", "ACTION:DISPLAY", "DESCRIPTION:" + e.title, "END:VALARM", "END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  }
  const ua = navigator.userAgent;
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  $("#addCalBtn").addEventListener("click", () => {
    if (isIOS) {
      if (location.protocol.startsWith("http")) { location.href = "wedding.ics"; return; }
      const blob = new Blob([buildICS()], { type: "text/calendar;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "dam-cuoi-ngoc-anh-dai-nghia.ics";
      document.body.appendChild(a); a.click(); a.remove();
      return;
    }
    const main = EVENTS[2];
    const p = new URLSearchParams({
      action: "TEMPLATE", text: main.title, dates: main.start + "/" + main.end,
      details: "Tiệc cưới 10:00 · Chủ Nhật 13/12/2026 (tư gia nhà gái)\nLễ Ăn Hỏi 14:30 · Chủ Nhật 13/12/2026 (tư gia nhà gái)\nLễ Thành Hôn 09:00 · Thứ Hai 14/12/2026 (tư gia nhà trai)",
      location: main.loc, ctz: "Asia/Ho_Chi_Minh"
    });
    window.open("https://calendar.google.com/calendar/render?" + p.toString(), "_blank", "noopener");
  });

  /* ---------- Sao chép ---------- */
  async function copyText(v) {
    try { await navigator.clipboard.writeText(v); }
    catch (e) {
      const t = document.createElement("textarea"); t.value = v; document.body.appendChild(t);
      t.select(); document.execCommand("copy"); t.remove();
    }
    toast("Đã sao chép số tài khoản");
  }

  /* ---------- Modal chung ---------- */
  function openModal(m) { m.classList.add("open"); m.setAttribute("aria-hidden", "false"); }
  function closeModal(m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); }
  $$(".modal").forEach((m) => $$("[data-close]", m).forEach((el) => el.addEventListener("click", () => {
    closeModal(m);
    if (m.id === "giftModal") $$(".envelope.opening").forEach((e) => e.classList.remove("opening"));
  })));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    $$(".modal.open").forEach(closeModal);
    $$(".envelope.opening").forEach((x) => x.classList.remove("opening"));
    lb.classList.remove("open");
  });

  /* ---------- Hộp quà: mở phong bì ---------- */
  const giftModal = $("#giftModal");
  let giftAcc = "";
  $$(".envelope").forEach((env) => env.addEventListener("click", () => {
    const g = (CFG.gifts || {})[env.dataset.gift];
    if (!g) return;
    env.classList.add("opening");
    const qs = g.holder ? "?accountName=" + encodeURIComponent(g.holder) : "";
    $("#giftTitle").textContent = g.title;
    $("#giftQr").src = `https://img.vietqr.io/image/${g.bankCode}-${g.account}-compact.png${qs}`;
    $("#giftBank").textContent = g.bank;
    $("#giftAcc").textContent = g.account;
    $("#giftHolder").textContent = g.holder;
    $("#giftHolderRow").style.display = g.holder ? "" : "none";
    $("#giftDl").href = `https://img.vietqr.io/image/${g.bankCode}-${g.account}-print.png${qs}`;
    giftAcc = g.account;
    setTimeout(() => openModal(giftModal), reduceMotion ? 0 : 650);
  }));
  $("#giftCopy").addEventListener("click", () => copyText(giftAcc));
  $("#giftCopy2").addEventListener("click", () => copyText(giftAcc));

  /* ---------- Gửi dữ liệu tới Google Form ---------- */
  function formReady(f) { return f && f.actionUrl && /formResponse/.test(f.actionUrl); }
  async function sendToGoogleForm(actionUrl, fields) {
    const body = new URLSearchParams();
    Object.entries(fields).forEach(([k, v]) => { if (k && k.startsWith("entry.")) body.append(k, v); });
    await fetch(actionUrl, { method: "POST", mode: "no-cors", body });
  }

  /* ---------- Sổ lưu bút ---------- */
  const wishesBox = $("#wishes");
  const wishCount = $("#wishCount");
  let wishes = [];
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  /* Hiện tối đa 5 lời chúc; nhiều hơn thì cuộn chậm liên tục (rê chuột/chạm để dừng) */
  const MAX_VISIBLE = 5;
  function wishCard(w, i, hidden) {
    return `
      <article class="wish" style="animation-delay:${Math.min(i, 8) * 0.08}s"${hidden ? ' aria-hidden="true"' : ""}>
        <q>${esc(w.message)}</q>
        <div class="wish-by"><span class="avatar">${esc((w.name.trim()[0] || "?").toUpperCase())}</span>${esc(w.name)}</div>
      </article>`;
  }
  function renderWishes() {
    wishCount.textContent = wishes.length + " lời chúc";
    wishesBox.classList.remove("marquee");
    wishesBox.style.height = "";
    if (!wishes.length) {
      wishesBox.innerHTML = '<p class="empty">Hãy là người đầu tiên gửi lời chúc tới cô dâu chú rể nhé!</p>';
      return;
    }
    if (wishes.length <= MAX_VISIBLE || reduceMotion) {
      wishesBox.innerHTML = wishes.map((w, i) => wishCard(w, i)).join("");
      return;
    }
    const a = wishes.map((w, i) => wishCard(w, i)).join("");
    const b = wishes.map((w, i) => wishCard(w, i, true)).join("");
    wishesBox.innerHTML = `<div class="wish-track">${a}${b}</div>`;
    wishesBox.classList.add("marquee");
    requestAnimationFrame(() => {
      const track = wishesBox.firstElementChild;
      const cards = [...track.children];
      const visibleH = cards.slice(0, MAX_VISIBLE).reduce((s, c) => s + c.offsetHeight, 0);
      wishesBox.style.height = visibleH + "px";
      track.style.setProperty("--dist", track.scrollHeight / 2 + "px");
      track.style.animationDuration = wishes.length * 4.5 + "s";   // ~4,5 giây mỗi lời chúc
    });
  }
  let rzTimer;
  window.addEventListener("resize", () => { clearTimeout(rzTimer); rzTimer = setTimeout(() => { if (wishes.length > MAX_VISIBLE) renderWishes(); }, 300); });
  // tự tải lại lời chúc mới mỗi 2 phút
  setInterval(() => { if (CFG.wishesCsvUrl && !document.hidden) loadWishes(); }, 120000);
  function parseCSV(text) {
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  async function loadWishes() {
    if (!CFG.wishesCsvUrl) { renderWishes(); return; }
    const before = JSON.stringify(wishes);
    try {
      const res = await fetch(CFG.wishesCsvUrl + (CFG.wishesCsvUrl.includes("?") ? "&" : "?") + "t=" + Date.now());
      const rows = parseCSV(await res.text()).slice(1);
      wishes = rows
        .filter((r) => r.length >= 3 && r[2] && r[2].trim())
        .map((r) => ({ name: (r[1] || "Khách mời").trim(), message: r[2].trim() }))
        .reverse();
    } catch (e) { console.warn("Không tải được lời chúc:", e); }
    if (JSON.stringify(wishes) !== before || !wishesBox.children.length) renderWishes();
  }
  loadWishes();

  const wishForm = $("#wishForm");
  const wishStatus = $("#wishMsgStatus");
  wishForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#wishName").value.trim();
    const message = $("#wishMsg").value.trim();
    if (!name || !message) { wishStatus.textContent = "Bạn nhập giúp tên và lời chúc nhé!"; return; }
    const btn = $("#wishSubmit");
    btn.disabled = true; btn.textContent = "Đang gửi…";
    const f = CFG.wishForm || {};
    try {
      if (formReady(f)) {
        await sendToGoogleForm(f.actionUrl, { [f.nameEntry]: name, [f.messageEntry]: message });
        wishStatus.textContent = "Cảm ơn bạn! Lời chúc đã được gửi tới cô dâu chú rể.";
      } else {
        wishStatus.textContent = "Lời chúc đã hiển thị (chưa cấu hình Google Form trong config.js).";
      }
      wishes.unshift({ name, message });
      renderWishes();
      wishForm.reset();
    } catch (err) {
      wishStatus.textContent = "Gửi chưa được, bạn thử lại giúp mình nhé.";
    } finally {
      btn.disabled = false; btn.textContent = "Gửi lời chúc";
    }
  });

  /* ---------- Xác nhận tham dự (ghi nhớ theo thiết bị) ---------- */
  const RSVP_KEY = "rsvp_ngocanh_dainghia_2026";
  const rsvpModal = $("#rsvpModal");
  const rsvpBtn = $("#rsvpBtn");
  function markRsvpDone() {
    rsvpBtn.disabled = true;
    rsvpBtn.classList.add("done");
    rsvpBtn.innerHTML = '<svg><use href="#i-check"/></svg>Đã xác nhận tham dự';
  }
  if (store.get(RSVP_KEY)) markRsvpDone();
  rsvpBtn.addEventListener("click", () => {
    if (store.get(RSVP_KEY)) return markRsvpDone();
    openModal(rsvpModal);
    setTimeout(() => $("input[name=name]", rsvpModal).focus(), 300);
  });

  $("#rsvpForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const status = $("#rsvpStatus");
    const f = CFG.rsvpForm || {};
    const btn = $("button[type=submit]", e.target);
    btn.disabled = true;
    try {
      if (formReady(f)) {
        await sendToGoogleForm(f.actionUrl, {
          [f.nameEntry]: fd.get("name"),
          [f.attendEntry]: fd.get("attend"),
          [f.guestsEntry]: fd.get("guests"),
          [f.sideEntry]: fd.get("side")
        });
      }
      store.set(RSVP_KEY, { name: fd.get("name"), attend: fd.get("attend"), at: Date.now() });
      markRsvpDone();
      status.textContent = fd.get("attend").startsWith("Có")
        ? "Cảm ơn bạn! Hẹn gặp bạn trong ngày vui nhé."
        : "Cảm ơn bạn đã báo cho chúng mình biết.";
      setTimeout(() => { closeModal(rsvpModal); e.target.reset(); status.textContent = ""; }, 2200);
    } catch (err) {
      status.textContent = "Gửi chưa được, bạn thử lại giúp mình nhé.";
    } finally { btn.disabled = false; }
  });

  /* ---------- Tự cuộn chậm ---------- */
  const asBtn = $("#autoScrollBtn");
  let autoOn = false, raf, acc = 0;
  function scrollStep() {
    acc += 0.7;
    if (acc >= 1) { window.scrollBy(0, Math.floor(acc)); acc -= Math.floor(acc); }
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) return stopAuto();
    raf = requestAnimationFrame(scrollStep);
  }
  function startAuto() { autoOn = true; asBtn.setAttribute("aria-pressed", "true"); document.documentElement.style.scrollBehavior = "auto"; raf = requestAnimationFrame(scrollStep); }
  function stopAuto() { autoOn = false; asBtn.setAttribute("aria-pressed", "false"); document.documentElement.style.scrollBehavior = ""; cancelAnimationFrame(raf); }
  asBtn.addEventListener("click", () => (autoOn ? stopAuto() : startAuto()));
  ["wheel", "touchstart", "keydown"].forEach((ev) => window.addEventListener(ev, () => autoOn && stopAuto(), { passive: true }));
})();

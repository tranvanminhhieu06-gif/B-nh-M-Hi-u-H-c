/* Bánh Mì Hiếu Học — menu, giỏ hàng, đặt hàng (front-end demo, chưa nối backend) */
(() => {
  "use strict";

  // ---------- Data ----------
  // art: bread fillings (f1 meat, f2 accent, f3 herb) / cup colours; bg: card background
  const MENU = [
    { id: "pate-trung", cat: "banh-mi", name: "Pate trứng", desc: "Pate gan nhà làm, trứng chiên, dưa leo, rau thơm.", price: 15000, badge: { t: "Bán chạy", k: "hot", i: "i-flame" }, art: { type: "bread", f1: "#8A4A2B", f2: "#F6C343", f3: "#3FA34D" }, bg: "#FFE7B8" },
    { id: "thit-nuong", cat: "banh-mi", name: "Thịt nướng", desc: "Thịt heo nướng sả, đồ chua, ớt, nước sốt đặc biệt.", price: 20000, art: { type: "bread", f1: "#9A3B1C", f2: "#E8452C", f3: "#3FA34D" }, bg: "#FFD9C7" },
    { id: "xiu-mai", cat: "banh-mi", name: "Xíu mại", desc: "Xíu mại sốt cà chua nóng hổi, thêm hành phi.", price: 18000, art: { type: "bread", f1: "#C2410C", f2: "#B45309", f3: "#65A30D" }, bg: "#FFE2D4" },
    { id: "ga-xe", cat: "banh-mi", name: "Gà xé", desc: "Gà xé phay trộn sốt mayo, hành lá, dưa chua.", price: 18000, art: { type: "bread", f1: "#E9B872", f2: "#F59E0B", f3: "#4D7C0F" }, bg: "#FFF1C9" },
    { id: "cha-lua", cat: "banh-mi", name: "Chả lụa", desc: "Chả lụa, pate, bơ, rau răm — vị truyền thống.", price: 15000, art: { type: "bread", f1: "#F2D6C2", f2: "#E8452C", f3: "#3FA34D" }, bg: "#FCE7F0" },
    { id: "op-la", cat: "banh-mi", name: "Ốp la", desc: "2 trứng ốp la lòng đào, xì dầu, tiêu. Ăn sáng siêu tốc.", price: 12000, badge: { t: "Rẻ nhất", k: "save", i: "i-zap" }, art: { type: "bread", f1: "#FDE68A", f2: "#F59E0B", f3: "#4D7C0F" }, bg: "#FFF6CC" },
    { id: "chay", cat: "banh-mi", name: "Chay đậu hũ", desc: "Đậu hũ chiên sả, nấm, rau thơm, tương ớt chay.", price: 15000, badge: { t: "Món chay", k: "veg", i: "i-leaf" }, art: { type: "bread", f1: "#E9C46A", f2: "#84CC16", f3: "#15803D" }, bg: "#E3F7DF" },
    { id: "dac-biet", cat: "banh-mi", name: "Đặc biệt", desc: "Đủ cả: thịt nướng, chả lụa, pate, trứng. Siêu no.", price: 25000, art: { type: "bread", f1: "#7C2D12", f2: "#F6C343", f3: "#3FA34D" }, bg: "#FFD6D6" },

    { id: "combo-kip-gio", cat: "combo", name: "Combo Kịp giờ học", desc: "Bánh mì ốp la + sữa đậu nành. Ăn xong vẫn kịp chào cờ.", price: 18000, was: 20000, badge: { t: "HSSV", k: "save", i: "i-cap" }, art: { type: "combo", f1: "#FDE68A", f2: "#F59E0B", f3: "#4D7C0F", drink: "#EAD9AE" }, bg: "#FFF1C9" },
    { id: "combo-on-thi", cat: "combo", name: "Combo Ôn thi", desc: "Bánh mì đặc biệt + cà phê sữa đá. Tỉnh táo tới khuya.", price: 35000, was: 40000, badge: { t: "Mùa thi", k: "hot", i: "i-book" }, art: { type: "combo", f1: "#7C2D12", f2: "#F6C343", f3: "#3FA34D", drink: "#8B5A3C" }, bg: "#FFE2D4" },
    { id: "combo-ca-nhom", cat: "combo", name: "Combo Cả nhóm (5 người)", desc: "5 bánh mì thịt nướng + 5 trà tắc. Freeship tận lớp.", price: 120000, was: 150000, badge: { t: "Freeship", k: "save", i: "i-users" }, art: { type: "combo", f1: "#9A3B1C", f2: "#E8452C", f3: "#3FA34D", drink: "#F4B740" }, bg: "#E3F7DF" },

    { id: "sua-dau-nanh", cat: "nuoc", name: "Sữa đậu nành", desc: "Nấu mỗi sáng, ngọt vừa, uống nóng hoặc đá.", price: 8000, art: { type: "cup", drink: "#EAD9AE" }, bg: "#FFF6CC" },
    { id: "tra-tac", cat: "nuoc", name: "Trà tắc", desc: "Trà xanh, tắc tươi, mật ong. Mát lạnh giải khát.", price: 10000, art: { type: "cup", drink: "#F4B740" }, bg: "#E3F7DF" },
    { id: "ca-phe", cat: "nuoc", name: "Cà phê sữa đá", desc: "Phin truyền thống, đậm vừa, thêm sữa đặc.", price: 15000, art: { type: "cup", drink: "#8B5A3C" }, bg: "#FFE2D4" }
  ];
  const BY_ID = Object.fromEntries(MENU.map(m => [m.id, m]));

  const PROMO_CODE = "HIEUHOC";
  const PROMO_RATE = 0.10;
  const FREESHIP_MIN = 50000;
  const SHIP_FEE = 5000;
  const OPEN_MIN = 5 * 60 + 30;   // 5:30
  const CLOSE_MIN = 21 * 60;      // 21:00
  const DELIVERY_SLOTS = ["06:30", "09:15", "11:30", "17:00", "20:00"];
  const STORE_KEY = "bmhh-cart-v1";

  // ---------- Helpers ----------
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const vnd = n => n.toLocaleString("vi-VN") + "đ";
  const icon = (id, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function artSVG(a, size = "card") {
    const bread = `<svg viewBox="0 0 220 130" class="bread" aria-hidden="true" style="--f1:${a.f1};--f2:${a.f2};--f3:${a.f3}"><use href="#bread"/></svg>`;
    const cup = `<svg class="cup" viewBox="0 0 120 150" aria-hidden="true" style="--drink:${a.drink}"><use href="#cup"/></svg>`;
    if (a.type === "cup") return cup;
    if (a.type === "combo") return size === "thumb" ? bread : bread + cup;
    return bread;
  }

  // ---------- State ----------
  const state = {
    cart: {},          // id -> qty
    promo: false,
    method: "pickup",
    filter: "all"
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    if (saved.cart) state.cart = Object.fromEntries(Object.entries(saved.cart).filter(([id, q]) => BY_ID[id] && q > 0));
    state.promo = !!saved.promo;
  } catch { /* ignore broken storage */ }
  const save = () => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ cart: state.cart, promo: state.promo })); } catch { /* private mode */ }
  };

  function totals() {
    const sub = Object.entries(state.cart).reduce((s, [id, q]) => s + BY_ID[id].price * q, 0);
    const discount = state.promo ? Math.round(sub * PROMO_RATE / 1000) * 1000 : 0;
    const delivering = state.method !== "pickup";
    const ship = !delivering || sub === 0 || sub >= FREESHIP_MIN ? 0 : SHIP_FEE;
    const qty = Object.values(state.cart).reduce((s, q) => s + q, 0);
    return { sub, discount, ship, total: sub - discount + ship, qty, delivering };
  }

  // ---------- Menu ----------
  const grid = $("#menu-grid");
  function renderMenu() {
    const items = MENU.filter(m => state.filter === "all" || m.cat === state.filter);
    grid.innerHTML = items.map((m, i) => `
      <article class="card${reduceMotion ? "" : " enter"}" style="--d:${Math.min(i, 8) * 60}ms">
        <div class="card-art ${m.art.type}" style="--art-bg:${m.bg}">
          ${m.badge ? `<span class="badge badge-${m.badge.k}">${icon(m.badge.i)}${m.badge.t}</span>` : ""}
          ${artSVG(m.art)}
        </div>
        <div class="card-body">
          <h3>${m.name}</h3>
          <p>${m.desc}</p>
          <div class="card-foot">
            <span class="price">${m.was ? `<s>${vnd(m.was)}</s>` : ""}${vnd(m.price)}</span>
            <button class="add-btn" type="button" data-add="${m.id}" aria-label="Thêm ${m.name} vào giỏ, giá ${vnd(m.price)}">
              ${icon("i-plus")}<span>Thêm</span>
            </button>
          </div>
        </div>
      </article>`).join("");
  }

  $$(".filters .chip").forEach(chip => chip.addEventListener("click", () => {
    $$(".filters .chip").forEach(c => { c.classList.remove("is-active"); c.setAttribute("aria-selected", "false"); });
    chip.classList.add("is-active");
    chip.setAttribute("aria-selected", "true");
    state.filter = chip.dataset.filter;
    renderMenu();
  }));

  grid.addEventListener("click", e => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const id = btn.dataset.add;
    state.cart[id] = (state.cart[id] || 0) + 1;
    save(); renderCart();
    btn.classList.add("added");
    btn.querySelector("span").textContent = "Đã thêm";
    btn.querySelector("use").setAttribute("href", "#i-check");
    clearTimeout(btn._t);
    btn._t = setTimeout(() => {
      btn.classList.remove("added");
      btn.querySelector("span").textContent = "Thêm";
      btn.querySelector("use").setAttribute("href", "#i-plus");
    }, 1200);
    const count = $("#cart-count");
    count.classList.remove("bump"); void count.offsetWidth; count.classList.add("bump");
    toast(`Đã thêm ${BY_ID[id].name} vào giỏ`);
  });

  // ---------- Cart ----------
  const list = $("#cart-list");
  function renderCart() {
    const t = totals();
    const entries = Object.entries(state.cart);

    list.innerHTML = entries.map(([id, q]) => {
      const m = BY_ID[id];
      return `
        <li class="cart-item">
          <span class="cart-thumb" style="--art-bg:${m.bg}">${artSVG(m.art, "thumb")}</span>
          <div>
            <h3>${m.name}</h3>
            <span class="line-price">${vnd(m.price * q)}</span>
          </div>
          <div class="qty" role="group" aria-label="Số lượng ${m.name}">
            <button type="button" data-dec="${id}" aria-label="${q === 1 ? "Xoá" : "Bớt một"} ${m.name}">${icon(q === 1 ? "i-trash" : "i-minus")}</button>
            <output aria-live="polite">${q}</output>
            <button type="button" data-inc="${id}" aria-label="Thêm một ${m.name}">${icon("i-plus")}</button>
          </div>
        </li>`;
    }).join("");

    const empty = entries.length === 0;
    $("#cart-empty").hidden = !empty;
    $("#cart-foot").hidden = empty && !$("#cart-view").hidden;
    $("#checkout-btn").disabled = empty;

    $("#t-sub").textContent = vnd(t.sub);
    $("#row-discount").hidden = !state.promo;
    $("#t-discount").textContent = "-" + vnd(t.discount);
    $("#t-ship").textContent = !t.delivering ? "Miễn phí (tại quầy)"
      : t.ship === 0 ? "Miễn phí" : `${vnd(t.ship)} (freeship từ ${vnd(FREESHIP_MIN)})`;
    $("#t-total").textContent = vnd(t.total);

    const count = $("#cart-count");
    count.textContent = t.qty;
    count.setAttribute("aria-label", `${t.qty} món trong giỏ`);

    const bar = $("#mobile-cart-bar");
    bar.hidden = t.qty === 0;
    document.body.classList.toggle("has-cart", t.qty > 0);
    $("#mobile-cart-qty").textContent = `${t.qty} món`;
    $("#mobile-cart-total").textContent = vnd(t.total);

    if (!$("#checkout-view").hidden) {
      $("#checkout-btn").textContent = `Đặt hàng · ${vnd(t.total)}`;
    }
    const msg = $("#promo-msg");
    if (state.promo && !msg.textContent) { msg.textContent = `Đã áp dụng mã ${PROMO_CODE} (-10%)`; msg.className = "promo-msg ok"; }
  }

  list.addEventListener("click", e => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    if (inc) state.cart[inc.dataset.inc]++;
    if (dec) {
      const id = dec.dataset.dec;
      state.cart[id]--;
      if (state.cart[id] <= 0) { delete state.cart[id]; toast(`Đã xoá ${BY_ID[id].name}`); }
    }
    if (inc || dec) {
      save(); renderCart();
      // keep keyboard focus on the same control after re-render
      const sel = inc ? `[data-inc="${inc.dataset.inc}"]` : `[data-dec="${dec.dataset.dec}"]`;
      ($(sel, list) || $("#close-cart")).focus();
    }
  });

  // Promo
  function applyPromo() {
    const input = $("#promo");
    const msg = $("#promo-msg");
    const code = input.value.trim().toUpperCase();
    if (!code) { msg.textContent = "Nhập mã trước khi áp dụng nhé."; msg.className = "promo-msg err"; input.focus(); return; }
    if (code === PROMO_CODE) {
      state.promo = true; save();
      msg.textContent = `Đã áp dụng mã ${PROMO_CODE} (-10%)`; msg.className = "promo-msg ok";
      input.value = "";
    } else {
      msg.textContent = `Mã “${code}” không đúng. Thử mã HSSV: ${PROMO_CODE}`; msg.className = "promo-msg err";
    }
    renderCart();
  }
  $("#apply-promo").addEventListener("click", applyPromo);
  $("#promo").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); applyPromo(); } });

  // Copy code
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    const code = b.dataset.copy;
    try { await navigator.clipboard.writeText(code); toast(`Đã sao chép mã ${code}`); }
    catch { toast(`Mã của bạn: ${code}`); }
    state.promo = true; save(); renderCart();
  }));

  // ---------- Drawer ----------
  const drawer = $("#cart");
  const overlay = $("#overlay");
  let lastFocus = null;

  function showView(view) {
    $("#cart-view").hidden = view !== "cart";
    $("#checkout-view").hidden = view !== "checkout";
    $("#success-view").hidden = view !== "success";
    $("#promo-box").hidden = view !== "cart";
    $("#cart-title").textContent = view === "checkout" ? "Thông tin nhận bánh" : view === "success" ? "Đặt hàng thành công" : "Giỏ hàng";
    $("#checkout-btn").textContent = view === "checkout" ? `Đặt hàng · ${vnd(totals().total)}` : "Tiếp tục đặt hàng";
    renderCart();
    $("#cart-foot").hidden = view === "success" || (view === "cart" && totals().qty === 0);
  }

  function openCart() {
    lastFocus = document.activeElement;
    showView("cart");
    overlay.hidden = false; drawer.hidden = false;
    requestAnimationFrame(() => { overlay.classList.add("show"); drawer.classList.add("show"); });
    document.body.style.overflow = "hidden";
    $("#close-cart").focus();
  }
  function closeCart() {
    overlay.classList.remove("show"); drawer.classList.remove("show");
    document.body.style.overflow = "";
    const done = () => { drawer.hidden = true; overlay.hidden = true; };
    reduceMotion ? done() : setTimeout(done, 300);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  $("#open-cart").addEventListener("click", openCart);
  $("#mobile-cart-bar").addEventListener("click", openCart);
  $("#close-cart").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  drawer.addEventListener("click", e => { if (e.target.closest("[data-close-cart]")) closeCart(); });

  document.addEventListener("keydown", e => {
    if (drawer.hidden) return;
    if (e.key === "Escape") { closeCart(); return; }
    if (e.key === "Tab") {      // simple focus trap
      const focusables = $$("button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])", drawer)
        .filter(el => !el.disabled && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ---------- Checkout ----------
  const form = $("#checkout-view");
  const pad = n => String(n).padStart(2, "0");
  const fmt = mins => `${pad(Math.floor(mins / 60) % 24)}:${pad(mins % 60)}`;
  const toMin = s => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };

  function buildTimes() {
    const sel = $("#f-time");
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const opts = [];
    if (state.method === "pickup") {
      if (nowMin >= OPEN_MIN && nowMin < CLOSE_MIN - 5) opts.push(["asap", "Sớm nhất có thể (~5 phút)"]);
      let start = Math.max(OPEN_MIN, Math.ceil((nowMin + 15) / 15) * 15);
      for (let m = start; m <= CLOSE_MIN && opts.length < 10; m += 15) opts.push([fmt(m), fmt(m)]);
      if (!opts.length) for (let m = OPEN_MIN; m < OPEN_MIN + 120; m += 15) opts.push(["tomorrow " + fmt(m), `Sáng mai ${fmt(m)}`]);
    } else {
      DELIVERY_SLOTS.filter(s => toMin(s) >= nowMin + 15).forEach(s => opts.push([s, `${s} (hôm nay)`]));
      if (!opts.length) DELIVERY_SLOTS.forEach(s => opts.push(["tomorrow " + s, `${s} (ngày mai)`]));
    }
    sel.innerHTML = opts.map(([v, l]) => `<option value="${v}">${l}</option>`).join("");
  }

  $$("input[name=method]", form).forEach(r => r.addEventListener("change", () => {
    state.method = r.value;
    const delivering = r.value !== "pickup";
    $("#address-field").hidden = !delivering;
    $("#f-address").required = delivering;
    buildTimes(); renderCart();
  }));

  const validators = {
    name: v => v.trim().length >= 2 ? "" : "Cho quán xin tên để gọi khi bánh xong nhé.",
    phone: v => /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(v.replace(/[\s.-]/g, "")) ? "" : "Số điện thoại chưa đúng (VD: 0901 234 567).",
    address: v => state.method === "pickup" || v.trim().length >= 4 ? "" : "Ghi rõ tên trường / KTX và cổng hoặc phòng nhé."
  };
  function validateField(name) {
    const input = form.elements[name];
    const err = validators[name](input.value);
    $("#e-" + name).textContent = err;
    input.setAttribute("aria-invalid", err ? "true" : "false");
    return !err;
  }
  ["name", "phone", "address"].forEach(n => {
    form.elements[n].addEventListener("blur", () => { if (form.elements[n].value) validateField(n); });
    form.elements[n].addEventListener("input", () => { if (form.elements[n].getAttribute("aria-invalid") === "true") validateField(n); });
  });

  $("#checkout-btn").addEventListener("click", () => {
    if (!$("#cart-view").hidden) {
      showView("checkout"); buildTimes();
      $("#f-name").focus();
      return;
    }
    // submit
    const results = ["name", "phone", "address"].map(validateField);
    if (results.includes(false)) {
      const firstBad = ["name", "phone", "address"].find((n, i) => !results[i]);
      form.elements[firstBad].focus();
      return;
    }
    const btn = $("#checkout-btn");
    btn.disabled = true; btn.textContent = "Đang gửi đơn…";
    form.setAttribute("aria-busy", "true");

    // TODO: gửi đơn tới backend / Google Sheet / Zalo OA tại đây.
    setTimeout(() => {
      const time = $("#f-time");
      const where = { pickup: "Nhận tại quầy", school: "Giao tới cổng trường", dorm: "Giao tới KTX / nhà trọ" }[state.method];
      $("#order-code").textContent = "HH" + Math.floor(1000 + Math.random() * 9000);
      $("#order-time").textContent = time.options[time.selectedIndex].text.replace(" (hôm nay)", "");
      $("#order-where").textContent = `${where}${state.method !== "pickup" ? " — " + form.elements.address.value.trim() : ""}. Tổng ${vnd(totals().total)}, ${form.elements.pay.value === "cash" ? "trả tiền mặt khi nhận" : "quán sẽ nhắn số tài khoản"}.`;
      state.cart = {}; save();
      form.reset(); form.removeAttribute("aria-busy");
      state.method = "pickup"; $("#address-field").hidden = true;
      btn.disabled = false;
      showView("success");
      $("#success-view").focus();
    }, 700);
  });

  $("#back-to-cart").addEventListener("click", () => { showView("cart"); $("#close-cart").focus(); });
  $("#new-order").addEventListener("click", () => { closeCart(); location.hash = "#thuc-don"; });

  // ---------- Toast ----------
  let toastT;
  function toast(text) {
    const el = $("#toast");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove("show"), 2000);
  }

  // ---------- Open status ----------
  function updateOpen() {
    const el = $("#open-status");
    const d = new Date();
    const m = d.getHours() * 60 + d.getMinutes();
    const open = m >= OPEN_MIN && m < CLOSE_MIN;
    el.className = "open-status " + (open ? "is-open" : "is-closed");
    el.textContent = open ? `Đang mở · tới ${fmt(CLOSE_MIN)}` : `Đã đóng · mở lúc ${fmt(OPEN_MIN)}`;
  }

  // ---------- Mobile nav ----------
  const navBtn = $("#toggle-nav");
  const nav = $("#main-nav");
  navBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navBtn.setAttribute("aria-expanded", String(open));
    navBtn.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    navBtn.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
  });
  nav.addEventListener("click", e => {
    if (e.target.closest("a") && nav.classList.contains("open")) navBtn.click();
  });

  // ---------- Reveal on scroll ----------
  const reveals = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(el => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const siblings = [...en.target.parentElement.children].filter(c => c.classList.contains("reveal"));
        en.target.style.setProperty("--d", `${siblings.indexOf(en.target) * 80}ms`);
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(el => io.observe(el));
  }

  // ---------- Init ----------
  $("#year").textContent = new Date().getFullYear();
  renderMenu();
  renderCart();
  updateOpen();
  setInterval(updateOpen, 60 * 1000);
})();

(() => {
const C = window.CHICHE;
const $ = (s, el = document) => el.querySelector(s);
const naira = n => "\u20A6" + Number(n).toLocaleString("en-NG");
const byId = id => C.products.find(p => p.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const COVERS = [
  ["linear-gradient(180deg,#4a2678 0%,#7041A6 25%,#a487c6 55%,#fbf7f0 88%)", "#FF168B"],
  ["linear-gradient(180deg,#d40f74 0%,#FF168B 25%,#ff9ccc 60%,#F3EBDD 90%)", "#7041A6"],
  ["linear-gradient(180deg,#0d0b10 0%,#2a1645 40%,#7041A6 80%,#a487c6 100%)", "#FF168B"],
  ["linear-gradient(180deg,#4f5a3c 0%,#7d8a64 30%,#A3AD8C 60%,#F3EBDD 92%)", "#FF168B"],
  ["linear-gradient(180deg,#9c0c22 0%,#c4102b 25%,#ff7a1a 65%,#ffd23f 100%)", "#7041A6"],
  ["linear-gradient(180deg,#0f3a80 0%,#1e5ab4 30%,#7aa6e6 62%,#F3EBDD 92%)", "#FF168B"]
];
C.products.forEach((p, i) => { p.bg = COVERS[i % COVERS.length][0]; p.fc = COVERS[i % COVERS.length][1]; });

/* ---------- opening warning screen, once per visit ---------- */
const warn = $("#warning");
let warned = false; try { warned = !!sessionStorage.getItem("chiche-warned"); } catch {}
if (!warned && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  warn.hidden = false;
  const off = () => { warn.classList.add("off"); try { sessionStorage.setItem("chiche-warned", "1"); } catch {} setTimeout(() => warn.hidden = true, 450); removeEventListener("keydown", off); };
  warn.addEventListener("click", off); addEventListener("keydown", off);
  setTimeout(off, 3800);
}

/* ---------- VCR counter ---------- */
const t0 = Date.now(), osd = $("#osd-time");
setInterval(() => {
  const s = Math.floor((Date.now() - t0) / 1000);
  osd.textContent = `SP ${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}, 1000);

/* ---------- pre order window (Lagos time) ---------- */
const lagosToday = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date());
const state = lagosToday < C.preorderOpens ? "soon" : lagosToday > C.preorderCloses ? "closed" : "open";
function fmt(iso) { const [y, m, d] = iso.split("-").map(Number); return `${d} ${["January","February","March","April","May","June","July","August","September","October","November","December"][m - 1]}`; }
const windowLine = state === "open" ? `Pre orders close ${fmt(C.preorderCloses)}. Shipping starts ${C.shipsFrom}.`
  : state === "soon" ? `Pre orders open ${fmt(C.preorderOpens)} and close ${fmt(C.preorderCloses)}. Shipping starts ${C.shipsFrom}.`
  : `Pre orders are closed. Join the waitlist for the next drop.`;
const buyLabel = state === "open" ? "Pre order" : state === "soon" ? `Opens ${fmt(C.preorderOpens)}` : "Closed";

/* ---------- settings text ---------- */
$("#shelf-intro").innerHTML = `<strong>${esc(windowLine)}</strong>`;
$("#ship-step").textContent = `Pre orders close on ${fmt(C.preorderCloses)}. Orders start shipping on ${C.shipsFrom}. You get updates by email.`;
$("#faq-ship").textContent = `Orders start shipping on ${C.shipsFrom}. We email you when your order leaves us, with tracking where available.`;
$("#faq-window").textContent = `Pre orders run from ${fmt(C.preorderOpens)} to ${fmt(C.preorderCloses)}. Once the window closes, we produce everything and start shipping on ${C.shipsFrom}.`;
$("#faq-fees").textContent = C.checkout === "instagram" ? "Every order ships from Abuja by dispatch. We confirm the delivery cost with you in your Instagram DM." : "Every order ships from Abuja. The fee depends on where you are. " + C.shipping.map(z => `${z.label} ${z.fee ? naira(z.fee) : "free"}`).join(". ") + ". You pick your state at checkout.";
const tick = [state === "open" ? "Pre orders open now" : state === "soon" ? `Pre orders open ${fmt(C.preorderOpens)}` : "Pre orders closed", `Shipping from ${C.shipsFrom}`, ...C.products.map(p => `${p.name} ${naira(p.price)}`), "Chiche Studios presents Part 1"];
$("#ticker").innerHTML = [...tick, ...tick].map(t => `<span>${esc(t)}</span>`).join("");

/* ---------- the collection ---------- */
const coverArt = p => p.flip
  ? `<span class="flipper" role="button" tabindex="0" data-flip aria-label="Flip the ${esc(p.name)} to see the ${"back"}"><span class="flip-in"><img class="face" src="${p.flip[0]}" alt="" loading="lazy"><img class="face back-face" src="${p.flip[1]}" alt="" loading="lazy"></span></span><span class="fliptag" aria-hidden="true">Tap to flip</span>`
  : (p.cover || [p.images[0]]).map(src => `<img src="${src}" alt="" loading="lazy">`).join("");
$("#shelf").innerHTML = C.products.map(p => `
  <li class="item">
    <div class="tape" data-open="${p.id}">
      <span class="spine${p.film.length > 14 ? " long" : ""}" aria-hidden="true"><img src="assets/chiche-logo.webp" alt=""><span>${esc(p.film)}</span><em>${esc(p.part)}</em></span>
      <span class="cover" style="--bg:${p.bg};--fc:${p.fc}">
        <span class="studio" aria-hidden="true">Chiche Studios</span>
        <span class="rate" aria-hidden="true">${esc(p.rating)}</span>
        <span class="price" aria-hidden="true"><span><small>PRE ORDER</small>${naira(p.price)}</span></span>
        <span class="cast-img${p.cover && p.cover.length > 1 ? " duo" : ""}">${coverArt(p)}</span>
        <span class="pre" aria-hidden="true">NEW RELEASE</span>
        <span class="ftitle${p.film.length > 14 ? " long" : ""}" aria-hidden="true">${esc(p.film)}<i>${esc(p.part)}</i></span>
        <span class="track"></span><span class="wear"></span>
      </span>
    </div>
    <div class="label"><div><h3>${esc(p.name)}</h3><p>${p.sizes.length > 1 ? p.sizes[0] + " to " + p.sizes[p.sizes.length - 1] : esc(p.sizes[0])}${p.colours ? " &middot; " + p.colours.length + " colours" : ""}</p></div><span class="amt">${naira(p.price)}</span></div>
    <div class="quick on-dark"><button class="btn" type="button" data-open="${p.id}">${buyLabel === "Pre order" ? "Add to cart" : "View"}</button></div>
  </li>`).join("");
const flip = el => { el.classList.toggle("flipped"); };
document.addEventListener("click", e => { const f = e.target.closest("[data-flip]"); if (f) { e.stopPropagation(); flip(f); } }, true);
document.addEventListener("keydown", e => { const f = e.target.closest && e.target.closest("[data-flip]"); if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); flip(f); } });
document.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) openProduct(b.dataset.open); });

/* ---------- television in the hero ---------- */
const tv = $("#tv"), screen = $("#screen");
C.products.forEach((p, i) => {
  const d = document.createElement("div"); d.className = "chan" + (i ? "" : " on");
  d.innerHTML = (p.cover || [p.images[0]]).map(src => `<img src="${src}" alt="">`).join(""); if (p.cover && p.cover.length > 1) d.classList.add("duo"); screen.insertBefore(d, $(".static", screen));
});
let ch = 0;
const setCh = i => {
  ch = i;
  screen.querySelectorAll(".chan").forEach((c, j) => c.classList.toggle("on", j === i));
  const p = C.products[i];
  $("#tv-ch").textContent = "CH " + String(i + 1).padStart(2, "0");
  $("#tv-cap").textContent = `${p.name.toUpperCase()} ${naira(p.price)}`;
};
setCh(0);
setInterval(() => {
  if (document.hidden) return;
  tv.classList.add("switching");
  setTimeout(() => { setCh((ch + 1) % C.products.length); }, 180);
  setTimeout(() => tv.classList.remove("switching"), 360);
}, 3200);
tv.addEventListener("click", () => openProduct(C.products[ch].id));

/* ---------- product page ---------- */
const pdp = $("#pdp");
let cur = null, qty = 1;
function openProduct(id) {
  const p = byId(id); if (!p) return;
  cur = { p, colour: p.colours ? p.colours[0].name : "", size: p.sizes.length === 1 ? p.sizes[0] : "" };
  qty = 1; $("#q-val").textContent = "1"; $("#pdp-err").textContent = "";
  $("#pdp-gallery").style.setProperty("--bg", p.bg);
  $("#pdp-title").textContent = p.film;
  $("#pdp-blurb").textContent = p.blurb;
  $("#pdp-price").textContent = naira(p.price);
  const thumbs = $("#pdp-thumbs");
  thumbs.innerHTML = p.images.length > 1 ? p.images.map((src, i) => `<button type="button" data-img="${src}" aria-pressed="${i === 0}" aria-label="View image ${i + 1}"><img src="${src}" alt=""></button>`).join("") : "";
  showImg(p.images[0]);
  $("#pdp-img").style.cursor = p.flip ? "pointer" : "";
  $("#pdp-img").title = p.flip ? "Tap to flip" : "";
  $("#pdp-colours").innerHTML = p.colours ? `<fieldset><legend>Colour</legend><div class="opts">${p.colours.map((c, i) => `<label><input type="radio" name="colour" value="${esc(c.name)}" ${i ? "" : "checked"}><span>${esc(c.name)}</span></label>`).join("")}</div></fieldset>` : "";
  $("#pdp-sizes").innerHTML = `<fieldset><legend>Size</legend><div class="opts">${p.sizes.map(s => `<label><input type="radio" name="size" value="${esc(s)}" ${p.sizes.length === 1 ? "checked" : ""}><span>${esc(s)}</span></label>`).join("")}</div></fieldset>`;
  const sb = $("#pdp-form button[type=submit]");
  sb.disabled = state !== "open"; sb.textContent = state === "open" ? "Add to cart" : state === "soon" ? `Pre orders open ${fmt(C.preorderOpens)}` : "Pre orders closed";
  pdp.showModal(); document.body.classList.add("locked");
  try { history.replaceState(null, "", "#" + p.id); } catch {}
}
function showImg(src) {
  const img = $("#pdp-img"); img.src = src; img.alt = cur.p.name + (cur.colour ? " in " + cur.colour : "");
  $("#pdp-thumbs").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.img === src));
}
$("#pdp-img").addEventListener("click", () => {
  if (!cur || !cur.p.flip) return;
  const img = $("#pdp-img"), next = img.getAttribute("src") === cur.p.flip[0] ? cur.p.flip[1] : cur.p.flip[0];
  img.classList.remove("spin"); void img.offsetWidth; img.classList.add("spin");
  setTimeout(() => showImg(next), 250);
});
$("#pdp-thumbs").addEventListener("click", e => { const b = e.target.closest("[data-img]"); if (b) showImg(b.dataset.img); });
$("#pdp-form").addEventListener("change", e => {
  if (e.target.name === "colour") { cur.colour = e.target.value; const c = cur.p.colours.find(c => c.name === cur.colour); if (c && c.image) showImg(c.image); }
  if (e.target.name === "size") { cur.size = e.target.value; $("#pdp-err").textContent = ""; }
});
$("#q-minus").onclick = () => { qty = Math.max(1, qty - 1); $("#q-val").textContent = qty; };
$("#q-plus").onclick = () => { qty = Math.min(10, qty + 1); $("#q-val").textContent = qty; };
$("#pdp-form").addEventListener("submit", e => {
  e.preventDefault();
  if (state !== "open") return;
  if (!cur.size) { $("#pdp-err").textContent = "Pick a size first."; $("#pdp-sizes input").focus(); return; }
  addToCart(cur.p.id, cur.colour, cur.size, qty);
  closeProduct(); openCart();
});
function closeProduct() { pdp.close(); }
pdp.addEventListener("close", () => { document.body.classList.remove("locked"); try { history.replaceState(null, "", location.pathname + location.search); } catch {} });
pdp.addEventListener("click", e => { if (e.target === pdp || e.target.closest("[data-close]")) closeProduct(); });
const fromHash = () => { const id = location.hash.slice(1); if (id && byId(id) && !pdp.open) openProduct(id); };
fromHash(); addEventListener("hashchange", fromHash);

/* ---------- cart ---------- */
const KEY = "chiche-cart-v1";
let cart = [];
try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch { cart = []; }
cart = cart.filter(l => byId(l.id));
let step = "cart", dest = "";
const zoneOf = d => d === "pickup" ? C.shipping.find(z => z.id === "pickup") : C.shipping.find(z => z.states.includes(d));
const STATES = [...C.shipping.filter(z => z.states.length === 1).flatMap(z => z.states), ...C.shipping.filter(z => z.states.length > 1).flatMap(z => z.states).sort()];
let details = {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} renderCount(); };
const subtotal = () => cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
const fee = () => { if (C.checkout === "instagram") return 0; const z = zoneOf(dest); return z ? z.fee : 0; };
const feeText = () => !dest ? "Pick your state" : fee() ? naira(fee()) : "Free";
const lineImg = l => { const p = byId(l.id); const c = p.colours && p.colours.find(c => c.name === l.colour); return c && c.image ? c.image : p.images[0]; };

function addToCart(id, colour, size, n) {
  const key = [id, colour, size].join("|");
  const ex = cart.find(l => l.key === key);
  if (ex) ex.qty = Math.min(10, ex.qty + n); else cart.push({ key, id, colour, size, qty: n });
  save(); step = "cart"; renderCart();
  const b = $("#open-cart"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
}
function renderCount() { const n = cart.reduce((s, l) => s + l.qty, 0); $("#cart-count").textContent = String(n).padStart(2, "0"); }

function renderCart() {
  const body = $("#cart-body"), foot = $("#cart-foot");
  if (step === "done" || step === "ig") return;
  if (!cart.length) {
    body.innerHTML = `<div class="empty"><b>NO SIGNAL</b>Your cart is empty. Pick a piece from the collection.</div>`;
    foot.innerHTML = `<button class="btn block" type="button" data-shop>Shop the collection</button>`;
    return;
  }
  if (step === "cart") {
    body.innerHTML = cart.map(l => { const p = byId(l.id); return `
      <div class="line">
        <img src="${lineImg(l)}" alt="">
        <div><h4>${esc(p.name)}</h4><p class="meta">${l.colour ? esc(l.colour) + ". " : ""}Size ${esc(l.size)}. Pre order.</p>
          <div class="ctl"><button type="button" data-dec="${esc(l.key)}" aria-label="One less ${esc(p.name)}">&minus;</button><span>${l.qty}</span><button type="button" data-inc="${esc(l.key)}" aria-label="One more ${esc(p.name)}">+</button><button type="button" class="rm" data-rm="${esc(l.key)}">Remove</button></div></div>
        <span class="amt">${naira(p.price * l.qty)}</span>
      </div>`; }).join("");
    foot.innerHTML = `
      ${C.checkout === "instagram" ? "" : `<div class="field"><label for="zone">Deliver to</label><select id="zone"><option value="">Choose your state</option>${C.shipping.some(z => z.id === "pickup") ? `<option value="pickup" ${dest === "pickup" ? "selected" : ""}>Pick up in Abuja (free)</option>` : ""}${STATES.map(st => { const z = zoneOf(st); const name = z.states.length === 1 && z.label !== st && !st.includes(z.label) ? `${st}, ${z.label}` : st; return `<option value="${esc(st)}" ${st === dest ? "selected" : ""}>${esc(name)} (${z.fee ? naira(z.fee) : "free"})</option>`; }).join("")}</select></div>`}
      ${C.checkout === "instagram" ? `<div class="sum"><span class="tot">Total</span><span class="tot">${naira(subtotal())}</span></div>` : `<div class="sum"><span>Subtotal</span><span>${naira(subtotal())}</span><span>Delivery</span><span>${feeText()}</span><span class="tot">Total</span><span class="tot">${naira(subtotal() + fee())}</span></div>`}
      <p class="err" id="cart-err" role="alert"></p>
      <button class="btn block" type="button" id="to-details">Check out</button>
      <p class="note">Everything here is a pre order. Shipping starts ${esc(C.shipsFrom)}.</p>`;
    return;
  }
  if (step === "details") {
    body.innerHTML = `
      <button class="back-link" type="button" id="back-cart">&#9664;&#9664; Back to cart</button>
      <form id="details" novalidate>
        <div class="row2">
          <div class="field"><label for="d-first">First name</label><input id="d-first" name="first" autocomplete="given-name" required></div>
          <div class="field"><label for="d-last">Last name</label><input id="d-last" name="last" autocomplete="family-name" required></div>
        </div>
        <div class="field"><label for="d-email">Email${C.checkout === "instagram" ? " (optional)" : ""}</label><input id="d-email" name="email" type="email" autocomplete="email" inputmode="email" ${C.checkout === "instagram" ? "" : "required"}></div>
        <div class="field"><label for="d-phone">Phone (WhatsApp is best)</label><input id="d-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
        ${dest === "pickup" ? "" : `
        <div class="field"><label for="d-address">Delivery address</label><textarea id="d-address" name="address" autocomplete="street-address" required></textarea></div>
        <div class="row2">
          <div class="field"><label for="d-city">City or town</label><input id="d-city" name="city" autocomplete="address-level2" required></div>
          ${C.checkout === "instagram" ? `<div class="field"><label for="d-state">State</label><select id="d-state" name="state" required><option value="">Choose</option>${[...STATES].sort().map(st => `<option ${st === details.state ? "selected" : ""}>${esc(st)}</option>`).join("")}</select></div>` : `<div class="field"><label>State</label><input value="${esc(dest)}" disabled></div>`}
        </div>`}
        <div class="field"><label for="d-note">Note for us (optional)</label><input id="d-note" name="note"></div>
      </form>`;
    const f = $("#details");
    Object.entries(details).forEach(([k, v]) => { if (f.elements[k]) f.elements[k].value = v; });
    f.addEventListener("input", e => { details[e.target.name] = e.target.value; e.target.removeAttribute("aria-invalid"); });
    foot.innerHTML = `
      <p class="err" id="pay-err" role="alert"></p>
      ${C.checkout === "instagram" ? `<div class="sum"><span class="tot">Total</span><span class="tot">${naira(subtotal())}</span></div>` : `<div class="sum"><span>${(n => n + (n === 1 ? " item" : " items"))(cart.reduce((s, l) => s + l.qty, 0))}</span><span>${naira(subtotal())}</span><span>Delivery</span><span>${feeText()}</span><span class="tot">Total</span><span class="tot">${naira(subtotal() + fee())}</span></div>`}
      ${C.checkout === "instagram" ? `<button class="btn block" type="button" id="ig">Send order on Instagram</button>
      <p class="note">Your order is copied and our Instagram DMs open. Paste it there and we send you payment details.</p>` : `<button class="btn block" type="button" id="pay">Pay ${naira(subtotal() + fee())}</button>
      <p class="note">Secure payment by Monnify from Moniepoint. Card, bank transfer or USSD.</p>`}`;
  }
}

$("#cart").addEventListener("click", e => {
  const t = e.target;
  const find = k => cart.find(l => l.key === k);
  if (t.dataset.inc) { find(t.dataset.inc).qty = Math.min(10, find(t.dataset.inc).qty + 1); save(); renderCart(); }
  else if (t.dataset.dec) { const l = find(t.dataset.dec); l.qty--; if (l.qty < 1) cart = cart.filter(x => x !== l); save(); renderCart(); }
  else if (t.dataset.rm) { cart = cart.filter(l => l.key !== t.dataset.rm); save(); renderCart(); }
  else if (t.id === "to-details") { if (!dest && !(C.checkout === "instagram")) { const zs = $("#zone"); zs.setAttribute("aria-invalid", "true"); zs.focus(); $("#cart-err").textContent = "Choose your state so we can add delivery."; return; } step = "details"; renderCart(); $("#d-first").focus(); }
  else if (t.id === "back-cart") { step = "cart"; renderCart(); }
  else if (t.id === "pay") pay();
  else if (t.id === "ig") sendInstagram();
  else if (t.id === "ig-copy") copyText(lastOrderText).then(ok => { t.textContent = ok ? "Copied" : "Select the text above and copy it"; });
  else if (t.id === "ig-new") { cart = []; save(); step = "cart"; details = {}; dest = ""; renderCart(); }
  else if (t.closest("[data-shop]")) { closeCart(); if (step === "done") { step = "cart"; renderCart(); } location.hash = "collection"; }
});
$("#cart").addEventListener("change", e => { if (e.target.id === "zone") { dest = e.target.value; renderCart(); $("#zone").focus(); } });

function validate() {
  const f = $("#details"); let first = null;
  for (const el of f.querySelectorAll("[required]")) {
    let ok = el.value.trim().length > 1;
    if (el.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim());
    if (el.type === "tel") ok = el.value.replace(/\D/g, "").length >= 10;
    el.toggleAttribute("aria-invalid", !ok); if (!ok) el.setAttribute("aria-invalid", "true");
    if (!ok && !first) first = el;
  }
  if (first) { $("#pay-err").textContent = "Some details are missing or look wrong. Check the boxes marked in red."; first.focus(); return false; }
  return true;
}

async function pay() {
  $("#pay-err").textContent = "";
  if (state !== "open") { $("#pay-err").textContent = state === "soon" ? `Pre orders open on ${fmt(C.preorderOpens)}.` : "Pre orders are closed."; return; }
  if (!validate()) return;
  if (!C.apiBase) { $("#pay-err").textContent = "Payments open very soon. Check back in a little while or message us on Instagram to pre order."; return; }
  const btn = $("#pay"), label = btn.textContent; btn.disabled = true; btn.textContent = "Opening secure payment";
  try {
    const r = await fetch(C.apiBase.replace(/\/$/, "") + "/checkout", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart: cart.map(l => ({ id: l.id, colour: l.colour, size: l.size, qty: l.qty })), dest, details })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.checkoutUrl) throw new Error(d.error || "We could not start the payment. Please try again.");
    try { localStorage.setItem("chiche-pending", d.ref); } catch {}
    location.href = d.checkoutUrl;
  } catch (e) {
    btn.disabled = false; btn.textContent = label;
    $("#pay-err").textContent = e.message && e.message !== "Failed to fetch" ? e.message : "We could not reach the payment page. Check your connection and try again.";
  }
}

/* ---------- checkout through Instagram DMs ---------- */
let lastOrderText = "";
const igUrl = () => `https://ig.me/m/${encodeURIComponent(C.instagram || "chiche.ng")}`;
function copyText(text) {
  const fallback = () => {
    const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch {} ta.remove(); return ok;
  };
  try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(() => true, () => fallback()); } catch {}
  return Promise.resolve(fallback());
}
function orderText(ref) {
  const z = zoneOf(dest);
  const lines = cart.map(l => { const p = byId(l.id); return `${l.qty} x ${p.name}${l.colour ? ", " + l.colour : ""}, size ${l.size}, ${naira(p.price * l.qty)}`; });
  const where = `${details.address.trim()}, ${details.city.trim()}, ${details.state}`;
  return [
    "Hi Chiche, I want to pre order.",
    `Order ${ref}`,
    "",
    ...lines,
    "",
    `Total: ${naira(subtotal())} plus delivery`,
    "",
    `Name: ${details.first.trim()} ${details.last.trim()}`,
    `Phone: ${details.phone.trim()}`,
    details.email && details.email.trim() ? `Email: ${details.email.trim()}` : null,
    `Address: ${where}`,
    details.note && details.note.trim() ? `Note: ${details.note.trim()}` : null
  ].filter(x => x !== null).join("\n");
}
function sendInstagram() {
  $("#pay-err").textContent = "";
  if (state !== "open") { $("#pay-err").textContent = state === "soon" ? `Pre orders open on ${fmt(C.preorderOpens)}.` : "Pre orders are closed."; return; }
  const em = $("#d-email");
  if (em && em.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())) { em.setAttribute("aria-invalid", "true"); $("#pay-err").textContent = "That email looks wrong. Fix it or leave it empty."; em.focus(); return; }
  if (!validate()) return;
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const ref = "CH" + Array.from({ length: 6 }, () => A[Math.floor(Math.random() * A.length)]).join("");
  lastOrderText = orderText(ref);
  const copying = copyText(lastOrderText);
  window.open(igUrl(), "_blank", "noopener");
  step = "ig";
  $("#cart-body").innerHTML = `<div class="receipt">
    <span class="stamp">COPIED</span>
    <p><strong>Your order is copied. Paste it in our Instagram DMs to finish.</strong></p>
    <p>Instagram should open now. If it did not, tap the button below. We reply with payment details to confirm your order.</p>
    <label class="sr" for="ig-text">Your order</label>
    <textarea id="ig-text" class="igtext" readonly>${esc(lastOrderText)}</textarea>
    <button class="back-link" type="button" id="ig-copy">Copy order again</button>
  </div>`;
  $("#cart-foot").innerHTML = `<a class="btn block" href="${igUrl()}" target="_blank" rel="noopener">Open Instagram DM</a>
    <p class="note">Instagram name @${esc(C.instagram || "chiche.ng")}</p>
    <button class="back-link" type="button" id="ig-new">Done. Clear my cart</button>`;
  copying.then(ok => { if (!ok) { const b = $("#ig-copy"); if (b) b.textContent = "Copy order"; const st = $(".receipt .stamp"); if (st) st.textContent = "ORDER"; const p = $(".receipt p strong"); if (p) p.textContent = "Copy your order below, then paste it in our Instagram DMs to finish."; } });
}

/* ---------- back from Monnify: ask the server if the payment is real ---------- */
async function returnFromPayment() {
  const qs = new URLSearchParams(location.search);
  const ref = qs.get("order") || qs.get("paymentReference");
  if (!ref || !C.apiBase || !/^CHC[A-Z2-9]{10}$/.test(ref)) return;
  step = "done";
  $("#cart-body").innerHTML = `<div class="receipt"><p><strong>Checking your payment.</strong></p><p>This takes a few seconds.</p></div>`;
  $("#cart-foot").innerHTML = "";
  openCart();
  let d = null;
  for (let i = 0; i < 6; i++) {
    try { const r = await fetch(`${C.apiBase.replace(/\/$/, "")}/orders/${encodeURIComponent(ref)}`); d = await r.json(); } catch { d = null; }
    if (d && d.status !== "pending") break;
    await new Promise(r => setTimeout(r, 6000));
  }
  try { history.replaceState(null, "", location.pathname); } catch {}
  if (d && d.status === "paid") { try { localStorage.removeItem("chiche-pending"); } catch {} return done(d.ref, d.total, d.first); }
  const msg = d && d.status === "review"
    ? "We got a payment that needs a quick check. We will contact you within a day."
    : d && d.status === "pending"
    ? "Your payment has not come through yet. Bank transfers can take a few minutes. Refresh this page soon, or message us on Instagram with your order reference."
    : "This payment did not go through. Your cart is still here, so you can try again.";
  $("#cart-body").innerHTML = `<div class="receipt"><p><strong>${esc(msg)}</strong></p><p>Order reference ${esc(ref)}</p></div>`;
  $("#cart-foot").innerHTML = d && d.status === "unpaid" ? `<button class="btn block" type="button" id="retry">Back to cart</button>` : `<button class="btn block" type="button" data-shop>Back to the collection</button>`;
  const rt = $("#retry"); if (rt) rt.onclick = () => { step = "cart"; renderCart(); };
}

function done(ref, total, first) {
  step = "done";
  const name = first || details.first || "";
  cart = []; save();
  $("#cart-body").innerHTML = `<div class="receipt"><span class="stamp">PAID</span>
    <p><strong>Thank you${name ? ", " + esc(name) : ""}. Your pre order is in.</strong></p>
    <p>Total paid ${naira(total)}.<br>Order reference ${esc(ref)}</p>
    <p>Orders start shipping on ${esc(C.shipsFrom)}. Keep your order reference.</p>
    <p>To be continued.</p></div>`;
  $("#cart-foot").innerHTML = `<button class="btn block" type="button" data-shop>Back to the collection</button>`;
}

const cartEl = $("#cart"), scrim = $("#scrim");
let lastFocus = null;
function openCart() {
  lastFocus = document.activeElement;
  renderCart(); cartEl.classList.add("on"); scrim.classList.add("on"); cartEl.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked"); setTimeout(() => $("#close-cart").focus(), 50);
}
function closeCart() {
  cartEl.classList.remove("on"); scrim.classList.remove("on"); cartEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked"); if (lastFocus) lastFocus.focus();
}
$("#open-cart").onclick = openCart;
$("#close-cart").onclick = closeCart;
scrim.onclick = closeCart;
addEventListener("keydown", e => { if (e.key === "Escape" && cartEl.classList.contains("on")) closeCart(); });
renderCount(); renderCart(); returnFromPayment();

/* ---------- small things ---------- */
let tt;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 1800); }
$("#rewind").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

/* ---------- waitlist (MailerLite) ---------- */
const ML_ACCOUNT = "2820650", ML_FORM = "205090953335146344";
$("#waitlist").addEventListener("submit", async e => {
  e.preventDefault();
  const input = $("#wl-email"), msg = $("#wl-msg"), btn = e.target.querySelector("button");
  const email = input.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = "Please enter a full email address, like name@gmail.com."; input.focus(); return; }
  btn.disabled = true;
  const body = new FormData(); body.append("fields[email]", email); body.append("ml-submit", "1"); body.append("anticsrf", "true");
  try {
    const r = await fetch(`https://assets.mailerlite.com/jsonp/${ML_ACCOUNT}/forms/${ML_FORM}/subscribe`, { method: "POST", body });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || d.success === false) throw 0;
    input.value = ""; msg.textContent = "You're on the list. Welcome to Chiche. Stay close.";
  } catch { msg.textContent = "Something went wrong. Please try again in a minute."; }
  btn.disabled = false;
});
})();

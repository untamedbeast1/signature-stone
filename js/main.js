/* ==============================================================
   Signature & Stone: site settings and listings
   Edit the two blocks below. Everything else updates itself.
   ============================================================== */

const CONFIG = {
  whatsapp: "2349130267383",            // digits only, with country code
  whatsappDisplay: "+234 913 026 7383",
  instagram: "_signature.stone",        // handle without @
  email: "info@signatureandstone.com",
  office: "Abuja, FCT, Nigeria"         // full office address when ready
};

/* Listings.
   type: "sale" | "rent" | "land" | "shortlet"
   photo: optional, e.g. "images/properties/guzape-duplex.jpg" (a drawing shows when empty)
   sample: true shows a "Sample" label. Set false (or remove) on real listings. */
const LISTINGS = [
  { id:"SS-101", title:"4-Bedroom Semi-Detached Duplex", area:"Guzape", city:"Abuja", type:"sale",
    price:220000000, beds:4, baths:5, size:"400 sqm", note:"C of O", shape:"duplex", sample:true },
  { id:"SS-102", title:"3-Bedroom Terrace", area:"Lokogoma", city:"Abuja", type:"sale",
    price:85000000, beds:3, baths:4, size:"220 sqm", note:"Estate with Security", shape:"terrace", sample:true },
  { id:"SS-103", title:"2-Bedroom Flat", area:"Gwarinpa", city:"Abuja", type:"rent",
    price:4500000, per:"year", beds:2, baths:2, size:"110 sqm", note:"Newly Built", shape:"block", sample:true },
  { id:"SS-104", title:"500 sqm Residential Plot", area:"Lugbe", city:"Abuja", type:"land",
    price:18000000, size:"500 sqm", note:"R of O", shape:"plot", sample:true },
  { id:"SS-105", title:"5-Bedroom Detached House", area:"Maitama", city:"Abuja", type:"sale",
    price:750000000, beds:5, baths:6, size:"1,200 sqm plot", note:"C of O", shape:"villa", sample:true },
  { id:"SS-106", title:"3-Bedroom Apartment", area:"Jahi", city:"Abuja", type:"rent",
    price:7000000, per:"year", beds:3, baths:3, size:"160 sqm", note:"Serviced Estate", shape:"block", sample:true },
  { id:"SS-107", title:"1,000 sqm Residential Plot", area:"Katampe Extension", city:"Abuja", type:"land",
    price:95000000, size:"1,000 sqm", note:"C of O", shape:"plot", sample:true },
  { id:"SS-108", title:"4-Bedroom Terrace (Off-Plan)", area:"Life Camp", city:"Abuja", type:"sale",
    price:120000000, beds:4, baths:5, size:"260 sqm", note:"Payment Plan Available", shape:"terrace", sample:true }
];

/* ============================================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const waLink = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const naira = (n) => "₦" + n.toLocaleString("en-NG");
const TYPE = { sale:"For Sale", rent:"For Rent", land:"Land", shortlet:"Shortlet" };
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));

/* Contact details everywhere on the page */
$$("[data-wa]").forEach(a => {
  a.href = waLink(a.dataset.waMsg || "Hello Signature & Stone, I'd like to make an enquiry.");
  a.target = "_blank"; a.rel = "noopener";
});
$$("[data-wa-text]").forEach(el => el.textContent = CONFIG.whatsappDisplay);
$$("[data-ig]").forEach(a => { a.href = `https://instagram.com/${CONFIG.instagram}`; a.target = "_blank"; a.rel = "noopener"; });
$$("[data-ig-text]").forEach(el => el.textContent = "@" + CONFIG.instagram);
$$("[data-mail]").forEach(a => a.href = "mailto:" + CONFIG.email);
$$("[data-mail-text]").forEach(el => el.textContent = CONFIG.email);
$$("[data-office]").forEach(el => el.textContent = CONFIG.office);
$$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

/* Header: shadow after scrolling, mobile menu */
const head = $(".site-head");
const onScroll = () => head && head.classList.toggle("scrolled", scrollY > 10);
addEventListener("scroll", onScroll, { passive:true }); onScroll();
const menuBtn = $(".menu-btn"), nav = $("#nav");
if (menuBtn && nav) {
  const close = () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.textContent = "Menu"; };
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open)); menuBtn.textContent = open ? "Close" : "Menu";
  });
  $$("a", nav).forEach(a => a.addEventListener("click", close));
}

/* Property drawings, shown until real photos are added */
function drawing(shape, i) {
  const sky = ["#E7E2D8","#DEDAD1","#E4DFD4","#D9D5CC"][i % 4];
  const wall = "#FBFAF7", ink = "#1B1B1E", gold = "#B5894A", ground = "#BFB8AA";
  if (shape === "plot") {
    const pts = [[70,250],[115,85],[325,70],[345,238]];
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Drawing of a land plot"><rect width="400" height="300" fill="#D9D4C2"/>
      <path d="M0 210 Q120 180 220 205 T400 190 V300 H0Z" fill="#CFC8B2"/>
      <polygon points="${pts.join(" ")}" fill="#C7BE9F" stroke="${ink}" stroke-width="1.5" stroke-dasharray="7 6"/>
      ${pts.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${gold}"/>`).join("")}</svg>`;
  }
  let b = "";
  if (shape === "block") {
    b = `<rect x="110" y="50" width="180" height="185" fill="${wall}"/><rect x="104" y="44" width="192" height="10" fill="${ink}"/>`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++)
      b += `<rect x="${128 + c * 54}" y="${68 + r * 40}" width="38" height="24" fill="${(r + c + i) % 4 ? ink : gold}" opacity=".88"/>
            <rect x="${124 + c * 54}" y="${92 + r * 40}" width="46" height="4" fill="${ink}" opacity=".5"/>`;
  } else if (shape === "villa") {
    b = `<rect x="55" y="120" width="290" height="115" fill="${wall}"/><rect x="38" y="108" width="324" height="14" fill="${ink}"/>
      <rect x="115" y="68" width="170" height="42" fill="${wall}"/><rect x="103" y="58" width="194" height="12" fill="${ink}"/>
      ${[80,132,240,292].map(x => `<rect x="${x}" y="145" width="28" height="46" fill="${ink}" opacity=".88"/>`).join("")}
      <rect x="182" y="160" width="36" height="75" fill="${gold}"/>`;
  } else if (shape === "terrace") {
    for (let k = 0; k < 4; k++) { const x = 40 + k * 82;
      b += `<rect x="${x}" y="98" width="76" height="137" fill="${wall}"/><polygon points="${x - 3},100 ${x + 38},64 ${x + 79},100" fill="${ink}"/>
        <rect x="${x + 13}" y="116" width="21" height="26" fill="${ink}" opacity=".88"/><rect x="${x + 42}" y="116" width="21" height="26" fill="${ink}" opacity=".88"/>
        <rect x="${x + 28}" y="180" width="20" height="55" fill="${k % 2 ? gold : ink}"/>`; }
  } else {
    b = `<rect x="80" y="102" width="240" height="133" fill="${wall}"/><polygon points="64,106 200,46 336,106" fill="${ink}"/>
      <rect x="104" y="126" width="44" height="34" fill="${ink}" opacity=".88"/><rect x="178" y="126" width="44" height="34" fill="${ink}" opacity=".88"/>
      <rect x="252" y="126" width="44" height="34" fill="${ink}" opacity=".88"/><rect x="183" y="180" width="34" height="55" fill="${gold}"/>`;
  }
  return `<svg viewBox="0 0 400 300" role="img" aria-label="Drawing of the property"><rect width="400" height="300" fill="${sky}"/>
    <rect y="232" width="400" height="68" fill="${ground}"/>${b}</svg>`;
}

/* Listings with filters */
const grid = $("#grid");
const state = { type:"all", area:"all" };
const areaSel = $("#f-area"), heroArea = $("#h-area");
const areas = [...new Set(LISTINGS.map(p => p.area))].sort();
[areaSel, heroArea].forEach(sel => sel && areas.forEach(a => sel.insertAdjacentHTML("beforeend", `<option value="${esc(a)}">${esc(a)}</option>`)));

function renderListings() {
  if (!grid) return;
  const items = LISTINGS.filter(p => (state.type === "all" || p.type === state.type) && (state.area === "all" || p.area === state.area));
  if (!items.length) {
    grid.innerHTML = `<div class="empty"><h3>Nothing Listed for That Search Yet</h3>
      <p>We often have homes and land that aren't on the website. Send us your brief and we'll find options for you.</p>
      <a class="btn btn-gold" href="${waLink("Hello Signature & Stone, I'm looking for a property. My brief:")}" target="_blank" rel="noopener">Send My Brief on WhatsApp</a></div>`;
    return;
  }
  grid.innerHTML = items.map((p, i) => {
    const facts = [p.beds && `${p.beds} beds`, p.baths && `${p.baths} baths`, p.size].filter(Boolean);
    const pic = p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.title)} in ${esc(p.area)}" loading="lazy">` : drawing(p.shape, i);
    const ask = `Hello Signature & Stone, I'm interested in the ${p.title} in ${p.area}, ${p.city} (ref ${p.id}). Is it still available?`;
    return `<article class="card">
      <div class="card-pic">${pic}<span class="badge">${TYPE[p.type]}</span>${p.sample ? '<span class="sample">Sample</span>' : ""}</div>
      <div class="card-body">
        <p class="card-price">${naira(p.price)}${p.per ? ` <small>per ${p.per}</small>` : ""}</p>
        <h3>${esc(p.title)}</h3>
        <p class="card-where">${esc(p.area)}, ${esc(p.city)}</p>
        <ul class="card-facts">${facts.map(f => `<li>${esc(f)}</li>`).join("")}${p.note ? `<li class="note">${esc(p.note)}</li>` : ""}</ul>
        <div class="card-actions">
          <button class="btn btn-dark btn-sm" type="button" data-book="${p.id}">Book Inspection</button>
          <a class="btn-link" href="${waLink(ask)}" target="_blank" rel="noopener">Ask on WhatsApp</a>
        </div>
      </div>
    </article>`;
  }).join("");
}
function setType(t) {
  state.type = t;
  $$(".tab[data-type]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.type === t)));
  renderListings();
}
$$(".tab[data-type]").forEach(b => b.addEventListener("click", () => setType(b.dataset.type)));
areaSel && areaSel.addEventListener("change", e => { state.area = e.target.value; renderListings(); });
renderListings();

/* Hero search: sets the filters, then scrolls to the listings */
const heroForm = $("#hero-search");
if (heroForm) {
  $$(".hero-tab", heroForm).forEach(b => b.addEventListener("click", () => {
    if (b.disabled) return;
    $$(".hero-tab", heroForm).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  }));
  heroForm.addEventListener("submit", e => {
    e.preventDefault();
    const t = ($(".hero-tab[aria-pressed='true']", heroForm) || {}).dataset?.type || "all";
    state.area = heroArea.value; if (areaSel) areaSel.value = heroArea.value;
    setType(t);
    $("#properties").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
}

/* Booking form */
const bookForm = $("#book-form"), bookMsg = $("#book-msg"), propSel = $("#b-property");
if (propSel) LISTINGS.forEach(p => propSel.insertAdjacentHTML("beforeend",
  `<option value="${p.id}">${esc(p.title)}, ${esc(p.area)} (${p.id})</option>`));
const dateIn = $("#b-date");
if (dateIn) {
  const d = new Date(); d.setDate(d.getDate() + 1);
  dateIn.min = d.toISOString().slice(0, 10);
}
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-book]"); if (!btn) return;
  if (propSel) propSel.value = btn.dataset.book;
  $("#book").scrollIntoView({ behavior:"smooth" });
  setTimeout(() => $("#b-name") && $("#b-name").focus({ preventScroll:true }), 600);
});
if (bookForm) bookForm.addEventListener("submit", e => {
  e.preventDefault();
  const via = (e.submitter && e.submitter.dataset.via) || "wa";
  const d = Object.fromEntries(new FormData(bookForm));
  const missing = [];
  if (!d.name.trim()) missing.push("your name");
  if (!d.phone.trim()) missing.push("a phone number");
  if (!d.date) missing.push("a preferred date");
  if (missing.length) { bookMsg.classList.remove("ok"); bookMsg.textContent = "Add " + missing.join(", ").replace(/, ([^,]*)$/, " and $1") + " to book."; return; }
  bookMsg.textContent = "";
  const prop = propSel.value ? propSel.options[propSel.selectedIndex].text : "Not listed (general enquiry)";
  const date = new Date(d.date + "T12:00").toLocaleDateString("en-GB", { weekday:"long", day:"numeric", month:"long", year:"numeric" });
  const text = `Hello Signature & Stone, I'd like to book an inspection.\n\nName: ${d.name}\nPhone: ${d.phone}${d.email ? `\nEmail: ${d.email}` : ""}\nProperty: ${prop}\nDate: ${date}\nTime: ${d.time}\nInspection: ${d.mode}${d.notes ? `\n\nNotes: ${d.notes}` : ""}`;
  if (via === "wa") { const w = window.open(waLink(text), "_blank"); if (w) w.opener = null; else location.href = waLink(text); }
  else location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Inspection booking: " + prop)}&body=${encodeURIComponent(text)}`;
  bookMsg.classList.add("ok");
  bookMsg.textContent = via === "wa" ? "WhatsApp is opening with your booking filled in. Press send there to confirm." : "Your email app is opening with your booking filled in. Press send there to confirm.";
});

// =====================================================================
//  EDIT ONLY THIS BLOCK. Leave a field as "" to hide it.
// =====================================================================
const WEDDING_CONFIG = {
names: {
groom: "",
bride: "",
groomFamily: "",
brideFamily: "",
closingFamily: ""
},
invitation: {
intro: "",
message: "",
closingMessage: ""
},
wedding: {
date: "",          // "2026-12-20"
day: "",
time: "",          // "7:30 PM"
venue: "",
address: "",
cityCountry: "",
timeZone: "",      // optional: "Asia/Kolkata" or "+05:30"
mapsUrl: ""
},
events: [],        // { name, day, date, time, endTime, venue, address, description, dressCode, themeColor, photo, mapsUrl }
photos: [],        // "photo.jpg"  or  { src: "photo.jpg", caption: "Where we met" }
openingPhoto: "",
openingPhotoPosition: "center",
emblem: "floral",  // "floral" | "om" | "ganesh" | "none"
customEmblem: "",
theme: {
primary: "#1a0f33",
secondary: "#f0c3a8",
background: "#0f0820",
paper: "#fff7f1",
metallic: "#e9b996",
floral: "#f4a6c0",
text: "#2a1740",
card: "#fffaf6",
ink: "#fbeee6",
glow: "#8b5cf6",
nameFont: "\"Cormorant Garamond\", Georgia, serif",
headingFont: "\"Cormorant Garamond\", Georgia, serif",
bodyFont: "\"Manrope\", system-ui, sans-serif",
scriptFont: "\"Allura\", cursive"
},
music: {
mp3: "",
youtube: ""
},
celebration: {
title: "",
date: "",
time: "",
venue: "",
dressCode: ""
}
};
// =====================================================================

const $ = id => document.getElementById(id);
const text = value => typeof value === "string" ? value.trim() : "";
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const buzz = (ms = 10) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {} };
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const setText = (id, value) => {
const el = $(id);
if (!el) return;
const clean = text(value);
el.textContent = clean;
el.classList.toggle("hidden", !clean);
};

let toastTimer;
function toast(message) {
const el = $("toast");
el.textContent = message;
el.classList.add("show");
clearTimeout(toastTimer);
toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
}

/* ------------------------------------------------------------------ */
/*  Theme + emblem                                                    */
/* ------------------------------------------------------------------ */
function setTheme() {
const t = WEDDING_CONFIG.theme;
const root = document.documentElement;
["primary","secondary","background","paper","metallic","floral","text","card","ink","glow"].forEach(key => {
if (t[key]) root.style.setProperty("--" + key, t[key]);
});
if (t.nameFont) root.style.setProperty("--name-font", t.nameFont);
if (t.headingFont) root.style.setProperty("--heading-font", t.headingFont);
if (t.bodyFont) root.style.setProperty("--body-font", t.bodyFont);
if (t.scriptFont) root.style.setProperty("--script-font", t.scriptFont);
const meta = document.querySelector('meta[name="theme-color"]');
if (meta && t.primary) meta.setAttribute("content", t.primary);
}

function emblemSVG(type) {
if (text(WEDDING_CONFIG.customEmblem)) return `<img src="${esc(WEDDING_CONFIG.customEmblem)}" alt="" style="width:100%;height:100%;object-fit:contain;border-radius:50%">`;
if (!type || type === "none") return "";
if (type === "om") return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M26 41c-8 0-13-5-13-12 0-8 6-13 14-13 8 0 13 5 13 12 0 6-4 11-10 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="44" cy="16" r="3" stroke="currentColor" stroke-width="2"/><path d="M29 43c-2 7 2 13 9 13 7 0 11-5 11-11 0-5-3-8-8-8-4 0-7 2-9 5M51 25c4 2 6 5 6 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
if (type === "ganesh") return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 49c-10 0-17-7-17-16 0-8 6-15 17-15s17 7 17 15c0 9-7 16-17 16Z" stroke="currentColor" stroke-width="2"/><path d="M32 18c-1 8-7 12-13 11M32 18c1 8 7 12 13 11M25 35c3 3 11 3 14 0M32 34c-4 4-3 10 2 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 47C20 40 16 30 22 24c5-5 10-1 10 5 0-6 5-10 10-5 6 6 2 16-10 23Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="20" r="7" stroke="currentColor" stroke-width="2"/><path d="M32 13c-2-5 1-8 4-9M22 20c-5-2-8 1-9 4M42 20c5-2 8 1 9 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
}

function renderEmblems() {
document.querySelectorAll(".emblem-host").forEach(host => {
const svg = emblemSVG(WEDDING_CONFIG.emblem);
host.innerHTML = svg;
host.classList.toggle("hidden", !svg);
});
}

/* ------------------------------------------------------------------ */
/*  Dates                                                             */
/* ------------------------------------------------------------------ */
function parseYMD(value) {
const m = String(value || "").match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
return m ? { y: +m[1], m: +m[2], d: +m[3] } : null;
}

function formatDate(dateString) {
if (!dateString) return "";
const p = parseYMD(dateString);
const date = p ? new Date(p.y, p.m - 1, p.d) : new Date(dateString);   // local date: no timezone shift
if (Number.isNaN(date.getTime())) return String(dateString);
return date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function normalizeTime(time) {
const match = String(time || "").match(/(\d{1,2})(?:[:.](\d{2}))?\s*(AM|PM)?/i);
if (!match) return "09:00";
let hour = parseInt(match[1], 10);
const minute = match[2] || "00";
const meridiem = match[3];
if (meridiem) {
if (meridiem.toUpperCase() === "PM" && hour < 12) hour += 12;
if (meridiem.toUpperCase() === "AM" && hour === 12) hour = 0;
}
return `${String(hour).padStart(2, "0")}:${minute}`;
}

function tzOffsetMs(ts, timeZone) {
const f = new Intl.DateTimeFormat("en-US", { timeZone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
const p = Object.fromEntries(f.formatToParts(new Date(ts)).map(x => [x.type, x.value]));
return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - ts;
}

// Builds a real instant. Uses the wedding's time zone when given, otherwise the device's.
function buildDate(dateStr, timeStr, timeZone) {
const p = parseYMD(dateStr);
if (!p) return null;
const [hh, mm] = normalizeTime(timeStr).split(":").map(Number);
const tz = text(timeZone);
try {
if (/^[+-]\d{2}:?\d{2}$/.test(tz)) {
const sign = tz[0] === "-" ? -1 : 1;
const digits = tz.slice(1).replace(":", "");
const offset = sign * (parseInt(digits.slice(0, 2), 10) * 60 + parseInt(digits.slice(2), 10)) * 60000;
return new Date(Date.UTC(p.y, p.m - 1, p.d, hh, mm) - offset);
}
if (tz) {
const guess = Date.UTC(p.y, p.m - 1, p.d, hh, mm);
const first = guess - tzOffsetMs(guess, tz);
return new Date(guess - tzOffsetMs(first, tz));
}
} catch (_) { /* fall back to device time */ }
return new Date(p.y, p.m - 1, p.d, hh, mm);
}

/* ------------------------------------------------------------------ */
/*  Names                                                             */
/* ------------------------------------------------------------------ */
function setupNames() {
const c = WEDDING_CONFIG.names;
const groom = text(c.groom);
const bride = text(c.bride);
const couple = [groom, bride].filter(Boolean).join(" & ");

setText("groomName", groom);
setText("brideName", bride);
setText("groomFamily", c.groomFamily);
setText("brideFamily", c.brideFamily);
setText("scrollCouple", couple);
setText("closingCouple", couple);
setText("closingFamily", c.closingFamily);
setText("introText", WEDDING_CONFIG.invitation.intro);
setText("invitationMessage", WEDDING_CONFIG.invitation.message);
setText("closingMessage", WEDDING_CONFIG.invitation.closingMessage);
setText("openingNames", couple);
$("appTitle").textContent = couple || "Wedding Invitation";
if (couple) document.title = `${couple} · Wedding Invitation`;

const cover = $("coverNames");
if (groom || bride) {
cover.innerHTML = `${groom ? `<span>${esc(groom)}</span>` : ""}${groom && bride ? `<span class="cover-amp">&amp;</span>` : ""}${bride ? `<span>${esc(bride)}</span>` : ""}`;
} else {
cover.innerHTML = `<span>Wedding<br>Invitation</span>`;
}

if (!groom && !bride && !c.groomFamily && !c.brideFamily) setText("invitationMessage", "Your wedding invitation");
document.querySelector(".hero .ampersand").classList.toggle("hidden", !(groom && bride));
}

function setupOpeningPhoto() {
const photo = text(WEDDING_CONFIG.openingPhoto);
if (!photo) return;
document.documentElement.style.setProperty("--opening-photo", `url("${photo.replace(/"/g, "%22")}")`);
const openingPage = $("openingPage");
openingPage.style.backgroundPosition = WEDDING_CONFIG.openingPhotoPosition || "center";
document.querySelector(".invitation-section").style.backgroundPosition = WEDDING_CONFIG.openingPhotoPosition || "center";
}

/* ------------------------------------------------------------------ */
/*  Save the date: scroll, countdown, calendar                        */
/* ------------------------------------------------------------------ */
function setupSaveDate() {
const w = WEDDING_CONFIG.wedding;
if (!(w.date || w.time || w.venue || w.address)) return;
$("saveDate").classList.remove("hidden");

const dateText = formatDate(w.date);
const rows = [
dateText ? `<div class="sd-date">${esc(dateText)}</div>` : "",
text(w.day) ? `<div class="sd-small">${esc(w.day)}</div>` : "",
text(w.time) ? `<div class="sd-time">${esc(w.time)}</div>` : "",
text(w.venue) ? `<div class="sd-venue">${esc(w.venue)}</div>` : "",
text(w.address) ? `<div class="sd-small">${esc(w.address)}</div>` : "",
text(w.cityCountry) ? `<div class="sd-small">${esc(w.cityCountry)}</div>` : ""
].filter(Boolean);
$("scrollDetails").innerHTML = rows.join("");

startCountdown();

const card = $("scrollCard");
const tassel = $("tassel");
const hint = $("tasselHint");
const toggle = () => {
const open = card.classList.toggle("open");
tassel.setAttribute("aria-expanded", String(open));
tassel.classList.add("pulled");
setTimeout(() => tassel.classList.remove("pulled"), 260);
hint.classList.add("gone");
buzz(14);
};
tassel.addEventListener("click", toggle);
$("scrollCard").querySelector(".scroll-rod").addEventListener("click", toggle);

// Unroll once, the first time the screen is reached.
const once = new IntersectionObserver(entries => {
if (entries.some(e => e.isIntersecting) && !card.classList.contains("open")) {
setTimeout(() => { card.classList.add("open"); tassel.setAttribute("aria-expanded", "true"); hint.classList.add("gone"); }, 650);
once.disconnect();
}
}, { root: $("screens"), threshold: .6 });
once.observe($("saveDate"));

$("calendarButton").addEventListener("click", downloadMainCalendar);
}

function startCountdown() {
const w = WEDDING_CONFIG.wedding;
const target = buildDate(w.date, w.time || "09:00", w.timeZone);
if (!target) { $("countdown").classList.add("hidden"); return; }
const refs = { days: $("days"), hours: $("hours"), minutes: $("minutes"), seconds: $("seconds") };
const last = {};
const put = (key, value) => {
if (last[key] === value) return;
last[key] = value;
refs[key].textContent = value;
if (!reduceMotion && refs[key].animate) refs[key].animate(
[{ transform: "translateY(-35%)", opacity: 0 }, { transform: "none", opacity: 1 }],
{ duration: 380, easing: "cubic-bezier(.22,.9,.24,1)" });
};
const update = () => {
const remaining = Math.max(0, target.getTime() - Date.now());
put("days", String(Math.floor(remaining / 86400000)));
put("hours", String(Math.floor((remaining % 86400000) / 3600000)).padStart(2, "0"));
put("minutes", String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0"));
put("seconds", String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0"));
};
update();
setInterval(update, 1000);
}

/* ---- calendar (.ics) ---- */
const icsEscape = s => String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const icsStamp = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsDay = (y, m, d) => `${y}${String(m).padStart(2, "0")}${String(d).padStart(2, "0")}`;

function calendarContent({ name, date, time, endTime, venue, address, description, timeZone }) {
const p = parseYMD(date);
if (!p) return "";
let startLine, endLine;
if (text(time)) {
const start = buildDate(date, time, timeZone);
let end = text(endTime) ? buildDate(date, endTime, timeZone) : null;
if (!end || end <= start) end = new Date(start.getTime() + 3 * 3600000);
startLine = `DTSTART:${icsStamp(start)}`;
endLine = `DTEND:${icsStamp(end)}`;
} else {
const next = new Date(p.y, p.m - 1, p.d + 1);
startLine = `DTSTART;VALUE=DATE:${icsDay(p.y, p.m, p.d)}`;
endLine = `DTEND;VALUE=DATE:${icsDay(next.getFullYear(), next.getMonth() + 1, next.getDate())}`;
}
return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
`UID:${Date.now()}-${Math.random().toString(36).slice(2)}@wedding-invitation`,
`DTSTAMP:${icsStamp(new Date())}`,
`SUMMARY:${icsEscape(name || "Wedding")}`,
startLine, endLine,
`LOCATION:${icsEscape([venue, address].filter(Boolean).join(", "))}`,
`DESCRIPTION:${icsEscape(description || "Wedding celebration")}`,
"END:VEVENT", "END:VCALENDAR"].join("\r\n");
}

function saveCalendar(filename, data) {
if (!data) { toast("Date not available"); return; }
const url = URL.createObjectURL(new Blob([data], { type: "text/calendar;charset=utf-8" }));
const a = document.createElement("a");
a.href = url; a.download = filename;
document.body.appendChild(a);
a.click();
a.remove();
setTimeout(() => URL.revokeObjectURL(url), 4000);
toast("Added — open the file to save it");
buzz(12);
}

function downloadMainCalendar() {
const w = WEDDING_CONFIG.wedding;
const n = WEDDING_CONFIG.names;
const couple = [text(n.groom), text(n.bride)].filter(Boolean).join(" & ");
saveCalendar("wedding.ics", calendarContent({
name: couple ? `${couple} — Wedding` : "Wedding",
date: w.date, time: w.time, venue: w.venue, address: [w.address, w.cityCountry].filter(Boolean).join(", "),
description: WEDDING_CONFIG.invitation.message, timeZone: w.timeZone
}));
}

function downloadEventCalendar(event) {
saveCalendar(`${(text(event.name) || "wedding-event").replace(/[^\w-]+/g, "-")}.ics`, calendarContent({
name: text(event.name) || "Wedding Event",
date: event.date, time: event.time, endTime: event.endTime, venue: event.venue, address: event.address,
description: event.description, timeZone: WEDDING_CONFIG.wedding.timeZone
}));
}

/* ------------------------------------------------------------------ */
/*  Events + story carousels                                          */
/* ------------------------------------------------------------------ */
const mapsLink = (venue, address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([venue, address].filter(Boolean).join(", "))}`;
const isColor = v => /^#[0-9a-f]{3,8}$/i.test(v) || /^(rgb|hsl)a?\([\d\s.,%]+\)$/i.test(v) || /^[a-z]+$/i.test(v);

function setupEvents() {
const events = WEDDING_CONFIG.events.filter(e => e && (e.name || e.date || e.time || e.venue));
if (!events.length) return;
$("festivities").classList.remove("hidden");
const track = $("eventTrack");
const dots = $("eventDots");
track.innerHTML = "";
dots.innerHTML = "";

events.forEach((event, index) => {
const accent = isColor(text(event.themeColor)) ? text(event.themeColor) : "";
const meta = [formatDate(event.date) ? "" : text(event.day), formatDate(event.date), text(event.time) ? `From ${text(event.time)}${text(event.endTime) ? ` to ${text(event.endTime)}` : ""}` : "", text(event.venue)].filter(Boolean).map(esc).join("<br>");
const mapHref = event.mapsUrl || (text(event.address) ? mapsLink(event.venue, event.address) : "");
const card = document.createElement("article");
card.className = "event-card";
if (accent) card.style.setProperty("--accent", accent);
card.innerHTML = `
<div class="event-visual">
${text(event.day) ? `<span class="event-chip">${esc(event.day)}</span>` : ""}
${event.photo ? `<img src="${esc(event.photo)}" alt="" loading="lazy" draggable="false">` : ""}
<span>${esc(text(event.name) || "Celebration")}</span>
</div>
<div class="event-content">
${text(event.name) ? `<h3>${esc(text(event.name))}</h3>` : ""}
<div class="event-meta">${meta}</div>
${text(event.description) ? `<p class="event-description">${esc(text(event.description))}</p>` : ""}
${text(event.dressCode) || accent ? `<div class="event-extra">${text(event.dressCode) ? `<span class="chip">${esc(text(event.dressCode))}</span>` : ""}${accent ? `<span class="color-dot" style="background:${esc(accent)}" title="Theme colour"></span>` : ""}</div>` : ""}
${mapHref || text(event.date) ? `<div class="event-actions">
${mapHref ? `<a class="btn secondary-button" href="${esc(mapHref)}" target="_blank" rel="noopener">Location</a>` : ""}
${text(event.date) ? `<button class="btn primary-button event-calendar" type="button" data-event-index="${index}">Calendar</button>` : ""}
</div>` : ""}
</div>`;
track.appendChild(card);
if (events.length > 1) {
const dot = document.createElement("button");
dot.className = "dot"; dot.type = "button";
dot.setAttribute("aria-label", `Show ${text(event.name) || "event"} ${index + 1}`);
dots.appendChild(dot);
}
});

track.querySelectorAll(".event-calendar").forEach(button => {
button.addEventListener("click", () => downloadEventCalendar(events[Number(button.dataset.eventIndex)]));
});
setupCarousel("eventCarousel", "eventTrack", "eventDots", events.length);
}

function setupStory() {
const photos = WEDDING_CONFIG.photos.filter(p => p && (typeof p === "string" || p.src));
if (!photos.length) return;
$("story").classList.remove("hidden");
const track = $("storyTrack");
const dots = $("storyDots");
const sources = [];
photos.forEach((photo, index) => {
const src = typeof photo === "string" ? photo : photo.src;
const caption = typeof photo === "string" ? "" : text(photo.caption);
sources.push({ src, caption });
const card = document.createElement("article");
card.className = "story-card";
card.innerHTML = `<div class="story-image"><img src="${esc(src)}" alt="${esc(caption || `Wedding memory ${index + 1}`)}" loading="lazy" draggable="false">${caption ? `<div class="story-caption">${esc(caption)}</div>` : ""}</div>`;
track.appendChild(card);
if (photos.length > 1) {
const dot = document.createElement("button");
dot.className = "dot"; dot.type = "button";
dot.setAttribute("aria-label", `Show photo ${index + 1}`);
dots.appendChild(dot);
}
});
setupCarousel("storyCarousel", "storyTrack", "storyDots", photos.length, i => openLightbox(sources[i]));
}

/*
 * Gesture carousel: the track follows the finger, cards scale/fade/tilt continuously
 * by their distance from centre, release is flicked to the nearest card with an
 * eased tween. One requestAnimationFrame loop, transforms + opacity only.
 */
function setupCarousel(carouselId, trackId, dotsId, count, onTap) {
const carousel = $(carouselId);
const track = $(trackId);
const cards = Array.from(track.children);
const dots = Array.from($(dotsId).children);
let index = 0, offset = 0, step = 1, cardW = 0, tween = null;
let drag = null, suppressClick = false;

const base = i => (carousel.clientWidth - step) / 2 - i * step;   // step includes both side margins
const measure = () => {
cardW = cards[0].offsetWidth;
const gap = parseFloat(getComputedStyle(cards[0]).marginLeft) * 2;
step = cardW + gap;
};
const frame = o => {
offset = o;
track.style.transform = `translate3d(${o}px,0,0)`;
const centre = carousel.clientWidth / 2;
cards.forEach((card, i) => {
const signed = (o + i * step + step / 2 - centre) / step;
const d = Math.min(1, Math.abs(signed));
card.style.transform = `scale(${1 - .13 * d}) rotateY(${-Math.sign(signed) * d * 14}deg)`;
card.style.opacity = String(1 - .5 * d);
});
};
const ease = t => 1 - Math.pow(1 - t, 4);
const go = (i, animate = true) => {
index = Math.max(0, Math.min(count - 1, i));
dots.forEach((dot, n) => dot.classList.toggle("active", n === index));
if (arrows) { arrows.prev.disabled = index === 0; arrows.next.disabled = index === count - 1; }
cancelAnimationFrame(tween);
const from = offset, to = base(index);
if (!animate || reduceMotion || Math.abs(to - from) < .5) { frame(to); return; }
const t0 = performance.now(), dur = 560;
const tick = now => {
const t = Math.min(1, (now - t0) / dur);
frame(from + (to - from) * ease(t));
if (t < 1) tween = requestAnimationFrame(tick);
};
tween = requestAnimationFrame(tick);
};

let arrows = null;
if (count > 1) {
const mk = (cls, label, path) => {
const b = document.createElement("button");
b.className = `carousel-arrow ${cls}`; b.type = "button"; b.setAttribute("aria-label", label);
b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
return b;
};
arrows = { prev: mk("prev", "Previous", "M15 6l-6 6 6 6"), next: mk("next", "Next", "M9 6l6 6-6 6") };
arrows.prev.addEventListener("click", () => { go(index - 1); buzz(8); });
arrows.next.addEventListener("click", () => { go(index + 1); buzz(8); });
carousel.append(arrows.prev, arrows.next);
}
dots.forEach((dot, i) => dot.addEventListener("click", () => { go(i); buzz(8); }));

carousel.addEventListener("pointerdown", e => {
if (count < 2 || (e.pointerType === "mouse" && e.button !== 0) || e.target.closest(".carousel-arrow")) return;
cancelAnimationFrame(tween);
drag = { id: e.pointerId, x: e.clientX, y: e.clientY, start: offset, lastX: e.clientX, lastT: performance.now(), v: 0, active: false };
});
carousel.addEventListener("pointermove", e => {
if (!drag || e.pointerId !== drag.id) return;
const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
if (!drag.active) {
if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; }       // vertical: let the page scroll
drag.active = true;
carousel.classList.add("dragging");
try { carousel.setPointerCapture(e.pointerId); } catch (_) {}
}
const now = performance.now();
const dt = Math.max(1, now - drag.lastT);
drag.v = .8 * drag.v + .2 * ((e.clientX - drag.lastX) / dt);
drag.lastX = e.clientX; drag.lastT = now;
let o = drag.start + dx;
const lo = base(count - 1), hi = base(0);                       // rubber-band beyond the ends
if (o > hi) o = hi + (o - hi) * .35;
if (o < lo) o = lo + (o - lo) * .35;
frame(o);
});
const release = e => {
if (!drag || e.pointerId !== drag.id) return;
const wasActive = drag.active, v = drag.v;
drag = null;
carousel.classList.remove("dragging");
if (!wasActive) return;
suppressClick = true;
setTimeout(() => { suppressClick = false; }, 60);
const projected = offset + v * 220;
let target = Math.round((base(0) - projected) / step);
target = Math.max(index - 1, Math.min(index + 1, target));
if (target !== index) buzz(8);
go(target);
};
carousel.addEventListener("pointerup", release);
carousel.addEventListener("pointercancel", release);

// Taps: a side card centres itself; the centred card (story) opens the viewer.
carousel.addEventListener("click", e => {
if (suppressClick) { e.preventDefault(); e.stopPropagation(); return; }
const card = e.target.closest("article");
if (!card || !track.contains(card)) return;
const i = cards.indexOf(card);
if (i !== index) { e.preventDefault(); e.stopPropagation(); go(i); buzz(8); return; }
if (onTap && !e.target.closest("a,button")) onTap(i);
}, true);
carousel.addEventListener("keydown", e => {
if (e.key === "ArrowRight") { go(index + 1); e.preventDefault(); }
if (e.key === "ArrowLeft") { go(index - 1); e.preventDefault(); }
});

const relayout = () => { measure(); frame(base(index)); };
new ResizeObserver(relayout).observe(carousel);
measure();
go(0, false);
}

/* ---- lightbox ---- */
function setupLightbox() {
const box = $("lightbox");
const close = () => { box.classList.remove("open"); box.setAttribute("aria-hidden", "true"); };
box.addEventListener("click", close);
document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}
function openLightbox(item) {
const box = $("lightbox");
const img = $("lightboxImg");
img.src = item.src;
img.alt = item.caption || "Photo";
box.classList.add("open");
box.setAttribute("aria-hidden", "false");
buzz(8);
}

/* ------------------------------------------------------------------ */
/*  Celebration + location + share                                    */
/* ------------------------------------------------------------------ */
function setupCelebration() {
const c = WEDDING_CONFIG.celebration;
if (!(c.title || c.date || c.time || c.venue || c.dressCode)) return;
$("celebrationSection").classList.remove("hidden");
setText("celebrationTitle", c.title);
setText("celebrationDate", c.date ? formatDate(c.date) : "");
setText("celebrationTime", c.time);
setText("celebrationVenue", c.venue);
setText("celebrationDress", c.dressCode ? `Dress Code: ${c.dressCode}` : "");
}

function setupLocation() {
const w = WEDDING_CONFIG.wedding;
if (!w.venue && !w.address && !w.cityCountry) return;
$("location").classList.remove("hidden");
setText("locationName", w.venue);
const address = [w.address, w.cityCountry].filter(Boolean).join(", ");
setText("locationAddress", address);
const mapUrl = text(w.mapsUrl) || mapsLink("", address || w.venue);
$("directionsButton").href = mapUrl;
$("mapLink").href = mapUrl;
$("copyAddress").addEventListener("click", async () => {
const full = [text(w.venue), address].filter(Boolean).join(", ");
if (!full) return;
try {
if (navigator.clipboard && window.isSecureContext) {
await navigator.clipboard.writeText(full);
} else {
const ta = document.createElement("textarea");
ta.value = full; ta.style.cssText = "position:fixed;opacity:0";
document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
}
toast("Address copied");
buzz(12);
} catch (_) { toast("Copy unavailable"); }
});
}

function setupShare() {
$("shareButton").addEventListener("click", async () => {
const n = WEDDING_CONFIG.names;
const couple = [text(n.groom), text(n.bride)].filter(Boolean).join(" & ");
const data = { title: couple ? `${couple} — Wedding Invitation` : "Wedding Invitation", text: "You're invited!", url: location.href };
try {
if (navigator.share) { await navigator.share(data); return; }
await navigator.clipboard.writeText(location.href);
toast("Link copied");
} catch (_) { /* share sheet dismissed */ }
});
}

/* ------------------------------------------------------------------ */
/*  Music                                                             */
/* ------------------------------------------------------------------ */
let musicApi = { start() {} };
function setupMusic() {
const mp3 = text(WEDDING_CONFIG.music.mp3);
const youtube = text(WEDDING_CONFIG.music.youtube);
const control = $("musicControl");
const audio = $("music");
if (mp3) {
audio.src = mp3;
audio.preload = "auto";
audio.volume = .6;
control.classList.remove("hidden");
let wantPlaying = false;
const play = () => audio.play().then(() => { control.classList.add("playing"); control.setAttribute("aria-label", "Pause music"); }).catch(() => { wantPlaying = false; });
const pause = () => { audio.pause(); control.classList.remove("playing"); control.setAttribute("aria-label", "Play music"); };
control.addEventListener("click", () => { wantPlaying = !wantPlaying; wantPlaying ? play() : pause(); buzz(10); });
document.addEventListener("visibilitychange", () => {
if (document.hidden) audio.pause();
else if (wantPlaying) audio.play().catch(() => {});
});
musicApi.start = () => { wantPlaying = true; play(); };
} else if (youtube) {
control.classList.remove("hidden");
control.setAttribute("aria-label", "Open our song");
control.addEventListener("click", () => window.open(youtube, "_blank", "noopener"));
}
}

/* ------------------------------------------------------------------ */
/*  Ambient: petals, ripples                                          */
/* ------------------------------------------------------------------ */
function createPetals() {
const layer = $("petals");
const total = reduceMotion ? 0 : 14;
for (let i = 0; i < total; i++) {
const petal = document.createElement("i");
petal.className = "petal";
petal.style.left = `${Math.random() * 100}%`;
petal.style.setProperty("--duration", `${9 + Math.random() * 8}s`);
petal.style.setProperty("--delay", `${-Math.random() * 14}s`);
petal.style.setProperty("--drift", `${-90 + Math.random() * 180}px`);
petal.style.transform = `scale(${.7 + Math.random() * .7})`;
layer.appendChild(petal);
}
}

function setupRipples() {
document.addEventListener("pointerdown", e => {
const btn = e.target.closest(".btn");
if (!btn) return;
const r = btn.getBoundingClientRect();
const dot = document.createElement("span");
dot.className = "ripple";
dot.style.left = `${e.clientX - r.left}px`;
dot.style.top = `${e.clientY - r.top}px`;
btn.appendChild(dot);
dot.addEventListener("animationend", () => dot.remove());
}, { passive: true });
}

/* ------------------------------------------------------------------ */
/*  App shell: tab bar, scroll progress, reveal                       */
/* ------------------------------------------------------------------ */
const TAB_LABEL = { invitation: "Home", saveDate: "Date", festivities: "Events", story: "Moments", location: "Venue" };
const TAB_ICON = {
invitation: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
saveDate: '<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
festivities: '<path d="M11 3l1.9 5.4L18.3 10l-5.4 1.9L11 17.3 9.1 11.9 3.7 10l5.4-1.6Z"/><path d="M19 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7Z"/>',
story: '<rect x="3.5" y="6" width="17" height="14" rx="3.5"/><circle cx="12" cy="13" r="3.4"/><path d="M8.5 6l1.4-2.2h4.2L15.5 6"/>',
location: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>'
};

const visibleScreens = () => Array.from(document.querySelectorAll(".screen")).filter(s => !s.classList.contains("hidden"));

function scrollToScreen(el) {
if (!el) return;
$("screens").scrollTo({ top: el.offsetTop, behavior: reduceMotion ? "auto" : "smooth" });
}

function buildTabs() {
const nav = $("tabbar");
const seen = new Map();
visibleScreens().forEach(s => { if (!seen.has(s.dataset.tab)) seen.set(s.dataset.tab, s); });
const tabs = Array.from(seen.entries());
nav.innerHTML = `<div class="tab-track" style="--n:${tabs.length};--active:0"><i class="tab-pill"></i>${tabs.map(([key]) =>
`<button class="tab" type="button" data-tab="${key}" aria-label="${TAB_LABEL[key]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TAB_ICON[key]}</svg><span>${TAB_LABEL[key]}</span></button>`).join("")}</div>`;
const track = nav.querySelector(".tab-track");
const buttons = Array.from(nav.querySelectorAll(".tab"));
const setActive = key => {
const i = Math.max(0, tabs.findIndex(([k]) => k === key));
track.style.setProperty("--active", i);
buttons.forEach((b, n) => { b.classList.toggle("active", n === i); b.setAttribute("aria-current", n === i ? "page" : "false"); });
};
buttons.forEach((b, n) => b.addEventListener("click", () => { buzz(8); setActive(tabs[n][0]); scrollToScreen(tabs[n][1]); }));
setActive(tabs[0][0]);
// the middle of the viewport decides which tab is lit
const io = new IntersectionObserver(entries => {
entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.dataset.tab); });
}, { root: $("screens"), rootMargin: "-48% 0px -48% 0px" });
visibleScreens().forEach(s => io.observe(s));
}

function setupScrollProgress() {
const scroller = $("screens");
const bar = $("progress");
let ticking = false;
const paint = () => {
const max = scroller.scrollHeight - scroller.clientHeight;
bar.style.transform = `scaleX(${max > 0 ? scroller.scrollTop / max : 0})`;
ticking = false;
};
scroller.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
paint();
}

function setupReveal() {
const io = new IntersectionObserver(entries => {
entries.forEach(entry => entry.target.classList.toggle("in-view", entry.isIntersecting));
}, { root: $("screens"), threshold: .22 });
visibleScreens().forEach(s => io.observe(s));
}

function setupHeroHint() {
$("swipeHint").addEventListener("click", e => {
e.preventDefault();
const screens = visibleScreens();
scrollToScreen(screens[1] || screens[0]);
});
}

/* ------------------------------------------------------------------ */
/*  Opening book                                                      */
/* ------------------------------------------------------------------ */
function setupOpening() {
const book = $("book");
const stage = $("bookStage");
const opening = $("opening");
const app = $("app");
const hint = $("tapHint");
let opened = false;
const openBook = () => {
if (opened) return;
opened = true;
buzz(18);
book.classList.add("open");
hint.classList.add("gone");
setTimeout(() => stage.classList.add("zoomed"), 780);
setTimeout(() => {
$("screens").scrollTop = 0;
app.classList.add("ready");
opening.classList.add("leaving");
musicApi.start();
setTimeout(setupReveal, 60);
}, reduceMotion ? 300 : 1750);
setTimeout(() => opening.classList.add("hidden"), reduceMotion ? 500 : 2500);
};
book.addEventListener("click", openBook);
book.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBook(); } });
}

/* ------------------------------------------------------------------ */
/*  Boot                                                              */
/* ------------------------------------------------------------------ */
setTheme();
setupNames();
setupOpeningPhoto();
renderEmblems();
setupSaveDate();
setupEvents();
setupStory();
setupCelebration();
setupLocation();
setupShare();
setupLightbox();
setupMusic();
createPetals();
setupRipples();
buildTabs();
setupScrollProgress();
setupHeroHint();
setupOpening();

const hideLoader = () => $("loader").classList.add("done");
const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
Promise.race([fontsReady, new Promise(r => setTimeout(r, 1800))]).then(() => setTimeout(hideLoader, 350));
setTimeout(hideLoader, 3000);

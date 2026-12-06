/* Спатриум — логика киоска. Данные лежат в data.js */
(() => {
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = n => Number(n).toLocaleString("ru-RU") + " ₽";
const plural = n => { const a=n%10,b=n%100; return a==1&&b!=11?"программа":a>=2&&a<=4&&(b<10||b>=20)?"программы":"программ"; };
const has = k => PROGRAMS.some(p => p.cat === k);
const MAIN = ["her","him","two","classic"];
PROGRAMS.forEach((p,i) => p.id = i);

const photoOf = p => p.photo || PHOTOS[themeFor(p)] || "";
const coverOf = k => PHOTOS[CATS[k].cover] || "";

/* фото + рисунок под ним (если фото не загрузится — останется рисунок) */
function ph(src, theme, eager){
  return `<div class="ph"><div class="fallback">${svg(theme)}</div>${src?`<img src="${esc(src)}" alt="" ${eager?"":'loading="lazy"'} decoding="async" onload="this.classList.add('ok')" onerror="this.remove()">`:""}</div>`;
}
function stepsHTML(p){ return `<ul class="steps">${p.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`; }
function footHTML(p){ return `<div class="foot"><span class="time">${esc(p.time)}</span><span class="price">${fmt(p.price)}${p.per?`<small>${esc(p.per)}</small>`:""}</span></div>`; }

/* ---------- переходы между экранами ---------- */
let current = "home";
function go(id, update){
  const run = () => {
    update && update();
    $$(".screen").forEach(s => { const on = s.id === id; s.classList.toggle("is-active", on); s.setAttribute("aria-hidden", String(!on)); });
    current = id;
  };
  run();
}

/* ---------- главный экран ---------- */
function buildHome(){
  $("#doors").innerHTML = MAIN.map((k,i) => {
    const c = CATS[k], n = PROGRAMS.filter(p => p.cat === k).length;
    return `<button class="door" type="button" data-cat="${k}" style="--c:${c.color};--i:${i}">
      ${ph(coverOf(k), c.cover, true)}
      <div class="door-body">
        <span class="count">${n ? n+" "+plural(n) : "Уточните у администратора"}</span>
        <h2>${esc(c.title)}</h2>
        <p>${esc(c.lead)}</p>
        <span class="go">Смотреть →</span>
      </div>
    </button>`;
  }).join("");
  if (has("complex")) {
    const s = $("#strip"); s.hidden = false; s.dataset.cat = "complex";
    s.innerHTML = `<div><h2>${esc(CATS.complex.title)}</h2><span>${esc(CATS.complex.lead)}</span></div><b>Смотреть →</b>`;
  }
  $("#info").innerHTML = `<span><b>${esc(SETTINGS.address)}</b></span><span>${esc(SETTINGS.hours)}</span><span>${esc(SETTINGS.phone)}</span><span>Записаться можно у администратора</span>`;
  $("#tabs").innerHTML = Object.keys(CATS).filter(k => MAIN.includes(k) || has(k))
    .map(k => `<button class="tab" type="button" data-cat="${k}" style="--c:${CATS[k].color}">${esc(CATS[k].title)}</button>`).join("");
}

/* фон главного экрана: фото сменяют друг друга с медленным приближением */
let heroIdx = 0, heroTimer;
function heroNext(){
  const layers = $$(".hero-img"), list = HERO_PHOTOS.map(k => PHOTOS[k]).filter(Boolean);
  if (!list.length) return;
  const src = list[heroIdx++ % list.length];
  const img = new Image();
  img.onload = () => {
    const on = layers.find(l => l.classList.contains("on")), next = layers.find(l => l !== on);
    next.style.backgroundImage = `url("${src}")`;
    next.classList.remove("on"); void next.offsetWidth; next.classList.add("on");
    on && setTimeout(() => on.classList.remove("on"), 2400);
  };
  img.src = src;
}

/* ---------- раздел ---------- */
function openCat(k){
  const c = CATS[k]; if (!c) return;
  go("cat", () => {
    $("#cat").style.setProperty("--c", c.color);
    $("#catTitle").textContent = c.title;
    $("#catLead").textContent = c.lead;
    $("#catBannerImg").style.backgroundImage = coverOf(k) ? `url("${coverOf(k)}")` : "none";
    const bi = $("#catBannerImg"); bi.style.animation = "none"; void bi.offsetWidth; bi.style.animation = "";
    const list = PROGRAMS.filter(p => p.cat === k);
    $("#grid").innerHTML = list.length ? list.map((p,i) => `
      <button class="card" type="button" data-id="${p.id}" style="--c:${c.color};--i:${i}">
        ${ph(photoOf(p), themeFor(p))}
        <div class="body">
          <h3>${esc(p.name)}</h3>
          <p class="msg">${esc(p.msg)}</p>
          ${stepsHTML(p)}
          ${footHTML(p)}
        </div>
      </button>`).join("")
      : `<p class="empty">Программы этого раздела подскажет администратор.</p>`;
    $$(".tab").forEach(t => t.classList.toggle("on", t.dataset.cat === k));
    $("#cat").scrollTop = 0;
  });
}

/* ---------- подробно ---------- */
function openDetail(id){
  const p = PROGRAMS[id]; if (!p) return; const c = CATS[p.cat];
  $("#detailCard").style.setProperty("--c", c.color);
  $("#detailCard").innerHTML = `
    <button class="close" type="button" data-close aria-label="Закрыть">✕</button>
    ${ph(photoOf(p), themeFor(p), true)}
    <div class="body">
      <span class="cat-label">${esc(c.title)}</span>
      <h2>${esc(p.name)}</h2>
      <p class="msg">${esc(p.msg)}</p>
      ${stepsHTML(p)}
      ${footHTML(p)}
      <p class="note">Халат, полотенце, тапочки и одноразовое бельё входят в программу. Записаться можно у администратора.</p>
    </div>`;
  $("#detail").hidden = false;
}
function closeDetail(){ $("#detail").hidden = true; }

/* ---------- клики ---------- */
document.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) return closeDetail();
  const card = e.target.closest(".card[data-id]"); if (card) return openDetail(+card.dataset.id);
  const cat = e.target.closest("[data-cat]"); if (cat) { closeDetail(); return openCat(cat.dataset.cat); }
});
$("#back").addEventListener("click", () => { closeDetail(); go("home"); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeDetail(); });

/* ---------- полный экран, часы, экран не гаснет ---------- */
$$("[data-fullscreen]").forEach(b => b.addEventListener("click", async () => {
  try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); } catch(e){}
  wake();
}));
async function wake(){ try { await navigator.wakeLock?.request("screen"); } catch(e){} }
wake(); document.addEventListener("visibilitychange", () => { if (!document.hidden) wake(); });
function tick(){ const t = new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}); $$("[data-clock]").forEach(el => el.textContent = t); }
tick(); setInterval(tick, 15000);

/* ---------- слайд-шоу при бездействии ---------- */
let order = [], pos = 0, saverOn = false, slideTimer, idleTimer, homeTimer;
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; };
function nextSlide(){
  if (pos >= order.length) { const last = order[order.length-1]; order = shuffle(PROGRAMS); if (order[0] === last) order.push(order.shift()); pos = 0; }
  const p = order[pos++], c = CATS[p.cat], dur = SETTINGS.slideSeconds + 2;
  const stage = $("#saverStage");
  stage.insertAdjacentHTML("beforeend", `
    <div class="slide" style="--c:${c.color};--dur:${dur}s">
      ${ph(photoOf(p), themeFor(p), true)}
      <div class="slide-text">
        <span class="cat-label">${esc(c.title)}</span>
        <h2>${esc(p.name)}</h2>
        <p class="msg">${esc(p.msg)}</p>
        <div class="chips">${p.steps.map(s=>`<span>${esc(s)}</span>`).join("")}</div>
        ${footHTML(p)}
      </div>
    </div>`);
  const el = stage.lastElementChild;
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("on")));
  [...stage.children].slice(0,-1).forEach(old => { old.classList.remove("on"); setTimeout(() => old.remove(), 1700); });
  const bar = $("#saverBar"); bar.style.setProperty("--dur", SETTINGS.slideSeconds+"s"); bar.classList.remove("run"); void bar.offsetWidth; bar.classList.add("run");
  // подгрузить следующее фото заранее
  const nx = order[pos]; if (nx) { const i = new Image(); i.src = photoOf(nx); }
}
function startSaver(){
  if (saverOn) return; saverOn = true; closeDetail();
  order = shuffle(PROGRAMS); pos = 0; $("#saverStage").innerHTML = "";
  $("#saver").hidden = false; nextSlide();
  slideTimer = setInterval(nextSlide, SETTINGS.slideSeconds * 1000);
}
function stopSaver(){
  saverOn = false; clearInterval(slideTimer);
  $("#saver").hidden = true; $("#saverStage").innerHTML = "";
  go("home");
}
function activity(e){
  if (saverOn) { if (e && e.type !== "scroll") { e.preventDefault?.(); e.stopPropagation?.(); } stopSaver(); }
  clearTimeout(idleTimer); idleTimer = setTimeout(startSaver, SETTINGS.idleMinutes * 60000);
  clearTimeout(homeTimer); homeTimer = setTimeout(() => { if (!saverOn && current !== "home") { closeDetail(); go("home"); } }, SETTINGS.backToHomeSeconds * 1000);
}
["pointerdown","keydown","wheel","touchstart"].forEach(t => document.addEventListener(t, activity, {capture:true, passive:false}));
document.addEventListener("scroll", () => activity(), {capture:true, passive:true});
$("#saver").addEventListener("click", e => e.stopPropagation(), true);

/* ---------- лёгкий «пар» на фоне ---------- */
function ambient(){
  const cv = $("#ambient"), ctx = cv.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let W, H, dots;
  const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight;
    dots = Array.from({length: Math.round(W*H/60000)}, () => ({x:Math.random()*W, y:Math.random()*H, r:1+Math.random()*2.6, s:.15+Math.random()*.35, a:Math.random()*Math.PI*2})); };
  resize(); addEventListener("resize", resize);
  (function frame(){
    ctx.clearRect(0,0,W,H);
    for (const d of dots) {
      d.y -= d.s; d.a += .01; d.x += Math.sin(d.a)*.25;
      if (d.y < -10) { d.y = H + 10; d.x = Math.random()*W; }
      const g = ctx.createRadialGradient(d.x,d.y,0,d.x,d.y,d.r*4);
      g.addColorStop(0,"rgba(236,220,190,.35)"); g.addColorStop(1,"rgba(236,220,190,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d.x,d.y,d.r*4,0,7); ctx.fill();
    }
    requestAnimationFrame(frame);
  })();
}

/* ---------- запуск ---------- */
buildHome();
heroNext(); heroTimer = setInterval(heroNext, 14000);
ambient();
activity();
// заранее подгрузить все фото, чтобы слайд-шоу шло без задержек
setTimeout(() => Object.values(PHOTOS).forEach(src => { const i = new Image(); i.src = src; }), 2500);
// #saver в адресе — сразу показать слайд-шоу (для проверки)
if (location.hash === "#saver") startSaver();
addEventListener("hashchange", () => { if (location.hash === "#saver") startSaver(); });
})();

/* ============================================
   MAGIC COOKIE CLICKER — Game Logic
   ============================================ */
 
// ---- GAME STATE ----
const state = {
  cookies: 0,
  totalBaked: 0,
  clickPower: 1,
  cps: 0,
  buildings: [],
  upgrades: [],
};
 
// ---- BUILDINGS (Shop Items) ----
const BUILDINGS = [
  { id: 'cursor',    name: 'เคอร์เซอร์เวทย์',   icon: '🖱️', baseCost: 15,    baseCps: 0.1,  desc: 'คลิกเองได้ 0.1/วิ' },
  { id: 'grandma',  name: 'คุณยายอบขนม',       icon: '👵', baseCost: 100,   baseCps: 0.5,  desc: 'อบด้วยความรัก 0.5/วิ' },
  { id: 'farm',     name: 'ไร่คุกกี้',           icon: '🌾', baseCost: 500,   baseCps: 2,    desc: 'ปลูกวัตถุดิบ 2/วิ' },
  { id: 'mine',     name: 'เหมืองช็อกโกแลต',    icon: '⛏️', baseCost: 2000,  baseCps: 8,    desc: 'ขุดช็อก 8/วิ' },
  { id: 'factory',  name: 'โรงงานคุกกี้',        icon: '🏭', baseCost: 8000,  baseCps: 25,   desc: 'ผลิตจำนวนมาก 25/วิ' },
  { id: 'bank',     name: 'ธนาคารขนม',           icon: '🏦', baseCost: 40000, baseCps: 80,   desc: 'ดอกเบี้ยคุกกี้ 80/วิ' },
  { id: 'temple',   name: 'วิหารคุกกี้',         icon: '⛩️', baseCost: 200000,baseCps: 260,  desc: 'บูชาเทพคุกกี้ 260/วิ' },
  { id: 'wizard',   name: 'หอคอยพ่อมด',          icon: '🧙', baseCost: 1e6,   baseCps: 800,  desc: 'สาปคุกกี้เพิ่ม 800/วิ' },
  { id: 'portal',   name: 'พอร์ทัลคุกกี้',       icon: '🌀', baseCost: 5e6,   baseCps: 2500, desc: 'มิติคุกกี้ 2500/วิ' },
  { id: 'dragon',   name: 'มังกรคุกกี้',         icon: '🐉', baseCost: 5e7,   baseCps: 10000,desc: 'พ่นไฟอบขนม 10000/วิ' },
];
 
// ---- UPGRADES ----
const UPGRADES_DATA = [
  { id: 'click2',  name: 'นิ้วมนต์',         icon: '✋', cost: 100,    desc: 'คลิกพลังเพิ่มเป็น 2x', type: 'click',    multiplier: 2,   req: () => true },
  { id: 'click3',  name: 'กรงเล็บนักรบ',     icon: '🦅', cost: 1000,   desc: 'คลิกพลังเพิ่มเป็น 3x', type: 'click',    multiplier: 3,   req: () => state.totalBaked >= 500 },
  { id: 'click4',  name: 'พลังแห่งดวงดาว',   icon: '⭐', cost: 20000,  desc: 'คลิกพลังเพิ่มเป็น 5x', type: 'click',    multiplier: 5,   req: () => state.totalBaked >= 10000 },
  { id: 'granny2', name: 'แว่นคุณยาย',       icon: '👓', cost: 500,    desc: 'คุณยายอบเร็วขึ้น 2x',  type: 'building', target: 'grandma', multiplier: 2, req: () => getBuildingOwned('grandma') >= 1 },
  { id: 'farm2',   name: 'ปุ๋ยวิเศษ',        icon: '🌿', cost: 2500,   desc: 'ไร่ผลิตเพิ่ม 2x',      type: 'building', target: 'farm',    multiplier: 2, req: () => getBuildingOwned('farm') >= 1 },
  { id: 'mine2',   name: 'สว่านไฟฟ้า',       icon: '⚡', cost: 10000,  desc: 'เหมืองผลิตเพิ่ม 2x',   type: 'building', target: 'mine',    multiplier: 2, req: () => getBuildingOwned('mine') >= 1 },
  { id: 'factory2',name: 'ระบบออโตเมต',      icon: '🤖', cost: 50000,  desc: 'โรงงานผลิตเพิ่ม 2x',   type: 'building', target: 'factory', multiplier: 2, req: () => getBuildingOwned('factory') >= 1 },
  { id: 'allx2',   name: 'พรแห่งจักรวาล',    icon: '🌌', cost: 500000, desc: 'ทุกอย่างเพิ่ม 1.5x',   type: 'global',   multiplier: 1.5, req: () => state.totalBaked >= 100000 },
];
 
// ---- MILESTONES ----
const MILESTONES = [
  { id: 'm1',  label: 'First Cookie!',   icon: '🌟', req: 1 },
  { id: 'm2',  label: '100 คุกกี้',      icon: '🎉', req: 100 },
  { id: 'm3',  label: '1,000 คุกกี้',    icon: '🏅', req: 1000 },
  { id: 'm4',  label: '10,000 คุกกี้',   icon: '🥇', req: 10000 },
  { id: 'm5',  label: '100,000 คุกกี้',  icon: '💎', req: 100000 },
  { id: 'm6',  label: '1,000,000 คุกกี้',icon: '👑', req: 1000000 },
  { id: 'm7',  label: '1B คุกกี้',       icon: '🌠', req: 1e9 },
];
 
// ---- HELPERS ----
function getBuildingOwned(id) {
  const b = state.buildings.find(b => b.id === id);
  return b ? b.owned : 0;
}
 
function getBuildingCost(building) {
  return Math.floor(building.baseCost * Math.pow(1.15, building.owned));
}
 
function formatNum(n) {
  if (n >= 1e12) return (n / 1e12).toFixed(2) + ' ล้านล้าน';
  if (n >= 1e9)  return (n / 1e9).toFixed(2) + ' พันล้าน';
  if (n >= 1e6)  return (n / 1e6).toFixed(2) + ' ล้าน';
  if (n >= 1e3)  return (n / 1e3).toFixed(2) + 'K';
  return Math.floor(n).toLocaleString();
}
 
function calcCps() {
  let total = 0;
  let globalMult = 1;
 
  // Global multiplier from upgrades
  state.upgrades.forEach(uid => {
    const upg = UPGRADES_DATA.find(u => u.id === uid);
    if (upg && upg.type === 'global') globalMult *= upg.multiplier;
  });
 
  state.buildings.forEach(b => {
    let bMult = 1;
    state.upgrades.forEach(uid => {
      const upg = UPGRADES_DATA.find(u => u.id === uid);
      if (upg && upg.type === 'building' && upg.target === b.id) bMult *= upg.multiplier;
    });
    total += b.owned * b.baseCps * bMult;
  });
 
  return total * globalMult;
}
 
function calcClickPower() {
  let base = 1;
  let globalMult = 1;
  state.upgrades.forEach(uid => {
    const upg = UPGRADES_DATA.find(u => u.id === uid);
    if (upg && upg.type === 'click') {
      // Stack multiplicatively for highest bought
      if (upg.multiplier > base) base = upg.multiplier;
    }
    if (upg && upg.type === 'global') globalMult *= upg.multiplier;
  });
  // Also add 0.1 per cursor owned
  const cursors = getBuildingOwned('cursor');
  return (base + cursors * 0.05) * globalMult;
}
 
// ---- INIT ----
function initBuildings() {
  state.buildings = BUILDINGS.map(b => ({ ...b, owned: 0 }));
}
 
function initUpgrades() {
  state.upgrades = [];
}
 
// ---- RENDER ----
function renderStats() {
  const cc = document.getElementById('cookie-count');
  const tb = document.getElementById('total-baked');
  const cp = document.getElementById('click-power');
  const cpsEl = document.getElementById('cps-display');
 
  cc.textContent = formatNum(state.cookies);
  tb.textContent = formatNum(state.totalBaked);
  cp.textContent = formatNum(state.clickPower);
  cpsEl.textContent = formatNum(state.cps) + ' คุกกี้/วิ';
}
 
function renderShop() {
  const container = document.getElementById('shop-items');
  container.innerHTML = '';
 
  state.buildings.forEach(b => {
    const cost = getBuildingCost(b);
    const canAfford = state.cookies >= cost;
 
    const item = document.createElement('div');
    item.className = 'shop-item' + (canAfford ? ' affordable' : ' disabled');
    item.innerHTML = `
      <div class="item-icon">${b.icon}</div>
      <div class="item-info">
        <div class="item-name">${b.name}</div>
        <div class="item-desc">${b.desc}</div>
      </div>
      <div class="item-cost-col">
        <div class="item-cost">🍪 ${formatNum(cost)}</div>
        <div class="item-owned">มี: ${b.owned}</div>
      </div>
    `;
    if (canAfford) {
      item.addEventListener('click', () => buyBuilding(b.id));
    }
    container.appendChild(item);
  });
}
 
function renderUpgrades() {
  const container = document.getElementById('upgrades-list');
  container.innerHTML = '';
 
  UPGRADES_DATA.forEach(upg => {
    const bought = state.upgrades.includes(upg.id);
    const visible = upg.req();
    if (!visible && !bought) return;
 
    const canAfford = state.cookies >= upg.cost;
    let cls = 'upgrade-item';
    if (bought) cls += ' bought';
    else if (canAfford) cls += ' affordable';
    else cls += ' disabled';
 
    const item = document.createElement('div');
    item.className = cls;
    item.innerHTML = `
      <div class="upgrade-icon">${upg.icon}</div>
      <div class="upgrade-info">
        <div class="upgrade-name">${upg.name}${bought ? ' ✅' : ''}</div>
        <div class="upgrade-desc">${upg.desc}</div>
      </div>
      ${!bought ? `<div class="upgrade-cost">🍪 ${formatNum(upg.cost)}</div>` : ''}
    `;
    if (!bought && canAfford) {
      item.addEventListener('click', () => buyUpgrade(upg.id));
    }
    container.appendChild(item);
  });
}
 
function renderMilestones() {
  const list = document.getElementById('milestones-list');
  list.innerHTML = '';
 
  MILESTONES.forEach(m => {
    const achieved = state.totalBaked >= m.req;
    const el = document.createElement('div');
    el.className = 'milestone' + (achieved ? ' achieved' : '');
    el.innerHTML = `
      <span class="milestone-icon">${achieved ? m.icon : '🔒'}</span>
      <span>${m.label} ${!achieved ? '(' + formatNum(m.req) + ')' : ''}</span>
    `;
    list.appendChild(el);
  });
}
 
function renderAll() {
  state.cps = calcCps();
  state.clickPower = calcClickPower();
  renderStats();
  renderShop();
  renderUpgrades();
  renderMilestones();
}
 
// ---- ACTIONS ----
function buyBuilding(id) {
  const b = state.buildings.find(b => b.id === id);
  if (!b) return;
  const cost = getBuildingCost(b);
  if (state.cookies < cost) return;
 
  state.cookies -= cost;
  b.owned += 1;
  showToast(`ซื้อ ${b.icon} ${b.name} แล้ว!`);
  renderAll();
}
 
function buyUpgrade(id) {
  const upg = UPGRADES_DATA.find(u => u.id === id);
  if (!upg || state.upgrades.includes(id)) return;
  if (state.cookies < upg.cost) return;
 
  state.cookies -= upg.cost;
  state.upgrades.push(id);
  showToast(`อัพเกรด ${upg.icon} ${upg.name} สำเร็จ!`);
  renderAll();
}
 
// ---- COOKIE CLICK ----
let lastClickBump = 0;
function onCookieClick(e) {
  state.cookies += state.clickPower;
  state.totalBaked += state.clickPower;
 
  // Spawn popup
  spawnClickPopup(e, state.clickPower);
 
  // Wobble cookie
  const btn = document.getElementById('cookie-btn');
  btn.classList.remove('wobble');
  void btn.offsetWidth;
  btn.classList.add('wobble');
 
  // Bump stat
  const now = Date.now();
  if (now - lastClickBump > 80) {
    const el = document.getElementById('cookie-count');
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
    lastClickBump = now;
  }
 
  renderStats();
  renderShop();
  renderUpgrades();
  renderMilestones();
}
 
function spawnClickPopup(e, amount) {
  const container = document.getElementById('popups-container');
  const rect = container.getBoundingClientRect();
  const x = (e.clientX || e.touches?.[0]?.clientX || rect.left + rect.width / 2) - rect.left;
  const y = (e.clientY || e.touches?.[0]?.clientY || rect.top + rect.height / 2) - rect.top;
 
  const popup = document.createElement('div');
  popup.className = 'click-popup';
  popup.textContent = '+' + formatNum(amount);
  popup.style.left = (x + (Math.random() * 30 - 15)) + 'px';
  popup.style.top  = (y + (Math.random() * 20 - 10)) + 'px';
  container.appendChild(popup);
 
  popup.addEventListener('animationend', () => popup.remove());
}
 
// ---- TOAST ----
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}
 
// ---- PARTICLES ----
function spawnParticles() {
  const container = document.getElementById('particles');
  const symbols = ['🍪', '✨', '⭐', '🌟', '💫', '🧁', '🍩'];
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const p = document.createElement('div');
      p.className = 'particle';
      p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      p.style.left   = Math.random() * 100 + 'vw';
      p.style.bottom = '-2rem';
      p.style.animationDuration = (4 + Math.random() * 6) + 's';
      p.style.animationDelay   = (Math.random() * 8) + 's';
      p.style.fontSize = (0.6 + Math.random() * 1) + 'rem';
      container.appendChild(p);
      p.addEventListener('animationend', () => p.remove());
    }, i * 600);
  }
}
 
// ---- GAME LOOP (CPS tick) ----
let lastTick = Date.now();
function gameTick() {
  const now = Date.now();
  const dt = (now - lastTick) / 1000;
  lastTick = now;
 
  if (state.cps > 0) {
    const earned = state.cps * dt;
    state.cookies += earned;
    state.totalBaked += earned;
    renderStats();
  }
 
  // Periodically re-render shop affordability
  renderShop();
  renderUpgrades();
 
  requestAnimationFrame(gameTick);
}
 
// Milestone notification tracking
const notifiedMilestones = new Set();
function checkMilestones() {
  MILESTONES.forEach(m => {
    if (!notifiedMilestones.has(m.id) && state.totalBaked >= m.req) {
      notifiedMilestones.add(m.id);
      showToast(m.icon + ' สำเร็จ! ' + m.label);
      renderMilestones();
    }
  });
}
setInterval(checkMilestones, 500);
 
// Particle interval
setInterval(spawnParticles, 8000);
 
// ---- START ----
initBuildings();
initUpgrades();
renderAll();
spawnParticles();
 
const cookieBtn = document.getElementById('cookie-btn');
cookieBtn.addEventListener('click', onCookieClick);
cookieBtn.addEventListener('touchstart', (e) => { e.preventDefault(); onCookieClick(e); }, { passive: false });
 
requestAnimationFrame(gameTick);
 

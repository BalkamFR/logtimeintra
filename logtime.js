// --- CONFIGURATION ---
const UID = "u-s4t2ud-f03601c98c248d266a0ff1ad9fa690660dcc1e4a73f3db5d5210d98f44123e26";
const SECRET = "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";

// --- CSS (DESIGN PURE GLASS) ---
const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=JetBrains+Mono:wght@500&display=swap');

  :root {
    --glass-bg: rgba(18, 18, 24, 0.95);
    --glass-border: rgba(255, 255, 255, 0.1);
    --accent: #00babc;
    --text-main: #ffffff;
    --text-muted: #8b8b9b;
    --danger: #ff4757;
    --success: #2ed573;
  }

  #lgt-card {
    position: fixed; bottom: 30px; right: 30px; width: 340px;
    background: var(--glass-bg);
    backdrop-filter: blur(25px); -webkit-backdrop-filter: blur(25px);
    border: 1px solid var(--glass-border);
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05) inset;
    color: var(--text-main);
    font-family: 'Inter', sans-serif;
    z-index: 999999;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    opacity: 0; animation: lgt-fadein 0.6s forwards 0.2s;
  }
  
  @keyframes lgt-fadein { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

  /* HEADER */
  .lgt-header { padding: 20px 20px 10px 20px; display: flex; justify-content: space-between; align-items: flex-start; }
  .lgt-title-group { display: flex; flex-direction: column; }
  .lgt-label { font-size: 10px; font-weight: 800; letter-spacing: 1px; color: var(--text-muted); text-transform: uppercase; margin-bottom: 4px; }
  .lgt-time { 
    font-family: 'JetBrains Mono', monospace; font-size: 28px; font-weight: 700; 
    background: linear-gradient(135deg, #fff 0%, #aaa 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }

  .lgt-controls { display: flex; gap: 8px; }
  .lgt-icon-btn {
    width: 28px; height: 28px; display: flex; align-items: center; justify-content: center;
    border-radius: 8px; background: rgba(255,255,255,0.05); cursor: pointer;
    transition: 0.2s; color: var(--text-muted); font-size: 14px;
  }
  .lgt-icon-btn:hover { background: rgba(255,255,255,0.1); color: #fff; transform: scale(1.05); }

  /* TABS */
  .lgt-tabs { display: flex; background: rgba(0,0,0,0.2); margin: 10px 20px; padding: 4px; border-radius: 10px; }
  .lgt-tab {
    flex: 1; text-align: center; padding: 8px; font-size: 11px; font-weight: 600; border-radius: 8px;
    cursor: pointer; color: var(--text-muted); transition: all 0.3s ease;
  }
  .lgt-tab.active { background: rgba(255,255,255,0.1); color: #fff; }

  #lgt-content-wrapper { max-height: 600px; transition: max-height 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
  #lgt-card.collapsed #lgt-content-wrapper { max-height: 0; }
  #lgt-card.collapsed #lgt-toggle { transform: rotate(180deg); }

  .lgt-view { display: none; padding: 0 20px 20px 20px; animation: lgt-slide 0.3s ease; }
  .lgt-view.active { display: block; }
  @keyframes lgt-slide { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: translateX(0); } }

  /* STATS */
  .lgt-stats-row { display: flex; gap: 10px; margin-bottom: 10px; }
  .lgt-stat-card {
    flex: 1; background: rgba(255,255,255,0.03); padding: 12px; border-radius: 12px;
    display: flex; flex-direction: column; border: 1px solid rgba(255,255,255,0.02);
  }
  .lgt-stat-label { font-size: 10px; color: var(--text-muted); margin-bottom: 4px; text-transform: uppercase; font-weight: 600; }
  .lgt-stat-val { font-size: 15px; font-weight: 700; color: #fff; }
  .lgt-stat-danger { color: var(--danger); text-shadow: 0 0 10px rgba(255, 71, 87, 0.3); }

  .lgt-lvl-container { background: rgba(255,255,255,0.03); padding: 15px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.02); }
  .lgt-lvl-info { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; margin-bottom: 8px; color: #ccc; }
  .lgt-track { width: 100%; height: 6px; background: rgba(0,0,0,0.3); border-radius: 3px; overflow: hidden; }
  .lgt-fill { height: 100%; width: 0%; background: var(--accent); transition: width 1s ease; box-shadow: 0 0 10px var(--accent-glow); }

  /* FRIEND LIST */
  .lgt-input-group { display: flex; margin-bottom: 15px; }
  #lgt-add-input {
    flex: 1; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1);
    border-radius: 8px; padding: 8px 12px; color: #fff; font-size: 12px; outline: none;
  }
  #lgt-add-btn { margin-left: 8px; background: var(--accent); border: none; border-radius: 8px; width: 32px; font-weight: 800; cursor: pointer; }

  .lgt-list { max-height: 280px; overflow-y: auto; padding-right: 5px; }
  .lgt-list::-webkit-scrollbar { width: 4px; }
  .lgt-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }

  /* FRIEND ITEM STYLE (HYBRID) */
  .lgt-friend {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 14px; margin-bottom: 8px; border-radius: 12px;
    background-color: rgba(255,255,255,0.05);
    background-size: cover; background-position: center;
    border: 1px solid rgba(255,255,255,0.05);
    transition: transform 0.2s; cursor: pointer;
    position: relative; overflow: hidden; z-index: 1;
  }
  /* Dark Overlay */
  .lgt-friend::before {
      content: ''; position: absolute; top:0; left:0; right:0; bottom:0;
      background: linear-gradient(90deg, rgba(14, 14, 18, 0.95) 0%, rgba(14, 14, 18, 0.6) 100%);
      z-index: -1;
  }
  .lgt-friend:hover { transform: translateX(3px); border-color: rgba(255,255,255,0.2); }

  .lgt-f-left { display: flex; align-items: center; gap: 10px; }
  .lgt-avatar { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(255,255,255,0.1); background: #000; }
  .lgt-f-info { display: flex; flex-direction: column; }
  .lgt-f-name { font-weight: 800; font-size: 13px; color: #fff; text-shadow: 0 1px 3px rgba(0,0,0,0.8); }
  .lgt-f-status { font-size: 9px; color: rgba(255,255,255,0.7); margin-top: 2px; display: flex; align-items: center; gap: 4px; font-weight: 600; }
  .status-dot { width: 6px; height: 6px; border-radius: 50%; background: #555; }
  .is-online .status-dot { background: var(--success); box-shadow: 0 0 8px var(--success); }
  .is-online .lgt-f-status { color: var(--success); }
  .lgt-f-right { text-align: right; display: flex; align-items: center; gap: 10px; }
  .lgt-f-meta { display: flex; flex-direction: column; align-items: flex-end; }
  .lgt-f-lvl { color: var(--accent); font-weight: 800; font-size: 11px; text-shadow: 0 1px 3px rgba(0,0,0,0.8); }
  .lgt-f-hours { font-size: 10px; color: rgba(255,255,255,0.9); font-family: 'JetBrains Mono'; font-weight: bold; }
  .lgt-del { opacity: 0; color: #fff; font-size: 18px; padding: 4px; transition: 0.2s; cursor: pointer; }
  .lgt-friend:hover .lgt-del { opacity: 0.6; }
  .lgt-friend:hover .lgt-del:hover { opacity: 1; color: var(--danger); }

  .lgt-footer { padding: 12px; text-align: center; font-size: 10px; color: rgba(255,255,255,0.2); border-top: 1px solid rgba(255,255,255,0.05); background: rgba(0,0,0,0.2); cursor: pointer; }
  .lgt-footer:hover { color: var(--accent); }
`;
document.head.appendChild(style);

// --- HTML ---
const card = document.createElement('div');
card.id = 'lgt-card';
if (localStorage.getItem('42_lgt_collapsed') === 'true') card.classList.add('collapsed');

card.innerHTML = `
  <div class="lgt-header">
    <div class="lgt-title-group">
        <span id="lgt-context-label" class="lgt-label">DASHBOARD</span>
        <div id="lgt-time" class="lgt-time">--h --m</div>
    </div>
    <div class="lgt-controls">
      <div id="lgt-refresh" class="lgt-icon-btn" title="Rafraîchir">↻</div>
      <div id="lgt-toggle" class="lgt-icon-btn" title="Toggle">▲</div>
    </div>
  </div>
  
  <div id="lgt-content-wrapper">
    <div class="lgt-tabs">
        <div id="tab-main" class="lgt-tab active" data-target="view-me">Moi</div>
        <div class="lgt-tab" data-target="view-friends">Amis</div>
    </div>
    
    <div id="view-me" class="lgt-view active">
        <div class="lgt-stats-row">
            <div class="lgt-stat-card"><span class="lgt-stat-label">Wallet</span><span id="lgt-wallet" class="lgt-stat-val">-</span></div>
            <div class="lgt-stat-card"><span class="lgt-stat-label">Points</span><span id="lgt-points" class="lgt-stat-val">-</span></div>
        </div>
        <div class="lgt-stats-row"><div class="lgt-stat-card"><span class="lgt-stat-label">Blackhole</span><span id="lgt-bh" class="lgt-stat-val">...</span></div></div>
        <div class="lgt-lvl-container">
            <div class="lgt-lvl-info"><span id="lgt-lvl-num">Level -</span><span id="lgt-lvl-pct">-%</span></div>
            <div class="lgt-track"><div id="lgt-bar" class="lgt-fill"></div></div>
        </div>
    </div>

    <div id="view-friends" class="lgt-view">
        <div class="lgt-input-group">
            <input type="text" id="lgt-add-input" placeholder="Ajouter login..." />
            <button id="lgt-add-btn">+</button>
        </div>
        <div id="lgt-friend-list" class="lgt-list"></div>
    </div>
    <div class="lgt-footer" id="lgt-footer-text">...</div>
  </div>
`;
document.body.appendChild(card);

// --- UTILS ---
const CACHE_KEY = '42_lgt_pure_v8';
const delay = ms => new Promise(res => setTimeout(res, ms));

function stringToColor(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
    const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
    return '#' + "00000".substring(0, 6 - c.length) + c;
}

function getCache() { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); } catch(e) { return {}; } }
function setCache(data) { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); }
function updateCache(login, data) {
    const c = getCache();
    c[login] = { ...c[login], ...data, ts: Date.now() };
    setCache(c);
}

// --- INTERACTION ---
document.querySelectorAll('.lgt-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.lgt-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.lgt-view').forEach(v => v.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.target).classList.add('active');
        if(tab.dataset.target === 'view-friends') loadFriendsData();
    });
});
document.getElementById('lgt-toggle').onclick = () => {
    const el = document.getElementById('lgt-card');
    el.classList.toggle('collapsed');
    localStorage.setItem('42_lgt_collapsed', el.classList.contains('collapsed'));
};

async function getToken() {
  let t = JSON.parse(localStorage.getItem('42_local_token'));
  if (t && t.access_token && t.expires_at > Date.now()/1000 + 60) return t.access_token;
  const res = await fetch("https://api.intra.42.fr/oauth/token", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ grant_type: "client_credentials", client_id: UID, client_secret: SECRET })
  });
  if (!res.ok) return null;
  const d = await res.json();
  localStorage.setItem('42_local_token', JSON.stringify({ access_token: d.access_token, expires_at: (Date.now()/1000) + d.expires_in }));
  return d.access_token;
}

function autoDetectUser() {
    const dataLoginEl = document.querySelector('[data-login]');
    if(dataLoginEl) return dataLoginEl.getAttribute('data-login');
    const profileLink = document.querySelector('a[href^="/users/"]');
    if(profileLink) { const parts = profileLink.getAttribute('href').split('/'); if(parts[2]) return parts[2]; }
    return null;
}

// --- CORE DASHBOARD ---
async function updateDashboard() {
    let owner = localStorage.getItem('42_dash_owner');
    if(!owner) { const d = autoDetectUser(); if(d) { owner = d; localStorage.setItem('42_dash_owner', owner.toLowerCase()); } }
    if(!owner && !window.location.pathname.includes('/auth/')) document.getElementById('lgt-footer-text').innerText = "Définir login";

    const path = window.location.pathname.split('/');
    const target = (path[1] === 'users' && path[2]) ? path[2] : (owner || null);
    if(!target) return;

    const isMe = (owner && target === owner);
    document.getElementById('lgt-context-label').innerText = isMe ? "MON LOGTIME" : target;
    document.getElementById('tab-main').innerText = isMe ? "Moi" : target;
    if(owner) document.getElementById('lgt-footer-text').innerText = isMe ? `Connecté: ${owner}` : `Visite: ${target}`;

    const token = await getToken();
    if(!token) return;

    // Logtime
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString();
    
    fetch(`https://api.intra.42.fr/v2/users/${target}/locations?range[begin_at]=${start},${end}&per_page=100`, { headers: { 'Authorization': `Bearer ${token}` }})
    .then(r=>r.json()).then(d => {
        if(Array.isArray(d)) {
            const ms = d.reduce((a, l) => a + ((l.end_at?new Date(l.end_at):new Date()) - new Date(l.begin_at)), 0);
            const h = Math.floor(ms/3600000);
            const m = Math.floor((ms%3600000)/60000);
            document.getElementById('lgt-time').innerText = `${h}h ${m}m`;
        }
    }).catch(console.error);

    // Stats
    fetch(`https://api.intra.42.fr/v2/users/${target}`, { headers: { 'Authorization': `Bearer ${token}` }})
    .then(r=>r.json()).then(d => {
        document.getElementById('lgt-wallet').innerText = `${d.wallet} ₳`;
        document.getElementById('lgt-points').innerText = d.correction_point;
        let c = d.cursus_users.find(x => x.cursus.slug === "42cursus") || d.cursus_users[0];
        if(c) {
            document.getElementById('lgt-lvl-num').innerText = `Level ${Number(c.level).toFixed(2)}`;
            const pct = (c.level % 1) * 100;
            document.getElementById('lgt-lvl-pct').innerText = `${pct.toFixed(0)}%`;
            document.getElementById('lgt-bar').style.width = `${pct}%`;
            if(c.blackholed_at) {
                const days = Math.ceil((new Date(c.blackholed_at) - new Date()) / 86400000);
                const bh = document.getElementById('lgt-bh');
                bh.innerText = days < 0 ? "Absorbé" : `${days} jours`;
                bh.className = days < 30 ? 'lgt-stat-val lgt-stat-danger' : 'lgt-stat-val';
            }
        }
    }).catch(console.error);
}

// --- AMIS (HYBRID V6) ---
function getFriends() { return JSON.parse(localStorage.getItem('42_friend_list') || '[]'); }
function addFriend(l) { const list = getFriends(); if(!list.includes(l)) { list.push(l); localStorage.setItem('42_friend_list', JSON.stringify(list)); loadFriendsData(); } }
function removeFriend(l) { localStorage.setItem('42_friend_list', JSON.stringify(getFriends().filter(x => x !== l))); loadFriendsData(); }

async function loadFriendsData() {
    const listEl = document.getElementById('lgt-friend-list');
    let friends = getFriends();
    const cache = getCache();
    
    // Sort: Online first
    friends.sort((a, b) => {
        const locA = (cache[a] && cache[a].loc) ? 1 : 0;
        const locB = (cache[b] && cache[b].loc) ? 1 : 0;
        if (locA !== locB) return locB - locA;
        return a.localeCompare(b);
    });

    listEl.innerHTML = '';
    if(friends.length === 0) { listEl.innerHTML = '<div style="text-align:center; padding:20px; color:#555; font-size:11px;">Aucun ami suivi</div>'; return; }

    // RENDER (Offline first)
    friends.forEach(f => {
        const c = cache[f] || {};
        const isOnline = !!c.loc;
        const div = document.createElement('div');
        div.className = `lgt-friend ${isOnline ? 'is-online' : ''}`;
        div.id = `row-${f}`;
        div.onclick = () => window.location.href = `https://profile.intra.42.fr/users/${f}`;
        
        let fallbackColor = stringToColor(f);
        div.style.background = `linear-gradient(90deg, ${fallbackColor}44 0%, rgba(255,255,255,0.02) 100%)`;
        div.style.borderLeft = `3px solid ${fallbackColor}`;

        if(c.banner) {
             div.style.backgroundImage = `url('${c.banner}')`;
             div.style.borderLeft = '1px solid rgba(255,255,255,0.1)';
        }

        const imgUrl = c.img || "https://cdn.intra.42.fr/users/default.png";

        div.innerHTML = `
            <div class="lgt-f-left">
                <img src="${imgUrl}" class="lgt-avatar" onerror="this.src='https://cdn.intra.42.fr/users/default.png'"/>
                <div class="lgt-f-info">
                    <span class="lgt-f-name">${f}</span>
                    <div class="lgt-f-status">
                        <div class="status-dot"></div>
                        <span>${c.loc || 'Offline'}</span>
                    </div>
                </div>
            </div>
            <div class="lgt-f-right">
                <div class="lgt-f-meta">
                    <span id="lvl-${f}" class="lgt-f-lvl">${c.lvl ? 'Lvl '+c.lvl : ''}</span>
                    <span id="time-${f}" class="lgt-f-hours">${c.time || ''}</span>
                </div>
                <div class="lgt-del" onclick="event.stopPropagation(); removeFriend('${f}')">×</div>
            </div>
        `;
        listEl.appendChild(div);
    });

    const token = await getToken();
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString();

    for (const f of friends) {
        try {
            const r1 = await fetch(`https://api.intra.42.fr/v2/users/${f}`, { headers: { 'Authorization': `Bearer ${token}` }});
            if(r1.ok) {
                const d = await r1.json();
                let loc = d.location;
                let lvl = '';
                let c = d.cursus_users.find(x => x.cursus.slug === "42cursus") || d.cursus_users[0];
                if(c) lvl = Number(c.level).toFixed(2);
                let img = d.image?.versions?.small || d.image?.link;
                let uid = d.id;
                
                updateCache(f, { loc, lvl, img, uid });
                
                const row = document.getElementById(`row-${f}`);
                if(row) {
                    if(loc) row.classList.add('is-online'); else row.classList.remove('is-online');
                    row.querySelector('.lgt-f-status span').innerText = loc || 'Offline';
                    if(lvl) document.getElementById(`lvl-${f}`).innerText = `Lvl ${lvl}`;
                    if(img) row.querySelector('.lgt-avatar').src = img;
                }

                await delay(300);

                const r2 = await fetch(`https://api.intra.42.fr/v2/users/${f}/locations?range[begin_at]=${start},${end}&per_page=100`, { headers: { 'Authorization': `Bearer ${token}` }});
                if(r2.ok) {
                    const dLoc = await r2.json();
                    const ms = dLoc.reduce((a, l) => a + ((l.end_at?new Date(l.end_at):new Date()) - new Date(l.begin_at)), 0);
                    const h = Math.floor(ms/3600000);
                    const m = Math.floor((ms%3600000)/60000);
                    const tStr = `${h}h ${m}m`;
                    updateCache(f, { time: tStr });
                    const tEl = document.getElementById(`time-${f}`);
                    if(tEl) tEl.innerText = tStr;
                }

                const curC = getCache()[f] || {};
                if(!curC.banner && uid) {
                     await delay(300);
                     try {
                        const rCoal = await fetch(`https://api.intra.42.fr/v2/users/${uid}/coalitions_users`, { headers: { 'Authorization': `Bearer ${token}` }});
                        if(rCoal.ok) {
                            const coals = await rCoal.json();
                            if(coals.length > 0) {
                                const ban = coals[0].coalition.cover_url;
                                if(ban) {
                                    updateCache(f, { banner: ban });
                                    if(row) {
                                        row.style.backgroundImage = `url('${ban}')`;
                                        row.style.borderLeft = '1px solid rgba(255,255,255,0.1)';
                                    }
                                }
                            }
                        }
                     } catch(e) {}
                }
            }
        } catch(e) {}
        await delay(500);
    }
}

// --- INIT ---
document.getElementById('lgt-add-btn').onclick = () => {
    const i = document.getElementById('lgt-add-input');
    if(i.value) { addFriend(i.value.trim().toLowerCase()); i.value=''; }
};
document.getElementById('lgt-refresh').onclick = () => {
    updateDashboard();
    if(document.getElementById('view-friends').classList.contains('active')) loadFriendsData();
}
document.getElementById('lgt-footer-text').onclick = () => {
    const n = prompt("Changer login principal :");
    if(n) { localStorage.setItem('42_dash_owner', n.toLowerCase()); updateDashboard(); }
};

updateDashboard();
let curPath = window.location.pathname;
setInterval(() => { if(window.location.pathname !== curPath) { curPath = window.location.pathname; updateDashboard(); } }, 1000);
setInterval(updateDashboard, 120000);
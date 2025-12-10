// --- CONFIGURATION ---
const UID = "u-s4t2ud-f03601c98c248d266a0ff1ad9fa690660dcc1e4a73f3db5d5210d98f44123e26";
const SECRET = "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";

// --- CSS ---
const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;700&display=swap');
  #lgt-card { position: fixed; bottom: 30px; right: 30px; width: 300px; background: rgba(18, 18, 23, 0.95); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.05); border-left: 4px solid #00babc; border-radius: 10px; box-shadow: 0 15px 40px rgba(0,0,0,0.6); color: #e0e0e0; font-family: 'Roboto Mono', monospace; z-index: 99999; padding: 0; transition: transform 0.2s ease; }
  .lgt-header { background: rgba(0, 186, 188, 0.1); padding: 12px 15px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center;}
  .lgt-header-col { display: flex; flex-direction: column; }
  .lgt-context-label { font-size: 9px; color: #00babc; text-transform: uppercase; margin-bottom: 2px; }
  .lgt-main-time { font-size: 20px; font-weight: 700; color: #fff; }
  .lgt-controls { display: flex; gap: 10px; }
  .lgt-btn { cursor: pointer; color: #777; transition: color 0.2s; user-select: none; }
  .lgt-btn:hover { color: #fff; }
  .lgt-tabs { display: flex; background: #0d0d10; border-bottom: 1px solid rgba(255,255,255,0.05); }
  .lgt-tab { flex: 1; text-align: center; padding: 8px 0; font-size: 10px; text-transform: uppercase; cursor: pointer; color: #555; transition: 0.2s; }
  .lgt-tab:hover { background: rgba(255,255,255,0.05); color: #aaa; }
  .lgt-tab.active { color: #00babc; border-bottom: 2px solid #00babc; background: rgba(0, 186, 188, 0.05); }
  #lgt-content-wrapper { max-height: 600px; opacity: 1; transition: max-height 0.4s ease, opacity 0.3s ease; overflow: hidden; }
  #lgt-card.collapsed #lgt-content-wrapper { max-height: 0; opacity: 0; }
  #lgt-card.collapsed #lgt-toggle { transform: rotate(-90deg); }
  #lgt-toggle { transition: transform 0.3s ease; display: inline-block; }
  .lgt-view { display: none; padding: 0; }
  .lgt-view.active { display: block; }
  .lgt-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: rgba(255,255,255,0.05); }
  .lgt-cell { background: rgba(18, 18, 23, 1); padding: 10px 15px; display: flex; flex-direction: column; }
  .lgt-label { font-size: 9px; color: #777; text-transform: uppercase; }
  .lgt-value { font-size: 13px; font-weight: bold; color: #fff; margin-top: 2px; }
  .lgt-bh-danger { color: #ff4d4d !important; }
  .lgt-level-box { padding: 12px 15px; background: rgba(18, 18, 23, 1); }
  .lgt-level-text { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 5px; color: #aaa; }
  .lgt-progress-bg { width: 100%; height: 4px; background: #333; border-radius: 2px; overflow: hidden; }
  .lgt-progress-fill { height: 100%; background: linear-gradient(90deg, #00babc, #00ffc8); width: 0%; transition: width 1s ease; }
  .lgt-add-box { display: flex; padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); }
  #lgt-add-input { flex: 1; background: #222; border: none; padding: 5px 8px; color: #fff; font-family: inherit; font-size: 11px; border-radius: 4px; outline: none; }
  #lgt-add-btn { background: #00babc; border: none; color: #000; padding: 0 10px; font-weight: bold; font-size: 16px; border-radius: 4px; margin-left: 5px; cursor: pointer; }
  .lgt-friend-list { max-height: 250px; overflow-y: auto; }
  .lgt-friend-item { display: flex; justify-content: space-between; align-items: center; padding: 8px 15px; border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 11px; cursor: pointer; transition: background 0.2s; }
  .lgt-friend-item:hover { background: rgba(255,255,255,0.05); }
  .lgt-f-info { display: flex; flex-direction: column; }
  .lgt-f-login { font-weight: bold; color: #e0e0e0; }
  .lgt-f-loc { font-size: 9px; margin-top: 2px; }
  .loc-online { color: #00ffc8; text-shadow: 0 0 5px rgba(0,255,200,0.3); }
  .loc-offline { color: #555; }
  .lgt-f-right { display: flex; align-items: center; gap: 8px; text-align: right; }
  .lgt-f-stats { display: flex; flex-direction: column; align-items: flex-end; }
  .lgt-f-lvl { color: #00babc; font-weight: bold; }
  .lgt-f-time { font-size: 9px; color: #aaa; }
  .lgt-f-del { cursor: pointer; color: #555; font-size: 16px; padding: 2px 6px; border-radius: 4px; z-index: 10; }
  .lgt-f-del:hover { color: #ff4d4d; background: rgba(255,0,0,0.1); }
  .lgt-footer { padding: 8px 15px; font-size: 9px; color: #444; background: #0d0d10; text-align: center; border-top: 1px solid rgba(255,255,255,0.05); }
  #lgt-footer-text:hover { color: #00babc; cursor: pointer; text-decoration: underline; }
`;
document.head.appendChild(style);

// --- HTML STRUCTURE ---
const card = document.createElement('div');
card.id = 'lgt-card';
if (localStorage.getItem('42_lgt_collapsed') === 'true') card.classList.add('collapsed');

card.innerHTML = `
  <div class="lgt-header">
    <div class="lgt-header-col">
        <span id="lgt-context-user" class="lgt-context-label">LOGTIME</span>
        <div id="lgt-time" class="lgt-main-time">--h --m</div>
    </div>
    <div class="lgt-controls">
      <span id="lgt-refresh" class="lgt-btn" title="Refresh">↻</span>
      <span id="lgt-toggle" class="lgt-btn" title="Toggle">▼</span>
    </div>
  </div>
  <div id="lgt-content-wrapper">
    <div class="lgt-tabs">
        <div id="tab-main" class="lgt-tab active" data-target="view-me">Moi</div>
        <div class="lgt-tab" data-target="view-friends">Amis</div>
    </div>
    <div id="view-me" class="lgt-view active">
        <div class="lgt-grid">
            <div class="lgt-cell"><span class="lgt-label">Wallet</span><span id="lgt-wallet" class="lgt-value">-</span></div>
            <div class="lgt-cell"><span class="lgt-label">Points</span><span id="lgt-points" class="lgt-value">-</span></div>
            <div class="lgt-cell" style="grid-column: span 2"><span class="lgt-label">Blackhole</span><span id="lgt-bh" class="lgt-value">...</span></div>
        </div>
        <div class="lgt-level-box">
            <div class="lgt-level-text"><span id="lgt-lvl-num">Lvl -</span><span id="lgt-lvl-pct">-%</span></div>
            <div class="lgt-progress-bg"><div id="lgt-bar" class="lgt-progress-fill"></div></div>
        </div>
    </div>
    <div id="view-friends" class="lgt-view">
        <div class="lgt-add-box">
            <input type="text" id="lgt-add-input" placeholder="Login..." />
            <button id="lgt-add-btn">+</button>
        </div>
        <div id="lgt-friend-list" class="lgt-friend-list"></div>
    </div>
    <div class="lgt-footer"><span id="lgt-footer-text">...</span></div>
  </div>
`;
document.body.appendChild(card);

// --- CACHE & UTILS ---
const CACHE_KEY = '42_lgt_friend_cache';
function getCache() { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); } catch(e) { return {}; } }
function setCache(data) { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); }
function updateCacheItem(login, newData) {
    const c = getCache();
    c[login] = { ...c[login], ...newData, ts: Date.now() };
    setCache(c);
}
// Petite pause pour ne pas casser l'API
const delay = ms => new Promise(res => setTimeout(res, ms));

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
  let tokenData = JSON.parse(localStorage.getItem('42_local_token'));
  const now = Date.now() / 1000;
  if (tokenData && tokenData.access_token && tokenData.expires_at > now + 60) return tokenData.access_token;
  const res = await fetch("https://api.intra.42.fr/oauth/token", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ grant_type: "client_credentials", client_id: UID, client_secret: SECRET })
  });
  if (!res.ok) throw new Error("Auth Err");
  const data = await res.json();
  localStorage.setItem('42_local_token', JSON.stringify({ access_token: data.access_token, expires_at: now + data.expires_in }));
  return data.access_token;
}

function getOwnerLogin() {
    let saved = localStorage.getItem('42_dashboard_owner');
    if (!saved) {
        saved = prompt("Entre ton login :");
        if(saved) localStorage.setItem('42_dashboard_owner', saved.trim().toLowerCase());
    }
    return saved;
}

// --- MAIN DASHBOARD ---
async function updateDashboard() {
    const owner = getOwnerLogin();
    const path = window.location.pathname.split('/');
    const visitor = (path[1] === 'users' && path[2]) ? path[2] : null;
    const targetUser = visitor ? visitor : owner;
    const isMe = (targetUser === owner);

    document.getElementById('lgt-context-user').innerText = isMe ? "MON LOGTIME" : `LOGTIME ${targetUser.toUpperCase()}`;
    document.getElementById('tab-main').innerText = isMe ? "Moi" : targetUser;
    document.getElementById('lgt-footer-text').innerText = isMe ? `Connecté: ${owner}` : `Visite: ${targetUser}`;

    if(!targetUser) return;

    try {
        const token = await getToken();
        const now = new Date();
        const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
        const end = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString();

        // Fetch User Info
        const userRes = await fetch(`https://api.intra.42.fr/v2/users/${targetUser}`, { headers: { 'Authorization': `Bearer ${token}` }});
        if(userRes.ok) {
            const data = await userRes.json();
            document.getElementById('lgt-wallet').innerText = `${data.wallet} ₳`;
            document.getElementById('lgt-points').innerText = data.correction_point;
            let cursus = data.cursus_users.find(c => c.cursus.slug === "42cursus") || data.cursus_users[0];
            if(cursus) {
                document.getElementById('lgt-lvl-num').innerText = `Lvl ${Number(cursus.level).toFixed(2)}`;
                const pct = (cursus.level % 1) * 100;
                document.getElementById('lgt-lvl-pct').innerText = `${pct.toFixed(0)}%`;
                document.getElementById('lgt-bar').style.width = `${pct}%`;
                if(cursus.blackholed_at) {
                    const days = Math.ceil((new Date(cursus.blackholed_at) - new Date()) / 86400000);
                    const bhEl = document.getElementById('lgt-bh');
                    bhEl.innerText = days < 0 ? `Absorbé` : `${days} jours`;
                    bhEl.className = days < 30 ? 'lgt-value lgt-bh-danger' : 'lgt-value';
                } else document.getElementById('lgt-bh').innerText = "Safe";
            }
        }
        
        // Fetch Logtime
        const locRes = await fetch(`https://api.intra.42.fr/v2/users/${targetUser}/locations?range[begin_at]=${start},${end}&per_page=100`, { headers: { 'Authorization': `Bearer ${token}` }});
        if(locRes.ok) {
             const locs = await locRes.json();
             const totalMs = locs.reduce((acc, l) => acc + ((l.end_at ? new Date(l.end_at) : new Date()) - new Date(l.begin_at)), 0);
             const h = Math.floor(totalMs / 3600000);
             const m = Math.floor((totalMs % 3600000) / 60000);
             document.getElementById('lgt-time').innerText = `${h}h ${m}m`;
        }
    } catch(e) { console.error(e); }
}

// --- FRIENDS SYSTEM (QUEUE FIX) ---
function getFriends() { return JSON.parse(localStorage.getItem('42_friends_list') || '[]'); }
function addFriend(login) {
    const list = getFriends();
    if(!list.includes(login)) { list.push(login); localStorage.setItem('42_friends_list', JSON.stringify(list)); loadFriendsData(); }
}
function removeFriend(login) {
    localStorage.setItem('42_friends_list', JSON.stringify(getFriends().filter(l => l !== login)));
    loadFriendsData();
}

// Cette fonction ne bloque plus le navigateur et attend le tour de chaque ami
async function loadFriendsData() {
    const friends = getFriends();
    const listEl = document.getElementById('lgt-friend-list');
    const cache = getCache();
    listEl.innerHTML = '';

    if(friends.length === 0) { listEl.innerHTML = '<div style="padding:15px;color:#555;text-align:center;">Pas d\'amis</div>'; return; }

    // 1. AFFICHER LE CACHE (Immédiat)
    friends.forEach(f => {
        const c = cache[f] || {};
        const div = document.createElement('div');
        div.className = 'lgt-friend-item';
        div.onclick = () => window.location.href = `https://profile.intra.42.fr/users/${f}`;
        
        const locTxt = c.location ? `📍 ${c.location}` : (c.last_seen ? 'Offline' : '...');
        const locClass = c.location ? 'lgt-f-loc loc-online' : 'lgt-f-loc loc-offline';
        const lvlTxt = c.level ? `Lvl ${c.level}` : '';
        const timeTxt = c.time ? c.time : '';

        div.innerHTML = `
            <div class="lgt-f-info">
                <span class="lgt-f-login">${f}</span>
                <span class="lgt-f-loc ${locClass}" id="loc-${f}">${locTxt}</span>
            </div>
            <div class="lgt-f-right">
                <div class="lgt-f-stats">
                     <span id="lvl-${f}" class="lgt-f-lvl">${lvlTxt}</span>
                     <span id="time-${f}" class="lgt-f-time">${timeTxt}</span>
                </div>
            </div>`;
        const delBtn = document.createElement('span');
        delBtn.innerText = '×';
        delBtn.className = 'lgt-f-del';
        delBtn.onclick = (e) => { e.stopPropagation(); removeFriend(f); };
        div.querySelector('.lgt-f-right').appendChild(delBtn);
        listEl.appendChild(div);
    });

    // 2. FILE D'ATTENTE (QUEUE)
    const token = await getToken();
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString();

    // On traite les amis UN PAR UN avec une boucle for...of et await
    for (const f of friends) {
        try {
            // A. Infos User & Level
            const res = await fetch(`https://api.intra.42.fr/v2/users/${f}`, { headers: { 'Authorization': `Bearer ${token}` }});
            if (res.ok) {
                const d = await res.json();
                const locEl = document.getElementById(`loc-${f}`);
                const lvlEl = document.getElementById(`lvl-${f}`);
                
                let locStatus = null;
                if(locEl) {
                    if(d.location) {
                        locEl.innerText = `📍 ${d.location}`;
                        locEl.className = 'lgt-f-loc loc-online';
                        locStatus = d.location;
                    } else {
                        locEl.innerText = 'Offline';
                        locEl.className = 'lgt-f-loc loc-offline';
                    }
                }
                
                let levelVal = '';
                if(lvlEl) {
                    let c = d.cursus_users.find(x => x.cursus.slug === "42cursus") || d.cursus_users[0];
                    if(c) {
                        levelVal = Number(c.level).toFixed(2);
                        lvlEl.innerText = `Lvl ${levelVal}`;
                    }
                }
                updateCacheItem(f, { location: locStatus, level: levelVal, last_seen: true });
            }

            // B. Logtime
            const locRes = await fetch(`https://api.intra.42.fr/v2/users/${f}/locations?range[begin_at]=${start},${end}&per_page=100`, { headers: { 'Authorization': `Bearer ${token}` }});
            if(locRes.ok) {
                const locs = await locRes.json();
                const totalMs = locs.reduce((acc, l) => acc + ((l.end_at ? new Date(l.end_at) : new Date()) - new Date(l.begin_at)), 0);
                const h = Math.floor(totalMs / 3600000);
                const m = Math.floor((totalMs % 3600000) / 60000);
                const timeStr = `${h}h ${m}m`;
                
                const timeEl = document.getElementById(`time-${f}`);
                if(timeEl) timeEl.innerText = timeStr;
                updateCacheItem(f, { time: timeStr });
            }

        } catch (e) {
            console.log("Queue Error for", f, e);
            const locEl = document.getElementById(`loc-${f}`);
            if(locEl && locEl.innerText === '...') locEl.innerText = 'Err';
        }

        // IMPORTANT : Pause de 300ms entre chaque ami pour ne pas bloquer l'API
        await delay(300);
    }
}

// --- INIT ---
document.getElementById('lgt-add-btn').onclick = () => {
    const input = document.getElementById('lgt-add-input');
    if(input.value) { addFriend(input.value.trim().toLowerCase()); input.value = ''; }
};
document.getElementById('lgt-refresh').onclick = () => {
    updateDashboard();
    if(document.getElementById('view-friends').classList.contains('active')) loadFriendsData();
};
document.getElementById('lgt-footer-text').onclick = () => {
    const newOwner = prompt("Nouveau login principal :");
    if(newOwner) { localStorage.setItem('42_dashboard_owner', newOwner.trim().toLowerCase()); updateDashboard(); }
};

updateDashboard();
let currentPath = window.location.pathname;
setInterval(() => {
    if(window.location.pathname !== currentPath) {
        currentPath = window.location.pathname;
        updateDashboard();
    }
}, 1000);
setInterval(() => updateDashboard(), 60000);
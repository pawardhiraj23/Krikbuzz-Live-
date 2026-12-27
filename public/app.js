// ================= KRIKBUZZ LIVE PRO MAX - JS =================
let allMatches = [];
let currentTab = 'live';

// --- PLAYERS DATA + PHOTO ---
const PLAYERS = [
  { name:'Virat Kohli', team:'IND • RCB', role:'Batsman • Right Hand', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Virat_Kohli_in_Premier_League_2018.jpg/440px-Virat_Kohli_in_Premier_League_2018.jpg', runs:'13906', avg:'58.2', ai:'🔥 Form: 9.8/10 - Aaj 65+ karel!', price:'₹21 Cr' },
  { name:'Rohit Sharma', team:'IND • MI', role:'Opener • Captain', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Prime_Minister_Of_Bharat_Shri_Narendra_Damodardas_Modi_with_Shri_Rohit_Gurunath_Sharma_%28Cropped%29.jpg/440px-Prime_Minister_Of_Bharat_Shri_Narendra_Damodardas_Modi_with_Shri_Rohit_Gurunath_Sharma_%28Cropped%29.jpg', runs:'11168', avg:'48.9', ai:'💥 Form: 9.2/10 - Powerplay madhe 40+!', price:'₹16.3 Cr' },
  { name:'MS Dhoni', team:'CSK • IND', role:'Wicket Keeper • Finisher', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/MS_Dhoni_in_PMI%2C_Nov_2016.jpg/440px-MS_Dhoni_in_PMI%2C_Nov_2016.jpg', runs:'10773', avg:'50.5', ai:'👑 Finisher King - Last over madhe 20+!', price:'₹12 Cr' },
  { name:'Jasprit Bumrah', team:'IND • MI', role:'Fast Bowler • Yorker King', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Jasprit_Bumrah_%28cropped%29.jpg/440px-Jasprit_Bumrah_%28cropped%29.jpg', runs:'Wkts: 170+', avg:'Economy 6.5', ai:'⚡ Form: 9.9/10 - Aaj 3+ wickets!', price:'₹18 Cr' },
  { name:'Hardik Pandya', team:'IND • MI', role:'All Rounder', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Hardik_Pandya_in_PMI%2C_Nov_2016.jpg/440px-Hardik_Pandya_in_PMI%2C_Nov_2016.jpg', runs:'1850+', avg:'Strike 145', ai:'🔥 All Rounder - Bat + Ball donhi!', price:'₹16.35 Cr' },
  { name:'Babar Azam', team:'PAK', role:'Batsman • Captain', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Babar_Azam_in_2021.jpg/440px-Babar_Azam_in_2021.jpg', runs:'6100+', avg:'56.7', ai:'⭐ Class Player - 50+ karel!', price:'₹14 Cr' },
  { name:'Jos Buttler', team:'ENG • RR', role:'Wicket Keeper • Opener', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Jos_Buttler_November_2016_%28cropped%29.jpg/440px-Jos_Buttler_November_2016_%28cropped%29.jpg', runs:'5500+', avg:'Strike 145', ai:'💥 360 Player - Kuthli pan shot!', price:'₹15.75 Cr' },
  { name:'Travis Head', team:'AUS • SRH', role:'Opener • Aggressive', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Travis_Head_2018.jpg/440px-Travis_Head_2018.jpg', runs:'2800+', avg:'Strike 155', ai:'🔥 Headache for Bowlers - 70+!', price:'₹14 Cr' }
];

// --- LOAD MATCHES FROM SERVER ---
async function loadAll(){
  showLoading(true);
  try{
    const res = await fetch('/api/matches');
    allMatches = await res.json();
  }catch(e){
    console.log('API Error', e);
    allMatches = [];
  }
  showLoading(false);
  renderAll();
}

function showLoading(show){
  const el = document.getElementById('loading');
  if(el) el.style.display = show ? 'block' : 'none';
  const liveCount = document.getElementById('cLive');
  if(liveCount) liveCount.innerText = allMatches.filter(m=>m.live).length;
}

// --- RENDER PLAYERS ---
function renderPlayers(){
  const box = document.getElementById('players');
  if(!box) return;
  const q = document.getElementById('search').value.toUpperCase();
  const list = PLAYERS.filter(p => (p.name + p.team).toUpperCase().includes(q));
  box.innerHTML = list.map(p => `
    <div class="pcard" onclick="askPlayer('${p.name}')">
      <img src="${p.img}" onerror="this.src='https://via.placeholder.com/400x300?text=${p.name}'">
      <div class="info">
        <h3>${p.name}</h3><p>${p.team} • ${p.role}</p>
        <div class="stat"><span>Runs: ${p.runs}</span><span>Avg: ${p.avg}</span></div>
        <div class="stat"><span>Price: ${p.price}</span><span>⭐ 4.9</span></div>
        <div class="ai">${p.ai}</div>
        <button>📊 FULL STATS + AI</button>
      </div>
    </div>`).join('');
}

// --- RENDER MATCHES ---
function renderAll(){
  renderPlayers();
  const box = document.getElementById('box');
  if(!box) return;
  const q = document.getElementById('search').value.toUpperCase();
  const list = allMatches.filter(m => (m.team1 + m.team2).toUpperCase().includes(q));

  box.innerHTML = list.map((m,i) => `
    <div class="card" style="animation-delay:${i*0.15}s">
      <span class="badge">${m.type} ${m.live?'• LIVE':''}</span>
      <div class="teams">
        <div><div class="team">${m.team1}</div><div class="score">${m.score1}</div></div>
        <div class="vs">VS</div>
        <div style="text-align:right"><div class="team">${m.team2}</div><div class="score">${m.score2}</div></div>
      </div>
      <div class="status">${m.status}</div>
      <div class="ai-box">
        <h4>${m.ai?.prediction || '🤖 AI Loading...'}</h4>
        <div class="ai-bar"><div class="ai-fill" id="bar${i}"></div></div>
        <div>${m.ai?.momentum || ''}</div>
        <div style="margin-top:8px">🏆 Winner: <b style="color:#ffe600">${m.ai?.winTeam || ''}</b> • ${m.ai?.winPct || 60}%</div>
      </div>
      <div class="ai-comment">${m.ai?.commentary || ''}</div>
      <div class="ai-extra">
        <b style="color:#ffe600">🤖 AI FANTASY:</b> ${m.extra?.fantasy?.join(' • ') || 'Kohli • Bumrah • Head'}<br>
        🏆 MOM: ${m.extra?.mom || 'Kohli'} • 🪙 Toss: ${m.extra?.toss || m.team1}<br>
        <div class="ai-tip">${m.extra?.tip || 'AI Tip: Powerplay madhe 60+ kele tar jinkel!'}</div>
      </div>
      <div class="venue">📍 ${m.venue}</div>
    </div>`).join('') || '<h2 style="text-align:center;margin-top:30px">Team sapadli nahi 😅</h2>';

  list.forEach((m,i) => setTimeout(() => {
    let b = document.getElementById('bar'+i);
    if(b) b.style.width = (m.ai?.winPct || 60) + '%';
  }, 100));
}

// --- TABS ---
function showTab(type, btn){
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  currentTab = type;
  const box = document.getElementById('box');
  if(type === 'live'){ renderAll(); return; }
  if(type === 'players'){ box.innerHTML=''; document.getElementById('players').scrollIntoView({behavior:'smooth'}); return; }
  if(type === 'points'){
    box.innerHTML = `<table><tr><th>POS</th><th>TEAM</th><th>P</th><th>W</th><th>PTS</th><th>AI WIN%</th></tr>
    <tr><td>1</td><td><b>IND 🏆</b></td><td>5</td><td>4</td><td><b>8</b></td><td>78%</td></tr>
    <tr><td>2</td><td><b>AUS</b></td><td>5</td><td>3</td><td><b>6</b></td><td>65%</td></tr>
    <tr><td>3</td><td><b>ENG</b></td><td>5</td><td>3</td><td><b>6</b></td><td>62%</td></tr>
    <tr><td>4</td><td><b>PAK</b></td><td>5</td><td>1</td><td><b>2</b></td><td>30%</td></tr></table>`;
  }
  if(type === 'news'){
    box.innerHTML = `<div class="news"><h3>🔥 Kohli cha 82* - Best Innings!</h3><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Virat_Kohli_in_Premier_League_2018.jpg/440px-Virat_Kohli_in_Premier_League_2018.jpg" style="width:100%;height:200px;object-fit:cover;border-radius:12px;margin-top:10px"><p style="color:#666;margin-top:8px">10 min ago • AI Rating 9.9/10</p></div>
    <div class="news"><h3>🏆 RCB Final madhe!</h3><p style="color:#666">1 hr ago • AI Prediction 78% Win</p></div>`;
  }
  if(type === 'videos'){
    box.innerHTML = `<div class="video-box"><h3>🎥 TOP 5 SIXES - IPL 2026</h3><div style="font-size:80px">▶️</div><p>Views 15M • AI Best Moment</p></div>`;
  }
  if(type === 'ai'){
    box.innerHTML = `<div class="news" style="text-align:center"><h2>🤖 AI STUDIO PRO</h2><p style="margin-top:10px;font-size:18px">✅ Win Prediction %<br>✅ AI Commentary<br>✅ Fantasy XI<br>✅ Man of Match<br>✅ Toss Prediction<br>✅ AI Chatbot<br>✅ Player Form Analysis</p><button class="refresh" style="margin-top:12px" onclick="loadAll()">🤖 AI RUN KAR</button></div>`;
  }
}

// --- AI CHATBOT ---
function askPlayer(name){
  const b = document.getElementById('chatBox');
  b.innerHTML += `<div class="chat-q"><b>Tu:</b> ${name} kasa khelanar?</div><div class="chat-a">🤖 AI: ${name} aaj form madhe ahe! 70% chance changla khelanar! Fantasy madhe nakki ghe!</div>`;
  b.scrollTop = b.scrollHeight;
}

function askAI(match){
  const box = document.getElementById('chatBox');
  box.innerHTML += `<div class="chat-q"><b>Tu:</b> ${match} - Kon jinkel?</div>`;
  setTimeout(() => {
    const ans = [
      `🤖 AI: ${match} madhe donhi team strong ahet, pan jyacha powerplay changla to jinkel! Win Chance 62%!`,
      `🤖 AI: Mala vatatay ${match} - shevatchya over paryant janar!`,
      `🤖 AI: Pitch baghun sangto - batting pitch ahe, 180+ score honar!`
    ];
    box.innerHTML += `<div class="chat-a">${ans[Math.floor(Math.random()*ans.length)]}</div>`;
    box.scrollTop = box.scrollHeight;
  }, 800);
}

function sendAI(){
  const inp = document.getElementById('chatInput');
  if(!inp.value) return;
  const q = inp.value.toLowerCase();
  const box = document.getElementById('chatBox');
  box.innerHTML += `<div class="chat-q"><b>Tu:</b> ${inp.value}</div>`;
  let ans = `🤖 AI: Chaan prashna! Aajcha match khup interesting ahe.`;
  if(q.includes('kohli')) ans = `🤖 AI: Kohli aaj 65+ karel! Form 9.8/10 - Photo baghitlas ka? King ahe!`;
  if(q.includes('rohit')) ans = `🤖 AI: Rohit powerplay madhe 40+ karel!`;
  if(q.includes('dhoni')) ans = `🤖 AI: Dhoni Finisher King - Last over madhe 20+!`;
  if(q.includes('bumrah')) ans = `🤖 AI: Bumrah 3+ wickets ghenar - Yorker King!`;
  if(q.includes('jinkel') || q.includes('kon')) ans = `🤖 AI: Batting first karnari team 62% jinkel!`;
  if(q.includes('fantasy')) ans = `🤖 AI: Fantasy: Kohli (C), Bumrah (VC), Head, Hardik - Best Team!`;
  if(q.includes('toss')) ans = `🤖 AI: Toss - 50/50 ahe, pan mala vatatay IND jinkel toss!`;

  setTimeout(() => {
    box.innerHTML += `<div class="chat-a">${ans}</div>`;
    box.scrollTop = box.scrollHeight;
  }, 600);
  inp.value = '';
}

// --- START ---
loadAll();
renderPlayers();
setInterval(loadAll, 30000);

// Enter dabla ki pan Send hoil
document.addEventListener('DOMContentLoaded', () => {
  const inp = document.getElementById('chatInput');
  if(inp) inp.addEventListener('keypress', (e) => { if(e.key === 'Enter') sendAI(); });
});
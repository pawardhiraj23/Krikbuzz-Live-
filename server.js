const http = require('http');
const fs = require('fs');
const path = require('path');
const API_KEY = '19217b77-1a44-45ea-897d-6b18ef...'; // Full key tak
const PORT = 3000;

async function getReal(){
  try{
    const r = await fetch(`https://api.cricketdata.org/v1/cricScore?apikey=${API_KEY}`);
    const d = await r.json();
    if(!d.data) return [];
    return d.data.slice(0,10).map(m=>({ team1:m.t1, full1:m.t1, score1:m.t1s||'Yet to bat', team2:m.t2, full2:m.t2, score2:m.t2s||'Yet to bat', status:m.status, live:m.ms==='live', venue:m.venue||'India', type:(m.matchType||'T20').toUpperCase() }));
  }catch(e){ return []; }
}
function aiBrain(m){
  const r1=parseInt(m.score1)||0, r2=parseInt(m.score2)||0;
  let win=r1>=r2?m.team1:m.team2, pct=58+Math.floor(Math.random()*27);
  return { prediction:`🤖 AI PREDICTION: ${win} jinkel - ${pct}% Chance`, momentum:`📈 MOMENTUM: ${win} cha momentum jast!`, commentary:['🔥 Kay shot! Crowd full charge!','⚡ Yorker King Bumrah on fire!','🏆 Match shevat paryant janar!','💥 Powerplay madhech match firnar!'][Math.floor(Math.random()*4)], winPct:pct, winTeam:win };
}
function aiExtra(m){
  const pl={'IND':['Virat Kohli','Rohit Sharma','Bumrah'],'AUS':['Travis Head','Cummins'],'MI':['Rohit Sharma','Hardik'],'CSK':['MS Dhoni','Jadeja'],'RCB':['Virat Kohli','Salt'],'KKR':['Rinku Singh','Russell'],'PAK':['Babar Azam','Shaheen'],'ENG':['Buttler','Archer']};
  const f=[...(pl[m.team1]||['Star 1']).slice(0,2), ...(pl[m.team2]||['Star 2']).slice(0,2)];
  return { fantasy:f, mom:f[Math.floor(Math.random()*f.length)], toss:Math.random()>0.5?m.team1:m.team2, tip:`💡 AI TIP: ${f[0]} la Captain banav - form madhe ahe!` };
}
const DEMO=[
  {team1:'IND',full1:'India',score1:'187/4 (20)',team2:'AUS',full2:'Australia',score2:'182/6 (20)',status:'IND won by 5 runs',live:true,venue:'Wankhede, Mumbai',type:'T20'},
  {team1:'MI',full1:'Mumbai Indians',score1:'201/5 (20)',team2:'CSK',full2:'Chennai Super Kings',score2:'202/4 (19.3)',status:'CSK won by 6 wickets',live:false,venue:'Chepauk, Chennai',type:'IPL'},
  {team1:'RCB',full1:'Royal Challengers',score1:'175/6 (20)',team2:'KKR',full2:'Kolkata Knight Riders',score2:'176/3 (18.5)',status:'KKR won by 7 wickets',live:true,venue:'Chinnaswamy, Bengaluru',type:'IPL'}
];
const server=http.createServer(async(req,res)=>{
  if(req.url==='/api/matches'){
    let ms=await getReal(); if(ms.length===0) ms=DEMO;
    res.writeHead(200,{'Content-Type':'application/json'});
    res.end(JSON.stringify(ms.map(m=>({...m, ai:aiBrain(m), extra:aiExtra(m)})))); return;
  }
  let fp=path.join(__dirname,'public',req.url==='/'?'index.html':req.url);
  fs.readFile(fp,(e,d)=>{ if(e){res.writeHead(404);res.end('Not Found');return;} let t='text/html'; if(fp.endsWith('.js')) t='text/javascript'; if(fp.endsWith('.css')) t='text/css'; res.writeHead(200,{'Content-Type':t}); res.end(d); });
});
server.listen(PORT,()=>console.log(`✅ PRO MAX on http://localhost:${PORT}`));
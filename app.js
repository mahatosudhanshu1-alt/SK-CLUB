let hindi = false;
const $ = (id) => document.getElementById(id);
const colors = {Red:"#ef476f",Green:"#16b887",Violet:"#9864ef"};
function setLanguage(){
  document.querySelectorAll("[data-en]").forEach(el => el.textContent = hindi ? el.dataset.hi : el.dataset.en);
  $("langBtn").textContent = hindi ? "English" : "हिंदी";
}
$("langBtn").addEventListener("click",()=>{hindi=!hindi;setLanguage();});
for(let i=0;i<10;i++){
  const b=document.createElement("button"); b.className="number"; b.textContent=i;
  b.addEventListener("click",()=>play(String(i))); $("numbers").appendChild(b);
}
document.querySelectorAll(".pick").forEach(b=>b.addEventListener("click",()=>play(b.dataset.choice)));
async function play(choice){
  $("notice").textContent = hindi ? "डेमो राउंड चल रहा है…" : "Running demo round…";
  const r=await fetch("/api/demo/play",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({choice})});
  const data=await r.json();
  if(!r.ok){$("notice").textContent=data.error||"Error";return;}
  const msg = hindi ? `नतीजा: ${data.result.number} — ${data.result.color}. यह मुफ़्त डेमो है।` : `Result: ${data.result.number} — ${data.result.color}. This is a free demo.`;
  $("notice").textContent=msg; render();
}
async function render(){
  const s=await (await fetch("/api/state")).json();
  $("coins").textContent=s.demoCoins.toLocaleString();
  $("round").textContent=(hindi?"राउंड #":"Round #")+s.nextRound;
  $("history").innerHTML=s.history.length ? s.history.map(x=>`<div class="history-row"><span>#${x.round}</span><span><i class="dot" style="background:${colors[x.color]}"></i>${x.color}</span><b>${x.number}</b></div>`).join("") : `<p class="muted">${hindi?"अभी कोई राउंड नहीं।":"No rounds yet."}</p>`;
}
render();
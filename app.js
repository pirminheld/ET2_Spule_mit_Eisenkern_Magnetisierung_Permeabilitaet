const $=s=>document.querySelector(s);let tab=0,caseIndex=0;
const cases=[{h:100,mu:500,air:'0,126 mT',iron:'62,83 mT'},{h:400,mu:250,air:'0,503 mT',iron:'125,66 mT = 0,126 T'}];
let d='M35 140 L85 140';
for(let k=0;k<=1000;k++){let t=k/1000,a=t*12*2*Math.PI;d+=` L${85+500*t+12*Math.sin(a)} ${140-67*Math.sin(a)}`;}
d+=' L635 140';$('#wire').setAttribute('d',d);
function setCore(on){
 $('#core').hidden=!on;$('#core').style.display=on?'':'none';
 $('#air').classList.toggle('active',!on);$('#iron').classList.toggle('active',on);
 $('#coilLabel').textContent=on?'Eisenkern eingesetzt · derselbe Strom':'Luftspule · Strom fließt';
 $('#stateTitle').textContent=on?'Das Eisen wird selbst magnetisiert.':'Die Spule erzeugt das äußere Magnetfeld.';
 $('#stateText').textContent=on?'N und I bleiben gleich. Deshalb bleibt auch Θ gleich. Das magnetisierte Eisen verstärkt die magnetische Wirkung.':'Die Durchflutung hängt von Windungszahl und Stromstärke ab: Θ = N · I.';
 $('#field').innerHTML=(on?[105,127,149,171]:[127,149]).map(y=>`<path d="M145 ${y}H535"/>`).join('');
 $('#domainsPanel').hidden=true;$('#domainsButton').hidden=!on;$('#domainsButton').setAttribute('aria-expanded','false');
}
function domains(){
 $('#domainsPanel').hidden=false;$('#domainsButton').setAttribute('aria-expanded','true');
 let out='<rect x="10" y="10" width="235" height="130" rx="8" fill="#edf2f3"/><rect x="275" y="10" width="235" height="130" rx="8" fill="#e1f2ee"/>';
 const angles=[30,210,110,290,0,180];
 for(let side=0;side<2;side++)for(let i=0;i<6;i++){let x=50+(i%3)*76+side*265,y=48+Math.floor(i/3)*60;out+=`<g transform="translate(${x} ${y})"><g class="${side?'domain-arrow':''}" style="transform:rotate(${angles[i]}deg)"><path d="M-20 0H19M8-8L20 0L8 8" stroke="${side?'#187e71':'#657e88'}" stroke-width="4" fill="none"/></g></g>`;}
 $('#domains').innerHTML=out;requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('.domain-arrow').forEach(x=>x.style.transform='rotate(0deg)')));
}
function chooseCase(i){caseIndex=i;const c=cases[i];document.querySelectorAll('[data-case]').forEach(b=>b.classList.toggle('active',+b.dataset.case===i));document.querySelectorAll('.given').forEach(e=>e.textContent=`H = ${c.h} A/m`);$('#mur').textContent=`μᵣ = ${c.mu}`;$('#airResult').textContent='B = '+c.air;$('#ironResult').textContent='B = '+c.iron;['airResult','ironResult','formula'].forEach(id=>$('#'+id).hidden=true);$('#airBar').style.width='0';$('#ironBar').style.width='0';}
function showTab(i){tab=Math.max(0,Math.min(2,i));document.querySelectorAll('main section').forEach((p,j)=>p.hidden=j!==tab);document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('active',+b.dataset.tab===tab);b.setAttribute('aria-current',+b.dataset.tab===tab?'step':'false')});$('#counter').textContent=`${tab+1} / 3`;$('#prev').disabled=tab===0;$('#next').disabled=tab===2;}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>showTab(+b.dataset.tab));document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>chooseCase(+b.dataset.case));
$('#air').onclick=()=>setCore(false);$('#iron').onclick=()=>setCore(true);$('#domainsButton').onclick=domains;
$('#revealB').onclick=()=>{const c=cases[caseIndex];$('#airResult').hidden=$('#ironResult').hidden=false;$('#airBar').style.width=`${100/c.mu}%`;$('#ironBar').style.width='100%';};
$('#revealFormula').onclick=()=>{const c=cases[caseIndex];$('#formula').hidden=false;$('#formula').innerHTML=`<strong>B = μ₀ · μᵣ · H</strong><p>μ₀ ≈ 1,2566 · 10⁻⁶ T·m/A</p><p>Luft: B = μ₀ · 1 · ${c.h} A/m ≈ ${c.air}</p><p>Eisen: B = μ₀ · ${c.mu} · ${c.h} A/m ≈ ${c.iron}</p><strong>Am angegebenen Arbeitspunkt ist B im Eisen ${c.mu}-mal so groß.</strong>`;};
[['copperButton','copperText'],['coreButton','coreText'],['balanceButton','balance']].forEach(([b,p])=>{$('#'+b).onclick=()=>{$('#'+p).hidden=false;$('#'+b).setAttribute('aria-expanded','true')}});
$('#prev').onclick=()=>showTab(tab-1);$('#next').onclick=()=>showTab(tab+1);$('#reset').onclick=()=>{if(tab===0)setCore(false);if(tab===1)chooseCase(0);if(tab===2)['copperText','coreText','balance'].forEach(id=>$('#'+id).hidden=true);};
$('#beam').onclick=()=>{document.documentElement.classList.toggle('beam');$('#beam').setAttribute('aria-pressed',document.documentElement.classList.contains('beam'));};
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{$('#full').textContent='Vollbild: F11';}};
document.addEventListener('keydown',e=>{if(e.target.matches('button,a,input,select'))return;if(e.key==='ArrowRight')showTab(tab+1);if(e.key==='ArrowLeft')showTab(tab-1);});
setCore(false);chooseCase(0);showTab(0);

function currentLevel(double){$('#cuLoss').style.width=double?'100%':'25%';$('#cuLabel').textContent=double?'Doppelter Strom → vierfache Kupferverluste (R gleich)':'Kupferverluste: 1-fach';$('#normalCurrent').classList.toggle('active',!double);$('#doubleCurrent').classList.toggle('active',double);$('#copperHeat').setAttribute('stroke-width',double?'7':'4');}
$('#normalCurrent').onclick=()=>currentLevel(false);$('#doubleCurrent').onclick=()=>currentLevel(true);
let flipped=false;$('#flipField').onclick=()=>{flipped=!flipped;$('#magFlip').style.transform=flipped?'rotateY(180deg)':'rotateY(0deg)';};
$('#copperButton').addEventListener('click',()=>{$('#copperHeat').setAttribute('visibility','visible');currentLevel(false)});
$('#coreButton').addEventListener('click',()=>$('#p2').classList.add('core-on'));
$('#reset').addEventListener('click',()=>{if(tab!==2)return;$('#copperHeat').setAttribute('visibility','hidden');$('#p2').classList.remove('core-on');flipped=false;$('#magFlip').style.transform='';currentLevel(false);$('#balance details').open=false;});
currentLevel(false);

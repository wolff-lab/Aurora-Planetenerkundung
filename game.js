const $=s=>document.querySelector(s),stage=$('#stage'),modal=$('#modal'),score=$('#score');
const icons={
sound:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
gear:'M10 2h4l.6 2.5 2 .9 2.4-1.1 2.6 3.2-1.5 2 .4 2.1 2.1 1.5-1.3 4-2.7-.1-1.5 1.7.1 2.4-4.1 1.2-1.5-2-2.4-.5-2 1.4-3-2.9 1.1-2.3-.9-2.2L2 13v-3.8l2.4-.6 1-2.1-.7-1.8L8 3l1.5 1.1z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
full:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 0 1 6 0c0 3-3 2-3 5m0 3h.01',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3M12 14v3',
drop:'M12 2C10 6 5 10 5 14a7 7 0 1 0 14 0C19 10 14 6 12 2zM9 14q0 3 3 3',
crystal:'M12 2l8 6-3 10-5 4-5-4L4 8z M4 8h16M9 8l3 14 3-14-3-6z',
close:'M5 5l14 14m0-14L5 19',check:'M4 13l5 5L20 6',
eye:'M2 12Q12 -3 22 12Q12 27 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15',
star:'M12 1L15 9 23 12 15 15 12 23 9 15 1 12 9 9z'};
const ic=(k,n=22)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const btn=(a,t,cl='primary',ico='')=>`<button class="${cl}" onclick="${a}">${ico?ic(ico):''}${t}</button>`;
const round=(a,t,i)=>`<button class="round" title="${t}" aria-label="${t}" onclick="${a}">${ic(i)}</button>`;
const lumi=(extra='')=>`<img draggable="false" class="lumi ${extra}" alt="LUMI" src="lumi.webp">`;
const save=(k,v)=>{try{localStorage.setItem('aurora-1-'+k,JSON.stringify(v))}catch{}},get=(k,def)=>{try{return JSON.parse(localStorage.getItem('aurora-1-'+k))??def}catch{return def}};
let cfg=get('audio',{music:true,fx:true,read:false}),mute=false,started=false,ctx,ambient,state=get('play',{}),room='',tasks=[],cleanup=()=>{},narration='',readId=0;
function record(){save('play',state)}
function later(fn,ms){tasks.push(setTimeout(fn,ms))}
function unlock(){
 started=true;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume()}catch{}
 music()
}
function music(){score.volume=.23;if(started&&cfg.music&&!mute&&!document.hidden)score.play().catch(()=>{});else score.pause();if(ambient)ambient.gain.value=(mute||!cfg.fx||document.hidden)?0:.065}
document.addEventListener('visibilitychange',()=>{music();if(document.hidden)hush()})
function beep(hz=670,len=.18,up=1.45,wait=0){
 if(!ctx||mute||!cfg.fx)return;let s=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+wait;
 s.frequency.setValueAtTime(hz,t);s.frequency.exponentialRampToValueAtTime(hz*up,t+len);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.065,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+len);
 s.connect(g).connect(ctx.destination);s.start(t);s.stop(t+len)
}
function win(){beep(540,.32,1.04);beep(820,.45,1.06,.13);beep(1070,.6,1.05,.24)}
function wind(sec=0){
 if(!ctx)return ()=>{};let b=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 let s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ambient=ctx.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=sec?120:1800;if(sec)f.frequency.exponentialRampToValueAtTime(4200,ctx.currentTime+sec*.8);
 s.connect(f).connect(g).connect(ctx.destination);music();s.start();return ()=>{s.stop();g.disconnect();ambient=null}
}
function hush(){readId++;if(window.speechSynthesis) speechSynthesis.cancel();score.volume=.23}
function say(s,force=false){
 if(!s||(!cfg.read&&!force))return;hush();
 if(!window.speechSynthesis){if(force)notice('Vorlesen ist auf diesem Gerät nicht verfügbar.');return}
 if(mute&&!force)return;let u=new SpeechSynthesisUtterance(s),id=readId;u.lang='de-DE';u.rate=.94;u.pitch=1.08;let v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('de'));if(v)u.voice=v;
 score.volume=.07;u.onend=u.onerror=()=>{if(id===readId)score.volume=.23};speechSynthesis.speak(u)
}
function readPage(){say((modal.open?modal:stage).innerText.replaceAll('Vorlesen',''),true)}
function notice(s){let p=document.createElement('p');p.className='tip';p.textContent=s;(modal.open?modal:stage).appendChild(p);setTimeout(()=>p.remove(),3300)}
function toolsBar(){
 $('#tools').innerHTML=(room==='start'?'':round('readPage()','Vorlesen','book'))+round('toggleSound()',mute?'Ton einschalten':'Ton ausschalten',mute?'mute':'sound')+round('settings()','Einstellungen','gear')+(document.fullscreenEnabled?round('full()','Vollbild','full'):'')
}
function full(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}
function toggleSound(){mute=!mute;hush();unlock();toolsBar()}
function closeBox(){modal.close();hush()}
modal.oncancel=()=>hush()
function popup(title,body,read=true){modal.innerHTML=`<div class="between"><h3>${title}</h3>${round('closeBox()','Schließen','close')}</div>${body}`;if(!modal.open)modal.showModal();modal.scrollTop=0;if(read)say(modal.innerText)}
function settings(){
 popup('Einstellungen',Object.entries({music:'Musik',fx:'Geräusche',read:'Automatisch vorlesen'}).map(([k,n])=>btn(`toggle('${k}')`,n+'<span>'+(cfg[k]?'An':'Aus')+'</span>','setting')).join('')+`<div class="row">${btn('instructions()','Spielanleitung','second','help')}${btn('readPage()','Vorlesen','second','sound')}${room!=='start'?btn('home()','Startseite','second'):''}</div>`,false)
}
function toggle(k){cfg[k]=!cfg[k];mute=false;hush();unlock();toolsBar();save('audio',cfg);settings();if(k==='read'&&cfg.read)readPage()}
function instructions(){popup('So spielt ihr zu zweit',`<p>Öffnet auf beiden iPads dieselbe Mission. Legt euer Forschungsblatt bereit oder nutzt die digitale Ansicht im Spiel.</p><p><strong>1.</strong> Hört LUMIs Funkspruch. Ein Kind liest die Hinweise, das andere kreist die Ziffer bei Aufgabe 01 ein. Gebt eure Antwort auf beiden Geräten ein.</p><p><strong>2.</strong> Wechselt euch ab. Verbindet die Rohre im Wasserlabor und fliegt nach Florania. Dort kann jedes Kind selbst forschen.</p><p><strong>3.</strong> Entdeckt zwei Orte. Erfindet anschließend je ein eigenes Bild mit Lebewesen, die hier leben könnten.</p><p class="hint">Diese Probemission umfasst das Wasserlabor und Florania. Die Geräte speichern ihren Fortschritt getrennt.</p>${btn('closeBox()','Verstanden')}`)}
function sheet(){popup('Forschungsblatt · 01',`<p><strong>Wasserlabor</strong></p><p>Welche Probe passt zum Funkspruch?</p><p>6  ·  Eisblock<br>4  ·  Wasser im See<br>8  ·  Wasserdampf</p><p>Besprecht eure Wahl und kreist die passende Ziffer ein. Im Prototyp braucht ihr nur die erste Aufgabe.</p><a class="second" target="_blank" rel="noopener" href="Forschungsblatt.pdf">${ic('book')}Ganzes Blatt als PDF</a>${btn('closeBox()','Zurück zum Spiel')}`)}
function page(name,html,read=''){
 cleanup();cleanup=()=>{};tasks.forEach(clearTimeout);tasks=[];closeBox();room=document.body.className=name;stage.innerHTML=html;stage.scrollTop=0;toolsBar();narration=read;if(read)say(read)
}
function home(){if(room==='start')return;if(room==='intro'&&!state.at)state.at='map';record();score.pause();started=false;start()}
function logo(){
const glyph={
E:'M0 0H73V13H0ZM0 25H66V37H17V50H73V63H0Z',
X:'M0 0H21L41 21 61 0H82L52 31 83 63H61L41 42 21 63H0L30 31Z',
O:'M19 0H63Q82 0 82 18V45Q82 63 63 63H19Q0 63 0 45V18Q0 0 19 0ZM24 14Q17 14 17 21V42Q17 49 24 49H58Q65 49 65 42V21Q65 14 58 14Z',
P:'M0 0H58Q78 0 78 19V23Q78 42 58 42H17V63H0V29H54Q61 29 61 22V20Q61 13 54 13H0Z',
L:'M0 0H17V49H67V63H0Z',
A:'M0 63L36 0H55L92 63H73L46 15 27 50H57L64 63Z',
N:'M0 63V0H18L66 42V0H82V63H65L16 20V63Z',
T:'M0 0H78V14H48V63H30V14H0Z'};
let x=0,letters=[...'EXOPLANET'].map((k,i)=>{let r=`<path transform="translate(${x} 0)" d="${glyph[k]}"/>`;x+=[83,93,94,90,73,102,95,84,78][i];return r}).join('');
return `<svg class="word" role="img" aria-label="Exoplanet" viewBox="0 0 ${x} 64" fill="url(#chrome)" fill-rule="evenodd"><defs><linearGradient id="chrome" x2="0" y2="100%"><stop stop-color="white"/><stop offset=".55" stop-color="#f8fdff"/><stop offset="1" stop-color="#c1e3ff"/></linearGradient></defs>${letters}</svg>`
}
function start(){page('start',`<div class="hero"><h1><span class="kicker">Mission</span>${logo()}</h1><p>Die Botschaft aus der Unendlichkeit</p><div class="row">${btn('launch()',state.at?'Weiterspielen':'Mission starten','primary','play')}${state.at?btn('restart()','Neu starten','second'):''}</div></div>${lumi('buddy')}<div class="foot row">${btn('instructions()','Spielanleitung','flat','help')}<i></i>${btn('sheet()','Forschungsblatt','flat','book')}</div>`)}
function restart(){popup('Neu starten?',`<p>Der bisherige Fortschritt auf diesem Gerät wird zurückgesetzt.</p><div class="row">${btn('resetGame()','Neu starten')}${btn('closeBox()','Abbrechen','second')}</div>`)}
function resetGame(){state={};record();launch()}
function launch(){unlock();beep(180,.7,3);({map:mapRoom,lab:lab,pipe:pipes,reward:reward,world:()=>world(state.place||0),end:finish}[state.at]||intro)()}
function intro(){
 const msg='AURORA empfängt ein Signal von einem fremden Planeten. Ein Wesen zeichnet sechs Kreise in die Luft. Wir verstehen nur drei Wörter … Wasser … Licht … Antwort. Könnt ihr die Botschaft entschlüsseln?';
 page('intro',`<div class="wrap"><div class="duo">${lumi()}<div class="panel"><div class="over">AURORA · Kommandobrücke</div><h2>Ein fremdes Signal</h2><div class="wave">${Array.from({length:32},(_,i)=>`<i style="animation-delay:-${i*.43}s"></i>`).join('')}</div><p>${msg}</p><div class="row">${btn('mapRoom()','Raumkarte öffnen','primary','map')}${btn('readPage()','Vorlesen','second','sound')}</div></div></div></div>`,msg)
}
function mapRoom(){
 state.at='map';record();let names=['Wasserlabor','Energiezentrale','Klimakammer','Biolabor','Observatorium'];
 page('map',`<div class="wrap"><div class="maphead"><h2>Raumkarte</h2><span class="count">${ic('crystal')}${state.won?1:0} / 1</span></div><div class="ship">${names.map((n,i)=>`<button style="left:${[27,73,27,73,50][i]}%;top:${[27,27,73,73,50][i]}%" class="pin ${i?'':'lit'}" onclick="${i?'locked('+i+')':state.won?'reward()':'lab()'}">${ic(i?'lock':state.won?'check':'drop',19)}${n}</button>`).join('')}</div><div class="mapfoot">${lumi()}<p>${state.won?'Euer Kristall ist bereit. Öffnet das Wasserlabor für den Flug.':'Ich bin LUMI. Folgt meinem Signal ins Wasserlabor!'}</p></div></div>`,'Öffnet das Wasserlabor auf der Raumkarte.')
}
function locked(i){let a=['','Woher bekommt ein Tier seine Energie?','Welche Temperatur braucht eine Leuchtalge?','Wie helfen breite Füße auf weichem Boden?','Wo könnte die Leuchtalge wachsen?'];popup('Ausblick auf die Vollversion',`<p>${a[i]}</p><p>Dieser Raum gehört zur späteren Mission. In dieser Probemission öffnet ihr mit einem Kristall den Weg nach Florania.</p>${btn('closeBox()','Zur Raumkarte')}`)}

const msg='Sucht die Probe, in der ein kleiner Stein zu Boden sinkt und dabei Wellen an der Oberfläche erzeugt. Wir brauchen flüssiges Wasser.';
function sample(i){
 let inside=[
 '<path fill="#9adfff" d="M37 33l39-13 30 16-39 14z"/><path fill="#438dc9" d="M37 33l30 17v43L37 74z"/><path fill="#68c7f4" d="M67 50l39-14v42L67 93Z"/><path stroke="#dbffff" fill="none" stroke-width="2" d="M37 33l30 17 39-14M67 50v43m15-43 16-6-2 17"/>',
 '<path fill="#1097bd" d="M15 68Q30 46 58 57T125 51V99H15Z"/><path d="M15 68Q30 46 58 57T125 51 M34 78q10-8 23-5m13 8q18 5 38-4" stroke="#77fcff" stroke-width="4" fill="none"/><circle cx="89" cy="33" r="13" fill="#ffe1a3"/>',
 '<path fill="none" stroke="#bce9fa" stroke-width="6" stroke-linecap="round" d="M42 84C64 60 20 57 42 32M70 86C92 57 46 52 70 21M98 84C120 60 75 57 98 32"/>'
 ][i];return `<svg aria-hidden="true" viewBox="0 0 140 118">${inside}</svg>`
}
function lab(){
 state.at='lab';record();beep(400,.35);page('lab',`<div class="wrap"><div class="panel wide"><div class="between"><div><div class="over">Forschungsblatt · 01</div><h2>Wasserlabor</h2></div>${round('mapRoom()','Raumkarte','map')}</div><div class="radio">${lumi()}<p>${msg}</p>${round('say(msg,true)','Funkspruch hören','sound')}</div><p>Besprecht eure Wahl. Kreist die Ziffer auf dem Blatt ein und tippt auf die Probe.</p><div class="samples">${['Eisblock','Wasser im See','Wasserdampf'].map((a,i)=>`<button class="sample" onclick="answer(${i})"><b>${[6,4,8][i]}</b>${sample(i)}${a}</button>`).join('')}</div><div id="reply" aria-live="polite"></div><div class="between">${btn('sheet()','Forschungsblatt','flat','book')}${btn('hint()','LUMIs Tipp','second','help')}</div></div></div>`,msg+' 6. Eisblock. 4. Wasser im See. 8. Wasserdampf.')
}
function feedback(s){let p=$('#reply');p.innerHTML='<p class="tip">'+s+'</p>';say(p.innerText);p.scrollIntoView({block:'nearest'})}
function hint(){
 state.hints=(state.hints||0)+1;record();let i=state.hints,opts=document.querySelectorAll('.sample');if(i>1)opts[0].disabled=true;if(i>2)opts[1].classList.add('show');
 feedback(i===1?'Stellt euch vor, ihr werft einen Kiesel hinein. Wo hört ihr ein Platschen?':i===2?'Auf dem Eis bleibt der Stein liegen. Wo findet er eine Oberfläche, die nachgibt?':'Der Stein taucht in den See ein. Die Wellen breiten sich im Kreis aus. Tippt auf Ziffer 4.')
}
function answer(i){
 if(i!==1){
 beep(330,.26,.68);state.errors=(state.errors||0)+1;record();if(state.errors>=2){state.hints=state.errors-1;hint();return}
 feedback(i===0?'Im festen Eis kann der Stein nicht versinken. Welche Probe gibt nach?':'Wasserdampf ist ein Gas. Wo gibt es eine flüssige Oberfläche für die Wellen?');return}
 state.won=true;state.at='pipe';record();win();
 popup('Kristall gefunden!',`<div class="count">${ic('crystal',42)}Wasserlabor · Ziffer 4</div><p>Der Stein sinkt im See. An der Oberfläche bilden sich Wellen. Alles Leben, das wir auf der Erde kennen, braucht flüssiges Wasser.</p><p>Tragt die <strong>4</strong> in das erste Codefeld ein. Jetzt darf das andere Kind die Leitung reparieren.</p>${btn('pipes()','Leitung reparieren','primary','drop')}`)
}
let angles,runId,solved;
function pipes(){
 angles=[1,3,1];solved=false;state.at='pipe';record();
 page('pipe',`<div class="wrap"><div class="panel"><div class="over">Wasserlabor · Minispiel</div><h2>Ein Tropfen für LUMI</h2><p>Dreht die drei Rohre durch Antippen. Das Wasser muss vom Tropfen links bis zum Kristall rechts fließen.</p><div class="pipegrid">${ic('drop',30)}${angles.map((a,i)=>`<button class="slot" aria-label="Rohr ${i+1} drehen" onclick="turn(${i})"><svg style="transform:rotate(${a*90}deg)" viewBox="0 0 110 110"><rect y="33" width="110" height="44" fill="#8bcce7"/><rect y="39" width="110" height="32" fill="#197696"/><path d="M0 49h110" stroke="#48d6ff" stroke-width="6"/><path d="M12 30v50M98 30v50" stroke="#b5ecff" stroke-width="9"/></svg></button>`).join('')}${ic('crystal',30)}</div><p id="timer" aria-live="polite">Ihr habt so viel Zeit, wie ihr braucht.</p><div id="pipeButtons" class="row">${btn('timerStart(this)','20 Sekunden starten','second')}${btn('assist()','LUMI hilft','second','star')}</div></div></div>`,'Dreht alle drei Rohrstücke waagerecht. Ihr habt so viel Zeit, wie ihr braucht.')
 cleanup=()=>clearInterval(runId)
}
function timerStart(b){b.remove();let s=20;$('#timer').textContent='20 Sekunden';runId=setInterval(()=>{if(modal.open||document.hidden)return;s--;$('#timer').textContent=s>0?s+' Sekunden':'Die Zeit ist um. Macht in Ruhe weiter oder holt LUMI dazu.';if(!s)clearInterval(runId)},1000)}
function turn(i){
 if(solved)return;beep(510,.11,.84);angles[i]++;document.querySelectorAll('.slot svg')[i].style.transform='rotate('+angles[i]*90+'deg)';
 if(angles.every(a=>a%2===0)){solved=true;clearInterval(runId);$('#timer').textContent='Die Leitung ist frei!';$('#pipeButtons').innerHTML='';later(()=>{$('.pipegrid').insertAdjacentHTML('beforeend','<i class="drop"></i>');beep(220,1.5,4)},300);later(reward,2100)}
}
function assist(){angles.forEach((v,i)=>{if(v%2)later(()=>{if(angles[i]%2)turn(i)},i*350)})}
function reward(){
 state.at='reward';record();win();let msg='Die Nachricht ist entschlüsselt! Meine Kamera zeigt mir Pflanzen und Wasser, aber keine Tiere. Findet auf Florania zwei Lebensräume. Welche Wesen könnten dort leben?';
 page('reward',`<div class="wrap"><div class="duo">${lumi()}<div class="panel"><div class="over">${ic('crystal')}Kristall aktiviert</div><h2>Signal entschlüsselt</h2><p>${msg}</p><div class="row">${btn('flight()','Nach Florania','primary','play')}${btn('mapRoom()','Raumkarte','second','map')}</div></div></div></div>`,msg)
}
function flight(){
 page('landing',`<div class="flight"><div><div class="over">AURORA · Landeanflug</div><h2 id="flight">Florania</h2></div>${btn('world(0)','Anflug überspringen','second')}</div>`);cleanup=wind(5.8);beep(65,4,2.4);later(()=>$('#flight').textContent='Eintritt in die Atmosphäre',1850);later(()=>$('#flight').textContent='Landung am Wasserfall',4500);later(()=>world(0),7000)
}
$('#sparkles').innerHTML=Array.from({length:95},()=>{let s=1+Math.random()*2;return `<i class="star" style="top:${Math.random()*100}%;left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-delay:-${Math.random()*4}s"></i>`}).join('')
start();


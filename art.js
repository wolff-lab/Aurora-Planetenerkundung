const animals=[
 ['Fennek','Große Ohren','Über die großen, gut durchbluteten Ohren kann der Wüstenfuchs Wärme abgeben. Wo hätte dein Wesen eine Fläche zum Abkühlen?'],
 ['Kaiserpinguin','Dichtes Gefieder','Eine isolierende Fettschicht und dichte Federn helfen dem Pinguin, Wärme zu halten. Welche Schichten hätte dein Wesen?'],
 ['Oktopus','Haftende Arme','Mit seinen Saugnäpfen hält er sich an Felsen fest und greift nach Nahrung. Wo könnte dein Tier solche Saugnäpfe gebrauchen?'],
 ['Chamäleon','Greiffüße','Die Zehen greifen von zwei Seiten um einen Ast. Was müsste dein Tier besonders sicher festhalten?'],
 ['Gleithörnchen','Eine gespannte Haut','Zwischen Vorder- und Hinterbeinen spannt sich eine Flughaut. Damit gleitet das Tier von Baum zu Baum. Wie landet dein Wesen?'],
 ['Plattfisch','Tarnung am Boden','Die flache Form und die gefleckte Oberseite lassen den Fisch mit dem Untergrund verschmelzen. Welche Muster passen zu deiner Welt?']
]
function finish(){
 remember('end')
 let p=planet(),msg='Male auf ein eigenes DIN-A4-Blatt eine Landschaft auf '+p.name+' mit mehreren selbst erfundenen Lebewesen. Zeige an einem Detail, wie eines von ihnen dort leben kann.'
 page('end',`<div class="wrap"><div class="panel artwork"><div class="over">${p.name} · Dein Kunstauftrag</div><h2>Ein Bild für LUMI</h2><p>${msg}</p><p class="hint">Nutze Bleistift, Buntstifte und Wachsmalstifte. Ob Hoch- oder Querformat, welche Farben und Formen du wählst, entscheidest du.</p><div class="row">${btn('animalBook(state.planet)','Tierarchiv','second','book')}${btn('builder()','Baukasten','second','crystal')}${btn('idea()','Ideen','second','star')}</div><div class="radio">${lumi()}<p>Zeigt euch eure Bilder. Was entdeckt ihr? „Ich vermute, dein Wesen kann …, weil ich … sehe.“</p></div><div class="row">${btn('world(state.place)','Weiterforschen','second')}${btn('cinema()','Bild fertig · LUMIs Abschied','primary','play')}</div></div></div>`,msg);scene(p.places[state.place][0])
}
function animalBook(i){
 const a=animals[i]
 popup('Tierarchiv der Erde',`<div class="bioCard"><div class="animal" role="img" aria-label="${a[0]}" style="background-position:${(i%3)*50}% ${i>=3?100:0}%"></div><div><div class="over">${a[0]}</div><h3>${a[1]}</h3><p>${a[2]}</p></div></div><div class="row">${animals.map(([name],j)=>btn('animalBook('+j+')',name,j===i?'tag active':'tag')).join('')}</div>${btn('closeBox()','Zurück zum Bild')}`)
}
let ideaNo=0
function idea(){
 let ps=[...planet().places.map(a=>a[4]),'Dein Wesen ist kleiner als dein Daumen. Wo versteckt es sich heute Nacht?','Wie finden sich zwei deiner Tiere, wenn es stockdunkel ist?','Eine Pflanze ist gleichzeitig ein Zuhause. Wie gelangen die Bewohner hinein?',planet().clue]
 popup('LUMIs Ideenwerkstatt','<p>'+ps[ideaNo++%ps.length]+'</p><div class="row">'+btn('idea()','Andere Idee','second')+btn('closeBox()','Losmalen')+'</div>')
}
let parts=[0,0,0,0,0,0]
const labels=[['Körper','Rund','Schmal','Flach'],['Augen','Paar','Drei','Stiele'],['Flügel','Keine','Segel','Federn'],['Beine','Pfoten','Flossen','Fäden'],['Haut','Flecken','Streifen','Schuppen'],['Farbe','Türkis','Orange','Lila']]
function builder(){
 popup('Dein Kreaturenbaukasten',`<p>Tippe auf die Merkmale und kombiniere sie. Verändere die Idee später auf deinem Blatt.</p><div id="specimen"></div><div id="choices"></div><div class="row">${btn('shuffleParts()','Zufall','second','star')}${btn('closeBox()','Zum Bild')}</div>`);drawCreature()
}
function shuffleParts(){parts=parts.map(()=>Math.floor(Math.random()*3));drawCreature()}
function changePart(i){parts[i]=(parts[i]+1)%3;beep(540,.11);drawCreature();say(labels[i][0]+': '+labels[i][parts[i]+1])}
function drawCreature(){
 let [b,e,w,f,s,col]=parts,tint=['#57ffe0','#ffbe65','#c391ff'][col]
 const pair=content=>'<g>'+content+'</g><g transform="translate(360 0) scale(-1 1)">'+content+'</g>'
 let wings=['','<path d="M155 118Q106 10 26 44Q56 99 40 127Q91 92 155 140Z"/><path d="M146 118L34 50M119 110L53 110" stroke="white" opacity=".6"/>','<path d="M145 131Q20 137 30 110L83 101Q3 80 27 66L91 79Q20 31 52 24Q114 35 145 131"/>'][w]
 let feet=['<path d="M138 152l-18 51-28 1q-4 18 42 13L162 159Z"/>','<path d="M145 143Q52 163 66 209Q93 187 134 194L170 150Z"/>','<path d="M131 143Q80 222 62 183M152 159Q100 206 150 220M168 158Q186 203 161 215" fill="none" stroke="'+tint+'" stroke-width="10" stroke-linecap="round"/>'][f]
 const eye=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="16" fill="white"/><circle r="12" fill="#14183a"/><circle cx="-4" cy="-4" r="4" fill="white"/></g>`
 let eyes=e===2?pair('<path stroke="'+tint+'" stroke-width="11" d="M157 92L136 36"/>'+eye(136,36)):pair(eye(158,105))+(e===1?eye(180,73):'')
 let skin=['<circle cx="8" cy="8" r="5"/>','<path d="M0 0L20 20" fill="none" stroke="#051345" stroke-width="6"/>','<path d="M0 5Q10 26 20 5" fill="none" stroke="#051345" stroke-width="3"/>'][s]
 $('#specimen').innerHTML=`<svg role="img" aria-label="Dein Entwurf" viewBox="0 0 360 236"><defs><radialGradient id="tint" cx="45%" cy="28%" r="80%"><stop stop-color="#fff"/><stop offset=".54" stop-color="${tint}"/><stop offset="1" stop-color="#22508f"/></radialGradient><pattern id="skin" width="20" height="20" patternUnits="userSpaceOnUse">${skin}</pattern></defs><g stroke="#86edff" fill="url(#tint)" stroke-width="2">${pair(wings+feet)}<ellipse cx="180" cy="121" rx="${[73,46,99][b]}" ry="${[66,88,41][b]}"/></g><ellipse cx="180" cy="121" rx="${[72,45,98][b]}" ry="${[65,87,40][b]}" fill="url(#skin)" opacity=".15"/>${eyes}<path d="M164 131q16 12 32 0" fill="none" stroke="#161933" stroke-width="5" stroke-linecap="round"/></svg>`
 $('#choices').innerHTML=labels.map((a,i)=>btn('changePart('+i+')','<small>'+a[0]+'</small>'+a[1+parts[i]],'tag')).join('')
}
const lines=[
 [0,'Als ich euch die sechs Kreise geschickt habe, fehlte mir etwas.'],
 [6,'Ich konnte sehen, wo das Eis bricht und wo der Wind die Blätter bewegt.'],
 [12.5,'Aber wer lebt dort?'],
 [15,'Schaut noch einmal auf euer Bild.'],
 [18.5,'Wo würde sich euer Wesen heute Nacht verstecken?'],
 [24,'Jetzt verstehe ich eure Antwort.'],
 [27,'Ihr habt mir gezeigt, wie aus einem Ort ein Zuhause wird.'],
 [32.5,'Danke, Forschungsteam!']
]
function cinema(){
 remember('cinema')
 page('cinema',`<div class="wrap"><div class="film">${planets.map((p,i)=>'<div style="--i:'+i+'">'+globe(i)+'</div>').join('')}${lumi()}</div><div class="subtitle"><div class="over">LUMI · Letzter Funkspruch</div><p id="caption" aria-live="polite"></p><progress id="timeline" value="0" max="36"></progress></div><div class="row">${btn('pauseFilm(this)','Pause','second')}${btn('curtain()','Zum Abschluss','second')}</div></div>`)
 let elapsed=0,stamp=performance.now(),paused=false,frame,segment=-1
 function loop(t){let dt=Math.min(.12,(t-stamp)/1000);stamp=t
 if(!paused&&!modal.open&&!document.hidden){elapsed+=dt;$('#timeline').value=elapsed;let i=lines.filter(x=>x[0]<=elapsed).length-1
 if(i!==segment){segment=i;$('#caption').textContent=lines[i][1];if(!mute)say(lines[i][1],true);if(i===5)win()}
 if(elapsed>=36){curtain();return}}
 frame=requestAnimationFrame(loop)}
 pauseFilm=b=>{paused=!paused;b.textContent=paused?'Weiter':'Pause';$('.film').classList.toggle('still',paused);if(paused)hush();else segment=-1}
 frame=requestAnimationFrame(loop);cleanup=()=>cancelAnimationFrame(frame)
}
let pauseFilm
function curtain(){remember('end');win();page('reward',`<div class="wrap"><div class="duo">${lumi()}<div class="panel"><div class="over">AURORA · ${planet().name}</div><h2>Mission geschafft!</h2><p>Fünf Kristalle, sechs Welten und ein Bild, das nur du so malen konntest. Danke für deine Antwort!</p><div class="row">${btn('cinema()','Noch einmal ansehen','second','play')}${btn('atlas()','Andere Welt','second')}${btn('home()','Zur Startseite')}</div></div></div></div>`);scene(planet().places[state.place][0])}
start()

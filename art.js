const animals=[
 ['Fennek','Große Ohren','Über die großen, gut durchbluteten Ohren kann der Wüstenfuchs Wärme abgeben. Wo hätte dein Wesen eine Fläche zum Abkühlen?'],
 ['Kaiserpinguin','Dichtes Gefieder','Eine isolierende Fettschicht und dichte Federn helfen dem Pinguin, Wärme zu halten. Welche Schichten hätte dein Wesen?'],
 ['Oktopus','Haftende Arme','Mit seinen Saugnäpfen hält er sich an Felsen fest und greift nach Nahrung. Wo könnte dein Tier solche Saugnäpfe gebrauchen?'],
 ['Chamäleon','Greiffüße','Die Zehen greifen von zwei Seiten um einen Ast. Was müsste dein Tier besonders sicher festhalten?'],
 ['Gleithörnchen','Eine gespannte Haut','Zwischen Vorder- und Hinterbeinen spannt sich eine Flughaut. Damit gleitet das Tier von Baum zu Baum. Wie landet dein Wesen?'],
 ['Plattfisch','Tarnung am Boden','Die flache Form und die gefleckte Oberseite lassen den Fisch mit dem Untergrund verschmelzen. Welche Muster passen zu deiner Welt?']
]
function animalBook(i){
 const a=animals[i]
 popup('Tierarchiv der Erde',`<div class="bioCard"><div class="animal" role="img" aria-label="${a[0]}" style="background-position:${(i%3)*50}% ${i>=3?100:0}%"></div><div><div class="over">${a[0]}</div><h3>${a[1]}</h3><p>${a[2]}</p></div></div><div class="row">${animals.map(([name],j)=>btn('animalBook('+j+')',name,j===i?'tag active':'tag')).join('')}</div>${btn('closeBox()','Zurück zum Bild')}`)
}

// Short visual cues, palette, local challenges and adaptations in planet order.
const habitats=[
 [['Glühende Hitze|Zeige einen Vulkan mit Funken und fließender Lava.','Schwarzes Gestein|Lass die heiße Glut durch dunkle Risse leuchten.','Kühler Rückzugsort|Verstecke eine Wasserquelle im Schatten der Felsen.'],
 ['Basaltgrau','Feuerorange','Schwefelgelb','Silberblau'],['#68738b','#ff762f','#ffd553','#95c7eb'],
 ['zwischen Lava und Felsen','zum Aufspüren kühler Spalten','zum Sammeln von Tropfen','für den Weg über erkaltete Lava','neben der Felsquelle'],['Hitzeschild','Gleitflügel','Wärmefühler'],[0,1,2]],
 [['Eisige Kälte|Zeige einen gefrorenen Wasserfall und große Eiskristalle.','Frostwind|Zeichne Schneefahnen, die in eine Richtung wehen.','Schutz im Eis|Lass unter dem Eis dunkles Wasser oder hinter Kristallen niedrige Pflanzen erkennen.'],
 ['Schneeweiß','Gletscherblau','Nachtblau','Polargrün'],['#e3f6ff','#50caff','#525bad','#64e9bf'],
 ['im Schnee','für den kalten Wind','zum Graben im Schnee','für das weiche Schneefeld','neben dem Eisfall'],['Wärmekragen','Eispanzer','Schneeflügel'],[3,0,1]],
 [['Leben unter Wasser|Male einen Felsbogen und lange Algenbänder.','Strömung|Neige die Algen und zeichne aufsteigende Blasen.','Licht und Tiefe|Lass helle Sonnenstrahlen nach unten in dunklem Blau verschwinden.'],
 ['Türkis','Korallenrot','Tiefseeblau','Algengrün'],['#2edfcc','#fc7066','#4567e1','#7fc740'],
 ['unter Wasser','für die Strömung','zum Festhalten am Riff','für den Meeresgrund','neben den langen Algen'],['Fächerflossen','Leuchtfühler','Muschelpanzer'],[4,2,0]],
 [['Wärme und Feuchtigkeit|Zeige Wassertropfen, feinen Nebel oder Gischt in der warmen Luft.','Viel Wasser|Male einen Wasserfall, der in einen Bach stürzt.','Dichter Dschungel|Lass Riesenblätter und Blüten über dunklen Wurzeln wachsen.'],
 ['Blattgrün','Blütenrosa','Rindenbraun','Sonnengelb'],['#80cf3c','#ff78ae','#ae7346','#ffce45'],
 ['im feuchten Dschungel','zwischen den Riesenblättern','zum Greifen nach Ästen','zum Klettern auf nassen Wurzeln','neben einer Riesenblüte'],['Blattflügel','Tastfühler','Regenkragen'],[1,2,3]],
 [['Geringe Schwerkraft|Zeige einen weiten Sprung oder ein gleitendes Tier.','Schwebende Felsen|Male Inseln über Wolken mit tiefen Lücken dazwischen.','Kräftiger Wind|Lass Federn und Samen in dieselbe Richtung fliegen.'],
 ['Wolkengrau','Himmelblau','Abendrosa','Federgold'],['#bfc9e3','#59baf8','#ef88b5','#ffd063'],
 ['über den Wolken','für den Flug im Wind','zum Festhalten am Fels','für die Landung nach weiten Sprüngen','neben den Federpflanzen'],['Segelflügel','Windfühler','Steuerflossen'],[1,2,4]],
 [['Grelles Licht|Setze helle Lichtblitze neben tiefe Schatten.','Kristallberge|Male kantige, farbige Spitzen, die sich im See spiegeln.','Farbiges Licht|Lass einen Kristall einen Lichtstrahl in bunte Streifen teilen.'],
 ['Amethyst','Kristallrosa','Eisblau','Smaragdgrün'],['#a27aff','#ff86dc','#73ddff','#2ec79b'],
 ['zwischen den Kristallen','im grellen Licht','zum Tasten im Schatten','für die kantigen Felsen','neben einer Kristallspitze'],['Spiegelpanzer','Lichtfühler','Prismenflügel'],[0,2,1]]
]
const habitat=()=>habitats[state.planet]
const features=()=>'<div class="features">'+habitat()[0].map((s,i)=>{let [a,b]=s.split('|');return `<div><b>0${i+1}</b><p><strong>${a}</strong><br>${b}</p></div>`}).join('')+'</div>'
function finish(){
 if(!allowed())return atlas()
 remember('brief')
 let msg='Male auf ein eigenes DIN-A4-Blatt eine Landschaft auf '+planet().name+'. Zeige diese drei Merkmale und mehrere selbst erfundene Lebewesen.'
 page('studio',`<div class="wrap"><div class="panel brief"><div class="over">${planet().name} · Dein Kunstauftrag</div><h2>Ein Bild für LUMI</h2><p>${msg}</p>${features()}<div class="radio">${lumi()}<p>Entwirf zuerst dein Fantasietier. Zeige später im Bild, wie es auf ${planet().name} leben kann.</p></div><div class="row">${btn('builder(0)','Fantasietier erstellen','primary','crystal')}${btn('animalBook(state.planet)','Tierarchiv','second','book')}${btn('world(state.place)','Zur Landschaft','flat')}</div></div></div>`)
 scene(planet().places[0][0]);say(stage.innerText)
}
function questions(){
 let [,names,,h,adapt]=habitat()
 return [
 ['Welche Fell- oder Hautfarbe passt '+h[0]+'?',names],
 ['Welche Kopfform wählst du '+h[1]+'?',['Rund','Breit','Spitz']],
 ['Wie viele Arme braucht dein Tier '+h[2]+'?',['Keine Arme','2 Arme','4 Arme']],
 ['Wie viele Beine hat es '+h[3]+'?',['2 Beine','4 Beine','6 Beine']],
 ['Wie groß ist dein Tier '+h[4]+'?',['Klein wie eine Maus','So groß wie ein Fuchs','Riesig wie ein Elefant']],
 ['Was hilft deinem Tier auf '+planet().name+'?',adapt]]
}
function builder(step=state.step||0){
 if(!allowed())return atlas()
 state.step=step;remember('model')
 let [q,a]=questions()[step]
 page('studio',`<div class="wrap"><div class="panel labkit"><div class="between"><div class="over">${planet().name} · Tierwerkstatt</div><b>${step+1} / 6</b></div><div class="steps">${questions().map((_,i)=>'<i class="'+(i<=step?'on':'')+'"></i>').join('')}</div><div class="radio">${lumi()}<h2>${q}</h2></div><div class="answers">${a.map((s,i)=>btn('pick('+i+')',(step===0?'<i style="background:'+habitat()[2][i]+'"></i>':step===1?'<i class="shape h'+i+'"></i>':'')+s,'second '+(state.design[step]===i?'chosen':''))).join('')}</div><div class="row">${btn(step?'builder('+(step-1)+')':'finish()',step?'Zurück':'Kunstauftrag','flat')}${btn('animalBook(state.planet)','Tierarchiv','flat','book')}</div></div></div>`,q+' '+a.join('. '))
 scene(planet().places[0][0])
}
function pick(i){beep(490,.12);state.design[state.step]=i;delete state.variant;if(state.step<5)builder(state.step+1);else variants()}
const designText=()=>questions().map((q,i)=>q[1][state.design[i]]).join(' · ')
const types=['Tupfen','Wellen','Schuppen','Federn']
function variants(){
 if(!allowed())return atlas()
 if(state.design.length!==6)return builder(0)
 remember('variants')
 page('studio',`<div class="wrap"><div class="panel ideas"><div class="over">${planet().name} · Vier Vorschläge</div><h2>Welches Tier zieht bei dir ein?</h2><p class="hint">${designText()}</p><div class="quartet">${types.map((s,i)=>btn('selectAnimal('+i+')','<canvas width="720" height="640"></canvas><span>'+s+'</span>','choice')).join('')}</div><div class="row">${btn('builder(0)','Antworten ändern','second')}${btn('builder(5)','Zurück','flat')}</div></div></div>`)
 scene(planet().places[0][0])
 document.querySelectorAll('.choice canvas').forEach((el,i)=>creature(el,i));say(stage.innerText)
}
function selectAnimal(i){state.variant=i;state.place=0;state.pos=null;win();painting()}
function painting(){
 if(!allowed())return atlas()
 if(state.variant==null)return variants()
 remember('end')
 let p=planet(),key=p.places[state.place][0],v=state.variant
 page('studio',`<div class="wrap"><div class="composition"><div><div class="window" style="background-image:url(${asset(key)})"><canvas class="pet" aria-label="${designText()}" role="img" width="720" height="640"></canvas>${round('expandScene()','Bild vergrößern oder verkleinern','full')}</div><div class="row locations">${p.places.map((s,i)=>btn('moveScene('+i+')',s[1],'tag '+(state.place===i?'active':''))).join('')}</div><p class="tip">Ziehe dein Tier an einen passenden Platz. Du kannst den Ort wechseln und das Bild vergrößern.</p></div><div class="panel"><div class="over">${p.name} · DIN A4</div><h2>Jetzt male dein Bild!</h2><p>Male die Landschaft von ${p.name} mit deinem Tier und weiteren erfundenen Lebewesen. Mache diese Merkmale sichtbar.</p>${features()}<p>Dein Tier hat eine Besonderheit. Zeige im Bild, wie „${habitat()[4][state.design[5]]}“ beim Überleben hilft. Du darfst deine Idee beim Malen verändern.</p><p class="hint">Bleistift, Buntstifte und Wachsmalstifte · Hoch- oder Querformat</p><div class="row">${btn('variants()','Anderes Tier','second')}${btn('atlas()','Andere Welt','flat')}${btn('cinema()','Bild fertig · LUMIs Abschied','primary','play')}</div></div></div></div>`)
 scene(key);say($('.composition .panel').innerText)
 const holder=$('.window'),pet=$('.pet'),fx=landscapeFX(key)
 holder.prepend(fx.layer);fx.layer.className='weather';creature(pet,v)
 let width=[24,38,51][state.design[4]]
 pet.style.width=width+'%'
 function place(x,y){
  let a=width*.0048,b=width*.0071
  x=Math.max(a,Math.min(1-a,x));y=Math.max(b,Math.min(1-b,y))
  pet.style.left=x*100+'%';pet.style.top=y*100+'%';state.pos=[x,y]
 }
 place(...(state.pos||[.46,.66]))
 function drag(e){let r=holder.getBoundingClientRect();place((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}
 holder.onpointerdown=e=>{if(e.target.closest('button'))return;holder.setPointerCapture(e.pointerId);drag(e)}
 holder.onpointermove=e=>{if(holder.hasPointerCapture(e.pointerId))drag(e)}
 holder.onlostpointercapture=record
 let id
 function animate(t){fx.draw(t);id=requestAnimationFrame(animate)}
 id=requestAnimationFrame(animate);cleanup=()=>{cancelAnimationFrame(id);document.body.classList.remove('enlarged')}
}
function moveScene(i){state.place=i;painting()}
function expandScene(){document.body.classList.toggle('enlarged')}

// The character is assembled on this device. All four species share the chosen anatomy.
const headLibrary={}
function creature(canvas,v){
 let [color,shape,arms,legs,size,extra]=state.design,tint=habitat()[2][color],trait=habitat()[5][extra]
 let c=canvas.getContext('2d'),g=c.createRadialGradient.bind(c)
 const rgb=[1,3,5].map(i=>parseInt(tint.slice(i,i+2),16))
 function shade(k){return 'rgb('+rgb.map(x=>Math.round(k>1?x+(255-x)*(k-1):x*k)).join(',')+')'}
 function enamel(x,y,r){
  let a=g(x-r*.32,y-r*.42,0,x,y,r);[1.74,1.1,.76,.35,.72].forEach((k,i)=>a.addColorStop([0,.27,.54,.88,1][i],shade(k)));return a
 }
 function oval(x,y,w,h,fill,rot=0){c.beginPath();c.ellipse(x,y,w,h,rot,0,Math.PI*2);c.fillStyle=fill;c.fill()}
 function stroke(path,w,ink){c.strokeStyle=ink;c.lineWidth=w;c.lineCap='round';c.stroke(new Path2D(path))}
 function leaf(path,fill){let p=new Path2D(path);c.fillStyle=fill;c.fill(p);stroke(path,1,shade(1.47))}
 function mirror(fn){for(let sign of [1,-1]){c.save();c.scale(sign,1);fn();c.restore()}}
 const b=[62,46,74,55][v],y=[214,206,222,215][v],h=[63,77,49,65][v]
 c.scale(2,2);c.translate(180,0)
 oval(0,296,106,10,'#00041655')
 mirror(()=>{
  if(trait===1||trait===4){
   c.save();c.translate(30,165);c.scale(.93,.87);c.rotate(trait===4?.36:-.18)
   for(let j=0;j<(trait===1?6:4);j++){
    c.rotate(.23);c.globalAlpha=.88
    leaf('M0 10Q25 -78 128 -70Q105 -25 0 10',enamel(64,-34,61))
    stroke('M2 7Q48 -36 119 -65',1.3,shade(1.73))
   }
   c.restore()
  }
  if(trait===2){
   stroke('M36 116 Q80 8 118 48',5,shade(.46));stroke('M36 115 Q80 8 118 47',2,shade(1.54));oval(118,48,9,10,enamel(118,48,11))
  }
  if(trait===0)for(let j=0;j<5;j++){
   c.save();c.translate(b-14,171+15*j);c.rotate(-.64+.27*j)
   leaf('M-18 -14 L13 -25 L43 -6 L28 17 L-6 28Z',enamel(7,0,36));c.restore()
  }
  if(trait===3)for(let j=0;j<11;j++){
   c.save();c.translate(0,151);c.rotate(-.56+.21*j)
   leaf('M26 -16Q65 -24 93 4Q68 31 26 17Z',enamel(64,0,34));c.restore()
  }
  for(let i=legs;i>=0;i--){
   let x=25+(i-legs/2)*15,foot=legs===0?37:[21,61,103][i],fy=295-i*4,hip=y+20
   let d='M'+x+' '+hip+' Q'+(foot+8)+' 254 '+foot+' '+fy
   stroke(d,24,shade(.32));stroke(d,20,shade(.77));stroke(d,9,shade(1.1))
   oval(foot,fy,17,11,enamel(foot,fy,16))
   for(let j=-1;j<2;j++)oval(foot+j*9,fy+4,5,5,enamel(foot+j*9,fy+4,6))
  }
  for(let j=0;j<arms;j++){
   let x=126+j*9,yy=j?248:177
   let d='M'+(b-16)+' '+(y-20+24*j)+' Q100 '+(j?210:245)+' '+x+' '+yy
   stroke(d,19,shade(.37));stroke(d,16,shade(.94));stroke(d,6,shade(1.32))
   for(let k=-1;k<=1;k++)oval(x+11,yy+9*k,10,5,enamel(x+11,yy+9*k,10),k*.58)
   oval(x,yy,13,12,enamel(x,yy,14))
  }
 })
 c.save();c.translate(0,y);c.scale(1,h/b)
 oval(0,0,b,b,enamel(0,0,b))
 c.clip()
 for(let j=-3;j<5;j++)for(let i=-5;i<6;i++){
   c.save();c.translate(i*17+(j%2)*8,j*14)
   if(v===0){oval(0,0,5,6,shade(.44));oval(0,-1,3,3,shade(1.52))}
   if(v===1)stroke('M-9 0 Q0 9 9 0',4,'#10213383')
   if(v===2)stroke('M-9 -4 Q0 14 9 -4',2,'#dcfff898')
   if(v===3){oval(0,0,6,12,'#fcfff655',i*.15);oval(0,-1,4,9,'#06131b76',i*.15)}
   c.restore()
 }
 oval(0,b*.2,b*.55,b*.73,'#fff2d6d1')
 for(let j=0;j<4;j++)stroke('M-18 '+(j*10)+' q18 14 36 0',2,shade(1.34))
 c.restore()
 let sheet=['roundheads','broadheads','foxheads'][shape]
 if(!headLibrary[sheet]){let img=new Image();img.src=asset(sheet);headLibrary[sheet]=img}
 let pic=headLibrary[sheet]
 function face(){
  if(!canvas.isConnected)return
  let src=document.createElement('canvas'),s=src.getContext('2d')
  src.width=src.height=512
  s.drawImage(pic,(v%2)*512,(v>>1)*512,512,512,0,0,512,512)
  let pixels=s.getImageData(0,0,512,512),d=pixels.data,top=512,bottom=0
  for(let i=0;i<d.length;i+=4){
   if(!d[i+3])continue
   let row=i>>11
   if(d[i+3]>125){top=Math.min(top,row);bottom=Math.max(bottom,row)}
   let k=Math.min(1,Math.max(0,(d[i+1]-d[i]+9)/32)),l=(d[i+2]+d[i+1])*.5/160
   for(let j=0;j<3;j++){let val=rgb[j]*l+Math.max(0,l-1)*120;d[i+j]=d[i+j]*(1-k)+val*k}
  }
  s.putImageData(pixels,0,0)
  let ww=[170,150,178,164][v]*(shape===1?1.12:1)
  let base=y-h*.52
  c.shadowColor='#080c22aa';c.shadowBlur=15;c.shadowOffsetY=9
  c.drawImage(src,-ww/2,base-ww*bottom/512,ww,ww)
 }
 if(pic.complete&&pic.naturalWidth)face();else pic.addEventListener('load',face,{once:true})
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
 if(!allowed()||state.variant==null)return atlas()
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

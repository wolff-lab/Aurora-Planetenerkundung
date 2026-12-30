const rooms=[
 {name:'Wasserlabor',bg:'lab',icon:'drop',call:'Sucht die Probe, in der ein kleiner Stein zu Boden sinkt und dabei Wellen an der Oberfläche erzeugt. Wir brauchen flüssiges Wasser.',options:[[6,'Eisblock'],[4,'Wasser im See'],[8,'Wasserdampf']],right:1,why:'Der Stein sinkt im See. An der Oberfläche bilden sich Wellen. Alles Leben, das wir auf der Erde kennen, braucht flüssiges Wasser.',tips:['Wo hört ihr ein Platschen?','Auf dem Eis bleibt der Stein liegen. Welche Probe gibt nach?','Flüssiges Wasser findet ihr im See.'],extra:['Eine Pfütze verschwindet in der Sonne. Was ist mit dem Wasser passiert?','Es kann verdunstet sein. Das Wasser ist dann als unsichtbarer Wasserdampf in der Luft. Ein Teil kann auch versickert sein.']},
 {name:'Energiezentrale',bg:'power',icon:'star',call:'Die Alge nutzt Licht. Eine Schnecke frisst die Alge. Ein Fisch frisst die Schnecke. Schreibt die Kette auf. Wer steht in der Mitte?',options:[[3,'Fisch'],[7,'Schnecke'],[1,'Alge']],right:1,why:'Alge, Schnecke, Fisch. Die Alge nutzt Lichtenergie. Die Schnecke frisst die Alge und dient dem Fisch als Nahrung. So gelangt ein Teil der Energie zum Fisch.',tips:['Wer frisst und wird gefressen?','Die Alge ist der Anfang. Der Fisch steht am Ende.','Die Schnecke steht zwischen Alge und Fisch.'],extra:['Was passiert mit den Fischen, wenn die Algen verschwinden?','In unserer Kette finden die Schnecken weniger Nahrung. Werden die Schnecken seltener, fehlt auch den Fischen Futter.']},
 {name:'Klimakammer',bg:'climate',icon:'crystal',call:'Unsere Leuchtalge wächst nur zwischen 4 und 16 °C. Auch die beiden Grenzwerte sind erlaubt. Welches Becken passt Tag und Nacht?',options:[[8,'Becken A','1 bis 12 °C'],[2,'Becken B','5 bis 14 °C'],[6,'Becken C','8 bis 19 °C']],right:1,why:'Becken B bleibt zwischen 5 und 14 °C. A wird zu kalt und C zu warm. Jedes Lebewesen hat seinen eigenen Temperaturbereich.',tips:['Prüft auch die kälteste Nacht.','In A sind es nur 1 °C. Wird es in einem anderen Becken zu warm?','19 °C sind zu warm. Nur Becken B passt.'],extra:['Nachts sinkt die Temperatur in der Bucht auf 3 °C. Stirbt unsere Leuchtalge?','Bei 3 °C wächst sie nach unseren Angaben nicht. Ob sie stirbt, lässt sich daraus nicht ableiten.']},
 {name:'Biolabor',bg:'bio',icon:'eye',call:'Drei gleich schwere Tiere laufen auf weichem Schlamm. Die Abdrücke zeigen, wie viel Boden ihre Füße berühren. Wer sinkt am wenigsten ein?',options:[[5,'Abdruck A'],[1,'Abdruck B'],[3,'Abdruck C']],right:0,why:'Der breite Fuß verteilt das gleiche Gewicht auf mehr Fläche. So entsteht weniger Druck auf den Boden. Das Tier sinkt weniger tief ein.',tips:['Denkt an breite Schneeschuhe.','Ein schmaler Fuß wie B sinkt leicht ein. Vergleicht die übrigen Flächen.','Abdruck A hat die größte Fläche.'],extra:['Wie müsste der Fuß eines Tieres aussehen, das auf glattem Eis Halt braucht?','Krallen könnten im Eis greifen. Eine raue Sohle könnte zusätzlich vor dem Ausrutschen schützen.']},
 {name:'Observatorium',bg:'scope',icon:'eye',call:'Wo könnte unsere Leuchtalge wachsen? Sie braucht flüssiges Wasser, Licht und immer 4 bis 16 °C. Nährstoffe gibt es an allen drei Orten.',options:[[3,'Höhle','See, dunkel','8 bis 12 °C'],[9,'Bucht','See, hell','6 bis 14 °C'],[1,'Plateau','trocken, hell','7 bis 13 °C']],right:1,why:'Nur die Bucht bietet Licht, flüssiges Wasser und passende Temperaturen. Damit ist Leben dort möglich. Ob es wirklich welches gibt, bleibt offen.',tips:['Prüft Wasser, Licht und Temperatur einzeln.','In der Höhle fehlt Licht. Wo gibt es einen hellen Ort mit Wasser?','Das Plateau ist trocken. Die Bucht erfüllt alle Bedingungen.'],extra:['Beweisen Wasser und Licht, dass auf einem Planeten Leben existiert?','Nein. Wir müssten weitere Hinweise finden. Für bekanntes Leben brauchen wir auch Nährstoffe, Energie und passende Umweltbedingungen.']}
]
const count=()=>Object.keys(state.done).length,openRoom=i=>count()>=[0,0,2,2,4][i],digit=i=>state.done[i]?rooms[i].options[rooms[i].right][0]:'–'
let missed=0
function drawing(k,i){
 if(k===0)return sample(i)
 if(k===3){let w=[21,8,13][i];return `<svg viewBox="0 0 140 118" aria-hidden="true"><g fill="#89efd2"><ellipse cx="70" cy="68" rx="${w*1.3}" ry="23"/>${[-1,0,1].map(n=>`<circle cx="${70+n*w*.94}" cy="${32+Math.abs(n)*4}" r="${w*.36}"/>`).join('')}</g></svg>`}
 if(k===2)return `<svg viewBox="0 0 140 90" aria-hidden="true"><path stroke="#bceaff" stroke-width="14" stroke-linecap="round" d="M70 18v48"/><circle cx="70" cy="65" r="13" fill="#bceaff"/><path stroke="#a06aea" stroke-width="7" stroke-linecap="round" d="M70 ${[49,33,19][i]}V65"/><circle cx="70" cy="65" r="9" fill="#a06aea"/><path stroke="white" stroke-width="2" d="M85 22h12M85 32h7M85 42h12"/></svg>`
 if(k===1)return '<svg aria-hidden="true" viewBox="0 0 140 118">'+[
 '<path fill="#ffc15e" d="M20 60Q55 13 96 53L121 34V86L96 67Q55 107 20 60"/><circle cx="45" cy="56" r="5" fill="#143349"/>',
 '<circle cx="61" cy="59" r="31" fill="#f3a156"/><path d="M66 58q-8 9-12 0t11-14q21 1 14 22t-31 13" fill="none" stroke="#572a3a" stroke-width="4"/><path d="M18 88H100Q116 85 109 57L95 58 86 79H32Z" fill="#ffda87"/><path d="M99 62l-8-20m13 19 9-23" stroke="#ffda87" stroke-width="4"/><circle cx="91" cy="42" r="5" fill="white"/><circle cx="113" cy="38" r="5" fill="white"/>',
 '<path d="M66 95Q37 52 33 33Q66 39 68 75Q58 33 78 12Q94 45 76 74Q98 35 112 39Q101 78 66 95" fill="#71ed92"/>'][i]+'</svg>'
 return `<span class="placeArt" style="background-image:url(${['ice','jungle','levitas'][i]}.webp)"></span>`
}
function lab(k){
 state.current=k;remember('lab');missed=0;let r=rooms[k];beep(400,.35)
 page('lab',`<div class="wrap"><div class="panel wide"><div class="between"><div><div class="over">Forschungsblatt · 0${k+1}</div><h2>${r.name}</h2></div>${round('mapRoom()','Raumkarte','map')}</div><div class="radio">${lumi()}<p>${r.call}</p>${round('say(rooms[state.current].call,true)','Funkspruch hören','sound')}</div><p>Besprecht eure Wahl. Kreist die Ziffer ein und tippt auf eure Antwort.</p><div class="samples">${r.options.map(([d,a,b,c],i)=>`<button class="sample" onclick="answer(${i})"><b>${d}</b>${drawing(k,i)}${a}${b?'<span>'+b+'</span>':''}${c?'<span>'+c+'</span>':''}</button>`).join('')}</div><div id="reply" aria-live="polite"></div><div class="between">${btn('sheet()','Forschungsblatt','flat','book')}<button class="extra" aria-label="Geheime Zusatzfrage" onclick="bonus(${k})">${ic('star',18)}</button>${btn('hint()','LUMIs Tipp','second','help')}</div></div></div>`,r.call+' '+r.options.map(x=>x.join(', ')).join('. '));scene(r.bg)
}
function bonus(k,show=false){
 let a=rooms[k].extra;if(show){state.extras[k]=true;record();win()}
 popup('Zusatzfrage · '+rooms[k].name,'<p>'+a[0]+'</p>'+(show?'<p class="tip">'+a[1]+'</p>':btn('bonus('+k+',true)','Mit LUMI vergleichen'))+btn('closeBox()','Zurück','second'))
}
function hint(){
 let r=rooms[state.current],opts=document.querySelectorAll('.sample');missed++
 if(missed>=2)opts[[0,2,0,1,0][state.current]].disabled=true
 if(missed>=3)opts[r.right].classList.add('show')
 feedback(r.tips[Math.min(2,missed-1)])
}
function answer(i){
 const k=state.current,r=rooms[k];if(i!==r.right){beep(300,.32,.6);hint();return}
 state.done[k]=true;remember('challenge');win()
 popup('Kristall gefunden!',`<div class="count">${ic('crystal',38)}${count()} von 5 · Ziffer ${digit(k)}</div><p>${r.why}</p><p>Tragt die <strong>${digit(k)}</strong> in Feld 0${k+1} ein. Jetzt wechselt ihr die Aufgaben.</p><div class="row">${btn('challenge('+k+')','Zum Minispiel','primary','play')}${missed===0&&!state.extras[k]?btn('bonusReturn('+k+')','Zusatzfrage','second','star'):''}</div>`)
}
function bonusReturn(k,show=false){let a=rooms[k].extra;if(show){state.extras[k]=true;record()}
 popup('Zusatzfrage','<p>'+a[0]+'</p>'+(show?'<p class="tip">'+a[1]+'</p>':btn('bonusReturn('+k+',true)','LUMIs Antwort','second'))+btn('challenge('+k+')','Zum Minispiel'))}
const games=[
 ['Ein Tropfen für LUMI','Dreht alle drei Rohrstücke durch Antippen. Das Wasser soll von links nach rechts fließen.'],
 ['Licht umlenken','Dreht beide Spiegel durch Antippen. Lenkt das Licht von der Sonne zum Sensor oben rechts.'],
 ['Klima stabilisieren','Verschiebt den Temperaturregler in den grünen Bereich zwischen 4 und 16 °C. Haltet die Temperatur dort fünf Sekunden lang.'],
 ['Proben einfangen','Drei leuchtende Proben sind ausgebüxt. Tippt alle drei an, um sie zurückzuholen.'],
 ['Das Signal finden','Verschiebt das Fadenkreuz auf den pulsierenden Stern. Ihr könnt auch direkt auf den Himmel tippen.']
]
let angles,solved,tick,mini,held,caught,knob,aim
function challenge(k){
 state.current=k;remember('challenge');mini=k;solved=false;angles=[1,3,1];held=0;caught=0
 let [a,b]=games[k],inside=[
 ()=>`<div class="pipegrid">${ic('drop',30)}${angles.map((v,i)=>`<button class="slot" aria-label="Rohr ${i+1} drehen" onclick="turn(${i})"><svg style="transform:rotate(${v*90}deg)" viewBox="0 0 110 110"><rect y="33" width="110" height="44" fill="#8bcce7"/><rect y="39" width="110" height="32" fill="#197696"/><path d="M0 49h110" stroke="#48d6ff" stroke-width="6"/><path d="M12 30v50M98 30v50" stroke="#b5ecff" stroke-width="9"/></svg></button>`).join('')}${ic('crystal',30)}</div>`,
 ()=>`<div class="mirror"><svg viewBox="0 0 420 210"><circle cx="24" cy="160" r="14" fill="#ffcb56"/><circle id="sensor" cx="392" cy="50" r="16" stroke="#95fff9" stroke-width="3"/><path id="ray" d="M25 160H176V210" stroke="#ffe970" stroke-width="5" fill="none"/></svg>${[0,1].map(i=>`<button aria-label="Spiegel ${i+1} drehen" style="top:${i?23.81:76.19}%" onclick="rotateMirror(${i})"><i></i></button>`).join('')}</div>`,
 ()=>`<div class="heat"><output id="temp">22 °C</output><input id="climate" type="range" min="-5" max="25" value="22" aria-label="Temperatur" oninput="adjust()"><div class="between"><span>−5</span><strong>4 bis 16 °C</strong><span>25</span></div><progress id="hold" value="0" max="50"></progress></div>`,
 ()=>`<div class="catch">${[0,1,2].map(n=>`<button style="left:${6+n*32}%;animation-delay:-${n*.92}s" aria-label="Probe ${n+1}" onclick="grab(this)">${ic('star',27)}</button>`).join('')}</div>`,
 ()=>`<div id="scope" tabindex="0" role="application" aria-label="Himmel, mit Pfeiltasten zielen"><button aria-label="Signal" onclick="target(72,28)">${ic('star',34)}</button><i id="cross"></i></div>`
 ][k]();
 page('pipe',`<div class="wrap"><div class="panel"><div class="between"><div class="over">${rooms[k].name} · Minispiel</div>${round('mapRoom()','Raumkarte','map')}</div><h2>${a}</h2><p>${b}</p>${inside}<p id="timer">Ihr habt so viel Zeit, wie ihr braucht.</p><div id="actions" class="row">${btn('timerStart(this)','20 Sekunden starten','second')}${btn('assist()','LUMI hilft','second','star')}</div></div></div>`,b);scene(rooms[k].bg)
 if(k===2)knob=setInterval(()=>{if(solved||modal.open||document.hidden)return;let v=+$('#climate').value;held=v>=4&&v<=16?held+1:0;$('#hold').value=held;if(held>=50)success()},100)
 if(k===4){
 let el=$('#scope');aim=[30,68];let set=e=>{let b=el.getBoundingClientRect();target((e.clientX-b.left)*100/b.width,(e.clientY-b.top)*100/b.height)}
 el.onpointerdown=e=>{if(e.target.closest('button'))return;el.setPointerCapture(e.pointerId);set(e)};el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))set(e)}
 el.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();target(aim[0]+({ArrowLeft:-4,ArrowRight:4}[e.key]||0),aim[1]+({ArrowUp:-4,ArrowDown:4}[e.key]||0))}
 }
 cleanup=()=>{clearInterval(tick);clearInterval(knob)}
}
function timerStart(b){b.remove();let s=20;$('#timer').textContent='20 Sekunden';tick=setInterval(()=>{if(modal.open||document.hidden)return;s--;$('#timer').textContent=s>0?s+' Sekunden':'Die Zeit ist um. Macht in Ruhe weiter oder holt LUMI dazu.';if(!s)clearInterval(tick)},1000)}
function turn(i){
 if(solved)return;beep(510,.11,.84);angles[i]++;document.querySelectorAll('.slot svg')[i].style.transform='rotate('+angles[i]*90+'deg)'
 if(angles.every(a=>a%2===0)){later(()=>{$('.pipegrid').insertAdjacentHTML('beforeend','<i class="drop"></i>');beep(220,1.5,4)},260);success(2100)}
}
function rotateMirror(i){
 if(solved)return;angles[i]++;beep();document.querySelectorAll('.mirror i')[i].classList.toggle('turned')
 $('#ray').setAttribute('d','M25 160H176'+(angles[0]%2?'V210':'V50'+(angles[1]%2?'H0':'H392')))
 if(!(angles[0]%2||angles[1]%2)){$('#sensor').style.fill='#6fffff';success()}
}
function adjust(){let v=+$('#climate').value;$('#temp').textContent=v+' °C';$('#temp').style.color=v>=4&&v<=16?'#91ffd3':'#ffc374'}
function grab(b){if(solved||b.disabled)return;b.disabled=true;b.style.opacity=.06;beep(440+200*caught);if(++caught===3)success()}
function target(x,y){
 if(solved)return;aim=[x,y].map(n=>Math.max(0,Math.min(n,100)));let e=$('#cross');e.style.left=aim[0]+'%';e.style.top=aim[1]+'%';if(Math.abs(x-72)<5&&Math.abs(y-28)<8)success()
}
function assist(){
 if(solved)return
 if(mini<=1)angles.slice(0,mini===0?3:2).forEach((v,i)=>later(()=>{if(angles[i]%2)(mini===0?turn:rotateMirror)(i)},i*370))
 if(mini===2){$('#climate').value=10;adjust()}
 if(mini===3)document.querySelectorAll('.catch button').forEach((b,i)=>later(()=>grab(b),i*330))
 if(mini===4)target(72,28)
}
function success(delay=850){
 if(solved)return;solved=true;state.played[mini]=true;clearInterval(tick);clearInterval(knob);win();
 $('#timer').innerHTML='<strong>'+['Die Leitung ist frei!','Der Sensor leuchtet!','Die Temperatur ist stabil!','Alle Proben sind zurück!','Signal empfangen!'][mini]+'</strong>';$('#actions').innerHTML=''
 remember(count()===5&&!state.unlocked?'code':'map')
 later(()=>{$('#actions').innerHTML=(count()===5?btn(state.unlocked?'atlas()':'codeRoom()',state.unlocked?'Zu den Planeten':'Code eingeben'):'')+btn('mapRoom()','Zur Karte',count()===5?'second':'primary','map');$('#actions').scrollIntoView({block:'nearest'})},delay)
}
let code=''
function codeRoom(){
 if(count()<5)return mapRoom()
 remember('code');code=''
 page('code',`<div class="wrap"><div class="panel"><div class="over">${ic('crystal')}5 Kristalle · Kommandobrücke</div><h2>Entschlüsselt das Signal</h2><p>Lest euren Code von links nach rechts. Beginnt mit Wasser, dann Energie, Klima, Biologie und Sternwarte.</p><div class="digits">${rooms.map((r,i)=>'<b>·</b>').join('')}</div><div class="numbers">${[1,2,3,4,5,6,7,8,9,0].map(n=>btn('pressDigit('+n+')',n,'second')).join('')}</div><p id="status" role="status">Die Reihenfolge auf dem Blatt zählt.</p><div class="row" id="codeBtns">${btn('pressDigit(-1)','Löschen','second')}${btn('sheet()','Forschungsblatt','second','book')}${btn('mapRoom()','Raumkarte','flat')}</div></div></div>`,'Gebt die fünf Ziffern in der Reihenfolge des Forschungsblatts ein.');scene('scope')
}
function pressDigit(i){
 if(i<0)code=code.slice(0,-1);else if(code.length<5)code+=String(i);else return
 beep(510,.1);let ok=code===rooms.map((r,k)=>digit(k)).join('')
 document.querySelectorAll('.digits b').forEach((b,k)=>{b.textContent=code[k]||'·';b.className=code.length===5&&code[k]!=digit(k)?'bad':''})
 let s=$('#status');s.textContent=ok?'Das Signal ist frei!':code.length===5?'Vergleicht die markierten Stellen mit dem Blatt. Löscht die letzten Ziffern bis zum Fehler.':'Noch '+(5-code.length)+' Ziffern.'
 if(ok){win();state.unlocked=true;remember('atlas');$('#codeBtns').innerHTML=btn('portal()','Kristalle aktivieren','primary','crystal');document.querySelector('.numbers').hidden=true;say('Richtig! Aktiviert die Kristalle.')}
}
function portal(){
 page('portal',`<div class="vortex"></div><div class="wrap"><div class="gems">${rooms.map((r,i)=>'<span style="--i:'+i+'">'+ic('crystal',60)+'</span>').join('')}</div><div class="panel reveal"><div class="radio">${lumi()}<h2>Sechs neue Welten!</h2></div><p>Ich bin LUMI. Endlich versteht ihr mich! Meine sechs Kreise sind Planeten. Wo könnte es dort Leben geben? Untersucht auf jedem Planeten drei Orte. Nach 18 gelösten Quizfragen sende ich euch die nächste Nachricht.</p>${btn('atlas()','Planeten entdecken','primary','star')}</div></div>`)
 cleanup=wind(3);beep(75,3,8);later(()=>{win();say($('.reveal p').innerText)},2900)
}


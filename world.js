const planets=[
 {name:'Vulkanis',tag:'Glut und Gestein',color:'#ff9a54',clue:'Ein Lavastrom teilt das Tal. Wie kommt ein Tier trotzdem zur Quelle?',solution:'Manche Wesen könnten nachts über alte, abgekühlte Felsbrücken wandern. Andere könnten die Schlucht überfliegen.',places:[
 ['vulkanis','Lavatal','Die schwarze Kruste','Lava ist flüssiges Gestein. Wenn sie abkühlt, wird sie fest. Eine dunkle Kruste kann im Inneren noch glühend heiß sein.','Wie erkennt dein Tier aus der Ferne, wo der Boden schon kühl ist?',.42,.09],
 ['tunnel','Felsgrotte','Die blaue Quelle','Im Schatten der Höhle verdunstet weniger Wasser als draußen in der Hitze. Von der Decke fallen Tropfen in ein Becken.','Wie könnte ein Tier Tropfen auffangen und Wasser mitnehmen?',-.2,.24],
 ['silver','Silberfeld','Die Spiegelblätter','Das silbrige Blatt wirft einen Teil des Lichts zurück. Seine Wachsschicht bremst den Wasserverlust.','Welche Körperoberfläche schützt dein Wesen vor der Hitze?',-.41,.27]]},
 {name:'Glacia',tag:'Leben im Eis',color:'#acdeff',clue:'Welche zwei Aufgaben kann ein Fell zwischen den Zehen erfüllen?',solution:'Es könnte die Füße warm halten und die Auflagefläche im weichen Schnee vergrößern.',places:[
 ['glacia','Eisfall','Der Frostwind','Am gefrorenen Wasserfall fegt Wind über das Eis. Hinter den Kristallen ist die Luft ruhiger. Der Wind trägt Wärme von der Körperoberfläche fort.','Wo sucht dein Wesen Schutz, wenn ein Schneesturm beginnt?',-.24,.01],
 ['ice','Eishöhle','Der See unter dem Eis','Eine Eisdecke bremst den Wärmeaustausch. Unter ihr kann Wasser flüssig bleiben. Nur wenig Licht dringt durch das Eis.','Wie könnte ein Tier unter dem Eis einen Ausgang finden?',.15,.18],
 ['snow','Schneefeld','Die Bodenrosette','Zwischen den Kristallen wachsen kleine Pflanzen dicht am Boden. Dort sind sie weniger stark dem Wind ausgesetzt.','Welche Füße braucht dein Wesen, damit es über weichen Schnee laufen kann?',-.58,.31]]},
 {name:'Aquaris',tag:'Unter dem Ozean',color:'#4ee6ff',clue:'Wie könnte ein Tier im Dunkeln mit einem anderen Tier sprechen, ohne Licht zu erzeugen?',solution:'Es könnte Klicklaute oder Schwingungen aussenden. Eine empfindliche Haut könnte die Wasserbewegungen spüren.',places:[
 ['aquaris','Felsbogen','Die Strömung','Wo das Wasser durch eine enge Öffnung strömt, kann es schneller werden. Hinter Felsen gibt es ruhigere Stellen.','Wie hält sich ein Wesen fest, ohne seine Beweglichkeit zu verlieren?',.08,.04],
 ['reef','Algenwald','Das Sonnendach','Im flachen Wasser nutzen Algen das Sonnenlicht als Energiequelle. Die langen Bänder wiegen sich in der Strömung.','Wie könnte sich ein Tier zwischen schwankenden Algen tarnen?',-.43,-.12],
 ['deep','Tiefsee','Die heiße Quelle','Bis hierher gelangt kein Sonnenlicht. Auf der Erde nutzen manche Mikroorganismen an solchen Quellen chemische Energie. Sie können anderen Lebewesen als Nahrung dienen.','Wie findet dein Wesen im Dunkeln eine Futterstelle und meidet die heiße Quelle?',.19,.02]]},
 {name:'Florania',tag:'Wald der Giganten',color:'#83ffb1',clue:'Ein Sturm hat alle Blütenkelche geleert. Erfinde zwei andere Wege, wie ein Tier an Wasser kommt, ohne den Baum zu verlassen.',solution:'Ein Wesen könnte kleine Tautropfen mit feinen Härchen sammeln oder Wasser aus saftigen Früchten aufnehmen.',places:[
 ['jungle','Wasserfall','Der Bach','Zwischen den Steinen strömt Wasser schnell bergab. In geschützten Mulden steht es fast still.','Wie könnte sich ein Tier in der Strömung festhalten, ohne weggespült zu werden?',.28,.13],
 ['canopy','Baumkronen','Die Riesenblüte','Hier oben trifft viel Licht auf die Blätter. Regenwasser sammelt sich in der Blüte. Zwischen den Bäumen weht kräftiger Wind.','Wie könnte ein Tier hoch oben von einer Blüte zur nächsten kommen?',-.35,.31],
 ['grotto','Wurzelhöhle','Das Wurzelversteck','Unter den Wurzeln ist es schattig und feucht. Leuchtende Pilze wachsen ganz nah am Boden. Pilze gewinnen ihre Energie aus organischen Stoffen.','Wie findet ein Tier in der Dunkelheit seinen Weg und seine Nahrung?',-.5,.2]
]},
 {name:'Levitas',tag:'Schwebende Inseln',color:'#dfb6ff',clue:'Würde ein fallender Stein bei geringer Schwerkraft nach oben fliegen?',solution:'Auch hier zieht die Schwerkraft den Stein nach unten. Er wird beim Fallen langsamer beschleunigt. Dass Inseln schweben, gehört zu unserer Fantasiegeschichte.',places:[
 ['levitas','Felskante','Der weite Sprung','Die Schwerkraft auf Levitas ist geringer als auf der Erde. Beim gleichen Absprung bleibst du länger in der Luft. Die schwebenden Felsen sind Teil der Fantasiegeschichte.','Wie bremst dein Tier vor einer Landung am Felsrand?',-.14,.03],
 ['airy','Federhain','Die Windfedern','Die Pflanzen bilden große, leichte Flächen. So kann der Wind ihre Samen über die Schluchten tragen.','Wie kann dein Wesen den Wind nutzen, ohne davongeweht zu werden?',.11,-.16],
 ['island','Wolkenfall','Der Inselteich','Am Rand der Insel stürzt Wasser in die Tiefe. Im feuchten Moos am Ufer bleiben kleine Tropfen hängen.','Wie erreicht ein Jungtier das Wasser, ohne abzustürzen?',-.49,.1]]},
 {name:'Crystalia',tag:'Berge aus Licht',color:'#ffb6e4',clue:'Zwischen den Kristallen funkelt alles. Wie könnte ein Tier ein anderes trotzdem eindeutig erkennen?',solution:'Ein regelmäßiges Blinkmuster, ein Ruf oder ein vertrauter Geruch könnte sich vom zufälligen Glitzern unterscheiden.',places:[
 ['crystalia','Spiegelsee','Die Lichtreflexe','Wasser und glatte Kristallflächen spiegeln Sonnenlicht. Das kann die Augen blenden. Im Schatten ist es weniger hell.','Welchen Schutz könnte dein Tier bei grellem Licht ausklappen?',.29,.17],
 ['prism','Kristallhöhle','Der Lichtfächer','Fällt weißes Licht durch einen durchsichtigen Kristall, können seine Farben unterschiedlich stark abgelenkt werden. Ein farbiges Band entsteht.','Wie könnte dein Wesen zwischen farbigen Lichtstreifen fast unsichtbar werden?',.12,-.04],
 ['shard','Schuppengarten','Matte Blätter','Anders als glatte Spiegel streuen raue Flächen das Licht in viele Richtungen. Die Blätter wirken deshalb matt.','Wann würde dein Tier mit glänzenden Schuppen auffallen und wann mit matten?',-.36,.36]]}
]
const planet=()=>planets[state.planet],found=()=>state.found[state.planet]||{},seen=()=>Object.keys(found()).length
function globe(i){return `<span aria-hidden="true" class="globe sphere${i}" style="background-position:${(i%3)*50}% ${i>=3?100:0}%"></span>`}
function atlas(){
 remember('atlas')
 page('atlas',`<div class="wrap"><div class="maphead"><div><div class="over">AURORA · Sternenkarte</div><h2>Wähle deine Welt</h2></div>${round('mapRoom()','Raumkarte','map')}</div><div class="selection">${planets.map((p,i)=>`<button class="planet" style="--tone:${p.color}" onclick="choose(${i})">${globe(i)}<b>${p.name}</b><span>${p.tag}</span>${state.found[i]?'<em>'+Object.keys(state.found[i]).length+' / 3</em>':''}</button>`).join('')}</div><div class="mapfoot">${lumi()}<p>Jetzt reist jedes Kind für sich. Erkunde zwei Orte auf derselben Welt, um den Kunstauftrag zu öffnen.</p></div></div>`,'Wähle eine Welt und erforsche dort zwei Orte. '+planets.map(p=>p.name+', '+p.tag).join('. '))
}
function choose(i){
 let p=planets[i];popup(p.name,`<div class="previewPlanet" style="background-image:url(${p.places[0][0]}.webp)"></div><p>${p.places[0][3]}</p><p class="hint">${p.places.map(s=>s[1]).join(' · ')}</p><div class="row">${btn('flight('+i+')','Auf '+p.name+' landen','primary','play')}${Object.keys(state.found[i]||{}).length>=2?btn('toArt('+i+')','Zum Kunstauftrag','second'):''}</div>`)
}
function toArt(i){state.planet=i;state.place=0;finish()}
function flight(i){
 state.planet=i;state.place=0;remember('world')
 let p=planet();document.documentElement.style.setProperty('--land','url('+p.places[0][0]+'.webp)')
 page('landing',`<div class="approach">${globe(i)}</div><div class="flight"><div><div class="over">AURORA · Landeanflug</div><h2 id="flight">${p.name}</h2></div>${btn('world(0)','Anflug überspringen','second')}</div>`);cleanup=wind(5.8);beep(65,4,2.4);later(()=>$('#flight').textContent='Eintritt in die Atmosphäre',1850);later(()=>$('#flight').textContent=p.places[0][1]+' · '+p.name,4500);later(()=>world(0),7000)
}
function investigate(){
 let [,,name,desc,question]=planet().places[state.place];state.found[state.planet]??={};state.found[state.planet][state.place]=true;record();win();updateWorld()
 let next=planet().places.findIndex((a,i)=>!found()[i])
 popup(name,`<div class="over">${planet().name} · Entdeckungen ${seen()} / 3</div><p>${desc}</p><div class="radio">${lumi()}<p>${question}</p></div><div class="row">${seen()>=2?btn('finish()','Zum Kunstauftrag'):''}${next<0?'':btn('world('+next+')','Nächster Ort · '+planet().places[next][1],'second')}${btn('closeBox()','Hier umsehen','flat')}</div>`)
}
function updateWorld(){
 let sites=planet().places
 $('#info').innerHTML=ic(found()[state.place]?'check':'eye',22)+sites[state.place][2]
 $('#research').innerHTML=`<div class="between"><div><div class="over">${planet().name} · ${seen()} / 3</div><h3>${sites[state.place][1]}</h3></div>${round('look()','Fundstelle suchen','eye')}${round('atlas()','Planet wechseln','map')}</div>`
 $('#trips').innerHTML=sites.map((s,i)=>btn('world('+i+')',s[1],'tag '+(i===state.place?'active':''),found()[i]?'check':'')).join('')+(seen()>=2?btn('finish()','Kunstauftrag','primary'):'')
}
function secret(){win();state.secret[state.planet]=true;record();popup('Versteckte Funkspur','<p>'+planet().clue+'</p>'+btn('solutions()','Ideen von LUMI','second','star')+btn('closeBox()','Weiterforschen'))}
function solutions(){popup('LUMIs Ideen','<p>'+planet().solution+'</p>'+btn('closeBox()','Weiterforschen'))}

let look=()=>{};
function world(index=0){
 let info=planet().places[index];state.at='world';state.place=index;record();
 page('world',`<div id="view"><div id="fallback"></div><canvas id="pano"></canvas><div class="dust dust-${state.planet}"></div><button id="info" hidden class="pin marker" onclick="investigate()"></button><button id="secret" hidden class="round marker" aria-label="Geheime Funkspur" onclick="secret()">${ic('star')}</button></div><div id="walk"><button class="round" id="forward" aria-label="Vorwärts"><svg width="24" height="24"><path stroke="white" fill="none" stroke-width="2" d="M4 17L12 8L20 17"/></svg></button><button class="round" id="backward" aria-label="Zurückgehen"><svg width="24" height="24"><path stroke="white" fill="none" stroke-width="2" d="M4 8L12 17L20 8"/></svg></button></div><section id="research"></section><div class="dock"><div class="guide">${lumi()}<span>Wische zum Umsehen. Bewege dich mit den Pfeilen und tippe auf die Markierung.</span></div><div class="row" id="trips"></div></div>`,info[1]+'. Wische zum Umsehen. Tippe auf die leuchtende Markierung und untersuche zwei Orte.')
 updateWorld();
 let view=$('#view'),c=$('#pano'),fallback=$('#fallback'),gl=c.getContext('webgl',{antialias:false,alpha:false}),img=new Image(),ready=false,live=true,prog,loc,stop=wind(),prev=-1,frame,focus=0,pitch=0,pan=0,w,h,focal,drag=null,mode=false;
 fallback.style.backgroundImage='url('+info[0]+'.webp)';
 $('.dust').innerHTML=Array.from({length:42},(_,i)=>`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:-${i*.25}s"></i>`).join('');

 if(gl){
 try{
 const vertex='attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
 const fragment=`precision highp float; varying vec2 v;uniform sampler2D tex;uniform vec4 data;uniform vec3 atm;uniform vec2 walk;
 void main(){
 vec3 d=normalize(vec3(v.x*data.x,v.y*data.y,1.));
 float co=cos(data.w),si=sin(data.w);d.yz=mat2(co,-si,si,co)*d.yz;
 vec2 dir=mat2(cos(data.z),-sin(data.z),sin(data.z),cos(data.z))*d.xz;
 vec3 local=normalize(vec3(dir+walk*(0.095+max(-d.y,0.)*.35),d.y));
 vec2 uv=vec2(0.5+atan(local.x,local.y)/6.2831853,0.5-asin(clamp(local.z,-1.,1.))/3.14159265);
 uv.x=fract(uv.x);
 float time=atm.x;
 float g=smoothstep(.57,.73,uv.y)*(1.-smoothstep(.06,.18,abs(uv.x-.5)))*atm.y;
 uv.y+=g*.0018*sin(uv.y*375.-time*2.7+sin(uv.x*93.));
 float edge=smoothstep(.486,.5,abs(uv.x-.5));
 vec3 col=mix(texture2D(tex,uv).rgb,texture2D(tex,vec2(1.-uv.x,uv.y)).rgb,.5*edge);
 col+=.014*sin(time*.8+uv.x*22.)*(1.-uv.y);
 gl_FragColor=vec4(col*(1.-.11*dot(v,v)),1.);
 }`;
 prog=gl.createProgram();for(let [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
 let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(prog,sh)}
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('link');gl.useProgram(prog);let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);let id=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,2,gl.FLOAT,false,0,0);
 let tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);for(let n of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,n,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 loc=['data','atm','walk'].map(k=>gl.getUniformLocation(prog,k));img.onload=()=>{if(!live)return;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);ready=gl.getError()===gl.NO_ERROR;c.style.opacity=ready?'1':'0'};img.src=info[0]+'.webp'
 }catch(e){gl=null}
 }
 let px=0,pz=0,direction=0,zoom=1
 function walk(dir){
   if(!ready){zoom=Math.min(1.45,Math.max(.82,zoom+dir*.32));return}let x=px+dir*Math.sin(pan),z=pz+dir*Math.cos(pan),m=Math.max(1,Math.hypot(x,z));px=x/m;pz=z/m
 }
 for(let [key,dir] of [['#forward',1],['#backward',-1]]){
  let b=$(key);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);direction=dir};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>direction=0;b.onclick=()=>walk(.17*dir)
 }
 function resize(){w=view.clientWidth;h=view.clientHeight;let ratio=Math.min(devicePixelRatio,1.5,1600/Math.max(w,h));c.width=w*ratio;c.height=h*ratio;focal=Math.max(w*.52,h*.69);if(gl)gl.viewport(0,0,c.width,c.height)}
 function point(el,yaw,down){
 let cpos=.095+Math.max(Math.sin(down),0)*.35;let sx=Math.sin(yaw)*Math.cos(down)-px*cpos,sz=Math.cos(yaw)*Math.cos(down)-pz*cpos;down=Math.atan2(Math.sin(down),Math.hypot(sx,sz));yaw=Math.atan2(sx,sz);let a=yaw-pan,dx=Math.sin(a)*Math.cos(down),dy=-Math.sin(down),dz=Math.cos(a)*Math.cos(down),z=dz*Math.cos(pitch)+dy*Math.sin(pitch);
 let x=w/2+focal*dx/z,y=h/2-focal*(dy*Math.cos(pitch)-dz*Math.sin(pitch))/z;
 if(!ready){x=w/2+Math.atan2(Math.sin(a),Math.cos(a))*focal*zoom;y=h/2+(pitch+down)*focal*zoom;z=1}
 let active=z>0&&x>10&&x<w-10&&y>20&&y<h-20;el.hidden=!active;if(active){el.style.left=Math.max(el.offsetWidth/2+8,Math.min(w-el.offsetWidth/2-8,x))+'px';el.style.top=Math.min(h-$('.dock').offsetHeight-38,Math.max(90,y))+'px'}
 }
 function render(t){if(!live)return;frame=requestAnimationFrame(render);if(t-prev<32&&!drag&&!focus)return;prev=t;
 if(direction&&!modal.open)walk(direction*.027);if(focus){pan+=Math.atan2(Math.sin(info[5]-pan),Math.cos(info[5]-pan))*.15;pitch+=(-info[6]-pitch)*.15;focus--}
 if(ready){gl.uniform4f(loc[0],w/(2*focal),h/(2*focal),pan,pitch);gl.uniform3f(loc[1],t/1000,['deep','canopy','silver','snow','airy'].includes(info[0])?0:1,0);gl.uniform2f(loc[2],px,pz);gl.drawArrays(gl.TRIANGLES,0,3)}
 else {let q=focal*zoom;fallback.style.backgroundSize=2*Math.PI*q+'px '+Math.PI*q+'px';fallback.style.backgroundPosition=(w/2-(Math.PI+pan)*q)+'px '+(h/2-(Math.PI/2-pitch)*q)+'px'}
 point($('#info'),info[5],info[6]);point($('#secret'),2.55,0)
 }
 function move(x,y){focus=0;pan-=x/focal;pitch=Math.max(-.85,Math.min(.85,pitch+y/focal))}
 look=()=>{focus=35;px=pz=0;zoom=1};view.onpointerdown=e=>{if(e.target.closest('button'))return;view.setPointerCapture(e.pointerId);drag=e};view.onpointerup=view.onpointercancel=()=>drag=null;view.onpointermove=e=>{if(drag){move(e.clientX-drag.clientX,e.clientY-drag.clientY);drag=e}};
 function key(e){if(!modal.open&&['w','s'].includes(e.key))walk(e.key==='w'?.18:-.18);if(!modal.open&&e.key.startsWith('Arrow')){e.preventDefault();move(({ArrowLeft:60,ArrowRight:-60})[e.key]||0,({ArrowUp:60,ArrowDown:-60})[e.key]||0)}}
 resize();pan=info[5]*Math.max(.26,1-w/(2.4*focal));render(performance.now());addEventListener('keydown',key);addEventListener('resize',resize);
 cleanup=()=>{live=false;stop();cancelAnimationFrame(frame);removeEventListener('resize',resize);removeEventListener('keydown',key);gl?.getExtension('WEBGL_lose_context')?.loseContext();look=()=>{}}
}

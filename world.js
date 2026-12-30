const planets=[
 {name:'Vulkanis',tag:'Glut und Gestein',color:'#ff9a54',places:[
 ['vulkanis','Lavatal','Die schwarze Kruste','Lava ist flüssiges Gestein. Wenn sie abkühlt, wird sie fest. Eine dunkle Kruste kann im Inneren noch glühend heiß sein.',null,.42,.09],
 ['tunnel','Felsgrotte','Die blaue Quelle','Im Schatten der Höhle verdunstet weniger Wasser als draußen in der Hitze. Von der Decke fallen Tropfen in ein Becken.',null,-.2,.24],
 ['silver','Silberfeld','Die Spiegelblätter','Das silbrige Blatt wirft einen Teil des Lichts zurück. Seine Wachsschicht bremst den Wasserverlust.',null,-.41,.27]]},
 {name:'Glacia',tag:'Leben im Eis',color:'#acdeff',places:[
 ['glacia','Eisfall','Der Frostwind','Am gefrorenen Wasserfall fegt Wind über das Eis. Hinter den Kristallen ist die Luft ruhiger. Der Wind trägt Wärme von der Körperoberfläche fort.',null,-.24,.01],
 ['ice','Eishöhle','Der See unter dem Eis','Eine Eisdecke bremst den Wärmeaustausch. Unter ihr kann Wasser flüssig bleiben. Nur wenig Licht dringt durch das Eis.',null,.15,.18],
 ['snow','Schneefeld','Die Bodenrosette','Zwischen den Kristallen wachsen kleine Pflanzen dicht am Boden. Dort sind sie weniger stark dem Wind ausgesetzt.',null,-.58,.31]]},
 {name:'Aquaris',tag:'Unter dem Ozean',color:'#4ee6ff',places:[
 ['aquaris','Felsbogen','Die Strömung','Wo das Wasser durch eine enge Öffnung strömt, kann es schneller werden. Hinter Felsen gibt es ruhigere Stellen.',null,.08,.04],
 ['reef','Algenwald','Das Sonnendach','Im flachen Wasser nutzen Algen das Sonnenlicht als Energiequelle. Die langen Bänder wiegen sich in der Strömung.',null,-.43,-.12],
 ['deep','Tiefsee','Die heiße Quelle','Bis hierher gelangt kein Sonnenlicht. Auf der Erde nutzen manche Mikroorganismen an solchen Quellen chemische Energie. Sie können anderen Lebewesen als Nahrung dienen.',null,.19,.02]]},
 {name:'Florania',tag:'Wald der Giganten',color:'#83ffb1',places:[
 ['jungle','Wasserfall','Der Bach','Zwischen den Steinen strömt Wasser schnell bergab. In geschützten Mulden steht es fast still.',null,.28,.13],
 ['canopy','Baumkronen','Die Riesenblüte','Hier oben trifft viel Licht auf die Blätter. Regenwasser sammelt sich in der Blüte. Zwischen den Bäumen weht kräftiger Wind.',null,-.35,.31],
 ['grotto','Wurzelhöhle','Das Wurzelversteck','Unter den Wurzeln ist es schattig und feucht. Leuchtende Pilze wachsen ganz nah am Boden. Pilze gewinnen ihre Energie aus organischen Stoffen.',null,-.5,.2]
]},
 {name:'Levitas',tag:'Schwebende Inseln',color:'#dfb6ff',places:[
 ['levitas','Felskante','Der weite Sprung','Die Schwerkraft auf Levitas ist geringer als auf der Erde. Beim gleichen Absprung bleibst du länger in der Luft. Die schwebenden Felsen sind Teil der Fantasiegeschichte.',null,-.14,.03],
 ['airy','Federhain','Die Windfedern','Die Pflanzen bilden große, leichte Flächen. So kann der Wind ihre Samen über die Schluchten tragen.',null,.11,-.16],
 ['island','Wolkenfall','Der Inselteich','Am Rand der Insel stürzt Wasser in die Tiefe. Im feuchten Moos am Ufer bleiben kleine Tropfen hängen.',null,-.49,.1]]},
 {name:'Crystalia',tag:'Berge aus Licht',color:'#ffb6e4',places:[
 ['crystalia','Spiegelsee','Die Lichtreflexe','Wasser und glatte Kristallflächen spiegeln Sonnenlicht. Das kann die Augen blenden. Im Schatten ist es weniger hell.',null,.29,.17],
 ['prism','Kristallhöhle','Der Lichtfächer','Fällt weißes Licht durch einen durchsichtigen Kristall, können seine Farben unterschiedlich stark abgelenkt werden. Ein farbiges Band entsteht.',null,.12,-.04],
 ['shard','Schuppengarten','Matte Blätter','Anders als glatte Spiegel streuen raue Flächen das Licht in viele Richtungen. Die Blätter wirken deshalb matt.',null,-.36,.36]]}
]

if(!state.quiz){
 Object.assign(state,{quiz:{},review:{},target:null,design:[]})
 if(state.unlocked)state.at='atlas'
 record()
}
const planet=()=>planets[state.planet]
const sitesSolved=i=>planets[i].places.filter(s=>state.quiz[s[0]]).length
const total=()=>planets.reduce((n,_,i)=>n+sitesSolved(i),0)
const returning=()=>total()===18&&state.target===state.planet
const checked=i=>returning()?!!state.review[i]:!!state.quiz[planet().places[i][0]]
const seen=()=>planet().places.filter((_,i)=>checked(i)).length
const allowed=()=>returning()&&seen()===3
function globe(i){return `<span aria-hidden="true" class="globe sphere${i}" style="background-position:${(i%3)*50}% ${i>=3?100:0}%"></span>`}
function atlas(){
 if(!state.unlocked)return mapRoom()
 remember('atlas')
 const done=total()===18,msg=done?'Du hast alle 18 Stationen geschafft! Für welchen Planeten möchtest du den Kunstauftrag machen?':'Erkundet alle sechs Welten. Löst auf jedem Planeten drei Quizfragen. Ihr wählt die Reihenfolge.'
 page('atlas',`<div class="wrap"><div class="maphead"><div><div class="over">AURORA · ${total()} / 18 Stationen</div><h2>${done?'Dein Lieblingsplanet':'Erkunde alle sechs Welten'}</h2></div>${round('mapRoom()','Raumkarte','map')}</div><div class="mapfoot">${lumi()}<p>${msg}</p></div><div class="selection">${planets.map((p,i)=>`<button class="planet" style="--tone:${p.color}" onclick="choose(${i})">${globe(i)}<b>${p.name}</b><span>${p.tag}</span><em>${sitesSolved(i)===3?'✓ ':''}${sitesSolved(i)} / 3</em></button>`).join('')}</div></div>`,msg+' '+planets.map(p=>p.name+', '+p.tag).join('. '))
}
function choose(i){
 let p=planets[i],done=total()===18
 popup(p.name,`<div class="previewPlanet" style="background-image:url(${asset(p.places[0][0])})"></div><div class="radio">${lumi()}<p>${done?'Erkunde diese Welt noch einmal ganz genau. Schau dir alle drei Orte an und merke dir Farben, Formen und Spuren des Wetters.':'Suche an jedem Ort die leuchtende Markierung. Lest die Beobachtung und entscheidet gemeinsam, welche Antwort passt.'}</p></div><p class="hint">${p.places.map(s=>s[1]).join(' · ')}</p><div class="row">${btn('flight('+i+')',done?p.name+' auswählen':'Auf '+p.name+' landen','primary','play')}${btn('closeBox()','Zurück','second')}</div>`)
}
function flight(i){
 state.planet=i
 if(total()===18){state.target=i;state.review={};state.design=[];delete state.variant;state.step=0}
 state.place=Math.max(0,planet().places.findIndex((s,j)=>!checked(j)));remember('world')
 let p=planet();document.documentElement.style.setProperty('--land','url('+asset(p.places[0][0])+')')
 page('landing',`<div class="approach">${globe(i)}</div><div class="flight"><div><div class="over">AURORA · ${returning()?'Zweite Landung':'Landeanflug'}</div><h2 id="flight">${p.name}</h2></div>${btn('world(state.place)','Anflug überspringen','second')}</div>`);cleanup=wind(5.8);beep(65,4,2.4);later(()=>$('#flight').textContent='Eintritt in die Atmosphäre',1850);later(()=>$('#flight').textContent=p.places[state.place][1]+' · '+p.name,4500);later(()=>world(state.place),7000)
}
function investigate(){
 if(checked(state.place))return result()
 let [key,,name,desc]=planet().places[state.place]
 if(returning())return popup(name,`<div class="radio">${lumi()}<p>${fieldNotes[state.planet][state.place]}</p></div><p>${desc}</p><div class="row">${btn('closeBox()','Genauer hinsehen','second','eye')}${btn('confirmSite()','Detail gemerkt','primary','check')}</div>`)
 let [q,a]=quizzes[key]
 popup(name,`<div class="over">${planet().name} · Quiz ${state.place+1} / 3</div><p class="hint">${desc}</p><h3>${q}</h3><div class="answers">${a.map((s,i)=>btn('answerQuiz('+i+',this)','<b>'+'ABCD'[i]+'</b>'+s,'second')).join('')}</div><p aria-live="polite" id="advice"></p>`)
}
function answerQuiz(i,b){
 const s=planet().places[state.place], [q,a,k,h]=quizzes[s[0]]
 if(checked(state.place)||b.disabled)return
 if(k!==i){
 b.disabled=true;beep(215,.2,.77)
 const hint=$('.answers').querySelectorAll('button:disabled').length>1?'Versuche Antwort '+ 'ABCD'[k]+' – '+a[k]:h
 $('#advice').textContent='LUMI · '+hint;$('#advice').scrollIntoView({block:'nearest'});say(hint);return
 }
 state.quiz[s[0]]=true;record();win();updateWorld()
 if(total()===18)return atlas()
 result()
}
function confirmSite(){if(!returning())return;state.review[state.place]=true;record();win();updateWorld();result()}
function result(){
 const s=planet().places[state.place], [,a,k]=quizzes[s[0]],again=returning()
 let next=planet().places.findIndex((_,i)=>!checked(i))
 popup(again?'Detail gemerkt':seen()===3?planet().name+' erforscht!':'Richtig!',`<div class="over">${planet().name} · ${seen()} / 3</div><div class="radio">${lumi()}<p>${again?fieldNotes[state.planet][state.place]:a[k]}</p></div><p class="hint">${s[3]}</p><div class="row">${next<0?(again?btn('finish()','Dein Kunstauftrag'):btn('atlas()','Zur Sternenkarte','primary','map')):btn('world('+next+')','Weiter · '+planet().places[next][1])}${btn('closeBox()','Hier umsehen','second')}</div>`)
}
function updateWorld(){
 let sites=planet().places,again=returning(),s=sites[state.place]
 $('#info').innerHTML=ic(checked(state.place)?'check':'eye',22)+(again?'Detail': 'Quiz')+' · '+s[2]
 $('#research').innerHTML=`<div class="between"><div><div class="over">${planet().name} · ${seen()} / 3</div><h3>${s[1]}</h3></div>${round('look()','Fundstelle suchen','eye')}${round('atlas()','Planet wechseln','map')}</div>`
 $('#trips').innerHTML=sites.map((s,i)=>btn('world('+i+')',s[1],'tag '+(i===state.place?'active':''),checked(i)?'check':'')).join('')+(seen()===3?(again?btn('finish()','Kunstauftrag'):btn('atlas()','Sternenkarte')):'')
}
function secret(){win();state.secret[state.planet]=true;record();popup('Versteckte Funkspur','<p>'+fieldNotes[state.planet][state.place]+'</p>'+btn('closeBox()','Weiterforschen'))}

let look=()=>{};
function world(index=0){
 if(!state.unlocked||total()===18&&!returning())return atlas()
 let instruction=returning()?'Erkunde '+planet().name+' noch einmal ganz genau. Tippe an allen drei Orten auf „Detail“.':'Wische zum Umsehen. Tippe an jedem Ort auf „Quiz“.'
 let info=planet().places[index];state.at='world';state.place=index;record();
 page('world',`<div id="view"><div id="fallback"></div><canvas id="pano"></canvas><div class="dust dust-${state.planet}"></div><button id="info" hidden class="pin marker" onclick="investigate()"></button><button id="secret" hidden class="round marker" aria-label="Geheime Funkspur" onclick="secret()">${ic('star')}</button></div><div id="walk"><button class="round" id="forward" aria-label="Vorwärts"><svg width="24" height="24"><path stroke="white" fill="none" stroke-width="2" d="M4 17L12 8L20 17"/></svg></button><button class="round" id="backward" aria-label="Zurückgehen"><svg width="24" height="24"><path stroke="white" fill="none" stroke-width="2" d="M4 8L12 17L20 8"/></svg></button></div><section id="research"></section><div class="dock"><div class="guide">${lumi()}<span>${instruction}</span></div><div class="row" id="trips"></div></div>`,info[1]+'. '+instruction)
 updateWorld();
 let view=$('#view'),c=$('#pano'),fallback=$('#fallback'),gl=c.getContext('webgl',{antialias:false,alpha:false}),img=new Image(),ready=false,live=true,prog,loc,stop=wind(),prev=-1,frame,focus=0,pitch=0,pan=0,w,h,focal,drag=null,mode=false;
 const fx=landscapeFX(info[0]);let texture
 const overlay=fx.layer
 overlay.className='fx';fallback.append(overlay)
 fallback.style.backgroundImage='url('+info[0]+'.webp)';
 $('.dust').innerHTML=Array.from({length:42},(_,i)=>`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:-${i*.25}s"></i>`).join('');

 if(gl){
 try{
 const vertex='attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
 const fragment=`precision highp float; varying vec2 v;uniform sampler2D tex;uniform sampler2D motion;uniform vec4 data;uniform vec3 atm;uniform vec2 walk;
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
 vec4 fx=texture2D(motion,uv);col=mix(col,fx.rgb,fx.a);
 col+=.014*sin(time*.8+uv.x*22.)*(1.-uv.y);
 gl_FragColor=vec4(col*(1.-.11*dot(v,v)),1.);
 }`;
 prog=gl.createProgram();for(let [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
 let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(prog,sh)}
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('link');gl.useProgram(prog);let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);let id=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,2,gl.FLOAT,false,0,0);
 let tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);for(let n of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,n,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 texture=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texture)
 for(let n of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,n,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,overlay)
 gl.uniform1i(gl.getUniformLocation(prog,'motion'),1);gl.activeTexture(gl.TEXTURE0)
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
 function resize(){w=view.clientWidth;h=view.clientHeight;let ratio=Math.min(devicePixelRatio,1.5,1600/Math.max(w,h));c.width=w*ratio;c.height=h*ratio;focal=Math.max(w*.43,h*.64);if(gl)gl.viewport(0,0,c.width,c.height)}
 function point(el,yaw,down){
 let cpos=.095+Math.max(Math.sin(down),0)*.35;let sx=Math.sin(yaw)*Math.cos(down)-px*cpos,sz=Math.cos(yaw)*Math.cos(down)-pz*cpos;down=Math.atan2(Math.sin(down),Math.hypot(sx,sz));yaw=Math.atan2(sx,sz);let a=yaw-pan,dx=Math.sin(a)*Math.cos(down),dy=-Math.sin(down),dz=Math.cos(a)*Math.cos(down),z=dz*Math.cos(pitch)+dy*Math.sin(pitch);
 let x=w/2+focal*dx/z,y=h/2-focal*(dy*Math.cos(pitch)-dz*Math.sin(pitch))/z;
 if(!ready){x=w/2+Math.atan2(Math.sin(a),Math.cos(a))*focal*zoom;y=h/2+(pitch+down)*focal*zoom;z=1}
 let active=z>0&&x>10&&x<w-10&&y>20&&y<h-20;el.hidden=!active;if(active){el.style.left=Math.max(el.offsetWidth/2+8,Math.min(w-el.offsetWidth/2-8,x))+'px';el.style.top=Math.min(h-$('.dock').offsetHeight-38,Math.max(98,y))+'px'}
 }
 function render(t){if(!live)return;frame=requestAnimationFrame(render);if(t-prev<32&&!drag&&!focus)return;prev=t;
 if(direction&&!modal.open)walk(direction*.027);if(focus){pan+=Math.atan2(Math.sin(info[5]-pan),Math.cos(info[5]-pan))*.15;pitch+=(-info[6]-pitch)*.15;focus--}
 let changed=fx.draw(t)
 if(ready){fallback.hidden=true;if(changed){gl.activeTexture(gl.TEXTURE1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,overlay);gl.activeTexture(gl.TEXTURE0)}
 gl.uniform4f(loc[0],w/(2*focal),h/(2*focal),pan,pitch);gl.uniform3f(loc[1],t/1000,['deep','canopy','silver','snow','airy'].includes(info[0])?0:1,0);gl.uniform2f(loc[2],px,pz);gl.drawArrays(gl.TRIANGLES,0,3)}
 else {let q=focal*zoom;let width=2*Math.PI*q,left=w/2-(Math.PI+pan)*q
 overlay.style.width=width+'px';overlay.style.left=(left+Math.round(-left/width-.5)*width)+'px';overlay.style.top=h/2-(Math.PI/2-pitch)*q+'px';fallback.style.backgroundSize=2*Math.PI*q+'px '+Math.PI*q+'px';fallback.style.backgroundPosition=(w/2-(Math.PI+pan)*q)+'px '+(h/2-(Math.PI/2-pitch)*q)+'px'}
 point($('#info'),info[5],info[6]);point($('#secret'),2.55,0)
 }
 function move(x,y){focus=0;pan-=x/focal;pitch=Math.max(-.85,Math.min(.85,pitch+y/focal))}
 look=()=>{focus=35;px=pz=0;zoom=1};view.onpointerdown=e=>{if(e.target.closest('button'))return;view.setPointerCapture(e.pointerId);drag=e};view.onpointerup=view.onpointercancel=()=>drag=null;view.onpointermove=e=>{if(drag){move(e.clientX-drag.clientX,e.clientY-drag.clientY);drag=e}};
 function key(e){if(!modal.open&&['w','s'].includes(e.key))walk(e.key==='w'?.18:-.18);if(!modal.open&&e.key.startsWith('Arrow')){e.preventDefault();move(({ArrowLeft:60,ArrowRight:-60})[e.key]||0,({ArrowUp:60,ArrowDown:-60})[e.key]||0)}}
 resize();pan=info[0]==='vulkanis'?.28:info[5]*.16;pitch=['silver','jungle','vulkanis','levitas'].includes(info[0])?.23:0;render(performance.now());addEventListener('keydown',key);addEventListener('resize',resize);
 cleanup=()=>{live=false;stop();cancelAnimationFrame(frame);removeEventListener('resize',resize);removeEventListener('keydown',key);gl?.getExtension('WEBGL_lose_context')?.loseContext();look=()=>{}}
}

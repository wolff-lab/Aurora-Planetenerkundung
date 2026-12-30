const sites=[
 ['jungle','Wasserfall','Der Bach','Zwischen den Steinen strömt Wasser schnell bergab. In geschützten Mulden steht es fast still.','Wie könnte sich ein Tier in der Strömung festhalten, ohne weggespült zu werden?',.28,.13],
 ['canopy','Baumkronen','Die Riesenblüte','Hier oben trifft viel Licht auf die Blätter. Regenwasser sammelt sich in der Blüte. Zwischen den Bäumen weht kräftiger Wind.','Wie könnte ein Tier hoch oben von einer Blüte zur nächsten kommen?',-.35,.31],
 ['grotto','Wurzelhöhle','Das Wurzelversteck','Unter den Wurzeln ist es schattig und feucht. Leuchtende Pilze wachsen ganz nah am Boden. Pilze gewinnen ihre Energie aus organischen Stoffen.','Wie findet ein Tier in der Dunkelheit seinen Weg und seine Nahrung?',-.5,.2]
];
const seen=()=>Object.keys(state.found||{}).length;
function investigate(){
 let [,,name,desc,question]=sites[state.place];state.found??={};state.found[state.place]=true;record();win();updateWorld();
 popup(name,`<div class="over">Entdeckungen · ${seen()} / 3</div><p>${desc}</p><div class="radio">${lumi()}<p>${question}</p></div><div class="row">${seen()>=2?btn('finish()','Zum Kunstauftrag'):''}${btn('world('+(state.place+1)%3+')','Weiter zu den '+(state.place===0?'Baumkronen':state.place===1?'Wurzeln':'Wasserfällen'),'second')}${btn('closeBox()','Hier umsehen','flat')}</div>`)
}
function updateWorld(){
 $('#info').innerHTML=ic(state.found?.[state.place]?'check':'eye',22)+sites[state.place][2];
 $('#research').innerHTML=`<div class="between"><div><div class="over">Florania · ${seen()} / 3</div><h3>${sites[state.place][1]}</h3></div>${round('look()','Fundstelle suchen','eye')}</div>`;
 $('#trips').innerHTML=sites.map((s,i)=>btn('world('+i+')',s[1],'tag '+(i===state.place?'active':''),state.found?.[i]?'check':'')).join('')+(seen()>=2?btn('finish()','Kunstauftrag','primary'):'');
}
function secret(){
 win();state.secret=true;record();popup('Versteckte Funkspur',`<p>Eine Nachricht aus der Baumkrone! Ein Sturm hat alle Blütenkelche geleert. Erfindet zwei andere Wege, wie ein Tier an Wasser kommt, ohne den Baum zu verlassen.</p>${btn('solutions()','Ideen von LUMI','second','star')}${btn('closeBox()','Weiterforschen')}`)
}
function solutions(){popup('LUMIs Ideen','<p>Ein Wesen könnte kleine Tautropfen mit feinen Härchen sammeln oder Wasser aus saftigen Früchten aufnehmen. Was hat sich euer Team ausgedacht?</p>'+btn('closeBox()','Weiterforschen'))}
let look=()=>{};
function world(index=0){
 let info=sites[index];state.at='world';state.place=index;record();
 page('world',`<div id="view"><div id="fallback"></div><canvas id="pano"></canvas><div class="dust"></div><button id="info" class="pin marker" onclick="investigate()"></button><button id="secret" class="round marker" aria-label="Geheime Funkspur" onclick="secret()">${ic('star')}</button></div><section id="research"></section><div class="dock"><div class="guide">${lumi()}<span>Zum Umsehen wischen. Tippe auf die leuchtende Markierung.</span></div><div class="row" id="trips"></div></div>`,info[1]+'. Wische zum Umsehen. Tippe auf die leuchtende Markierung und untersuche zwei Orte.')
 updateWorld();
 let view=$('#view'),c=$('#pano'),fallback=$('#fallback'),gl=c.getContext('webgl',{antialias:false,alpha:false}),img=new Image(),ready=false,live=true,prog,loc,stop=wind(),prev=-1,frame,focus=0,pitch=0,pan=0,w,h,focal,drag=null,mode=false;
 fallback.style.backgroundImage='url('+info[0]+'.webp)';
 $('.dust').innerHTML=Array.from({length:42},(_,i)=>`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:-${i*.25}s"></i>`).join('');
 if(gl){
 try{
 const vertex='attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
 const fragment=`precision highp float; varying vec2 v;uniform sampler2D tex;uniform vec4 data;uniform vec3 atm;
 void main(){
 vec3 d=normalize(vec3(v.x*data.x,v.y*data.y,1.));
 float co=cos(data.w),si=sin(data.w);d.yz=mat2(co,-si,si,co)*d.yz;
 vec2 uv=vec2(0.5+(atan(d.x,d.z)+data.z)/6.2831853,0.5-asin(clamp(d.y,-1.,1.))/3.14159265);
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
 loc=['data','atm'].map(k=>gl.getUniformLocation(prog,k));img.onload=()=>{if(!live)return;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);ready=gl.getError()===gl.NO_ERROR;c.style.opacity=ready?'1':'0'};img.src=info[0]+'.webp'
 }catch(e){gl=null}
 }
 function resize(){w=view.clientWidth;h=view.clientHeight;let ratio=Math.min(devicePixelRatio,1.5,1600/Math.max(w,h));c.width=w*ratio;c.height=h*ratio;focal=Math.max(w*.52,h*.69);if(gl)gl.viewport(0,0,c.width,c.height)}
 function point(el,yaw,down){
 let a=yaw-pan,dx=Math.sin(a)*Math.cos(down),dy=-Math.sin(down),dz=Math.cos(a)*Math.cos(down),z=dz*Math.cos(pitch)+dy*Math.sin(pitch);
 let x=w/2+focal*dx/z,y=h/2-focal*(dy*Math.cos(pitch)-dz*Math.sin(pitch))/z;
 if(!ready){x=w/2+Math.atan2(Math.sin(a),Math.cos(a))*focal;y=h/2+(pitch+down)*focal;z=1}
 let active=z>0&&x>10&&x<w-10&&y>20&&y<h-20;el.hidden=!active;if(active){el.style.left=Math.max(el.offsetWidth/2+8,Math.min(w-el.offsetWidth/2-8,x))+'px';el.style.top=Math.min(h-$('.dock').offsetHeight-38,Math.max(90,y))+'px'}
 }
 function render(t){if(!live)return;frame=requestAnimationFrame(render);if(t-prev<32&&!drag&&!focus)return;prev=t;
 if(focus){pan+=Math.atan2(Math.sin(info[5]-pan),Math.cos(info[5]-pan))*.15;pitch+=(-info[6]-pitch)*.15;focus--}
 if(ready){gl.uniform4f(loc[0],w/(2*focal),h/(2*focal),pan,pitch);gl.uniform3f(loc[1],t/1000,index===1?0:1,0);gl.drawArrays(gl.TRIANGLES,0,3)}
 else {fallback.style.backgroundSize=2*Math.PI*focal+'px '+Math.PI*focal+'px';fallback.style.backgroundPosition='calc(50% - '+pan*focal+'px) calc(50% + '+pitch*focal+'px)'}
 point($('#info'),info[5],info[6]);point($('#secret'),2.55,0)
 }
 function move(x,y){focus=0;pan-=x/focal;pitch=Math.max(-.85,Math.min(.85,pitch+y/focal))}
 look=()=>{focus=35};view.onpointerdown=e=>{if(e.target.closest('button'))return;view.setPointerCapture(e.pointerId);drag=e};view.onpointerup=view.onpointercancel=()=>drag=null;view.onpointermove=e=>{if(drag){move(e.clientX-drag.clientX,e.clientY-drag.clientY);drag=e}};
 function key(e){if(!modal.open&&e.key.startsWith('Arrow')){e.preventDefault();move(({ArrowLeft:60,ArrowRight:-60})[e.key]||0,({ArrowUp:60,ArrowDown:-60})[e.key]||0)}}
 resize();pan=info[5]*Math.max(0,1-w/(1.3*focal));frame=requestAnimationFrame(render);addEventListener('keydown',key);addEventListener('resize',resize);
 cleanup=()=>{live=false;stop();cancelAnimationFrame(frame);removeEventListener('resize',resize);removeEventListener('keydown',key);gl?.getExtension('WEBGL_lose_context')?.loseContext();look=()=>{}}
}
function finish(){
 state.at='end';record();win();let msg='Zeichne auf DIN A3 eine Landschaft auf Florania mit mehreren selbst erfundenen Lebewesen. Zeige an einem Detail, wie eines von ihnen dort leben kann.';
 page('end',`<div class="wrap"><div class="panel"><div class="over">Florania · Dein Kunstauftrag</div><h2>Ein Bild für LUMI</h2><p>${msg}</p><p class="hint">Nutze Bleistift, Buntstifte und Wachsmalstifte. Du entscheidest über Farben, Formen und Aussehen.</p><div class="radio">${lumi()}<p>Zeigt euch eure Bilder. Welches Detail verrät, wie ein Wesen Wasser, Nahrung oder Schutz findet?</p></div><div class="row">${btn('idea()','Idee für mein Wesen','second','star')}${btn('world(state.place)','Weiterforschen','second')}${btn('goodbye()','Bild fertig','primary','check')}</div></div></div>`,msg)
}
let ideaNo=0;
function idea(){let prompts=['Dein Wesen lebt hoch oben in der Baumkrone. Wie könnte es Regenwasser für trockene Tage sammeln?','Dein Wesen schläft am Ufer. Was könnte verhindern, dass es bei Hochwasser weggespült wird?','Wie könnte ein Tier im Dunkeln seine Familie finden, ohne seine Augen zu benutzen?','Dein Wesen ist kleiner als eine Blüte. Was könnte ihm als Boot dienen?'];popup('LUMIs Ideenwerkstatt','<p>'+prompts[ideaNo++%4]+'</p><div class="row">'+btn('idea()','Andere Idee','second')+btn('closeBox()','Loszeichnen')+'</div>')}
function goodbye(){
 let msg='Als ich euch die sechs Kreise geschickt habe, fehlte mir etwas. Jetzt schaut noch einmal auf euer Bild. Wo würde sich euer Wesen heute Nacht verstecken? … Ihr habt mir gezeigt, wie aus einem Ort ein Zuhause wird. Danke, Forschungsteam!';
 page('intro',`<div class="wrap"><div class="duo">${lumi()}<div class="panel"><div class="over">Funkspruch von LUMI</div><h2>Mission geschafft!</h2><p>${msg}</p><div class="row">${btn('home()','Zur Startseite')}${btn('readPage()','Vorlesen','second','sound')}</div></div></div></div>`,msg);win()
}


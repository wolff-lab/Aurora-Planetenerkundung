// Coordinates are measured in the full 440 × 220 panorama, independent of the camera.
function landscapeFX(key){
 const layer=document.createElement('canvas'),s=3
 layer.width=440*s;layer.height=220*s
 const g=layer.getContext('2d')
 g.scale(s,s);g.lineCap='round'
 const rnd=i=>{let v=7841*Math.sin(i*18.49+6.536);return v-Math.floor(v)}
 const grad=(x,y,r,c,a)=>{let b=g.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,c);b.addColorStop(1,c+'00');g.fillStyle=b;g.globalAlpha=a;g.fillRect(x-r,y-r,r*2,r*2)}
 const line=(x,y,u,v,c,w,a)=>{g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=Math.min(1,Math.max(0,a));g.stroke()}
 const dot=(x,y,r,c,a)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 let t,prev=-100
 function fall(x,y,w,h,dx=0){
  for(let i=0;i<Math.ceil(w*6);i++){
   const k=rnd(i+364),v=(rnd(i)+t*(.55+.45*rnd(i+177)))%1,u=v*v
   const xx=x+w*(k-.5)*(1+.22*u)+dx*v+.46*Math.sin(i+v*6),yy=y+h*u
   if(i%3===0)line(xx+.6,yy,xx+.6+dx*.045,yy+h*(.013+.09*v),'#256698',.52,.38*Math.sin(v*Math.PI))
   line(xx,yy,xx+dx*.045,yy+h*(.013+.09*v),'#edfaff',.18+.63*rnd(i+510),(.30+.62*rnd(i+6))*Math.sin(v*Math.PI))
  }
  for(let i=0;i<14;i++){
   let f=(rnd(i)+t*.65)%1
   grad(x+dx+(rnd(i+23)-.5)*w*1.45+f*2,y+h-f*4,2+f*5,'#e1f8ff',.3*(1-f))
  }
 }
 function sparks(x,y,s){
  let intensity=.5+.5*Math.sin(t*3)
  grad(x,y,16*s,'#ff6304',.36+.36*intensity)
  grad(x,y,5*s,'#ffdf40',.64+.3*rnd(Math.floor(t*15)))
  for(let i=0;i<135;i++){
   let u=(rnd(i)+t*(.46+.47*rnd(i+150)))%1,v=(rnd(i+310)-.5)*57*s,h=(10+rnd(i+600)*19)*s
   let xx=x+v*u,yy=y-h*4*u*(1-u)+8*u*u*s
   if(i%4===0)grad(xx,yy,1.9*s,'#ff6100',.85*(1-u))
   line(xx,yy,xx-v*.018,yy+(.072*h*(1-2*u)),i%3?'#ff8b22':'#fff895',(.3+rnd(i+42)*.58)*s,(1-u*u))
  }
 }
 function flow(path,speed=1){
  for(let i=0;i<125;i++){
   let f=((t*speed*(.16+rnd(i+40)*.1)+rnd(i))%1)*(path.length-1)
   let j=Math.floor(f),p=path[j],q=path[j+1],u=f-j
   let k=rnd(i+560)-.5
   let x=p[0]+u*(q[0]-p[0]),y=p[1]+u*(q[1]-p[1])+k*(p[2]+u*(q[2]-p[2]))
   line(x,y,x+(q[0]-p[0])*.145,y+(q[1]-p[1])*.145,['#ffff7b','#ffca21','#aa2104'][i%3],.3+rnd(i+29)*.68,.74*Math.sin(f/(path.length-1)*Math.PI))
  }
 }
 function ripple(x,y,w,h,c='#abfcff'){
  for(let i=0;i<85;i++){
   let xx=x+w*(rnd(i+16)-.5),yy=y+h*(rnd(i)-.5),d=Math.sin(i*30+t*2.7+yy)
   line(xx+d,yy,xx+2.7+d*2,yy,c,.27,.54*d)
  }
 }
 function glitter(x,y,w,h){
  for(let i=0;i<43;i++){
   let xx=x+(rnd(i+21)-.5)*w,yy=y+(rnd(i)-.5)*h,a=Math.pow(Math.max(0,Math.sin(i*16+t*1.8)),12)
   if(a<.03)continue
   grad(xx,yy,4,'#ffffee',a*.8)
   line(xx-a*2.2,yy,xx+a*2.2,yy,'#ffffff',.28,a)
   line(xx,yy-a*4,xx,yy+a*4,'#ffffff',.32,a)
  }
 }
 function breeze(c,snow=false){
  for(let i=0;i<190;i++){
   let x=(440*rnd(i)+t*(4+14*rnd(i+11)))%440,y=18+(168*rnd(i+333)+t*(snow?10:1.75))%168+Math.sin(i+t)*1.8
   line(x,y,x+(snow?.65:1),y+(snow?.46:Math.sin(i+t)*.55),c,.18+rnd(i+55)*.54,.6+.29*Math.sin(t+i))
  }
 }
 function sea(){
  for(let i=0;i<105;i++){
   let y=182-(rnd(i)*159+t*(5+14*rnd(i+155)))%159,x=rnd(i+215)*440+1.5*Math.sin(t*1.6+i)+Math.cos(y/5)
   let r=.22+rnd(i+75)*.83
   g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.strokeStyle='#92edff';g.lineWidth=.21;g.globalAlpha=.6;g.stroke()
   dot(x-.3*r,y-.45*r,.3*r,'#eeffff',.93)
  }
  for(let i=0;i<19;i++){
   let x=rnd(i+4)*410,y=10,d=Math.sin(t*.51+i)*10
   let ray=g.createLinearGradient(x,y,x+d,154);ray.addColorStop(0,'#88ffff55');ray.addColorStop(1,'#08c4ff00')
   line(x,y,x+d-14,154,ray,2+5*rnd(i+2),.53)
  }
 }
 return {layer,draw(ms){
  if(ms-prev<41)return false
  prev=ms;t=ms/1000;g.clearRect(0,0,440,220)
  switch(key){
   case 'vulkanis':
    sparks(211,69,1);fall(65,91,5,28,2)
    flow([[211,69,1],[216,74,1],[222,79,1],[231,84,1]])
    flow([[369,115,3],[325,119,5],[298,126,6],[333,135,6],[379,146,11],[407,159,9]],.74)
    flow([[363,116,2],[310,119,3],[276,127,4],[261,134,3]],.85)
    for(let i=0;i<20;i++)grad(357+rnd(i)*71,95-((t*10+i*7)%17),7,'#ff5e00',.18);break
   case 'tunnel':
    sparks(289,82,.48);ripple(216,152,214,35)
    for(let i=0;i<8;i++){let f=(rnd(i)+t*.62)%1,x=126+rnd(i+1)*193;line(x,30+116*f*f,x,30+116*f*f+f*3,'#cdefff',.45,.82)
     if(f<.28){g.beginPath();g.ellipse(x,146,f*20,f*5,0,0,6.29);g.strokeStyle='#b9ffff';g.lineWidth=.32;g.globalAlpha=.7-f*2;g.stroke()}}
    break
   case 'silver':sparks(248,62,.7);flow([[250,64,1],[257,72,2],[267,78,2],[292,84,1],[302,89,1],[282,94,1]]);glitter(220,144,431,59);break
   case 'glacia':breeze('#f6fdff',true);glitter(213,86,208,63);ripple(386,147,66,34);break
   case 'ice':ripple(216,132,260,34);glitter(220,68,295,58);grad(270,30,57,'#fff6b8',.22+.16*Math.sin(t*1.5));break
   case 'snow':breeze('#f6fdff',true);ripple(218,124,111,20);break
   case 'aquaris':case 'reef':case 'deep':
    sea()
    if(key==='deep')for(let i=0;i<27;i++){let f=(t*.23+rnd(i))%1;grad(232+f*31+Math.sin(i+t)*f*11,97-f*86,4+12*f,'#d675ff',.36*(1-f))}
    else ripple(220,180,157,48)
    break
   case 'jungle':fall(248,60,14,66,-4);fall(192,75,4,22,-4);fall(291,89,6,25,-2);fall(221,156,15,9,-3);ripple(222,181,99,26);break
   case 'canopy':fall(350,70,10,16,-2);breeze('#fff8a6');glitter(211,186,98,19);break
   case 'grotto':fall(287,79,14,37,-9);ripple(281,126,88,16);glitter(218,172,427,52);break
   case 'levitas':fall(264,73,4,65,0);fall(169,122,6,43,5);breeze('#fff2bd');break
   case 'airy':fall(254,105,6,35,3);breeze('#fff0ad');break
   case 'island':fall(178,108,24,83,27);ripple(120,105,86,10);breeze('#fff7bb');break
   default:glitter(216,74,398,59);glitter(211,165,420,71);ripple(230,128,265,36,'#ffddf7')
    if(key==='prism')for(let i=0;i<7;i++)line(90,41+i,250,92+i,['#ff4232','#ffad45','#ffff7c','#6affe2','#56cfff','#888bff','#f3abff'][i],2,.28+.21*Math.sin(i-t*2))
  }
  return true
 }}
}

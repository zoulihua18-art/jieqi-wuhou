const TERMS=[
["立春","2月3–5日","春","东风解冻，蛰虫始振","咬春，吃春饼、萝卜","春饼"],["雨水","2月18–20日","春","獭祭鱼，鸿雁来","回娘家，拉保保","龙须面"],
["惊蛰","3月5–7日","春","桃始华，仓庚鸣","打小人，祭白虎","梨"],["春分","3月20–22日","春","玄鸟至，雷乃发声","竖蛋，放风筝","春菜"],
["清明","4月4–6日","春","桐始华，田鼠化为鴽","扫墓，踏青，插柳","青团"],["谷雨","4月19–21日","春","萍始生，鸣鸠拂其羽","喝谷雨茶，祭仓颉","香椿"],
["立夏","5月5–7日","夏","蝼蝈鸣，蚯蚓出","称人，斗蛋","乌米饭"],["小满","5月20–22日","夏","苦菜秀，靡草死","祭车神，抢水","苦菜"],
["芒种","6月5–7日","夏","螳螂生，鵙始鸣","送花神，煮梅","青梅"],["夏至","6月21–22日","夏","鹿角解，蝉始鸣","吃面，祭地","凉面"],
["小暑","7月6–8日","夏","温风至，蟋蟀居宇","晒书画，食新","黄鳝"],["大暑","7月22–24日","夏","腐草为萤，土润溽暑","送大暑船，喝伏茶","仙草"],
["立秋","8月7–9日","秋","凉风至，白露降","贴秋膘，啃秋","西瓜"],["处暑","8月22–24日","秋","鹰乃祭鸟，天地始肃","放河灯，开渔节","鸭子"],
["白露","9月7–9日","秋","鸿雁来，玄鸟归","收清露，酿米酒","龙眼"],["秋分","9月22–24日","秋","雷始收声，蛰虫坯户","祭月，吃秋菜","秋菜"],
["寒露","10月8–9日","秋","鸿雁来宾，雀入大水为蛤","登高，赏菊","芝麻"],["霜降","10月23–24日","秋","豺乃祭兽，草木黄落","赏菊，吃柿子","柿子"],
["立冬","11月7–8日","冬","水始冰，地始冻","补冬，吃饺子","饺子"],["小雪","11月22–23日","冬","虹藏不见，天气上升","腌腊肉，晒鱼干","糍粑"],
["大雪","12月6–8日","冬","鹖鴠不鸣，虎始交","进补，腌肉","红薯粥"],["冬至","12月21–23日","冬","蚯蚓结，麋角解","祭祖，吃饺子汤圆","饺子 · 汤圆"],
["小寒","1月5–7日","冬","雁北乡，鹊始巢","探梅，冰戏","腊八粥"],["大寒","1月20–21日","冬","鸡始乳，征鸟厉疾","除旧布新，赶年集","年糕"]];
const SEASON_COLOR={"春":"#4a7c59","夏":"#b03a2e","秋":"#b07d2b","冬":"#3a5a7c"};
function currentTermIndex(){const n=new Date(),m=n.getMonth()+1,d=n.getDate();
 const s=[[1,5,22],[1,20,23],[2,3,0],[2,18,1],[3,5,2],[3,20,3],[4,4,4],[4,19,5],[5,5,6],[5,20,7],[6,5,8],[6,21,9],[7,6,10],[7,22,11],[8,7,12],[8,22,13],[9,7,14],[9,22,15],[10,8,16],[10,23,17],[11,7,18],[11,22,19],[12,6,20],[12,21,21]];
 let i=21;for(const[a,b,c]of s){if(m>a||(m===a&&d>=b))i=c}if(m===1&&d<5)i=21;return i}
const NOW=currentTermIndex();
document.documentElement.style.setProperty('--season',SEASON_COLOR[TERMS[NOW][2]]);
gsap.registerPlugin(ScrollTrigger);
// Lenis smooth scroll + ScrollTrigger sync
const lenis=new Lenis({lerp:.09,smoothWheel:true});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
// preloader
const pl=document.getElementById('preloader');
if(pl){pl.querySelector('.pl-term').textContent=TERMS[NOW][0];
 gsap.to('#preloader .pl-bar i',{width:'100%',duration:.9,ease:'power2.inOut'});
 gsap.to(pl,{yPercent:-100,duration:.9,ease:'power4.inOut',delay:1.05,onComplete:()=>{pl.remove();heroIn()}});
}else heroIn();
function heroIn(){
 document.querySelectorAll('.hero h1').forEach(h=>{
   h.innerHTML=[...h.textContent].map(c=>`<span class="ch">${c}</span>`).join('')});
 gsap.from('.hero h1 .ch',{y:120,opacity:0,filter:'blur(10px)',duration:1.15,stagger:.14,ease:'power4.out'});
 gsap.from('.hero .kicker,.hero .date,.hero .verse,.hero .btn',{y:34,opacity:0,filter:'blur(4px)',duration:1,stagger:.12,delay:.35,ease:'power3.out'});
}
// cursor + magnetic
const cur=document.getElementById('cursor');
addEventListener('mousemove',e=>gsap.to(cur,{x:e.clientX,y:e.clientY,duration:.35,ease:'power3.out'}));
document.querySelectorAll('a,button,.term,.scard').forEach(el=>{
 el.addEventListener('mouseenter',()=>cur.classList.add('big'));
 el.addEventListener('mouseleave',()=>cur.classList.remove('big'))});
document.querySelectorAll('.btn').forEach(b=>{
 b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();
  gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.28,y:(e.clientY-r.top-r.height/2)*.28,duration:.5,ease:'power3.out'})});
 b.addEventListener('mouseleave',()=>gsap.to(b,{x:0,y:0,duration:.7,ease:'elastic.out(1,.45)'}))});
// page transition
document.querySelectorAll('nav a,.btn[href$=".html"]').forEach(a=>{
 a.addEventListener('click',e=>{const href=a.getAttribute('href');
  if(!href||href.startsWith('#'))return;e.preventDefault();
  gsap.timeline({onComplete:()=>location.href=href})
   .set('#transition',{transformOrigin:'bottom'})
   .to('#transition',{scaleY:1,duration:.55,ease:'power4.inOut'})})});
gsap.fromTo('#transition',{scaleY:1,transformOrigin:'top'},{scaleY:0,duration:.7,ease:'power4.inOut',delay:.1});
// split-line reveals
document.querySelectorAll('.split-line>span').forEach(s=>{
 gsap.to(s,{y:0,duration:1.1,ease:'power4.out',
  scrollTrigger:{trigger:s,start:'top 88%'}})});
// fade-up batch
gsap.utils.toArray('.fade-up').forEach(el=>{
 gsap.from(el,{y:46,opacity:0,filter:'blur(4px)',duration:1,ease:'power3.out',
  scrollTrigger:{trigger:el,start:'top 90%'}})});
// marquee velocity-reactive
const mq=document.querySelector('.marquee .track');
if(mq){let x=0;gsap.ticker.add(()=>{x-=1.1+Math.abs(lenis.velocity||0)*.55;
 if(-x>mq.scrollWidth/2)x=0;mq.style.transform=`translateX(${x}px)`})}
// horizontal season scroll (pinned)
const hs=document.querySelector('.hscroll .track');
if(hs){const getX=()=>-(hs.scrollWidth-innerWidth+innerWidth*.05);
 gsap.to(hs,{x:getX,ease:'none',scrollTrigger:{trigger:'.hscroll',start:'top 18%',
  end:()=>'+='+(hs.scrollWidth-innerWidth),scrub:1,pin:true,anticipatePin:1,invalidateOnRefresh:true}})}
// parallax big-bg letters
gsap.utils.toArray('.scard .big-bg').forEach(el=>{
 gsap.fromTo(el,{y:-26},{y:26,ease:'none',scrollTrigger:{trigger:el.parentElement,containerAnimation:undefined,start:'left right',end:'right left',scrub:true}})});
// counters
document.querySelectorAll('.stat .num').forEach(el=>{
 const target=+el.dataset.count;
 ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:()=>{
  gsap.fromTo(el,{innerText:0},{innerText:target,duration:1.6,ease:'power2.out',snap:{innerText:1}})})})});
// hero WebGL ink-flow shader (raw WebGL, mouse-reactive)
const glc=document.getElementById('gl');
if(glc){const gl=glc.getContext('webgl');
 if(gl){const vs=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
 const fs=`precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 c1;uniform vec3 c2;
 float n(vec2 p){return sin(p.x)*sin(p.y);}
 void main(){vec2 uv=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);
  float d=length(uv-m);
  float w=n(uv*2.2+t*.14)+n(uv*3.7-t*.1)+sin(d*6.-t*.7)*.55*exp(-d*1.6);
  float k=smoothstep(-1.4,1.9,w);
  vec3 col=mix(c1,c2,k*.55);
  col=mix(col,vec3(.961,.937,.890),smoothstep(.4,1.35,uv.y*-1.+.55));
  gl_FragColor=vec4(col,1.);}`;
 function sh(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s}
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));
 gl.linkProgram(pr);gl.useProgram(pr);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 const uR=gl.getUniformLocation(pr,'r'),uT=gl.getUniformLocation(pr,'t'),uM=gl.getUniformLocation(pr,'m'),
       u1=gl.getUniformLocation(pr,'c1'),u2=gl.getUniformLocation(pr,'c2');
 const hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
 let mx=0,my=0;
 addEventListener('mousemove',e=>{mx=(e.clientX*2-innerWidth)/Math.min(innerWidth,innerHeight);
   my=-((e.clientY*2-innerHeight)/Math.min(innerWidth,innerHeight))});
 (function loop(t){glc.width=glc.clientWidth;glc.height=glc.clientHeight;gl.viewport(0,0,glc.width,glc.height);
   gl.uniform2f(uR,glc.width,glc.height);gl.uniform1f(uT,t/1000);gl.uniform2f(uM,mx,my);
   gl.uniform3fv(u1,hex('#dfe8ef'));gl.uniform3fv(u2,hex(SEASON_COLOR[TERMS[NOW][2]]));
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4);requestAnimationFrame(loop)})(0);
 }}

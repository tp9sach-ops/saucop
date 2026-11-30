/* SauCop — Khách hàng: thiệp cảm ơn, tích điểm bằng ảnh ly nước có dấu giờ, linh vật 3D có xương + hoạt ảnh (kéo thả được, thả ra thì rơi) */
(()=>{
const $=s=>document.querySelector(s),NEED=8,OFF=8000,DAYS=3,MAXD=3,pad=n=>String(n).padStart(2,'0');
const API=(window.KH_API||'').trim();
/* ---------- lá + logo ---------- */
let li=0;const leaf=()=>{const k=++li,L=(r,s,a)=>`<g transform="translate(8 8) rotate(${r}) scale(${s})"><path d="M0 0C28 -36 86 -44 128 -13C100 24 38 40 0 0Z" fill="url(#${a}${k})"/><path d="M4 0C42 -7 84 -11 120 -13" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" fill="none"/></g>`;
return `<defs><linearGradient id="a${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8e65a"/><stop offset="1" stop-color="#2e8b2f"/></linearGradient><linearGradient id="b${k}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#9ed44a"/><stop offset="1" stop-color="#1d6b2a"/></linearGradient></defs>${L(8,1.05,'a')}${L(32,.9,'b')}${L(58,.8,'a')}${L(82,.62,'b')}`};
['#l1','#l2','#l3','#cvl1','#cvl2'].forEach(s=>{const e=$(s);e.setAttribute('viewBox','0 0 210 210');e.innerHTML=leaf()});
try{['#lgi','#cvi'].forEach(s=>$(s).src=LOGO_CUP)}catch(e){}
$('#mfi').src=typeof LOGO_CUP!='undefined'?LOGO_CUP:'';
/* ---------- linh vật 3D ---------- */
const Mas=(()=>{
  const el=$('#mc'),bb=$('#bb');let R,S,K,M,mix,acts={},cur,clk,bt;
  const st=document.createElement('style');st.textContent='#mc{touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:grab}#mc.drag{cursor:grabbing}#mc canvas{pointer-events:none}';document.head.appendChild(st);
  /* trạng thái kéo thả + rơi */
  const G=2600,BOUNCE=.38,FRIC=.8;
  let moved=false,restB=null,mx=0,my=0,drag=null,fall=null,sq=0,noClick=false;
  const rest=()=>{if(!moved){const b=parseFloat(getComputedStyle(el).bottom);if(!isNaN(b))restB=b}return restB==null?0:restB};
  const floorY=()=>Math.max(0,innerHeight-rest()-el.offsetHeight);
  const placeBb=()=>{if(!moved)return;const bw=bb.offsetWidth||160,bh=bb.offsetHeight||30;
    bb.style.bottom='auto';bb.style.left=Math.max(4,Math.min(innerWidth-bw-4,mx+el.offsetWidth*.7))+'px';bb.style.top=Math.max(4,my-bh+10)+'px'};
  const put=(x,y)=>{mx=Math.max(0,Math.min(innerWidth-el.offsetWidth,x));my=Math.max(0,Math.min(floorY(),y));
    el.style.left=mx+'px';el.style.top=my+'px';el.style.bottom='auto';placeBb()};
  const say=(t,ms=3400)=>{bb.textContent=t;placeBb();bb.classList.add('on');clearTimeout(bt);bt=setTimeout(()=>bb.classList.remove('on'),ms)};
  const MAP={hello:'Chao',think:'ToMo',cool:'TuTin',ok:'ThumbsUp',cheer:'VuiVe',play:'TinhNghich'};
  const play=(n,reps)=>{const a=acts[n];if(!a)return;a.reset();a.enabled=true;a.setEffectiveWeight(1);
    if(n=='Idle'||reps===Infinity)a.setLoop(THREE.LoopRepeat,Infinity);else{a.setLoop(THREE.LoopRepeat,reps||1);a.clampWhenFinished=true}
    a.play();if(cur&&cur!==a)cur.crossFadeTo(a,.25,false);else a.fadeIn(.25);cur=a};
  const react=(k,reps)=>play(MAP[k]||k,reps);
  const size=()=>{if(!R)return;const w=el.clientWidth,h=el.clientHeight;R.setSize(w,h,false);K.aspect=w/h;K.updateProjectionMatrix()};
  /* ---- vật lý rơi + nghiêng/méo khi chạm đất ---- */
  const landReact=imp=>{
    if(imp>1300){react('play');say('Úi da! Rơi đau quá 😵',2400)}
    else if(imp>450){react('cheer');say('Hạ cánh an toàn! 😄',2200)}
    else play('Idle')};
  const phys=dt=>{
    if(M){
      let tz=0;
      if(drag&&drag.on)tz=-(drag.vx||0)*.0004;else if(fall)tz=-fall.vx*.0004;
      tz=Math.max(-.55,Math.min(.55,tz));
      M.rotation.z+=(tz-M.rotation.z)*Math.min(1,dt*10);
      sq+=(0-sq)*Math.min(1,dt*9);M.scale.set(1+sq*.5,1-sq,1+sq*.5);
    }
    if(!fall)return;
    const f=fall;f.vy+=G*dt;let x=mx+f.vx*dt,y=my+f.vy*dt;
    const fl=floorY(),mxx=Math.max(0,innerWidth-el.offsetWidth);
    if(x<0){x=0;f.vx=Math.abs(f.vx)*.5}else if(x>mxx){x=mxx;f.vx=-Math.abs(f.vx)*.5}
    if(y<0){y=0;f.vy=Math.abs(f.vy)*.3}
    if(y>=fl){y=fl;const imp=f.vy;
      if(f.n==0)landReact(imp);
      if(imp>380){sq=Math.min(.28,imp/6000);f.vy=-imp*BOUNCE;f.vx*=FRIC;f.n++}
      else{f.vx=0;f.vy=0;fall=null;sq=Math.max(sq,.1)}}
    else f.vx*=1-Math.min(1,dt*.4);
    put(x,y)};
  const startDrag=()=>{
    rest();const r=el.getBoundingClientRect();moved=true;fall=null;drag.on=true;
    el.classList.add('drag');bb.classList.remove('on');put(r.left,r.top);
    play('Chao',Infinity);say('Ê ê, bế mình lên hả? 😆',2200)};
  const endDrag=()=>{
    if(!drag)return;const d=drag;drag=null;
    if(!d.on)return;
    el.classList.remove('drag');noClick=true;setTimeout(()=>noClick=false,80);
    let vx=0,vy=0;const h=d.hist;
    if(h.length>=2){const a=h[0],b=h[h.length-1],t=(b[0]-a[0])/1000;if(t>.012){vx=(b[1]-a[1])/t;vy=(b[2]-a[2])/t}}
    const cl=v=>Math.max(-2500,Math.min(2500,v));
    fall={vx:cl(vx),vy:cl(vy),n:0}};
  el.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button>0)return;
    const r=el.getBoundingClientRect();
    drag={id:e.pointerId,ox:e.clientX-r.left,oy:e.clientY-r.top,sx:e.clientX,sy:e.clientY,on:false,hist:[],vx:0};
    try{el.setPointerCapture(e.pointerId)}catch(_){}});
  el.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(!drag.on){if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<7)return;startDrag()}
    e.preventDefault();
    const t=performance.now();drag.hist.push([t,e.clientX,e.clientY]);
    while(drag.hist.length>2&&t-drag.hist[0][0]>100)drag.hist.shift();
    const h=drag.hist;if(h.length>=2){const a=h[0],b=h[h.length-1],s=(b[0]-a[0])/1000;drag.vx=s>.012?(b[1]-a[1])/s:0}
    put(e.clientX-drag.ox,e.clientY-drag.oy)});
  el.addEventListener('pointerup',endDrag);
  el.addEventListener('pointercancel',endDrag);
  addEventListener('resize',()=>{if(!moved)return;put(mx,my);if(!drag&&!fall)fall={vx:0,vy:0,n:1}});
  function init(){
    if(!window.THREE||!THREE.GLTFLoader)return;
    const T=THREE;
    R=new T.WebGLRenderer({alpha:true,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputEncoding=T.sRGBEncoding;
    S=new T.Scene();K=new T.PerspectiveCamera(28,.75,.1,20);K.position.set(0,.56,3.05);K.lookAt(0,.52,0);
    try{const ec=document.createElement('canvas');ec.width=256;ec.height=128;const x=ec.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#fff');g.addColorStop(.6,'#efe6cf');g.addColorStop(1,'#b89a6a');x.fillStyle=g;x.fillRect(0,0,256,128);x.fillStyle='rgba(255,255,255,.95)';x.fillRect(30,18,46,56);x.fillRect(150,12,70,40);
      const et=new T.CanvasTexture(ec);et.mapping=T.EquirectangularReflectionMapping;const pm=new T.PMREMGenerator(R);S.environment=pm.fromEquirectangular(et).texture;pm.dispose()}catch(e){}
    S.add(new T.HemisphereLight(0xffffff,0xd9b88a,.75));const d=new T.DirectionalLight(0xffffff,1.1);d.position.set(2,4,3.5);S.add(d);const f=new T.DirectionalLight(0xffe2b8,.5);f.position.set(-3,1,2);S.add(f);
    new T.GLTFLoader().load('mascot.glb?v=4',g=>{
      const m=g.scene;M=m;m.traverse(o=>{if(o.isMesh||o.isSkinnedMesh)o.frustumCulled=false});S.add(m);
      mix=new T.AnimationMixer(m);g.animations.forEach(a=>acts[a.name]=mix.clipAction(a));
      mix.addEventListener('finished',e=>{if(e.action===cur&&cur!==acts.Idle)play('Idle')});
      el.querySelector('.mfb').style.display='none';el.prepend(R.domElement);size();play('Idle');react('hello',2);
    },undefined,()=>{console.warn('Chưa có khachhang/mascot.glb — đang dùng logo thay linh vật')});
    clk=new T.Clock();addEventListener('resize',size);
    const loop=()=>{requestAnimationFrame(loop);const dt=Math.min(clk.getDelta(),.05);phys(dt);if(!mix||document.hidden||el.classList.contains('hide'))return;mix.update(dt);R.render(S,K)};loop();
  }
  const POOL=[['hello','Xin chào! Chúc bạn một ngày vui ☕'],['play','Hihi, ly nào cũng ngon nha!'],['cool','Cà phê SauCop, chuẩn vị luôn!'],['ok','Tuyệt vời! Ủng hộ quán nhé!'],['think','Hôm nay uống gì nhỉ…?'],['cheer','Yeah! Cùng tích điểm nào!']];
  let pi=0;el.addEventListener('click',()=>{if(noClick)return;const p=POOL[pi++%POOL.length];react(p[0],p[0]=='cheer'?2:1);say(p[1])});
  return{init,react,say,hide:v=>el.classList.toggle('hide',v)};
})();
/* ---------- bước ---------- */
let step=0;const show=n=>{step=n;document.querySelectorAll('.step').forEach((e,i)=>e.classList.toggle('on',i==n));scrollTo(0,0);Mas.hide(n==3)};
/* ---------- thiệp ---------- */
$('#cv').onclick=()=>{$('#card').classList.add('open');Mas.react('hello',2);Mas.say('Cảm ơn bạn đã ghé SauCop! 💚');setTimeout(()=>$('#go1').style.display='block',700)};
$('#go1').onclick=()=>{show(1);$('#ph').value=localStorage.khPhone||'';Mas.react('think');Mas.say('Nhập số điện thoại của bạn nhé!')};
/* ---------- dữ liệu: máy chủ (Apps Script) hoặc chế độ thử ---------- */
const dk=()=>new Date().toLocaleDateString('en-CA');
function demo(b){const all=JSON.parse(localStorage.khDemo||'{}'),s=all[b.phone]||{pts:0,fullAt:0,dayKey:'',dayN:0},now=Date.now();let expired=false;
  if(s.pts>=NEED&&s.fullAt&&now-s.fullAt>DAYS*864e5){s.pts=0;s.fullAt=0;expired=true}
  if(s.dayKey!=dk()){s.dayKey=dk();s.dayN=0}let extra={};
  if(b.a=='kh_add'){if(s.pts>=NEED)return{ok:false,error:'Bạn đã đủ 8 điểm, hãy đổi ưu đãi trước nhé'};if(s.dayN>=MAXD)return{ok:false,error:'Hôm nay bạn đã tích đủ '+MAXD+' lần, mai quay lại nhé'};s.pts++;s.dayN++;if(s.pts>=NEED)s.fullAt=now}
  if(b.a=='kh_redeem'){if(s.pts<NEED)return{ok:false,error:'Chưa đủ 8 điểm'};s.pts=0;s.fullAt=0;extra.code='SC'+Math.floor(1000+Math.random()*9000)+'-T'}
  all[b.phone]=s;localStorage.khDemo=JSON.stringify(all);
  return{ok:true,pts:s.pts,need:NEED,off:OFF,fullAt:s.fullAt,expireAt:s.fullAt?s.fullAt+DAYS*864e5:0,todayN:s.dayN,maxDay:MAXD,expired,demo:true,...extra}}
async function api(b){if(!API)return demo(b);
  const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b)});return r.json()}
/* ---------- tem điểm ---------- */
const CUP='<svg viewBox="0 0 48 48"><path d="M30 12.5L33.3 3.5" stroke="#4a2c17" stroke-width="3" stroke-linecap="round"/><path d="M10.5 15.5h27l-3.3 26.2a2.2 2.2 0 0 1-2.2 1.8H16a2.2 2.2 0 0 1-2.2-1.8z" fill="#7cc04a" stroke="#2f7a2a" stroke-width="1.2"/><path d="M12 27h24l-2 14.2a2 2 0 0 1-2 1.7H16a2 2 0 0 1-2-1.7z" fill="#5a3a1e"/><rect x="17" y="21" width="6.4" height="6" rx="1.2" fill="#fff" opacity=".75" transform="rotate(-12 20 24)"/><rect x="8.5" y="11.5" width="31" height="5.6" rx="2.8" fill="#6b3f1d"/></svg>';
const slots=(pts,nw)=>Array.from({length:NEED},(_,i)=>`<div class="sl${i<pts?' f':''}${nw&&i==pts-1?' nw':''}">${CUP}<i>${i+1}</i></div>`).join('');
let ph='',st=null,vc='';
const left=t=>{const ms=Math.max(0,t-Date.now()),d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);return d?`${d} ngày ${h} giờ`:`${h} giờ ${m} phút`};
const gift=()=>{if(vc)return `<div class="voucher"><b>Mã giảm ${OFF.toLocaleString('vi-VN')}đ</b><div class="cd">${vc}</div><div class="mu">Đưa mã này cho nhân viên khi thanh toán</div></div>`;
  if(st.pts>=NEED)return `<div class="gift"><b>🎁 Đủ ${NEED} điểm! Giảm ${OFF.toLocaleString('vi-VN')}đ</b><small>Dùng trong ${left(st.expireAt)} nữa, quá hạn điểm sẽ reset về 0.</small><button class="btn gold" id="rd" type="button">Đổi ưu đãi</button></div>`;
  return `<p class="mu" style="text-align:center">Còn <b>${NEED-st.pts}</b> điểm nữa để giảm ${OFF.toLocaleString('vi-VN')}đ</p>`};
function paint(nw){$('#pn').textContent='Số điện thoại: '+ph.replace(/^(\d{4})(\d{3})(\d{3})$/,'$1 $2 $3');$('#pc').textContent=st.pts;$('#pb').style.width=st.pts/NEED*100+'%';$('#pts').innerHTML=slots(st.pts,nw);$('#gf').innerHTML=gift();
  const r=$('#rd');if(r)r.onclick=redeem;$('#go3').style.display=st.pts>=NEED&&!vc?'none':'';
  if(st.expired)Mas.say('Điểm cũ đã hết hạn nên được reset. Tích lại từ đầu nhé!',5000)}
async function load(){try{const r=await api({a:'kh_get',phone:ph});if(!r.ok)throw new Error(r.error||'');st=r;vc='';paint();show(2);
  if(st.pts>=NEED){Mas.react('cheer',2);Mas.say('Bạn đủ 8 điểm rồi, đổi ưu đãi nhé!')}else{Mas.react('cool');Mas.say(st.pts?'Bạn đang có '+st.pts+' điểm. Cố lên!':'Mua ly đầu tiên rồi chụp ảnh nhé!')}}
  catch(e){$('#e1').textContent=e.message||'Không kết nối được máy chủ, thử lại nhé';}}
$('#go2').onclick=()=>{const v=$('#ph').value.replace(/\D/g,'');$('#e1').textContent='';if(!/^0\d{9}$/.test(v)){$('#e1').textContent='Số điện thoại gồm 10 số, bắt đầu bằng 0';Mas.react('think');return}ph=v;localStorage.khPhone=v;load()};
$('#ph').addEventListener('keydown',e=>{if(e.key=='Enter')$('#go2').click()});
$('#chg').onclick=()=>{show(1);$('#ph').value=ph};
async function redeem(){const b=$('#rd');b.disabled=true;try{const r=await api({a:'kh_redeem',phone:ph});if(!r.ok)throw new Error(r.error);vc=r.code;st=r;paint();confetti();Mas.react('cheer',2);Mas.say('Chúc mừng! Đưa mã cho nhân viên nhé 🎉',5000)}catch(e){alert(e.message||'Lỗi, thử lại');b.disabled=false}}
function confetti(){const c=['#c99a2e','#1d7a2a','#7cc04a','#6b3f1d','#e8c96a'];for(let i=0;i<40;i++){const d=document.createElement('i');d.className='cf';d.style.left=Math.random()*100+'vw';d.style.background=c[i%5];d.style.animationDuration=1.6+Math.random()*1.6+'s';d.style.animationDelay=Math.random()*.5+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),4000)}}
/* ---------- camera + dấu thời gian ---------- */
let stream,tick,shot='';
const nowTxt=()=>{const d=new Date();return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}  ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`};
const live=()=>{$('#ts').innerHTML=nowTxt()+'<small>SAUCOP COFFEE</small>'};
function stamp(src,sw,sh){ /* cắt giữa tỉ lệ 3:4 như khung xem, rồi in ngày giờ lên ảnh */
  let cw=sw,ch=sh;if(sw/sh>.75)cw=sh*.75;else ch=sw/.75;const sx=(sw-cw)/2,sy=(sh-ch)/2,W=Math.min(900,Math.round(cw)),H=Math.round(W/.75),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.drawImage(src,sx,sy,cw,ch,0,0,W,H);const fs=Math.round(W*.052);x.textBaseline='alphabetic';x.lineJoin='round';
  x.font=`800 ${fs}px ui-monospace,Menlo,monospace`;x.lineWidth=fs*.2;x.strokeStyle='rgba(0,0,0,.85)';x.fillStyle='#ffd24a';x.strokeText(nowTxt(),W*.04,H-fs*1.2);x.fillText(nowTxt(),W*.04,H-fs*1.2);
  x.font=`700 ${Math.round(fs*.62)}px 'Be Vietnam Pro',sans-serif`;x.lineWidth=fs*.14;x.fillStyle='#fff';x.strokeText('SAUCOP COFFEE',W*.04,H-fs*.5);x.fillText('SAUCOP COFFEE',W*.04,H-fs*.5);
  return c.toDataURL('image/jpeg',.72)}
function camUI(on){$('#vd').style.display=on?'':'none';$('#gb').style.display=on?'':'none';$('#shot').style.display=on?'':'none';$('#ts').style.display=on?'':'none';$('#pv').style.display=on?'none':'';$('#act').style.display=on?'none':'grid';$('#bk').style.display=on?'':'none'}
async function openCam(){shot='';$('#e3').textContent='';$('#fb').style.display='none';camUI(true);live();clearInterval(tick);tick=setInterval(live,1000);
  try{if(!navigator.mediaDevices?.getUserMedia)throw 0;stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:1280}},audio:false});const v=$('#vd');v.srcObject=stream;await v.play()}
  catch(e){$('#e3').textContent='Chưa mở được camera. Hãy cho phép dùng camera cho trang này, hoặc chụp bằng ứng dụng máy ảnh bên dưới.';$('#fb').style.display='block';$('#shot').style.display='none'}}
function stopCam(){clearInterval(tick);if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}
$('#go3').onclick=()=>{show(3);Mas.say('');openCam()};
$('#bk').onclick=()=>{stopCam();show(2)};
const took=u=>{shot=u;$('#pv').src=u;camUI(false);stopCam();Mas.hide(false)};
$('#shot').onclick=()=>{const v=$('#vd');if(!v.videoWidth)return;took(stamp(v,v.videoWidth,v.videoHeight))};
$('#fi').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{took(stamp(im,im.width,im.height));URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(f);e.target.value=''};
$('#re').onclick=()=>{openCam()};
$('#sd').onclick=async()=>{if(!shot)return;const b=$('#sd');b.disabled=true;b.textContent='Đang gửi…';$('#e3').textContent='';
  try{const r=await api({a:'kh_add',phone:ph,img:shot,clientTime:nowTxt()});if(!r.ok)throw new Error(r.error||'Lỗi');st=r;vc='';
    $('#rt').textContent='+1 điểm!';$('#rs').textContent=(r.demo?'(Chế độ thử) ':'')+'Cảm ơn bạn đã ủng hộ SauCop ☕';$('#pts2').innerHTML=slots(st.pts,true);
    $('#gf2').innerHTML=st.pts>=NEED?`<div class="gift"><b>🎁 Đủ ${NEED} điểm!</b><small>Bạn được giảm ${OFF.toLocaleString('vi-VN')}đ. Quay lại để đổi ưu đãi, dùng trong ${left(st.expireAt)}.</small></div>`:`<p class="mu" style="text-align:center">Còn <b>${NEED-st.pts}</b> điểm nữa để giảm ${OFF.toLocaleString('vi-VN')}đ</p>`;
    show(4);Mas.hide(false);if(st.pts>=NEED){confetti();Mas.react('cheer',2);Mas.say('Đủ 8 điểm rồi! Quá đỉnh luôn!',5000)}else{Mas.react('ok');Mas.say('+1 điểm! Hẹn gặp bạn ly sau nhé 💚',4000)}}
  catch(e){$('#e3').textContent=e.message||'Không gửi được, thử lại nhé';Mas.hide(false);Mas.react('think')}
  b.disabled=false;b.textContent='Gửi tích điểm'};
$('#dn').onclick=()=>{paint();show(2)};
/* ---------- hướng dẫn ---------- */
$('#hb').onclick=()=>{$('#ov').classList.add('on');Mas.react('play');};
$('#hc').onclick=()=>$('#ov').classList.remove('on');$('#ov').onclick=e=>{if(e.target.id=='ov')$('#ov').classList.remove('on')};
addEventListener('pagehide',stopCam);
Mas.init();setTimeout(()=>Mas.say('Xin chào! Chạm vào thiệp để mở nhé 💌',4500),900);
})();

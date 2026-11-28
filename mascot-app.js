/* SauCop — linh vật 3D (mascot.glb, có xương + hoạt ảnh) cho trang tạo đơn.
   Đứng góc trái dưới, chạm vào để chào/nói. Phản ứng khi thêm ly vào giỏ và khi chốt đơn. Nhấn ✕ để ẩn (nhớ lựa chọn).
   Dùng chung file khachhang/mascot.glb với trang /khachhang. Chưa có file thì tự ẩn, không ảnh hưởng app. */
(function(){
if(!window.THREE||!THREE.GLTFLoader)return;
try{if(localStorage.scMasOff==='1')return}catch(e){}
const T=THREE,PATH='khachhang/mascot.glb?v=3';
const css=document.createElement('style');
css.textContent='#mas{position:fixed;left:2px;bottom:calc(128px + env(safe-area-inset-bottom));width:96px;height:132px;z-index:5;touch-action:manipulation;transition:transform .3s,opacity .3s;opacity:0;pointer-events:none}'
+'#mas.on{opacity:1;pointer-events:auto}#mas canvas{width:100%;height:100%;display:block}'
+'#mas .x{position:absolute;top:0;right:-2px;width:22px;height:22px;border:0;border-radius:50%;background:#0006;color:#fff;font:700 12px/22px system-ui;padding:0;opacity:.0;transition:.2s}#mas:hover .x,#mas.tap .x{opacity:1}'
+'#masb{position:fixed;left:70px;bottom:calc(214px + env(safe-area-inset-bottom));max-width:200px;z-index:5;background:#fff;border:2px solid #6b3f1d;border-radius:16px 16px 16px 4px;padding:7px 11px;font:700 12.5px/1.35 system-ui,sans-serif;color:#4a2c17;box-shadow:0 6px 16px #4a2c1733;opacity:0;transform:translateY(6px) scale(.95);transition:.25s;pointer-events:none}#masb.on{opacity:1;transform:none}'
+'@media(min-width:900px){#mas{bottom:76px;width:120px;height:165px}#masb{bottom:236px;left:90px}}';
document.head.appendChild(css);
const el=document.createElement('div');el.id='mas';el.innerHTML='<button class="x" type="button" aria-label="Ẩn linh vật">✕</button>';
const bb=document.createElement('div');bb.id='masb';
document.body.appendChild(el);document.body.appendChild(bb);

let R,S,K,mix,acts={},cur,clk,bt,last=0;
const say=(t,ms)=>{bb.textContent=t;bb.classList.add('on');clearTimeout(bt);bt=setTimeout(()=>bb.classList.remove('on'),ms||3200)};
const MAP={hello:'Chao',think:'ToMo',cool:'TuTin',ok:'ThumbsUp',cheer:'VuiVe',play:'TinhNghich'};
function play(n,reps){const a=acts[n];if(!a)return;a.reset();a.enabled=true;a.setEffectiveWeight(1);
  if(n=='Idle')a.setLoop(T.LoopRepeat,Infinity);else{a.setLoop(T.LoopRepeat,reps||1);a.clampWhenFinished=true}
  a.play();if(cur&&cur!==a)cur.crossFadeTo(a,.25,false);else a.fadeIn(.25);cur=a}
const react=(k,r)=>play(MAP[k]||k,r);
function size(){if(!R)return;const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;R.setSize(w,h,false);K.aspect=w/h;K.updateProjectionMatrix()}
function blocked(){ /* đang mở popup / giỏ toàn màn hình thì không vẽ */
  if(document.hidden)return true;if(document.querySelector('.ov'))return true;
  const c=document.getElementById('cart');return !!(c&&c.classList.contains('open')&&innerWidth<900)}
function init(g){
  R=new T.WebGLRenderer({alpha:true,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputEncoding=T.sRGBEncoding;
  S=new T.Scene();K=new T.PerspectiveCamera(28,.73,.1,20);K.position.set(0,.56,3.05);K.lookAt(0,.52,0);
  try{const ec=document.createElement('canvas');ec.width=256;ec.height=128;const x=ec.getContext('2d'),gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#fff');gr.addColorStop(.6,'#efe6cf');gr.addColorStop(1,'#b89a6a');x.fillStyle=gr;x.fillRect(0,0,256,128);x.fillStyle='rgba(255,255,255,.95)';x.fillRect(30,18,46,56);x.fillRect(150,12,70,40);
    const et=new T.CanvasTexture(ec);et.mapping=T.EquirectangularReflectionMapping;const pm=new T.PMREMGenerator(R);S.environment=pm.fromEquirectangular(et).texture;pm.dispose()}catch(e){}
  S.add(new T.HemisphereLight(0xffffff,0xd9b88a,.75));const d=new T.DirectionalLight(0xffffff,1.1);d.position.set(2,4,3.5);S.add(d);const f=new T.DirectionalLight(0xffe2b8,.5);f.position.set(-3,1,2);S.add(f);
  const m=g.scene;m.traverse(o=>{if(o.isMesh||o.isSkinnedMesh)o.frustumCulled=false});S.add(m);
  mix=new T.AnimationMixer(m);g.animations.forEach(a=>acts[a.name]=mix.clipAction(a));
  mix.addEventListener('finished',e=>{if(e.action===cur&&cur!==acts.Idle)play('Idle')});
  el.prepend(R.domElement);size();addEventListener('resize',size);clk=new T.Clock();
  el.classList.add('on');play('Idle');react('hello',2);say('Xin chào! SauCop đây ☕',3500);
  const loop=()=>{requestAnimationFrame(loop);const now=performance.now();if(now-last<33)return;last=now;const dt=Math.min(clk.getDelta(),.05);if(blocked())return;mix.update(dt);R.render(S,K)};loop();
}
/* ---------- tương tác ---------- */
const POOL=[['hello','Chào bạn! Hôm nay bán tốt nha!'],['play','Hihi, nhớ hỏi khách có tích điểm chưa nhé!'],['cool','SauCop — cà phê chuẩn vị!'],['ok','Tuyệt vời! Thêm một ly nữa nào!'],['think','Khách gọi gì nhỉ…?'],['cheer','Yeah! Chốt đơn thôi!']];
let pi=0;
el.addEventListener('click',e=>{if(e.target.classList.contains('x'))return;const p=POOL[pi++%POOL.length];react(p[0],p[0]=='cheer'?2:1);say(p[1]);el.classList.add('tap');setTimeout(()=>el.classList.remove('tap'),2500)});
el.querySelector('.x').addEventListener('click',e=>{e.stopPropagation();try{localStorage.scMasOff='1'}catch(_){}el.remove();bb.remove()});
/* theo dõi thanh giỏ: tăng = thêm ly, về rỗng sau khi có hàng = chốt đơn */
let prev='',had=false,lastT=0;
setInterval(()=>{const b=document.getElementById('bar'),t=b?b.textContent.trim():'';
  if(t===prev)return;const n=Date.now();
  if(t&&t!==prev){had=true;if(n-lastT>2500){lastT=n;react('ok');say(['Ngon! Thêm ly nữa nha','Chuẩn gu rồi!','Ly này bán chạy lắm!'][n%3],2200)}}
  else if(!t&&had){had=false;react('cheer',2);say('Chốt đơn xong! Cảm ơn khách 💚',3200)}
  prev=t},500);
/* ---------- tải ---------- */
new T.GLTFLoader().load(PATH,g=>{try{init(g)}catch(e){console.warn('Linh vật lỗi',e);el.remove();bb.remove()}},undefined,()=>{console.warn('Chưa có khachhang/mascot.glb — ẩn linh vật');el.remove();bb.remove()});
})();

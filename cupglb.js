/* SauCop — ly 3D thật (cups3d/cup.glb) xoay vòng cho từng món: đổi texture màu nước + topping dựng bằng code.
   Topping (hạt cà phê, dâu, việt quất, dưa lưới, chanh) đứng yên phía trước ly như ảnh menu, ly xoay phía sau.
   Ghi đè draw3() của cup3d.js. Nếu chưa có cups3d/cup.glb (hoặc món có màu tự chọn) thì vẫn dùng ly 3D cũ. */
(function(){
const BASE='cups3d/',V='?v=3';
const KIND={'#2a140a':'coffeeden','#c99a62':'coffeesua','#a6d936':'traduadai','#e53935':'tradau','#7b2d8e':'traviet','#f2a024':'hongtrachanh'};
/* hiệu chỉnh nhẹ cho khớp màu ảnh menu (nhân với màu texture) */
const TINT={coffeeden:[.82,.78,.78],coffeesua:[1.2,1.15,.95],traduadai:[1.1,.93,1.1],tradau:[1,1,1],traviet:[1.2,1.05,.88],hongtrachanh:[1,1.02,1]};
const ORIG=window.draw3;
let S2,K2,G,mesh,ready=false,failed=false,gar={},tex={};

/* ---------- topping ---------- */
function makeGarnish(T,mkCanvas){
  mkCanvas=mkCanvas||(()=>document.createElement('canvas'));
  /* vật liệu tự phát sáng nhẹ để topping không bị tối so với ly (ly đã bake sáng sẵn) */
  const M=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,emissive:c,emissiveIntensity:.2,roughness:.5,metalness:0},o));
  const grp=()=>new T.Group(),out={};
  /* đặt group xuống mặt đất tại (x,z) */
  const put=(g,x,z)=>{g.position.set(0,0,0);g.updateMatrixWorld(true);const b=new T.Box3().setFromObject(g);g.position.set(x,-b.min.y,z);return g};
  const canvasTex=(w,h,fn)=>{const c=mkCanvas();c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};

  /* hạt cà phê: elip nâu bóng + rãnh giữa */
  const bean=()=>{const g=grp(),b=new T.Mesh(new T.SphereGeometry(1,20,14),M(0x5a3319,{roughness:.32}));b.scale.set(.052,.034,.036);g.add(b);
    const r=new T.Mesh(new T.SphereGeometry(1,14,6),M(0x1f0f07,{roughness:.7,emissiveIntensity:.05}));r.scale.set(.046,.005,.006);r.position.y=.0318;r.rotation.z=.04;g.add(r);return g};
  const beans=()=>{const g=grp();
    /* cụm phải (nhiều hạt) + cụm trái (ít hạt) */
    [[.30,.30,.4],[.39,.27,1.7],[.35,.38,2.6],[.45,.34,.9],[.27,.40,2.0],[.42,.44,3.0],
     [-.38,.32,.2],[-.46,.28,1.4],[-.33,.41,2.5]].forEach((a,i)=>{
      const b=bean();b.rotation.set(0,a[2],0);b.rotation.x=(i%3-1)*.12;put(b,a[0],a[1]);g.add(b)});return g};
  out.coffeeden=beans();out.coffeesua=beans();

  /* việt quất: quả tròn xanh tím + vành đài + lá */
  const blue=()=>{const g=grp();
    [[-.30,.34,.062],[-.40,.30,.058],[-.35,.44,.06],[-.23,.42,.054]].forEach(a=>{
      const q=grp(),b=new T.Mesh(new T.SphereGeometry(a[2],24,18),M(0x3a3fa8,{roughness:.3}));b.scale.y=.92;q.add(b);
      const c=new T.Mesh(new T.CylinderGeometry(a[2]*.28,a[2]*.2,.01,5),M(0x1a1f55,{roughness:.7}));c.position.y=a[2]*.9;q.add(c);
      /* lớp phấn trắng mờ */
      const h=new T.Mesh(new T.SphereGeometry(a[2]*1.005,20,12),new T.MeshStandardMaterial({color:0xaab4ff,transparent:true,opacity:.18,roughness:.9}));h.scale.y=.92;q.add(h);
      put(q,a[0],a[1]);g.add(q)});
    const lf=new T.Mesh(new T.SphereGeometry(1,16,8),M(0x3f9a3c));lf.scale.set(.1,.01,.05);lf.position.set(-.30,.075,.31);lf.rotation.set(.12,.5,.15);g.add(lf);
    return g};
  out.traviet=blue();

  /* dâu tây */
  const P=[[0,0],[.018,.012],[.04,.035],[.056,.07],[.058,.095],[.045,.118],[0,.126]],prof=P.map(p=>new T.Vector2(p[0],p[1]));
  const rAt=y=>{for(let i=1;i<P.length;i++)if(y<=P[i][1]){const t=(y-P[i-1][1])/(P[i][1]-P[i-1][1]);return P[i-1][0]+t*(P[i][0]-P[i-1][0])}return 0};
  const calyx=(g,s)=>{const ca=new T.Mesh(new T.ConeGeometry(.056*s,.016*s,6),M(0x3b9a3a));ca.position.y=.126*s;g.add(ca);
    const st=new T.Mesh(new T.CylinderGeometry(.005*s,.006*s,.03*s,6),M(0x2f7a2a));st.position.y=.14*s;g.add(st)};
  const whole=s=>{const g=grp(),b=new T.Mesh(new T.LatheGeometry(prof,28),M(0xd62332,{roughness:.32}));g.add(b);
    for(let i=0;i<22;i++){const y=.02+i/22*.092,a=i*2.4,r=rAt(y)+.003,q=new T.Mesh(new T.SphereGeometry(.0048,6,5),M(0xf3d46a));q.scale.y=1.4;q.position.set(Math.cos(a)*r,y,Math.sin(a)*r);g.add(q)}
    calyx(g,1);g.scale.setScalar(s);return g};
  /* nửa quả dâu: mặt cắt trắng hồng hướng ra trước */
  const half=s=>{const g=grp(),b=new T.Mesh(new T.LatheGeometry(prof,28,Math.PI/2,Math.PI),M(0xd62332,{roughness:.32,side:T.DoubleSide}));g.add(b);
    const sh=new T.Shape();sh.moveTo(0,0);P.forEach(p=>sh.lineTo(p[0],p[1]));for(let i=P.length-2;i>=0;i--)sh.lineTo(-P[i][0],P[i][1]);
    const fg=new T.ShapeGeometry(sh),pos=fg.attributes.position,uv=fg.attributes.uv;
    for(let i=0;i<pos.count;i++)uv.setXY(i,(pos.getX(i)+.06)/.12,pos.getY(i)/.13);
    const ft=canvasTex(128,128,(x,w,h)=>{const gr=x.createRadialGradient(w/2,h*.5,4,w/2,h*.5,w*.5);gr.addColorStop(0,'#fff1ee');gr.addColorStop(.35,'#f7a0a6');gr.addColorStop(.8,'#e0303f');gr.addColorStop(1,'#c81e2e');x.fillStyle=gr;x.fillRect(0,0,w,h);
      x.fillStyle='#fde9a0';for(let i=0;i<14;i++){const a=i/14*6.283,rr=w*.36;x.beginPath();x.ellipse(w/2+Math.cos(a)*rr*.9,h*.5+Math.sin(a)*rr*.9,2.2,3.4,a,0,6.283);x.fill()}});
    const f=new T.Mesh(fg,new T.MeshBasicMaterial({map:ft,side:T.DoubleSide}));f.position.z=.0015;g.add(f);
    calyx(g,1);g.scale.setScalar(s);return g};
  const straw=()=>{const g=grp();
    const a=whole(1.55);a.rotation.set(0,.5,1.25);put(a,.30,.36);g.add(a);
    const b=half(1.5);b.rotation.set(-.35,-.35,-.25);put(b,.39,.33);g.add(b);
    const c=whole(.8);c.rotation.set(0,1.2,1.35);put(c,.22,.44);g.add(c);return g};
  out.tradau=straw();

  /* dưa lưới: miếng múi, vỏ xanh, ruột xanh nhạt, lòng hạt vàng, nghiêng mặt cắt lên */
  const melon=()=>{const g=grp(),R=.17,D=.09,
      fl=new T.Shape();fl.moveTo(-R,0);fl.absarc(0,0,R,Math.PI,2*Math.PI,false);fl.lineTo(-R,0);
    const rd=new T.Shape();rd.absarc(0,0,R+.018,Math.PI,2*Math.PI,false);rd.lineTo(R,0);rd.absarc(0,0,R,2*Math.PI,Math.PI,true);rd.lineTo(-R-.018,0);
    const ca=new T.Shape();ca.moveTo(-R*.55,0);ca.absarc(0,0,R*.55,Math.PI,2*Math.PI,false);ca.lineTo(-R*.55,0);
    const w=grp(),ex=(s,d,c)=>new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:32}),M(c,{roughness:.45}));
    w.add(ex(fl,D,0xd8eb96));w.add(ex(rd,D+.002,0x5f9b34));const cv=ex(ca,.002,0xf2dc6a);cv.position.z=D+.001;w.add(cv);
    /* hạt */
    for(let i=0;i<7;i++){const s=new T.Mesh(new T.SphereGeometry(.007,6,5),M(0xfff3b8));s.scale.set(.8,1.4,.5);s.position.set(-.12+i*.04,-.045-Math.sin(i/6*Math.PI)*.03,D+.004);w.add(s)}
    w.rotation.set(-.5,.55,0);g.add(w);put(w,-.36,.34);return g};
  out.traduadai=melon();

  /* chanh: nửa quả mặt cắt hướng ra trước + lá */
  const lemon=()=>{const g=grp(),R=.17,
      ft=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#f1c81c';x.fillRect(0,0,w,h);x.fillStyle='#fff3c4';x.beginPath();x.arc(w/2,h/2,w*.45,0,6.283);x.fill();x.fillStyle='#fae56a';x.beginPath();x.arc(w/2,h/2,w*.41,0,6.283);x.fill();
        x.strokeStyle='#fff3c4';x.lineWidth=4;for(let i=0;i<9;i++){const a=i/9*6.283;x.beginPath();x.moveTo(w/2,h/2);x.lineTo(w/2+Math.cos(a)*w*.41,h/2+Math.sin(a)*w*.41);x.stroke()}
        x.fillStyle='#fff3c4';x.beginPath();x.arc(w/2,h/2,9,0,6.283);x.fill()}),
      face=new T.Mesh(new T.CircleGeometry(R,48),new T.MeshBasicMaterial({map:ft,side:T.DoubleSide})),
      dome=new T.Mesh(new T.SphereGeometry(1,40,20,0,Math.PI*2,0,Math.PI/2),M(0xf0c81c,{roughness:.42}));
    dome.scale.set(R,.12,R);dome.rotation.x=-Math.PI/2;
    const h=grp();h.add(face);h.add(dome);h.rotation.set(-.45,-.4,0);put(h,.34,.34);g.add(h);
    [[.52,.26,.7],[.50,.20,2.1]].forEach(a=>{const l=new T.Mesh(new T.SphereGeometry(1,16,8),M(0x3f9a3c));l.scale.set(.09,.01,.045);l.rotation.set(.15,a[2],.2);put(l,a[0],a[1]);l.position.y=.03;g.add(l)});
    return g};
  out.hongtrachanh=lemon();
  /* thu gọn vào trong khung camera (x,z) */
  Object.keys(out).forEach(k=>out[k].children.forEach(c=>{c.position.x*=.84;c.position.z*=.88}));
  return out;
}

/* ---------- dựng cảnh khi GLB tải xong ---------- */
function build(gltf){
  const T=window.THREE;
  S2=new T.Scene();S2.environment=_S.environment;
  K2=new T.PerspectiveCamera(30,1,.05,30);
  S2.add(new T.AmbientLight(0xffffff,.55));S2.add(new T.HemisphereLight(0xffffff,0xd9b88a,.35));
  const d=new T.DirectionalLight(0xffffff,.6);d.position.set(2,3.5,3);S2.add(d);
  const p=new T.PointLight(0xffd9a0,.3);p.position.set(-2,.6,2);S2.add(p);
  G=new T.Group();G.rotation.order='YXZ';G.rotation.x=.1;S2.add(G);
  mesh=gltf.scene;
  const box=new T.Box3().setFromObject(mesh),c=new T.Vector3();box.getCenter(c);
  mesh.position.set(-c.x,-box.min.y,-c.z);
  mesh.traverse(o=>{if(o.isMesh){const m=o.material,mp=m.map;
    /* texture đã bake sáng sẵn → vẽ phẳng (không cộng đèn) để đúng màu menu */
    o.material=new T.MeshBasicMaterial({map:mp});
    mp.encoding=T.LinearEncoding;mp.flipY=false;mp.needsUpdate=true;o.frustumCulled=false;mesh.userData.mat=o.material}});
  G.add(mesh);
  const H=box.max.y-box.min.y,fit=H*1.36,dist=fit/2/Math.tan(15*Math.PI/180);
  K2.position.set(0,H*.5,dist);K2.lookAt(0,H*.47,0);
  /* topping đứng yên trong cảnh (không xoay theo ly) */
  gar=makeGarnish(T);Object.keys(gar).forEach(k=>{gar[k].visible=false;S2.add(gar[k])});
  ready=true;
}
function tex_(k){
  if(tex[k])return tex[k];
  const t=new THREE.TextureLoader().load(BASE+'tex_'+k+'.jpg'+V,()=>{});
  t.flipY=false;t.encoding=THREE.LinearEncoding;t.anisotropy=4;tex[k]=t;return t;
}
function draw(cv,k,a){
  const m=mesh.userData.mat,t=tex_(k);
  if(m.map!==t){m.map=t;m.needsUpdate=true}
  const c=TINT[k]||[1,1,1];m.color.setRGB(c[0],c[1],c[2]);
  Object.keys(gar).forEach(n=>gar[n].visible=n===k);
  G.rotation.y=a;_R.render(S2,K2);
  const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.drawImage(_R.domElement,0,0,cv.width,cv.height);
}
window.draw3=function(cv,col,fr,a){
  const k=KIND[String(col||'').toLowerCase()];
  if(!k||failed||!ready||!window.THREE)return ORIG(cv,col,fr,a);
  _init3();draw(cv,k,a);
};
function start(){
  if(!window.THREE||!THREE.GLTFLoader){failed=true;return}
  try{_init3();
    new THREE.GLTFLoader().load(BASE+'cup.glb'+V,g=>{try{build(g)}catch(e){failed=true;console.warn('cup.glb lỗi',e)}},undefined,()=>{failed=true;console.warn('Chưa có cups3d/cup.glb — dùng ly 3D cũ')});
  }catch(e){failed=true}
}
if(typeof module!=='undefined')module.exports={makeGarnish};else start();
})();

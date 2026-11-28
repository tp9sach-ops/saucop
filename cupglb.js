/* SauCop — ly 3D thật (cups3d/cup.glb) xoay vòng cho từng món: đổi texture màu nước + topping dựng bằng code.
   Ghi đè draw3() của cup3d.js. Nếu chưa có file cups3d/cup.glb (hoặc món có màu tự chọn) thì vẫn dùng ly 3D cũ. */
(function(){
const BASE='cups3d/',V='?v=1';
/* màu seed của từng món -> kiểu ly. Món người dùng tự thêm (màu khác) vẫn dùng ly 3D cũ */
const KIND={'#2a140a':'coffeeden','#c99a62':'coffeesua','#a6d936':'traduadai','#e53935':'tradau','#7b2d8e':'traviet','#f2a024':'hongtrachanh'};
const ORIG=window.draw3;
let S2,K2,G,mesh,ready=false,failed=false,T,gar={},tex={};

/* ---------- topping ---------- */
function makeGarnish(T){
  const M=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.5,metalness:0},o));
  const out={};
  const grp=()=>new T.Group();
  /* hạt cà phê: elip nâu + rãnh giữa */
  const bean=()=>{const g=grp(),b=new T.Mesh(new T.SphereGeometry(1,18,12),M(0x4b2a15,{roughness:.38}));b.scale.set(.04,.026,.027);g.add(b);
    const r=new T.Mesh(new T.SphereGeometry(1,12,6),M(0x24120a,{roughness:.6}));r.scale.set(.037,.004,.005);r.position.y=.0235;g.add(r);return g};
  const beans=()=>{const g=grp();
    [[.30,.0,.07,.2],[.36,.0,.0,1.1],[.27,.0,-.06,2.3],[.33,.0,.15,.7],[.24,.0,.12,1.9],[.38,.0,-.1,2.8],[.29,.0,.2,.4],[.2,.03,.02,1.5]].forEach((a,i)=>{
      const b=bean();b.position.set(a[0],.022+a[1],a[2]);b.rotation.set(i*.5,a[3]*2,i%2?.3:-.2);g.add(b)});return g};
  out.coffeeden=beans();out.coffeesua=beans();
  /* việt quất */
  const blue=()=>{const g=grp();
    [[.30,.02],[.38,.08],[.33,-.06],[.27,.12],[.40,-.02]].forEach((a,i)=>{
      const b=new T.Mesh(new T.SphereGeometry(.048,20,14),M(0x2f3e9e,{roughness:.32}));b.scale.y=.92;b.position.set(a[0],.045,a[1]);g.add(b);
      const c=new T.Mesh(new T.SphereGeometry(.014,10,8),M(0x141a45,{roughness:.7}));c.scale.y=.5;c.position.set(a[0],.087,a[1]);g.add(c)});
    const lf=new T.Mesh(new T.SphereGeometry(1,14,8),M(0x3f9a3c));lf.scale.set(.06,.008,.03);lf.position.set(.33,.1,.02);lf.rotation.set(.1,.7,.2);g.add(lf);return g};
  out.traviet=blue();
  /* dâu tây: tròn dưới hẹp, đài xanh, hạt vàng */
  const berry=()=>{const g=grp(),P=[[0,0],[.018,.012],[.04,.035],[.056,.07],[.058,.095],[.045,.118],[0,.126]],pts=P.map(p=>new T.Vector2(p[0],p[1])),
      b=new T.Mesh(new T.LatheGeometry(pts,24),M(0xd62332,{roughness:.35}));g.add(b);
    const rAt=y=>{for(let i=1;i<P.length;i++)if(y<=P[i][1]){const t=(y-P[i-1][1])/(P[i][1]-P[i-1][1]);return P[i-1][0]+t*(P[i][0]-P[i-1][0])}return 0};
    for(let i=0;i<20;i++){const y=.02+i/20*.092,a=i*2.4,r=rAt(y)+.003,s=new T.Mesh(new T.SphereGeometry(.0048,6,5),M(0xf3d46a));s.scale.y=1.4;s.position.set(Math.cos(a)*r,y,Math.sin(a)*r);g.add(s)}
    const ca=new T.Mesh(new T.ConeGeometry(.05,.016,5),M(0x3b9a3a));ca.position.y=.126;g.add(ca);
    const st=new T.Mesh(new T.CylinderGeometry(.005,.006,.03,6),M(0x2f7a2a));st.position.y=.14;g.add(st);return g};
  const straw=()=>{const g=grp();
    [[.32,.0,.0,1.35,.3],[.28,.1,.0,1.25,2.2],[.39,.0,.12,.4,4.2]].forEach(a=>{const b=berry();b.position.set(a[0],.056,a[1]);b.rotation.set(a[4]*.2,a[4],a[3]);g.add(b)});return g};
  out.tradau=straw();
  /* dưa lưới: nửa vầng trăng, vỏ xanh, ruột vàng xanh nhạt */
  const melon=()=>{const g=grp(),R=.13,fl=new T.Shape();fl.moveTo(-R,0);fl.absarc(0,0,R,Math.PI,2*Math.PI,false);fl.lineTo(-R,0);
    const rd=new T.Shape();rd.absarc(0,0,R+.016,Math.PI,2*Math.PI,false);rd.lineTo(R,0);rd.absarc(0,0,R,2*Math.PI,Math.PI,true);rd.lineTo(-R-.016,0);
    const a=new T.Mesh(new T.ExtrudeGeometry(fl,{depth:.04,bevelEnabled:false,curveSegments:28}),M(0xd9ec9a,{roughness:.4})),
      b=new T.Mesh(new T.ExtrudeGeometry(rd,{depth:.042,bevelEnabled:false,curveSegments:28}),M(0x5f9b34,{roughness:.5}));
    const w=grp();w.add(a);w.add(b);w.position.set(.33,.12,.05);w.rotation.set(-.35,.55,0);g.add(w);return g};
  out.traduadai=melon();
  /* chanh lát + lá bạc hà */
  const lemon=()=>{const g=grp(),c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
    x.fillStyle='#f2cf1e';x.fillRect(0,0,128,128);x.fillStyle='#fff6d6';x.beginPath();x.arc(64,64,57,0,6.283);x.fill();
    x.fillStyle='#fbe770';x.beginPath();x.arc(64,64,52,0,6.283);x.fill();
    x.strokeStyle='#fff6d6';x.lineWidth=3;for(let i=0;i<9;i++){const a=i/9*6.283;x.beginPath();x.moveTo(64,64);x.lineTo(64+Math.cos(a)*52,64+Math.sin(a)*52);x.stroke()}
    x.fillStyle='#fff6d6';x.beginPath();x.arc(64,64,6,0,6.283);x.fill();
    const tx=new T.CanvasTexture(c);tx.encoding=T.LinearEncoding;
    const face=new T.MeshStandardMaterial({map:tx,roughness:.35,metalness:0}),side=M(0xf0c81c,{roughness:.45});
    const d=new T.Mesh(new T.CylinderGeometry(.13,.13,.028,40),[side,face,face]);
    d.position.set(.34,.115,.06);d.rotation.set(1.18,.2,.5);g.add(d);
    [[.42,.03,.0,.6],[.4,.05,.14,2.1]].forEach(a=>{const l=new T.Mesh(new T.SphereGeometry(1,14,8),M(0x3f9a3c));l.scale.set(.065,.01,.03);l.position.set(a[0],.07,a[2]);l.rotation.set(.2,a[3],.3);g.add(l)});return g};
  out.hongtrachanh=lemon();
  return out;
}

/* ---------- dựng cảnh khi GLB tải xong ---------- */
function build(gltf){
  const T=window.THREE;
  S2=new T.Scene();S2.environment=_S.environment;
  K2=new T.PerspectiveCamera(30,1,.05,30);
  S2.add(new T.AmbientLight(0xffffff,.45));S2.add(new T.HemisphereLight(0xffffff,0xd9b88a,.3));
  const d=new T.DirectionalLight(0xffffff,.55);d.position.set(2,3.5,3);S2.add(d);
  const p=new T.PointLight(0xffd9a0,.3);p.position.set(-2,.6,2);S2.add(p);
  G=new T.Group();G.rotation.order='YXZ';G.rotation.x=.1;S2.add(G);
  mesh=gltf.scene;
  const box=new T.Box3().setFromObject(mesh),c=new T.Vector3();box.getCenter(c);
  mesh.position.set(-c.x,-box.min.y,-c.z);
  /* giữ nguyên hình ảnh bake trong texture: hiển thị gần như không đổ bóng thêm, chỉ thêm chút ánh phản chiếu */
  mesh.traverse(o=>{if(o.isMesh){const m=o.material,mp=m.map;
    o.material=new T.MeshStandardMaterial({map:mp,emissiveMap:mp,emissive:0xffffff,emissiveIntensity:.78,roughness:.38,metalness:0,envMapIntensity:.55});
    mp.encoding=T.LinearEncoding;mp.flipY=false;mp.needsUpdate=true;o.frustumCulled=false;mesh.userData.mat=o.material}});
  G.add(mesh);
  const H=box.max.y-box.min.y,fit=H*1.28,dist=fit/2/Math.tan(15*Math.PI/180);
  K2.position.set(0,H*.52,dist);K2.lookAt(0,H*.49,0);
  gar=makeGarnish(T);Object.keys(gar).forEach(k=>{gar[k].visible=false;gar[k].position.set(.05,.03,0);G.add(gar[k])});
  ready=true;
}
function tex_(k){
  if(tex[k])return tex[k];
  const t=new THREE.TextureLoader().load(BASE+'tex_'+k+'.jpg'+V,()=>{});
  t.flipY=false;t.encoding=THREE.LinearEncoding;t.anisotropy=4;tex[k]=t;return t;
}
function draw(cv,k,a){
  const m=mesh.userData.mat,t=tex_(k);
  if(m.map!==t){m.map=t;m.emissiveMap=t;m.needsUpdate=true}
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

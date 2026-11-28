/* Ly nước 3D (three.js r128) — ly nhựa trong, nước, đá khối, dải nước quấn quanh thân ly + vũng nước dưới đáy (giống ly trong menu), hạt sương, logo in 2 mặt, ánh sáng phản chiếu.
   Không có nước văng. 1 renderer dùng chung, chép khung hình sang canvas của từng thẻ (draw3). */
let _R,_S,_C,_L,_F,_K,_SM;
function _init3(){
  if(_R||!window.THREE)return !!_R;
  const T=THREE,M=T.MeshStandardMaterial;let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
  _R=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});_R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));_R.setSize(320,320);
  _S=new T.Scene();_K=new T.PerspectiveCamera(30,1,.1,60);_K.position.set(0,.55,7.4);_K.lookAt(0,.05,0);
  /* môi trường phản chiếu mềm (softbox) để ly, nước, đá bóng như ảnh chụp */
  try{const ec=document.createElement('canvas');ec.width=256;ec.height=128;const x=ec.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#efe6cf');g.addColorStop(1,'#a88b5c');x.fillStyle=g;x.fillRect(0,0,256,128);
    x.fillStyle='rgba(255,255,255,.95)';x.fillRect(30,18,46,56);x.fillRect(150,12,70,40);x.fillStyle='rgba(255,244,214,.8)';x.fillRect(96,60,28,40);
    const et=new T.CanvasTexture(ec);et.mapping=T.EquirectangularReflectionMapping;const pm=new T.PMREMGenerator(_R);_S.environment=pm.fromEquirectangular(et).texture;pm.dispose()}catch(e){}
  _S.add(new T.AmbientLight(0xffffff,.55));_S.add(new T.HemisphereLight(0xffffff,0xd9b88a,.45));
  const d=new T.DirectionalLight(0xffffff,.9);d.position.set(3,5,4);_S.add(d);const p=new T.PointLight(0xffd9a0,.6);p.position.set(-3,1,3);_S.add(p);
  _C=new T.Group();_C.rotation.order='YXZ';_C.rotation.x=.12;_S.add(_C);
  const add=(m,o)=>{m.renderOrder=o;_C.add(m);return m};
  const rAt=y=>.44+(y+.75)*.12;                         /* bán kính thân ly theo độ cao */
  /* vỏ ly nhựa trong + viền miệng */
  add(new T.Mesh(new T.CylinderGeometry(.62,.44,1.5,64,1,true),new M({color:0xffffff,transparent:true,opacity:.18,roughness:.03,metalness:.1,side:T.DoubleSide,depthWrite:false,envMapIntensity:1.2})),0);
  const rim=add(new T.Mesh(new T.TorusGeometry(.625,.026,10,64),new M({color:0xffffff,transparent:true,opacity:.85,roughness:.1})),5);rim.rotation.x=Math.PI/2;rim.position.y=.75;
  const rg=add(new T.Mesh(new T.TorusGeometry(.6,.012,6,64),new M({color:0xffffff,transparent:true,opacity:.5})),5);rg.rotation.x=Math.PI/2;rg.position.y=.5;
  /* nước trong ly */
  _L=add(new T.Mesh(new T.CylinderGeometry(.59,.435,1.2,64),new M({roughness:.18,metalness:0,transparent:true,opacity:.95,envMapIntensity:.8})),1);_L.position.y=-.14;
  _SM=new M({roughness:.08,metalness:.05,transparent:true,opacity:.93,envMapIntensity:1.5});
  /* đá: khối đa diện méo, trong, viền sáng */
  const iceM=new T.MeshPhysicalMaterial({color:0xeaf8ff,transparent:true,opacity:.5,roughness:.04,clearcoat:1,clearcoatRoughness:.04,flatShading:true,depthWrite:false,envMapIntensity:1.4}),edgeM=new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.95});
  [[.22,.55,.15,.34],[-.25,.6,.1,.32],[.05,.66,-.28,.32],[-.1,.3,.3,.3],[.3,.25,-.15,.32],[-.28,.2,-.2,.28],[0,.95,.05,.34],[.32,.9,.2,.26],[-.3,.92,-.12,.28],[.02,.4,-.05,.3]].forEach((a,i)=>{
    const g=new T.DodecahedronGeometry(a[3]*.62,0),ps=g.attributes.position;
    for(let j=0;j<ps.count;j++){const x=ps.getX(j),y=ps.getY(j),z=ps.getZ(j),k=1+.2*Math.sin(x*37+y*23+z*41+i*3);ps.setXYZ(j,x*k,y*k*.92,z*k)}
    g.computeVertexNormals();
    const c=add(new T.Mesh(g,iceM),2);c.position.set(a[0],a[1],a[2]);c.rotation.set(i*1.1,i*2.1,i*.7);
    c.add(new T.LineSegments(new T.EdgesGeometry(g,12),edgeM))});
  /* dải nước quấn quanh thân ly: tiết diện elip, to ở giữa, thon ở hai đầu */
  const ribbon=(a0,span,y0,y1,ht,rt,ph,o)=>{
    const N=110,Q=14,pos=[],idx=[];
    for(let i=0;i<=N;i++){const u=i/N,pr=Math.pow(Math.sin(Math.PI*u),.7),a=a0+u*span,yc=y0+(y1-y0)*u+.045*Math.sin(u*11+ph),r0=rAt(yc)+.015+rt*pr*.55,hh=ht*pr+.012,tt=rt*pr+.008;
      for(let j=0;j<Q;j++){const b=j/Q*6.2832,rr=r0+Math.cos(b)*tt;pos.push(Math.sin(a)*rr,yc+Math.sin(b)*hh*(1+.25*Math.sin(u*23+ph)),Math.cos(a)*rr)}}
    for(let i=0;i<N;i++)for(let j=0;j<Q;j++){const a=i*Q+j,b=i*Q+(j+1)%Q,c=(i+1)*Q+j,e=(i+1)*Q+(j+1)%Q;idx.push(a,c,b,b,c,e)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
    return add(new T.Mesh(g,_SM),o)};
  ribbon(-.4,5.6,-.66,-.02,.15,.075,0,4);          /* dải lớn phía dưới */
  ribbon(2.4,4.4,-.05,.52,.1,.055,2,4);            /* dải nhỏ phía trên, lệch pha */
  /* vũng nước ở chân ly */
  const pool=add(new T.Mesh(new T.TorusGeometry(.6,.08,12,64),_SM),4);pool.rotation.x=Math.PI/2;pool.scale.set(1.18,1.18,.55);pool.position.y=-.74;
  /* hạt sương ngưng tụ trên thành ly */
  const bm=new M({color:0xffffff,transparent:true,opacity:.6,roughness:.05});
  for(let i=0;i<70;i++){const a=rnd()*6.283,y=-.68+rnd()*1.3,r=rAt(y)+.012,m=add(new T.Mesh(new T.SphereGeometry(.011+rnd()*.012,6,5),bm),3);m.position.set(Math.sin(a)*r,y,Math.cos(a)*r)}
  /* trái cây / hạt cà phê dưới đáy */
  _F=new M({roughness:.45});
  [[.82,.3,.2],[1,.08,.17],[.74,.62,.15]].forEach(a=>{const m=add(new T.Mesh(new T.SphereGeometry(a[2],20,14),_F),1);m.scale.set(1,.65,.75);m.position.set(a[0]*.95,-.75+a[2]*.6,a[1]);m.rotation.y=a[1]*4});
  /* logo in 2 mặt đối diện, nhìn từ góc nào khi xoay cũng thấy */
  if(typeof LOGO_CUP!='undefined'){const im=new Image(),tx=new T.Texture(im);im.onload=()=>{tx.needsUpdate=true};im.src=LOGO_CUP;
    [-1.2,-1.2+Math.PI].forEach(s=>{const lb=add(new T.Mesh(new T.CylinderGeometry(.595,.5,.8,48,1,true,s,2.4),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})),6);lb.position.y=.04})}
  /* vệt sáng phản chiếu cố định (không xoay theo ly) */
  const gc=document.createElement('canvas');gc.width=8;gc.height=64;const gx=gc.getContext('2d'),gr=gx.createLinearGradient(0,0,0,64);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.85)');gr.addColorStop(1,'rgba(255,255,255,0)');gx.fillStyle=gr;gx.fillRect(0,0,8,64);
  const hl=new T.Mesh(new T.PlaneGeometry(.07,1.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(gc),transparent:true,opacity:.5,depthWrite:false}));hl.position.set(-.42,-.02,.78);hl.renderOrder=9;_S.add(hl);
  return true;
}
function draw3(cv,col,fr,a){
  if(!_init3())return;
  _L.material.color.set(col);_SM.color.set(col);_F.color.set(fr);_C.rotation.y=a;_R.render(_S,_K);
  const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.drawImage(_R.domElement,0,0,cv.width,cv.height);
}

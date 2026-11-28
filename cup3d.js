/* Ly nước 3D (three.js) — dùng khi món chưa có ảnh ly thật: ly nhựa trong, nước, đá khối méo có cạnh sáng, tia nước tỏa quanh miệng ly, dải nước xoáy, giọt bắn, hạt sương, trái cây/hạt dưới đáy, logo 1 in cong lớn trên ly.
   1 renderer dùng chung, chép khung hình sang canvas của từng thẻ. */
let _R,_S,_C,_L,_F,_K,_SM;
function _init3(){
  if(_R||!window.THREE)return !!_R;
  const T=THREE,M=T.MeshStandardMaterial;let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
  _R=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});_R.setSize(320,320);
  _S=new T.Scene();_K=new T.PerspectiveCamera(32,1,.1,60);_K.position.set(0,.5,6.8);_K.lookAt(0,.2,0);
  _S.add(new T.AmbientLight(0xffffff,.65));_S.add(new T.HemisphereLight(0xffffff,0xd9b88a,.5));
  const d=new T.DirectionalLight(0xffffff,.95);d.position.set(3,5,4);_S.add(d);const p=new T.PointLight(0xffd9a0,.7);p.position.set(-3,1,3);_S.add(p);
  _C=new T.Group();_C.rotation.order='YXZ';_C.rotation.x=.1;_S.add(_C);
  const add=(m,o)=>{m.renderOrder=o;_C.add(m);return m};
  add(new T.Mesh(new T.CylinderGeometry(.62,.44,1.5,48,1,true),new M({color:0xffffff,transparent:true,opacity:.2,roughness:.04,side:T.DoubleSide,depthWrite:false})),0);
  _L=add(new T.Mesh(new T.CylinderGeometry(.585,.435,1.22,48),new M({roughness:.2,transparent:true,opacity:.94})),1);_L.position.y=-.14;
  _SM=new M({roughness:.1,transparent:true,opacity:.88});
  const rim=add(new T.Mesh(new T.TorusGeometry(.62,.025,8,48),new M({color:0xffffff,transparent:true,opacity:.8})),2);rim.rotation.x=Math.PI/2;rim.position.y=.75;
  /* đá: khối đa diện méo, mặt phẳng, trong suốt, viền sáng */
  const iceM=new T.MeshPhysicalMaterial({color:0xeaf8ff,transparent:true,opacity:.55,roughness:.04,clearcoat:1,clearcoatRoughness:.04,flatShading:true,depthWrite:false}),edgeM=new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.95});
  [[.22,.55,.15,.34],[-.25,.6,.1,.32],[.05,.66,-.28,.32],[-.1,.3,.3,.3],[.3,.25,-.15,.32],[-.28,.2,-.2,.28],[0,.95,.05,.34],[.32,.9,.2,.26],[-.3,.92,-.12,.28],[.02,.4,-.05,.3]].forEach((a,i)=>{
    const g=new T.DodecahedronGeometry(a[3]*.62,0),ps=g.attributes.position;
    for(let j=0;j<ps.count;j++){const x=ps.getX(j),y=ps.getY(j),z=ps.getZ(j),k=1+.2*Math.sin(x*37+y*23+z*41+i*3);ps.setXYZ(j,x*k,y*k*.92,z*k)}
    g.computeVertexNormals();
    const c=add(new T.Mesh(g,iceM),2);c.position.set(a[0],a[1],a[2]);c.rotation.set(i*1.1,i*2.1,i*.7);
    c.add(new T.LineSegments(new T.EdgesGeometry(g,12),edgeM))});
  /* vòng nước văng quanh ly */
  const sw=(ph,y0,rad)=>{const pts=[];for(let i=0;i<=44;i++){const t=i/44,a=ph+t*6.6,r=rad+.06*Math.sin(t*16);pts.push(new T.Vector3(Math.sin(a)*r,y0+t*.5+.1*Math.sin(t*10+ph),Math.cos(a)*r))}
    return add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),110,.065,8),_SM),4)};
  sw(0,-.72,.7);sw(3.1,-.62,.74);
  /* vương miện nước: 16 tia cong từ miệng ly hất ra ngoài, đầu tia phồng thành giọt */
  for(let i=0;i<16;i++){const a=i/16*6.283+rnd()*.25,h=.4+rnd()*.5,pv=new T.Group();pv.position.y=.75;pv.rotation.y=a;
    const p0=new T.Vector3(0,0,.6),p1=new T.Vector3(0,h*.9,.72+rnd()*.1),p2=new T.Vector3(0,h*1.05,.9+rnd()*.25);
    pv.add(new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(p0,p1,p2),14,.028+rnd()*.02,6),_SM));
    const dr=new T.Mesh(new T.SphereGeometry(.05+rnd()*.04,10,8),_SM);dr.position.copy(p2);dr.scale.y=1.25;pv.add(dr);add(pv,4)}
  /* giọt bắn bay xung quanh */
  for(let i=0;i<34;i++){const a=rnd()*6.283,r=.75+rnd()*.6,s=.014+rnd()*.05,m=add(new T.Mesh(new T.SphereGeometry(s,10,8),_SM),4);m.position.set(Math.sin(a)*r,.55+rnd()*1.2,Math.cos(a)*r)}
  /* hạt sương ngưng tụ trên thành ly */
  const bm=new M({color:0xffffff,transparent:true,opacity:.6,roughness:.05});
  for(let i=0;i<60;i++){const a=rnd()*6.283,y=-.68+rnd()*1.3,r=.44+(y+.75)*.12+.012,m=add(new T.Mesh(new T.SphereGeometry(.012+rnd()*.012,6,5),bm),3);m.position.set(Math.sin(a)*r,y,Math.cos(a)*r)}
  /* trái cây / hạt cà phê dưới đáy */
  _F=new M({roughness:.45});
  [[.82,.3,.2],[1,.08,.17],[.74,.62,.15]].forEach(a=>{const m=add(new T.Mesh(new T.SphereGeometry(a[2],20,14),_F),1);m.scale.set(1,.65,.75);m.position.set(a[0]*.9,-.75+a[2]*.6,a[1]);m.rotation.y=a[1]*4});
  /* logo 1 in cong, to, giống ly trong menu */
  if(typeof LOGO_CUP!='undefined'){const im=new Image(),tx=new T.Texture(im);im.onload=()=>{tx.needsUpdate=true};im.src=LOGO_CUP;
    const lb=add(new T.Mesh(new T.CylinderGeometry(.59,.5,.82,48,1,true,-1.2,2.4),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})),3);lb.position.y=.03}
  /* vệt sáng phản chiếu cố định */
  const gc=document.createElement('canvas');gc.width=8;gc.height=64;const gx=gc.getContext('2d'),gr=gx.createLinearGradient(0,0,0,64);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.85)');gr.addColorStop(1,'rgba(255,255,255,0)');gx.fillStyle=gr;gx.fillRect(0,0,8,64);
  const hl=new T.Mesh(new T.PlaneGeometry(.07,1.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(gc),transparent:true,opacity:.55,depthWrite:false}));hl.position.set(-.4,-.02,.75);hl.renderOrder=9;_S.add(hl);
  return true;
}
function draw3(cv,col,fr,a){
  if(!_init3())return;
  _L.material.color.set(col);_SM.color.set(col);_F.color.set(fr);_C.rotation.y=a;_R.render(_S,_K);
  const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.drawImage(_R.domElement,0,0,cv.width,cv.height);
}

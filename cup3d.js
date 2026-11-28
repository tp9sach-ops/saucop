/* Vẽ ly nước 3D bằng three.js, 1 renderer dùng chung, chép khung hình sang canvas của từng thẻ */
let _R,_S,_C,_L,_F,_K;
function _init3(){
  if(_R||!window.THREE)return !!_R;
  const T=THREE,M=T.MeshStandardMaterial;
  _R=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});_R.setSize(240,240);
  _S=new T.Scene();_K=new T.PerspectiveCamera(30,1,.1,50);_K.position.set(0,.9,5.6);_K.lookAt(0,.05,0);
  _S.add(new T.AmbientLight(0xffffff,.75));
  const d=new T.DirectionalLight(0xffffff,.9);d.position.set(3,5,4);_S.add(d);
  const p=new T.PointLight(0xffd9a0,.7);p.position.set(-3,1,2);_S.add(p);
  _C=new T.Group();_C.rotation.order='YXZ';_C.rotation.x=.14;
  _C.add(new T.Mesh(new T.CylinderGeometry(.62,.44,1.5,40,1,true),new M({color:0xffffff,transparent:true,opacity:.25,roughness:.08,metalness:.1,side:T.DoubleSide})));
  _L=new T.Mesh(new T.CylinderGeometry(.58,.43,1.22,40),new M({roughness:.22,transparent:true,opacity:.93}));_L.position.y=-.13;_C.add(_L);
  const rim=new T.Mesh(new T.TorusGeometry(.62,.025,8,40),new M({color:0xffffff,transparent:true,opacity:.75}));rim.rotation.x=Math.PI/2;rim.position.y=.75;_C.add(rim);
  for(let i=0;i<5;i++){const c=new T.Mesh(new T.BoxGeometry(.3,.3,.3),new M({color:0xeaf6ff,transparent:true,opacity:.6,roughness:.05}));c.position.set(Math.cos(i*1.9)*.27,.5+Math.sin(i*2.3)*.07,Math.sin(i*1.9)*.27);c.rotation.set(i,i*2,i*3);_C.add(c)}
  const st=new T.Mesh(new T.CylinderGeometry(.045,.045,1.9,10),new M({color:0x1f9d55}));st.position.set(.16,.62,.05);st.rotation.z=-.14;_C.add(st);
  _F=new T.Mesh(new T.SphereGeometry(.2,20,16),new M({roughness:.5}));_F.position.set(.5,.82,.1);_C.add(_F);
  const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');
  x.strokeStyle='#fff';x.lineWidth=14;x.beginPath();x.arc(128,128,100,0,7);x.stroke();x.fillStyle='#fff';x.textAlign='center';x.font='bold 30px sans-serif';x.fillText('COFFEE',128,100);x.font='900 52px sans-serif';x.fillText('SAUCOP',128,156);
  const lb=new T.Mesh(new T.PlaneGeometry(.62,.62),new M({map:new T.CanvasTexture(cv),transparent:true}));lb.position.set(0,-.12,.545);_C.add(lb);
  _S.add(_C);return true;
}
function draw3(cv,col,fr,a){
  if(!_init3())return;
  _L.material.color.set(col);_F.material.color.set(fr);_C.rotation.y=a;_R.render(_S,_K);
  const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.drawImage(_R.domElement,0,0,cv.width,cv.height);
}

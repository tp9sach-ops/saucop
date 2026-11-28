/* SauCop — bấm vào ảnh ly để xem to (kéo để xoay), thay cho zoomP cũ. Chỉ dùng hàm có sẵn: prod, cost, add, E, f, draw3. */
(function(){
let raf=0,ang=0,vel=.012,drag=false,lx=0,ov;
function ensure(){if(ov)return ov;ov=document.createElement('div');ov.id='zv';document.body.appendChild(ov);return ov}
function close(){cancelAnimationFrame(raf);if(ov)ov.classList.remove('on');try{if(window._R)_R.setSize(320,320)}catch(e){}}
window.zoomP=function(id){
  const p=prod(id);if(!p)return;const o=ensure(),c=cost(p),pr=p.price;
  o.innerHTML=`<div class="zb">SAUCOP</div>${p.img?`<img class="zi" src="${p.img}" alt="">`:`<canvas width="560" height="560"></canvas>`}<h2>${E(p.name)}</h2><div class="zp">${f(pr)}đ</div><div class="zt">${p.rc&&p.rc.length?'Giá vốn '+f(c)+'đ · lãi '+f(pr-c)+'đ':'Kéo để xoay ly'}</div><div class="zr"><button class="zc" type="button">Đóng</button><button class="za" type="button">+ Thêm vào giỏ</button></div>`;
  o.classList.add('on');
  o.querySelector('.zc').onclick=close;o.querySelector('.za').onclick=()=>{add(id);close()};
  o.onclick=e=>{if(e.target===o)close()};
  const cv=o.querySelector('canvas');if(!cv)return;
  try{_R.setSize(560,560)}catch(e){}
  ang=0;vel=.012;
  const down=e=>{drag=true;lx=e.clientX;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId)},
        move=e=>{if(!drag)return;const dx=e.clientX-lx;lx=e.clientX;ang+=dx*.012;vel=dx*.0008},
        up=()=>{drag=false};
  cv.onpointerdown=down;cv.onpointermove=move;cv.onpointerup=up;cv.onpointercancel=up;
  const loop=()=>{if(!o.classList.contains('on'))return;if(!drag){ang+=vel;vel+=(.012-vel)*.03}
    try{draw3(cv,p.col||'#c99a62',p.fr||'#d62828',ang)}catch(e){}raf=requestAnimationFrame(loop)};
  loop();
};
/* bấm vào ảnh ly -> xem to; bấm phần còn lại của thẻ -> thêm vào giỏ như cũ */
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('.pi .th');if(!t)return;
  const pc=t.closest('.pc'),m=pc&&/add\('([^']+)'/.exec(pc.getAttribute('onclick')||'');if(!m)return;
  e.stopPropagation();e.preventDefault();zoomP(m[1]);
},true);
addEventListener('keydown',e=>{if(e.key=='Escape')close()});
})();

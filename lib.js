/* SauCop — lib.js: (1) màn hình hướng dẫn từng bước có đếm ngược · (2) 💡 Thư viện 100 món gợi ý · (3) 🎓 Kiến thức pha chế.
   Nạp sau kho.js. Dữ liệu mẫu (menu-*.js, learn-data.js) chỉ tải khi mở lần đầu. */
(function(){
const K=window.KH,fq=K.fq,fc=K.fc,VER=1;
const FIXU=/^(°|độ|phút|giây|p$|s$|c$)/i;
/* ================= {50 g} → số in đậm, tự nhân theo số mẻ ================= */
window.stepHtml=(t,k)=>{k=k||1;return E(String(t||'')).replace(/\{\s*([\d.,]+)\s*([^}]*)\}/g,(m,n,u)=>{u=u.trim();let v=parseFloat(String(n).replace(',','.'));if(isNaN(v))return m;
  if(!FIXU.test(u)){v*=k;const lu=u.toLowerCase();if(lu=='g'&&v>=1000){v/=1000;u='kg'}else if(lu=='ml'&&v>=1000){v/=1000;u='lít'}}
  return `<b class=sq>${fq(v,2)}${u?' '+u:''}</b>`})};
const mmss=s=>{s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};

/* ================= WIZARD: các bước + hẹn giờ + rung + thông báo ================= */
window.runSteps=function(o){
  const k=o.k||1,ST=(o.steps||[]).map(s=>typeof s=='string'?{t:s}:s),all=[];
  const hasIntro=o.intro&&o.intro.length;if(hasIntro)all.push({intro:true,t:'Chuẩn bị đủ nguyên liệu',list:o.intro});ST.forEach(s=>all.push(s));
  if(!all.length)return o.onDone&&o.onDone();
  let i=0,tm={},ringI=null,wl=null,ac=null;const R=2*Math.PI*52;
  try{if(window.Notification&&Notification.permission=='default')Notification.requestPermission()}catch(e){}
  try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}
  try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(x=>wl=x).catch(()=>{})}catch(e){}
  const ov=document.createElement('div');ov.className='wz';document.body.appendChild(ov);
  const beep=()=>{if(!ac)return;try{ac.resume();[0,.28,.56].forEach(d=>{const os=ac.createOscillator(),g=ac.createGain();os.frequency.value=880;os.connect(g);g.connect(ac.destination);const t=ac.currentTime+d;g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);os.start(t);os.stop(t+.24)})}catch(e){}};
  const buzz=()=>{try{if(navigator.vibrate)navigator.vibrate([500,200,500,200,900])}catch(e){}beep()};
  const stopRing=()=>{if(ringI){clearInterval(ringI);ringI=null}try{if(navigator.vibrate)navigator.vibrate(0)}catch(e){}document.title=oldT};
  const oldT=document.title;
  const startT=()=>{const s=all[i];if(s.min>0&&!tm[i])tm[i]={tot:s.min*60,left:s.min*60,end:Date.now()+s.min*60000,run:true,done:false}};
  const close=()=>{stopRing();clearInterval(iv);document.removeEventListener('visibilitychange',tick);try{wl&&wl.release()}catch(e){}try{ac&&ac.close()}catch(e){}ov.remove()};
  const num=()=>hasIntro?i:i+1;
  const timerHtml=()=>{const t=tm[i];if(!t)return'';const frac=t.done?0:t.left/t.tot;
    return `<div class="wzr ${t.done?'dn':''}"><svg viewBox="0 0 120 120"><circle cx=60 cy=60 r=52 class=bg /><circle id=wzfg cx=60 cy=60 r=52 class=fg stroke-dasharray="${R}" stroke-dashoffset="${R*(1-frac)}" transform="rotate(-90 60 60)"/></svg><b id=wzc>${t.done?'00:00':mmss(t.left)}</b></div>
    ${t.done?'<div class=wzal>⏰ Hết giờ! Chạm “Đã biết” để tiếp tục.</div><div class=wzs><button class="b p" data-a=ok>🔕 Đã biết</button><button class=b data-a=add>＋1 phút</button></div>':`<div class=wzs><button class=b data-a=pause>${t.run?'⏸ Tạm dừng':'▶ Tiếp tục'}</button><button class=b data-a=add>＋1 phút</button><button class=b data-a=skip>Bỏ qua giờ</button></div>`}`};
  const render=()=>{startT();const s=all[i],n=all.length,t2=tm[i],last=i==n-1,wait=t2&&!t2.done;
    ov.innerHTML=`<div class=wzh><button class=wzx data-a=close aria-label="Đóng">✕</button><div><b>${E(o.title||'')}</b><small>Bước ${i+1}/${n}${k>1?' · '+fq(k,2)+' mẻ':''}</small></div></div><div class=wzpg><i style="width:${(i+1)/n*100}%"></i></div>
    <div class=wzb>${s.intro?`<div class=wzn>🧺</div><h2>${E(s.t)}</h2><ul class=wzl>${s.list.map(x=>`<li>${stepHtml(x,k)}</li>`).join('')}</ul>`:`<div class=wzn>${num()}</div><p class=wzt>${stepHtml(s.t,k)}</p>`}${s.min>0?timerHtml():''}</div>
    <div class=wzf><button class=b data-a=prev ${i==0?'disabled':''}>‹ Trước</button><button class="b p" data-a=next ${wait&&t2&&!t2.done?'disabled':''}>${last?(o.doneLabel||'✅ Hoàn tất'):(wait&&t2&&!t2.done?'Chờ hết giờ…':'Tiếp ›')}</button></div>`};
  const tick=()=>{const t=tm[i];if(!t||!t.run)return;t.left=Math.max(0,Math.ceil((t.end-Date.now())/1000));
    const c=ov.querySelector('#wzc'),fg=ov.querySelector('#wzfg');if(c)c.textContent=mmss(t.left);if(fg)fg.setAttribute('stroke-dashoffset',R*(1-t.left/t.tot));
    if(t.left<=0){t.run=false;t.done=true;render();buzz();ringI=setInterval(buzz,3000);document.title='⏰ Hết giờ! '+oldT;
      try{if(window.Notification&&Notification.permission=='granted')new Notification('⏰ Hết giờ!',{body:(all[i].t||'').replace(/[{}]/g,'').slice(0,120)})}catch(e){}}};
  const iv=setInterval(tick,250);document.addEventListener('visibilitychange',tick);
  ov.onclick=e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,t=tm[i];
    if(a=='close'){if(confirm('Thoát khỏi hướng dẫn? Chưa hoàn tất nên kho sẽ chưa thay đổi.'))close();return}
    if(a=='next'){stopRing();if(i>=all.length-1){close();if(o.onDone)o.onDone();return}i++;render();return}
    if(a=='prev'){stopRing();if(i>0){i--;render()}return}
    if(a=='pause'&&t){if(t.run){t.left=Math.ceil((t.end-Date.now())/1000);t.run=false}else{t.end=Date.now()+t.left*1000;t.run=true}render();return}
    if(a=='add'&&t){stopRing();t.tot+=60;if(t.done){t.done=false;t.run=true;t.left=60;t.end=Date.now()+60000}else if(t.run)t.end+=60000;else t.left+=60;render();return}
    if(a=='skip'&&t){t.run=false;t.done=true;t.left=0;render();return}
    if(a=='ok'){stopRing();render()}};
  render()};

/* ================= TẢI DỮ LIỆU MẪU (lười) ================= */
const loadJs=(files,cb)=>{let k=0;const next=()=>{if(k>=files.length)return cb();const f=files[k++],sc=document.createElement('script');sc.src=f+'?v='+VER;sc.onload=next;sc.onerror=()=>{alert('Không tải được '+f+' — kiểm tra mạng rồi thử lại.');};document.head.appendChild(sc)};next()};
const needMenu=cb=>{if(window.__menuOk)return cb();loadJs(['menu-catalog.js','menu-d1.js','menu-d2.js'],()=>{window.__menuOk=1;cb()})};
const needLearn=cb=>{if(window.LEARN)return cb();loadJs(['learn-data.js'],cb)};

/* ================= THƯ VIỆN MÓN GỢI Ý ================= */
let L={v:'drinks',cat:'',tag:'',q:'',sel:new Set(),det:null,pdet:null},LO=null;
const M0=()=>window.MENU;
const money=n=>f(Math.round(n/100)*100);
const cupSvg=(c1,c2,s)=>`<svg class=lcp width=${s||46} height=${s||46} viewBox="0 0 48 48"><path d="M12 12h24l-3 30a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3z" fill="#fff" stroke="#4a2c17" stroke-width="2"/><path d="M14 22h20l-1.6 20a2.4 2.4 0 0 1-2.4 2.2H18a2.4 2.4 0 0 1-2.4-2.2z" fill="${c1}"/><path d="M14 22h20l-.6 7H14.6z" fill="${c2}" opacity=".55"/><rect x="10" y="8" width="28" height="5" rx="2.5" fill="#4a2c17"/><path d="M28 8 33 1" stroke="#c99a2e" stroke-width="3" stroke-linecap="round"/></svg>`;
const dCost=d=>M0().cost(d.rc),dProfit=d=>{const c=dCost(d);return{c,l:d.price-c,p:d.price?Math.round((d.price-c)/d.price*100):0,fc:d.price?Math.round(c/d.price*100):0}};
window.libOpen=()=>needMenu(()=>{if(LO)LO.remove();LO=document.createElement('div');LO.className='lib';document.body.appendChild(LO);LO.onclick=libClick;LO.oninput=e=>{if(e.target.id=='lq'){L.q=e.target.value;libList()}};libRender()});
const libClose=()=>{if(LO){LO.remove();LO=null}};
const filtered=()=>M0().drinks.filter(d=>(!L.cat||d.cat==L.cat)&&(!L.tag||d.tags.includes(L.tag))&&(!L.q||K.nz(d.n).includes(K.nz(L.q))));
function libRender(){if(!LO)return;
  if(L.det)return libDetail(L.det,false);if(L.pdet)return libDetail(L.pdet,true);
  const D=M0().drinks,P=Object.values(M0().prep),cnt=c=>D.filter(d=>d.cat==c).length;
  LO.innerHTML=`<div class=lbh><button class=wzx data-a=close>←</button><div><b>💡 Món gợi ý</b><small>${D.length} món · ${P.length} công thức chế biến · giá tham khảo</small></div></div>
  <div class=lbt><button class="b s ${L.v=='drinks'?'on':''}" data-a=view data-v=drinks>🍹 Món (${D.length})</button><button class="b s ${L.v=='prep'?'on':''}" data-a=view data-v=prep>🧪 Chế biến (${P.length})</button></div>
  <div class=lbb id=lbb>${L.v=='drinks'?`<input id=lq type=search placeholder="🔍 Tìm món…" value="${E(L.q)}" autocomplete=off>
  <div class=kchips><button class="${!L.cat?'on':''}" data-a=cat data-c="">Tất cả</button>${M0().cats.map(c=>`<button class="${L.cat==c[0]?'on':''}" data-a=cat data-c="${E(c[0])}">${c[1]} ${E(c[0])} (${cnt(c[0])})</button>`).join('')}</div>
  <div class=kchips><button class="${!L.tag?'on':''}" data-a=tag data-t="">Mọi tag</button>${M0().tags.map(t=>`<button class="${L.tag==t?'on':''}" data-a=tag data-t="${E(t)}">#${E(t)}</button>`).join('')}</div><div id=ll></div>`:`<div id=ll></div>`}</div>
  <div class=lbf id=lbf></div>`;libList()}
function libList(){if(!LO)return;const ll=LO.querySelector('#ll'),ft=LO.querySelector('#lbf');if(!ll)return;
  if(L.v=='prep'){const P=Object.values(M0().prep);ll.innerHTML=P.map(p=>{const cu=M0().unitCost(p.id),ex=!!S.mats.find(m=>m.sid==p.id);return `<div class=lc data-a=pdet data-id="${p.id}"><span class=lmi>🧪</span><div class=lci><b>${E(p.n)}</b><small>1 mẻ → ${fq(p.y)} ${p.unit} · ${p.rc.length} nguyên liệu${ex?' · ✓ đã có':''}</small><span>Cost ${fc(cu)}đ/${p.unit} · ${money(M0().cost(p.rc))}đ/mẻ</span></div><button class=lsel data-a=addp data-id="${p.id}" aria-label="Thêm">＋</button></div>`}).join('');
    ft.innerHTML=`<button class="b p" data-a=allp>➕ Thêm tất cả công thức chế biến</button>`;return}
  const F=filtered();ll.innerHTML=F.length?F.map(d=>{const x=dProfit(d),on=L.sel.has(d.id),ex=S.prods.some(p=>p.sid==d.id);
    return `<div class="lc ${on?'on':''}" data-a=det data-id="${d.id}">${cupSvg(d.col,d.fr)}<div class=lci><b>${E(d.n)}</b><small>${E(d.cat)} · ${d.tags.map(t=>'#'+E(t)).join(' ')}${ex?' · ✓ đã có':''}</small><span>Cost ${money(x.c)}đ · Bán <b>${f(d.price)}đ</b> · Lãi ${x.p}%</span></div><button class="lsel ${on?'on':''}" data-a=sel data-id="${d.id}" aria-label="Chọn">${on?'✓':''}</button></div>`}).join(''):'<p class=mu style="padding:20px;text-align:center">Không có món phù hợp.</p>';
  ft.innerHTML=`<div class=lbs><span>Đã chọn <b>${L.sel.size}</b> · hiện ${F.length} món</span><span><button class="b s" data-a=selall>Chọn tất cả (đang lọc)</button> <button class="b s" data-a=selnone>Bỏ chọn</button></span></div><button class="b p" data-a=addsel ${L.sel.size?'':'disabled'}>➕ Thêm ${L.sel.size||''} món đã chọn vào hệ thống</button>`}
function libClick(e){const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;
  if(a=='close')return libClose();
  if(a=='back'){L.det=null;L.pdet=null;return libRender()}
  if(a=='view'){L.v=b.dataset.v;return libRender()}
  if(a=='cat'){L.cat=b.dataset.c;return libRender()}
  if(a=='tag'){L.tag=b.dataset.t;return libRender()}
  if(a=='sel'){e.stopPropagation();L.sel.has(id)?L.sel.delete(id):L.sel.add(id);return libList()}
  if(a=='selall'){filtered().forEach(d=>L.sel.add(d.id));return libList()}
  if(a=='selnone'){L.sel.clear();return libList()}
  if(a=='det'){L.det=id;return libRender()}
  if(a=='pdet'){L.pdet=id;return libRender()}
  if(a=='addsel')return libAdd([...L.sel]);
  if(a=='addone')return libAdd([id]);
  if(a=='addp'){e.stopPropagation();return libAddPrep([id])}
  if(a=='allp')return libAddPrep(Object.keys(M0().prep));
  if(a=='play'){const d=M0().drinks.find(x=>x.id==id);return runSteps({title:d.n,steps:d.steps,k:1,intro:d.rc.map(x=>{const n=nameOf(x[0]);return n+': {'+fq(x[1])+' '+unitOf(x[0])+'}'}),doneLabel:'✅ Xong ly này'})}
  if(a=='playp'){const p=M0().prep[id];return runSteps({title:'Chế biến: '+p.n,steps:p.steps,k:1,intro:p.rc.map(x=>nameOf(x[0])+': {'+fq(x[1])+' '+unitOf(x[0])+'}'),doneLabel:'✅ Xong'})}}
const nameOf=id=>(M0().raw[id]||M0().prep[id]).n,unitOf=id=>(M0().raw[id]||M0().prep[id]).unit;
const stepLi=s=>{const t=typeof s=='string'?{t:s}:s;return `<li>${stepHtml(t.t,1)}${t.min?` <span class=stm>⏱ ${fq(t.min)} phút</span>`:''}</li>`};
const rawRow=(id,q,per)=>{const r=M0().raw[id];return `<tr><td><b>${E(r.n)}</b><small class=mu>${E(r.brand||'')}</small></td><td class=r>${fq(q)} ${r.unit}</td><td class=r>${money(q*r.price/r.ps)}đ</td></tr>`};
function libDetail(id,isP){const M=M0();
  if(isP){const p=M.prep[id],c=M.cost(p.rc),has=S.mats.find(m=>m.sid==id);
    LO.innerHTML=`<div class=lbh><button class=wzx data-a=back>←</button><div><b>🧪 ${E(p.n)}</b><small>${E(p.cat)} · thu được ${fq(p.y)} ${p.unit} / mẻ</small></div></div><div class=lbb>
    <div class="card dsec">${K.ln('Tổng cost 1 mẻ',money(c)+'đ')}${K.ln('Cost / '+p.unit,fc(c/p.y)+'đ','gr')}${p.unit!='cái'?K.ln('Cost / '+(p.unit=='g'?'kg':'lít'),money(c/p.y*1000)+'đ'):''}${p.note?`<p class=mu style="margin-top:8px">💡 ${E(p.note)}</p>`:''}</div>
    <h3 class=dh>Nguyên liệu cho 1 mẻ</h3><div class=card><table class=dtb><tr><th>Nguyên liệu</th><th class=r>Lượng</th><th class=r>Giá vốn</th></tr>${p.rc.map(x=>M.raw[x[0]]?rawRow(x[0],x[1]):'').join('')}</table></div>
    <h3 class=dh>Các bước thực hiện</h3><div class=card><ol class=stl>${p.steps.map(stepLi).join('')}</ol></div></div>
    <div class=lbf><button class=b data-a=playp data-id="${id}">▶ Xem thử hướng dẫn</button><button class="b p" data-a=addp data-id="${id}">${has?'↻ Cập nhật':'➕ Thêm'} vào hệ thống</button></div>`;return}
  const d=M.drinks.find(x=>x.id==id),x=dProfit(d),has=S.prods.some(p=>p.sid==id);
  const direct=d.rc.filter(r=>M.raw[r[0]]),preps=d.rc.filter(r=>M.prep[r[0]]);
  const lo=Math.round(x.c/.35/1000)*1000,hi=Math.round(x.c/.28/1000)*1000;
  LO.innerHTML=`<div class=lbh><button class=wzx data-a=back>←</button><div><b>${E(d.n)}</b><small>${E(d.cat)} · ${E(d.size)}${d.hot?' · uống nóng':''}</small></div></div><div class=lbb>
  <div class="card dsec dhero">${cupSvg(d.col,d.fr,84)}<div><div class=tg>${d.tags.map(t=>`<span>#${E(t)}</span>`).join('')}</div><div class=dpr>${f(d.price)}đ</div><small class=mu>giá bán gợi ý</small></div></div>
  <div class="card dsec">${K.ln('Tổng giá cost / ly',money(x.c)+'đ')}${K.ln('Lợi nhuận / ly',money(x.l)+'đ ('+x.p+'%)','gr')}${K.ln('Giá cost / giá bán',x.fc+'%')}${K.ln('Giá bán tối thiểu để cost ≤ 35%','≥ '+f(lo)+'đ')}</div>
  <h3 class=dh>💡 Vì sao nên chọn món này</h3><div class="card dsec"><p style="margin:0">${E(d.why)}</p>${d.note?`<p class=mu style="margin:8px 0 0">📝 ${E(d.note)}</p>`:''}</div>
  <h3 class=dh>🌿 Nguyên liệu thô & nhãn hiệu cần mua</h3><div class=card><table class=dtb><tr><th>Nguyên liệu · nhãn hiệu</th><th class=r>Dùng/ly</th><th class=r>Giá vốn</th></tr>${direct.map(r=>rawRow(r[0],r[1])).join('')}</table>
  <p class=mu style="padding:8px 12px;margin:0;font-size:12.5px">Quy cách mua: ${direct.map(r=>{const w=M.raw[r[0]];return E(w.n)+' — 1 '+w.pk+' '+fq(w.ps)+' '+w.unit+' ≈ '+f(w.price)+'đ'}).join('; ')}.</p></div>
  ${preps.map(r=>{const p=M.prep[r[0]];return `<h3 class=dh>🧪 NL chế biến: ${E(p.n)} <small class=mu>(dùng ${fq(r[1])} ${p.unit}/ly)</small></h3><div class=card><div style="padding:10px 12px 0"><small class=mu>1 mẻ thu ${fq(p.y)} ${p.unit} · cost ${fc(M.unitCost(p.id))}đ/${p.unit}</small></div><table class=dtb><tr><th>NL thô (1 mẻ)</th><th class=r>Lượng</th><th class=r>Giá vốn</th></tr>${p.rc.map(y=>M.raw[y[0]]?rawRow(y[0],y[1]):'').join('')}</table><ol class=stl>${p.steps.map(stepLi).join('')}</ol></div>`}).join('')}
  <h3 class=dh>🍹 Các bước pha 1 ly</h3><div class=card><ol class=stl>${d.steps.map(stepLi).join('')}</ol></div><div style="height:90px"></div></div>
  <div class=lbf><button class=b data-a=play data-id="${id}">▶ Xem thử</button><button class="b p" data-a=addone data-id="${id}">${has?'↻ Cập nhật':'➕ Thêm'} món vào hệ thống</button></div>`}

/* ---- nhập vào hệ thống: tạo/ghép NL thô, NL chế biến, món, bước, giá bán ---- */
const cls=u=>{u=K.nu(u);return K.UN[u]?K.UN[u][0]:u};
const matchMat=(seed,kind)=>{const key=K.eqn(seed.n),keys=[key,...(seed.al||[]).map(K.eqn)].map(K.nz);
  let m=S.mats.find(x=>x.sid==seed.id);if(m)return m;
  m=S.mats.find(x=>(kind=='prep')==(x.kind=='prep')&&keys.includes(K.nz(K.eqn(x.name)))&&cls(x.unit)==cls(seed.unit));return m||null};
function ensure(id,st){const M=M0(),isP=!!M.prep[id],seed=isP?M.prep[id]:M.raw[id];let m=matchMat(seed,isP?'prep':'raw');
  if(m){if(!m.sid)m.sid=id;if(isP&&!(m.steps&&m.steps.length)){m.steps=seed.steps.map(s=>typeof s=='string'?{t:s}:{...s});st.upd++}return m}
  const clash=S.mats.some(x=>K.nz(K.eqn(x.name))==K.nz(K.eqn(seed.n)));const name=clash?seed.n+' (mẫu)':seed.n;
  if(!isP){m={id:uid(),sid:id,name,cat:seed.cat,kind:'raw',unit:seed.unit,stock:0,cost:seed.price/seed.ps,min:0,y:1,rc:[],img:'',pk:seed.pk,ps:seed.ps,brand:seed.brand};S.mats.push(m);st.raw++;return m}
  const rc=seed.rc.map(x=>{const c=ensure(x[0],st);return{m:c.id,q:K.cv(x[1],M.raw[x[0]]?M.raw[x[0]].unit:M.prep[x[0]].unit,c.unit)}});
  const cost=rc.reduce((s,r)=>s+r.q*mat(r.m).cost,0)/seed.y;
  m={id:uid(),sid:id,name,cat:seed.cat,kind:'prep',unit:seed.unit,stock:0,cost,min:0,y:seed.y,rc,steps:seed.steps.map(s=>typeof s=='string'?{t:s}:{...s}),note:seed.note,img:''};S.mats.push(m);st.prep++;return m}
function libAddPrep(ids){const st={raw:0,prep:0,upd:0,prod:0};ids.forEach(i=>ensure(i,st));save();libList();
  modal(`<h3>✅ Đã thêm công thức chế biến</h3><p>Tạo mới <b>${st.prep}</b> NL chế biến và <b>${st.raw}</b> nguyên liệu thô (tồn = 0, giá tham khảo).</p><p class=mu>Vào tab <b>Kho → NL thô</b> để chỉnh giá thật và nhập hàng. Vào <b>Kho → Chế biến</b> để bắt đầu chế biến theo từng bước.</p><div class=row><button class="b p" onclick="cm();libClose2();tab='stk';go()">📦 Đến tab Kho</button><button class=b onclick=cm()>Ở lại</button></div>`)}
window.libClose2=libClose;
function libAdd(ids){if(!ids.length)return;if(ids.length>10&&!confirm('Thêm '+ids.length+' món (kèm toàn bộ nguyên liệu, công thức chế biến và các bước) vào hệ thống?'))return;
  const M=M0(),st={raw:0,prep:0,upd:0,prod:0,upp:0};
  ids.forEach(id=>{const d=M.drinks.find(x=>x.id==id);if(!d)return;
    const rc=d.rc.map(x=>{const seedU=(M.raw[x[0]]||M.prep[x[0]]).unit,c=ensure(x[0],st);return{m:c.id,q:K.cv(x[1],seedU,c.unit)}});
    const steps=d.steps.map(s=>typeof s=='string'?{t:s}:{...s});
    let p=S.prods.find(z=>z.sid==id)||S.prods.find(z=>K.nz(K.eqn(z.name))==K.nz(K.eqn(d.n)));
    if(p){p.sid=id;p.rc=rc;p.steps=steps;p.note=d.why;p.tags=d.tags;st.upp++}
    else{S.prods.push({id:uid(),sid:id,name:d.n,price:d.price,cat:d.cat,col:d.col,fr:d.fr,rc,steps,note:d.why,tags:d.tags,img:''});st.prod++}});
  save();L.sel.clear();libList();
  modal(`<h3>✅ Đã cập nhật vào hệ thống</h3>${K.ln('Món mới',st.prod)}${st.upp?K.ln('Món cập nhật công thức',st.upp):''}${K.ln('NL chế biến mới',st.prep)}${K.ln('Nguyên liệu thô mới',st.raw)}
  <p class=mu style="margin-top:8px">Món đã có trong tab <b>Bán hàng</b> và <b>Món</b>, kèm giá cost, công thức và các bước pha. Nguyên liệu mới có tồn = 0 và giá tham khảo — vào <b>Kho</b> sửa giá thực tế rồi nhập hàng.</p>
  <div class=row><button class="b p" onclick="cm();libClose2();tab='prd';go()">☕ Xem tab Món</button><button class=b onclick=cm()>Chọn thêm</button></div>`)}

/* nút vào thư viện + học trong tab Món */
const prd0=V.prd;V.prd=function(){return `<div class=kact><button class="b p" onclick="libOpen()">💡 100 món gợi ý</button><button class=b onclick="tab='learn';go()">🎓 Kiến thức pha chế</button></div>`+prd0()};

/* ================= 🎓 KIẾN THỨC PHA CHẾ ================= */
let LS={v:'home',lv:null,ls:null},QA={},showRoad=false;
const LR=()=>{S.learn=S.learn||{};S.learn.done=S.learn.done||{};S.learn.quiz=S.learn.quiz||{};S.learn.exam=S.learn.exam||{};S.learn.pr=S.learn.pr||{};return S.learn};
const bold=t=>E(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const rb=b=>b.h?`<h4>${bold(b.h)}</h4>`:b.p?`<p>${bold(b.p)}</p>`:b.ul?`<ul>${b.ul.map(x=>`<li>${bold(x)}</li>`).join('')}</ul>`:b.ol?`<ol>${b.ol.map(x=>`<li>${bold(x)}</li>`).join('')}</ol>`:b.tip?`<div class="lt tip">💡 ${bold(b.tip)}</div>`:b.warn?`<div class="lt warn">⚠️ ${bold(b.warn)}</div>`:b.table?`<div class=card><table class=dtb><tr>${b.table.head.map(h=>`<th>${E(h)}</th>`).join('')}</tr>${b.table.rows.map(r=>`<tr>${r.map(c=>`<td>${E(c)}</td>`).join('')}</tr>`).join('')}</table></div>`:b.kv?`<div class="card dsec">${b.kv.map(x=>K.ln(E(x[0]),E(x[1]))).join('')}</div>`:'';
const quizHtml=(key,Q)=>Q.map((q,qi)=>{const k=key+':'+qi,got=QA[k];return `<div class=qz><b>${qi+1}. ${E(q.q)}</b>${q.o.map((o,oi)=>`<button type=button class="qo ${got==null?'':oi==q.a?'ok':got==oi?'bad':''}" ${got==null?'':'disabled'} data-qa="${k}" data-o=${oi}>${E(o)}</button>`).join('')}${got==null?'':`<div class="qw ${got==q.a?'ok':'bad'}">${got==q.a?'✅ Chính xác! ':'❌ Chưa đúng. '}${E(q.why||'')}</div>`}</div>`}).join('');
const score=(key,Q)=>Q.reduce((s,q,i)=>s+(QA[key+':'+i]==q.a?1:0),0),answered=(key,Q)=>Q.every((q,i)=>QA[key+':'+i]!=null);
const lvDone=lv=>lv.lessons.filter(l=>LR().done[l.id]).length;
V.learn=function(){if(!window.LEARN){needLearn(()=>{if(tab=='learn')go()});return '<div class=kempty>⏳ Đang tải bài học…</div>'}
  const LV=LEARN.levels,r=LR();
  if(LS.v=='lesson'){const lv=LV.find(x=>x.id==LS.lv),i=lv.lessons.findIndex(x=>x.id==LS.ls),l=lv.lessons[i],nx=lv.lessons[i+1],done=r.done[l.id],qk=l.id;
    const fin=answered(qk,l.quiz||[]);
    return `<div class=lrh><button class="b s" onclick="lsGo('level','${lv.id}')">← ${E(lv.n)}</button><small class=mu>Bài ${i+1}/${lv.lessons.length} · ⏱ ${l.min} phút</small></div><h2 class=lrt>${E(l.title)}</h2>
    <div class="card lfig">${l.svg}</div>${l.body.map(rb).join('')}
    ${(l.quiz||[]).length?`<h4>🧠 Kiểm tra nhanh</h4>${quizHtml(qk,l.quiz)}${fin?`<div class="lt tip">Kết quả: <b>${score(qk,l.quiz)}/${l.quiz.length}</b> câu đúng.</div>`:''}`:''}
    <div class=row style="margin:14px 0"><button class="b ${done?'':'p'}" onclick="lsDone('${l.id}',${(l.quiz||[]).length?`'${qk}'`:'null'})">${done?'✔ Đã hoàn thành':'✔ Hoàn thành bài'}</button>${nx?`<button class="b p" onclick="lsGo('lesson','${lv.id}','${nx.id}')">Bài tiếp ›</button>`:`<button class="b p" onclick="lsGo('level','${lv.id}')">Về cấp độ</button>`}</div>`}
  if(LS.v=='exam'){const lv=LV.find(x=>x.id==LS.lv),k='ex'+lv.id,fin=answered(k,lv.exam),sc=score(k,lv.exam);
    return `<div class=lrh><button class="b s" onclick="lsGo('level','${lv.id}')">← ${E(lv.n)}</button></div><h2 class=lrt>📝 Kiểm tra cuối ${E(lv.n.toLowerCase())}: ${E(lv.title)}</h2>${quizHtml(k,lv.exam)}
    ${fin?`<div class="card dsec lres"><div class=big>${sc}/${lv.exam.length}</div><b>${sc>=4?'🏆 Đạt! Bạn có thể sang cấp tiếp theo.':'Chưa đạt (cần ≥ 4/5). Hãy ôn lại bài rồi làm lại.'}</b><div class=row style="margin-top:10px"><button class=b onclick="lsRetry('${k}','${lv.id}')">↻ Làm lại</button><button class="b p" onclick="lsExamSave('${lv.id}',${sc})">Lưu kết quả</button></div></div>`:''}`}
  if(LS.v=='level'){const lv=LV.find(x=>x.id==LS.lv),d=lvDone(lv);
    return `<div class=lrh><button class="b s" onclick="lsGo('home')">← Lộ trình</button></div><div class="card dsec lvh" style="border-left:6px solid ${lv.color}"><div class=lvi>${lv.icon}</div><div><b>${E(lv.n)} · ${E(lv.title)}</b><small class=mu>${E(lv.time||'')} · ${d}/${lv.lessons.length} bài</small></div></div><p class=mu>🎯 ${E(lv.goal)}</p>
    ${lv.lessons.map((l,i)=>`<button class="lsn ${r.done[l.id]?'dn':''}" onclick="lsGo('lesson','${lv.id}','${l.id}')"><span class=lsi>${r.done[l.id]?'✓':i+1}</span><div><b>${E(l.title)}</b><small class=mu>⏱ ${l.min} phút${r.quiz[l.id]!=null?' · quiz '+r.quiz[l.id]+'/'+l.quiz.length:''}</small></div><i>›</i></button>`).join('')}
    <h4>🛠 Bài thực hành tại quầy</h4>${(lv.practice||[]).map((p,i)=>`<label class=lpr><input type=checkbox ${r.pr[lv.id+i]?'checked':''} onchange="lsPr('${lv.id}${i}',this.checked)"><span>${E(p)}</span></label>`).join('')}
    <button class="b p" style="width:100%;margin-top:12px" onclick="lsGo('exam','${lv.id}')">📝 Làm bài kiểm tra cuối cấp${r.exam[lv.id]!=null?' (cao nhất '+r.exam[lv.id]+'/5)':''}</button>`}
  const tot=LV.reduce((s,l)=>s+l.lessons.length,0),dn=LV.reduce((s,l)=>s+lvDone(l),0),pc=Math.round(dn/tot*100);
  return `<div class="card dsec lhero"><div><b style="font-size:18px">🎓 Học pha chế</b><small class=mu>Từ người mới đến pha chế chuyên nghiệp · ${LV.length} cấp · ${tot} bài</small></div><div class=lbar><i style="width:${pc}%"></i></div><small>Tiến độ ${dn}/${tot} bài (${pc}%) · ${Object.keys(r.exam).filter(k=>r.exam[k]>=4).length}/${LV.length} cấp đạt</small></div>
  ${LV.map((lv,i)=>{const d=lvDone(lv),p=Math.round(d/lv.lessons.length*100);return `<button class=lvc onclick="lsGo('level','${lv.id}')" style="border-left:6px solid ${lv.color}"><span class=lvi>${lv.icon}</span><div class=lvt><b>${E(lv.n)} · ${E(lv.title)}</b><small class=mu>${E(lv.time||'')} · ${d}/${lv.lessons.length} bài${r.exam[lv.id]>=4?' · 🏆 Đạt':''}</small><div class=lbar><i style="width:${p}%"></i></div></div><i>›</i></button>`}).join('')}
  <button class="b" style="width:100%;margin:10px 0" onclick="lsRoad()">🗺 ${showRoad?'Ẩn':'Xem'} lộ trình 12 tuần</button>
  ${showRoad?LEARN.roadmap.map(w=>`<div class="card dsec"><b>${E(w.week)} · ${E(w.title)}</b><ul style="margin:6px 0 0 18px">${w.tasks.map(t=>`<li>${E(t)}</li>`).join('')}</ul></div>`).join(''):''}`};
window.lsGo=(v,lv,ls)=>{LS={v,lv:lv||null,ls:ls||null};window.scrollTo(0,0);const e=document.getElementById('v');if(e)e.scrollTop=0;go()};
window.lsRoad=()=>{showRoad=!showRoad;go()};
window.lsDone=(id,qk)=>{const r=LR();r.done[id]=1;if(qk){const L2=LEARN.levels.flatMap(l=>l.lessons).find(x=>x.id==id);if(L2&&answered(qk,L2.quiz))r.quiz[id]=score(qk,L2.quiz)}save();go()};
window.lsPr=(k,on)=>{LR().pr[k]=on?1:0;save()};
window.lsRetry=(k,lv)=>{Object.keys(QA).forEach(x=>{if(x.startsWith(k+':'))delete QA[x]});go()};
window.lsExamSave=(lv,sc)=>{const r=LR();if(r.exam[lv]==null||sc>r.exam[lv])r.exam[lv]=sc;save();lsGo('level',lv)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-qa]');if(!b||b.disabled)return;QA[b.dataset.qa]=+b.dataset.o;const y=window.scrollY;go();window.scrollTo(0,y)});
if(!N.some(n=>n[0]=='learn'))N.push(['learn','Học','🎓']);
go();
})();

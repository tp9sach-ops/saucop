/* SauCop — kho2.js (nạp sau kho.js): bộ chọn nguyên liệu dạng nút + tag, trình sửa bước, hướng dẫn từng bước có đếm ngược,
   thư viện 💡 Món gợi ý (menu-catalog.js + menu-drinks.js nạp khi mở), nhập tự động NL thô / chế biến / món / bước vào hệ thống.
   Bước công thức: chuỗi hoặc {t:'…',min:phút}. Số trong { } (vd {50 g}) tự nhân theo số mẻ / số ly, riêng {85 °C} thì không nhân. */
(function(){
const {ln,catOf,fq,fc,ul,nu,cv,dU,ru,eqn,UN}=K;
const nz=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/gi,'d').toLowerCase();
const sn=n=>String(+(+n).toFixed(3)).replace('.',',');
const BR=/(\{[^}]*\})/;
/* bước chuẩn bị ly: luôn gọi là "cốc pha chế" (sửa cả chữ cũ "ly sạch" trong dữ liệu / thư viện) */
const cupFix=t=>String(t).replace(/(Chuẩn bị (?:\{[^}]*\}\s*)?)ly sạch/g,'$1cốc pha chế sạch');
/* định dạng 1 bước: bôi đậm lượng trong { }, nhiệt độ; k = hệ số nhân */
function fmtStep(t,k){k=k||1;return cupFix(t).split(BR).map(p=>{
  if(p[0]=='{'&&p.slice(-1)=='}'){const m=/^\{\s*([\d.,]+)\s*([^}]*)\}$/.exec(p);if(!m)return E(p.slice(1,-1));let v=parseFloat(m[1].replace(',','.')),u=m[2].trim();if(isNaN(v))return E(p);
    if(!/^°/.test(u))v*=k;if(u=='g'&&v>=1000){v/=1000;u='kg'}else if(u=='ml'&&v>=1000){v/=1000;u='lít'}
    return '<b class=wq>'+(+v.toFixed(2)).toLocaleString('vi-VN')+(u?' '+E(u):'')+'</b>'}
  return E(p).replace(/(\d+(?:[.,]\d+)?\s?°C)/g,'<b class=wt>$1</b>')}).join('')}
const plain=t=>cupFix(t).replace(/\{\s*([^}]*)\}/g,'$1');
/* sửa chữ cũ trong các bước đã lưu (món + NL chế biến); trả 1 nếu có thay đổi */
function migCup(){let ch=0;const fx=s=>{if(typeof s=='string'){const n=cupFix(s);if(n!=s)ch=1;return n}if(s&&typeof s.t=='string'){const n=cupFix(s.t);if(n!=s.t){ch=1;return Object.assign({},s,{t:n})}}return s};
  [].concat(S.prods||[],S.mats||[]).forEach(x=>{if(Array.isArray(x.steps))x.steps=x.steps.map(fx)});return ch}

/* ================= BỘ CHỌN NGUYÊN LIỆU (nút + tag) ================= */
window.pickMat=function(list,cb,o){o=o||{};let q='',tg='';
  const tagOf=m=>m.kind=='prep'?'🧪 Chế biến':catOf(m),tags=[...new Set(list.map(tagOf))].sort((a,b)=>a.startsWith('🧪')?-1:b.startsWith('🧪')?1:a.localeCompare(b,'vi'));
  modal(`<h3>${E(o.title||'Chọn nguyên liệu')}</h3><input id=pq type=search class=pq placeholder="🔍 Tìm theo tên (gõ không dấu cũng được)…" autocomplete=off><div class=ptags id=pt></div><div class=pgrid id=pg></div><div class=row><button class=b onclick=cm()>Đóng</button></div>`);
  const md=M(),pt=md.querySelector('#pt'),pg=md.querySelector('#pg');
  const draw=()=>{pt.innerHTML=['',...tags].map(t=>`<button type=button class="ptg ${tg==t?'on':''}" data-t="${E(t)}">${t?E(t):'Tất cả'}</button>`).join('');
    const L=list.filter(m=>(!tg||tagOf(m)==tg)&&(!q||nz(m.name).includes(nz(q))));
    pg.innerHTML=L.map(m=>`<button type=button class="pb ${m.id==o.cur?'on':''} ${m.kind=='prep'?'pp':''}" data-id="${m.id}"><b>${E(m.name)}</b><small>${E(tagOf(m))}</small><small class=pc2>${fc(m.cost)}đ/${E(ul(m.unit))} · tồn ${fq(m.stock)}</small></button>`).join('')||'<div class=kempty>Không có nguyên liệu phù hợp.</div>'};
  md.querySelector('#pq').oninput=e=>{q=e.target.value;draw()};
  pt.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;tg=b.dataset.t;draw()};
  pg.onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;const m=list.find(x=>x.id==b.dataset.id);cm();m&&cb(m)};
  draw()};

/* ================= TRÌNH SỬA CÁC BƯỚC ================= */
window.stepsUI=function(box,init,mk){
  let A=(init||[]).map(s=>typeof s=='string'?{t:s,min:0}:{t:s.t,min:+s.min||0});
  const draw=()=>{box.innerHTML=`<div class=stl>${A.map((s,i)=>`<div class=ste data-i=${i}><span class=rn>${i+1}</span><input data-k=t value="${E(s.t)}" placeholder="VD: Cân {50 g} trà lài"><input data-k=min class=stm inputmode=decimal value="${s.min?sn(s.min):''}" placeholder="phút" title="Có số phút = bước có đếm ngược"><button type=button class=rx data-x=1 aria-label="Xóa">✕</button></div>`).join('')||'<p class=mu>Chưa có bước — thêm bước bên dưới hoặc để app tự tạo từ công thức.</p>'}</div>
    <div class=row><button type=button class="b s" data-a=add>＋ Thêm bước</button>${mk?'<button type=button class="b s" data-a=auto>✨ Tự tạo từ công thức</button>':''}</div>
    <small class=mu>Số trong { } như {50 g} sẽ tự nhân theo số mẻ. Điền số phút để bước đó hiện đồng hồ đếm ngược, hết giờ máy rung + báo.</small>`};
  box.oninput=e=>{const t=e.target,w=t.closest('.ste');if(!w)return;const s=A[+w.dataset.i];if(t.dataset.k=='t')s.t=t.value;else if(t.dataset.k=='min')s.min=Math.max(0,parseFloat(String(t.value).replace(',','.'))||0)};
  box.onclick=e=>{const t=e.target,w=t.closest('.ste');
    if(t.dataset.x&&w){A.splice(+w.dataset.i,1);draw()}
    else if(t.dataset.a=='add'){A.push({t:'',min:0});draw();const ii=box.querySelectorAll('.ste input[data-k=t]');ii[ii.length-1].focus()}
    else if(t.dataset.a=='auto'){if(A.some(s=>s.t.trim())&&!confirm('Thay các bước hiện có bằng bước tự tạo?'))return;A=mk().map(s=>typeof s=='string'?{t:s,min:0}:s);draw()}};
  draw();return{get:()=>A.filter(s=>s.t.trim()).map(s=>s.min>0?{t:s.t.trim(),min:s.min}:s.t.trim())}};

/* bước tự tạo từ công thức: rc = [{m,q,u}] */
window.autoSteps=function(rc,o){o=o||{};const out=[];if(o.cup)out.push('Chuẩn bị {1 cái} cốc pha chế sạch, không nứt.');
  (rc||[]).forEach(r=>{const x=mat(r.m);if(!x||!(r.q>0))return;const u=ru(r,x),un=nu(x.unit),verb=o.cup?(x.kind=='prep'||un=='ml'||un=='l'?'Rót':'Cho'):(un=='g'||un=='kg'?'Cân':un=='ml'||un=='l'?'Đong':'Lấy');
    out.push(`${verb} {${sn(cv(r.q,x.unit,u))} ${ul(u)}} ${x.name}.`)});
  if(o.cup)out.push('Hoàn thiện, đậy nắp, dán nhãn tên món và giờ làm, giao khách.');
  else{out.push(`Trộn / chế biến theo công thức đến khi thu được {${sn(o.y||0)} ${ul(o.unit||'')}} ${o.out||'thành phẩm'}.`);out.push('Đổ vào bình có nắp, dán nhãn ngày giờ, bảo quản đúng nhiệt độ.')}
  return out};

/* ================= HƯỚNG DẪN TỪNG BƯỚC (đếm ngược, rung, báo) ================= */
window.runSteps=function(o){
  const k=o.scale||1,A=(o.steps||[]).map(s=>typeof s=='string'?{t:s,min:0}:{t:s.t,min:+s.min||0}),n=A.length;if(!n){o.done&&o.done();return}
  const TM=A.map(s=>({full:s.min*60,left:s.min*60,run:false,end:0,done:false,started:false}));let i=0,iv,wl,AC;
  const ov=document.createElement('div');ov.className='ov wz';document.body.appendChild(ov);
  try{if(window.Notification&&Notification.permission=='default')Notification.requestPermission()}catch(e){}
  try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>wl=w).catch(()=>{})}catch(e){}
  const beep=()=>{try{if(!AC)return;AC.resume&&AC.resume();[0,.35,.7,1.05].forEach(d=>{const os=AC.createOscillator(),g=AC.createGain();os.frequency.value=d>.9?1175:880;os.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.0001,AC.currentTime+d);g.gain.exponentialRampToValueAtTime(.35,AC.currentTime+d+.03);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d+.28);os.start(AC.currentTime+d);os.stop(AC.currentTime+d+.3)})}catch(e){}};
  const alarm=j=>{try{navigator.vibrate&&navigator.vibrate([500,200,500,200,900])}catch(e){}beep();
    try{if(window.Notification&&Notification.permission=='granted')new Notification('⏰ Hết giờ — bước '+(j+1)+'/'+n,{body:plain(A[j].t),tag:'sc-timer'})}catch(e){}};
  const mmss=s=>{s=Math.max(0,Math.ceil(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
  const lf=j=>TM[j].run?Math.max(0,(TM[j].end-Date.now())/1000):TM[j].left;
  const start=j=>{const t=TM[j];if(t.done||t.run)return;t.started=true;t.run=true;t.end=Date.now()+t.left*1000};
  const tick=()=>{TM.forEach((t,j)=>{if(t.run&&Date.now()>=t.end){t.run=false;t.left=0;t.done=true;alarm(j);if(j==i)paint()}});const e=ov.querySelector('#wzt');if(e&&TM[i].full){e.textContent=mmss(lf(i));const b=ov.querySelector('.wzb i');if(b)b.style.width=(100-lf(i)/TM[i].full*100)+'%'}};
  const cleanup=()=>{clearInterval(iv);document.removeEventListener('visibilitychange',tick);try{wl&&wl.release()}catch(e){}ov.remove()};
  const paint=()=>{const s=A[i],t=TM[i];if(t.full&&!t.started)start(i);
    const timer=t.full?`<div class="wzt ${t.done?'end':''}" id=wzt>${mmss(lf(i))}</div><div class=wzb><i style="width:${100-lf(i)/t.full*100}%"></i></div>${t.done?'<div class=wzend>⏰ Hết giờ! Làm bước tiếp theo.</div>':`<div class=row><button class=b data-a=pause>${t.run?'⏸ Tạm dừng':'▶ Tiếp tục'}</button><button class=b data-a=plus>+1 phút</button><button class=b data-a=skip>⏭ Bỏ qua giờ</button></div>`}`:'';
    ov.innerHTML=`<div class="md wzm"><div class=wzh><b>${E(o.title||'Hướng dẫn')}</b><button class=wzx data-a=x aria-label="Thoát">✕</button></div>${o.sub?`<small class=mu>${E(o.sub)}</small>`:''}<div class=wzp><i style="width:${(i+1)/n*100}%"></i></div><div class=wzs>Bước ${i+1} / ${n}${t.full?` · ⏱ ${sn(s.min)} phút`:''}</div><div class=wzc>${fmtStep(s.t,k)}</div>${timer}<div class=wzl>${A.map((x,j)=>`<span class="${j==i?'on':j<i?'ok':''} ${TM[j].full?'tm':''}" data-j=${j}>${j+1}</span>`).join('')}</div><div class=row><button class=b data-a=prev ${i?'':'disabled'}>‹ Trước</button><button class="b p wzn" data-a=next>${i==n-1?E(o.doneTxt||'✅ Hoàn tất'):'Tiếp ›'}</button></div></div>`};
  ov.onclick=e=>{const a=e.target.closest('[data-a]');if(a){const v=a.dataset.a,t=TM[i];
    if(v=='x'){if(confirm('Thoát hướng dẫn? Dữ liệu kho sẽ chưa được cập nhật.'))cleanup()}
    else if(v=='prev'){if(i>0){i--;paint()}}
    else if(v=='next'){if(t.run&&!confirm('Chưa hết giờ ('+mmss(lf(i))+'). Qua bước tiếp? (đồng hồ vẫn chạy ngầm)'))return;if(i<n-1){i++;paint()}else{cleanup();o.done&&o.done()}}
    else if(v=='pause'){if(t.run){t.left=lf(i);t.run=false}else{t.run=true;t.end=Date.now()+t.left*1000}paint()}
    else if(v=='plus'){if(t.run)t.end+=60000;else t.left+=60;t.full+=60;t.done=false;if(!t.run&&!t.done){t.run=true;t.end=Date.now()+t.left*1000}paint()}
    else if(v=='skip'){t.run=false;t.left=0;t.done=true;paint()}
    return}
    const d=e.target.closest('[data-j]');if(d){i=+d.dataset.j;paint()}};
  iv=setInterval(tick,250);document.addEventListener('visibilitychange',tick);paint()};

window.runProd=function(id){const p=prod(id);if(!p)return;runSteps({title:'Pha: '+p.name,sub:'Công thức 1 ly · '+f(p.price)+'đ',steps:p.steps&&p.steps.length?p.steps:autoSteps(p.rc,{cup:true}),scale:1,doneTxt:'✅ Xong ly',done:()=>{}})};

/* ================= 💡 THƯ VIỆN MÓN GỢI Ý ================= */
let lq='',lc='',lt='',SEL=new Set();
const ld=src=>new Promise((ok,no)=>{if(document.querySelector('script[data-lib="'+src+'"]'))return ok();const s=document.createElement('script');s.src=src;s.dataset.lib=src;s.onload=ok;s.onerror=()=>no(new Error(src));document.head.appendChild(s)});
const need=async()=>{if(window.MENU&&MENU.drinks.length>=100)return;await ld('menu-catalog.js?v=1');await ld('menu-drinks.js?v=1')};
window.libOpen=async function(){try{await need()}catch(e){return alert('Không tải được dữ liệu món gợi ý (kiểm tra mạng): '+e.message)}
  K.fix();modal(`<div class=libh><h3>💡 Món gợi ý <small>(${MENU.drinks.length} món)</small></h3></div><input id=lqi type=search class=pq placeholder="🔍 Tìm món…" autocomplete=off value="${E(lq)}"><div class=ptags id=lcat></div><div class=ptags id=ltag></div><div id=llist></div>
  <div class="row libbar"><button class=b onclick=cm()>Đóng</button><button class=b id=lall>Chọn tất cả đang lọc</button><button class="b p" id=ladd>＋ Thêm 0 món</button></div><button type=button class="b s kadd" id=lcatl>⚙ Chỉ nạp NL thô & chế biến chuẩn (chưa thêm món)</button>`);
  const md=M(),g=s=>md.querySelector(s),own=d=>S.prods.find(p=>eqn(p.name)==eqn(d.n));
  const flt=()=>MENU.drinks.filter(d=>(!lc||d.cat==lc)&&(!lt||d.tags.includes(lt))&&(!lq||nz(d.n+' '+d.cat+' '+d.tags.join(' ')).includes(nz(lq))));
  const draw=()=>{g('#lcat').innerHTML=['',...MENU.cats.map(c=>c[0])].map(c=>`<button type=button class="ptg ${lc==c?'on':''}" data-c="${E(c)}">${c?E((MENU.cats.find(x=>x[0]==c)||[])[1]+' '+c):'Tất cả nhóm'}</button>`).join('');
    g('#ltag').innerHTML=['',...MENU.tags].map(t=>`<button type=button class="ptg tg ${lt==t?'on':''}" data-t="${E(t)}">${t?'#'+E(t):'Mọi tag'}</button>`).join('');
    const L=flt();g('#llist').innerHTML=L.map(d=>{const c=MENU.cost(d.rc),mg=Math.round((d.price-c)/d.price*100),has=own(d);
      return `<div class="lc ${SEL.has(d.id)?'sel':''}" data-id="${d.id}"><label class=lck onclick="event.stopPropagation()"><input type=checkbox data-ck="${d.id}" ${SEL.has(d.id)?'checked':''}></label><div class=lcb data-open="${d.id}"><b>${E(d.n)}${has?' <span class=lhas>✓ đã có</span>':''}</b><small>${E(d.cat)} · ${d.tags.map(t=>'#'+E(t)).join(' ')}</small></div><div class=lcs><b>${f(d.price)}đ</b><small>cost ${f(c)}đ · lãi ${mg}%</small></div></div>`}).join('')||'<div class=kempty>Không có món phù hợp.</div>';
    g('#ladd').textContent='＋ Thêm '+SEL.size+' món';g('#ladd').disabled=!SEL.size};
  g('#lqi').oninput=e=>{lq=e.target.value;draw()};
  g('#lcat').onclick=e=>{const b=e.target.closest('[data-c]');if(b){lc=b.dataset.c;draw()}};g('#ltag').onclick=e=>{const b=e.target.closest('[data-t]');if(b){lt=b.dataset.t;draw()}};
  g('#llist').onclick=e=>{const ck=e.target.closest('[data-ck]');if(ck){const id=ck.dataset.ck;ck.checked?SEL.add(id):SEL.delete(id);draw();return}const o=e.target.closest('[data-open]');if(o)libDet(o.dataset.open)};
  g('#lall').onclick=()=>{const L=flt(),all=L.every(d=>SEL.has(d.id));L.forEach(d=>all?SEL.delete(d.id):SEL.add(d.id));draw()};
  g('#ladd').onclick=()=>{if(!SEL.size)return;if(!confirm('Thêm '+SEL.size+' món vào hệ thống?\nApp tự tạo luôn nguyên liệu thô, nguyên liệu chế biến, công thức, các bước và giá bán. Món / nguyên liệu đã có sẽ được giữ nguyên.'))return;
    const r=importDrinks([...SEL].map(id=>MENU.drinks.find(d=>d.id==id)).filter(Boolean),false);SEL.clear();cm();done(r)};
  g('#lcatl').onclick=()=>{if(!confirm('Nạp toàn bộ '+Object.keys(MENU.raw).length+' nguyên liệu thô (Berino, Tam Mã, Hoàng Gia…) và '+Object.keys(MENU.prep).length+' công thức chế biến chuẩn vào kho (tồn = 0)?'))return;const r=importAll();cm();done(r)};
  draw()};

window.libShow=async function(id){try{await need()}catch(e){return alert('Không tải được dữ liệu món gợi ý: '+e.message)}K.fix();libDet(id)};
/* ---- tính toán & chi tiết 1 món ---- */
function flat(rc,mult,acc){rc.forEach(x=>{const r=MENU.raw[x[0]];if(r)acc[x[0]]=(acc[x[0]]||0)+x[1]*mult;else{const p=MENU.prep[x[0]];if(p)flat(p.rc,x[1]*mult/p.y,acc)}});return acc}
function preps(rc,acc){rc.forEach(x=>{const p=MENU.prep[x[0]];if(p&&!acc.includes(p.id)){acc.push(p.id);preps(p.rc,acc)}});return acc}
const nm=id=>(MENU.raw[id]||MENU.prep[id]||{n:id}).n,un=id=>(MENU.raw[id]||MENU.prep[id]||{}).unit||'';
const qf=(id,q)=>{const u=un(id);return u=='g'&&q>=1000?fq(q/1000,2)+' kg':u=='ml'&&q>=1000?fq(q/1000,2)+' lít':fq(q,2)+' '+u};
const stepsH=(a,k)=>`<ol class=lst>${a.map(s=>{const t=typeof s=='string'?s:s.t,m=typeof s=='string'?0:s.min;return `<li>${fmtStep(t,k||1)}${m?` <span class=ltm>⏱ ${sn(m)} phút</span>`:''}</li>`}).join('')}</ol>`;
window.libDet=function(id){const d=MENU.drinks.find(x=>x.id==id);if(!d)return;const c=MENU.cost(d.rc),pr=d.price,mg=pr-c,fl=flat(d.rc,1,{}),pp=preps(d.rc,[]),has=S.prods.find(p=>eqn(p.name)==eqn(d.n));
  const ms=[2.5,3,3.5,4].map(m=>Math.round(c*m/1000)*1000);
  modal(`<div class=ldh style="background:linear-gradient(135deg,${d.col},${d.fr})"><h2>${E(d.n)}</h2><small>${E(d.cat)} · ${E(d.size)}${d.hot?' · 🔥 nóng':''}</small><div>${d.tags.map(t=>`<span class=ldt>#${E(t)}</span>`).join('')}</div></div>
  <div class="card ksum">${ln('Giá cost / ly (gồm bao bì)',f(c)+'đ')}${ln('Giá bán gợi ý',f(pr)+'đ','gr')}${ln('Lợi nhuận / ly',f(mg)+'đ ('+Math.round(mg/pr*100)+'%)','gr')}${ln('Giá bán = cost × 2,5 · 3 · 3,5 · 4',ms.map(f).join(' · ')+'đ')}</div>
  <b class=stp>⭐ Lý do nên chọn</b><p class=ldw>${E(d.why)}${d.note?'<br><small class=mu>'+E(d.note)+'</small>':''}</p>
  <b class=stp>🌿 Nguyên liệu thô cần mua (nhãn hiệu · quy cách · giá tham khảo)</b>
  <table class=rct><tr><th>Nguyên liệu</th><th class=r>Cho 1 ly</th><th class=r>Cost</th></tr>${Object.keys(fl).map(k=>{const r=MENU.raw[k];return `<tr><td><b>${E(r.n)}</b><br><small class=mu>${E(r.brand)} · ${fq(r.ps)} ${E(r.unit)}/${E(r.pk)} · ${f(r.price)}đ</small></td><td class=r>${qf(k,fl[k])}</td><td class=r>${fc(fl[k]*r.price/r.ps)}đ</td></tr>`}).join('')}</table>
  ${pp.length?`<b class=stp>🧪 Nguyên liệu chế biến cần có</b>${pp.map(k=>{const p=MENU.prep[k];return `<div class=lpc><b>${E(p.n)}</b><small class=mu> · 1 mẻ ≈ ${fq(p.y)} ${E(p.unit)} · cost ${fc(MENU.unitCost(k))}đ/${E(p.unit)}</small><div class=lpr>${p.rc.map(x=>E(nm(x[0]))+' '+qf(x[0],x[1])).join(' + ')}</div>${stepsH(p.steps,1)}${p.note?'<small class=mu>'+E(p.note)+'</small>':''}</div>`}).join('')}`:''}
  <b class=stp>🍹 Công thức pha 1 ly</b><table class=rct><tr><th>Thành phần</th><th class=r>Định lượng</th><th class=r>Cost</th></tr>${d.rc.map(x=>`<tr><td>${MENU.prep[x[0]]?'🧪':'🌿'} ${E(nm(x[0]))}</td><td class=r>${qf(x[0],x[1])}</td><td class=r>${fc(MENU.unitCost(x[0])*x[1])}đ</td></tr>`).join('')}</table>
  <b class=stp>📋 Các bước pha (thời gian · nhiệt độ · khối lượng)</b>${stepsH(d.steps,1)}
  <div class=row><button class=b onclick=cm()>‹ Quay lại</button><button class="b p" id=ladd1>${has?'🔄 Cập nhật món này':'✅ Cập nhật thêm món'}</button></div>`);
  M().querySelector('#ladd1').onclick=()=>{if(has&&!confirm('Món "'+d.n+'" đã có trong menu. Cập nhật công thức, các bước và giá bán theo gợi ý?'))return;const r=importDrinks([d],true);cm();SEL.delete(d.id);done(r)}};

/* ================= NHẬP TỰ ĐỘNG VÀO HỆ THỐNG ================= */
function importCtx(){const map={},R={raw:0,prep:0,add:0,upd:0,skip:0};
  const find=(n,al,prep)=>{const ns=[n].concat(al||[]).map(eqn);return S.mats.find(m=>(!!(m.kind=='prep')==prep)&&ns.includes(eqn(m.name)))};
  const any=id=>{if(map[id])return map[id];let x;const r=MENU.raw[id];
    if(r){x=find(r.n,r.al,false);if(!x){x={id:uid(),name:r.n,cat:r.cat,kind:'raw',unit:r.unit,stock:0,cost:r.price/r.ps,min:0,y:0,rc:[],img:'',pk:r.pk,ps:r.ps,brand:r.brand};S.mats.push(x);R.raw++}}
    else{const p=MENU.prep[id];if(!p)return null;x=find(p.n,p.al,true);
      if(!x){const rc=p.rc.map(t=>{const m=any(t[0]);return m?{m:m.id,q:cv(t[1],un(t[0]),m.unit),u:dU(m)}:null}).filter(Boolean);
        x={id:uid(),name:p.n,cat:p.cat,kind:'prep',unit:p.unit,stock:0,cost:rc.reduce((s,r)=>s+r.q*mat(r.m).cost,0)/p.y,min:0,y:p.y,rc,steps:JSON.parse(JSON.stringify(p.steps)),img:''};S.mats.push(x);R.prep++}
      else if(!(x.steps&&x.steps.length))x.steps=JSON.parse(JSON.stringify(p.steps))}
    map[id]=x;return x};
  return{any,R}}
function importDrinks(L,overwrite){const {any,R}=importCtx();K.fix();
  L.forEach(d=>{const rc=d.rc.map(t=>{const m=any(t[0]);return m?{m:m.id,q:cv(t[1],un(t[0]),m.unit),u:dU(m)}:null}).filter(Boolean),steps=JSON.parse(JSON.stringify(d.steps)),ex=S.prods.find(p=>eqn(p.name)==eqn(d.n));
    if(ex){if(overwrite){Object.assign(ex,{rc,steps,price:d.price});R.upd++}else if(!(ex.rc&&ex.rc.length)){Object.assign(ex,{rc,steps});R.upd++}else R.skip++}
    else{S.prods.push({id:uid(),name:d.n,price:d.price,cat:d.cat,col:d.col,fr:d.fr,rc,steps,img:''});R.add++}});
  migCup();K.refreshPrep();save();return R}
function importAll(){const {any,R}=importCtx();K.fix();Object.keys(MENU.raw).forEach(any);Object.keys(MENU.prep).forEach(any);migCup();K.refreshPrep();save();return R}
function done(R){go();alert('✅ Đã cập nhật hệ thống\n'+(R.add?'• Thêm '+R.add+' món mới\n':'')+(R.upd?'• Cập nhật '+R.upd+' món\n':'')+(R.skip?'• '+R.skip+' món đã có — giữ nguyên\n':'')+'• Tạo mới '+R.raw+' NL thô, '+R.prep+' NL chế biến (cái đã có thì giữ nguyên, giá & tồn của bạn không bị đổi)\n\nGiá nguyên liệu là giá tham khảo — vào Kho › NL thô để sửa giá thật / nhập hàng.')}
/* mở app: sửa chữ cũ trong các bước đã lưu */
try{if(migCup())save()}catch(e){}
})();

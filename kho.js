/* SauCop — KHO & CÔNG THỨC (kho.js · nạp sau app.js, theme.js, cupfix.js)
   Tab Kho chia 4 bước bấm:
     ① NL thô            : thêm nguyên liệu thô (đơn vị g/kg/ml/lít/cái…, giá mua → giá cost/đơn vị), nhập hàng
     ② Công thức chế biến: chọn NL thô + khối lượng → chọn NL chế biến đầu ra, ra bao nhiêu g/lít → tổng cost.
                           Lưu 1 lần; lần sau chỉ bấm "Chế biến" + số mẻ là tự trừ NL thô, cộng NL chế biến.
     ③ Công thức pha chế : chọn món (menu bán) → thêm NL chế biến hoặc NL thô + số lượng → tự tính cost/ly, lãi.
     ④ Kiểm kho          : nhập tồn thực tế NL thô + NL chế biến → hao hụt, chi phí hao hụt, % (so với lượng dùng theo bán),
                           lưu lịch sử ngày/giờ; tồn kho cập nhật theo thực tế, hao hụt vào báo cáo.
   ⑤ Tổng tồn: giá vốn NL thô/chế biến, hao hụt, SP dự kiến. Thống kê (cuối tab Báo cáo): bán chạy, lợi nhuận, giá vốn, hao hụt, chi phí phát sinh.
   Tab Món: giá cost, lãi, số ly dự kiến theo NL chế biến và theo NL thô.
   Mọi ô số trong app: tự phân cách nghìn bằng dấu chấm, thập phân bằng dấu phẩy (gõ "." cũng thành ",").
   Bill: mỗi món có hình ly 3D, chạm để xem hình + tên + công thức pha chế.
   Dữ liệu mới: S.preps (lịch sử chế biến), S.checks (lịch sử kiểm kho); dòng công thức {m,q,u}: q theo đơn vị gốc của NL, u = đơn vị hiển thị. */
(function(){
/* ---------- dữ liệu ---------- */
const LEG=/^\s*(?:([^\d\s]+)\s+)?(\d+(?:[.,]\d+)?)\s*(kg|g|ml|lít|lit|l)\s*$/i;let MIG=0;
/* đơn vị cũ kiểu "500g" (1 đơn vị = 500 g) → đổi về g/ml + quy cách đóng gói; quy đổi tồn, giá, công thức, đơn, lịch sử */
function legacy(m){const t=LEG.exec(String(m.unit||''));if(!t)return;let k=+t[2].replace(',','.'),b=t[3].toLowerCase();if(!(k>0))return;
  if(b=='kg'){k*=1000;b='g'}else if(b!='g'&&b!='ml'){k*=1000;b='ml'}
  const id=m.id,w=(t[1]||'').toLowerCase();
  m.stock*=k;m.min*=k;m.cost/=k;if(m.kind=='prep')m.y*=k;
  if(m.pk&&m.ps>0)m.ps*=k;else{m.pk=['bịch','chai','hộp','túi','gói','lon','thùng','hũ'].includes(w)?w:'bịch';m.ps=k}
  [...S.prods,...S.mats].forEach(x=>(x.rc||[]).forEach(r=>{if(r.m==id){r.q*=k;delete r.u}}));
  S.orders.forEach(od=>(od.items||[]).forEach(i=>(i.rc||[]).forEach(r=>{if(r[0]==id){r[1]*=k;r[2]=b}})));
  S.buys.forEach(x=>{if(x.m==id)x.q*=k});S.waste.forEach(x=>{if(x.m==id)x.q*=k});
  S.preps.forEach(x=>{if(x.m==id)x.out*=k;(x.use||[]).forEach(r=>{if(r[0]==id)r[1]*=k})});
  S.checks.forEach(c=>(c.rows||[]).forEach(r=>{if(r.m==id){['sys','act','used','diff'].forEach(z=>r[z]=(+r[z]||0)*k);r.u=b}}));
  m.unit=b;MIG=1}
function fix(){['mats','prods','orders','buys','exps','waste','preps','checks'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});
  S.mats.forEach(m=>{m.rc=m.rc||[];if(!(m.y>0))m.y=1;m.stock=+m.stock||0;m.cost=+m.cost||0;m.min=+m.min||0});S.prods.forEach(p=>p.rc=p.rc||[]);S.mats.forEach(legacy);if(MIG){MIG=0;try{save()}catch(e){}}}
fix();
/* ---------- định dạng ---------- */
const fq=(n,d=3)=>(+n||0).toLocaleString('vi-VN',{maximumFractionDigits:d});
const fc=n=>{n=+n||0;return Math.abs(n)<100?fq(n,2):f(n)};
const DT=t=>{const d=new Date(t),z=n=>String(n).padStart(2,'0');return z(d.getDate())+'/'+z(d.getMonth()+1)+'/'+d.getFullYear()+' '+z(d.getHours())+':'+z(d.getMinutes())+':'+z(d.getSeconds())};
const eqn=s=>String(s||'').trim().toLowerCase();
const ln=(a,b,c='')=>`<div class="row sp kl"><span>${a}</span><b class="${c}">${b}</b></div>`;
/* ---------- đơn vị ---------- */
const UN={g:['m',1],kg:['m',1000],ml:['v',1],l:['v',1000]};
const nu=u=>{u=String(u||'').trim().toLowerCase();return u=='lít'||u=='lit'||u=='liter'?'l':u};
const uList=u=>{const k=UN[nu(u)];return k?Object.keys(UN).filter(x=>UN[x][0]==k[0]):[u||'đv']};
const cv=(q,a,b)=>{const A=UN[nu(a)],B=UN[nu(b)];return A&&B&&A[0]==B[0]?q*A[1]/B[1]:q};
const ul=u=>nu(u)=='l'?'lít':(u||'');
const dU=m=>{const u=nu(m.unit);return u=='kg'?'g':u=='l'?'ml':u||m.unit};
const ru=(r,m)=>r.u&&uList(m.unit).includes(nu(r.u))?nu(r.u):nu(m.unit)||m.unit;
const per=m=>{const u=nu(m.unit);let s=fc(m.cost)+'đ/'+ul(m.unit);if(u=='g')s+=' · '+f(m.cost*1000)+'đ/kg';if(u=='ml')s+=' · '+f(m.cost*1000)+'đ/lít';return s};
/* đổi đơn vị gốc của 1 NL: quy đổi tồn, giá cost, tối thiểu và mọi công thức/đơn/lịch sử đang tham chiếu */
function reUnit(m,U){const o=m.unit,A=UN[nu(o)],B=UN[nu(U)];
  if(A&&B&&A[0]==B[0]&&nu(o)!=nu(U)){const k=B[1]/A[1];/* 1 U = k o */
    m.stock/=k;m.cost*=k;m.min/=k;if(m.ps)m.ps/=k;
    [...S.prods,...S.mats].forEach(x=>(x.rc||[]).forEach(r=>{if(r.m==m.id)r.q/=k}));
    S.orders.forEach(o=>o.items.forEach(i=>(i.rc||[]).forEach(r=>{if(r[0]==m.id)r[1]/=k})));
    S.buys.forEach(b=>{if(b.m==m.id)b.q/=k});S.waste.forEach(w=>{if(w.m==m.id)w.q/=k});
    S.preps.forEach(p=>{if(p.m==m.id)p.out/=k;(p.use||[]).forEach(r=>{if(r[0]==m.id)r[1]/=k})})}
  m.unit=U}
const refreshPrep=()=>S.mats.forEach(m=>{if(m.kind=='prep'&&m.rc.length&&m.y>0&&m.stock<=0)m.cost=sum(m.rc,r=>r.q*(mat(r.m)?.cost||0))/m.y});

/* ---------- Ô NHẬP SỐ có phân cách (1.234.567,5) — áp dụng tự động cho mọi input[type=number] ---------- */
const NG=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
const raw=s=>String(s??'').replace(/\./g,'').replace(',','.').replace(/[^0-9.\-]/g,'');
const dsp=s=>{s=String(s??'').trim();if(s==='')return'';const neg=s[0]=='-';s=s.replace(/[^0-9.]/g,'');const i=s.indexOf('.');let a=i<0?s:s.slice(0,i),b=i<0?null:s.slice(i+1).replace(/\./g,'');
  a=a.replace(/^0+(?=\d)/,'');let r=a.replace(/\B(?=(\d{3})+(?!\d))/g,'.');if(b!==null)r=(r||'0')+','+b;return(neg?'-':'')+r};
const sig=c=>/[0-9,\-]/.test(c);
function nf(el){if(el.dataset.nf)return;el.dataset.nf=1;const im=el.getAttribute('inputmode');
  el.type='text';el.setAttribute('inputmode',im=='numeric'?'numeric':'decimal');el.autocomplete='off';el.classList.add('nf');
  Object.defineProperty(el,'value',{configurable:true,get(){return raw(NG.get.call(el))},set(v){NG.set.call(el,dsp(v))}});
  NG.set.call(el,dsp(NG.get.call(el)));
  el.addEventListener('input',e=>{let v=NG.get.call(el),p=el.selectionStart==null?v.length:el.selectionStart;
    if(e.data=='.'&&v[p-1]=='.')v=v.slice(0,p-1)+','+v.slice(p);/* gõ dấu chấm = dấu thập phân */
    let n=0;for(let i=0;i<Math.min(p,v.length);i++)if(sig(v[i]))n++;
    const out=dsp(raw(v));NG.set.call(el,out);
    let c=0,k=0;while(k<out.length&&c<n){if(sig(out[k]))c++;k++}
    try{el.setSelectionRange(k,k)}catch(x){}});
  el.addEventListener('focus',()=>setTimeout(()=>{try{if(NG.get.call(el)&&+el.value===0)el.select()}catch(x){}},0))}
const scan=r=>{if(r.matches&&r.matches('input[type=number]'))nf(r);r.querySelectorAll&&r.querySelectorAll('input[type=number]').forEach(nf)};
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType==1)scan(n)}))).observe(document.body,{childList:true,subtree:true});
scan(document.body);

/* ---------- số ly dự kiến ---------- */
function canP(p){let n=Infinity,lim=null;(p.rc||[]).forEach(r=>{const m=mat(r.m);if(!m||!(r.q>0))return;const k=Math.floor(Math.max(0,m.stock)/r.q+1e-9);if(k<n){n=k;lim=m}});return n==Infinity?null:{n,lim}}
function need(p){const o={};(p.rc||[]).forEach(r=>{const m=mat(r.m);if(!m||!(r.q>0))return;
  if(m.kind=='prep'&&m.rc.length&&m.y>0)m.rc.forEach(x=>{if(mat(x.m))o[x.m]=(o[x.m]||0)+r.q/m.y*x.q});else o[m.id]=(o[m.id]||0)+r.q});return o}
function canR(p){const o=need(p);let n=Infinity,lim=null;Object.keys(o).forEach(id=>{const m=mat(id);if(!m||!(o[id]>0))return;const k=Math.floor(Math.max(0,m.stock)/o[id]+1e-9);if(k<n){n=k;lim=m}});return n==Infinity?null:{n,lim}}

/* ---------- bảng công thức (đọc) ---------- */
const rcTable=(rc,k,wc)=>rc.length?`<table class=rct><tr><th>Nguyên liệu</th><th class=r>Định lượng</th>${wc?'<th class=r>Cost</th>':''}</tr>${rc.map(r=>{const m=mat(r[0]);
  if(!m)return `<tr><td class=mu>(NL đã xóa)</td><td class=r>${fq(r[1]*k)}</td>${wc?'<td></td>':''}</tr>`;const u=ru({u:r[2]},m);
  return `<tr><td>${m.kind=='prep'?'🧪':'🌿'} ${E(m.name)}</td><td class=r><b>${fq(cv(r[1]*k,m.unit,u))}</b> ${E(ul(u))}</td>${wc?`<td class=r>${fc(r[1]*k*m.cost)}đ</td>`:''}</tr>`}).join('')}</table>`:'<p class=mu>Chưa có công thức pha chế.</p>';
const big3=p=>p.img?`<img class=bvi src="${p.img}" alt="">`:`<canvas class="c3 bvc" width=320 height=320 data-c="${p.col||'#c99a62'}" data-f="${p.fr||'#d62828'}" data-o="0"></canvas>`;
const rcTxt=m=>m.rc.map(r=>{const x=mat(r.m);if(!x)return'';const u=ru(r,x);return E(x.name)+' '+fq(cv(r.q,x.unit,u))+ul(u)}).filter(Boolean).join(' + ');

/* ---------- trình nhập dòng nguyên liệu: chọn bằng nút có tag (không dùng danh sách sổ xuống) ---------- */
function rowsUI(box,R,opt,upd){
  const rc=r=>{const m=mat(r.m);return m?'= '+fc(r.q*m.cost)+'đ':''};
  const one=(r,i)=>{const m=mat(r.m)||{unit:'',cost:0,name:'?'};if(!r.u||!uList(m.unit).includes(nu(r.u)))r.u=dU(m);const dq=+cv(r.q,m.unit,r.u).toFixed(4);
    return `<div class=rw data-i=${i}><div class=rh><span class=rn>${i+1}</span><b class=rnm>${m.kind=='prep'?'🧪':'🌿'} ${E(m.name||'?')}</b><button type=button class=rx data-x=1 aria-label="Xóa">✕</button></div><div class=rq><input type=number data-k=q value="${dq||''}" placeholder="Số lượng"><div class=us>${uList(m.unit).map(x=>`<button type=button data-u="${x}" class="${x==nu(r.u)?'on':''}">${E(ul(x))}</button>`).join('')}</div></div><small class=rc>${rc(r)}</small></div>`};
  const draw=()=>{box.innerHTML=R.length?R.map(one).join(''):'<p class=mu>Chưa có nguyên liệu — bấm nút <b>＋ Chọn nguyên liệu</b> bên dưới.</p>';upd()};
  box.oninput=e=>{const t=e.target,w=t.closest('.rw');if(!w||t.dataset.k!='q')return;const r=R[+w.dataset.i],m=mat(r.m);r.q=cv(+t.value||0,r.u,m?m.unit:r.u);w.querySelector('.rc').textContent=rc(r);upd()};
  box.onclick=e=>{const t=e.target,w=t.closest('.rw');if(!w)return;const i=+w.dataset.i,r=R[i];
    if(t.dataset.x){R.splice(i,1);draw()}
    else if(t.dataset.u){const m=mat(r.m);if(m){const dq=cv(r.q,m.unit,r.u);r.u=t.dataset.u;r.q=cv(dq,r.u,m.unit)}draw()}};
  draw.add=()=>{const sel=new Set(R.map(r=>r.m));
    pickUI({title:opt.title||'Chọn nguyên liệu',groups:opt.groups(),multi:true,sel,
      onChange:(id,on)=>{if(on)R.push({m:id,q:0});else{const k=R.findIndex(r=>r.m==id);if(k>=0)R.splice(k,1)}},
      onDone:()=>{draw();const e=[...box.querySelectorAll('.rw input')].find(x=>!x.value);if(e)setTimeout(()=>e.focus(),60)}})};
  return draw}
const matItem=m=>({id:m.id,name:m.name,tag:catOf(m),icon:m.img?`<img src="${m.img}" alt="">`:(m.kind=='prep'?'🧪':'🌿'),sub:'Tồn '+fq(m.stock)+' '+ul(m.unit)});
/* bộ chọn dạng nút: tìm kiếm + tag + (tab nhóm); multi = chọn nhiều, ngược lại chạm là chọn luôn */
function pickUI(o){let q='',c='',gi=0;const sel=o.sel||new Set(),items=()=>o.groups[gi].items;
  const chips=()=>['',...cats(items().map(x=>x.tag))].map(t=>`<button type=button class="${c==t?'on':''}" data-c="${E(t)}">${t?E(t):'Tất cả'}</button>`).join('');
  const grid=()=>{const L=items().filter(x=>(!c||x.tag==c)&&(!q||nz(x.name).includes(nz(q))));
    return L.length?`<div class=mbg>${L.map(x=>`<button type=button class="mb ${sel.has(x.id)?'on':''}" data-id="${E(x.id)}"><span class=mbi>${x.icon||'🌿'}</span><b>${E(x.name)}</b><small>${E(x.sub||'')}</small><i>✓</i></button>`).join('')}</div>`:'<p class=mu>Không tìm thấy.</p>'};
  modal(`<h3>${o.title}</h3>${o.groups.length>1?`<div class=tabs id=pgt>${o.groups.map((x,i)=>`<button type=button class="b s ${i==gi?'on':''}" data-g="${i}">${x.label}</button>`).join('')}</div>`:''}<input id=pq type=search placeholder="🔍 Tìm theo tên…" autocomplete=off><div class=kchips id=pch>${chips()}</div><div id=pbd>${grid()}</div><div class=row><button type=button class="b ${o.multi?'p':''}" id=pdn></button></div>`);
  const md=M(),btn=md.querySelector('#pdn'),lab=()=>{btn.textContent=o.multi?`✔ Xong (đã chọn ${sel.size})`:'Đóng'};lab();
  const fin=()=>{cm();if(o.onDone)o.onDone()};
  md.querySelector('#pq').oninput=e=>{q=e.target.value;md.querySelector('#pbd').innerHTML=grid()};
  md.querySelector('#pch').onclick=e=>{const t=e.target.closest('button');if(!t)return;c=t.dataset.c;md.querySelector('#pch').innerHTML=chips();md.querySelector('#pbd').innerHTML=grid()};
  const gt=md.querySelector('#pgt');if(gt)gt.onclick=e=>{const t=e.target.closest('button');if(!t)return;gi=+t.dataset.g;c='';gt.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.g==gi));md.querySelector('#pch').innerHTML=chips();md.querySelector('#pbd').innerHTML=grid()};
  md.querySelector('#pbd').onclick=e=>{const t=e.target.closest('.mb');if(!t)return;const id=t.dataset.id;
    if(!o.multi){cm();o.onChange(id,true);if(o.onDone)o.onDone();return}
    const on=!sel.has(id);on?sel.add(id):sel.delete(id);t.classList.toggle('on',on);o.onChange(id,on);lab()};
  btn.onclick=fin}
/* ---------- trình nhập các bước thực hiện (có hẹn giờ) ---------- */
const stNorm=x=>((x&&x.steps)||[]).map(s=>typeof s=='string'?{t:s}:{...s});
const stClean=ST=>ST.filter(s=>String(s.t||'').trim()).map(s=>+s.min>0?{t:s.t.trim(),min:+s.min}:{t:s.t.trim()});
function stepsUI(box,ST,rows){
  const Q=[['⚖ Cân','Cân '],['🔥 Đun sôi','Đun sôi '],['🌡 Đo nhiệt độ','Đo nhiệt độ, chờ nước còn khoảng 85 °C'],['⏳ Ủ / Ngâm','Ủ / ngâm, đậy nắp kín',8],['🥄 Khuấy','Khuấy đều '],['🧊 Sốc nhiệt','Sốc nhiệt: cho {500 g} nước đá, khuấy cho tan'],['🫗 Rót / Đổ','Rót '],['✏ Khác','']];
  const draw=()=>{box.innerHTML=(ST.length?ST.map((s,i)=>`<div class=sd data-i=${i}><span class=rn>${i+1}</span><div class=sdb><input data-k=t value="${E(s.t)}" placeholder="VD: Cân {50 g} trà lài"><label class=sdm>⏱ Hẹn giờ <input type=number data-k=min value="${s.min||''}" placeholder="0"> phút</label></div><div class=sa><button type=button data-a=up>↑</button><button type=button data-a=dn>↓</button><button type=button data-a=x>✕</button></div></div>`).join(''):'<p class=mu>Chưa có bước nào — chọn nút gợi ý bên dưới hoặc bấm ✨ tạo từ nguyên liệu.</p>')+
    `<div class=kchips>${Q.map((x,i)=>`<button type=button data-q=${i}>${x[0]}</button>`).join('')}<button type=button data-q=auto>✨ Tạo từ nguyên liệu</button></div><p class=mu style="font-size:12.5px">Số trong <b>{…}</b> (VD {50 g}) tự nhân theo số mẻ. Có hẹn giờ thì màn hình đếm ngược, hết giờ sẽ rung và báo.</p>`};
  box.oninput=e=>{const t=e.target,w=t.closest('.sd');if(!w)return;const s=ST[+w.dataset.i];if(t.dataset.k=='t')s.t=t.value;else if(t.dataset.k=='min')s.min=+t.value||0};
  box.onclick=e=>{const t=e.target.closest('button');if(!t)return;const w=t.closest('.sd');
    if(w){const i=+w.dataset.i,a=t.dataset.a;if(a=='x')ST.splice(i,1);else if(a=='up'&&i>0)[ST[i-1],ST[i]]=[ST[i],ST[i-1]];else if(a=='dn'&&i<ST.length-1)[ST[i+1],ST[i]]=[ST[i],ST[i+1]];draw();return}
    const k=t.dataset.q;if(k=='auto'){const R=rows().filter(r=>r.q>0&&mat(r.m));if(!R.length)return alert('Chọn nguyên liệu và nhập số lượng trước.');
      R.forEach(r=>{const m=mat(r.m),u=ru(r,m);ST.push({t:'Cân {'+fq(cv(r.q,m.unit,u))+' '+ul(u)+'} '+m.name+'.'})});ST.push({t:'Khuấy đều, nếm thử và kiểm tra lại trước khi hoàn tất.'});draw();return}
    if(k!=null&&Q[k]){ST.push(Q[k][2]?{t:Q[k][1],min:Q[k][2]}:{t:Q[k][1]});draw();const ins=box.querySelectorAll('.sd input[data-k=t]');const l=ins[ins.length-1];if(l)l.focus()}};
  draw();return draw}

/* ---------- tìm kiếm + phân loại ---------- */
const nz=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
const GU=[[/cà phê|cafe|coffee|phin|espresso/,'Cà phê'],[/(^|\s)trà|matcha|olong|oolong/,'Trà'],[/sữa|(^|\s)kem|whipping|cream/,'Sữa & kem'],[/đường|siro|syrup|mật ong|sốt|sauce/,'Đường & siro'],[/(^|\s)(dâu|đào|cam|chanh|vải|xoài|chuối|ổi|dưa|nho|táo)|trân châu|thạch|topping|trái cây/,'Trái cây & topping'],[/(^|\s)(ly|nắp|giấy|ống|bọc|túi|hộp|khay|muỗng|thìa)/,'Bao bì'],[/(^|\s)(nước|đá)/,'Nước & đá']];
const CATS=['Cà phê','Trà','Sữa & kem','Đường & siro','Trái cây & topping','Bao bì','Nước & đá','Khác'];
const catOf=m=>m.cat||(GU.find(g=>g[0].test(String(m.name||'').toLowerCase()))||[0,'Khác'])[1];
let kq='',kc='';
const hit=(n,c)=>(!kc||c==kc)&&(!kq||nz(n).includes(nz(kq)));
const cats=a=>[...new Set(a)].sort((x,y)=>x.localeCompare(y,'vi'));
const bar=cs=>`<div class=kbar><input id=ksq type=search placeholder="🔍 Tìm theo tên…" value="${E(kq)}" oninput="kSearch(this.value)" autocomplete=off><div class=kchips>${['',...cs].map(c=>`<button type=button class="${kc==c?'on':''}" data-c="${E(c)}" onclick="kCat(this.dataset.c)">${c?E(c):'Tất cả'}</button>`).join('')}</div></div>`;
const catIn=(id,v)=>`<label>Phân loại<input id=${id} value="${E(v||'')}" placeholder="VD: Cà phê, Trà, Sữa, Bao bì…" list=ccl></label><datalist id=ccl>${cats([...CATS,...S.mats.map(x=>x.cat).filter(Boolean)]).map(c=>`<option value="${E(c)}">`).join('')}</datalist>`;

/* ================= TAB KHO: 4 BƯỚC ================= */
let ks='raw';
window.setKs=k=>{if(k!=ks){kq='';kc=''}ks=k;tab='stk';open=false;go()};
window.kSearch=v=>{kq=v;const b=document.getElementById('klst');if(b)b.innerHTML=({raw:rawList,prep:prepList,mix:mixList,sum:sumLists}[ks]||rawList)()};
window.kCat=c=>{kc=c;go()};
const STEPS=[['raw','1','NL thô','🌿'],['prep','2','Chế biến','🧪'],['mix','3','Pha chế','🍹'],['chk','4','Kiểm kho','📋'],['sum','5','Tổng tồn','📦']];
V.stk=function(){fix();refreshPrep();
  return `<div class=kst>${STEPS.map(s=>`<button class="${ks==s[0]?'on':''}" onclick="setKs('${s[0]}')"><em>${s[1]}</em><span>${s[3]}</span>${s[2]}</button>`).join('')}</div>`+({raw:vRaw,prep:vPrep,mix:vMix,chk:vChk,sum:vSum}[ks]||vRaw)()};
const nxt=(k,t)=>`<button class="b knx" onclick="setKs('${k}')">${t} ›</button>`;

/* ----- ① NL THÔ: bảng SL (bịch/chai/hộp/túi…), tổng lượng (g/kg/ml/lít), giá / đơn vị ----- */
const PK=['bịch','chai','hộp','túi','gói','lon','thùng','hũ'];
const hasPk=m=>!!(m.pk&&m.ps>0);
const slTxt=m=>hasPk(m)?`<b>${fq(m.stock/m.ps,2)}</b> ${E(m.pk)}<small>1 ${E(m.pk)} = ${fq(m.ps)} ${E(ul(m.unit))}</small>`:(UN[nu(m.unit)]?`<span class=mu>—</span><small>chưa đặt quy cách</small>`:`<b>${fq(m.stock)}</b> ${E(ul(m.unit))}`);
const totTxt=m=>{const u=nu(m.unit),s=m.stock;
  if(u=='g')return `<b>${fq(s)}</b> g`+(Math.abs(s)>=1000?`<small>≈ ${fq(s/1000,2)} kg</small>`:'');
  if(u=='ml')return `<b>${fq(s)}</b> ml`+(Math.abs(s)>=1000?`<small>≈ ${fq(s/1000,2)} lít</small>`:'');
  if(u=='kg')return `<b>${fq(s,3)}</b> kg<small>= ${fq(s*1000)} g</small>`;
  if(u=='l')return `<b>${fq(s,3)}</b> lít<small>= ${fq(s*1000)} ml</small>`;
  return `<b>${fq(s)}</b> ${E(ul(m.unit))}`};
const priceTxt=m=>{const u=nu(m.unit);let a=hasPk(m)?`<b>${f(m.cost*m.ps)}đ</b>/${E(m.pk)}<small>${fc(m.cost)}đ/${E(ul(m.unit))}</small>`:`<b>${fc(m.cost)}đ</b>/${E(ul(m.unit))}`;
  if(u=='g'||u=='ml')a+=`<small>${f(m.cost*1000)}đ/${u=='g'?'kg':'lít'}</small>`;return a};
const val=m=>Math.max(0,m.stock)*m.cost;
const matTable=(L,kind)=>{const tv=sum(L,val)||1,P=kind=='prep';
  return `<div class=rtw><table class=rtb><thead><tr><th>${P?'NL chế biến':'Nguyên liệu thô'}</th><th class=r>${P?'Số mẻ':'SL'}</th><th class=r>Tổng lượng</th><th class=r>Giá / đơn vị</th><th class=r>Giá vốn tồn</th></tr></thead><tbody>${L.map(m=>`<tr class="t ${m.stock<=m.min?'low':''}" onclick="matDet('${m.id}')"><td><div class=rtn><span class=kci>${m.img?`<img src="${m.img}">`:(P?'🧪':'🌿')}</span><span><b>${E(m.name)}</b>${m.stock<=m.min?'<em class=lowb>Sắp hết</em>':''}</span></div></td><td class=r data-l="${P?'Số mẻ':'SL'}">${P?`<b>${fq(m.stock/(m.y||1),2)}</b> mẻ<small>1 mẻ = ${fq(m.y)} ${E(ul(m.unit))}</small>`:slTxt(m)}</td><td class=r data-l="Tổng lượng">${totTxt(m)}</td><td class=r data-l="Giá / đơn vị">${priceTxt(m)}</td><td class=r data-l="Giá vốn tồn"><b>${f(val(m))}đ</b><span class=sb2><i style="width:${Math.max(2,val(m)/tv*100)}%"></i></span></td></tr>`).join('')}</tbody><tfoot><tr><td>Tổng (${L.length} mặt hàng)</td><td></td><td></td><td></td><td class=r><b>${f(sum(L,val))}đ</b></td></tr></tfoot></table></div>`};
const rawList=()=>{const A=S.mats.filter(m=>m.kind!='prep'),L=A.filter(m=>hit(m.name,catOf(m)));
  return L.length?matTable(L,'raw')+'<p class=mu>Chạm từng dòng để nhập hàng / sửa / xem lịch sử · <span class=red>Đỏ</span> = dưới mức cảnh báo</p>':A.length?'<div class=kempty>Không tìm thấy nguyên liệu phù hợp.</div>':'<div class=kempty>Chưa có nguyên liệu thô.<br>Bấm <b>+ Nguyên liệu thô</b> để thêm (VD: đường, sữa đặc, trà đen, dâu tây…).</div>'};
function vRaw(){const A=S.mats.filter(m=>m.kind!='prep');
  return `<div class=kact><button class="b p" onclick="rawF()">+ Nguyên liệu thô</button><button class=b onclick="buyF()">📥 Nhập hàng</button></div>${A.length?bar(cats(A.map(catOf))):''}<div id=klst>${rawList()}</div>${nxt('prep','Bước 2: Công thức chế biến')}`}
window.rawF=function(id){fix();const m=id?mat(id):null,UL=['g','kg','ml','l','cái','gói','chai','hộp'];let U=m?nu(m.unit):'g';if(!UL.includes(U))UL.push(U);
  const bq=u=>u=='g'||u=='ml'?1000:1,q0=bq(U);
  modal(`<h3>🌿 ${m?'Sửa':'Thêm'} nguyên liệu thô</h3>
  <label>Tên nguyên liệu<input id=rn value="${E(m?m.name:'')}" placeholder="VD: Đường, Sữa đặc, Trà đen…"></label>${catIn('rcat',m&&m.cat)}
  <label>Đơn vị tính</label><div class="us wide" id=ru>${UL.map(u=>`<button type=button data-u="${E(u)}" class="${u==U?'on':''}">${E(ul(u))}</button>`).join('')}</div>
  <div class=stp><b>📦</b>Quy cách đóng gói (tùy chọn)</div><div class="us wide" id=rpk><button type=button data-p="" class="${m&&hasPk(m)?'':'on'}">Không</button>${PK.map(x=>`<button type=button data-p="${x}" class="${m&&hasPk(m)&&m.pk==x?'on':''}">${x}</button>`).join('')}</div>
  <div class=pkb id=rpb style="${m&&hasPk(m)?'':'display:none'}"><label><span id=rpn>1 ${E(m&&m.pk||'')}</span> chứa<div class=rq><input id=rps type=number value="${m&&m.ps?+(+m.ps).toFixed(4):''}" placeholder="VD: 1.000"><span class=ru2>${E(ul(U))}</span></div></label></div>
  <div class=stp><b>₫</b>Giá mua</div>
  <div class=pr2><label>Giá mua (đ)<input id=rp type=number inputmode=numeric value="${m?Math.round(m.cost*q0):''}" placeholder="VD: 25.000"></label><label>Cho số lượng<div class=rq><input id=rq type=number value="${q0}"><span class=ru2>${E(ul(U))}</span></div></label></div>
  <div class="card ksum" id=rs></div>
  <div class=pr2><label>Tồn hiện có<div class=rq><input id=rk type=number value="${m?+(+m.stock).toFixed(4):0}"><span class=ru2>${E(ul(U))}</span></div></label><label>Cảnh báo khi tồn ≤<div class=rq><input id=rm type=number value="${m?+(+m.min).toFixed(4):0}"><span class=ru2>${E(ul(U))}</span></div></label></div>
  <div class=row>${m?'<button class="b d" id=rdel>Xóa</button>':''}<button class=b onclick=cm()>Hủy</button><button class="b p" id=rsv>💾 Lưu</button></div>`);
  const md=M(),g=s=>md.querySelector(s);
  const upd=()=>{const p=+g('#rp').value||0,q=+g('#rq').value||0,c=q?p/q:0;let h=ln('Giá cost / '+ul(U),fc(c)+'đ','gr');if(U=='g')h+=ln('Giá cost / kg',f(c*1000)+'đ');if(U=='ml')h+=ln('Giá cost / lít',f(c*1000)+'đ');if(U=='kg')h+=ln('Giá cost / g',fc(c/1000)+'đ');if(U=='l')h+=ln('Giá cost / ml',fc(c/1000)+'đ');const ps=+g('#rps').value||0;if(PKS&&ps>0){h+=ln('Giá / '+PKS,f(c*ps)+'đ')+ln('Tồn hiện có',fq((+g('#rk').value||0)/ps,2)+' '+PKS)}g('#rs').innerHTML=h};
  g('#ru').onclick=e=>{const u=e.target.dataset.u;if(!u||u==U)return;['#rq','#rk','#rm','#rps'].forEach(s=>{const el=g(s),v=+el.value||0;el.value=+cv(v,U,u).toFixed(4)});U=u;
    md.querySelectorAll('#ru button').forEach(b=>b.classList.toggle('on',b.dataset.u==u));md.querySelectorAll('.ru2').forEach(s=>s.textContent=ul(u));upd()};
  let PKS=m&&hasPk(m)?m.pk:'';
  g('#rpk').onclick=e=>{const p=e.target.dataset.p;if(p==null)return;PKS=p;md.querySelectorAll('#rpk button').forEach(b=>b.classList.toggle('on',b.dataset.p==p));g('#rpb').style.display=p?'':'none';g('#rpn').textContent='1 '+p;if(p&&!(+g('#rps').value))g('#rps').value=bq(U)>1?1000:1;upd()};
  md.addEventListener('input',upd);
  g('#rsv').onclick=()=>{const n=g('#rn').value.trim();if(!n)return alert('Nhập tên nguyên liệu');const q=+g('#rq').value||0,p=+g('#rp').value||0,c=q>0?p/q:0;
    const ps=+g('#rps').value||0,v={name:n,cat:g('#rcat').value.trim(),stock:+g('#rk').value||0,cost:c,min:+g('#rm').value||0,pk:PKS&&ps>0?PKS:'',ps:PKS&&ps>0?ps:0};
    if(m){if(nu(m.unit)!=U)reUnit(m,U);Object.assign(m,v)}else S.mats.push({id:uid(),kind:'raw',unit:U,y:1,rc:[],img:'',...v});
    refreshPrep();save();cm();go()};
  if(m)g('#rdel').onclick=()=>delMat(id);upd()};
window.delMat=id=>{const m=mat(id);if(!m)return;const used=[...S.prods.filter(p=>p.rc.some(r=>r.m==id)).map(p=>p.name),...S.mats.filter(x=>(x.rc||[]).some(r=>r.m==id)).map(x=>x.name)];
  if(!confirm('Xóa "'+m.name+'"?'+(used.length?'\nĐang dùng trong: '+used.join(', ')+' (sẽ bỏ khỏi công thức)':'')))return;
  S.mats=S.mats.filter(x=>x.id!=id);[...S.prods,...S.mats].forEach(x=>x.rc=(x.rc||[]).filter(r=>r.m!=id));save();cm();go()};
/* chi tiết 1 nguyên liệu (thay matDet cũ) */
window.matDet=function(id){const m=mat(id);if(!m)return;const P=m.kind=='prep',b=S.buys.filter(x=>x.m==id).slice(-8).reverse(),w=S.waste.filter(x=>x.m==id).slice(-8).reverse(),pr=S.preps.filter(x=>x.m==id).slice(-8).reverse();
  modal(`<div class=row style=margin:0>${th(m,'m','big')}<div><h3>${E(m.name)}</h3><p class=mu>${P?'Nguyên liệu chế biến':'Nguyên liệu thô'} · tồn <b>${fq(m.stock)} ${E(ul(m.unit))}</b><br>${per(m)}</p></div></div>
  ${P?`<b class=stp>Công thức 1 mẻ → ra ${fq(m.y)} ${E(ul(m.unit))}</b>${rcTable(m.rc.map(r=>[r.m,r.q,r.u]),1,true)}<b class=stp>Lịch sử chế biến</b><table>${pr.map(x=>`<tr><td>${DT(x.t)}</td><td class=r>${fq(x.b)} mẻ</td><td class=r>+${fq(x.out)} ${E(ul(m.unit))}</td><td class=r>${f(x.c)}đ</td></tr>`).join('')||'<tr><td class=mu>Chưa có</td></tr>'}</table>`:''}
  <b class=stp>Lịch sử nhập</b><table>${b.map(x=>`<tr><td>${D(x.t)}</td><td class=r>${fq(x.q)}</td><td class=r>${f(x.total)}đ</td></tr>`).join('')||'<tr><td class=mu>Chưa có</td></tr>'}</table>
  <b class=stp>Hao hụt</b><table>${w.map(x=>`<tr><td>${D(x.t)}</td><td class=r>${fq(x.q)}</td><td class=r>${f(x.c)}đ</td><td>${E(x.why)}</td></tr>`).join('')||'<tr><td class=mu>Chưa có</td></tr>'}</table>
  <div class=row>${P?`<button class="b p" onclick="cm();prepRun('${id}')">🧪 Chế biến</button>`:`<button class="b p" onclick="cm();buyF('${id}')">📥 Nhập</button>`}<button class=b onclick="cm();wasteF('${id}')">🗑 Hao hụt</button><button class=b onclick="cm();${P?'prepEd':'rawF'}('${id}')">✎ Sửa</button></div><div class=row><button class="b p" onclick=cm()>Đóng</button></div>`)};

/* ----- ② CÔNG THỨC CHẾ BIẾN ----- */
const prepList=()=>{const A=S.mats.filter(m=>m.kind=='prep'),L=A.filter(m=>hit(m.name,catOf(m)));
  return L.length?`<div class=pbg>${L.map(m=>{const c=sum(m.rc,r=>r.q*(mat(r.m)?.cost||0));return `<button type=button class=pbn onclick="prepRun('${m.id}')" data-hold="prepEd('${m.id}')"><span class=pbi>🧪</span><b>${E(m.name)}</b><small>1 mẻ → ${fq(m.y)} ${E(ul(m.unit))}</small><span class=pbc>${f(c)}đ / mẻ</span><span class="pbs ${m.stock<=m.min?'red':''}">Tồn ${fq(m.stock)} ${E(ul(m.unit))}</span></button>`}).join('')}</div><p class=mu style=margin-top:8px>👆 Chạm để chế biến · <b>ấn giữ</b> để sửa công thức</p>`:A.length?'<div class=kempty>Không tìm thấy công thức phù hợp.</div>':'<div class=kempty>Chưa có công thức chế biến.<br>VD: <b>Cốt trà dâu</b> = Dâu 500 g + Đường 200 g + Nước 1 lít → ra 1,5 lít.</div>'};
function vPrep(){const A=S.mats.filter(m=>m.kind=='prep'),H=S.preps.slice(-8).reverse();
  return `<div class=kact><button class="b p" onclick="prepEd()">+ Công thức chế biến</button></div>${A.length?bar(cats(A.map(catOf))):''}<div id=klst>${prepList()}</div>
  ${H.length?`<h3 class=kh>Chế biến gần đây</h3><div class=card><table>${H.map(x=>{const m=mat(x.m);return `<tr><td>${DT(x.t)}</td><td>${E(m?m.name:'?')}</td><td class=r>${fq(x.b)} mẻ → ${fq(x.out)} ${E(m?ul(m.unit):'')}</td><td class=r>${f(x.c)}đ</td></tr>`}).join('')}</table></div>`:''}${nxt('mix','Bước 3: Công thức pha chế')}`}
window.prepEd=function(id){fix();const raws=S.mats.filter(x=>x.kind!='prep'&&x.id!=id);if(!raws.length){alert('Chưa có nguyên liệu thô — thêm ở bước ① trước.');return setKs('raw')}
  const m=id?mat(id):null,R=(m?m.rc:[]).filter(r=>mat(r.m)).map(r=>({...r})),ST=stNorm(m),OU=['g','kg','ml','l'];let UO=m?nu(m.unit):'g';if(!OU.includes(UO))OU.push(UO);
  modal(`<h3>🧪 ${m?'Sửa':'Tạo'} công thức chế biến</h3>
  <div class=stp><b>1</b>Nguyên liệu chế biến (đầu ra)</div>
  <label>Tên nguyên liệu chế biến<input id=kn value="${E(m?m.name:'')}" placeholder="VD: Cốt trà lài, Sữa pha sẵn…" list=kdl><datalist id=kdl>${S.mats.filter(x=>x.kind=='prep').map(x=>`<option value="${E(x.name)}">`).join('')}</datalist></label>${catIn('kcat',m&&m.cat)}
  <label>Thu được bao nhiêu (1 mẻ)</label><div class=rq><input id=ky type=number value="${m?+(+m.y).toFixed(4):''}" placeholder="Số lượng"><div class=us id=ku>${OU.map(u=>`<button type=button data-u="${E(u)}" class="${u==UO?'on':''}">${E(ul(u))}</button>`).join('')}</div></div>
  <div class=stp><b>2</b>Nguyên liệu thô đầu vào (1 mẻ)</div><div id=kr></div><button type=button class="b p kplus" id=ka>＋ Chọn nguyên liệu thô</button>
  <div class=stp><b>3</b>Các bước thực hiện</div><div id=kst></div>
  <div class=stp><b>4</b>Tổng giá cost</div><div class="card ksum" id=ks></div>
  <div class=row>${m?'<button class="b d" id=kdel>Xóa</button>':''}<button class=b onclick=cm()>Hủy</button><button class="b p" id=ksv>💾 Lưu công thức</button></div>`);
  const md=M(),g=s=>md.querySelector(s);
  const upd=()=>{const c=sum(R,r=>r.q*(mat(r.m)?.cost||0)),y=+g('#ky').value||0,cu=y?c/y:0;
    let h=ln('Tổng cost 1 mẻ',f(c)+'đ')+ln('Thu được',y?fq(y)+' '+ul(UO):'—')+ln('Cost / '+ul(UO),y?fc(cu)+'đ':'—','gr');
    if(y&&(UO=='g'||UO=='ml'))h+=ln('Cost / 1 '+(UO=='g'?'kg':'lít'),f(cu*1000)+'đ');if(y&&(UO=='kg'||UO=='l'))h+=ln('Cost / 1 '+(UO=='kg'?'g':'ml'),fc(cu/1000)+'đ');g('#ks').innerHTML=h};
  const draw=rowsUI(g('#kr'),R,{title:'Chọn nguyên liệu thô',groups:()=>[{label:'🌿 Nguyên liệu thô',items:raws.map(matItem)}]},upd);
  stepsUI(g('#kst'),ST,()=>R);
  g('#ka').onclick=()=>draw.add();
  g('#ku').onclick=e=>{const u=e.target.dataset.u;if(!u)return;UO=u;md.querySelectorAll('#ku button').forEach(b=>b.classList.toggle('on',b.dataset.u==u));upd()};
  g('#ky').addEventListener('input',upd);
  g('#ksv').onclick=()=>{const n=g('#kn').value.trim(),y=+g('#ky').value||0,rc=R.filter(r=>r.q>0&&mat(r.m)).map(r=>({m:r.m,q:r.q,u:r.u})),steps=stClean(ST);
    if(!n)return alert('Nhập tên nguyên liệu chế biến');if(y<=0)return alert('Nhập khối lượng / thể tích thu được');if(!rc.length)return alert('Chọn ít nhất 1 nguyên liệu thô và nhập số lượng');
    const c=sum(rc,r=>r.q*mat(r.m).cost);let x=m||S.mats.find(z=>z.kind=='prep'&&eqn(z.name)==eqn(n));
    if(x){if(nu(x.unit)!=UO)reUnit(x,UO);Object.assign(x,{name:n,cat:g('#kcat').value.trim(),kind:'prep',y,rc,steps});if(x.stock<=0)x.cost=c/y}
    else{x={id:uid(),name:n,cat:g('#kcat').value.trim(),kind:'prep',unit:UO,stock:0,cost:c/y,min:0,y,rc,steps,img:''};S.mats.push(x)}
    save();cm();go();if(!m&&confirm('Đã lưu công thức "'+n+'".\nChế biến mẻ đầu tiên ngay?'))prepRun(x.id)};
  if(m)g('#kdel').onclick=()=>delMat(id);
  draw()};
/* bấm Chế biến: nhập số mẻ (hoặc lượng muốn ra) → trừ NL thô, cộng NL chế biến */
window.prepRun=function(id){fix();const m=mat(id);if(!m)return;if(!m.rc.length)return prepEd(id);
  const U=ul(m.unit),users=S.prods.filter(p=>p.rc.some(r=>r.m==id&&r.q>0));
  modal(`<h3>🧪 Chế biến: ${E(m.name)}</h3><p class=mu>Công thức đã lưu: 1 mẻ ra <b>${fq(m.y)} ${E(U)}</b> · tồn hiện có ${fq(m.stock)} ${E(U)}</p>
  <div class=pr2><label>Đầu ra muốn có (${E(U)})<input id=ko type=number value="${+(+m.y).toFixed(4)}"></label><label>Tương ứng số mẻ<div class=stepper><button type=button data-d=-1>−</button><input id=kb type=number value=1><button type=button data-d=1>+</button></div></label></div>
  <div id=kt></div><div class="card ksum" id=kss></div><div class=row><button class=b onclick=cm()>Hủy</button><button class="b p" id=kgo>${m.steps&&m.steps.length?'▶ Xác nhận & bắt đầu các bước':'✅ Xác nhận chế biến'}</button></div>${m.steps&&m.steps.length?'<p style="text-align:center;margin:8px 0 0"><a href=# id=kskip class=mu>⚡ Bỏ qua hướng dẫn, nhập kho ngay</a></p>':''}`);
  const md=M(),ib=md.querySelector('#kb'),io=md.querySelector('#ko');
  const upd=()=>{const b=Math.max(0,+ib.value||0);let c=0,lack=false;
    const rows=m.rc.map(r=>{const x=mat(r.m);if(!x)return'';const q=r.q*b,ok=x.stock>=q-1e-9,u=ru(r,x);if(!ok)lack=true;c+=q*x.cost;
      return `<tr><td>🌿 ${E(x.name)}</td><td class=r><b>${fq(cv(q,x.unit,u))}</b> ${E(ul(u))}</td><td class="r ${ok?'':'red'}">${fq(cv(x.stock,x.unit,u))} ${E(ul(u))}</td></tr>`}).join(''),n=m.y*b;
    md.querySelector('#kt').innerHTML=`<table><tr><th>NL thô</th><th class=r>Cần dùng</th><th class=r>Tồn</th></tr>${rows}</table>${lack?'<p class=red style="font-size:13px;margin-top:6px">⚠ Có nguyên liệu không đủ tồn — vẫn chế biến được (tồn sẽ âm), nên nhập hàng trước.</p>':''}`;
    md.querySelector('#kss').innerHTML=ln('Thu được',fq(n)+' '+E(U),'gr')+ln('Tổng cost',f(c)+'đ')+ln('Cost / '+E(U),fc(n?c/n:0)+'đ')+
      (users.length?'<b class=stp>Sau chế biến đủ pha</b>'+users.map(p=>{const r=p.rc.find(r=>r.m==id&&r.q>0);return ln(E(p.name),'≈ '+f(Math.floor((Math.max(0,m.stock)+n)/r.q+1e-9))+' ly')}).join(''):'');return b};
  const syncO=()=>{io.value=+(m.y*(+ib.value||0)).toFixed(4)};
  ib.addEventListener('input',()=>{syncO();upd()});
  io.addEventListener('input',()=>{ib.value=+((+io.value||0)/m.y).toFixed(4);upd()});
  md.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{ib.value=Math.max(0,Math.round((+ib.value||0)+ +b.dataset.d));syncO();upd()});
  const commit=b=>{let c=0;const use=[];m.rc.forEach(r=>{const x=mat(r.m);if(x){const q=r.q*b;x.stock-=q;c+=q*x.cost;use.push([x.id,q])}});
    const o=Math.max(0,m.stock),n=m.y*b;m.cost=(o*m.cost+c)/(o+n)||0;m.stock+=n;S.preps.push({id:uid(),t:Date.now(),m:m.id,b,out:n,c,use});save();cm();go()};
  const hasSt=!!(m.steps&&m.steps.length&&window.runSteps);
  md.querySelector('#kgo').onclick=()=>{const b=upd();if(b<=0)return alert('Nhập số mẻ');
    if(!hasSt)return commit(b);
    const intro=m.rc.map(r=>{const x=mat(r.m);if(!x)return'';const u=ru(r,x);return x.name+': {'+fq(cv(r.q,x.unit,u))+' '+ul(u)+'}'}).filter(Boolean);
    runSteps({title:'Chế biến: '+m.name,steps:m.steps,k:b,intro,doneLabel:'✅ Hoàn tất & nhập kho',onDone:()=>commit(b)})};
  const sk=md.querySelector('#kskip');if(sk)sk.onclick=()=>{const b=upd();if(b>0)commit(b)};
  upd()};
window.prepF=id=>id?prepRun(id):setKs('prep');

/* ----- ③ CÔNG THỨC PHA CHẾ ----- */
const mixList=()=>`<div class=klist>${S.prods.filter(p=>hit(p.name,p.cat||'Khác')).map(p=>{const c=cost(p),pr=p.price;return `<div class=kc onclick="mixEd('${p.id}')"><div class=kci>${th(p,'p','sm')}</div><div class=kcb><b>${E(p.name)}</b><small>${p.rc.length?p.rc.map(r=>{const m=mat(r.m);if(!m)return'';const u=ru(r,m);return E(m.name)+' '+fq(cv(r.q,m.unit,u))+ul(u)}).filter(Boolean).join(' + '):'<span class=red>Chưa có công thức — chạm để thêm</span>'}</small></div><div class=kcs>${f(c)}đ<small>lãi ${pr?Math.round((pr-c)/pr*100):0}%</small></div></div>`}).join('')||(S.prods.length?'<div class=kempty>Không tìm thấy món phù hợp.</div>':'<div class=kempty>Chưa có món. Thêm món ở tab <b>Món</b> trước.</div>')}</div>`;
function vMix(){
  return `<div class=kact><button class="b p" onclick="mixEd()">+ Công thức pha chế</button><button class=b onclick="tab='prd';go()">☕ Sản phẩm món</button></div>${S.prods.length?bar(cats(S.prods.map(p=>p.cat||'Khác'))):''}<div id=klst>${mixList()}</div>${nxt('chk','Bước 4: Kiểm kho')}`}
window.mixEd=function(pid){fix();if(!S.prods.length)return alert('Chưa có sản phẩm. Thêm món ở tab Món trước.');if(!S.mats.length){alert('Chưa có nguyên liệu — thêm ở bước ① trước.');return setKs('raw')}
  let p=prod(pid)||S.prods.find(x=>!x.rc.length)||S.prods[0],R=[],ST=[],draw;
  modal(`<h3>🍹 Công thức pha chế</h3><div class=stp><b>1</b>Sản phẩm (menu bán)</div><div class="xpv xpc" id=xpv></div><button type=button class="b s" id=xpc>↻ Đổi sang món khác</button>
  <div class=stp><b>2</b>Nguyên liệu cho 1 ly (chế biến hoặc thô)</div><div id=xr></div><button type=button class="b p kplus" id=xa>＋ Chọn nguyên liệu</button>
  <div class=stp><b>3</b>Các bước pha chế</div><div id=xst></div>
  <div class=stp><b>4</b>Giá cost & lợi nhuận</div><div class="card ksum" id=xs></div>
  <div class=row><button class=b onclick=cm()>Hủy</button><button class="b p" id=xsv>💾 Lưu công thức</button></div>`);
  const md=M(),g=s=>md.querySelector(s);
  const upd=()=>{const c=sum(R,r=>r.q*(mat(r.m)?.cost||0)),pr=p.price,t={rc:R},a=canP(t),b=canR(t);
    g('#xs').innerHTML=ln('Giá cost / ly',f(c)+'đ')+ln('Giá bán',f(pr)+'đ')+ln('Lợi nhuận / ly',f(pr-c)+'đ ('+(pr?Math.round((pr-c)/pr*100):0)+'%)',pr-c<0?'red':'gr')+(a?ln('Dự kiến theo NL chế biến','≈ '+f(a.n)+' ly'):'')+(b?ln('Dự kiến theo NL thô','≈ '+f(b.n)+' ly'):'')};
  const groups=()=>{const P=S.mats.filter(m=>m.kind=='prep'),W=S.mats.filter(m=>m.kind!='prep'),G=[];if(P.length)G.push({label:'🧪 NL chế biến',items:P.map(matItem)});G.push({label:'🌿 NL thô',items:W.map(matItem)});return G};
  const load=()=>{R=p.rc.filter(r=>mat(r.m)).map(r=>({...r}));ST=stNorm(p);
    g('#xpv').innerHTML=`${th(p,'p','sm')}<div><b>${E(p.name)}</b><small class=mu>${E(p.cat||'')} · giá bán ${f(p.price)}đ</small></div>`;
    draw=rowsUI(g('#xr'),R,{title:'Chọn nguyên liệu',groups},upd);stepsUI(g('#xst'),ST,()=>R);draw()};
  g('#xpc').onclick=()=>pickUI({title:'Chọn món (menu bán)',groups:[{label:'Món',items:S.prods.map(x=>({id:x.id,name:x.name,tag:x.cat||'Khác',icon:'☕',sub:f(x.price)+'đ'+(x.rc.length?'':' · chưa có CT')}))}],multi:false,sel:new Set([p.id]),onChange:id=>{p=prod(id)},onDone:load});
  g('#xa').onclick=()=>draw.add();
  g('#xsv').onclick=()=>{p.rc=R.filter(r=>r.q>0&&mat(r.m)).map(r=>({m:r.m,q:r.q,u:r.u}));p.steps=stClean(ST);save();cm();go()};
  load()};

/* ----- ④ KIỂM KHO ----- */
const lastCk=()=>S.checks.length?S.checks[S.checks.length-1].t:0;
function usedSince(a){const u={};S.orders.filter(o=>o.t>=a).forEach(o=>o.items.forEach(i=>(i.rc||[]).forEach(r=>{u[r[0]]=(u[r[0]]||0)+r[1]*i.q})));
  S.preps.filter(x=>x.t>=a).forEach(x=>(x.use||[]).forEach(r=>{u[r[0]]=(u[r[0]]||0)+r[1]}));return u}
function vChk(){const a=lastCk(),od=S.orders.filter(o=>o.t>=a),cups=sum(od,o=>sum(o.items,i=>i.q)),L=S.checks.slice().reverse(),last=S.checks[S.checks.length-1];
  return `<div class=kp><div class=k><small>Lần kiểm gần nhất</small><b style=font-size:14px>${last?DT(last.t):'Chưa kiểm'}</b></div>
  <div class=k><small>Tổng bán từ lần kiểm trước</small><b>${f(cups)} ly</b><small>${od.length} đơn · ${f(sum(od,o=>o.total))}đ</small></div>
  <div class=k><small>Hao hụt lần gần nhất</small><b class="${last&&last.loss>0?'red':'gr'}">${last?f(last.loss)+'đ':'—'}</b><small>${last?fq(last.pct,1)+'%':''}</small></div></div>
  <button class="b p kbig" onclick="ckStart()">📋 Bắt đầu kiểm kho</button>
  <div class=kact><button class=b onclick="wasteF()">🗑 Ghi hao hụt lẻ (đổ, hỏng…)</button></div>
  <h3 class=kh>Lịch sử kiểm kho</h3><div class=card>${L.length?`<table><tr><th>Ngày giờ kiểm</th><th class=r>Mặt hàng</th><th class=r>Hao hụt</th><th class=r>%</th></tr>${L.map(c=>`<tr class=t onclick="ckDet('${c.id}')"><td>${DT(c.t)}</td><td class=r>${c.rows.length}</td><td class="r ${c.loss>0?'red':'gr'}">${f(c.loss)}đ</td><td class=r>${fq(c.pct,1)}%</td></tr>`).join('')}</table>`:'<p class=mu>Chưa có lần kiểm nào.</p>'}</div>${nxt('sum','Bước 5: Tổng tồn kho')}`}
window.ckStart=function(){fix();if(!S.mats.length)return alert('Chưa có nguyên liệu');
  const a=lastCk(),U=usedSince(a),od=S.orders.filter(o=>o.t>=a),cups=sum(od,o=>sum(o.items,i=>i.q));
  const row=m=>`<div class=ckr data-id="${m.id}"><div class=ckn><b>${E(m.name)}</b><small>Hệ thống: <b>${fq(m.stock)}</b> ${E(ul(m.unit))} · Đã dùng (bán + chế biến): ${fq(U[m.id]||0)} ${E(ul(m.unit))}</small></div><div class=cki><input type=number data-id="${m.id}" placeholder="Tồn thực tế"><span>${E(ul(m.unit))}</span><button type=button class="b s" data-eq="${m.id}">= Khớp</button></div><div class=ckd></div></div>`;
  const raws=S.mats.filter(m=>m.kind!='prep'),preps=S.mats.filter(m=>m.kind=='prep');
  modal(`<h3>📋 Kiểm kho</h3><p class=mu>${DT(Date.now())} · ${a?'Từ lần kiểm '+DT(a):'Từ trước tới nay'}: bán <b>${od.length}</b> đơn, <b>${f(cups)}</b> ly</p><p class=mu>Nhập số tồn <b>thực tế</b> đếm được. Ô để trống = không kiểm. Bấm "= Khớp" nếu đúng bằng hệ thống.</p>
  ${raws.length?`<div class=ckg>🌿 Nguyên liệu thô</div>${raws.map(row).join('')}`:''}${preps.length?`<div class=ckg>🧪 Nguyên liệu chế biến</div>${preps.map(row).join('')}`:''}
  <label>Ghi chú / người kiểm<input id=cnote></label><div class=cks id=cks></div><div class=row><button class=b onclick=cm()>Hủy</button><button class="b p" id=cksv>💾 Lưu kiểm kho</button></div>`);
  const md=M();
  const calc=()=>{const R=[];md.querySelectorAll('.ckr').forEach(w=>{const id=w.dataset.id,m=mat(id),inp=w.querySelector('input'),d=w.querySelector('.ckd');
      if(NG.get.call(inp).trim()===''){d.innerHTML='';d.className='ckd';return}
      const act=+inp.value||0,sys=m.stock,used=U[id]||0,diff=sys-act,c=diff*m.cost,pc=used>0?diff/used*100:sys>0?diff/sys*100:0,z=Math.abs(diff)<1e-9;
      R.push({m:id,n:m.name,u:m.unit,sys,act,used,diff:z?0:diff,c:z?0:c,pc:z?0:pc});
      d.className='ckd '+(z?'ok':diff>0?'lo':'hi');d.innerHTML=z?'✓ Khớp':(diff>0?'Hụt ':'Dư ')+'<b>'+fq(Math.abs(diff))+' '+E(ul(m.unit))+'</b> · '+f(Math.abs(c))+'đ · '+fq(Math.abs(pc),1)+'%'});
    const loss=sum(R,r=>r.c),uv=sum(R,r=>r.used*(mat(r.m)?.cost||0)),sv=sum(R,r=>Math.max(0,r.sys)*(mat(r.m)?.cost||0)),pct=uv>0?loss/uv*100:sv>0?loss/sv*100:0;
    md.querySelector('#cks').innerHTML=`<span>Đã kiểm<b>${R.length}/${S.mats.length}</b></span><span>Chi phí hao hụt<b class="${loss>0?'red':'gr'}">${f(loss)}đ</b></span><span>% hao hụt<b>${fq(pct,1)}%</b></span>`;return{R,loss,uv,pct}};
  md.addEventListener('input',calc);
  md.addEventListener('click',e=>{const id=e.target.dataset.eq;if(!id)return;md.querySelector(`input[data-id="${id}"]`).value=+mat(id).stock.toFixed(4);calc()});
  md.querySelector('#cksv').onclick=()=>{const r=calc();if(!r.R.length)return alert('Chưa nhập số thực tế nào');if(!confirm('Lưu kiểm kho?\nTồn kho sẽ cập nhật theo số thực tế, phần hụt ghi vào hao hụt.'))return;
    const t=Date.now(),ck={id:uid(),t,from:a,note:md.querySelector('#cnote').value.trim(),orders:od.length,cups,rows:r.R,loss:r.loss,uv:r.uv,pct:r.pct};
    r.R.forEach(x=>{const m=mat(x.m);if(!m)return;m.stock=x.act;if(x.diff)S.waste.push({id:uid(),t,m:x.m,q:x.diff,c:x.c,why:'Kiểm kho',ck:ck.id})});
    S.checks.push(ck);save();cm();go();ckDet(ck.id)};
  calc()};
window.ckDet=function(id){const c=S.checks.find(x=>x.id==id);if(!c)return;
  modal(`<h3>📋 Kiểm kho ${DT(c.t)}</h3><p class=mu>${c.from?'Kỳ: '+DT(c.from)+' → '+DT(c.t):'Lần kiểm đầu tiên'} · Bán ${c.orders} đơn, ${f(c.cups)} ly${c.note?' · '+E(c.note):''}</p>
  <div class=kp><div class=k><small>Tổng chi phí hao hụt</small><b class="${c.loss>0?'red':'gr'}">${f(c.loss)}đ</b></div><div class=k><small>% hao hụt (so với dùng theo bán)</small><b>${fq(c.pct,1)}%</b></div></div>
  <div class=tw><table><tr><th>Nguyên liệu</th><th class=r>Hệ thống</th><th class=r>Thực tế</th><th class=r>Dùng theo bán</th><th class=r>Hụt(+)/Dư(−)</th><th class=r>Chi phí</th><th class=r>%</th></tr>${c.rows.map(r=>`<tr><td>${E(r.n)}</td><td class=r>${fq(r.sys)}</td><td class=r>${fq(r.act)}</td><td class=r>${fq(r.used)}</td><td class="r ${r.diff>0?'red':r.diff<0?'gr':''}">${fq(r.diff)} ${E(ul(r.u))}</td><td class=r>${f(r.c)}đ</td><td class=r>${fq(r.pc,1)}%</td></tr>`).join('')}</table></div>
  <div class=row><button class=b onclick=print()>🖨 In</button><button class="b p" onclick=cm()>Đóng</button></div>`)};

/* ================= TAB MÓN: cost + số ly dự kiến ================= */
V.prd=function(){fix();
  return `<div class=kact><button class="b p" onclick="itemF('p')">+ Thêm món</button><button class=b onclick="setKs('mix')">🍹 Công thức pha chế</button></div>
  <div class=plist>${S.prods.map(p=>{const c=cost(p),pr=p.price,a=canP(p),b=canR(p);
    return `<div class=pcd onclick="prodDet('${p.id}')">${th(p,'p','big')}<div class=pcb><div class=pt><b>${E(p.name)}</b><span class=pp2>${f(pr)}đ</span></div><small class=mu>${E(p.cat||'')}</small>
    ${p.rc.length?`<div class=pst><span>Giá cost<b>${f(c)}đ</b></span><span>Lãi / ly<b class="${pr-c<0?'red':'gr'}">${f(pr-c)}đ</b></span><span>Biên<b>${pr?Math.round((pr-c)/pr*100):0}%</b></span></div>
    <div class=pex><span>🧪 Dự kiến theo NL chế biến<b>${a?f(a.n):0} ly</b></span><span>🌿 Dự kiến theo NL thô<b>${b?f(b.n):0} ly</b></span></div>`:`<div class=pwarn>⚠ Chưa có công thức pha chế — chạm để thêm</div>`}</div></div>`}).join('')||'<div class=kempty>Chưa có món.</div>'}</div>
  <p class=mu style=margin-top:8px>• Theo NL chế biến = số ly pha được ngay từ tồn hiện có.<br>• Theo NL thô = số ly nếu đem NL thô đang tồn đi chế biến theo công thức đã lưu.</p>`};
window.prodDet=function(id){const p=prod(id);if(!p)return;if(!p.rc.length)return mixEd(id);const c=cost(p),pr=p.price,a=canP(p),b=canR(p);
  modal(`<div class=bv>${big3(p)}<h2>${E(p.name)}</h2><div class=bvp>${f(pr)}đ</div></div>
  ${ln('Giá cost / ly',f(c)+'đ')}${ln('Lợi nhuận / ly',f(pr-c)+'đ ('+(pr?Math.round((pr-c)/pr*100):0)+'%)',pr-c<0?'red':'gr')}
  ${a?ln('Dự kiến theo NL chế biến','≈ '+f(a.n)+' ly'+(a.lim?' <small class=mu>(hết trước: '+E(a.lim.name)+')</small>':'')):''}
  ${b?ln('Dự kiến theo NL thô','≈ '+f(b.n)+' ly'+(b.lim?' <small class=mu>(hết trước: '+E(b.lim.name)+')</small>':'')):''}
  <b class=stp>🍹 Công thức pha chế (1 ly)</b>${rcTable(p.rc.map(r=>[r.m,r.q,r.u]),1,true)}
  ${p.steps&&p.steps.length?`<b class=stp>📋 Các bước pha chế</b><ol class=stl>${p.steps.map(x=>{const t=typeof x=='string'?{t:x}:x;return `<li>${window.stepHtml?stepHtml(t.t,1):E(t.t)}${t.min?` <span class=stm>⏱ ${fq(t.min)} phút</span>`:''}</li>`}).join('')}</ol><div class=row><button class="b p" onclick="playP('${id}')">▶ Pha theo hướng dẫn từng bước</button></div>`:''}
  ${p.note?`<p class=mu style="margin:8px 0">💡 ${E(p.note)}</p>`:''}
  <div class=row><button class=b onclick="cm();itemF('p','${id}')">✎ Sửa món</button><button class="b p" onclick="cm();mixEd('${id}')">🍹 Sửa công thức</button></div><div class=row><button class=b onclick=cm()>Đóng</button></div>`)};

/* ================= BILL: hình ly + chạm xem công thức ================= */
const pOf=i=>prod(i.id)||S.prods.find(p=>p.name==i.n);
window.bill=function(o,fresh){const k=S.orders.indexOf(o),g=sum(o.items,i=>i.cost*i.q);
  modal(`<div class=bill><div class="lg bl">${LOGOIMG}</div><h3 style="text-align:center">SAUCOP COFFEE</h3><p class=mu style="text-align:center">Hóa đơn #${k+1} · ${D(o.t)} ${T(o.t)}</p>
  ${o.items.map((i,j)=>{const p=pOf(i);return `<div class="li bli" onclick="billItem(${k},${j})">${p?th(p,'p','sm'):'<div class="th sm"><div class=em>🥤</div></div>'}<span>${E(i.n)} x${i.q}<br><small class=mu>${f(i.price)}đ</small></span><b>${f(i.q*i.price)}</b><i class=np>›</i></div>`}).join('')}
  ${o.disc?`<div class=li><span>Giảm giá</span><b>-${f(o.disc)}</b></div>`:''}<div class="row sp"><b>TỔNG</b><span class=tot>${f(o.total)}đ</span></div><p class=mu>${o.pay}</p><p style="text-align:center" class=mu>Cảm ơn quý khách!</p></div>
  <p class="mu np bhint">👆 Chạm vào món để xem hình & công thức pha chế</p>
  ${fresh?'':`<div class="card np" style="margin-top:10px"><div class="row sp"><span>Giá vốn</span><b>${f(g)}</b></div><div class="row sp"><span>Lãi gộp</span><b class=gr>${f(o.total-g)}</b></div></div>`}
  ${o.done?`<p class="mu np" style="text-align:center">✅ Đã trả món lúc ${DT(o.done)}</p><div class="row np"><button class=b onclick="unserveOrder(${k})">↩ Hoàn tác (về Chờ trả)</button></div>`:`<div class=np>${swipe(k)}</div>`}
  <div class=row>${fresh?'':`<button class="b d" onclick="delOrder(${k})">Xóa đơn</button>`}<button class=b onclick=print()>In bill</button><button class="b p" onclick=cm()>Đóng</button></div>`)};
window.billItem=function(k,j){const o=S.orders[k],i=o&&o.items[j];if(!i)return;const p=pOf(i)||{name:i.n},rc=i.rc&&i.rc.length?i.rc:(p.rc||[]).map(r=>[r.m,r.q,r.u]);
  modal(`<div class=bv><div class=bvs>SAUCOP</div>${big3(p)}<h2>${E(i.n)}</h2><div class=bvp>${f(i.price)}đ${i.q>1?' × '+i.q:''}</div></div>
  <b class=stp>🍹 Công thức pha chế (1 ly)</b>${rcTable(rc,1,false)}
  ${i.q>1&&rc.length?`<b class=stp>Tổng dùng cho ${i.q} ly</b>${rcTable(rc,i.q,false)}`:''}
  ${ln('Giá cost / ly',f(i.cost)+'đ')}${ln('Lãi / ly',f(i.price-i.cost)+'đ',i.price-i.cost<0?'red':'gr')}
  <div class=row><button class="b p" onclick=cm()>Đóng</button></div>`)};

/* ================= TỔNG TỒN KHO: giá vốn NL thô, NL chế biến, hao hụt, số SP dự kiến ================= */
let sp='month';window.setSp=k=>{sp=k;go()};
const SPL={day:'Hôm nay','7':'7 ngày',month:'Tháng này',all:'Tất cả'};
const spSince=()=>{const d=new Date();d.setHours(0,0,0,0);if(sp=='7')d.setDate(d.getDate()-6);if(sp=='month')d.setDate(1);return sp=='all'?0:d.getTime()};
function invData(){const R=S.mats.filter(m=>m.kind!='prep'),P=S.mats.filter(m=>m.kind=='prep'),rv=sum(R,val),pv=sum(P,val),a=spSince(),W=S.waste.filter(w=>w.t>=a);
  const ex=S.prods.map(p=>{const c=cost(p),A=p.rc.length?canP(p):null,B=p.rc.length?canR(p):null;return{p,c,a:A?A.n:0,b:B?B.n:0,has:p.rc.length>0}});
  return{R,P,rv,pv,tv:rv+pv,W,wv:sum(W,w=>w.c),ex,ea:sum(ex,x=>x.a),eb:sum(ex,x=>x.b),er:sum(ex,x=>x.a*x.p.price),ec:sum(ex,x=>x.a*x.c),low:S.mats.filter(m=>m.stock<=m.min).length}}
const donut=parts=>{const t=sum(parts,x=>x.v);let acc=0;const seg=t>0?parts.map(x=>{const s=acc/t*360,e=(acc+=x.v)/t*360;return `${x.c} ${s}deg ${Math.max(s,e-1)}deg,#fff ${Math.max(s,e-1)}deg ${e}deg`}).join(','):'#ece8d2 0 360deg';
  return `<div class=dn style="background:conic-gradient(${seg})"><div><small>Tổng giá vốn</small><b>${f(t)}đ</b></div></div><div class=dnl>${parts.map(x=>`<div><i style="background:${x.c}"></i><span>${x.l}</span><b>${f(x.v)}đ</b><small>${t?fq(x.v/t*100,1):0}%</small></div>`).join('')}</div>`};
const spTabs=()=>`<div class=tabs>${Object.keys(SPL).map(k=>`<button class="b s ${sp==k?'on':''}" onclick="setSp('${k}')">${SPL[k]}</button>`).join('')}</div>`;
const sumLists=d=>{d=d||invData();const R2=d.R.filter(m=>hit(m.name,catOf(m))),P2=d.P.filter(m=>hit(m.name,catOf(m))),E2=d.ex.filter(x=>hit(x.p.name,x.p.cat||'Khác'));
  return `  <div class=svs><h3>🌿 Nguyên liệu thô</h3><span>${f(d.rv)}đ</span></div>${R2.length?matTable(R2,'raw'):'<p class=mu>Chưa có nguyên liệu thô.</p>'}
  <div class=svs><h3>🧪 Nguyên liệu chế biến</h3><span>${f(d.pv)}đ</span></div>${P2.length?matTable(P2,'prep'):'<p class=mu>Chưa có nguyên liệu chế biến.</p>'}
  <div class=svs><h3>🍹 Số sản phẩm dự kiến</h3><span>${f(d.ea)} / ${f(d.eb)} ly</span></div>
  <div class=rtw><table class=rtb><thead><tr><th>Món</th><th class=r>Giá cost</th><th class=r>Theo NL chế biến</th><th class=r>Theo NL thô</th><th class=r>Giá vốn dự kiến</th></tr></thead><tbody>${E2.map(x=>`<tr class=t onclick="prodDet('${x.p.id}')"><td><b>${E(x.p.name)}</b></td>${x.has?`<td class=r data-l="Giá cost"><b>${f(x.c)}đ</b></td><td class=r data-l="Theo NL chế biến"><b>${f(x.a)}</b> ly</td><td class=r data-l="Theo NL thô"><b>${f(x.b)}</b> ly</td><td class=r data-l="Giá vốn dự kiến"><b>${f(x.a*x.c)}đ</b></td>`:`<td class="r red" colspan=4>Chưa có công thức pha chế</td>`}</tr>`).join('')}</tbody><tfoot><tr><td>Tổng</td><td></td><td class=r><b>${f(d.ea)}</b> ly</td><td class=r><b>${f(d.eb)}</b> ly</td><td class=r><b>${f(d.ec)}đ</b></td></tr></tfoot></table></div>`};
function vSum(){const d=invData(),WM={};d.W.forEach(w=>{const x=WM[w.m]=WM[w.m]||{q:0,c:0,n:0,ck:0};x.q+=w.q;x.c+=w.c;x.n++;if(w.why=='Kiểm kho')x.ck+=w.c});
  const WL=Object.entries(WM).sort((a,b)=>b[1].c-a[1].c),wck=sum(d.W.filter(w=>w.why=='Kiểm kho'),w=>w.c),wmx=WL.length?WL[0][1].c||1:1;
  return `<div class=svh><div><h2>📦 Tổng tồn kho</h2><small class=mu>Cập nhật ${DT(Date.now())}</small></div><button class="b s" onclick="print()">🖨 In</button></div>
  <div class=svhero>${donut([{l:'🌿 Nguyên liệu thô',v:d.rv,c:'#1d7a2a'},{l:'🧪 Nguyên liệu chế biến',v:d.pv,c:'#c99a2e'}])}</div>
  <div class=svk>
    <div class=svc><small>🌿 Giá vốn NL thô</small><b>${f(d.rv)}đ</b><span>${d.R.length} mặt hàng</span></div>
    <div class=svc><small>🧪 Giá vốn NL chế biến</small><b>${f(d.pv)}đ</b><span>${d.P.length} mặt hàng</span></div>
    <div class="svc tot"><small>💰 Tổng giá vốn tồn kho</small><b>${f(d.tv)}đ</b><span>thô + chế biến</span></div>
    <div class="svc ${d.wv>0?'bad':''}"><small>🗑 Hao hụt · ${SPL[sp]}</small><b>${f(d.wv)}đ</b><span>${d.W.length} lần ghi</span></div>
    <div class=svc><small>🍹 SP dự kiến (NL chế biến)</small><b>${f(d.ea)} ly</b><span>pha được ngay</span></div>
    <div class=svc><small>🍹 SP dự kiến (NL thô)</small><b>${f(d.eb)} ly</b><span>nếu chế biến hết NL thô</span></div>
    <div class="svc ${d.low?'bad':''}"><small>⚠ Sắp hết</small><b>${d.low}</b><span>mặt hàng dưới mức cảnh báo</span></div>
    <div class=svc><small>💵 Doanh thu dự kiến</small><b>${f(d.er)}đ</b><span>lãi ≈ ${f(d.er-d.ec)}đ</span></div>
  </div>
  ${bar(cats([...d.R.map(catOf),...d.P.map(catOf)]))}<div id=klst>${sumLists(d)}</div>
  <p class=mu>Mỗi món tính riêng từ tồn hiện có; các món dùng chung nguyên liệu nên không cộng dồn được hết cùng lúc.</p>
  <div class=svs><h3>🗑 Hao hụt</h3><span>${f(d.wv)}đ</span></div>${spTabs()}
  ${WL.length?`<div class=rtw><table class=rtb><thead><tr><th>Nguyên liệu</th><th class=r>Số lần</th><th class=r>Số lượng hao</th><th class=r>Chi phí hao hụt</th></tr></thead><tbody>${WL.map(([id,x])=>{const m=mat(id);return `<tr><td><b>${E(m?m.name:'(đã xóa)')}</b></td><td class=r data-l="Số lần">${x.n}</td><td class=r data-l="Số lượng hao"><b>${m?fq(x.q):''}</b> ${m?E(ul(m.unit)):''}</td><td class=r data-l="Chi phí"><b class=red>${f(x.c)}đ</b><span class=sb2 style="--c:#c0392b"><i style="width:${Math.max(2,x.c/wmx*100)}%"></i></span></td></tr>`}).join('')}</tbody><tfoot><tr><td>Tổng</td><td class=r>${d.W.length}</td><td></td><td class=r><b>${f(d.wv)}đ</b></td></tr></tfoot></table></div><p class=mu>Trong đó từ kiểm kho: <b>${f(wck)}đ</b> · hao hụt lẻ (đổ, hỏng…): <b>${f(d.wv-wck)}đ</b></p>`:'<p class=mu>Chưa có hao hụt trong kỳ này.</p>'}
  ${nxt('raw','Về bước 1: NL thô')}`}

/* ================= THỐNG KÊ (trong tab Báo cáo): bán chạy, hao hụt, lợi nhuận, giá vốn, chi phí phát sinh ================= */
function vStats(){const c=calc(),M={},WM={},EM={};
  c.o.forEach(o=>o.items.forEach(i=>{const x=M[i.n]=M[i.n]||{n:i.n,q:0,r:0,c:0,id:i.id};x.q+=i.q;x.r+=i.q*i.price;x.c+=i.q*i.cost}));
  c.w.forEach(w=>{const k=w.m;WM[k]=(WM[k]||0)+w.c});c.e.forEach(e=>{EM[e.name]=(EM[e.name]||0)+e.amt});
  const T=Object.values(M).sort((a,b)=>b.q-a.q),tq=sum(T,x=>x.q),mq=T.length?T[0].q:1,
    W=Object.entries(WM).sort((a,b)=>b[1]-a[1]),Ex=Object.entries(EM).sort((a,b)=>b[1]-a[1]),
    pct=(a,b)=>b?fq(a/b*100,1)+'%':'0%',bar=(v,m,col)=>`<span class=sb2${col?` style="--c:${col}"`:''}><i style="width:${m?Math.max(2,v/m*100):0}%"></i></span>`;
  return `<div class=svs style="margin-top:18px"><h3>📈 Thống kê</h3><span>${({day:'Hôm nay','7':'7 ngày',month:'Tháng này',all:'Tất cả'})[rg]}</span></div>
  <div class=svk>
    <div class="svc tot"><small>💰 Tổng lợi nhuận ròng</small><b class="${c.net<0?'red':''}">${f(c.net)}đ</b><span>${pct(c.net,c.rev)} doanh thu</span></div>
    <div class=svc><small>📊 Lãi gộp</small><b class=gr>${f(c.gp)}đ</b><span>${pct(c.gp,c.rev)} doanh thu</span></div>
    <div class=svc><small>🧾 Tổng giá vốn bán</small><b>${f(c.cg)}đ</b><span>${pct(c.cg,c.rev)} doanh thu</span></div>
    <div class="svc ${c.wc>0?'bad':''}"><small>🗑 Chi phí hao hụt</small><b>${f(c.wc)}đ</b><span>${pct(c.wc,c.rev)} doanh thu</span></div>
    <div class=svc><small>💸 Chi phí phát sinh</small><b>${f(c.ec)}đ</b><span>${c.e.length} khoản</span></div>
    <div class=svc><small>🥤 Số ly đã bán</small><b>${f(tq)}</b><span>${c.o.length} đơn · ${f(c.rev)}đ</span></div>
  </div>
  <div class=svs><h3>🔥 Danh mục bán chạy</h3></div>
  ${T.length?`<div class=rtw><table class=rtb><thead><tr><th>#  Món</th><th class=r>Số ly</th><th class=r>Doanh thu</th><th class=r>Giá vốn</th><th class=r>Lãi</th></tr></thead><tbody>${T.slice(0,10).map((x,i)=>`<tr><td><div class=rtn><span class="rk r${i+1}">${i+1}</span><span><b>${E(x.n)}</b>${bar(x.q,mq,'#c99a2e')}</span></div></td><td class=r data-l="Số ly"><b>${f(x.q)}</b><small>${pct(x.q,tq)}</small></td><td class=r data-l="Doanh thu">${f(x.r)}đ</td><td class=r data-l="Giá vốn">${f(x.c)}đ</td><td class="r gr" data-l="Lãi"><b>${f(x.r-x.c)}đ</b></td></tr>`).join('')}</tbody></table></div>`:'<p class=mu>Chưa có đơn trong kỳ này.</p>'}
  <div class=svs><h3>🗑 Chi phí hao hụt</h3><span>${f(c.wc)}đ</span></div>
  ${W.length?`<div class=rtw><table class=rtb><tbody>${W.slice(0,8).map(([id,v])=>{const m=mat(id);return `<tr><td><b>${E(m?m.name:'(đã xóa)')}</b>${bar(v,W[0][1]||1,'#c0392b')}</td><td class=r><b class=red>${f(v)}đ</b></td></tr>`}).join('')}</tbody></table></div>`:'<p class=mu>Chưa có hao hụt trong kỳ này.</p>'}
  <div class=svs><h3>💸 Chi phí phát sinh</h3><span>${f(c.ec)}đ</span></div>
  ${Ex.length?`<div class=rtw><table class=rtb><tbody>${Ex.map(([n,v])=>`<tr><td><b>${E(n)}</b>${bar(v,Ex[0][1]||1,'#6b6a55')}</td><td class=r><b>${f(v)}đ</b></td></tr>`).join('')}</tbody></table></div>`:'<p class=mu>Chưa có chi phí phát sinh trong kỳ này.</p>'}
  <div class=kact style="margin-top:10px"><button class=b onclick="setKs('sum')">📦 Xem tổng tồn kho</button></div>`}
const rep0=V.rep;V.rep=function(){return rep0()+vStats()};

/* ================= TAB ĐƠN: xếp theo thời gian tạo (cũ trên, mới dưới) · quẹt phải để trả món · ấn giữ để xem bill ================= */
let os='wait';
window.setOs=k=>{os=k;go()};
window.serveOrder=k=>{const o=S.orders[k];if(!o)return;o.done=Date.now();save();cm();os='wait';go()};
window.unserveOrder=k=>{const o=S.orders[k];if(!o||!confirm('Đưa đơn này về "Chờ trả"?'))return;delete o.done;save();cm();go()};
const swipe=k=>`<div class=sw data-k=${k}><div class=swf></div><span class=swt>Quẹt sang phải để trả món</span><div class=swk>➜</div></div>`;
V.ord=function(){fix();const all=S.orders.slice().sort((a,b)=>a.t-b.t),W=all.filter(o=>!o.done),R=all.filter(o=>o.done),L=os=='done'?R:W;
  let d='',h='';
  L.forEach(o=>{const day=D(o.t);if(day!=d){d=day;const dl=L.filter(x=>D(x.t)==day);h+=`<div class="row sp" style="margin-top:14px"><b>${day}</b><span class=mu>${dl.length} đơn · ${f(sum(dl,x=>x.total))}đ</span></div>`}
    const k=S.orders.indexOf(o);
    h+=`<div class="card ordc"><div class="row sp ordt" data-hold="bill(S.orders[${k}])"><span><b>#${k+1}</b> · ${T(o.t)}${o.done?' · <small class=mu>trả '+T(o.done)+'</small>':''}<br><small class=mu>${E(o.items.map(i=>i.n+' x'+i.q).join(', ')).slice(0,70)}</small></span><b>${f(o.total)}</b></div>
    ${o.done?`<div class="row sp ordf"><span class=gr>✅ Đã trả món</span><button class="b s" onclick="unserveOrder(${k})">↩ Hoàn tác</button></div>`:swipe(k)}</div>`});
  return `<div class=tabs><button class="b s ${os=='wait'?'on':''}" onclick="setOs('wait')">⏳ Chờ trả (${W.length})</button><button class="b s ${os=='done'?'on':''}" onclick="setOs('done')">✅ Đã trả (${R.length})</button></div><p class=mu style=margin:0>👆 Ấn giữ một đơn để xem bill${os=='wait'?' · quẹt ➜ sang phải để trả món':''}</p>`+
    (h||`<p class=mu style=margin-top:14px>${os=='done'?'Chưa có đơn nào đã trả.':'Không có đơn nào đang chờ trả.'}</p>`)};

/* ================= BÁN HÀNG: ấn giữ để nhập số lượng nhiều ================= */
/* tìm id món từ thẻ món (.pc) hoặc nút số lượng trong giỏ (.q) — không phụ thuộc cách theme.js/mobile.js vẽ lại thẻ */
const holdOf=t=>{const el=t.closest('[data-hold]');if(el)return el.dataset.hold;
  const pc=t.closest('.pc');if(pc){const m=/add\('([^']+)'\)/.exec(pc.getAttribute('onclick')||'');if(m)return "qtyF('"+m[1]+"')"}
  const q=t.closest('.q');if(q){const m=/qty\('([^']+)'/.exec(q.innerHTML);if(m)return "qtyF('"+m[1]+"',1)"}return ''};
window.qtyF=(id,set)=>{const p=prod(id);if(!p)return;const x=C.find(c=>c.id==id),cur=x?x.q:0;
  modal(`<h3>${E(p.name)}</h3><p class=mu>${set?'Đặt số lượng trong giỏ (đang có '+cur+' ly)':'Thêm vào giỏ bao nhiêu ly?'}</p>
  <div class=stepper><button type=button data-d=-1>−</button><input id=qn type=number value="${set?cur:1}"><button type=button data-d=1>+</button></div>
  <div class=kchips style="margin:10px 0">${[1,2,3,5,10,20,50].map(n=>`<button type=button data-n=${n}>${n}</button>`).join('')}</div>
  <div class=row><button class=b onclick=cm()>Hủy</button><button class="b p" id=qok>${set?'Cập nhật':'Thêm vào giỏ'}</button></div>`);
  const md=M(),i=md.querySelector('#qn');
  md.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{i.value=Math.max(0,Math.floor((+i.value||0)+ +b.dataset.d))});
  md.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{i.value=+b.dataset.n});
  md.querySelector('#qok').onclick=()=>{const n=Math.max(0,Math.floor(+i.value||0));
    if(set){C=C.filter(c=>c.id!=id);if(n>0)C.push({id,q:n})}else if(n>0){const y=C.find(c=>c.id==id);y?y.q+=n:C.push({id,q:n})}
    if(!C.length)open=false;cm();go()}};

/* ================= ẤN GIỮ (data-hold) · giữ nút +/− để tăng nhanh · quẹt ➜ để xác nhận ================= */
let lpT=null,rpT=null,rpI=null,lpF=false,lx=0,ly=0;
const lpStop=()=>{clearTimeout(lpT);clearTimeout(rpT);clearInterval(rpI)};
document.addEventListener('pointerdown',e=>{const t=e.target;if(!t.closest)return;lpStop();lpF=false;lx=e.clientX;ly=e.clientY;
  const hc=holdOf(t),st=t.closest('.stepper button');
  if(hc)lpT=setTimeout(()=>{lpF=true;if(navigator.vibrate)navigator.vibrate(25);try{new Function(hc)()}catch(x){console.error(x)}},500);
  if(st)rpT=setTimeout(()=>{lpF=true;let n=0;rpI=setInterval(()=>{st.click();if(++n>15)st.click()},100)},450)},true);
document.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-lx)>10||Math.abs(e.clientY-ly)>10)clearTimeout(lpT)},true);
['pointerup','pointercancel'].forEach(v=>document.addEventListener(v,()=>{lpStop();setTimeout(()=>{lpF=false},350)},true));
document.addEventListener('click',e=>{if(lpF&&e.isTrusted){e.stopPropagation();e.preventDefault();lpF=false}},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('[data-hold],.pc,.q,.stepper button,.swk'))e.preventDefault()});
document.addEventListener('pointerdown',e=>{const kn=e.target.closest&&e.target.closest('.swk');if(!kn)return;const tr=kn.parentNode,max=tr.clientWidth-kn.offsetWidth-6;let x0=e.clientX,dx=0;
  try{kn.setPointerCapture(e.pointerId)}catch(x){}kn.style.transition='none';
  const mv=ev=>{dx=Math.max(0,Math.min(max,ev.clientX-x0));kn.style.transform='translateX('+dx+'px)';tr.style.setProperty('--p',max?dx/max:0)};
  const up=()=>{kn.removeEventListener('pointermove',mv);kn.removeEventListener('pointerup',up);kn.removeEventListener('pointercancel',up);kn.style.transition='';
    if(dx>=max*.85){kn.style.transform='translateX('+max+'px)';tr.style.setProperty('--p',1);tr.classList.add('ok');setTimeout(()=>serveOrder(+tr.dataset.k),180)}else{kn.style.transform='';tr.style.setProperty('--p',0)}};
  kn.addEventListener('pointermove',mv);kn.addEventListener('pointerup',up);kn.addEventListener('pointercancel',up)});

window.playP=id=>{const p=prod(id);if(!p||!p.steps||!p.steps.length||!window.runSteps)return;
  runSteps({title:p.name,steps:p.steps,k:1,intro:p.rc.map(r=>{const x=mat(r.m);if(!x)return'';const u=ru(r,x);return x.name+': {'+fq(cv(r.q,x.unit,u))+' '+ul(u)+'}'}).filter(Boolean),doneLabel:'✅ Xong ly này'})};
window.KH={fq,fc,ln,cv,nu,ul,UN,nz,eqn,fix,ru,catOf,pickUI,stNorm};
go();
})();

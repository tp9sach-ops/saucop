/* SauCop — KHO & CÔNG THỨC (kho.js · nạp sau app.js, theme.js, cupfix.js)
   Tab Kho chia 4 bước bấm:
     ① NL thô            : thêm nguyên liệu thô (đơn vị g/kg/ml/lít/cái…, giá mua → giá cost/đơn vị), nhập hàng
     ② Công thức chế biến: chọn NL thô + khối lượng → chọn NL chế biến đầu ra, ra bao nhiêu g/lít → tổng cost.
                           Lưu 1 lần; lần sau chỉ bấm "Chế biến" + số mẻ là tự trừ NL thô, cộng NL chế biến.
     ③ Công thức pha chế : chọn món (menu bán) → thêm NL chế biến hoặc NL thô + số lượng → tự tính cost/ly, lãi.
     ④ Kiểm kho          : nhập tồn thực tế NL thô + NL chế biến → hao hụt, chi phí hao hụt, % (so với lượng dùng theo bán),
                           lưu lịch sử ngày/giờ; tồn kho cập nhật theo thực tế, hao hụt vào báo cáo.
   Tab Món: giá cost, lãi, số ly dự kiến theo NL chế biến và theo NL thô.
   Mọi ô số trong app: tự phân cách nghìn bằng dấu chấm, thập phân bằng dấu phẩy (gõ "." cũng thành ",").
   Bill: mỗi món có hình ly 3D, chạm để xem hình + tên + công thức pha chế.
   Dữ liệu mới: S.preps (lịch sử chế biến), S.checks (lịch sử kiểm kho); dòng công thức {m,q,u}: q theo đơn vị gốc của NL, u = đơn vị hiển thị. */
(function(){
/* ---------- dữ liệu ---------- */
function fix(){['mats','prods','orders','buys','exps','waste','preps','checks'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});
  S.mats.forEach(m=>{m.rc=m.rc||[];if(!(m.y>0))m.y=1;m.stock=+m.stock||0;m.cost=+m.cost||0;m.min=+m.min||0});S.prods.forEach(p=>p.rc=p.rc||[])}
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
    m.stock/=k;m.cost*=k;m.min/=k;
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

/* ---------- trình nhập dòng nguyên liệu (dùng cho chế biến & pha chế) ---------- */
function rowsUI(box,R,src,upd){
  const rc=r=>{const m=mat(r.m);return m?'= '+fc(r.q*m.cost)+'đ':''};
  const one=(r,i)=>{const m=mat(r.m)||{unit:'',cost:0};if(!r.u||!uList(m.unit).includes(nu(r.u)))r.u=dU(m);const dq=+cv(r.q,m.unit,r.u).toFixed(4);
    return `<div class=rw data-i=${i}><div class=rh><span class=rn>${i+1}</span><select data-k=m>${src(r.m)}</select><button type=button class=rx data-x=1 aria-label="Xóa">✕</button></div><div class=rq><input type=number data-k=q value="${dq||''}" placeholder="Số lượng"><div class=us>${uList(m.unit).map(x=>`<button type=button data-u="${x}" class="${x==nu(r.u)?'on':''}">${E(ul(x))}</button>`).join('')}</div></div><small class=rc>${rc(r)}</small></div>`};
  const draw=()=>{box.innerHTML=R.length?R.map(one).join(''):'<p class=mu>Chưa có nguyên liệu — bấm "+ Thêm" bên dưới.</p>';upd()};
  box.oninput=e=>{const t=e.target,w=t.closest('.rw');if(!w||t.dataset.k!='q')return;const r=R[+w.dataset.i],m=mat(r.m);r.q=cv(+t.value||0,r.u,m?m.unit:r.u);w.querySelector('.rc').textContent=rc(r);upd()};
  box.onchange=e=>{const t=e.target,w=t.closest('.rw');if(!w||t.dataset.k!='m')return;const r=R[+w.dataset.i],o=mat(r.m),dq=o?cv(r.q,o.unit,r.u):0,m=mat(t.value);r.m=t.value;if(m){r.u=dU(m);r.q=cv(dq,r.u,m.unit)}draw()};
  box.onclick=e=>{const t=e.target,w=t.closest('.rw');if(!w)return;const i=+w.dataset.i,r=R[i];
    if(t.dataset.x){R.splice(i,1);draw()}
    else if(t.dataset.u){const m=mat(r.m);if(m){const dq=cv(r.q,m.unit,r.u);r.u=t.dataset.u;r.q=cv(dq,r.u,m.unit)}draw()}};
  return draw}

/* ================= TAB KHO: 4 BƯỚC ================= */
let ks='raw';
window.setKs=k=>{ks=k;tab='stk';open=false;go()};
const STEPS=[['raw','1','NL thô','🌿'],['prep','2','Chế biến','🧪'],['mix','3','Pha chế','🍹'],['chk','4','Kiểm kho','📋']];
V.stk=function(){fix();refreshPrep();
  return `<div class=kst>${STEPS.map(s=>`<button class="${ks==s[0]?'on':''}" onclick="setKs('${s[0]}')"><em>${s[1]}</em><span>${s[3]}</span>${s[2]}</button>`).join('')}</div>`+({raw:vRaw,prep:vPrep,mix:vMix,chk:vChk}[ks]||vRaw)()};
const nxt=(k,t)=>`<button class="b knx" onclick="setKs('${k}')">${t} ›</button>`;

/* ----- ① NL THÔ ----- */
function vRaw(){const L=S.mats.filter(m=>m.kind!='prep');
  return `<div class=kact><button class="b p" onclick="rawF()">+ Nguyên liệu thô</button><button class=b onclick="buyF()">📥 Nhập hàng</button></div>
  <div class=klist>${L.map(m=>`<div class=kc onclick="matDet('${m.id}')"><div class=kci>${m.img?`<img src="${m.img}">`:'🌿'}</div><div class=kcb><b>${E(m.name)}</b><small>${per(m)}</small></div><div class="kcs ${m.stock<=m.min?'red':''}">${fq(m.stock)}<small>${E(ul(m.unit))}</small></div></div>`).join('')||'<div class=kempty>Chưa có nguyên liệu thô.<br>Bấm <b>+ Nguyên liệu thô</b> để thêm (VD: đường, sữa đặc, trà đen, dâu tây…).</div>'}</div>
  ${L.length?`<p class=mu>Tổng giá trị tồn NL thô: <b>${f(sum(L,m=>Math.max(0,m.stock)*m.cost))}đ</b> · Số đỏ = dưới mức cảnh báo</p>`:''}${nxt('prep','Bước 2: Công thức chế biến')}`}
window.rawF=function(id){fix();const m=id?mat(id):null,UL=['g','kg','ml','l','cái','gói','chai','hộp'];let U=m?nu(m.unit):'g';if(!UL.includes(U))UL.push(U);
  const bq=u=>u=='g'||u=='ml'?1000:1,q0=bq(U);
  modal(`<h3>🌿 ${m?'Sửa':'Thêm'} nguyên liệu thô</h3>
  <label>Tên nguyên liệu<input id=rn value="${E(m?m.name:'')}" placeholder="VD: Đường, Sữa đặc, Trà đen…"></label>
  <label>Đơn vị tính</label><div class="us wide" id=ru>${UL.map(u=>`<button type=button data-u="${E(u)}" class="${u==U?'on':''}">${E(ul(u))}</button>`).join('')}</div>
  <div class=stp><b>₫</b>Giá mua</div>
  <div class=pr2><label>Giá mua (đ)<input id=rp type=number inputmode=numeric value="${m?Math.round(m.cost*q0):''}" placeholder="VD: 25.000"></label><label>Cho số lượng<div class=rq><input id=rq type=number value="${q0}"><span class=ru2>${E(ul(U))}</span></div></label></div>
  <div class="card ksum" id=rs></div>
  <div class=pr2><label>Tồn hiện có<div class=rq><input id=rk type=number value="${m?+(+m.stock).toFixed(4):0}"><span class=ru2>${E(ul(U))}</span></div></label><label>Cảnh báo khi tồn ≤<div class=rq><input id=rm type=number value="${m?+(+m.min).toFixed(4):0}"><span class=ru2>${E(ul(U))}</span></div></label></div>
  <div class=row>${m?'<button class="b d" id=rdel>Xóa</button>':''}<button class=b onclick=cm()>Hủy</button><button class="b p" id=rsv>💾 Lưu</button></div>`);
  const md=M(),g=s=>md.querySelector(s);
  const upd=()=>{const p=+g('#rp').value||0,q=+g('#rq').value||0,c=q?p/q:0;let h=ln('Giá cost / '+ul(U),fc(c)+'đ','gr');if(U=='g')h+=ln('Giá cost / kg',f(c*1000)+'đ');if(U=='ml')h+=ln('Giá cost / lít',f(c*1000)+'đ');if(U=='kg')h+=ln('Giá cost / g',fc(c/1000)+'đ');if(U=='l')h+=ln('Giá cost / ml',fc(c/1000)+'đ');g('#rs').innerHTML=h};
  g('#ru').onclick=e=>{const u=e.target.dataset.u;if(!u||u==U)return;['#rq','#rk','#rm'].forEach(s=>{const el=g(s),v=+el.value||0;el.value=+cv(v,U,u).toFixed(4)});U=u;
    md.querySelectorAll('#ru button').forEach(b=>b.classList.toggle('on',b.dataset.u==u));md.querySelectorAll('.ru2').forEach(s=>s.textContent=ul(u));upd()};
  md.addEventListener('input',upd);
  g('#rsv').onclick=()=>{const n=g('#rn').value.trim();if(!n)return alert('Nhập tên nguyên liệu');const q=+g('#rq').value||0,p=+g('#rp').value||0,c=q>0?p/q:0;
    const v={name:n,stock:+g('#rk').value||0,cost:c,min:+g('#rm').value||0};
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
function vPrep(){const L=S.mats.filter(m=>m.kind=='prep'),H=S.preps.slice(-8).reverse();
  return `<div class=kact><button class="b p" onclick="prepEd()">+ Công thức chế biến</button></div>
  <div class=klist>${L.map(m=>{const c=sum(m.rc,r=>r.q*(mat(r.m)?.cost||0));return `<div class=kc2><div class=kch onclick="matDet('${m.id}')"><b>🧪 ${E(m.name)}</b><span class="kcs ${m.stock<=m.min?'red':''}">${fq(m.stock)}<small>${E(ul(m.unit))}</small></span></div>
    <small class=mu>1 mẻ: ${rcTxt(m)||'<i>chưa có công thức</i>'} → <b>ra ${fq(m.y)} ${E(ul(m.unit))}</b></small>
    <div class=kcm><span>Cost / mẻ<b>${f(c)}đ</b></span><span>Cost / đơn vị<b>${per(m)}</b></span></div>
    <div class=kact><button class="b p kbig2" onclick="prepRun('${m.id}')">🧪 Chế biến</button><button class=b onclick="prepEd('${m.id}')">✎ Sửa</button></div></div>`}).join('')||'<div class=kempty>Chưa có công thức chế biến.<br>VD: <b>Cốt trà dâu</b> = Dâu 500 g + Đường 200 g + Nước 1 lít → ra 1,5 lít.</div>'}</div>
  ${H.length?`<h3 class=kh>Chế biến gần đây</h3><div class=card><table>${H.map(x=>{const m=mat(x.m);return `<tr><td>${DT(x.t)}</td><td>${E(m?m.name:'?')}</td><td class=r>${fq(x.b)} mẻ → ${fq(x.out)} ${E(m?ul(m.unit):'')}</td><td class=r>${f(x.c)}đ</td></tr>`}).join('')}</table></div>`:''}${nxt('mix','Bước 3: Công thức pha chế')}`}
window.prepEd=function(id){fix();const raws=S.mats.filter(x=>x.kind!='prep'&&x.id!=id);if(!raws.length){alert('Chưa có nguyên liệu thô — thêm ở bước ① trước.');return setKs('raw')}
  const m=id?mat(id):null,R=(m?m.rc:[]).filter(r=>mat(r.m)).map(r=>({...r})),OU=['g','kg','ml','l'];let UO=m?nu(m.unit):'g';if(!OU.includes(UO))OU.push(UO);
  modal(`<h3>🧪 ${m?'Sửa':'Tạo'} công thức chế biến</h3>
  <div class=stp><b>1</b>Nguyên liệu thô đầu vào (1 mẻ)</div><div id=kr></div><button type=button class="b s kadd" id=ka>+ Thêm nguyên liệu thô</button>
  <div class=stp><b>2</b>Nguyên liệu chế biến (đầu ra)</div>
  <label>Tên nguyên liệu chế biến<input id=kn value="${E(m?m.name:'')}" placeholder="VD: Cốt trà dâu, Sữa pha sẵn…" list=kdl><datalist id=kdl>${S.mats.filter(x=>x.kind=='prep').map(x=>`<option value="${E(x.name)}">`).join('')}</datalist></label>
  <label>Thu được bao nhiêu (1 mẻ)</label><div class=rq><input id=ky type=number value="${m?+(+m.y).toFixed(4):''}" placeholder="Số lượng"><div class=us id=ku>${OU.map(u=>`<button type=button data-u="${E(u)}" class="${u==UO?'on':''}">${E(ul(u))}</button>`).join('')}</div></div>
  <div class=stp><b>3</b>Tổng giá cost</div><div class="card ksum" id=ks></div>
  <div class=row>${m?'<button class="b d" id=kdel>Xóa</button>':''}<button class=b onclick=cm()>Hủy</button><button class="b p" id=ksv>💾 Lưu công thức</button></div>`);
  const md=M(),g=s=>md.querySelector(s),src=sel=>raws.map(x=>`<option value="${x.id}"${x.id==sel?' selected':''}>${E(x.name)} (${E(ul(x.unit))})</option>`).join('');
  const upd=()=>{const c=sum(R,r=>r.q*(mat(r.m)?.cost||0)),y=+g('#ky').value||0,cu=y?c/y:0;
    let h=ln('Tổng cost 1 mẻ',f(c)+'đ')+ln('Thu được',y?fq(y)+' '+ul(UO):'—')+ln('Cost / '+ul(UO),y?fc(cu)+'đ':'—','gr');
    if(y&&(UO=='g'||UO=='ml'))h+=ln('Cost / 1 '+(UO=='g'?'kg':'lít'),f(cu*1000)+'đ');if(y&&(UO=='kg'||UO=='l'))h+=ln('Cost / 1 '+(UO=='kg'?'g':'ml'),fc(cu/1000)+'đ');g('#ks').innerHTML=h};
  const draw=rowsUI(g('#kr'),R,src,upd);
  g('#ka').onclick=()=>{R.push({m:raws[0].id,q:0});draw()};
  g('#ku').onclick=e=>{const u=e.target.dataset.u;if(!u)return;UO=u;md.querySelectorAll('#ku button').forEach(b=>b.classList.toggle('on',b.dataset.u==u));upd()};
  g('#ky').addEventListener('input',upd);
  g('#ksv').onclick=()=>{const n=g('#kn').value.trim(),y=+g('#ky').value||0,rc=R.filter(r=>r.q>0&&mat(r.m)).map(r=>({m:r.m,q:r.q,u:r.u}));
    if(!rc.length)return alert('Thêm ít nhất 1 nguyên liệu thô và nhập số lượng');if(!n)return alert('Nhập tên nguyên liệu chế biến');if(y<=0)return alert('Nhập khối lượng / thể tích thu được');
    const c=sum(rc,r=>r.q*mat(r.m).cost);let x=m||S.mats.find(z=>z.kind=='prep'&&eqn(z.name)==eqn(n));
    if(x){if(nu(x.unit)!=UO)reUnit(x,UO);Object.assign(x,{name:n,kind:'prep',y,rc});if(x.stock<=0)x.cost=c/y}
    else{x={id:uid(),name:n,kind:'prep',unit:UO,stock:0,cost:c/y,min:0,y,rc,img:''};S.mats.push(x)}
    save();cm();go();if(!m&&confirm('Đã lưu công thức "'+n+'".\nChế biến mẻ đầu tiên ngay?'))prepRun(x.id)};
  if(m)g('#kdel').onclick=()=>delMat(id);
  if(!R.length)R.push({m:raws[0].id,q:0});draw()};
/* bấm Chế biến: nhập số mẻ (hoặc lượng muốn ra) → trừ NL thô, cộng NL chế biến */
window.prepRun=function(id){fix();const m=mat(id);if(!m)return;if(!m.rc.length)return prepEd(id);
  const U=ul(m.unit),users=S.prods.filter(p=>p.rc.some(r=>r.m==id&&r.q>0));
  modal(`<h3>🧪 Chế biến: ${E(m.name)}</h3><p class=mu>Công thức đã lưu: 1 mẻ ra <b>${fq(m.y)} ${E(U)}</b> · tồn hiện có ${fq(m.stock)} ${E(U)}</p>
  <div class=pr2><label>Số mẻ<div class=stepper><button type=button data-d=-1>−</button><input id=kb type=number value=1><button type=button data-d=1>+</button></div></label><label>Hoặc muốn ra (${E(U)})<input id=ko type=number value="${+(+m.y).toFixed(4)}"></label></div>
  <div id=kt></div><div class="card ksum" id=kss></div><div class=row><button class=b onclick=cm()>Hủy</button><button class="b p" id=kgo>✅ Xác nhận chế biến</button></div>`);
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
  md.querySelector('#kgo').onclick=()=>{const b=upd();if(b<=0)return alert('Nhập số mẻ');
    let c=0;const use=[];m.rc.forEach(r=>{const x=mat(r.m);if(x){const q=r.q*b;x.stock-=q;c+=q*x.cost;use.push([x.id,q])}});
    const o=Math.max(0,m.stock),n=m.y*b;m.cost=(o*m.cost+c)/(o+n)||0;m.stock+=n;S.preps.push({id:uid(),t:Date.now(),m:m.id,b,out:n,c,use});save();cm();go()};
  upd()};
window.prepF=id=>id?prepRun(id):setKs('prep');

/* ----- ③ CÔNG THỨC PHA CHẾ ----- */
function vMix(){
  return `<div class=kact><button class="b p" onclick="mixEd()">+ Công thức pha chế</button><button class=b onclick="tab='prd';go()">☕ Sản phẩm món</button></div>
  <div class=klist>${S.prods.map(p=>{const c=cost(p),pr=p.price;return `<div class=kc onclick="mixEd('${p.id}')"><div class=kci>${th(p,'p','sm')}</div><div class=kcb><b>${E(p.name)}</b><small>${p.rc.length?p.rc.map(r=>{const m=mat(r.m);if(!m)return'';const u=ru(r,m);return E(m.name)+' '+fq(cv(r.q,m.unit,u))+ul(u)}).filter(Boolean).join(' + '):'<span class=red>Chưa có công thức — chạm để thêm</span>'}</small></div><div class=kcs>${f(c)}đ<small>lãi ${pr?Math.round((pr-c)/pr*100):0}%</small></div></div>`}).join('')||'<div class=kempty>Chưa có món. Thêm món ở tab <b>Món</b> trước.</div>'}</div>${nxt('chk','Bước 4: Kiểm kho')}`}
window.mixEd=function(pid){fix();if(!S.prods.length)return alert('Chưa có sản phẩm. Thêm món ở tab Món trước.');if(!S.mats.length){alert('Chưa có nguyên liệu — thêm ở bước ① trước.');return setKs('raw')}
  let p=prod(pid)||S.prods.find(x=>!x.rc.length)||S.prods[0],R=[],draw;
  const src=sel=>{const P=S.mats.filter(m=>m.kind=='prep'),W=S.mats.filter(m=>m.kind!='prep'),o=x=>`<option value="${x.id}"${x.id==sel?' selected':''}>${E(x.name)} (${E(ul(x.unit))})</option>`;
    return (P.length?`<optgroup label="🧪 Nguyên liệu chế biến">${P.map(o).join('')}</optgroup>`:'')+(W.length?`<optgroup label="🌿 Nguyên liệu thô">${W.map(o).join('')}</optgroup>`:'')};
  const def=()=>(S.mats.find(m=>m.kind=='prep')||S.mats[0]).id;
  modal(`<h3>🍹 Công thức pha chế</h3><label>Sản phẩm (menu bán)<select id=xp>${S.prods.map(x=>`<option value="${x.id}"${x.id==p.id?' selected':''}>${E(x.name)} — ${f(x.price)}đ${x.rc.length?'':' (chưa có CT)'}</option>`).join('')}</select></label><div class=xpv id=xpv></div>
  <div class=stp><b>1</b>Nguyên liệu cho 1 ly (chế biến hoặc thô)</div><div id=xr></div><button type=button class="b s kadd" id=xa>+ Thêm nguyên liệu</button>
  <div class=stp><b>2</b>Giá cost & lợi nhuận</div><div class="card ksum" id=xs></div>
  <div class=row><button class=b onclick=cm()>Hủy</button><button class="b p" id=xsv>💾 Lưu công thức</button></div>`);
  const md=M(),g=s=>md.querySelector(s);
  const upd=()=>{const c=sum(R,r=>r.q*(mat(r.m)?.cost||0)),pr=p.price,t={rc:R},a=canP(t),b=canR(t);
    g('#xs').innerHTML=ln('Giá cost / ly',f(c)+'đ')+ln('Giá bán',f(pr)+'đ')+ln('Lợi nhuận / ly',f(pr-c)+'đ ('+(pr?Math.round((pr-c)/pr*100):0)+'%)',pr-c<0?'red':'gr')+(a?ln('Dự kiến theo NL chế biến','≈ '+f(a.n)+' ly'):'')+(b?ln('Dự kiến theo NL thô','≈ '+f(b.n)+' ly'):'')};
  const load=()=>{R=p.rc.filter(r=>mat(r.m)).map(r=>({...r}));if(!R.length)R.push({m:def(),q:0});
    g('#xpv').innerHTML=`${th(p,'p','sm')}<div><b>${E(p.name)}</b><small class=mu>${E(p.cat||'')} · giá bán ${f(p.price)}đ</small></div>`;draw=rowsUI(g('#xr'),R,src,upd);draw()};
  g('#xp').onchange=e=>{p=prod(e.target.value);load()};
  g('#xa').onclick=()=>{R.push({m:def(),q:0});draw()};
  g('#xsv').onclick=()=>{p.rc=R.filter(r=>r.q>0&&mat(r.m)).map(r=>({m:r.m,q:r.q,u:r.u}));save();cm();go()};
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
  <h3 class=kh>Lịch sử kiểm kho</h3><div class=card>${L.length?`<table><tr><th>Ngày giờ kiểm</th><th class=r>Mặt hàng</th><th class=r>Hao hụt</th><th class=r>%</th></tr>${L.map(c=>`<tr class=t onclick="ckDet('${c.id}')"><td>${DT(c.t)}</td><td class=r>${c.rows.length}</td><td class="r ${c.loss>0?'red':'gr'}">${f(c.loss)}đ</td><td class=r>${fq(c.pct,1)}%</td></tr>`).join('')}</table>`:'<p class=mu>Chưa có lần kiểm nào.</p>'}</div>`}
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
  <div class=row><button class=b onclick="cm();itemF('p','${id}')">✎ Sửa món</button><button class="b p" onclick="cm();mixEd('${id}')">🍹 Sửa công thức</button></div><div class=row><button class=b onclick=cm()>Đóng</button></div>`)};

/* ================= BILL: hình ly + chạm xem công thức ================= */
const pOf=i=>prod(i.id)||S.prods.find(p=>p.name==i.n);
window.bill=function(o,fresh){const k=S.orders.indexOf(o),g=sum(o.items,i=>i.cost*i.q);
  modal(`<div class=bill><div class="lg bl">${LOGOIMG}</div><h3 style="text-align:center">SAUCOP COFFEE</h3><p class=mu style="text-align:center">Hóa đơn #${k+1} · ${D(o.t)} ${T(o.t)}</p>
  ${o.items.map((i,j)=>{const p=pOf(i);return `<div class="li bli" onclick="billItem(${k},${j})">${p?th(p,'p','sm'):'<div class="th sm"><div class=em>🥤</div></div>'}<span>${E(i.n)} x${i.q}<br><small class=mu>${f(i.price)}đ</small></span><b>${f(i.q*i.price)}</b><i class=np>›</i></div>`}).join('')}
  ${o.disc?`<div class=li><span>Giảm giá</span><b>-${f(o.disc)}</b></div>`:''}<div class="row sp"><b>TỔNG</b><span class=tot>${f(o.total)}đ</span></div><p class=mu>${o.pay}</p><p style="text-align:center" class=mu>Cảm ơn quý khách!</p></div>
  <p class="mu np bhint">👆 Chạm vào món để xem hình & công thức pha chế</p>
  ${fresh?'':`<div class="card np" style="margin-top:10px"><div class="row sp"><span>Giá vốn</span><b>${f(g)}</b></div><div class="row sp"><span>Lãi gộp</span><b class=gr>${f(o.total-g)}</b></div></div>`}
  <div class=row>${fresh?'':`<button class="b d" onclick="delOrder(${k})">Xóa đơn</button>`}<button class=b onclick=print()>In bill</button><button class="b p" onclick=cm()>Đóng</button></div>`)};
window.billItem=function(k,j){const o=S.orders[k],i=o&&o.items[j];if(!i)return;const p=pOf(i)||{name:i.n},rc=i.rc&&i.rc.length?i.rc:(p.rc||[]).map(r=>[r.m,r.q,r.u]);
  modal(`<div class=bv><div class=bvs>SAUCOP</div>${big3(p)}<h2>${E(i.n)}</h2><div class=bvp>${f(i.price)}đ${i.q>1?' × '+i.q:''}</div></div>
  <b class=stp>🍹 Công thức pha chế (1 ly)</b>${rcTable(rc,1,false)}
  ${i.q>1&&rc.length?`<b class=stp>Tổng dùng cho ${i.q} ly</b>${rcTable(rc,i.q,false)}`:''}
  ${ln('Giá cost / ly',f(i.cost)+'đ')}${ln('Lãi / ly',f(i.price-i.cost)+'đ',i.price-i.cost<0?'red':'gr')}
  <div class=row><button class="b p" onclick=cm()>Đóng</button></div>`)};

go();
})();

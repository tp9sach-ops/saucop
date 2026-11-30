/* SauCop — quy.js (nạp sau learn.js): THANH TOÁN (nút Tiền mặt / Chuyển khoản, tiền khách đưa, tiền thối) + KIỂM QUỸ (đầu ngày / cuối ngày theo mệnh giá).
   - Tiền mặt: để trống "Tiền khách đưa" → hiểu là khách đưa đủ tiền (thối 0đ). Có nhập → hiểu là khách đưa tiền chẵn, app hiện tiền thối, thiếu thì không cho thanh toán.
   - Đơn lưu thêm: given (khách đưa), change (tiền thối), exact=1 nếu để trống (đưa đủ). Chuyển khoản: không có given/change.
   - Kiểm quỹ: S.cash = [{id:'q<yyyy-mm-dd>',day,open:{t,rows:[[mệnh giá,số tờ]],total,note},close:{t,rows,total,note,chi,exp,diff,cash,nCash,bank,nBank,hasOpen}}] (mỗi ngày 1 bản ghi).
     Dự kiến trong két = quỹ đầu ngày + tiền mặt bán trong ngày − chi tiền mặt từ quỹ. Lệch = đếm thực tế − dự kiến. Nút vào ở tab Báo cáo (đầu trang). */
(function(){
const DEN=[500000,200000,100000,50000,20000,10000,5000,2000,1000,500];
const z2=n=>String(n).padStart(2,'0');
const dk=t=>{const d=new Date(t);return d.getFullYear()+'-'+z2(d.getMonth()+1)+'-'+z2(d.getDate())};
const today=()=>dk(Date.now()),dstr=k=>String(k).split('-').reverse().join('/');
const A=()=>Array.isArray(S.cash)?S.cash:(S.cash=[]);
const rec=day=>A().find(r=>r.day==day);
const sumRows=rows=>sum(rows||[],r=>r[0]*r[1]);
const qOf=(rows,d)=>{const r=(rows||[]).find(x=>x[0]==d);return r?r[1]:0};
const isCash=o=>(o.pay||'Tiền mặt')=='Tiền mặt';
function info(day){const od=S.orders.filter(o=>dk(o.t)==day),co=od.filter(isCash),bo=od.filter(o=>!isCash(o));
  return{co,bo,cash:sum(co,o=>o.total),bank:sum(bo,o=>o.total),exp:sum((S.exps||[]).filter(e=>dk(e.t)==day),e=>e.amt)}}
const sg=n=>(n>0?'+':n<0?'−':'')+f(Math.abs(n))+'đ';

/* ---------- CSS ---------- */
const st=document.createElement('style');st.textContent=`
.pay2{margin:10px 0}.pay2 .pt{font-weight:800;margin-bottom:6px}
.pbtn{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pbtn button{padding:13px 6px;border-radius:14px;border:2px solid #e3dcc2;background:#fffdf5;font:inherit;font-weight:800;font-size:15px;cursor:pointer}
.pbtn button.on{background:#2f9e44;border-color:#2f9e44;color:#fff}
.qk{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.qk button{padding:9px 11px;border-radius:12px;border:1px solid #d8cfa8;background:#fff8dc;font:inherit;font-weight:700;cursor:pointer}
.chg{padding:10px 12px;border-radius:14px;font-weight:700;margin:6px 0}
.chg.ok{background:#e6f6e8;color:#1e7a2e}.chg.bad{background:#fde8e8;color:#b42318}.chg b{font-size:22px}
.qrows{margin:6px 0}
.qr{display:grid;grid-template-columns:84px 38px minmax(0,1fr) 38px 84px;gap:6px;align-items:center;margin:5px 0}
.qr>b{text-align:right}.qr input{text-align:center;width:100%;min-width:0}
.qm{height:38px;border-radius:10px;border:1px solid #d8cfa8;background:#fff8dc;font-size:20px;font-weight:800;cursor:pointer}
.qs{font-size:12px;opacity:.75;text-align:right}
.qtot b{font-size:22px}
.qw{background:#fff1f0;border:1px solid #f4b4ae;color:#a12a20;border-radius:12px;padding:8px 10px;margin:6px 0;font-size:14px}
.qw.i{background:#fff8e1;border-color:#f0d58a;color:#7a5b00}
.qw.g{background:#e6f6e8;border-color:#a8d9b0;color:#1e7a2e}
.qcard{margin:0 0 14px}.qcard h3{margin:0 0 6px}
.qbig{font-size:20px;font-weight:800}
.qh{display:flex;justify-content:space-between;gap:8px;padding:8px 2px;border-top:1px solid #eee6c8;cursor:pointer}
.qb{display:inline-block;padding:2px 8px;border-radius:99px;font-size:12px;font-weight:800}
.qb.ok{background:#e6f6e8;color:#1e7a2e}.qb.bad{background:#fde8e8;color:#b42318}.qb.na{background:#f1ecd6;color:#7a6a2a}
`;document.head.appendChild(st);

/* ---------- THANH TOÁN ---------- */
window.cashIn=0;window.cashTot=0;
const chgH=tot=>{const g=window.cashIn;
  if(!g)return `<div class="chg ok">Khách đưa đủ tiền · thối <b>0đ</b></div>`;
  if(g>=tot)return `<div class="chg ok">Khách đưa ${f(g)}đ · TIỀN THỐI: <b>${f(g-tot)}đ</b></div>`;
  return `<div class="chg bad">Khách đưa ${f(g)}đ · còn thiếu <b>${f(tot-g)}đ</b></div>`};
const quick=tot=>{if(tot<=0)return '';const s=new Set();s.add(Math.ceil(tot/10000)*10000);[10000,20000,50000,100000,200000,500000].filter(d=>d>=tot).slice(0,3).forEach(d=>s.add(d));s.add(tot);
  const L=[...s].filter(a=>a>=tot).sort((a,b)=>a-b).slice(0,5);
  return `<button type=button onclick="cashSet(0,1)">Đưa đủ</button>`+L.map(a=>`<button type=button onclick="cashSet(${a},1)">${f(a)}</button>`).join('')};
window.cashSet=function(v,upd){window.cashIn=Math.max(0,Math.round(+v||0));
  if(upd){const e=document.getElementById('cin');if(e)e.value=window.cashIn||''}
  const c=document.getElementById('chg');if(c)c.innerHTML=chgH(window.cashTot)};
window.setPay=function(v){pay=v;if(v!='Tiền mặt')window.cashIn=0;go()};
function payBlock(tot){const cash=pay=='Tiền mặt';window.cashTot=tot;
  let h=`<div class=pay2><div class=pt>Hình thức thanh toán</div><div class=pbtn><button type=button class="${cash?'on':''}" onclick="setPay('Tiền mặt')">💵 Tiền mặt</button><button type=button class="${cash?'':'on'}" onclick="setPay('Chuyển khoản')">🏦 Chuyển khoản</button></div>`;
  if(cash){h+=`<label>Tiền khách đưa (đ) <small class=mu>— để trống = khách đưa đủ</small><input id=cin type=number inputmode=numeric value="${window.cashIn||''}" placeholder="VD: 100.000" oninput="cashSet(this.value)"></label><div class=qk>${quick(tot)}</div><div id=chg>${chgH(tot)}</div>`;
    if(!rec(today())||!rec(today()).open)h+=`<p class=mu>⚠ Chưa nhập quỹ đầu ngày — vào Báo cáo › Kiểm quỹ.</p>`}
  else h+=`<p class=mu>Chuyển khoản: kiểm tra tin nhắn ngân hàng đã nhận đủ tiền rồi mới bấm THANH TOÁN.</p>`;
  return h+'</div>'}
const _cart=cart;
cart=function(s){if(!C.length)window.cashIn=0;let h=_cart(s);
  h=h.replace(/<label>Thanh toán<select[\s\S]*?<\/select><\/label>/,'');
  const tot=Math.max(0,s-disc),k=h.lastIndexOf('<div class=row><button class=b onclick="C=[];disc=0');
  return k<0?h+payBlock(tot):h.slice(0,k)+payBlock(tot)+h.slice(k)};
window.checkout=function(){if(!C.length)return;
  const items=C.map(x=>{const p=prod(x.id);return{id:x.id,n:p.name,q:x.q,price:p.price,cost:cost(p),rc:p.rc.map(r=>[r.m,r.q,r.u])}});
  const s=sum(items,i=>i.q*i.price),o={id:uid(),t:Date.now(),items,disc:Math.min(disc,s),total:Math.max(0,s-disc),pay};
  if(pay=='Tiền mặt'){const g=window.cashIn;
    if(g&&g<o.total){alert('Khách đưa chưa đủ: còn thiếu '+f(o.total-g)+'đ.\nNhập lại số tiền khách đưa, hoặc xóa ô đó nếu khách đưa đủ.');return}
    o.given=g||o.total;o.change=o.given-o.total;if(!g)o.exact=1}
  items.forEach(i=>i.rc.forEach(r=>{const m=mat(r[0]);if(m)m.stock-=r[1]*i.q}));
  S.orders.push(o);save();C=[];disc=0;open=false;window.cashIn=0;go();bill(o,true)};
/* bill: ghi rõ khách đưa / tiền thối */
const _bill=window.bill;
window.bill=function(o,fresh){_bill(o,fresh);try{if(o.given==null)return;const m=M(),p=[...m.querySelectorAll('.bill p.mu')].find(x=>x.textContent.trim()==o.pay);if(!p)return;
  p.innerHTML=E(o.pay)+(o.exact?' · Khách đưa đủ tiền':' · Khách đưa <b>'+f(o.given)+'đ</b> · Thối <b>'+f(o.change)+'đ</b>')}catch(e){}};

/* ---------- KIỂM QUỸ ---------- */
function warns(r,inf){const w=[],c=r.close;if(!c)return w;
  if(!r.open)w.push(['bad','Chưa nhập quỹ đầu ngày nên chưa đối chiếu chính xác được (quỹ đầu ngày được tính 0đ). Hãy nhập quỹ đầu ngày.']);
  const d=c.diff;
  if(d){const ad=Math.abs(d);w.push(['bad',(d<0?'THIẾU ':'THỪA ')+f(ad)+'đ so với dự kiến.']);
    if(DEN.includes(ad))w.push(['bad','Lệch đúng 1 tờ '+f(ad)+'đ → nghi thối nhầm tờ, hoặc đếm sót / đếm thừa 1 tờ.']);
    else if(ad%1000==0&&ad<=20000)w.push(['i','Lệch nhỏ — thường do thối nhầm hoặc làm tròn.']);
    w.push(['i',d<0?'Thiếu: kiểm tra đơn tiền mặt thối dư, khoản chi chưa ghi (Báo cáo › + Chi phí), nhập hàng trả tiền mặt, tiền lấy ra khỏi két.':'Thừa: kiểm tra đơn tiền mặt chưa ghi hoặc đã bị xóa, khách đưa dư chưa thối, tiền bỏ thêm vào két.'])}
  else w.push(['g','Quỹ khớp: đếm thực tế bằng dự kiến.']);
  const live=(r.open?r.open.total:0)+inf.cash-c.chi;
  if(live!=c.exp)w.push(['bad','Số liệu bán hàng đã đổi từ lúc kiểm quỹ (đơn thêm / xóa). Dự kiến hiện tại: '+f(live)+'đ, lúc kiểm quỹ: '+f(c.exp)+'đ. Nên kiểm quỹ lại.']);
  const af=inf.co.filter(o=>o.t>c.t).length;if(af)w.push(['i','Có '+af+' đơn tiền mặt phát sinh SAU lúc kiểm quỹ ('+T(c.t)+').']);
  const small=sum((c.rows||[]).filter(x=>x[0]<=20000),x=>x[0]*x[1]);if(small<200000)w.push(['i','Tiền lẻ (từ 20.000đ trở xuống) cuối ngày chỉ còn '+f(small)+'đ — chuẩn bị thêm tiền lẻ để thối cho ngày mai.']);
  return w}
const wH=w=>w.map(x=>`<div class="qw ${x[0]=='bad'?'':x[0]}">${x[0]=='bad'?'⚠ ':x[0]=='g'?'✅ ':'ℹ '}${E(x[1])}</div>`).join('');

window.quyForm=function(mode){const day=today(),r=rec(day)||{},cur=mode=='open'?r.open:r.close,inf=info(day),op=r.open,rows=cur?cur.rows:[];
  if(mode=='close'&&!op&&!confirm('Chưa nhập quỹ đầu ngày hôm nay.\nVẫn kiểm quỹ cuối ngày (quỹ đầu ngày tính 0đ)?'))return;
  const chi0=mode=='close'?(cur&&cur.chi!=null?cur.chi:inf.exp):0;
  modal(`<h3>${mode=='open'?'🌅 Quỹ đầu ngày':'🌙 Kiểm quỹ cuối ngày'}</h3><p class=mu>${dstr(day)} · nhập số tờ cho từng mệnh giá</p>
  <div class=qrows>${DEN.map(d=>`<div class=qr data-d=${d}><b>${f(d)}đ</b><button type=button class=qm data-s=-1>−</button><input type=number inputmode=numeric data-q value="${qOf(rows,d)||''}" placeholder="0"><button type=button class=qm data-s=1>+</button><span class=qs></span></div>`).join('')}</div>
  <div class="row sp qtot"><span>Tổng tiền</span><b id=qt>0đ</b></div>
  ${mode=='close'?`<label>Chi tiền mặt từ quỹ trong ngày (đ) <small class=mu>— đã điền sẵn từ mục Chi phí</small><input id=qchi type=number inputmode=numeric value="${chi0||''}"></label><div class=card id=qexp></div>`:''}
  <label>Ghi chú<input id=qnote value="${E((cur&&cur.note)||'')}"></label>
  <div class=row><button class=b onclick=cm()>Hủy</button><button class="b p" id=qok>Lưu</button></div>`);
  const md=M();
  const calc=()=>{const R=[];md.querySelectorAll('.qr').forEach(w=>{const d=+w.dataset.d,q=Math.max(0,Math.floor(+w.querySelector('[data-q]').value||0));w.querySelector('.qs').textContent=q?f(d*q)+'đ':'';if(q)R.push([d,q])});
    const tot=sumRows(R);md.querySelector('#qt').textContent=f(tot)+'đ';let chi=0,ex=0;
    if(mode=='close'){chi=+md.querySelector('#qchi').value||0;ex=(op?op.total:0)+inf.cash-chi;const df=tot-ex;
      md.querySelector('#qexp').innerHTML=`<div class="row sp"><span>Quỹ đầu ngày</span><b>${f(op?op.total:0)}đ</b></div><div class="row sp"><span>+ Tiền mặt bán (${inf.co.length} đơn)</span><b>${f(inf.cash)}đ</b></div><div class="row sp"><span>− Chi từ quỹ</span><b>${f(chi)}đ</b></div><div class="row sp"><span>= Dự kiến trong két</span><b>${f(ex)}đ</b></div><div class="row sp"><span>Đếm thực tế</span><b>${f(tot)}đ</b></div><div class="qw ${df?'':'g'}">${df?'⚠ '+(df<0?'THIẾU ':'THỪA ')+f(Math.abs(df))+'đ':'✅ Khớp quỹ'}</div>${inf.bo.length?`<small class=mu>Chuyển khoản ${inf.bo.length} đơn · ${f(inf.bank)}đ (không tính vào két — đối chiếu sao kê ngân hàng)</small>`:''}`}
    return{R,tot,chi,ex}};
  md.oninput=calc;
  md.onclick=e=>{const b=e.target.closest('.qm');if(!b)return;const i=b.parentNode.querySelector('[data-q]');i.value=Math.max(0,(+i.value||0)+(+b.dataset.s));calc()};
  calc();
  md.querySelector('#qok').onclick=()=>{const {R,tot,chi,ex}=calc(),note=md.querySelector('#qnote').value.trim();
    if(mode=='open'&&!R.length&&!confirm('Chưa nhập tờ tiền nào. Lưu quỹ đầu ngày = 0đ?'))return;
    let rr=rec(day);if(!rr){rr={id:'q'+day,day};A().push(rr)}
    rr[mode]=mode=='open'?{t:Date.now(),rows:R,total:tot,note}:{t:Date.now(),rows:R,total:tot,note,chi,exp:ex,diff:tot-ex,cash:inf.cash,nCash:inf.co.length,bank:inf.bank,nBank:inf.bo.length,hasOpen:rr.open?1:0};
    save();cm();go();if(mode=='close')quyView(day)}};

window.quyView=function(day){const r=rec(day);if(!r||!r.close&&!r.open)return;const inf=info(day),o=r.open,c=r.close;
  const rowsAll=DEN.filter(d=>qOf(o&&o.rows,d)||qOf(c&&c.rows,d));
  modal(`<h3>💵 Kiểm quỹ ${dstr(day)}</h3>
  ${o?`<div class="row sp"><span>🌅 Quỹ đầu ngày (${T(o.t)})</span><b>${f(o.total)}đ</b></div>`:'<div class="qw">⚠ Chưa nhập quỹ đầu ngày</div>'}
  <div class="row sp"><span>+ Tiền mặt bán hiện tại (${inf.co.length} đơn)</span><b>${f(inf.cash)}đ</b></div>
  ${c?`<div class="row sp"><span>− Chi từ quỹ</span><b>${f(c.chi)}đ</b></div><div class="row sp"><span>= Dự kiến trong két</span><b>${f(c.exp)}đ</b></div><div class="row sp"><span>🌙 Đếm thực tế (${T(c.t)})</span><b>${f(c.total)}đ</b></div><div class="row sp"><span>Chênh lệch</span><span class=qbig style="color:${c.diff?'#b42318':'#1e7a2e'}">${c.diff?sg(c.diff):'Khớp'}</span></div>${wH(warns(r,inf))}`:'<p class=mu>Chưa kiểm quỹ cuối ngày.</p>'}
  ${inf.bo.length?`<p class=mu>🏦 Chuyển khoản: ${inf.bo.length} đơn · ${f(inf.bank)}đ — đối chiếu sao kê ngân hàng (không nằm trong két).</p>`:''}
  ${rowsAll.length?`<b class=stp>Theo mệnh giá (số tờ)</b><table><tr><th>Mệnh giá</th><th class=r>Đầu ngày</th><th class=r>Cuối ngày</th><th class=r>Chênh</th></tr>${rowsAll.map(d=>{const a=qOf(o&&o.rows,d),b=qOf(c&&c.rows,d),df=b-a;return `<tr><td>${f(d)}đ</td><td class=r>${a}</td><td class=r>${c?b:'—'}</td><td class="r ${c&&df?(df<0?'red':'gr'):''}">${c?(df>0?'+':'')+df:''}</td></tr>`}).join('')}</table>`:''}
  ${inf.co.some(x=>x.given!=null&&!x.exact)?`<b class=stp>Đơn khách đưa tiền chẵn (kiểm tra tiền thối)</b><table><tr><th>Giờ</th><th class=r>Tổng</th><th class=r>Khách đưa</th><th class=r>Thối</th></tr>${inf.co.filter(x=>x.given!=null&&!x.exact).slice(-30).map(x=>`<tr><td>${T(x.t)}</td><td class=r>${f(x.total)}</td><td class=r>${f(x.given)}</td><td class=r>${f(x.change)}</td></tr>`).join('')}</table>`:''}
  ${(o&&o.note)||(c&&c.note)?`<p class=mu>📝 ${E([o&&o.note,c&&c.note].filter(Boolean).join(' · '))}</p>`:''}
  <div class=row>${day==today()?`<button class=b onclick="cm();quyForm('open')">Sửa đầu ngày</button><button class=b onclick="cm();quyForm('close')">${c?'Kiểm lại':'Kiểm cuối ngày'}</button>`:''}<button class="b p" onclick=cm()>Đóng</button></div>`)};

function quyCard(){const day=today(),r=rec(day)||{},inf=info(day),o=r.open,c=r.close;
  const ex=(o?o.total:0)+inf.cash-(c?c.chi:inf.exp);
  const hist=A().filter(x=>x.day!=day&&(x.open||x.close)).sort((a,b)=>a.day<b.day?1:-1).slice(0,7);
  return `<div class="card qcard"><h3>💵 Kiểm quỹ · hôm nay ${dstr(day)}</h3>
  <div class="row sp"><span>🌅 Quỹ đầu ngày</span><b>${o?f(o.total)+'đ':'<span class=red>chưa nhập</span>'}</b></div>
  <div class="row sp"><span>Tiền mặt bán (${inf.co.length} đơn)</span><b>${f(inf.cash)}đ</b></div>
  <div class="row sp"><span>Chuyển khoản (${inf.bo.length} đơn)</span><b>${f(inf.bank)}đ</b></div>
  <div class="row sp"><span>Dự kiến trong két (đã trừ chi ${f(c?c.chi:inf.exp)}đ)</span><b class=qbig>${f(ex)}đ</b></div>
  ${c?`<div class="row sp"><span>🌙 Đã kiểm lúc ${T(c.t)}</span><span class="qb ${c.diff?'bad':'ok'}">${c.diff?(c.diff<0?'THIẾU ':'THỪA ')+f(Math.abs(c.diff))+'đ':'Khớp'}</span></div>`:''}
  <div class=row><button class="b ${o?'':'p'}" onclick="quyForm('open')">${o?'✎ Sửa quỹ đầu ngày':'🌅 Nhập quỹ đầu ngày'}</button><button class="b ${o&&!c?'p':''}" onclick="quyForm('close')">${c?'🔄 Kiểm lại cuối ngày':'🌙 Kiểm quỹ cuối ngày'}</button></div>
  ${r.open||r.close?`<div class=row><button class=b onclick="quyView('${day}')">Xem chi tiết hôm nay</button></div>`:''}
  ${c&&c.diff?wH(warns(r,inf).slice(0,2)):''}
  ${hist.length?`<small class=mu>Các ngày trước</small>${hist.map(x=>`<div class=qh onclick="quyView('${x.day}')"><span>${dstr(x.day)}</span><span>${x.close?f(x.close.total)+'đ <span class="qb '+(x.close.diff?'bad':'ok')+'">'+(x.close.diff?sg(x.close.diff):'Khớp')+'</span>':'<span class="qb na">chưa kiểm cuối ngày</span>'}</span></div>`).join('')}`:''}</div>`}
const _rep=V.rep;V.rep=function(){return quyCard()+_rep()};
})();

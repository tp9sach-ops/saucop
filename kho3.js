/* SauCop — kho3.js (phiên 10 · nạp SAU quy.js)
   1) Bộ chọn nguyên liệu chia nhóm rõ ràng: 🧪 Dùng để pha chế (đã chế biến) · 🌿 NL thô (để chế biến) · 📦 Bao bì · 🎁 Bộ bao bì. Sửa lỗi chữ trắng.
   2) Công thức chế biến: mỗi thẻ có nút ✎ Sửa · 📋 Nhân bản · 🗑 Xóa. Chặn trùng tên khi lưu.
   3) Công thức pha chế: nút ✎ Sửa · 📋 Sao chép (sang 1 hoặc nhiều món rồi sửa/thay nguyên liệu) · 🗑 Xóa công thức · 📥 Lấy công thức từ món khác.
   4) Bước ⑥ "Bộ bao bì" (trà / cà phê / khác): gom nhiều bao bì thành 1 bộ, tự cộng giá cost; chọn 1 lần để thêm cả bộ vào công thức pha chế.
      Dữ liệu: S.bundles=[{id,name,grp:'tra'|'cf'|'khac',items:[{m,q}]}] (q theo đơn vị gốc của NL, cho 1 ly). Công thức vẫn lưu từng dòng NL → không đổi cách tính tồn kho / cost.
   5) Thanh toán tiền mặt: hàng mệnh giá 500k · 200k · 100k · 50k · 20k · 10k (chạm cộng dồn) + nút Xóa. */
(function(){
const {ln,catOf,fq,fc,ul,cv,dU,eqn,fix}=K;
const nz=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
const sn=n=>String(+(+n).toFixed(3)).replace('.',',');
const clone=x=>JSON.parse(JSON.stringify(x||[]));
const BS=()=>Array.isArray(S.bundles)?S.bundles:(S.bundles=[]);
const bcost=b=>sum(b.items||[],it=>(+it.q||0)*(mat(it.m)?.cost||0));
const GRP={tra:['🍵','Bộ bao bì trà'],cf:['☕','Bộ bao bì cà phê'],khac:['🧾','Bộ bao bì khác']};
const secOf=m=>m.kind=='prep'?'mix':(catOf(m)=='Bao bì'?'pack':'raw');
const SEC=[['mix','🧪','Pha chế','Dùng để pha chế','Đã chế biến sẵn — cho thẳng vào ly'],['raw','🌿','NL thô','Nguyên liệu thô','Mua về để chế biến (hoặc dùng trực tiếp)'],['pack','📦','Bao bì','Bao bì','Ly, nắp, ống hút, túi…']];

/* ================= 1) BỘ CHỌN NGUYÊN LIỆU CHIA NHÓM ================= */
window.pickMat=function(list,cb,o){o=o||{};let q='',sec=o.sec||'',tg='';
  const mixCtx=!o.cur&&!o.noBundle&&!!document.querySelector('#xr');
  const B=mixCtx?BS().filter(b=>(b.items||[]).some(it=>mat(it.m))):[];
  if(sec&&sec!='bun'&&!list.some(m=>secOf(m)==sec))sec='';
  if(sec=='bun'&&!B.length)sec='';
  const tagOf=m=>m.kind=='prep'?'🧪 Chế biến':catOf(m);
  modal(`<h3>${E(o.title||'Chọn nguyên liệu')}</h3><input id=pq type=search class=pq placeholder="🔍 Tìm theo tên (gõ không dấu cũng được)…" autocomplete=off><div class="ptags pseg" id=ps></div><div class=ptags id=pt></div><div class=pgrid id=pg></div><div class=row><button class=b onclick=cm()>Đóng</button></div>`);
  const md=M(),ps=md.querySelector('#ps'),pt=md.querySelector('#pt'),pg=md.querySelector('#pg');
  const inSec=k=>list.filter(m=>secOf(m)==k);
  const draw=()=>{
    ps.innerHTML=[['','Tất cả',list.length+B.length],...SEC.filter(s=>inSec(s[0]).length).map(s=>[s[0],s[1]+' '+s[2],inSec(s[0]).length]),...(B.length?[['bun','🎁 Bộ bao bì',B.length]]:[])]
      .map(s=>`<button type=button class="ptg ${sec==s[0]?'on':''}" data-s="${s[0]}">${E(s[1])}<i>${s[2]}</i></button>`).join('');
    const base=sec&&sec!='bun'?inSec(sec):list,tags=[...new Set(base.map(tagOf))].sort((a,b)=>a.startsWith('🧪')?-1:b.startsWith('🧪')?1:a.localeCompare(b,'vi'));
    if(tg&&!tags.includes(tg))tg='';
    pt.innerHTML=sec=='bun'||tags.length<2?'':['',...tags].map(t=>`<button type=button class="ptg tg ${tg==t?'on':''}" data-t="${E(t)}">${t?E(t):'Mọi loại'}</button>`).join('');
    const hit=m=>(!tg||tagOf(m)==tg)&&(!q||nz(m.name).includes(nz(q)));
    const card=m=>`<button type=button class="pb pk-${secOf(m)} ${m.id==o.cur?'on':''} ${m.stock<0?'pneg':''}" data-id="${m.id}"><b>${E(m.name)}</b><small>${E(tagOf(m))}</small><small class=pc2>${fc(m.cost)}đ/${E(ul(m.unit))} · tồn ${fq(m.stock)}</small></button>`;
    const bcard=b=>`<button type=button class="pb pk-bun" data-b="${b.id}"><b>🎁 ${E(b.name)}</b><small>${E((GRP[b.grp]||GRP.khac)[1])} · ${(b.items||[]).filter(it=>mat(it.m)).length} món</small><small class=pc2>Cost ${f(bcost(b))}đ / ly — thêm cả bộ</small></button>`;
    let h='';const bl=B.filter(b=>!q||nz(b.name).includes(nz(q)));
    if((!sec||sec=='bun')&&bl.length)h+=`<div class=pgh><b>🎁 Bộ bao bì</b><small>Chọn 1 lần là thêm đủ các bao bì, giá cost tự cộng</small></div>`+bl.map(bcard).join('');
    if(sec!='bun')SEC.forEach(s=>{if(sec&&sec!=s[0])return;const L=inSec(s[0]).filter(hit);if(!L.length)return;
      h+=(sec?'':`<div class=pgh><b>${s[1]} ${s[3]}</b><small>${s[4]}</small></div>`)+L.map(card).join('')});
    pg.innerHTML=h||'<div class=kempty>Không có nguyên liệu phù hợp.</div>'};
  md.querySelector('#pq').oninput=e=>{q=e.target.value;draw()};
  ps.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;sec=b.dataset.s;tg='';draw()};
  pt.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;tg=b.dataset.t;draw()};
  pg.onclick=e=>{const c=e.target.closest('[data-id],[data-b]');if(!c)return;
    if(c.dataset.b){const b=BS().find(x=>x.id==c.dataset.b);cm();b&&addBundle(b,cb);return}
    const m=list.find(x=>x.id==c.dataset.id);cm();m&&cb(m)};
  draw()};

/* thêm cả bộ bao bì vào công thức pha chế đang mở: gọi cb từng NL rồi điền số lượng vào dòng vừa tạo */
function addBundle(b,cb){const rows=(b.items||[]).filter(it=>mat(it.m)&&it.q>0);
  rows.forEach(it=>{const m=mat(it.m);cb(m);
    const ws=document.querySelectorAll('#xr .rw'),w=ws[ws.length-1],inp=w&&w.querySelector('input[data-k=q]');
    if(inp){inp.value=+cv(it.q,m.unit,dU(m)).toFixed(4);inp.dispatchEvent(new Event('input',{bubbles:true}))}})}

/* ================= 4) TAB BỘ BAO BÌ ================= */
let KB=false;
const _setKs=window.setKs;window.setKs=k=>{KB=false;_setKs(k)};
window.setKb=()=>{KB=true;tab='stk';open=false;go()};
const _stk=V.stk;
V.stk=function(){const h=_stk(),i=h.indexOf('</div>'),nav=h.slice(0,i);
  const btn=on=>`<button class="kb ${on?'on':''}" onclick="setKb()"><em>6</em><span>🎁</span>Bộ bao bì</button>`;
  if(KB)return nav.replace(/class="on"/g,'class=""')+btn(true)+'</div>'+vBun();
  return nav+btn(false)+h.slice(i)};
function vBun(){const L=BS(),packs=S.mats.filter(m=>m.kind!='prep'&&catOf(m)=='Bao bì').length;
  const card=b=>{const its=(b.items||[]).map(it=>{const m=mat(it.m);return m?E(m.name)+' × '+sn(it.q):''}).filter(Boolean);
    return `<div class=bunc><div class=bunh><b>${E(b.name)}</b><span class=bunp>${f(bcost(b))}đ / ly</span></div><small>${its.join(' · ')||'<span class=red>Chưa có bao bì — bấm Sửa để thêm</span>'}</small><div class=pba data-id="${b.id}"><button type=button data-bk=e>✎ Sửa</button><button type=button data-bk=c>📋 Nhân bản</button><button type=button data-bk=d>🗑 Xóa</button></div></div>`};
  return `<div class=bunx>🎁 <b>Bộ bao bì</b> = gom các bao bì dùng chung cho <b>1 ly</b> (ly, nắp, ống hút, túi…) thành 1 combo, giá cost tự cộng. Khi làm <b>công thức pha chế</b> bấm <b>＋ Chọn nguyên liệu</b> → tab <b>🎁 Bộ bao bì</b> → chạm 1 bộ là thêm đủ.${packs?'':'<br><span class=red>Chưa có nguyên liệu phân loại “Bao bì” — thêm ở bước ① (ô Phân loại: Bao bì) rồi quay lại tạo bộ.</span>'}</div>
  <div class=bunbar><button class="b p" onclick="bunEd(null,'tra')">+ Bộ bao bì trà</button><button class="b p" onclick="bunEd(null,'cf')">+ Bộ bao bì cf</button><button class=b onclick="bunEd(null,'khac')">+ Bộ khác</button></div>`+
  Object.keys(GRP).map(g=>{const A=L.filter(b=>(b.grp||'khac')==g);if(!A.length&&g=='khac')return '';
    return `<div class=bungh><span>${GRP[g][0]}</span>${GRP[g][1]} <small>${A.length} bộ</small></div>${A.map(card).join('')||'<div class=kempty>Chưa có bộ nào — bấm nút + ở trên để tạo.</div>'}`}).join('')}

window.bunEd=function(id,grp){fix();const b0=id?BS().find(x=>x.id==id):null;
  const B={name:b0?b0.name:'',grp:b0?(b0.grp||'khac'):(grp||'tra'),items:(b0?b0.items:[]).filter(it=>mat(it.m)).map(it=>({m:it.m,q:+it.q||0}))};
  modal(`<h3>🎁 ${b0?'Sửa':'Tạo'} bộ bao bì</h3><label>Tên bộ<input id=bn value="${E(B.name)}" placeholder="VD: Bộ ly trà size L, Bộ cf mang đi…"></label>
  <div class=bgs id=bgs>${Object.keys(GRP).map(g=>`<button type=button data-g=${g} class="${B.grp==g?'on':''}">${GRP[g][0]} ${g=='tra'?'Trà':g=='cf'?'Cà phê':'Khác'}</button>`).join('')}</div>
  <div class=stp><b>1</b>Bao bì trong bộ (cho 1 ly)</div><div id=bi></div><button type=button class="b s kadd" id=ba>＋ Chọn bao bì</button>
  <div class=stp><b>2</b>Giá cost cả bộ</div><div class="card ksum" id=bs></div>
  <div class=row>${b0?'<button class="b d" id=bdel>Xóa</button><button class=b id=bdup>📋 Nhân bản</button>':''}<button class=b onclick=cm()>Hủy</button><button class="b p" id=bsv>💾 Lưu bộ</button></div>`);
  const md=M(),g=s=>md.querySelector(s),pool=()=>S.mats.filter(m=>m.kind!='prep');
  const tot=()=>sum(B.items,it=>it.q*(mat(it.m)?.cost||0));
  const upd=()=>{g('#bs').innerHTML=B.items.map(it=>{const m=mat(it.m);return m?ln(E(m.name)+' × '+sn(it.q),f(it.q*m.cost)+'đ'):''}).join('')+ln('Giá cost / ly (cả bộ)',f(tot())+'đ','gr')};
  const draw=()=>{g('#bi').innerHTML=B.items.length?B.items.map((it,i)=>{const m=mat(it.m);return `<div class=bwr data-i=${i}><button type=button class=rpk data-pk=1><b>${E(m.name)}</b><small>${E(catOf(m))} · ${fc(m.cost)}đ/${E(ul(m.unit))}</small></button><input type=number data-k=q value="${it.q||''}" placeholder="SL"><span class=bwu>${E(ul(m.unit))}</span><span class=bwc>${f(it.q*m.cost)}đ</span><button type=button class=rx data-x=1 aria-label="Xóa">✕</button></div>`}).join(''):'<p class=mu>Chưa có bao bì — bấm ＋ bên dưới để chọn.</p>';upd()};
  g('#bi').oninput=e=>{const t=e.target,w=t.closest('.bwr');if(!w||t.dataset.k!='q')return;const it=B.items[+w.dataset.i],m=mat(it.m);it.q=+t.value||0;w.querySelector('.bwc').textContent=f(it.q*m.cost)+'đ';upd()};
  g('#bi').onclick=e=>{const t=e.target,w=t.closest('.bwr');if(!w)return;const i=+w.dataset.i;
    if(t.dataset.x){B.items.splice(i,1);draw()}
    else if(t.closest('.rpk'))pickMat(pool(),m=>{B.items[i].m=m.id;draw()},{title:'Đổi bao bì',cur:B.items[i].m,noBundle:true,sec:'pack'})};
  g('#ba').onclick=()=>pickMat(pool(),m=>{B.items.push({m:m.id,q:1});draw();const ws=md.querySelectorAll('.bwr input'),l=ws[ws.length-1];l&&l.focus()},{title:'Chọn bao bì',noBundle:true,sec:'pack'});
  g('#bgs').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;B.grp=b.dataset.g;md.querySelectorAll('#bgs button').forEach(x=>x.classList.toggle('on',x==b))};
  g('#bsv').onclick=()=>{const n=g('#bn').value.trim(),items=B.items.filter(it=>it.q>0&&mat(it.m));
    if(!n)return alert('Nhập tên bộ bao bì');if(!items.length)return alert('Chọn ít nhất 1 bao bì và nhập số lượng');
    if(b0)Object.assign(b0,{name:n,grp:B.grp,items});else BS().push({id:uid(),name:n,grp:B.grp,items});
    save();cm();go()};
  if(b0){g('#bdel').onclick=()=>delBun(id);g('#bdup').onclick=()=>dupBun(id)}
  draw()};
window.delBun=id=>{const b=BS().find(x=>x.id==id);if(!b)return;if(!confirm('Xóa bộ bao bì "'+b.name+'"?\n(Công thức đã dùng bộ này vẫn giữ nguyên các dòng bao bì.)'))return;
  S.bundles=BS().filter(x=>x.id!=id);save();if(document.querySelector('.ov'))cm();go()};
window.dupBun=id=>{const b=BS().find(x=>x.id==id);if(!b)return;const n={id:uid(),name:b.name+' (bản sao)',grp:b.grp,items:clone(b.items)};BS().push(n);save();if(document.querySelector('.ov'))cm();go();bunEd(n.id)};

/* ================= 2+3) NÚT SỬA / XÓA / NHÂN BẢN TRÊN DANH SÁCH CÔNG THỨC ================= */
const idOf=(el,fn)=>{const m=(el.getAttribute('onclick')||'').match(new RegExp(fn+"\\('([^']+)'\\)"));return m&&m[1]};
let raf=0;
function decor(){raf=0;
  document.querySelectorAll('.pbg>.pbn').forEach(b=>{const id=idOf(b,'prepRun');if(!id)return;
    const w=document.createElement('div');w.className='pbw';w.dataset.id=id;b.replaceWith(w);w.appendChild(b);
    w.insertAdjacentHTML('beforeend','<div class=pba><button type=button data-a=e>✎ Sửa</button><button type=button data-a=c>📋 Nhân bản</button><button type=button data-a=d>🗑 Xóa</button></div>')});
  const hp=document.querySelector('.pbg+p.mu');if(hp&&!hp.dataset.k3){hp.dataset.k3=1;hp.innerHTML='👆 Chạm thẻ để chế biến · dùng nút <b>✎ Sửa</b> / <b>📋 Nhân bản</b> / <b>🗑 Xóa</b> bên dưới mỗi công thức'}
  document.querySelectorAll('.klist>.kc').forEach(c=>{const id=idOf(c,'mixEd');if(!id)return;const p=prod(id),has=p&&(p.rc||[]).length;
    const w=document.createElement('div');w.className='kcw';w.dataset.id=id;c.replaceWith(w);w.appendChild(c);
    w.insertAdjacentHTML('beforeend',`<div class=pba><button type=button data-m=e>✎ Sửa</button>${has?'<button type=button data-m=c>📋 Sao chép</button><button type=button data-m=d>🗑 Xóa CT</button>':''}</div>`)})}
new MutationObserver(()=>{if(!raf)raf=requestAnimationFrame(decor)}).observe(document.body,{childList:true,subtree:true});

/* chạm nút phụ: bắt ở pha capture để không kích hoạt onclick của thẻ bên dưới */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.pba button');if(!b)return;
  e.stopPropagation();e.preventDefault();const id=b.parentNode.dataset.id||(b.closest('[data-id]')||{dataset:{}}).dataset.id;if(!id)return;
  if(b.dataset.a=='e')prepEd(id);else if(b.dataset.a=='c')dupPrep(id);else if(b.dataset.a=='d')delMat(id);
  else if(b.dataset.m=='e')mixEd(id);else if(b.dataset.m=='c')recipeCopy(id,'to');else if(b.dataset.m=='d')delRecipe(id);
  else if(b.dataset.bk=='e')bunEd(id);else if(b.dataset.bk=='c')dupBun(id);else if(b.dataset.bk=='d')delBun(id)},true);

/* nhân bản công thức chế biến → mở trình sửa để thay nguyên liệu */
window.dupPrep=id=>{const m=mat(id);if(!m)return;let n=m.name+' (bản sao)',k=2;while(S.mats.some(x=>eqn(x.name)==eqn(n)))n=m.name+' (bản sao '+(k++)+')';
  const c=(m.rc||[]).reduce((s,r)=>s+r.q*(mat(r.m)?.cost||0),0),y=+m.y||1;
  const x={...clone([m])[0],id:uid(),name:n,stock:0,cost:c/y,min:0,rc:clone(m.rc),steps:clone(m.steps)};S.mats.push(x);save();if(document.querySelector('.ov'))cm();go();prepEd(x.id)};

/* xóa công thức pha chế của 1 món (món vẫn còn trên menu) */
window.delRecipe=pid=>{const p=prod(pid);if(!p)return;if(!(p.rc||[]).length)return alert('Món này chưa có công thức.');
  if(!confirm('Xóa công thức pha chế của "'+p.name+'"?\n(Món vẫn còn trên menu, chỉ xóa nguyên liệu và các bước pha.)'))return;
  p.rc=[];p.steps=[];save();if(document.querySelector('.ov'))cm();go()};

/* sao chép công thức pha chế: mode 'to' = chép công thức của món này sang món khác · 'from' = lấy công thức của món khác về món này */
window.recipeCopy=function(pid,mode){const p=prod(pid);if(!p)return;
  if(mode=='to'&&!(p.rc||[]).some(r=>mat(r.m)))return alert('Món này chưa có công thức để sao chép.');
  const sel=new Set();let q='';
  const list=()=>S.prods.filter(x=>x.id!=pid&&(mode=='to'||(x.rc||[]).some(r=>mat(r.m)&&r.q>0))&&(!q||nz(x.name).includes(nz(q))));
  modal(`<h3>📋 ${mode=='to'?'Sao chép công thức':'Lấy công thức từ món khác'}</h3><p class=mu>${mode=='to'?`Chép công thức của <b>${E(p.name)}</b> sang món bạn chọn (thay công thức cũ của món đó). Sau khi chép, app mở sẵn trình sửa để bạn <b>thay nguyên liệu</b> cho đúng món mới.`:`Chọn món để lấy công thức về <b>${E(p.name)}</b> (thay công thức hiện tại).`}</p><input id=rcq type=search class=pq placeholder="🔍 Tìm món…" autocomplete=off><div class=rcl id=rcl></div><div class=row><button class=b onclick=cm()>Hủy</button><button class="b p" id=rcgo disabled></button></div>`);
  const md=M(),box=md.querySelector('#rcl'),go2=md.querySelector('#rcgo');
  const draw=()=>{const L=list();box.innerHTML=L.map(x=>`<div class="rci ${sel.has(x.id)?'on':''}" data-id="${x.id}"><i>${sel.has(x.id)?'✓':''}</i><span><b>${E(x.name)}</b><small>${E(x.cat||'')} · ${f(x.price)}đ${(x.rc||[]).length&&mode=='to'?' · <span class=rw1>đã có công thức — sẽ bị thay</span>':''}${mode=='from'?' · '+(x.rc||[]).filter(r=>mat(r.m)).length+' nguyên liệu':''}</small></span></div>`).join('')||'<div class=kempty>Không có món phù hợp.</div>';
    go2.disabled=!sel.size;go2.textContent=mode=='to'?(sel.size?`📋 Chép vào ${sel.size} món`:'Chọn món để chép'):(sel.size?'📥 Lấy công thức này':'Chọn 1 món')};
  md.querySelector('#rcq').oninput=e=>{q=e.target.value;draw()};
  box.onclick=e=>{const r=e.target.closest('[data-id]');if(!r)return;const id=r.dataset.id;
    if(mode=='from'){sel.clear();sel.add(id)}else sel.has(id)?sel.delete(id):sel.add(id);draw()};
  go2.onclick=()=>{const ids=[...sel];if(!ids.length)return;
    if(mode=='to'){const has=ids.map(prod).filter(t=>t&&(t.rc||[]).length).map(t=>t.name);
      if(has.length&&!confirm('Các món sau đã có công thức, sẽ bị thay bằng công thức của "'+p.name+'":\n• '+has.join('\n• ')+'\n\nTiếp tục?'))return;
      ids.forEach(id=>{const t=prod(id);if(t){t.rc=clone(p.rc).filter(r=>mat(r.m));t.steps=clone(p.steps)}});save();cm();go();
      if(ids.length==1)mixEd(ids[0]);else alert('Đã chép công thức sang '+ids.length+' món. Chạm từng món để sửa nguyên liệu nếu cần.')}
    else{const s=prod(ids[0]);if(!s)return;
      if((p.rc||[]).length&&!confirm('Thay công thức hiện tại của "'+p.name+'" bằng công thức của "'+s.name+'"?'))return;
      p.rc=clone(s.rc).filter(r=>mat(r.m));p.steps=clone(s.steps);save();cm();go();mixEd(pid)}};
  draw()};

/* gắn nút phụ vào các trình sửa / chi tiết đang có */
const addRow=(md,html,before)=>{const d=document.createElement('div');d.className='kx';d.innerHTML=html;before?before.parentNode.insertBefore(d,before):md.appendChild(d);return d};
const _mixEd=window.mixEd;
window.mixEd=function(){const r=_mixEd.apply(this,arguments);const md=M();if(!md||!md.querySelector('#xp')||md.querySelector('.kx'))return r;
  const rows=md.querySelectorAll(':scope>.row'),last=rows[rows.length-1],cur=()=>md.querySelector('#xp').value;
  const d=addRow(md,'<button type=button data-x=to>💾 Lưu & sao chép sang món khác</button><button type=button data-x=from>📥 Lấy công thức từ món khác</button><button type=button class=dg data-x=del>🗑 Xóa công thức</button>',last);
  d.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const pid=cur();
    if(b.dataset.x=='to'){const sv=md.querySelector('#xsv');sv&&sv.click();setTimeout(()=>recipeCopy(pid,'to'),0)}
    else if(b.dataset.x=='from'){cm();recipeCopy(pid,'from')}
    else delRecipe(pid)};
  return r};
const _prodDet=window.prodDet;
window.prodDet=function(id){const r=_prodDet.apply(this,arguments);const md=M(),p=prod(id);
  if(!md||md.querySelector('#xp')||!p||!(p.rc||[]).length||md.querySelector('.kx'))return r;
  const d=addRow(md,'<button type=button data-x=to>📋 Sao chép công thức sang món khác</button><button type=button class=dg data-x=del>🗑 Xóa công thức</button>');
  d.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;cm();b.dataset.x=='to'?recipeCopy(id,'to'):delRecipe(id)};
  return r};
const _prepEd=window.prepEd;
window.prepEd=function(id){const r=_prepEd.apply(this,arguments);const md=M();if(!md||!md.querySelector('#kn')||md.querySelector('.kx'))return r;
  const rows=md.querySelectorAll(':scope>.row'),last=rows[rows.length-1];
  if(id&&mat(id)){const d=addRow(md,'<button type=button data-x=dup>📋 Nhân bản công thức này</button>',last);d.onclick=e=>{if(e.target.dataset.x=='dup'){cm();dupPrep(id)}}}
  /* chặn trùng tên với công thức chế biến khác (trước đây ghi đè / tạo 2 NL cùng tên) */
  md.addEventListener('click',e=>{if(e.target.id!='ksv')return;const n=md.querySelector('#kn').value.trim();if(!n)return;
    const o=S.mats.find(z=>z.kind=='prep'&&z.id!=id&&eqn(z.name)==eqn(n));if(!o)return;
    if(id){e.stopPropagation();e.preventDefault();alert('Đã có công thức chế biến tên "'+o.name+'". Hãy đặt tên khác, hoặc sửa công thức đó.')}
    else if(!confirm('Đã có công thức "'+o.name+'". Lưu sẽ GHI ĐÈ công thức cũ đó. Tiếp tục?')){e.stopPropagation();e.preventDefault()}},true);
  return r};

/* ================= 5) MỆNH GIÁ TIỀN KHÁCH ĐƯA ================= */
window.cashAdd=v=>window.cashSet((window.cashIn||0)+v,1);
if(typeof cart=='function'){const _cart=cart;
  cart=function(s){const h=_cart(s);if(!/<div class=qk>/.test(h))return h;
    const D=[[500000,'big2'],[200000,'big2'],[100000,'big'],[50000,'big'],[20000,''],[10000,'']];
    const row='<div class="qk den"><span class=dl>Mệnh giá khách đưa (chạm nhiều lần để cộng dồn):</span>'+D.map(d=>`<button type=button class="${d[1]}" onclick="cashAdd(${d[0]})">${f(d[0]/1000)}k</button>`).join('')+'<button type=button class=dx onclick="cashSet(0,1)">⌫ Xóa</button></div>';
    return h.replace(/(<div class=qk>[\s\S]*?<\/div>)/,'$1'+row)}}

go();
})();

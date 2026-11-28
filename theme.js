/* SauCop — giao diện theo menu: thẻ món, nút giỏ nổi, ảnh ly cắt từ menu (thư mục cups/), lá trang trí */
(function(){
const CUP={'Coffee đen':'den','Coffee sữa':'sua','Trà dưa lưới':'dua','Trà dâu':'dau','Trà việt quất':'viet','Hồng trà chanh':'chanh'};
const ok={};let scat='all',sq='',t0;
const eq=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').toLowerCase();
/* ảnh ly thật từ menu: chỉ dùng khi file cups/xxx.webp đã có trong repo, nếu chưa có thì vẫn dùng ly 3D */
const applyImg=()=>S.prods.forEach(p=>{const k=CUP[p.name];if(k&&ok[k]&&!p.img)p.img='cups/'+k+'.webp'});
const g0=window.go;window.go=function(){applyImg();g0()};
Object.values(CUP).forEach(k=>{const im=new Image();im.onload=()=>{ok[k]=1;clearTimeout(t0);t0=setTimeout(()=>go(),60)};im.src='cups/'+k+'.webp'});
/* lá trang trí giống menu */
const leaf=()=>{const L=(r,s,a,b)=>`<g transform="translate(8 8) rotate(${r}) scale(${s})"><path d="M0 0C28 -36 86 -44 128 -13C100 24 38 40 0 0Z" fill="url(#${a})"/><path d="M4 0C42 -7 84 -11 120 -13" stroke="#ffffff" stroke-opacity=".4" stroke-width="1.6" fill="none"/></g>`;
return `<svg viewBox="0 0 210 210"><defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8e65a"/><stop offset="1" stop-color="#2e8b2f"/></linearGradient><linearGradient id="lg2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#9ed44a"/><stop offset="1" stop-color="#1d6b2a"/></linearGradient></defs>${L(8,1.05,'lg1')}${L(32,.9,'lg2')}${L(58,.8,'lg1')}${L(82,.62,'lg2')}</svg>`};
['tl','tr','bl','br'].forEach(c=>{const d=document.createElement('div');d.className='lf '+c;d.innerHTML=leaf();document.body.appendChild(d)});
const gl=document.createElement('div');gl.className='glow';document.body.appendChild(gl);
/* tìm kiếm / nhóm: lọc tại chỗ, không vẽ lại */
window.flt=()=>{const k=eq(sq);document.querySelectorAll('.pc').forEach(e=>{e.hidden=!((scat=='all'||e.dataset.c==scat)&&(!k||e.dataset.n.includes(k)))});document.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b.dataset.c==scat))};
window.setCat=c=>{scat=c;flt()};window.sqIn=v=>{sq=v;flt()};
window.setCart=v=>{open=v;go()};
window.zoomP=id=>{const p=prod(id);if(!p)return;const c=cost(p),pr=p.price;modal(`<div style="text-align:center">${th(p,'p','zoom')}<h3>${E(p.name)}</h3><p class=mu>${E(p.cat)}</p></div><div class="row sp"><span>Giá bán</span><b>${f(pr)}đ</b></div><div class="row sp"><span>Giá vốn</span><b>${f(c)}đ</b></div><div class="row sp"><span>Lãi / ly</span><b class="${pr-c<0?'red':'gr'}">${f(pr-c)}đ (${pr?Math.round((pr-c)/pr*100):0}%)</b></div>${p.rc.length?`<table style="margin-top:8px"><tr><th>Nguyên liệu</th><th class=r>Định lượng</th></tr>${p.rc.map(r=>{const m=mat(r.m);return `<tr><td>${E(m?m.name:'(đã xóa)')}</td><td class=r>${f(r.q)} ${m?E(m.unit):''}</td></tr>`}).join('')}</table>`:'<p class=mu style="margin-top:8px">Món chưa có công thức</p>'}<div class=row><button class=b onclick=cm()>Đóng</button><button class="b p" onclick="add('${id}');cm()">+ Thêm vào giỏ</button></div>`)};
/* màn Bán hàng theo kiểu thẻ món + nút giỏ nổi */
V.sell=function(){
const n=sum(C,x=>x.q),st=sum(C,x=>x.q*prod(x.id).price),cats=[...new Set(S.prods.map(p=>p.cat||'Khác'))],k=eq(sq);
const card=p=>{const low=p.rc.some(r=>(mat(r.m)?.stock||0)<r.q),q=(C.find(c=>c.id==p.id)||{q:0}).q,c=cost(p),nm=eq(p.name+' '+(p.cat||'')),ct=p.cat||'Khác',sh=(scat=='all'||ct==scat)&&(!k||nm.includes(k));
return `<div class=pc data-n="${E(nm)}" data-c="${E(ct)}"${sh?'':' hidden'} onclick="add('${p.id}')"><div class=pi>${th(p,'p','card')}${q?`<span class=bd>${q}</span>`:''}<button class="ib ie" onclick="event.stopPropagation();itemF('p','${p.id}')" aria-label="Sửa">✎</button><button class="ib iz" onclick="event.stopPropagation();zoomP('${p.id}')" aria-label="Xem chi tiết">🔍</button></div><b>${E(p.name)}</b><small>${E(ct)}${p.rc.length&&p.price?' · lãi '+Math.round((p.price-c)/p.price*100)+'%':''}</small><i class=pp>${f(p.price)}</i>${low?'<em>thiếu nguyên liệu</em>':''}</div>`};
return `<div class=pos><div class=menu><div class=mh><h1 class=mt>MENU</h1><span class=ms>SauCop Coffee · chạm món để thêm</span></div><label class=sb><span>🔍</span><input id=sq type=search placeholder="Tìm món..." value="${E(sq)}" oninput="sqIn(this.value)"></label><div class=chips>${['all',...cats].map(c=>`<button class="chip${scat==c?' on':''}" data-c="${E(c)}" onclick="setCat(this.dataset.c)">${c=='all'?'Tất cả':E(c)}</button>`).join('')}</div><div class=grid>${S.prods.map(card).join('')}</div></div><aside id=cart class="${open?'open':''}">${cart(st)}</aside></div>${n?`<span class=ft>${f(Math.max(0,st-disc))}đ</span>`:''}<button id=fab onclick="setCart(true)" aria-label="Giỏ hàng"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#fff7e0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h18l-2 10a2 2 0 0 1-2 1.6H7a2 2 0 0 1-2-1.6L3 9z"/><path d="M8 9l3-5M16 9l-3-5"/><path d="M9 13v4M12 13v4M15 13v4"/></svg>${n?`<em class=fb>${n}</em>`:''}</button>`};
go();
})();

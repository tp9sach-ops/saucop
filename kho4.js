/* SauCop — kho4.js (phiên 11 · nạp SAU kho3.js): bảng tồn kho (NL thô + NL chế biến) có nút ✎ Sửa / 🗑 Xóa ngay trên từng dòng (Kho ① NL thô và ⑤ Tổng tồn). */
(function(){
const st=document.createElement('style');st.textContent=`
.rtb .tact{white-space:nowrap;text-align:right}
.rtb .tact button{padding:7px 10px;margin-left:4px;border-radius:10px;border:1px solid #d9e3c4;background:#fff;font:inherit;font-size:12.5px;font-weight:800;color:#2c4a1e;cursor:pointer;box-shadow:0 2px 0 #dfe8cd;touch-action:manipulation}
.rtb .tact button[data-k4=d]{color:#b3260e;border-color:#f1c9c0;background:#fff7f5;box-shadow:0 2px 0 #f3dad4}
@media(max-width:600px){.rtb .tact{display:flex;gap:8px;justify-content:flex-end;padding-top:6px}.rtb .tact:before{content:none!important}.rtb .tact button{flex:1;padding:10px}}
@media print{.rtb .tact,.rtb th.tact{display:none}}`;document.head.appendChild(st);
let raf=0;
function decor(){raf=0;
  document.querySelectorAll('table.rtb').forEach(t=>{if(t.dataset.k4)return;t.dataset.k4=1;
    const hr=t.querySelector('thead tr');if(hr)hr.insertAdjacentHTML('beforeend','<th class="r tact"></th>');
    t.querySelectorAll('tbody tr').forEach(tr=>{const m=(tr.getAttribute('onclick')||'').match(/matDet\('([^']+)'\)/);if(!m)return;
      tr.insertAdjacentHTML('beforeend',`<td class=tact data-id="${m[1]}"><button type=button data-k4=e>✎ Sửa</button><button type=button data-k4=d>🗑 Xóa</button></td>`)})})}
new MutationObserver(()=>{if(!raf)raf=requestAnimationFrame(decor)}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.tact button[data-k4]');if(!b)return;
  e.stopPropagation();e.preventDefault();const id=b.parentNode.dataset.id,m=mat(id);if(!m)return;
  if(b.dataset.k4=='d')delMat(id);else m.kind=='prep'?prepEd(id):rawF(id)},true);
decor();
})();

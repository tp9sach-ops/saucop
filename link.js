/* link.js — MỘT đường link Apps Script duy nhất cho mọi máy.
   - Link mặc định nằm ngay trong mã (DEF): máy mới mở app là tự kết nối, không cần dán.
   - Đổi link ở 1 máy → máy đó ghi "thời-điểm|link-mới" vào dữ liệu (S.link) trên link CŨ,
     rồi chuyển sang link mới. Các máy còn lại đọc được S.link trong lần đồng bộ kế tiếp (≤3 giây)
     và tự chuyển theo. Bản có thời điểm mới hơn luôn thắng.
   - Muốn đổi link mặc định trong mã: sửa DEF và đặt LK = Date.now() mới (số ms) + '|' + DEF.
   Chạy sau app.js, chỉ "bọc" các hàm của app.js (apply, sync, cfgF), không sửa app.js. */
(()=>{
const DEF='https://script.google.com/macros/s/AKfycbzkOII1uGjLBfLM6X0WzqnsKNWAYEPddHNaLdcMYfe7aKW4TWUIJ7ox6aepofgS6ngxEg/exec';
const LK='1796013540000|'+DEF;
const okU=u=>/^https:\/\/script\.google\.com\/.+\/exec(\?.*)?$/.test(u||''),
 lt=s=>+String(s||'').split('|')[0]||0,
 lu=s=>{s=String(s||'');const i=s.indexOf('|');return i<0?'':s.slice(i+1)},
 sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ping=async u=>{try{const r=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({a:'load'})});return !!(await r.json()).ok}catch(e){return false}};
const jump=u=>{localStorage.scG=u;rev=0;base=null;keep()};
let fz=0;
/* máy này có đang dùng link khác với link mới nhất trong dữ liệu không? có → chuyển theo */
async function follow(){const u=lu(S.link);if(!okU(u)||u==G()||Date.now()<fz)return 0;
 if(!await ping(u)){fz=Date.now()+30000;return 0}
 jump(u);return 1}
/* khi gộp dữ liệu: link có thời điểm mới hơn thắng (không để "máy lưu sau" ghi đè) */
const _apply=apply;
apply=function(d,rv){const a=S.link,b=d&&d.link;_apply(d,rv);const w=lt(a)>=lt(b)?a:b;if(w&&S.link!=w){S.link=w;keep()}};
const _sync=sync;
sync=async function(){if(busy)return _sync();await _sync();if(await follow())await sync()};
/* đổi link cho TẤT CẢ các máy */
async function setLink(u){u=(u||'').trim();
 if(!okU(u)){alert('Link phải bắt đầu bằng https://script.google.com/ và kết thúc bằng /exec');return 0}
 sy('⟳ Đang kiểm tra link mới');
 if(!await ping(u)){alert('Link mới không phản hồi. Kiểm tra: đã Deploy Web app, quyền truy cập "Anyone", link kết thúc bằng /exec.');sy('☁ Giữ link cũ');return 0}
 S.link=Date.now()+'|'+u;keep();
 let told=1;
 if(G()&&G()!=u){while(busy)await sleep(150);await _sync();told=!!base&&base.link==S.link}
 jump(u);await sync();
 if(!told)alert('Máy này đã chuyển sang link mới, nhưng link cũ không phản hồi nên các máy khác chưa tự nhận được. Hãy mở app trên máy đó và dán link mới vào nút ☁.');
 return 1}
cfgF=function(){form('☁ Đường link đồng bộ chung',[{k:'u',l:'Link Web App (kết thúc bằng /exec)',v:G()}],v=>{const u=v.u.trim();if(u==G()){cm();sync();return}setLink(u).then(ok=>{if(ok)cm()})},'<p class=mu style=margin-top:8px>Cả hệ thống chỉ dùng 1 link này. Khi bạn đổi link ở đây, mọi máy đang mở app sẽ tự đổi theo trong vài giây, không cần dán lại. Máy mới mở app cũng tự dùng link chung.</p><div class=row><button class=b onclick="cm();sync()">Đồng bộ ngay</button></div>')};
/* khởi động: mã nguồn mang link mới hơn dữ liệu máy này → ép về link chung */
(async()=>{try{while(busy)await sleep(150);
 if(lt(S.link)<lt(LK)){S.link=LK;if(G()!=DEF)jump(DEF);else keep()}
 await sync()}catch(e){}})();
})();

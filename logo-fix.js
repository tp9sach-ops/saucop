/* Sửa 2 ký tự lỗi trong LOGO_CUP (logo.js) lúc nạp ảnh. Khi logo.js được thay chuỗi đúng thì xóa file này và thẻ script tương ứng trong index.html. */
(()=>{const P='data:image/png;base64,',b=LOGO_CUP.slice(P.length),r=(s,i,w,g)=>s[i]==w?s.slice(0,i)+g+s.slice(i+1):s,ok=P+r(r(b,1198,'D','B'),1982,'3','0'),kh=/khachhang/.test(location.pathname),d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
/* Trang /khachhang: LOGO_CUP là logo trắng trong suốt (chỉ hợp in lên ly) nên hiện thành vòng trắng -> dùng LOGO_MAIN (logo đầy đủ) */
Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:d.enumerable,get:d.get,set(v){d.set.call(this,v===LOGO_CUP?(kh&&typeof LOGO_MAIN!='undefined'?LOGO_MAIN:ok):v)}})})();
/* Trang /khachhang: 3 lớp lá nền là <div> nên không vẽ được SVG -> đổi thành <svg> */
(()=>{const l=document.getElementById('l1');if(!l||l.tagName.toLowerCase()=='svg')return;
['l1','l2','l3'].forEach(id=>{const o=document.getElementById(id);if(!o)return;const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.id=id;s.setAttribute('class',o.className);o.replaceWith(s)})})();

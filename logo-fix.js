/* Logo: LOGO_MAIN = logo màu đầy đủ (header, bill, trang khách, linh vật); LOGO_CUP = logo nét trắng trong suốt, chỉ dùng in lên ly 3D.
   1) Nếu logo.js còn bản cũ (chưa upload bản mới) thì vá 2 ký tự lỗi của LOGO_CUP.
   2) Trang /khachhang: mọi chỗ gán LOGO_CUP vào <img> đổi sang LOGO_MAIN (logo trắng đặt lên nền kem sẽ không thấy). */
(()=>{const P='data:image/png;base64,',old=typeof LOGO_MAIN=='undefined'||LOGO_MAIN.length<15000,
  b=LOGO_CUP.slice(P.length),r=(s,i,w,g)=>s[i]==w?s.slice(0,i)+g+s.slice(i+1):s,
  ok=old?P+r(r(b,1198,'D','B'),1982,'3','0'):LOGO_CUP,
  kh=/khachhang/.test(location.pathname),d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:d.enumerable,get:d.get,set(v){d.set.call(this,v===LOGO_CUP?(kh&&typeof LOGO_MAIN!='undefined'?LOGO_MAIN:ok):v)}})})();
/* Trang /khachhang: 3 lớp lá nền là <div> nên không vẽ được SVG -> đổi thành <svg> */
(()=>{const l=document.getElementById('l1');if(!l||l.tagName.toLowerCase()=='svg')return;
['l1','l2','l3'].forEach(id=>{const o=document.getElementById(id);if(!o)return;const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.id=id;s.setAttribute('class',o.className);o.replaceWith(s)})})();

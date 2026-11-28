/* SauCop — icon thanh điều hướng dạng 3D (SVG có đổ khối, bóng, ánh sáng). Thay cho emoji. */
(function(){
const defs=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="ig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f58a"/><stop offset=".5" stop-color="#6fc03a"/><stop offset="1" stop-color="#1d6b2a"/></linearGradient>
<linearGradient id="igd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2fa040"/><stop offset="1" stop-color="#0f4a1c"/></linearGradient>
<linearGradient id="ia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe9a6"/><stop offset=".5" stop-color="#d9b25a"/><stop offset="1" stop-color="#9a6f1c"/></linearGradient>
<linearGradient id="ib" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b87a46"/><stop offset="1" stop-color="#4a2c17"/></linearGradient>
<linearGradient id="ib2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d79a5e"/><stop offset="1" stop-color="#8a5328"/></linearGradient>
<linearGradient id="ib3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a8683a"/><stop offset="1" stop-color="#5e3418"/></linearGradient>
<linearGradient id="ip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f1e6c4"/></linearGradient>
<linearGradient id="ic" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cdeeb0" stop-opacity=".95"/><stop offset=".5" stop-color="#8fd05a" stop-opacity=".9"/><stop offset="1" stop-color="#3f9a3c" stop-opacity=".95"/></linearGradient>
<linearGradient id="icf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a34"/><stop offset="1" stop-color="#3a1f0e"/></linearGradient>
<radialGradient id="ish"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs></svg>`;
const sh='<ellipse cx="24" cy="44.5" rx="15" ry="2.6" fill="url(#ish)"/>';
const hi=(d,o=.55)=>`<path d="${d}" fill="#fff" opacity="${o}"/>`;
const I={
/* Bán hàng: giỏ hàng */
sell:`<svg viewBox="0 0 48 48">${sh}
<path d="M3 6h6.2l2 6" fill="none" stroke="url(#ib)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9 13h34l-4.2 17.2a3 3 0 0 1-2.9 2.3H16.8a3 3 0 0 1-2.9-2.3z" fill="url(#ia)" stroke="#8a5f14" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M18 16.5l1.3 12M24.5 16.5v12M31 16.5l-1.3 12M12.2 21h28M13.6 26.5h25.2" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" stroke-linecap="round"/>
${hi('M11 14.2h30l-.6 2.2H11.6z',.6)}
<circle cx="19" cy="39" r="3.6" fill="url(#ib)"/><circle cx="19" cy="39" r="1.3" fill="#e8c96a"/><circle cx="35" cy="39" r="3.6" fill="url(#ib)"/><circle cx="35" cy="39" r="1.3" fill="#e8c96a"/>
<path d="M17 34h20.5" stroke="#6b4a1a" stroke-width="1.6" stroke-linecap="round"/></svg>`,
/* Đơn: hóa đơn */
ord:`<svg viewBox="0 0 48 48">${sh}
<path d="M11 4.5h26a1.5 1.5 0 0 1 1.5 1.5v36l-4.1-3-3.3 3-3.3-3-3.3 3-3.3-3-3.3 3-3.3-3-4.1 3V6A1.5 1.5 0 0 1 11 4.5z" fill="url(#ip)" stroke="#d8c58f" stroke-width="1.2" stroke-linejoin="round"/>
<rect x="14.5" y="10" width="19" height="4" rx="2" fill="url(#igd)"/>
<rect x="14.5" y="18" width="19" height="2.4" rx="1.2" fill="#c9bf9a"/><rect x="14.5" y="23" width="13" height="2.4" rx="1.2" fill="#c9bf9a"/><rect x="14.5" y="28" width="16" height="2.4" rx="1.2" fill="#c9bf9a"/>
<circle cx="32.5" cy="33" r="6.6" fill="url(#ia)" stroke="#8a5f14" stroke-width="1.1"/><circle cx="32.5" cy="33" r="4.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>
<path d="M30.2 34.7l1.7 1.8 3.4-4.3" fill="none" stroke="#14532d" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
${hi('M12 6h9v2.2H12z',.7)}</svg>`,
/* Kho: thùng hàng đẳng cự */
stk:`<svg viewBox="0 0 48 48">${sh}
<path d="M6 15.5L24 8l18 7.5v19L24 42 6 34.5z" fill="#3a1f0e" opacity=".25" transform="translate(0 1.5)"/>
<path d="M24 7l18 8-18 8-18-8z" fill="#e9b97c" stroke="#8a5328" stroke-width="1" stroke-linejoin="round"/>
<path d="M6 15l18 8v19L6 34z" fill="url(#ib2)" stroke="#6b3d1a" stroke-width="1" stroke-linejoin="round"/>
<path d="M42 15l-18 8v19l18-8z" fill="url(#ib3)" stroke="#6b3d1a" stroke-width="1" stroke-linejoin="round"/>
<path d="M15 11l18 8-4.6 2.1L10.4 13.1z" fill="#fff6dc" opacity=".85"/>
<path d="M24 23v19" stroke="#fff" stroke-opacity=".25" stroke-width="1"/>
<path d="M29.5 29.5l8-3.6v5.2l-8 3.6z" fill="url(#ia)" stroke="#8a5f14" stroke-width=".8" stroke-linejoin="round"/>
${hi('M24 8.4l14.3 6.4-1 .5L24 10.3 10.7 15.3l-1-.5z',.55)}</svg>`,
/* Món: ly có nắp + ống hút */
prd:`<svg viewBox="0 0 48 48">${sh}
<path d="M30 12.5L33.3 3.5" stroke="url(#ib)" stroke-width="3" stroke-linecap="round"/>
<path d="M10.5 15.5h27l-3.3 26.2a2.2 2.2 0 0 1-2.2 1.8H16a2.2 2.2 0 0 1-2.2-1.8z" fill="url(#ic)" stroke="#2f7a2a" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M12 27h24l-2 14.2a2 2 0 0 1-2 1.7H16a2 2 0 0 1-2-1.7z" fill="url(#icf)" opacity=".92"/>
<path d="M13 27.2q5.5 2.4 11 0t11 0" fill="none" stroke="#c99a62" stroke-width="2.2" stroke-linecap="round"/>
<rect x="17" y="21" width="6.4" height="6" rx="1.2" fill="#fff" opacity=".75" transform="rotate(-12 20 24)"/><rect x="25" y="18.6" width="5.6" height="5.6" rx="1.2" fill="#fff" opacity=".65" transform="rotate(14 28 21)"/>
<rect x="8.5" y="11.5" width="31" height="5.6" rx="2.8" fill="url(#ib)" stroke="#2f1a0b" stroke-width=".8"/>
${hi('M11 12.4h26v1.5H11z',.45)}<path d="M15.8 19l1.4 15.5" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></svg>`,
/* Báo cáo: cột biểu đồ 3D */
rep:`<svg viewBox="0 0 48 48">${sh}
<path d="M4 38.5l18-4 22 4-18 5z" fill="url(#ib)" stroke="#2f1a0b" stroke-width=".8" stroke-linejoin="round"/><path d="M4 38.5l22 5 18-5" fill="none" stroke="#e9b97c" stroke-opacity=".6" stroke-width=".8"/>
<path d="M9 23l6-1.6v14l-6 1.7z" fill="url(#ia)"/><path d="M15 21.4l4 1.4v14l-4-1.4z" fill="#9a6f1c"/><path d="M9 23l4-1.2 6 1-4 .6z" fill="#fff6c8"/>
<path d="M21 15l6-1.6v22.4l-6 1.7z" fill="url(#ig)"/><path d="M27 13.4l4 1.4v22l-4-1.4z" fill="#1d6b2a"/><path d="M21 15l4-1.2 6 1-4 .6z" fill="#f4ffcf"/>
<path d="M33 7.5l6-1.6V33.7l-6 1.7z" fill="url(#ig)"/><path d="M39 5.9l3.5 1.3v26.5L39 32.4z" fill="#14532d"/><path d="M33 7.5l4-1.2 5.5.9-3.5.7z" fill="#f4ffcf"/>
<path d="M8 17.5l9-5.3 7 3.2 12-9" fill="none" stroke="#c98a2a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M31 5.5l5.5-.6-1.4 5.3z" fill="#c98a2a"/></svg>`
};
const key={sell:'sell',ord:'ord',stk:'stk',prd:'prd',rep:'rep'};
document.body.insertAdjacentHTML('afterbegin',defs);
const paint=()=>{const bs=document.querySelectorAll('#nv button'),ks=['sell','ord','stk','prd','rep'];bs.forEach((b,i)=>{const s=b.querySelector('span');if(s&&ks[i]&&!s.dataset.i){s.dataset.i=1;s.className='i3';s.innerHTML=I[key[ks[i]]]}})};
const g1=window.go;window.go=function(){g1();paint()};paint();
})();

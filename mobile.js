/* Sửa lỗi điện thoại: trong thuộc tính onclick="open=true;go()", tên "open" trỏ tới document.open
   (hàm có sẵn của trình duyệt) chứ không phải biến giỏ hàng của app, nên bấm thanh "🛒 n ly" không mở được giỏ.
   Trên máy tính giỏ luôn hiện nên không bị lỗi. Cầu nối dưới đây trả "open" về đúng biến của app. */
Object.defineProperty(document,'open',{configurable:true,get(){return open},set(v){open=v}});

/* Mượt hơn: ly 3D chỉ vẽ phần đang nhìn thấy (giỏ hàng/popup đang mở thì không vẽ ly nằm phía sau), tạm dừng khi ẩn tab */
(function(){
  const d=window.draw3;if(!d)return;
  window.draw3=function(c,a,b,t){
    if(document.hidden)return;
    if(document.querySelector('.ov')){if(!c.closest('.ov'))return}
    else if(open&&!c.closest('#cart'))return;
    d(c,a,b,t)
  }
})();

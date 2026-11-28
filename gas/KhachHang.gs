/** SauCop — Khách hàng: tích điểm bằng ảnh ly nước, đổi ưu đãi. Dán file này vào CÙNG dự án Apps Script với Code.gs, rồi Deploy lại (New version).
 *  Quy tắc: 1 lần gửi ảnh = 1 điểm; đủ 8 điểm đổi giảm 8.000đ; đủ điểm mà quá 3 ngày chưa đổi thì reset về 0; tối đa 3 lần tích/ngày/số điện thoại.
 *  Ảnh lưu trong thư mục Drive "SauCop-KhachHang-Anh"; lịch sử ở sheet "LichSuTich" (nhân viên tick cột "Đã dùng" khi nhận mã giảm giá). */
const KH_NEED=8,KH_OFF=8000,KH_DAYS=3,KH_MAXD=3,KH_TZ='Asia/Ho_Chi_Minh',KH_FOLDER='SauCop-KhachHang-Anh';
function khSheet_(n,h){const ss=SpreadsheetApp.getActiveSpreadsheet();let s=ss.getSheetByName(n);if(!s){s=ss.insertSheet(n);s.appendRow(h);s.setFrozenRows(1)}return s}
function khFolder_(){const it=DriveApp.getFoldersByName(KH_FOLDER);return it.hasNext()?it.next():DriveApp.createFolder(KH_FOLDER)}
function khachHang_(b){
  const phone=String(b.phone||'').replace(/\D/g,'');
  if(!/^0\d{9}$/.test(phone))return{ok:false,error:'Số điện thoại không hợp lệ'};
  const sh=khSheet_('KhachHang',['SĐT','Điểm','Đủ điểm lúc (ms)','Lần cuối (ms)','Ngày','Số lần trong ngày','Tổng lượt tích','Số lần đổi']);
  const n=sh.getLastRow(),vals=n>1?sh.getRange(2,1,n-1,8).getValues():[];
  let row=-1,s=[phone,0,0,0,'',0,0,0];
  for(let i=0;i<vals.length;i++)if(String(vals[i][0]).replace(/\D/g,'').padStart(10,'0')==phone){row=i+2;s=vals[i].slice();break}
  const now=Date.now(),day=Utilities.formatDate(new Date(),KH_TZ,'yyyy-MM-dd');
  let expired=false;
  if(+s[1]>=KH_NEED&&+s[2]&&now-(+s[2])>KH_DAYS*864e5){s[1]=0;s[2]=0;expired=true}
  if(String(s[4])!=day){s[4]=day;s[5]=0}
  const hist=(type,pts,link,note)=>khSheet_('LichSuTich',['Thời gian','SĐT','Loại','Điểm sau','Ảnh / Mã','Giờ in trên ảnh','Đã dùng']).appendRow([Utilities.formatDate(new Date(),KH_TZ,'dd/MM/yyyy HH:mm:ss'),"'"+phone,type,pts,link,note||'','']);
  let code='';
  if(b.a=='kh_add'){
    if(+s[1]>=KH_NEED)return{ok:false,error:'Bạn đã đủ 8 điểm, hãy đổi ưu đãi trước nhé'};
    if(+s[5]>=KH_MAXD)return{ok:false,error:'Hôm nay bạn đã tích đủ '+KH_MAXD+' lần, mai quay lại nhé'};
    const im=String(b.img||'');
    if(!/^data:image\/jpeg;base64,/.test(im)||im.length<3000||im.length>1200000)return{ok:false,error:'Ảnh không hợp lệ, hãy chụp lại'};
    const name=phone+'_'+Utilities.formatDate(new Date(),KH_TZ,'yyyyMMdd_HHmmss')+'.jpg';
    const f=khFolder_().createFile(Utilities.newBlob(Utilities.base64Decode(im.split(',')[1]),'image/jpeg',name));
    s[1]=+s[1]+1;s[5]=+s[5]+1;s[6]=+s[6]+1;s[3]=now;if(+s[1]>=KH_NEED)s[2]=now;
    hist('Tích điểm',s[1],f.getUrl(),String(b.clientTime||''));
  }else if(b.a=='kh_redeem'){
    if(+s[1]<KH_NEED)return{ok:false,error:'Chưa đủ '+KH_NEED+' điểm'};
    code='SC'+Math.floor(1000+Math.random()*9000)+'-'+phone.slice(-3);
    s[1]=0;s[2]=0;s[7]=+s[7]+1;s[3]=now;
    hist('Đổi ưu đãi giảm '+KH_OFF,0,code);
  }
  if(row<0){row=sh.getLastRow()+1}
  sh.getRange(row,1).setNumberFormat('@');sh.getRange(row,1,1,8).setValues([s]);
  return{ok:true,pts:+s[1],need:KH_NEED,off:KH_OFF,fullAt:+s[2],expireAt:+s[2]?+s[2]+KH_DAYS*864e5:0,todayN:+s[5],maxDay:KH_MAXD,expired:expired,code:code};
}

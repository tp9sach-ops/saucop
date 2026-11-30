/** SauCop — Backend lưu dữ liệu trên Google Sheet. Dán vào Apps Script gắn với 1 Google Sheet rồi Deploy > Web app (Execute as: Me, Access: Anyone). */
const SH='Data';
const out_=o=>ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
function sheet_(){const ss=SpreadsheetApp.getActiveSpreadsheet();return ss.getSheetByName(SH)||ss.insertSheet(SH)}
function read_(){
  const s=sheet_(),n=s.getLastRow();if(n<1)return{rev:0,data:null};
  const v=s.getRange(1,1,n,1).getValues().map(r=>String(r[0]));
  return{rev:+v[0]||0,data:v.length>1?JSON.parse(v.slice(1).join('')):null};
}
function doGet(){return out_({ok:true,msg:'SauCop GAS OK'})}
function doPost(e){
  try{const q=JSON.parse(e.postData.contents);if(q.a=='rev'){const s=sheet_();return out_({ok:true,rev:s.getLastRow()<1?0:(+s.getRange(1,1).getValue()||0)})}}catch(x){}
  const l=LockService.getScriptLock();
  try{
    l.waitLock(20000);
    const b=JSON.parse(e.postData.contents);
    if(String(b.a).indexOf('kh_')==0)return out_(khachHang_(b));   /* khách hàng tích điểm: xem KhachHang.gs */
    const c=read_();
    if(b.a=='load')return out_({ok:true,rev:c.rev,data:c.data});
    if(b.a=='save'){
      if(+b.rev!==c.rev)return out_({ok:false,conflict:true,rev:c.rev,data:c.data});
      const j=JSON.stringify(b.data),p=[['']];
      for(let i=0;i<j.length;i+=40000)p.push([j.slice(i,i+40000)]);
      p[0][0]=String(c.rev+1);
      const s=sheet_();s.clear();const r=s.getRange(1,1,p.length,1);r.setNumberFormat('@');r.setValues(p);
      return out_({ok:true,rev:c.rev+1});
    }
    return out_({ok:false,error:'unknown'});
  }catch(err){return out_({ok:false,error:String(err)})}
  finally{try{l.releaseLock()}catch(x){}}
}

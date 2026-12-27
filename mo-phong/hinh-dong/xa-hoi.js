'use strict';
// SP1035 · Vẽ mới toàn bộ hình học bằng dữ liệu của từng ví dụ. Đồng hồ chỉ nhịp đọc.
(()=>{
const {bai,txt,dot,row,arr,line,path,poly,group,num,pal,band,range,tap,cap,delta,ease,map,mix,quiz,move,number,dash,dec,pct}=Ve;
const {ink,stone,mint,teal,brick,sun,sea,plum,sky,milk}=pal;
const page='#fffbf3',white='#fffefa',bone='#f1eada',sand='#ddcdb9',gold='#f8df9c',wood='#a16431',umber='#664126',clay='#b64b27',
  rose='#f9e0d2',rust='#9b4224',violet='#64427c',lilac='#eee5f6',cyan='#d4edec',pine='#104c49',navy='#143c59',deep='#103347',
  moss='#406637',sage='#e6efda',gray='#71808b',mist='#e6ecee',edge='#c9c0b3';
const code='SP1035',refs={
 "16": [
  "C. Mác · Tư bản quyển I, chương 7 bản tiếng Anh về lao động và tạo giá trị",
  "https://www.marxists.org/archive/marx/works/1867-c1/ch07.htm"
 ],
 "17": [
  "C. Mác · Tư bản quyển I, chương 9 bản tiếng Anh về giá trị mới và giá trị thặng dư",
  "https://www.marxists.org/archive/marx/works/1867-c1/ch09.htm"
 ],
 "63": [
  "C. Mác • Tư bản, quyển I, bản tiếng Anh chương 6, mua và bán sức lao động",
  "https://www.marxists.org/archive/marx/works/1867-c1/ch06.htm"
 ],
 "5": [
  "Mác và Ăngghen · Tuyên ngôn của Đảng Cộng sản, chương I về giai cấp tư sản và vô sản (1848)",
  "https://www.marxists.org/archive/marx/works/1848/communist-manifesto/ch01.htm"
 ],
 "19": [
  "Ban Chấp hành Trung ương khóa X · Nghị quyết 20-NQ/TW ngày 28/01/2008 về giai cấp công nhân Việt Nam",
  "https://tulieuvankien.dangcongsan.vn/van-kien-tu-lieu-ve-dang/hoi-nghi-bch-trung-uong/khoa-x/nghi-quyet-so-20-nqtw-ngay-28012008-hoi-nghi-lan-thu-sau-ban-chap-hanh-trung-uong-dang-khoa-x-ve-tiep-tuc-xay-dung-giai-609?categoryId=104000072"
 ],
 "64": [
  "Lý luận chính trị · Một số thành tựu nhận thức lý luận mới về giai cấp công nhân Việt Nam",
  "https://lyluanchinhtri.vn/mot-so-thanh-tuu-nhan-thuc-ly-luan-moi-ve-giai-cap-cong-nhan-viet-nam-352.html"
 ],
 "65": [
  "Lý luận chính trị · Ph. Ăngghen về sứ mệnh lịch sử của giai cấp công nhân",
  "https://lyluanchinhtri.vn/tu-tuong-ph-angghen-ve-su-menh-lich-su-cua-giai-cap-cong-nhan-gia-tri-va-nhung-van-de-can-bo-sung-phat-trien-hien-nay-304.html"
 ],
 "66": [
  "Lý luận chính trị · Xây dựng liên minh công – nông – trí thức trong thời kỳ đổi mới",
  "https://lyluanchinhtri.vn/xay-dung-lien-minh-cong-nong-tri-thuc-trong-thoi-ky-doi-moi-1121.html"
 ],
 "22": [
  "Văn kiện Đại hội XI · Cương lĩnh bổ sung, phát triển năm 2011, phần II về mô hình, mục tiêu, phương hướng và quan hệ",
  "https://tulieuvankien.dangcongsan.vn/ban-chap-hanh-trung-uong-dang/dai-hoi-dang/lan-thu-xi/cuong-linh-xay-dung-dat-nuoc-trong-thoi-ky-qua-do-len-chu-nghia-xa-hoi-bo-sung-phat-trien-nam-2011-1528"
 ],
 "75": [
  "Lý luận chính trị · Lực lượng sản xuất, quan hệ sản xuất và sự phù hợp trong thực tiễn Việt Nam",
  "https://lyluanchinhtri.vn/nhan-thuc-ro-hon-moi-quan-he-giua-luc-luong-san-xuat-va-quan-he-san-xuat-tu-thuc-tien-viet-nam-345.html"
 ],
 "77": [
  "Tư liệu văn kiện Đảng · Báo cáo tại Đại hội IX (2001), giải thích bỏ qua và kế thừa thành tựu",
  "https://tulieuvankien.dangcongsan.vn/ban-chap-hanh-trung-uong-dang/dai-hoi-dang/lan-thu-ix/bao-cao-cua-ban-chap-hanh-trung-uong-dang-khoa-viii-ve-cac-van-kien-tai-dai-hoi-dai-bieu-toan-quoc-lan-thu-ix-1546?categoryId=104000021"
 ],
 "26": [
  "Hiến pháp hợp nhất 52/VBHN-VPQH năm 2025 · Điều 2–9, 14, 24, 26–29, 36, 51, 69, 70, 74, 94, 102–103, 107, 113–114, 119",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/52-vbhn-vpqh.pdf"
 ],
 "201": [
  "Công báo 1245 + 1246 · Luật Thực hiện dân chủ ở cơ sở theo bản hợp nhất 87/VBHN-VPQH, Điều 15, 17–18, 20–21 và 30",
  "https://congbao.chinhphu.vn/tai-ve-van-ban-so-87-vbhn-vpqh-45979-58543?format=pdf#page=12"
 ],
 "89": [
  "Luật 38/2026/QH16 · Điều 3, 7, 12–14, 17 và 21 về các bước thực hiện dân chủ ở cơ sở từ 01/03/2027, lưu ý ngoại lệ bộ tiêu chí",
  "https://congbaocdn.chinhphu.vn/180507251028987904/2026/12/24/472132-1798083703_v1_1798085115_signed.pdf#page=7"
 ],
 "28": [
  "Công báo số 657 ngày 24/12/2026 · Luật 38/2026/QH16, Điều 67–69 về hiệu lực, chuyển tiếp và áp dụng",
  "https://congbaocdn.chinhphu.vn/180507251028987904/2026/12/24/472132-1798083703_v1_1798085115_signed.pdf#page=45"
 ],
 "141": [
  "Công báo điện tử · Luật 38/2026/QH16, hồ sơ ban hành và ngày hiệu lực chung",
  "https://congbao.chinhphu.vn/van-ban/luat-so-38-2026-qh16-472132/72126.htm"
 ],
 "29": [
  "Nghị quyết 19-NQ/TW năm 2022 · vai trò của nông dân, liên kết sản xuất và xây dựng nông thôn",
  "https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-19-nq-tw-ve-nong-nghiep-nong-dan-nong-thon-119220626164012907.htm"
 ],
 "31": [
  "Nghị quyết 45-NQ/TW năm 2023 · xây dựng đội ngũ trí thức, hoạt động sáng tạo và tư vấn",
  "https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-45-ve-tiep-tuc-xay-dung-va-phat-huy-vai-tro-cua-doi-ngu-tri-thuc-119231204122208681.htm"
 ],
 "74": [
  "Nghị quyết 20-NQ/TW ngày 16/6/2022, khóa XIII · Kinh tế tập thể, đối chiếu số hiệu trùng với văn bản khóa X",
  "https://tulieuvankien.dangcongsan.vn/he-thong-van-ban/van-ban-cua-dang/nghi-quyet-so-20-nqtw-ngay-1662022-hoi-nghi-lan-thu-nam-ban-chap-hanh-trung-uong-dang-khoa-xiii-ve-tiep-tuc-doi-moi-phat-8630"
 ],
 "102": [
  "Hiến pháp Việt Nam năm 2013, bản hợp nhất 2025 · Điều 42, quyền xác định dân tộc, dùng tiếng mẹ đẻ, lựa chọn ngôn ngữ giao tiếp",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/52-vbhn-vpqh.pdf#page=10"
 ],
 "37": [
  "Quốc hội · Luật Tín ngưỡng, tôn giáo 07/2026/QH16, Điều 2–4, 7–9, 60–61",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/07-qh16.signed.pdf"
 ],
 "104": [
  "Bộ Văn hóa, Thể thao và Du lịch · Thực hành Then của người Tày, Nùng, Thái được ghi danh năm 2019",
  "https://bvhttdl.gov.vn/thuc-hanh-then-cua-nguoi-tay-nung-thai-o-viet-nam-duoc-unesco-ghi-danh-vao-danh-sach-di-san-van-hoa-phi-vat-the-dai-dien-cua-nhan-loai-2019121306572164.htm"
 ],
 "38": [
  "Văn phòng Quốc hội · Luật Hôn nhân và gia đình, bản hợp nhất 121/VBHN-VPQH năm 2025, Điều 2–3, 5, 8–9, 14–15, 17–23, 51–57, 68–72 và 78–81",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/9/121-vbhn-vpqh.pdf"
 ],
 "125": [
  "Tổng cục Thống kê · Sổ tay Điều tra dân số và nhà ở giữa kỳ 2024, khái niệm đơn vị hộ",
  "https://www.nso.gov.vn/wp-content/uploads/2024/03/So-tay_HDSD_WEB_DSGK2024_final.pdf#page=12"
 ],
 "202": [
  "Tổng cục Thống kê · Điều tra dân số và nhà ở giữa kỳ 2024, Biểu 1.4 trang 19, phân bố hộ một người qua hai kỳ",
  "https://nso.gov.vn/wp-content/uploads/2024/12/Dieu-tra-Dan-so-giua-ky-2024-31.12-1.pdf#page=20"
 ],
 "129": [
  "Thủ tướng Chính phủ · Quyết định 2238/QĐ-TTg ngày 30/12/2021, Chiến lược phát triển gia đình Việt Nam đến năm 2030",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2022/01/2238.signed.pdf"
 ]
};
function define(n,sec,keys,spec){
 bai({id:code+'-'+n,code,n,k:n,sec:n+'.'+sec,refs:keys.map(k=>refs[k]),duration:4900,...spec})
}
const step=(name,lead,draw,check,duration=4800)=>({name,lead,draw,check,duration});
const adjust=(q,key,value,why,nudge,require={},tol=0)=>({...move(q,key,value,why,tol),nudge,require});
const calc=(q,ans,unit,why,nudge,tol=0)=>({...number(q,ans,unit,tol,why),nudge});
const start=(x,y,s,sz=18,col=ink,b=650)=>txt(x,y,s,sz,col,b,'start');
const end=(x,y,s,sz=18,col=ink,b=650)=>txt(x,y,s,sz,col,b,'end');
const panel=(x,y,w,h,fill=white,stroke=edge,r=13)=>row(x,y,w,h,r,fill,stroke,1.5);
const mid=(x,y,s,sz=18,col=ink,b=650)=>txt(x,y,s,sz,col,b);
const disk=(x,y,r,s,col,size=18,paper='#fff',rim=page)=>dot(x,y,r,col,rim,2)+mid(x,y+size*.35,s,size,paper,750);
const ell=(cx,cy,rx,ry,bg,col='none',sw=1)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+bg+'" stroke="'+col+'" stroke-width="'+sw+'"/>';
const atXY=(x,y,g,o=1,extra='')=>group(g,'translate('+x+' '+y+')',o,extra);
const rotate=(x,y,a,g)=>group(g,'rotate('+a+' '+x+' '+y+')');
const fade=(g,u)=>group(g,'',u);
const click=(key,v,g)=>group(g,'',1,tap(key,v));
const stamp=(x,y,w,h,s,k,v,act,col=teal,size=17)=>click(k,v,row(x,y,w,h,9,act?col:white,act?col:edge,act?2:1.5)+mid(x+w/2,y+h/2+size*.34,s,size,act?white:ink,act?730:600));
const head=(title,note)=>start(23,32,title,21,ink,730)+end(817,32,note,17,stone,600);
const baseline=(a,b,c=ink)=>row(18,458,804,48,10,bone)+start(34,489,a,18,c,700)+end(805,489,b,18,stone,620);
function slide(key,lo,hi,x0,x1,y,slop=23,step=1){
 const hit=p=>p.x>=x0-slop&&p.x<=x1+slop&&Math.abs(p.y-y)<=slop;
 const at=p=>({[key]:+cap(lo+step*Math.round((p.x-x0)/(x1-x0)*(hi-lo)/step),lo,hi).toFixed(6)});
 return {drag:p=>hit(p)?at:null,point:p=>hit(p)?at(p):null}
}
function guide(x,y,w=12,col=brick){
 return path('M'+(x-w)+' '+(y-8)+'h'+(2*w)+'l-'+w+' 11Z',col,2,col)+dot(x,y-5,2.7,white)
}
function tick(x,y,col=teal,w=2.5){return path('M'+(x-7)+' '+(y-1)+'l5 5 10 -11',col,w)}
function capsule(x,y,w,h,fill,col){
 return row(x,y,w,h,h/2,fill,col,1.3)+dot(x+w*.35,y+h/2,h*.17,col)+dot(x+w*.65,y+h/2,h*.17,col)
}
function transfer(x,y,X,Y,u,color=teal,r=6){
 return dot(mix(x,X,u),mix(y,Y,u),r,color,white,2)
}

{
// 1.4 · Cùng đơn vị giá trị cho ba phần. Thời gian trên thước là giả định của mô hình.
const ticks=slide('can',2,6,210,490,397,23);
function loom(a){
 const x=68,y=92,n=18,h=86,thread=9;
 const wheel=(x,y,r)=>{
  const spokes=range(4,j=>rotate(x,y,j*45+a*180,line(x-r+2,y,x+r-2,y,wood,3)));
  return dot(x,y,r,gold,umber,3)+spokes+dot(x,y,5,umber,white,1)
 };
 let g=panel(18,51,291,259,'#fff4df','#d8c6a8');
 g+=line(34,287,293,287,'#cab593',2)+ell(162,285,119,9,'#e4d1ae');
 for(let p of [48,253]){
  g+=row(p,85,20,198,4,wood,umber,2)+row(p+4,88,4,182,1,'#c0874a')+
     row(p-9,270,39,13,4,umber)
 }
 // Trục cuộn, sợi dọc, thoi và phần vải đã dệt
 g+=row(64,93,192,161,2,'#f9eccd');
 g+=range(n+1,j=>line(x+14+j*thread,y+8,x+14+j*thread,252,j%2?'#bc9057':'#84603a',1.6));
 g+=row(59,82,203,25,11,'#b07740',umber,2)+row(77,83,167,23,8,'#ead7a6','#a37138')+
    range(25,j=>line(81+j*6.45,86,81+j*6.45,102,'#cbb27c',2));
 g+=row(71,244,180,20,8,wood,umber,2);
 const bands=20;
 g+=range(bands,j=>{
  const count=cap(a*2-j),dy=(h/bands),yy=250-(j+count)*dy;
  if(count<=0)return '';
  let z=row(79,yy,168,dy*count+.3,0,j%2?teal:'#25887c');
  if(count>.5)z+=range(9,k=>row(80+18.4*k+(j%2)*8.3,yy,9.2,Math.max(0,dy*count-.8),.3,j%5===4?'#f8d470':'#a4dcd2'));
  return z
 });
 const shift=(1-Math.cos(a*2*Math.PI))*.5,shx=mix(75,187,shift),sy=141-4*Math.sin(a*2*Math.PI);
 g+=row(65,118,190,9,4,'#ac7238',umber,2)+row(63,154,194,8,4,wood,umber,2)+
    line(78,152,shx+28,sy,'#0f796a',2)+atXY(shx,sy,path('M0 0L13 -8H49L60 0L49 8H13Z',umber,2,sun)+row(16,-4,27,8,4,teal)+line(21,-2,39,-2,mint,2));
 g+=wheel(56,241,23)+wheel(266,98,16);
 g+=row(90,260,145,20,8,'#d9ae67',umber,2)+line(98,267,226,267,'#ffeda8',2);
 g+=mid(161,73,'Lô vải trong một ngày',17,umber,700);
 return g
}
function ledger(i,c,t,labels){
 const task=['Theo đường thoi dệt','Tách phần chuyển vào','Đặt ranh giới giờ cần thiết','Tìm đúng mẫu số','Dựng ngược từ phần vượt','Cùng tổng, khác cấu tạo'][i];
 const z=map(t,.015,.985);
 const frac=[z,z,mix(z,z*z,.42),Math.sqrt(z),mix(z,z*z,.65),z][i];
 const hours=Math.round(frac*c.ngay*10)/10;
 const part=Math.round(c.chuyen*hours/c.ngay),fresh=Math.round(10*hours),v=Math.min(c.can*10,fresh),m=fresh-v;
 const total=part+fresh,h=c.ngay,H=c.can,V=10*H,M=10*(h-H),C=c.chuyen;
 const x0=348,k=2.22;
 let fig=loom(frac*c.ngay);
 if(i===5){
  fig=panel(18,51,291,259,'#fff4df','#d8c6a8');
  fig+=start(35,80,'Hai lô · thước 0–200',17,umber,700);
  for(let [y,title,v1,v2,v3]of [[98,'A · cố định',70,50,30],[190,'B · lựa chọn',C,V,M]]){
   fig+=start(35,y+15,title,17,ink,690)+end(291,y+15,'Tổng '+(v1+v2+v3),17,ink,650);
   fig+=row(35,y+26,256,28,3,bone)+row(35,y+26,v1*1.28,28,2,gray)+row(35+1.28*v1,y+26,1.28*v2,28,2,sea)+row(35+1.28*(v1+v2),y+26,1.28*v3,28,2,violet);
   if(y===190)fig+=line(35+1.28*total,y+20,35+1.28*total,y+59,ink,2.7);
   fig+=start(35,y+79,'c = '+v1,16,stone)+mid(164,y+79,'v = '+v2,16,sea)+end(290,y+79,'m = '+v3,16,violet)
  }
  fig+=line(35,285,291,285,sand)+range(5,j=>line(35+64*j,281,35+64*j,290,stone,1.5))
 }
 let g=head(task,'Ví dụ của xưởng dệt · đơn vị giá trị')+fig+panel(323,51,499,259);
 g+=start(346,84,'Tổng '+total,21,ink,710)+end(799,84,labels?part+' đã có + '+fresh+' mới':total+' đơn vị',18,teal);
 g+=start(346,162,'Phần mới '+fresh,20,teal,710)+end(799,162,labels?v+' cần thiết + '+m+' thặng dư':'10 mỗi giờ',17,ink);
 for(const y of [98,176])g+=row(x0,y,200*k,29,4,'#eee9df');
 const begin=x0+k*part;
 g+=row(x0,98,k*part,29,2,gray)+row(begin,98,k*fresh,29,2,teal);
 g+=line(begin,128,begin,142,gray,1.8,dash)+line(begin,169,begin,175,gray,1.8,dash);
 if(part>0){
  g+=range(Math.floor((part*k-3)/9),j=>line(x0+3+j*9,199,x0+8+j*9,182,'#c1b9aa',2));
  if(part>=17&&labels){const w=part<100?32:42;g+=row(x0+part*k/2-w/2,180,w,21,4,page)+mid(x0+part*k/2,196,'−'+part,15,ink,680)}
 }
 g+=row(begin,176,k*v,29,2,sea)+row(begin+k*v,176,k*m,29,2,violet);
 if(i===1&&part>2)g+=row(x0-1,96,k*part+2,33,5,'none',rust,2.7);
 if(i>=2&&m>0)g+=line(begin+k*v,170,begin+k*v,211,ink,1.8);
 if(i===3&&v>0)g+=row(begin-1,174,k*v+2,33,5,'none',navy,2.2);
 g+=range(5,j=>line(x0+j*k*50,208,x0+j*k*50,216,gray,1.5)+mid(x0+j*k*50,234,j*50,15,stone,620));
 g+=start(344,282,'c = '+C,17,ink,680)+range(5,j=>{
  const p=[20,50,60,70,100][j];
  return stamp(424+j*77,256,71,39,'c = '+p,'chuyen',p,c.chuyen===p,navy,16)
 });
 g+=start(23,346,'Ngày lao động',19,ink,700)+start(175,346,h+' giờ',18,teal,700)+
    range(5,j=>stamp(338+j*98,321,84,36,(6+j)+' giờ','ngay',6+j,h===6+j,teal));
 const x=r=>70+70*r,y=382;
 g+=range(10,j=>{
  let done=cap(hours-j),col=j<H?sea:violet,unused=j>=h;
  return row(x(j)+1,y,68,32,3,unused?bone:j<H?sky:lilac)+
     (unused?line(x(j)+18,y+5,x(j)+52,y+27,'#b8aea0',2):row(x(j)+1,y,68*done,32,3,col))+
     (unused?'':mid(x(j)+35,y+22,j+1,17,done>=.55?white:ink,690))
 });
 g+=line(x(H),376,x(H),421,brick,3)+guide(x(H),375)+dot(x(H),399,8,white,brick,3);
 g+=line(x(hours),415,x(hours),422,pine,2)+dot(x(hours),422,3.5,pine);
 g+=start(23,446,labels?'Mốc kéo được · giờ 2 đến 6':'Giờ cần thiết · '+H,16,stone,640)+
    end(817,446,labels?'Cần thiết '+H+' giờ   /   Thặng dư '+(h-H)+' giờ':'Ngày '+h+' giờ',17,ink,680);
 const right=['Mỗi giờ thêm 10 đơn vị mới','Tổng trừ phần chuyển vào','Mốc cam ở cuối giờ '+H,'So với phần cần thiết','Số giờ sau mốc cam','Chỉ một tổng chưa nói đủ'][i];
 const details=['Giá trị tích lũy  '+total,'Phần mới  '+total+' − '+part+' = '+fresh,'Phần vượt đang có  '+m,
   'Tỷ suất cả ngày  '+M+' / '+V+(M*1000%V?' ≈ ':' = ')+pct(M/V,1),'Cả ngày  ('+h+' − '+H+') × 10 = '+M,'Cả lô  '+C+' + '+V+' + '+M+' = '+(C+10*h)][i];
 g+=baseline(details,right,i===3?violet:pine);
 const opt=['Bấm độ dài ngày ở dưới máy để so lượng giá trị mới. Mô hình cho mỗi giờ cùng tạo 10 đơn vị và quy phần đầu vào chuyển dần theo giờ, làm tròn từng phần tới đơn vị.',
   'Bấm một mức c. Giữ ngày làm và mốc cam cố định. Thanh tổng đổi, đoạn xanh lam và tím cùng dịch chỗ nhưng giữ nguyên độ dài cuối pha.',
   'Kéo chấm viền cam trên dãy giờ, hoặc đổi số giờ cần thiết bên dưới. Phần xanh lam và tím bù trừ nhau trong cùng ngày. Đừng cộng phần gạch chéo lần thứ hai.',
   'Đọc ô tỷ suất cho cả ngày. Khi số giờ cần thiết bằng số giờ cả ngày, phần vượt và tỷ suất cùng bằng 0. Số giờ cần thiết trong ví dụ luôn dương.',
   'Chọn ngày ở hàng nút, kéo mốc cam rồi so thanh tím. Trường hợp có cùng số giờ sau mốc vẫn có thể khác nhau về tỷ suất.',
   'Hai lô bên trái cho số cuối ngày. Vạch đen trên B đi theo phần đã làm ở bảng phải. So cấu tạo hai lô có tổng 150. Câu hỏi về năng lực tổ chức của người lao động đòi dữ liệu khác.'][i];
 return {svg:g,look:'**Đã đọc '+dec(hours,1)+' / '+h+' giờ.** '+opt+(t>=1?'':' Đưa phim đến cuối pha trước khi đối chiếu toàn bộ ngày.')}
}
define(1,4,[16,17,63,5],{
 label:'Một tấm vải mang bao nhiêu giá trị mới?',
 goal:'Theo con thoi qua một ngày lao động. Tách phần có sẵn trong đầu vào, phần mới và phần vượt. Sau đó làm ngược để tạo hai lô cùng tổng mà khác cách hình thành.',
 source:'Vẽ theo ví dụ ở mục 1.4 và khung giá trị của C. Mác trong Tư bản, quyển I, bản tiếng Anh chương 6, 7 và 9. Giả định sức lao động được mua đúng giá trị, lao động đồng nhất về cường độ và độ phức tạp. Mỗi giờ thêm 10 đơn vị giá trị mới. Phần sợi và hao mòn thiết bị phân bổ đều theo thời gian của lô trong ví dụ.',
 limit:'Đồng hồ cho nhịp đọc. Số lẻ trên các thanh được làm tròn từng phần tới đơn vị. Số lượt thoi và dải màu chỉ giúp theo dõi thời gian. Các lô được đặt cạnh nhau để phân tích, không đo năng suất hay lợi nhuận thực tế. Thời gian cần thiết ở đây là phần ngày tạo giá trị ngang giá trị sức lao động.',
 controls:[['chuyen','Giá trị tư liệu chuyển vào lô (c)',20,100,10,70,'đơn vị'],['ngay','Độ dài ngày lao động',6,10,1,8,'giờ'],['can','Thời gian lao động cần thiết',2,6,1,5,'giờ']],
 steps:[
  step('Theo một lô vải từ đầu ngày','Sợi đã có giá trị trước khi vào xưởng. Trong lúc thoi chạy, lao động của người đứng máy tạo thêm một phần mới. Thử dự đoán nếu đổi độ dài ngày mà giữ giá trị đầu vào của cả lô, thanh trên thay đổi ở đoạn nào.','Vẽ đường từ cuộn sợi tới tấm vải. Bên cạnh đặt hai nét, một cho phần chuyển từ đầu vào và một cho phần được tạo trong ngày.',(_,c)=>calc('Cuối ngày '+c.ngay+' giờ, riêng phần do lao động trong ngày tạo ra là bao nhiêu nếu mỗi giờ thêm 10 đơn vị?',10*c.ngay,'đơn vị giá trị','Lấy '+c.ngay+' × 10 = '+10*c.ngay+'. Giá trị sợi và phần hao mòn của máy đã có trước ngày lao động đang xét.','Chỉ nhân số giờ của cả ngày với phần tạo thêm trong một giờ.')),
  step('Gỡ phần có sẵn khỏi tổng','Dải xám là giá trị tư liệu sản xuất chuyển vào lô, ký hiệu **c**. Đối chiếu dải gạch chéo với hàng trên rồi thử đổi c. Nếu hai lô có cùng độ dài ngày, giá trị mới của chúng thay đổi thế nào?','Giữ một thước đo chung 0–200. Gạch phần đầu bằng đúng c. Đặt ngoặc quanh phần còn lại rồi so khi đổi c.',adjust('Đặt ngày 8 giờ. Lô hàng có tổng 130 đơn vị. Chọn giá trị c khớp với cả hai dữ kiện.','chuyen',50,'Ngày 8 giờ tạo 80 đơn vị. Phần còn lại trong 130 bằng 50 nên c phải là 50.','Lùi từ tổng 130 bằng đúng 8 lần phần tăng trong một giờ.',{ngay:8})),
  step('Ranh giới nào chia phần mới?','Giả sử tiền mua sức lao động bằng giá trị sức lao động, ký hiệu **v**. Phần ngày tạo ra lượng tương đương gọi là thời gian lao động cần thiết. Lao động sau mốc cam tạo phần vượt, tức giá trị thặng dư **m**.','Vẽ đủ số ô của ngày, đánh mốc khi tích lũy vừa bằng v. Ghi 10 vào mỗi ô bên phải rồi cộng riêng nhóm đó.',(_,c)=>calc('Với ngày '+c.ngay+' giờ và '+c.can+' giờ cần thiết, giá trị thặng dư cả ngày bằng bao nhiêu?',10*(c.ngay-c.can),'đơn vị giá trị','Lấy phần mới '+(10*c.ngay)+' trừ giá trị sức lao động '+(10*c.can)+'. Kết quả bằng '+10*(c.ngay-c.can)+'. Đoạn gạch chéo đã bị loại khi tìm phần mới.','Đếm số ô có màu sau mốc cam ở cuối pha, rồi đổi giờ ra đơn vị giá trị.')),
  step('Chọn mẫu số khi tính tỷ suất','Một ngày có thể tạo cùng phần vượt với ngày khác nhưng cần thời gian bù giá trị sức lao động khác nhau. Tỷ suất giá trị thặng dư trong mô hình là {{m / v × 100%}}. So tỷ số giờ sau mốc với giờ trước mốc.','Vẽ hai thanh m và v cùng đơn vị. Ghi m ở tử, v ở mẫu. Kiểm tỉ lệ với hai đoạn thời gian, kể cả khi m bằng 0.',adjust('Giữ ngày 8 giờ. Kéo mốc cần thiết để tỷ suất giá trị thặng dư bằng 100%.','can',4,'Tỷ suất bằng 100% khi phần vượt bằng giá trị sức lao động. Tám giờ chia làm hai đoạn bằng nhau, mỗi đoạn bốn giờ.','Hai phần của ngày phải dài bằng nhau. Kiểm lại mẫu số trước khi thay đổi c.',{ngay:8})),
  step('Đi ngược từ một phần vượt đã biết','Một người chỉ ghi phần vượt và thời gian cần thiết. Hãy khôi phục độ dài ngày bằng cách đổi phần vượt về giờ rồi nối hai đoạn. Thử đổi c sau khi khớp để kiểm đại lượng nào còn bỏ ngỏ.','Dựng hai đoạn thẳng nối đầu. Đoạn đầu dài 3 ô, đoạn sau được suy từ 40 đơn vị thặng dư. Khoanh cả hai để biểu diễn ngày.',adjust('Phần vượt là 40 đơn vị và thời gian cần thiết là 3 giờ. Đặt mốc 3 giờ rồi chọn độ dài ngày phù hợp.','ngay',7,'Bốn mươi đơn vị cần bốn giờ trong ví dụ này. Cộng ba giờ cần thiết cho ngày bảy giờ. Chưa có căn cứ xác định c.','Quy phần vượt ra thời gian trước khi ghép với ba giờ cần thiết.',{can:3})),
  step('Hai lời giải cho cùng một tổng','Giữ mốc cam ở giờ 5. Đặt c bằng 70 rồi chọn ngày 8 giờ. Lưu trong sổ cả tổng lẫn phần mới. Sau đó đặt c bằng 60 và ngày 9 giờ. Một con số trùng không bảo đảm hai cấu tạo trùng nhau.','Vẽ hai thanh tổng 150. Đặt ranh giới c lần lượt ở 70 và 60, giữ v bằng 50. Viết bên cạnh mỗi thanh một câu hỏi chưa thể trả lời từ các con số.',quiz('Cả hai lô đều có tổng 150 và v bằng 50. Lô A có c bằng 70, lô B có c bằng 60. Nhận định nào đủ căn cứ?','Lô B có phần vượt cao hơn A 10 đơn vị','Hai lô có phần vượt bằng nhau do cùng tổng','Lô A có lợi nhuận ròng cao hơn B 10 đơn vị','Phần mới lần lượt là 80 và 90, nên phần vượt là 30 và 40. Phép tính minh họa một quan hệ giá trị. Để bàn tới sứ mệnh lịch sử còn phải xét lực lượng xã hội và điều kiện thực hiện.','Hai lô cùng tổng nhưng phần chuyển từ đầu vào khác nhau.','Đề cho các bộ phận giá trị trong mô hình lý luận, chưa cho dữ liệu bán hàng và chi phí kế toán.'))
 ],
 sketch:{phase:2,values:{chuyen:70,ngay:8,can:5},prompt:'Tìm ba mốc tại mép dưới hàng ô giờ. Đoạn đầu ứng với lượng ngang giá trị sức lao động. Đoạn sau tạo phần vượt.',pins:[['Đầu ngày, mép trái ô 1',70,414,18],['Ranh giới giờ cần thiết',420,414,18],['Cuối ngày, mép phải ô 8',630,414,18]],answer:'Hai đoạn dài 5 và 3 ô. Mỗi ô ứng với 10 đơn vị nên giá trị mới là 80 và phần vượt bằng 30.'},
 scene:ledger,preview:[2,{chuyen:70,ngay:8,can:5},1],...ticks
});
}

{
// 2.3 · Một vòng trao đổi chỉ truyền tài liệu đã có trước khi vòng bắt đầu.
const route=['ab','bc','ca'],names=['A','B','C'],kinds=['Chia kết quả','Đại diện','Tôn trọng nghề'];
const tone=[teal,sea,violet],soft=[mint,sky,lilac];
const topics=[
 'Ca A muốn thay đổi cách chia phần tăng thêm của sản xuất.',
 'Ca B muốn biết người lao động tham gia quyết định công thông qua thiết chế nào.',
 'Ca C đặt vấn đề xóa định kiến với một nghề bị xem nhẹ.'
];
function dossiers(c){
 const list=[[[0],[1],[2]]];
 for(let r=0;r<c.vong;r++){
  const prev=list[r],next=prev.map(s=>[...s]);
  for(let a=0;a<3;a++)if(c[route[a]]){
   const receiver=next[(a+1)%3];
   for(const it of prev[a])if(!receiver.includes(it))receiver.push(it)
  }
  list.push(next)
 }
 return list
}
function sheet(x,y,j,on,highlight=false,r=1){
 const shade=tone[j];
 const body=path('M-17 -20H6L17 -9V20H-17Z',on?shade:'#b7afa2',2,on?soft[j]:white,on?'':dash)+
   path('M6 -19V-9H16',on?shade:'#b7afa2',1.5,on?white:'none')+
   (on?mid(0,6,j+1,18,shade,730)+line(-8,12,8,12,shade,2):line(-5,3,5,3,'#cec6ba',2));
 return atXY(x,y,(highlight?row(-23,-25,46,50,8,'none',umber,2.2):'')+body,r)
}
function suggestion(i,c,t,lab){
 const scale=map(t,.14,.93)*c.vong;
 const d=dossiers(c),at=Math.min(c.vong,Math.floor(scale+1e-8)),old=d[at],z=scale-at;
 const open=route.map(k=>c[k]);
 const center=[[126,133],[714,133],[420,354]],mx=c.the;
 const paths=[[250,125,590,125],[653,216,544,301],[296,301,187,216]];
 const near=old.filter(r=>r.includes(mx)).length,full=old.filter(r=>r.length===3).length;
 const caption=['Đọc đúng nội dung kiến nghị','Theo một vòng gửi','Dò đường của một phiếu','Tìm đoạn bị ngắt','Đủ thông tin để đồng ý?','Quay lại câu hỏi lý luận'][i];
 let g=head(caption,'Ba ca · mỗi mũi tên có một chiều');
 for(let j=0;j<3;j++){
  const xy=paths[j],a=xy[0],b=xy[1],x=xy[2],y=xy[3],col=open[j]?teal:gray;
  const bx=[335,634,35][j],by=j===0?61:267;
  const desc=names[j]+' → '+names[(j+1)%3]+(open[j]?' · nối':' · ngắt');
  g+=arr(a,b,x,y,col,3.2,12,open[j]?'':dash)+stamp(bx,by,170,38,desc,route[j],open[j]?0:1,!!open[j],teal);
  if(!open[j]){
   const X=(a+x)/2,Y=(b+y)/2;
   g+=dot(X,Y,14,rose,brick,2)+line(X-5,Y-5,X+5,Y+5,brick,3)+line(X+5,Y-5,X-5,Y+5,brick,3)
  }
  if(at<c.vong&&t>.14){
   const send=old[j].filter(k=>!old[(j+1)%3].includes(k));
   if(open[j]&&send.length){
    const u=cap(z);
    const px=mix(a,x,u),py=mix(b,y,u);
    g+=disk(px,py,15,send[0]+1,tone[send[0]],17,white,white)
   }else if(!open[j]&&send.length){
    const u=cap(.29*Math.sin(z*Math.PI)),len=Math.hypot(x-a,y-b);
    g+=send.map((v,j)=>{const off=(j-(send.length-1)/2)*26/len;return disk(mix(a,x,u)+(y-b)*off,mix(b,y,u)-(x-a)*off,11,v+1,stone,15,white,white)}).join('')
   }else if(open[j])g+=transfer(a,b,x,y,z,'#a7c4be',4)
  }
 }
 for(let j=0;j<3;j++){
  const [x,y]=center[j],v=j===mx,filled=old[j].length===3;
  let card=row(x-105,y-70,210,140,13,v?soft[j]:white,v?tone[j]:edge,v?2.7:1.5);
  // Người cùng ca chỉ là ký hiệu nhóm. Không quy số biểu tượng thành nhân số.
  card+=range(3,n=>dot(x-80+n*15,y-48,5,tone[j])+row(x-86+n*15,y-41,12,10,4,tone[j]));
  card+=start(x-27,y-36,'Ca '+names[j],19,ink,710);
  card+=mid(x+68,y-36,old[j].length+'/3',17,filled?teal:stone,730);
  if(filled)card+=tick(x+35,y-41,teal,2.5);
  const u=map(t,.005+j*.024,.14);
  card+=range(3,k=>{
   const has=old[j].includes(k),selected=has&&k===mx;
   const initial=k===j&&at===0;
   return sheet(x+(k-1)*59,y+6-(initial?10*(1-u):0),k,has,selected,initial?.4+.6*u:1)
  });
  card+=mid(x,y+55,lab?(j+1)+' · '+kinds[j]:'Gốc '+(j+1),17,tone[j],700);
  g+=click('the',j,card)
 }
 g+=panel(293,156,254,112,deep,deep);
 g+=mid(420,185,'Vòng '+at+' / '+c.vong,19,white,740);
 g+=mid(420,216,'Phiếu '+(mx+1)+' ở '+near+' ca',18,'#ffdf91',665);
 g+=mid(420,246,'Đủ ba phiếu · '+full+' ca',17,white,610);
 g+=start(39,341,'Bấm từng ca',17,ink,680)+start(39,367,'để chọn phiếu gốc',17,stone,610);
 if(lab)g+=start(39,399,'Bấm để nối hoặc ngắt',16,stone);
 if(lab){
  const notes=['Từ ca '+names[mx]+' · phiếu '+(mx+1),'Mỗi ca còn thiếu','Ai giữ phiếu '+(mx+1)+'?','Đường đến từng ca','Ca đã có đủ bộ','Chứng cứ hiện có'];
  g+=start(613,337,notes[i],17,umber,690);
  if(i===0||i===5){
   g+=start(613,367,i===0?kinds[mx]:'Số bản đã đến',17,ink,680)+start(613,397,i===0?'Khung nâu · đã có':'Chưa biết ý kiến',16,stone,610)
  }else{
   for(let j=0;j<3;j++){
    const val=i===1?3-old[j].length:i===2?old[j].includes(mx):i===3?open[(j+2)%3]:old[j].length===3;
    const good=i===1?!val:!!val;
    const px=636+62*j,prest=i===1?val:val?'✓':'–';
    g+=click('the',j,mid(px,365,names[j],17,tone[j],720)+disk(px,393,16,prest,good?teal:white,17,good?white:ink,good?teal:gray))
   }
  }
 }else g+=start(611,341,'Phiếu '+(mx+1),17,umber,700)+start(611,367,'của ca '+names[mx],17,stone,610);
 g+=line(24,441,816,441,sand,1.5)+start(25,480,'Kéo số vòng',17,ink,670);
 const rail=p=>210+144*p;
 g+=line(rail(0),474,rail(3),474,edge,4)+line(rail(0),474,rail(scale),474,pine,5);
 g+=range(4,j=>disk(rail(j),474,17,j,c.vong===j?brick:white,17,c.vong===j?white:ink,j===c.vong?brick:gray));
 g+=guide(rail(c.vong),454,8,brick)+end(814,480,'Đích '+c.vong+' vòng',17,stone);
 const note=[
  'Bấm ca có phiếu bạn muốn theo. Cùng là kiến nghị, hãy phân loại theo điều muốn thay đổi.',
  'Mỗi nơi giữ bản cũ. Số đang chạy là phiếu đang gửi. Khi ngắt, phiếu quay lại. Chấm nhỏ chỉ lượt kiểm tra khi không cần gửi thêm.',
  'Đếm các khung nâu ở cuối pha, kể cả nơi soạn. Một ca có thể vừa nhận vừa gửi các bản khác nhau trong một vòng.',
  'Lần ngược từ ô trống. Dấu tích ở góc phải chỉ đường vào đang nối. Để một phiếu qua hai đường, cả hai phải nối và phải có đủ hai vòng.',
  'Tổng ở dòng cuối trong ô giữa đếm ca có đủ tài liệu. Sơ đồ chưa ghi một quyết định đồng ý hoặc phản đối nào.',
  'Tổ chức trao đổi là một khâu. Sơ đồ không đo trình độ giác ngộ, vai trò lãnh đạo hay liên minh với các lực lượng khác.'
 ][i];
 return {svg:g,look:'**Phiếu '+(mx+1)+'.** '+topics[mx]+' '+note}
}
define(2,3,[19,64,65,66],{
 label:'Ba ca cùng làm, ai đã nhận đủ kiến nghị?',
 goal:'Thử ngắt một chiều trao đổi rồi lần ngược từ phiếu bị thiếu. Phân biệt vị trí cùng tham gia sản xuất, khả năng phối hợp và việc thực sự thống nhất một mục tiêu.',
 source:'Tình huống hư cấu để học mục 2.2 và 2.3. Mỗi ca giữ bản gốc và gửi các bản nó đã có từ đầu vòng theo chiều mũi tên. Bản nhận được chỉ chuyển tiếp ở vòng sau. Một bản trùng không được đếm lại. Bài giảng chương 2 đặt năng lực tổ chức trong hệ thống điều kiện rộng hơn.',
 limit:'Một ca là một đầu mối, số biểu tượng người chỉ gợi nhóm. Mô hình truyền tin minh họa một trở ngại phối hợp. Không dùng số phiếu thay cho chỉ số đồng thuận hay thước đo sứ mệnh lịch sử.',
 controls:[['vong','Số vòng trao đổi',0,3,1,2,'vòng'],['the','Phiếu đang theo',['1 · Ca A, chia kết quả','2 · Ca B, đại diện','3 · Ca C, tôn trọng nghề'],0],
  ['ab','Chiều A đến B',['Ngắt','Nối'],1],['bc','Chiều B đến C',['Ngắt','Nối'],1],['ca','Chiều C đến A',['Ngắt','Nối'],1]],
 steps:[
  step('Ba kiến nghị, ba câu hỏi','Chọn **0 vòng** để giữ ba bản gốc tại ba ca. Bấm ô của ca trên hình để đọc đề nghị bên dưới. Một đề nghị liên quan phân phối kết quả, một đề nghị về thiết chế đại diện, đề nghị còn lại về cách nhìn một nghề.','Vẽ ba nhóm thành tam giác. Viết vào mỗi đỉnh một từ chỉ chính điều nhóm muốn tác động, đừng chỉ chép tên ca.',quiz('Ca C muốn thay đổi định kiến xã hội với một nghề. Nội dung nào được tác động trực tiếp?','Văn hóa – tư tưởng','Chính trị – xã hội','Kinh tế','Định kiến thuộc cách nhìn và chuẩn mực đánh giá nghề. Cần chứng cứ khác nếu muốn kết luận năng suất hoặc quyền tham gia đã đổi.','Hãy tìm một thay đổi ở cơ chế đại diện hoặc quyền lực. Đề này đang hỏi cách đánh giá một nghề.','Một nghề có thể tạo thu nhập, nhưng câu hỏi tập trung vào điều người khác nghĩ về nghề đó.')),
  step('Một vòng chỉ qua một đường','Khi bắt đầu vòng, A gửi phiếu 1 cho B, B gửi phiếu 2 cho C và C gửi phiếu 3 cho A nếu cả ba chiều đang nối. B phải sang vòng kế mới chuyển được phiếu 1. Thử dự đoán số ô còn trống.','Kẻ ba cột A, B, C. Ghi các phiếu ban đầu trước, sau đó thêm một dòng cho vòng kế. Mỗi mũi tên chỉ nối hai dòng liên tiếp.',adjust('Nối cả ba chiều. Đặt đúng số vòng để mỗi ca đã nhận thêm đúng một phiếu và chưa nhận phiếu thứ ba.','vong',1,'Sau một vòng, A có 1 và 3, B có 2 và 1, C có 3 và 2. Nếu thực hiện thêm một vòng, cả ba có đủ bộ.','Mỗi người gửi chỉ chuyển được phiếu đã có trước lúc bắt đầu vòng.',{ab:1,bc:1,ca:1})),
  step('Theo một phiếu qua nhiều ca','Bấm ca muốn theo rồi chọn số vòng. Mỗi đường chỉ đi theo chiều mũi tên. Vừa nhận vừa chuyển tiếp ngay trong một vòng sẽ làm con số lớn quá sớm.','Chọn một phiếu, tô nơi gốc. Sau mỗi vòng, thêm nét nối tới nơi mới nhận. Giữ các vị trí cũ vì bản gốc không bị mất.',(_,c)=>{
   const list=dossiers(c).at(-1),ids=names.filter((v,j)=>list[j].includes(c.the));
   return calc('Sau '+c.vong+' vòng theo cấu hình đang chọn, bao nhiêu ca có phiếu '+(c.the+1)+' nếu tính cả ca soạn?',ids.length,'ca','Những ca có bản này là '+ids.join(', ')+'. Một phiếu tới nơi đã có bản không làm tăng kết quả.','Đưa phim đến cuối pha. Đếm khung nâu ở các ca khác nhau, nhớ tính cả ca gốc.')
  }),
  step('Suy ngược một chỗ bị ngắt','Giả sử sau hai vòng mà một ca vẫn chỉ có bản gốc của mình. Trước khi thử từng nút, hãy xác định mũi tên nào lẽ ra phải đem phiếu từ ca ngay trước đến.','Lập bảng gồm ba ô cho mỗi ca. Với ca chỉ giữ bản gốc, đánh dấu đầu mũi tên phải đến đó rồi tìm nút ngắt.',adjust('Chỉ ngắt một chiều. Sau 2 vòng, C giữ đúng phiếu 3, A có phiếu 1 và 3, B có cả ba. Dựng cấu hình đó.','bc',0,'C không hề nhận phiếu 2 nên chiều B đến C đã ngắt. Chiều C đến A và A đến B vẫn nối. Nhờ vậy phiếu 3 tới B ở vòng hai.','Xem đường đi vào C. Chặn đường ra của C không ngăn phiếu 2 tới C.',{ab:1,ca:1,vong:2})),
  step('Nhận đủ có nghĩa là đồng thuận?','Mở lại cả ba chiều rồi so vòng thứ hai và thứ ba. Đếm đủ ba kiến nghị ở mỗi ca mới cho biết bộ tài liệu đã đến. Hãy nghĩ xem cần ghi gì nếu muốn biết các ca ủng hộ phương án nào.','Bên cạnh ba cột nhận phiếu, thêm một cột ý kiến. Để trống nếu chưa có phản hồi, đừng ghi số 0 thay cho chưa biết.',quiz('Nếu tất cả các ca có đủ ba tài liệu, kết luận nào được dữ liệu trực tiếp xác nhận?','Mỗi ca có thể đọc cả ba đề nghị','Các ca đã thống nhất một phương án','Ba ca có mức giác ngộ tương đương','Có đủ tài liệu là điều kiện để xem xét. Cần ghi nhận ý kiến, quá trình bàn bạc và kết quả riêng nếu muốn nhận định về đồng thuận.','Chưa có dữ liệu về đồng ý hoặc phản đối từng đề nghị.','Việc sở hữu tài liệu chưa đo được nhận thức, động cơ hoặc trình độ của tập thể.')),
  step('Từ liên hệ trong xưởng về điều kiện thực hiện','Giữ nguyên xưởng và đổi các đường liên hệ. Khả năng chia sẻ thay đổi dù vị trí trong sản xuất không đổi. Theo học phần, cần đọc tiếp sự trưởng thành của giai cấp, vai trò tổ chức và lãnh đạo của Đảng Cộng sản, cùng liên minh với các lực lượng lao động khác.','Kẻ hai cột. Một cột ghi cơ sở khách quan trong sản xuất, một cột ghi năng lực và tổ chức cần có. Đặt sơ đồ trao đổi vào đúng một phần nhỏ của cột sau.',quiz('Ngoài năng lực tập hợp trong một xưởng, theo lý luận của chương, đâu là nhân tố chủ quan quan trọng nhất?','Vai trò tổ chức, lãnh đạo của Đảng Cộng sản','Vị trí gắn với lực lượng sản xuất tiên tiến','Tính xã hội hóa của quá trình sản xuất','Học phần nhấn mạnh vai trò của Đảng trong định hướng và tổ chức. Hai lựa chọn còn lại nêu cơ sở khách quan. Không thể chứng minh vai trò lãnh đạo chỉ bằng số bản tài liệu đã tới.','Địa vị trong sản xuất giải thích cơ sở của khả năng lịch sử.','Sự phụ thuộc trong sản xuất tạo cơ sở liên hệ. Câu hỏi đang tìm nhân tố chủ quan lãnh đạo.'))
 ],
 sketch:{phase:2,values:{vong:2,the:0,ab:1,bc:1,ca:1},prompt:'Sau hai vòng, nối tâm phiếu 1 ở ba ca theo đúng thứ tự bản này đi qua.',pins:[['Phiếu 1 ở ca gốc A',67,139,20],['Phiếu 1 đến B',655,139,20],['Phiếu 1 đến C',361,360,20]],answer:'Đường này cần hai vòng. Ca B làm trung gian và vẫn giữ một bản.'},
 scene:suggestion,preview:[3,{bc:0,vong:2,the:2},1],...slide('vong',0,3,210,642,474,22)
});
}

{
// 3.3 · Bốn mốc của hồ sơ giả định. Biểu tượng không mã hóa mức độ phát triển.
const texts=[
 ['Kinh tế','Sổ thiết bị','Xưởng dùng máy sấy chung','Hợp tác xã bắt đầu cho các hộ dùng chung một máy sấy nhập khẩu. Các lò riêng vẫn hoạt động.'],
 ['Chính trị','Biên bản họp','Mở buổi góp ý chính sách','Địa phương mở buổi góp ý chính sách phát triển làng nghề. Biên bản ghi việc tiếp nhận ý kiến, chưa ghi quyết định cuối cùng.'],
 ['Xã hội','Danh sách nghề','Thêm người kiêm việc bán hàng','Danh sách cho thấy một số người làm gốm đã kiêm thêm việc bán hàng. Chưa biết thu nhập của từng nhóm.'],
 ['Tư tưởng, văn hóa','Phỏng vấn','Hai cách nhìn về nghề','Một số người coi trọng nghề gốm như một cơ hội mới, một số vẫn nghĩ nghề này ít có tương lai. Lời kể chỉ thuộc nhóm được hỏi.']
];
const timings=c=>[1+c.tre,2,4,c.thieu?null:5];
const tints=[rust,sea,teal,violet];
const pale=[rose,sky,mint,lilac];
const xs=k=>242+86*k,ys=j=>310+37*j;
function jar(x,y,col,sz=1){
 let g=path('M-5 -20H5L4 -15Q4 -13 9 -9Q13 -4 6 0H-6Q-13 -4 -9 -9Q-4 -13 -4 -15Z',umber,1.3,col);
 g+=line(-8,-8,8,-8,'#ffe4a8',2)+line(-4,-17,4,-17,umber,1.3);
 return group(g,'translate('+x+' '+y+') scale('+sz+')')
}
function room(j,when,now){
 const col=tints[j],felt=pale[j],hit=when!==null&&now>=when,appear=when===null?0:map(now,when-.6,when),a=appear;
 let g=ell(0,197,80,6,'#b5c4a6');
 if(j===0){
  g+=row(-59,98,18,77,3,'#aa744a',umber,1.5)+row(-62,94,24,8,3,'#d29965',umber,1.5);
  g+=path('M-76 192V153L-27 125V151L19 126V192Z',umber,2,'#e09b6e');
  g+=path('M-77 152L-26 123M-27 151L20 124',umber,4);
  g+=row(-67,161,28,31,2,umber)+row(-28,161,33,18,2,sky,umber,1.5)+line(-12,163,-12,178,umber,2);
  g+=jar(-49,193,'#cd8052')+jar(-28,193,'#b8674d',.76);
  const bx=55;
  g+=atXY(bx,149+43*(1-a),row(-28,-13,56,56,5,navy,deep,2)+row(-19,-4,38,29,4,sky)+row(-14,0,28,21,2,deep)+
     range(4,n=>line(-10,4+4*n,10,4+4*n,sun,2))+dot(0,34,4,'#e0ef85'),a)
 }else if(j===1){
  g+=row(-58,129,116,58,2,'#c89664',umber,1.5)+range(4,n=>row(-56+n*33,126,12,64,2,'#fff4d9',umber,1.4));
  g+=path('M-76 130L0 90L76 130Z',navy,2,'#397292')+path('M-53 124L0 98L53 124Z',navy,1.5,'#bdd7e7');
  g+=row(-66,186,132,8,2,'#ddc09a',umber,1.5)+row(-72,193,144,5,1,'#e4cdab',umber,1);
  g+=atXY(0,147+(1-a)*20,row(-19,-2,38,35,2,white,sea,1.7)+range(3,k=>line(-12,6+6*k,10,6+6*k,sea,2))+tick(5,25,pine,2),a)
 }else if(j===2){
  g+=row(-67,138,134,57,4,'#e2b887',umber,1.5)+row(-58,149,116,33,4,umber)+row(-67,178,134,8,2,wood);
  g+=path('M-77 136L-54 108H54L77 136Z',pine,2,teal);
  g+=range(7,k=>row(-77+22*k,135,22,11,5,k%2?white:teal,pine,1));
  for(let h=0;h<3;h++)g+=jar(-39+h*26,178,['#ce704a','#dba26c','#7dada4'][h]);
  g+=atXY(43,174-14*a,row(-17,-8,34,31,4,white,pine,2)+line(-11,-2,11,-2,pine,2)+line(-11,5,4,5,pine,2)+tick(5,14,teal,2.5),a)
 }else{
  g+=row(-57,141,114,52,4,'#efd0a2',umber,1.6)+path('M-75 148L-38 115H38L75 148Z',umber,2,'#9f6758');
  g+=row(-14,157,28,36,3,umber)+row(-48,158,21,22,2,sky,umber,1.5)+row(28,158,21,22,2,sky,umber,1.5);
  g+=atXY(0,121+(1-a)*14,path('M-64 -27H-10V-3H-31L-36 6L-44 -3H-64Z',violet,1.8,lilac)+path('M5 -11H62V12H44L40 20L34 12H5Z',teal,1.8,mint)+
    range(3,k=>dot(-48+k*11,-15,2.6,violet)+dot(21+k*11,1,2.6,teal)),a)
 }
 if(hit)g+=dot(72,93,12,col,white,2)+tick(72,93,white);
 else if(when===null)g+=disk(72,93,13,'?',stone,17);
 return g
}
function village(i,c,t,lab){
 const times=timings(c),k=c.muc;
 const now=map(t,.07,.93)*c.ky,at=Math.floor(now+1e-7);
 const count=times.filter(s=>s!==null&&s<=at).length;
 const title=['Đọc hồ sơ một làng gốm','Đổi kỳ máy đến','Tìm kỳ đầu đủ ba dấu','Thiếu một tập phỏng vấn','Từ thiết bị tới kết luận nào?','Đọc bốn nguồn theo nội dung'][i];
 let g=head(title,'Hồ sơ giả định · đang đọc kỳ '+at);
 g+=row(18,49,804,185,13,'#e2eff0')+dot(137,80,21,'#f7da89');
 g+=path('M18 137Q87 72 220 141Q304 90 424 135Q651 54 822 123V192H18Z','none',0,'#c5ded6');
 g+=path('M18 164Q177 123 296 165Q402 113 513 160Q761 116 822 142V219H18Z','none',0,'#b3d3bd');
 g+=row(18,180,804,58,9,'#d2deb9');
 for(let x of [211,407,622]){
  g+=line(x,153,x,195,umber,4)+ell(x-6,154,11,18,'#5c8c65')+ell(x+6,145,12,17,'#78a05d')+ell(x+5,166,9,11,moss)
 }
 for(let j=0;j<4;j++){
  const x=119+201*j,d=times[j];
  let parts=row(-95,75,190,165,5,'transparent')+room(j,d,now);
  parts+=row(-92,204,184,34,8,k===j?tints[j]:white,k===j?tints[j]:sand,1.6);
  parts+=mid(0,227,lab?texts[j][1]:'Hồ sơ '+(j+1),17,k===j?white:ink,690);
  if(k===j)parts+=path('M-8 239H8L0 246Z',tints[j],1,tints[j]);
  g+=click('muc',j,atXY(x,0,parts))
 }
 g+=start(25,282,'Kéo vạch thời gian',17,stone,650)+line(xs(0),276,xs(6),276,edge,3);
 g+=range(7,j=>disk(xs(j),276,15,j,j===c.ky?deep:page,16,j===c.ky?white:ink,j===c.ky?deep:sand));
 for(let j=0;j<4;j++){
  const y=ys(j),d=times[j],done=d!==null&&at>=d,px=xs(now);
  if(k===j)g+=row(20,y-16,798,33,7,pale[j]);
  g+=start(31,y+6,lab?texts[j][0]:'Hồ sơ '+(j+1),17,tints[j],k===j?740:620);
  g+=line(xs(0),y,xs(6),y,'#b4b3ac',1.6,dash)+range(7,p=>dot(xs(p),y,3.3,'#aeb7b5'));
  g+=line(px,y-14,px,y+15,deep,1.6,dash);
  if(d===null)g+=disk(xs(5),y,13,'?',stone,16);
  else{
   if(done)g+=line(xs(d),y,xs(now),y,tints[j],4);
   g+=dot(xs(d),y,13,done?tints[j]:page,tints[j],2);
   if(done)g+=tick(xs(d),y,white)
  }
 }
 if(lab){
  // Ngoặc gộp hồ sơ đang xét. Không dùng mũi tên giữa những mốc chưa rõ quan hệ nhân quả.
  const [top,bt]=[[0,3],[0,1],[0,2],[3,3],[0,0],[k,k]][i];
  const hue=i===5?tints[k]:umber;
  g+=poly([[787,ys(top)-13],[798,ys(top)-13],[798,ys(bt)+13],[787,ys(bt)+13]],hue,2.5);
  for(let j=top;j<=bt;j++){
   const available=times[j]!==null&&times[j]<=at;
   const u=times[j]===null?0:map(now,times[j]-.18,times[j]+.04);
   g+=dot(782,ys(j),6.5,available?hue:page,hue,1.8);
   if(u>0&&u<1)g+=dot(782,ys(j),7+3*u,'none',hue,1.5)
  }
 }
 const current=xs(now);
 g+=path('M'+(current-8)+' 450h16l-8 -10Z',deep,1,deep);
 g+=guide(xs(c.ky),254,9,brick);
 const d=times[k],actual=d===null?'Thiếu phỏng vấn':at<d?'Hẹn mở kỳ '+d:texts[k][2];
 const relative=c.tre===0?'Máy trước buổi họp':c.tre===1?'Máy cùng kỳ họp':'Máy sau buổi họp';
 const tally='Đã có '+count+' / 4 hồ sơ';
 const main=[actual,'Lịch nhận máy · kỳ '+times[0],'Ba hàng đầu · '+times.slice(0,3).filter(d=>d<=at).length+' / 3',c.thieu?'Khuyết phỏng vấn':at<5?'Kỳ 5 sẽ mở phỏng vấn':'Đã có phỏng vấn',actual,actual][i];
 g+=baseline(main,i===1?relative:tally,tints[k]);
 const intro=d===null?'Hồ sơ phỏng vấn kỳ 5 bị thiếu. Ta chưa biết những người được hỏi nhìn nhận nghề ra sao.':
 at<d?'Tệp này dự kiến mở ở kỳ '+d+'. Chưa tới mốc ấy, đừng suy từ hồ sơ khác.':texts[k][3];
 const comment=[
  'Bấm từng địa điểm để soi một hàng. Dấu tích là hồ sơ đã mở, vòng rỗng là lịch dự kiến.',
  'Đổi độ trễ của máy. Các hồ sơ khác giữ nguyên lịch vì đề chưa nêu một quan hệ nhân quả giữa chúng.',
  'Kéo vạch kỳ cho tới khi ba hàng đầu cùng có dấu tích. Nét kéo dài chỉ cho biết tài liệu đã có để đọc.',
  'Bật và tắt tập phỏng vấn. Dấu hỏi ở kỳ hẹn là khuyết tư liệu, chưa phải một kết quả khảo sát.',
  'Giấy tờ về máy không xác định quan hệ nào chi phối toàn xã hội hay xuất phát điểm của một nước.',
  'Đếm tài liệu giúp nhận ra thiếu gì. Nội dung mỗi tài liệu mới cho biết ta đang nói về mặt nào.'
 ][i];
 return {svg:g,look:'**'+texts[k][1]+'.** '+intro+' '+comment+(lab?' Ngoặc phải nhóm các hồ sơ cần chú ý. Chấm đặc là hồ sơ đã mở.':'')}
}
define(3,3,[22,75,77],{
 label:'Bốn nhịp thay đổi ở một làng gốm',
 goal:'Kéo qua sáu kỳ ghi nhận. Thử hoãn một thiết bị hoặc bỏ một tập phỏng vấn rồi kiểm xem những kết luận nào còn đứng vững.',
 source:'Cảnh làng gốm và các mốc tự đặt để đọc mục 3.3–3.5. Báo cáo trình Đại hội IX năm 2001 nói đến sự đan xen cái cũ và cái mới. Cương lĩnh bổ sung, phát triển năm 2011 trình bày tình hình, mục tiêu, phương hướng và các quan hệ cần giải quyết ở phần II.',
 limit:'Kỳ ghi nhận là đơn vị quy ước. Nét đậm sau một mốc cho biết có thể tra tài liệu từ kỳ đó. Đây là bài đọc chứng cứ địa phương, không phải bảng chấm mức độ hoàn tất thời kỳ quá độ.',
 controls:[['ky','Đọc đến kỳ',0,6,1,5,''],['tre','Độ trễ so với lịch nhận máy ở kỳ 1',0,3,1,2,'kỳ'],['thieu','Tập phỏng vấn hẹn ở kỳ 5',['Có tài liệu','Bị thiếu'],0],['muc','Hồ sơ đặt ở cận cảnh',['Sổ thiết bị','Biên bản họp','Danh sách nghề','Phỏng vấn'],0]],
 steps:[
 step('Bốn hàng, bốn loại căn cứ','Bấm một địa điểm rồi đọc đúng hàng được tô. Khi phim tới cuối kỳ bạn chọn, dấu tích nghĩa là đã có hồ sơ để tra. Cùng ở làng nghề, một biên bản họp góp ý khác với danh sách những người đã kiêm thêm việc.','Vẽ bốn hàng cùng chung trục kỳ. Viết loại tài liệu thay vì ghi chung “đã đổi mới”. Giữ một ký hiệu riêng cho kỳ hẹn chưa tới.',(_,c)=>{
  const dates=timings(c),items=texts.filter((v,j)=>dates[j]!==null&&dates[j]<=c.ky).map(v=>v[1].toLowerCase());
  return calc('Đến hết kỳ '+c.ky+', với độ trễ và tình trạng phỏng vấn đang chọn, đã có bao nhiêu hồ sơ để đọc?',items.length,'hồ sơ',items.length?'Các nguồn đã có gồm '+items.join(', ')+'. Mỗi hàng tính một lần dù có thể tra lại ở nhiều kỳ.':'Chưa tệp nào có mốc mở nằm trong khoảng đang đọc. Kỳ 0 là điểm bắt đầu.','Chỉ tính hàng có dấu tích ở cuối pha. Vòng rỗng và dấu hỏi chưa có tài liệu.')
 }),
 step('Đổi một thời điểm, giữ ba mốc khác','Máy ban đầu được hẹn ở kỳ 1. Đặt độ trễ thêm một kỳ rồi so với buổi họp. Hai mốc trùng nhau có tự chứng minh buổi họp diễn ra vì máy tới không? Hãy thử thêm một độ trễ khác.','Vẽ hai đường cho hai lịch nhận máy. Giữ vị trí biên bản họp đứng yên trên cả hai hình rồi viết một giả thuyết cần kiểm thêm.',adjust('Đọc tới kỳ 4. Chọn độ trễ để máy bắt đầu dùng chung đúng kỳ ghi thêm người kiêm bán hàng.','tre',3,'Kỳ ghi nhận kiêm nghề là 4. Từ lịch dự kiến ở kỳ 1 đến kỳ 4 cách 3 kỳ. Hai mốc trùng nhau chưa chứng minh một việc gây ra việc kia.','Độ trễ tính từ kỳ hẹn số 1, không tính từ đầu trục.',{ky:4})),
 step('Tìm hồ sơ được mở muộn nhất','Để so hình thức tổ chức sản xuất, cách góp ý và nghề kiêm nhiệm, ta cần đủ ba hàng đầu. Kéo từ kỳ 0 về phía phải. Khi nào lần đầu đủ ba chứng cứ? Hồ sơ phỏng vấn lại trả lời một câu hỏi khác.','Vẽ chấm ở kỳ mở hồ sơ của từng hàng trong ba hàng đầu. Từ chấm ngoài cùng bên phải, dóng thẳng lên trục để đọc kỳ.',adjust('Đặt máy trễ 1 kỳ. Chọn kỳ sớm nhất có đủ sổ thiết bị, biên bản họp và danh sách nghề.','ky',4,'Máy và biên bản đều ở kỳ 2. Danh sách nghề ở kỳ 4, nên phải đợi đến kỳ 4. Lấy mốc muộn nhất vì cần cả ba hồ sơ.','Đừng cộng ba thời điểm. Hãy tìm thời điểm cuối cùng trong đúng ba tệp được yêu cầu.',{tre:1})),
 step('Tách thiếu tài liệu khỏi không thay đổi','Đến kỳ 6, chọn phỏng vấn rồi chuyển tình trạng sang bị thiếu. Nếu người soạn báo cáo chỉ nhìn sổ máy và danh sách nghề, họ có cơ sở nói quan niệm nghề của người dân thay đổi chưa?','Vẽ một dấu hỏi ở hàng phỏng vấn. Bên cạnh viết hai khả năng trái ngược về thái độ mà ba hồ sơ kia đều không loại trừ.',quiz('Không có tệp phỏng vấn và không có dữ liệu thái độ khác. Khi viết phần tư tưởng, văn hóa, câu nào sát hồ sơ nhất?','Chưa xác định được quan niệm về nghề','Dân làng đã đồng thuận về nghề mới','Quan niệm cũ còn nguyên tại mọi hộ','Cùng một thay đổi trong việc làm có thể đi với nhiều thái độ. Cần lời kể, quan sát hoặc chứng cứ thích hợp về cách nhìn nghề.','Thêm người kiêm việc chưa chứng minh sự thống nhất về giá trị.','Mất hồ sơ ngăn ta đánh giá cả thay đổi lẫn sự giữ nguyên.')),
 step('Một máy nhập khẩu cho biết gì?','Đến kỳ 6 và chọn sổ thiết bị. Tách ba việc trong ghi chép, gồm nhập máy, dùng chung và duy trì lò riêng. Nối với mục 3.4 về những thành tựu có thể kế thừa.','Vẽ một máy nối với nhiều hộ và hai lò riêng. Gạch chân dữ kiện nói về công nghệ, khoanh nét chỉ cách tổ chức sử dụng.',quiz('Theo cách giải thích tại Đại hội IX, việc dùng máy nhập khẩu trong ví dụ phù hợp nhất với ý nào?','Có thể tiếp thu thành tựu khoa học và công nghệ','Máy nhập khẩu xác định loại hình quá độ của nơi mua','Nhiều hộ dùng chung đủ xác định chế độ sở hữu cả nước','Báo cáo phân biệt tiếp thu thành tựu với xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa. Một thiết bị chưa trả lời câu hỏi trên quy mô cả nước.','Phân loại con đường cần căn cứ vào điểm xuất phát lịch sử.','Cách sử dụng máy của một số hộ chưa mô tả quan hệ chi phối toàn xã hội.')),
 step('Đổi trọng tâm của một câu hỏi','Bật lại phỏng vấn, chọn kỳ 6 rồi bấm lần lượt các địa điểm. Hãy đọc rõ ai nói, nói về việc gì và dữ liệu đại diện đến đâu. Dù đã có cả bốn tệp, chúng ta vẫn chỉ có một ví dụ địa phương.','Giữ nét biểu diễn thời điểm. Bên cạnh mỗi nét ghi một kết luận giới hạn đúng theo loại tài liệu, sau đó thử viết một câu chưa đủ căn cứ.',adjust('Giữa các hồ sơ đã có ở kỳ 6, chọn đúng tệp có thể cho thấy hai cách nhìn về tương lai nghề cùng tồn tại.','muc',3,'Phỏng vấn ghi nhận cả hai cách nhìn trong số người được hỏi. Danh sách nghề phản ánh việc làm, còn sổ thiết bị phản ánh khâu sản xuất.','Tìm tệp có nội dung phát biểu của người trong cuộc về nghề của họ.',{ky:6,thieu:0}))
 ],
 sketch:{phase:2,values:{ky:6,tre:0,thieu:0,muc:2},connect:false,prompt:'Máy đến đúng lịch. Đặt tâm bốn mốc mở hồ sơ, lần lượt theo hàng từ trên xuống.',pins:[['Sổ thiết bị',xs(1),ys(0),16],['Biên bản họp',xs(2),ys(1),16],['Danh sách nghề',xs(4),ys(2),16],['Tập phỏng vấn',xs(5),ys(3),16]],answer:'Bốn mốc là 1, 2, 4, 5. Khoảng cách giữa chúng thuộc ví dụ được cho, không phải một trình tự lịch sử cố định.'},
 scene:village,preview:[2,{ky:5,tre:2,thieu:0,muc:2},1],...slide('ky',0,6,xs(0),xs(6),353,95)
});
}

{
// 4.4 · Tình huống giới hạn ở đúng một thôn, 18 hộ và 15 đại diện có mặt.
const people=18,attend=15,rail=n=>75+46*n;
const minimum=c=>c.ho?Math.floor(people/2)+1:Math.ceil(people*2/3);
function cottages(j,ok,done){
 const absent=j>=attend,hue=absent?gray:done?ok?teal:brick:wood;
 const fill=absent?mist:done?ok?mint:rose:bone;
 let g=ell(0,21,26,5,'#d1d4bd')+row(-19,-8,38,28,2,fill,hue,1.7);
 g+=path('M-24 -6L0 -25L24 -6Z',hue,1.5,hue);
 g+=row(-11,1,8,9,1,white,hue,1.5)+row(3,-1,10,20,1,hue)+dot(6,9,1.4,page);
 if(absent)g+=line(-21,21,21,-18,stone,2.3);
 if(done){
  g+=dot(18,-14,11,white,hue,1.7);
  g+=ok?tick(18,-14,teal,2.3):line(13,-14,23,-14,brick,2.5)
 }
 return g
}
function meeting(i,c,t,lab){
 const threshold=minimum(c),h=c.ho,poll=c.loai===0,yes=c.tan;
 const title=['Hỏi trước hay quyết định?','Mẫu số của cuộc biểu quyết','Đếm số còn thiếu','Đổi nội dung cần quyết','Được thông qua đã có hiệu lực?','Đọc lại theo ngày họp'][i];
 const speed=map(t,.025,.94)*attend,k=Math.min(attend,Math.floor(speed+1e-7)),progress=cap(speed-k);
 const agreed=Math.min(yes,k),passed=agreed>=threshold,total=k===attend;
 const old=c.thang===0,article=old?'Điều 15 và 21':'Điều 12 và 14',ver=old?'Luật 10/2022 đã sửa đổi':'Luật 38/2026/QH16';
 const focus=['Tách mục đích hỏi','18 đại diện hộ · 15 dự','Còn cần thêm bao nhiêu?','Trên nửa hay từ hai phần ba?','Một thôn · giả định đủ thủ tục','Mốc chung 01/03/2027'][i];
 let g=head(title,focus);
 g+=stamp(20,51,122,36,'02/2027','thang',0,old,navy)+stamp(150,51,122,36,'04/2027','thang',1,!old,navy);
 g+=stamp(289,51,133,36,'Đường thôn','ho',0,!h,teal)+stamp(430,51,128,36,'Hương ước','ho',1,!!h,teal);
 g+=stamp(574,51,114,36,'Hỏi thử','loai',0,poll,violet)+stamp(696,51,125,36,'Biểu quyết','loai',1,!poll,violet);
 g+=panel(19,103,408,247,'#ecf0dc','#c6ceb6')+start(34,132,'18 đại diện hộ · 15 dự · 3 vắng',18,pine,710);
 const cx=j=>58+66*(j%6),cy=j=>177+61*Math.floor(j/6);
 for(let j=0;j<people;j++)g+=atXY(cx(j),cy(j),cottages(j,j<yes,j<k));
 g+=panel(443,103,378,247);
 g+=start(462,134,poll?'Ghi nhận ý kiến':'Kiểm kết quả',18,ink,710)+end(804,134,k+' / '+attend,18,stone);
 if(poll)g+=row(462,153,95,103,8,lilac,violet,1.8)+row(469,162,81,87,5,white)+row(485,147,48,20,5,violet)+line(494,157,524,157,white,2);
 else g+=row(462,153,95,103,9,'#efe0c9',wood,1.6)+row(455,158,109,19,6,'#dfae74',umber,1.5)+line(480,167,538,167,umber,4);
 g+=mid(509,213,agreed,27,teal,730)+mid(509,238,'thuận',16,ink,660);
 g+=start(586,174,'Không thuận',17,stone)+end(800,174,k-agreed,19,brick,730);
 g+=start(586,208,'Chưa đọc',17,stone)+end(800,208,attend-k,19,ink,720);
 g+=start(586,241,'Vắng mặt',17,stone)+end(800,241,people-attend,19,gray,720);
 g+=line(465,269,800,269,sand,1.5);
 g+=mid(632,296,poll?'Không xét ngưỡng ở bước hỏi thử':h?'Trên 50% của 18 đại diện':'Từ 2/3 của 18 đại diện',17,poll?violet:ink,690);
 const verdict=poll?'Mới là ý kiến':!total?'Đang đọc từng phiếu':passed?'Đủ phiếu thông qua':'Chưa đủ phiếu';
 g+=mid(632,330,verdict,19,poll?violet:total?passed?teal:brick:stone,735);
 if(!total&&speed>0){
  const a=cx(k),b=cy(k),u=progress,arrive=map(u,.75,1);
  const sx=mix(a,509,cap(u/.8)),sy=Math.max(153,mix(b,157,cap(u/.8))-Math.sin(Math.PI*cap(u/.8))*19)+arrive*11;
  const positive=k<yes,color=positive?teal:brick;
  const paper=row(-13,-12,26,24,3,white,color,1.8)+(positive?tick(0,1,teal):line(-6,0,6,0,brick,2.5));
  g+=dot(a,b,29,'none',umber,1.7,dash)+atXY(sx,sy,paper,1-arrive)
 }
 g+=start(25,378,lab?'Kéo để đặt số người tán thành':'Tán thành · '+yes,17,ink,680);
 g+=end(815,378,poll?'Đích hỏi thử · '+yes+' / 15':'Đích biểu quyết · '+yes+' / 18',17,poll?violet:teal,690);
 g+=line(rail(0),415,rail(15),415,edge,4)+line(rail(0),415,rail(agreed),415,teal,5);
 g+=range(attend+1,j=>disk(rail(j),415,16,j,yes===j?deep:j<=agreed?mint:page,16,yes===j?white:ink,yes===j?deep:j<=agreed?teal:edge));
 if(!poll&&lab){
  if(i===1){
   // 18 hộ cùng mẫu số kể cả 3 đại diện vắng.
   for(let j=0;j<3;j++)g+=poly([[31,cy(6*j)+21],[31,cy(6*j)+29],[411,cy(6*j)+29],[411,cy(6*j)+21]],navy,1.75);
  }
  if(i===2&&agreed<threshold)g+=range(threshold-agreed,j=>{
   const x=rail(agreed+j+1);
   return row(x-3.5,388,7,6,2,wood)
  });
  if(i===3||i===4){
   const alt=rail(h?12:10);
   g+=path('M'+(alt-6)+' 444l6 -7 6 7 -6 7Z',navy,2,page)
  }
  g+=path('M'+(rail(threshold)-8)+' 450h16l-8 -13Z',brick,1.5,brick)
 }
 g+=guide(rail(yes),397,8,navy);
 g+=baseline(ver,article+' · phạm vi một thôn',navy);
 const item=h?'nội dung hương ước của thôn':old?'chủ trương và mức đóng góp xây đường trong thôn, dân góp một phần kinh phí':'chủ trương và mức vận động đóng góp xây đường trong thôn, dân góp một phần kinh phí';
 const state=poll?'Đây chỉ là thăm dò không chính thức, dù nhiều người đồng ý.':
  !total?'Phim đang kiểm từng phiếu. Chỉ đối chiếu kết quả ở cuối pha.':
  !passed?'Chưa đạt ngưỡng thông qua. Mẫu số là tổng số đại diện hộ gia đình trong thôn.':
  h?'Đủ phiếu thông qua nội dung hương ước. Hiệu lực còn chờ ngày Ủy ban nhân dân cấp xã ban hành quyết định công nhận.':
  'Theo giả định thủ tục hợp lệ và phạm vi chỉ trong thôn, quyết định về đóng góp này có hiệu lực từ ngày cộng đồng biểu quyết thông qua.';
 const right=lab&&!poll?' Tam giác dưới thước đánh dấu số thuận tối thiểu.'+(['',' Mỗi ngoặc ôm sáu hộ, kể cả hộ có đại diện vắng mặt.',' Mỗi dấu nâu phía trên là một phiếu thuận còn thiếu khi đang kiểm.',' Hình thoi rỗng chỉ ngưỡng của việc kia.',' Hình thoi rỗng chỉ ngưỡng của việc kia.',''][i]):'';
 return {svg:g,look:'**Tháng '+(old?'2':'4')+'/2027.** Nội dung là '+item+'. '+state+right}
}
define(4,4,[26,201,89,28,141],{
 label:'Mười người đồng ý, cuộc họp đã quyết được chưa?',
 goal:'Thử đổi tên hồ sơ từ hỏi thử sang biểu quyết rồi đổi nội dung cần bàn. Tự đếm ngưỡng của một thôn giả định và so hai thời điểm trong HK262.',
 source:'Đọc Điều 6 Hiến pháp và Luật Thực hiện dân chủ ở cơ sở. Tháng 2/2027 dùng Luật 10/2022/QH15 đã sửa đổi, bản hợp nhất 87/VBHN-VPQH, Điều 15, 17–18, 20–21 và 30. Tháng 4/2027 dùng Luật 38/2026/QH16, Điều 12–14, 21 và 67–69. Hai cuộc họp độc lập, mỗi việc đều bắt đầu, biểu quyết và lập biên bản trong tháng được chọn.',
 limit:'Chỉ xét cuộc họp của một thôn có 18 hộ, mỗi hộ có một đại diện, 15 người dự. Giả định việc tổ chức và các điều kiện khác đều hợp lệ, mỗi người dự cho một ý kiến thuận hoặc không thuận. Hình xếp phiếu theo nhóm cho dễ đếm, không ghi danh tính. Đây là bài học, không thẩm định một quyết định thực tế.',
 controls:[['thang','Tháng của cuộc họp',['02/2027','04/2027'],1],['ho','Việc chỉ thực hiện trong thôn',['Đóng góp xây đường','Thông qua nội dung hương ước'],0],
  ['loai','Tính chất lần ghi ý kiến',['Hỏi thử, không chính thức','Biểu quyết tại cuộc họp'],1],['tan','Đại diện tán thành',0,15,1,10,'người']],
 steps:[
 step('Phiếu dùng để làm gì?','Một người hỏi thử 15 đại diện dự họp xem họ nghĩ gì. Sau đó thôn mới tổ chức biểu quyết theo thủ tục. Giữ cùng số người đồng ý, bấm hai nút bên phải để đổi bước. Hỏi thử ở đây là trao đổi không chính thức.','Đặt hai tờ giấy cạnh nhau. Trên mỗi tờ ghi ai tổ chức, mục đích và điều gì đã được quyết. Để trống ô quyết định khi chỉ hỏi trước.',quiz('Mười lăm người đều đồng ý khi được hỏi thử bên ngoài cuộc biểu quyết. Dữ kiện này xác nhận điều gì?','Những người được hỏi đã bày tỏ ý kiến','Cộng đồng đã thông qua một quyết định','Cơ quan có thẩm quyền đã công nhận kết quả','Số ý kiến tán thành không biến một cuộc hỏi thử thành bước biểu quyết hợp lệ. Hãy kiểm mục đích, chủ thể và thủ tục của từng bước.','Đây chưa phải cuộc biểu quyết của cộng đồng theo giả định.','Muốn kết luận đã được công nhận, cần đúng loại quyết định của cơ quan có thẩm quyền.')),
 step('Giữ đúng mẫu số','Chọn **Đường thôn** và **Biểu quyết**. Thôn chỉ bàn chủ trương và mức đóng góp cho đoạn đường trong thôn, dân góp một phần kinh phí. Theo cả hai mốc luật trong bài, cần từ hai phần ba tổng số đại diện hộ trong thôn tán thành.','Vẽ đủ 18 mái nhà. Khoanh 15 hộ có người dự, giữ ba hộ vắng trong khung chung. Chia 18 thành ba phần bằng nhau.',adjust('Ở bước biểu quyết về đóng góp xây đường trong thôn, đặt số đại diện thuận nhỏ nhất để thông qua.','tan',12,'Hai phần ba của 18 là 12. Mười phiếu chỉ bằng hai phần ba số có mặt. Ba đại diện vắng vẫn nằm trong mẫu số luật quy định.','Dùng tổng 18, kiểm lại vì sao 15 chỉ là số người thực sự dự.',{ho:0,loai:1})),
 step('Từ kết quả lùi về phần thiếu','Nếu chỉ biết “đa số người dự đã đồng ý”, chưa thể kết luận ra sao. Đổi số thuận, so hai nội dung rồi thử tính xem bao nhiêu người trong nhóm chưa thuận phải đổi ý để đủ ngưỡng.','Vẽ hai vạch riêng cho số thuận và mức tối thiểu. Đánh dấu phần thiếu nếu vạch thứ nhất chưa chạm vạch thứ hai.',(_,c)=>{
  const n=minimum(c),lack=Math.max(n-c.tan,0);
  return calc('Giả sử tổ chức biểu quyết chính thức về '+(c.ho?'hương ước':'đóng góp xây đường')+' với '+c.tan+' người thuận. Cần thêm ít nhất bao nhiêu người dự đổi sang thuận để đủ ngưỡng?',lack,'người',(c.ho?'Hơn nửa của 18 cần ít nhất 10.':'Từ hai phần ba của 18 cần ít nhất 12.')+' '+(lack?'Lấy '+n+' trừ '+c.tan+' được '+lack+'.':'Số đang có đã đủ nên cần thêm 0.'),'Tính ngưỡng của đúng nội dung, trừ số thuận đã có. Nếu đã đạt thì ghi 0.')
 }),
 step('Đổi nội dung chứ không đổi cử tọa','Chọn tháng 4/2027 và mở **Hương ước**. Điểm c khoản 2 Điều 14 Luật 38/2026/QH16 dùng ngưỡng trên 50% tổng số đại diện hộ. “Trên” và “từ” khác nhau đúng ở trường hợp bằng.','Chia 18 ký hiệu thành hai nửa. Khoanh nửa đầu rồi thêm đúng một ký hiệu. Đối chiếu vạch của nội dung đường thôn.',adjust('Chọn tháng 4/2027, biểu quyết hương ước. Tìm số thuận nhỏ nhất vượt ngưỡng một nửa.','tan',10,'Chín là một nửa của 18. Mười là số nguyên nhỏ nhất lớn hơn chín. Mức này đủ để thông qua nội dung hương ước, chưa đồng nghĩa đã có hiệu lực.','Đếm trên 18 hộ và kiểm điều kiện lớn hơn nghiêm ngặt.',{thang:1,ho:1,loai:1})),
 step('Thông qua và có hiệu lực','Giữ 12 phiếu thuận trong cuộc biểu quyết tháng 4. Đổi giữa đường thôn và hương ước, quan sát dòng mô tả dưới thước. Hai quyết định đều đủ phiếu nhưng mốc phát sinh hiệu lực khác nhau theo khoản 3 Điều 14.','Vẽ một đường cho mỗi việc. Ghi ngày biểu quyết ở cả hai dòng. Dòng nào cần thêm quyết định công nhận thì kéo dài đến mốc đó.',quiz('Biểu quyết hương ước vào tháng 4/2027 đủ phiếu và đúng thủ tục. Mốc nào cho biết hương ước bắt đầu có hiệu lực?','Ngày UBND cấp xã ban hành quyết định công nhận','Ngày thôn nhận đủ mười ý kiến tại cuộc hỏi thử','Ngày thôn vừa biểu quyết xong nội dung hương ước','Điểm c khoản 3 Điều 14 gắn hiệu lực trường hợp này với quyết định công nhận của Ủy ban nhân dân cấp xã. Việc huy động đóng góp trong thôn thuộc trường hợp khác.','Cuộc hỏi thử không thay cho bước biểu quyết và công nhận.','Đã thông qua nội dung vẫn còn phải xét điều kiện về hiệu lực.')),
 step('Đọc đúng tháng trước khi tra điều','So tháng 2 và tháng 4 với cùng cấu hình. Số phiếu cần có trong hai ví dụ này không đổi nhưng căn cứ đã chuyển. Luật mới có hiệu lực chung từ 01/03/2027, riêng bộ tiêu chí đánh giá tại Điều 7 được thực hiện từ 01/01/2028.','Vẽ ba mốc theo thứ tự. Đặt cuộc họp tháng 2 và tháng 4 ở hai phía mốc hiệu lực chung. Nối bộ tiêu chí riêng với tháng 1/2028.',quiz('Tháng 4/2027, công dân đối chiếu việc thực hiện quyết định đóng góp đã được cộng đồng thông qua. Khoản 1 Điều 21 luật mới gọi hoạt động này là gì?','Kiểm tra việc thực hiện điều Nhân dân đã bàn và quyết định','Biểu quyết về chủ trương và mức vận động đóng góp lần đầu','Tham gia ý kiến trước khi cơ quan có thẩm quyền quyết định','Khoản 1 Điều 21 Luật 38/2026/QH16 nêu việc công dân kiểm tra thực hiện nội dung mình đã bàn và quyết định. Cùng số Điều 21 ở luật cũ lại nói về hiệu lực quyết định của cộng đồng.','Đề đã cho quyết định trước đó và đang hỏi hoạt động đối chiếu.','Hồ sơ thuộc bước sau khi đã có quyết định, không còn ở khâu góp ý dự thảo.'))
 ],
 sketch:{phase:3,values:{thang:1,ho:1,loai:1,tan:10},connect:false,prompt:'Tìm trên thước số phiếu thuận ba mốc từ cùng 18 đại diện hộ gia đình.',pins:[['Đúng một nửa',rail(9),415,16],['Ít nhất để thông qua nội dung hương ước',rail(10),415,16],['Ít nhất để thông qua việc đóng góp xây đường trong thôn',rail(12),415,16]],answer:'Các mốc cần phân biệt là 9, 10 và 12. Số người có mặt dùng để xem có thể đạt ngưỡng hay không.'},
 scene:meeting,preview:[3,{thang:1,ho:1,loai:1,tan:10},1],...slide('tan',0,15,rail(0),rail(15),415,22)
});
}

{
// 5.4 · Một quy ước chia lợi ích bằng điểm. Không phải công thức giá, tiền công hay trợ cấp.
const fixed=[40,40,16],parties=['Người trồng','Công nhân','Nhóm kỹ sư'],stroke=[rust,sea,teal],baseCol=[rose,sky,mint];
const transferX=v=>300+29*v,lotX=j=>33+37*j;
const lotCount=c=>Math.min(12,c.xuong,c.so);
const distribute=(k,g)=>[4*k+g,6*k-g,2*k];
function modelIcon(j,t,u){
 if(j===0){
  let icon=path('M-15 36Q-19 12 -5 -7L25 -33M-9 6Q-22 -7 -29 -22M-12 9L21 -2',umber,5);
  icon+=path('M2 -15Q-29 -35 3 -40Q14 -32 2 -15M7 -13Q32 -48 40 -25Q35 -12 7 -13M-20 -8Q-52 -3 -43 -22Q-25 -31 -20 -8',moss,1.3,'#76a467');
  icon+=line(2,-16,1,-36,moss,1.4)+line(8,-14,32,-26,moss,1.4)+line(-21,-10,-40,-20,moss,1.4);
  for(const [x,y,a,col]of [[-29,4,15,sun],[12,14,-8,'#d9823d'],[28,3,-27,'#db5c37']]){
   const fruit=path('M0 -14C-15 -15 -14 8 0 20C13 10 15 -13 0 -14Z',umber,1.5,col)+path('M0 -14Q-7 0 0 19M0 -14Q6 1 0 19',umber,1.3);
   icon+=atXY(x,y,rotate(0,0,a+4*Math.sin(t*2*Math.PI),fruit))
  }
  return icon
 }
 if(j===1){
  let z=row(-35,-31,70,59,5,navy,deep,1.5)+row(-26,-23,52,31,2,'#bbd7db',deep,1.6)+row(-11,-20,22,10,1,deep);
  z+=row(-7,-11,14,7+7*Math.sin(Math.PI*u)**2,2,stone,deep,1.3)+dot(-27,-26,2.8,sun);
  z+=row(-46,14,92,21,10,'#abc1cf',deep,2)+range(6,n=>{
   const x=-35+14*n;
   return dot(x,24,5.4,white,navy,1.6)+rotate(x,24,u*180,line(x-3,24,x+3,24,navy,1.8))
  });
  for(const X of [-31,3,37]){
   const x=((X+50+34*u)%102)-51;
   z+=row(x-10,-1,20,14,2,'#e8b86e',umber,1.4)+row(x-3,0,6,7,.5,white)
  }
  return z
 }
 let pad=row(-29,-35,58,76,5,pine,deep,1.6)+row(-24,-29,48,63,3,white)+row(-13,-40,26,16,4,pine);
 pad+=range(3,n=>row(-18,-16+n*17,11,11,2,mint,teal,1.2)+line(-1,-11+n*17,17,-11+n*17,stone,2)+(u>.23+n*.32?tick(-12,-9+n*17,pine,1.7):''));
 pad+=rotate(24,6,26,row(22,-32,9,56,2,sun,umber,1.4)+path('M22 24L26 34L31 24Z',umber,1.2,gold)+line(26,33,26,31,deep,2));
 return pad
}
function trade(i,c,t,lab){
 const n=lotCount(c),endAt=c.bu?(i<2?.71:.55):.92,a=map(t,.035,endAt),z=c.bu?map(t,endAt,.95):0;
 const accepted=Math.floor(a*n+1e-8),ch=Math.round(c.bu*z);
 const score=distribute(n,c.bu),live=distribute(accepted,ch);
 const valid=score.every((r,j)=>r>=fixed[j]),mode=c.viec;
 const names=['Phần việc nào cần nhau?','Thêm năng lực ở khâu nào?','Từ số lô sang phần của từng bên','Tìm phương án không hụt phần','Tìm giới hạn điều chuyển','Sản xuất, đại diện và học nghề'];
 let g=head(names[i],'Lợi ích giả định · 12 điểm mỗi lô');
 for(let j=0;j<3;j++){
  const x=18+277*j,p=[12,c.xuong,c.so][j],key=j===1?'xuong':'so';
  g+=panel(x,49,250,139,baseCol[j],stroke[j]);
  if(i===1&&lab&&p===n)g+=row(x+117,91,114,35,7,'none',deep,2);
  g+=start(x+14,77,['Vùng ca cao','Xưởng đóng gói','Đối chiếu hồ sơ'][j],18,stroke[j],710)+atXY(x+55,131,modelIcon(j,t,a===1?1:(a*n)%1));
  g+=mid(x+173,118,p+(j===2?' hồ sơ':' lô'),20,ink,710);
  if(j===0)g+=mid(x+173,153,'đã sẵn sàng',17,stone,620);
  else for(let w of [-1,1]){
   const next=cap(p+w,6,12),px=x+(w===1?184:116);
   g+=click(key,next,row(px,132,53,38,9,white,next===p?edge:stroke[j],1.6)+mid(px+26.5,158,w===1?'+':'−',22,next===p?gray:stroke[j],740))
  }
 }
 g+=arr(270,115,291,115,rust,3.2,8)+arr(570,115,549,115,teal,3.2,8,dash);
 g+=range(12,j=>{
  const x=lotX(j),done=accepted>j,ok=j<n,fill=done?pine:ok?white:bone;
  return row(x,207,29,30,4,fill,ok?teal:'#aa9d8c',1.6,ok?'':dash)+
    (done?tick(x+14,222,white):ok?dot(x+14,222,2.8,teal):line(x+8,222,x+21,222,'#ab9f8f',2))
 });
 if(accepted<n)g+=row(lotX(accepted)+4,201,21,4,2,wood);
 g+=start(497,228,'Đã đếm '+accepted+' / '+n+' lô',18,teal,720)+end(815,228,'Chờ '+(12-n),17,stone);
 const X=201,r=6;
 g+=start(28,265,'Nhóm',16,stone,680)+start(X,265,lab?'Mốc đen · mức cũ':'Điểm',16,stone,660);
 if(lab&&i===2)g+=end(633,265,'Cả đợt · chuyển '+c.bu,16,navy,660);
 g+=end(714,265,'Mới',16,stone)+end(801,265,'Trước',16,stone);
 for(let j=0;j<3;j++){
  const y=278+37*j,amount=live[j];
  const width=r*amount,last=r*fixed[j];
  g+=start(29,y+18,parties[j],17,stroke[j],680)+row(X,y,432,24,5,bone)+row(X,y,width,24,4,stroke[j]);
  g+=line(X+last,y-4,X+last,y+27,deep,2.7)+dot(X+last,y-1,3.4,deep,white,1);
  g+=end(712,y+18,amount,18,stroke[j],730)+end(800,y+18,fixed[j],17,stone,670);
  if(amount<fixed[j]&&t>=.94)g+=path('M643 '+(y+5)+'h14l-7 13Z',brick,1.5,brick)
 }
 g+=start(24,418,'Kéo để chuyển cho bên trồng',17,ink,680);
 g+=line(transferX(0),415,transferX(16),415,edge,4)+line(transferX(0),415,transferX(c.bu),415,pine,4);
 g+=range(17,j=>line(transferX(j),409,transferX(j),421,j<=c.bu?pine:gray,1.6)+(j%4===0?mid(transferX(j),443,j,15,stone):''));
 if(lab&&(i===3||i===4)&&a>=.99){
  for(let j=0;j<=16;j++){
   const test=distribute(n,j);
   const ok=i===3?test[0]>=40:test.every((v,k)=>v>=fixed[k]);
   const x=transferX(j);
   if(ok)g+=row(x-5,389,10,6,2,i===3?rust:pine);
   else g+=line(x-3,395,x+3,389,gray,1.7)
  }
 }
 g+=disk(transferX(c.bu),413,15,c.bu,teal,16,white,white);
 const tag=['Chia điểm','Góp ý dự thảo','Lớp học'];
 g+=range(3,j=>stamp(21+j*136,461,126,39,tag[j],'viec',j,j===mode,[teal,sea,violet][j],17));
 const right=mode===1?'Vấn đề · quyền tham gia':mode===2?'Vấn đề · cơ hội học nghề':'Đã chia '+(12*accepted)+' · đợt cũ 96';
 g+=end(816,486,right,18,[pine,navy,violet][mode],720);
 const focus=['Cuối đợt có '+n+' lô hoàn tất. '+(valid?'Cả ba nhóm đạt ít nhất mức cũ.':'Vẫn có nhóm thấp hơn mức cũ.'),
 'Đề án thứ hai tập hợp đại diện các bên để góp ý chính sách địa phương. Bảng lợi ích vẫn thế, câu hỏi đã chuyển sang việc phát huy tiếng nói.',
 'Đề án thứ ba mở lớp học nghề thuận tiện về giờ giấc. Vấn đề trực tiếp là ai tiếp cận được lớp. Bảng điểm không trả lời câu hỏi này.'][mode];
 const extra=['Một lô muốn hoàn tất phải có nguyên liệu, được đóng gói và có hồ sơ đã đối chiếu. Mũi tên ngược là thông tin từ nhóm kỹ sư.',
 'Dùng nút cộng trừ ở hai khâu bên phải. Khi hiện nhãn, khung đậm đánh dấu khâu chạm giới hạn. Nét đứt trên hàng đếm là số lô còn chờ vì một trong hai khâu chưa đáp ứng.',
 'Mỗi lô tạo 4 điểm cho vùng trồng, 6 cho công nhân và 2 cho nhóm kỹ sư. Sau đó chuyển theo mức kéo, một lần cho cả đợt.',
 'Mốc đen là mức cũ của từng nhóm. Cuối pha, tam giác báo nhóm còn thấp hơn. Khi hiện nhãn, ô nâu trên thước là mức chuyển bảo đảm riêng người trồng đủ 40, cần kiểm cả hai nhóm còn lại.',
 'Tăng phần vùng trồng bằng cách chuyển điểm từ phần công nhân. Giữ nguyên tổng rồi thử tìm cả hai đầu của khoảng. Cuối pha, khi hiện nhãn, ô xanh trên thước là mức chuyển giữ cả ba nhóm. Nếu chỉ có gạch chéo, không còn mức phù hợp.',
 'Bấm ba nút phía dưới để thay trọng tâm. Cùng số điểm phân bổ nhưng hoạt động mang ý nghĩa khác nhau.'
 ][i];
 return {svg:g,look:'**'+focus+'** '+extra+' Hiện đã chuyển '+ch+' / '+c.bu+' điểm.'}
}
define(5,4,[26,29,31,66,74],{
 label:'Mười hai lô ca cao và một thỏa thuận chia lợi ích',
 goal:'Thử thay năng lực đóng gói và số hồ sơ được đối chiếu. Dùng hai vạch giới hạn để tìm khoảng điều chuyển mà không nhóm nào nhận ít hơn đợt cũ.',
 source:'Bài toán giả định cho mục 5.3 và 5.4. Cả ba bên cùng tập hợp một đợt hàng. Mỗi lô chuẩn có đủ hàng, một lượt đóng gói và một hồ sơ đã kiểm thì được ghi 12 điểm. Các khâu ghép được với nhau trên từng lô, không có hao hụt khác. Đợt cũ ba bên được 40, 40, 16 điểm.',
 limit:'Điểm là lợi ích quy ước, không đại diện tiền lương, giá thu mua hay tỷ lệ chia thực tế. Điều kiện không giảm điểm do bài tập đặt ra. Ví dụ kinh tế chỉ là một khía cạnh của liên minh công nhân, nông dân và trí thức.',
 controls:[['xuong','Sức đóng gói cả đợt',6,12,1,9,'lô'],['so','Hồ sơ có thể đối chiếu',6,12,1,11,'hồ sơ'],['bu','Tổng điểm chuyển từ công nhân sang người trồng',0,16,1,0,'điểm'],['viec','Hoạt động đang bàn',['Chia lợi ích','Góp ý chính sách','Mở lớp học nghề'],0]],
 steps:[
 step('Lần theo hàng và thông tin','Mười hai lô ca cao khô đã sẵn sàng. Xưởng phụ trách đóng gói. Nhóm kỹ sư đối chiếu hồ sơ chất lượng từng lô. Đường liền là hàng chuyển đến, đường đứt là thông tin đưa về xưởng. Hai dòng cùng cần cho một lô hoàn tất.','Vẽ ba nhóm. Nối luồng hàng từ vùng trồng tới xưởng, vẽ nét khác cho luồng thông tin từ bên kỹ thuật. Ghi rõ mỗi luồng đóng góp gì.',quiz('Đổi giả định để cả vùng trồng và xưởng thuộc cùng một đơn vị. Vì sao vẫn phải phối hợp?','Các phần việc vẫn phụ thuộc lẫn nhau','Các bên chắc chắn hưởng lợi bằng nhau','Cùng sở hữu sẽ thay thế được việc kiểm tra','Chuyên môn hóa làm khâu này cần sản phẩm hoặc thông tin của khâu khác. Cùng một chủ sở hữu vẫn cần nguyên liệu, tay nghề và tri thức chuyên môn.','Cần biết thỏa thuận và cách đo lợi ích trước khi so từng nhóm.','Tập trung sở hữu không làm mất điều kiện về hồ sơ của mỗi lô.')),
 step('Nâng đúng khâu đang giới hạn','Giữ 11 hồ sơ rồi tăng sức đóng gói từ 9 lên 12. Dự đoán khi nào thêm một chỗ đóng gói vẫn không nhận thêm được lô. Mỗi ô có dấu tích là một lô hoàn tất.','Vẽ ba thanh 12, 11 và sức đóng gói. Kẻ đường thẳng đứng tại đầu thanh ngắn nhất. Lặp lại với hai thanh ngắn bằng nhau.',adjust('Đặt 11 hồ sơ. Chọn năng lực đóng gói nhỏ nhất để có 11 lô hoàn tất.','xuong',11,'Số lô hoàn tất không thể vượt bất kỳ khâu nào. Mức 11 vừa đủ ở xưởng, mức 12 không thêm lô vì chỉ có 11 hồ sơ.','So số lô nguồn, số chỗ đóng gói và số hồ sơ. Thử giảm sức xưởng một đơn vị.',{so:11})),
 step('Tổng tăng có giúp từng nhóm?','Quy ước một lô đem lại lần lượt **4, 6, 2 điểm** cho người trồng, công nhân và kỹ sư. Chuyển thêm một khoản từ phần công nhân sang phần người trồng cho cả đợt. Giữ tổng và dò lại từng vạch đen.','Ghi ba cột. Nhân từng mức trên lô với số lô đã hoàn tất. Ghi một dấu cộng và một dấu trừ bằng nhau ở hai cột được điều chỉnh.',(_,c)=>{
  const n=lotCount(c);
  return calc('Theo cấu hình hiện tại, sau khi điều chuyển '+c.bu+' điểm cho cả đợt, nhóm người trồng nhận bao nhiêu điểm?',4*n+c.bu,'điểm','Có '+n+' lô hoàn tất. Phần người trồng bằng 4 × '+n+' + '+c.bu+' = '+(4*n+c.bu)+'. Phần công nhân mất đúng khoản được chuyển, nên tổng không đổi.','Tìm số lô đủ cả ba điều kiện trước, nhân với 4 rồi cộng một lần số điểm chuyển.')
 }),
 step('Tìm mức chuyển nhỏ nhất','Đặt xưởng 9 lô, hồ sơ 11, chuyển 0 điểm. Đợt cũ có các mức **40, 40, 16**. Tổng mới là 108 nhưng nhóm người trồng chỉ được 36. Đẩy nút tăng từng điểm tới khi không còn nhóm nào hụt phần cũ.','Trên ba thanh mới, đánh dấu mốc cũ của từng bên. Kẻ một mũi tên chuyển điểm, ghi rõ nơi trừ và nơi cộng.',adjust('Xưởng 9 lô, 11 hồ sơ. Tìm số điểm chuyển nhỏ nhất để cả ba nhóm đều nhận ít nhất mức cũ.','bu',4,'Trước điều chuyển, ba nhóm có 36, 54 và 18. Người trồng thiếu 4. Chuyển đúng 4 thì kết quả là 40, 50, 18.','Chỉ bù vừa đủ cho nhóm thấp hơn mốc đen, sau đó kiểm lại bên bị trừ.',{xuong:9,so:11})),
 step('Đảo điều kiện về phía người nhường','Vẫn với 9 lô hoàn tất, giữ điều kiện không nhóm nào nhận ít hơn cũ. Nếu tiếp tục tăng khoản chuyển, đến lượt nhóm công nhân có thể giảm xuống dưới mốc. Tìm đầu còn lại của khoảng cho phép.','Vẽ trục từ 0 đến 16 điểm. Đánh dấu cận dưới theo người nhận và cận trên theo người chuyển. Kiểm hai điểm ngay bên ngoài khoảng.',adjust('Xưởng 9 lô, 11 hồ sơ. Tìm số điểm chuyển lớn nhất vẫn giữ từng nhóm ở ít nhất mức cũ.','bu',14,'Công nhân có 54 và cần giữ 40, nên chuyển tối đa 14. Khi đó ba phần là 50, 40, 18. Khoảng từ 4 tới 14 có nhiều cách thỏa điều kiện đã đặt.','Tính mức có thể nhường từ 54 mà vẫn giữ đủ 40. Đề hỏi số lớn nhất.',{xuong:9,so:11})),
 step('Đổi hoạt động, giữ nguyên bảng điểm','Chọn lần lượt ba hoạt động dưới hình. Khi đại diện các bên tham gia góp ý chính sách công, ta phải hỏi tiếng nói của họ được tiếp nhận thế nào. Nếu mở lớp học nghề, lại phải hỏi ai thực sự tiếp cận được lớp.','Kẻ thêm cột về quyền tham gia và cột về cơ hội học. Ghi một bằng chứng phù hợp để điền mỗi cột, không sao chép tổng số điểm.',adjust('Chọn hoạt động phản ánh trực tiếp nội dung chính trị của liên minh trong ba tình huống này.','viec',1,'Tổ chức để đại diện các bên góp ý chính sách công gắn với việc tham gia làm chủ. Chia lợi ích thuộc mặt kinh tế. Tiếp cận lớp học thuộc mặt văn hóa – xã hội.','Xác định hoạt động có mục tiêu trực tiếp là tham gia vào việc chung của địa phương.'))
 ],
 sketch:{phase:3,values:{xuong:9,so:11,bu:4,viec:0},connect:false,prompt:'Đánh dấu đầu mút màu bên phải ở cả ba thanh sau khi chuyển 4 điểm, theo thứ tự từ trên xuống.',pins:[['Người trồng · 40',441,290,14],['Công nhân · 50',501,327,14],['Kỹ sư · 18',309,364,14]],answer:'Thanh thứ nhất vừa chạm mốc cũ, hai thanh kế đều vượt mốc. Tổng vẫn bằng 108 điểm.'},
 scene:trade,preview:[3,{xuong:9,so:11,bu:4,viec:0},1],...slide('bu',0,16,300,764,415,22)
});
}

{
// 6.3 · Thời gian đi một chiều và điều kiện nghe hiểu là hai phép kiểm độc lập.
const budget=[[15,25,30,45],[15,20,30,40],[20,25,40,60]],needs=[[1],[0,3],[2]];
const hubs=['A','B','C'],color=[teal,sea,violet],tint=[mint,sky,lilac];
const cx=j=>529+j*80,cy=k=>137+k*72;
const routes=[
 [[125,112],[158,112],[190,140],[260,140],[296,155]],
 [[125,190],[160,190],[201,176],[225,192],[296,192]],
 [[125,268],[182,268],[219,234],[258,234],[296,229]]
];
const drive=c=>c.xe?[10,20,25]:[10,30,50];
function along(points,f){
 const distances=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1]));
 let d=cap(f)*distances.reduce((a,b)=>a+b);
 for(let k=0;k<distances.length;k++){
  const [x,y]=points[k],[a,b]=points[k+1];
  if(d<=distances[k])return [mix(x,a,d/distances[k]),mix(y,b,d/distances[k])];
  d-=distances[k]
 }
 return points.at(-1)
}
function criteria(c){
 const wait=drive(c);
 return budget.map((row,j)=>row.map((v,k)=>{
  const minutes=v+c.them,late=minutes<wait[j],translate=!c.dich&&needs[j].includes(k);
  return {id:hubs[j]+(k+1),minutes,late,translate,both:late&&translate,ok:!late&&!translate}
 }))
}
function eventHall(){
 let hall=ell(0,34,46,8,'#bdc69e')+row(-32,-20,64,53,2,'#ffefd6',umber,2);
 hall+=path('M-43 -18L0 -46L43 -18Z',umber,2,'#bc704b')+path('M-29 -23L0 -40L29 -23',gold,2);
 hall+=row(-10,3,20,30,2,wood,umber,1.5)+row(-25,-7,10,19,2,sky,umber,1.4)+row(15,-7,10,19,2,sky,umber,1.4);
 return hall
}
function access(i,c,t,lab){
 const data=criteria(c),times=drive(c),q=c.noi;
 const now=50*map(t,.02,.9),clear=times.map(t=>t<=now+1e-6);
 const n=data.map(r=>r.filter(p=>p.ok).length),shown=n.reduce((a,b,j)=>a+(clear[j]?b:0),0);
 const topics=['Cùng một lời mời','Kiểm cả giờ và nghe hiểu','Một người vướng hai điều','Cùng tổng, khác người','Lùi bao lâu để mọi người kịp?','Ai đã thực sự tham dự?'];
 let g=head(topics[i],'12 người · một lượt đi');
 g+=panel(18,51,404,271,'#e2efdf','#bfd4bd')+panel(435,51,387,271);
 g+=path('M195 52Q253 115 198 180T214 321H255Q207 259 253 189T239 52Z','none',0,'#b5dcdf');
 g+=path('M215 61Q263 110 221 171T236 308','#e3f6f5',3,'none',dash);
 g+=start(33,78,'Điểm đi',16,ink,700)+end(408,78,'Buổi kể chuyện',16,pine,700);
 for(const [x,y]of [[127,147],[155,222],[283,103],[295,280],[353,257],[382,110]]){
  g+=line(x,y-6,x,y+13,umber,3)+dot(x-3,y-5,8,'#7ba05a')+dot(x+5,y,7,'#618e5a')
 }
 g+=atXY(352,192,eventHall());
 for(let j=0;j<3;j++){
  const y=112+j*78,p=routes[j],col=color[j];
  g+=poly(p,'#f7e5c5',13)+poly(p,col,3,j===q?'':dash);
  const [x1,y1]=along(p,now/times[j]),car=c.xe&&j!==0;
  const icon=car?row(-15,-10,30,18,5,col,white,1.8)+row(-11,-7,13,7,1,white)+row(5,-7,6,7,1,white)+dot(-8,9,4,deep)+dot(8,9,4,deep):
   disk(0,0,13,hubs[j],col,16,white);
  g+=stamp(32,y-19,73,38,hubs[j]+' · '+times[j],'noi',j,j===q,col,17)+atXY(x1,y1,icon)
 }
 g+=start(31,308,lab?'Số cạnh chữ là phút đi':'Tuyến '+hubs[q],15,stone,630)+end(409,308,'Phút '+Math.floor(now+.0001),16,pine);
 g+=mid(627,78,'Phút có thể dành cho lượt đi',17,ink,710);
 g+=range(4,j=>mid(cx(j),101,j+1,16,stone,680));
 for(let j=0;j<3;j++){
  const y=cy(j);
  g+=click('noi',j,disk(466,y,16,hubs[j],j===q?color[j]:white,17,j===q?white:color[j],color[j]));
  for(let k=0;k<4;k++){
   const p=data[j][k],ready=clear[j],col=!ready?gray:p.ok?teal:p.both?brick:p.late?navy:violet;
   const label=!ready?'…':p.ok?'Đủ':p.both?'Trễ, dịch':p.late?'Trễ':'Dịch';
   const fill=!ready?bone:p.ok?mint:p.both?rose:p.late?sky:lilac;
   const slot=row(cx(k)-36,y-29,72,58,8,fill,j===q?color[j]:white,j===q?1.8:1)+
     mid(cx(k),y-6,p.minutes,18,ink,720)+mid(cx(k),y+19,lab?label:ready&&p.ok?'✓':ready?'−':'…',16,col,680);
   const selected=ready&&lab&&[false,p.ok,p.both,p.ok&&j===q,p.minutes===times[j],false][i];
   const frame=selected?row(cx(k)-38,y-31,76,62,9,'none',i===2?brick:navy,2.5):'';
   g+=click('noi',j,slot+frame)
  }
 }
 g+=stamp(22,339,184,40,c.xe?'Có xe ở B, C':'Chưa có xe','xe',1-c.xe,!!c.xe,sea,17)+
    stamp(217,339,189,40,c.dich?'Có phiên dịch':'Chưa phiên dịch','dich',1-c.dich,!!c.dich,violet,17);
 g+=start(428,365,'Đã xác nhận đủ hai điều kiện',17,ink,680)+end(807,365,shown+' / 12',21,pine,740);
 g+=start(24,419,'Lùi giờ bắt đầu',17,ink,720);
 const rail=n=>229+18*n;
 g+=line(rail(0),413,rail(30),413,edge,4)+line(rail(0),413,rail(c.them),413,teal,4);
 for(let j=0;j<=30;j+=5)g+=disk(rail(j),413,18,j,c.them===j?deep:white,16,c.them===j?white:ink,c.them===j?deep:gray);
 g+=end(810,446,'phút',15,stone,610)+guide(rail(c.them),394,8,brick);
 const yes=data[q].filter(p=>p.ok).map(p=>p.id);
 const v=clear[q]?yes.length?'Đủ · '+yes.join(', '):'Chưa ai đủ':'Chờ hết lượt đi';
 const by=clear.map((ready,k)=>hubs[k]+' '+(ready?n[k]:'…')).join('    /    ');
 g+=baseline(v,by,color[q]);
 const explain=[
  'Bấm chữ A, B hoặc C để soi tuyến và hàng tương ứng. So số phút đi ở bản đồ với quỹ thời gian của từng người.',
  'Xe thay đổi độ dài hành trình tính bằng phút. Phiên dịch giải quyết vướng mắc nghe hiểu cho người có nhu cầu.',
  'Ô “Trễ, dịch” ghi hai trở ngại trên một người. Đừng cộng số người trễ và số người cần phiên dịch rồi đếm họ hai lần.',
  'So khi chỉ có xe với khi chỉ có phiên dịch. Thử ghi các mã đủ điều kiện vào hai danh sách để xem ai có mặt ở cả hai.',
  'Lùi giờ bắt đầu thêm một khoảng được cộng vào quỹ đi của từng người. Vừa đủ thời gian vẫn tính là kịp.',
  'Đủ hai điều kiện chỉ cho thấy khả năng tiếp cận trong bài. Cần dữ kiện khác để biết ai thực sự đến, lý do tham gia và lựa chọn tín ngưỡng.'
 ][i];
 const outline=['','Khung đậm đánh dấu người đủ. ','Khung đậm đánh dấu phần giao. ','Khung đậm đánh dấu người đủ ở tuyến đã chọn. ','Khung đậm chỉ người vừa kịp. ',''][i];
 const guideText=(lab?outline:'')+'“Trễ” là thiếu thời gian, “Dịch” là cần hỗ trợ nghe hiểu, “Trễ, dịch” là vướng cả hai. ';
 return {svg:g,look:'**Tuyến '+hubs[q]+' · '+times[q]+' phút.** '+explain+' '+guideText+'Khoảng cách trên bản đồ không theo tỷ lệ.'}
}
define(6,3,[26,102,37,104],{
 label:'Một lời mời qua ba tuyến đường',
 goal:'Đi theo mười hai người được mời tới một buổi kể chuyện về di sản. Đổi phương tiện, hỗ trợ nghe hiểu và giờ bắt đầu. Xem có những ai vẫn bị bỏ sót dù tổng số đã tăng.',
 source:'Ba địa bàn và toàn bộ số liệu là giả định. Mỗi nơi có bốn người trưởng thành. Xe đưa đón rút thời gian một chiều ở B từ 30 xuống 20 phút, C từ 50 xuống 25 phút. A luôn cần 10 phút. A2, B1, B4 và C3 đề nghị phiên dịch. Ví dụ văn hóa có thể tra thêm hồ sơ về thực hành Then do Bộ Văn hóa, Thể thao và Du lịch giới thiệu.',
 limit:'Vạch đường mô phỏng thời gian đi từ phút 0 để so thời lượng. Các ký hiệu di chuyển đại diện từng tuyến, chưa mô tả chuyến đi thật của một người. Dữ liệu chỉ xét một lượt đi và việc nghe hiểu. Không gắn tuyến, ngôn ngữ, thái độ hoặc hoàn cảnh với bất kỳ tộc người, tôn giáo cụ thể nào. Chưa có sổ điểm danh.',
 controls:[['xe','Thời gian đi của B và C',['Tự đi, 30 và 50 phút','Có xe, 20 và 25 phút'],0],['dich','Hỗ trợ nghe hiểu',['Chưa có phiên dịch','Đáp ứng đủ người cần'],0],
  ['them','Lùi giờ bắt đầu',0,30,5,0,'phút'],['noi','Địa bàn đang soi',['A','B','C'],1]],
 steps:[
 step('Điều kiện của từng người','Cả mười hai người đều được mời. Ở hàng B, cột 3 là người B3. So phút có thể dành cho lượt đi với thời gian cần trên tuyến. Nếu vừa đủ vẫn tính kịp. Sau khi mỗi tuyến tới nơi, bảng cho biết rào cản còn lại.','Vẽ ba tuyến tới một điểm. Bên cạnh hàng B, ghi thời gian cần đi và phút mỗi người có. Khoanh người vừa đủ giờ ở cấu hình ban đầu.',quiz('Có người dùng phiên dịch trong một buổi kể chuyện. Có thể suy ra điều gì về người đó từ đúng dữ kiện này?','Họ dùng hỗ trợ ngôn ngữ trong dịp này','Họ thuộc một tộc người đã xác định','Họ đang theo một tôn giáo đã xác định','Ngôn ngữ giao tiếp, sự tự nhận về tộc người và lựa chọn tín ngưỡng là những dữ kiện khác nhau. Điều 5, 24 và 42 Hiến pháp giúp đặt ba câu hỏi riêng.','Chưa biết sự tự nhận của người ấy hay các thông tin cộng đồng thích hợp.','Một nhu cầu hỗ trợ giao tiếp không thể hiện niềm tin hoặc tư cách tín đồ.')),
 step('Đi kịp và nghe hiểu','Người A2, B1, B4 và C3 đề nghị phiên dịch. Nếu bật hỗ trợ, nhu cầu đó được đáp ứng. Điều kiện về thời gian vẫn kiểm riêng. Tô một người chỉ khi vừa đến kịp vừa theo được nội dung.','Dùng hai dấu khác nhau cho việc đến kịp và nghe hiểu. Ghi riêng những mã có cả hai dấu, giữ đúng hàng địa bàn.',(_,c)=>{
  const id=criteria(c).flat().filter(p=>p.ok).map(p=>p.id);
  return calc('Ở cuối pha, với các lựa chọn hiện có, bao nhiêu người đáp ứng đồng thời hai điều kiện?',id.length,'người','Kiểm theo từng mã. Danh sách gồm '+id.join(', ')+'. Mỗi người xuất hiện một lần. Đây chưa phải số người thực sự đến.','Chỉ đếm ô “Đủ” ở cuối pha. Không cộng cả ô trễ lẫn ô chỉ cần dịch.')
 }),
 step('Tìm phần trùng giữa hai rào cản','Trả về **chưa có xe, chưa phiên dịch, lùi 0 phút**. Đếm số người trễ, kể cả ô “Trễ, dịch”, rồi đếm số người cần dịch. Người nào nằm trong cả hai danh sách?','Vẽ hai vòng giao nhau. Viết mã những người cần dịch vào một vòng, người trễ vào vòng kia. Đặt mỗi mã vào đúng một miền.',calc('Ở cấu hình ban đầu vừa nêu, có bao nhiêu người vừa trễ vừa cần phiên dịch?',2,'người','B1 có 15 phút cho tuyến cần 30 phút. C3 có 40 phút cho tuyến cần 50 phút. Hai người này cùng cần phiên dịch. Tổng số còn vướng là 5 + 4 − 2 = 7, còn 5 người đủ điều kiện.','Kiểm từng người trong bốn người cần phiên dịch. Trễ nghĩa là số phút có được nhỏ hơn số phút đi.')),
 step('Tổng giống nhau, phân bố khác nhau','Giữ giờ bắt đầu, lần lượt bật riêng xe và riêng phiên dịch. Có hai phương án cùng đạt 7 người nhưng phân bố theo địa bàn khác. Lần ngược từ ba số cuối bảng thay vì chỉ nhìn tổng.','Vẽ hai hàng ứng với hai giải pháp. Viết ba số theo các địa bàn A, B, C và nối tên người được lợi riêng dưới từng giải pháp.',adjust('Giữ lùi 0 phút. Dùng đúng một hỗ trợ để A có 4 người đủ, B có 2 và C có 1.','dich',1,'Chỉ bật phiên dịch thì toàn bộ A đủ điều kiện, B vẫn có hai người kịp và C có một. Nếu chỉ có xe thì phân bố thành 3, 2, 2.','Tuyến A không được rút ngắn bởi xe. Hãy xem A2 còn vướng điều gì.',{xe:0,them:0})),
 step('Tìm giờ lùi ít nhất','Bật cả xe và phiên dịch rồi giảm giờ lùi về 0. So từng hàng để tìm mức thiếu lớn nhất. Nếu lùi giờ bắt đầu thêm 5 phút, mọi người đều được thêm 5 phút đi lại trong ví dụ.','Vẽ thời gian cần đi của từng tuyến. Chọn quỹ thời gian nhỏ nhất mỗi nơi rồi đánh dấu phần còn thiếu. Tìm mức lùi dùng chung.',adjust('Có xe và có phiên dịch. Chọn số phút lùi ít nhất để đủ cả 12 người theo hai điều kiện.','them',5,'B1 cần thêm 5 phút để đạt 20. C1 cần thêm 5 phút để đạt 25. Hai người được thêm thời gian cùng lúc nên chỉ lùi 5 phút, không cộng thành 10.','Kiểm người có quỹ thời gian ít nhất ở mỗi tuyến. Chọn mức đủ cho cả ba tuyến.',{xe:1,dich:1})),
 step('Từ cơ hội đến việc thực sự tham gia','Giả sử buổi kể chuyện giới thiệu một sinh hoạt văn hóa có yếu tố tín ngưỡng. Xem danh sách người đủ điều kiện. Một người có thể đến vì học nghề, muốn nghe chuyện hay vì niềm tin. Các con số trên hình chưa phân biệt được lý do.','Kẻ ba cột gồm đủ điều kiện, thực sự tham dự và động cơ của người tham dự. Ghi nguồn cần bổ sung ở mỗi cột chưa có dữ kiện.',quiz('Nếu có thêm sổ điểm danh ghi đúng 9 người đến, điều nào có thể kết luận ngay?','Có 9 người được ghi nhận tham dự','Cả 9 người cùng có một tín ngưỡng','Cả 9 người là tín đồ của một tổ chức','Sổ ghi hành vi tham dự. Tự do tín ngưỡng, tôn giáo được bảo vệ tại Điều 24 Hiến pháp. Khoản 6 Điều 2 Luật 07/2026/QH16 còn xét niềm tin, việc theo đạo và sự thừa nhận của tổ chức khi xác định tín đồ.','Chưa biết người đến vì muốn tìm hiểu hay vì niềm tin riêng.','Danh sách người dự sự kiện khác với sự thừa nhận tư cách tín đồ của tổ chức.'))
 ],
 sketch:{phase:2,values:{xe:0,dich:0,them:0,noi:1},connect:false,prompt:'Ở cấu hình ban đầu, đánh dấu vào tâm các ô ứng với bốn mô tả. Đọc theo hàng trước, cột sau.',pins:[['Tuyến A, kịp giờ nhưng cần dịch',cx(1),cy(0),25],['Tuyến B, vướng cả hai điều kiện',cx(0),cy(1),25],['Tuyến C, vướng cả hai điều kiện',cx(2),cy(2),25],['Tuyến B, vừa đúng giờ và nghe được',cx(2),cy(1),25]],answer:'Đó là A2, B1, C3 và B3. Hai mã ở phần giao cần được trừ một lần khi cộng số người vướng từng rào cản.'},
 scene:access,preview:[2,{xe:0,dich:0,them:0,noi:1},1],...slide('them',0,30,229,769,413,22,5)
});
}

{
// 7.5 · Giữ đúng mười hai mã người. Chỉ vòng hộ thay đổi, quan hệ mẹ con luôn còn.
const startList=['ABDC','EFGH','IJKL',''],paths=['','C','CHL','L'],ends=['Ban đầu','C ở riêng','C, H, L cùng hộ','L ở riêng'];
const homeX=(i,j)=>59+200*i+40*j;
const hasTrip=c=>paths[c.canh].includes('C');
const travel=c=>hasTrip(c)?2-c.xe:0;
function tally(c){
 const movers=paths[c.canh];
 const sets=startList.slice(0,3).map(a=>[...a].filter(k=>!movers.includes(k)).join(''));
 if(movers)sets.push(movers);
 const small=sets.filter(r=>r.length===1).length;
 return {groups:sets,one:small,len:sets.length,avg:12/sets.length,hours:c.gio-travel(c)}
}
function person(x,y,id){
 const col=id==='A'?teal:id==='C'?violet:navy,bg=id==='A'?mint:id==='C'?lilac:sky;
 return dot(x,y-19,7,col,white,1.5)+row(x-15,y-11,30,30,11,bg,col,2)+mid(x,y+10,id,17,col,740)
}
function home(i,r,ready){
 const trim=[rust,sea,teal,violet][i],paint=[rose,sky,mint,lilac][i],x=119+200*i;
 let g=ell(x,238,92,6,'#c5c9a7');
 const roof='M'+(x-95)+' 148L'+x+' 101L'+(x+95)+' 148Z';
 if(!r&&i===3&&!ready){
  return g+row(x-84,149,168,86,4,'#ffffff80',gray,1.6,dash)+path(roof,gray,1.5,'none',dash)+mid(x,194,'Chưa có hộ 4',16,stone,650)
 }
 g+=row(x-84,144,168,92,3,white,trim,1.6)+path(roof,trim,2,trim);
 g+=range(6,j=>line(x-71+j*15,142,x-63+j*14,137-j*5,'#ffffff3b',1.4));
 g+=mid(x,138,'Hộ '+(i+1),16,white,710)+row(x-82,151,164,24,1,paint)+mid(x,169,r?r+' người':'Đang chuyển tới',16,trim,700);
 return g
}
function arrangement(i,c,t,lab){
 const people=tally(c),moved=paths[c.canh],when=map(t,.06,.68),z=moved.length*when,where=[...startList],N=moved.length;
 const journey=travel(c),free=people.hours,items=[];
 const caption=['Cùng hộ và quan hệ gia đình','Một người có thể đổi mẫu số','Giữ bình quân, đổi kết cấu','Hộ một người chia cho gì?','Một lần đến thăm có giới hạn','Tìm hoàn cảnh từ hai dữ kiện'];
 let g=head(caption[i],'12 người trưởng thành · 4 tình huống');
 g+=range(4,j=>stamp(25+j*199,48,190,37,ends[j],'canh',j,j===c.canh,navy,17));
 g+=row(18,193,804,105,12,'#e8efd8');
 let cx=homeX(0,3),cy=208,flight=false;
 for(let j=0;j<3;j++){
  [...startList[j]].forEach((id,l)=>{
   const order=moved.indexOf(id);
   const progress=order<0?0:cap(z-order),x=order<0?homeX(j,l):mix(homeX(j,l),homeX(3,order),map(progress,.22,.78));
   const y=208+60*(map(progress,.01,.2)-map(progress,.8,.99));
   if(progress>0){
    where[j]=where[j].replace(id,'');
    if(progress===1)where[3]+=id;
    else flight=true
   }
   if(id==='C'){cx=x;cy=y}
   items.push([x,y,id])
  })
 }
 g+=range(4,j=>home(j,where[j].length,!!where[3]||flight));
 const ax=homeX(0,0),u=map(t,.7,.98);
 g+=poly([[ax,231],[ax,275],[cx,275],[cx,cy+20]],violet,2.3,dash);
 if(!flight)g+=transfer(cx,275,ax,275,u,teal,5);
 g+=items.map(v=>person(...v)).join('');
 if(lab&&!flight)g+=end(803,282,'A và C · mẹ con',16,violet,700);
 g+=panel(17,308,298,141)+start(33,336,'Sau sắp xếp',17,ink,720);
 const label=people.len+' hộ · '+dec(people.avg,1)+' người/hộ';
 g+=start(33,370,label,19,teal,730)+start(33,402,'Hộ một người',17,stone,660);
 g+=start(33,433,people.one+' / '+people.len+'  =  '+pct(people.one/people.len),20,navy,700);
 if(lab&&[1,2,3,5].includes(i)){
  // Bốn cột mini luôn dùng cùng thước, 1 người/đốt.
  const y=428;
  for(let j=0;j<4;j++){
   const p=people.groups[j]?.length||0,x=205+26*j;
   g+=range(4,u=>row(x,y-6-u*8,17,6,1.8,u<p?[rust,sea,teal,violet][j]:bone));
   if(!p)g+=line(x-1,y-2,x+18,y-28,gray,1.5);
   if((i===3||i===5)&&p===1)g+=dot(x+8.5,y-3,4,white,violet,1.5)
  }
 }
 g+=panel(326,308,496,141);
 g+=start(341,336,'Một lượt đi về · '+journey+' giờ',17,ink,680)+end(806,336,'Còn '+free+' giờ',17,teal,710);
 const hour=n=>352+n*44;
 const worked=map(t,N?.69:.1,.98)*c.gio;
 for(let j=0;j<10;j++){
  const x=hour(j),on=j<c.gio,col=j<journey?violet:teal;
  g+=row(x+1,351,42,32,3,on?j<journey?lilac:mint:bone);
  if(on)g+=row(x+1,351,42*cap(worked-j),32,3,col)+mid(x+22,373,j<journey?'Đ':'CS',16,worked-j>.5?white:ink,700);
  else g+=line(x+11,359,x+33,375,edge,1.8)
 }
 g+=start(342,428,'Kéo giờ',16,stone,650)+line(hour(2),421,hour(10),421,edge,3.5)+line(hour(2),421,hour(c.gio),421,teal,4);
 g+=range(9,j=>disk(hour(j+2),421,15,j+2,c.gio===j+2?deep:white,15,c.gio===j+2?white:ink,c.gio===j+2?deep:gray));
 g+=stamp(20,462,180,39,'Đi về · 2 giờ','xe',0,!c.xe,violet)+stamp(212,462,187,39,'Có xe · 1 giờ','xe',1,!!c.xe,violet);
 g+=end(814,488,hasTrip(c)?'A và C khác hộ · có đi lại':'A và C cùng hộ · không đi xa',18,navy,690);
 const descriptions=['Ba hộ ban đầu đều có bốn người. Mỗi người mang một mã. Mẹ A và người con đã thành niên C có thể cùng hộ hoặc khác hộ.',
  'Một người chuyển khỏi hộ cũ để sống riêng làm tăng số hộ dù vẫn là 12 người. Bình quân lấy số người chia số hộ.',
  'Đặt C ở riêng rồi thử C, H, L cùng hộ. Số hộ và số người đều giữ nguyên. Thay đổi nằm ở cách 12 người phân bố giữa các hộ.',
  'Tử số là số hộ chỉ có một người. Mẫu số là toàn bộ số hộ, khác với 12 là tổng số người.',
  'C dành thời gian đi về và hỗ trợ mẹ trong một lần. Chọn kiểu đi rồi kéo số giờ. Nếu cùng hộ, không mất giờ đi lại.',
  'Giữ bốn hộ, một hộ chỉ có một người. Đổi xem ai tách hộ. Điều này có thể thay đổi quỹ chăm sóc của C dù bình quân vẫn vậy.'
 ][i];
 const states=people.groups.map(x=>x.length).join(' + ');
 return {svg:g,look:'**Cuối pha · '+states+' = 12 người.** '+descriptions+(lab&&[1,2,3,5].includes(i)?' Từng cột nhỏ là một hộ sau sắp xếp theo thứ tự mái nhà. Mỗi đốt màu là một người, cột gạch chéo là chỗ trống.':'')+' Đ là giờ đi lại, CS là giờ có thể dành để chăm sóc. Các ô này là quỹ thời gian, chưa đo chất lượng chăm sóc.'}
}
define(7,5,[38,125,202,129],{
 label:'Sau khi tách hộ, ai còn chăm được mẹ?',
 goal:'Theo đúng 12 mã người qua bốn cách sống. Giữ tổng người, đổi đường bao của hộ rồi thử giữ nguyên cả số hộ để tìm điều mà một số bình quân bỏ sót.',
 source:'Liên hệ mục 7.1, 7.2 và 7.5. Mỗi vùng trong mô hình đã được xác định là một hộ theo thiết kế điều tra giả định. Ở phương án C, H, L cùng hộ, cả ba thường xuyên ở và sinh hoạt chung. A là mẹ ruột của C. Không có thông tin về quan hệ của các cặp còn lại. Đối chiếu khái niệm gia đình tại khoản 2 Điều 3 Luật Hôn nhân và gia đình, sổ tay điều tra và Biểu 1.4 năm 2024.',
 limit:'Các phương án độc lập cùng xuất phát từ ba hộ ban đầu. Đường bao là đơn vị thống kê đã xác định, không suy ra từ địa chỉ. Giờ đi về và quỹ chăm sóc là dữ liệu minh họa một lần ghé nhà, không phải định mức pháp lý hay số liệu điều tra Việt Nam.',
 controls:[['canh','Cách tổ chức hộ',ends,1],['gio','Giờ C dành được kể cả đi về',2,10,1,6,'giờ'],['xe','Nếu khác hộ, một lượt đi và về',['Đi về mất 2 giờ','Có xe đưa đón, mất 1 giờ'],0]],
 steps:[
 step('Nét nối và mái nhà','Bấm **Ban đầu** rồi chọn **C ở riêng**. Vòng quanh từng hộ thay đổi, đường tím nối A và C vẫn còn. Con đã trưởng thành chuyển ra ngoài không làm mất quan hệ mẹ con. Không tự gán quan hệ cho những người khác chỉ vì ở cùng.','Đặt A, B, D, C trong cùng một hộ. Nối mẹ A với con C. Vẽ lại khi C tách hộ, giữ mối quan hệ có căn cứ.',quiz('Sau khi C tách hộ, điều nào vẫn được dữ kiện xác nhận?','A và C có quan hệ huyết thống','C cùng hộ điều tra với A như trước','A và B có quan hệ hôn nhân hợp pháp','Đề cho A là mẹ ruột của C. Tách hộ chỉ đổi việc xếp vào đơn vị hộ ở thời điểm này. Không có hồ sơ xác định quan hệ giữa A và B.','Tình huống đã cho C lập hộ riêng.','Chưa biết căn cứ quan hệ giữa A và B.')),
 step('Đổi mẫu số của bình quân','Ở trạng thái ban đầu có ba hộ. Khi C sống riêng, xuất hiện hộ thứ tư. Thử cộng số người thuộc từng hộ sau khi phim dừng rồi so tổng với ban đầu.','Kẻ bốn cột cho bốn mái nhà, gạch cột chưa có hộ. Ghi quy mô từng hộ và đặt phép chia ở dưới.',(_,c)=>{
  const s=tally(c);
  return calc('Theo cách tổ chức hộ đang chọn, cuối pha bình quân có bao nhiêu người trên một hộ?',s.avg,'người/hộ','Tổng người không đổi. Có '+s.len+' hộ nên 12 / '+s.len+' = '+s.avg+' người/hộ. Không tính chỗ trống dự phòng là một hộ.','Đếm những hộ thực sự có người. Giữ 12 ở tử số.')
 }),
 step('Dựng một ví dụ phản bác','Một bạn nhận xét khi bình quân là ba người mỗi hộ thì tất cả hộ đều phải có ba người. Thử C ở riêng rồi so với một phương án mà mọi hộ thật sự đều có ba người.','Vẽ hai dãy cột có tổng chiều cao 12 và cùng bốn cột. Dãy thứ nhất có một cột cao 1. Dãy thứ hai gồm các cột bằng nhau.',adjust('Chọn phương án có đúng 4 hộ, bình quân 3 người/hộ và không có hộ một người.','canh',2,'C, H, L lập chung một hộ và ba hộ ban đầu mỗi hộ còn ba người. Phương án C ở riêng cũng cho bình quân 3 nhưng có một hộ một người.','Giữ bốn hộ và kiểm quy mô từng hộ. Một cột cao 1 đã vi phạm điều kiện.')),
 step('Tỷ lệ hộ một người','Chọn **C ở riêng**. Một trong bốn hộ chỉ có một người. Nếu hỏi người sống một mình chiếm bao nhiêu trong tổng số người thì phải đổi mẫu số. Khi đọc Biểu 1.4 năm 2024, cột “1 người” cũng lấy hộ làm đơn vị.','Vẽ bốn vòng cho hộ và 12 chấm cho người. Tô hộ một người rồi thử đếm hai kiểu đơn vị từ cùng hình.',calc('Trong phương án C ở riêng, hộ một người chiếm bao nhiêu phần trăm tổng số hộ? Nhập số trước dấu %.',25,'%','Có 1 hộ trong 4 hộ, tức 25%. Nếu hỏi tỷ lệ người sống một mình thì chỉ có 1 trong 12 người, xấp xỉ 8,3%.','Mẫu số cần dùng là 4 hộ. Nhân thương số với 100.')),
 step('Đếm thời gian còn dùng được','C có thể dành một số giờ cho mẹ A, trong đó tính cả thời gian đi và về. Nếu hai người ở cùng hộ, giả định không tốn giờ di chuyển. Nếu ở khác hộ, hai nút phía dưới cho hai cách đi.','Vẽ một thanh có độ dài bằng quỹ thời gian. Tô trước đoạn đi về, để phần còn lại cho chăm sóc. Đừng trừ hai lần khi đề đã cho cả lượt đi và về.',adjust('C ở riêng. Chọn cách đi về mất 2 giờ. Đặt quỹ giờ để C còn đúng 6 giờ chăm sóc trực tiếp.','gio',8,'Cần 6 giờ chăm sóc cộng 2 giờ cho cả lượt đi và về nên phải dành 8 giờ. Với cùng hộ, ví dụ không trừ 2 giờ này.','Quỹ toàn bộ gồm cả phần dành cho di chuyển.',{canh:1,xe:0})),
 step('Tìm người đã tách hộ','Biết có 12 người trong 4 hộ và đúng 1 hộ chỉ có một người vẫn chưa đủ xác định ai chuyển ra. Đề thêm việc C ở cùng mẹ nên không mất thời gian đi lại. Lúc này hãy loại từng phương án.','Viết ba điều kiện vào ba hàng. Gạch phương án sai ngay tại dòng vi phạm đầu tiên. Giải thích vì sao thiếu điều kiện cuối thì có hai khả năng.',adjust('Chọn phương án có 4 hộ, 25% hộ một người, C vẫn cùng hộ với mẹ A.','canh',3,'L sống một mình, ba hộ còn lại có 4, 4 và 3 người. A và C vẫn cùng hộ. Nếu C ở riêng thì tỷ lệ hộ một người giống vậy nhưng quan hệ cư trú giữa A và C khác.','Thử hai cách tách riêng một người. Kiểm lại nơi ở của C trong từng cách.'))
 ],
 sketch:{phase:0,values:{canh:1,gio:6,xe:0},connect:false,prompt:'Chọn chế độ Dựng mốc. Theo mã người ở hình cuối và tìm tâm ô giờ chăm sóc đầu tiên.',pins:[['Mã A trong hộ ban đầu',59,212,16],['Mã C ở hộ mới',659,212,16],['Ô giờ chăm sóc đầu tiên sau hai giờ đi lại',462,367,16]],answer:'A và C ở hai hộ. Một lần đi và về đã chiếm hai giờ đầu. Trong sáu giờ dành được còn bốn giờ chăm sóc.'},
 scene:arrangement,preview:[4,{canh:1,gio:6,xe:0},1],...slide('gio',2,10,hourCoord(2),hourCoord(10),421,21)
});
function hourCoord(n){return 352+44*n}
}
})();

'use strict';
// SP1007 · Vẽ mới toàn bộ hình học bằng dữ liệu của từng ví dụ. Đồng hồ chỉ nhịp đọc.
(()=>{
const {bai,txt,dot,row,arr,line,path,poly,group,num,pal,band,range,tap,cap,delta,ease,map,mix,quiz,move,number,dash,dec,pct}=Ve;
const {ink,stone,mint,teal,brick,sun,sea,plum,sky,milk}=pal;
const page='#fffbf3',white='#fffefa',bone='#f1eada',sand='#ddcdb9',gold='#f8df9c',wood='#a16431',umber='#664126',clay='#b64b27',
  rose='#f9e0d2',rust='#9b4224',violet='#64427c',lilac='#eee5f6',cyan='#d4edec',pine='#104c49',navy='#143c59',deep='#103347',
  moss='#406637',sage='#e6efda',gray='#71808b',mist='#e6ecee',edge='#c9c0b3';
const code='SP1007',refs={
 "17": [
  "Hiến pháp · Điều 84–85 về trình dự án và ngưỡng biểu quyết, Điều 88 về Chủ tịch nước",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/52-vbhn-vpqh.pdf#page=21"
 ],
 "201": [
  "Hiến pháp 52/VBHN-VPQH, Điều 120 · đề nghị, quyết định và thông qua Hiến pháp",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/52-vbhn-vpqh.pdf#page=31"
 ],
 "202": [
  "Nội quy kỳ họp Quốc hội, bản hợp nhất 128/VBHN-VPQH năm 2025 · Điều 20 về biểu quyết tại phiên họp toàn thể",
  "https://thuvienso.quochoi.vn/bitstream/11742/107281/1/07.2025_1315%20%2B%201316_128-VBHN-VPQH-Noi%20quy%20ky%20hop.pdf#page=24"
 ],
 "203": [
  "Luật Tổ chức Quốc hội, bản hợp nhất 48/VBHN-VPQH năm 2025 · Điều 23 về số lượng đại biểu",
  "https://congbao.chinhphu.vn/tai-ve-van-ban-so-48-vbhn-vpqh-44628-55810?format=pdf#page=10"
 ],
 "204": [
  "Luật Hộ tịch 03/2026/QH16 · Điều 28–30, giấy tờ đã cấp, hiệu lực và hồ sơ tiếp nhận trước ngày luật có hiệu lực",
  "https://xaydungchinhsach.chinhphu.vn/toan-van-luat-ho-tich-so-03-2026-qh16-119260527163142286.htm"
 ],
 "205": [
  "Luật Nuôi con nuôi 31/2026/QH16 · Điều 30 và 31, hiệu lực và xử lý hồ sơ chuyển tiếp",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luat31nuoiconnuoi.signed.pdf#page=14"
 ],
 "3": [
  "Luật Văn bản quy phạm pháp luật 32/2026/QH16 · Điều 2–4, 63–68, 81 và 83 từ 01/03/2027",
  "https://xaydungchinhsach.chinhphu.vn/toan-van-luat-van-ban-quy-pham-phap-luat-so-32-2026-qh16-119261204111603001.htm"
 ],
 "24": [
  "BLDS 91/2015 · Điều 611–623 về di sản và thừa kế, Điều 624–648 về di chúc",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2016/01/91_.pdf#page=57"
 ],
 "25": [
  "BLDS 91/2015 · Điều 650–660 về chia theo luật, thanh toán và phân chia di sản",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2016/01/91_.pdf#page=68"
 ],
 "206": [
  "Luật Hôn nhân và gia đình, bản hợp nhất 121/VBHN-VPQH · khoản 1 Điều 43 về tài sản được thừa kế riêng",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/9/121-vbhn-vpqh.pdf#page=14"
 ],
 "109": [
  "Bộ luật Lao động, bản hợp nhất 221/2026/VBHN-LQ-VPQH · Điều 97–101, kỳ hạn trả lương và tạm ứng",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/221-vbhn-vpqh.signed.pdf#page=39"
 ],
 "110": [
  "Bộ luật Lao động, bản hợp nhất 221/2026/VBHN-LQ-VPQH · Điều 107, làm thêm giờ",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/221-vbhn-vpqh.signed.pdf#page=41"
 ],
 "41": [
  "Nghị định 145/2020/NĐ-CP, bản Công báo · Điều 55–57, phân biệt làm đêm với làm thêm ban đêm",
  "https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2020/12/32732/33806-1-20201203-1204145-2020-nd-cp.pdf#page=50"
 ],
 "207": [
  "Nghị định 145/2020/NĐ-CP, bản Công báo · khoản 1 Điều 57, tiền làm thêm ban đêm đối với người hưởng lương theo thời gian",
  "https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2020/12/32732/33806-1-20201203-1204145-2020-nd-cp.pdf#page=53"
 ],
 "208": [
  "BLTTHS 101/2015/QH13, bản hợp nhất tháng 10/2026 · Điều 13, suy đoán vô tội",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/172-vbhn-vpqh.signed.pdf#page=7"
 ],
 "209": [
  "BLTTHS 101/2015/QH13, bản hợp nhất tháng 10/2026 · Điều 60–62, bị can, bị cáo, bị hại",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/172-vbhn-vpqh.signed.pdf#page=32"
 ],
 "210": [
  "BLTTHS 2015, bản hợp nhất năm 2026 · khoản 1 Điều 243, truy tố bằng bản cáo trạng",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/172-vbhn-vpqh.signed.pdf#page=129"
 ],
 "71": [
  "BLTTHS 50/2026/QH16 · Điều 14 và 16 về suy đoán vô tội và trách nhiệm chứng minh",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luat50boluattotunghinhsu.signed.pdf#page=7"
 ],
 "14": [
  "BLTTHS 50/2026/QH16 · Điều 14, 16, 64–66 và 526 về mốc 01/03/2027 cùng ngoại lệ",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luat50boluattotunghinhsu.signed.pdf#page=33"
 ],
 "73": [
  "BLTTHS 50/2026/QH16 · Điều 65–68 về bị cáo, bị hại, nguyên đơn và bị đơn dân sự",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luat50boluattotunghinhsu.signed.pdf#page=34"
 ],
 "211": [
  "BLTTHS 50/2026/QH16 · Điều 260, truy tố bị can",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luat50boluattotunghinhsu.signed.pdf#page=140"
 ],
 "79": [
  "BLTTHS 50/2026/QH16 · Điều 526 về hiệu lực và các ngoại lệ, xem tiếp trang 253",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luat50boluattotunghinhsu.signed.pdf#page=252"
 ],
 "15": [
  "Nghị quyết 60/2026/QH16 · Điều 1 về thủ tục đang tiến hành và hồ sơ trước 01/03/2027",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/nghiquyet60vethihanhbltths.signed.pdf"
 ],
 "80": [
  "Nghị quyết 60/2026/QH16 · Điểm c–h khoản 1 Điều 1 về tài liệu cũ, tạm giam và thủ tục rút gọn, xem tiếp trang 3",
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/nghiquyet60vethihanhbltths.signed.pdf#page=2"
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
// 1.4 · Kiểm ngưỡng từ từng đại biểu, không tính trên số người có mặt.
const files=['Thông qua luật','Quyết định việc sửa Hiến pháp','Thông qua Hiến pháp'];
const scale=n=>60+6*(n-230);
const assembly=c=>498+c.tong,attendees=c=>assembly(c)-30*c.vang;
const required=c=>c.viec?Math.ceil(2*assembly(c)/3):Math.floor(assembly(c)/2)+1;
const dotLoc=(()=>{
 const result=[];
 [15,18,20,23,25,28,30,33,36,38,42,44,47,49,52].forEach((n,r)=>{
  const radius=61+10*r;
  for(let v=0;v<n;v++){
   const a=1.52*(2*v/(n-1)-1);
   result.push([+(239+radius*Math.sin(a)).toFixed(1),+(318-radius*Math.cos(a)).toFixed(1)])
  }
 });
 return result
})();
function hemicycle(t,c,readCount,affirm){
 // Ký hiệu lưu trong 4 đường để thay đổi 500 vị trí mà không tạo 500 vùng bấm.
 const q=['','','',''],N=assembly(c),present=attendees(c);
 for(let j=0;j<N;j++){
  const [x,y]=dotLoc[j],k=j>=present?3:j>=readCount?0:j<affirm?1:2;
  q[k]+='M'+x+' '+y+['h.01','h.01','m-2.7 -2.7h5.4v5.4h-5.4Z','m-2.9 0h5.8'][k]
 }
 let g=q.map((s,j)=>s?path(s,[sand,teal,brick,stone][j],[5.6,7,1.8,2.3][j],j===2?rose:'none'):'').join('');
 if(readCount<present){
  const [x,y]=dotLoc[readCount];g+=dot(x,y,5.4,'none',umber,1.8)
 }
 g+=row(197,275,84,34,4,'#dcc194',wood,1.8)+row(192,271,94,11,3,wood,umber,1.7)+
   range(5,j=>line(205+17*j,287,205+17*j,304,'#b98651',2.1))+
   path('M239 271v-11q2 -5 8 -5',deep,2)+dot(248,255,3.1,deep);
 return g
}
function debate(i,c,t,lab){
 const n=assembly(c),a=attendees(c),yes=c.thuan,min=required(c),apply=!!c.viec;
 const title=['Đưa một dự án ra xem xét','Phải vượt qua một nửa','Đề nghị hay quyết định?','Đúng hai phần ba là đủ?','Thay số người vắng mặt','Công bố và hiệu lực'][i];
 const k=Math.floor(a*map(t,.075,.84)),counted=Math.min(k,yes),passed=yes>=min,gap=Math.max(0,min-yes);
 const leading=map(t,0,.13),trailing=map(t,.84,.985);
 let g=head(title,'Phiên giả định · đếm đại biểu');
 g+=stamp(18,49,182,38,files[0],'viec',0,c.viec===0,navy)+stamp(209,49,332,38,files[1],'viec',1,c.viec===1,navy)+stamp(550,49,272,38,files[2],'viec',2,c.viec===2,navy);
 g+=panel(17,99,444,276)+hemicycle(t,c,k,counted);
 const captions=[
  c.viec===0?['Chính phủ','Trình dự án']:c.viec===1?['Chính phủ','Đề nghị sửa']:['Ủy ban dự thảo','Trình dự thảo'],
  ['Quốc hội','Biểu quyết'],
  c.viec===1?['Quốc hội','Lập ủy ban']:['Chủ tịch nước','Công bố']
 ];
 let flow='';
 for(let j=0;j<3;j++){
  const [agent,act]=captions[j],x=93+146*j,hilite=j===0?i===0||i===2:j===1?i>0&&i<5&&i!==2:i===5;
  const active=j===0||j===1&&leading>0||j===2&&passed&&trailing>0;
  const color=active?(hilite?teal:ink):stone;
  if(hilite)g+=row(x-66,319,132,49,6,active?mint:mist);
  g+=mid(x,338,agent,16,color,720)+mid(x,360,act,16,color,615);
  if(j!==2){
   const u=j===0?leading:trailing,x0=x+60,x1=x+86;
   if(!j||passed&&k===a)flow+=arr(x0,349,x1,349,pine,2.2,7)+(u>0&&u<.99?transfer(x0,349,x1,349,u,teal,4.2):'');
   else flow+=line(x0,349,x1,349,gray,1.8,dash)
  }
 }
 g+=flow+panel(473,99,349,276);
 g+=start(490,133,'Tổng số',17,ink,700)+start(490,181,'Vắng',17,ink,700);
 for(let j=0;j<3;j++)g+=stamp(581+77*j,110,67,35,498+j,'tong',j,j===c.tong,navy,17)+stamp(581+77*j,158,67,35,j*30,'vang',j,j===c.vang,violet,17);
 g+=line(491,205,803,205,sand,1.6);
 g+=start(492,229,'Có mặt',17,ink,700)+end(804,229,a,19,navy,720);
 const detail=['Tán thành','Không tán thành','Chưa đếm'];
 for(let j=0;j<3;j++){
  const x=498,y=261+30*j;
  g+=j===1?row(x-5,y-11,10,10,1,rose,brick,1.8):dot(x,y-6,5.7,j===0?teal:sand);
  g+=start(515,y,detail[j],17,ink,600)+end(804,y,[counted,k-counted,a-k][j],19,[pine,brick,stone][j],710)
 }
 g+=line(490,331,805,331,sand,1.5)+start(491,358,'Vắng mặt',17,stone)+line(630,352,648,352,stone,2.7)+end(804,358,n-a,19,stone,700);
 g+=start(217,401,'Kéo số thuận · '+yes,18,pine,700)+end(635,401,(apply?'Ít nhất 2/3 của ':'Quá nửa của ')+n,18,ink,720);
 g+=line(scale(230),418,scale(350),418,edge,4)+line(scale(230),418,scale(yes),418,pine,4);
 g+=range(25,j=>{
  const x=scale(230+5*j),major=j%2===0;
  return line(x,413,x,major?426:421,major?stone:gray,major?2:1.4)+(major?mid(x,445,230+5*j,15,stone,670):'')
 });
 if(lab){
  g+=path('M'+(scale(min)-7)+' 398h14l-7 10Z',brick,1.3,brick);
  if(i===3||i===4){
   const other=scale(required({...c,viec:apply?0:1}));
   g+=path('M'+other+' 395l7 6 -7 6 -7 -6Z',navy,1.8,page)
  }
 }
 g+=dot(scale(yes),418,8,white,pine,3.2);
 const outcome=k<a?'Đã đọc '+k+' / '+a:passed?'Đạt ngưỡng':'Thiếu '+gap+' phiếu thuận';
 const message=[c.viec===1?'Đề nghị → quyết định':'Trình → biểu quyết',n+' / 2 = '+dec(n/2,1), 'Nhóm đề nghị · từ '+Math.ceil(n/3)+' đại biểu',
   'Hai phần ba · từ '+Math.ceil(2*n/3),'Tổng '+n+' · có mặt '+a,c.viec===0?'Luật · công bố trong 15 ngày':c.viec===1?'Chưa có dự thảo được thông qua':'Mốc công bố do Quốc hội quyết'][i];
 g+=baseline(outcome,message,k<a?ink:passed?teal:brick);
 const notes=[
  'Dãy dưới hội trường minh họa một phần trình tự và chủ thể. Nét đứt sang ô cuối cho biết chưa chuyển tới bước ấy. Cùng một cơ quan có thể làm nhiều việc.',
  'Đặt tổng 500, thử 250 rồi 251 phiếu thuận cho luật. Dù số có mặt thấp hơn, vạch yêu cầu vẫn dùng đủ các đại biểu.',
  '“Nhóm đề nghị” là trường hợp các đại biểu cùng đề nghị sửa Hiến pháp. Đây chưa phải cuộc biểu quyết. Để xem ngưỡng biểu quyết, chọn nút giữa.',
  'Bấm lần lượt hai nút về Hiến pháp. Cùng một ngưỡng có thể dùng cho hai quyết định riêng. Chọn tổng 498 để thử đúng bằng hai phần ba.',
  'Giữ tổng và số thuận. Số không tán thành giảm khi tăng người vắng theo cách dựng bài. Mốc cần vượt vẫn tính trên tổng.',
  'Chọn loại việc ở trên cùng. Khi xem mốc 15 ngày, chỉ áp dụng ở đây cho công bố luật. Với Hiến pháp, phải đọc khoản 5 Điều 120.'
 ][i];
 return {svg:g,look:'**Tổng số · '+n+' đại biểu.** '+notes+(lab?' Tam giác là số thuận tối thiểu của việc đang chọn.'+(i===3||i===4?' Hình thoi cho ngưỡng còn lại.':''):'')+' Hình chỉ sắp lại số phiếu theo nhóm để đếm.'}
}
define(1,4,[17,201,202,203],{
 label:'Năm trăm đại biểu, bao nhiêu phiếu là đủ?',
 goal:'Giữ nguyên số người tán thành, thay việc được đưa ra biểu quyết. Thử tiếp khi một số đại biểu vắng mặt và tìm ngưỡng bằng số nguyên thay vì làm tròn tỷ lệ.',
 source:'Điều 84, 85, 88 và 120 Hiến pháp, bản hợp nhất 52/VBHN-VPQH. So Điều 20 Nội quy kỳ họp Quốc hội, bản hợp nhất 128/VBHN-VPQH năm 2025, cùng Điều 23 Luật Tổ chức Quốc hội về giới hạn số đại biểu. Các phiên và số liệu ở đây đều giả định cho việc học.',
 limit:'Giả sử phiên hợp lệ, mỗi đại biểu có mặt trực tiếp biểu quyết tán thành hoặc không tán thành. Trong thực tế còn có quyền không biểu quyết. Các dấu được sắp theo nhóm để đếm, không mô phỏng chỗ ngồi hay hành vi của đại biểu thật. Ba ô dưới hình chỉ chọn một vài chủ thể và khâu có liên quan. Không mô tả trọn quy trình làm luật hoặc sửa Hiến pháp.',
 controls:[['viec','Vấn đề Quốc hội biểu quyết',files,0],['tong','Tổng số đại biểu',['498 đại biểu','499 đại biểu','500 đại biểu'],2],['vang','Số người vắng mặt',['Không ai vắng','30 người','60 người'],1],['thuan','Số phiếu tán thành',230,350,1,250,'phiếu']],
 steps:[
 step('Ai trình và ai quyết?','Chọn **Thông qua luật**. Trong ví dụ, Chính phủ đưa một dự án luật ra trước Quốc hội. Hãy nhìn đường đi của tờ trình, đọc đúng động từ ở từng vị trí. Khi chưa đủ phiếu, việc biểu quyết vẫn diễn ra nhưng chưa chuyển sang công bố.','Đặt ba ô ngang. Viết trong mỗi ô tên chủ thể và động từ, nối hai ô cuối bằng đường có điều kiện. Đổi chủ thể ở ô đầu sang đại biểu Quốc hội rồi tra Điều 84.',quiz('Chính phủ trình dự án luật. Quốc hội biểu quyết và đủ ngưỡng. Cặp chủ thể với công việc nào chính xác?','Chủ tịch nước công bố luật','Chính phủ tự thông qua luật','Quốc hội ký lệnh công bố luật','Điều 84 cho phép Chính phủ trình dự án. Quyền biểu quyết thông qua thuộc Quốc hội, còn khoản 1 Điều 88 giao Chủ tịch nước công bố luật.','Tư cách trình dự án không trao thẩm quyền thông qua luật.','Quốc hội đã biểu quyết. Hãy kiểm lại động từ công bố tại Điều 88.')),
 step('Con số đầu tiên quá nửa','Bấm **Tổng số 500**, để 30 người vắng, chọn biểu quyết thông qua luật. Dừng cuối pha ở 250 người thuận. Tỷ lệ trên số người dự đã lớn hơn một nửa. Bây giờ thay mẫu số bằng tổng số đại biểu theo khoản 1 Điều 85.','Vẽ hai cột cho 470 người dự và 500 người thuộc tổng số. Đặt cùng vạch 250 lên hai cột. Ghi mốc đầu tiên thỏa chữ “quá” ở cột thích hợp.',adjust('Đặt tổng 500, vắng 30 và biểu quyết thông qua luật. Chọn số thuận nhỏ nhất đủ ngưỡng.','thuan',251,'Một nửa tổng số 500 là 250. Số nguyên đầu tiên lớn hơn mốc đó là 251. Không lấy 470 chia hai.','Chia tổng số đại biểu cho hai. Nếu kết quả là số nguyên, phải đi thêm một phiếu.',{viec:0,tong:2,vang:1})),
 step('Trước khi Quốc hội biểu quyết','Nhóm đại biểu muốn đề nghị sửa Hiến pháp. Họ là một trong các chủ thể có thể đề nghị. Khoản 1 Điều 120 yêu cầu ít nhất một phần ba tổng số đại biểu khi dùng chính con đường đề nghị này. Thử đổi tổng 498, 499 và 500.','Dựng đường thứ nhất cho nhóm cùng đề nghị. Tách một đường khác cho Quốc hội quyết định việc sửa. Ghi mẫu số và phân số trên từng đường.',(_,c)=>{
  const n=assembly(c),limit=Math.ceil(n/3);
  return calc('Tổng số là '+n+'. Riêng con đường một nhóm đại biểu cùng đề nghị sửa Hiến pháp, cần tối thiểu bao nhiêu đại biểu?',limit,'đại biểu','Tìm số nguyên nhỏ nhất mà ba lần số đó đạt '+n+'. Có '+limit+' đại biểu đề nghị thì ba lần bằng '+limit*3+'. Số phiếu biểu quyết để quyết định việc sửa được tính riêng.','Giữ tổng số đại biểu làm mẫu. Điều kiện một phần ba áp dụng ở bước đề nghị.')
 }),
 step('Hai lần dùng ngưỡng hai phần ba','Chọn **Quyết định việc sửa Hiến pháp**, sau đó chọn **Thông qua Hiến pháp**. Ở giữa hai bước còn có việc lập Ủy ban dự thảo, soạn thảo và lấy ý kiến Nhân dân. Hai dòng cùng ngưỡng số không biến thành cùng một việc.','Vẽ hai nút quyết định cách nhau một khoảng. Trong khoảng đó ghi công việc của Ủy ban dự thảo. Chia 498 thành ba phần đều rồi khoanh hai phần.',adjust('Chọn đúng bước quyết định việc sửa Hiến pháp, tổng 498 đại biểu. Đặt mức tán thành vừa đủ.','thuan',332,'Hai lần 498 chia ba bằng 332. Chữ “ít nhất” cho phép bằng đúng mốc. Lần biểu quyết thông qua Hiến pháp sau đó cũng cần ít nhất hai phần ba nhưng là một bước khác.','Kiểm nút giữa, tổng 498 và phép so lớn hơn hoặc bằng.',{viec:1,tong:0})),
 step('Nhìn ngược từ khoảng thiếu','Chọn một việc và kéo số thuận tùy ý. Giữ số thuận, thay số đại biểu vắng rồi theo dõi ngưỡng. Nếu có người hiện không tán thành chuyển sang tán thành, cần bao nhiêu người để vừa đủ hoặc đã đủ ngay?','Kẻ thước từ 230 đến 350. Chấm mức đang có và số tối thiểu. Chỉ tính khoảng thiếu khi điểm đầu ở bên trái điểm sau.',(_,c)=>{
  const n=assembly(c),r=required(c),need=Math.max(0,r-c.thuan);
  return calc('Với việc “'+files[c.viec]+'”, tổng '+n+' đại biểu và '+c.thuan+' người tán thành, cần ít nhất bao nhiêu người dự đổi từ không tán thành sang tán thành để đủ?',need,'người',(c.viec?'Dùng ít nhất hai phần ba':'Dùng quá nửa')+' của '+n+' nên cần ít nhất '+r+' phiếu thuận. '+(need?'Lấy '+r+' trừ '+c.thuan+' được '+need+'.':'Đã đạt ngưỡng, số cần đổi là 0.'),'Tìm số nguyên đầu tiên đạt ngưỡng của đúng loại việc. Không ghi số âm khi số thuận đã vượt ngưỡng.')
 }),
 step('Việc sau khi thông qua','Tăng số thuận đến 350 rồi thử cả ba loại việc. Với luật, khoản 2 Điều 85 quy định thời hạn công bố chậm nhất 15 ngày kể từ ngày được thông qua. Đó là thời hạn công bố, không tự cho biết ngày luật bắt đầu áp dụng.','Ghi ba ô ngày thông qua, ngày công bố, ngày có hiệu lực. Đặt dấu hỏi ở ô chưa có dữ kiện. Vẽ thêm một dòng cho Hiến pháp để tránh sao chép kết luận từ dòng luật.',quiz('Văn bản được Quốc hội thông qua là Hiến pháp. Theo khoản 5 Điều 120, ai quyết định thời hạn công bố và thời điểm có hiệu lực?','Quốc hội','Chủ tịch nước','Ủy ban dự thảo Hiến pháp','Quốc hội quyết định hai mốc. Chủ tịch nước có nhiệm vụ công bố Hiến pháp theo Điều 88. Thực hiện việc công bố và quyết định thời hạn là hai thẩm quyền cần phân biệt.','Đọc lại câu hỏi về người quyết định thời hạn, sau đó đối chiếu động từ công bố.','Ủy ban dự thảo phụ trách soạn thảo, tổ chức lấy ý kiến và trình dự thảo theo khoản 3.'))
 ],
 sketch:{phase:3,values:{viec:1,tong:2,vang:1,thuan:300},connect:false,prompt:'Giữ tổng 500. Dóng từ các mốc vào tâm thước số thuận, đọc cả khoảng giữa các vạch cách nhau 5 phiếu.',pins:[['Ngưỡng thông qua luật',scale(251),418,12],['Số thuận đang đặt',scale(300),418,12],['Ngưỡng quyết định việc sửa Hiến pháp',scale(334),418,12]],answer:'Ba vị trí lần lượt là 251, 300, 334. Cùng 300 người tán thành thì đủ ngưỡng thông qua luật, còn thiếu 34 để quyết định việc sửa Hiến pháp.'},
 scene:debate,preview:[3,{viec:1,tong:2,vang:1,thuan:300},1],...slide('thuan',230,350,scale(230),scale(350),418,20)
});
}

{
// 2.4 · Ngày nộp và ngày tiếp nhận tách biệt. “?” là chưa rõ chứ không phải sai.
const topic=['Đăng ký hộ tịch','Nuôi con nuôi','Dự án luật'];
const dates=['22/02','23/02','24/02','25/02','26/02','01/03','02/03','03/03','04/03'];
const ticks=j=>76+86*j;
const testFile=c=>{
 const first=c.mo?c.ngay<5?1:0:null,second=c.du?1:null;
 // Không loại bằng chứng chỉ vì giấy tờ khác bị thiếu.
 return {first,second,key:first===0?0:first&&second?1:2}
};
const rules=[
 ['03/2026/QH16','Điều 29–30','Ngày tiếp nhận','Còn phải xử lý','Khi qua mốc, hồ sơ tiếp nhận trước đó vẫn chưa giải quyết xong.','Ngày gửi hồ sơ','pháp luật về hộ tịch tại thời điểm tiếp nhận'],
 ['31/2026/QH16','Điều 30–31','Ngày tiếp nhận','Còn phải xử lý','Khi qua mốc, hồ sơ tiếp nhận trước đó vẫn chưa giải quyết xong.','Ngày gửi hồ sơ','pháp luật về nuôi con nuôi tại thời điểm tiếp nhận'],
 ['32/2026/QH16','Điều 81, 83','Ngày thẩm định','Đúng chương trình','Dự án thuộc Chương trình lập pháp năm 2027.','Soạn xong','Luật 64/2025/QH15 đã sửa đổi theo Luật 87/2025/QH15']
];
const bars=['Không thuộc nhánh này','Đủ hai điều kiện','Còn thiếu dữ kiện'];
const lookup=[navy,teal,umber],wash=[sky,mint,'#f9e4b7'];
function folder(i,c,t,lab){
 const [law,art,event,other,extra,early,legacy]=rules[c.loai],draft=c.loai===2,{first,second,key}=testFile(c);
 const select=ticks(c.ngay),when=dates[c.ngay],col=lookup[key],attest=c.mo?when:'Chưa rõ';
 const h=map(t,.025,.28),u=map(t,.24,.55),w=map(t,.55,.8),v=map(t,.79,.97);
 const tab=['Hai ngày trên một hồ sơ','Ngày đầu tháng Ba ở phía nào?','Một trang theo dõi bị mất','Chỉ một điều kiện đã loại được?','Đổi loại việc, đổi mốc cần tìm','Từ kết luận suy ngược hồ sơ'][i];
 let g=head(tab,art+' · '+law);
 g+=range(3,j=>stamp(19+271*j,49,260,37,topic[j],'loai',j,c.loai===j,navy));
 // Vỏ bìa và ba dòng trên bản lưu.
 g+=path('M26 135Q26 127 34 127H77L92 108H198L212 127H256Q265 127 265 135V344H26Z',wood,1.8,'#deb478');
 g+=rotate(154,226,-4,row(46,123,209,203,5,'#eee8d3',umber,1.2));
 let list=row(39,113,211,211,4,white,wood,1.5)+start(53,138,'Bản lưu · năm 2027',17,ink,710)+line(53,149,234,149,sand,1.5);
 list+=start(53,175,early,16,stone,630)+end(236,175,'19/02',16,stone,670);
 if(i===0&&lab)list+=line(52,181,235,181,gray,1.5,dash);
 list+=start(53,209,event,17,ink,665);
 list+=row(52,218,183,37,6,c.mo?sky:bone);
 list+=mid(143,243,attest,19,c.mo?navy:stone,710);
 list+=start(53,281,'Trang đối chiếu',16,ink,640)+start(53,305,c.du?'Có tài liệu':'Chưa thấy trang',16,c.du?teal:umber,710);
 g+=atXY(0,11*(1-h),list);
 g+=path('M20 321H267L261 352Q260 358 251 358H37Q28 358 27 352Z',wood,1.6,'#efc783')+mid(144,346,'Dữ kiện đang có',17,umber,695);
 // Mỗi ô kiểm tra là nút thay đổi phần chứng cứ đang mở.
 const labels=[[event,'trước 01/03?',first,'mo'],[draft?other:'Nếu nhận trước mốc,',draft?'lập pháp 2027?':'còn dở lúc qua mốc?',second,'du']];
 const centers=[418,687];
 for(let j=0;j<2;j++){
  const x=centers[j],a=j?w:u,[s1,s2,value,field]=labels[j],on=!!c[field];
  const tone=value===null?umber:value?teal:navy,shade=value===null?gold:value?mint:sky;
  const focus=j===0?[0,1,3,4].includes(i):[2,4,5].includes(i);
  let plate=panel(x-114,105,228,127,white,focus&&lab?tone:edge)+mid(x,131,s1,17,ink,700)+mid(x,154,s2,17,ink,700);
  const skip=!draft&&j===1&&first===0;
  const state=skip?'Không cần xét':value===null?'Chưa rõ':value?'Có':'Không';
  plate+=row(x-98,167,196,51,8,skip?bone:shade);
  const X=x-68;
  plate+=path('M'+X+' 174l18 18 -18 18 -18 -18Z',tone,1.6,page);
  if(a>0)plate+=fade(mid(X,199,skip?'–':value===null?'?':value?'✓':'×',20,skip?stone:tone,750)+mid(x+19,199,state,skip?17:19,skip?stone:tone,745),a);
  g+=click(field,1-c[field],plate);
  g+=stamp(x-114,242,228,37,on?j?'Cất trang đối chiếu':'Che ngày cần tra':j?'Mở trang đối chiếu':'Hiện ngày cần tra',field,1-c[field],!on,j?violet:teal,17)
 }
 const slip=(x,y,a,b,shade)=>a>0&&a<1?atXY(x+b*a,y,row(-8,-10,16,20,2,white,shade,1.5)+line(-4,-5,4,-5,shade,1.6)+line(-4,0,4,0,shade,1.6)+line(-4,5,1,5,shade,1.6)):'';
 g+=arr(267,192,299,192,gray,2.4,8)+slip(267,192,u,32,navy);
 g+=arr(535,192,568,192,gray,2.4,8)+slip(535,192,w,33,violet);
 const main=key===1?draft?'Theo quy trình luật cũ':'Dùng quy định khi tiếp nhận':key===0?'Ngày không ở trước mốc':'Cần tìm thêm chứng cứ';
 let plate=panel(294,292,517,67,t>.79?wash[key]:bone,t>.79?col:edge);
 if(v>0){
  plate+=fade(disk(324,325,18,['×','✓','?'][key],col,20)+start(355,320,bars[key],18,col,730)+start(355,346,main,17,ink,655),v)
 }else plate+=start(316,333,'Đang so từng điều kiện…',18,stone,650);
 g+=plate;
 const lineY=414;
 g+=start(25,390,c.mo?'Kéo mốc cần tra':'Ngày bị che · thử giả thuyết',17,c.mo?ink:umber,690);
 g+=end(814,390,'01/03/2027 · hiệu lực',17,navy,720);
 g+=line(ticks(0),lineY,ticks(8),lineY,edge,5)+line(ticks(0),lineY,ticks(5)-11,lineY,teal,5);
 g+=line(ticks(5),384,ticks(5),446,navy,2,dash);
 for(let j=0;j<9;j++){
  const x=ticks(j);
  g+=dot(x,lineY,6,j<5?mint:sky,j<5?teal:navy,1.7);
  if(j===5)g+=row(x-36,429,72,23,4,navy);
  g+=mid(x,446,dates[j],16,j===5?white:ink,j===c.ngay||j===5?740:630)
 }
 g+=dot(select,lineY,11,c.mo?teal:page,c.mo?pine:umber,2.1,c.mo?'':dash)+dot(select,lineY,3.4,c.mo?white:umber);
 if(lab)g+=guide(select,400,8,c.mo?brick:umber);
 const side=i===0?early+' · 19/02':i===4?topic[c.loai]:c.du?'Có trang đối chiếu':'Thiếu trang đối chiếu';
 g+=baseline(event+' · '+attest,side,c.mo?navy:umber);
 const result=key===1?'Nhánh chuyển tiếp đang xét dẫn về '+legacy+'.':key===0?'Mốc không ở trước 01/03 nên không thể dùng riêng nhánh chuyển tiếp này, dù trang đối chiếu có nêu gì.':'Giữ kết luận mở. Đừng tự điền một ngày chưa thấy hay xem mất giấy là điều kiện không thỏa.';
 const support=c.du?draft?extra:first===0?'Trang đối chiếu sẵn có. Hồ sơ nhận từ 01/03 trở đi không cần xét còn dở qua mốc.':first===null?'Nếu được nhận trước 01/03, hồ sơ này còn dở qua mốc.':extra:draft?'Chưa biết có thuộc Chương trình lập pháp năm 2027.':'Chưa xác định tình trạng xử lý của hồ sơ cũ khi qua mốc.';
 return {svg:g,look:'**'+topic[c.loai]+'.** '+support+' '+(v>.9?result:'Thử dự đoán kết luận trước khi hai ô trả lời hiện đủ.')+(c.mo?'':' Dấu tròn nét đứt chỉ ngày giả định, chưa được dùng để kết luận.')}
}
define(2,4,[204,205,3],{
 label:'Một bìa hồ sơ, hai ngày và một trang bị thiếu',
 goal:'Chuyển giữa ba loại hồ sơ cùng đi qua ngày 01/03/2027. Tự tìm ghi chép nào làm đổi kết luận, thử che một trang rồi giải thích khi nào vẫn đủ để loại một nhánh.',
 source:'Đối chiếu Điều 29–30 Luật Hộ tịch 03/2026/QH16, Điều 30–31 Luật Nuôi con nuôi 31/2026/QH16, Điều 81 và khoản 1 Điều 83 Luật Văn bản quy phạm pháp luật 32/2026/QH16. Bài chỉ xét hồ sơ đăng ký hộ tịch, hồ sơ giải quyết nuôi con nuôi và dự án luật. Các ngày, chứng từ đều giả định.',
 limit:'Thước ghi chín ngày quan sát rời nhau, bỏ 27 và 28/02. Khoảng cách trên hình không dùng để tính thời hạn. Các lựa chọn là trường hợp độc lập. Giả định hồ sơ nhận trước 01/03 vẫn chưa xong khi qua mốc và dự án thuộc chương trình 2027 nếu có trang xác nhận. Nếu cất tài liệu, người đọc chỉ biết những gì còn trên hình. Chỉ kiểm điều khoản chuyển tiếp nêu rõ, không quyết định kết quả một hồ sơ cụ thể.',
 controls:[['loai','Hồ sơ đang đọc',topic,0],['ngay','Vị trí ngày trên thước, từ 0 đến 8',0,8,1,4,''],['mo','Mốc cần kiểm',['Bị che','Có ngày trên tài liệu'],1],['du','Tình trạng hồ sơ hoặc chương trình lập pháp',['Thiếu trang xác nhận','Có trang xác nhận'],1]],
 steps:[
 step('Tìm ngày có giá trị cho câu hỏi','Chọn **Đăng ký hộ tịch**. Bản lưu ghi ngày gửi 19/02/2027 và một ngày tiếp nhận. Thử kéo ngày tiếp nhận qua vạch 01/03. Ngày gửi cố định, nhưng câu trả lời về chuyển tiếp có thể đổi.','Chép hai mốc vào hai dòng. Nối đường từ chữ “tiếp nhận” trong Điều 30 về đúng dòng. Khoanh điều kiện thứ hai cần đọc ở trang khác.',quiz('Một hồ sơ đăng ký hộ tịch gửi ngày 19/02/2027, xác nhận tiếp nhận ngày 02/03/2027. Điều kiện về ngày trong Điều 30 có thỏa không?','Không, ngày tiếp nhận đã sau mốc','Có, ngày người dân gửi là trước mốc','Chưa biết vì thiếu ngày hẹn trả kết quả','Điều khoản xét thời điểm được tiếp nhận trước 01/03. Ngày tiếp nhận 02/03 đã loại điều kiện này. Không thể dùng ngày gửi để thay thế.','Ngày gửi và ngày tiếp nhận được đặt ở hai dòng khác nhau.','Ngày hẹn trả không làm thay đổi thời điểm được tiếp nhận.')),
 step('Thử trường hợp bằng mốc','Mở cả hai tài liệu, chọn **Nuôi con nuôi**. So ngày 26/02 với 01/03. Hai điều luật liền nhau làm hai việc. Điều 30 xác lập hiệu lực, Điều 31 cho biết hồ sơ nào được giải quyết tiếp theo pháp luật ở thời điểm tiếp nhận.','Kẻ trục có vòng rỗng tại cuối phần “trước ngày”. Đặt 01/03 về phía còn lại. Ghi thêm điều kiện hồ sơ vẫn chưa giải quyết xong.',adjust('Chọn hồ sơ nuôi con nuôi, mở đủ hai tài liệu. Kéo tới ngày đầu tiên trên thước mà điều kiện tiếp nhận trước mốc không còn đúng.','ngay',5,'Mốc là 01/03/2027, nấc có chỉ số 5. Tiếp nhận ngay ngày ấy không phải tiếp nhận trước ngày ấy.','Đặt vòng tròn lên đúng cột hiệu lực. Đừng chọn ngày kế tiếp.',{loai:1,mo:1,du:1})),
 step('Khi mất một tài liệu','Chọn nuôi con nuôi, ngày tiếp nhận 25/02. Bấm cất trang đối chiếu. Có ngày tiếp nhận sớm nhưng chưa rõ tình trạng giải quyết khi qua mốc. Mở lại trang để xem điều kiện còn thiếu.','Vẽ ô A và B cho hai yêu cầu đồng thời. Giữ A đúng, cho B lần lượt là chưa biết và đúng. Ghi kết luận dưới mỗi hàng.',quiz('Hồ sơ nuôi con nuôi được tiếp nhận ngày 25/02/2027. Mất ghi chép về tình trạng giải quyết khi qua mốc. Nhận xét nào xác đáng?','Cần xác minh hồ sơ còn dở khi qua mốc','Có ngày trước mốc nên đã đủ điều kiện','Mất trang cho thấy hồ sơ đã giải quyết xong','Điều 31 cần cả việc tiếp nhận trước mốc và chưa giải quyết xong. Thiếu dữ liệu cho điều kiện thứ hai làm kết luận còn bỏ ngỏ.','Ngày sớm chỉ trả lời một trong hai điều kiện.','Giấy tờ bị thất lạc không xác nhận một sự việc đã kết thúc.')),
 step('Một điều sai có thể đã đủ','Giữ trang đối chiếu đang thiếu. Hiện rõ ngày trên thước. Lần lượt thử từng nấc. Nếu chỉ cần loại trường hợp được tiếp tục theo điều khoản đã chọn, điều kiện về ngày không thỏa có thể đủ để dừng.','Vẽ hai cột cho các mốc quan sát trước ngày 01/03 và từ ngày đó trở đi. Không tự thêm những ngày thước đã bỏ qua.',calc('Trong chín ngày trên thước, có bao nhiêu ngày tiếp nhận tự chúng đã loại nhánh “tiếp nhận trước ngày 01/03/2027”?',4,'ngày quan sát','Các ngày 01, 02, 03 và 04 tháng Ba đều không ở trước mốc. Ngày 01 cũng nằm trong số phải đếm. Đây là đếm dữ kiện trên thước, không phải tính thời hạn luật định.','Đếm từ cột 01/03 đến hết các cột có sẵn.')),
 step('Hồ sơ thứ ba dùng một động từ khác','Chọn **Dự án luật**. Lúc này ngày 19/02 là ngày soạn xong. Theo khoản 1 Điều 83 Luật 32/2026/QH16, cần xem dự án có thuộc Chương trình lập pháp năm 2027 và đã được thẩm định trước mốc hay chưa.','Gạch chữ “tiếp nhận” trên bản nháp, thay bằng “thẩm định”. Tìm trang chứng minh chương trình lập pháp. Tách ngày hoàn thành dự thảo ra ngoài hai ô.',adjust('Chọn dự án luật có đủ hai tài liệu. Đặt ngày thẩm định muộn nhất trong các nấc đang cho để còn thuộc nhánh chuyển tiếp khoản 1 Điều 83.','ngay',4,'Trong các ngày được đưa lên thước, 26/02 là mốc cuối phía trước. Không rút ra rằng 26/02 là ngày cuối tháng hoặc hạn chót thẩm định ngoài ví dụ.','Dùng riêng chín ngày đã vẽ. Kiểm đúng loại hồ sơ và hai trang được mở.',{loai:2,mo:1,du:1})),
 step('Tìm số khả năng còn để ngỏ','Giữ dự án luật và trang xác nhận chương trình rồi che ngày thẩm định. Chấm nét đứt cho phép thử từng ngày, chưa phải dữ kiện của dự án. Cần tìm lại ngày thật thay vì đoán theo ngày soạn xong.','Lập bảng chín dòng. Đặt lần lượt mỗi ngày làm giả thuyết, đánh dấu các dòng dẫn về quy trình cũ. Ghi điều còn thiếu để chọn một dòng cho hồ sơ thật.',calc('Đã xác nhận dự án thuộc Chương trình lập pháp năm 2027. Trong chín khả năng về ngày thẩm định, có bao nhiêu khả năng thỏa điều kiện chuyển tiếp ở khoản 1 Điều 83?',5,'khả năng','Năm ngày từ 22 đến 26/02 trên thước đều trước mốc. Bốn ngày còn lại không thỏa. Số khả năng không phải xác suất và chưa xác nhận ngày thẩm định thực tế.','Giữ nguyên bằng chứng về chương trình. Đếm các nấc thước nằm hẳn trước 01/03.'))
 ],
 sketch:{phase:1,values:{loai:1,ngay:4,mo:1,du:1},connect:false,prompt:'Tìm tâm ba mốc ngày trên thước quan sát. Không đo bằng độ dài giữa hai cột.',pins:[['Ngày sớm nhất đang xét',ticks(0),414,16],['Ngày quan sát muộn nhất còn trước hiệu lực',ticks(4),414,16],['Ngày có hiệu lực',ticks(5),414,16]],answer:'Các ngày là 22/02, 26/02 và 01/03/2027. Hai ngày cuối tháng Hai không có trên thước nên không suy thời hạn từ khoảng cách hai điểm.'},
 scene:folder,preview:[2,{loai:1,du:0},1],...slide('ngay',0,8,ticks(0),ticks(8),414,19)
});
}

{
// 3.8 · Ba thế hệ. Không cộng lần thứ hai một suất dùng để tính tiếp.
const order=['C vẫn sống','C mất trước A','C mất cùng lúc A','C mất sau A'];
const inherX=v=>78+.63*(v-720);
const data=c=>{
 const balance=c.tai-120*c.no,unit=balance/2,count=c.so+1,late=c.moc===3,rep=c.moc===1||c.moc===2;
 const split=!c.moc?0:unit/(count+Number(late));
 return {balance,unit,count,late,rep,split,spouse:late?split:0}
};
const member=(x,y,w,capLine,value,shade,fill,shadow,focus)=>{
 let g=row(x-w/2,y-27,w,54,9,fill,shade,focus?2.6:1.4,shadow?dash:'');
 if(focus)g+=row(x-w/2+5,y-21,4,42,2,shade);
 return g+mid(x,y-5,capLine,16,shade,700)+mid(x,y+18,value,19,ink,720)
};
function familyFrame(i,c,t,lab){
 const {balance,unit,count,spouse,late,rep,split}=data(c);
 const title=['Khoanh phần đem chia','Có bao nhiêu suất gốc?','Vì sao cháu có thể nhận?','Vợ của C nhận từ ai?','Đi ngược từ phần của một cháu','Thử kiểm lại bằng phép cộng'][i];
 const read=map(t,.01,.26),a=map(t,.25,.54),b=map(t,.54,.87),done=map(t,.87,.96);
 const first=a>=.999,second=b>=.999;
 const finalB=first?unit:'…',child=c.moc?second?split:'…':0;
 const xChild=k=>564+(k-(count-1)*.5)*164;
 let g=head(title,'Đơn vị · triệu đồng');
 g+=range(4,j=>stamp(20+201*j,49,193,38,order[j],'moc',j,j===c.moc,navy,17));
 // Sổ đã loại phần tài sản của người khác.
 g+=panel(17,103,273,274,'#fcf1da','#d5bd99');
 g+=start(32,130,'Sổ di sản của A',18,umber,730);
 g+=start(32,159,'Trước thanh toán',16,ink,650)+end(272,159,c.tai,18,ink,710);
 g+=start(32,186,'Trừ nghĩa vụ',16,ink,660)+end(272,186,'− '+120*c.no,18,rust,730);
 g+=row(33,197,238,12,3,bone)+row(33,197,238*(1-120*c.no/c.tai*read),12,3,teal);
 if(c.no)g+=row(271-238*120*c.no/c.tai*read,197,238*120*c.no/c.tai*read,12,3,brick);
 g+=start(32,234,'Còn để chia',17,pine,700)+end(272,234,read>=.999?balance:'…',22,pine,740);
 g+=start(32,269,'Trừ',17,ink,670)+start(29,322,'Con C',16,ink,670);
 g+=range(3,j=>stamp(85+j*64,245,58,37,j*120,'no',j,c.no===j,rust,16)+stamp(85+j*64,298,58,37,j+1,'so',j,c.so===j,violet,17));
 g+=mid(152,361,'A có hai con là B và C',16,umber,680);
 g+=panel(302,103,520,274);
 // Nhánh B và C cùng độ rộng. Đường đứt là mốc tính, không phải khoản trả cho C.
 const hcolor=rep?wood:teal;
 g+=poly([[508,166],[508,179],[388,179],[388,192]],teal,2.3);
 g+=poly([[508,179],[568,179],[568,192]],hcolor,2.3,rep?dash:'');
 if(first&&rep)g+=dot(568,180,4,wood);
 g+=line(647,218,678,218,late?violet:gray,2.2,late?'':dash);
 if(late)g+=arr(648,218,677,218,violet,2.2,9);
 g+=line(568,245,568,264,rep?teal:late?violet:edge,2.4,c.moc?'':dash);
 for(let j=0;j<count;j++){
  const x=xChild(j),col=rep?teal:late?violet:edge;
  g+=poly([[568,264],[x,264],[x,280]],col,2.4,c.moc?'':dash);
  if(c.moc)g+=arr(x,266,x,281,col,2.3,7)
 }
 // Các chấm màu chạy theo đường chia. Số tiền chỉ hiện khi tới đúng ô.
 if(a>0&&a<1){
  for(const x of [388,568]){
   const px=mix(508,x,cap((a-.18)/.58)),py=166+13*(cap(a/.18)+cap((a-.76)/.24));
   g+=dot(px,py,5,x===388?teal:hcolor,white,1.5)
  }
 }
 if(c.moc&&b>0&&b<1){
  for(let k=0;k<count;k++){
   const x=xChild(k),u=cap((b-.18)/.60),v=cap(b/.18),s=cap((b-.78)/.22);
   g+=dot(mix(568,x,u),245+19*v+16*s,5,rep?teal:violet,white,1.4)
  }
  if(late)g+=transfer(647,218,678,218,b,violet,5)
 }
 g+=member(508,138,197,'A · còn để chia',read>=.999?balance:'…',pine,mint,false,i===0);
 g+=member(388,218,139,'B · con A',finalB,teal,mint,false,i===1||i===5);
 const titleC=rep?'Nếu C còn sống':late?'C · lần đầu':'C · con A';
 g+=member(568,218,157,titleC,first?unit:'…',rep?umber:late?violet:navy,rep?bone:late?lilac:sky,!!c.moc,i===1);
 g+=member(746,218,129,'V · vợ C',late?second?spouse:'…':0,late?violet:stone,late?lilac:mist,false,i===3);
 if(lab){
  const names=rep?['Thế vị','Từ A đến cháu']:late?['Lần thứ hai','Từ C đến V và con']:['C còn sống','Hai con A hưởng'];
  g+=mid(712,132,names[0],18,rep?pine:late?violet:navy,730)+mid(712,157,names[1],16,stone,630)
 }
 for(let k=0;k<count;k++){
  const x=xChild(k);
  g+=member(x,309,143,'C'+(k+1)+' · con C',child,c.moc?late?violet:teal:stone,c.moc?late?lilac:mint:mist,false,i===2||i===4)
 }
 const scene=c.moc===0?'A mất · C còn sống':c.moc===1?'C mất trước → A mất':c.moc===2?'A và C mất cùng thời điểm':'A mất trước → C mất sau';
 g+=start(319,363,scene,16,ink,690);
 const proof=!c.moc?'B + C':late?'B + V + '+count+' con C':'B + '+count+' con C';
 g+=end(805,363,lab?proof:'Có '+count+' con của C',16,stone,650);
 // Tài sản đầu vào có 10 nấc.
 g+=start(23,399,'Kéo tài sản trước thanh toán',17,ink,680)+end(817,399,'Suất gốc · '+unit+' triệu',17,pine,710);
 g+=line(inherX(720),419,inherX(1800),419,edge,4)+line(inherX(720),419,inherX(c.tai),419,teal,4);
 for(let j=0;j<10;j++){
  const n=720+120*j,x=inherX(n),highlight=n===c.tai;
  g+=dot(x,419,highlight?9:5,highlight?teal:page,teal,1.8)+mid(x,447,n,16,highlight?pine:stone,highlight?740:600)
 }
 const sum=unit+(c.moc?split*count+spouse:unit);
 const left=['Khối ban đầu trừ phần phải trả','Mỗi suất bằng một nửa',rep?'Cháu hưởng thế vị':'Không có thế vị trong ví dụ',late?'V hưởng ở lần thứ hai':'V không nhận từ A',
  !c.moc?'Cháu chưa hưởng từ A':late?'Chia suất cho V và các con C':'Chia suất cho các con C','Đếm mỗi phần đúng một lần'][i];
 const accounting=done>=.999?unit+' + '+(c.moc?late?spouse+' + '+count+' × '+split:count+' × '+split:unit)+' = '+sum:'Đang xác định phần hưởng';
 g+=baseline(left,accounting,rep?pine:late?violet:navy);
 const detail=!c.moc?'C nhận phần của mình. Khi C còn sống, các con của C không hưởng thế vị.':rep?'Con C cùng hưởng thế vị. Ô viền đứt cho biết suất C sẽ có nếu còn sống, không cộng ô này vào kết quả.':'C sống khi A mất nên có quyền hưởng. Ô viền đứt ở C là giá trị đưa sang lần chia kế tiếp. V và các con của C hưởng ở lần ấy.';
 const reason=['Đổi khoản nghĩa vụ trong sổ. Trừ một lần trước khi chia.','B và nhánh của C chiếm hai suất bằng nhau.','Đổi số con của C, so phần mỗi cháu với tổng nhánh.','Chỉ lần mở thừa kế của C mới có V trong hàng thứ nhất.','Thử tìm hai hoàn cảnh cho cùng một phần của C1.','Dùng hàng dưới cùng để so tổng. Cột nghĩa vụ đã trừ trong sổ.'][i];
 return {svg:g,look:'**'+scene+'.** '+detail+' '+reason}
}
define(3,8,[24,25,206],{
 label:'Một gia đình, bốn thời điểm và hai lần mở thừa kế',
 goal:'Theo khoản tiền còn để chia của bà A qua ba thế hệ. Đổi riêng thời điểm người con C mất, xem khi nào các cháu thế vị, khi nào phải lập một sổ di sản khác và vì sao vợ C có thể nhận phần ở lần thứ hai.',
 source:'Đối chiếu Điều 611–615, 619, 650–652 và 658 BLDS 2015 cùng Điều 43 Luật Hôn nhân và gia đình. Bà A chỉ có hai con đẻ B và C. V là vợ hợp pháp của C, các mã C1, C2, C3 tùy phương án là con đẻ của C và V. Cha của C, chồng và cha mẹ A đã mất trước các mốc. Không có quan hệ thừa kế khác, không có di chúc, không có ai từ chối hoặc bị mất quyền.',
 limit:'Các khoản đều tính bằng triệu đồng. Sổ A đã loại tài sản của người khác và gồm mọi tài sản của A lúc mất. Chỉ khấu trừ khoản nghĩa vụ đã xác định, không còn chi phí khác. Mọi người còn lại đều sống và đủ điều kiện. Trong kịch bản C mất sau A, C không có di sản nào khác ngoài phần được thừa kế riêng từ A, chưa nhập chung, không còn nghĩa vụ hay chi phí phải trả. Các tình huống độc lập. Bài tính giả định để học.',
 controls:[['moc','Thời điểm của C so với khi A mất',order,1],['so','Số con của C',['Một người con','Hai người con','Ba người con'],1],['no','Nghĩa vụ phải trả từ di sản của A',['Không có','120 triệu','240 triệu'],1],['tai','Tài sản của A trước thanh toán',720,1800,120,1080,'triệu']],
 steps:[
 step('Gạch khoản phải thanh toán','Mở **Sổ di sản của A**. Phần của đồng sở hữu và vật giữ hộ đã được loại trước khi ghi số đầu. Kéo tài sản rồi dùng hàng nút trừ để đặt nghĩa vụ được thanh toán từ di sản theo dữ kiện.','Kẻ khung A và một khung ngoài. Để tiền của người khác ở ngoài. Trong khung A, gạch một lần phần cần thanh toán rồi mới vẽ mũi tên chia.',(_,c)=>{
  const s=data(c);
  return calc('Tài sản của A là '+c.tai+' triệu. Nghĩa vụ phải trả là '+120*c.no+' triệu. Không còn khoản khác. Số còn để chia là bao nhiêu triệu?',s.balance,'triệu đồng','Lấy '+c.tai+' − '+120*c.no+' = '+s.balance+' triệu. Khi đề cho số ròng thì không lặp lại phép trừ này.','Dòng đầu chỉ chứa tài sản của A. Trừ nghĩa vụ trước, chưa tách các suất.')
 }),
 step('Từ người còn sống tới số suất','Đặt C còn sống, đổi số con của C. Cùng hàng thứ nhất của A trong trường hợp này chỉ có B và C. V là vợ C, không phải vợ của người để lại di sản. Các cháu chưa thế vị khi C đang sống.','Vẽ hai ô B, C dưới A. Thêm V và các cháu bằng nét ghi quan hệ. Chỉ tô đường có quyền nhận trực tiếp từ A ở tình huống này.',quiz('C còn sống, có ba con. Không có di chúc. Ai cùng hàng thứ nhất nhận di sản của A trong mô hình?','Chỉ B và C','B, C và V','B và ba con của C','Hai người con B và C cùng hàng thứ nhất theo Điều 651. Không có cha mẹ, chồng hoặc người con nào khác của A đang có quyền hưởng.','V là vợ của C. Quan hệ con dâu không tự đặt V vào hàng thứ nhất của A.','Các cháu không thế vị người cha còn sống có quyền hưởng.')),
 step('Đổi từ trước sang cùng thời điểm','Chọn **C mất trước A** rồi chọn **C mất cùng lúc A**. Điều 619 giải thích vì sao hai người mất cùng thời điểm không thừa kế của nhau. Điều 652 cho phép con C cùng hưởng phần mà C sẽ nhận từ A nếu còn sống.','Vẽ ô nét đứt cho suất giả định của C. Chia riêng ô này cho các con C. Viết ra ngoài phần B hưởng để không đưa B vào lần chia nhỏ.',adjust('Tài sản 1.080 triệu, nghĩa vụ 120 triệu. Đặt C mất cùng lúc A. Chọn số con của C để mỗi cháu nhận 160 triệu trực tiếp từ A.','so',2,'Còn 960 triệu. Suất giả định của C là 480. Muốn mỗi cháu 160 thì phải có ba cháu. V không hưởng thế vị.','Giữ đúng cùng thời điểm. Lấy một nửa số ròng chia cho 160 rồi đặt số người con.',{moc:2,no:1,tai:1080})),
 step('Thêm một lần mở thừa kế','Chọn C mất sau A, giữ hai con C. Khi A mất, C còn sống nên quyền hưởng phát sinh từ lúc thừa kế mở theo Điều 614. Tới khi C mất, chính V và hai con C là người cùng hàng ở lần sau.','Lập hai sổ. Một mũi tên nối khoản C hưởng ở sổ A sang dòng đầu sổ C. Chia dòng đó cho V và các con C, không cộng lại ô C khi kiểm tổng cuối.',(_,c)=>{
  const s=data(c);
  return calc('Giữ số tài sản, nghĩa vụ và '+s.count+' con của C như đã chọn. Nếu C mất sau A, không di sản hoặc nghĩa vụ nào khác, V nhận bao nhiêu triệu từ C?',s.unit/(s.count+1),'triệu đồng','C có '+s.unit+' triệu được hưởng riêng. V cùng '+s.count+' con của C là '+(s.count+1)+' người hưởng ở lần thứ hai. Mỗi người nhận '+s.unit/(s.count+1)+' triệu.','Tìm một suất của C tại lần chia của A. Ở lần sau nhớ tính cả V trong số người cùng hàng.')
 }),
 step('Thử bác suy luận từ một con số','Giữ tài sản 1.080, nghĩa vụ 120. Nếu ba cháu thế vị, mỗi cháu được 160 triệu. Thay bằng C mất sau A và hai con của C. Bây giờ C1 cũng nhận 160 nhưng từ một người để lại di sản khác.','Vẽ hai cây cùng có ô C1 nhận 160. Nối đến tên người để lại di sản ở từng lần nhận và ghi dưới cây ai còn nhận 160.',adjust('Sổ A có 1.080 triệu, trừ 120 triệu. C có hai con. C1 và V đều nhận 160 triệu từ khoản từng thuộc A. Chọn thời điểm phù hợp của C.','moc',3,'Sau A, C nhận 480 triệu. Tới lượt C mất, V và hai con C nhận mỗi người 160 từ C. Nếu thế vị, V không nhận và hai cháu sẽ hưởng mỗi người 240 từ A.','Dùng dữ kiện về V để tách trường hợp cùng một con số. Kiểm số con và các khoản của A.',{so:1,tai:1080,no:1})),
 step('Khôi phục sổ của A','Đặt C mất trước A và có ba con. Một người chỉ giữ ghi chép C1 nhận 200 triệu và nghĩa vụ của A là 240 triệu. Dựng ngược tổng nhánh của C rồi tới khối tài sản của A.','Nối ba ô 200 thành nhánh C. Vẽ bên cạnh phần B cùng độ dài. Thêm thanh 240 một lần để quay về trước thanh toán.',adjust('Đặt C mất trước A, ba con C, nghĩa vụ 240 triệu. Kéo số tài sản ban đầu của A để C1 nhận 200 triệu.','tai',1440,'Ba cháu cùng nhận 600 triệu. B cũng nhận 600. Số ròng là 1.200 triệu. Cộng nghĩa vụ 240 để có 1.440 triệu ban đầu.','Đi từ một cháu lên cả nhánh, nhân hai cho hai suất gốc, sau đó cộng khoản đã trả.',{moc:1,so:2,no:2}))
 ],
 sketch:{phase:3,values:{tai:1080,so:1,moc:3,no:1},prompt:'C mất sau A, hai con. Theo khoản tiền qua hai lần mở thừa kế. Tìm tâm của từng ô có tên người.',pins:[['A, số ròng của lần chia đầu',508,138,25],['C, phần được hưởng ở lần đầu',568,218,25],['V, người vợ hưởng ở lần sau',746,218,25]],answer:'A còn 960 triệu. C nhận 480. Khi C mất, V và hai con nhận mỗi người 160 từ C. Đường vừa vẽ biểu diễn lần lượt hai lần thừa kế.'},
 scene:familyFrame,preview:[3,{tai:1080,so:1,moc:3,no:1},1],...slide('tai',720,1800,inherX(720),inherX(1800),419,20,120)
});
}

{
// 4.5 · Trả lương theo thời gian. Một người có thể làm thêm ban ngày ngay trong đoạn được giao.
const situations=['Giờ bình thường','Thêm ngày thường','Thêm ngày nghỉ tuần','Thêm ngày lễ'];
const shifts=[[20,22],[21,23],[22,24],[22,23]];
const timeText=shifts.map(([x,y])=>x+' – '+y+' giờ');
const payX=v=>250+(v-40)*8.5;
function statement(c){
 const [from,to]=shifts[c.ca],day=Math.max(0,Math.min(to,22)-from),hours=to-from,night=hours-day;
 const ratio=[100,150,200,300][c.loai],earlier=!!c.truoc||day>0,denom=c.loai===1?earlier?150:100:ratio;
 const unit=c.gia,third=c.loai&&night?unit*denom/100:0;
 const money=[unit*ratio*hours/100,unit*30*night/100,third*20*night/100];
 return {from,to,hours,day,night,earlier,denom,third,ratio,money,total:money.reduce((x,y)=>x+y,0)}
}
function handClock(x,y,value){
 const q=(value%12)*Math.PI/6,z=value*2*Math.PI;
 let g=dot(x,y,64,white,navy,2.5);
 // Phần từ 20 giờ tới 22 giờ cùng ngày và từ 22 giờ tới 24 giờ được đánh dấu riêng.
 const pos=(a,R)=>[x+R*Math.sin(a),y-R*Math.cos(a)];
 for(let [start,end,col]of [[8,10,wood],[10,12,navy]]){
  g+=path('M'+pos(start*Math.PI/6,58).join(' ')+'A58 58 0 0 1 '+pos(end*Math.PI/6,58).join(' '),col,5)
 }
 g+=range(12,k=>{
  const a=k*Math.PI/6,d=pos(a,54),r=pos(a,49);
  return line(d[0],d[1],r[0],r[1],stone,1.7)
 });
 for(let j of [8,10,12]){
  const [a,b]=pos(j*Math.PI/6,36);
  g+=mid(a,b+5,j+12,15,navy,700)
 }
 const [hx,hy]=pos(q,17),[mx,my]=pos(z,26);
 return g+line(x,y,hx,hy,navy,4.6)+line(x,y,mx,my,brick,2.5)+dot(x,y,4.8,brick,white,1.6)
}
function payLedger(i,c,t,lab){
 const m=statement(c),extra=c.loai===1;
 const label=['Đâu là giờ ban đêm?','Một giờ, hai cách xếp lịch','Khoản 20% nhân với gì?','Lúc nào đã làm thêm ban ngày?','Nghỉ tuần hay nghỉ lễ?','Dựng lại mức lương giờ'][i];
 const elapsed=map(t,.015,.79),minute=Math.round((m.from+elapsed*m.hours)*60),h=Math.floor(minute/60),mins=minute%60;
 let g=head(label,'Ví dụ trả lương theo thời gian');
 g+=range(4,j=>stamp(18+202*j,48,194,38,situations[j],'loai',j,c.loai===j,navy,16));
 g+=panel(18,99,351,278)+handClock(102,180,minute/60);
 g+=mid(102,264,h+' giờ '+String(mins).padStart(2,'0'),17,ink,720);
 g+=range(4,j=>stamp(190,111+39*j,161,34,timeText[j],'ca',j,c.ca===j,teal,17));
 const zone=k=>47+(k-20)*73;
 for(let j=20;j<24;j++){
  const x=zone(j),selected=j>=m.from&&j<m.to,after=j>=22,r=cap(minute/60-j);
  const col=after?navy:wood;
  g+=row(x,280,73,21,1,after?sky:bone,selected?col:white,selected?1.9:1);
  if(selected)g+=row(x+1,281,Math.min(71,71*r),19,1,col);
  else g+=range(4,p=>line(x+9+15*p,296,x+16+15*p,284,sand,1.5))
 }
 g+=line(zone(22),270,zone(22),303,brick,2.3)+guide(zone(22),275,7,brick);
 g+=range(5,j=>mid(zone(20+j),322,j+20,16,j===2?brick:ink,j===2?740:610));
 g+=dot(zone(minute/60),301,5,teal,white,1.6);
 if(extra)g+=stamp(32,333,322,34,c.truoc?'Đã thêm 1 giờ trước đoạn':'Chưa thêm giờ trước đoạn','truoc',1-c.truoc,!!c.truoc,violet,16);
 else g+=mid(193,356,lab?'Không xét nút giờ thêm trước đó':'Xem đúng loại giờ',16,stone,610);
 g+=panel(382,99,440,278);
 g+=start(398,129,'Nghìn đồng',18,ink,730)+end(805,129,m.day+' giờ ngày · '+m.night+' giờ đêm',17,navy,690);
 const titles=['Theo loại giờ','Thêm vì làm ban đêm','Làm thêm ban đêm'];
 const formulas=[m.ratio+'% × '+c.gia+' × '+m.hours,'30% × '+c.gia+' × '+m.night,
   !c.loai?'Không có giờ làm thêm':!m.night?'Không có giờ đêm':'20% × '+m.third+' × '+m.night];
 const colors=[teal,sea,violet],paper=[mint,sky,lilac];
 let left=398;
 for(let j=0;j<3;j++){
  const y=141+52*j,v=m.money[j],u=map(t,.14+j*.25,.45+j*.25),focus=lab&&[1,0,2,2,0,0][i]===j;
  g+=row(396,y,410,47,6,paper[j],focus?colors[j]:'none',1.8);
  g+=start(410,y+20,titles[j],16,colors[j],730)+start(410,y+40,formulas[j],16,ink,635);
  if(v)g+=line(653,y+23,653+93*u,y+23,colors[j],2.5);
  g+=end(791,y+30,u>=.999?v:'…',20,colors[j],735);
  g+=row(left,313,.5*v*u,19,1,colors[j]);
  left+=.5*v*u
 }
 g+=line(398,332,798,332,stone,1.6)+range(5,j=>line(398+j*100,332,398+j*100,338,gray,1.6)+mid(398+j*100,357,200*j,15,stone,620));
 g+=start(22,417,'Kéo lương giờ',18,ink,730)+start(22,443,'Nghìn đồng / giờ',16,stone,630);
 g+=line(payX(40),420,payX(100),420,edge,4)+line(payX(40),420,payX(c.gia),420,teal,4);
 g+=range(7,j=>{
  const v=40+j*10,chosen=v===c.gia;
  return disk(payX(v),420,19,v,chosen?navy:page,17,chosen?white:ink,chosen?navy:gray)
 });
 const confirmed=t>=.95;
 const detail=m.third?'Căn cứ 20% · '+m.denom+'% × '+c.gia:!c.loai?'Giờ trong lịch bình thường':'Chỉ có giờ ban ngày';
 g+=baseline(confirmed?'Cả đoạn · '+m.total+' nghìn đồng':'Đang ghép ba dòng',detail,pine);
 const switchNote=extra?m.day?'Đoạn trước 22 giờ tự nó đã là giờ làm thêm ban ngày.':c.truoc?'Có một giờ làm thêm ban ngày trước đoạn, không cộng lương giờ đó ở đây.':'Chưa làm thêm ban ngày trước đoạn đang xét.':
  !c.loai?'Lịch bình thường không tạo khoản làm thêm.':c.loai===2?'Ngày nghỉ hằng tuần đã được xác định theo lịch của người này.':'Chưa cộng lương ngày lễ được hưởng khi nghỉ của người hưởng lương ngày.';
 const hint=['Màu nâu kết thúc ở 22 giờ. Đoạn xanh đậm từ 22 giờ là ban đêm theo luật, không xác định bằng độ sáng ngoài trời.',
 'Dùng cùng một khoảng thời gian, đổi loại giờ trên hàng nút. Bảng thay khoản đầu và có thể phát sinh cả khoản cuối.',
 'Đọc căn cứ của từng khoản rồi mới nhân số giờ. Riêng dòng thứ ba dùng lương giờ ban ngày tương ứng.',
 'Với làm thêm ngày thường, bấm nút dưới đồng hồ để đổi lịch trước đoạn. Kiểm cả phần trước 22 giờ đang nằm trên hình.',
 'Đổi giữa hai loại ngày nghỉ. Xem cả dòng đầu và căn cứ của 20% nếu đoạn có làm thêm ban đêm.',
 'Suy từ mức cần đạt về lương một giờ, sau đó kéo thước kiểm lại. Trục tiền trên bảng giữ nguyên từ 0 đến 800.'][i];
 return {svg:g,look:'**'+timeText[c.ca]+' · '+situations[c.loai]+'.** '+switchNote+' '+hint+' Kim đồng hồ cho biết giờ trong đoạn. Thanh dưới bảng lần lượt ghép tiền từng dòng, đọc tổng ở cuối pha.'}
}
define(4,5,[109,110,41,207],{
 label:'Ca từ 21 đến 23 giờ có mấy cách tính lương?',
 goal:'Đổi khung giờ, loại ngày và việc đã làm thêm trước đó. Dựng từng khoản theo đúng căn cứ, theo dõi phần nào thay đổi rồi khôi phục lương giờ từ tổng tiền.',
 source:'Đọc Điều 98 và 106 Bộ luật Lao động, đối chiếu bản hợp nhất 221/2026/VBHN-LQ-VPQH, cùng Điều 55–57 Nghị định 145/2020/NĐ-CP. Ví dụ người hưởng lương ngày, trả theo thời gian, mức lương giờ thực trả của công việc ngày bình thường đã được xác định đúng. Các ngày và lịch làm việc là giả định trong học kỳ.',
 limit:'Chỉ tính tiền cho chính đoạn đang chọn ở mức tối thiểu theo quy định trên, chưa cộng tiền lương ngày lễ được hưởng khi nghỉ hoặc lương các giờ ngoài đoạn. Giả định làm thêm hợp lệ, không trùng ngày lễ với nghỉ tuần, không có giờ nghỉ giữa đoạn. Nút về giờ trước chỉ áp dụng cho làm thêm vào ngày làm việc bình thường. Mức tiền trong bài là nghìn đồng.',
 controls:[['loai','Cách xếp lịch',situations,1],['ca','Đoạn tính tiền',timeText,1],['truoc','Nếu thêm ngày thường, thời gian trước đoạn',['Chưa làm thêm ban ngày','Đã làm thêm ban ngày một giờ'],0],['gia','Lương giờ thực trả làm căn cứ',40,100,10,60,'nghìn']],
 steps:[
 step('Tách giờ tại vạch 22','Luật xác định giờ ban đêm từ 22 giờ tới 6 giờ sáng hôm sau. Bấm một trong bốn đoạn cạnh đồng hồ. Đoạn 21 đến 23 có phần trước và phần sau mốc. Đoạn kết thúc đúng 22 giờ chưa chứa giờ làm việc ban đêm.','Vẽ từ 20 tới 24 giờ. Đặt vạch 22 trước khi đánh dấu đoạn được trả tiền. Tô riêng số giờ nằm trong phần ban đêm.',(_,c)=>{
  const m=statement(c);
  return calc('Trong đoạn '+timeText[c.ca]+' đang chọn, có bao nhiêu giờ ban đêm?',m.night,'giờ','Đoạn có '+m.hours+' giờ. Trong đó '+m.day+' giờ trước 22, nên còn '+m.night+' giờ thuộc ban đêm. Cách xếp lịch không thay đổi ranh giới 22 giờ.','Đếm các ô từ 22 giờ trở đi trong đúng đoạn đang chọn.')
 }),
 step('Đêm chưa chắc là làm thêm','Đặt lương giờ 60 nghìn và đoạn 22 đến 23 giờ. Trước tiên chọn **Giờ bình thường**. Sau đó đổi sang **Thêm ngày thường** và đặt chưa làm thêm trước đoạn. Một giờ đêm có thể thuộc lịch bình thường hoặc là giờ làm ngoài lịch.','Ghi hai tổng riêng cho một giờ. Dòng thứ nhất có lương thường và 30%. Dòng thứ hai có lương làm thêm, 30% và khoản tính theo 20%.',quiz('Một giờ từ 22 đến 23 nằm trong lịch bình thường ngày làm việc. Lương giờ làm căn cứ 60 nghìn. Mức tối thiểu cho giờ ấy, tính cả lương gốc, là bao nhiêu?','78 nghìn đồng','120 nghìn đồng','18 nghìn đồng','Lương thường 60 cộng 30% của 60 là 18, tổng 78. Điều 56 Nghị định 145 áp dụng cho giờ thường ban đêm ở đây.','120 là một trường hợp làm thêm ban đêm ngày thường, trong khi đề là ca theo lịch.','Mới có khoản thêm vì ban đêm, còn thiếu lương cho chính giờ làm.')),
 step('Chọn đúng căn cứ của 20%','Bấm đoạn 22 đến 23 giờ, làm thêm ngày thường. Nếu chưa làm thêm ban ngày, khoản cuối tính trên 100% lương giờ ngày bình thường. Nếu trước đó trong ngày đã làm thêm ban ngày, căn cứ ở mức tối thiểu tăng lên 150%.','Dùng mũi tên từ 20% đến một ô có nhãn “lương giờ ban ngày tương ứng”. Thay giá trị ô đó mà giữ nguyên ô dùng tính 30%.',adjust('Đặt thêm ngày thường, chỉ tính đoạn 22 đến 23 giờ và lương giờ 60 nghìn. Điều chỉnh lịch trước đoạn để tổng đạt 126 nghìn.','truoc',1,'Khi có giờ làm thêm ban ngày trước đoạn, căn cứ của 20% là 90. Khoản cuối bằng 18. Ba dòng lần lượt là 90, 18 và 18. Không cộng lương giờ trước đoạn.','Thử hai trạng thái ở nút dưới đồng hồ. Xem con số giữa 20% và số giờ.',{loai:1,ca:3,gia:60})),
 step('Chính đoạn đầu làm đổi đoạn sau','Đặt **Thêm ngày thường**, đoạn 21 đến 23 giờ và chưa làm thêm trước đoạn. Từ 21 đến 22 là một giờ làm thêm ban ngày trong chính ngày đó. Vì vậy ở 22 đến 23 phải dùng căn cứ có làm thêm trước khi vào giờ đêm.','Tách hai ô giờ, vẽ mũi tên từ ô trước sang căn cứ của 20% ở ô sau. Khoanh khoản thêm vì ban đêm đúng một lần.',calc('Đoạn 21 đến 23 giờ đều là làm thêm ngày thường. Lương giờ 60 nghìn, trước 21 giờ chưa làm thêm. Cả đoạn tối thiểu bao nhiêu nghìn?',216,'nghìn đồng','Cả hai giờ làm thêm có phần đầu 150% × 60 × 2 = 180. Một giờ ban đêm thêm 18. Khoản cuối bằng 20% × 90 × 1 = 18. Tổng là 216.','Không dùng căn cứ 60 cho cả hai phần trăm. Từ 21 đến 22 đã có giờ làm thêm ban ngày.')),
 step('Căn cứ cũng thay theo ngày nghỉ','Đặt riêng đoạn 22 đến 23 giờ. Ban ngày của ngày nghỉ hằng tuần tính ít nhất 200% và ngày nghỉ lễ ít nhất 300% lương giờ bình thường khi xét khoản 20%. Khoản 30% vẫn trên căn cứ bình thường.','Kẻ ba dòng. Đổi ngày nghỉ tuần sang ngày lễ, đánh dấu dòng nào thay đổi. Ghi ngoài khung tiền lương lễ đã loại khỏi phép tính.',adjust('Chọn đoạn 22 đến 23, lương giờ 60 nghìn. Tìm loại lịch cho tiền công của một giờ làm thêm ban đêm bằng 234 nghìn, không tính thêm lương ngày lễ được hưởng khi nghỉ.','loai',3,'Làm thêm ngày lễ có 180 ở dòng đầu. Khoản 30% là 18 và khoản 20% của 180 là 36. Tổng 234. Với ngày nghỉ hằng tuần, tổng chỉ là 120 + 18 + 24 = 162.','Đặt đúng một giờ đêm. Kiểm căn cứ lớn nhất trong các loại ngày ở đây.',{ca:3,gia:60})),
 step('Tìm lại số lương giờ ban đầu','Bắt đầu từ tổng muốn có, giữ đúng loại ngày và khoảng giờ. Có thể thử một mức lương dễ tính, cộng hệ số của từng dòng rồi suy ra lương giờ cần đặt.','Gọi lương giờ là B. Tách hai giờ ngày nghỉ tuần từ 22 tới 24 thành tiền làm thêm, thêm do làm đêm và khoản 20%. Đưa B ra ngoài ngoặc.',adjust('Đặt làm thêm từ 22 tới 24 giờ ngày nghỉ hằng tuần. Kéo mức lương giờ để cả đoạn bằng 432 nghìn đồng.','gia',80,'Mỗi giờ có 2B + 0,3B + 0,2 × 2B = 2,7B. Hai giờ là 5,4B. Lấy 432 chia 5,4 được 80 nghìn đồng một giờ.','Ngày nghỉ tuần, mỗi giờ có 200%, 30% và 20% của 200%. Lấy tổng chia cho hệ số của hai giờ.',{ca:2,loai:2}))
 ],
 sketch:{phase:3,values:{gia:60,truoc:0,loai:1,ca:1},prompt:'Đặt ba điểm trên trục giờ ngay dưới đồng hồ để chia đoạn làm thêm ngày thường thành hai phần.',pins:[['Bắt đầu đoạn',zoneX(21),291,16],['Chuyển sang ban đêm',zoneX(22),291,16],['Kết thúc đoạn tính',zoneX(23),291,16]],answer:'Ba mốc là 21, 22, 23 giờ. Ô đầu đã là làm thêm ban ngày nên ô sau tính khoản 20% trên 150% lương giờ ngày bình thường.'},
 scene:payLedger,preview:[3,{loai:1,ca:1,gia:60,truoc:0},1],...slide('gia',40,100,payX(40),payX(100),420,21,10)
});
function zoneX(h){return 47+(h-20)*73}
}

{
// 5.9 · Hồ sơ giả định. Chỉ xác định những gì có trong các văn bản đã kiểm, không quy kết hành vi.
const calendar=['Trước 01/03/2027','Qua mốc 01/03/2027','Sau 01/03/2027'];
const verdict=['Kết tội, chưa hiệu lực','Tuyên không có tội','Kết tội, đã hiệu lực'];
const events=['Khởi tố vụ án','Bị can','Truy tố','Đưa ra xét xử','Bản án'];
const fileAt=j=>82+(j-1)*169;
const isNew=(c,k)=>c.lich===2||c.lich===1&&k>2;
const certain=c=>c.buoc-(c.thieu?1:0);
const records=[
 ['Chưa kiểm văn bản','Chưa phân loại'],
 ['Quyết định khởi tố','vụ án hình sự'],
 ['Quyết định khởi tố','bị can đối với A'],
 ['Cáo trạng truy tố A','của Viện kiểm sát'],
 ['Tòa án quyết định','đưa A ra xét xử'],
 ['Bản án sơ thẩm','chưa có hiệu lực'],
 ['Bản án tuyên A','không có tội'],
 ['Bản án kết tội A','đã có hiệu lực']
];
function finding(c,k){
 const index=k===5?5+c.ket:k,later=isNew(c,k);
 const article=later?['','',64,260,65,14,14,14]:['','',60,243,61,13,13,13];
 const status=['Chưa rõ tư cách của A','Mới xác nhận có vụ án','A đã là bị can','A đã bị truy tố','A đã là bị cáo','Kết tội chưa có hiệu lực','Đã tuyên A không có tội','Có bản án kết tội có hiệu lực'][index];
 const body=['Kiểm tờ đầu tiên','Chưa xác nhận khởi tố A','Chưa có kết luận có tội','Chưa xác nhận đưa ra xét xử','Chưa có bản án kết tội','Chưa coi A có tội','Bản án giả định đã có hiệu lực','Giả định đã chứng minh đúng thủ tục'][index];
 const mark=index===6?'Tuyên không có tội':index===7?'Kết tội có hiệu lực':'Chưa thể kết luận có tội';
 return {label:records[index],article:article[index],status,body,mark,index,later}
}
function paper(k,c,y,seen,lab){
 const p=finding(c,k),field=p.label,act=seen===k;
 const hidden=c.thieu&&c.buoc===k,complete=k<=seen;
 const tone=hidden?wood:!complete?gray:p.later?teal:navy,paper=hidden?'#fff4de':!complete?mist:p.later?mint:sky;
 let g=row(29,y,295,37,6,paper,act?tone:edge,act?2:1);
 g+=path('M39 '+(y+6)+'h14l7 7v17H39Z',tone,1.4,white);
 g+=line(53,y+7,53,y+14,tone,1.2)+line(53,y+14,60,y+14,tone,1.2)+mid(49,y+25,k,15,tone,725);
 const label=hidden?'Chưa kiểm':'';
 g+=start(75,y+24,hidden?label:events[k-1],17,tone,680);
 g+=end(311,y+24,lab?p.later?'2026':'2015':complete?'✓':'…',16,tone,700);
 return g
}
function procedural(i,c,t,lab){
 const stop=certain(c),progress=map(t,.03,.88)*c.buoc,k=Math.min(c.buoc,Math.floor(progress+1e-8)),out=Math.min(k,stop),a=finding(c,out);
 const latest=finding(c,c.buoc),missing=c.thieu&&k===c.buoc,flow=progress-k;
 const name=['Vụ án và một người cụ thể','Khi nào gọi là bị can?','Cáo trạng do ai ban hành?','Tìm quyết định của Tòa án','Hai phần của một kết luận','Hồ sơ đi qua ngày đổi luật'][i];
 let g=head(name,'Tình huống hư cấu · A đã thành niên');
 g+=range(3,j=>stamp(19+271*j,49,260,37,calendar[j],'lich',j,c.lich===j,navy,17));
 g+=panel(17,100,319,239)+start(31,125,'Hồ sơ theo thứ tự',17,ink,700)+end(314,125,lab?'Bộ luật':'Đã đọc',16,stone,670);
 for(let j=1;j<=5;j++)g+=paper(j,c,134+(j-1)*40,out,lab);
 if(c.lich===1)g+=line(25,212,328,212,rust,2.3,dash);
 if(lab&&i<5){
  const y=152+40*i;
  g+=path('M20 '+(y-8)+'l13 8 -13 8Z',brick,1.5,brick)
 }
 if(lab&&i===5&&c.lich===1)g+=dot(24,212,4.4,brick)+dot(329,212,4.4,brick);
 g+=panel(354,100,468,239);
 const bandColor=a.later?teal:navy;
 const wording=missing?stop?'Dừng ở tờ '+stop:'Chưa xác nhận tờ 1':out?'Đã đọc tới tờ '+out:'Chưa đọc xong tờ 1';
 g+=start(371,127,wording,17,missing?umber:ink,715);
 if(a.article)g+=end(805,127,'Điều '+a.article+' · BLTTHS '+(a.later?'2026':'2015'),16,bandColor,690);
 else g+=end(805,127,'Tách vụ án và bị can',16,stone,630);
 g+=line(369,141,805,141,sand,1.6);
 const plate=missing?'#fff1d8':a.index===7?lilac:a.later?mint:sky,tone=missing?umber:a.index===7?violet:bandColor;
 g+=panel(371,151,435,66,plate,'none',8);
 g+=mid(588,178,a.label[0],18,tone,730)+mid(588,204,a.label[1],18,tone,690);
 g+=mid(588,244,a.status,20,ink,720)+mid(588,267,a.body,16,stone,625);
 g+=stamp(375,282,425,44,c.thieu?'Kiểm lại tờ mới nhất':'Che tờ mới nhất','thieu',1-c.thieu,!!c.thieu,umber,17);
 if(k<c.buoc){
  const originY=152+k*40,x=mix(333,371,flow),y=mix(originY,184,flow);
  const color=c.thieu&&k===c.buoc-1?umber:isNew(c,k+1)?teal:navy;
  const moveDoc=path('M-11 -14H3L11 -6V14H-11Z',color,1.5,white)+mid(0,7,k+1,16,color,730);
  g+=atXY(x,y,moveDoc,.4+.6*Math.sin(flow*Math.PI))
 }
 g+=range(3,j=>stamp(19+271*j,349,260,37,verdict[j],'ket',j,j===c.ket,violet,17));
 g+=line(fileAt(1),409,fileAt(5),409,edge,3.5)+line(fileAt(1),409,fileAt(Math.max(1,progress)),409,bandColor,4);
 g+=range(5,j=>{
  const n=j+1,col=isNew(c,n)?teal:navy,full=n<=out,chosen=n===c.buoc;
  return disk(fileAt(n),409,15,n,full?col:white,16,full?white:ink,chosen?brick:col)+
   mid(fileAt(n),446,events[j],16,chosen?brick:ink,chosen?750:640)
 });
 g+=guide(fileAt(c.buoc),397,8,brick);
 const text=missing?'Hồ sơ mới nhất chưa kiểm':a.mark,art=latest.later?'Điều 14 và 16 · 2026':'Điều 13 và 15 · 2015';
 g+=baseline(text,art,missing?umber:bandColor);
 const date=c.lich===1?'Hai tờ đầu thuộc giai đoạn cũ. Từ tờ 3, dùng quy tắc mới để tiếp tục vụ thông thường.':c.lich===2?'Cả năm tờ đều ở sau mốc hiệu lực chung.':'Cả năm tờ đều ở trước mốc hiệu lực chung.';
 const line1=['Tờ đầu mới ghi nhận vụ án. Để nói A đã là bị can cần kiểm văn bản đối với A.',
 'Tìm tờ đầu tiên có quyết định khởi tố bị can. Phân biệt mốc đó với việc mở vụ án.',
 'Đối chiếu tờ 3 với tờ 4. Viện kiểm sát quyết định truy tố trong ví dụ này. Tòa án có quyết định riêng về xét xử.',
 'Kéo tới tờ 4 rồi che tờ này. Người đọc chưa kiểm tờ mới không có nghĩa là quyết định ấy không tồn tại.',
 'Đặt tờ 5, lần lượt đổi ba kết cục giả định bên dưới. Tuyên không có tội ở đây đã có hiệu lực. Không suy kết quả từ tờ 4.',
 'Năm ghi trên từng tờ là năm ban hành bộ luật dùng để đối chiếu bước ấy. Không phải năm thực hiện hành vi.'][i];
 const note=(missing?' Tờ gần nhất chưa được kiểm. Khung phải chỉ cho biết mốc cuối đã kiểm, không xác nhận tư cách hiện tại.':'')+(lab&&i<5?' Mũi tên cam bên trái gợi tờ cần chú ý ở pha này.':'');
 return {svg:g,look:'**Kéo đến từng tờ · '+c.buoc+' / 5.** '+date+' '+line1+note+' Hàng nút tím chỉ chọn kết cục khi đọc đến tờ 5. Chân hình ghi điều về suy đoán vô tội và trách nhiệm chứng minh theo giai đoạn của tờ được chọn.'}
}
define(5,9,[208,209,210,71,14,73,211,79,15,80],{
 label:'Năm văn bản, lúc nào được đổi cách gọi?',
 goal:'Đọc một hồ sơ tố tụng theo thứ tự. Dừng trước và sau mỗi quyết định, thử che văn bản mới nhất, đối chiếu hai bộ luật rồi sửa một câu kết luận vượt quá dữ kiện.',
 source:'Đối chiếu BLTTHS 2015 đã được sửa đổi, bản hợp nhất 172 năm 2026, Điều 13, 15, 60, 61, 243 với BLTTHS 50/2026/QH16, Điều 14, 16, 64, 65, 260, 526. Xem điểm a và c khoản 1 Điều 1 Nghị quyết 60/2026/QH16. Các hồ sơ và tên A là giả định, chỉ xét cá nhân thành niên.',
 limit:'Đây là năm văn bản chọn lọc, không phải toàn bộ thủ tục. Giả định cơ quan có thẩm quyền làm đúng trình tự, các văn bản đã kiểm đều hợp lệ, không có thay đổi nào khác ảnh hưởng tư cách. Vụ chuyển tiếp đang giải quyết đúng luật cũ, qua mốc chưa kết thúc, không thuộc trường hợp đặc biệt. Không xét luật nội dung, không quyết định một vụ án thật. Chọn tờ 5 để thử kết cục. “Tuyên không có tội” ở đây là bản án đã có hiệu lực.',
 controls:[['lich','Khoảng thời gian hồ sơ',calendar,1],['buoc','Đọc tới tờ',1,5,1,4,''],['thieu','Kiểm chứng tờ đang chọn',['Đã kiểm','Chưa kiểm tờ mới nhất'],0],['ket','Giả định nếu tới bản án',verdict,0]],
 steps:[
 step('Khởi tố vụ án có gọi tên bị can?','Quay về tờ 1 bằng cách kéo số tròn trên thước dưới cùng hoặc chỉnh điều khiển. Chỉ có quyết định khởi tố vụ án. Nếu bản tin chỉ nêu A liên quan, người viết chưa có căn cứ để nói A đã bị khởi tố về hình sự.','Kẻ hai hàng “vụ án” và “A”. Đặt tờ 1 ở hàng trên, để ô tên tư cách của A trống cho tới khi có tài liệu liên quan trực tiếp.',quiz('Đã kiểm được quyết định khởi tố vụ án. Chưa có dữ liệu nào khác về A. Câu nào đủ căn cứ?','Có vụ án đã được khởi tố','A đã trở thành bị can','A đã được Tòa đưa ra xét xử','Đối tượng của quyết định đang đọc là vụ án. Muốn xác nhận một tư cách cụ thể của A phải tìm đúng văn bản và nội dung đối với A.','Còn thiếu dữ kiện khởi tố bị can đối với chính A.','Tòa án quyết định đưa A ra xét xử là một dữ kiện khác.')),
 step('Quyết định đối với A','Trên hồ sơ qua mốc, tờ 2 được ban hành hợp pháp trước 01/03/2027. Đó là quyết định khởi tố bị can đối với A. So Điều 60 bộ luật cũ và Điều 64 bộ luật mới đối với cá nhân.','Vẽ mũi tên từ quyết định đối với A đến tư cách bị can. Ở dòng dưới, để trống ô bản án kết tội có hiệu lực.',adjust('Chọn hồ sơ qua mốc, kiểm đủ văn bản. Dừng ở tờ đầu tiên đã xác nhận A là bị can.','buoc',2,'Tờ 2 xác nhận trực tiếp việc khởi tố bị can A. Tờ 1 chỉ khởi tố vụ án. Không cần chờ đến bản cáo trạng mới gọi A là bị can.','Xem tờ đầu tiên có quyết định khởi tố về hình sự đối với A.',{lich:1,thieu:0})),
 step('Viện kiểm sát và bản cáo trạng','Ở tờ 3, Viện kiểm sát truy tố A bằng bản cáo trạng. Với vụ qua mốc trong bài, đọc khoản 1 Điều 260 của bộ luật mới. Trước mốc, điều tương ứng là 243. Thử đổi lịch rồi kiểm đầu khung phải.','Lập hai cột theo chủ thể. Đặt cáo trạng dưới Viện kiểm sát. Để vị trí kế cho một quyết định khác thuộc Tòa án.',quiz('Đã kiểm cáo trạng truy tố A. Chưa thấy quyết định của Tòa án về việc đưa A ra xét xử. Có thể xác nhận điều gì?','Viện kiểm sát đã truy tố A','Tòa án đã xác định A có tội','Tờ cáo trạng đã làm A thành bị cáo','Cáo trạng trong ví dụ xác nhận việc Viện kiểm sát truy tố bị can. Muốn xác nhận tư cách bị cáo cần quyết định đưa ra xét xử của Tòa án.','Bản cáo trạng không phải bản án kết tội có hiệu lực pháp luật.','So chủ thể của cáo trạng với chủ thể ra quyết định đưa A ra xét xử.')),
 step('Thiếu giấy hay thiếu quyết định?','Đưa thước đến tờ 4 của hồ sơ sau mốc. Khi đã kiểm, Điều 65 cho phép gọi A là bị cáo. Che tờ ấy để xem thông tin nào còn được xác nhận. Không thể biến sự thiếu tài liệu của người đọc thành một khẳng định về việc cơ quan đã làm.','Tô vùng chắc chắn tới tờ 3. Chừa một ô hỏi cho tờ 4. Viết hai câu khác nhau cho “chưa kiểm được” và “đã xác minh chưa ban hành”.',adjust('Đặt hồ sơ hoàn toàn sau mốc, chọn tờ 4. Làm cho người đọc chỉ xác nhận được tới cáo trạng, chưa kiểm được quyết định của Tòa.','thieu',1,'Che tờ 4. Tới tờ 3 chỉ xác nhận việc truy tố. Nếu mở lại tờ 4 và thấy quyết định đưa A ra xét xử, có căn cứ xác định tư cách bị cáo.','Giữ tờ được chọn là 4. Thử nút kiểm tờ mới, đừng lùi thước.',{lich:2,buoc:4})),
 step('Giữ riêng suy đoán vô tội','Đặt tờ 5 và kiểm đầy đủ. Thử từng kết cục. Đối với người bị buộc tội, Điều 14 bộ luật mới đòi chứng minh đúng trình tự, thủ tục và bản án kết tội của Tòa án đã có hiệu lực. Điều 16 quy định ai phải chứng minh tội phạm.','Vẽ hai ô điều kiện nối bằng chữ “và”. Dưới ô bản án, gạch chân riêng chữ “kết tội” và “đã có hiệu lực”. Viết tên chủ thể chịu trách nhiệm chứng minh.',adjust('Chọn tờ 5 và xác nhận đã kiểm. Với giả định chứng minh đúng thủ tục, đặt kết cục đủ điều kiện khẳng định A có tội.','ket',2,'Chỉ kết cục có bản án kết tội đã có hiệu lực phù hợp cả hai điều kiện của ví dụ. Trách nhiệm chứng minh thuộc cơ quan có thẩm quyền tiến hành tố tụng. A có quyền nhưng không buộc phải chứng minh mình vô tội.','Kiểm cả nội dung phán quyết và hiệu lực của bản án.',{buoc:5,thieu:0})),
 step('Qua mốc mà vẫn dùng được hồ sơ','Chọn hồ sơ qua mốc. Tờ 1 và 2 được ban hành hợp pháp theo luật cũ. Vụ vẫn đang giải quyết khi bộ luật mới có hiệu lực chung. Điểm a và c khoản 1 Điều 1 Nghị quyết 60 hướng dẫn việc tiếp tục xử lý và giữ giá trị văn bản đã lập đúng quy định.','Vẽ vạch 01/03/2027 sau hai tờ đầu. Giữ hai tờ này khi chuyển sang luật mới. Ghi riêng điều khoản bảo toàn giá trị và nguyên tắc đánh giá chứng cứ.',(_,c)=>{
  const n=Array.from({length:c.buoc},(_,k)=>Number(isNew(c,k+1))).reduce((a,b)=>a+b,0);
  return calc('Theo lịch “'+calendar[c.lich]+'”, từ tờ 1 đến hết vị trí '+c.buoc+' có mấy vị trí thuộc giai đoạn dùng BLTTHS 2026? Chỉ đếm vị trí theo lịch, kể cả tờ chưa kiểm nội dung.',n,'vị trí','Theo lịch đang chọn, '+n+' trong '+c.buoc+' vị trí dùng quy tắc mới. '+(c.lich===1?'Tờ 1 và 2 nằm bên cũ, tờ 3 đến 5 bên mới. ':'Các tờ của trường hợp này cùng thuộc một giai đoạn. ')+'Mốc 01/03/2027 ở đây là mốc chung. Điều 526 còn có ngoại lệ.','Xem năm bộ luật bên phải mỗi tờ khi hiện nhãn. Chỉ đếm tới vị trí đã chọn.')
 })
 ],
 sketch:{phase:3,values:{lich:1,buoc:4,thieu:0,ket:0},prompt:'Tìm lần lượt ba ký hiệu tròn trên thước, bắt đầu từ quyết định đối với A. Các nét chỉ thứ tự văn bản chọn lọc.',pins:[['Khởi tố bị can A',fileAt(2),409,16],['Viện kiểm sát truy tố',fileAt(3),409,16],['Tòa án quyết định đưa ra xét xử',fileAt(4),409,16]],answer:'Tờ 2, 3, 4 trả lời ba câu hỏi khác nhau. Đã kiểm được cả ba tờ vẫn chưa đủ để khẳng định A có tội.'},
 scene:procedural,preview:[3,{lich:1,buoc:4,thieu:0,ket:0},1],...slide('buoc',1,5,fileAt(1),fileAt(5),409,20)
});
}
})();

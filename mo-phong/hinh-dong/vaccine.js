'use strict';
// CH3399 · Nine teaching models. All counts are fictional and all structures are conceptual.
// The animation clock controls the order of reading, never an experimental operation.
(()=>{
const {bai,txt,dot,row,arr,line,path,poly,group,band,range,tap,cap,delta,ease,map,mix,quiz,move,number,dash,dec,pct}=Ve;
const {ink,stone,mint,teal,brick,sun,sea,plum,sky,milk}=Ve.pal;
const page='#fffbf3',paper='#fffefa',wire='#d4cbbd',paper2='#f2ecdf',muted='#8e8c87',grass='#e4f2e9',
 peach='#fde5d5',rose='#faece2',lilac='#eee6f3',gold='#f8e6b9',umber='#874c16',pine='#114844',steel='#395f79';
const refs={
 "7": [
  "Ch. 1–3 · CDC Pink Book · Nguyên lý chủng ngừa",
  "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-1-principles-of-vaccination.html"
 ],
 "13": [
  "Ch. 1–2 và 9 · WHO · Dấu ấn liên quan đến bảo vệ và giới hạn của kết cục thay thế",
  "https://www.who.int/publications/i/item/WHO-IVB-13.01"
 ],
 "26": [
  "Ch. 2 và 5 · Janeway và cộng sự · Cấu trúc epitope liên tục và không liên tục",
  "https://www.ncbi.nlm.nih.gov/sites/books/NBK27160/"
 ],
 "31": [
  "Ch. 3 · Janeway và cộng sự · Nhận diện liên kết giữa B và T hỗ trợ",
  "https://www.ncbi.nlm.nih.gov/books/NBK27142/"
 ],
 "35": [
  "Ch. 4 · CDC · Chất bổ trợ miễn dịch",
  "https://www.cdc.gov/vaccine-safety/about/adjuvants.html"
 ],
 "45": [
  "Ch. 5 · NCI · Định nghĩa hạt giống virus trong bối cảnh vaccine HPV",
  "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/virus-like-particle"
 ],
 "46": [
  "Ch. 5 · NCI · Phạm vi dự phòng của vaccine HPV",
  "https://www.cancer.gov/about-cancer/causes-prevention/risk/infectious-agents/hpv-vaccine-fact-sheet"
 ],
 "52": [
  "Ch. 6 · WHO · Các căn nguyên viêm màng não",
  "https://www.who.int/news-room/fact-sheets/detail/meningitis"
 ],
 "55": [
  "Ch. 6 · CDC Pink Book · Phế cầu và type huyết thanh",
  "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-17-pneumococcal-disease.html"
 ],
 "62": [
  "Ch. 7 · WHO · Xem xét từng lô độc lập",
  "https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/vaccine-standardization/lot-release-of-vaccines"
 ],
 "65": [
  "Ch. 7 · WHO · Bằng chứng ổn định, hạn dùng và các thuộc tính chất lượng",
  "https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/vaccine-standardization/stability-of-vaccines"
 ],
 "68": [
  "Ch. 7 · WHO Châu Âu · Phân biệt mã sản phẩm, số lô và hạn dùng trong truy xuất tại Ireland",
  "https://www.who.int/europe/news-room/09-09-2022-ireland-tracks-its-way-to-covid-19-vaccine-delivery-success"
 ],
 "74": [
  "Ch. 8 · WHO · Tín hiệu an toàn và bước đánh giá bằng chứng tiếp theo",
  "https://www.who.int/initiatives/the-global-vaccine-safety-initiative/investigation-of-safety-signals"
 ],
 "75": [
  "Ch. 8 · CDC, Sổ tay giám sát chương 21 · Khả năng và hạn chế của báo cáo thụ động VAERS",
  "https://www.cdc.gov/surv-manual/php/table-of-contents/chapter-21-vaers.html"
 ],
 "77": [
  "Ch. 8 · Mahaux và cộng sự · So sánh quan sát với kỳ vọng theo tỷ lệ nền và thời gian người",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC5063172/"
 ],
 "85": [
  "Ch. 9 · Cochrane, chương 6 · Phân biệt nguy cơ, odds, tỷ số và hiệu số",
  "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06"
 ],
 "86": [
  "Ch. 9 · Cochrane, chương 15 · Diễn giải ý nghĩa tương đối, tuyệt đối và giới hạn suy rộng",
  "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15"
 ],
 "93": [
  "Ch. 2 · Janeway và cộng sự · Cấu trúc IgG, hai chuỗi nặng, hai chuỗi nhẹ, Fab và Fc",
  "https://www.ncbi.nlm.nih.gov/sites/books/NBK27144/"
 ],
 "94": [
  "Ch. 4 · CDC NCHS · Chuẩn hóa tuổi trực tiếp và diễn giải tỷ lệ chuẩn hóa",
  "https://www.cdc.gov/nchs/hus/sources-definitions/age-adjustment.htm"
 ]
};
const session=(n,sec,ids,extra)=>bai({
 id:'CH3399-'+n,code:'CH3399',n,k:n,sec:n+'.'+sec,refs:ids.map(i=>refs[i]),duration:4800,...extra
});
const frame=(name,lead,draw,check,duration=4900)=>({name,lead,draw,check,duration});
const test=(q,v,u,h,n,tol=0)=>({...number(q,v,u,tol,h),nudge:n});
const set=(q,key,v,why,nudge,require={})=>({...move(q,key,v,why),nudge,require});
const L=(x,y,s,sz=18,col=ink,b=600)=>txt(x,y,s,sz,col,b,'start');
const R=(x,y,s,sz=18,col=ink,b=600)=>txt(x,y,s,sz,col,b,'end');
const T=(x,y,s,sz=18,col=ink,b=600)=>txt(x,y,s,sz,col,b);
const lineH=(x1,x2,y,w=1.3,col=wire)=>line(x1,y,x2,y,col,w);
const lineV=(x,y1,y2,w=1.3,col=wire)=>line(x,y1,x,y2,col,w);
const top=(a,b)=>L(23,34,a,22,ink,720)+R(817,33,b,17,stone,600)+lineH(22,818,51);
const mark=(x,y,r=7,col=teal)=>dot(x,y,r,col,paper,2.5);
const ring=(x,y,r,col,alpha=1)=>group(dot(x,y,r,'none',col,2.6),'',alpha);
const guide=(x,y,r,col)=>dot(x,y,r,'none',col,1.8,'stroke-dasharray="4 4"');
const touch=(key,val,body)=>group(body,'',1,tap(key,val));
const ghost=(body,alpha)=>group(body,'',cap(alpha));
const shift=(body,x,y,a=1)=>group(body,'translate('+x+' '+y+')',a);
const drawLine=(d,frac,col=teal,w=3)=>path(d,col,w,'none','pathLength="1" stroke-dasharray="'+cap(frac)+' 1"');
const pick=(x,y,w,h,name,key,k,active,col=teal,sz=17)=>touch(key,k,row(x,y,w,h,9,active?col:paper,active?col:wire,1.7)+T(x+w/2,y+h/2+sz*.34,name,sz,active?paper:ink,active?710:580));
const patch=(x,y,w,h,fill=paper,col=wire,r=10)=>row(x,y,w,h,r,fill,col,1.4);
const nd=(v,k=1)=>Number(v.toFixed(k)).toLocaleString('vi-VN',{maximumFractionDigits:k});
const signed=(v,k=1)=>Math.abs(v)<1e-8?'0':(v<0?'−':'+')+nd(Math.abs(v),k);
const px=(v,k=1)=>nd(v,k)+'%';
const diamond=(x,y,r=8,col=brick,stroke=paper)=>path('M'+x+' '+(y-r)+'l'+r+' '+r+' -'+r+' '+r+' -'+r+' -'+r+'Z',stroke,2.2,col);
const tri=(x,y,r=9,col=plum,stroke=paper)=>path('M'+x+' '+(y-r)+'l'+r+' '+(r*1.8)+'h-'+r*2+'Z',stroke,2,col);
const spot=(x,y,r=7,col=sea)=>row(x-r,y-r,r*2,r*2,2,col,paper,2);
const within=(xy,x1,y1,x2,y2)=>x1<=xy.x&&xy.x<=x2&&y1<=xy.y&&xy.y<=y2;
const dyadic=(p,n=1)=>nd(p,n).replace('-','−');
const bead=(x,y,r,col)=>dot(x,y,r,col,paper,2)+dot(x-.25*r,y-.3*r,.34*r,'#ffffff9d');
const arc=(x,y,r,a,b,col,w=2,d='')=>{
 const start=[x+r*Math.cos(a),y+r*Math.sin(a)],end=[x+r*Math.cos(b),y+r*Math.sin(b)];
 return path('M'+start.join(' ')+' A'+r+' '+r+' 0 '+(Math.abs(b-a)>Math.PI?1:0)+' '+(a<=b?1:0)+' '+end.join(' '),col,w,'none',d)
};
const rpoly=(p,col,w,bg,extra='')=>path('M'+p.map(x=>x.join(' ')).join('L')+'Z',col,w,bg,extra);
const hex=(x,y,r,col,bg)=>rpoly(Array.from({length:6},(_,i)=>[x+r*Math.cos(i*Math.PI/3),y+r*Math.sin(i*Math.PI/3)]),col,2,bg);
const film=(i,h,t,a=0,b=1)=>i===h?map(t,a,b):1;
const reg=(x,y,w,label,value,col=ink)=>L(x,y,label,17,stone,530)+R(x+w,y,value,19,col,710);
const hitBox=(x,y,w,h)=>row(x,y,w,h,4,'transparent','none');
const stemY=(x,y,s,col=teal)=>group(path('M0 20V0L-18 -20M0 0L18 -20',col,7)+path('M-7 -1L-23 -17 M7 -1L23 -17',col,3),'translate('+x+' '+y+') scale('+s+')');

const mask=(id,x,y,w,h,body)=>'<defs><clipPath id="'+id+'"><rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+h+'"/></clipPath></defs><g clip-path="url(#'+id+')">'+body+'</g>';
// 1. An inverse problem. Source P occupies the lower band. The upper band is S−P.
const sum=[100,100,100,96,84,72,66],pass=[[90,72,54,36,24,12,6],[60,48,36,24,16,8,4]];
const col1=k=>75+82*k,alt1=v=>369-2.65*v;
function first(i,c,t,lab){
 const {book,k,show}=c,base=pass[book],alt=pass[1-book],tag='AB'[book],other='AB'[1-book];
 const u=i===0?map(t,0,.72):i===2?map(t,.02,.77):1;
 const markAt=i===0?(u<1?Math.round(6*u):Math.round(mix(6,k,map(t,.72,1)))):i===2?Math.round(mix(k>2?0:6,k,u)):k;
 const s=sum[markAt],p=base[markAt],a=s-p,x=col1(markAt),yS=alt1(s),yP=alt1(p);
 let g=top('Kháng thể cùng đích X','Cùng thang cộng  ·  đơn vị quy ước');
 g+=lineV(596,70,432)+L(75,79,'Tín hiệu',17,stone)+R(567,79,'Bảy mốc quan sát',17,stone);
 const topPts=sum.map((v,j)=>[col1(j),alt1(v)]),pts=base.map((v,j)=>[col1(j),alt1(v)]);
 const baseline=[[col1(6),369],[col1(0),369]];
 const pathPts=rows=>'M'+rows.map(v=>v.join(' ')).join('L');
 const split=show?(i===1?map(t,.08,.83):1):0;
 const cover=i===4?map(t,.1,.72):0;
 const panel=show?(1-.72*cover):0;
 g+=rpoly(topPts.concat(baseline),'none',0,'#eee7db');
 // A moving line separates the stacked contributions. Its final location follows the data.
 const edges=pts;
 if(show){
  g+=mask('va1fill',69,90,510*split,289,ghost(rpoly(topPts.concat(edges.slice().reverse()),'none',0,'#f8ddc7')+rpoly(edges.concat(baseline),'none',0,'#cce8df'),panel))
 }
 g+=range(6,j=>lineH(75,567,alt1(20*j),1.1,j?'#d0c8bc':stone)+R(61,alt1(20*j)+6,20*j,16,stone));
 g+=range(7,j=>line(col1(j),alt1(100),col1(j),369,'#c9c2b8',1,dash));
 g+=lineV(75,104,369,1.5,stone);
 if(show){
  g+=mask('va1dots',68,92,510*split,285,ghost(poly(edges,teal,3)+edges.map(([xc,yc],j)=>spot(xc,yc,i===3&&j===6?3:5.7,teal)).join(''),panel));
  if(i===3){
   const ov=alt.map((v,j)=>[col1(j),alt1(v)]);
   g+=ghost(poly(ov,plum,2.7,'stroke-dasharray="8 5"')+ov.map(([xx,yy],j)=>diamond(xx,yy,j===6?3:6,plum)).join(''),map(t,.08,.65))
  }
 }
 g+=poly(topPts,stone,1.5,dash)+drawLine(pathPts(topPts),i===0?u:1,ink,3.4);
 g+=topPts.map(([a,b],j)=>touch('k',j,mark(a,b,6.1,ink)+hitBox(a-16,b-14,32,28))).join('');
 // Each reading uses an observed integer period, never a value interpolated between measurements.
 g+=line(x,yS,x,369,ink,9,'opacity=".13"')+line(x,yS,x,369,ink,1.8);
 if(show){
  g+=ghost(line(x,369,x,yP,teal,6)+line(x,yP,x,yS,brick,6)+spot(x,yP,i===3&&markAt===6?3:8.5,teal),panel*map(split,Math.max(0,(x-80)/510),(x-58)/510));
  if(i===3)g+=ghost(line(x,yP,x,alt1(alt[markAt]),plum,3,dash)+diamond(x,alt1(alt[markAt]),markAt===6?3:8.5,plum),map(t,.45,.86))
 }
 g+=mark(x,yS,7.8,ink)+ring(x,yS,11.5,ink)+range(7,j=>pick(col1(j)-23,384,46,36,'K'+j,'k',j,j===markAt,ink));
 if(i===0){
  const u=map(t,.05,.55);
  g+=drawLine('M75 95V89H239V95',u,umber,2.8);
  g+=range(3,j=>ghost(ring(col1(j),104,15,umber,.7),map(t,.04+j*.19,.18+j*.19)))
 }
 if(i===2){
  g+=line(75,alt1(96),mix(75,567,map(t,.05,.55)),alt1(96),plum,2,dash);
  g+=line(75,alt1(36),mix(75,567,map(t,.40,.93)),alt1(36),plum,2,dash)
 }
 if(!show&&i>=1&&i!==2){
  const n=delta(t,.03,.97)*6,lo=Math.min(5,Math.floor(n));
  g+=ring(col1(n),alt1(mix(sum[lo],sum[lo+1],n-lo)),13,umber)
 }
 g+=L(617,81,'K'+markAt+'  ·  Hồ sơ '+tag,20,ink,700);
 const sy=112,hi=134;
 g+=patch(617,sy,33,hi,paper2,wire,6)+row(617,sy+hi-hi*s/100,33,hi*s/100,5,stone);
 if(show)g+=ghost(row(617,sy+hi-hi*s/100,33,hi*a/100,2,brick)+row(617,sy+hi-hi*p/100,33,hi*p/100,2,teal),split);
 g+=reg(665,132,148,'Tổng',s)+lineH(665,813,147);
 g+=L(665,174,'Tự tạo',17,brick,650)+R(813,174,show?a:'?',19,brick,730);
 g+=L(665,214,'Nhận sẵn',17,teal,650)+R(813,214,show?p:'?',19,teal,730);
 if(lab)g+=L(665,243,show?(p+' + '+a+' = '+s):'Tổng đã biết',16,stone);
 g+=lineH(617,815,264);
 if(i===3&&show){
  g+=diamond(629,292,8,plum)+L(648,298,'Hồ sơ '+other+'  ·  K'+markAt,18,plum,700);
  g+=ghost(reg(617,333,196,'Tự tạo',s-alt[markAt],brick)+reg(617,368,196,'Nhận sẵn',alt[markAt],teal)+reg(617,403,196,'Tổng',s),map(t,.28,.72))
 }else{
  if(i===0){
   g+=L(617,295,'Ba tổng đầu',18,ink,700)+range(3,j=>{
    const p=base[j],xx=618+68*j;
    return ghost(row(xx,312,54,67,5,stone)+(show?row(xx,312,54,.67*(100-p),2,brick)+row(xx,379-.67*p,54,.67*p,2,teal):'')+T(xx+27,405,'K'+j,17,ink,680),map(t,.02+j*.19,.22+j*.19))
   })
  }else if(i===2){
   g+=L(617,297,'Hai đường gợi ý',18,plum,700)+ghost(reg(617,336,196,'Tổng cần tìm',96,plum),map(t,.01,.45))+ghost(reg(617,373,196,'Phần dưới',36,plum),map(t,.38,.81));
   if(lab)g+=L(617,410,'Cùng ở một kỳ nào?',17,stone)
  }else if(i===4||!show){
   g+=L(617,296,'Nếu chỉ biết tổng',18,ink,670)+band(617,319,197,53,s+'  =  ?  +  ?',paper2,ink,22);
   if(lab)g+=T(715,409,'Tìm hai cách tách',17,stone)
  }else{
   g+=L(617,295,'Nguồn kháng thể',18,ink,700)+stemY(641,335,.76,brick)+L(674,341,'Cơ thể tạo',17,brick,660)+stemY(641,391,.76,teal)+L(674,397,'Nhận sẵn',17,teal,660)
  }
 }
 g+=lineH(23,817,443)+L(24,486,'Hồ sơ',18,ink,680);
 g+=pick(96,459,67,40,'A','book',0,!book,teal,18)+pick(173,459,67,40,'B','book',1,!!book,teal,18);
 g+=pick(266,459,149,40,'Chỉ tổng','show',0,!show,ink,18)+pick(425,459,161,40,'Tách nguồn','show',1,!!show,ink,18);
 g+=R(813,485,'Kéo thước · K0–K6',17,stone);
 const part=show?'Nhận sẵn '+p+', tự tạo '+a+' đơn vị. Đọc phần trên bằng hiệu hai độ cao.':'Hai nguồn đang ẩn. Chỉ thấy tổng chưa biết mỗi phần.';
 const look='**K'+markAt+' · '+tag+'.** Tổng '+s+' đơn vị. '+part+' '+(i===3&&show?'Nét đứt tím là phần nhận sẵn ở hồ sơ '+other+'. Tổng của hai hồ sơ trùng nhau.':i===4?'Khi nét phân vùng mờ đi, số tổng vẫn giữ nguyên.':'Các đường giữa mốc chỉ để dẫn mắt.');
 return {svg:g,look}
}
const ruler1=({x})=>({k:Math.round(cap((x-75)/82,0,6))});
session(1,3,[7,13],{
 label:'Một đường tổng, hai nguồn kháng thể',
 goal:'Tổng kháng thể đứng yên có đồng nghĩa cơ thể chưa tự tạo thêm? Dò từng mốc, đổi hồ sơ rồi tìm hai cách tách cùng một đường tổng.',
 source:'CDC phân biệt kháng thể nhận sẵn với đáp ứng do chính hệ miễn dịch của người nhận tạo ra. Trên đồ thị tự vẽ này, hai phần của cùng một đại lượng cộng được theo giả thiết. A và B là hai cách phân bổ giả định. Khoảng giữa hai mốc và đơn vị tín hiệu đều quy ước.',
 limit:'Không dùng quy tắc cộng này cho mọi kết quả xét nghiệm. Số chữ Y chỉ minh họa nguồn, không đếm phân tử. Đường tổng chưa đo trực tiếp trí nhớ miễn dịch hay xác suất mắc bệnh.',
 related:[2,9],preview:[3,{book:0,k:2,show:1}],
 controls:[['book','Hồ sơ giả định',['A','B'],0],['k','Kỳ đang đọc',0,6,1,2],['show','Thông tin hiện trên đồ thị',['Chỉ tổng','Tách hai nguồn'],1]],
 point:(q)=>within(q,53,89,589,376)?ruler1(q):null,
 drag:q=>within(q,53,89,589,376)?ruler1:null,
 steps:[
 frame('Nhìn đoạn nằm ngang','Chọn **Chỉ tổng**. Chạy pha hoặc kéo thước qua K0, K1, K2. Mỗi mốc đều đọc 100. Một người cho rằng đoạn nằm ngang chứng tỏ kháng thể nhận sẵn vẫn nguyên vẹn. Em có thể kết luận được gì ngay trên đường này?','Vẽ ba điểm ngang hàng ở 100. Ghi cạnh trục tung đại lượng đã đo. Dưới mỗi điểm để hai chỗ trống cho hai nguồn.',quiz('Khi tổng từ K0 đến K2 không đổi, suy ra điều gì?','Chênh của tổng bằng 0','Mỗi nguồn đều giữ nguyên','Chưa có đáp ứng tự tạo','Nếu một phần giảm đúng bằng mức tăng của phần kia, tổng vẫn không đổi. Đoạn ngang mô tả tổng, chưa xác định riêng từng nguồn.','Thử tách hai nguồn ở K0 và K2 rồi nhìn vị trí đường phân cách.','Một lượng tự tạo tăng có thể bù đúng lượng nhận sẵn đã giảm.')),
 frame('Đọc độ dày từng dải','Bật **Tách nguồn**. Dải dưới tính từ 0 là phần nhận sẵn. Dải phía trên dày bằng tổng trừ phần nhận sẵn. Màu chỉ nguồn hình thành kháng thể. Kéo đến một kỳ khác và đọc cả hai số cùng lúc.','Giữ trục tung, tô từ 0 tới ô vuông rồi từ đó lên chấm tròn. Viết phép trừ cạnh dải trên.',(_,c)=>{
  const s=sum[c.k],p=pass[c.book][c.k];
  return test('Ở K'+c.k+', tổng '+s+' đơn vị, trong đó '+p+' đơn vị nhận sẵn. Phần tự tạo là bao nhiêu?',s-p,'đơn vị','Độ dày dải trên là {{'+s+' − '+p+' = '+(s-p)+'}} đơn vị. Lấy nó cộng lại với '+p+' để kiểm.','Đường tròn đánh dấu tổng. Trừ phần dưới từ tổng, đừng cộng thêm phần dưới lần nữa.')
 }),
 frame('Khôi phục kỳ bị xóa','Tìm một kỳ ở hồ sơ A mà phần tự tạo vẫn lớn hơn phần nhận sẵn. Ở lần đọc này ta biết cả hai thành phần nên có thể đi ngược tìm tên kỳ. Đổi bằng dãy nút K hoặc kéo trong đồ thị.','Chia một đoạn 96 thành hai đoạn 36 và 60. Dóng đầu đoạn dưới tới ô vuông phù hợp trên hồ sơ A.',set('Bật Tách nguồn, chọn A. Đặt thước tại kỳ có tổng 96 và phần tự tạo 60 đơn vị.','k',3,'Ở A, lượng nhận sẵn cần là {{96 − 60 = 36}}. K3 có đúng cặp ấy. Ở K4 cũng có 60 tự tạo nhưng tổng chỉ còn 84.','Hãy tìm kỳ vừa có chấm tổng ở 96 vừa có ô vuông ở 36.',{book:0,show:1})),
 frame('Chồng hai cách tách','Bật Tách nguồn. Nét đứt tím là phần nhận sẵn ở hồ sơ còn lại. Đổi A sang B và nhìn riêng nét tổng. Nếu hai phần nhận sẵn khác nhau, phần tự tạo phải khác theo chiều nào?','Đặt hai dấu khác nhau tại cùng một kỳ cho phần nhận sẵn của A và B. Chỉ vẽ một chấm tổng. Kẻ hai đoạn từ mỗi dấu lên chấm chung.',(_,c)=>{
  const j=c.k,a=pass[0][j],b=pass[1][j];
  return test('Ở K'+j+', A nhận sẵn '+a+', B nhận sẵn '+b+' đơn vị. Cùng tổng. B tự tạo nhiều hơn A bao nhiêu?',a-b,'đơn vị','Trừ hai biểu thức {{(tổng − '+b+') − (tổng − '+a+')}}. Hai số tổng triệt tiêu. Kết quả bằng '+(a-b)+' đơn vị, ngược chiều chênh lệch phần nhận sẵn.','Bớt một đơn vị ở dải dưới mà giữ nguyên tổng thì phải thêm một đơn vị ở dải trên.')
 }),
 frame('Che nguồn, thử bác kết luận','Chuyển về Chỉ tổng và bấm luân phiên A, B. Khi mọi mốc trùng nhau, cần thêm loại dữ liệu nào mới phân biệt được hai hồ sơ? Ghi một câu giới hạn vào sổ rồi sang hình cấu trúc của kháng thể.','Giữ nguyên đường tổng. Ẩn mẫu và tự vẽ hai đường phân cách khác nhau cùng nằm dưới đường tổng. So với A, B rồi ghi điều không thể suy ra.',quiz('Dữ liệu nào tách được hai cách giải thích đang có nếu chỉ còn đường tổng?','Lượng nhận sẵn tại K2','Thêm một bản sao của bảy số tổng','Đổi K thành tên tháng trên trục','Ở K2, A có 54 và B có 36 đơn vị nhận sẵn. Với đúng hai giả thuyết này, một dữ kiện riêng về nguồn ở K2 đủ phân biệt. Nó vẫn không phải số tế bào nhớ.','Bản sao mang lại cùng thông tin. Cả A lẫn B đều phù hợp bảy số tổng.','Đổi cách gọi không thêm dữ liệu về nguồn và độ dài thật của một kỳ chưa được cho.'))
 ],
 sketch:{phase:2,values:{book:0,k:3,show:1},prompt:'Theo hồ sơ A. Dựng bốn ô vuông đầu tiên của ranh giới giữa hai nguồn. Các mốc nằm dưới đường tổng.',pins:[0,1,2,3].map(j=>['K'+j+' · nhận sẵn '+pass[0][j],col1(j),alt1(pass[0][j]),14]),answer:'Các ô vuông thấp dần dù ba tổng đầu bằng nhau. Phần nhận sẵn giảm được bù bởi phần tự tạo tăng.'},scene:first
});

// 2. IgG as linked domains. A long chain continues through the hinge.
// Coordinates below are a topological diagram, not atom positions.
const Hcol='#75518a',Lcol='#11766f',Hedge='#493459',Ledge='#104b48',amber='#b46913';
function lobe(x,y,w,h,col,edge,tip=false){
 let s=path('M-8 -29 Q-14 -27 -15 -17 L-14 12 Q-15 27 -6 30 Q0 33 8 29 C15 25 15 18 14 8 L15 -15 Q13 -31 -1 -30Z',edge,1.9,col);
 s+=path('M-8 20 Q-12 9 -8 -9 Q-7 -21 -2 -22','#ffffff82',3.5);
 s+=path('M5 24 Q10 17 9 4 L10 -10',edge,2.3,'none','opacity=".49"');
 if(tip)s+=path('M-14 -17Q-13 -31 -6 -30L-1 -34L4 -28Q12 -31 15 -17Q2 -19 -2 -15Z',umber,1.7,sun);
 return group(s,'translate('+x+' '+y+') scale('+(w/30)+' '+(h/60)+')')
}
const ix=249,iy=272;
function armPt(s,a,d,h){
 const k=a*Math.PI/180;
 return [ix+s*(19+d*Math.cos(k)+h*Math.sin(k)),iy+d*Math.sin(k)-h*Math.cos(k)]
}
const heavy=show=>show===2?.22:1,light=show=>show===1?.20:1;
function igArm(s,a,c,i,t){
 const col=s<0?0:1,adorn=(c.focus===col),micro=i===3?map(t,.1,.68):1;
 let H=path('M0 8V-154',Hedge,6)+lobe(0,-64,31,63,Hcol,Hedge)+lobe(0,-139,31,65,Hcol,Hedge,true);
 let E=path('M39 -43L39 -149',Ledge,5)+lobe(39,-64,30,63,Lcol,Ledge)+lobe(39,-139,30,65,Lcol,Ledge,true);
 let sband=path('M15 -49 H24',umber,4);
 // Outline is kept at the same coordinates when a chain is dimmed.
 const glyph=ghost(H,heavy(c.layer))+ghost(E,light(c.layer))+sband;
 let b=ghost(glyph,i===0?.20+.80*map(t,.26,.82):1);
 if(i===0){
  b+=ghost(drawLine('M0 3 V-157',map(t,.26,.65),'#ffeac8',3.4)+drawLine('M39 -43V-157',map(t,.54,.90),'#fffada',3.4),1-map(t,.91,1))
 }
 if(i===1){
  const trH=map(t,.03,.43),trL=map(t,.22,.64);
  if(c.layer!==2)b+=ghost(drawLine('M0 -156 V3',trH,'#fff1c1',3.4)+dot(0,-156+159*trH,4,'#fff1c1',Hedge,1.4),1-map(t,.77,1));
  if(c.layer!==1)b+=ghost(drawLine('M39 -156 V-43',trL,'#fffbcb',3.2)+dot(39,-156+113*trL,4,'#fffbcb',Ledge,1.4),map(t,.13,.27)*(1-map(t,.81,1)))
 }
 b+=ghost(path('M4 -170 Q11 -179 20 -175 Q29 -179 35 -170','#744418',3.2,'none')+dot(19.5,-174,5,sun,umber,1.8),i===0?map(t,.68,.88):1);
 const selected=adorn||i===2||i===4;
 if(selected)b+=ghost(path('M-19 -167 Q19 -197 58 -167',brick,3.2),i===4?map(t,s<0?.05:.48,s<0?.47:.89):micro);
 if(adorn)b+=ghost(row(-24,-192,87,103,23,'none',brick,2.1,'stroke-dasharray="6 5"'),micro);
 return touch('focus',col,group(hitBox(-23,-190,80,165)+b,'translate('+(ix+s*19)+' '+iy+') rotate('+(s*a)+') scale('+s+' 1)'))
}
function igFc(c,i,t){
 let s='';
 for(const side of [-1,1]){
  let a=path('M'+(ix+side*19)+' '+(iy+3)+' Q'+(ix+side*29)+' 320 '+(ix+side*17)+' 385',Hedge,6);
  let p=ix+side*24;
  a+=lobe(p,321,32,61,Hcol,Hedge)+lobe(ix+side*16,391,32,60,Hcol,Hedge);
  s+=ghost(a,heavy(c.layer)*(i===0?.2+.8*map(t,0,.37):1))
 }
 s+=line(ix-18,271,ix+18,271,umber,3.5)+line(ix-18,278,ix+18,278,umber,3.5);
 if(c.focus===2)s+=ghost(row(ix-49,285,98,143,30,'none',brick,2,dash),i===3?map(t,.08,.67):1);
 return touch('focus',2,hitBox(ix-53,286,106,145)+s)
}
function inset2(c,i,t,lab){
 const fc=c.focus===2,both=c.layer===0,focus=['Fab trái','Fab phải','Fc'][c.focus];
 const area=[fc?lilac:grass,fc?Hedge:pine];
 const letter=(x,y,v,d,col)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+col+'" font-weight="700" font-size="18">'+v+'<tspan dy="4" font-size="13">'+d+'</tspan></text>';
 let s=patch(490,69,325,260,paper,wire,18)+L(509,99,focus+' · nhìn gần',19,area[1],700);
 let H='',E='',glow='';
 const dir=c.focus===1?1:-1;
 if(!fc){
  const xH=652-dir*33,xL=652+dir*33;
  H+=line(xH,146,xH,260,Hedge,7)+lobe(xH,177,52,70,Hcol,Hedge,true)+lobe(xH,261,52,68,Hcol,Hedge);
  E+=line(xL,146,xL,260,Ledge,7)+lobe(xL,177,52,70,Lcol,Ledge,true)+lobe(xL,261,52,68,Lcol,Ledge);
  if(lab)glow+=letter(xH,184,'V','H',c.layer===2?Hedge:paper)+letter(xL,184,'V','L',c.layer===1?Ledge:paper)+letter(xH,268,'C','H1',c.layer===2?Hedge:paper)+letter(xL,268,'C','L',c.layer===1?Ledge:paper);
  glow+=path('M634 143Q643 135 652 140Q661 135 670 143',umber,3.5)+dot(652,139,6,sun,umber,2);
  glow+=path('M587 145Q652 103 718 145',brick,2.6);
  if(lab)glow+=L(504,155,'Đầu',17,brick,700)+L(504,177,'gắn',17,brick,700)+arr(549,160,585,143,brick,1.9,7);
  if(lab)glow+=R(798,205,'Biến',16,ink)+R(798,227,'đổi',16,ink)+poly([[715,146],[726,146],[726,207],[715,207]],stone,1.8);
  if(lab)glow+=R(798,270,'Hằng',16,ink)+R(798,292,'định',16,ink)+poly([[715,233],[726,233],[726,293],[715,293]],stone,1.8)
 }else{
  for(let s of [-1,1]){
   let x=652+s*41,x2=652+s*26;
   H+=line(x,164,x2,252,Hedge,7)+lobe(x,164,50,68,Hcol,Hedge)+lobe(x2,251,50,69,Hcol,Hedge);
   if(lab)glow+=letter(x,171,'C','H2',c.layer===2?Hedge:paper)+letter(x2,258,'C','H3',c.layer===2?Hedge:paper)
  }
  if(lab)glow+=T(652,314,'Hai đoạn H, mỗi đoạn hai miền',16,Hedge,640)
 }
 const drawing=ghost(H,heavy(c.layer))+ghost(E,light(c.layer))+glow;
 if(i===3){
  const u=map(t,.08,.72);
  s+=group(drawing,'translate(652 211) scale('+mix(.60,1,u)+') translate(-652 -211)',.18+u*.82)
 }else s+=drawing;
 s+=lineH(494,813,349)+L(494,376,'Trên thẻ · '+c.count+' hình phân tử',17,stone,680);
 s+=range(c.count,j=>{
  const x=523+65*j,u=i===2?map(t,.13*j,.33+.13*j):1;
  return ghost(stemY(x,410,.94,Hcol)+dot(x-18,391,5,sun,umber,1.4)+dot(x+18,391,5,sun,umber,1.4),.17+.83*u)
 });
 return s
}
function second(i,c,t,lab){
 const a=42+(i===1?6*Math.sin(2*Math.PI*t):0);
 let g=top('Một IgG điển hình','Các miền trên hình chữ Y  ·  sơ đồ');
 const left=armPt(-1,a,19.5,168),right=armPt(1,a,19.5,168);
 if(lab){
  g+=L(26,90,'Fab trái',18,ink,700)+R(471,90,'Fab phải',18,ink,700);
  g+=poly([[61,99],[61,109],left],stone,1.5)+poly([[434,99],[434,109],right],stone,1.5);
  g+=L(37,296,'Bản lề',18,umber,670)+poly([[112,291],[162,291],[223,276]],umber,1.8);
  g+=L(377,386,'Fc',20,Hedge,720)+line(366,380,299,380,Hedge,1.7);
  g+=L(36,390,'H · nặng',17,Hedge,650)+L(36,417,'L · nhẹ',17,pine,650)
 }
 g+=igFc(c,i,t)+igArm(-1,a,c,i,t)+igArm(1,a,c,i,t);
 if(i===1){
  const u=map(t,.38,.95);
  g+=arc(ix,iy,77,Math.PI*1.30,Math.PI*1.70,amber,2,dash)+guide(ix,274,28+5*Math.sin(Math.PI*u),amber);
  if(c.layer!==2)for(const dir of [-1,1]){
   const x=ix+dir*19;
   g+=ghost(drawLine('M'+x+' '+iy+' L'+x+' 411',u,'#ffe6a4',3.3)+dot(x,iy+(411-iy)*u,4,'#fff2d2',Hedge,1.2),map(t,.32,.46)*(1-map(t,.94,1)))
  }
 }
 if(i===3){
  const [x,y]=c.focus===0?left:c.focus===1?right:[ix,348];
  const target=c.focus===0?[488,108]:c.focus===1?[488,160]:[488,282];
  const d=c.focus===0?'M'+x+' '+y+' Q245 90 '+target.join(' '):'M'+(x+44)+' '+y+' L'+target.join(' ');
  g+=drawLine(d,map(t,0,.42),brick,2)
 }
 if(i===4){
  const u=map(t,.05,.87);
  g+=drawLine('M'+(left[0]+14)+' '+(left[1]-35)+' Q249 75 '+(right[0]-14)+' '+(right[1]-35),u,brick,2.2);
  if(lab)g+=ghost(band(172,68,154,33,'Cùng đặc hiệu',peach,brick,16),map(t,.23,.57))
 }
 g+=inset2(c,i,t,lab);
 g+=lineH(22,818,446)+pick(21,461,89,39,'Cả hai','layer',0,!c.layer,ink)+pick(119,461,85,39,'Nặng','layer',1,c.layer===1,Hedge)+pick(213,461,76,39,'Nhẹ','layer',2,c.layer===2,teal);
 g+=R(479,487,'Soi vùng',17,stone);
 g+=pick(493,461,105,39,'Fab trái','focus',0,c.focus===0,brick)+pick(606,461,109,39,'Fab phải','focus',1,c.focus===1,brick)+pick(723,461,91,39,'Fc','focus',2,c.focus===2,brick);
 const note=['Đường tím qua bản lề nối mỗi tay với thân. Đường lục chỉ ở tay.','Chuyển động gợi tính linh hoạt của bản lề. Số chuỗi không đổi.','Thẻ nhỏ đếm những phân tử riêng. Hình lớn giải thích cấu trúc của một hình nhỏ.','Chọn hai vùng Fab rồi chọn Fc để so thành phần. V là miền biến đổi, C là miền hằng định.','Hai chóp vàng có thể nhận cùng kiểu epitope. Số chóp không đếm số loại đích.'][i];
 return {svg:g,look:'**'+['Fab trái','Fab phải','Fc'][c.focus]+'.** '+(c.focus===2?'Hai đoạn hằng định của chuỗi nặng tạo phần thân.':'V ở chuỗi nặng và V ở chuỗi nhẹ cùng góp vào một vị trí gắn.')+' '+note}
}
session(2,2,[93,26],{
 label:'Hai đầu gắn trên một chữ Y',
 goal:'Lần theo từng chuỗi của một IgG. Trước khi đếm, hãy phân biệt số chuỗi, số miền, số vị trí gắn và số kiểu đích có thể được nhận diện.',
 source:'Vẽ lại sơ đồ cấu trúc IgG điển hình theo Immunobiology của Janeway và cộng sự, các mục 3-1 đến 3-3 về cấu trúc và mục 3-8 về vùng kháng nguyên được nhận diện. H là chuỗi nặng, L là chuỗi nhẹ. V và C là miền biến đổi và hằng định. Chỉ số nhỏ bên dưới cho biết miền thuộc chuỗi nào. Một chấm vàng giữa hai miền V đánh dấu chung một vị trí gắn.',
 limit:'Sơ đồ tô miền, không theo tỷ lệ không gian. Nét vàng ngang gợi liên kết giữa các chuỗi, không biểu diễn số liên kết thật. Đã lược phần đường. Hai tay cùng đặc hiệu là giả định của IgG đơn phân điển hình ở đây. Hai vị trí có sẵn chưa nói có bao nhiêu đích đang gắn.',
 related:[1,3,5],preview:[3,{focus:1,count:3,layer:0}],
 controls:[['layer','Chuỗi muốn lần theo',['Cả nặng và nhẹ','Chuỗi nặng H','Chuỗi nhẹ L'],0],['focus','Khung nhìn gần',['Fab trái','Fab phải','Fc'],0],['count','Số phân tử trên thẻ nhỏ',1,5,1,3,'hình']],
 steps:[
 frame('Đếm theo chuỗi liên tục','Chạy pha để lần theo hai đường tím từ thân lên hai cánh tay. Mỗi tay còn có một đường lục ngắn hơn. Một khối tròn dài là một miền của chuỗi. Đi qua nhiều miền chưa có nghĩa là đổi chuỗi.','Vẽ hai nét dài đặt cạnh nhau rồi tách thành hai nhánh. Thêm một nét ngắn ngoài mỗi nhánh. Chọn lần lượt Nặng, Nhẹ và kiểm độ dài nét vẽ.',(_,c)=>test('Thẻ nhỏ có '+c.count+' phân tử IgG. Có tất cả bao nhiêu chuỗi nặng trên thẻ?',2*c.count,'chuỗi nặng','Một IgG có hai chuỗi nặng. Thẻ có {{2 × '+c.count+' = '+(2*c.count)+'}} chuỗi nặng. Hình lớn chỉ phóng to một cấu trúc.','Theo mỗi đường tím từ dưới lên trên. Mỗi đường dài là một chuỗi kể cả khi có nhiều miền.')),
 frame('Tìm điểm uốn','Chạy pha để theo hai đường sáng trên cánh tay. Đường của chuỗi nhẹ dừng trước bản lề. Đường của chuỗi nặng tiếp tục xuống thân. Hai nét ngang vàng đánh dấu cầu nối giữa hai chuỗi nặng. Tô đậm lần lượt mỗi loại chuỗi để xem chuỗi nào không đi xuống dưới bản lề.','Dựng lại cùng một thân và hai cánh ở hai góc hơi khác nhau. Giữ cho hai nét ngắn vẫn kết thúc ở tay. So với mẫu khi chạy chậm.',set('Chọn chế độ chỉ nhấn loại chuỗi có mặt ở hai cánh Fab nhưng không kéo xuống thân Fc.','layer',2,'Chuỗi nhẹ **L** chỉ tham gia ở tay trong hình này. Chuỗi nặng **H** đi qua bản lề và góp phần tạo thân.','Nếu vùng thân còn tím đậm, em vẫn đang nhấn chuỗi kéo dài tới Fc.')),
 frame('Đổi chiều phép đếm','Mỗi tay **Fab** có một vị trí gắn. Trên dãy hình nhỏ, điểm tròn vàng biểu diễn vị trí đó, không phải một kháng nguyên đang gắn. Thử đọc từ số điểm để tìm số phân tử.','Vẽ tám chấm, ghép từng đôi rồi gắn mỗi đôi với hai cánh của một chữ Y. Đếm số thân. Mở mẫu để xem có chấm nào ghép nhầm sang phân tử khác không.',set('Đặt số phân tử ở **thẻ nhỏ** sao cho tổng cộng có tám vị trí gắn kháng nguyên.','count',4,'Từng phân tử có hai tay, mỗi tay một vị trí. Chia ngược {{8 ÷ 2 = 4}} phân tử. Không cộng thêm hình phóng lớn.','Chỉ đếm các chấm vàng trên dãy hình nhỏ, mỗi hình góp hai chấm.')),
 frame('Soi đầu Fab rồi về Fc','Chọn một cánh tay ngay trên hình lớn rồi mở lại pha. Hai khối V gần đầu gắn thuộc hai chuỗi khác nhau. Đổi sang thân Fc rồi trở lại tay còn lại. Đối chiếu ký hiệu V, C trước khi nhìn màu.','Phóng một chóp trên giấy. Đặt một miền V của H cạnh một miền V của L. Vẽ một ngoặc ôm cả hai. Bên cạnh phác Fc và ghi loại miền có mặt.',quiz('Một vị trí gắn kháng nguyên điển hình ở đầu Fab do phần nào cùng tạo nên?','Hai miền V thuộc một H và một L','Hai miền C của cặp H ở thân','Hai đầu V của hai cánh cộng lại','Miền biến đổi của H và miền biến đổi của L nằm cạnh nhau trong **một** cánh. Mỗi cánh đã có một vị trí gắn.','Phần hằng định của hai H ở thân tham gia chức năng hiệu ứng. Soi lại khung Fc.','Hai cánh tách nhau trong không gian. Chỉ một cánh đã có đủ hai miền V tạo một vị trí.')),
 frame('Hai vị trí, mấy kiểu đích?','Trở về Cả hai rồi che chú thích. Chóp là vị trí gắn ở phía kháng thể. **Epitope** là vùng tương ứng ở phía kháng nguyên. Trên một IgG điển hình, hai cánh có cùng đặc hiệu.','Vẽ hai biểu tượng giống nhau cho hai vùng đích có thể được cùng một loại cánh tay nhận. Phân biệt biểu tượng nằm trên kháng nguyên và chóp nằm trên IgG.',quiz('Một IgG điển hình trong bài được vẽ với hai chóp. Vì sao chưa thể đếm thành hai loại epitope?','Hai vị trí có thể nhận cùng kiểu đích','Hai vị trí nằm trên cùng chuỗi nhẹ','Chỉ một cánh có miền biến đổi','Số vị trí đếm nơi gắn ở phía kháng thể. Số kiểu epitope hỏi về sự khác nhau của vùng được nhận trên kháng nguyên. Hai cánh tương ứng với hai bản của một kiểu vị trí trong mô hình.','Mỗi cánh có một chuỗi nhẹ riêng. Hai chuỗi giống nhau không có nghĩa chỉ có một chuỗi.','Soi lần lượt cả hai cánh. Mỗi cánh đều có cặp miền biến đổi V.'))
 ],
 sketch:{phase:0,values:{layer:0,focus:0,count:3},connect:false,prompt:'Đặt bốn mốc trên mô hình lớn. Hai mốc đầu nằm ở chấm vàng giữa hai miền V của từng cánh.',pins:[['Đầu gắn Fab trái',...armPt(-1,42,19.5,174),19],['Đầu gắn Fab phải',...armPt(1,42,19.5,174),19],['Giữa hai vạch ở bản lề',249,274,16],['Khe giữa hai miền H dưới cùng',249,391,19]],answer:'Hai đầu gắn nằm ở hai cánh khác nhau. Bản lề ở chỗ hai chuỗi nặng đi gần nhau, phía trên Fc.'},scene:second
});

// 3. Along a diagram, not through a process. The two views share a B cell.
// Evidence may be redacted. The picture never represents a material being modified.
const sugar='#306c9a',carrier='#bc5923',deepP='#8d3b18',pep='#ee9158';
const rangeTags=['BCR và D','p trên MHC II','TCR'];
function nucleus(x,y,rx,ry,kind=0){
 const rim=kind?'#7c5b91':'#397b78',light=kind?'#bfabd3':'#76b4a6';
 let n='<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+rim+'" stroke="'+light+'" stroke-width="4"/>';
 n+=range(13,j=>{
  const a=(j+1)*2.4,r=(j%4)/11+.42;
  return dot(x+rx*r*Math.cos(a),y+ry*r*Math.sin(a),j%2+1.7,light,'none',0,'opacity=".58"')
 });
 return n
}
function wall(kind=0){
 const rim=kind?Hcol:teal,tint=kind?'#eddeef':'#d7eee3',inside=kind?'#dec4e3':'#b8e1d0';
 let b=path('M0 122 Q76 130 102 184 Q125 233 99 286 Q78 325 0 338Z',rim,3.5,tint);
 b+=path('M5 131 Q70 137 94 187 Q115 237 92 279 Q71 317 6 329',inside,7);
 b+=range(16,j=>{
  const a=j*Math.PI/17-Math.PI*.49;
  return dot(12+96*Math.cos(a),230+101*Math.sin(a),j%3===1?2.6:1.5,rim,'none',1,'opacity=".40"')
 });
 b+=nucleus(43,232,38,57,kind);
 b+=path('M58 150q22 9 24 25m-22 -15 q16 11 18 28 M68 300q17 -11 18 -27',rim,2.2,'none','opacity=".48"');
 return b
}
function pBlob(x,y){
 return shift(path('M-34 1 Q-42 -13 -28 -21 Q-28 -35 -9 -31 C0 -40 14 -31 15 -24 Q35 -24 32 -8 C46 -2 36 13 30 17 C33 34 11 34 7 29 Q-7 41 -20 26 Q-39 26 -34 1Z',deepP,2.3,'#d67239')+path('M-23 -11Q-18 -25 -4 -21M17 19 Q27 15 27 7','#ffe6c6',3.6)+T(0,8,'P',21,paper,760),x,y)
}
function bCellTop(){
 let b=path('M25 321 Q41 265 115 255 Q226 236 330 310 L330 337H25Z',teal,3.4,'#d7eee3');
 b+=path('M35 319 Q47 272 119 263 Q231 247 322 315','#b8e1d0',6.4);
 b+=nucleus(173,302,56,27)+T(173,310,'B',23,paper,740);
 b+=path('M64 315q4 -23 26 -24m-17 25q0 -16 20 -18m183 12q-14 -17 -34 -8',teal,2,'none','opacity=".48"');
 return b
}
function tinyMhc(){
 let s='';
 for(const sign of [-1,1]){
  const y=sign*20;
  s+=line(463,222+y,538,222+y,teal,6);
  s+=group(lobe(0,0,23,38,'#237e77',Ledge),'translate(491 '+(222+y)+') rotate(90)');
  s+=group(lobe(0,0,25,43,'#237e77',Ledge),'translate(536 '+(222+y)+') rotate(90)');
  s+=path('M539 '+(222+y)+' Q557 '+(222+y)+' 561 '+(222+sign*32),Ledge,8);
  s+=line(711,222+y,629,222+y,Hedge,6);
  s+=group(lobe(0,0,24,44,Hcol,Hedge),'translate(677 '+(222+y)+') rotate(-90)');
  s+=group(lobe(0,0,26,48,Hcol,Hedge),'translate(621 '+(222+y)+') rotate(-90)');
  s+=line(598,222+y,589,222+sign*13,Hedge,6)
 }
 s+=line(510,202,510,242,teal,2.5)+line(648,202,648,242,Hedge,2.5);
 s+=path('M567 194Q581 203 573 212 L582 222 Q569 230 576 240 L566 251',deepP,9)+path('M567 194Q581 203 573 212 L582 222 Q569 230 576 240 L566 251',pep,5);
 s+=path('M588 209 L581 214M588 235L581 230',Hedge,2.7);
 return s
}
function third(i,c,t,lab){
 const redacted=c.note===1,who=c.note===2,m=c.seen;
 let g=top('Nhận diện liên kết','Hai góc nhìn  ·  mô hình kinh điển');
 g+=lineV(348,63,343)+L(25,83,'1  ·  B nhận phần đường',18,ink,700)+L(367,83,'2  ·  Bên trình diện và T hỗ trợ',18,ink,700);
 const focusB=who?wall(0).replaceAll(teal,stone).replaceAll('#d7eee3','#eeebdf').replaceAll('#b8e1d0','#dcd3bf').replaceAll('#397b78','#63666c').replaceAll('#76b4a6','#a29c92'):wall(0);
 g+=bCellTop()+shift(focusB,367,0)+group(wall(1),'translate(815 0) scale(-1 1)');
 g+=T(410,240,who?'?':'B',24,paper,750)+T(772,228,'T',24,paper,750)+T(772,255,'CD4',16,paper,660);
 // Immunoglobulin symbol embedded at the membrane. Its right tip faces D.
 let y=path('M124 260V212L95 180M124 212L164 169',pine,9)+path('M118 216L86 185 M130 216L171 176',teal,5);
 y+=line(118,245,118,258,Ledge,2.4)+line(130,244,130,258,Ledge,2.4);
 y+=dot(164,169,5,amber,paper,1.3);
 if(i===0)y+=drawLine('M124 260V212L164 169',map(t,0,.67),sun,3);
 g+=touch('zone',0,hitBox(83,172,85,88)+y);
 const dx=[92,119,146,173,200],dy=[144,156,144,156,144];
 g+=poly(dx.map((x,j)=>[x,dy[j]]),sugar,5.5);
 g+=touch('zone',0,range(dx.length,j=>hex(dx[j],dy[j],15.2,sugar,j%2?'#afcde6':'#deebfb')+dot(dx[j],dy[j],4,sugar)));
 g+=line(213,144,236,147,carrier,5)+pBlob(269,148);
 if(redacted)g+=dot(225,145,17,paper,stone,1.8,dash)+T(225,152,'?',20,ink,720);
 if(who)g+=guide(410,232,27,paper);
 g+=tinyMhc()+touch('zone',1,hitBox(475,184,104,76))+touch('zone',2,hitBox(583,184,123,76));
 if(lab){
  g+=L(91,117,'Đường D',17,sea,680)+T(268,105,'Protein',16,deepP,680);
  g+=L(31,226,'BCR',17,pine,700)+arr(73,220,109,208,teal,1.7,7);
  g+=T(520,142,'MHC II',18,teal,740)+arr(520,153,525,185,teal,1.8,7);
  g+=T(653,142,'TCR',18,Hedge,710)+arr(653,153,641,185,Hedge,1.8,7);
  g+=T(572,302,'Peptide p từ P',18,deepP,700)+arr(572,278,572,257,carrier,1.8,7);
  g+=T(572,326,'ở phía trình diện',16,stone)
 }
 const show=i===0?map(t,.18,.67):i===1?map(t,.12,.58):i===2?map(t,.23,.79):i===3?map(t,.02,.52):1;
 if(c.zone===0)g+=ghost(guide(164,169,25,umber),show);
 if(c.zone===1)g+=ghost(row(465,174,121,94,14,'none',umber,2.4,dash),show);
 if(c.zone===2)g+=ghost(row(588,174,127,94,14,'none',umber,2.4,dash),show);
 if(i===0){
  g+=ring(164,169,10+19*(1-show),deepP,show);
  const u=map(t,.00,.69);
  g+=dot(124+40*cap((u-.5)*2),260-48*cap(u*2)-43*cap((u-.5)*2),6,sun,deepP,1.7)
 }
 if(i===1){
  const zoom=map(t,.05,.76);
  g+=ghost(guide(269,148,39,brick),map(t,.01,.45));
  // A reader's optical cue follows the annotation, never the molecules.
  const start=shift(dot(0,0,15,'#fffbf3e6',deepP,1.8)+path('M-7 0h14m-7 -7v14',deepP,2.1),300+253*zoom,177+62*zoom-55*Math.sin(zoom*Math.PI));
  g+=ghost(start,Math.sin(Math.PI*zoom)*.84)
  g+=ghost(guide(572,222,35,brick),map(t,.41,.81));
 }
 if(i===2){
  g+=drawLine('M707 202H641L600 202L587 212',map(t,.05,.58),'#fde6bc',2.8);
  g+=drawLine('M707 242H641L600 242L587 232',map(t,.19,.77),'#fde6bc',2.8);
  g+=ring(585,222,22,umber,map(t,.59,.94))
 }
 if(i===3){
  g+=ghost(guide(225,145,21,brick),map(t,.05,.47))+ghost(guide(410,232,32,who?sun:paper),map(t,.47,.86));
  if(lab)g+=ghost(T(262,222,redacted?'Thiếu liên hệ':'Cùng thẻ',16,redacted?brick:stone),map(t,.11,.47))
 }
 g+=lineH(22,818,351)+L(24,380,'10 sơ đồ khác',18,ink,700);
 g+=L(24,406,'D và p cùng cột?',16,stone,550)+L(24,430,'Có cả hai  ·  '+m,17,plum,680);
 g+=R(295,389,'D  ·  7 hình',16,sea,680)+R(295,423,'p  ·  6 hình',16,deepP,680);
 g+=range(10,j=>{
  const x=322+51*j,yesD=j<7,yesP=j<m||j>=7&&j<13-m;
  const u=i===4?map(t,j*.067,j*.067+.31):i===5?map(t,(9-j)*.065,(9-j)*.065+.31):1;
  const pair=yesD&&yesP,out=!yesD&&!yesP,col=i===5&&out?brick:pair?plum:wire;
  let s=row(x-5,362,42,75,8,pair?lilac:out&&i===5?rose:paper,col,pair||out&&i===5?2:1.4);
  s+=yesD?hex(x+16,382,12,sea,'#b7d3eb'):line(x+10,382,x+22,382,muted,2.6);
  s+=yesP?path('M'+(x+8)+' 420l8 -14 8 14',carrier,6):line(x+10,416,x+22,416,muted,2.6);
  return ghost(s,.12+.88*u)
 });
 g+=lineH(22,818,449);
 g+=pick(21,462,121,39,'BCR và D','zone',0,c.zone===0,teal,16)+pick(149,462,139,39,'p và MHC II','zone',1,c.zone===1,teal,16)+pick(295,462,83,39,'TCR','zone',2,c.zone===2,Hedge,16);
 g+=pick(413,462,126,39,'Phiếu đủ','note',0,c.note===0,ink,16)+pick(546,462,140,39,'Thiếu D–P','note',1,c.note===1,ink,16)+pick(693,462,122,39,'Thiếu bên B','note',2,c.note===2,ink,16);
 const part=['BCR thuộc về B, nhận phần đường D.','Peptide p từ P nằm trên MHC II của bên trình diện.','TCR ở T hỗ trợ nhận cả phức hợp p với MHC II.'][c.zone];
 const desc=['Phiếu ghi D gắn với P và cả hai hình cùng một B.','Dấu hỏi che thông tin liên kết D–P. Ta chưa biết mối liên hệ.','Dấu hỏi che danh tính bên trình diện. Không biết có đúng B ở hình đầu.'][c.note];
 return {svg:g,look:'**'+rangeTags[c.zone]+'.** '+part+' '+desc+(i>=4?' Mỗi cột nhỏ là một sơ đồ khác. Gạch ngang nghĩa là không có ký hiệu đó trong bản vẽ.':'')}
}
session(3,4,[31,7,26],{
 label:'B nhận đường, T đọc thông tin nào?',
 goal:'Tìm hai vùng tiếp xúc trên một sơ đồ vaccine liên hợp. Thử che bằng chứng nối chúng rồi tự dựng lại những gì còn kết luận được.',
 source:'Mô hình kinh điển về nhận diện liên kết ở lympho B và T hỗ trợ. BCR là thụ thể của B, TCR là thụ thể của T. D là phần đường của kháng nguyên liên hợp. P là protein mang và p là peptide có nguồn gốc từ P. Phần đếm bên dưới là mười sơ đồ giả định khác, mỗi sơ đồ chỉ được tính một lần.',
 limit:'Hai khung thể hiện hai vai trò trong cùng một lời giải. Chúng không phải ảnh hiển vi hay chuỗi thao tác. Hình đã lược các bước trung gian và tín hiệu hỗ trợ. Một nhãn trong hình không chứng minh mức đáp ứng ở người.',
 related:[2,4],preview:[1,{zone:1,note:0,seen:4}],
 controls:[['zone','Vùng muốn soi',rangeTags,0],['note','Thông tin của phiếu phía trên',['Đã rõ liên hệ và danh tính B','Thiếu liên hệ D–P','Thiếu danh tính bên trình diện'],0],['seen','Sơ đồ phía dưới có cả hai dấu',3,6,1,4,'/ 10']],
 steps:[
 frame('Tìm đích ở đầu chữ Y','Chọn **Phiếu đủ**. Ở khung 1, đường viền lục là màng B. Chữ Y cắm trên đó là thụ thể BCR, ở đây nhận phần đường D. Tên P nằm trên phần màu cam. Hai ký hiệu gắn trên cùng một kháng nguyên nhưng mang thông tin khác nhau.','Vẽ một cung cho màng B, một chữ Y gắn vào cung và các lục giác D. Cho một đầu của Y chạm D. Nối D với hình P theo đúng phiếu đủ.',quiz('Trong ví dụ về B đặc hiệu phần đường, đâu là đích mà BCR gặp trực tiếp?','Phần đường D','Peptide p trên MHC II','TCR của T hỗ trợ','BCR có thể nhận một vùng kháng nguyên nguyên vẹn phù hợp. Đích của dòng B trong hình là D. Câu hỏi về phía T phải đọc ở khung khác.','Đó là thông tin được trình diện cho T ở khung 2.','TCR là thụ thể ở lympho T. Hãy trở về khung 1.')),
 frame('Lần dấu từ P tới p','Trong khung 2, chữ thường p chỉ một **peptide**, tức một đoạn ngắn có nguồn gốc từ protein P. Tế bào B có thể trình diện p trên phân tử MHC II của mình. Hai vòng màu cam nối ý nghĩa của ký hiệu, không mô tả sự di chuyển của vật chất.','Khoanh P ở khung đầu và p ở khung sau. Vẽ p nằm trong vùng tiếp xúc của MHC II trên phía B. Thêm một ngoặc ôm p và MHC II.',set('Chọn Phiếu đủ. Soi phía **trình diện** của cuộc gặp trong khung 2, gồm peptide và phân tử mang nó.','zone',1,'Vùng đúng gồm {{p + MHC II}} ở phía B trong mô hình này. TCR thuộc về tế bào đối diện.','Chữ P và p cùng nguồn, nhưng chỉ p được ký hiệu ngay ở chỗ hai tế bào tiếp xúc.',{note:0})),
 frame('Xác định phía đọc','Chọn TCR. Theo nét sáng trên thụ thể từ T hỗ trợ tới nơi tiếp xúc. Trong mô hình kinh điển này, TCR đọc phức hợp peptide với MHC II. Dấu nhận diện của T khác phần đường mà BCR nhận.','Đặt T ở bên phải. Vẽ hai nét của thụ thể đi từ màng T về phía phức hợp. Viết tên TCR ở phía T rồi tự che nhãn và đọc lại.',quiz('Vì sao hai nhận diện khác nhau vẫn có thể liên hệ với nhau?','D và P cùng thuộc kháng nguyên được xét','BCR và TCR cùng trực tiếp đọc đường D','TCR thay chỗ MHC II trên tế bào B','B nhận D của kháng nguyên liên hợp. Cùng B đó có thể trình diện p từ P cho T hỗ trợ. Mối liên hệ nằm ở nguồn kháng nguyên và tế bào trình diện, không đòi cùng một epitope.','Trong mô hình này TCR nhận phức hợp p và MHC II.','Thử lần theo hai đường màng. TCR đặt ở T, MHC II nằm ở phía B.')),
 frame('Thử che một bằng chứng','Ba nút phiếu chỉ đổi thông tin đọc được. Dấu hỏi biểu thị dữ kiện bị thiếu. Nếu chỉ có tên D và P, liệu ta đã biết chúng có liên hệ cấu trúc? Nếu biết mối liên hệ ấy, cần xác nhận thêm tế bào nào mang p?','Vẽ lại hai khung bằng nét chấm ở nơi thiếu căn cứ. Viết cạnh từng dấu hỏi điều cần có để thay nét chấm bằng nét liền.',set('Chọn phiếu vẫn xác nhận D gắn P nhưng chưa cho biết bên trình diện p có phải đúng tế bào B ở khung 1.','note',2,'Dấu hỏi nằm tại vị trí danh tính bên trình diện. D và P còn mối liên hệ đã xác nhận, nhưng thiếu căn cứ để nối hai lần nhận diện với đúng một B.','Che đường giữa D và P làm mất chính thông tin cần giữ. Hãy tìm chỗ ghi danh tính ở khung 2.')),
 frame('Đếm từng cột một lần','Tạm xét **mười sơ đồ khác** bên dưới. Mỗi cột có một cặp ô. Lục giác ghi nhận dấu D, nét gấp màu cam ghi dấu p. Có bảy hình ghi D và sáu hình ghi p. Cả hai dấu có thể ở cùng cột.','Vẽ mười khung nhỏ. Sao hàng D và hàng p rồi bo viền các cột có cả hai. Gạch một lần mỗi cột có ít nhất một dấu.',(_,c)=>test('Trong mười hình, 7 có D, 6 có p, '+c.seen+' có cả hai. Có bao nhiêu hình có ít nhất một dấu?',13-c.seen,'hình','Nếu cộng 7 và 6, mỗi cột có cả hai bị tính hai lần. Trừ một lượt cho mỗi cột đó, được {{7 + 6 − '+c.seen+' = '+(13-c.seen)+'}} hình.','Cộng số của hai hàng rồi trừ số cột có đủ hai dấu. Kết quả không thể vượt mười hình.')),
 frame('Dựng ngược phần giao','Giữ nguyên số dấu trong mỗi hàng. Đổi số hình có cả hai cho đến khi có đúng hai cột trống. Chú ý bài đếm chỉ nói về sự có mặt của ký hiệu trên giấy.','Dựng lại từ hai cột trống. Phần còn lại phải chứa đủ bảy lục giác và sáu dấu p. Tìm cột nào đã góp vào cả hai tổng.',set('Dùng thanh số sơ đồ có cả hai dấu. Chỉnh để có đúng **hai cột trống** trong mười cột.','seen',5,'Có hai cột trống nên tám cột có ít nhất một dấu. Số cột có cả hai là {{7 + 6 − 8 = 5}}. Đồng xuất hiện trên giấy chưa tự chứng minh nhận diện liên kết.','Số cột có ít nhất một dấu bằng mười trừ hai. Sau đó mới tìm phần giao từ tổng của hai hàng.'))
 ],
 sketch:{phase:1,values:{zone:1,note:0,seen:4},connect:false,prompt:'Dựng theo Phiếu đủ. Đánh dấu bốn vị trí từ khung BCR sang khung trình diện.',pins:[['Chóp BCR chạm đường D',164,169,15],['Tâm vùng protein mang P',269,148,20],['Peptide p trên MHC II',573,222,14],['Gốc TCR ở phía tế bào T',706,222,22]],answer:'BCR ở B, TCR ở T. Hai điểm vàng và cam dễ nhầm thuộc những vai trò khác nhau. Chỉ một điểm ở cạnh MHC II.'},scene:third
});

// 4. The 200 observed records stay fixed. Only the location of the comparison changes.
// Horizontal coordinate is percent younger, vertical coordinate percent meeting a criterion.
const mix4=(c,g)=>30+10*g+c*.5,x4=v=>385+v*4,y4=v=>322-2.16*v;
const leg4=['Cả hai lớp','Trẻ hơn','Lớn hơn'];
function population4(g,c,i,t){
 const n=g?20:80,yes=g?18:64,other=g?32:6,col=g?plum:teal,x=36+143*g;
 let s=T(x+55,85,'Nhóm '+(g?'B':'A'),19,col,730);
 s+=range(100,j=>{
  const xx=x+j%10*12,yy=111+Math.floor(j/10)*13.8,young=j<n,ok=young?j<yes:j<n+other;
  const active=!c.layer||(young?c.layer===1:c.layer===2);
  const u=i===0?map(t,.72*j/100,.72*j/100+.19):1;
  const shape=young?dot(xx,yy,4.6,ok?col:paper,col,ok?.65:1.3):rpoly([[xx,yy-5],[xx+5,yy],[xx,yy+5],[xx-5,yy]],col,ok?.65:1.3,ok?col:paper);
  return ghost(shape,(.16+.84*u)*(active?1:.22))
 });
 s+=range(2,j=>{
  const y=104+(j?n/10*13.8:0),h=(j?100-n:n)/10*13.8;
  return touch('layer',j+1,row(x-8,y,124,h,4,'transparent',c.layer===j+1?col:'none',1.7))
 });
 return s
}
function graph4(i,c,t,lab){
 const target=c.weight,w=c.mode;
 const initial=g=>g?20:80;
 function ref(g){
  const a=initial(g),b=w?target:a;
  if(i===1)return mix(0,b,map(t,.02,.8));
  if(i===2||i===5)return mix(w?a:target,b,map(t,.04,.86));
  if(i===3||i===4)return mix(target>50?0:100,target,map(t,.05,.83));
  return b
 }
 let g=L(385,81,'Tỷ lệ đạt (%)',17,ink,670)+R(806,81,i===3||i===4?'Dò cơ cấu chung':w?'Cùng cơ cấu':'Cơ cấu gốc',17,stone,580);
 g+=range(6,j=>{
  const x=x4(20*j),y=y4(20*j);
  return lineH(x4(0),x4(100),y,1.1,wire)+lineV(x,y4(100),y4(0),1.2,wire)+R(372,y+5,j*20,16,stone)+T(x,346,j*20,16,stone)
 });
 g+=lineV(x4(0),y4(100),y4(0),1.7,stone)+lineH(x4(0),x4(100),y4(0),1.7,stone);
 g+=T(585,376,'Tỷ trọng lớp trẻ hơn (%)',17,ink,630);
 for(let j of [0,1]){
  const col=j?plum:teal,p=initial(j),h=mix4(p,j);
  const d='M385 '+y4(mix4(0,j))+'L785 '+y4(mix4(100,j));
  g+=path(d,col,1.3,'none',dash);
  g+=drawLine(d,i===1?map(t,.03,.72):1,col,3.5);
  if(lab)g+=T(805,y4(mix4(100,j))+6,'AB'[j],17,col,750);
  g+=j?diamond(x4(p),y4(h),8,paper,col):dot(x4(p),y4(h),6.5,paper,col,2.5)
 }
 const xcommon=x4(target);
 g+=line(xcommon,100,xcommon,322,umber,1.8,dash)+tri(xcommon,99,7,umber,paper);
 for(let j of [0,1]){
  const p=ref(j),h=mix4(p,j),x=x4(p),y=y4(h),col=j?plum:teal;
  g+=line(x,322,x,y,col,2.1,'stroke-dasharray="4 4"')+line(385,y,x,y,col,1.4,'stroke-dasharray="4 4"');
 }
 for(let j of [0,1]){
  const p=ref(j),h=mix4(p,j),x=x4(p),y=y4(h),col=j?plum:teal;
  g+=j?diamond(x,y,11,col):mark(x,y,9,col);
  g+=band(383+j*159,391,148,37,'AB'[j]+'   '+px(h),j?lilac:grass,col,18)
 }
 g+=R(806,415,'Mốc '+target+'%',16,umber,650);
 return [g,[ref(0),ref(1)]]
}
function fourth(i,c,t,lab){
 let g=top('Đọc tỷ lệ đạt chỉ tiêu miễn dịch','A và B  ·  mỗi nhóm 100 người');
 g+=lineV(320,68,429)+population4(0,c,i,t)+population4(1,c,i,t);
 g+=lineH(23,296,254)+L(25,279,'Đạt / tổng',16,stone)+T(166,279,'A',17,teal,720)+T(261,279,'B',17,plum,720);
 const data=[['Trẻ hơn','64 / 80','18 / 20'],['Lớn hơn','6 / 20','32 / 80'],['Gộp','70 / 100','50 / 100']];
 for(let j=0;j<3;j++){
  let y=310+32*j;
  if(c.layer===j+1||!c.layer&&j===2)g+=row(23,y-22,279,29,6,paper2);
  let icon=j===0?mark(35,y-6,6,ink):j===1?diamond(35,y-6,7,ink):'';
  g+=touch('layer',(j+1)%3,hitBox(24,y-20,274,30)+icon+L(49,y,data[j][0],17,ink,j===2?700:580)+T(166,y,data[j][1],17,pine,650)+T(261,y,data[j][2],17,Hedge,650));
 }
 if(lab)g+=L(24,417,'Đặc là đạt  ·  Rỗng là chưa đạt',16,stone,570);
 const [body,points]=graph4(i,c,t,lab);g+=body;
 g+=lineH(22,818,446);
 let showRef=i===3||i===4;
 g+=leg4.map((name,j)=>pick([20,138,238][j],460,j?93:111,40,name,'layer',j,c.layer===j,ink,16)).join('');
 if(showRef){
  g+=L(354,485,'Chuẩn',17,ink,670)+range(6,j=>pick(419+j*66.5,460,61,40,j*20+'%','weight',20*j,c.weight===20*j,umber,16));
 }else{
  g+=pick(362,460,160,40,'Cơ cấu gốc','mode',0,c.mode===0,sea,17)+pick(528,460,152,40,'Cùng cơ cấu','mode',1,c.mode===1,sea,17)+R(816,485,'Kéo vạch nâu',16,umber)
 }
 let [a,b]=points;
 const look='**Trên đồ thị.** Lớp trẻ hơn chiếm '+px(a)+' ở A và '+px(b)+' ở B. Tỷ lệ đạt tương ứng là '+px(mix4(a,0))+' và '+px(mix4(b,1))+'. '+(showRef?'Pha này luôn dò trên cùng một cơ cấu. Kéo dọc theo trục ngang để đổi mốc chuẩn.':'Vạch nâu chọn chuẩn để so. Dấu rỗng trên hai đường giữ vị trí của mẫu gốc. Bảng bên trái không đổi.');
 return {svg:g,look}
}
const drag4=({x})=>({weight:cap(Math.round((x-385)/40)*10,0,100)});
session(4,4,[35,94],{
 label:'Thứ hạng đảo khi đổi cơ cấu tuổi',
 goal:'Có thật A tốt hơn vì 70 người đạt còn B chỉ có 50? Đọc từng lớp tuổi, đưa hai nhóm về cùng trọng số rồi xét giới hạn của lời quảng bá về chất bổ trợ.',
 source:'Hai nhóm giả định trong bài nâng cao của chương có cùng tiêu chí, thời điểm và thang so. Hai chế phẩm khác cả kháng nguyên lẫn thành phần bổ trợ. Đồ thị áp dụng ý tưởng chuẩn hóa trực tiếp theo tuổi. Trục ngang là tỷ trọng lớp trẻ hơn, trục đứng là tỷ lệ đạt tính từ hai tỷ lệ riêng.',
 limit:'Không ai đổi tuổi hay đổi kết quả. Mỗi điểm trên đường thẳng là một trung bình theo cơ cấu giả định. Chuẩn hóa một yếu tố chưa loại hết nhiễu. Đạt chỉ tiêu miễn dịch còn khác giảm nguy cơ bệnh.',
 related:[8,9],preview:[2,{mode:1,weight:50,layer:0}],
 controls:[['layer','Lớp tuổi muốn đọc',leg4,0],['mode','Cách so ở pha 1–3 và 6',['Cơ cấu gốc của từng nhóm','Cùng cơ cấu tham chiếu'],0],['weight','Tỷ trọng trẻ hơn ở chuẩn',0,100,10,50,'%']],
 point:p=>within(p,377,94,794,350)?drag4(p):null,drag:p=>within(p,377,94,794,350)?drag4:null,
 steps:[
 frame('Đọc từng lớp tuổi','Mỗi dấu là một người, dấu tròn thuộc lớp trẻ hơn, hình thoi thuộc lớp lớn tuổi. Chọn từng lớp để đếm riêng. Dấu đặc là người đạt tiêu chí. Khi tính tỷ lệ trong một lớp, phải lấy tổng của chính lớp ấy.','Kẻ hai cột A và B. Vẽ ranh giới lớp tuổi vào hàng 8 ở A, hàng 2 ở B. Điền bốn phân số từ bảng gốc và kiểm từng mẫu số.',(_,c)=>{
  const j=c.layer,p=[50,90,40][j],n=[50,18,32][j],b=[100,20,80][j];
  return test('Trong B, xét '+['cả hai lớp tuổi','lớp trẻ hơn','lớp lớn tuổi'][j]+'. Tỷ lệ đạt là bao nhiêu phần trăm?',p,'%','Cột B có {{'+n+' ÷ '+b+' × 100 = '+p+'%}} trong phạm vi này. Người ở lớp tuổi khác không được thêm vào mẫu số riêng.','Dò đúng dòng gộp hoặc lớp đã chọn ở cột B. Lấy số đạt chia tổng của dòng đó rồi nhân 100.')
 }),
 frame('Tìm hai điểm gốc','Chọn **Cơ cấu gốc**. Trên đồ thị bên phải, dấu tròn và hình thoi chỉ nhóm A và B. A có tỷ lệ đạt 80% ở lớp trẻ hơn và 30% ở lớp lớn tuổi. Tỷ trọng hai lớp là 80% và 20%. Đó là lý do điểm tròn trên đường A ở hoành độ 80. Với B, tự tìm hoành độ tương ứng.','Dóng từ A tại 80 trên trục ngang đến đường lục, từ B tại 20 đến đường tím. Dóng tiếp sang trục đứng. Xem hai điểm có cùng hoành độ không.',test('Tính trên mẫu gốc, A cao hơn B bao nhiêu **điểm phần trăm**?',20,'điểm phần trăm','A có {{64 + 6 = 70}} người đạt trong 100. B có {{18 + 32 = 50}} người đạt trong 100. Lấy {{70% − 50%}} được 20 điểm phần trăm.','Trước khi trừ, gộp tử và mẫu riêng từng nhóm. Đừng lấy trung bình hai tỷ lệ của hai lớp.')),
 frame('Đặt trên cùng cơ cấu','Nếu tỷ trọng trẻ hơn là w ở cả hai nhóm, tỷ lệ A là {{80% × w + 30% × (1 − w)}}. Với B thay hai tỷ lệ bằng 90% và 40%. Chọn Cùng cơ cấu rồi chạy để xem hai dấu đặc dịch tới chung một đường thẳng đứng.','Giữ hai dấu gốc bằng nét rỗng. Kẻ vạch ở 50 rồi đánh dấu hai giao điểm. Ghi tỷ lệ đạt trên trục đứng chứ không chép tỷ trọng ở trục ngang.',set('Chọn **Cùng cơ cấu**. Đặt vạch chuẩn để tỷ lệ ở A là 55% và B là 65%.','weight',50,'Tỷ trọng {{w = 0,5}} cho A là 55% và B là 65%. Mẫu thô xếp A trên B. Trên cơ cấu này B cao hơn, đúng chiều chênh trong cả hai lớp.','Trên đường A, 55% nằm giữa 30% và 80%. Dóng qua trục ngang để tìm trọng số. Có thể kéo trên đồ thị.',{mode:1})),
 frame('Thay chuẩn mà giữ người','Từ pha này tới hết pha 5, đồ thị luôn dùng một vạch chung. Kéo vạch nâu tới một mốc khác. Hai đường song song vì ở từng lớp B đều cao hơn A mười điểm phần trăm. Hãy kiểm bằng phép tính với mốc vừa chọn.','Vẽ hai đường từ 30 tới 80 và từ 40 tới 90 trên trục tỷ lệ. Tại hai hoành độ khác nhau, đo khoảng cách theo chiều thẳng đứng.',(_,c)=>{
  const w=c.weight,p=mix4(w,1);
  return test('Nếu chuẩn có '+w+'% thuộc lớp trẻ hơn, sau khi chuẩn hóa tỷ lệ đạt của B là bao nhiêu phần trăm?',p,'%','Với B, {{90 × '+nd(w/100)+' + 40 × '+nd(1-w/100)+' = '+p+'}}. Tỷ lệ A là '+mix4(w,0)+'%. Khoảng cách dọc giữa hai đường vẫn là 10 điểm.','Dùng các tỷ lệ riêng của B, 90% và 40%. Trọng số lớp lớn tuổi là một trừ phần thuộc lớp trẻ hơn.')
 }),
 frame('Tính ngược từ tỷ lệ A','Trên trục đứng, 30 là mốc của A nếu toàn bộ chuẩn ở lớp lớn tuổi. Mốc 80 là khi toàn bộ ở lớp trẻ hơn. Muốn có một tỷ lệ ở giữa, hãy xác định nó đã đi bao xa trong quãng từ 30 tới 80.','Đặt dấu ở 65 trên trục đứng rồi dóng ngang tới đường A. Từ đó dóng xuống trục tỷ trọng. Ghi tỷ lệ của B tại chính hoành độ này.',set('Đổi tỷ trọng chuẩn để A đạt **65%**. Dùng thanh bên dưới nếu cần mốc ở giữa hai nút.','weight',70,'Viết tỷ lệ A dưới dạng {{30 + 50 × w = 65}}. Suy ra {{w = 35 ÷ 50 = 70%}}. Trên cùng chuẩn, B đạt 75%.','Tính chênh từ mốc 30 tới 65, chia cho toàn khoảng 80 trừ 30. Tỷ trọng phải ghi bằng phần trăm.')),
 frame('Có tách riêng chất bổ trợ?','Chọn luân phiên cơ cấu gốc và cơ cấu chung. Lời quảng bá còn gặp vấn đề thứ hai. A và B khác cả kháng nguyên lẫn thành phần bổ trợ. Hãy tìm câu vẫn đúng khi đổi chuẩn.','Vẽ hai cột ghi các thành phần khác nhau giữa A và B. Khoanh phạm vi mà hai đường thống kê thật sự so sánh. Ghi một câu về điều chưa tách được.',quiz('Ở cả hai lớp tuổi B cao hơn A. Kết luận nào được ủng hộ?','Trên cùng cơ cấu tuổi, B có tỷ lệ đạt cao hơn','Riêng chất bổ trợ ở B giải thích phần cao hơn','B phòng bệnh tốt hơn đúng 10 điểm phần trăm','Chênh B trừ A là 10 điểm trong từng lớp. Với cùng trọng số không âm cộng lại bằng một, chênh vẫn là 10 điểm. Dữ liệu so hai nhóm sản phẩm trên chỉ tiêu miễn dịch.','Cả kháng nguyên cũng khác. Chuẩn hóa tuổi chưa cô lập vai trò một thành phần.','Bảng đếm đạt tiêu chí miễn dịch. Thiếu so sánh về kết cục bệnh.'))
 ],
 sketch:{phase:2,values:{layer:0,mode:1,weight:50},connect:false,prompt:'Đánh dấu hai vị trí thật của mẫu gốc và hai điểm chuẩn hóa trên đồ thị bên phải. Trục ngang là cơ cấu tuổi.',pins:[['A gốc · 80% trẻ, 70% đạt',x4(80),y4(70),13],['B gốc · 20% trẻ, 50% đạt',x4(20),y4(50),13],['A tại chuẩn 50%',x4(50),y4(55),10],['B tại chuẩn 50%',x4(50),y4(65),10]],answer:'So trực tiếp theo một cơ cấu đòi hai điểm nằm trên cùng đường dọc. Dùng phóng hình để đặt hai mốc cuối.'},scene:fourth
});

// 5. A paper dodecahedron, not a capsid. Its 12 faces are arbitrary region IDs.
// Orthographic projection, fixed front/back convention and independent surface normals.
const PHI=(1+Math.sqrt(5))/2,DEG=Math.PI/180,pm=[-1,1],origin=[224,250],radius=179;
const inner=(a,b)=>a.reduce((r,v,i)=>r+v*b[i],0),vnorm=v=>v.map(x=>x/Math.hypot(...v));
const cross=(a,b)=>a.map((u,i)=>a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]);
const verts=[],normals=[];
for(const i of pm)for(const j of pm){
 for(const k of pm)verts.push([i,j,k]);
 verts.push([0,i/PHI,j*PHI],[i/PHI,j*PHI,0],[i*PHI,0,j/PHI])
}
for(const i of [1,-1])for(const j of [1,-1])normals.push([i,0,j*PHI],[0,i*PHI,j],[i*PHI,j,0]);
const paperFaces=normals.map((normal,j)=>{
 const n=vnorm(normal),u=vnorm(cross(n,[0,1,0])),v=cross(n,u);
 const d=verts.map(p=>inner(n,p)),m=Math.max(...d),ids=d.map((x,i)=>Math.abs(x-m)<1e-9?i:null).filter(x=>x!==null);
 const angle=i=>Math.atan2(inner(verts[i],v),inner(verts[i],u));
 if(ids.length!==5)throw Error('Paper face '+j);
 return {id:j+1,n,ids:ids.sort((a,b)=>angle(a)-angle(b))}
});
const rot5=(p,a,b,h)=>{
 const v=p.slice(),c=Math.cos(h),s=Math.sin(h);
 v[a]=c*p[a]+s*p[b];v[b]=c*p[b]-s*p[a];return v
};
const pre5=p=>rot5(rot5(rot5(p,0,2,-Math.atan(1/PHI)+.081),1,2,.242),0,1,.143);
function camera5(angle){
 const rotate=p=>rot5(pre5(p),0,2,angle*DEG);
 const v=verts.map(p=>rotate(vnorm(p)).map((x,i)=>i===2?x:origin[i]+radius*x));
 return paperFaces.map(({id,n,ids})=>{
  const normal=rotate(n),z=normal[2],pts=ids.map(i=>v[i].slice(0,2));
  const center=[0,1].map(j=>pts.reduce((r,p)=>r+p[j],0)/5);
  return {normal,id,z,pts,center}
 })
}
const blend5=(a,b,w)=>'rgb('+a.map((x,j)=>Math.round(mix(x,b[j],cap(w)))).join(',')+')';
const paint5=(f,rear,c,lab,i,t)=>{
 const {pts,center:[x,y],z,id}=f;
 const picked=c.region===id,normal=f.normal.map(v=>rear?-v:v);
 const amount=cap((inner(normal,[-.38,-.55,.72])+.58)/1.42);
 const shade=(a,b)=>blend5(a,b,amount);
 const inked=picked?umber:rear?Hedge:pine;
 const face=picked?shade([217,153,67],[255,231,165]):rear?shade([140,115,166],[232,217,241]):shade([56,128,126],[192,234,213]);
 const mixPts=(r,at=[x,y])=>pts.map(p=>p.map((v,j)=>mix(at[j],v,r)));
 let b=rpoly(pts,inked,1.7,face);
 b+=rpoly(mixPts(.91),'#ffffff8a',1.4,'none');
 const innerR=mixPts(.80),pool=mixPts(.57);
 b+=rpoly(innerR,inked,1.2,'none','opacity=".39"');
 for(let j=0;j<5;j++){
  const a=innerR[j],n=innerR[(j+1)%5],q=pool[j],r=pool[(j+1)%5];
  b+=rpoly([a,n,r,q],'none',0,j%2?'#fff8ed53':'#18364613');
  b+=line(a[0],a[1],q[0],q[1],inked,1.1,'opacity=".4"')
 }
 b+=rpoly(pool,inked,1.3,rear?'#f4e7ff53':'#fffbf36a');
 const small=mixPts(.41);
 b+=rpoly(small,inked,1.2,picked?deepP:rear?'#68517d':'#145e5c');
 if(lab&&Math.abs(z)>.38){
  const bg=picked?deepP:rear?'#68517d':'#145e5c';
  b+=row(x-12,y-11,24,22,8,bg)+T(x,y+5.7,round5(id),16,paper,710)
 }
 if(picked){
  b+=rpoly(mixPts(.96),deepP,2.5,'none');
  if(i===3||i===4)b+=ghost(rpoly(mixPts(.45+.42*map(t,.25,.95)),paper,2.5,'none'),Math.sin(Math.PI*t))
 }
 return b+touch('region',id,rpoly(mixPts(.48),'none',0,'transparent'))
};
const round5=v=>String(v).padStart(2,'0');
function fifth(i,c,t,lab){
 const turn=[35,180,0,135,90,360][i],angle=c.angle-turn*(1-map(t,.02,.96));
 const cut=i===2?(c.shell?map(t,.03,.88):1-map(t,.03,.88)):c.shell;
 const all=camera5(angle),depth=all[c.region-1].z;
 const far=all.filter(f=>f.z<0),near=all.filter(f=>f.z>=0);
 const selected='Ô '+round5(c.region),side=depth>0?'gần':'xa',state=cut>0&&cut<1?'Đổi lớp hiển thị':cut?'Nhìn từ trong':'Nhìn từ ngoài';
 const base=camera5(c.angle-90).filter(f=>f.z>=0).map(f=>f.id);
 const here=camera5(c.angle).filter(f=>f.z>=0).map(f=>f.id);
 const common=base.filter(h=>near.some(f=>f.id===h)).length;
 let g=top('Đọc hình hạt giống virus','Khối giấy 12 mặt  ·  không theo tỷ lệ');
 g+=lineV(450,69,432);
 g+=dot(224,250,189,'none','#dcd0be',1.6,'stroke-dasharray="4 7"');
 g+=arc(224,250,189,Math.PI*1.11,Math.PI*1.61,amber,3);
 g+=arc(224,250,189,Math.PI*.1,Math.PI*.54,teal,3);
 const layer=(list,rear)=>list.slice().sort((a,b)=>a.z-b.z).map(f=>paint5(f,rear,c,lab,i,t)).join('');
 if(cut>0)g+=layer(far,true);
 if(cut<1)g+=mask('va5front',37+374*cut,59,374*(1-cut),377,layer(near,false));
 if(cut>0&&cut<1){
  const r=37+374*cut;
  g+=line(r,77,r,419,paper,5)+line(r,77,r,419,stone,1.65,dash)
 }
 g+=L(21,80,'Góc đọc',16,stone,590)+L(21,104,Math.round((angle%360+360)%360)%360+'°',19,ink,740);
 g+=L(469,84,'Bản đồ ký hiệu',19,ink,740)+R(816,83,'Đặc = gần',16,teal,650);
 g+=all.map(f=>{
  const j=f.id-1,x=470+j%4*88,y=101+53*Math.floor(j/4),edit=f.id===c.region;
  const visible=f.z>=0;
  const shape=visible?mark(x+20,y+21,7.7,paper):diamond(x+20,y+21,7.7,stone,paper);
  let s=row(x,y,78,42,10,visible?teal:paper,edit?amber:visible?teal:wire,edit?3:1.3);
  s+=shape+T(x+49,y+27,round5(f.id),18,visible?paper:ink,680);
  if(i===4&&base.includes(f.id))s+=line(x+24,y+37,x+58,y+37,visible?sun:Hedge,3.5);
  return touch('region',f.id,s)
 }).join('');
 g+=lineH(470,813,263);
 g+=L(470,296,selected+'  ·  nửa '+side,19,ink,720)+R(813,295,state,16,stone,650);
 const measure=depth*160;
 g+=line(486,326,806,326,wire,6);
 g+=line(646,326,646+measure,326,depth>=0?teal:Hedge,6)+lineV(646,317,335,2,ink);
 g+=mark(646+measure,326,9,amber);
 if(lab)g+=L(475,359,'Xa',16,Hedge,670)+T(646,359,'Độ sâu  '+(Math.abs(depth)<.005?'≈ 0':signed(depth,2)),16,ink,650)+R(817,359,'Gần',16,teal,680);
 if(i===4)g+=L(471,393,'Gạch dưới = ảnh trước 90°',16,Hedge,640)+L(471,422,'Đang trùng với ảnh đầu  ·  '+common+' ô',17,ink,660);
 else g+=L(471,394,'Nửa gần  ·  '+near.length+' ô',17,teal,670)+R(811,394,'Nửa xa  ·  '+far.length+' ô',17,Hedge,670)+L(471,422,'Mỗi ô chỉ là một vùng của hình.',16,stone,570);
 g+=lineH(23,817,449)+L(23,488,'Kéo vành xoay',17,ink,650);
 g+=pick(151,462,86,39,'0°','angle',0,c.angle===0,teal)+pick(245,462,86,39,'90°','angle',90,c.angle===90,teal)+pick(338,462,86,39,'180°','angle',180,c.angle===180,teal);
 g+=pick(470,462,160,39,'Nhìn vỏ ngoài','shell',0,!c.shell,teal,17)+pick(638,462,174,39,'Ẩn nửa gần','shell',1,!!c.shell,Hedge,17);
 const note=(cut>0&&cut<1?'Đường trắng quét qua để đổi lớp.':(cut?depth<0:depth>=0)?'Vùng này đang hiện trên khối.':'Vùng này bị che hoặc thuộc lớp đã ẩn.');
 return {svg:g,look:'**'+selected+' thuộc nửa '+side+'.** '+note+' Dấu tròn ở bảng chỉ nửa gần, hình thoi chỉ nửa xa.'+(i===4?' Gạch dưới cố định mốc đầu. Chỉ đếm ô chung khi đã dừng ở 100%.':' Chữ số trên mặt gần mép được lược để tránh chồng nhau.')}
}
const press5=p=>within(p,34,75,413,430);
const drag5=(p,c)=>{
 if(!press5(p))return null;
 const start=c.angle;
 return to=>({angle:((Math.round((start+(to.x-p.x)*.72)/15)*15)%360+360)%360})
};
const base5=camera5(0).filter(f=>f.z>=0).sort((a,b)=>b.z-a.z);
session(5,1,[45,46],{
 label:'Xoay khối giấy, đọc giới hạn của hình VLP',
 goal:'Thử đếm các vùng trên một khối qua hai góc nhìn. Sau đó phân biệt điều hình học cho thấy với điều cần đọc từ hồ sơ hạt giống virus của vaccine HPV.',
 source:'Hạt giống virus được gọi tắt là VLP. Viện Ung thư Quốc gia Hoa Kỳ mô tả VLP của vaccine HPV có các thành phần bề mặt nhưng không có DNA của HPV. Khối 12 mặt ở đây do người soạn tự dựng để tập đọc phối cảnh. Mỗi số chỉ một mặt giấy. Độ sâu là tọa độ hướng nhìn của pháp tuyến đơn vị, dương ở phía gần, không có đơn vị vật lý.',
 limit:'Đây là vật thể hình học trừu tượng. Không suy hình dạng phân tử, số protein, số epitope, số type hay thông tin di truyền thật từ 12 mặt. Chế độ ẩn chỉ đổi góc quan sát trên trang.',
 related:[2,6],preview:[1,{angle:0,region:1,shell:0}],duration:6300,
 controls:[['angle','Góc của người xem',0,345,15,0,'°'],['region','Mã mặt giấy được chọn',1,12,1,4],['shell','Lớp quan sát',['Vỏ ngoài','Ẩn nửa gần để xem phía trong'],0]],
 drag:drag5,
 steps:[
 frame('Tách số thấy và số có','Nhìn bảng ký hiệu, dấu tròn đánh dấu những ô thuộc nửa gần, hình thoi thuộc nửa xa. Chọn một ô xa rồi kéo ngang ở vành hoặc khoảng giữa các số trên khối. Khi dấu trong bảng thay đổi, ô ấy có thật sự mới xuất hiện trên khối giấy không?','Phác mặt nhìn thấy ở một góc bất kỳ. Ghi số ô thuộc nửa gần bằng nét liền và để trống chỗ dành cho mặt phía sau.',test('Đếm bằng bảng mã ở **cuối pha**. Có bao nhiêu mặt thuộc nửa gần?',6,'mặt','Sáu mặt ở nửa gần, sáu ở nửa xa. Khối giấy có các cặp mặt đối diện. Với góc đã cho, một mặt trong mỗi cặp hướng tới người xem.','Đếm ô nền lục có dấu tròn. Ô không in số trên khối vì quá hẹp vẫn có mã trên bảng.'),5400),
 frame('Quay đến phía đối diện','Chọn Nhìn vỏ ngoài. Tua từ 0 tới 100%. Trong pha này góc nhìn đi nửa vòng quanh khối. Theo đúng một mã khi nó đi từ nửa xa sang gần hoặc ngược lại. Không cộng các lượt một vùng lặp lại qua các khung hình.','Chép sáu mã đầu pha. Tua tới cuối, chép sáu mã cuối pha vào cột hai. Đối chiếu từng mã rồi gạch bỏ những gì trùng nếu có.',quiz('Vì sao hai mốc đầu và cuối ở pha quay nửa vòng nhìn thấy hai tập mặt bù nhau?','Hướng nhìn đã đảo qua phía đối diện','Mỗi mặt giấy đổi thành một mã mới','Các mặt xa biến mất khỏi khối giấy','Hai hướng nhìn đối nhau làm dấu độ sâu của mỗi mặt đổi chiều. Tập gần và xa đổi vai. Với các góc dừng này không có mặt nào nằm đúng ranh giới.','Bấm một ô và giữ nó qua hai góc. Mã không thay theo góc.','Kéo ngược thanh phim để thấy lại mặt ấy. Bị che không đồng nghĩa mất khỏi vật.'),6300),
 frame('Ẩn lớp ngoài để đọc mặt trong','Chọn góc 0° và ô 01. So Nhìn vỏ ngoài với Ẩn nửa gần. Bảng mã vẫn phân loại gần và xa theo góc nhìn. Chỉ phần được vẽ lên khung thay đổi. Đường trắng biểu thị ranh giới chuyển lớp trên màn hình.','Vẽ hai đường viền ở cùng góc. Đặt nhãn một mặt ở nửa gần trong hình ngoài. Đổi lớp và tìm mặt phía sau ở phần không còn bị che.',set('Đặt góc **0°**, chọn ô **01** rồi hiển thị mặt trong của nửa xa.','shell',1,'Ô 01 ở nửa gần tại góc 0°. Ẩn nửa gần cho thấy những mặt phía sau. Đây chỉ là cách đọc một hình minh họa.','Nút lớp hiển thị nằm phía dưới bên phải. Giữ nguyên góc 0° và mã 01.',{angle:0,region:1}),5100),
 frame('Suy ngược từ thước độ sâu','Trở lại vỏ ngoài tại góc 0°. So những ô gần bằng thanh độ sâu. Điểm càng về bên phải, mặt càng hướng thẳng về người xem. Đừng dùng diện tích mảng màu tại cạnh khung để đo lượng protein.','Vẽ mốc giữa của thước và đánh dấu số có độ sâu lớn nhất. Đặt cạnh nó một mặt ở mép rồi ghi rõ thước này đang đo hướng của mặt.',set('Ở góc **0°** và lớp vỏ ngoài, chọn ô có độ sâu dương lớn nhất.','region',base5[0].id,'Trong hình này, ô '+round5(base5[0].id)+' có tọa độ hướng nhìn '+signed(base5[0].z,2)+', lớn nhất ở góc đã chọn. Số đó thuộc hệ tọa độ của khối giấy.','Thử các ô có dấu tròn. So vị trí con trượt và giá trị độ sâu khi đã dừng ở góc 0°.',{angle:0,shell:0}),5500),
 frame('Gộp hai ảnh không đếm lặp','Pha này quay một phần tư vòng. Gạch dưới giữ các mã ở nửa gần trong ảnh đầu. Dừng cuối pha, đếm số mã vừa có gạch dưới vừa có dấu tròn. Trừ phần giao trước khi báo số vùng đã nhìn thấy.','Vẽ hai tập gồm sáu mã mỗi tập. Khoanh số chung chỉ một lần rồi đếm toàn bộ mã riêng biệt. So với bàn đánh dấu bên phải.',(_,c)=>{
  const f=camera5(c.angle).filter(k=>k.z>0).map(k=>k.id),b=camera5(c.angle-90).filter(k=>k.z>0).map(k=>k.id),k=f.filter(n=>b.includes(n)).length;
  return test('Hai ảnh đầu và cuối, mỗi ảnh có 6 mặt gần và trùng '+k+' mã. Cả hai đã cho thấy tổng cộng bao nhiêu mặt khác nhau?',12-k,'mặt','Số vùng khác nhau bằng {{6 + 6 − '+k+' = '+(12-k)+'}}. Đếm hai lần chính một mã chỉ tạo thêm một hình chiếu, không tạo vùng mới.','Sáu cộng sáu còn đếm lặp các ô vừa được gạch dưới vừa có dấu tròn ở cuối pha.')
 },5900),
 frame('Rời khối giấy, đọc hồ sơ HPV','Một đường viền giống virus chỉ gợi sự tương đồng bề mặt. Theo tài liệu NCI, VLP trong vaccine HPV không chứa DNA của HPV và không gây nhiễm HPV. Dữ kiện này đến từ hồ sơ, không đến từ số ô hay vùng rỗng do ẩn một lớp trên hình.','Kẻ hai cột “vẽ được” và “cần tài liệu”. Ghi lần lượt hình học bên ngoài, thông tin về DNA và kết cục giảm bệnh. Mục nào còn cần cả dữ liệu ở người?',quiz('Một hình khác có đường viền trông giống virus nhưng không kèm hồ sơ. Có thể mô tả gì từ hình ấy?','Sự tương tự về hình dáng bên ngoài','Sự vắng mặt của DNA trong vật thật','Mức bảo vệ trước từng type liên quan','Hình minh họa cho biết nét người vẽ đã thể hiện. Thành phần cần nguồn riêng. Hiệu quả ở quần thể còn cần dữ liệu đúng kết cục và mốc so sánh.','Với VLP của vaccine HPV, thông tin này đến từ hồ sơ NCI. Không nhìn vào khoảng trắng của hình khác để xác nhận.','Đếm vùng ngoài vỏ không cho số ca hay nguy cơ ở nhóm đối chiếu.'),6900)
 ],
 sketch:{phase:0,values:{angle:0,region:base5[0].id,shell:0},connect:false,prompt:'Ở góc 0°, đặt tâm ba mặt có ký hiệu dưới đây. Xem mã trên bảng và so với số nằm trong từng mặt.',pins:base5.slice(0,3).map(f=>['Tâm ô '+round5(f.id),...f.center,19]),answer:'Đây là ba vùng của khối giấy. Nhận ra một mã khi đổi góc giúp tránh đếm lại một vùng.'},scene:fifth
});

// 6. A fixed case register and two overlapping sets. The imagined missing cases are a separate layer.
const bases=[240,180,80],classes=['X','Y','X và Y','X hoặc Y'],totals=[60,48,36,72];
const isSp=j=>j<80,isX=j=>j<60,isY=j=>j>=24&&j<72;
const chosen6=(j,group)=>[isX(j),isY(j),isX(j)&&isY(j),isX(j)||isY(j)][group];
const pos6=j=>[36+19.9*(j%20),108+18.6*Math.floor(j/20)];
function register(i,c,t,lab){
 const {scope,group:g,missing}=c;
 const n=bases[scope],candidates=totals[g],r=scope===2?4:scope===1?9:12;
 let s=L(24,81,'Sổ ca  ·  mỗi hàng 20',18,ink,680)+R(426,81,'Chọn '+n+' ca',17,sea,670);
 const h=18.6*r+3;
 s+=row(22,97,406,h,7,'#f6f1e7',steel,2.1);
 s+=range(240,j=>{
  let [x,y]=pos6(j),shape='',chosen=chosen6(j,g);
  if(isSp(j)){
   shape=isX(j)?dot(x,y,7.1,teal):isY(j)?'':dot(x,y,6,paper,stone,1.7);
   if(isY(j))shape+=diamond(x,y,isX(j)?5.9:7.8,brick,isX(j)?paper:'none')
  }else if(j<180)shape=row(x-5,y-5,10,10,2,'#788995')
  else{
   shape=dot(x,y,6.7,paper,stone,1.35,'stroke-dasharray="4 2"');
   if(j-180<missing)shape+=ghost(line(x-3,y-3,x+3,y+3,plum,2.5)+line(x+3,y-3,x-3,y+3,plum,2.5),i===4?map(t,(j-180)*.009,.3+(j-180)*.009):1)
  }
  let u=j>=n?.25:1;
  if(i===0)u*=.19+.81*map(t,.68*j/240,.68*j/240+.2);
  if(i===1||i===3)u*=chosen?1:.48;
  if(i===2)u*=j>=80?.37:.28+.72*map(t,j<24?.01:j<60?.25:.55,j<24?.34:j<60?.58:.88);
  if(i>=4&&j>=180)u=1;
  return u===1?shape:ghost(shape,u)
 });
 s+=line(24,173.1,424,173.1,stone,1.5,dash)+line(24,266.5,424,266.5,stone,1.5,dash);
 if(i===1||i===3){
  const u=map(t,.05,.79);
  s+=line(22,97+u*h,428,97+u*h,sea,2.3);
 }
 if(i===5){
  const q=map(t,.05,.92);
  // Quét cả 3 hàng chưa rõ. Chỉ các dấu × mới là phần người học giả định.
  s+=row(24,268,q*402,54,2,'#8a63b11f')+lineV(24+402*q,268,322,3,plum);
  s+=drawLine('M23 325V267H428V325H23',q,plum,3.2);
 }
 if(i===4){
  const cnt=Math.round(60*map(t,0,.92));
  if(cnt<60){
   const [a,b]=pos6(180+cnt);
   s+=row(22,b-9.25,406,18.5,5,'#8351be18',plum,1.35)+ring(a,b,8.7,plum)
  }
 }
 if(lab){
  s+=row(23,343,14,14,2,paper,stone,1.2)+line(24,350,36,350,stone,1.1)+line(30,344,30,357,stone,1.1)+L(44,356,'80 phế cầu',16,ink,610);
  s+=row(158,345,11,11,2,'#788995')+L(177,356,'100 rõ khác',16,ink,610);
  s+=dot(302,350,6.5,paper,stone,1.35,'stroke-dasharray="4 2"')+L(316,356,'60 chưa rõ',16,ink,610)
 }
 return s
}
function venn6(i,c,t,lab){
 const key=c.group;
 let s=L(468,81,'Trong 80 ca phế cầu đã rõ type',18,ink,680);
 s+=patch(466,97,349,186,paper,wire,10);
 const u=i===2?map(t,.02,.41):1,v=i===2?map(t,.32,.75):1,w=i===2?map(t,.51,.89):1;
 const a=key===0||key===3,b=key===1||key===3;
 s+=ghost(dot(588,186,83,a?'#bae0d3':'#edf3f0',teal,a?3:1.8),.24+.76*u);
 s+=ghost(dot(688,186,83,b?'#f4cfb9a0':'#f9eae450',brick,b?3:1.8),.22+.78*v);
 s+=ghost('<defs><clipPath id="va6left">'+dot(588,186,83)+'</clipPath></defs>'+dot(688,186,83,key===2?lilac:'#fcf5e4',plum,2.1,'clip-path="url(#va6left)"'),w);
 s+=ghost(path('M638 119.75 A83 83 0 0 1 638 252.25 A83 83 0 0 1 638 119.75Z',plum,key===2?3:1.65,'none'),w);
 s+=touch('group',0,hitBox(511,128,90,117)+T(558,156,'Chỉ X',17,pine,700)+T(558,198,24,23,pine,720)+dot(558,226,7.3,teal));
 s+=touch('group',1,hitBox(679,128,78,117)+T(720,156,'Chỉ Y',17,brick,700)+T(720,198,12,23,brick,720)+diamond(720,226,8,brick));
 s+=touch('group',2,hitBox(605,137,65,93)+T(638,198,36,23,plum,750)+dot(638,225,8,teal)+diamond(638,225,6.1,brick));
 s+=R(802,272,'Ngoài  ·  8',16,stone);
 if(i===2)s+=ghost(guide(638,190,25,plum),w);
 if(i===3){
  const start=key===0?538:key===1?689:615;
  s+=drawLine('M'+start+' 242H'+(key===3?746:start+48),map(t,0,.73),umber,3.1)
 }
 const h=totals[key],n=bases[c.scope];
 if(i===5){
  // Dải tím chạy đến cận trên. Dấu riêng chỉ vị trí giả định của người đọc.
  const x=n=>478+324*n/240,u=map(t,.1,.94),bl=x(h),br=x(h+60),where=x(h+c.missing);
  s+=L(470,308,'Trên 240 ca',17,ink,690)+R(811,308,'Giả sử thêm '+c.missing+' ca',16,plum,680);
  s+=row(x(0),321,324,10,4,'#e3e6e9')+row(x(0),321,bl-x(0),10,3,teal);
  s+=row(bl,321,br-bl,10,0,lilac)+row(bl,321,u*(br-bl),10,0,plum);
  s+=lineV(bl,316,337,2,ink)+lineV(br,316,337,2,ink)+mark(where,326,7.8,plum);
  s+=T(bl,359,h,17,pine,700)+T(br,359,h+60,17,plum,700);
  s+=R(804,359,'240',16,stone,600);
  return s
 }
 s+=L(469,313,'Xác nhận',17,stone,630)+R(812,313,h+' / '+n+' = '+px(100*h/n),19,ink,730);
 s+=lineH(468,815,327);
 s+=L(469,356,'Giả sử thêm '+c.missing,16,plum,650)+R(812,356,(h+c.missing)+' / 240',18,plum,700);
 return s
}
const x6=v=>343+5.6*v;
function sixth(i,c,t,lab){
 const {scope,group:g,missing}=c,n=bases[scope],h=totals[g];
 let s=top('Một hội chứng, nhiều mẫu số','Viêm màng não  ·  dữ liệu giả định');
 s+=lineV(446,67,431)+register(i,c,t,lab)+venn6(i,c,t,lab);
 s+=lineH(22,818,376);
 s+=pick(21,391,125,40,'Cả 240','scope',0,scope===0,sea)+pick(154,391,115,40,'Rõ 180','scope',1,scope===1,sea)+pick(277,391,151,40,'Phế cầu 80','scope',2,scope===2,sea);
 s+=classes.map((label,j)=>pick([464,526,587,690][j],391,[55,55,96,126][j],40,label,'group',j,g===j,plum,17)).join('');
 s+=lineH(22,818,446);
 s+=L(23,473,'Giả sử thuộc '+classes[g],17,plum,710)+L(23,499,'trong 60 ca chưa rõ',16,stone,550);
 s+=line(x6(0),474,x6(60),474,wire,6)+line(x6(0),474,x6(missing),474,plum,6);
 s+=range(11,j=>lineV(x6(j*6),467,481,1.35,stone));
 s+=range(6,j=>T(x6(j*12),503,j*12,16,stone,630))+mark(x6(missing),474,9.5,plum);
 s+=R(813,484,missing+' / 60',20,plum,700);
 const look=i===5?'**Cận trên toàn bộ 240 ca.** Đoạn lục biểu thị '+h+' ca đã rõ thuộc '+classes[g]+'. Dải tím đi từ cận dưới đến cận trên, ứng với 0 tới 60 ca có thể thêm vào. Chấm tím là giả định của bạn, tổng cộng '+(h+missing)+' ca trên 240. Cả hai cận luôn dùng mẫu số 240, kể cả khi khung trái đang chọn '+n+' ca.':'**'+classes[g]+' trong sổ.** Có '+h+' ca đã xác nhận thuộc tập này. Mẫu số đang đọc là '+n+'. Dấu × tím minh họa giả định trên 60 ca chưa rõ. Nếu đúng '+missing+' ca nữa thuộc tập ấy, tỷ phần trên toàn sổ là '+(h+missing)+' / 240, tức '+px(100*(h+missing)/240)+'.';
 return {svg:s,look}
}
const drag6=p=>({missing:6*Math.round(cap((p.x-343)/33.6,0,10))});
session(6,4,[52,55],{
 label:'Một ca có thể thuộc cả X và Y',
 goal:'Làm lại tiêu đề “75%” từ sổ 240 ca. Tách căn nguyên, hai danh mục type chồng lấn và phần chưa biết. Dựng số liệu ngược từ tỷ lệ toàn sổ.',
 source:'Dùng đúng sổ giả định trong bài nâng cao. Có 80 ca phế cầu rõ type và 100 ca khác đã rõ căn nguyên, gồm 55 não mô cầu, 25 Hib và 20 ca khác. Còn 60 ca chưa rõ căn nguyên. X, Y là hai tập type phế cầu giả định. Các vùng giao trên hình dùng để đếm ca, diện tích không biểu diễn tần số.',
 limit:'Chấm lục và hình thoi nâu trong khối phế cầu lần lượt là dấu X và Y. Vòng trống liền nét ứng với ca ngoài cả hai. Dấu × tím chỉ giả định về phần thiếu trên toàn bộ 240 ca, mỗi lựa chọn tập có giả định riêng. Bài không so hiệu quả sản phẩm, không suy ra số người đã chủng ngừa.',
 related:[3,9],preview:[2,{scope:2,group:3,missing:0}],
 controls:[['scope','Mẫu số của dòng xác nhận',['Tất cả 240 ca','180 ca rõ căn nguyên','80 ca phế cầu đã rõ'],0],['group','Tập cần đếm',classes,0],['missing','Giả sử thuộc tập trong số chưa rõ',0,60,6,0,'ca']],
 drag:p=>within(p,327,450,694,510)?drag6:null,point:p=>within(p,327,450,694,510)?drag6(p):null,
 steps:[
 frame('Nhìn từng hàng của sổ','Viêm màng não có thể do nhiều căn nguyên. Chọn **Cả 240**. Bốn hàng đầu là phế cầu đã xác nhận, năm hàng sau là những căn nguyên khác đã rõ. Ba hàng vòng nét đứt còn thiếu căn nguyên. Đọc hết một hàng rồi nhân số hàng.','Kẻ 12 hàng, mỗi hàng thay cho 20 ca. Vẽ đường ranh sau hàng thứ tư và thứ chín. Giữ ba hàng cuối riêng để không gán sẵn căn nguyên.',test('Trong toàn bộ 240 ca, bao nhiêu phần trăm còn thiếu thông tin căn nguyên?',25,'%','Ba hàng cuối là {{3 × 20 = 60}} ca. Chia 60 cho 240 được 25%. Phần chưa rõ là tình trạng dữ liệu.','Mẫu số vẫn là 12 hàng. Trong đó chỉ ba hàng có vòng đứt.')),
 frame('Tìm lại con số 75%','Chọn X. Trong 80 ca phế cầu đã xác nhận, có 24 chỉ thuộc X và 36 cùng thuộc X và Y. Giữ tử số, đổi ba nút mẫu số dưới sổ. Dòng **Xác nhận** cho biết đang chia trên những ca nào.','Dùng một dấu ngoặc ôm 60 ca X. Bên ngoài vẽ thêm ba ngoặc cho 80, 180 và 240. Viết ba tỷ lệ, giữ cả mẫu số sau mỗi phép chia.',set('Chọn tập X và tìm mẫu số làm dòng Xác nhận ghi **75%**.','scope',2,'Với X, {{24 + 36 = 60}}. Nếu {{60 ÷ n = 0,75}} thì {{n = 80}}. Kết quả chỉ nói về nhóm phế cầu đã xác nhận.','Cộng phần chỉ X và phần giao, rồi lấy tổng chia 0,75 để phục hồi mẫu số.',{group:0})),
 frame('Gỡ các ca bị đếm hai lần','Dấu tròn lục là thuộc X, hình thoi nâu là thuộc Y. Trên bản ghi có cả hai dấu thì một ca đi vào cả hai lượt đếm. Nhìn các vùng 24, 36, 12 và nhóm 8 nằm ngoài. Tìm số ca thuộc ít nhất một danh mục.','Vẽ hai vòng cắt nhau. Ghi 36 vào chỗ chung trước. Trừ phần này khỏi 60 và 48 để điền hai phía, cuối cùng thêm 8 bên ngoài.',set('Giữ mẫu số 80 phế cầu. Chọn cách đếm cho **72 ca** thuộc một danh mục hoặc đồng thời cả hai.','group',3,'Cộng hai lượt {{60 + 48 = 108}}. Mỗi ca chung có dư một lượt. Trừ {{36}} còn 72 ca, tức 90% của 80. Kiểm bằng {{80 − 8}}.','Chỉ lấy vùng giao sẽ bỏ các ca chỉ thuộc X hay chỉ thuộc Y. Tìm nút gom cả ba vùng trong hai vòng.',{scope:2})),
 frame('Đổi phạm vi của phân số','Tự chọn một tập và một mẫu số. Tỷ lệ theo dòng Xác nhận chỉ dùng phần đã xác định thuộc tập. Dòng Giả sử bên dưới luôn là câu hỏi riêng trên đủ 240 ca. Hai dòng có thể khác cả tử lẫn mẫu.','Chép phân số trên dòng xác nhận và che số phần trăm. Tính lại, giữ một chữ số thập phân nếu có. Ghi kèm đang đếm loại hay đếm ca.',(_,c)=>{
  const x=totals[c.group],n=bases[c.scope];
  return test('Trong '+n+' ca ở mẫu số đã chọn, xác nhận '+x+' ca thuộc '+classes[c.group]+'. Tỷ lệ phần trăm là bao nhiêu? Làm tròn tới 0,1 nếu cần.',x/n*100,'%','Tính {{'+x+' ÷ '+n+' × 100 ≈ '+px(x/n*100)+'}}. Tử và mẫu đều đếm ca. Chưa có nguy cơ của một nhóm người đối chứng để nói tới hiệu lực.','Dùng dòng Xác nhận. Không đưa dấu × tím của giả định vào phép tính này.',.051)
 }),
 frame('Đặt giả định cho phần thiếu','Chuyển về Cả 240, chọn X. Vòng nét đứt là ca chưa xác định. Kéo thanh tím để đặt một giả định đếm. Mỗi dấu × đại diện một ca trong số 60 ca đó được giả sử thuộc X. Dòng xác nhận cố định vì chưa có hồ sơ mới.','Tô 60 ca chắc chắn thuộc X. Từ tỷ lệ đích, tìm tổng ca cần có rồi dùng dấu khác để vẽ số ca còn thiếu trong vùng nét đứt.',set('Chọn Cả 240 và tập X. Đặt số ca giả định để tỷ phần X trên toàn sổ đạt **35%**.','missing',24,'Cần {{240 × 0,35 = 84}} ca. Đã xác nhận 60 nên giả định thêm {{84 − 60 = 24}} trong 60 ca chưa rõ. Chưa thể báo 84 như số ca đã xác nhận.','Tính số ca tương ứng 35% của 240 rồi trừ đúng 60 ca X đã biết.',{scope:0,group:0})),
 frame('Đọc cận thay cho phỏng đoán','Giữ X. Chuyển thanh tím lần lượt về 0 và 60. Hai đầu là hai cách hoàn tất thông tin còn thiếu. Không có giả định nào buộc nhóm chưa rõ phải lặp đúng cơ cấu của nhóm đã rõ.','Vẽ trục 0–100%. Chấm hai mốc tương ứng giả định ít nhất và nhiều nhất. Phía dưới chép câu kết luận có cả tập type, mẫu số và phạm vi dữ liệu.',quiz('Theo đúng sổ này, tỷ phần ca thật sự thuộc X trong mọi ca có thể nằm trong khoảng nào?','Từ 25% đến 50%','Từ 33,3% đến 75%','Từ 25% đến 75%','Thấp nhất là {{60 ÷ 240}}, cao nhất là {{120 ÷ 240}}. Đây là hai cận logic do thiếu phân loại. Chúng không phải khoảng tin cậy từ một mẫu ngẫu nhiên.','Một phần ba và 75% dùng hai mẫu số riêng, đều khác toàn sổ.','75% lấy 80 ca phế cầu đã biết làm mẫu số. Dù cả 60 ca chưa rõ cùng thuộc X, trên 240 ca cũng chỉ tới 50%.'))
 ],
 sketch:{phase:2,values:{scope:2,group:3,missing:0},connect:false,prompt:'Đặt ba mốc ở tâm số trong các vùng của sơ đồ và mốc cuối vào ô chưa rõ đầu tiên trong sổ.',pins:[['Chỉ X · 24',558,190,17],['Cả X và Y · 36',638,190,17],['Chỉ Y · 12',720,190,17],['Ô đầu tiên của hàng 10',...pos6(180),11]],answer:'Ba vùng bên trong cùng góp vào hợp. Ca chưa rõ nằm ngoài 80 ca phế cầu đã xác nhận, chưa được gán vào vùng nào.'},scene:sixth
});

// 7. The moving mark is a pointer through a catalogue, not a physical product.
const nodes7=[
 ['V','Sản phẩm',224,124,172,[0]],['K1','Lô',134,216,142,[0,1]],['K2','Lô',338,216,142,[0,2]],
 ['U1','Đơn vị',76,312,104,[0,1,3]],['U2','Đơn vị',201,312,104,[0,1,4]],['U3','Đơn vị',338,312,104,[0,2,5]]
];
const titles7=['Cấp phép V','Phiếu K1','Độc lập K2','Nhật ký U1'];
const x7=j=>296+80*j;
const at7=(j,m)=>[0,5,1,4,2,3].indexOf(j)<m;
const relation7=(a,b)=>a===b?'Trùng đối tượng':nodes7[a][5].includes(b)||nodes7[b][5].includes(a)?'Cùng nhánh, khác cấp':'Khác nhánh';
const rows7=c=>[
 [['Sản phẩm','V'],['Dạng trình bày','P'],['Mã lô','Không nêu'],['Đơn vị','Không nêu']],
 [['Nhận dạng','Ghi đạt'],['Hàm lượng','Ghi đạt'],['Tạp chất','Thiếu trang'],['Hoạt lực','92% so chuẩn']],
 [['Sản phẩm','V'],['Dạng trình bày','P'],['Lô được xét','K2'],['Kết luận','Ghi đạt']],
 [['Sản phẩm','V'],['Mã lô','K1'],['Đơn vị','U1'],['Mốc có dữ liệu',c.log+' / 6']]
][c.doc];
function registryNode(j,c,light){
 const [code,kind,x,y,w]=nodes7[j],active=c.object===j,tab=c.doc===j;
 const bg=active?sea:paper,fg=active?paper:ink;
 let g=row(x-w/2,y-30,w,60,10,bg,active?sea:tab?amber:wire,active||tab?2.6:1.6);
 g+=T(x,y-5,kind,16,active?'#e5f2ff':stone,600)+T(x,y+20,j===0?'V   ·   Dạng P':code,20,fg,740);
 if(tab)g+=ghost(path('M'+(x+w/2-22)+' '+(y-34)+'h15v21l-7 -5 -8 5Z',umber,1.55,sun),light);
 return touch('object',j,g)
}
function doc7(c,i,t){
 const x=463,w=352,doc=c.doc,ink2=doc===1?pine:doc===2?Hedge:doc===3?sea:ink;
 const lines=rows7(c),note=['Không có kết luận riêng từng lô','Thiếu tiêu chí cho hoạt lực','Văn bản chỉ ghi đúng mã K2','Xem sáu mốc bên dưới'][doc];
 let g=range(4,j=>pick(x+j*89,66,83,38,'ABCD'[j],'doc',j,doc===j,ink,18));
 g+=path('M464 118 H784 L815 149 V391 H464Z',wire,1.6,paper)+path('M784 118V149H815',wire,1.6,paper2);
 const paperTitle=['Giấy phép','Nhà sản xuất','Xem xét độc lập','Nhật ký đơn vị'][doc];
 g+=L(483,155,paperTitle,19,ink2,730)+band(709,131,60,33,nodes7[doc][0],gold,umber,18);
 g+=lineH(482,796,178,1.6,wire);
 const u=map(t,.03,.95);
 for(let j=0;j<4;j++){
  const y=207+j*41,q=i===1?map(t,j*.18,.31+j*.18):1;
  if(i===1&&j===Math.min(3,Math.floor(4*u)))g+=row(476,y-24,327,34,6,rose);
  g+=L(483,y,lines[j][0],17,stone,590)+ghost(R(796,y,lines[j][1],18,doc===1&&j>=2?brick:ink2,680),.20+.80*q)+lineH(482,796,y+12,1,wire)
 }
 g+=T(638,373,note,16,doc===1?brick:stone,630);
 return g
}
function atlas7(xy){
 return xy.map(([x,y])=>x+' '+y).join('L')
}
function samplePath7(ps,t){
 const d=ps.slice(1).map(([x,y],j)=>Math.hypot(x-ps[j][0],y-ps[j][1]));
 let L=d.reduce((a,b)=>a+b,0)*t;
 for(let j=0;j<d.length;j++){
  if(L<=d[j]&&d[j])return ps[j].map((a,k)=>mix(a,ps[j+1][k],L/d[j]));
  L-=d[j]
 }
 return ps[ps.length-1]
}
function seventh(i,c,t,lab){
 const {doc,object,log}=c,subs=nodes7[object][5];
 let g=top('Dấu xác nhận cho đối tượng nào?','Bốn trích đoạn giả định  ·  dạng P');
 g+=lineV(438,66,396)+L(25,80,'Chọn đối tượng',17,ink,670)+R(418,80,'Cờ vàng = mục trên phiếu',16,umber,620);
 const roads=[[],[[224,153],[224,170],[134,170],[134,186]],[[224,153],[224,170],[338,170],[338,186]],[[134,246],[134,263],[76,263],[76,282]],[[134,246],[134,263],[201,263],[201,282]],[[338,246],[338,282]]];
 for(let j=1;j<6;j++)g+=poly(roads[j],wire,3.6);
 const route=n=>{
  if(n===0)return [[224,88],[224,123]];
  const parent=nodes7[n][5],path=[];
  parent.slice(1).forEach(j=>path.push(...roads[j]));
  return path
 };
 const progress=map(t,.02,.82),toDoc=i===2||i===0||i===3;
 const track=route(toDoc?doc:object);
 g+=poly(route(object),sea,3.5);
 g+=poly(route(doc),amber,2.3,'stroke-dasharray="5 4"');
 if(toDoc&&doc!==0)g+=drawLine('M'+atlas7(track),progress,amber,4.7);
 if(toDoc&&doc!==0){
  const here=samplePath7(track,progress);
  g+=ghost(mark(here[0],here[1],7.2,amber),1-map(t,.76,.93))
 }
 g+=range(6,j=>registryNode(j,c,toDoc?.34+.66*progress:1));
 if(toDoc){
  const n=nodes7[doc];
  if(doc===0)g+=drawLine('M143 157H305Q314 157 314 147V101Q314 91 304 91H144Q134 91 134 101V147Q134 157 143 157',progress,amber,2.3);
  g+=ghost(row(n[2]-n[4]/2-5,n[3]-35,n[4]+10,70,13,'none',amber,1.9,dash),map(t,.70,.98))
 }
 g+=band(24,357,394,36,nodes7[object][0]+' / '+nodes7[doc][0]+'  ·  '+relation7(object,doc),object===doc?grass:paper2,object===doc?pine:ink,17);
 g+=doc7(c,i,t);
 g+=lineH(22,818,409);
 g+=L(24,440,'Nhật ký U1  ·  '+log+'/6 mốc',18,sea,700);
 if(lab)g+=L(24,468,'Dấu ✓  ·  đã ghi',16,stone,600)+L(24,491,'Dấu ?  ·  còn thiếu',16,stone,600);
 g+=line(296,453,696,453,wire,2,dash);
 if(i===4||i===5){
  const p=i===4?map(t,.08,.88):1-map(t,.08,.88);
  const x=x7(5*p);
  g+=row(x-25,424,50,54,8,gold,amber,1.7);
  g+=line(i===4?296:696,453,x,453,amber,4.2)+line(x,419,x,479,amber,2.1)
 }
 g+=range(6,j=>{
  const on=at7(j,log),x=x7(j),y=453;
  let f=dot(x,y,15.5,on?sea:page,on?sea:stone,2.1,on?'':dash);
  if(on)f+=path('M'+(x-7)+' 453l5 5 9 -11',paper,2.8);
  else f+=T(x,459,'?',17,stone,680);
  f+=T(x,495,'T'+(j+1),16,ink,600);
  return f
 });
 g+=pick(742,422,70,34,'−','log',Math.max(2,log-1),false,ink,19)+pick(742,466,70,34,'+','log',Math.min(6,log+1),false,ink,19);
 const note=['Giấy phép ghi phạm vi sản phẩm.','Có hai dòng ghi đạt. Chưa đủ tiêu chí để đọc dòng hoạt lực.','Kết luận độc lập chỉ nêu K2.','Các dấu hỏi ghi chỗ thiếu dữ liệu lịch sử của U1.'][doc];
 const routeName=subs.map(j=>nodes7[j][0]).join(' → ');
 return {svg:g,look:'**Đang tra '+routeName+'.** Phiếu '+('ABCD'[doc])+' nói về '+nodes7[doc][0]+'. '+note+' Đối tượng khớp vẫn cần đúng chủ thể và thuộc tính mà câu hỏi yêu cầu.'}
}
session(7,3,[62,65,68],{
 label:'Đọc bốn tờ giấy theo mã lô',
 goal:'Một giấy phép, một phiếu của nhà sản xuất, một văn bản độc lập và một nhật ký. Bấm từng đối tượng trong cây để xem dấu nào thực sự nói đến đối tượng ấy.',
 source:'Cây hồ sơ giả định của chương 7. Sản phẩm V có dạng P. K1 và K2 là hai mã lô. U1, U2 và U3 là ba mã đơn vị của ví dụ. WHO phân biệt phạm vi sản phẩm đã được cấp phép với việc xem xét riêng từng lô. Các bản nhật ký chỉ dùng để đếm dữ liệu hiện có.',
 limit:'Bài chỉ giải thích ý nghĩa trích đoạn. Dấu “ghi đạt” nhắc lại câu đã có trên tờ giấy. Khoảng trống không tự xác nhận sai hỏng. Cây này không thay đánh giá chuyên môn hay quyết định đối với một sản phẩm thật.',
 related:[5,8],preview:[2,{doc:2,object:1,log:4}],
 controls:[['doc','Trích đoạn',titles7.map((s,j)=>'ABCD'[j]+' · '+s),1],['object','Đối tượng muốn tra',nodes7.map(v=>v[1]+' '+v[0]),1],['log','Số mốc có dữ liệu của U1',2,6,1,3,'/ 6']],
 steps:[
 frame('Nhìn cây từ gốc','Sơ đồ có ba tầng. Nhãn V ở tầng sản phẩm, K ở tầng lô, U ở tầng đơn vị. Bấm một nhánh để tra đối tượng ấy. Cờ vàng nằm ở mục được nêu trực tiếp trên tờ giấy, đường xanh dẫn tới nơi đang tra.','Vẽ gốc V và hai nhánh K1, K2. Điền U1 và U2 dưới K1, U3 dưới K2. Kiểm rằng hai đơn vị cùng lô cũng có mã riêng.',set('Chọn gốc V. Tìm tờ trong A–D cho biết phạm vi cấp phép của V mà không có kết luận riêng từng lô.','doc',0,'Tờ A nêu V và dạng P. Chỉ một sản phẩm vẫn có thể gắn với nhiều mã lô. Không chuyển nội dung dưới gốc V thành hai kết luận độc lập về K1 và K2.','Đọc dòng Mã lô. Tìm đúng văn bản không cần chỉ ra một lô riêng.',{object:0})),
 frame('Soi bốn thuộc tính','Mở B, chọn K1 rồi phát lại. Tìm chữ **Ghi đạt** ở từng dòng. Một con số hoạt lực 92% so chuẩn là một thước đo chức năng. Nếu trích đoạn thiếu tiêu chí áp dụng, ta không tự đóng dấu cho dòng ấy.','Kẻ bốn ô ghi tên bốn thuộc tính. Chỉ đánh dấu vào ô có kết luận đạt trong phiếu. Ở các ô khác hãy chép chính phần có hoặc thiếu.',test('Trong trích đoạn **B** của K1, bao nhiêu trong bốn thuộc tính có kết luận ghi rõ là đạt?',2,'thuộc tính','Chỉ nhận dạng và hàm lượng ghi đạt. Tạp chất thiếu trang. Hoạt lực có số nhưng thiếu tiêu chí. Số 92% không thể đổi thành phần trăm người được bảo vệ.','Đếm số dòng ghi kết luận, không đếm mọi dòng có chữ hay con số. Mở tờ B để đối chiếu.')),
 frame('Đi ngược từ con dấu','Mở C, nhìn mã bên cạnh nhan đề rồi tìm nhánh tương ứng bên trái. Hãy thử cùng lúc mở tờ C và tra K1. Cùng V và P vẫn có thể đi đến hai lô khác nhau.','Đặt một cờ trên đúng lô của C, ghi chủ thể độc lập cạnh nó. Đổi về B rồi đánh dấu lô được nhà sản xuất nhắc. So chiều rẽ ở nút V.',set('Giữ tờ C đang mở. Chọn đúng **lô** có văn bản xem xét độc lập trong tập bốn tờ.','object',2,'Tờ C có chủ thể độc lập, ghi K2. Tờ B thuộc K1 và do nhà sản xuất lập. Không thấy tài liệu độc lập của K1 trong bốn tờ chưa chứng minh K1 chưa từng được xem xét.','So mã bên cạnh nhan đề và dòng Lô được xét, đừng dừng lại ở tên V.',{doc:2})),
 frame('Khác cấp nhưng cùng nhánh','Mở D và chọn K1. Kiểm tra đường nối hai mã. Một nhật ký mang tên U1 gắn với đúng lô, nhưng chỉ mô tả hành trình riêng của đơn vị U1. Bấm U2 để thấy hai đối tượng cùng một nhánh cha.','Bao U1 và U2 trong một ngoặc mang tên K1. Vẽ chuỗi thời gian cho U1. Ở U2 ghi rõ chỗ chưa có tài liệu, không chép chuỗi của U1 sang.',quiz('D có lịch sử của U1. Có thể xác nhận lịch sử của U2 từ D chỉ vì cùng thuộc K1 không?','Chưa, cần thông tin riêng về U2','Được, K1 là lịch sử chung của mọi đơn vị','Chưa, vì U1 và U2 không thuộc cùng lô','K1 là quan hệ chung về mã lô. Hành trình của từng đơn vị là một câu hỏi ở cấp khác. Muốn gán một lịch sử cho U2 cần căn cứ nối với U2.','Truy xuất về cùng nhánh cha không xác định mọi mốc sau đó.','Hai đường từ U1 và U2 đều đi lên K1. Phần thiếu thuộc lịch sử riêng.')),
 frame('Đếm phần còn trống','Nhật ký đặt sáu mốc bắt buộc trong bài đọc. Bấm dấu cộng hoặc trừ để so các bản trích có mức đầy đủ khác nhau. Mốc đầu và cuối đều có mặt. Hai dấu ở đầu và cuối vẫn có thể kẹp nhiều ô trống.','Vẽ sáu vị trí cách đều. Chép dấu đặc và dấu rỗng rồi đếm riêng từng loại. Ghi rõ đây là độ đủ của dữ liệu chứ chưa phải tỷ lệ thời gian đạt yêu cầu.',(_,c)=>test('Theo nhật ký U1 đang hiện, còn thiếu bao nhiêu mốc trong sáu mốc cần đọc?',6-c.log,'mốc','Lấy số mốc quy định trừ số đã có dữ liệu. {{6 − '+c.log+' = '+(6-c.log)+'}}. Không đồng nhất vị trí thiếu với kết quả bằng không.','Mỗi vòng rỗng có dấu hỏi là một mốc còn thiếu. Hai mốc ở rìa cũng thuộc sáu mốc.')),
 frame('Từ tỷ phần về nhật ký','Mở D và chọn U1. Bản tóm tắt nói “có dữ liệu tại hai phần ba số mốc”. Đổi bản trích tới khi đạt đúng tỷ phần. Sau đó tự giải thích vì sao số ấy chưa cho phần thời gian thực có bằng chứng.','Dựng một cách khác có đúng bốn mốc đặc, vẫn giữ đầu và cuối. So với mẫu. Cùng số mốc đầy đủ có bắt buộc cùng đoạn trống không?',set('Chọn D, tra U1. Tìm bản trích có **hai phần ba** số mốc mang dữ liệu.','log',4,'Số mốc có dữ liệu là {{6 × 2 ÷ 3 = 4}}. Còn hai chỗ trống. Cùng tỷ phần có dữ liệu vẫn có nhiều cách sắp các khoảng trống. Không biết diễn biến giữa hai điểm chỉ nhờ đếm mốc.','Mẫu số luôn là sáu vị trí. Thử tìm số mốc bằng hai lần một phần ba của sáu.',{doc:3,object:3}))
 ],
 sketch:{phase:3,values:{doc:3,object:3,log:4},prompt:'Dựng nhánh nhận diện của tờ D. Đánh dấu tâm ba thẻ trên cây theo thứ tự từ gốc tới đơn vị.',pins:[['Sản phẩm V',224,124,21],['Lô có U1',134,216,21],['Đơn vị ghi trong D',76,312,21]],answer:'Đường đúng đi qua K1. K2 cùng sản phẩm, U2 cùng lô với U1, nhưng cả hai đều không phải đối tượng của D.'},scene:seventh
});


// 8 · Passive reports and active event counts come from separate fictional files.
// Each vertical pair of cards either names two distinct events, or names the same one twice.
const years8=[10000,15000,20000],letters8='ABCDEFGHIJKL',xx8=j=>58+j*64;
const study8=({pairs,years,background})=>{
 const T=years8[years],E=background*T/10000;
 return {U:12-pairs,T,E,O:9,d:9-E,ratio:9/E}
};
function report8(x,y,j,ch,shared,alpha){
 const col=shared?umber:steel,fill=shared?gold:sky;
 const g=path('M-18 -23H8L18 -13V24H-18Z',col,1.3,paper)
  +path('M8 -23V-13H18',col,1,fill)
  +row(-17,0,34,23,1,fill)
  +T(-4,-5,String(j+1).padStart(2,'0'),16,col,550)+T(0,18,ch,18,col,720);
 return shift(g,x,y,alpha)
}
function record8(x,y,ch,shared,alpha){
 const col=shared?umber:sea;
 return ghost((shared?ring(x,y,21,amber):'')+dot(x,y,16,col,col,1)+T(x,y+6,ch,18,paper,720),alpha)
}
function lane8(j,i,c,t){
 const x=xx8(j),same=j<c.pairs,col=same?amber:sea,lt=same?'#d3b48b':'#aec6d8';
 const ch=letters8[j],ch2=same?ch:letters8[j+6];
 const a=map(t,j*.06,.65+j*.06),f=i===0?a:i===1?1-a:1;
 const first=same?289:267,second=same?289:314;
 const paths=[[[x-16,127],[x-26,127],[x-26,230],[x-7,first-15]],
              [[x+16,192],[x+26,192],[x+26,second-37],[x+7,second-15]]];
 let g='';
 for(const ps of paths){
  const d='M'+ps.map(u=>u.join(' ')).join('L');
  g+=path(d,lt,1.7);
  g+=drawLine(d,f,col,2.3);
  if(i<2&&a>0&&a<1){
   const [u,v]=samplePath7(ps,f);
   g+=mark(u,v,5.7,col);
  }
 }
 const paperAlpha=i===1?.25+.75*map(a,.44,1):1,nodeAlpha=i===0?.1+.9*map(a,.63,1):1;
 g+=report8(x,127,j,ch,same,paperAlpha)+report8(x,192,j+6,ch2,same,paperAlpha);
 g+=record8(x,first,ch,same,nodeAlpha);
 if(!same)g+=record8(x,second,ch2,false,nodeAlpha);
 return g
}
const scale8=n=>478+n*20,base8=r=>468+47*(r-1);
const drag8=p=>({background:1+Math.round(cap((p.x-468)/47,0,7))});
function countChart8(i,c,t,lab){
 const {T:duration,E,O,d,ratio}=study8(c);
 const o=O;
 const e=i===3?E*map(t,.02,.9):E;
 const u=scale8(e),v=scale8(o),a=scale8(E),b=scale8(O);
 let g=L(449,81,'Theo dõi chủ động',19,ink,710)+R(812,81,'Tổng người năm T',16,stone,580);
 g+=range(3,j=>pick(448+j*124,97,115,37,nd(years8[j]),'years',j,c.years===j,sea));
 if(i===2){
  // Đếm riêng từng nguồn, rồi đặt dấu hỏi tại chỗ chưa thể đối chiếu.
  const {U}=study8(c),a=map(t,.08,.82),u=a*a*(3-2*a),l=533+50*u,r=727-50*u;
  g+=T(631,164,'Bản tin  '+U+'      ·      Theo dõi  '+O,18,ink,700);
  g+=dot(l,250,74,'#f3d8b6cf',amber,2.6)+dot(r,250,74,'#bfdbebaa',sea,2.6);
  g+=T(l-23,257,U,24,umber,710)+T(r+23,257,O,24,sea,710);
  const show=map(t,.54,.87);
  g+=ghost(dot(630,250,19,paper,plum,2.6)+T(630,258,'?',24,plum,740),show);
  g+=band(448,354,364,39,'Số biến cố riêng biệt = '+(U+O)+' − phần trùng',paper2,ink,16);
  return g
 }
 g+=range(17,j=>{
  const x=scale8(j);
  return (j%4===0?lineV(x,181,313,1.4,wire)+T(x,336,j,16,stone,600):lineV(x,306,313,1.2,muted))
 });
 const fx=i===3?map(t,.12,.95):i===4?map(t,.04,.8):1;
 g+=L(449,169,'Quan sát · '+nd(O)+' biến cố',17,sea,700);
 if(lab)g+=R(811,169,'Kỳ vọng · '+(i<4?'r × T / 10.000':nd(E)+' biến cố'),17,teal,680);
 g+=T(457,203,'O',18,sea,680)+T(457,277,'E',18,teal,680);

 if(i>=4){
  const p=i===5?map(t,.08,.88):fx;
  if(d!==0){
   const end=mix(a,b,p),left=Math.min(a,end),width=Math.abs(end-a);
   g+=row(left,184,width,119,0,d>0?'#f8e6b97d':'#dfd3ef85');
   g+=lineV(a,184,305,1.8,teal)+lineV(end,184,305,1.8,sea)
  }else{
   g+=lineV(a,305-121*p,305,3,amber)+ring(a,271,16,amber,.45+.55*p)
  }
 }
 g+=lineH(478,798,313,1.7,stone);
 g+=row(478,186,v-478,22,4,sea)+diamond(v,197,9,sea);
 g+=row(478,260,u-478,22,4,teal)+mark(u,271,8.5,teal);
 // Each group represents 5,000 person years. Breaks are divisions of expected count only.
 if(i===3){
  const unit=c.background/2;
  g+=range(duration/5000-1,j=>scale8(unit*(j+1))<u-6?lineV(scale8(unit*(j+1)),261,281,2.5,paper):'')
 }
 if(i<3)g+=band(448,354,364,39,'Chưa rõ phần trùng với bản tin bên trái',paper2,ink,16);
 else if(i===3)g+=band(448,354,364,39,'E = '+c.background+' × '+nd(duration)+' / 10.000',grass,pine,18);
 else g+=band(448,354,176,39,'O − E = '+dyadic(d),paper2,ink,17)+band(636,354,176,39,'O / E '+(Math.abs(ratio-Number(ratio.toFixed(2)))<1e-6?'= ':'≈ ')+nd(ratio,2),grass,pine,17);
 return g
}
function eighth(i,c,t,lab){
 const {U,E,d}=study8(c),x=base8(c.background);
 let g=top('Một biến cố có thể được báo hai lần','Hai nguồn giả định · cùng loại biến cố H');
 g+=lineV(426,65,399);
 g+=L(24,81,'Báo cáo thụ động',19,ink,710)+R(404,81,'12 thông báo',17,stone,600);
 g+=range(6,j=>lane8(j,i,c,t));
 g+=band(24,354,380,39,i<2?'Cùng chữ cái nghĩa là cùng biến cố':'12 thông báo → '+U+' biến cố được báo',paper2,ink,17);
 g+=countChart8(i,c,t,lab);
 if(i===2){
  g+=drawLine('M33 393H395Q404 393 404 384V363Q404 354 395 354H33Q24 354 24 363V384Q24 393 33 393',map(t,.02,.44),amber,2.2);
  g+=drawLine('M449 392H811',map(t,.65,.98),sea,2.2)
 }
 g+=lineH(22,818,411);
 g+=L(25,443,'Cặp trùng trong bản tin',18,ink,660);
 g+=pick(25,456,58,41,'−','pairs',Math.max(0,c.pairs-1),false,ink,22)
    +band(95,456,121,41,c.pairs+' cặp',c.pairs?gold:paper2,ink,18)
    +pick(228,456,58,41,'+','pairs',Math.min(6,c.pairs+1),false,ink,22);
 if(lab)g+=ring(315,476,11,amber)+ring(315,476,7,umber)+L(333,482,'Trùng',16,umber,660);
 g+=L(449,443,'Nền r  ·  số H trên 10.000 người năm',17,ink,660);
 g+=lineH(base8(1),base8(8),469,3,wire)+lineH(base8(1),x,469,3,teal);
 g+=range(8,j=>lineV(base8(1+j),464,474,1.8,ink)+T(base8(1+j),500,j+1,17,c.background===j+1?teal:ink,650));
 g+=mark(x,469,9,teal)+hitBox(446,451,371,58);
 const dir=d>0?'cao hơn':d<0?'thấp hơn':'bằng';
 const left=i<2?'Hãy đọc chữ trên từng tờ giấy rồi lần theo đường nối tới vòng tròn. **Hai vòng đồng tâm** chỉ một biến cố được báo hai lần.':'Bản tin có **'+U+' biến cố** sau khi gộp trùng. Không có mẫu số người năm cho bản tin này.';
 const right=i===2?'Mỗi số trong vòng là tổng của cả nguồn, kể cả phần có thể trùng. Hai vòng chỉ đặt câu hỏi đối chiếu. Diện tích giao không cho biết đã có bao nhiêu biến cố trùng, thậm chí chưa biết có trùng hay không.':i===3?'Mỗi phần của thanh xanh lục ứng với 5.000 người năm. Lấy mức nền nhân với số nhóm 10.000 người năm trong tổng T.':i>=4?'Bên phải, O **'+dir+'** E. Số kỳ vọng {{E = '+nd(E)+'}} là mốc theo mô hình. '+(d===0?'Hai dấu thẳng hàng trên cùng thang số biến cố.':'Phần tô giữa hai dấu có độ rộng bằng '+nd(Math.abs(d))+' biến cố.'):'Bên phải theo dõi một quần thể có tổng thời gian tính bằng người năm. Hai bảng không cho biết có bao nhiêu biến cố xuất hiện ở cả hai nơi.';
 return {svg:g,look:left+' '+right}
}


session(8,4,[74,75,77],{
 label:'Mười hai thông báo, bao nhiêu biến cố?',
 goal:'Lần theo từng tờ trong bản tin. Đổi số cặp trùng, sau đó xét một nguồn chủ động có mẫu số riêng. Tìm mức nền khiến hai đầu thanh khớp nhau và nói rõ điều còn chưa biết.',
 source:'Hai trích đoạn giám sát giả định của chương 8. Bản tin gồm 12 thông báo, chia thành các cặp trùng rời nhau và những tin riêng. Chữ A–L là mã biến cố đã đối chiếu sẵn. Tập theo dõi chủ động ghi 9 biến cố H. Mỗi kịch bản cho tổng thời gian có nguy cơ T và một mức nền r giả sử so sánh được.',
 limit:'Mô hình minh họa cách đọc số liệu đã cho. Chưa có thông tin về sai số, khác biệt quần thể và cách phát hiện ngoài giả thiết trong bài. Kết quả tính không xác định nguyên nhân ở một người hay mức an toàn của sản phẩm thật.',
 related:[7,9],preview:[5,{pairs:2,years:1,background:4}],
 controls:[['pairs','Số cặp thông báo trùng',0,6,1,2,'cặp'],['years','Tổng thời gian có nguy cơ T',years8.map(y=>nd(y)+' người năm'),1],['background','Mức nền r trên 10.000 người năm',1,8,1,4,'biến cố']],
 point:p=>within(p,446,451,817,509)?drag8(p):null,drag:p=>within(p,446,451,817,509)?drag8:null,
 steps:[
 frame('Từ tờ giấy về biến cố','Mỗi tờ có số thứ tự và một chữ cái. Hai tờ cùng chữ báo về cùng **một biến cố**, dù số tờ khác nhau. Trong bài không có nhóm trùng ba. Bấm cộng, trừ để đổi nội dung bản tin rồi phát lại.','Vẽ hai cột, mỗi cột hai tờ. Cho một cột cùng chữ, cột kia khác chữ. Nối bốn tờ tới đúng số vòng tròn cần có.',(_,c)=>test('Sau khi gộp trùng, bản tin bên trái đang nói tới bao nhiêu biến cố khác nhau?',12-c.pairs,'biến cố','Mỗi cặp có hai tờ nhưng chỉ có một biến cố nên bớt đúng một ở mỗi cặp. {{12 − '+c.pairs+' = '+(12-c.pairs)+'}}. Đây là số biến cố được báo. Tập theo dõi bên phải có cách ghi riêng.','Đếm mỗi chữ một lần. Một vòng kép chỉ được tính một lần dù nhận hai đường nối.'),5600),
 frame('Từ biến cố về số tờ','Xem chiều ngược lại. Mỗi vòng đơn nối về một thông báo. Mỗi vòng kép nối về hai. Một bản tin rút gọn chỉ ghi tám biến cố khác nhau, nhưng vẫn còn đủ 12 tờ.','Vẽ tám vòng. Nối mỗi vòng về một tờ trước. Phân bốn tờ còn dư vào bốn vòng khác nhau. Kiểm lại số cặp.',set('Tìm số cặp trùng để 12 thông báo đại diện đúng **8 biến cố**.','pairs',4,'Mỗi cặp thêm một báo cáo so với số biến cố. {{12 − 8 = 4}} cặp, ứng với tám tờ. Bốn tờ còn lại là bốn biến cố riêng.','Thử bỏ hết cặp trùng rồi tăng từng cặp. Mỗi lần tăng một cặp thì bớt được mấy biến cố?'),5600),
 frame('Hai hệ thống có thể gặp nhau','Trong bài, hai bên dùng cùng định nghĩa H. Bản tin bên trái phụ thuộc vào người gửi báo cáo. Bên phải là một tập được theo dõi chủ động. Chữ cái trong bản tin không có bảng đối chiếu sang tập chủ động.','Vẽ hai vòng giao nhau. Ghi số của mỗi hệ thống bên cạnh và đặt dấu hỏi vào phần giao. Ghi mốc thời gian của biến cố tách khỏi mốc gửi báo cáo.',quiz('Đã gộp hết bản trùng trong tập bên trái. Dữ kiện nào còn thiếu để cộng hai tập và đếm mỗi biến cố H đúng một lần?','Số biến cố có mặt ở cả hai tập','Tổng số người năm trong bản tin thụ động','Thứ tự các tờ báo cáo đã đến hệ thống','Muốn đếm hợp hai tập, lấy tổng hai số đếm rồi trừ phần giao. Gộp trùng trong một tập mới xử lý được các cặp lặp lại ở tập ấy. Đây vẫn chỉ là số ghi nhận.','Người năm giúp tính mật độ. Một mẫu số thời gian không cho số bản ghi giao nhau.','Thứ tự nhận giấy tờ không xác định được hai bản ở hai hệ thống có cùng nói đến một biến cố.')),
 frame('Tính mốc kỳ vọng','Chỉ xét khung bên phải. Nếu mức nền là r biến cố trên 10.000 người năm thì {{E = r × T / 10.000}}. Đổi tổng người năm bằng ba nút. Mỗi vạch trắng trong thanh kỳ vọng chia các phần ứng với 5.000 người năm.','Vẽ một thanh cho 10.000 người năm và ghi r bên cạnh. Vẽ thêm nửa thanh cho 5.000. Tính số kỳ vọng cho cả hai đoạn rồi so với thanh quan sát.',(_,c)=>{
  const {T,E}=study8(c);
  return test('Theo mức nền và tổng thời gian T đang chọn, kỳ vọng bao nhiêu biến cố H ở tập theo dõi chủ động?',E,'biến cố','{{'+c.background+' × '+nd(T)+' / 10.000 = '+nd(E)+'}}. Kỳ vọng là một trị trung bình trong mô hình, có thể lẻ dù số đếm thực tế là số nguyên.','Tính xem T bằng mấy lần 10.000. Nhân hệ số đó với mức nền r trên thước. Giữ phần thập phân nếu có.',.001)
 },5350),
 frame('Kéo thước để hai đầu khớp','Chọn 15.000 người năm. Kéo chấm ở thước r để đầu tròn E thẳng hàng với đầu hình thoi O. Tìm ngược mức nền bằng {{r = O × 10.000 / T}}. So cả hiệu O − E và tỷ số O / E.','Kẻ đường thẳng đứng qua đầu biểu diễn 9 biến cố. Vẽ thanh E có cùng độ dài. Viết cặp giá trị của hiệu và tỷ số khi hai đầu trùng nhau.',set('Đặt T bằng **15.000 người năm**. Tìm r trên 10.000 người năm sao cho O / E bằng 1.','background',6,'Khi tỷ số bằng 1, {{E = O = 9}}. Với 15.000 người năm, mức nền cần tìm là {{9 / 1,5 = 6}} trên 10.000 người năm. Khi đó hiệu bằng 0. Hai số khớp trong mô hình chưa loại trừ sai số hay thiên lệch.','Ở 15.000 người năm, mỗi đơn vị r làm E tăng 1,5. Tìm r để E bằng 9.',{years:1})),
 frame('Khi nào cần đọc thêm?','Trả thông số ban đầu. Với T bằng 15.000 người năm và r bằng 4, tập chủ động có O bằng 9 và E bằng 6. Thử đổi r ở hai phía điểm khớp. Chỉ thay giả định so sánh mà hiệu đã có thể đổi dấu.','Vẽ đầu O, đầu E và tô phần chênh. Ghi một câu về số liệu rồi một câu về điều cần kiểm tra thêm, chẳng hạn mức nền có phù hợp với cơ cấu tuổi và thời kỳ hay không.',quiz('Nếu H là một mối liên hệ mới đáng đánh giá, với O = 9 và E = 6 có thể viết kết luận nào?','O gấp 1,5 lần E, cần đánh giá tín hiệu','Có ba biến cố xác định do V gây ra','Chỉ sáu biến cố đầu tiên có thể là trùng hợp','Tín hiệu đặt ra câu hỏi về một liên hệ khả dĩ. Hiệu 3 là chênh lệch với kỳ vọng. Cần xét dao động ngẫu nhiên, tính phù hợp của mức nền và khả năng phát hiện trước khi đánh giá liên hệ.','Chênh lệch so với trung bình không xác lập quan hệ nhân quả và không gắn tên cho ba trường hợp.','Kỳ vọng không phải danh sách sáu biến cố theo thứ tự thời gian. Mô hình chưa phân nguyên nhân cho từng trường hợp.'))
 ],
 sketch:{phase:5,values:{pairs:2,years:1,background:4},connect:false,prompt:'Tìm một vòng kép trong bản tin rồi đánh dấu hai đầu thanh bên phải. Chấm vào tâm từng dấu.',pins:[['Biến cố chung của hai tờ 01 và 07',58,289,20],['Hình thoi ở đầu O',658,197,17],['Chấm ở đầu E',598,271,17]],answer:'Hai tờ cùng chữ A quy về một biến cố. Đơn vị của hai thanh là số biến cố H trong tập theo dõi chủ động. Khoảng ngang giữa hai đầu tương ứng 3 biến cố.'},scene:eighth
});


// 9 · The same two CI endpoints change order under the decreasing affine map.
// Use the displayed decimal values. Case A explicitly rounds the point and limits.
const series9=[[.16,.33,.67],[.5,.8,1.28],[1,1.2,1.44]],heading9=['Cận thấp','Ước lượng','Cận cao'];
const rrX9=r=>251+360*r,effX9=r=>791-360*r,effect9=r=>Math.round((1-r)*100);
const out9=r=>dyadic(effect9(r),0)+'%';
const direction9=c=>c.trial===0?'cả khoảng nằm ở phía giảm':c.trial===1?'khoảng trải qua cả hai phía':'một cận chạm mốc không khác biệt';
const colors9=[teal,sea,brick],sym9=(j,x,y,size=9)=>[mark,diamond,tri][j](x,y,size,colors9[j]);
const a9=146,b9=292,up9=p=>({probe:Math.round(cap((p.x-251)/3.6,0,150))/100}),down9=p=>({probe:Math.round(cap((791-p.x)/3.6,0,150))/100});
const ruler9=p=>within(p,235,87,811,165)?up9:within(p,235,273,811,359)?down9:null;
function file9(c){
 let g=L(23,81,'Hồ sơ giả định',17,ink,700);
 g+=range(3,j=>pick(23+64*j,95,56,36,'ABC'[j],'trial',j,c.trial===j,ink));
 g+=L(23,160,'Chọn một giá trị RR',16,stone,590);
 g+=range(3,j=>{
  const y=171+39*j,r=series9[c.trial][j],on=c.probe===r;
  return touch('probe',r,patch(21,y,190,34,on?gold:paper,on?amber:wire,6)+sym9(j,40,y+17,7.7)+L(56,y+23,heading9[j],16,ink,590)+R(200,y+23,dec(r,2),17,colors9[j],700))
 });
 g+=patch(21,300,190,89,'#fff2d3','#dcc69b',9);
 g+=T(116,325,'Thước thử',17,umber,660);
 g+=L(35,350,'RR',16,ink,580)+R(198,350,dec(c.probe,2),18,umber,710);
 g+=L(35,376,'Mức giảm',16,ink,580)+R(198,376,out9(c.probe),18,umber,710);
 return g
}
function ticks9(){
 let g=L(243,79,'Tỷ số nguy cơ RR',18,ink,690)+R(805,79,'nguy cơ V / nguy cơ C',16,stone,560);
 g+=lineH(251,791,120,2,stone)+lineH(251,791,318,2,stone);
 g+=range(31,j=>{
  const x=251+18*j,d=j%5===0?6:3;
  let p=lineV(x,120-d,120+d,1.4,stone)+lineV(x,318-d,318+d,1.4,stone);
  if(j%5===0)p+=T(x,103,nd(j/20,2),16,j===20?ink:stone,j===20?780:570)+T(x,349,dyadic(5*j-50,0)+'%',16,j===10?ink:stone,j===10?780:570);
  return p
 });
 g+=L(243,382,'Giảm nguy cơ tương đối',18,ink,690)+R(805,382,'100 × (1 − RR) %',17,stone,660);
 return g
}
function route9(r,j=1){
 // Distinct heights for the two horizontal tangents keep crossing tracks distinguishable.
 const x=rrX9(r),u=effX9(r),ay=187+(j-1)*25,by=251+(j-1)*25;
 const at=f=>[mix(x,u,ease(f)),(1-f)**3*a9+3*(1-f)**2*f*ay+3*(1-f)*f*f*by+f**3*b9];
 const until=f=>{
  const y=mix(a9,ay,f),x2=mix(x,u,f*f),y2=mix(y,mix(ay,by,f),f);
  return 'M'+x+' '+a9+' C'+x+' '+y+' '+x2+' '+y2+' '+at(f).join(' ')
 };
 return {d:until(1),at,until}
}
function link9(r,j,f,active=true,light=false){
 const {d,at,until}=route9(r,j),col=colors9[j];
 let g=path(d,col,1.2,'none','stroke-dasharray="3 5" opacity=".56"');
 if(f>0)g+=path(until(f),col,active?3.3:1.8);
 if(active&&f>0&&f<1){
  const [x,y]=at(f);
  g+=dot(x,y,12,paper,paper,2)+sym9(j,x,y,10)
 }
 return ghost(g,light?.32:1)
}
function ribbon9(c,i,t,lab){
 const z=series9[c.trial],xo=rrX9(c.probe),xu=effX9(c.probe),ref=route9(1,1);
 let g=ticks9();
 const h=(x,y)=>mark(x,y,3,stone);
 const lo=rrX9(z[0]),hi=rrX9(z[2]),left=effX9(z[2]),right=effX9(z[0]);
 if(i>=3){
  g+=row(251,a9-13,360,26,8,grass)+row(611,a9-13,180,26,8,rose)
    +row(251,b9-13,180,26,8,rose)+row(431,b9-13,360,26,8,grass);
  g+=lineV(611,125,a9+18,1.7,ink)+lineV(431,b9-18,314,1.7,ink)
 }
 g+=lineH(lo,hi,a9,7,i<2?wire:stone)+lineH(left,right,b9,7,i<2?wire:stone);
 if(i===3){
  const f=map(t,.07,.92),[xx,yy]=ref.at(f);
  g+=path(ref.d,stone,2.2,'none',dash);
  g+=ring(611,a9,15,ink)+ring(431,b9,15,ink,f);
  g+=ghost(ring(xx,yy,9,ink)+h(xx,yy),1-map(t,.88,1))
 }
 if(i===1){
  const q=route9(c.probe),f=1-map(t,.02,.96),[xx,yy]=q.at(f);
  g+=path(q.d,amber,2.6,'none',dash)+ring(xx,yy,11,amber)+mark(xx,yy,5,amber)
 }
 const active=i===0?[1]:i===1?[]:i===2?[0,2]:i===4?[1]:[];
 for(const j of [0,2,1].filter(j=>!active.includes(j)).concat(active)){
  const f=i===0&&j===1?map(t,.03,.94):i===2&&j!==1?map(t,j===0?.02:.48,j===0?.5:.97):1;
  if(i===1||i===3&&j===0&&c.trial===2)continue;
  if(i!==4||j===1)g+=link9(z[j],j,f,active.includes(j),i===0&&j!==1||i===3)
 }
 for(let j=0;j<3;j++){
  const r=z[j],alpha=i<2&&j!==1?.45:1;
  g+=ghost(sym9(j,rrX9(r),a9,j===0?9:11)+sym9(j,effX9(r),b9,j===0?9:11),alpha)
 }
 g+=path('M'+xo+' 130l-8 -16h16Z',umber,1.6,sun)+path('M'+xu+' 308l-8 16h16Z',umber,1.6,sun);
 if(lab&&i===1)g+=band(259,203,92,33,'RR = ?',paper2,ink,17)+band(693,203,92,33,out9(c.probe),gold,umber,17);
 if(lab&&i===3)g+=band(259,203,95,33,'RR = 1',paper2,ink,17)+band(689,203,96,33,'0%',paper2,ink,17);
 const selected=z.indexOf(c.probe);
 if(selected!==-1)g+=ring(xo,a9,14,amber)+ring(xu,b9,14,amber);
 return g+hitBox(235,87,576,78)+hitBox(235,273,576,86)
}
function absolute9(c,t){
 const r=series9[c.trial][1],d=c.base*(1-r),a=c.base,b=c.base*r,u=map(t,.04,.9);
 let g=L(23,437,'Nguy cơ C / 1.000',17,ink,680);
 g+=pick(23,454,50,39,'−','base',Math.max(10,c.base-10),false,ink,21)+band(81,454,69,39,c.base,sky,sea,18)+pick(158,454,50,39,'+','base',Math.min(60,c.base+10),false,ink,21);
 const axis=x=>283+3.7*x;
 g+=range(2,j=>{
  const y=436+j*42,width=j===0?a:b,fill=j===0?plum:sea;
  return T(255,y+6,'CV'[j],18,fill,730)+row(283,y-9,266.4,18,4,paper2)+row(283,y-9,3.7*width*(j===0?1:u),18,4,fill)+R(604,y+6,nd(width,1),17,fill,680)
 });
 g+=ghost(lineV(axis(a),412,495,1.8,plum)+lineV(axis(b),417,498,1.8,sea)+lineH(axis(a),axis(b),457,3,ink),map(t,.8,.99));
 g+=T(721,435,'Chênh C − V',17,ink,620)+T(721,465,dyadic(d,1)+' / 1.000',20,ink,720);
 g+=T(721,493,'ở RR = '+dec(r,2),16,stone,570);
 return g
}
function compare9(c,t){
 return range(3,j=>{
  const z=series9[j],x=22+j*270,on=c.trial===j,l=x+22,r=x+232,v=p=>l+(r-l)*(1.5-p)/1.5;
  const f=map(t,j*.17,.61+j*.17);
  let g=patch(x,416,254,86,on?grass:paper,on?teal:wire,8);
  g+=T(x+127,444,'ABC'[j]+'  ·  '+out9(z[2])+' đến '+out9(z[0]),17,ink,680);
  g+=lineH(l,r,475,2,wire)+lineV(v(1),453,493,2,ink);
  g+=lineH(v(z[2]),mix(v(z[2]),v(z[0]),f),475,5,stone);
  for(let k=0;k<3;k++)g+=ghost(sym9(k,v(z[k]),475,k===1?8:7),k===2?1:f);
  return touch('trial',j,g)
 })
}
function transfer9(c,i){
 const z=series9[c.trial];
 return range(3,j=>{
  const h=2-j,x=22+j*270,n=z[h],col=colors9[h];
  let g=patch(x,416,254,86,paper,col,8)+sym9(h,x+30,446,8);
  g+=L(x+50,452,['Cận giảm thấp','Giảm tại ước lượng','Cận giảm cao'][j],17,col,680);
  g+=T(x+127,482,dec(n,2)+'  →  '+out9(n),19,ink,650);
  return touch('probe',n,g)
 })
}
function ninth(i,c,t,lab){
 const z=series9[c.trial],letter='ABC'[c.trial];
 let g=top('Vì sao hai cận đổi chỗ?','Khoảng tin cậy 95% · số liệu giả định');
 g+=file9(c)+lineV(224,64,390)+ribbon9(c,i,t,lab)+lineH(22,818,402);
 if(i===4)g+=absolute9(c,t);
 else if(i===5)g+=compare9(c,t);
 else if(i===0||i===1){
  const rr=i===0?z[1]:c.probe;
  g+=L(24,442,i===0?'Tại ước lượng điểm của hồ sơ '+letter:'Từ phần trăm giảm về RR trên thước thử',18,ink,670);
  g+=band(23,455,369,44,i===0?'100 × (1 − '+dec(rr,2)+') %':'1 − ('+dyadic(effect9(rr),0)+' / 100) = '+dec(rr,2),i===0?sky:gold,i===0?sea:umber,20);
  g+=L(429,446,'Khi RR tăng thêm 0,01',17,stone,610)+L(429,480,'mức giảm hạ một điểm phần trăm.',18,ink,700);
 }else g+=transfer9(c,i);
 const ruler='Thước vàng ghép **RR '+dec(c.probe,2)+'** với **'+out9(c.probe)+'**. ';
 const desc=i===0?'Hình thoi ghi ước lượng điểm. Chấm tròn và tam giác là hai cận. Cả hai trục đều tăng từ trái qua phải.':i===1?'Dịch mũi tên ở trục dưới về phía phải. Mũi tên trên chạy theo chiều ngược lại. Hai mốc 1 và 0% trả lời cùng một câu hỏi.':i===2?'Theo dấu tròn ở cận thấp của RR xuống cận cao của mức giảm. Dấu tam giác đi theo chiều ngược lại.':i===3?'Với hồ sơ '+letter+', '+direction9(c)+'. Mức giảm âm thuộc phía tăng nguy cơ tương đối.':i===4?'Thanh C và V cùng tính trên 1.000 người cho một nguy cơ C giả định. Giữ RR ở ước lượng điểm trên thẻ, không dùng con số trên thước vàng.':'Ở cả ba ô nhỏ, vạch đen đứng đều là 0% trên cùng thang. Bấm một ô để xem hồ sơ tương ứng. So vị trí hai cận với vạch trước khi so ước lượng điểm.';
 return {svg:g,look:(i<4?ruler:'')+desc}
}


session(9,3,[85,86],{
 label:'Hai thước đọc khoảng tin cậy',
 goal:'Kéo một mũi tên trên hai trục. Theo đường đi của từng dấu để biến tỷ số nguy cơ thành phần trăm giảm rồi đọc ngược. Thử ba bảng và xem nguy cơ đối chứng ảnh hưởng đến chênh lệch tuyệt đối ra sao.',
 source:'Các hồ sơ A, B, C đều giả định. Mỗi hồ sơ so nguy cơ V với nguy cơ C dương, cùng kết cục và thời gian. A dùng bảng làm tròn của chương 9. B và C dùng trị số được cho sẵn, xem là chính xác cho bài đổi thang. Độ dài trục tuyến tính, RR từ 0 đến 1,5. Các vạch nhỏ tương ứng 0,05 RR hay 5 điểm phần trăm giảm.',
 limit:'Khoảng tin cậy được cho sẵn, không ước lượng từ số liệu cá nhân. Ba hồ sơ dùng để tập đọc, không phải ba nhóm đem so trực tiếp. Minh họa nguy cơ tuyệt đối áp một RR cố định vào những nguy cơ đối chứng giả định. Không dùng để suy ra lợi ích cho từng người.',
 related:[1,8],preview:[2,{trial:1,probe:1.28,base:20}],
 controls:[['trial','Hồ sơ', ['A · Bảng đã làm tròn','B · Bảng thứ hai','C · Bảng thứ ba'],0],['probe','RR trên thước thử',0,1.5,.01,.5,''],['base','Nguy cơ C trong pha 5',10,60,10,20,'/ 1.000']],
 point:p=>ruler9(p)?.(p)||null,drag:ruler9,
 steps:[
 frame('Còn bao nhiêu, giảm bao nhiêu?','RR là tỷ số giữa hai nguy cơ. Nếu RR bằng 0,8 thì nguy cơ ở V bằng tám phần mười ở C. Phần giảm còn lại là hai phần mười, tức 20%. Công thức cho phần trăm giảm là {{100 × (1 − RR)}}. Chọn A rồi nhìn hình thoi đi giữa hai thang.','Kẻ hai trục tăng từ trái qua phải. Chấm RR bằng 0,8 ở trên, đánh dấu 20% ở dưới rồi nối lại. Làm tương tự với RR bằng 0,33.',test('Dùng đúng RR **0,33** đã làm tròn trong bảng A. Mức giảm tương đối tính từ con số này là bao nhiêu phần trăm?',67,'%','{{100 × (1 − 0,33) = 67}}. Trong sổ gốc của chương 9, nguy cơ 2% và 6% cho RR chính xác bằng một phần ba nên mức giảm gần 66,7%. Việc làm tròn giải thích chênh lệch nhỏ này.','0,33 cho phần nguy cơ còn lại so với C. Hãy lấy phần bù rồi đổi thành phần trăm.')),
 frame('Đọc từ thang dưới lên','Kéo tam giác vàng ở trục dưới. Dù cả hai trục tăng sang phải, hai đầu thước di chuyển ngược chiều. Với mức giảm g tính bằng phần trăm, {{RR = 1 − g / 100}}. Ở phía g âm, nguy cơ V lớn hơn nguy cơ C.','Đặt mốc không khác biệt trên cả hai thang. Thử thêm cặp −20% và RR tương ứng. Nối hai cặp bằng hai nét, ghi rõ chiều tăng của mỗi trục.',set('Đặt thước vàng đúng tại **mức giảm 0%**. Mốc RR nào khớp với vị trí đó?','probe',1,'Khi {{RR = 1}}, hai nguy cơ bằng nhau và g bằng 0. Còn {{RR = 0}} đòi hỏi nguy cơ V bằng 0 khi nguy cơ C dương, tương ứng mức giảm 100%.','Kéo thước vàng trên trục dưới tới số 0%. Có thể dùng ô RR trên thước thử để chỉnh từng 0,01.')),
 frame('Lần theo hai dấu ở hai cận','Chọn B. Chấm tròn đánh dấu cận thấp RR, tam giác đỏ đánh dấu cận cao RR. Khi lấy 1 trừ một số càng lớn, kết quả càng nhỏ. Vì vậy {{g thấp = 100 × (1 − RR cao)}}. Bấm một hàng bên trái để đưa thước vàng tới giá trị trên hàng đó.','Vẽ chấm tròn và tam giác lên hai đầu khoảng RR. Giữ nguyên ký hiệu sau khi đổi thang. Xem hai đường nối có cắt nhau không, rồi ghi khoảng mới từ nhỏ đến lớn.',set('Ở **B**, đặt thước thử tại cận RR ứng với **cận thấp** của mức giảm.','probe',1.28,'Cận cao RR là 1,28 và cho {{100 × (1 − 1,28) = −28}}. Cận thấp RR là 0,50 cho 50%. Khoảng mới chạy từ −28% tới 50%. Dấu âm ở đầu thấp cho biết cả khả năng tăng tương đối vẫn nằm trong khoảng.','Chọn hồ sơ B. Theo tam giác đỏ từ cận trái bên dưới trở lên. Đọc đúng giá trị RR ở hàng cùng ký hiệu.',{trial:1}),5900),
 frame('Chạm mốc và đi qua mốc','Lần lượt bấm A, B, C. Vạch đứng đậm nằm tại RR bằng 1 và mức giảm bằng 0%. Một khoảng có thể nằm hẳn một phía, chạm vạch ở một đầu, hoặc có hai đầu ở hai phía. Đọc cả hai cận trước khi tóm tắt.','Vẽ ba đoạn cùng một thang giảm. Đánh dấu vạch dọc ở 0% trên mỗi đoạn. Viết “chứa 0%” cho cả trường hợp chạm và trường hợp đi qua.',set('Tìm hồ sơ mà khoảng giảm có **một đầu đúng bằng 0%** và đầu kia âm.','trial',2,'Hồ sơ C có khoảng RR từ 1,00 tới 1,44. Trên thang giảm, khoảng là −44% tới 0%. A cho 33% tới 84%, B cho −28% tới 50%. Khoảng chứa mốc không khác biệt chưa chứng minh hai nguy cơ tương đương.','Tìm khoảng RR có cận thấp bằng 1, cận cao lớn hơn 1. Dùng các trị số đã cho trong bài.')),
 frame('Cùng tỷ số, khác chênh lệch','Chọn B, nơi RR tại ước lượng điểm là 0,80. Đổi nguy cơ C bằng dấu cộng hoặc trừ ở dưới. Hai thanh đều tính trên 1.000 người. {{V = C × RR}} nên {{C − V = C × (1 − RR)}}. Thước vàng phía trên chỉ dùng để thử đổi thang.','Vẽ hai cặp thanh với cùng RR bằng 0,8. Đặt C lần lượt bằng 20 và 40 trên 1.000. So hai khoảng hở rồi dự đoán nếu tăng C thêm 10 trên 1.000.',set('Giữ hồ sơ **B**. Tìm nguy cơ C để nhóm V có nguy cơ thấp hơn đúng **10 trên 1.000**.','base',50,'Mức giảm tương đối bằng 20%. Gọi số của nhóm C trên 1.000 là x thì {{0,2 × x = 10}}. Suy ra x bằng 50, số của nhóm V bằng 40. Chênh 10 trên 1.000 tương ứng 1 điểm phần trăm.','Chọn B và lấy 10 chia cho phần giảm viết ở dạng thập phân. Đừng chia cho 0,8 vì đó là phần còn lại.',{trial:1})),
 frame('Đọc đúng chữ 95%','So ba khoảng ngắn ở dòng cuối. Mỗi đoạn nói về độ bất định của một ước lượng cho quần thể. Với cùng một cách dựng khoảng và các giả định phù hợp, hãy tưởng tượng nghiên cứu được lặp lại trên nhiều mẫu mới.','Vẽ ba khoảng rồi ghi rõ từng mốc, đơn vị và đối tượng. Nói một câu về vị trí so với 0% và một câu về điều con số 95% không cho biết.',quiz('Chữ **95%** trong khoảng tin cậy theo cách hiểu tần suất nói về điều gì?','Mức bao phủ dài hạn của cách dựng khoảng','Tỷ phần người nhận V tránh được bệnh đích','Tỷ phần cá nhân có mức giảm giữa hai cận','Nếu lặp lấy mẫu và dựng khoảng theo cùng cách dưới các giả định thích hợp, khoảng 95% các khoảng ấy sẽ chứa tham số thật. Một khoảng riêng không phân người thành từng mức đáp ứng.','Mức giảm nguy cơ cần một so sánh hai nguy cơ. Mức tin cậy không cho số người tránh bệnh.','Hai cận mô tả độ bất định khi ước lượng một tham số. Chúng không phải hai phân vị của đáp ứng cá nhân.'))
 ],
 sketch:{phase:2,values:{trial:1,probe:1,base:20},connect:false,prompt:'Ở B, đặt hai đầu đường của chấm tròn rồi hai đầu đường của tam giác. Nối từng cặp trên bản vẽ riêng, giữ nguyên hình dấu.',pins:[['Cận thấp RR ở trên',431,146,17],['Cận cao mức giảm ở dưới',611,292,17],['Cận cao RR ở trên',711.8,146,17],['Cận thấp mức giảm ở dưới',330.2,292,17]],answer:'Chấm tròn đi từ 0,50 tới 50%. Tam giác đi từ 1,28 tới −28%. Thứ tự hai đầu đảo ngược vì phép trừ làm đảo chiều bất đẳng thức.'},scene:ninth
});
})();

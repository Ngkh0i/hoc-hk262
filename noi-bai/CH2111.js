/* CH2111 · Ví dụ mở rộng. Tất cả số liệu ở đây là bài đọc hồ sơ giả định.
   Hình chỉ diễn tả quan hệ lý thuyết, không minh họa thao tác thực hành. */
(()=>{
 'use strict';
 const {add,art,fig,p,ref,txt,left,right,rect,tip,trace,dot,rule,fmt,ink,dim,green,wash,paper,blue,fog,rust,tint,gold,wheat,line}=NOI_BAI;
 const fixed=(v,n=2)=>Number(v).toFixed(n).replace('.',',').replace('-','−');
 const check=(q,a)=>'<details class="nb-check"><summary>'+q+'</summary>'+p(a)+'</details>';
 const table=(caption,cols,rows,numeric=false)=>
  '<table class="ch2111-table'+(numeric?' ch2111-data':'')+'"><caption>'+caption+'</caption><thead><tr>'+
  cols.map(s=>'<th scope="col">'+s+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map(([t,...cells])=>'<tr><th scope="row">'+t+'</th>'+cells.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const badge=(x,y,w,h,name,c=green,bg=wash,n=20)=>{
  return rect(x,y,w,h,bg,6,c,1.6)+txt(x+w/2,y+h/2+7,name,c,n,640);
 };
 const card=(h,image,desc,caption,w=444)=>fig(art(h,image,desc,w),caption);
 const bond=(x,y,u,v,col=ink)=>rule(x,y,u,v,col,2.7);
 const dbl=(x,y,u,v,col=ink,gap=3)=>{
  const len=Math.hypot(u-x,v-y),a=(v-y)/len*gap,b=(u-x)/len*gap;
  return bond(x-a,y+b,u-a,v+b,col)+bond(x+a,y-b,u+a,v-b,col);
 };
 const label=(x,y,s,c=ink,n=22)=>txt(x,y,s,c,n,650);


 // Bài 1 · Tách bằng chứng về một hồ sơ khỏi phán đoán về cả tình huống.
 add('CH2111','1.1','Hai lỗi trên cùng một phiếu được đếm mấy lần?',
  p('Trong 80 phiếu giả định, 24 phiếu thiếu mã sản phẩm và 9 phiếu thiếu ngày sửa tài liệu. Trước khi cộng, hãy tìm xem bao nhiêu phiếu cùng thiếu cả hai.'),
  v=>{
   const counts=[24-v,v,9-v,47+v],colors=[blue,rust,green,dim],fills=[fog,tint,wash,paper];
   const boxes=counts.map((k,j)=>{
    const x=16+(j%2)*209,y=13+Math.floor(j/2)*85;
    return rect(x,y,202,77,fills[j],6,colors[j],1.7)+
      txt(x+101,y+29,['Chỉ thiếu mã','Thiếu cả hai','Chỉ thiếu ngày','Đủ hai trường'][j],colors[j],20,600)+
      txt(x+101,y+62,k+' phiếu',colors[j],23,690);
   }).join('');
   return card(191,boxes,'Bốn nhóm không trùng nhau. Chỉ thiếu mã có '+counts[0]+' phiếu, thiếu cả hai có '+v+', chỉ thiếu ngày có '+counts[2]+', đủ hai trường có '+counts[3]+'.',
    'Mỗi phiếu chỉ nằm trong một ô. Bốn ô cộng lại phải bằng 80.');
  },
  v=>p('Cộng 24 và 9 thì nhóm thiếu cả hai được tính hai lần. Số phiếu thiếu ít nhất một trường là <strong>24 + 9 − '+v+' = '+(33-v)+'</strong>, chiếm '+fmt((33-v)*100/80,2)+'% của 80 phiếu.')+
   p('Đó là tỷ lệ hồ sơ thiếu thông tin. Muốn đánh giá rủi ro còn phải xét khả năng phơi nhiễm và mức độ hậu quả trong tình huống cụ thể. Đủ hai trường cũng chưa chứng minh công việc an toàn.')+
   check('Trong nhóm đã biết thiếu mã, bao nhiêu phần trăm còn thiếu ngày?', 'Chỉ xét 24 phiếu thiếu mã. Có '+v+' phiếu thiếu thêm ngày, nên tỷ lệ là '+v+'/24, xấp xỉ '+fmt(v/24*100,2)+'%.'),
  [['https://institute.acs.org/acs-center/lab-safety/safety-basics-and-ramp/what-is-ramp.html','ACS, bốn câu hỏi của RAMP'],'Unit 1 (2023), tr. 36–39. Số phiếu giả định.'],
  {label:'Số phiếu thiếu cả hai trường',low:0,high:9,step:1,value:5});

 add('CH2111','1.2','Tra từ câu hỏi trên phiếu, rồi mới đọc con số',
  p('Một bản tóm tắt cần ghi ba điều về <b>cùng một sản phẩm</b>. Tên nào đã được xác nhận? Điểm chớp cháy được ghi ra sao? Nhà cung cấp xếp sản phẩm vào nhóm nguy hại nào? Trong phiếu dữ liệu an toàn (SDS), ba căn cứ tương ứng nằm ở mục 1, 9 và 2.'),
  ()=>table('Cách tìm theo tiêu đề trong mẫu SDS 16 mục',['Cần tìm','Mục nên đọc'],[
   ['Đúng sản phẩm','1 · Nhận dạng sản phẩm và nhà cung cấp. 3 · Thành phần. 16 · Thông tin khác, gồm ngày soạn hoặc sửa gần nhất.'],
   ['Bằng chứng về nguy hại','2 · Nhận diện nguy hại. 9 · Tính chất vật lý, hóa học. 10 · Độ ổn định, khả năng phản ứng. 11 · Thông tin độc tính.'],
   ['Kiểm soát và ứng phó','4 · Sơ cứu. 5 · Chữa cháy. 6 · Sự cố phát tán. 7 · Thao tác, lưu giữ. 8 · Kiểm soát phơi nhiễm, bảo hộ.'],
   ['Thông tin bổ sung','12 · Sinh thái. 13 · Thải bỏ. 14 · Vận chuyển. 15 · Quy định.']
  ]),
  ()=>p('Nếu mục 9 ghi “chưa có dữ liệu”, giữ nguyên trạng thái đó trong báo cáo. Điền số 0 sẽ biến chỗ trống thành một kết quả đo. Tra lại đúng sản phẩm và phiên bản với người phụ trách.')+
   check('Mục ghi vật liệu không tương thích có cho biết độc tính qua đường hô hấp không?', 'Mục 10 nói về khả năng phản ứng và các vật liệu không tương thích. Muốn tìm dữ liệu về đường phơi nhiễm và tác động sức khỏe, mở mục 11 rồi kiểm tra thông tin thực sự có trong phiếu.'),
  [['https://www.osha.gov/sites/default/files/publications/OSHA3493QUICKCARDSAFETYDATASHEET.pdf','OSHA 3493, Safety Data Sheets, tr. 1–2'],'Unit 1 (2023), tr. 39. Bảng dùng để tra tài liệu, không quy định quy trình tại lớp.']);

 add('CH2111','1.3','Đọc dòng bị mất tiêu đề trước khi xếp thứ tự',
  p('Hai dòng dữ liệu giả định có cùng loài, cùng đường phơi nhiễm và cùng thời gian theo dõi. Dòng P ghi LD₅₀, tức liều gây chết trung vị. Dòng Q mất tên đại lượng nhưng vẫn còn số 50 ở chỉ số dưới. Đổi đơn vị xong đã đủ để so chưa?'),
  v=>card(193,
   left(14,34,'Hồ sơ',dim,19)+txt(224,34,'Số gốc',dim,19)+right(428,34,'Đổi đơn vị',dim,19)+rule(14,47,428,47,line,1.8)+
   left(14,83,'P · LD₅₀',green,21)+txt(224,83,'0,48 g/kg',ink,21)+right(428,83,'480 mg/kg',green,21)+
   left(14,128,v?'Q · LD₅₀':'Q · ?₅₀',v?blue:rust,21)+txt(224,128,'360 mg/kg',ink,21)+right(428,128,'360 mg/kg',v?blue:rust,21)+
   txt(222,173,v?'Đã xác nhận cùng kết cục':'Còn thiếu kết cục được đo',v?green:rust,21),
   v?'Hai dòng đều là LD₅₀. Giá trị P bằng 480 mg/kg, Q bằng 360 mg/kg.':'P có LD₅₀ bằng 480 mg/kg. Q ghi 360 mg/kg nhưng tên phép đo còn thiếu.',
   'Cùng đơn vị là điều kiện đầu tiên. Hai phép đo còn phải xét cùng kết cục và thiết kế tương đương.'),
  v=>p(v?'Giả sử các điều kiện khác cũng tương đương. Giá trị LD₅₀ được báo cáo của Q bằng 360/480 = <strong>75% của P</strong>. Đây là so sánh hai ước lượng điểm về độc tính cấp trong mô hình đang xét.':'Cả hai số đều tính được theo mg/kg. Dòng Q chưa xác nhận đáp ứng được đo có phải là tử vong hay không. Chỉ số 50 đứng riêng không khôi phục được định nghĩa đó.')+
   check('Nếu có đủ hai LD₅₀, có suy ra được mức tiếp xúc an toàn cho người không?', 'Không. Đây là số liệu độc tính cấp trong một mô hình cụ thể. Đánh giá nguy cơ cho người, kể cả tác động kéo dài, cần thêm bằng chứng phù hợp.'),
  [['https://www.ccohs.ca/oshanswers/chemicals/ld50.pdf','CCOHS, What is a LD₅₀ and LC₅₀?, tr. 1–3'],'P và Q là hai mã giả định.'],
  {label:'Tiêu đề dòng Q',choices:['Chưa tìm lại được','Đã xác nhận LD₅₀'],value:0});

 add('CH2111','1.5','Cùng một mẫu, hai ảnh cân có thể cùng đúng',
  p('Sổ ghi cốc K9 rỗng nặng 12,507 g. Hai ảnh sau cùng ghi K9 và cùng một mẫu, nhưng một ảnh hiển thị cả bì, ảnh kia hiển thị số ròng. Hãy đọc tên chế độ trước khi quyết định có cần trừ bì.'),
  v=>{
   const names=['Cả bì','Đã trừ bì','Không rõ chế độ'],measure=['13,681','1,174','13,681'];
   const title=names[v],m=measure[v],color=v===2?rust:green;
   return card(194,
    rect(20,13,404,96,fog,8,blue,1.8)+left(39,45,'K9',blue,21)+right(405,45,title,color,20)+
    txt(222,90,m+' g',ink,36,680)+
    left(25,147,'Bì K9',dim,20)+right(417,147,'12,507 g',ink,21)+
    left(25,179,'Riêng mẫu',dim,20)+right(417,179,v===2?'Cần đối chiếu':'1,174 g',color,22),
    'Ảnh cân K9, '+title+', hiển thị '+m+' gam. Bì K9 nặng 12,507 gam.',
    'Đây là số đọc mô phỏng. Giả sử mã cốc đúng và bỏ qua sai số làm tròn.');
  },
  v=>p([
    'Ảnh cả bì gồm cả cốc và mẫu. Ghi <strong>13,681 − 12,507 = 1,174 g</strong>. Kiểm ngược bằng cách cộng lại 1,174 + 12,507 = 13,681 g.',
    'Số ròng <strong>1,174 g</strong> đã loại phần cốc. Nếu trừ thêm 12,507 g, ta sẽ thu số âm do trừ bì hai lần. Có thể cộng lại để dự đoán ảnh cả bì.',
    'Nếu ảnh đứng riêng, 13,681 g có thể là số cả bì hoặc số ròng. Hai cách hiểu cho 1,174 g hoặc 13,681 g mẫu. Cần khôi phục chỉ báo trên ảnh hoặc tìm bản ghi độc lập cùng thời điểm.'
   ][v])+
   check('Ngoài con số, nên chép gì để bạn khác đối chiếu?', 'Ghi mã cốc và mẫu, thời điểm, chế độ hiển thị, đơn vị và mã ảnh gốc. Đặt phép tính trên dòng riêng. Khối lượng ròng vẫn bao gồm mọi thành phần có trong mẫu.'),
  [['https://www.nist.gov/pml/owm/faqs/weighing-and-scales-faqs','NIST, Weighing and Scales FAQs, mục Net Weight và Tare'],'Lab report template, tr. 4.'],
  {label:'Ảnh đang xem',choices:['Ảnh cả bì','Ảnh số ròng','Ảnh bị cắt nhãn'],value:0});

 add('CH2111','1.6','Ba cách ghi nồng độ có cho cùng số mol?',
  p('Xét đúng 100 mL của từng dung dịch giả định. Chất X có khối lượng mol 40,0 g/mol. Phiếu A ghi 20,0 g/L. Phiếu B ghi 0,500 mol/L. Phiếu C ghi 2,00% khối lượng. Muốn đọc C phải biết thêm khối lượng riêng của dung dịch C.'),
  v=>{
   const rho=[.90,1,1.1][v],amount=50*rho;
   const bars=[50,50,amount].map((x,i)=>{
    const y=64+51*i,col=[green,blue,rust][i];
    return left(15,y+5,['A','B','C'][i],col,22)+rect(49,y-14,271,19,fog,3)+rect(49,y-14,x*4.5,19,col,3)+right(429,y+4,fmt(x,1)+' mmol',col,20);
   }).join('');
   return card(200,txt(222,28,'Trong mỗi phần 100 mL',ink,22)+bars+
    rule(274,42,274,186,ink,1.5,'4 5'),
    'A và B có 50 mmol X. Với khối lượng riêng '+fixed(rho,v?2:3)+' gam trên mililít, C có '+fmt(amount,1)+' mmol X.',
    'Vạch đứt đánh dấu 50 mmol. Cả ba thanh dùng chung thang đo.');
  },
  v=>{
   const rho=[.90,1,1.1][v],m=100*rho;
   return p('Phiếu A cho 20,0 × 0,100 = 2,00 g X. Chia cho 40,0 g/mol được 0,0500 mol. Phiếu B cho thẳng 0,500 × 0,100 = 0,0500 mol. Cả hai đều có <strong>50,0 mmol</strong>.')+
    p('Phiếu C có ρ = '+fixed(rho,v?2:3)+' g/mL, nên 100 mL dung dịch nặng '+fixed(m,v?0:1)+' g. X chiếm 2,00% của khối lượng đó, tức '+fixed(m*.02)+' g. Chia cho 40,0 rồi đổi mol sang mmol được <strong>'+fixed(50*rho,1)+' mmol</strong>.')+
    check('Nếu C ghi 2,00 g trên 100 mL thì còn cần ρ không?', 'Đã có khối lượng X trong đúng thể tích cần xét. Chia 2,00 g cho 40,0 g/mol được 0,0500 mol, bằng 50,0 mmol.');
  },
  [['https://openstax.org/books/chemistry-2e/pages/3-3-molarity','OpenStax, Chemistry 2e, mục 3.3'],'Hướng dẫn thí nghiệm Hóa hữu cơ, bản Việt 2021, tr. 24, mục 1.5.'],
  {label:'Khối lượng riêng của C',choices:['0,900 g/mL','1,00 g/mL','1,10 g/mL'],value:2});


 // Bài 2 · Mẫu số của nhánh song song và bước nối tiếp.
 add('CH2111','2.10','Khi nào cộng, khi nào nhân hai tỷ lệ thu hồi?',
  p('Có 120 mg X ban đầu. Báo cáo ghi 50% và 30%. Trước khi tính lượng X cuối, hãy tìm xem mỗi tỷ lệ dùng lượng ban đầu hay chỉ dùng lượng đi vào một bước.'),
  v=>{
   const d=v?
    badge(103,12,238,42,'Ban đầu · 120 mg',blue,fog)+
    tip(222,56,222,95,ink,2.3,9)+left(242,83,'50% của 120',ink,19)+
    badge(103,99,238,42,'Sau bước 1 · 60 mg',green,wash)+
    tip(222,143,222,182,ink,2.3,9)+left(242,171,'30% của 60',ink,19)+
    badge(103,186,238,42,'Sau bước 2 · 18 mg',rust,tint):
    badge(103,12,238,42,'Ban đầu · 120 mg',blue,fog)+
    tip(198,55,112,96,green,2.5,9)+tip(246,55,332,96,blue,2.5,9)+
    badge(10,100,207,42,'A · 50% của 120',green,wash)+badge(227,100,207,42,'B · 30% của 120',blue,fog)+
    txt(113,177,'60 mg',green,23)+txt(331,177,'36 mg',blue,23)+
    rule(72,193,372,193,dim,1.5)+txt(222,223,'Hai nhánh thu 96 mg',rust,22);
   return card(240,d,v?'Hai bước nối tiếp. 50% của 120 mg là 60 mg, 30% của 60 mg là 18 mg.':'Hai nhánh tách biệt. A thu 60 mg và B thu 36 mg, cả hai tính trên 120 mg.',
    v?'Sau bước 1, chỉ 60 mg đi vào bước 2.':'A và B là hai phần riêng của lượng X đầu. Mỗi phần được tính đúng một lần.');
  },
  v=>p(v?'Chỉ lượng đi qua cả hai bước mới nằm trong phần thu cuối. Tỷ lệ chung là 0,50 × 0,30 = <strong>15%</strong>. Có 18 mg X trong phần này.':'Hai tỷ lệ cùng chia cho 120 mg và đại diện hai phần không trùng nhau. Cộng 60 + 36 = 96 mg X, tức <strong>80%</strong> lượng đầu.')+
   check('Phần còn lại có chắc đã bị phân hủy không?', 'Còn '+(v?'102':'24')+' mg X ban đầu chưa được giải thích bằng phần thu cuối. Đó là chênh lệch kiểm kê. Cần phân tích thêm các dòng khác và khả năng biến đổi của X trước khi kết luận.'),
  ['Student Manual (2020), tr. 29, mục 1.10 về hiệu suất. Số liệu hai dòng là ví dụ riêng về thu hồi.'],
  {label:'Hai tỷ lệ mô tả',choices:['Hai nhánh riêng','Hai bước nối tiếp'],value:0});


 // Bài 3 · Aspirin. Dùng cùng khung để kiểm cả vị trí nhóm thế và điện tích.
 function ringPoint(x,y,r,i){
  const angle=Math.PI*(i/3-.5);
  return [x+r*Math.cos(angle),y+r*Math.sin(angle)];
 }
 function benzene(x,y,r){
  const vs=Array.from({length:6},(_,i)=>ringPoint(x,y,r,i));
  return trace('M'+vs.map(q=>q.join(' ')).join(' L')+' Z',ink,2.7)+dot(x,y,.59*r,'none',ink,2.1);
 }
 function aspirinShape(v){
  const index=[0,2,4][v],pt=i=>ringPoint(150,130,66,i);
  const [x,y]=pt(index),[u,w]=pt(1);
  const stem=bond(u,w,236,80,green)+left(241,87,'O–C(=O)–CH₃',green,23,650);
  const acid=[
   bond(x,y,150,40,blue)+left(142,31,'COOH',blue,22,650),
   bond(x,y,236,180,blue)+left(241,187,'COOH',blue,22,650),
   bond(x,y,65,180,blue)+right(62,187,'HOOC',blue,20,650)
  ][v];
  const note=v===2?'Ba cạnh giữa hai chỗ gắn':'Một cạnh giữa hai chỗ gắn';
  return benzene(150,130,66)+stem+acid+rule(15,215,429,215,line,1.5)+txt(222,247,note,v===2?rust:green,22);
 }
 add('CH2111','3.1','Đổi hướng vẽ hay đổi vị trí trên vòng?',
  p('Vẽ lại vòng thơm của aspirin. Tìm carbon gắn với –COOH, rồi đi theo đường ngắn nhất trên vòng tới carbon gắn với –O–C(=O)–CH₃. Đếm số cạnh đã đi qua.'),
  v=>card(263,aspirinShape(v),
    'Vòng benzen mang nhóm carboxyl và nhóm acetoxy. Hai chỗ gắn cách nhau '+(v===2?'ba cạnh.':'một cạnh.'),
    'Mỗi đỉnh vòng là một carbon. Vòng tròn nhỏ chỉ hệ electron π của vòng thơm.'),
  v=>p([
    'Hai chỗ gắn kề nhau, tức vị trí <b>ortho</b>. Nhánh –COOH còn một O–H. Ở nhánh kia, O nối trực tiếp với vòng đã là một phần của nhóm ester.',
    'Hai chỗ gắn vẫn kề nhau. Lật cách nhìn của hình đầu quanh trục qua hai đỉnh đối diện có thể cho hình này. Vẫn là <b>aspirin</b> dù nhóm –COOH nằm thấp hơn.',
    'Hai chỗ gắn đối diện nhau, tức vị trí <b>para</b>. Số nguyên tử và hai loại nhóm chức vẫn như cũ, nhưng liên kết trên vòng cho một đồng phân vị trí khác aspirin.'
   ][v])+
   check('Che tên chất và đếm số liên kết C=O trong một phân tử của hình này.', 'Có hai. Một thuộc carboxyl, một thuộc ester. Dùng số liên kết C=O có thể kiểm phép đếm nhóm chức, còn muốn phân biệt ortho với para phải xét chỗ gắn.'),
  [['https://webbook.nist.gov/cgi/cbook.cgi?ID=C50782&Mask=FFFFFF','NIST Chemistry WebBook, Aspirin, công thức cấu tạo'],'Bản Việt 2021, tr. 42 hình 1. Student Manual (2020), tr. 46.'],
  {label:'Cách vẽ',choices:['Hình đầu','Lật hướng nhìn','Đổi chỗ gắn'],value:0});

 function acylAddition(stage){
  const after=stage===1;
  const pair=(x,y,c)=>dot(x-4,y,2.6,c)+dot(x+4,y,2.6,c);
  const from=label(95,148,'O',green,25)+label(33,148,'Ar',ink,23)+label(95,211,'H',ink,22)+
   bond(54,140,79,140)+bond(95,158,95,187)+pair(94,114,green);
  const to=label(234,148,'C',ink,25)+label(234,57,'O',blue,25)+
    left(226,211,'CH₃',ink,22,650)+bond(234,158,234,188)+
    left(304,148,'O–C(=O)CH₃',ink,21,640)+bond(250,140,298,140)+pair(233,25,blue)+
    dot(208,44,2.6,blue)+dot(208,53,2.6,blue);
  const bonds=after?
    bond(111,140,218,140,green)+bond(234,66,234,122,blue)+
    label(118,127,'+',green,19)+label(258,41,'−',blue,21)+pair(263,58,blue):
    pair(118,134,green)+dbl(234,66,234,122,blue,4.2)+
    trace('M123 129 C142 91 190 92 216 129 M202 124 L216 129 L214 115',green,2.5)+
    trace('M240 96 Q286 86 253 59 M254 71 L253 59 L266 59',blue,2.5);
  return from+to+bonds+
   txt(222,249,after?'Hai O mang điện tích trái dấu':'Hai mũi tên, mỗi mũi tên một cặp',after?rust:ink,20);
 }
 add('CH2111','3.2','Khi có liên kết mới, điện tích đi đâu?',
  p('Xét riêng bước cộng vào một carbonyl <b>chưa proton hóa</b>. Ar là phần vòng còn lại của acid salicylic. Theo dõi hai O có vẽ cặp electron. Dự đoán điện tích của từng O sau bước cộng, trước khi xét chuyển proton.'),
  v=>card(265,acylAddition(v),v?'Liên kết mới giữa O phenol và C hình thành. O phenol mang điện dương, O carbonyl mang điện âm.':'Cặp tự do từ O phenol hướng đến C acyl. Cặp π của liên kết C=O dịch về O carbonyl.',
    'Dấu chấm đi thành cặp biểu thị electron tự do. Hình phẳng dùng để đếm liên kết, không biểu diễn góc liên kết.'),
  v=>p('Điện tích hình thức bằng số electron hóa trị của nguyên tử tự do, trừ đi số electron không liên kết và trừ tổng bậc liên kết. O có 6 electron hóa trị. Mỗi cặp tự do góp 2 electron không liên kết. Liên kết đơn tính 1, liên kết đôi tính 2.')+p(v?'O bên trái có ba liên kết đơn và một cặp tự do, nên điện tích hình thức bằng 6 − (2 + 3) = <b>+1</b>. O phía trên có một liên kết đơn và ba cặp tự do, nên 6 − (6 + 1) = <b>−1</b>. Tổng vẫn bằng 0.':'Mũi tên từ cặp electron bên trái tạo thêm một liên kết đơn. Mũi tên từ phần π của C=O đưa một cặp về O phía trên. C hiện có bốn đơn vị bậc liên kết và vẫn có bốn sau cả hai thay đổi.')+
   p('Nếu bản vẽ đầu đã có thêm proton trên O carbonyl thì phải đếm lại từ trạng thái mang điện đó. Không chuyển nguyên cặp dấu + và − sang một hình có số H khác.')+
   check('Nếu bỏ mũi tên từ liên kết π nhưng vẫn tạo liên kết mới, hình sai ở đâu?', 'Carbon sẽ có một liên kết đôi và ba liên kết đơn, tổng bậc bằng năm. Mô hình Lewis thông thường chỉ cho carbon này tối đa tám electron xung quanh.'),
  [['https://openstax.org/books/organic-chemistry/pages/6-5-using-curved-arrows-in-polar-reaction-mechanisms','McMurry, Organic Chemistry, mục 6.5'],['https://openstax.org/books/organic-chemistry/pages/21-5-chemistry-of-acid-anhydrides','Mục 21.5, anhydride'],'Bản Việt 2021, tr. 42 hình 1 nêu phương trình gộp. Sơ đồ trung gian dùng để đếm electron.'],
  {label:'So hai trạng thái',choices:['Trước khi cộng','Vừa tạo liên kết'],value:0});

 add('CH2111','3.3','Đọc ngược số mol qua phần tăng khối lượng',
  p('Hồ sơ giả định có 10 mmol acid salicylic và 7 mmol anhydride acetic hữu dụng. Tỷ lệ mol của hai chất và aspirin là 1, 1 và 1, nên trần là <b>7 mmol</b>. Báo cáo cho thêm chênh lệch giữa khối lượng aspirin đã tạo và khối lượng acid salicylic thực sự đi vào lượng aspirin đó.'),
  v=>{
   const gain=[210,294,336][v],n=gain/42;
   return card(215,
    left(17,31,'Theo từng mmol sản phẩm',ink,21)+
    rect(17,53,276,34,wash,4,green,1.7)+rect(293,53,84,34,tint,4,rust,1.7)+
    txt(155,78,'138 mg',green,22)+txt(335,78,'42 mg',rust,20)+
    left(17,118,'Acid đã tham gia',green,19)+right(426,118,'Phần tăng',rust,19)+
    rule(17,136,426,136,line,1.5)+
    txt(222,169,gain+' mg ÷ 42 mg/mmol = '+n+' mmol',n>7?rust:ink,21)+
    txt(222,201,n>7?'Vượt trần 7 mmol':n===7?'Vừa bằng trần':'Còn dưới trần',n>7?rust:green,20),
    'Một mmol aspirin nặng 180 mg. So với 138 mg acid đã tham gia, khối lượng tăng 42 mg. Báo cáo tăng '+gain+' mg.',
    'Khối lượng mol quy tròn của acid salicylic và aspirin lần lượt là 138 và 180 g/mol.');
  },
  v=>p(['Mức tăng 210 mg cho 5 mmol aspirin, tương ứng 900 mg. So với 7 mmol lý thuyết, phần đã tạo đạt 5/7 ≈ <b>71,4%</b>. Còn phải biết lượng thu cuối để tính hiệu suất cô lập.',
    'Mức tăng 294 mg cho 7 mmol aspirin. Đối chiếu khối lượng, 7 × 180 − 7 × 138 = 294 mg. Tạo đủ trần không bảo đảm thu được toàn bộ aspirin.',
    'Mức tăng 336 mg đòi hỏi 8 mmol aspirin, vượt 7 mmol anhydride theo hồ sơ. Hai dữ kiện mâu thuẫn trong mô hình. Hãy kiểm lại cơ sở khối lượng, độ tinh khiết và đơn vị của từng dòng.'
   ][v])+
   check('Vì sao không lấy khối lượng acid salicylic ban đầu để trừ?', 'Phần acid dư không góp vào aspirin. Nếu dùng cả lượng dư làm số trừ thì chênh lệch không còn bằng 42 mg nhân số mmol aspirin đã tạo.'),
  ['Student Manual (2020), tr. 29 và 46. Bản Việt 2021, tr. 42 hình 1. Số liệu tự đặt theo tỷ lượng 1 trên 1.'],
  {label:'Khối lượng tăng theo báo cáo',choices:['210 mg','294 mg','336 mg'],value:0});


 add('CH2111','3.4','Một tín hiệu mẫu, ba kết luận có thể có',
  p('Cả ba phiếu giả định đều ghi mẫu ở mức 18. Mỗi phiếu có mẫu trắng để ước lượng nền và đối chiếu dương để kiểm tra khả năng nhận ra tín hiệu. Theo quy ước riêng của bài, đối chiếu phải cao hơn trắng ít nhất 12 đơn vị. Chỉ khi đối chiếu đạt mới phân loại mẫu. Mẫu được tính là có tín hiệu khi cao hơn trắng ít nhất 5 đơn vị.'),
  v=>{
   const b=[14,10,14][v],a=[34,34,21][v],x=n=>149+7.1*n;
   const base=x(b),th=x(b+5),control=x(b+12);
   const rows=['Trắng','Mẫu','Đối chiếu'].map((s,j)=>{
    const y=76+j*49,num=[b,18,a][j],col=[dim,blue,green][j];
    return left(13,y+6,s,col,20)+rule(149,y,x(36),y,line,1.7)+
     rule(149,y,x(num),y,col,6)+dot(x(num),y,6,col)+right(435,y+7,num,col,21);
   }).join('');
   return card(229,
    left(13,31,'Tín hiệu mô phỏng',ink,20)+
    txt(base,55,'Nền',dim,19)+rule(base,61,base,188,dim,1.7,'3 4')+rows+
    rule(th,107,th,143,rust,2.2)+rule(control,156,control,192,rust,2.2)+
    txt(222,215,'Mốc của mẫu '+(b+5)+'  ·  Mốc đối chiếu '+(b+12),rust,20),
    'Trắng bằng '+b+', mẫu bằng 18, đối chiếu bằng '+a+'. Mốc mẫu bằng '+(b+5)+', mốc đối chiếu bằng '+(b+12)+'.',
    'Vạch đứt là mức của mẫu trắng. Hai vạch ngắn đánh dấu hai mốc khác nhau trên cùng thang đo.');
  },
  v=>p(['Đối chiếu đạt vì 34 − 14 = 20. Mẫu cho 18 − 14 = 4, thấp hơn mốc 5. Chỉ có thể ghi <b>chưa phát hiện theo quy ước này</b>. Một lượng nhỏ vẫn có thể hiện diện.',
    'Đối chiếu đạt vì 34 − 10 = 24. Mẫu cho 18 − 10 = 8 nên vượt mốc 5. Có tín hiệu phù hợp với phép thử nhưng chưa biết tín hiệu do chất nào đóng góp bao nhiêu.',
    'Đối chiếu chỉ cao hơn nền 21 − 14 = 7, thấp hơn 12. Phiếu này chưa đủ căn cứ để phân loại mẫu. Ngay cả khi tính được 18 − 14 = 4, cũng chưa thể dùng số ấy để kết luận âm tính.'
   ][v])+
   check('Một tín hiệu màu phù hợp với acid salicylic có xác định được nguồn gốc của nó không?', 'Acid salicylic có thể còn lại từ đầu hoặc xuất hiện khi aspirin thủy phân. Cần dữ liệu trước và sau để phân biệt, đồng thời phải xét các chất khác có thể gây màu.'),
  [['https://www.bellevuecollege.edu/wp-content/uploads/sites/140/2014/06/aspirin-purity.pdf#page=5','Bellevue College, Aspirin Purity, phần III, tr. 5'],'Mốc 12 và 5 chỉ dùng để học cách đọc phiếu, không phải tiêu chuẩn thực nghiệm.'],
  {label:'Phiếu đối chiếu',choices:['Phiếu P','Phiếu Q','Phiếu R'],value:0});

 add('CH2111','3.5','Mẫu tinh khiết hơn thì lượng aspirin có tăng?',
  p('Một phiếu ghi mẫu thô nặng 2,40 g và chứa 70% aspirin. Sau tinh chế, mẫu khô nặng 1,20 g và chứa 98% aspirin. Hãy đổi cả hai hàng sang gam aspirin trước khi tính thu hồi.'),
  ()=>card(205,
    left(14,32,'Mẫu thô · 2,40 g',ink,21)+right(430,32,'70% aspirin',green,20)+
    rect(14,48,416,28,fog,3,blue,1.5)+rect(14,48,291.2,28,wash,3,green,1.5)+
    txt(159,69,'1,680 g aspirin',green,20)+
    left(14,121,'Mẫu khô · 1,20 g',ink,21)+right(430,121,'98% aspirin',green,20)+
    rect(14,137,208,28,fog,3,blue,1.5)+rect(14,137,203.84,28,wash,3,green,1.5)+
    txt(116,158,'1,176 g aspirin',green,20)+
    rule(14,187,430,187,dim,1.6)+[14,222,430].map(x=>rule(x,180,x,194,dim,1.6)).join(''),
    'Mẫu thô có 1,680 g aspirin trong 2,40 g mẫu, mẫu khô có 1,176 g trong 1,20 g mẫu.',
    'Cùng thang khối lượng. Từ trái đến phải, ba vạch ứng với 0, 1,20 và 2,40 g. Đoạn có chữ biểu diễn lượng aspirin.'),
  ()=>p('Phần aspirin thu lại là (1,20 × 0,98)/(2,40 × 0,70) = <strong>70%</strong>. Tỷ lệ 1,20/2,40 = 50% chỉ so hai khối lượng mẫu. Độ tinh khiết tăng vì phần ngoài aspirin giảm nhiều hơn theo tỷ lệ.')+
   p('Chênh lệch 1,680 − 1,176 = 0,504 g aspirin chưa cho biết phần nào còn nguyên ở dòng khác và phần nào đã thủy phân.')+
   check('Nếu phiếu thô bị mất số cân nhưng vẫn biết độ tinh khiết 70% và thu hồi 70%, suy ngược được không?', 'Chia 1,176 g cho 0,70 thu được 1,680 g aspirin trước tinh chế. Chia tiếp cho 0,70 mới được 2,40 g mẫu thô. Hai số 0,70 mang ý nghĩa khác nhau.'),
  [['https://webbook.nist.gov/cgi/cbook.cgi?ID=C50782&Mask=FFFFFF','NIST Chemistry WebBook, Aspirin, phương trình thủy phân'],'Bản Việt 2021, tr. 23–24 và tr. 42. Các khối lượng trên hình là số tính trung gian.']);



 // Bài 4 · Theo dõi các nguyên tử bằng chỗ gắn của chúng, kể cả khi đổi cách vẽ.
 function aldolMap(v){
  const before=v===0;
  const aldehyde=label(35,119,'Ph')+bond(54,111,90,111)+label(105,119,'C',green,24)+
   (before?dbl(105,56,105,93,green):bond(105,56,105,93,green))+
   left(96,47,before?'O':'OH',green,23,650)+
   bond(105,129,105,167,rust)+left(96,191,'H*',rust,23,650);
  const ketone=label(214,119,before?'H₃C':'CH₂',blue)+bond(241,111,285,111,blue)+
   label(300,119,'C',blue,24)+dbl(300,56,300,93,blue)+label(300,47,'O',blue,23)+
   bond(315,111,367,111,blue)+left(373,119,'CH₃',blue,22,650);
  const center=before?label(153,120,'+',dim,25):bond(120,111,187,111,rust);
  const clue=before?
   txt(296,179,'Hai đầu CH₃ tương đương',blue,19):
   trace('M153 122 V161 H185',rust,1.9)+left(196,168,'Liên kết C–C mới',rust,19);
  return aldehyde+ketone+center+clue;
 }
 add('CH2111','4.1','Hydrogen trên –CHO đi đâu sau bước cộng?',
  p('Trên hình, Ph là vòng phenyl C₆H₅–. Dấu * chỉ hydrogen đã gắn trực tiếp với carbon của –CHO. Giữ nguyên liên kết C–H* khi vẽ lại. Nếu không có trao đổi H ở đây, carbon ấy đi vào nhóm nào?'),
  v=>card(212,aldolMap(v),
    v?'Sau cộng, H đánh dấu vẫn gắn với C mang OH bên cạnh Ph. Carbon này nối với CH₂ của phần khung acetone.':'Đầu benzaldehyde là Ph gắn C có nối đôi O và một H đánh dấu. Acetone có hai đầu methyl cạnh C=O.',
    'Hai khung được đặt cùng hướng ở cả hai hình. Dấu * dùng để theo dõi vị trí.'),
  v=>p(v?'H* ở lại trên carbon nay mang –OH. Liên kết mới nối carbon này với carbon α của acetone. Phần –CO–CH₃ của acetone vẫn còn nhóm C=O. Đây là cấu trúc sau cộng và nhận proton, trước khi tách nước.':'H* nằm <b>ngay trên</b> carbon của C=O. Hydrogen α phải nằm trên carbon <b>kề</b> carbonyl. Ở benzaldehyde, carbon vòng kề –CHO đã gắn với hai carbon vòng và với –CHO, nên không mang H.')+
   check('Nếu đánh dấu một H ở đầu CH₃ của acetone thì có chắc đó là cùng kiểu vị trí với H* không?', 'Không. H ở CH₃ của acetone là Hα. Cả hai đầu CH₃ đều cạnh carbonyl, nên acetone có sáu Hα trong công thức ban đầu.'),
  [['https://openstax.org/books/organic-chemistry/pages/23-5-mixed-aldol-reactions','McMurry, Organic Chemistry, mục 23.5'],'Bản Việt 2021, tr. 28 hình 2. Phần theo dấu H là mô hình suy từ liên kết.'],
  {label:'Đối chiếu khung',choices:['Hai chất ban đầu','Sau cộng, đã nhận H⁺'],value:0});

 add('CH2111','4.2','Tìm hai carbon trở thành nối đôi',
  p('Sau cộng aldol, bắt đầu đếm từ carbon của nhóm C=O còn lại. Carbon sát nó là α. Carbon kế tiếp theo hướng vòng phenyl là β. Hãy thử chép hai dòng công thức và gạch đúng phần thay đổi.'),
  ()=>{
   const row=(y,dry)=>label(29,y,'Ph',ink,21)+bond(51,y-7,79,y-7)+
    label(107,y,'CH',green,21)+
    (dry?dbl(131,y-7,182,y-7,rust):bond(131,y-7,182,y-7,rust))+
    label(213,y,dry?'CH':'CH₂',blue,21)+bond(241,y-7,276,y-7)+
    label(289,y,'C',ink,22)+dbl(289,y-22,289,y-47)+label(289,y-55,'O')+
    bond(304,y-7,368,y-7)+left(374,y,'CH₃',ink,21,630)+
    (dry?'':bond(100,y-23,100,y-47,green)+left(92,y-55,'OH',green,21,630));
   return card(278,
    row(88,false)+txt(107,119,'β',green,22)+txt(213,119,'α',blue,22)+
    rule(20,140,424,140,line,1.6)+row(227,true)+txt(107,258,'β',green,22)+txt(213,258,'α',blue,22),
    'Dòng trên Ph–CH(OH)–CH₂–CO–CH₃. Dòng dưới Ph–CH=CH–CO–CH₃. Liên kết giữa carbon beta và alpha trở thành liên kết đôi.',
    'Dòng trên là sản phẩm cộng. Dòng dưới là sản phẩm ngưng tụ mono. Ph là C₆H₅–. Hai dòng chỉ mô tả liên kết, chưa quy định cấu hình E hoặc Z.');
  },
  ()=>p('Trên hình, β mất phần –OH, α bớt một H và hai carbon có thêm một liên kết π. Tính ròng, C₁₀H₁₂O₂ giảm một H₂O thành <b>C₁₀H₁₀O</b>. Nhóm C=O của ketone vẫn ở nguyên vị trí.')+
   check('Nếu hình mới vẫn còn CH₂ ở vị trí α nhưng đã vẽ Cα=Cβ, sai ở đâu?', 'Carbon α sẽ có hai liên kết với H, một liên kết đơn với carbonyl và một liên kết đôi với β. Tổng bậc là năm. Sửa CH₂ thành CH rồi kiểm lại cả công thức phân tử.'),
  [['https://openstax.org/books/organic-chemistry/pages/23-3-dehydration-of-aldol-products-synthesis-of-enones','McMurry, Organic Chemistry, mục 23.3'],'Student Manual (2020), tr. 33 hình 2.']);

 add('CH2111','4.3','Ba nguyên tử O đi vào những phân tử nào?',
  p('Một khung acetone và hai khung benzaldehyde cho một phân tử bis cùng hai phân tử nước theo phương trình gộp. Đặt dấu * lên một O để theo dõi. Giả sử hai lần ngưng tụ đều đi theo mô hình ở mục 4.2 và không có trao đổi oxygen.'),
  v=>{
   const src=['O của ketone','O aldehyde thứ nhất','O aldehyde thứ hai'];
   const dest=['C=O của bis','Nước thứ nhất','Nước thứ hai'];
   const parts=src.map((s,j)=>{
    const y=70+j*59,col=v===j?rust:ink;
    return rect(10,y-27,424,48,v===j?tint:paper,5,v===j?rust:line,1.5)+
     left(19,y+4,s+(v===j?' *':''),col,19,630)+tip(227,y-3,258,y-3,col,2.2,7)+
     left(272,y+4,dest[j]+(v===j?' *':''),col,19,630);
   }).join('');
   return card(230,left(17,29,'Nguồn O',green,20)+left(272,29,'Đích của O',blue,20)+parts,
    'Dấu theo dõi từ '+src[v]+' tới '+dest[v]+'. Oxygen từ ketone ở lại trên bis. Hai oxygen từ aldehyde thuộc hai phân tử nước.',
    'Số thứ tự phân biệt hai lượt trong mô hình. Nếu bỏ dấu, cả hai phân tử nước có cùng công thức H₂O.');
  },
  v=>p(v===0?'Nếu O của ketone mang dấu, nhóm C=O còn lại trên bis cũng mang dấu. Hai nhánh mới thêm hai nối đôi C=C, nhưng <b>không làm tăng số nhóm carbonyl</b> của khung ketone.':
    'Dấu theo oxygen của aldehyde qua nhóm –OH ở β rồi tới một phân tử nước. Phân tử bis vẫn có một O, nhưng đó là O từ ketone. Nếu đổi lượt gắn nhánh, thứ tự của nước mang dấu cũng đổi.')+
   check('Chỉ từ số nguyên tử trong phương trình gộp có suy ra được đích của từng O không?', 'Ba O đầu vào cân bằng với một O của bis và hai O của nước. Muốn gán nguồn gốc từng O, cần thêm cơ chế và giả thiết không trao đổi, hoặc bằng chứng đánh dấu nguyên tử.'),
  [['https://openstax.org/books/organic-chemistry/pages/23-3-dehydration-of-aldol-products-synthesis-of-enones','McMurry, Organic Chemistry, mục 23.3'],'Bản Việt 2021, tr. 28 hình 1–2. Dấu * là quy ước trên hình.'],
  {label:'Đặt dấu theo dõi lên',choices:['O của ketone','O aldehyde thứ nhất','O aldehyde thứ hai'],value:1});

 add('CH2111','4.4','Chất nào giới hạn lượng bis khi hàm lượng đổi?',
  p('Bảng tính cho 9,00 mmol acetone hữu dụng. Khối lượng lô benzaldehyde quy ra 20,0 mmol nếu tinh khiết. Vì mỗi bis cần hai benzaldehyde và một acetone, hãy dự đoán hàm lượng tại đó hai trần bằng nhau.'),
  v=>{
   const purity=[80,90,95][v],a=purity/10,b=9,limit=Math.min(a,b);
   const row=(y,name,x,col)=>left(17,y,name,col,20)+right(429,y,fmt(x,1)+' mmol bis',col,20)+
    rect(18,y+13,400,19,fog,2)+rect(18,y+13,40*x,19,col,2);
   return card(216,
    row(30,'Theo aldehyde',a,green)+row(108,'Theo ketone',b,blue)+
    rule(18+40*limit,39,18+40*limit,75,rust,2,'5 4')+rule(18+40*limit,117,18+40*limit,154,rust,2,'5 4')+
    txt(222,195,'Trần chung '+fmt(limit,1)+' mmol bis',rust,22),
    'Hai trần tính trên bis. Aldehyde cho '+fmt(a,1)+' mmol, ketone cho 9 mmol. Trần chung là '+fmt(limit,1)+' mmol.',
    'Hai thanh cùng thang từ 0 đến 10 mmol bis. Vạch đứt gióng theo trần nhỏ hơn hoặc bằng nhau.');
  },
  v=>{
   const h=[80,90,95][v],n=h/5;
   return p('Tại '+h+'% khối lượng, lô aldehyde có 20,0 × '+fixed(h/100)+' = '+fixed(n,1)+' mmol hữu dụng. Chia cho 2 được '+fixed(n/2,1)+' mmol bis. '+
     ['Aldehyde giới hạn. Dù có đủ 9 mmol ketone, số cặp aldehyde chỉ đủ cho 8 mmol bis.',
      'Hai trần cùng bằng 9 mmol. Ở mốc này, hai chất vừa đúng tỷ lượng trong mô hình.',
      'Ketone giới hạn. Tổng aldehyde là 19 mmol, nhưng chỉ cần 18 mmol cho trần 9 mmol bis.'][v])+
    check('Nếu xuất hiện cả mono, có thể dùng trần trên làm lượng bis đã đo không?', 'Không. Đây là giới hạn ban đầu khi toàn bộ lượng thích hợp đi về bis. Mono cũng giữ một khung ketone và một khung aldehyde, nên phải kiểm kê riêng trước khi xét lượng bis còn có thể có.');
  },
  ['Bản Việt 2021, tr. 24 mục 1.5 và tr. 28 hình 2. Số liệu mô phỏng, coi phần ngoài benzaldehyde là trơ.'],
  {label:'Hàm lượng benzaldehyde',choices:['80% khối lượng','90% khối lượng','95% khối lượng'],value:0});

 function dbaWing(side,isZ){
  const near=222+side*66,far=222+side*137,outer=222+side*188;
  const y=95,phY=isZ?151:37,hy=isZ?37:151;
  const col=side<0?green:blue;
  return label(near,y+7,'C',col)+label(far,y+7,'C',col)+
   dbl(near+side*14,y,far-side*14,y,col)+
   bond(near-side*7,y+14,222+side*15,132)+
   bond(near-side*7,y-14,near-side*24,50)+label(near-side*29,42,'H',dim,20)+
   bond(far+side*9,y+(isZ?13:-13),outer-side*16,phY+(isZ?-17:14),col)+
   bond(far+side*9,y+(isZ?-13:13),outer-side*11,hy+(isZ?13:-13))+
   label(outer,phY+7,'Ph',col,22)+label(outer,hy+6,'H',dim,20)+
   txt(222+side*110,213,isZ?'Z · cùng phía':'E · đối phía',col,20);
 }
 add('CH2111','4.5','Đọc riêng từng nối đôi của dibenzalacetone',
  p('Che một cánh rồi nhìn ngang theo nối đôi C=C còn lại. Ở mỗi đầu nối đôi này, carbon của nhánh hữu cơ có độ ưu tiên cao hơn H. So nhánh phenyl (Ph) ở đầu ngoài với nhánh đi về nhóm C=O ở đầu trong.'),
  v=>{
   const a=v>1,b=v%2===1,pair=(a?'Z':'E')+','+(b?'Z':'E');
   return card(241,dbaWing(-1,a)+dbaWing(1,b)+
    label(222,148,'C')+dbl(222,158,222,188)+label(222,213,'O'),
    'Cấu hình từ trái qua phải '+pair+'. Hai nhóm cùng phía là Z, đối phía là E.',
    'Theo thứ tự trái sang phải, hình đang vẽ '+pair+'. Mỗi Ph là C₆H₅–. Hai H liên kết với hai carbon của từng nối đôi được vẽ riêng.');
  },
  v=>p([
    'Hai Ph đều ở phía trên đường nối đôi của cánh mình. Nhánh đi về C=O ở phía dưới cả hai. Vì vậy cả hai nối đôi đều là E.',
    'Cánh trái đối phía nên là E. Bên phải, Ph và nhánh đi về C=O cùng ở dưới nên là Z.',
    'Cánh trái là Z và cánh phải là E. Nếu đọc khung đối xứng này từ đầu kia, thứ tự tên thành E,Z mà không cần đổi một liên kết nào.',
    'Ở cả hai nối đôi, Ph và nhánh đi về C=O nằm cùng phía. Cặp ký hiệu là Z,Z. Đây là cách đếm cấu hình có thể vẽ chứ chưa xác nhận thành phần mẫu.'
   ][v])+
    check('Bốn cách đọc trái rồi phải có cho bốn đồng phân hình học khác nhau không?', 'Khi hai đầu giống hệt nhau, E,Z và Z,E cùng chỉ một cấu hình nếu đổi đầu đánh số. Xét riêng hai nối đôi này có ba trường hợp khác nhau. Công thức thu gọn không chỉ hướng các nhóm thì chưa đủ để chọn trường hợp.'),
  [['https://openstax.org/books/organic-chemistry/pages/7-5-alkene-stereochemistry-and-the-e-z-designation','McMurry, Organic Chemistry, mục 7.5'],'Bản Việt 2021, tr. 28 hình 1–2 về khung dibenzalacetone.'],
  {label:'Bản vẽ đang đọc',choices:['Hình A','Hình B','Hình C','Hình D'],value:1});



 // Bài 5 · Phân biệt tỷ phần, tốc độ và trạng thái cân bằng.
 add('CH2111','5.1','Hai nhãn có đi vào cùng một phân tử ester?',
  p('Trong mô hình CH₃–C(=O)–O–CH₂CH₃, 40% phân tử ester có nhãn ¹³C tại carbon của C=O, 60% có nhãn ¹⁸O tại O nối với ethyl. Giả sử hai nhãn được giữ nguyên từ acid và alcohol. Chỉ hai tỷ lệ đó đã đủ để biết phần có cả hai nhãn chưa?'),
  v=>{
   const both=[24,0,40][v];
   const cell=(x,y,n,c,bg)=>rect(x,y,121,54,bg,4,c,1.5)+txt(x+60.5,y+35,n+'%',c,24);
   return card(243,
    txt(212,32,'Có ¹⁸O',blue,20)+txt(348,32,'Không có ¹⁸O',blue,20)+
    left(12,84,'Có ¹³C',green,20)+left(12,150,'Không có ¹³C',green,20)+
    cell(152,49,both,rust,tint)+cell(288,49,40-both,ink,paper)+
    cell(152,115,60-both,ink,paper)+cell(288,115,both,ink,paper)+
    txt(222,201,'Có cả hai nhãn · '+both+'%',rust,22)+
    txt(222,231,'Bốn ô cộng lại bằng 100%',dim,19),
    'Phân bố giả định. Cả hai nhãn '+both+'%, chỉ carbon '+(40-both)+'%, chỉ oxygen '+(60-both)+'%, không nhãn '+both+'%.',
    'Ô góc trên bên trái thuộc cả hàng có ¹³C và cột có ¹⁸O. Hãy cộng từng hàng và từng cột để kiểm hai tỷ lệ ban đầu.');
  },
  v=>p([
    'Nếu nhãn phân bố <b>độc lập</b>, trong nhóm có ¹³C vẫn có 60% mang ¹⁸O. Phần mang cả hai là 0,40 × 0,60 = <b>24%</b> của toàn bộ ester.',
    'Nếu hai nhóm tách biệt hoàn toàn, có đúng 40% chỉ mang ¹³C và 60% chỉ mang ¹⁸O. Không có phân tử nào mang cả hai, dù hai tỷ lệ ban đầu vẫn đúng.',
    'Nếu mọi phân tử có ¹³C đều mang thêm ¹⁸O thì 40% có cả hai. Đây là mức lớn nhất vì toàn bộ nhóm ¹³C chỉ chiếm 40%.'
   ][v])+
   p('Với hai tỷ lệ riêng đã cho, phần giao có thể từ 0 đến 40%. Cần thêm dữ kiện về cách hai nhãn đi cùng nhau.')+check('Ở một phiếu khác, 18% có cả hai nhãn. Bao nhiêu phần chỉ có nhãn oxygen nếu vẫn giữ hai tỷ lệ riêng?', 'Lấy 60% có nhãn oxygen trừ 18% có cả hai, còn 42% chỉ mang nhãn oxygen.'),
  [['https://openstax.org/books/organic-chemistry/pages/21-3-reactions-of-carboxylic-acids','McMurry, Organic Chemistry, mục 21.3, đoạn sau hình 21.5 về dấu ¹⁸O'],'Bản Việt 2021, tr. 36. Ví dụ hai nhãn và các tỷ lệ do bài học đặt ra.'],
  {label:'Cách hai nhãn đi cùng nhau',choices:['Độc lập','Hai nhóm tách rời','Nhóm ¹³C nằm trong ¹⁸O'],value:0});

 add('CH2111','5.2','Tốc độ thuận tăng, lượng ester có đang tăng?',
  p('Một phản ứng thuận tạo ester, chiều nghịch tiêu thụ ester. Lấy tốc độ thuận trừ tốc độ nghịch để biết ester tích lũy hay giảm. Trong mỗi tình huống dưới đây, so hai mô hình ở <b>cùng thành phần và nhiệt độ</b>. Mô hình có xúc tác giả định cả hai tốc độ cùng gấp đôi.'),
  v=>{
   const f=6-2*v,b=2+2*v;
   const arrowRow=(y,k)=>{
    const xf=99+20*f*k,xb=345-20*b*k;
    return left(16,y+6,'Thuận',green,19)+tip(99,y,xf,y,green,4,10)+right(423,y+6,f*k,green,21)+
     left(16,y+46,'Nghịch',blue,19)+tip(345,y+40,xb,y+40,blue,4,10)+right(423,y+46,b*k,blue,21);
   };
   return card(272,
    txt(222,30,'Mô hình gốc',ink,22)+arrowRow(62,1)+
    rule(15,132,428,132,line,1.6)+
    txt(222,164,'Mô hình có xúc tác',ink,22)+arrowRow(198,2),
    'Thuận và nghịch trong mô hình gốc là '+f+' và '+b+', trong mô hình có xúc tác là '+(2*f)+' và '+(2*b)+'.',
    'Độ dài mũi tên biểu diễn tốc độ trên cùng một thang quy ước. Chiều mũi tên phân biệt tạo ester với tiêu thụ ester.');
  },
  v=>p([
    'Tốc độ ròng tăng từ 6 − 2 = 4 lên 12 − 4 = <strong>8</strong>. Tại thành phần đang xét, lượng ester tăng nhanh hơn.',
    'Tốc độ ròng vẫn bằng <strong>0</strong>. Hai chiều có tốc độ 4 và 4, rồi 8 và 8. Ở cân bằng động, phân tử vẫn biến đổi theo cả hai chiều.',
    'Tốc độ ròng đổi từ 2 − 6 = −4 thành 4 − 12 = <strong>−8</strong>. Ester đang giảm nhanh hơn dù riêng tốc độ thuận đã tăng.'
   ][v])+
   p('Hai lần là hệ số giả định của ví dụ. Ở cùng nhiệt độ, xúc tác không đổi hằng số cân bằng của phản ứng.')+
   check('Nếu chỉ biết tốc độ thuận bằng 4 thì suy ra chiều biến đổi chung được không?', 'Còn thiếu tốc độ nghịch. Nếu tốc độ nghịch là 2, 4 hoặc 6 thì tốc độ ròng lần lượt là +2, 0 hoặc −2.'),
  [['https://openstax.org/books/chemistry-2e/pages/12-7-catalysis','OpenStax, Chemistry 2e, mục 12.7'],['https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants','Mục 13.2 về cân bằng'],'Ví dụ là mô hình tốc độ tức thời.'],
  {label:'Cặp tốc độ ban đầu',choices:['6 thuận, 2 nghịch','4 thuận, 4 nghịch','2 thuận, 6 nghịch'],value:0});

 add('CH2111','5.3','Đã có ester từ đầu, x có thể âm không?',
  p('Trong mô hình A + B ⇌ E + W, các chữ lần lượt chỉ acid, alcohol, ester và nước. Giả sử bốn chất cùng ở một pha lỏng lý tưởng, nước cũng được tính trong thương số và K = 1. Gọi x là số mol ester <b>tăng ròng</b> so với lúc đầu. Có thể thử cả x âm.'),
  v=>table('Bảng số mol khi x = '+fixed(v,0)+' mol',['Mốc','A','B','E','W'],[
    ['Ban đầu','2','1','4','3'],
    ['Thay đổi','−x','−x','+x','+x'],
    ['Đang xét',2-v,1-v,4+v,3+v]
   ],true),
  v=>{
   const a=2-v,b=1-v,e=4+v,w=3+v,ratio=b===0?null:e*w/(a*b);
   const end=b===0?
    'Ở x = 1, B bằng 0. Mẫu số bằng 0 nên công thức không cho Q hữu hạn. Đây là biên của bảng lượng chất, chưa phải trạng thái cân bằng với K = 1.':
    'Ở x = '+fixed(v,0)+', Q = ('+e+' × '+w+')/('+a+' × '+b+') '+(v===-2?'≈ ':'= ')+fmt(ratio,3)+'. '+
    (ratio>1?'Q lớn hơn 1 nên chiều nghịch được ưu tiên.':ratio<1?'Q nhỏ hơn 1 nên chiều thuận được ưu tiên.':'Q = K, phù hợp cân bằng trong mô hình.');
   return p('Mỗi cột phải không âm, nên <strong>−3 ≤ x ≤ 1</strong>. Vì các chất ở cùng thể tích và tổng số mũ ở tử và mẫu bằng nhau, Q theo nồng độ rút gọn thành (E × W)/(A × B), dùng các số mol ở hàng cuối.')+
    p(end)+
    p('Để tìm cân bằng, đặt (4 + x)(3 + x) = (2 − x)(1 − x). Hai số hạng x² triệt tiêu, còn 12 + 7x = 2 − 3x, nên <b>x = −1 mol</b>. Ester giảm từ 4 còn 3 mol.')+check('Nếu đổi quy ước, gọi y là số mol ester bị tiêu thụ ròng, điều gì đổi dấu?', 'Vì y = −x, tại cân bằng y bằng +1 mol. Bảng viết lại có A = 2 + y, B = 1 + y, E = 4 − y và W = 3 − y. Lượng ở cân bằng vẫn lần lượt là 3, 2, 3 và 2 mol.');
  },
  [['https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants','OpenStax, Chemistry 2e, mục 13.2'],['https://openstax.org/books/chemistry-2e/pages/13-4-equilibrium-calculations','Mục 13.4, bảng biến thiên'],'K và lượng đầu là dữ liệu mô phỏng.'],
  {label:'Biến thiên x, tính bằng mol',low:-3,high:1,step:1,value:0});

 add('CH2111','5.4','Khi nào trung bình cộng hai phân đoạn cho kết quả sai?',
  p('Đọc hai dòng đã ghi trong sổ. Phân đoạn A nặng 6,00 g và có 90% ester. Phân đoạn B có 70% ester. Tất cả phần trăm đều theo khối lượng. Bỏ qua hao hụt hoặc phản ứng khi tính gộp.'),
  v=>{
   const b=4+v*2,m=6+b,amount=5.4+.7*b,pct=100*amount/m,x=44+17.8*(pct-70);
   return card(208,
    txt(222,30,'Phần khối lượng ester khi gộp',ink,21)+
    rule(44,102,400,102,dim,2.1)+
    [70,75,80,85,90].map((p,i)=>rule(44+i*89,95,44+i*89,111,dim,2)+txt(44+i*89,138,p+'%',p===80?rust:dim,19)).join('')+
    rule(222,84,222,112,rust,2.4)+dot(x,102,7,green,paper,1.6)+
    tip(x,74,x,90,green,2,7)+txt(x,64,fmt(pct,2)+'%',green,22)+
    txt(222,184,fixed(amount,2)+' g ester trong '+fixed(m,2)+' g',ink,21),
    'Gộp 6 gam A và '+b+' gam B, phần ester chung là '+fmt(pct,2)+'% theo khối lượng.',
    'Thang giữ nguyên từ 70% của B tới 90% của A. Điểm có mũi tên chỉ kết quả trên toàn hỗn hợp.');
  },
  v=>{
   const b=4+v*2;
   return p('Có 6,00 × 0,90 = 5,40 g ester trong A và '+fixed(b)+' × 0,70 = '+fixed(.7*b)+' g trong B. Chia tổng gam ester cho tổng gam hai phân đoạn. '+
    ['Phần A nặng hơn nên kết quả 82% nghiêng về phía 90%.',
     'Hai phần bằng khối lượng nên trung bình cộng 80% đúng trong trường hợp này.',
     'Phần B nặng hơn kéo kết quả về phía 70%, chỉ còn xấp xỉ 78,57%.'][v])+
    check('Nhiều nhất bao nhiêu gam B thì phần gộp vẫn đạt ít nhất 80% ester?', 'Gọi b là số gam B, với b ≥ 0. Cần 5,40 + 0,70b ≥ 0,80(6,00 + b). Suy ra 0,60 ≥ 0,10b, tức b ≤ 6,00 g. Chỉ cân khối lượng chung vẫn chưa cho biết từng tạp chất.');
  },
  ['Bản Việt 2021, tr. 36 và hình 1b tr. 38. Unit 1 (2023), tr. 90–96. Hai phân đoạn là dữ liệu tự đặt.'],
  {label:'Khối lượng phân đoạn B',choices:['4,00 g','6,00 g','8,00 g'],value:0});


 // Bài 6 · Vẽ lại đồng phân và phân biệt thành phần với hiệu suất.
 function alphaHydrogens(withNumbers){
  const pts=[[70,132],[112,59],[196,59],[238,132],[196,205],[112,205],[23,132],[319,132],[360,59],[360,205]];
  const counts=[0,1,2,1,2,2,3,0,3,3];
  const edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[3,7],[7,8],[7,9]];
  const skeleton=edges.map(([j,k])=>bond(...pts[j],...pts[k])).join('')+
    rule(84,127,117,70,ink,2.7)+bond(319,132,380,132,green)+left(387,140,'OH',green,23,660);
  const values=withNumbers?pts.map(([x,y],i)=>{
   const ext=i>=6,col=ext?blue:green;
   return dot(x,y,16,ext?fog:wash,col,1.8)+txt(x,y+7,counts[i],col,20,660);
  }).join(''):'';
  const header=withNumbers?'Số H gắn với từng C':'Khung α-terpineol';
  return txt(222,26,header,ink,21)+skeleton+values;
 }
 add('CH2111','6.1','Trong α-terpineol, bao nhiêu H gắn trực tiếp với carbon?',
  p('Tự vẽ lại α-terpineol. Mỗi đỉnh và mỗi đầu nét không ghi ký hiệu là một carbon. Hình phẳng chỉ cho biết các liên kết. Để tìm số H gắn với một C, lấy 4 trừ tổng bậc các liên kết đã vẽ từ C ấy. Nối đôi tính hai lần.'),
  v=>card(240,alphaHydrogens(v),
    v?'Sáu C vòng mang lần lượt 0, 1, 2, 1, 2 và 2 H. Ba methyl mỗi nhóm mang 3 H, C nối OH không có H.':'Khung α-terpineol có vòng sáu C, một nối đôi, một methyl bên trái và nhánh C mang OH cùng hai methyl bên phải.',
    v?'Số trong vòng tròn nhỏ đếm H trên carbon đó. O của –OH mang thêm một H riêng.':'Ở góc trái của vòng, C đã có một nối đôi và hai nối đơn. C này không còn chỗ cho H.'),
  v=>p(v?'Sáu carbon của vòng mang 0 + 1 + 2 + 1 + 2 + 2 = 8 H. Ba nhóm methyl góp 9 H. Carbon ngoài vòng gắn với OH đã có bốn nối đơn nên góp 0 H. Tổng có <b>17 liên kết C–H</b> và một O–H.':'Ba đầu nét trống là ba nhóm CH₃. Carbon bên phải vòng nối với hai nhóm CH₃, với vòng và với O. Cộng H trên sáu đỉnh vòng được 8. Vậy số liên kết C–H là 3 × 3 + 8 = <b>17</b>.')+
    p('Cộng cả H của –OH mới được C₁₀H₁₈O. Một vòng và một nối đôi giải thích vì sao ít hơn bốn H so với alcohol no mạch hở có mười carbon.')+
    check('Mẫu có 2,50 mmol α-terpineol tinh khiết. Tính theo mol nhóm, có bao nhiêu mmol methyl?', 'Mỗi phân tử có ba nhóm CH₃ nên có 3 × 2,50 = 7,50 mmol nhóm methyl. Số mmol phân tử vẫn là 2,50.'),
  [['https://webbook.nist.gov/cgi/cbook.cgi?ID=C98555&Mask=107F&Units=CAL','NIST Chemistry WebBook, α-terpineol, CAS 98-55-5'],'Bản Việt 2021, tr. 39 hình 1. Hình biểu diễn liên kết, không chỉ định đồng phân quang học.'],
  {label:'Cách đọc hình',choices:['Tự điền H','Đối chiếu số H'],value:0});

 function terpineolPair(x,beta){
  const y=122,r=54,col=beta?green:blue;
  const vs=Array.from({length:6},(_,i)=>ringPoint(x,y,r,i));
  const ring=trace('M'+vs.map(q=>q.join(' ')).join(' L')+' Z',ink,2.7);
  const top=bond(x,y-r,x-31,31)+bond(x,y-r,x+26,39)+left(x+26,35,'OH',ink,22,640);
  const stem=beta?bond(x,y+r,x,226):dbl(x,y+r,x,226,col,3.4);
  const rightHand=beta?dbl(x,226,x+39,254,col,3.4):bond(x,226,x+39,254);
  const ends=bond(x,226,x-39,254)+right(x-38,279,'H₃C',ink,21,620)+left(x+33,279,beta?'CH₂':'CH₃',col,21,650);
  return ring+top+stem+rightHand+ends+txt(x,315,beta?'β-terpineol':'γ-terpineol',col,21);
 }
 add('CH2111','6.3','Dùng đầu CH₂ để phân biệt β và γ',
  p('Giữ nhóm –OH ở trên như nhau. Tìm nối đôi phía dưới rồi đánh dấu hai carbon ở hai đầu. Có đầu nào nằm trong vòng sáu carbon không?'),
  ()=>card(330,
   terpineolPair(110,true)+terpineolPair(334,false)+rule(222,12,222,318,line,1.5),
   'Bên trái là β-terpineol, hai carbon nối đôi đều ngoài vòng và một đầu là CH₂. Bên phải là γ-terpineol, nối đôi đi từ carbon vòng ra carbon gắn với hai methyl.',
   'Đầu nét trống phía trên bên trái của mỗi vòng là một nhóm CH₃. Hình giữ cố định hướng nhìn để nhận ra vị trí của liên kết đôi.'),
  ()=>p('Ở <b>β-terpineol</b>, cả hai đầu nối đôi đều ngoài vòng. Đầu tận cùng là =CH₂. Ở <b>γ-terpineol</b>, một đầu là carbon của vòng, đầu ngoài nối với hai nhóm CH₃. Cả hai đầu nối đôi đều không mang H.')+
    p('Để tự kiểm, hãy đếm H trên hai carbon của mỗi nối đôi. β có tổng 2 H, còn γ có 0 H. Xoay cả hình sẽ giữ nguyên hai kết quả này.')+
    check('Trong mô hình cation ở nhánh ngoài vòng, nếu H rời carbon kề nằm ngay trên vòng, cấu tạo nào phù hợp?', 'Hai carbon vừa tạo nối đôi sẽ gồm một carbon vòng và tâm cation ở ngoài vòng, phù hợp với γ-terpineol. Chữ β trong “carbon β” chỉ vị trí tương đối, còn β trong tên đồng phân là một ký hiệu khác. Không thể dùng hai hình để suy tỷ lệ sản phẩm.'),
  [['https://webbook.nist.gov/cgi/cbook.cgi?ID=C138874&Mask=2000','NIST, β-terpineol, CAS 138-87-4'],['https://webbook.nist.gov/cgi/cbook.cgi?ID=C586812&Mask=2000','NIST, γ-terpineol, CAS 586-81-2'],'Theo hình 1 tr. 39 bản Việt 2021 và hình 1 tr. 43 Student Manual (2020). Hình 2 cùng trang bản Anh ghi đảo β và γ.']);

 add('CH2111','6.5','Thay tỷ phần α trong mẫu có làm đổi hiệu suất α?',
  p('Trong 20 mmol khung ban đầu, có 15 mmol đã chuyển hóa, tạo 9 mmol α-terpineol và 6 mmol các terpineol khác. Phần thu cuối luôn có 6 mmol α. Thay lượng đồng phân khác đi cùng 6 mmol đó, rồi xem mẫu số nào thay đổi.'),
  v=>{
   const other=3*v,share=600/(6+other);
   const row=(y,name,alpha,rest)=>{
    const xa=19+alpha*27;
    return left(19,y,name,ink,20)+right(426,y,(alpha+rest)+' mmol',ink,20)+
      rect(19,y+12,405,32,paper,3,line,1.4)+
      rect(19,y+12,27*alpha,32,wash,3,green,1.6)+txt(19+13.5*alpha,y+36,'α · '+alpha,green,21)+
      (rest?rect(xa,y+12,27*rest,32,fog,3,blue,1.6)+txt(xa+13.5*rest,y+35,'Khác '+rest,blue,rest===3?19:20):'');
   };
   return card(216,row(32,'Đã tạo',9,6)+row(119,'Thu cuối',6,other)+
    txt(222,199,'α trong phần thu · '+fmt(share,1)+'%',green,22),
    'Đã tạo 9 mmol α và 6 mmol khác. Thu 6 mmol α và '+other+' mmol khác. Tỷ phần α trong phần thu là '+fmt(share,1)+' phần trăm.',
    'Từng thanh dùng chung thang 15 mmol. Các số trong phần có viền là mmol. Giả sử phần thu chỉ gồm các đồng phân đang xét.');
  },
  v=>p('Trong lượng thu, α chiếm 6/'+(6+3*v)+' ≈ <b>'+fmt(600/(6+3*v),1)+'%</b>. Hiệu suất riêng α tính trên trần 20 mmol vẫn là <strong>6/20 = 30%</strong>. Các đồng phân có cùng khối lượng mol nên tỷ phần mol và khối lượng trùng nhau trong mẫu này.')+
    p('Kiểm theo ba tỷ lệ. Chuyển hóa bằng 15/20, chọn lọc α bằng 9/15 và thu hồi riêng α bằng 6/9. Nhân lại, hai mẫu số trung gian triệt tiêu, còn 6/20.')+
    check('Chỉ biết thành phần phần thu thì có suy được độ chọn lọc α khi vừa tạo xong không?', 'Chưa đủ. Các đồng phân có thể được thu hồi với tỷ lệ khác nhau. Trong ví dụ này, tỷ lệ thu hồi α là 6/9, còn tỷ lệ thu hồi của nhóm khác đang là '+(3*v)+'/6.'),
  ['Student Manual (2020), tr. 29 mục 1.10 và tr. 43 hình 1. Bản Việt 2021, tr. 39 hình 1. Các dòng mmol là số giả định, mỗi khung cho tối đa một terpineol.'],
  {label:'Đồng phân khác trong phần thu',choices:['0 mmol','3 mmol','6 mmol'],value:1});


})();

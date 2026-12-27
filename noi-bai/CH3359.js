'use strict';
(()=>{
 const {lesson,see,join,range,panel,para,bold,choice,slide,tab,rgba,path,chip,hbar,point,tag,draw,fig,art,p,rect,dot,rule,txt,left,right,tip,trace,ref,fmt,ink,dim,paper,green,wash,blue,fog,rust,tint,gold,wheat,line}=VI_DU_HK262.notebook('CH3359');

 const band=(x,y,w,h,c)=>rect(x,y,w,h,c,h/2);
 const bracket=(x,y,u,c=dim)=>trace('M'+x+' '+(y-6)+'v6H'+u+'v-6',c,1.7);
 const g=(x,y,children)=>'<g transform="translate('+x+' '+y+')">'+children+'</g>';
 const anim=s=>'<g class="nb-anim">'+s+'</g>';
 const getF=(x,d=1)=>Number(x).toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d});
 const oval=(x,y,r,s,fill=wash,stroke=green,w=2,a=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'" transform="rotate('+a+' '+x+' '+y+')" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const book=(s)=>'CH3359 · '+s;
 const chemistry=(key,label)=>['https://goldbook.iupac.org/terms/view/'+key,'IUPAC · '+label];
 const ost=(url,label)=>['https://openstax.org/books/'+url,'OpenStax · '+label];
 const rel=(x,y,t,c=green,bg=wash,w=82,h=32,n=17)=>chip(x-w/2,y-h/2,w,h,t,c,bg,n);
 const phat=(x)=>fmt(x*100,1)+'%';

lesson('1.1','Một trang sách nói “có oxy”, trang kia nói “lên men”',
 ['Trong mục lục của một giáo trình công nghiệp, chữ <i>fermentation</i> đứng trên cả một nhóm sản phẩm. Trong giáo trình sinh hóa, từ ấy lại dùng để phân biệt cách tế bào cân bằng electron. Hai người có thể đang cùng chỉ một bức ảnh nhưng hỏi hai câu khác nhau.',
 'Thử ghi thông tin được cung cấp vào đúng cột. Chỉ điền điều mà dòng chú thích thực sự cho phép.'],
 [chemistry('F02337','Fermentation'),ost('microbiology/pages/8-4-fermentation','Microbiology 8.4')],choice('Dòng chú thích được giữ',['Tựa sách về sản xuất','Chất nhận electron được nêu rõ','Chỉ thấy bọt khí']),
 i=>{
  const cards=[
    ['Tên nhóm công nghệ','Chưa có mô tả','Tên nhóm gọi theo nghĩa công nghiệp có thể bao gồm cả quá trình có sự tham gia của oxy. Tên ngành không ấn định cách chuyển electron của từng tế bào.'],
    ['Chưa biết sản phẩm','Hô hấp hiếu khí','Bản chú thích nói rõ O₂ nhận electron cuối ở chuỗi hô hấp. Đây là bằng chứng về <strong>hô hấp hiếu khí</strong> ở con đường đang mô tả. Không suy ra tên sản phẩm hoặc phạm vi của cả nhà máy.'],
    ['Chưa đủ dữ kiện','Chưa đủ dữ kiện','Bọt chỉ cho thấy có pha khí. Ảnh chưa định danh được khí, nguồn của khí hay cơ chế chuyển hóa. Một số đo oxy tại một điểm cũng không nói electron của mọi con đường kết thúc ở đâu.']
  ];
  const t=tab(['Cách dùng trong công nghiệp','Cách dùng trong sinh hóa'],[[cards[i][0],cards[i][1]]],
   ['Tựa sách “Các sản phẩm của công nghiệp lên men”.','Dòng chú thích “O₂ là chất nhận electron cuối của chuỗi hô hấp”.','Ảnh một mặt chất lỏng có bọt.'][i]);
  return [t,cards[i][2],
   'Ở nghĩa sinh hóa thường gặp trong chương này, lên men tái sinh chất mang electron nhờ một chất nhận hữu cơ có nguồn gốc từ chuyển hóa, không cần chuỗi hô hấp cho bước đó. Hô hấp kỵ khí vẫn có chuỗi truyền electron và dùng chất nhận cuối khác O₂. Chỉ ghi “không có oxy” chưa phân biệt được hai trường hợp.']
 },'Một câu ghi “có ATP tạo ở mức cơ chất”. Câu đó đã phân biệt được lên men với hô hấp chưa?',
 'Chưa. Đường phân có thể có trong cả hai bối cảnh. Cần đọc phần mô tả cách electron được chuyển tiếp. Cũng đừng nhầm nhãn “liên tục” ở chương 2 với tên một kiểu chuyển hóa.',
 'Kẻ hai cột “đang gọi tên hoạt động nào” và “electron đi về đâu”. Với mỗi dòng chú thích, để dấu hỏi ở cột thiếu bằng chứng.');

lesson('1.2','Hai bộ ba chấm giống nhau, vì sao vẫn còn điều phải giải thích?',
 'Trong một tranh sinh hóa, mỗi chấm chỉ một nguyên tử carbon. Hình chỉ vẽ một khung ba chấm cho mỗi bên. Số 2 ở trên cho biết mỗi khung được tính hai lần. Vậy mỗi bên có 2 × 3 = 6 nguyên tử carbon. Thử lật lớp chú giải để xem điều mà các chấm đã bỏ qua.',
 [ost('biology-2e/pages/7-2-glycolysis','Biology 2e 7.2'),ost('microbiology/pages/8-4-fermentation','Microbiology 8.4')],choice('Lớp thông tin',['Chỉ carbon','Thêm nhóm chức','Thêm chất mang electron']),
 i=>{
  const chain=(x,y,k)=>{
    const c=k?blue:green;
    return rule(x-53,y,x+53,y,c,3)+range(3,j=>dot(x+53*(j-1),y,13,k?fog:wash,c,2)+txt(x+53*(j-1),y+6,'C',c,17))+
     (i?(k?rule(x,y-14,x,y-33,c,2.2)+txt(x,y-39,'OH',c,17)+rule(x,y+14,x,y+27,c,1.8)+txt(x,y+44,'H',c,16):
       rule(x-3,y-14,x-3,y-33,c,1.9)+rule(x+3,y-14,x+3,y-33,c,1.9)+txt(x,y-39,'O',c,17)):'')
  };
  const dr=txt(98,28,'2 pyruvate',green,18)+txt(362,28,'2 lactate',blue,18)+
    anim(chain(98,110,0)+chain(362,110,1))+tip(189,110,271,110,dim,2.3)+
    txt(98,188,'2 × 3 C',green)+txt(362,188,'2 × 3 C',blue)+
    (i===2?chip(34,211,149,38,'2 NADH',rust,tint)+tip(199,230,260,230,rust)+chip(276,211,150,38,'2 NAD⁺',rust,tint):
    chip(45,211,370,38,'Sáu carbon ở mỗi phía',green,wash,18));
  return [panel(269,dr,'Đều có ba nguyên tử carbon mỗi khung. '+(i?'Carbon giữa có nhóm carbonyl ở pyruvate và nhóm hydroxyl ở lactate.':'Chưa thể thấy nhóm chức.'),'Vẽ một khung đại diện mỗi phía. Chỉ triển khai nhóm ở carbon giữa khi bật chú giải. Đây là sơ đồ đếm, không phải phương trình đủ mọi nguyên tử.'),
   ['Đếm carbon trả lời “có bị thiếu carbon trên sơ đồ này không?”. Hai kết quả bằng nhau vẫn chưa cho biết hai chất có cùng cấu trúc hay cùng mức oxy hóa.','Carbon giữa của pyruvate có nhóm carbonyl. Ở lactate, carbon ấy mang OH và H. Khung carbon giữ nguyên nhưng trạng thái oxy hóa đã đổi.','Trong sơ đồ đồng hình lý tưởng, mỗi pyruvate nhận phần khử tương ứng với một NADH. Hai NADH chuyển thành hai NAD⁺. Đây là thông tin về electron mà phép đếm sáu carbon không nói được.'][i],
   'Trong cách tính cổ điển cho một glucose theo đường phân, ATP ròng bằng hai. Chuyển pyruvate thành lactate giúp tái sinh NAD⁺, không tạo thêm hai ATP nữa. Vì vậy nên đọc riêng ba dòng carbon, chất mang electron và ATP.']
 },'Nếu hai ô cuối chỉ ghi “ba carbon” và ô năng lượng ghi “ròng hai ATP”, có nhận ra chắc chắn sản phẩm cuối không?',
 'Không. Chính pyruvate và lactate trong hình đều có ba carbon. Cần thêm dữ liệu nhận diện nhóm chức hoặc tên chất. Cân bằng một nguyên tố là một phép kiểm cần thiết nhưng chưa đủ.',
 'Vẽ hai khung ba chấm. Giữ chấm giữa ở nguyên chỗ, thêm phần chứa oxy rồi viết NADH và NAD⁺ ở một dòng riêng.');

lesson('1.3','Hai phiếu cùng ghi 30 mg, có thể khác nhau ở đâu?',
 'Một tờ giới thiệu nêu lượng chất khô, một tờ khác nêu khối lượng protein, còn tờ thứ ba báo hoạt tính theo đơn vị U. Giả sử cả hai hồ sơ A và B đều có 100 mg chất khô, trong đó 30 mg là protein. A ghi 90 U và B ghi 60 U trên cùng cơ sở đánh giá.',
 [book('chương 1, phân loại theo sản phẩm'),ost('microbiology/pages/8-1-energy-matter-and-enzymes','Microbiology 8.1')],null,
 ()=>{
  const dr=left(21,30,'100 mg chất khô',ink,19,660)+rect(21,50,418,40,fog,3,blue)+rect(21,50,125.4,40,wash,3,green)+
   txt(83,76,'30 mg',green)+txt(292,76,'70 mg còn lại',blue,18)+
   bracket(21,107,146,green)+txt(84,134,'Protein',green,18)+
   hbar(21,182,418,'A · 30 mg protein',90,90,'90 U',green,wash)+hbar(21,245,418,'B · 30 mg protein',60,90,'60 U',blue,fog);
  return [panel(288,dr,'30 mg protein nằm trong 100 mg chất khô. Hai thanh hoạt tính ứng với 90 và 60 U.','Hàng đầu đo bằng mg. Hai hàng dưới dùng chung thang U, tách khỏi thang khối lượng.'),
   'Tổng chất khô vẫn là <strong>100 mg</strong>. Cộng thành 130 mg sẽ đếm protein hai lần. Phần protein tính theo khối lượng là 30% ở cả A và B. Chuyển sang hoạt tính riêng theo protein tổng, A có 90/30 = 3 U/mg, B có 60/30 = 2 U/mg.',
   'Tỉ lệ 3/2 cho biết lượng hoạt tính trên cùng một mg protein ở A gấp 1,5 lần B. Không suy ra A có đúng 1,5 lần số phân tử của một protein riêng. Muốn nói về sinh khối, một chất cụ thể hay chức năng thì phải chọn đúng đại lượng. Xem thêm '+see('10.3','mục 10.3')+'.']
 },'Nếu B được chia thành hai phần bằng nhau và mọi thành phần phân bố đều, hoạt tính riêng mỗi phần bằng bao nhiêu?',
 'Mỗi phần có 30 U trên 15 mg, vẫn bằng 2 U/mg. Tổng hoạt tính của mỗi phần giảm một nửa còn tỉ số giữ nguyên.',
 'Vẽ một khung 100 ô và khoanh 30 ô ở bên trong. Vẽ thước U ở dòng riêng để tránh cộng hai đơn vị khác nhau.');

lesson('2.1','Đầu và cuối giờ đều có 60 thẻ. Thẻ có ra vào tủ không?',
 'Một tủ lưu tập ảnh. Đầu và cuối một giờ đều đếm được 60 thẻ. Ta giả sử không có thẻ được nhân đôi hoặc bị hủy trong tủ. Đưa thẻ từ ngăn trái sang ngăn phải có được tính là ra khỏi tủ không? Điều đó tùy vào đường biên ta vẽ.',
 [book('Main Techniques · phạm vi hệ và dòng vật chất')],choice('Nhật ký trong giờ',['Vào 12, ra 12','Chuyển 12 thẻ giữa hai ngăn','Không có thẻ di chuyển']),
 i=>{
  const a=i===1?18:i===0?42:30,b=60-a;
  const dr=txt(230,26,'Số thẻ cuối giờ',ink,18,650)+
    rect(95,48,270,147,paper,10,blue,2.4,'stroke-dasharray="7 5"')+
    rect(109,65,113,115,wash,4,green)+rect(238,65,113,115,fog,4,blue)+
    txt(165,94,'Trái',green)+txt(295,94,'Phải',blue)+txt(165,136,a,green,23)+txt(295,136,b,blue,23)+
    (i===0?tip(12,112,105,112,rust)+tip(355,112,448,112,rust)+txt(49,96,'+12',rust)+txt(407,96,'−12',rust):
      i===1?tip(154,159,307,159,rust,2.7)+txt(230,188,'12',rust,16):'')+
    chip(70,219,320,42,'Toàn tủ · '+a+' + '+b+' = 60');
  return [panel(278,anim(dr),'Cuối giờ ngăn trái có '+a+' thẻ, ngăn phải có '+b+'. Cả tủ có 60.','Đầu giờ mỗi ngăn có 30 thẻ. Đường đứt bao cả tủ. Hãy tìm xem có mũi tên nào đi qua đường này không.'),
   ['Cấp toàn tủ, biến thiên là 12 − 12 = 0. Riêng ngăn trái tăng 12, ngăn phải giảm 12. Tổng không đổi chưa đủ để gọi mọi ngăn đều ổn định.','Mười hai thẻ đi qua biên giữa hai ngăn, không đi qua biên ngoài. Ngăn trái còn 30 − 12 = 18, ngăn phải có 30 + 12 = 42. Cộng hai lần chuyển vào sổ toàn tủ sẽ đếm một việc nội bộ thành trao đổi với bên ngoài.','Không có trao đổi, mỗi ngăn giữ nguyên 30. Cùng số 60 cuối giờ này còn khớp với cả hai nhật ký khác. Hai mốc chụp cũng không cho biết mọi thời điểm ở giữa.'][i],
   'Tên chế độ như <i>continuous</i> mô tả cách trao đổi theo thời gian. “Ổn định” lại là nhận xét về những đại lượng được xét trong khoảng quan sát. Còn “hô hấp” trả lời câu hỏi về chuyển hóa ở '+see('1.1','mục 1.1')+'. Ba mô tả có thể đứng trên cùng một trang.']
 },'Tủ mất ròng 5 thẻ. Nếu có 12 thẻ đi vào và không có thay đổi nào khác ngoài đi vào và đi ra thì bao nhiêu thẻ đã ra?',
 '−5 = 12 − số ra, nên số ra bằng 17. Không có thông tin 12 thẻ đi vào thì chỉ biết chênh lệch, không tìm được từng dòng.',
 'Vẽ biên cho toàn tủ rồi chuyển biên sang riêng ngăn trái. Khoanh những mũi tên cắt qua biên trong mỗi lần vẽ.');

lesson('2.2','Đoạn nằm ngang thuộc về số liệu hay màn hình?',
 'Một ảnh cũ chỉ hiển thị đến mức 12. Bất kỳ chỉ số nào cao hơn cũng được vẽ tại 12. Bốn mốc đầu cùng ghi 2, 5, 8 và 12. Ở hai mốc tiếp theo người đọc chỉ thấy nét ngang. Mở từng hồ sơ gốc giả định để xem mức độ mơ hồ.',
 [book('chương 2 · đồ thị theo thời gian'),ost('microbiology/pages/9-1-how-microbes-grow','Microbiology 9.1')],choice('Giá trị gốc ở hai mốc cuối',['12 rồi 12','15 rồi 18','18 rồi 13']),
 i=>{
  const a=[2,5,8,12,...[[12,12],[15,18],[18,13]][i]],x=j=>55+73*j,y=v=>229-v*10.5;
  const pts=a.map((v,k)=>[x(k),y(v)]),shown=a.map((v,k)=>[x(k),y(Math.min(12,v))]);
  const dr=range(4,k=>rule(48,y(6*k),436,y(6*k),k===2?rust:line,1.4,'4 4')+right(36,y(6*k)+6,k*6,k===2?rust:dim,16))+
    rule(48,22,48,230,dim,1.6)+rule(48,230,437,230,dim,1.6)+range(6,j=>txt(x(j),256,'M'+(j+1),dim,16))+
    anim(path(pts,blue,3.5)+join(pts,([a,b])=>point(a,b,7,blue)))+
    path(shown,rust,2,'6 5')+join(shown,([a,b])=>dot(a,b,3.8,rust))+
    point(33,289,6,blue)+left(50,295,'Hồ sơ gốc',blue,18)+dot(232,289,5,rust)+left(250,295,'Ảnh hiển thị',rust,18);
  return [panel(315,dr,'Hai mốc cuối trên ảnh đều ghi 12. Trong hồ sơ gốc là '+a[4]+' và '+a[5]+'.','Đường nối chỉ giúp theo thứ tự mốc. Không có thông tin về các thời điểm giữa hai mốc.'),
    ['Lần này cả hai mốc gốc bằng nhau. Nếu biết thêm chỉ số đại diện cho số cá thể đang xét thì có thể nói số đếm ròng không đổi qua hai mốc. Chưa có dữ liệu về từng cá thể.','Ở M5 và M6, 15 rồi 18 cùng bị chặn thành 12. Chênh lệch gốc là +3. Phần hiển thị làm mất chiều tăng.','Ở M5 và M6, 18 rồi 13 cũng bị chặn thành 12. Chênh lệch gốc là −5. Cùng một đoạn ngang có thể che cả chiều giảm.'][i],
    'Một tên pha sinh học mô tả trạng thái quần thể trong bối cảnh xác định. Trước khi gọi tên pha từ một đồ thị, cần biết trục dọc đo gì, có bị chặn hay không và khoảng quan sát có đủ dài không.']
 },'Nếu M5 đã chạm trần nhưng M6 hiện 9 thì chỉ số gốc giảm ít nhất bao nhiêu?',
 'Theo quy ước chặn, M5 ít nhất là 12 còn M6 bằng 9. Mức giảm ít nhất là 3, có thể lớn hơn.',
 'Vẽ cùng hai chấm tại mức 12. Phía trên đoạn ấy, vẽ lần lượt một đường đi lên và một đường đi xuống đều vẫn ở trên trần.');

lesson('2.3','Cùng ghi 10% trên chất khô, hai gói có cùng lượng X?',
 'Hai gói thực phẩm P và Q có cùng khối lượng ướt 200 g. X là một phần của chất khô. Trên cả hai nhãn, X chiếm 10% <strong>khối lượng khô</strong>. Riêng độ ẩm lại được ghi theo <strong>khối lượng ướt</strong>. Đặt hai mẫu số dưới hai dấu phần trăm trước khi nhân.',
 [book('chương 2 · cơ sở quy đổi'),chemistry('M03713','Mass concentration')],slide('Độ ẩm của Q theo khối lượng ướt (%)',10,60,40,10),
 r=>{
  const m=200-2*r,a=m*.1;
  const row=(y,id,w)=>left(20,y,id+' · ẩm '+w+'%',ink,18,650)+right(438,y,'X = '+fmt((200-2*w)/10)+' g',green,18,670)+
   rect(22,y+13,40-.4*w,31,green,0)+rect(62-.4*w,y+13,360-3.6*w,31,wash,0)+rect(422-4*w,y+13,4*w,31,blue,0)+
   bracket(22,y+58,422-4*w,green)+txt(222-2*w,y+81,(200-2*w)+' g khô',green,17);
  const dr=row(25,'P',10)+anim(row(129,'Q',r))+
   rect(20,242,15,15,green,2)+left(45,256,'X',green,17)+rect(95,242,15,15,wash,2,green)+left(120,256,'Khô khác',ink,17)+rect(282,242,15,15,blue,2)+left(309,256,'Nước',blue,17);
  return [panel(279,dr,'P có 180 g chất khô và 18 g X. Q có '+m+' g chất khô và '+a+' g X.','Ngoặc ở mỗi hàng chỉ mẫu số của 10%. Mỗi thanh biểu diễn 200 g.'),
   'P có 200 × 0,90 = 180 g khô và 18 g X. Q có 200 − '+(2*r)+' = '+m+' g khô, tức <strong>'+a+' g X</strong>. Nếu ghi theo cả gói, X của Q chiếm '+fmt(a/200*100)+'%.',
   'Đây là phần khối lượng. Một nhãn g/L lại lấy thể tích làm mẫu số. Biết hai khối lượng chưa cho phép tự đổi sang g/L. Ở '+see('4.3','mục 4.3')+' ta còn dùng phép đổi cơ sở để đọc đơn giá.']
 },'Nếu Q chứa 12 g X trên tổng 200 g, biết X vẫn bằng 10% khối lượng khô, độ ẩm theo cơ sở ướt là bao nhiêu?',
 'Chất khô nặng 12 / 0,10 = 120 g. Nước nặng 200 − 120 = 80 g. Tỉ lệ cần tìm là 80/200 = 40%.',
 'Chia mỗi thanh thành nước và khô. Chỉ trên phần khô, tô đậm một phần mười. Viết các gam trước khi ghi phần trăm.');

lesson('3.1','Tên nào hợp với nét vẽ, tên nào cần cả hồ sơ?',
 'Tranh minh họa có hai ô. Bên trái là các tế bào dạng bầu dục rời nhau. Bên phải là cấu trúc dạng sợi phân nhánh. Người vẽ xác nhận đây đều là các ví dụ thuộc giới Nấm, nhưng xóa tên loài và mã lưu trữ. Đọc xem phần chú thích nào còn có thể khôi phục.',
 [ost('microbiology/pages/5-3-fungi','Microbiology 5.3 · Fungi'),book('chương 3 · phân loại')],null,
 ()=>{
  const cell=(x,y,k)=>oval(x,y,28,20,wash,green,2,k)+oval(x,y,24,16,paper,green,1,k)+dot(x-6,y-2,5.5,blue)+oval(x+8,y+2,7,5,fog,blue,1.2,k);
  const branch='M267 200Q287 142 336 112T412 34M295 153Q349 187 420 152M335 112Q304 90 301 43M376 83Q406 99 429 86';
  const dr=join([[57,66,-32],[147,48,22],[113,113,35],[51,166,9],[161,185,-27]],a=>cell(...a))+
   rule(222,22,222,222,line,1.4)+trace(branch,blue,17)+trace(branch,fog,13)+
   join([[283,166,29],[320,122,43],[365,88,36],[342,167,94],[390,161,73],[308,83,150]],([x,y,a])=>'<g transform="rotate('+a+' '+x+' '+y+')">'+rule(x-7,y,x+7,y,blue,1.5)+'</g>')+
   txt(109,249,'Dạng nấm men',green)+txt(342,249,'Dạng sợi',blue);
  return [panel(274,dr,'Trái là dạng nấm men, phải là mạng sợi phân nhánh, có vài vách minh họa.','Tranh khái niệm. Các ô không dùng chung thước và không thể hiện mọi dạng hình thái của nấm.'),
   'Trong phạm vi giả thiết, có thể ghi bên trái là dạng nấm men, bên phải là dạng sợi. Cả hai minh họa tổ chức nhân thực. Tên dạng hình thái không cho biết duy nhất tên loài. Cùng một loài cũng có thể có nhiều hồ sơ chủng.',
   'Xóa cả chú thích “thuộc giới Nấm” thì chỉ còn chắc phần mô tả hình học. Một sợi phân nhánh tự nó không đủ để gán mọi mẫu thật cho giới Nấm. Tương tự, thấy một hạt rắn cạnh sợi chưa cho biết phần còn lại của hệ gồm những pha nào.']
 },'Nếu ảnh bên trái được phóng lớn gấp đôi trước khi in, có thể so đường kính thật với sợi ở bên phải chưa?',
 'Chưa. Còn thiếu thước hoặc hệ số quy đổi của cả hai ảnh gốc. Đúng tên dạng và đúng kích thước là hai việc riêng. Liên hệ '+see('6.1','mục 6.1')+'.',
 'Vẽ lại một tế bào và một nhánh sợi. Viết bên dưới một câu mô tả trực tiếp và một dòng để trống cho mã chủng.');

lesson('3.2','Đủ tên trên phiếu, đã đủ căn cứ nói chỉ số ổn định?',
 'Một kho lưu hồ sơ dùng quy ước bài tập “đạt” nếu chỉ số cuối còn ít nhất 90% chỉ số đầu. Giá trị cuối là 62 đơn vị chính xác. Tên và mã hồ sơ khớp. Đổi cách ta biết giá trị đầu rồi thử kết luận. Ngưỡng chỉ là quy ước trong bài toán.',
 [book('chương 3 · bằng chứng về tính ổn định'),'Bảng kiểm toán giả định'],choice('Giá trị đầu',['Chính xác 69','Chính xác 68','Chỉ biết từ 68 đến 70']),
 i=>{
  const lo=[69,68,68][i],hi=[69,68,70][i],X=t=>28+(t-88)*93;
  const leftv=6200/hi,rightv=6200/lo;
  const dr=rect(214,56,186,79,wash,0)+rule(214,41,214,153,green,2.2,'5 4')+
   txt(214,27,'Biên 90%',green,18)+
   rule(28,143,400,143,dim,1.7)+range(5,j=>rule(X(88+j),138,X(88+j),151,dim,1.7)+txt(X(88+j),176,(88+j)+'%',dim,17))+
   anim(rule(X(leftv),92,X(rightv),92,blue,4)+dot(X(leftv),92,7,blue)+dot(X(rightv),92,7,blue))+
   chip(40,200,377,40,i===2?'Có cả hai khả năng':(i?'Đạt':'Chưa đạt')+' · '+fmt(leftv,2)+'%',i===1?green:rust,i===1?wash:tint);
  return [panel(261,dr,i===2?'Khoảng tỉ số từ xấp xỉ 88,57% tới 91,18%, qua mốc 90%.':'Tỉ số là '+fmt(leftv,2)+'%.','Phần tô nhạt từ 90% trở đi nằm ở phía đạt của thang hiển thị.'),
   ['Phải còn ít nhất 0,9 × 69 = 62,1. Số 62 thấp hơn 62,1. Tỉ lệ xấp xỉ 89,86% có thể hiển thị thành 90% khi làm tròn tới số nguyên, nhưng vẫn <strong>chưa đạt</strong>.','Phải còn ít nhất 0,9 × 68 = 61,2. Giá trị 62 cao hơn nên đạt quy ước. Không cần hai mốc bằng nhau.','Mẫu số càng lớn thì tỉ số càng nhỏ. Hai cận là 62/70 và 62/68. Khoảng chứa cả giá trị dưới lẫn trên 90%, nên chưa thể xếp hạng.'][i],
   'Một mã khớp chỉ giúp ghép đúng bản ghi. Mã đó không thay thế dữ liệu của đặc tính theo thời gian. Hai mốc cũng chưa cho biết giữa hai mốc có lúc nào chỉ số ra ngoài biên hay không.']
 },'Giá trị đầu cao nhất có thể là bao nhiêu để 62 vẫn đạt, nếu không bắt buộc số nguyên?',
 'Giải 62 ≥ 0,9 × x với x dương. Cận trên là 62/0,9 = 68,888… Nếu bắt buộc số nguyên thì lớn nhất là 68. Giữ phép chia đến cuối trước khi làm tròn.',
 'Vẽ vạch ở 90%. Đặt 62/69 ngay bên trái và 62/68 bên phải. Tô khoảng khi số đầu chưa xác định.');

lesson('3.3','Ba tệp bị đánh dấu là mấy hồ sơ gốc?',
 'Thư viện có ba đợt ghi A, B, C. Mỗi đợt có một số bản xuất, tổng cộng sáu tệp. F2, F3 và F6 có ghi chú cần xem lại. Thử chuyển một tệp sang đúng hồ sơ gốc và quan sát tỉ lệ nào thay đổi.',
 [['https://www.w3.org/TR/prov-n/','W3C · PROV-N, quan hệ giữa các bản ghi'],book('chương 3 · truy nguyên')],choice('Nguồn của F3',['Cùng A với F2','Cùng B với F4']),
 i=>{
  const roots=[0,0,i,1,2,2],x=k=>42+75*k,u=j=>72+157*j,warn=[1,2,5],n=i?3:2;
  const dr=anim(join(roots,(j,k)=>rule(u(j),66,x(k),150,dim,1.65)))+
   range(3,j=>chip(u(j)-44,20,88,45,'Đợt '+['A','B','C'][j],j===1&&!i?blue:green,j===1&&!i?fog:wash,18))+
   range(6,k=>{const v=warn.includes(k);return chip(x(k)-31,149,62,43,'F'+(k+1),v?rust:dim,v?tint:paper,17)+(v?txt(x(k),221,'!',rust,20,740):'')})+
   left(14,264,'Tệp · 3 / 6',rust,19)+right(446,264,'Đợt có ghi chú · '+n+' / 3',green,19);
  return [panel(289,dr,'Sáu tệp, ba tệp có ghi chú, thuộc '+n+' đợt.','Mỗi đường cho biết một tệp thuộc đợt nào. Dấu chấm than đặt dưới tệp có ghi chú.'),
   'Đếm tệp luôn cho <strong>3/6</strong>. Đếm mỗi đợt có ít nhất một ghi chú đúng một lần thì '+(i?'F2 thuộc A, F3 thuộc B, F6 thuộc C. Cả ba đợt đều được đánh dấu, tức 3/3.':'F2 và F3 cùng thuộc A, F6 thuộc C. Chỉ có hai đợt là A và C, tức 2/3.'),
   'Số lần xuất tệp có thể tăng khi sao chép một nguồn. Muốn đánh giá độ lặp lại của một quan sát cần truy về đơn vị ghi nhận độc lập. Biết ba mã đợt chưa tự chứng minh cả ba có dữ liệu gốc độc lập với nhau.']
 },'Nếu tạo một bản sao nguyên vẹn của F2, gồm cả ghi chú, hai tỉ lệ thay đổi thế nào?',
 'Tỉ lệ tệp có ghi chú thành 4/7. Đợt A đã có ghi chú trước đó nên tỉ lệ theo đợt giữ nguyên, dù F3 đang nằm ở đâu.',
 'Vẽ đường từ sáu tệp về ba nút gốc. Chỉ đặt một gạch cạnh mỗi nút có ít nhất một tệp được đánh dấu.');

lesson('4.1','Cùng 40% carbon, mỗi phân tử có bao nhiêu nguyên tử C?',
 'Một thẻ mô tả chất tinh khiết K gồm các phân tử cùng loại. Carbon chiếm 40% khối lượng. Trong bài tập dùng khối lượng mol nguyên tử C bằng 12 g/mol và coi số liệu chính xác theo quy ước. Muốn đi từ tỉ lệ khối lượng sang số nguyên tử, phải biết khối lượng của một mol phân tử.',
 [chemistry('M03722','Mass fraction'),chemistry('12214','Molar mass')],choice('Khối lượng mol của K',['90 g/mol','180 g/mol','100 g/mol','Bị mất dòng này']),
 i=>{
  const M=[90,180,100,0][i],x=.4*M,n=x/12;
  const dr=left(21,28,'Trong một mol K',ink,19,660)+right(438,28,M?M+' g':'? g',dim)+
   rect(21,46,167.2,44,wash,0,green)+rect(188.2,46,250.8,44,fog,0,blue)+
   txt(104,74,M?x+' g C':'40% C',green,18)+txt(314,74,M?(M-x)+' g còn lại':'60% còn lại',blue,18)+
   bracket(21,106,188.2,green)+
   (i<2?left(21,148,'Số C trong một phân tử',dim,18)+anim(range(n,j=>dot(45+54*j,193,20,wash,green,2)+txt(45+54*j,199,'C',green,18)))+right(433,199,'= '+n,green,22):
    chip(21,148,417,43,i===2?'40 / 12 không nguyên':'Chưa thể đổi sang số C',rust,tint,18));
  return [panel(229,dr,[3,6,null,null][i]?n+' nguyên tử carbon trong mỗi phân tử.':i===2?'Số không nguyên, dữ liệu không nhất quán.':'Chưa biết khối lượng mol.','Cả hai vùng được vẽ theo phần trăm. Các chấm đếm nguyên tử, không mô tả liên kết.'),
   ['0,40 × 90 = 36 g carbon trong một mol K. Chia 36 cho 12 được 3 mol nguyên tử C trên 1 mol phân tử K. Vậy mỗi phân tử chứa <strong>3 C</strong>.','0,40 × 180 = 72 g carbon, tương ứng <strong>6 C</strong> mỗi phân tử. Cùng 40% không buộc số nguyên tử bằng nhau.','40 / 12 = 3,333… không thể là số nguyên tử trong một phân tử. Với số liệu coi là chính xác, phải bác ít nhất một giả thiết. Không tự làm tròn số nguyên tử để cứu bảng.','Chỉ có tỉ lệ, nên các khả năng ba C ở 90 g/mol và sáu C ở 180 g/mol đều còn. Chưa thể chọn.'][i],
   'Tìm được số C cũng chưa biết các nguyên tố khác, cách sắp xếp hay vai trò của toàn bộ chất. Một chất có thể đồng thời được nhắc ở nhiều cột vai trò, nhưng chỉ được tính một lần trong cân khối lượng.']
 },'Nếu mỗi phân tử chứa đúng 4 C và carbon chiếm 40% khối lượng, khối lượng mol bằng bao nhiêu?',
 'Bốn C đóng góp 4 × 12 = 48 g cho một mol phân tử. Tổng là 48/0,40 = 120 g/mol. Chưa có công thức cấu tạo duy nhất.',
 'Tô 40% trên hai thanh bằng nhau rồi ghi dưới chúng 90 và 180 g. Viết số gam C lên vùng tô trước khi đổi sang mol.');

lesson('4.2','Cộng hai cột trên nhãn rồi lấy 100 trừ đi có được không?',
 'Trong mẫu 100 g có 35 g được xếp vào nhóm hương A và 26 g được xếp vào nhóm B. Hai nhóm không nhất thiết loại trừ nhau. Một phần vật chất có thể đồng thời mang cả hai nhãn. Thanh dưới chia toàn bộ mẫu thành bốn vùng không chồng nhau.',
 [book('chương 4 · phân loại thành phần'),chemistry('M03722','Mass fraction')],choice('Khối lượng mang cả hai nhãn',['10 g','0 g','26 g']),
 i=>{
  const x=[10,0,26][i],vals=[35-x,x,26-x,39+x],colors=[green,rust,blue,dim];
  let leftEdge=20;
  const dr=left(20,28,'Tổng khối lượng · 100 g',ink,19,640)+
   anim(join(vals,(v,j)=>{const a=leftEdge;leftEdge+=v*4.2;return rect(a,48,v*4.2,37,colors[j],0)}))+
   join(['Chỉ A','Cả A và B','Chỉ B','Ngoài hai nhóm'],(s,j)=>rect(22,111+35*j,15,15,colors[j],2)+left(52,125+j*35,s,ink,18)+right(438,125+j*35,vals[j]+' g',colors[j],18,670));
  return [panel(255,dr,'Chỉ A có '+vals[0]+' g, chung '+x+' g, chỉ B có '+vals[2]+' g, còn '+vals[3]+' g ngoài cả hai.'),
   'Gộp hai nhóm chỉ được 35 + 26 − '+x+' = '+(61-x)+' g. Phần ngoài cả hai bằng <strong>100 − '+(61-x)+' = '+(39+x)+' g</strong>. '+(x===0?'Chỉ ở trường hợp không có phần chung này mới lấy 100 − 35 − 26 trực tiếp.':'Nếu bỏ qua phần chung, phép cộng ban đầu sẽ đếm thừa '+x+' g.'),
   'Nhóm có thể được xác định bởi một tính chất chung, dù danh tính hóa học của từng chất chưa biết. Một bảng có tổng 100% chỉ chứng minh cân được tổng theo cách phân nhóm đã nêu. Nó không tự biến hỗn hợp thành danh sách những chất đã xác định.']
 },'Nếu không biết phần chung, phần ngoài cả hai có thể là 30 g hoặc 70 g không?',
 'Không. Phần chung ít nhất 0 và nhiều nhất bằng nhóm nhỏ hơn, tức 26 g. Phần ngoài nằm từ 39 đến 65 g. Cả 30 g và 70 g đều ở ngoài khoảng.',
 'Vẽ bốn ngăn với 10 g ở phần chung. Cho phần chung tăng 1 g mà vẫn giữ hai tổng A, B. Mỗi ngăn chỉ mang một nhãn bớt 1 g, ngăn ngoài thêm 1 g. Vì sao không làm tiếp được khi phần chung đã là 26 g?');

lesson('4.3','Cùng sai một điểm phần trăm, giá quy đổi lệch như nhau?',
 'Hóa đơn ghi 800.000 đồng cho 100 kg hàng tịnh. Chỉ số nước theo cơ sở ướt bị ghi cao hơn đúng một điểm phần trăm, ví dụ 60% thành 61%. Khi lấy giá chia cho lượng khô, ta đã đưa sai số vào mẫu số. Hãy so điều xảy ra ở ba mức ẩm.',
 [book('Media · cơ sở khô và cơ sở ướt'),chemistry('M03722','Mass fraction')],choice('Độ ẩm đúng, cơ sở ướt',['60%','20%','90%']),
 i=>{
  const w=[60,20,90][i],m=100-w,x=800000/m,y=800000/(m-1),u=w/m,v=(w+1)/(m-1);
  const t=tab(['Đại lượng','Hồ sơ đúng','Ghi cao 1 điểm %'],[
   ['Nước (kg)',w,w+1],['Chất khô (kg)',m,m-1],['kg nước / kg khô',fmt(u,4),fmt(v,4)],['đồng / kg khô',fmt(x,0),fmt(y,0)]
  ],'Cả hai cột đều có khối lượng tịnh 100 kg. Đơn giá làm tròn đến đồng.');
  return [t,'Phần khô ghi thiếu 1 kg. Giá mỗi kg khô đi từ 800.000 / '+m+' lên 800.000 / '+(m-1)+' đồng. Mức tăng tương đối là '+m+' / '+(m-1)+' − 1 = 1 / '+(m-1)+', xấp xỉ <strong>'+phat(y/x-1)+'</strong>.',
   'Nếu w là phần khối lượng nước từ 0 đến dưới 1, độ ẩm cơ sở khô u = w / (1 − w). Khi w tăng từ '+getF(w/100,2)+' lên '+getF((w+1)/100,2)+', u tăng khoảng '+fmt(v-u,4)+' kg nước/kg khô. Cùng sai lệch ở tử số ban đầu có tác động lớn hơn khi lượng khô còn ít.']
 },'Biết độ ẩm cơ sở khô là 150%. Cơ sở ướt có bằng 150% không?',
 '150% cơ sở khô nghĩa là 1,5 kg nước đi cùng 1 kg khô. Chia cho tổng 2,5 kg thu được 60%. Công thức ngược là w = u / (1 + u).',
 'Vẽ thanh 100 kg, chia thành nước và khô. Dịch ranh giới một ô về phía khô rồi viết lại hai mẫu số bị tác động.');

lesson('5.1','Hai bình trưng bày có đang đầy một nửa?',
 'Một triển lãm kê hai mô hình thủy tinh hình trụ thẳng, cùng chiều cao và khác tiết diện. A có dung tích 2 L, chất lỏng màu chiếm 1,6 L. B có dung tích 8 L, chất lỏng chiếm 1,6 L. Hai người báo cáo tỉ lệ đầy là 50% và 32%. Theo cách đếm nào mỗi con số lại đúng?',
 [book('Fermenter · dung tích và đại lượng quy chiếu')],choice('Mỗi đơn vị được tính như nhau',['Mỗi bình một phiếu','Mỗi lít dung tích một phiếu']),
 i=>{
  const jar=(x,w,r,s,c,bg)=>{
   const y=192-135*r;
   return rect(x-w/2,57,w,135,paper,0,c,2)+rect(x-w/2+1,y,w-2,191-y,bg,0)+
    oval(x,192,w/2,9,bg,c,2)+oval(x,y,w/2,9,bg,c,2)+oval(x,57,w/2,9,paper,c,2)+
    txt(x,25,s,c,19,650)+txt(x,230,phat(r),c,19,670)
  };
  const dr=jar(114,78,.8,'A · 2 L',green,wash)+jar(325,156,.2,'B · 8 L',blue,fog)+
   anim(chip(21,253,418,43,i?'(1,6 + 1,6) / (2 + 8) = 32%':'(80% + 20%) / 2 = 50%',i?blue:green,i?fog:wash,18));
  return [panel(314,dr,'Bình A có 80% dung tích được chiếm, bình B có 20%. '+(i?'Tỉ lệ theo dung tích là 32%.':'Tỉ lệ trung bình theo bình là 50%.'),'Ở cùng chiều cao, đường kính B gấp hai nên tiết diện gấp bốn. Lượng chất lỏng bằng nhau nhưng vạch mức khác nhau.'),
   i?'Tính gộp có 3,2 L chất lỏng trong 10 L dung tích. Nếu chọn đều một đơn vị dung tích, B chiếm 8/10 trọng số. Kết quả là <strong>32%</strong>.':'Bình A có 1,6 / 2 = 80%, B có 1,6 / 8 = 20%. Chọn đều một trong hai bình rồi đọc tỉ lệ đầy, giá trị trung bình là <strong>50%</strong>.',
   'Hai hình vẫn giữ nguyên khi đổi cách tính. Đường biên được xét là từng bình hay cả bộ sưu tập. Số lít in trên mô hình là dung tích danh định, chưa nói thể tích thực ở một thời điểm.']
 },'Nếu chỉ biết mỗi bình chứa 1,6 L và hai dung tích cộng thành 10 L, còn kết luận nào giữ được?',
 'Vẫn tính được 3,2 / 10 = 32% theo dung tích. Không đủ số liệu cho trung bình theo bình. Chẳng hạn nếu cả hai đều 5 L thì trung bình theo bình cũng là 32%.',
 'Vẽ hai hình trụ có bán kính theo tỉ lệ 1 và 2. Đánh dấu 80% và 20% chiều cao rồi ghi hai thước trọng số 1 với 1 và 2 với 8.');

lesson('5.2','Vì sao một bức ảnh có thể nằm ở hai mục lục?',
 'Người làm thư mục sách dùng hai cột. Cột I chép tên kiểu thiết bị theo chú giải gốc. Cột II ghi tranh minh họa có thuộc nhóm hệ quang sinh học theo tác giả hay không. Chỉ dùng dữ liệu minh họa trong bảng để tìm mã tranh phù hợp.',
 [book('Thiết bị công nghệ lên men 2024 · tên nhóm thiết bị')],choice('Mẩu chú thích còn lại',['Thuộc nhóm quang sinh học','Tên kiểu là cột bọt','Cả hai mẩu cùng thuộc một ảnh']),
 i=>{
  const t=tab(['Tranh','Tên kiểu trên tranh','Quang sinh học'],[
   ['A','Cột bọt','Có'],['B','Cột bọt','Không'],['C','Hệ nâng khí','Có'],['D','Thùng khuấy','Không']
  ],'Bốn tranh giả định trong một quyển sách. “Không” là dữ kiện tác giả ghi rõ trong ví dụ.');
  return [t,
   ['Đọc cột II còn A và C. Chúng cùng thuộc một nhóm theo mục đích được mô tả, nhưng hai tên ở cột I khác nhau.','Đọc cột I còn A và B. Không thể dùng riêng tên cột bọt để điền cột II.','Lấy giao của {A, C} và {A, B} chỉ còn <strong>A</strong>. Đây là kết quả tra trong danh mục bốn tranh, không phải quan hệ một–một của hai tên gọi.'][i],
   'Tên <i>stirred tank</i>, <i>bubble column</i> và <i>airlift</i> cho những đặc điểm khác nhau về kiểu thiết bị. Thuật ngữ <i>photobioreactor</i> lại gắn với vai trò của ánh sáng trong hệ được nói đến. Chỉ thấy một đường viền hình trụ chưa đủ để gán bất kỳ nhãn nào.']
 },'Nếu ô ở cột II của B bị mất, có chứng minh được A là ảnh duy nhất vừa có nhãn cột bọt vừa có nhãn quang sinh học không?',
 'A vẫn là ảnh duy nhất được xác nhận khớp cả hai. B cũng có thể khớp nhưng thiếu thông tin. Vì thế chưa thể chứng minh ảnh cần tìm duy nhất là A.',
 'Kẻ hai vòng, một cho các ảnh cột bọt và một cho ảnh quang sinh học. Đặt A, B, C, D rồi đánh dấu hỏi khi xóa một dữ kiện.');

lesson('5.3','Đường lệch lên cao hay đến trễ một nhịp?',
 'Trên màn hình triển lãm, đường tham chiếu lần lượt qua 2, 2, 6, 4, 4 ở năm mốc cách đều. Thiết bị hiển thị chỉ là một mô hình vẽ lại. Có bản luôn ghi cao hơn 1, có bản chép đúng số nhưng trễ một mốc. Đối chiếu mốc 3 và mốc 4 trước khi đọc nhận xét.',
 [book('Fermenter · đọc tín hiệu'),['https://jcgm.bipm.org/vim/en/2.14.html','JCGM · VIM 2.14, độ đúng của phép đo'],['https://jcgm.bipm.org/vim/en/4.23.html','JCGM · VIM 4.23, thời gian đáp ứng']],
 choice('Số liệu màn hình',['Trễ một mốc','Cao hơn đúng 1','Vừa trễ vừa cao hơn 1']),
 i=>{
  const a=[2,2,6,4,4],b=a.map((v,j)=>(i===1?v:a[Math.max(0,j-1)])+(i?1:0)),x=j=>53+89*j,y=v=>226-24*v;
  const dr=range(5,j=>rule(x(j),36,x(j),227,line,1.4,'4 4')+txt(x(j),251,j+1,dim,17))+
   range(5,j=>rule(47,y(j*2),430,y(j*2),line,1.2)+right(33,y(j*2)+6,j*2,dim,17))+
   path(a.map((v,j)=>[x(j),y(v)]),green,3)+join(a,(v,j)=>dot(x(j),y(v),7,green))+
   anim(path(b.map((v,j)=>[x(j),y(v)]),rust,2.7,'6 4')+join(b,(v,j)=>rect(x(j)-4,y(v)-4,8,8,tint,1,rust,2)))+
   dot(44,290,6,green)+left(61,296,'Tham chiếu',green,18)+rect(247,284,12,12,tint,1,rust,2)+left(269,296,'Màn hình',rust,18);
  return [panel(317,dr,'Tham chiếu 2, 2, 6, 4, 4. Màn hình '+b.join(', ')+'.','Trục ngang là số thứ tự mốc. Với bản trễ, mốc trước mốc 1 cũng có giá trị 2. Hình vuông nằm trong chấm tròn khi hai giá trị trùng nhau.'),
   'Từ mốc 3 sang 4, tham chiếu giảm từ 6 xuống 4. Màn hình đi từ '+b[2]+' đến '+b[3]+'. '+(i===1?'Hai hiệu đều bằng −2 vì cộng cùng một hằng số vào hai mốc không làm đổi hiệu.':'Màn hình lại tăng. Đó là hình ảnh của lần tăng trước, từ mốc 2 tới mốc 3.'),
   ['Sự khác nhau ở đây nằm trên trục thời gian. Không thể sửa bằng một số cộng cố định cho mọi điểm.','Mức chỉ luôn cao hơn một đơn vị. Thời điểm đỉnh vẫn là mốc 3.','Đỉnh dịch sang mốc 4 và tăng từ 6 lên 7. Chỉ nhìn chiều cao đỉnh sẽ bỏ sót phần trễ.'][i]+' Các mẫu đường chỉ minh họa hai dạng sai khác, chưa xác định nguyên nhân ở một thiết bị thật. Dịch nguyên một mốc là quy ước toán học của hình. Muốn xác định thời gian đáp ứng theo nghĩa của VIM 4.23 còn phải biết khoảng dung sai và khi nào số chỉ duy trì trong khoảng ấy.']
 },'Nếu dữ liệu chỉ gồm năm mốc có giá trị luôn bằng 2, có phát hiện được bản trễ một mốc không?',
 'Không, nếu mốc ngay trước đó cũng bằng 2. Hai dãy bằng nhau ở vùng hằng có thể che mất độ trễ. Dãy toàn 3 vẫn gợi chênh lệch về mức trong ví dụ này.',
 'Vẽ đường 2, 2, 6, 4, 4. Chép từng điểm sang phải một ô rồi chép riêng một bản lên cao một đơn vị. Nối hai đỉnh để phân biệt hai thay đổi.');

lesson('6.1','Cùng một vòng tròn trên trang giấy, kích thước thật khác nhau thế nào?',
 'Ở trang gốc, mỗi vòng tròn có đường kính in 24 mm và thanh chuẩn dài 8 mm. Thử đọc từng bản trình bày chỉ bằng nhãn thước còn thấy trong hình. Đường kính mỗi vòng dài gấp mấy lần thanh chuẩn của nó?',
 [['https://www.nist.gov/pml/owm/metric-si-prefixes','NIST · Tiền tố SI'],book('Immobilised Fermentation · nhận diện đối tượng')],choice('Bản trình bày',['Trang gốc','Hình B và thước cùng thu một nửa','Hình B mất nhãn thước']),
 i=>{
  const view=(x,k,s)=>{
   const c=k?blue:green;
   return txt(x,29,k?'B':'A',c,19)+dot(x,114,66*s,k?fog:wash,c,2)+rule(x-66*s,114,x+66*s,114,c,1.9,'5 4')+
     rule(x-22*s,210,x+22*s,210,c,3)+join([-1,1],t=>rule(x+22*s*t,204,x+22*s*t,216,c,1.9))+
     txt(x,245,k?i===2?'?':'2 nm':'2 µm',c,18,640)
  };
  return [panel(263,view(115,0,1)+rule(230,23,230,247,line,1.4)+anim(view(345,1,i===1?.5:1)),'A có đường kính thật 6 µm. '+(i===2?'B mất nhãn thước.':'B có đường kính thật 6 nm.'),'Nét đứt là đường kính, gạch liền bên dưới là thước riêng. Cả hai chỉ là ký hiệu của vật thể.'),
   i===2?'A vẫn cho 3 × 2 = 6 µm. Ở B chỉ còn thấy tỉ số 3. Nếu không lưu chú giải gốc, không thể lấy thước A gán cho B.':'A có đường kính 3 × 2 = 6 µm, tức 6.000 nm. B có đường kính 3 × 2 = 6 nm. Kích thước dài của A gấp <strong>1.000 lần</strong> B. '+(i?'Khi thu nhỏ đều, đường kính và thước của B cùng giảm một nửa nên tỉ số giữ nguyên.':'Trên bản in ban đầu cả hai lại to bằng nhau.'),
   'Đối tượng được minh họa có thể là tế bào, phân tử hoặc cả giá mang. Kích thước là một manh mối. Còn phải đọc tên đại lượng. Tương tự, hai cột U/g chưa so trực tiếp được nếu một cột chia cho gam vật liệu tổng và cột kia chia cho gam protein.']
 },'Nếu chỉ hình bị kéo ngang gấp đôi còn thước giữ nguyên, có dùng trực tiếp tỉ số mới để suy chiều ngang thật không? Có thể sửa bằng cách nào?',
 'Nếu nhãn thước còn đọc được, lấy trực tiếp tỉ số mới sẽ cho chiều ngang gấp đôi. Chia tỉ số đó cho 2 rồi nhân với giá trị ghi trên thước. Nếu thiếu cả nhãn, chỉ sửa được tỉ số hình học.',
 'Kẻ một đoạn dài ba ô và thước dài một ô. Vẽ lại cả cặp ở kích thước nửa trang, ghi số ô theo thước của từng hình.');

lesson('6.2','Sai tên chi tiết nhưng vẫn đúng nhóm vị trí?',
 'Một bài ghép nhãn có bốn loại tranh. Theo quy ước của bộ tranh, A và C minh họa vị trí trên mặt, L là trong mạng, V là trong khoang. Sổ gốc và thẻ chép lại được đặt cạnh nhau. Ta chấm lần đầu theo đúng từng ký hiệu, lần sau theo hai nhóm “trên mặt” và “bên trong”.',
 [book('chương 6 · cách đọc hình cắt'),chemistry('A00155','Adsorption')],choice('Quy tắc chấm',['Đúng từng ký hiệu','Đúng nhóm vị trí']),
 i=>{
  const a='AACCLLVV',b='ACCLVLVV',get=s=>i?('AC'.includes(s)?'M':'T'):s;
  const bad=Array.from(a,(v,k)=>get(v)!==get(b[k])),n=bad.filter(Boolean).length;
  const row=(t,y,s)=>left(12,y+24,t,ink,17,620)+join([...s],(v,j)=>chip(104+j*44,y,37,37,get(v),bad[j]?rust:green,bad[j]?tint:wash,17));
  const dr=range(8,j=>txt(123+j*44,26,j+1,dim,16))+anim(row('Gốc',42,a)+row('Bản sao',99,b))+
   join(bad,(v,j)=>txt(123+j*44,165,v?'×':'=',v?rust:green,19))+
   chip(67,189,327,42,n+' tranh lệch / 8 tranh',i?blue:rust,i?fog:tint);
  return [panel(249,dr,'Bản gốc A A C C L L V V. Bản chép A C C L V L V V. Có '+n+' vị trí khác theo tiêu chí đang dùng.',i?'M là trên mặt. T là bên trong. Cột gạch chéo là cột sai nhóm.':'A và C cùng chỉ vị trí trên mặt theo quy ước. L và V được xếp vào nhóm bên trong.'),
   i?'Chỉ cột 4, từ C sang L, đổi nhóm vị trí. Việc đổi A thành C ở cột 2 hoặc L thành V ở cột 5 không còn bị tính sai theo cách chấm này.':'Cột 2, 4, 5 khác ký hiệu, tức <strong>3/8</strong> tranh sai tên chi tiết. Hai lỗi trong đó vẫn bảo toàn nhóm vị trí.',
   'A là ký hiệu cho hấp phụ, C cho kiểu gắn cộng hóa trị trong hình, L cho giam trong mạng, V cho bao trong khoang. Nhóm “trên mặt” chỉ mô tả vị trí. Một dấu chấm tại bề mặt chưa mô tả bản chất liên kết. Tranh thật còn cần chú thích về mặt cắt và hình chiếu.']
 },'Một bảng ghi tất cả đều đúng nhóm vị trí. Có đảm bảo tất cả đều đúng từng ký hiệu?',
 'Không. Chẳng hạn đổi toàn bộ A thành C và ngược lại vẫn giữ nguyên nhóm vị trí. Chiều ngược lại đúng trong quy ước này. Đúng từng ký hiệu thì đúng nhóm.',
 'Vẽ ma trận bốn ô theo hai hàng. Hàng trên là A, C, hàng dưới là L, V. Vẽ mũi tên đổi trong hàng, sau đó đổi giữa hai hàng.');

lesson('6.3','Cùng còn 60%, hai đường có giống nhau trong cả khoảng?',
 'Hai dòng hồ sơ X, Y đều bắt đầu từ mức 100 và kết thúc ở mức 60 trên thang quy về mốc đầu của chính nó. Ở ba thời điểm giữa, đường X đi xuống đều, còn đường Y có một lần xuống thấp rồi trở lại. Đặt tiêu chí trước khi xếp hạng.',
 [book('chương 6 · độ ổn định quan sát được'),'Số liệu chỉ số giả định, cách đều theo thời gian'],choice('Cách đọc hồ sơ',['Chỉ điểm cuối','Mức thấp nhất đã thấy','Trung bình năm mốc']),
 i=>{
  const a=[100,90,80,70,60],b=[100,95,40,65,60],x=j=>57+85*j,y=v=>202-(v-40)*2.5;
  const lineData=(s,c,k)=>path(s.map((v,j)=>[x(j),y(v)]),c,2.7,k?'4 5':'')+
   join(s,(v,j)=>{const yes=i===0?j===4:i===1?v===Math.min(...s):true;return (yes?dot(x(j),y(v),12,'none',c,1.4):'')+(k?rect(x(j)-4,y(v)-4,8,8,tint,1,rust,2):dot(x(j),y(v),6,green))});
  const dr=range(4,j=>rule(51,y(40+j*20),431,y(40+j*20),line,1.3)+right(33,y(40+j*20)+5,40+j*20,dim,16))+
    range(5,j=>txt(x(j),239,'M'+(j+1),dim,16))+anim(lineData(a,green,false)+lineData(b,rust,true))+
    chip(30,262,180,41,'X · '+[60,60,80][i],green,wash)+chip(250,262,180,41,'Y · '+[60,40,72][i],rust,tint);
  return [panel(320,dr,'X lần lượt là 100, 90, 80, 70, 60. Y là 100, 95, 40, 65, 60.','X đi qua các chấm tròn, Y đi qua các hình vuông. Viền tròn mảnh chỉ những điểm đang dùng để tính.'),
   ['Nếu chỉ lấy cuối chia đầu, hai tỉ số đều là 60/100 = <strong>60%</strong>. Có thể báo bằng nhau ở chỉ tiêu này.','Mức thấp nhất đã thấy của X là 60, của Y là 40. Dùng tiêu chí này thì X giữ mức tối thiểu cao hơn.','Tổng năm số của X là 400, của Y là 360. Trung bình số học tại năm mốc lần lượt là 80 và 72. Đó chưa phải giá trị tích phân trung bình liên tục.'][i],
   'Sau khi quy về 100, đồ thị không còn cho số đơn vị ban đầu. Đường Y cũng chỉ mô tả các mốc có số liệu. Không thể tự gán một nguyên nhân cho đoạn đi xuống hoặc khẳng định không còn điểm thấp hơn giữa hai mốc.']
 },'Nếu X bắt đầu ở 200 U còn Y ở 300 U, cuối kỳ bên nào có tổng cao hơn?',
 'Quy về đơn vị ban đầu, X còn 0,60 × 200 = 120 U và Y còn 0,60 × 300 = 180 U. Tỉ lệ cuối bằng nhau nhưng tổng của Y lớn hơn.',
 'Vẽ hai đường trùng nhau ở đầu và cuối. Đặt một điểm của Y thấp hơn mọi điểm của X rồi viết hai tiêu chí xếp hạng khác nhau.');

lesson('7.1','Mười hai ô đậm có tạo thành một dải liên tục?',
 'Giả sử hai hình cắt đều gồm bốn hàng, sáu cột, mỗi ô có diện tích bằng nhau. Ô kẻ chéo biểu thị phần rắn, ô trống là phần còn lại. Đặt một đầu bút lên ô đậm sát mép trái. Có thể đưa bút sang mép phải mà luôn đi qua cạnh chung của hai ô đậm không?',
 [book('Solid State Fermentation · đọc hình nhiều pha')],choice('Điều cần tìm',['Đường nối giữa hai mép','Phần diện tích bị tô','Thông tin ngoài mặt phẳng']),
 i=>{
   const tile=(x,k)=>{
    const hits=(a,b)=>k?(b===0||b===1||b===4||b===5)&&a<3:a===1||a===2;
    let s=txt(x+96,27,'Mặt cắt '+(k?'B':'A'),ink,19,650);
    s+=range(24,n=>{
     const a=Math.floor(n/6),b=n%6,u=x+b*32,y=47+a*32,on=hits(a,b);
     return rect(u,y,32,32,on?wash:paper,0,on?green:line,1.3)+(on?rule(u+6,y+26,u+26,y+6,green,1.75):'')
    });
    if(!i)s+=anim(k?rule(x+96,44,x+96,177,rust,3,'5 4'):tip(x+3,95,x+189,95,blue,4));
    return s+txt(x+96,211,i===1?'12/24 = 50%':i===2?'Ngoài hình?':k?'Bị ngắt':'Nối hai mép',i===2?dim:!i&&k?rust:green,18,660)
   };
   return [panel(231,tile(18,0)+tile(250,1),'A có hai hàng kẻ liền. B có hai khối tách biệt. Mỗi hình có 12 trên 24 ô kẻ chéo.','Quy ước nối qua cạnh trong một lát hai chiều.'+(i?'':' Đường đứt chỉ vùng ngắt trên B.')),
   i===0?'Ở A, chỉ cần đi dọc hàng thứ hai. Ở B, toàn bộ cột thứ ba và thứ tư đều trống. Một đường chỉ qua ô đậm sẽ phải dừng, dù số ô đậm của B bằng A.':i===1?'A có hai hàng, mỗi hàng sáu ô. B có hai khối, mỗi khối ba hàng nhân hai cột. Tỉ phần diện tích bằng nhau vì cả hai cùng có 12 ô đậm trong 24 ô. Khi chỉ giữ số 50%, ta đã bỏ mất vị trí.':'Hai khối trong B có thể nối với nhau ở phía sau mặt cắt, cũng có thể tách rời. Cả hai vật thể đều có thể cho ra hình B. Muốn khẳng định về không gian ba chiều phải có thêm căn cứ về phần khuất.',
   'Đọc tranh về hệ rắn và lỏng cũng cần tách câu hỏi “có bao nhiêu” khỏi “pha nào tạo nền, các phần có nối nhau không”. Ô còn lại chưa có nhãn chất lỏng hay khí. Từ diện tích ở đây cũng chưa suy được phần khối lượng.']
 },'Nếu chỉ xem một cột đầu của B rồi ghi tỉ phần rắn bằng 75%, sai ở bước nào?',
 'Ba trên bốn ô ở cột đó đúng là 75%. Lỗi nằm ở bước dùng cột này đại diện cho tất cả sáu cột. Riêng hai cột giữa cho 0%, tính đủ cả hình cho 50%.',
 'Giữ mười hai ô đậm. Chuyển hai ô của B vào hai khoảng trống trên cùng một hàng để nối hai khối. Chọn ô chuyển đi sao cho hàng mới vẫn liền mạch.')

lesson('7.2','Đồng hồ hiện 70%. Khi nào suy được hoạt độ nước?',
 ['Con số 70% có thể xuất hiện trên cả nhãn thành phần, đồng hồ phòng và phiếu độ ẩm cân bằng. Muốn biết kết quả chia cho 100 có phải hoạt độ nước hay không, hãy đọc dòng nhỏ ghi <em>đo cái gì</em>.','Phiếu A mô tả hơi nước cân bằng với mẫu. Mốc so sánh là hơi nước cân bằng với nước tinh khiết ở cùng nhiệt độ. Độ ẩm tương đối cân bằng viết tắt là ERH. Phiếu ghi ERH đến 1 điểm phần trăm gần nhất. Ví dụ này loại các giá trị nằm đúng giữa hai vạch và chỉ xét sai số làm tròn.'],
 [['https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-technical-guides/water-activity-aw-foods','FDA · Hoạt độ nước và ERH'],book('Solid State Fermentation · đường đẳng nhiệt ẩm')],choice('Dòng nhỏ còn lại',['A · ERH bằng 70% sau làm tròn','B · Độ ẩm phòng bằng 70%','C · Hai áp suất khác nhiệt độ','D · Khối lượng nước chiếm 70%']),
 i=>{
   let a=['ERH trước làm tròn (%)','Không khí trong phòng','Hai dòng khác nhiệt độ','Trên 100 g thực phẩm'][i];
   const interval=txt(230,29,a,ink,19,650)+rule(39,92,421,92,dim)+rule(138,92,322,92,green,6)+
   range(5,j=>{let x=46+92*j;return rule(x,86,x,99,dim,1.6)+txt(x,124,fmt(69+j*.5),ink,17)})+point(138,92,6,green)+point(322,92,6,green)+
   txt(230,69,'gần 70',green,17,650)+tip(230,137,230,166,dim)+left(249,158,'÷ 100',dim,17)+
   rule(138,192,322,192,blue,5)+point(138,192,6,blue)+point(322,192,6,blue)+
   join(['0,695','0,700','0,705'],(v,j)=>txt(138+92*j,223,v,blue,17,620));
   const boxes=txt(230,32,a,ink,19,640)+chip(23,67,174,60,['','RH = 70%','p tại T₁','70 g nước'][i],green,wash)+
   chip(263,67,174,60,['','ERH = ?','p₀ tại T₂','30 g còn lại'][i],blue,fog)+txt(230,104,i===3?'+':i===2?'÷':'→?',dim,20)+
   chip(38,165,384,53,['','Chưa biết trạng thái cân bằng','Thiếu mốc ở cùng nhiệt độ','Đã biết phần khối lượng'][i],rust,tint,17);
   return [panel(244,anim(i?boxes:interval),a+'. '+(i?'Chưa đủ căn cứ cho hoạt độ nước.':'Khoảng mở từ 0,695 tới 0,705.'),i?'Thiếu dữ kiện để viết một giá trị hoạt độ nước.':'Vòng rỗng đánh dấu hai đầu đã loại theo giả thiết. Hàng dưới không có đơn vị.'),
    ['Mọi giá trị ERH lớn hơn 69,5% và nhỏ hơn 70,5% đều cho cùng bản ghi. Vì a<sub>w</sub> = ERH (%) / 100, suy ra <strong>0,695 &lt; a<sub>w</sub> &lt; 0,705</strong>. Số 0,700 là tâm khoảng, chưa chắc là giá trị trước khi làm tròn.','Đồng hồ phòng mô tả không khí ở vị trí của đồng hồ. Phiếu không cho biết mẫu đã cân bằng với chính vùng khí ấy ở cùng nhiệt độ. Không thể thay số 70 vào công thức ERH.','Thương p tại T₁ chia cho p₀ tại T₂ có thể nhỏ hơn 1 nhưng mốc so sánh đã đổi. Cần cặp áp suất của mẫu ở cân bằng và của nước tinh khiết tại cùng một nhiệt độ để dùng gần đúng a<sub>w</sub> ≈ p/p₀.','Có thể chia 70 cho 100, nhưng kết quả 0,70 là phần khối lượng nước trên cơ sở ướt. Thành phần và cấu trúc ảnh hưởng tới quan hệ giữa lượng nước và hoạt độ. Chưa có đường đẳng nhiệt phù hợp để đổi.'][i],
   'Cách kiểm nhanh là viết đơn vị hoặc tên đại lượng trước khi chia. Một tỷ số nằm trong khoảng từ 0 đến 1 vẫn có thể trả lời nhầm câu hỏi.']
 },'Phiếu A ghi 70%. Phiếu thứ hai ở cùng điều kiện có a<sub>w</sub> = 0,704. Hai số buộc phải khác nhau không?',
 'Không. 0,704 tương ứng ERH 70,4%, cũng hiện 70%. Nếu phiếu thứ hai là 0,708 thì ERH 70,8% sẽ hiện 71% theo đúng các giả thiết trên.',
 'Kẻ hai trục thẳng hàng. Đặt mốc 69,5 và 70,5 ở trên rồi dóng xuống hai đầu của khoảng hoạt độ. Viết điều kiện cân bằng ở giữa hai trục.')

lesson('7.3','Tốn ít điện hơn cho mỗi kilôgam hàng hay mỗi kilôgam chất khô?',
 'Bản kê A ghi 100 kWh ở phòng chính, 20 kWh ở kho, hàng giao 50 kg với 20% nước theo khối lượng. B ghi tương ứng 126 kWh, 9 kWh và 50 kg hàng với 10% nước. Cùng khối lượng xuất kho nên rất dễ dừng ở hai tổng điện. Hãy thử đổi câu hỏi mà giữ nguyên bản kê.',
 [book('Phụ phẩm · ranh giới so sánh và đơn vị chức năng')],choice('Phạm vi và đơn vị',['Cả hai nơi · kg hàng','Cả hai nơi · kg chất khô','Chỉ phòng chính · kg chất khô']),
 i=>{
  const v=i===2?[100,126]:[120,135],m=i?[40,45]:[50,50],r=v.map((q,j)=>q/m[j]);
  return [panel(253,join(['A','B'],(s,j)=>{
   const y=27+116*j,c=j?blue:green,x=24+412*m[j]/50;
   return left(24,y,s+'   '+v[j]+' kWh',ink,18,680)+right(436,y,fmt(r[j])+' kWh/kg',c,18,680)+
    rect(24,y+15,412,25,fog,3,dim)+rect(24,y+15,x-24,25,c,3)+bracket(24,y+56,x,c)+txt((24+x)/2,y+80,m[j]+(i?' kg chất khô':' kg hàng'),c,17)+
    (i?txt((436+x)/2,y+34,j?'5':'10',blue,16):'')
  }),'A và B lần lượt dùng '+fmt(r[0])+' và '+fmt(r[1])+' kWh cho mỗi kg đã chọn.',i?'Mỗi thanh đủ là 50 kg hàng. Ô nhạt ở đuôi ghi số kg nước. Dấu ngoặc chỉ phần khối lượng đem chia.':'Mỗi thanh biểu thị 50 kg hàng, kể cả nước.'),
  ['A có (100 + 20)/50 = 2,4 kWh/kg, thấp hơn B với (126 + 9)/50 = 2,7. Câu này tính theo hàng được giao, kể cả nước.','A giao 50 × 0,80 = 40 kg chất khô. B giao 50 × 0,90 = 45 kg. Bây giờ 120/40 = 135/45 = <strong>3 kWh/kg chất khô</strong>. Ưu thế ban đầu của A biến mất dù bảng điện không thay đổi.','Trong riêng phòng chính, A là 100/40 = 2,5 kWh/kg chất khô và B là 126/45 = 2,8. Chênh lệch 0,3 vừa đủ bù phần điện kho cao hơn của A, vì 20/40 − 9/45 = 0,3.'][i],
  'So sánh này giả sử chất khô có cùng công dụng và chất lượng. Nếu hàng khác công dụng thì “mỗi kg chất khô” chưa bảo đảm hai bên cung cấp cùng lợi ích. Chỉ số điện cũng chưa đại diện cho toàn bộ tác động môi trường.']
 },'Giữ nguyên B và 100 kWh ở phòng chính của A. Điện kho A phải vượt mức nào để A tốn hơn B trên mỗi kg chất khô?',
 'Gọi điện kho là x. Cần (100 + x)/40 &gt; 135/45 = 3, tức x &gt; 20 kWh. Tại đúng 20 kWh chỉ hòa nhau. Hai khối lượng 50 kg vẫn có ích khi tính phần khô, nhưng không phải mẫu số cuối.',
 'Vẽ hai thanh dài bằng nhau. Tách phần nước ở đầu bên phải rồi đặt tổng điện phía trên phần khối lượng dùng để so.')


lesson('8.1','Mười bốn ô được điền, còn mấy dòng đủ căn cứ để đọc?',
 'Trong một bài học về ngôn ngữ, mỗi thẻ có bốn ô bắt buộc. Hai ô đầu ghi đối tượng và phạm vi phát biểu, hai ô cuối ghi nguồn và phiên bản. Đọc theo hàng để hiểu từng lời khẳng định. Sau đó hãy kiểm xem người chép bỏ trống ở đâu.',
 [['https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/introduction-methods-definition-of-terms.html','CDC · Phạm vi thuật ngữ'],book('Sterilisation · khái niệm')],choice('Vị trí hai ô bỏ trống',['Nằm ở hai thẻ','Cùng trên một thẻ']),
 i=>{
   const fields=['Đối tượng','Phát biểu','Nguồn','Bản'],c=[118,246,344,418];
   const rows=[['Đồ vật','Bỏ vết bẩn','A','1'],['Mô sống','Sát khuẩn','B','2'],['Đồ vật','Khử khuẩn',i?'C':'—','1'],['Dụng cụ','Tiệt trùng',i?'—':'D','—']];
   const full=rows.filter(row=>!row.includes('—')).length;
   const s=join(fields,(name,j)=>txt(c[j],25,name,dim,16,630))+join(rows,(row,j)=>{
    const y=40+j*46,ok=!row.includes('—');
    return rect(8,y,444,41,ok?wash:tint,5)+txt(30,y+27,j+1,ok?green:rust,18,690)+
      join(row,(v,k)=>txt(c[k],y+27,v,v==='—'?rust:ink,16,v==='—'?770:530))
   })+left(14,258,'Ô đủ  14/16',green,18,680)+right(446,258,'Thẻ đủ  '+full+'/4',blue,18,680);
   return [panel(279,anim(s),'Trong 16 ô có hai ô trống. '+full+' thẻ có cả bốn ô.','Dấu gạch ngang là một ô trống. Nguồn A đến D là mã minh họa.'),
   'Đếm ô cho 14/16 = 87,5%. '+(i?'Hai thiếu sót cùng nằm ở hàng 4. Ba thẻ đầu còn đủ cả bốn ô, tức 3/4 = 75%.':'Hàng 3 thiếu nguồn, hàng 4 thiếu phiên bản. Chỉ hai thẻ đầu đủ cả bốn ô, tức 2/4 = 50%.')+' Bản tổng hợp chỉ lưu số ô trống làm mất thông tin về vị trí.',
   'Khi đọc nội dung, hàng 1 chỉ nói đến loại vết bẩn. Hàng 2 nói đến mô sống nên thuật ngữ khác hàng 3 về đồ vật. Hàng 4 đưa ra một tuyên bố rộng hơn hàng 3. Điền đủ bốn ô chỉ giúp truy lại phát biểu, chưa xác nhận chính phát biểu ấy đúng.']
 },'Chỉ biết bốn thẻ có tổng ba ô trống. Có thể khẳng định còn đúng một thẻ đủ không?',
 'Nếu ba ô ở ba hàng khác nhau, còn một thẻ đủ. Nếu cả ba ở cùng hàng, còn ba thẻ đủ. Nếu hai ô ở một hàng và ô kia ở hàng khác, còn hai. Tỷ lệ thẻ đủ có thể là 25%, 50% hoặc 75%.',
 'Kẻ lại lưới bốn hàng. Đặt hai dấu gạch ngang ở hai hàng rồi chuyển một dấu để số thẻ hoàn chỉnh tăng mà tổng số ô có chữ giữ nguyên.')

lesson('8.2','Tổng tín hiệu còn 45%, mỗi đơn vị còn bao nhiêu?',
 'Hãy tưởng tượng một tấm bảng có 100 bóng đèn giống nhau, tổng độ sáng quy ước là 100. Ở bản đầu, bảng còn 90 bóng và tổng độ sáng còn 45 đơn vị. Khi kéo thanh, số bóng thay đổi còn tổng độ sáng vẫn là 45. Ta muốn tách phần thay đổi về số bóng khỏi thay đổi về độ sáng trung bình. Giả sử tín hiệu được cộng tuyến tính và hai lần dùng cùng thang đo.',
 [book('Phân biệt vật chất và chức năng · mô hình chỉ số')],slide('Số bóng còn trên bảng',30,100,90,5),
 n=>{
   const f=45/n;
   return [panel(281,hbar(24,29,412,'Số bóng',n,150,n+' bóng')+
    hbar(24,94,412,'Tổng độ sáng',45,150,'45 đơn vị',blue,fog)+
    hbar(24,159,412,'Bình quân mỗi bóng',f*100,150,phat(f)+' mốc đầu',rust,tint)+
    join([29,94,159],y=>rule(24+412/1.5,y+6,24+412/1.5,y+31,dim,1.5,'4 4'))+
    txt(24+412/1.5,215,'100%',dim,16)+txt(230,258,'45 ÷ '+n+' ≈ '+fmt(f,3)+' đơn vị/bóng',ink,18,650),
   'Độ sáng mỗi bóng còn trung bình '+phat(f)+' so với đầu.','Mỗi thanh được so với mốc đầu của chính nó. Đường đứt đi qua 100% ở cả ba hàng.'),
   'Ban đầu mỗi bóng góp trung bình 100/100 = 1. Bây giờ tổng vẫn là 45 cho mọi vị trí thanh kéo, nên bình quân là 45/'+n+' ≈ '+fmt(f,3)+'. '+(n===90?'Độ sáng trên mỗi bóng còn một nửa. Lấy 90 trừ 45 chỉ cho chênh lệch giữa hai tỷ lệ, chưa trả lời được câu hỏi.':n===45?'Vừa đúng mức cũ. Giảm số bóng đã đủ để giải thích việc giảm tổng, nhưng từng bóng vẫn có thể khác nhau.':n<45?'Số bóng giảm mạnh hơn tổng độ sáng. Vì thế bình quân trên bóng còn lại tăng lên.':'Tổng giảm mạnh hơn số bóng. Bình quân trên bóng còn lại thấp hơn mốc đầu.'),
   'Trở về hai cột vật chất và tín hiệu trong một báo cáo. Riêng ở bản 90 bóng, nếu hai chỉ số còn 90% và 45% so với mốc đầu của từng cột, thương chuẩn hóa còn 0,45/0,90 = 0,50. Chỉ riêng hai tổng không xác định được bao nhiêu phần tử còn chức năng hoặc vì sao tín hiệu đã đổi.']
 },'Cũng bảng cũ, nếu tổng còn 45 và trung bình bằng 75% mốc đầu, còn bao nhiêu bóng?',
 'Trung bình còn 0,75 đơn vị/bóng. Chia ngược 45/0,75 được 60 bóng. Kiểm tra theo chiều xuôi, 60 × 0,75 = 45. Nếu chỉ biết trung bình mà mất số tổng thì chưa tìm được số bóng.',
 'Nối ba ô theo đẳng thức “số lượng × bình quân = tổng”. Che lần lượt từng ô và viết phép tính khôi phục.')

lesson('8.3','Một phép làm tròn có thể đổi nhãn của bao nhiêu dòng?',
 'Một tập số liệu giả lập có ba nhãn. Theo quy tắc riêng của bài, dưới 10 ghi ND, từ 10 đến dưới 20 ghi “có dấu”, từ 20 trở lên mới báo số trong miền đã xét. Dòng không có dữ liệu mang dấu gạch. Một bản sao làm tròn số tới bội gần nhất của 5. Hãy tìm những nhãn bị đổi nếu người đọc chỉ còn bản sao.',
 [chemistry('L03540','Giới hạn phát hiện'),chemistry('08022','Giới hạn định lượng')],choice('Cột dùng để gán nhãn',['Số gốc','Bản sao đã làm tròn']),
 i=>{
   const v=[null,4,9,12,18,20,24],name=['Thiếu','ND','Có dấu','Báo số'];
   const cat=x=>x===null?0:x<10?1:x<20?2:3, round=x=>x===null?null:5*Math.round(x/5);
   let tr=v.map((x,j)=>{
    const y=round(x),diff=i&&cat(x)!==cat(y),print=z=>z===null?'—':z;
    return ['T'+(j+1),print(x),print(y),diff?bold(name[cat(y)]+' *'):name[cat(i?y:x)]]
   });
   return [tab(['Thẻ','Gốc','Sao','Nhãn'],tr,i?'Gán theo bản sao · dấu * chỉ nhãn bị đổi':'Gán trước khi làm tròn'),
   i?'T3 đi từ 9 lên 10 nên ND biến thành “có dấu”. T5 đi từ 18 lên 20 nên “có dấu” biến thành “báo số”. Hai nhãn trong <strong>sáu dòng có dữ liệu</strong> đã thay đổi. Mẫu số là 6 nếu hỏi trong các dòng có thể phân loại.':'T1 bị thiếu. T2 và T3 có giá trị gốc dưới 10 nên nhận ND theo quy ước. T4 và T5 ở dải giữa. T6 nằm ngay 20 và được xếp cùng T7 vào nhóm báo số. Có ba nhóm, mỗi nhóm hai dòng có dữ liệu.',
   'Một dòng ND vẫn có một lần ghi nhận, khác với dòng bỏ trống. “Có dấu” ở đây gợi sự khác nhau giữa phát hiện và định lượng. Hai mốc 10 và 20 là quy ước của trò đọc bảng. Với một báo cáo thật cần đọc định nghĩa, độ không đảm bảo và phạm vi công bố của chính tài liệu đó.']
 },'Chỉ còn dòng ghi 20 sau làm tròn. Có chắc số gốc đã đạt 20 không?',
 'Không. Chẳng hạn 18 và 21 đều được ghi 20 nhưng nằm ở hai phía của mốc gốc. Không có chữ số đã mất hoặc nhãn được gán từ trước, không thể khôi phục chính xác nhóm ban đầu.',
 'Vẽ hai vạch ở 10 và 20. Vẽ thêm mũi tên từ 9 đến 10, từ 18 đến 20. Đặt dấu gạch của T1 ở ngoài trục số.')


lesson('9.1','Một mã trùng nhau nối được những gì?',
 'Người đọc có một ảnh vỏ hộp mang mã H27, một ảnh màu cắt rời và một dòng trên sổ. Câu hỏi đầu tiên rất hẹp. Hai ảnh có được ghi là thuộc cùng hồ sơ không? Rồi mới hỏi ảnh màu cho phép giải thích gì về vật bên trong.',
 [book('Microbial Control · phân biệt quan sát và giải thích')],choice('Phần sổ còn đọc được',['Mất liên kết ảnh','Ghi H27 đi với ảnh M8','Hai mã đều trỏ M8']),
 i=>{
   const s=rect(16,19,178,133,paper,7,dim)+rect(266,19,178,133,paper,7,dim)+txt(105,45,'Ảnh nhãn',ink,18,660)+txt(355,45,'Ảnh màu',ink,18,660)+
   join([2,5,2,1,3,2,5,2,4,6,3,4,2,3,4,1,2,3],(w,j)=>rect(40+7.5*j,60,w,46,ink,0))+
   rect(285,57,140,52,fog,5)+oval(350,84,44,17,wash,green,1.7,-5)+dot(367,79,10,wheat,rust,1.6)+txt(105,137,'H27',green,19,670)+txt(355,137,'M8',blue,19,670)+
   anim((i?rule(105,152,105,177,green)+rule(355,152,355,177,blue):'')+
   chip(33,177,394,48,['H27     ·     Ảnh chưa ghi mã','H27    ↔    M8','H27    ↔    M8    ↔    H31'][i],i===1?green:rust,i===1?wash:tint,18));
   return [panel(244,s,['Chưa có liên kết giữa nhãn và ảnh.','Một cặp H27 và M8 trong sổ.','H27 và H31 cùng liên kết M8.'][i],'Mã vạch chỉ là hình vẽ. Hàng dưới là liên kết ghi trong sổ.'),
    ['Đọc được H27 trên vỏ hộp và M8 trên ảnh, nhưng dòng ghi không nối hai mã. Đặt ảnh sát nhau trên trang chưa đủ để gán M8 cho H27.','Có căn cứ để viết “sổ ghép M8 với H27”. Câu này vẫn đúng ngay cả khi sổ có khả năng ghi nhầm. Để chuyển sang khẳng định về chính vật trong hộp, còn cần tin được sự tương ứng ngoài sổ.','Cùng một M8 xuất hiện ở H27 và H31. Có thể ảnh được dùng chung, cũng có thể có lỗi liên kết. Chưa biết quy tắc mã có yêu cầu mỗi ảnh chỉ đi với một hộp hay không nên chưa được tự gạch một dòng.'][i],
    'Ảnh M8 cho thấy một vùng khác màu. Màu có thể liên quan đến chính vật, ánh sáng hoặc cách lưu ảnh. Không nhánh nào ở đây đủ để quy nguyên nhân sinh học. Mã xác định đối tượng cho lời mô tả, không tự cung cấp một phép kiểm nguyên nhân.']
 },'Nếu có thêm ba bản in giống hệt M8, ta có bốn quan sát độc lập không?',
 'Vẫn chỉ có một ảnh gốc. Lỗi của ảnh gốc có thể xuất hiện trên cả bốn bản. Đếm bản in rồi coi mỗi bản là một quan sát riêng sẽ phóng đại lượng thông tin, giống lỗi đếm lặp ở mục 9.3.',
 'Vẽ ba ô “nhãn”, “ảnh”, “giải thích”. Chỉ kẻ nét liền giữa các ô có liên kết được xác nhận trong sổ.')

lesson('9.2','Cùng số 13,5 mm, vì sao một phiếu đạt và một phiếu trượt?',
 'Hai mẫu nhãn dùng hai bản yêu cầu riêng. Bản A chấp nhận chiều rộng từ 13,0 đến 13,5 mm, kể cả hai đầu. Bản B chấp nhận từ 13,0 mm đến dưới 13,5 mm. Cả hai chấm trực tiếp số ghi trên phiếu. Ba trường hợp đầu cho biết bản áp dụng. Ở trường hợp cuối, mã phiên bản bị mất, hãy thử đọc theo từng bản.',
 [['https://asq.org/quality-resources/quality-assurance-vs-control','ASQ · Đảm bảo và kiểm soát chất lượng'],book('Hồ sơ chất lượng · QA và QC')],choice('Số ghi trên phiếu',['13,5 mm','13,4 mm','13,6 mm','13,5 mm · mất mã phiên bản']),
 i=>{
  const v=[13.5,13.4,13.6,13.5][i],X=n=>79+(n-13)*497,u=X(v);
  let s=join([13,13.5,13.6],(z,k)=>txt(X(z),29,getF(z),ink,16,640))+
   join(['A','B'],(t,j)=>{
    const y=78+94*j,c=j?blue:green,ok=v<13.5||(!j&&v===13.5);
    return left(17,y+7,t,c,20,670)+rule(56,y,421,y,dim,1.4)+rule(X(13),y,X(13.5),y,c,5)+
    dot(X(13),y,6,c)+(j?point(X(13.5),y,6,c):dot(X(13.5),y,6,c))+
    anim(tip(u,y-32,u,y-10,rust,2.5,8))+txt(219,y+37,(i===3?'Nếu dùng '+t+' · ':'')+(ok?'Đạt':'Ngoài khoảng'),ok?green:rust,17,660)
   });
  return [panel(232,s,'Phiếu '+getF(v)+' mm. A tính cả cận trên, B bỏ cận trên.','Chấm đặc nhận điểm biên. Vòng rỗng loại điểm biên. Mũi tên chỉ số đo, đơn vị mm.'),
   ['Số ghi bằng đúng cận trên. Nó thỏa 13,0 ≤ 13,5 ≤ 13,5 ở A nhưng không thỏa 13,5 &lt; 13,5 ở B. Đây là khác biệt giữa hai tiêu chí, không có hai kết quả đo mâu thuẫn.','13,4 nằm bên trong cả hai khoảng. Hai bản đều cho đạt ở điểm này. Không thể suy ra mọi giá trị sẽ cho cùng kết luận.','13,6 vượt cận trên ở cả hai bản. Dấu bằng chỉ đổi kết luận tại chính 13,5.','Nếu chỉ biết phiếu áp dụng một trong hai bản, số 13,5 không đủ để chốt. Kết luận có điều kiện là đạt theo A, trượt theo B.'][i],
   'Đối chiếu một phiếu với bản áp dụng là công việc kiểm soát chất lượng (QC). Việc duy trì đúng phiên bản, quy định ai cập nhật và lưu dấu thay đổi giúp bảo đảm chất lượng (QA). Một phiếu có kết quả hợp lý vẫn có thể nằm trong một hệ thống quản lý phiên bản lỏng lẻo.']
 },'Nếu quy định áp lên kích thước trước khi làm tròn và phiếu chỉ ghi 13,5 đến một chữ số thập phân, có kết luận được theo A không?',
 'Chưa. Cả 13,49 và 13,51 mm đều có thể hiện là 13,5. Giá trị thứ nhất đạt, giá trị thứ hai ngoài A. Đó là lý do đề trên nêu rõ chấm theo số đã ghi.',
 'Vẽ hai đoạn bằng nhau, chỉ đổi cách vẽ đầu phải. Đánh dấu 13,4 rồi 13,5 trước khi mở lời giải.')

lesson('9.3','Nếu hai năm cùng tỷ trọng hồ sơ dài, tỷ lệ thiếu mục sẽ ra sao?',
 ['Trong tình huống giả định sẽ gặp lại ở cuối chương, năm trước có 8/80 hồ sơ gọn và 8/20 hồ sơ dài bị thiếu mục. Năm nay là 1/20 và 24/80. Gộp đúng hồ sơ đã nhận, ta thấy 16% lên 25%. Xét riêng từng kiểu, hồ sơ gọn giảm từ 10% xuống 5%, hồ sơ dài giảm từ 40% xuống 30%.','Để nhìn rõ vai trò của cơ cấu, hãy giữ các tỷ lệ trong từng kiểu và <strong>giả định hai năm có cùng cơ cấu</strong>. Chọn trong một trăm hồ sơ giả định có bao nhiêu hồ sơ dài.'],
 [['https://online.stat.psu.edu/stat504/Lesson05','Penn State · Bảng ba chiều và nghịch lý Simpson'],book('Bài liên chương 9 · tỷ lệ theo nhóm')],slide('Hồ sơ dài trên 100 ở cả hai năm',0,100,20,10),
 n=>{
    const g=100-n,old=g*.1+n*.4,now=g*.05+n*.3;
    const s=left(20,26,'Gọn  '+g,green,18,680)+right(440,26,'Dài  '+n,blue,18,680)+
      rect(20,38,420,20,fog,3)+rect(20,38,4.2*g,20,green,2)+rect(20+4.2*g,38,4.2*n,20,blue,2)+
      hbar(20,104,420,'Trước · quy về cùng cơ cấu',old,40,fmt(old)+'%',ink,fog)+
      hbar(20,178,420,'Nay · quy về cùng cơ cấu',now,40,fmt(now)+'%',green,wash)+
      left(20,231,'0%',dim,16)+right(440,231,'40%',dim,16)+
      txt(230,266,'Giảm '+fmt(old-now)+' điểm phần trăm',green,19,650);
    return [panel(286,anim(s),'Cùng '+n+'% hồ sơ dài. Trước '+fmt(old)+'%, nay '+fmt(now)+'%.','Thanh đầu là cơ cấu 100 hồ sơ. Hai thanh dưới có thang riêng từ 0 đến 40% hồ sơ thiếu.'),
    'Năm trước kỳ vọng '+g+' × 0,10 + '+n+' × 0,40 = <strong>'+fmt(old)+'</strong> hồ sơ thiếu trên 100. Năm nay là '+g+' × 0,05 + '+n+' × 0,30 = <strong>'+fmt(now)+'</strong>. Kỳ vọng có thể lẻ dù mỗi hồ sơ thực chỉ đếm một lần.',
    'Khoảng giảm là trung bình có trọng số của 5 và 10 điểm phần trăm. Nó luôn dương với mọi cơ cấu chung. Trong bảng giả định ban đầu, tỷ trọng hồ sơ dài đã đổi từ 20% sang 80% nên kết quả gộp đi theo chiều ngược lại. Đây là ví dụ về nghịch lý Simpson.',
    'Kết quả quy đổi trả lời câu hỏi giả định, không thay con số 25% quan sát được. Muốn tính rủi ro về thời gian còn phải biết hậu quả khi một hồ sơ bị thiếu.']
 },'Ở năm nay, giả sử có 80 hồ sơ gọn và 20 hồ sơ dài. Mỗi hồ sơ gọn thiếu mục trễ 1 ngày, mỗi hồ sơ dài thiếu mục trễ 4 ngày. Các hồ sơ khác không trễ. Bình quân trễ mấy ngày trên một hồ sơ?',
 'Số thiếu kỳ vọng lần lượt là 80 × 0,05 = 4 và 20 × 0,30 = 6. Tổng ngày trễ kỳ vọng bằng 4 × 1 + 6 × 4 = 28, chia 100 được 0,28 ngày/hồ sơ. Chia 28 cho 10 sẽ cho bình quân theo nhóm thiếu mục trong bảng quy đổi, một mẫu số khác.',
 'Kẻ hai hàng gọn và dài, ghi cả tử lẫn mẫu của từng năm. Vẽ lại hai cột sau khi cho chúng cùng 50 hồ sơ ở mỗi hàng.')


lesson('10.1','Tổng cộng 26 kg, phần nào có tỷ lệ X cao hơn?',
 'Kho A có 20 kg chất khô, kho B có 45 kg chất khô. X nằm trong phần khô, tổng X ở hai kho là 26 kg. Phiếu phân bổ đã mất. Nếu vội chia 26 cho 65, ta chỉ biết tỷ lệ X trên toàn bộ chất khô. Hãy di chuyển dấu phân cách trên thanh đầu để thử phân bổ.',
 [book('Recovery and Purification · cơ sở khối lượng')],slide('Lượng X ở A (kg)',0,20,8),
 x=>{
  const y=26-x,a=x/20,b=y/45;
  const bar=(name,v,total,y0,c,bg)=>left(20,y0,name+'  ·  '+v+' / '+total+' kg',ink,18,640)+
     right(440,y0,phat(v/total),c,19,650)+rect(20,y0+11,total*9,21,bg,3,c,1.4)+rect(20,y0+11,v*9,21,c,2);
  const s=left(20,27,'X ở A · '+x+' kg',green,17,670)+right(440,27,'X ở B · '+y+' kg',blue,17,670)+
    rect(20,39,420*x/26,19,green,1)+rect(20+420*x/26,39,420*y/26,19,blue,1)+
    bar('A',x,20,102,green,wash)+bar('B',y,45,182,blue,fog)+
    txt(230,257,(x===8?'Hai tỷ lệ bằng nhau':x>8?'Tỷ lệ X ở A cao hơn':'Tỷ lệ X ở B cao hơn'),ink,18,660);
  return [panel(278,anim(s),'A có '+phat(a)+' và B có '+phat(b)+' X trên chất khô.','Thanh trên chia tổng X. Hai thanh dưới cùng thước kg, phần đậm là X và toàn bộ khung là chất khô từng kho.'),
    'Hiện A có '+x+' kg X, B còn 26 − '+x+' = '+y+' kg X. Tỷ lệ trên chất khô là '+x+'/20 = '+phat(a)+' ở A và '+y+'/45 ≈ '+phat(b)+' ở B. Toàn kho luôn là 26/65 = 40%.',
    'Muốn biết mốc đổi thứ tự, gọi lượng X ở A là x. Hai tỷ lệ bằng nhau khi x/20 = (26 − x)/45. Suy ra 65x = 520 và <strong>x = 8 kg</strong>. Trên mốc này tỷ lệ ở A cao hơn. Chỉ có tổng 26 kg nên chưa thể xếp hạng.',
    'Thanh kéo dừng ở 20 kg vì lượng X không thể lớn hơn toàn bộ chất khô A. Biết thêm khối lượng nước chưa giải quyết được phần phân bổ X bị mất.']
 },'Nếu tìm lại một dòng ghi B có 40% X trên chất khô thì suy ra A chứa bao nhiêu phần trăm tổng lượng X?',
 'B có 0,40 × 45 = 18 kg X. A có 26 − 18 = 8 kg X nên chiếm 8/26 ≈ 30,8% tổng X. Số 8/20 = 40% lại là tỷ lệ X trong chất khô A. Tử số giống nhau, mẫu số khác nhau.',
 'Vẽ 26 ô cho tổng X và khoanh tám ô. Đưa tám ô ấy vào khung 20 ô của A rồi giải thích hai tỷ lệ vừa thấy.')

lesson('10.2','Đọc lượng bằng diện tích của một hình chữ nhật',
 'Trong một hình hai vùng, chiều ngang là thể tích, chiều cao là nồng độ X. Vùng I rộng 2 L, vùng II rộng 6 L. Nồng độ I gấp ba II. Hãy đoán bên nào có nhiều X hơn, rồi chỉ ra điều còn thiếu để ghi được số gam cụ thể.',
 [book('Các tính chất vật lý · cách đọc biểu diễn')],choice('Phần chú giải về II',['Còn tỷ số, mất thang g/L','II ghi 1 g/L','II ghi 4 g/L']),
 i=>{
  const c=[0,1,4][i],name=v=>c?(v*c)+' g/L':v===1?'c':'3c';
  const zone=(x,n,h,mark,col,bg)=>rect(x,194-44*h,44*n,44*h,bg,1,col,2)+range(n-1,j=>rule(x+44*(j+1),195-44*h,x+44*(j+1),193,col,1.4,'4 3'))+
   range(h-1,j=>rule(x+1,194-44*(j+1),x+44*n-1,194-44*(j+1),col,1.4,'4 3'))+
   txt(x+22*n,179-44*h,mark+' · '+name(h),col,17,640)+txt(x+22*n,222,n+' L',ink,18);
  const s=zone(30,2,3,'I',green,wash)+zone(164,6,1,'II',blue,fog)+
    txt(296,61,'Mỗi ô biểu thị',dim,17)+txt(296,90,c?c+' g X':'1 L × c',ink,19,640)+
    rule(16,194,444,194,dim,1.7)+txt(230,266,c?'Mỗi vùng có '+(6*c)+' g X':'Hai vùng cùng sáu ô',green,19,670);
  return [panel(290,anim(s),'Vùng I hai cột ba hàng. Vùng II sáu cột một hàng. Cả hai cùng sáu ô diện tích.','c là nồng độ dương của II. Bề ngang một ô ứng với 1 L. Độ cao một ô ứng với c.'),
   'Lượng X bằng nồng độ nhân thể tích. Vùng I có 3c × 2 L, vùng II có c × 6 L. Tỷ số lượng bằng 3 × 2/6 = 1, dù tỷ số nồng độ bằng 3. '+(c?'Khi c = '+c+' g/L, mỗi vùng có '+(6*c)+' g X. Mỗi ô lúc này biểu thị '+c+' g.':'Dù chưa có trị số c, ta đã biết mỗi vùng chiếm một nửa tổng X của hai vùng.'),
   'Những nét đứt biểu diễn phép nhân trên giấy. Chúng không phải vách ngăn thật. Đổi thang nồng độ làm đổi số gam trong mỗi ô, trong khi tỷ lệ giữa hai vùng vẫn giữ nguyên.']
 },'Một bảng khác cũng chỉ có hai vùng 2 L và 6 L. Nồng độ vùng I vẫn gấp ba vùng II nhưng tổng X lần này là 18 g. Nồng độ từng vùng bằng bao nhiêu?',
 'Mỗi vùng có 9 g. Vùng I là 9/2 = 4,5 g/L, vùng II là 9/6 = 1,5 g/L. Nếu còn một vùng thứ ba chưa rõ lượng X nằm trong tổng 18 g, kết quả theo gam và g/L sẽ không còn duy nhất.',
 'Lấy sáu ô vuông xếp thành hình 2 × 3, rồi thành hình 6 × 1. Ghi đơn vị cho hai cạnh và cho diện tích.')

lesson('10.3','Mất 40% tổng hoạt tính mà mỗi mg lại gấp ba lần?',
 'Hai dòng giả định A và B của một báo cáo dùng cùng định nghĩa đơn vị hoạt tính U và cùng cách ghi lượng protein. A ghi 500 U trong 50 mg protein tổng. B ghi 300 U trong 10 mg protein tổng. Hãy đọc chậm từng chữ “tổng” trước khi đặt hai số lên cùng một trục.',
 [['https://www.mvls.gla.ac.uk/Teaching/SLS-GMC/enz2.html','University of Glasgow · Đơn vị của hoạt tính riêng'],book('Recovery and Purification · hoạt tính trên protein')],choice('Đại lượng so với A',['Tổng hoạt tính (U)','Tổng protein (mg)','Hoạt tính riêng (U/mg)']),
 i=>{
  const a=[500,50,10][i],b=[300,10,30][i],unit=['U','mg','U/mg'][i],max=Math.max(a,b);
  const row=(n,y,v,c,bg)=>left(21,y,n,ink,19,670)+right(438,y,v+' '+unit,c,18,660)+rect(21,y+11,417,24,bg,4)+rect(21,y+11,417*v/max,24,c,4);
  const s=row('A',28,a,green,wash)+row('B',111,b,blue,fog)+
    chip(30,179,400,48,'B/A  =  '+b+' / '+a+'  =  '+fmt(b/a)+' lần',ink,wheat,19);
  return [panel(247,anim(s),'A có '+a+' '+unit+', B có '+b+' '+unit+'.','Hai thanh trong một hình dùng cùng thang. Khi đổi đại lượng, thang đo cũng thay đổi.'),
   ['Đọc cả dòng. Từ A sang B, tổng hoạt tính còn 300/500 = 0,60 hay <strong>60%</strong>. Phần giảm là 200 U, tương ứng 40% của A. Mẫu số ở đây là tổng U lúc đầu.','B chỉ còn 10/50 = 0,20 lượng protein ở A. Protein tổng giảm mạnh hơn hoạt tính tổng. Chưa biết riêng bao nhiêu mg là phân tử chịu trách nhiệm về hoạt tính.','Chia trong từng dòng trước. A có 500/50 = 10 U/mg, B có 300/10 = 30 U/mg. Sau đó chia hai kết quả, được <strong>30/10 = 3 lần</strong>. Đây là hệ số tăng hoạt tính riêng, không phải 300% thu hồi hoạt tính.'][i],
   'Ba kết quả tự kiểm được lẫn nhau. Vì tổng U = (U/mg) × mg, tỷ số B/A của tổng hoạt tính phải bằng 3 × 0,20 = 0,60. Chỉ từ ba tỷ số này chưa thể khẳng định B có đúng một loại protein.']
 },'Dòng C chỉ cho hoạt tính riêng từ 4 đến 6 U/mg và tổng protein từ 20 đến 30 mg, kể cả hai đầu. Khoảng tổng U nào chắc chắn bao phủ các khả năng?',
 'Hai đại lượng dương nên 4 × 20 = 80 U là cận dưới và 6 × 30 = 180 U là cận trên. Muốn nói hai cận đều đạt được, cần biết hai cặp giá trị ở đầu khoảng có thể đi cùng nhau. Nếu các dòng dữ liệu bị ràng buộc, khoảng thực có thể hẹp hơn.',
 'Viết hai hàng A, B với ba cột U, mg và U/mg. Che ô 10 mg của B và dùng 300 U cùng 30 U/mg để khôi phục. Sau đó chia theo từng cột.')


lesson('11.1','Phần khí không thấy trong khoang nằm ở đâu?',
 'Nhìn lát bánh, ta dễ hình dung một chiếc khung bao lấy các khoang khí. Trong mô hình sổ sách dưới đây, có 100 đơn vị CO₂ được tính ở cùng một thời điểm, trong đó 25 đơn vị đã ra ngoài. Phần còn lại chỉ có thể nằm trong khoang hoặc hòa tan trong phần ẩm. Câu nào còn trả lời được nếu mất số hòa tan?',
 [['https://extension.unl.edu/sites/unl.edu.ianr.extension/files/media/file/Food%20Judging%20Guide.pdf#page=28','Nebraska Extension · Gluten và khả năng giữ khí'],book('Bread · khung và khí')],choice('Dòng ghi về phần hòa tan',['Không có số','10 đơn vị','35 đơn vị']),
 i=>{
  const d=[0,10,35][i],s=trace('M35 161 L35 96 Q12 72 34 49 C61 15 180 14 206 51 Q226 77 205 96 L205 161 Q201 178 185 178 H53 Q35 178 35 161Z',gold,6,'',wheat)+
   join([[65,69,18,15],[112,57,14,10],[159,68,23,18],[92,104,13,16],[139,108,20,11],[60,140,12,9],[108,147,18,9],[170,144,14,15]],([x,y,a,b],j)=>oval(x,y,a,b,paper,rust,1.6,15*(j%3-1)))+
   path([[159,68],[232,44],[254,44]],blue,1.6)+left(264,50,'Khoang khí',blue,18,640)+
   path([[193,128],[234,128],[254,111]],green,2)+left(264,117,'Phần ẩm',green,18,640)+
   left(265,157,'Khung bao quanh',dim,16)+rule(261,151,208,154,dim,1.3)+
   (i?rect(20,205,(75-d)*4.2,26,blue,2)+rect(20+(75-d)*4.2,205,d*4.2,26,green,2):rect(20,205,315,26,fog,2,blue,1.5))+
   rect(335,205,105,26,rust,2)+
   txt(177,263,i?(75-d)+' trong khoang, '+d+' hòa tan':'75 còn lại · chưa rõ từng phần',ink,17)+txt(387,263,'25 ra ngoài',rust,16);
  return [panel(284,anim(s),'Lát cắt minh họa khoang và phần ẩm. '+(i?(75-d)+' đơn vị trong khoang, '+d+' hòa tan.':'Chưa biết phần hòa tan.'),'Trên là sơ đồ cấu trúc. Chỉ thanh dưới biểu diễn số lượng CO₂. Mỗi đơn vị là cùng một lượng chất.'),
   i?'Còn 100 − 25 = 75 đơn vị trong hệ. Trừ '+d+' đã hòa tan, còn <strong>'+(75-d)+'</strong> trong khoang. Hai báo cáo có cùng lượng còn lại vẫn có thể khác lượng ở pha khí.':'Còn 100 − 25 = <strong>75 đơn vị</strong>. Không thể viết tất cả 75 vào ô “trong khoang”. Gọi d là phần hòa tan, lượng trong khoang bằng 75 − d. Chưa biết d thì chỉ có cận từ 0 đến 75 trong mô hình.',
   'Ở bánh mì lúa mì, mạng gluten góp phần giữ khí. Một lát cắt cho thấy hình dạng các khoang nhưng chưa cho biết bao nhiêu CO₂ nằm trong đó. Cũng không thể nhìn một khoang rồi kết luận toàn bộ chất khí trong khoang chính là CO₂.']
 },'Nếu chỉ biết lượng hòa tan từ 10 đến 20 đơn vị, lượng trong khoang có thể nằm ở đâu?',
 'Lượng trong khoang thấp nhất khi lượng hòa tan cao nhất. Hai cận lần lượt là 75 − 20 = 55 và 75 − 10 = 65. Cận trên của phần này đi với cận dưới của phần kia.',
 'Vẽ một thanh dài 100, đặt riêng 25 ở bên phải. Vạch phần còn lại thành hai ô rồi dịch đường ngăn, không thay tổng độ dài.')

lesson('11.2','Cùng khối lượng nước, hai lát bánh có nhất thiết mềm như nhau?',
 'Hai lát giả định đều nặng 50 g, đều có 16 g nước. Phiếu J ghi lực 3 N, phiếu K ghi 5 N để tạo cùng một độ biến dạng, với cùng hình học mẫu, cùng vị trí lấy mẫu tương ứng và cùng cách so. Hãy thử bác bỏ câu “cứ biết tổng nước là biết lực” trước khi giải thích vì sao.',
 [['https://ift.onlinelibrary.wiley.com/doi/full/10.1111/1541-4337.13147','Wheat starch structure–function relationship in breadmaking · tổng quan'],book('Bread · từ cấu trúc đến tính chất')],choice('Thông tin bổ sung',['Còn số theo từng vùng','Che số theo vùng','Lấy mẫu ở vị trí khác nhau']),
 i=>{
  const s=join(['J','K'],(name,j)=>{
   const y=j*133+27,n=14-j*2;
   return left(20,y,name+' · 16 g nước',ink,18,640)+right(440,y,'Lực '+(3+j*2)+' N',ink,18,640)+
    range(16,k=>rect(20+26.3*k,y+15,22,25,i?fog:k<n?wash:wheat,4,i?dim:k<n?green:gold,1.5))+
    (i?txt(230,y+72,'Chưa tách theo vùng',dim,17):left(20,y+72,'Ruột  '+n+' g',green,17,630)+right(440,y+72,'Vỏ  '+(16-n)+' g',rust,17,630))
  })+rule(20,129,440,129,line);
  return [panel(254,anim(s),i?'Hai dòng cùng 16 g nước và lực ghi khác nhau.':'J có 14 g nước ở ruột, 2 g ở vỏ. K có 12 g và 4 g.','Mỗi ô là một gam nước. Vị trí các ô chỉ để cộng số, không mô phỏng kích thước vỏ hay ruột.'),
    i===2?'Giờ bỏ điều kiện lấy cùng vị trí. Nếu một lần đo gần vỏ, lần kia ở giữa ruột, ta đã thay cả đối tượng. Hai số đọc vẫn khác nhưng không còn là phép so độ cứng của hai vùng tương ứng.':'Hai lát đều có 16/50 = 32% nước theo khối lượng, nhưng K cần lực lớn hơn J tới 2 N. Chỉ một cặp này đã bác bỏ quy tắc “cùng tổng nước thì cùng lực” trong phạm vi mô hình. '+(i?'Không biết nước phân bố ra sao.':'Tổng 16 vẫn giữ được khi phần ruột giảm 2 và phần vỏ tăng 2. Đây là so sánh hai lát, chưa phải dấu vết di chuyển của chính 2 g nước.'),
    'Các chuỗi tinh bột trong ruột bánh có thể sắp xếp lại theo thời gian. Hiện tượng thoái hóa tinh bột và sự phân bố lại nước đều liên quan đến thay đổi cấu trúc. Hai con số về lực chưa tách riêng được mức đóng góp của mỗi yếu tố.']
 },'K có lực lớn hơn J bao nhiêu phần trăm? Nếu lấy K làm mốc thì J thấp hơn bao nhiêu phần trăm?',
 'Tăng từ 3 lên 5 là 2/3 ≈ 66,7%. Giảm từ 5 về 3 là 2/5 = 40%. Cả hai đều là chênh 2 N, nhưng câu hỏi theo phần trăm đã đổi mẫu số.',
 'Nối từng cặp gồm tổng nước và lực. Vẽ tiếp hai nhánh từ 16 g về ruột và vỏ, rồi đánh dấu kết luận nào vẫn đúng khi xóa nhánh.')

lesson('11.3','Đổi đúng một ô mà hai lỗ thành một?',
 'Giả sử ảnh ruột bánh đã được chia thành 24 ô có diện tích bằng nhau. Theo quy ước của ảnh này, điểm sáng từ 50 trở xuống được tô là lỗ. Các ô tô chỉ nối nhau nếu chung cạnh. Ô C4 nằm giữa hai vùng. Thử đọc khi số ở C4 thay đổi.',
 [book('Bread · diện tích lỗ và kích thước khoang')],choice('Điểm sáng ô C4',['60','50','49']),
 i=>{
  const v=[60,50,49][i],cells=[[85,81,77,89,74,90],[76,32,71,80,85,71],[88,26,31,v,42,74],[83,75,68,70,40,76]];
  const grid=range(6,j=>txt(124+48*j,25,j+1,dim,17,630))+join(cells,(row,k)=>txt(67,67+43*k,'ABCD'[k],dim,17,650)+
   join(row,(val,j)=>{
    const x=100+j*48,y=39+k*43,selected=k===2&&j===3,on=val<=50;
    return rect(x,y,48,43,on?wash:paper,0,on?green:line,1.5)+txt(x+24,y+28,val,on?green:dim,18,on?680:480)+
     (selected?rect(x+3,y+3,42,37,'none',3,rust,2.6):'')
   }));
  return [panel(283,grid+anim(chip(30,230,188,38,(i?'1 vùng · 6 ô':'2 vùng · 5 ô'),green,wash,17)+chip(240,230,188,38,'Lỗ · '+phat((i?6:5)/24),blue,fog,17)),'Ô C4 ghi '+v+'. '+(i?'Một vùng gồm sáu ô.':'Hai vùng gồm ba và hai ô.'),'Ô có viền riêng là C4. Các số in đậm là những ô được tính vào diện tích lỗ.'),
   i?'C4 bằng '+v+(v===50?', vừa đúng ngưỡng nên được tính.':', thấp hơn ngưỡng nên được tính.')+' Ô mới nối C3 với C5. Hai vùng nhập thành một, diện tích tăng lên 6/24 = 25%. Diện tích trung bình mỗi vùng hiện là 6 ô.':'Các ô B2, C2, C3 tạo một vùng. C5, D5 tạo vùng thứ hai. C4 có 60 điểm nên bị loại. Tổng diện tích lỗ là 5/24 ≈ 20,8% diện tích ảnh. Bình quân mỗi vùng có 5/2 = 2,5 ô.',
   'Đổi cách phân loại một ô có thể làm số vùng giảm trong khi diện tích tăng. Số vùng trên một mặt cắt còn phụ thuộc cách cắt. Chưa có căn cứ để đếm số khoang riêng trong toàn ổ từ một hình hai chiều.']
 },'Đặt C4 bằng 50 rồi đổi quy tắc thành “nhỏ hơn 50”. Số vùng và tỷ lệ diện tích trở về giá trị nào?',
 'Chỉ C4 bằng 50. Khi bỏ dấu bằng, ô nối này mất đi. Hai vùng lại rời nhau và diện tích lỗ là 5/24. Cùng một ảnh có thể cho kết quả khác khi đổi quy tắc đọc biên.',
 'Bắt đầu với C4 bằng 50. Tô các ô có giá trị không quá 50. Từ B2, lần theo các cạnh chung để tới D5. Nếu tẩy phần tô ở C4 thì đường đi còn liền không?')


lesson('12.1','Bốn hình to bằng nhau, bốn cách đọc chú thích',
 'Trong một trang về bia, họa sĩ dành bốn ô bằng nhau cho hạt mạch nha, cụm hoa bia, một tế bào nấm men và một phân tử nước. Mỗi ô được phóng theo cách riêng. Trước khi đọc vai trò trong đồ uống, hãy gọi tên cấp độ mà mỗi hình mô tả.',
 [['https://pmc.ncbi.nlm.nih.gov/articles/PMC6515478/','Beer Molecules and Its Sensory and Biological Properties · tổng quan'],['https://extensionpubs.unl.edu/publication/ec3050/cultivating-hops-for-cone-production-in-nebraska','Nebraska Extension · cụm hoa bia'],['https://futureproof.fiu.edu/glossary/malt/','FIU · Malt'],book('Beer · các nhóm thành phần')],choice('Điểm nhìn',['A · Hạt','B · Cụm hoa','C · Tế bào','D · Phân tử']),
 i=>{
  const kernel=trace('M-51 26 Q-45 -21 28 -29 Q48 -34 53 -26 C62 -5 22 27 -21 31 Z',rust,2,'',wheat)+trace('M-45 24 Q-20 6 47 -23',gold,3)+trace('M-43 3 Q-12 -24 30 -27',rust,1.3);
  const cone=rule(0,-42,0,43,green,2.2)+range(4,k=>join([-1,1],u=>oval(u*(11+k),28-16*k,23-k,10,wash,green,1.6,u*(26+6*k))))+oval(0,-26,9,16,wash,green);
  const cell=oval(0,0,46,33,wash,green,3,-18)+oval(0,0,41,28,paper,green,1,-18)+oval(-12,7,17,12,fog,blue,1.7,-30)+dot(18,-7,7,wheat,rust,1.6);
  const mol=join([-1,1],k=>rule(0,-15,39*k,15,ink,3)+dot(39*k,15,16,fog,blue)+txt(39*k,21,'H',blue,16))+dot(0,-15,24,tint,rust,1.7)+txt(0,-8,'O',rust,20,680);
  const pic=join([kernel,cone,cell,mol],(s,j)=>{
   const x=j%2*225+117,y=12+149*Math.floor(j/2);
   return rect(x-104,y,208,137,i===j?wash:paper,9,i===j?green:line,i===j?2.5:1.3)+
    g(x,y+56,s)+txt(x,y+120,['A · Hạt mạch nha','B · Cụm hoa bia','C · Nấm men','D · Nước'][j],i===j?green:ink,17,640)
  });
  return [panel(311,pic,'A hạt mạch nha, B cụm hoa bia, C tế bào nấm men, D mô hình phân tử nước.','Bốn biểu tượng tự vẽ, không cùng thước đo. Khung đậm đánh dấu hình đang xét.'),
   ['A đại diện cho hạt đã nảy mầm rồi được làm khô, một vật liệu có nhiều thành phần. Từ “malt” chỉ cả vật liệu này. Gọi một phân tử đường là một hạt malt làm lẫn vật liệu với cấu tử.','B là hình cụm hoa bia với nhiều lá bắc xếp lên nhau. Các chất trong hoa bia có thể góp phần vào vị đắng và mùi. Không thể đồng nhất cả cụm với một phân tử tạo mùi hay suy cường độ đắng từ số lá vẽ.','C chỉ đại diện cho một tế bào. Các đường viền và vùng bên trong nhắc rằng có một cấu trúc tế bào. Hình không xác nhận số tế bào, trạng thái sống hay mức đóng góp vào một mẫu đồ uống cụ thể.','D là mô hình H₂O với hai H và một O. Hình vẽ chưa biểu diễn các ion hòa tan. Nước ở cấp nguyên liệu có thể mang thành phần khoáng, điều không thể suy ra bằng cách đếm ba nguyên tử này.'][i],
   'Nhìn lại cả trang, một tên nguyên liệu có thể được minh họa bằng một hạt, một cấu trúc thực vật hoặc đơn vị rất nhỏ cấu tạo nên nó. Kích thước khung do người dàn trang quyết định.']
 },'Nếu bản thuyết minh ghi “ô D chỉ có H và O, vì thế mẫu nước chắc chắn không có khoáng”, thiếu căn cứ nào?',
 'Ô D chọn một phân tử làm đại diện. Muốn phát biểu về khoáng trong cả mẫu cần thông tin thành phần của mẫu, chẳng hạn số liệu về các ion, kèm đơn vị và giới hạn báo cáo.',
 'Phác bốn ô. Dưới mỗi ô ghi một điều hình cho biết và một điều hình không đủ sức chứng minh.')

lesson('12.2','Hai nhãn đều ghi 8 g đường, vì sao cột đường trên lít lại khác?',
 'Phiếu A ghi 250 mL, phiếu D ghi 500 mL. Mỗi phiếu ghi 8 g đường cho toàn thể tích và 40 g chất chiết trên mỗi lít. Trong ví dụ này, chất chiết gồm đường và các chất khác. Cả hai phiếu còn ghi 4% thể tích ethanol, cùng quy ước về nhiệt độ. Hãy tìm ba mẫu số đang ẩn sau các con số.',
 [book('Beer · đọc nhãn thể tích và chất chiết')],choice('Cùng quy về',['Một chai ghi trên phiếu','Một lít đồ uống','100 mL đồ uống']),
 i=>{
  const vol=[[250,500],[1000,1000],[100,100]][i];
  const s=join(['A','D'],(name,j)=>{
   const y=57+121*j,x=20,V=vol[j],E=V*.04,S=V*(j ? .016 : .032),scale=[18,9,90][i];
   return left(20,y-25,name+'  ·  '+V+' mL',ink,18,640)+right(440,y-25,fmt(E)+' g chất chiết',ink,17,620)+
    rect(x,y,E*scale,23,wheat,2,gold,1.7)+rect(x,y,S*scale,23,blue,1)+
    left(20,y+51,fmt(S)+' g đường',blue,17,640)+right(440,y+51,fmt(E-S)+' g phần khác',rust,17,640)
  });
  return [panel(251,anim(s),'Đường trong A và D tương ứng '+fmt(vol[0]*.032)+' g, '+fmt(vol[1]*.016)+' g trên thể tích đang đọc.','Cả thanh biểu thị tổng chất chiết, phần đậm là đường. So A và D trong cùng một hình.'),
    ['Nhân 40 g/L lần lượt với 0,25 và 0,50 L, được 10 g và 20 g chất chiết. Đường cùng 8 g nhưng lần lượt chiếm 8/10 = 80% và 8/20 = 40% chất chiết.','Với A, 8/0,25 = 32 g đường/L. Với D, 8/0,50 = 16 g đường/L. D chỉ đậm đặc bằng một nửa xét riêng về đường. Tổng chất chiết trên mỗi lít lại như nhau.','Chia các số g/L cho 10. Ta có 3,2 và 1,6 g đường trong mỗi 100 mL. Trong cả hai trường hợp, 4 g chất chiết đã tính cả phần đường. Không cộng thêm 3,2 hay 1,6 vào 4.'][i],
    'Dòng 4% thể tích là 4 mL ethanol tương đương trên 100 mL đồ uống theo điều kiện quy chiếu. Cũng trên 100 mL ấy, 40 g chất chiết trên lít tương ứng 4 g chất chiết. Hai con số 4 có đơn vị khác nhau. Chỉ dùng phép quy đổi này để đọc nhãn.']
 },'Xóa thể tích của D. Nếu còn 8 g đường cho cả chai và 40 g chất chiết/L, có thể đặt cận dưới nào cho thể tích?',
 'Vì đường nằm trong phần chất chiết, cả chai phải có ít nhất 8 g chất chiết. Thể tích vì thế ít nhất bằng 8/40 = 0,2 L. Nếu chắc chắn có chất chiết khác đường với lượng dương, thể tích phải lớn hơn 0,2 L. Chưa có căn cứ để chốt đúng 0,5 L.',
 'Tô phần đường bên trong thanh chất chiết. Viết bên dưới một vạch riêng cho mL ethanol và giải thích tại sao không cộng ba số vừa ghi.')

lesson('12.3','Mỗi nhóm một phiếu hay mỗi người một phiếu?',
 'Bảng điểm giả định từ 1 đến 9 cho hai mẫu X và Y. Cùng 80 người ở nhóm A cho điểm thích trung bình X là 5, Y là 7. Cùng 120 người ở nhóm B cho X là 8, Y là 6. Mỗi người đánh giá cả hai mẫu đúng một lần, không có phiếu trống và hai nhóm không trùng người.',
 [['https://www.mdpi.com/2304-8158/11/14/2037','Foods · đọc dữ liệu cảm quan'],book('Beer · cường độ và ưa thích')],choice('Cách tổng hợp',['Mỗi người một trọng số như nhau','Mỗi nhóm chiếm một nửa','Giả định nhóm A chiếm 60%']),
 i=>{
  const p=[.4,.5,.6][i],X=p*5+(1-p)*8,Y=p*7+(1-p)*6;
  const row=(j,vals,v,c)=>{
   const y=67+j*91,z=u=>70+46*(u-1),a=z(vals[0]),b=z(vals[1]);
   return left(22,y+7,j?'Y':'X',c,19,670)+rule(70,y,438,y,line,2)+
    rule(Math.min(a,b),y,Math.max(a,b),y,c,3)+point(a,y,6,c)+rect(b-5,y-5,10,10,paper,0,c,2)+
    dot(z(v),y,6,c,paper,1.4)+txt(z(v),y-19,fmt(v,1),c,18,650)
  };
  const s=row(0,[5,8],X,green)+row(1,[7,6],Y,blue)+range(9,j=>txt(70+46*j,206,j+1,dim,16))+
   txt(230,254,'Trọng số A '+phat(p)+'   ·   B '+phat(1-p),ink,18,640);
  return [panel(279,anim(s),'Điểm X là '+fmt(X,1)+', Y là '+fmt(Y,1)+'.','Vòng rỗng chỉ A, ô vuông chỉ B. Chấm đặc là trung bình theo trọng số.'),
   ['Trong 200 người, A chiếm 40%, B chiếm 60%. X được (80 × 5 + 120 × 8)/200 = 6,8. Y được (80 × 7 + 120 × 6)/200 = 6,4. Theo cách gộp này, X cao hơn 0,4 điểm.','Nếu hai nhóm được coi trọng ngang nhau, X được (5 + 8)/2 = 6,5 và Y được (7 + 6)/2 = 6,5. Đây là trung bình hai nhóm, khác tỷ trọng thực 80/200 và 120/200.','Giả định một tập khác có 60% thuộc A và vẫn giữ điểm trong từng nhóm. X được 0,6 × 5 + 0,4 × 8 = 6,2. Y được 0,6 × 7 + 0,4 × 6 = 6,6. Mẫu đứng đầu đã đổi chỉ vì tỷ trọng người đánh giá đổi.'][i],
   'Các điểm này mô tả mức thích trên một thang quy ước. Không có cột cường độ đắng, màu hay độ bền bọt nên không thể dùng thứ hạng để nói mẫu nào đắng hơn. Trung bình cũng không cho biết từng người đã chọn gì.']
 },'Một nhóm 200 người khác vẫn có điểm trung bình của X ở A và B lần lượt là 5 và 8. Nếu tính mỗi người một phiếu được đúng 7,1 thì bao nhiêu người thuộc A?',
 'Gọi tỷ trọng A là p. Có 5p + 8(1 − p) = 7,1, nên 3p = 0,9 và p = 0,30. Có 60 người thuộc A. Nếu 7,1 chỉ là số đã làm tròn, số người có thể không duy nhất.',
 'Đặt hai đầu của đoạn X ở 5 và 8. Dịch chấm gộp về phía nhóm được tăng trọng số. Làm lại với Y và tìm lúc hai chấm đứng thẳng hàng.')


})();

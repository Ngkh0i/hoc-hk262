/* SP1007 · Hồ sơ giả định dùng để học cách đọc từng điều khoản.
   Mốc đối chiếu 26/12/2026. Mỗi tình huống tương lai ghi riêng ngày áp dụng. */
(()=>{
 'use strict';
 const {add,art,fig,p,ref,txt,left,right,rect,tip,trace,dot,rule,fmt,ink,dim,green,wash,paper,blue,fog,rust,tint,gold,wheat,line}=NOI_BAI;
 const ngay='Đối chiếu đến 26/12/2026.';
 const vanBan=(key,muc,page)=>{const [base,title]=docs[key];return [base+(page?'#page='+page:''),title+(muc?', '+muc:'')]};
 const canCu=(...links)=>[...links,ngay];
 const thu=(question,answer)=>'<details class="nb-check"><summary>'+question+'</summary>'+p(answer)+'</details>';
 const chon=(label,...choices)=>({label,choices,value:0});
 const bang=(caption,header,rows,focus=-1)=>{
  const head=header.map(h=>'<th scope="col">'+h+'</th>').join('');
  const body=rows.map(([k,...cells],i)=>'<tr'+(i===focus?' class="sp1007-dang-xet"':'')+'><th scope="row">'+k+'</th>'+cells.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('');
  return '<table class="sp1007-bang"><caption>'+caption+'</caption><thead><tr>'+head+'</tr></thead><tbody>'+body+'</tbody></table>';
 };
 const hinh=(h,drawing,desc,caption,w=510)=>fig(art(h,drawing,desc,w),caption);
 const mau=[green,blue,rust,dim],nen=[wash,fog,tint,paper];
 const o=(x,y,w,h,s,j=0,n=21)=>rect(x,y,w,h,nen[j],6,mau[j],1.7)+txt(x+w/2,y+h/2+n*.33,s,mau[j],n,640);
 const cap=(x,y,w,a,b,j=0)=>rect(x,y,w,83,nen[j],6,mau[j],1.7)+txt(x+w/2,y+32,a,mau[j],20,640)+txt(x+w/2,y+63,b,ink,20);
 const day=(x,y,w,h,parts,total,colors=[0,1,2,3])=>{
  let cursor=x;
  return parts.map(([k,s],i)=>{
   const span=w*k/total,pos=cursor;cursor+=span;
   if(k===0)return '';
   const j=colors[i%colors.length];
   return rect(pos,y,span,h,nen[j],2,mau[j],1.7)+(s?txt(pos+span/2,y+h/2+7,s,mau[j],20,660):'');
  }).join('');
 };
 const hs=(muc,tr)=>vanBan('hs',muc,tr);
 const ds=(muc,tr)=>vanBan('ds',muc,tr);
 const ld=(muc,tr)=>vanBan('ld',muc,tr);
 const hp=(muc,tr)=>vanBan('hp',muc,tr);


 const docs={
  "hp": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/52-vbhn-vpqh.pdf",
    "Hiến pháp, bản hợp nhất 52/VBHN-VPQH (2025)"
  ],
  "dia": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/198-vbhn-vpqh.signed.pdf",
    "Luật 72/2025/QH15, bản hợp nhất 198/2026"
  ],
  "cs": [
    "https://openstax.org/books/introduction-political-science/pages/3-2-the-laws-of-nature-and-the-social-contract",
    "OpenStax, Introduction to Political Science"
  ],
  "huit": [
    "https://law.huit.edu.vn/app_web/Images/Documents/N00CT/chuong-1-phap-luat-dai-cuong.pdf",
    "ĐH Công Thương TP.HCM, Pháp luật đại cương, chương 1"
  ],
  "ld": [
    "https://congbaocdn.chinhphu.vn/180507251028987904/2026/3/5/468971-1772684381_v1_1772690833_signed.pdf",
    "Bộ luật Lao động, bản hợp nhất 18/VBHN-VPQH (2026)"
  ],
  "hs": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/9/135-vbhn-vpqh.pdf",
    "Bộ luật Hình sự, bản hợp nhất 135/VBHN-VPQH (2025)"
  ],
  "hs27": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luat36.signed.pdf",
    "Bộ luật Hình sự 36/2026/QH16"
  ],
  "tt27": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luat50boluattotunghinhsu.signed.pdf",
    "Bộ luật Tố tụng hình sự 50/2026/QH16"
  ],
  "tt": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/172-vbhn-vpqh.signed.pdf",
    "Bộ luật Tố tụng hình sự, bản hợp nhất 172/2026"
  ],
  "nd": [
    "https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2020/12/32732/33806-1-20201203-1204145-2020-nd-cp.pdf",
    "Nghị định 145/2020/NĐ-CP"
  ],
  "ld27": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luatso52suadoibosungmotsodieucuablld_luat.signed.pdf",
    "Luật 52/2026/QH16 sửa Bộ luật Lao động"
  ],
  "bh": [
    "https://xaydungchinhsach.chinhphu.vn/toan-van-luat-so-41-2024-qh15-bao-hiem-xa-hoi-119240723163650489.htm",
    "Luật Bảo hiểm xã hội 41/2024/QH15"
  ],
  "ttds": [
    "https://congbaocdn.chinhphu.vn/180507251028987904/2026/3/6/468974-1772785749_v1_1772786053_signed.pdf",
    "Bộ luật Tố tụng dân sự, bản hợp nhất 21/VBHN-VPQH (2026)"
  ],
  "nq": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/nq54thihanhblhs.signed.pdf",
    "Nghị quyết 54/2026/QH16"
  ],
  "nqtt": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/nghiquyet60vethihanhbltths.signed.pdf",
    "Nghị quyết 60/2026/QH16"
  ],
  "vbp27": [
    "https://xaydungchinhsach.chinhphu.vn/toan-van-luat-van-ban-quy-pham-phap-luat-so-32-2026-qh16-119261204111603001.htm",
    "Luật Văn bản quy phạm pháp luật 32/2026/QH16"
  ],
  "ds": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2016/01/91.signed.pdf",
    "Bộ luật Dân sự 91/2015/QH13, phần 1"
  ],
  "ds2": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2016/01/91_.pdf",
    "Bộ luật Dân sự 91/2015/QH13, phần 2"
  ],
  "vphc28": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luat40xulyviphamhanhchinhqh16.signed.pdf",
    "Luật Xử lý vi phạm hành chính 40/2026/QH16"
  ],
  "vb64": [
    "https://xaydungchinhsach.chinhphu.vn/toan-van-luat-so-64-2025-qh15-ban-hanh-van-ban-quy-pham-phap-luat-119250311155839688.htm",
    "Luật 64/2025/QH15"
  ],
  "vb87": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/87-2025-qh15.pdf",
    "Luật 87/2025/QH15 sửa Luật 64/2025/QH15"
  ],
  "nq28": [
    "https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-28-2026-qh16-ve-phat-trien-van-hoa-viet-nam-119260508142130402.htm",
    "Nghị quyết 28/2026/QH16"
  ],
  "bh27": [
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luat53sdbsluatbaohiemxahoi_0001.signed.pdf",
    "Luật 53/2026/QH16 sửa Luật Bảo hiểm xã hội"
  ],
  "lenh": [
    "https://congbao.chinhphu.vn/van-ban/lenh-so-56-2026-l-ctn-472198/71992.htm",
    "Lệnh 56/2026/L-CTN của Chủ tịch nước"
  ]
};
 // 1. Từ dấu vết lịch sử đến đúng chủ thể của một quyết định.
 add('SP1007','1.1','Một khu lò gốm cho biết gì về nguồn gốc nhà nước?',
  p('Tại một di chỉ giả định, nhóm nghiên cứu xác định có người chuyên làm gốm để đổi lấy lương thực. Bạn An kết luận ở đó đã có nhà nước. Hãy thử tìm đoạn còn thiếu giữa phát hiện của nhóm và kết luận của An.'),
  v=>bang('Đọc theo mô hình duy vật lịch sử trong bài',['Hồ sơ','Điều có thể rút ra'],[
   ['Nghề gốm tách riêng','Đã có sự phân công lao động. Riêng dấu vết này chưa cho biết ai kiểm soát sản phẩm.'],
   ['Có thêm sổ kho riêng','Một số gia đình kiểm soát phần dư và truyền lại cho con. Cần xét quan hệ lợi ích giữa các nhóm.'],
   ['Có thêm bộ máy riêng','Hồ sơ mô tả xung đột giai cấp không thể điều hòa và một lực lượng công cộng chuyên trách tách khỏi dân cư.']
  ].slice(0,v+1),v),
  v=>p(['An đã đi thẳng từ <strong>nghề chuyên môn</strong> đến bộ máy quyền lực. Di chỉ còn thiếu bằng chứng về sở hữu, phân hóa và tổ chức quyền lực.','Đã có căn cứ bàn về <strong>sở hữu riêng</strong> và sự phân hóa. Chưa có dữ kiện về mức độ đối kháng hoặc một bộ máy công cộng tách khỏi cộng đồng.','Nhóm có thể nối biến đổi sản xuất với phân hóa, đối kháng và sự xuất hiện <strong>quyền lực công cộng đặc biệt</strong> trong mô hình đang học. Muốn khẳng định lịch sử của một địa điểm thật còn phải kiểm chứng các tư liệu.'][v])+
   thu('Nếu một tác giả chỉ lập luận rằng mọi người chấp nhận một quyền lực chung để được an toàn, có cần tìm chữ ký của họ ở di chỉ không?', 'Đây là cách lý giải theo khế ước xã hội. Có thể dùng sự thỏa thuận giả định để bàn về tính chính đáng của quyền lực. Lập luận ấy tự nó chưa xác nhận một hợp đồng lịch sử.'),
  [vanBan('huit','tr. 27–29, 35',27),vanBan('cs','mục 3.2 về khế ước xã hội'),'Ph. Ăngghen, Nguồn gốc của gia đình, của chế độ tư hữu và của nhà nước, chương IX. Di chỉ là tình huống giả định.'],
  chon('Tư liệu đã có','Chỉ biết nghề gốm','Thêm sổ kho','Thêm cả hồ sơ về bộ máy'));

 add('SP1007','1.2','Từ ai được thu tiền đến ai được hưởng lợi',
  p('Một bản tin giả định ghi hai việc. Cơ quan có thẩm quyền thu một khoản thuế theo luật. Ngân sách dành một phần để mở thư viện công. Hai câu này có đang nói về cùng một đặc điểm của nhà nước không?'),
  ()=>hinh(217,
   cap(12,14,232,'Thu thuế theo luật','Căn cứ quyền thu',0)+cap(266,14,232,'Mở thư viện công','Nhu cầu được đáp ứng',1)+
   tip(128,101,128,139,green,2.4,9)+tip(382,101,382,139,blue,2.4,9)+
   o(12,145,232,54,'Đặc trưng',0,22)+o(266,145,232,54,'Mặt xã hội',1,22),
   'Câu về quyền thu giúp nhận diện một đặc trưng. Câu về nhu cầu chung giúp nhận diện mặt xã hội.',
   'Mỗi mũi tên nối dữ kiện với câu hỏi mà nó trả lời. Hình không cho biết khoản thu nào được dành riêng cho thư viện.'),
  ()=>p('Điều 47 Hiến pháp đặt nghĩa vụ nộp thuế trên căn cứ luật định. Dùng chi tiết này khi hỏi vì sao có quyền thu. Dùng việc đáp ứng nhu cầu đọc sách khi hỏi về <strong>mặt xã hội</strong> của hoạt động nhà nước.')+
   thu('Một hội tự nguyện cũng mở thư viện. Từ đó có suy ra hội có quyền đặt ra thuế không?', 'Chưa đủ. Cùng phục vụ người đọc chỉ cho thấy cùng làm một việc có ích. Muốn xác định quyền thu, phải chỉ ra căn cứ pháp luật và thẩm quyền của chủ thể thu.'),
  canCu(hp('Điều 47',10),'Bài giảng lớp, chương I, mục bản chất và đặc trưng của nhà nước.'));

 add('SP1007','1.3','Đón đoàn nước ngoài có đủ để xếp một việc vào đối ngoại?',
  p('Ở nước M giả định, nhà vua kế vị theo huyết thống và chỉ thực hiện các quyền được hiến pháp giao. Cùng ngày, một đoàn khách nước ngoài dự hai cuộc họp. Thử bỏ dòng ghi quốc tịch khách mời rồi phân loại từng việc.'),
  ()=>bang('Ba dòng trong một bản tin',['Dòng tin','Câu hỏi đúng','Kết luận'],[
   ['Ngôi vua có giới hạn','Người đứng đầu hình thành thế nào, quyền đến đâu?','Về chính thể, dữ kiện phù hợp quân chủ có giới hạn.'],
   ['Họp phân bổ kinh phí trường học trong M','Việc trực tiếp cần giải quyết nằm ở đâu?','Chức năng đối nội. Khách nước ngoài đến dự cũng không làm đổi nội dung.'],
   ['Hai nước đàm phán công nhận văn bằng của nhau','Quan hệ giữa những chủ thể nào được điều chỉnh?','Chức năng đối ngoại. Mục tiêu giáo dục vẫn có thể phục vụ người dân trong nước.']
  ]),
  ()=>p('Tách câu hỏi về <strong>tổ chức quyền lực</strong> khỏi câu hỏi về <strong>hoạt động</strong>. Với hoạt động, tìm quan hệ đang được giải quyết. Địa điểm họp và khách mời chỉ là bối cảnh.')+
   thu('Có vua kế vị thì đã đủ kết luận M là nhà nước đơn nhất chưa?', 'Chưa. Muốn phân biệt đơn nhất và liên bang, phải có thêm dữ kiện về cấu trúc lãnh thổ và địa vị của các đơn vị cấu thành. Cách lựa chọn nguyên thủ không trả lời câu đó.'),
  [vanBan('huit','tr. 41–43 về hình thức nhà nước',41),'Bài giảng lớp, chương I, mục 2.2 và 3.1. Nước M là mô hình giả định.']);

 add('SP1007','1.4','Đại xá và đặc xá giao cho ai quyết định?',
  p('Một bản tin ghi Chủ tịch nước công bố quyết định đại xá. Người đọc suy ra Chủ tịch nước đã tự quyết định đại xá. Hãy khoanh riêng hai động từ <strong>quyết định</strong> và <strong>công bố</strong> rồi đối chiếu hai dòng của Hiến pháp.'),
  v=>hinh(252,
   left(15,31,'Đại xá',green,23,650)+
   cap(14,48,201,'Quốc hội','Quyết định',0)+tip(219,89,273,89,green,2.4,9)+
   cap(279,48,217,'Chủ tịch nước','Công bố quyết định',1)+
   left(15,172,'Đặc xá',rust,23,650)+
   o(14,187,482,50,'Chủ tịch nước quyết định',2,22)+
   (v===2?rule(28,243,478,243,rust,3):rule(v===0?29:292,137,v===0?201:482,137,v===0?green:blue,3)),
   'Quốc hội quyết định đại xá. Chủ tịch nước căn cứ nghị quyết của Quốc hội để công bố quyết định đại xá. Chủ tịch nước quyết định đặc xá.',
   'Dòng trên có hai thẩm quyền. Đường gạch dưới đánh dấu việc đang hỏi. Dòng dưới là trường hợp đặc xá.'),
  v=>p(['Khoản 11 Điều 70 giao <strong>Quốc hội quyết định đại xá</strong>. Điều này trả lời ai quyết định, dù tên người công bố có thể xuất hiện trước trong bản tin.','Khoản 3 Điều 88 giao <strong>Chủ tịch nước công bố quyết định đại xá</strong> căn cứ vào nghị quyết của Quốc hội. Tìm thêm khoản 11 Điều 70 nếu cần xác định chủ thể đã quyết định.','Khoản 3 Điều 88 giao <strong>Chủ tịch nước quyết định đặc xá</strong>. Cụm căn cứ vào nghị quyết của Quốc hội trong cùng khoản đi với việc công bố quyết định đại xá.'][v])+
   p('Đọc cả khoản 3 Điều 88. Chủ tịch nước căn cứ nghị quyết của Quốc hội để công bố quyết định đại xá và có thẩm quyền quyết định đặc xá. Bản tin ban đầu đã bị hiểu rộng hơn điều nó nói.')+
   thu('Nếu mảnh giấy chỉ còn “Chủ tịch nước” và chữ “xá”, có thể phục hồi chắc chắn dòng nào trong hai dòng không?', 'Chưa thể. Chủ tịch nước xuất hiện trong cả hai trường hợp. Cần tìm lại động từ và cụm đại xá hoặc đặc xá. Nếu có cả cụm căn cứ nghị quyết của Quốc hội để công bố, dấu hiệu ấy dẫn về đại xá.'),
  canCu(hp('khoản 11 Điều 70, tr. 16',16),hp('khoản 3 Điều 88, tr. 22',22)),
  chon('Đối chiếu việc nào','Quyết định đại xá','Công bố quyết định đại xá','Quyết định đặc xá'));

 add('SP1007','1.5','Thiếu một người ở mốc 1.000 có làm đổi cách đọc?',
  p('Đặc khu K thuộc cấp xã. Hai cột của hồ sơ ghi số người thường trú và số khách tạm trú. Điểm cần so với ngưỡng tại khoản 1 Điều 28 Luật Tổ chức chính quyền địa phương là <strong>dân số thường trú</strong>.'),
  v=>{
   const n=[999,1000,null][v];
   return bang('Hồ sơ đặc khu K',['Số liệu','Số người','Cách dùng'],[
    ['Thường trú',n===null?'Chưa tách':fmt(n,0),'So với 1.000 theo điều kiện “dưới”.'],
    ['Tạm trú',n===null?'Chưa tách':'86','Không cộng vào số thường trú.'],
    ['Cộng hai cột',n===null?'1.085':fmt(n+86,0),'Tổng này không thay cho số thường trú.']
   ],0);
  },
  v=>p(['999 nhỏ hơn 1.000. K thuộc trường hợp không tổ chức cấp chính quyền địa phương tại đặc khu. <strong>Ủy ban nhân dân cấp tỉnh</strong> quyết định thành lập Ủy ban nhân dân đặc khu để thực hiện vai trò của chính quyền địa phương ở đây.','Đúng 1.000 chưa thỏa điều kiện dưới 1.000. Không thể dùng khoản 1 Điều 28 để kết luận K thuộc trường hợp đặc thù này. Phân loại K là đơn vị hành chính cấp xã vẫn giữ nguyên.','Tổng 1.085 có thể gồm 999 thường trú và 86 tạm trú. Cũng có thể gồm 1.000 thường trú và 85 tạm trú. Hai cách đều khớp tổng nhưng đi đến hai kết luận khác nhau. Phải xin số thường trú riêng.'][v])+
   thu('Có thể dùng ngưỡng này cho một phường cũng có 999 người thường trú không?', 'Không. Điều kiện về loại đơn vị đứng trước phép so dân số. Điều 28 đang xét đặc khu. Cùng thuộc cấp xã không đủ để suy rộng sang phường.'),
  canCu(vanBan('dia','Điều 1, khoản 1 Điều 28',28),'Điều 28 được đối chiếu với Luật 72/2025/QH15 có hiệu lực từ 16/06/2025.'),
  chon('Dữ kiện còn đọc được','999 người thường trú','1.000 người thường trú','Chỉ có tổng hai cột'));


 // 2. Đọc câu chữ, nhận đúng loại văn bản và tìm thời điểm chuyển tiếp.
 add('SP1007','2.1','Nếu cả lớp đều làm theo, tờ giấy có trở thành luật?',
  p('Trong một nhóm học, 40 người đều ký tên dưới lời hứa để điện thoại ở chế độ im lặng. Bên cạnh là bản dự thảo của một cơ quan nhà nước đang xin góp ý. Cả hai đều có câu chữ rõ ràng. Vậy căn cứ nào còn thiếu?'),
  ()=>bang('Ba dấu hiệu dễ gây nhầm',['Dấu hiệu','Giúp biết điều gì?','Còn cần tìm gì?'],[
   ['40 chữ ký','Các thành viên thể hiện sự đồng thuận.','Căn cứ ban hành quy tắc bắt buộc chung đối với các chủ thể thuộc phạm vi điều chỉnh.'],
   ['Có số điều','Người soạn đã sắp xếp nội dung thành điều khoản.','Văn bản chính thức đã ban hành theo thẩm quyền, hình thức, trình tự và thủ tục nào?'],
   ['Nhiều người tự giác làm theo','Quy tắc được chấp nhận trên thực tế.','Quy tắc có được Nhà nước bảo đảm thực hiện với tư cách quy phạm pháp luật không?']
  ]),
  ()=>p('Tỷ lệ đồng ý 40/40 chỉ mô tả nhóm học. Dự thảo còn ở giai đoạn góp ý. Cả hai dữ kiện đều chưa đủ để nhận diện văn bản quy phạm pháp luật. Khi có bản đã ban hành, kiểm tiếp <strong>thời điểm có hiệu lực</strong> trước khi áp dụng.')+
   thu('Nếu một nghĩa vụ luật định được mọi người thực hiện tự giác suốt năm, việc chưa ai bị phạt có làm nghĩa vụ biến mất không?', 'Không. Việc có người bị xử phạt là một sự kiện riêng. Muốn biết nghĩa vụ còn hay hết, phải kiểm tra hiệu lực của quy định liên quan.'),
  canCu(vanBan('vb64','Điều 2 và khoản 1 Điều 3'),'Bài giảng lớp, chương II, mục 1.2 về thuộc tính pháp luật.'));

 add('SP1007','2.2','Cùng chữ “quyết định”, cần đọc thêm dòng nào?',
  p('Ngày 26/12/2026, nhóm học thấy một tệp mang tên “Quyết định của Chủ tịch Ủy ban nhân dân cấp tỉnh”. Chỉ từ tên tệp có thể xếp ngay vào nhóm văn bản quy phạm pháp luật không?'),
  v=>bang('Đọc hồ sơ theo Luật 64/2025/QH15 đã sửa đổi năm 2025',['Bước đọc','Phát hiện'],[
   ['Loại văn bản','Điều 4 có liệt kê quyết định của Chủ tịch Ủy ban nhân dân cấp tỉnh.'],
   ['Nội dung thực tế',['Chưa có phần nội dung.','Giải quyết riêng một vụ với tên người và số hồ sơ cụ thể.','Đặt quy tắc xử sự chung cho các chủ thể thuộc phạm vi điều chỉnh.'][v]],
   ['Điều kiện ban hành',v===2?'Hồ sơ xác nhận đúng thẩm quyền, hình thức, trình tự và thủ tục.':'Chưa xác nhận có một quy phạm được ban hành theo đúng điều kiện luật định.']
  ],1),
  v=>p(['Mới xác định một <strong>loại văn bản có trong danh mục</strong>. Phải mở tệp để đọc nội dung.','Dữ kiện mô tả một <strong>quyết định cá biệt</strong>. Tên người ký cũng có trong danh mục tại Điều 4 nhưng nội dung ở đây chỉ giải quyết một vụ.','Với đầy đủ điều kiện đã cho, có cơ sở xếp văn bản này vào nhóm <strong>văn bản quy phạm pháp luật</strong>. Việc được áp dụng vào ngày nào vẫn phải xét riêng.'][v])+
   p('Tra ở hai mốc sẽ thấy hai cách đánh số. Ngày 26/12/2026 dùng khoản 12 Điều 4 đã sửa đổi. Từ 01/03/2027, danh mục mới đặt loại văn bản này tại <b>điểm k khoản 1 Điều 4</b>, giữa quyết định của Ủy ban nhân dân cấp tỉnh và nghị quyết của Hội đồng nhân dân cấp xã.')+
   thu('Nếu dòng người ban hành chỉ ghi Ủy ban nhân dân cấp tỉnh thì có tra đúng mục vừa rồi không?', 'Thay chủ thể thì phải đổi dòng. Trong danh mục năm 2025, quyết định của Ủy ban nhân dân cấp tỉnh ở khoản 11. Trong danh mục mới của Luật 32, mục tương ứng là điểm i khoản 1 Điều 4.'),
  canCu(vanBan('vb64','Điều 2–3'),vanBan('vb87','khoản 1 Điều 1, sửa Điều 4',1),vanBan('vbp27','điểm i, k, l khoản 1 Điều 4 và Điều 81')),
  chon('Phần tệp đã mở được','Chỉ thấy tên','Giải quyết một vụ','Quy tắc chung, đủ điều kiện'));

 add('SP1007','2.3','Trả trễ một ngày có đủ để bị tạm ngừng mượn?',
  p('Bài tập dùng quy tắc giả định của kho sách. Người đã mượn sách phải trả chậm nhất cuối ngày thứ 5. Nếu trả trễ từ 2 ngày, người mượn bị tạm dừng quyền mượn. Giả sử mọi lần trả đều vào cuối ngày và không có ngoại lệ.'),
  v=>{
   const n=5+v;
   const d=Array.from({length:8},(_,i)=>{
    const x=16+i*60,j=i<5?0:i===5?1:2;
    return rect(x,73,54,54,nen[j],4,mau[j],1.8)+txt(x+27,108,i+1,mau[j],22,650);
   }).join('');
   const x=43+60*(n-1);
   return hinh(211,d+txt(255,26,'Ngày trả · '+n,ink,21)+tip(x,35,x,65,ink,2.3,8)+
    rule(284,131,284,155,green,2)+right(283,180,'Hết hạn ngày 5',green,20)+
    rule(403,131,403,155,rust,2)+txt(403,180,'Mốc ngày 7',rust,20),
    'Quy tắc giả định. Hạn cuối ngày thứ 5, ngưỡng xử lý là ngày thứ 7. Sách được trả ngày thứ '+n+'.',
    'Số ghi trong mỗi ô là ngày thứ mấy tính từ đầu kỳ mượn. Mũi tên chỉ ngày trả.');
  },
  v=>p(['Đã trả đúng hạn ngày thứ 5. Điều kiện trả trễ chưa xảy ra.','Ngày thứ 6 trễ 6 − 5 = <strong>1 ngày</strong>. Đã vi phạm nghĩa vụ về hạn trả. Điều kiện trễ từ 2 ngày của chế tài riêng vẫn chưa đủ.','Ngày thứ 7 trễ 7 − 5 = <strong>2 ngày</strong>. Đúng ngưỡng “từ 2 ngày”. Cả điều kiện về vi phạm và điều kiện áp dụng hậu quả trên đều thỏa.','Ngày thứ 8 trễ <strong>3 ngày</strong>. Đủ ngưỡng xử lý. Chưa biết bị tạm ngừng mượn bao lâu vì quy tắc giả định thiếu thời lượng.'][v])+
   p('Ở câu đầu, người đã mượn là đối tượng trong giả định, còn việc phải trả đúng hạn là nghĩa vụ. Câu sau nêu hậu quả bất lợi cùng điều kiện riêng để áp dụng nó.')+
   thu('Nếu đổi “từ 2 ngày” thành “trên 2 ngày”, ngày đầu đủ ngưỡng là ngày nào?', 'Phải trễ ít nhất 3 ngày trọn theo cách đếm đã cho. Ngày thứ 8 là ngày đầu tiên đủ điều kiện.'),
  ['Quy tắc tự đặt để tập phân tích. Bài giảng lớp, chương II, mục 2.1 về cơ cấu quy phạm.'],
  {label:'Ngày thứ mấy trả sách',value:1,choices:['Ngày 5','Ngày 6','Ngày 7','Ngày 8']});

 add('SP1007','2.4','Qua ngày hiệu lực, vì sao hai dự án vẫn có thể theo hai luật?',
  p('Bài tập giả lập thời điểm <strong>tháng 4/2027</strong>. Hai dự án luật đều thuộc Chương trình lập pháp năm 2027. Dự án A được thẩm định ngày 28/02/2027. Hãy đổi ngày thẩm định của dự án B. Ngày 01/03/2027, Luật Văn bản quy phạm pháp luật 32/2026/QH16 bắt đầu có hiệu lực. Hãy kiểm thêm khoản 1 Điều 83 trước khi chọn luật cho từng dự án.'),
  v=>{
   const x=[127,269,407][v];
   return hinh(240,
    txt(255,30,'Khi nào hoàn tất thẩm định?',ink,22)+
    rect(19,81,250,49,wash,4)+rect(269,81,222,49,fog,4)+
    rule(19,106,491,106,ink,2)+rule(269,68,269,148,rust,2.6)+
    dot(x,106,9,ink,paper,2)+txt(x,61,['28/02','01/03','03/03'][v],v===1?rust:ink,21)+
    txt(269,172,'01/03/2027',rust,22)+txt(255,212,v===0?'Thẩm định trước mốc':'Từ mốc trở đi',v===0?green:blue,22),
    'Thẩm định ngày '+['28/02','01/03','03/03'][v]+'/2027. Mốc hiệu lực là 01/03/2027.',
    'Dấu chấm là thời điểm thẩm định. Trục chỉ phân biệt trước, đúng và sau ngày hiệu lực.');
  },
  v=>p(['Đã thẩm định trước mốc. Dự án B tiếp tục theo <strong>Luật 64/2025/QH15 đã sửa đổi bởi Luật 87/2025/QH15</strong>, dù lớp đang xét hồ sơ trong tháng 4/2027.','Với B, ngày 01/03 trùng mốc. Từ “trước” trong khoản 1 Điều 83 không bao gồm chính ngày đó. Không thể viện khoản này để tiếp tục dùng luật cũ.','Ngày 03/03 ở sau mốc. Dù đã soạn dự thảo trong tháng 2 cũng chưa đủ. Điều khoản chuyển tiếp đang hỏi về việc <strong>đã được thẩm định</strong>.'][v])+
   p('A thuộc diện tiếp tục dùng Luật 64 đã sửa đổi. Nếu B không thuộc diện chuyển tiếp, dùng quy định mới có hiệu lực ở thời điểm xét nếu không có căn cứ đặc biệt khác. Tại ngày đối chiếu 26/12/2026, Luật 32 chưa có hiệu lực.')+
   thu('Có dấu nhận hồ sơ ngày 26/02/2027 nhưng trang xác nhận thẩm định bị mất. Có thể chọn chắc luật cũ không?', 'Chưa. Dấu nhận chỉ cho ngày tiếp nhận. Cần chứng cứ về việc đã thẩm định trước 01/03/2027 và việc dự án thuộc đúng chương trình nêu trong khoản 1 Điều 83.'),
  canCu(vanBan('vbp27','khoản 1–2 Điều 81, khoản 1 Điều 83')),
  {label:'Ngày thẩm định của dự án B',choices:['28/02/2027','01/03/2027','03/03/2027'],value:1});

 add('SP1007','2.5','Hai lời hẹn cùng nhắc đến một cây đàn',
  p('An ký với Bình hợp đồng thuê đàn. An cũng ký với Chi hợp đồng vận chuyển chính cây đàn ấy. Hai hợp đồng đều có hiệu lực. Mỗi hợp đồng ghi riêng người trả tiền và thời hạn thanh toán.'),
  v=>hinh(240,
   o(151,13,208,48,'An',0,22)+
   tip(194,65,130,115,blue,2.5,9)+tip(316,65,380,115,rust,2.5,9)+
   cap(10,119,235,'Bình · cho thuê','Tiền thuê ngày '+(v===1?'18':'12'),1)+
   cap(265,119,235,'Chi · vận chuyển','Cước ngày '+(v===2?'18':'12'),2)+
   txt(255,229,'Hai khoản An phải trả',ink,20),
   'An là bên có nghĩa vụ trả tiền. Ngày trả cho Bình là '+(v===1?'18':'12')+', ngày trả cho Chi là '+(v===2?'18':'12')+'.',
   'Hai hợp đồng độc lập. Các mốc đều thuộc một tháng. Hình chỉ hướng nghĩa vụ thanh toán.'),
  v=>p(['An phải trả hai khoản cùng ngày 12 vì hai thỏa thuận cùng ấn định mốc đó. Trùng ngày và trùng cây đàn vẫn có hai người có quyền yêu cầu thanh toán.','An và Bình đã thỏa thuận hợp lệ lùi ngày trả tiền thuê sang 18. Sự kiện này làm thay đổi nghĩa vụ với Bình. Cước của Chi vẫn đến hạn ngày 12.','An và Chi đã thỏa thuận hợp lệ lùi hạn trả cước sang 18. Chỉ quan hệ vận chuyển thay đổi. Tiền thuê của Bình vẫn đến hạn ngày 12.'][v])+
   thu('Chỉ có tin nhắn “lùi đến ngày 18”, không rõ người gửi, người nhận và khoản tiền. Dời cả hai hạn được không?', 'Chưa đủ căn cứ. Cần xác định bên nào đạt thỏa thuận với An, về nghĩa vụ nào và việc thay đổi có hiệu lực hay chưa.'),
  canCu(ds('khoản 1 Điều 8',3),vanBan('ds2','Điều 385 về hợp đồng',4),'Tình huống giả định không có chuyển giao nghĩa vụ.'),
  chon('Thỏa thuận đã được xác nhận','Hai hợp đồng ban đầu','An và Bình đổi hạn','An và Chi đổi hạn'));

 add('SP1007','2.6','Một hồ sơ có thể chứa cả bốn cách thực hiện pháp luật',
  p('Giả sử quy định cho phép Mai xin một giấy xác nhận. Người nộp hồ sơ phải khai đúng và bị cấm dùng giấy giả. Cơ quan có thẩm quyền xem xét từng trường hợp để quyết định cấp. Hãy tách riêng từng việc của Mai và cơ quan.'),
  ()=>bang('Mỗi hàng chỉ xét một hành vi trong tình huống giả định',['Hành vi','Chi tiết quyết định','Hình thức'],[
   ['Mai xin cấp giấy','Mai có quyền lựa chọn xin hay không.','Sử dụng pháp luật.'],
   ['Mai khai đúng','Mai chủ động làm việc bắt buộc khi đã nộp.','Thi hành pháp luật.'],
   ['Mai không dùng giấy giả','Mai kiềm chế việc bị cấm.','Tuân thủ pháp luật.'],
   ['Cơ quan quyết định cấp cho Mai','Chủ thể có thẩm quyền giải quyết một hồ sơ cụ thể.','Áp dụng pháp luật.']
  ]),
  ()=>p('Chủ thể có thể giữ nguyên nhưng quan hệ với quy tắc thay đổi. Hãy hỏi chủ thể được lựa chọn, phải làm, phải tránh hay có thẩm quyền giải quyết vụ cụ thể.')+
   thu('Cơ quan in thêm ba bản sao của cùng quyết định để lưu. Có thêm ba lần quyết định cấp giấy không?', 'Vẫn là một quyết định cấp giấy. Việc in bản sao chỉ tạo thêm vật mang thông tin. Muốn tính một quyết định khác cần chỉ ra lần giải quyết khác có thẩm quyền.'),
  ['Bài giảng lớp, chương II, mục 4.1. Tình huống dùng quy định giả định để nhận diện bốn hình thức.']);

 add('SP1007','2.7','Một tình tiết giảm nhẹ có phải chờ đến năm 2028?',
  p('Luật Xử lý vi phạm hành chính 40/2026/QH16 có mốc hiệu lực chung 01/01/2028. Riêng khoản 1 Điều 131 nói tới ngày công bố. Giả sử hồ sơ đang được xem xét từ sau ngày công bố và trước 01/01/2028.'),
  v=>bang('Đọc ngoại lệ đúng phạm vi',['Nội dung cần tra','Đã cho trong hồ sơ'],[
   ['Thời điểm','Hồ sơ đang được xem xét sau khi Luật 40 đã được công bố.'],
   ['Điểm mới',['Một tình tiết giảm nhẹ mới được quy định tại Luật 40.','Một trường hợp mới mà Luật 40 quy định không xử phạt.','Một tình tiết tăng nặng chỉ có trong Luật 40.'][v]],
   ['Khoản 1 Điều 131',v<2?'Nội dung đang hỏi thuộc nhóm được liệt kê.':'Nội dung đang hỏi nằm ngoài hai nhóm được liệt kê.']
  ],1),
  v=>p(['Có thể xét tình tiết giảm nhẹ mới theo ngoại lệ. Việc ghi nhận một tình tiết giảm nhẹ chưa đủ để kết luận miễn toàn bộ tiền phạt.','Khi đã xác nhận đủ điều kiện của trường hợp mới, dùng ngoại lệ về <strong>không xử phạt</strong>. Cần ghi đúng căn cứ thay vì chỉ ghi giảm mức tiền.','Không dùng khoản 1 Điều 131 để đưa tình tiết tăng nặng mới vào hồ sơ này. Mốc công bố chỉ mở sớm hai nhóm mà khoản đó nêu.'][v])+
   p('Đối chiếu ngày hành vi với ngày phát hiện hoặc xem xét, giải quyết. Khoản 1 Điều 131 đặt mốc công bố vào vế <strong>phát hiện hoặc xem xét, giải quyết</strong>.')+
   thu('Nếu chỉ còn ngày thực hiện hành vi trước ngày công bố, đã loại được ngoại lệ chưa?', 'Chưa. Việc phát hiện hoặc xem xét, giải quyết có thể diễn ra sau đó. Cần thêm mốc tương ứng và xác định chính xác nhóm nội dung mới đang hỏi.'),
  canCu(vanBan('vphc28','khoản 1 Điều 130 và khoản 1, 3 Điều 131, tr. 94–95',94)),
  chon('Quy định mới trong hồ sơ','Tình tiết giảm nhẹ','Trường hợp không xử phạt','Tình tiết tăng nặng'));


 // 3. Đọc lần lượt chủ thể, giao dịch, tài sản, người nhận và hướng tố tụng.
 const d2=(muc,tr)=>vanBan('ds2',muc,tr);
 const ttD=(muc,tr)=>vanBan('ttds',muc,tr);

 add('SP1007','3.1','Khách muốn lấy lại cuốn sổ, hay chỉ muốn ngừng đăng ảnh?',
  p('Cửa hàng nhận phục chế cuốn sổ của Hà. Đã đến hạn trả mà cửa hàng vẫn giữ sổ và còn đăng ảnh có thông tin riêng tư. Bài cho sẵn việc giữ quá hạn và việc đăng ảnh đều xâm phạm quyền của Hà. Hãy chọn đúng yêu cầu cho từng mục tiêu.'),
  ()=>bang('Đối chiếu các cách bảo vệ quyền tại Điều 11 Bộ luật Dân sự',['Hà cần gì?','Hướng yêu cầu','Dữ kiện đi kèm'],[
   ['Nhận chính cuốn sổ','Buộc thực hiện nghĩa vụ, khoản 4.','Đã đến hạn trả và sổ vẫn giao được.'],
   ['Dừng đăng ảnh','Buộc chấm dứt hành vi xâm phạm, khoản 2.','Xác định hành vi đang tiếp diễn.'],
   ['Bù khoản thiệt hại','Yêu cầu bồi thường, khoản 5.','Phải chỉ ra thiệt hại và căn cứ gắn trách nhiệm với hành vi.']
  ]),
  ()=>p('Nhận lại sổ giải quyết việc giao trả. Nếu ảnh vẫn được đăng, yêu cầu dừng đăng còn có mục tiêu riêng. Chọn đúng <strong>việc muốn bên kia thực hiện</strong> trước khi xét có đủ căn cứ cho việc đó hay chưa.')+
   thu('Nếu chưa chứng minh được số tiền thiệt hại, Hà có phải đợi rồi mới yêu cầu trả sổ không?', 'Trong tình huống đã cho, nghĩa vụ giao trả đến hạn và còn thực hiện được. Việc xác định khoản bồi thường là câu hỏi khác. Không cần lấy số tiền làm điều kiện cho yêu cầu trả sổ ở đây.'),
  canCu(ds('khoản 2, 4 và 5 Điều 11, Điều 13, tr. 3–4',3),'Đề đã cho căn cứ xâm phạm. Không suy rằng mọi ảnh chụp tài liệu đều trái pháp luật.'));

 add('SP1007','3.2','Đã đủ 18 tuổi, tờ nào cho biết ai được quyết định?',
  p('M đã 22 tuổi và định giao dịch về tài sản. Người thân đưa một tờ giấy cho cửa hàng. Hãy đọc đúng <strong>loại giấy</strong> và <strong>phần quyết định của Tòa án</strong> trước khi suy ra vai trò người đại diện.'),
  v=>bang('Ba tình huống độc lập của M',['Giấy trong hồ sơ','Điều cần đọc tiếp'],[
   ['Chỉ có một kết luận giám định','Tìm quyết định của Tòa án. Kết luận chuyên môn tự nó chưa xác lập tư cách tại Điều 22 hoặc 23.'],
   ['Tòa tuyên mất năng lực hành vi dân sự','Khoản 2 Điều 22 quy định giao dịch do người đại diện theo pháp luật xác lập, thực hiện.'],
   ['Tòa tuyên có khó khăn trong nhận thức, làm chủ hành vi','Đọc phần chỉ định người giám hộ và phạm vi quyền, nghĩa vụ của người đó theo Điều 23.']
  ],v),
  v=>p(['Mốc đủ 18 tuổi tạo điểm xuất phát tại Điều 20. Giấy giám định chưa đủ để biết có ngoại lệ nào đã được Tòa án xác định.','Hồ sơ cho biết đúng loại quyết định. Cần xác định người đại diện theo pháp luật. Không thể suy rằng bất kỳ người thân đi cùng nào cũng có thẩm quyền.','Chưa thể từ tên người giám hộ suy ra người này thay M ký mọi giao dịch. Hãy tìm phần quyết định áp dụng cho <strong>loại giao dịch đang xét</strong>.'][v])+
   thu('Nếu hồ sơ lại ghi “hạn chế năng lực hành vi dân sự”, có thể dùng nguyên kết luận ở hàng thứ hai không?', 'Phải tra Điều 24. Xem người đại diện, phạm vi đại diện và yêu cầu đồng ý đối với giao dịch liên quan đến tài sản. Điều này có ngoại lệ cho nhu cầu sinh hoạt hằng ngày và trường hợp luật có quy định khác.'),
  canCu(ds('Điều 20, 22–24, tr. 5–6',5),'Các quyết định giả định đang có hiệu lực.'),
  chon('Hồ sơ cần giải thích','Chỉ có kết luận giám định','Quyết định theo Điều 22','Quyết định theo Điều 23'));

 add('SP1007','3.3','Đơn hàng có ba mươi hộp, phần vượt quyền là bao nhiêu?',
  p('Công ty P ủy quyền cho Mai đặt tối đa 24 hộp. Mai nhân danh P đặt 30 hộp cùng loại. Mỗi hộp có thể mua riêng. Phần trong phạm vi ủy quyền đáp ứng đủ điều kiện. Công ty có bị ràng buộc với cả sáu hộp còn lại không?'),
  v=>hinh(222,
   left(16,30,'Đơn đặt hàng · 30 hộp',ink,22)+
   day(16,50,478,53,[[24,'Trong quyền · 24'],[6,'Vượt 6']],30,[0,2])+
   rule(398.4,108,398.4,136,rust,2)+right(492,160,'Giới hạn theo giấy ủy quyền',rust,19)+
   txt(255,204,['P chịu phần 24 hộp','P đồng ý với cả 30 hộp','Cần biết P đã phản ứng ra sao'][v],v===2?rust:green,22),
   'Trong 30 hộp, phần được giao quyền ban đầu là 24 và phần vượt là 6. '+['Không có ngoại lệ nên P chịu phần 24.','P chấp thuận thêm 6 hộp.','Còn thiếu dữ liệu về thái độ của P.'][v],
   'Thanh trên luôn chỉ phạm vi ủy quyền ban đầu. Dòng dưới thay đổi theo dữ kiện sau khi Mai ký.'),
  v=>p(['Điều 143 yêu cầu xét riêng phần vượt. Nếu không có ngoại lệ tại khoản 1, giao dịch không làm phát sinh quyền, nghĩa vụ cho P đối với <strong>6 hộp</strong> này. Muốn xét nghĩa vụ của Mai với bên bán, đọc thêm khoản 2.','P đã đồng ý với phần vượt. Điểm a khoản 1 Điều 143 làm thay đổi kết quả đối với 6 hộp. Tổng buộc P trong giả định là <strong>24 + 6 = 30 hộp</strong>.','Mới biết P đã nhận bản sao. Phải hỏi P biết việc vượt quyền từ lúc nào, đã phản đối chưa và đã qua thời hạn hợp lý chưa. Biết và không phản đối trong thời hạn hợp lý là trường hợp tại điểm b.'][v])+
   thu('Nếu bên bán không biết Mai vượt quyền do chính lỗi của P thì còn căn cứ nào cần đọc?', 'Xét điểm c khoản 1 Điều 143. Cần chứng minh lỗi của P làm bên kia không biết hoặc không thể biết phạm vi đã bị vượt. Việc bên bán chỉ nói “tôi không biết” chưa cho biết nguyên nhân.'),
  canCu(ds('khoản 1 Điều 141 và khoản 1–2 Điều 143, tr. 40–41',40)),
  chon('Dữ kiện sau khi ký','Không có ngoại lệ khoản 1','P chấp thuận phần vượt','Chỉ biết P nhận bản sao'));

 add('SP1007','3.4','Chủ xe có thể đòi chiếc xe từ người nhận ngay tình?',
  p('Bài chỉ xét Điều 167 với một xe đạp là động sản không phải đăng ký quyền sở hữu. Người chuyển xe không có quyền định đoạt. Người nhận ngay tình, tức có căn cứ để tin mình có quyền đối với xe. Giữ nguyên ba giả thiết này rồi đổi cách xe được chuyển.'),
  v=>bang('Đọc hai việc riêng biệt',['Câu hỏi','Dữ kiện đã xác nhận'],[
   ['Chủ xe mất quyền nắm giữ thế nào?',v===1?'Xe bị lấy cắp, trái ý chủ xe.':'Chủ xe tự nguyện cho mượn, xe rời tay theo ý chủ xe.'],
   ['Việc chuyển xe có đền bù không?',v===0?'Được tặng, hợp đồng không có đền bù.':'Mua có trả tiền, hợp đồng có đền bù.'],
   ['Theo Điều 167',v===2?'Thiếu căn cứ xe rời chủ ngoài ý chí.':'Chủ xe có quyền đòi lại từ người nhận ngay tình.']
  ]),
  v=>p(['Hợp đồng tặng cho không có đền bù. Khi người tặng không có quyền định đoạt, chủ xe được đòi lại trong tình huống đã cho.','Người mua đã trả tiền. Tuy vậy xe bị lấy cắp, nên có căn cứ để chủ xe đòi lại theo nhánh hợp đồng có đền bù.','Ở nhánh mua có trả tiền, dữ kiện chủ xe tự cho mượn khác với mất hoặc bị lấy cắp. Giả sử không có căn cứ nào khác về việc bị chiếm hữu ngoài ý chí, chưa thể đòi từ người mua theo Điều 167. Vẫn có thể cần xem quan hệ với người mượn.'][v])+
   thu('Đổi xe đạp thành tài sản phải đăng ký quyền sở hữu, giữ bảng này được không?', 'Phải đổi điều luật tra cứu. Điều 167 giới hạn ở động sản không phải đăng ký quyền sở hữu. Với tài sản phải đăng ký hoặc bất động sản, bắt đầu ở Điều 168 và kiểm ngoại lệ được dẫn chiếu.'),
  canCu(ds('Điều 166–168, tr. 48–49',48),'Tình huống không xét tranh chấp về tư cách ngay tình.'),
  chon('Đường đi của chiếc xe','Cho mượn rồi bị đem tặng','Mất cắp rồi bị đem bán','Cho mượn rồi bị đem bán'));

 add('SP1007','3.5','Đã làm hai phần ba thì giao dịch tự có hiệu lực?',
  p('Giả sử văn bản giao dịch vi phạm yêu cầu bắt buộc về công chứng, chứng thực. Các điều kiện khác đã đủ. Để tập tính ngưỡng, giả sử chỉ một bên có nghĩa vụ phải thực hiện. Toàn bộ nghĩa vụ ấy gồm 12 phần bằng nhau, không có phần lẻ. Ta chỉ xét khoản 2 Điều 129.'),
  v=>{
   const k=v===0?7:8;
   const bars=Array.from({length:12},(_,i)=>rect(16+i*40,55,36,48,i<k?wash:paper,3,i<k?green:dim,1.8)+txt(34+i*40,86,i+1,i<k?green:dim,19,640)).join('');
   return hinh(213,
    txt(255,29,'Đã thực hiện '+k+' trong 12 phần',ink,22)+bars+
    rule(16,114,332,114,rust,2.7)+rule(332,109,332,124,rust,2.7)+left(16,150,'Ngưỡng 8 phần',rust,20)+
    o(16,164,478,40,v===2?'Chưa có yêu cầu gửi Tòa':'Có yêu cầu gửi Tòa',v===2?2:1,20),
    'Đã thực hiện '+k+' phần. Mốc hai phần ba của 12 là 8. '+(v===2?'Chưa có':'Đã có')+' yêu cầu công nhận gửi Tòa án.',
    'Các ô có nền ở đầu dãy là số phần đã thực hiện. Đường dưới tám ô đầu là mốc ít nhất hai phần ba.');
  },
  v=>p(['12 × 2/3 = 8. Mới có 7 phần nên thiếu một phần. Riêng việc có yêu cầu của một bên chưa thay được điều kiện về mức thực hiện.','Đúng 8 phần là đã đạt ngưỡng. Theo yêu cầu của một bên hoặc các bên, Tòa án ra quyết định công nhận hiệu lực trong trường hợp đủ điều kiện nêu trên. Khi đó các bên không phải thực hiện việc công chứng, chứng thực.','Số phần đã đủ nhưng chưa có yêu cầu. Không thể viết rằng giao dịch tự động được Tòa án công nhận ngay ở phần thứ tám. Cần tách yêu cầu công nhận và quyết định của Tòa án.'][v])+
   thu('Nếu có đúng 10 phần nguyên thì ít nhất phải hoàn thành mấy phần?', 'Cần 3 × số phần đã xong ≥ 2 × 10. Sáu phần cho 18, bảy phần cho 21. Do đó cần ít nhất 7 phần. Trong hồ sơ thật, số lần thanh toán không tự cho biết tỷ lệ nghĩa vụ đã thực hiện.'),
  canCu(ds('khoản 2 Điều 129, tr. 36',36),'Cách chia phần là giả thiết riêng của bài.'),
  chon('Mức đã thực hiện và yêu cầu','7 phần, đã yêu cầu','8 phần, đã yêu cầu','8 phần, chưa yêu cầu'));

 add('SP1007','3.6','Cùng thiệt hại 36 triệu, đến tuổi nào thì đổi thứ tự bồi thường?',
  p('Giả sử mức bồi thường ngoài hợp đồng đã xác định là 36 triệu đồng. Minh có 12 triệu tài sản riêng, còn cha mẹ có đủ tài sản. Không có tình huống giám hộ đặc biệt. Xét tuổi của Minh <strong>lúc gây thiệt hại</strong>.'),
  v=>{
   const groups=[[0,36,0],[12,24,0],[0,0,36]][v];
   return hinh(227,
    txt(255,28,'Ai bồi thường 36 triệu đồng?',ink,22)+groups.map((amount,j)=>{
     const y=63+j*55;
     return left(14,y+9,['Minh','Cha mẹ','Nhà trường'][j],mau[j],20)+
      rect(149,y-11,270,25,paper,3,line,1.5)+(amount?rect(149,y-11,amount*7.5,25,mau[j],3):'')+
      right(490,y+10,amount,mau[j],22,660);
    }).join('')+txt(255,215,'Các thanh tính bằng triệu đồng',dim,19),
    'Minh '+groups[0]+', cha mẹ '+groups[1]+', nhà trường '+groups[2]+' triệu đồng.',
    'Tổng ba dòng bằng mức đã xác định. Mỗi dòng giữ cùng thang 0 đến 36 triệu.');
  },
  v=>p(['Minh chưa đủ 15 tuổi, sự việc ngoài thời gian trường trực tiếp quản lý. Theo khoản 2 Điều 586, cha mẹ phải bồi thường toàn bộ. Vì cha mẹ đủ khả năng, không dùng 12 triệu của Minh để bù.','Minh vừa đủ 15 tuổi. Theo khoản 2 Điều 586, Minh dùng tài sản của mình trước. Cha mẹ bù <strong>36 − 12 = 24 triệu đồng</strong>.','Minh chưa đủ 15 tuổi và trường trực tiếp quản lý khi xảy ra sự việc. Trường không chứng minh được mình không có lỗi trong quản lý. Theo khoản 1 và 3 Điều 599, nhà trường bồi thường 36 triệu.'][v])+
   thu('Nếu Minh 14 tuổi gây thiệt hại khi trường trực tiếp quản lý, nhưng trường chứng minh được mình không có lỗi trong quản lý, ai bồi thường?', 'Khoản 3 Điều 599 loại trách nhiệm của trường trong trường hợp này. Vì còn cha mẹ và cha mẹ có đủ tài sản theo giả định, cha mẹ bồi thường 36 triệu đồng.'),
  canCu(d2('khoản 2 Điều 586, tr. 51',51),d2('khoản 1 và 3 Điều 599, tr. 55',55)),
  chon('Tuổi và hoàn cảnh của Minh','14 tuổi, gia đình quản lý','Vừa đủ 15 tuổi, gia đình quản lý','14 tuổi, trường quản lý'));


 add('SP1007','3.7','Hai khoản về cùng ngày, khoản nào được đưa vào di sản?',
  p('Sổ gia đình ghi 360 triệu đồng tiền riêng của bà H và 40 triệu nhận cùng ngày. Một căn hộ trị giá 1.200 triệu đồng có phần của bà H đã xác định là 25%. Các nghĩa vụ hợp lệ cần thanh toán từ di sản là 70 triệu. Muốn chia đúng, phải biết ai có quyền đối với 40 triệu ấy.'),
  v=>bang('Kiểm từng dòng sổ, đơn vị triệu đồng',['Khoản ghi','Căn cứ','Đưa vào di sản'],[
   ['Tiền riêng','Đã thuộc bà H.','360'],
   ['Căn hộ','Chỉ phần của bà H.','1.200 × 25% = 300'],
   ['Khoản 40',['Quyền riêng của thân nhân hưởng chế độ tử tuất theo bảo hiểm xã hội (BHXH).','Tiền gửi riêng khác của bà H, chưa tính trong 360.','Chỉ có giấy báo nhận tiền. Chưa rõ chủ thể có quyền.'][v],['0','40','Chưa xác định'][v]],
   ['Trước thanh toán','Không cộng 900 triệu của đồng sở hữu khác.',['660','700','660 hoặc 700 nếu chỉ xét hai khả năng trên'][v]]
  ],2),
  v=>p(['Theo Điều 612, giữ khoản đã xác định là quyền riêng của thân nhân ở ngoài khối di sản. Còn <strong>660 − 70 = 590 triệu đồng</strong> để chia. Người nhận trợ cấp vẫn có thể hưởng thừa kế nếu họ có căn cứ hưởng.','Khoản này thực sự thuộc bà H. Cộng trước khi trừ nghĩa vụ, còn <strong>700 − 70 = 630 triệu đồng</strong> để chia.','Còn 590 hoặc 630 triệu tùy quyền đối với 40 triệu. Cần xem căn cứ chi trả và người hưởng. Ngày tiền về tài khoản gia đình chưa phân biệt được hai khả năng.'][v])+
   p('Đến mục 4.8, kiểm trường hợp riêng về trợ cấp tuất một lần khi không có thân nhân theo định nghĩa của luật. Không gộp mọi chế độ BHXH vào cùng một kết luận.')+
   thu('Hồ sơ ghi 590 triệu đã trừ 70 triệu nghĩa vụ. Muốn tìm di sản ban đầu, cộng hay trừ?', 'Cộng lại 70 triệu, được 660 triệu trước thanh toán. Nếu dùng 590 để chia thì không trừ 70 lần nữa.'),
  canCu(d2('Điều 611–612, 615 và 658, tr. 57–58, 70',58),vanBan('bh','Điều 86–88')),
  chon('Căn cứ chi khoản 40 triệu','Quyền riêng của thân nhân','Tiền gửi của bà H','Chưa có căn cứ chi'));

 add('SP1007','3.8','Một nhánh có hai cháu và hai chắt, chia từ đâu?',
  p('Ông L có 600 triệu đồng ròng, không có di chúc. Ngoài hai nhánh con A và B không còn ai cần xét. A còn sống. B có hai con C và D. C còn sống, D chết trước ông L, để lại hai con E và G. Các quan hệ đều là huyết thống. Giả sử không có từ chối hay trường hợp mất quyền hưởng.'),
  v=>{
   const after=v===2;
   const draw=o(153,8,204,42,'Ông L · 600',3)+
    trace('M255 50 V66 H105 V81 M255 66 H368 V81',ink,2.2)+
    o(14,82,182,45,'A · 300',0)+o(242,82,252,45,after?'B · 300':'Nhánh B · 300',1)+
    (after?o(53,163,404,56,'Tách riêng di sản của B',2)+tip(368,130,368,158,rust,2.6,8):
      trace('M368 127 V149 H204 V169 M368 149 H402 V169',blue,2.1)+
      o(116,169,176,44,'C · 150',0)+o(303,169,197,44,'Nhánh D · 150',1)+
      trace('M401 213 V231 H298 V248 M401 231 H447 V248',blue,2.1)+
      o(236,249,123,44,'E · 75',0)+o(379,249,123,44,'G · 75',0));
   return hinh(after?250:308,draw,
    after?'B còn sống khi ông L chết. A và B mỗi người 300 triệu. Sau đó phải xét thừa kế của B riêng.':'A nhận 300. C nhận 150. E và G mỗi người nhận 75 triệu đồng.',
    ['B chết trước ông L.','B chết cùng thời điểm với ông L.','B còn sống khi ông L chết và chết sau đó.'][v]+' Đơn vị trên hình là triệu đồng. Một ô ghi “nhánh” là phần sẽ chia tiếp.');
  },
  v=>p(v===2?'B còn sống ở thời điểm mở thừa kế của ông L. A và B mỗi người có quyền với 300 triệu. Khi B mất, phải xác định <strong>khối di sản của B</strong> và người được hưởng riêng. Chưa đủ căn cứ để chia ngay 300 triệu đó cho C, E và G.':
   'Điều 652 xét trường hợp con chết trước hoặc cùng thời điểm với người để lại di sản. Chia trước thành hai phần <strong>600 ÷ 2 = 300 triệu</strong>. Trong nhánh B, C nhận 150, phần của D là 150 được chia tiếp cho E và G. Kiểm 300 + 150 + 75 + 75 = 600.')+
   thu('Nếu B và D đều chết trước ông L, biết riêng G nhận 75 triệu thì suy được tổng bằng cách nào?', 'Theo đúng cây gia đình này, G được một nửa phần của D, D ứng với một nửa nhánh B và B ứng với một nửa tổng. Đi ngược ba lần nhân 2, từ 75 tới 150, 300 rồi 600 triệu.'),
  canCu(d2('Điều 611, 613–614',58),d2('Điều 651–652, tr. 68–69',68)),
  chon('Thời điểm B mất so với ông L','Trước','Cùng thời điểm','Sau'));

 add('SP1007','3.9','Di chúc ghi tặng cho quỹ, phần ấy có nằm trong tổng di sản?',
  p('<strong>Di tặng</strong> là phần di sản được người lập di chúc ghi rõ để tặng cho người khác. Ví dụ, di chúc hợp pháp ghi di tặng 90 triệu cho quỹ Q. Tổng di sản trước nghĩa vụ là 540 triệu, đã gồm 90 triệu đó. Không có khoản hay cam kết riêng nào khác. Bài chỉ xét Điều 646.'),
  v=>{
   const debt=[330,630,330][v];
   return hinh(255,
    left(15,30,'Di sản · 540 triệu đồng',ink,21)+
    day(15,49,480,48,[[450,'Ngoài phần di tặng · 450'],[90,'90']],540,[0,1])+
    right(495,130,'Di chúc ghi cho quỹ Q · 90',blue,19)+
    rule(15,146,495,146,line,1.6)+
    left(15,181,'Nghĩa vụ',dim,20)+right(495,181,debt+' triệu',ink,22)+
    o(15,198,480,44,['Q còn tồn tại · Nghĩa vụ đã có nguồn trả','Q còn tồn tại · Toàn bộ di sản vẫn thiếu','Q đã chấm dứt trước khi mở thừa kế'][v],v===0?0:2,19),
    '540 triệu gồm 450 triệu ngoài phần di tặng và 90 triệu di chúc ghi tặng Q. Nghĩa vụ '+debt+' triệu. '+(v===2?'Q đã chấm dứt tồn tại trước khi mở thừa kế.':'Q tồn tại khi mở thừa kế.'),
    'Thanh trên chia một tổng thành hai phần. Căn cứ xét quỹ là tình trạng tại thời điểm mở thừa kế.');
  },
  v=>p(['Q còn tồn tại, đáp ứng điều kiện chủ thể đang xét. Phần ngoài di tặng đủ trả 330 triệu, còn 120 triệu. Không phải dùng đến 90 triệu di tặng. Kiểm 330 + 120 + 90 = 540.','Nghĩa vụ 630 triệu vượt toàn bộ di sản. Phần ngoài di tặng là 540 − 90 = 450 triệu, còn thiếu 180 triệu. Theo khoản 3 Điều 646 phải dùng tiếp cả 90 triệu di tặng. Kết quả <strong>vẫn thiếu 90 triệu</strong>. Không suy ra Q phải dùng tài sản riêng bù thêm.','Dừng ở khoản 2 Điều 646. Quỹ đã chấm dứt tồn tại trước thời điểm mở thừa kế, nên không đáp ứng điều kiện chủ thể. Người từng quản lý quỹ không tự trở thành người được di tặng. Phải xét căn cứ khác để xử lý phần liên quan.'][v])+
   p('Nếu di tặng cho một cá nhân, kiểm người đó còn sống khi mở thừa kế. Khoản 2 Điều 646 còn tính cả trẻ đã thành thai trước khi người để lại di sản chết, sau đó sinh ra và còn sống. Phép tính hai phần ba suất theo Điều 644 chỉ dành cho người đủ điều kiện được bảo vệ riêng.')+
   thu('Ở hồ sơ riêng, một người thuộc nhóm được bảo vệ được cho 50 triệu. Nếu chia theo luật họ có một suất 240 triệu và không bị loại trừ, còn thiếu bao nhiêu?', 'Mức cần đối chiếu là 240 × 2/3 = 160 triệu. Người này đã được 50 triệu, nên phần thiếu là 110 triệu. Đây là phép tính riêng với Điều 644.'),
  canCu(d2('Điều 644 và khoản 1 Điều 646, tr. 66',66),d2('khoản 2–3 Điều 646, tr. 67',67)),
  chon('Tình trạng quỹ và mức nghĩa vụ','Q còn, nghĩa vụ 330 triệu','Q còn, nghĩa vụ 630 triệu','Q đã chấm dứt, nghĩa vụ 330 triệu'));

 add('SP1007','3.10','Ai đòi tiền và ai xử lý tranh chấp giữa hai Tòa?',
  p('Lan khởi kiện yêu cầu Minh thanh toán tiền mua bàn ghế. Lan tự bảo vệ quyền lợi của mình, Minh là người bị kiện. Sau đó phát sinh tranh chấp về thẩm quyền giữa hai Tòa án nhân dân khu vực X và Y. Cần vẽ riêng hai quan hệ.'),
  v=>hinh(253,
   left(15,29,'Yêu cầu trong vụ án',dim,20)+
   o(15,47,187,46,'Lan',0)+tip(210,70,298,70,ink,2.6,9)+o(307,47,188,46,'Minh',1)+
   left(15,134,'Tranh chấp về thẩm quyền',dim,20)+
   o(15,152,220,42,'Tòa X · tỉnh M',3,20)+o(275,152,220,42,['Tòa Y · tỉnh M','Tòa Y · tỉnh N','Tòa Y · chưa rõ tỉnh'][v],3,20)+
   txt(255,232,['Cùng tỉnh','Hai tỉnh khác nhau','Còn thiếu địa bàn của Y'][v],v===2?rust:green,21),
   'Lan là nguyên đơn, Minh là bị đơn. Hai Tòa án khu vực '+['ở cùng tỉnh M.','ở hai tỉnh M, N.','chưa rõ có cùng tỉnh hay không.'][v],
   'Mũi tên biểu diễn yêu cầu thanh toán của Lan. Dòng dưới cho biết hai cơ quan đang tranh chấp về thẩm quyền.'),
  v=>p(['Khoản 2 Điều 41 giao <strong>Chánh án Tòa án nhân dân cấp tỉnh</strong> giải quyết tranh chấp về thẩm quyền giữa hai Tòa khu vực trong cùng tỉnh M.','Khoản 3 Điều 41 giao <strong>Chánh án Tòa án nhân dân tối cao</strong> giải quyết tranh chấp về thẩm quyền vì hai Tòa khu vực thuộc hai tỉnh khác nhau.','Cả tên nguyên đơn, bị đơn và giá trị bàn ghế đều không điền được địa bàn của Tòa Y. Cần biết hai Tòa khu vực thuộc cùng hay khác tỉnh, thành phố.'][v])+
   p('Trong vụ án, Lan vẫn là nguyên đơn và Minh là bị đơn ở tình huống này. Người giải quyết tranh chấp về thẩm quyền chưa phải là người đã quyết định Minh có nợ tiền hay không.')+
   thu('Nếu là hai Tòa án nhân dân cấp tỉnh tranh chấp thẩm quyền thì tra khoản nào?', 'Khoản 4 Điều 41. Chủ thể giải quyết là Chánh án Tòa án nhân dân tối cao. Cần giữ đúng cấp của hai Tòa trong dữ kiện, dù kết quả có thể trùng một trường hợp ở trên.'),
  canCu(ttD('khoản 2–4 Điều 41, tr. 21',21),ttD('Điều 68, tr. 32–33',32)),
  chon('Địa bàn của hai Tòa khu vực','Cùng tỉnh','Khác tỉnh','Chưa xác định'));

 add('SP1007','3.11','Tìm thấy tờ biên nhận sau bản án, đã đủ để tái thẩm?',
  p('Bản án dân sự đã có hiệu lực. Bên phải trả tiền đưa ra một biên nhận. Ngày cầm được tờ giấy chỉ là một dữ kiện. Hãy hỏi tình tiết thanh toán đã có trong hồ sơ chưa, đương sự có thể biết khi giải quyết vụ án không và kết luận đã sai ở đâu.'),
  v=>bang('Xét căn cứ kháng nghị, chưa kết luận vụ án sẽ được xét lại',['Hồ sơ','Điểm cần phân biệt'],[
   ['A · Tình tiết mới','Mới phát hiện tình tiết thanh toán quan trọng mà đương sự không thể biết trong quá trình giải quyết vụ án.'],
   ['B · Tình tiết đã rõ','Kết luận của bản án trái với tình tiết khách quan đã xác lập, gây thiệt hại đến quyền, lợi ích hợp pháp của đương sự.'],
   ['C · Thêm bản sao','Chỉ tìm thấy bản sao thứ hai của chứng từ đã được đánh giá, không thêm tình tiết hay căn cứ nào khác.']
  ],v),
  v=>p(['A gợi căn cứ <strong>tái thẩm</strong> theo khoản 1 Điều 352. Điểm mấu chốt là tình tiết quan trọng mà đương sự đã không thể biết trong quá trình giải quyết.','B gợi căn cứ <strong>giám đốc thẩm</strong> theo điểm a khoản 1 Điều 326. Sai lệch đang xét là kết luận không phù hợp tình tiết khách quan và gây thiệt hại như mô tả.','C không cung cấp thêm căn cứ chỉ vì có thêm một bản sao. Không thể dùng số lượng bản in để suy ra có tình tiết quan trọng mới.'][v])+
   p('Đơn đề nghị của đương sự và kháng nghị của người có thẩm quyền là hai việc khác nhau. Chỉ dấu trong bảng giúp chọn điều luật cần đọc tiếp.')+
   thu('Nếu ở giai đoạn giao nộp chứng cứ, đương sự nộp hợp đồng thông thường có thể sao gửi, còn phải gửi cho ai?', 'Theo khoản 5 Điều 96, phải sao gửi cho đương sự khác hoặc người đại diện hợp pháp của họ. Nếu thuộc khoản 2 Điều 109 hoặc là tài liệu không thể sao gửi được thì phải thông báo bằng văn bản cho các chủ thể đó.'),
  canCu(ttD('khoản 5 Điều 96, tr. 48',48),ttD('điểm a khoản 1 Điều 326, tr. 140',140),ttD('khoản 1 Điều 352, tr. 150',150)),
  chon('Hồ sơ đang xét','A · Tình tiết mới','B · Tình tiết đã rõ','C · Thêm bản sao'));


 // 4. Từ hồ sơ giao kết đến việc đọc bảng lương, lịch làm việc và chế độ.
 add('SP1007','4.1','Vì sao được hỏi về chứng chỉ mà lại không được giữ bản chính?',
  p('Công việc của Dung cần một chứng chỉ nghề. Khi giao kết hợp đồng lao động, công ty muốn biết Dung đã đủ điều kiện chuyên môn chưa. Dung phải cung cấp thông tin trung thực. Công ty được giữ gì để bảo đảm Dung sẽ đi làm?'),
  ()=>bang('Tách yêu cầu kiểm tra thông tin khỏi yêu cầu giao tài sản',['Yêu cầu của công ty','Đọc ở đâu?','Kết luận trong hồ sơ này'],[
   ['Khai đúng trình độ chuyên môn','Khoản 2 Điều 16','Dung cần khai đúng vì thông tin liên quan trực tiếp đến việc giao kết.'],
   ['Để lại bản chính chứng chỉ đến khi nghỉ việc','Khoản 1 Điều 17','Cấm giữ bản chính, dù có biên nhận.'],
   ['Giao máy ảnh cá nhân để bảo đảm thực hiện hợp đồng','Khoản 2 Điều 17','Cấm đòi bảo đảm bằng tiền hoặc tài sản khác.']
  ]),
  ()=>p('Nếu Dung trình chứng chỉ để đối chiếu rồi nhận lại ngay, tình huống không có hành vi giữ bản chính đã nêu. Câu hỏi đầu tiên là <strong>sau khi đối chiếu, ai tiếp tục giữ giấy</strong>? Tương tự, khi đọc yêu cầu giao máy ảnh, phải tìm mục đích bảo đảm thực hiện hợp đồng.')+
   thu('Nếu Dung khai sai, chỉ dữ kiện đó đã đủ để công ty viện điểm g khoản 1 Điều 36 chưa?', 'Chưa. Cần xác định đó có phải thông tin theo khoản 2 Điều 16 và việc khai sai có ảnh hưởng đến tuyển dụng hay không. Có căn cứ rồi còn phải kiểm tra thời hạn báo trước và các trường hợp luật hạn chế việc đơn phương chấm dứt.'),
  canCu(ld('khoản 2 Điều 16 và khoản 1, 2 Điều 17, tr. 8',8),ld('điểm g khoản 1, khoản 2 Điều 36 và Điều 37, tr. 16–17',16)));

 add('SP1007','4.2','Biết số tiền thử việc, tìm được đúng một mức lương công việc không?',
  p('Hợp đồng lao động 6 tháng có thỏa thuận thử việc lần đầu. Công việc thuộc nhóm “công việc khác” tại khoản 4 Điều 25. Lương thử việc là 10,2 triệu đồng/tháng. So riêng điều kiện trả ít nhất 85% và thời gian thử việc.'),
  v=>hinh(222,
   txt(255,31,'Hai mức lương công việc đều có thể phù hợp',ink,20,630)+
   left(18,76,'12 triệu',ink,20)+day(121,46,370,46,[[10.2,'10,2 triệu (85%)'],[1.8,'']],12)+
   left(18,135,'11 triệu',ink,20)+day(121,105,370,46,[[10.2,'10,2 triệu (≈ 92,73%)'],[0.8,'']],12)+
   o(18,167,474,42,v?'7 ngày làm việc · vượt 1 ngày':'6 ngày làm việc · đúng giới hạn',v?2:0),
   'Cùng 10,2 triệu là 85% của 12 triệu, khoảng 92,73% của 11 triệu. '+(v?'Bảy ngày vượt trần.':'Sáu ngày vừa đủ trần.'),
   'Chiều dài cả thanh ứng với lương công việc. Phần đầu là khoản thử việc.'),
  v=>p('Gọi lương công việc là L, đơn vị triệu đồng/tháng. Điều 26 cho <strong>10,2 ≥ 0,85 × L</strong>. Chia hai vế cho 0,85 được L ≤ 12. Nếu đề nói trả đúng mức tối thiểu 85% thì mới chốt L = 12.')+
   p(v?'Bảy ngày làm việc vượt trần sáu ngày làm việc của nhóm này. Đổi từ 12 xuống 11 triệu không sửa được thời hạn thử việc.':'Sáu ngày làm việc vừa chạm giới hạn của nhóm này. Chú ý đơn vị ngày làm việc khi lịch xen ngày nghỉ.')+
   thu('Vẫn cùng mức lương thử việc, nhưng hợp đồng lao động chỉ có thời hạn 20 ngày. Có thể thử việc 2 ngày không?', 'Không. Hợp đồng lao động dưới một tháng thuộc khoản 3 Điều 24, không áp dụng thử việc. Xét quyền thỏa thuận thử việc trước khi tính số ngày hoặc tỷ lệ.'),
  canCu(ld('khoản 3 Điều 24, khoản 4 Điều 25, Điều 26, tr. 11',11),'Bài giảng lao động, trang chiếu 25–27.'),
  chon('Thời gian dự kiến','6 ngày làm việc','7 ngày làm việc'));

 const phuLuc=[
 ['Ghi rõ cách tính','Chi tiết cộng lại 1,8 triệu/tháng','Dùng mức 2 triệu/tháng của hợp đồng.'],
 ['Cùng sửa mức phụ cấp','Sửa điều khoản thành 2,4 triệu/tháng, có hiệu lực từ 01/10','Từ 01/10 dùng 2,4 triệu/tháng nếu sửa đổi hợp lệ.'],
 ['Đổi ngày hết hạn','Kéo dài hợp đồng đến 31/03 năm sau','Phụ lục không được sửa thời hạn hợp đồng.']
 ];
 add('SP1007','4.3','Bản phụ lục ký sau có luôn thay nội dung cũ?',
  p('Hợp đồng lao động quy định phụ cấp cố định 2 triệu đồng/tháng, thời hạn đến 31/12. Hai bên cùng ký một phụ lục vào tháng 9. Giả định họ đã thực hiện đủ thủ tục thỏa thuận và khoản phụ cấp có thể điều chỉnh.'),
  v=>bang('Đọc phụ lục theo việc hai bên muốn làm',['Ý định','Nội dung mới','Kết quả'],phuLuc,v),
  v=>p([
   'Hai bên chỉ muốn giải thích cách tính. Khi cách giải thích làm phát sinh cách hiểu khác, khoản 2 Điều 22 yêu cầu theo nội dung hợp đồng. Chênh 200.000 đồng ở bảng chi tiết chưa đủ để hạ khoản đã cam kết.',
   'Phụ lục ghi chính xác điều khoản được sửa, nội dung sửa và thời điểm áp dụng. Tháng 9 vẫn tính 2 triệu. Tháng 10 và tháng 11 cộng lại là 2,4 × 2 = 4,8 triệu đồng, nếu đủ cả hai tháng.',
   'Thời hạn là phần bị loại khỏi phạm vi được sửa bằng phụ lục. Chữ ký đủ cả hai phía không khiến ngày 31/03 trở thành ngày hết hạn mới theo cách này. Nếu vẫn làm việc sau 31/12, cần kiểm tra riêng khoản 2 Điều 20.'
  ][v])+thu('Có câu “sửa mức phụ cấp thành 2,4 triệu” nhưng thiếu ngày bắt đầu áp dụng. Tự lấy ngày ký phụ lục được chưa?', 'Khoản 2 Điều 22 yêu cầu ghi rõ cả phần sửa và thời điểm có hiệu lực. Cần làm rõ dữ kiện còn thiếu trước khi quyết toán tháng chuyển tiếp.'),
  canCu(ld('khoản 2 Điều 22, tr. 10–11',10),ld('khoản 2 Điều 20, tr. 9–10',9),'Bài giảng lao động, trang chiếu 49–50.'),
  chon('Mục đích của phụ lục',...phuLuc.map(r=>r[0])));

 const vang=[[1,1,0,1,1,1,0],[1,1,1,1,1,0,0],[1,1,0,1,1,0,0]];
 add('SP1007','4.4','Vắng năm ngày, có nhất thiết là năm ngày liên tục?',
  p('Bảy ô là bảy ngày làm việc theo lịch, đều trong 30 ngày tính từ lần đầu tự ý bỏ việc. Người lao động tự ý nghỉ mà không có lý do chính đáng. Đề xác nhận không còn ngày vắng nào khác và không thuộc trường hợp được bảo vệ đặc biệt. Đọc riêng quyền đơn phương chấm dứt của công ty và căn cứ kỷ luật sa thải.'),
  v=>hinh(205,
   vang[v].map((a,i)=>txt(46+69*i,29,String(i+1),dim,19)+o(13+69*i,41,66,45,a?'Vắng':'Làm',a?2:0,19)).join('')+
   cap(13,103,233,'Dài nhất liên tục',[3,5,2][v]+' ngày làm việc',v===1?2:1)+
   cap(264,103,229,'Cộng dồn 30 ngày',[5,5,4][v]+' ngày',v<2?2:1),
   'Bảy ngày làm việc. '+[3,5,2][v]+' ngày vắng liên tục dài nhất và '+[5,5,4][v]+' ngày cộng dồn.',
   'Ngày có đi làm cắt chuỗi liên tục. Các ngày vắng trong cùng khoảng vẫn được cộng.'),
  v=>p([
   'Ngày thứ ba có đi làm nên chuỗi dài nhất chỉ có 3 ngày. Chưa đủ 5 ngày làm việc liên tục tại điểm e khoản 1 Điều 36. Tuy vậy 2 + 3 = 5, đạt mốc cộng dồn 30 ngày tại khoản 4 Điều 125.',
   'Năm ngày đầu đủ cả hai mốc. Nếu công ty đơn phương chấm dứt theo điểm e khoản 1 Điều 36 thì khoản 3 miễn báo trước. Nếu chọn xử lý kỷ luật sa thải thì phải đi theo thủ tục kỷ luật. Hai mốc trùng nhau trong hồ sơ này, cách xử lý vẫn khác nhau.',
   'Hai lần vắng, mỗi lần hai ngày, cộng được bốn. Không đạt mốc 5 ngày theo cách tính nào. Cũng không có căn cứ để suy ra mốc 20 ngày cộng dồn trong 365 ngày.'
  ][v])+p('Khoản 4 Điều 125 còn có mốc <strong>20 ngày cộng dồn trong 365 ngày</strong> tính từ ngày đầu tự ý bỏ việc. Đủ số ngày mới chỉ kiểm xong một căn cứ. Xử lý kỷ luật còn cần chứng minh lỗi, tuân thủ trình tự và thời hiệu.')+
   thu('Bảng chỉ ghi “vắng 5 ngày trong tháng”. Từ đó đã kết luận công ty được đơn phương chấm dứt mà không báo trước chưa?', 'Chưa. Thiếu lịch làm việc để kiểm tra tính liên tục và thiếu lý do vắng. Cần xác minh cả giới hạn đối với quyền đơn phương chấm dứt, chẳng hạn các trường hợp tại Điều 37.'),
  canCu(ld('điểm e khoản 1 và khoản 3 Điều 36, Điều 37, tr. 16–17',16),ld('Điều 122–123, khoản 4 Điều 125, tr. 48–50',48)),
  chon('Bảng chấm công','Vắng hai ngày, đi làm, vắng ba ngày','Vắng năm ngày liên tiếp','Vắng hai đợt, mỗi đợt hai ngày'));


 const dem=[
  ['Ngày thường, chưa làm thêm ban ngày',150,100],
  ['Ngày thường, đã làm thêm ban ngày',150,150],
  ['Ngày nghỉ hằng tuần',200,200]
 ];
 const dong=x=>x.toLocaleString('vi-VN')+' đồng';
 add('SP1007','4.5','Cùng làm thêm từ 22 giờ đến 23 giờ, vì sao có thể lệch 5.000 đồng?',
  p('Trâm hưởng lương theo thời gian. Tiền lương giờ thực trả của công việc vào ngày làm việc bình thường đã xác định là 50.000 đồng. Tính mức tối thiểu cho đúng một giờ làm thêm ban đêm. Lịch làm thêm được giả định hợp lệ.'),
  v=>{
   const [nhan,a,b]=dem[v],m=50000;
   return bang(nhan,['Khoản trả cho một giờ','Tính trên mức nào?','Số tiền'],[
    ['Làm thêm',a+'% × 50.000',dong(a*m/100)],
    ['Làm đêm','30% × 50.000',dong(0.3*m)],
    ['Thêm 20%','20% × ('+b+'% × 50.000)',dong(0.2*b*m/100)],
    ['Tổng',(a+30+0.2*b)+'% × 50.000',dong((a+30+0.2*b)*m/100)]
   ],2)
  },
  v=>p('Điểm dễ tính nhầm nằm ở dòng thứ ba. Lấy 20% của <strong>tiền lương giờ ban ngày tương ứng</strong>. '+[
   'Hôm nay là ngày thường và trước 22 giờ Trâm chưa làm thêm ban ngày. Căn cứ là 100% lương giờ. Dòng này được 10.000 đồng.',
   'Trâm đã làm thêm ban ngày của chính ngày thường này, trước giờ làm thêm ban đêm. Căn cứ tối thiểu tăng lên 150% lương giờ. Dòng này từ 10.000 thành 15.000 đồng, còn hai dòng trên giữ nguyên.',
   'Nếu hôm nay là ngày nghỉ hằng tuần, căn cứ tối thiểu ở dòng này là 200% lương giờ. Dòng đầu cũng đổi hệ số nên tổng tăng lên 135.000 đồng.'
  ][v])+thu('Nếu 22–23 giờ chỉ là một giờ làm việc bình thường theo ca vào ngày thường, Trâm được trả tối thiểu bao nhiêu cho giờ đó?', 'Mức nền 50.000 đồng cộng tiền làm đêm 30% × 50.000 = 15.000 đồng, tổng 65.000 đồng. Hai khoản riêng cho làm thêm không phát sinh.'),
  canCu(ld('Điều 98, tr. 40 và Điều 106, tr. 42',40),vanBan('nd','khoản 1 Điều 55–57, nhất là điểm b1, b2 khoản 1 Điều 57, tr. PDF 50–53',53)),
  chon('Loại ngày và việc làm thêm trước giờ đêm',...dem.map(t=>t[0])));

 add('SP1007','4.6','Đã sang ngày hôm sau, vì sao vẫn chưa thể đổi ca?',
  p('Hà làm việc theo ca và kết thúc ca cũ lúc 20 giờ 30. Công ty muốn chuyển Hà sang ca sáng hôm sau. Điều 110 dành ít nhất 12 giờ nghỉ trước khi chuyển ca. Chỉnh giờ bắt đầu ca mới để tìm thời điểm sớm nhất đạt riêng điều kiện này.'),
  i=>{const v=i+7;return hinh(196,
   txt(255,29,'Khoảng nghỉ qua nửa đêm',ink,22,640)+
   left(16,65,'20 giờ 30',ink,20)+txt(154,65,'0 giờ',ink,20)+right(16+477*(v+4)/13,65,v+' giờ 30',ink,20)+
   day(16,79,477,45,[[3.5,'3,5 giờ'],[v+0.5,(v+',5 giờ')],[9-v,'']],13,[0,1,3])+
   o(16,140,477,44,(v+4)+' giờ nghỉ · '+(v<8?'còn thiếu '+(8-v)+' giờ':v===8?'vừa đủ 12 giờ':'dư 1 giờ'),v<8?2:0),
   'Nghỉ từ 20 giờ 30 đến '+v+' giờ 30 hôm sau, tổng cộng '+(v+4)+' giờ.',
   'Hai phần có số cộng lại thành khoảng nghỉ. Thanh đầy đủ dài 13 giờ.')},
  i=>{const v=i+7;return p('Từ 20 giờ 30 đến nửa đêm có 3 giờ 30 phút. Cộng thêm '+v+' giờ 30 phút được <strong>'+(v+4)+' giờ</strong>. Lấy thẳng 20 giờ 30 cộng 12 giờ cũng ra mốc sớm nhất là 8 giờ 30 hôm sau. Sang ngày mới không làm lại phép đếm.')+
   thu('Đổi câu hỏi sang lịch nghỉ lễ của người lao động Việt Nam. Vì sao ngày 24/11/2026 được nghỉ hưởng nguyên lương dù lúc ấy khoản 1 Điều 112 chưa liệt kê ngày này?', 'Điều 2 Nghị quyết 28/2026/QH16 có hiệu lực từ 01/07/2026 đã cho nghỉ ngày 24/11. Năm 2026 có 11 ngày trong Điều 112 và thêm ngày này, tổng 12. Từ 01/03/2027, Điều 112 bổ sung 27/7 và 24/11, thành 13 ngày. Chỉ tính 24/11 một lần. Đây là các ngày theo quy định, chưa cộng nghỉ hằng tuần, nghỉ bù hay phép năm.')},
  canCu(ld('Điều 110, khoản 1 Điều 112, tr. 44',44),vanBan('nq28','Điều 2, hiệu lực từ 01/07/2026'),vanBan('ld27','điểm a khoản 8 Điều 1 và khoản 1 Điều 6, tr. 2 và 9, hiệu lực từ 01/03/2027',2)),
  chon('Hà bắt đầu ca khác lúc','7 giờ 30','8 giờ 30','9 giờ 30'));

 add('SP1007','4.7','Bồi thường 7 triệu có đồng nghĩa trừ ngay 7 triệu vào lương?',
  p('Minh sơ suất làm hỏng thiết bị. Đã xác định đúng trình tự rằng Minh phải bồi thường 7 triệu đồng theo khoản 1 Điều 129. Mỗi tháng, sau khi trích đủ bảo hiểm và thuế theo khoản 3 Điều 102, căn cứ khấu trừ còn 8 triệu đồng. Giả sử mỗi tháng trừ mức cao nhất được phép cho đến khi trả đủ.'),
  ()=>bang('Theo dõi khoản còn phải trả, đơn vị triệu đồng',['Tháng','Còn đầu tháng','Trừ trong tháng','Còn cuối tháng'],[
   ['1','7','2,4','4,6'],
   ['2','4,6','2,4','2,2'],
   ['3','2,2','2,2','0']
  ],2),
  ()=>p('Giới hạn <strong>mỗi tháng</strong> là 30% × 8 = 2,4 triệu đồng. Tháng thứ ba chỉ còn nợ 2,2 triệu nên dừng ở 2,2. Kiểm ngược bằng 2,4 + 2,4 + 2,2 = 7. Người lao động có quyền biết lý do bị khấu trừ.')+
   p('Muốn xác định <strong>tổng mức bồi thường</strong> ban đầu phải quay về Điều 129. Trường hợp do sơ suất, thiệt hại không nghiêm trọng và giá trị không quá 10 tháng lương tối thiểu vùng áp dụng tại nơi làm việc thì mức bồi thường nhiều nhất là 3 tháng tiền lương. Đó là trần, chưa phải số phải trả trong mọi vụ.')+
   thu('Nếu riêng tháng thứ hai, căn cứ khấu trừ giảm còn 6 triệu, cuối tháng đó còn phải trả bao nhiêu?', 'Tháng đầu còn 4,6 triệu. Tháng thứ hai chỉ trừ tối đa 30% × 6 = 1,8 triệu. Cuối tháng còn 4,6 − 1,8 = 2,8 triệu đồng. Không lấy lại 2,4 triệu theo bảng cũ.'),
  canCu(ld('Điều 102, tr. 41',41),ld('khoản 1 Điều 129 và Điều 130, tr. 51',51)));

 const thanNhan=[
  ['Con 12 tuổi','Đủ điều kiện hưởng hằng tháng.','Xét quyền của con theo Điều 86–87.'],
  ['Chỉ có con 25 tuổi','Con không suy giảm khả năng lao động.','Còn thân nhân, dù không có ai đủ điều kiện hưởng hằng tháng.'],
  ['Không có thân nhân theo luật','Đã kiểm đủ cả khoản 7 Điều 3.','Tiền tuất một lần được giải quyết theo pháp luật thừa kế.']
 ];
 add('SP1007','4.8','Tiền tuất và tiền trong tài khoản của người chết có cùng cách chia?',
  p('Ông T chỉ tham gia bảo hiểm xã hội bắt buộc, đã nghỉ hưu và đang hưởng lương hưu khi mất vào tháng 10/2026. Ông có 180 triệu đồng tiền gửi riêng. Gia đình hỏi thêm về chế độ tử tuất của bảo hiểm xã hội (BHXH). Hãy tách khoản đã thuộc về ông lúc còn sống khỏi quyền phát sinh cho thân nhân khi ông mất.'),
  v=>bang('Ba hồ sơ độc lập · Dòng đang xét được đánh dấu',['Hồ sơ','Dữ kiện quyết định','Đọc tiếp thế nào?'],thanNhan,v),
  v=>p('Theo Điều 612 Bộ luật Dân sự, 180 triệu tiền gửi riêng thuộc di sản như ở mục 3.7. '+[
   'Con 12 tuổi có người trực tiếp nuôi dưỡng, đủ điều kiện và hưởng tuất hằng tháng. Theo khoản 1 Điều 87, mức của con là 50% mức tham chiếu. Khoản này thuộc quyền của con. Không cộng vào 180 triệu để chia giữa những người thừa kế.',
   'Con đẻ 25 tuổi vẫn là thân nhân theo khoản 7 Điều 3. Hồ sơ này không có ai thuộc diện hưởng tuất hằng tháng nên xét tuất một lần theo điểm b khoản 2 Điều 88. Chưa thể viện điểm d chỉ vì con đã trưởng thành.',
   'Chỉ ở hồ sơ xác nhận không còn thân nhân theo khoản 7 Điều 3 mới dùng điểm d khoản 2 Điều 88. Luật BHXH dẫn sang pháp luật thừa kế để giải quyết trợ cấp tuất một lần. Cần thêm dữ kiện về người thừa kế mới chia được.'
  ][v])+thu('Giấy xác nhận chỉ ghi “không có thân nhân hưởng tuất hằng tháng”. Vậy đã đủ để áp dụng pháp luật thừa kế cho trợ cấp tuất một lần chưa?', 'Chưa. Cần hỏi còn ai thuộc nhóm thân nhân tại khoản 7 Điều 3 hay không. Ví dụ một người con đã trưởng thành có thể vẫn thuộc nhóm này dù không đủ điều kiện nhận tuất hằng tháng.'),
  canCu(vanBan('bh','khoản 7 Điều 3, điểm b khoản 1, các điểm a và b khoản 2 Điều 86, khoản 1 Điều 87, điểm b khoản 1 và điểm b, d khoản 2 Điều 88'),d2('Điều 612, tr. 58',58),vanBan('bh27','Điều 2, tr. 9, hiệu lực từ 01/03/2027 và quy định chuyển tiếp',9),'Giả định hồ sơ đã được giải quyết trong năm 2026. Mỗi trường hợp chỉ xét chế độ đã nêu.'),
  chon('Tình trạng thân nhân',...thanNhan.map(t=>t[0])));


 // 5. Ngày tháng trong hồ sơ là dữ kiện. Các tình huống từ tháng 4/2027 là giả định.
 const moi=(muc,tr)=>vanBan('hs27',muc,tr);
 const sauMoc=(...links)=>canCu(...links,moi('khoản 1 Điều 414, tr. 262, hiệu lực chung từ 01/03/2027',262));
 const dotHoSo=[
  ['Đang giải quyết nguồn tin','Quyết định không khởi tố vụ án.'],
  ['Đã khởi tố, đang điều tra','Đình chỉ theo quy định.'],
  ['Đã kết án, đang chấp hành hình phạt','Miễn chấp hành phần hình phạt còn lại.']
 ];
 add('SP1007','5.1','Ngày nào làm thay đổi cách xử lý một hồ sơ đang mở?',
  p('Ngày 18/12/2026, lớp đọc một hồ sơ về hành vi xảy ra hồi tháng 8. Giả định đã đối chiếu đầy đủ và xác nhận hành vi là tội phạm theo Bộ luật Hình sự (BLHS) 2015 đã sửa đổi, nhưng BLHS 2026 không còn quy định đó là tội phạm. Trường hợp này đúng điểm c khoản 11 Điều 1 Nghị quyết 54/2026/QH16.'),
  v=>bang('Ba ngày cần đánh dấu và hồ sơ ngày 18/12',['Mốc','Điều mốc đó cho biết'],[
   ['20/11/2026','Quốc hội thông qua BLHS 2026.'],
   ['03/12/2026','Chủ tịch nước công bố bộ luật. Nghị quyết 54 có hiệu lực.'],
   ['18/12/2026',dotHoSo[v][0]+'. '+dotHoSo[v][1]],
   ['01/03/2027','BLHS 2026 có hiệu lực chung theo Điều 414.']
  ],2),
  v=>p('Điểm c khoản 11 dẫn tới ngày <strong>công bố</strong>. Vì vậy đã phải xét quy định này vào 18/12. '+[
   'Hồ sơ mới ở giai đoạn giải quyết nguồn tin nên dùng quyết định không khởi tố. Chưa có vụ án đã khởi tố để đình chỉ.',
   'Vụ án đã được khởi tố và đang điều tra. Cụm “không khởi tố” không còn mô tả đúng việc cần làm. Phải đình chỉ.',
   'Bản án đã chuyển sang giai đoạn chấp hành. Trọng tâm là phần hình phạt còn lại. Điểm d còn quy định về án tích đối với hành vi này khi đủ điều kiện.'
  ][v])+thu('Nếu bản mới chỉ đổi số điều và vẫn quy định hành vi đó là tội phạm, chừng ấy có đủ để dùng điểm c không?', 'Chưa đủ. Cần so nội dung và kiểm tra các trường hợp loại trừ trách nhiệm hình sự mà điểm c nêu. Việc đổi số chưa chứng minh hành vi được bỏ khỏi phạm vi xử lý. Phải xét quy định chuyển tiếp thật sự áp dụng cho hồ sơ.'),
  canCu(vanBan('lenh','công bố BLHS ngày 03/12/2026, Công báo số 653, tr. 2'),vanBan('nq','điểm c, d khoản 11 Điều 1 và khoản 1 Điều 3, tr. 4–5',4),moi('Điều 414, tr. 262',262)),
  chon('Tình trạng hồ sơ ngày 18/12',...dotHoSo.map(a=>a[0])));

 add('SP1007','5.2','Từ đủ 14 đến dưới 16 tuổi, cần kiểm tra những gì ngoài ngày sinh?',
  p('N sinh ngày 18/08/2011. Hành vi được xét xảy ra ngày 20/06/2027. Trong bài giả định này đã biết chính xác điều và khoản áp dụng. Ta chỉ kiểm điều kiện tuổi theo khoản 2 Điều 12 BLHS 2026.'),
  v=>hinh(247,
   o(14,10,482,43,'20/06/2027 · N đã đủ 15, chưa đủ 16 tuổi')+
   cap(14,67,234,'Có trong danh sách?',v===2?'Điều 157 · không':'Điều 156 · có',v===2?2:0)+
   cap(262,67,234,'Mức cao nhất?',v===0?'7 năm tù':'15 năm tù',v===0?2:0)+
   rule(131,150,131,166,dim)+rule(379,150,379,166,dim)+rule(131,166,379,166,dim)+rule(255,166,255,184,dim)+
   o(14,184,482,48,['Thiếu điều kiện về loại tội phạm','Đạt hai điều kiện đang xét','Điều 157 ngoài danh sách đang xét'][v],v===1?0:2),
   'Hai điều kiện của người từ đủ 14 đến dưới 16 tuổi. '+['Chỉ đạt điều kiện về tên điều.','Đạt cả hai điều kiện.','Chỉ đạt điều kiện về loại tội.'][v],
   'Đọc tuổi tại ngày có hành vi. Hai ô giữa cùng phải đạt.'),
  v=>p('Tháng 6 vẫn trước sinh nhật tháng 8 của N. Khoản 2 Điều 12 đòi hỏi cả tội rất nghiêm trọng hoặc đặc biệt nghiêm trọng <strong>và</strong> điều luật có trong danh sách, trừ quy định khác của điều luật. ' +[
   'Khoản 2 Điều 156 về trộm cắp tài sản có mức cao nhất 7 năm. Điều 156 có tên, nhưng theo Điều 9 loại này chỉ là nghiêm trọng.',
   'Khoản 3 Điều 156 có mức cao nhất 15 năm. Đây là loại rất nghiêm trọng và Điều 156 có tên. Kết quả này mới giải quyết phần tuổi của chủ thể.',
   'Khoản 3 Điều 157 về lừa đảo chiếm đoạt tài sản có mức cao nhất 15 năm. Đủ mức rất nghiêm trọng, nhưng Điều 157 không nằm trong danh sách.'
  ][v])+thu('Nếu xét xử sau sinh nhật 16 tuổi thì có chuyển sang khoản 1 Điều 12 chỉ vì ngày xét xử muộn hơn không?', 'Không. Ngày xét xử không làm thay đổi tuổi lúc thực hiện hành vi. Cũng không dùng kết quả kiểm tuổi để thay cho chứng cứ về hành vi, năng lực trách nhiệm hình sự hoặc lỗi.'),
  sauMoc(moi('Điều 9 và khoản 2 Điều 12, tr. 5',5),moi('khoản 2, 3 Điều 156 và khoản 3 Điều 157, tr. 68–70',68)),
  chon('Điều khoản giả định','Khoản 2 Điều 156','Khoản 3 Điều 156','Khoản 3 Điều 157'));

 const hauQua=[
  ['Không có thêm lời khai','Chưa biết người đó thấy trước việc hỏng ruột máy hay không.'],
  ['Thấy trước, tin ngăn được','Vô ý vì quá tự tin đối với hậu quả hỏng ruột máy.'],
  ['Thấy trước và để mặc','Cố ý gián tiếp nếu đã nhận thức rõ tính nguy hiểm của hành vi và không mong nhưng có ý thức để mặc hậu quả này.'],
  ['Không thấy trước dù phải và có thể','Vô ý vì cẩu thả đối với hậu quả hỏng ruột máy.']
 ];
 add('SP1007','5.3','Biết trước vết xước có phải là biết trước hỏng cả máy?',
  p('Trong biên bản lập tháng 12/2026, kỹ thuật viên nói đã nghĩ vỏ máy có thể bị xước. Sau sự cố, bộ phận bên trong lại hỏng. Chỉ xét thái độ với từng hậu quả, giả định các dữ kiện bổ sung đã được kiểm chứng.'),
  v=>bang('Ghi rõ hậu quả trước khi gọi tên dạng lỗi',['Hậu quả đang hỏi','Dữ kiện về nhận thức và thái độ'],[
   ['Xước vỏ','Đã thấy trước khả năng bị xước. Chưa biết người ấy muốn, để mặc hay tin sẽ tránh được.'],
   ['Hỏng ruột máy',hauQua[v][0]+'. '+hauQua[v][1]]
  ],1),
  v=>p([
   'Không chuyển cụm “đã nghĩ đến” ở dòng đầu sang dòng hai. Muốn phân biệt các dạng lỗi đối với phần bên trong phải hỏi về chính nguy cơ hỏng bộ phận đó.',
   'Người ấy thấy trước khả năng hỏng bên trong nhưng tin có thể ngăn được. Đây là điểm phân biệt với việc nhận thức rõ nguy cơ rồi chấp nhận để nó xảy ra.',
   'Dữ kiện quyết định là thái độ để mặc có ý thức. Chỉ câu “tôi không muốn hỏng máy” chưa giúp tách trường hợp này khỏi vô ý vì quá tự tin.',
   'Không dự liệu hậu quả chỉ trả lời câu hỏi thứ nhất. Bài đã xác nhận thêm cả nghĩa vụ phải thấy trước lẫn khả năng thấy trước trong hoàn cảnh cụ thể.'
  ][v])+thu('Nếu chưa từng nghĩ đến hỏng ruột máy và thực tế không thể thấy trước điều đó, thiệt hại rất lớn có đủ để kết luận cẩu thả không?', 'Không. Thiếu điều kiện có thể thấy trước. Với dữ kiện đã xác nhận, cần xét sự kiện bất ngờ. Việc hư hỏng và số tiền sửa máy không tự chứng minh lỗi hay một tội phạm.'),
  canCu(hs('Điều 10–11, tr. 5–6 và Điều 20, tr. 8',5),moi('đối chiếu Điều 10–11 và Điều 21, tr. 5 và 8, hiệu lực chung từ 01/03/2027',5),'Bài tập nhận diện dấu hiệu. Không định tội từ một biên bản.'),
  chon('Bổ sung về nguy cơ hỏng ruột máy',...hauQua.map(r=>r[0])));

 add('SP1007','5.4','Một bản án 7 năm có thể ứng với hai loại tội phạm?',
  p('Giả sử hành vi diễn ra tháng 4/2027, người thành niên bị tuyên 7 năm tù về một tội theo Điều 156 BLHS 2026. Đề giới hạn ở khoản 2 hoặc 3 và không có trường hợp xử dưới khung. Có thể xác định loại tội phạm chỉ từ 7 năm đã tuyên không?'),
  v=>hinh(240,
   txt(256,27,'Mức phạt tù trong từng khung · năm',ink,21,650)+
   left(12,84,'Khoản 2',ink,20)+o(138,53,135,45,'2 đến 7',v===2?3:0)+
   left(12,161,'Khoản 3',ink,20)+o(273,130,216,45,'7 đến 15',v===1?3:1)+
   rule(273,45,273,191,rust,3)+txt(273,219,'7 năm đã tuyên',rust,21,670),
   'Hai khoảng tù từ 2 đến 7 năm và từ 7 đến 15 năm cùng chứa mốc 7. '+['Chưa biết khoản.','Đã xác định khoản 2.','Đã xác định khoản 3.'][v],
   ['Vạch 7 năm là đầu mút chung của hai đoạn.','Khoản 2 có mức cao nhất 7 năm.','Khoản 3 có mức cao nhất 15 năm.'][v]),
  v=>p([
   'Cả hai khung đều chứa đúng 7 năm. Khoản 2 có mức cao nhất 7 năm nên thuộc loại nghiêm trọng. Khoản 3 có mức cao nhất 15 năm nên thuộc loại rất nghiêm trọng. Thiếu số khoản thì chưa phân biệt được.',
   'Vạch 7 nằm ở đầu bên phải của khung 2–7 năm. Dùng mức cao nhất là 7 năm, thuộc loại nghiêm trọng theo khoản 2 Điều 9.',
   'Vạch 7 nằm ở đầu bên trái của khung 7–15 năm. Phải đi tiếp đến đầu bên phải là 15 năm, thuộc loại rất nghiêm trọng theo khoản 3 Điều 9.'
  ][v])+thu('Nếu chỉ biết đã tuyên 8 năm, còn giữ các giới hạn ban đầu, có suy ra được khoản áp dụng không?', 'Có. Tám năm vượt trần khoản 2 và nằm trong khoản 3. Khi đó phân loại bằng 15 năm, mức cao nhất của khoản 3. Việc đề giới hạn hai khoản giúp phép loại trừ này có căn cứ.'),
  sauMoc(moi('khoản 2 và 3 Điều 9, tr. 5',5),moi('khoản 2 và 3 Điều 156, tr. 68–69',68)),
  chon('Dòng ghi khoản áp dụng','Chưa đọc được số khoản','Đã thấy khoản 2','Đã thấy khoản 3'));


 const nhom=[
  ['Hai người, có câu kết chặt chẽ','Thiếu số người theo Điều 18.'],
  ['Ba người, chỉ biết cùng cố ý','Chưa rõ câu kết, cơ cấu và tính ổn định.'],
  ['Ba người, đủ cơ cấu và tính ổn định','Đủ các dấu hiệu về nhóm theo giả định.']
 ];
 add('SP1007','5.5','Có hai người thì đã có thể phạm tội có tổ chức chưa?',
  p('Ba hồ sơ độc lập tháng 5/2027 đều xác nhận những người thành niên liên quan đủ điều kiện chủ thể, cố ý cùng thực hiện một tội. Có bạn đếm số người rồi dùng chung một kết luận cho Điều 17 và Điều 18 BLHS 2026.'),
  v=>bang('So ba câu hỏi khác nhau trên cùng hồ sơ',['Điều cần kiểm','Căn cứ','Hồ sơ đang xét'],[
   ['Đồng phạm','Từ hai người, cố ý cùng thực hiện một tội.','Có.'],
   ['Phạm tội có tổ chức','Có sự câu kết chặt chẽ giữa những người đồng phạm.',v===1?'Chưa rõ.':'Có.'],
   ['Nhóm tội phạm có tổ chức','Từ ba người, có cơ cấu, tổ chức chặt chẽ, tồn tại ổn định và phối hợp vì mục đích phạm tội chung.',nhom[v][1]]
  ],2),
  v=>p([
   'Khoản 2 Điều 17 không đặt thêm mốc ba người. Hai người có thể phạm tội có tổ chức khi đã xác định câu kết chặt chẽ. Điều 18 lại đòi hỏi nhóm có ít nhất ba người và thêm các dấu hiệu về tổ chức.',
   'Ba người là đủ về số lượng, song con số này chưa cho biết quan hệ giữa họ. Không tự điền “câu kết chặt chẽ” chỉ vì hồ sơ ghi cùng tham gia.',
   'Hồ sơ này xác nhận nhóm đã được thành lập, có cơ cấu, tổ chức chặt chẽ, tồn tại ổn định trong một khoảng thời gian và phối hợp nhằm thực hiện mục đích phạm tội chung. Từng dấu hiệu đều có dữ kiện tương ứng.'
  ][v])+thu('Nếu mới thành lập hoặc tham gia một nhóm đủ Điều 18 để thực hiện một tội cụ thể thuộc danh sách ở khoản 2 Điều 14, cần kiểm giai đoạn nào?', 'Với người thành niên đủ điều kiện, khoản 4 Điều 14 đặt vấn đề trách nhiệm về chuẩn bị phạm tội. Phải kiểm cả mục đích thực hiện tội cụ thể thuộc danh sách. Chưa có cơ sở gọi tội dự định là đã hoàn thành.'),
  sauMoc(moi('khoản 2, 4 Điều 14, khoản 1–2 Điều 17 và Điều 18, tr. 6–7',6)),
  chon('Dữ kiện về nhóm',...nhom.map(r=>r[0])));

 add('SP1007','5.6','Giấy cho phép thử nghiệm chứng minh được đến đâu?',
  p('Tháng 5/2027, một dự án thử công nghệ mới để xếp lịch vận tải gây thiệt hại tài sản. Đề đã xác định đúng loại nghiên cứu tại điểm a khoản 1 Điều 26 BLHS 2026. Nhóm đưa ra quyết định đồng ý cho thử nghiệm. Cần đọc thêm gì?'),
  v=>hinh(216,
   o(18,10,474,45,'Đã có quyết định cho phép bắt đầu',1)+
   cap(18,78,229,'Quy trình, quy định',v?'Tuân thủ đúng':'Chưa rõ',v?0:3)+
   cap(263,78,229,'Phòng ngừa',['Chưa rõ','Làm thiếu','Đủ biện pháp'][v],[3,2,0][v])+
   txt(255,196,['Cần thêm chứng cứ','Thiếu một điều kiện','Đủ hai điều kiện đang xét'][v],[dim,rust,green][v],21,650),
   'Xét tuân thủ thực tế và biện pháp phòng ngừa. '+['Hồ sơ chưa rõ.','Có thiếu sót đã xác minh.','Hai điều kiện đều đạt.'][v],
   'Giấy đồng ý chỉ trả lời việc được phép bắt đầu. Hai ô dưới nói về những gì đã diễn ra.'),
  v=>p([
   'Hồ sơ chưa cho biết cách dự án được thực hiện. Để trống thông tin khác với đã chứng minh có vi phạm. Tìm kết quả xác minh về cả tuân thủ và phòng ngừa.',
   'Dù phần tuân thủ quy trình đã được xác nhận, một biện pháp phòng ngừa cần thiết bị bỏ sót. Không đủ điều kiện loại trừ theo điểm a. Cũng chưa thể đi từ thiếu điều kiện này tới kết luận có tội.',
   'Dự án đã tuân thủ đúng quy trình, quy định và áp dụng đầy đủ các biện pháp phòng ngừa. Với đúng giả định ở điểm a và không có vướng mắc khác theo khoản 2, hành vi gây thiệt hại trong trường hợp này không phải tội phạm.'
  ][v])+thu('Nếu đề đổi thành một thử nghiệm có kiểm soát thuộc điểm b, có thể giữ y nguyên cột quy trình đã kiểm ở điểm a không?', 'Không. Phải kiểm theo các quy định riêng về thử nghiệm có kiểm soát, đồng thời vẫn phải xác định đã áp dụng đầy đủ biện pháp phòng ngừa. Đây là bài đọc chứng cứ, không đánh giá một công nghệ thực tế.'),
  sauMoc(moi('điểm a, b khoản 1 và khoản 2 Điều 26, tr. 9',9)),
  chon('Phần được xác minh','Mới có giấy đồng ý','Đúng quy trình, thiếu phòng ngừa','Đúng quy trình, đủ phòng ngừa'));

 add('SP1007','5.7','Đã qua một năm thử thách, có trừ một năm khỏi án tù không?',
  p('Một người thành niên bị phạt 2 năm tù và được hưởng án treo, thời gian thử thách 4 năm. Sau 1 năm thử thách xảy ra một trong ba việc dưới đây. Hai dòng đầu xét nghĩa vụ của người hưởng án treo theo Luật Thi hành án hình sự. Giả sử toàn bộ hành vi và bản án đều sau ngày 01/03/2027. Không có thời gian tạm giữ, tạm giam hoặc chấp hành tù cần khấu trừ.'),
  v=>bang('Đọc động từ ở khoản 4 Điều 68 BLHS 2026',['Trong thời gian thử thách','Hệ quả theo dữ kiện này'],[
   ['Cố ý vi phạm nghĩa vụ một lần','Chưa đạt điều kiện hai lần của quy định đang xét.'],
   ['Cố ý vi phạm nghĩa vụ hai lần','Tòa án có thể buộc chấp hành hình phạt tù của bản án đã cho hưởng án treo.'],
   ['Phạm tội mới, bị phạt thêm 3 năm tù','Tòa án buộc chấp hành hình phạt của bản án trước và tổng hợp với hình phạt của bản án mới.']
  ],v),
  v=>p([
   'Chỉ một lần cố ý vi phạm nghĩa vụ chưa đạt ngưỡng từ hai lần. Không tự đổi một lần vi phạm nghĩa vụ thành một tội mới.',
   'Hai lần đạt ngưỡng để Tòa án xem xét. Từ “có thể” rất quan trọng. Chưa có quyết định của Tòa án thì không kết luận chắc chắn người này phải chấp hành tù chỉ từ số lần.',
   'Tội mới đã được xác định. Năm thử thách đã qua không phải một năm đã chấp hành tù. Cộng 2 năm tù của bản án trước với 3 năm tù của bản án mới được 5 năm tù. Cũng không lấy 4 năm thử thách để cộng.'
  ][v])+thu('Nếu chỉ biết mức hình phạt là đúng 3 năm tù, đã kết luận chắc chắn được hưởng án treo chưa?', 'Ba năm vừa chạm trần ở khoản 1 Điều 68. Còn phải xem nhân thân, các tình tiết giảm nhẹ và nhận định của Tòa án về sự cần thiết phải chấp hành hình phạt tù.'),
  sauMoc(moi('khoản 1, 4 Điều 68, tr. 26',26),moi('điểm a khoản 1 Điều 58 và khoản 2 Điều 59, tr. 21–22',22)),
  chon('Việc phát sinh','Vi phạm nghĩa vụ một lần do cố ý','Vi phạm nghĩa vụ hai lần do cố ý','Tội mới, hình phạt 3 năm tù'));

 const nhanLai=[
  ['Bị giao nhầm','Điều 159','20 triệu đồng'],
  ['Nhận qua hợp đồng hợp pháp','Điều 158','10 triệu đồng'],
  ['Gian dối khiến chủ sở hữu giao tài sản','Điều 157','5 triệu đồng']
 ];
 add('SP1007','5.8','Cùng một máy ảnh 15 triệu, vì sao phải hỏi cách giao máy trước?',
  p('Tháng 4/2027, chủ sở hữu chưa nhận lại máy ảnh định giá 15 triệu đồng. Không có tình tiết làm thay đổi khung, không thuộc ngoại lệ về tài sản hay tiền sử vi phạm. So các ngưỡng thông thường ở khoản 1 của ba điều trong BLHS 2026.'),
  v=>bang('Chọn điều cần đọc bằng dữ kiện lúc nhận máy',['Máy đến tay người nhận thế nào?','Điều cần xét','Mốc giá trị thông thường'],nhanLai,v),
  v=>p([
   'Giao nhầm đưa ta đến hướng chiếm giữ trái phép tài sản. Mười lăm triệu dưới mốc 20 triệu. Theo giả định không có ngoại lệ, chưa đạt điều kiện giá trị ở khoản 1 Điều 159, kể cả khi chủ sở hữu đã yêu cầu nhận lại.',
   'Điều 158 về lạm dụng tín nhiệm có mốc 10 triệu nên giá trị đã đạt. Còn phải chứng minh hành vi chiếm đoạt thuộc điều luật. Chỉ có hợp đồng hợp pháp và quá hạn trả thì chưa đủ.',
   'Nếu chính sự gian dối dẫn đến việc giao máy, cần đọc Điều 157 về lừa đảo chiếm đoạt tài sản. Mười lăm triệu vượt mốc 5 triệu. Vẫn phải chứng minh hành vi chiếm đoạt và các dấu hiệu còn lại.'
  ][v])+thu('Nếu máy bị giao nhầm và có giá đúng 20 triệu, chỉ biết đến nay chưa nhận lại máy thì đã đủ để kết luận chiếm giữ trái phép chưa?', 'Chưa. Mốc giá trị chỉ giải quyết một điều kiện. Cần xem đã có yêu cầu nhận lại đúng quy định chưa và có việc cố tình không trả hoặc không giao nộp hay không. Thiếu chứng cứ không thể tự điền từ số tiền.'),
  sauMoc(moi('khoản 1 các điều 157, 158, 159, tr. 69–71',69)),
  chon('Dữ kiện lúc giao máy',...nhanLai.map(t=>t[0])));

 add('SP1007','5.9','Bị bắt, bị tạm giữ, bị can, bị cáo khác nhau ở giấy tờ nào?',
  p('Biên tập viên đang đọc bốn hồ sơ riêng. Cả bốn tư cách dưới đây thuộc nhóm <strong>người bị buộc tội</strong> theo điểm đ khoản 1 Điều 4 Bộ luật Tố tụng hình sự (BLTTHS). Mỗi dòng cho biết dữ kiện đủ để dùng một tên gọi. Không phải ai cũng đi qua cả bốn dòng.'),
  v=>bang('Bốn hồ sơ độc lập · '+(v?'việc mới trong tháng 4/2027':'việc trong tháng 12/2026'),['Hồ sơ ghi gì?','Tên gọi có căn cứ','Điều cần tra'],[
   ['A bị bắt quả tang. Hồ sơ chưa có quyết định tạm giữ.','Người bị bắt',v?'Điều 62':'Điều 58'],
   ['B bị bắt quả tang. Đã có quyết định tạm giữ đối với B.','Người bị tạm giữ',v?'Điều 63':'Điều 59'],
   ['Đã có quyết định khởi tố bị can đối với chính C.','Bị can',v?'Điều 64':'Điều 60'],
   ['Tòa án đã quyết định đưa D ra xét xử.','Bị cáo',v?'Điều 65':'Điều 61']
  ],1),
  v=>p('Hồ sơ B có thêm <strong>quyết định tạm giữ</strong>. Chỉ biết việc bắt thì chưa suy ra có quyết định ấy. Hãy đọc đúng chữ “tạm giữ” để tránh nhầm với “tạm giam”. Tương tự, quyết định khởi tố vụ án chưa cho biết đã khởi tố chính C.')+
   p((v?'Với vụ việc mới tháng 4/2027, tra Điều 14 và 16 BLTTHS 2026. ':'Tại 26/12/2026, tra Điều 13 và 15 BLTTHS 2015 đã sửa đổi. ')+'Trách nhiệm chứng minh thuộc cơ quan có thẩm quyền tiến hành tố tụng. Người bị buộc tội được coi là không có tội cho đến khi được chứng minh đúng trình tự, thủ tục và có bản án kết tội đã có hiệu lực pháp luật.')+
   thu('Một người bị tố giác và được mời làm việc, ngoài ra chưa có dữ kiện nào. Chữ “bị” đã đủ đưa người đó vào nhóm trên chưa?', 'Chưa. Cần xác định một trong bốn tư cách theo Điều 4. Riêng việc bị tố giác chưa cho thấy đã có việc bắt hay quyết định tương ứng. Người bị buộc tội có quyền chứng minh mình vô tội nhưng không phải gánh nghĩa vụ đó.'),
  canCu(vanBan('tt','điểm đ khoản 1 Điều 4, các điều 13, 15 và 57–61, tr. 3, 7–8 và 30–33',3),vanBan('tt27','điểm đ khoản 1 Điều 4, các điều 14, 16 và 61–65, tr. 2, 7 và 31–34',32),vanBan('tt27','Điều 526, tr. 252–253, hiệu lực chung 01/03/2027, có ngoại lệ riêng',252),vanBan('nqtt','điểm a, c khoản 1 Điều 1 và Điều 3, tr. 1–2 và 5, nếu vụ việc còn đang giải quyết',1)),
  chon('Mốc đọc hồ sơ','Tháng 12/2026','Vụ việc mới tháng 4/2027'));


})();

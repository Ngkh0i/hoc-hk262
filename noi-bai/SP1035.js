// SP1035 · Các tình huống tự đọc cho hệ không chuyên lý luận chính trị.
(()=>{
 'use strict';
 const {add,art,fig,p,ref,txt,left,right,rect,tip,trace,dot,rule,fmt,ink,dim,green,wash,paper,blue,fog,rust,tint,gold,wheat,line}=NOI_BAI;
 const self=(q,a)=>'<details class="nb-check"><summary>'+q+'</summary>'+p(a)+'</details>';
 const choose=(label,choices,value=0)=>({label,choices,value});
 const table=(title,head,rows)=>'<table class="sp1035-table"><caption>'+title+'</caption><thead><tr>'+head.map(s=>'<th scope="col">'+s+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const book=(ch,pages,slides,...extra)=>['Giáo trình Chủ nghĩa xã hội khoa học, hệ không chuyên, bản 2019, tr. '+pages,'BK CNXHKH, chương '+ch+', trang chiếu '+slides,...extra];
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');



 // Chương 1
 add('SP1035','1.1','Một tờ báo công nhân cho ta biết những gì?',
  p('Số báo cũ có bài bàn về quyền học nghề và một mẩu tin về lớp học tối ở bến cảng. Một bạn dùng cả hai để viết “công nhân đã cùng nhau tổ chức lớp”. Hãy tìm xem ai đã làm gì trong từng đoạn của số báo giả định này.'),
  v=>table('Hai đoạn cùng xuất hiện trên một trang báo',['Vị trí','Nội dung'],[
   ['Xã luận','Người làm ca muộn cần có cơ hội học nghề.'],
   ['Tin ở cảng',v?'Đại diện các tổ thợ đề nghị mở lớp vào tối thứ tư.':'Các tổ thợ góp tiền thuê phòng. Tối qua, 18 người đã dự buổi học đầu.']
  ]),
  v=>p(v?'Bản tin mới đủ căn cứ để viết “đã có kiến nghị”. Việc gửi kiến nghị cũng là hành động tập thể. Tuy vậy, câu “đã tổ chức lớp” cần thêm một dấu vết khác, chẳng hạn sổ điểm danh buổi đầu.':'Xã luận cho biết một quan điểm. Bản tin nêu việc góp tiền và một buổi học đã diễn ra, nên có căn cứ mô tả hoạt động tập thể trong trường hợp này. Muốn gọi đó là một phong trào rộng khắp, phải tìm thêm tin ở nơi khác và trong nhiều kỳ.')+
   p('Nếu người nghiên cứu hỏi vì sao giai cấp công nhân có khả năng tổ chức để cải biến xã hội, họ đang đặt một câu hỏi lý luận của <strong>chủ nghĩa xã hội khoa học theo nghĩa hẹp</strong>. Nghĩa rộng bao quát cả hệ thống lý luận Mác – Lênin. Hai nghĩa ấy nói về phạm vi học thuyết. Một lớp học riêng lẻ cũng chưa cho biết chế độ xã hội của cả nước.')+
   self('Một bản tin sau buổi đầu ghi 18 người thực dự. Nếu tìm thấy danh sách 25 người đăng ký, có thể sửa số người thực dự thành 25 không?','Không. Đăng ký cho biết dự định tham gia. Muốn sửa số người thực dự, cần bằng chứng về chính buổi học ấy, chẳng hạn danh sách có mặt đã đối chiếu.'),
  book(1,'7, 23','14–16, 56'),choose('Đổi mẩu tin ở cảng',['Tin sau buổi đầu','Tin trước buổi đầu']));

 add('SP1035','1.2','Hai khu bầu cử đều có một ghế, đã cân chưa?',
  p('Trong phong trào Hiến chương ở Anh, công nhân đòi các khu bầu cử có quy mô ngang nhau. Thử đặt mình vào một phố thợ. Khu bên kia sông cũng bầu một nghị sĩ, nhưng số cử tri có thể khác hẳn.'),
  v=>{
   const a=v?4:2,b=v?4:6;
   const row=(y,name,n)=>left(8,y,name,ink,18)+many(n,i=>dot(25+28*i,y+28,9,blue))+tip(190,y+28,221,y+28,dim)+rect(232,y+8,80,40,wash,4,green)+txt(272,y+34,'1 ghế',ink,17);
   return fig(art(168,row(24,'Khu A · '+fmt(a*1000)+' cử tri',a)+rule(8,88,312,88,line,1.5)+row(110,'Khu B · '+fmt(b*1000)+' cử tri',b),'Khu A có '+a+' nghìn cử tri và khu B có '+b+' nghìn. Mỗi khu bầu một người.',320),'Mỗi chấm ứng với 1.000 cử tri. Số liệu minh họa, tổng cộng 8.000 cử tri và hai ghế.');
  },
  v=>p(v?'Sau khi chia lại địa bàn, mỗi nghị sĩ đại diện cho một khu có 4.000 cử tri. Phép so sánh này chưa cho biết ai đủ điều kiện đi bầu và ai có thể ứng cử.':'Ở khu B, 6.000 người cùng bầu một ghế. Số cử tri trên mỗi ghế gấp ba khu A. Đếm riêng số ghế sẽ bỏ qua chênh lệch ấy.')+
   p('Đòi sửa cách phân chia khu bầu cử là một <strong>yêu sách chính trị</strong> vì nó tác động tới cách hình thành cơ quan đại diện. Hoàn cảnh lao động có thể khiến người thợ cùng hành động. Để phân loại yêu sách, hãy đọc điều họ muốn thay đổi.')+
   self('Nếu trả thêm tiền cho một ngày làm tại xưởng và trả thù lao cho nghị sĩ đều liên quan đến tiền, vì sao phải xếp riêng?','Khoản đầu thay đổi tiền công trong quan hệ lao động. Khoản sau giúp người không có nguồn sống riêng có thể đảm nhận chức vụ đại diện, nên thuộc nhóm cải cách nghị viện.'),
  book(1,'8','20–23',['https://www.parliament.uk/about/living-heritage/evolutionofparliament/2015-parliament-in-the-making/get-involved1/2015-banners-exhibition/ross-sinclair/1838-peoples-charter-gallery/','Quốc hội Anh, sáu yêu sách trong Hiến chương năm 1838']),
  choose('Giữ hai ghế, đổi ranh giới',['Hai khu ban đầu','Chia đều cử tri']));

 add('SP1035','1.3','Có bản thảo trước năm 1848 thì đã là nguồn trực tiếp?',
  p('Người biên tập định ghi dưới tủ sách “Mác và Ăngghen đã đọc sách của Darwin trước khi công bố Tuyên ngôn”. Kiểm tra chú thích đó bằng ba mốc, rồi thử thay từ “sách” bằng “bản thảo”.'),
  ()=>fig(art(231,
    rule(81,27,81,193,dim,2)+
    right(65,34,'1844',ink,18)+dot(81,28,6,blue)+left(100,25,'Darwin nói đến',ink,17)+left(100,48,'bản thảo trong thư',ink,17)+
    right(65,109,'2/1848',ink,17)+dot(81,103,6,green)+left(100,100,'Tuyên ngôn được',ink,17)+left(100,123,'công bố',ink,17)+
    right(65,188,'11/1859',ink,16)+dot(81,182,6,blue)+left(100,179,'Nguồn gốc các loài',ink,17)+left(100,202,'ra mắt lần đầu',ink,17),
    'Thư năm 1844 có trước Tuyên ngôn tháng 2 năm 1848. Sách của Darwin ra mắt tháng 11 năm 1859.',320),'Các mốc xếp theo thứ tự. Khoảng cách trong hình không theo số năm.'),
  ()=>p('Bản in đầu của <em>Nguồn gốc các loài</em> ra sau Tuyên ngôn. Còn bức thư ngày 5/7/1844 cho biết Darwin đã có bản thảo. Thay chữ “sách” bằng “bản thảo” giải được vướng mắc về thứ tự thời gian, nhưng vẫn thiếu chứng cứ cho thấy hai tác giả đã tiếp cận bản thảo ấy.')+
   p('Khi xếp các thành tựu khoa học trong thế kỷ XIX cạnh nhau, giáo trình đang giúp ta nhìn bối cảnh tư duy của một thời kỳ. Khẳng định một tác phẩm là <strong>nguồn trực tiếp</strong> của một văn bản cụ thể đòi hỏi bằng chứng chặt hơn.')+
   self('Nếu tìm được thư bình luận cuốn sách vào năm 1860, có thể dùng nó cho việc gì?','Có thể nghiên cứu cách người viết thư tiếp nhận cuốn sách sau khi sách ra đời. Riêng bức thư ấy chưa chứng minh ảnh hưởng đối với văn bản công bố năm 1848.'),
  book(1,'8–11','36–39, 45–48',['https://www.darwinproject.ac.uk/letters/favourite-letters/my-most-solemn-request-emma-darwin-5-july-1844','Đại học Cambridge, thư Darwin gửi Emma ngày 5/7/1844'],['https://www.darwinproject.ac.uk/learning-resources/timeline','Dự án thư từ Darwin, mốc 24/11/1859']));

 add('SP1035','1.4','Giá trị sản phẩm tăng, phần thặng dư có tăng theo?',
  p('Xét một mô hình đơn giản của học thuyết giá trị thặng dư. Trong mỗi ca, lao động tạo ra 120 đơn vị giá trị mới. Giá trị sức lao động là 75 đơn vị. Thay một lô vật liệu khác và giữ hai số này cố định.'),
  v=>{
   const c=v?120:60,m=120-75;
   return fig(art(202,
    txt(160,24,'Toàn bộ sản phẩm · '+(c+120),ink,18)+
    rect(16,42,c,39,fog,0,blue)+rect(16+c,42,75,39,wash,0,green)+rect(91+c,42,m,39,wheat,0,gold)+
    txt(16+c/2,68,c,ink,18)+txt(53.5+c,68,'75',ink,18)+txt(113.5+c,68,m,ink,18)+
    trace('M'+(16+c)+' 88 v8 h120 v-8',green,2)+txt(76+c,118,'Mới · 120',green,17)+
    left(16,151,c+' chuyển từ vật liệu',ink,17)+left(16,179,'Trong 120, có '+m+' phần thặng dư',ink,17),
    'Tổng '+(c+120)+' gồm '+c+' chuyển từ vật liệu và 120 giá trị mới. Trong 120 có 75 bù giá trị sức lao động và '+m+' thặng dư.',320),'Độ dài các đoạn cùng một thang. Giả sử vật liệu là nguồn giá trị chuyển vào duy nhất.');
  },
  v=>p((v?'Tổng tăng từ 180 lên 240. Toàn bộ 60 tăng thêm nằm ở phần giá trị vật liệu chuyển vào.':'Tổng bằng 60 + 120 = 180. Nếu lấy 180 trừ ngay 75, ta còn giữ cả 60 đơn vị giá trị đã có sẵn trong vật liệu.')+' Tách phần chuyển vào trước, rồi tính <strong>120 − 75 = 45</strong>. Đây là phần thặng dư theo giả định của mô hình.')+
   p('Phép tính giúp giải thích một quan hệ kinh tế. Muốn trả lời giai cấp nào có vai trò cải biến xã hội, cần chuyển sang luận điểm về sứ mệnh lịch sử và xem các điều kiện thực hiện ở chương 2.')+
   self('Nếu chỉ còn số tổng là 210, giá trị sức lao động là 75 và phần thặng dư là 45, khôi phục phần chuyển vào thế nào?','Phần mới là 75 + 45 = 120, nên phần chuyển vào là 210 − 120 = 90. Các đại lượng cùng đơn vị giá trị. Chưa thể suy ra lợi nhuận kế toán của xưởng.'),
  book(1,'11–12','45–48',['https://www.marxists.org/archive/marx/works/1867-c1/ch09.htm','C. Mác, Tư bản, quyển I, bản tiếng Anh, chương IX, mục 1']),
  choose('Giá trị vật liệu đã chuyển vào',['60 đơn vị','120 đơn vị']));

 add('SP1035','1.5','Hai bản tổng kết thiếu tên tổ, còn biết được gì?',
  p('Trong 8 tổ thợ, 5 tổ đã gửi đề nghị đổi giờ học và 4 tổ được học vào giờ mới. Hai danh sách mất tên. Người viết báo cáo cho rằng cả 4 tổ đổi giờ đều đã gửi đề nghị. Hãy thử xếp các dấu vào cùng 8 cột để xem kết luận có bắt buộc không.'),
  v=>fig(art(158,
    left(4,33,'Tổ',ink,17)+left(4,76,'Gửi đơn',ink,16)+left(4,116,'Đổi giờ',ink,16)+
    many(8,i=>{
     const x=88+i*30,hit=i>=5-v&&i<5;
     return (hit?rect(x-13,6,26,125,wash,5,green):'')+txt(x,33,i+1,ink,17)+
       (i<5?dot(x,70,8,blue):rule(x-5,70,x+5,70,dim))+
       (i>=5-v&&i<9-v?rect(x-7,103,14,14,rust,1):rule(x-5,110,x+5,110,dim));
    })+txt(160,151,'Có cả hai dấu ở '+v+' cột',green,17),
    'Một cách xếp giả định với 5 tổ gửi đơn và 4 tổ đổi giờ, trong đó '+v+' tổ có cả hai dấu.',320),'Chấm trên ghi tổ gửi đề nghị, ô vuông dưới ghi tổ đổi giờ. Mã tổ chỉ dùng để thử cách xếp.'),
  v=>p(['','Chỉ còn 3 tổ ngoài danh sách gửi đơn. Đặt 3 trong số 4 dấu đổi giờ ở đó thì vẫn phải đặt dấu thứ tư vào một tổ có đơn. Vậy ít nhất một tổ có cả hai dấu.','Hai cột có đủ dấu cũng hợp lệ. Còn hai tổ được đổi giờ dù chưa gửi đơn và một tổ không có dấu nào.','Ba tổ vừa gửi đơn vừa đổi giờ. Một tổ được đổi giờ mà chưa gửi đơn. Cả hai tổng đầu bài vẫn giữ nguyên.','Có thể đặt đủ 4 dấu đổi giờ dưới các tổ đã gửi đơn. Đây là số lớn nhất vì chỉ có 4 tổ được đổi giờ.'][v])+
   p('Báo cáo đã chọn một khả năng trong khoảng <strong>1 đến 4</strong>. Muốn biết số thật cần ghép hai danh sách theo cùng mã tổ. Muốn nói việc gửi đơn làm giờ học thay đổi, còn cần tìm hiểu cách nhà trường xét đơn và những lý do khác khiến lịch đổi.')+
   self('Nếu bổ sung tin có đúng hai tổ không thuộc danh sách nào, suy ra mấy tổ có cả hai dấu?','Có 8 − 2 = 6 tổ mang ít nhất một dấu. Hai hàng có 5 + 4 = 9 dấu. Đặt một dấu vào mỗi cột đã có tên trong ít nhất một danh sách thì còn 3 dấu. Mỗi dấu còn lại phải nằm trong một cột đã có dấu. Vậy có 3 tổ trùng.'),
  book(1,'23–24','56–57'),{label:'Thử thay số tổ có cả hai dấu',low:1,high:4,step:1,value:1});


 // Chương 2
 add('SP1035','2.1','Có nên ghi nghề của cả nhà theo tên chủ xưởng?',
  p('Trong một gia đình, mẹ và con cùng biết vận hành máy cắt vải. Mẹ sở hữu xưởng may, thuê thợ và quyết định mua thiết bị. Còn người con làm gì? Thử thay hồ sơ của người con trong cuộc khảo sát giả định này.'),
  v=>table('Ghi riêng công việc và quan hệ sản xuất',['Người','Việc làm','Căn cứ về vị trí'],[
   ['Mẹ','Điều hành xưởng may','Làm chủ xưởng và thuê lao động'],
   ['Con',v?'Thỉnh thoảng chạy máy giúp mẹ':'Vận hành máy ở nhà máy khác',v?'Chưa rõ quyền sở hữu và nguồn sống':'Làm thuê, sống bằng lương, không sở hữu nhà máy']
  ]),
  v=>p(v?'Biết chạy máy là bằng chứng về kỹ năng. Một vài buổi phụ việc chưa cho biết người con sống bằng gì, có làm thuê thường xuyên hay cùng mẹ sở hữu cơ sở. Nên để ngỏ việc phân loại cho tới khi có thêm dữ liệu.':'Người con tham gia sản xuất công nghiệp và sống bằng việc bán sức lao động cho chủ nhà máy. Hai dữ kiện này phù hợp với trường hợp công nhân làm thuê được phân tích trong chương. Người mẹ trực tiếp điều khiển máy vài buổi cũng vẫn là chủ cơ sở trong hồ sơ đã cho.')+
   p('Chương 7 gọi quan hệ mẹ con là quan hệ gia đình. Chương này cần biết <strong>từng người tham gia sản xuất thế nào</strong>. Lấy thông tin về một thành viên để điền cho cả nhà sẽ làm mất khác biệt ấy.')+
   self('Nếu trên phiếu chỉ có dòng “hưởng lương”, nên hỏi thêm điều gì trước khi xếp nhóm?','Hãy hỏi công việc cụ thể có gắn với sản xuất hay dịch vụ mang tính công nghiệp không, người đó làm cho ai và có quyền gì đối với tư liệu sản xuất chủ yếu.'),
  book(2,'28–30, 40','14–17',['https://tulieuvankien.dangcongsan.vn/van-kien-tu-lieu-ve-dang/hoi-nghi-bch-trung-uong/khoa-x/nghi-quyet-so-20-nqtw-ngay-28012008-hoi-nghi-lan-thu-sau-ban-chap-hanh-trung-uong-dang-khoa-x-ve-tiep-tuc-xay-dung-giai-609?categoryId=104000072','Nghị quyết 20-NQ/TW năm 2008, đoạn đầu về giai cấp công nhân Việt Nam']),
  choose('Hồ sơ người con đã trưởng thành',['Làm ở nơi khác','Phụ việc tại nhà']));

 add('SP1035','2.2','Xưởng giảm hàng lỗi, người thợ có thêm tiếng nói chưa?',
  p('Tại một xưởng gỗ giả định, công nhân cùng sửa mẫu hướng dẫn cho thợ mới. Trong hai lô cùng quy mô, số ghế phải sửa giảm. Khi tổng kết, nhóm muốn ghi nhận cả thay đổi về năng lực sản xuất, tinh thần tương trợ và quyền tham gia.'),
  v=>table('Đối chiếu từng điều muốn ghi nhận',['Dấu vết','Điều quan sát được'],[
   ['Sản phẩm','Cứ 100 ghế có 9 ghế phải sửa ở lô đầu và 4 ở lô sau.'],
   ['Cách học','Sau khi đợt tập huấn kết thúc, thợ lâu năm vẫn tự nguyện kèm thợ mới.'],
   ['Quyền tham gia',v?'Đại diện do thợ bầu có quyền biểu quyết về kế hoạch đào tạo của xưởng.':'Quản đốc kể lại kết quả cho thợ sau khi kế hoạch đã được quyết định.']
  ]),
  v=>p('Tỷ lệ phải sửa giảm 5 điểm phần trăm, một dấu hiệu về kết quả <strong>kinh tế</strong>. Muốn quy kết quả cho lớp học, còn phải so độ khó của hai lô. Việc tiếp tục giúp nhau cho thấy một giá trị đang đi vào cách làm hằng ngày, gợi đến mặt <strong>văn hóa – tư tưởng</strong>.')+
   p(v?'Ở dòng cuối có thêm quyền biểu quyết qua đại diện. Đó là một dấu hiệu để bàn về mặt <strong>chính trị – xã hội</strong> qua quyền tham gia tại xưởng. Muốn kết luận quyền đó thay đổi so với trước, còn phải biết quy chế cũ.':'Dòng cuối mới xác nhận thợ được báo tin. Muốn xem mặt <strong>chính trị – xã hội</strong> qua quyền tham gia, hãy tìm xem thợ được đề xuất, biểu quyết hay giám sát đến đâu. Quy mô một xưởng chỉ minh họa cách đặt câu hỏi về quyền lực.')+
   self('Nếu chuyển sang chương 5 và biết lối vào lớp quá hẹp khiến một số người dùng xe lăn không thể dự, cần đánh giá gì?','Cần kiểm cơ hội tiếp cận giáo dục và đào tạo của các nhóm. Đó là một vấn đề văn hóa – xã hội của sự phối hợp. Số ghế phải sửa chỉ cho biết chất lượng sản phẩm.'),
  book(2,'30–32, 38–39','22–26, 40–42'),choose('Dòng cuối trong biên bản',['Thông báo kết quả','Biểu quyết qua đại diện']));

 add('SP1035','2.3','Chung đường truyền đã đủ để có tiếng nói chung?',
  p('Ba phân xưởng cách nhau hàng chục kilômét. Cả ba phải theo cùng một lịch giao hàng. Khi một nơi xin đổi giờ nghỉ, hai nơi kia cũng bị ảnh hưởng. Điều gì khiến họ cần phối hợp và điều gì cho thấy họ đã tự tổ chức được?'),
  v=>{
   const link=v?green:blue;
   return fig(art(185,
    rect(59,8,202,43,v?wash:fog,6,link)+txt(160,35,v?'Nhóm đại diện':'Lịch giao hàng',ink,18)+
    many(3,i=>{
     const x=56+i*104;
     return (v?tip(x,119,108+52*i,53,link,2.2,8):tip(108+52*i,53,x,119,link,2.2,8))+
       rect(x-45,124,90,44,paper,5,link)+txt(x,152,'Xưởng '+('ABC'[i]),ink,17);
    }),v?'Mỗi xưởng cử người mang đề nghị của mình tới nhóm đại diện.':'Lịch chung ràng buộc cả ba xưởng.',320),
    v?'Mũi tên đi từ các xưởng lên nhóm họ cử ra. Mỗi xưởng đã bàn và gửi đề nghị riêng.':'Mũi tên đi từ lịch giao hàng tới từng xưởng. Bộ phận điều độ gửi cùng một lịch cho cả ba.');
  },
  v=>p(v?'Bây giờ có thêm bằng chứng về khả năng tự tập hợp và cử người đại diện. Ba đề nghị vẫn có thể khác nhau. Biên bản thảo luận và phương án ba bên chấp nhận sẽ giúp kiểm xem họ đã tìm được tiếng nói chung đến đâu.':'Việc làm của bên này ảnh hưởng bên kia tạo một <strong>cơ sở khách quan</strong> để họ liên kết. Dù cả ba đều nhận lịch, ta chưa biết công nhân có tự bàn bạc hay chỉ thực hiện phân công của bộ phận điều độ.')+
   p('Theo giáo trình, điều kiện chủ quan để thực hiện sứ mệnh lịch sử còn gồm sự trưởng thành của giai cấp, vai trò lãnh đạo của Đảng Cộng sản và sự liên minh với các lực lượng lao động khác. Câu chuyện ba xưởng chỉ cho thấy một phần năng lực tổ chức.')+
   self('Tăng số xưởng nối vào hệ thống từ ba lên sáu có đủ cho biết mức độ giác ngộ của công nhân đã tăng?','Chưa đủ. Số nơi kết nối chỉ đo quy mô mạng lưới. Muốn tìm hiểu nhận thức, cần hỏi người lao động về lợi ích chung và đối chiếu với cách họ cùng thảo luận, xử lý bất đồng.'),
  book(2,'33–36','27–32, 36'),choose('Theo dõi đường đi của thông tin',['Nhận lịch giao hàng','Gửi kiến nghị lên nhóm']));

 add('SP1035','2.4','Nhóm kỹ thuật chiếm phần lớn hơn mà lại ít người hơn?',
  p('Một xưởng in giả định có 100 lao động, trong đó 20 người làm việc kỹ thuật. Năm sau, tỷ trọng nhóm này tăng từ 20% lên 30%. Trước khi viết “xưởng đã tuyển thêm thợ kỹ thuật”, thử khôi phục số người từ quy mô từng năm.'),
  v=>{
   const total=v?100:60,k=total*3/10;
   const row=(y,name,t,c)=>left(8,y,name,ink,17)+right(312,y,c+' trên '+t+' người',ink,17)+
     rect(10,y+13,3*t,23,fog,0,blue)+rect(10,y+13,3*c,23,green,0);
   return fig(art(157,row(21,'Năm đầu · 20%',100,20)+row(89,'Năm sau · 30%',total,k),
    'Số người làm kỹ thuật từ 20 trên 100 thành '+k+' trên '+total+'.',320),'Cùng một thước đo số người. Đoạn đầu tô đậm là nhóm kỹ thuật, cả thanh là tổng lao động.');
  },
  v=>p(v?'Cùng có 100 người ở hai năm, nên 30% ứng với 30 người. Nhóm kỹ thuật tăng 10 người. Họ có thể chuyển từ vị trí khác trong xưởng. Muốn ghi “tuyển mới”, cần kiểm dòng vào từ bên ngoài.':'Năm sau có 60 × 30% = 18 người làm kỹ thuật. Tỷ trọng tăng 10 điểm phần trăm nhưng số người giảm 2. Điều này xảy ra vì quy mô toàn xưởng giảm nhanh hơn quy mô nhóm kỹ thuật.')+
   p('Chương 5 dùng tỷ trọng để mô tả cơ cấu. Với câu hỏi về <strong>trí thức hóa công nhân</strong> ở chương này, cần tìm thêm bằng chứng về tri thức mà công việc đòi hỏi và khả năng vận dụng của người lao động.')+
   self('Nếu 24 người làm kỹ thuật chiếm đúng 30% năm sau, cả xưởng có bao nhiêu người?','Mỗi 10% ứng với 8 người. Cả xưởng có 80 người. So với năm đầu, nhóm kỹ thuật tăng 4 người trong khi tổng lao động giảm 20.'),
  book(2,'36–38','38–39'),choose('Tổng lao động năm sau',['60 người','100 người']));

 add('SP1035','2.5','Vì sao hai đoạn tài liệu kể tên số lực lượng khác nhau?',
  p('Một nhóm sinh viên vẽ sơ đồ cho buổi thảo luận về công nghiệp hóa ở Việt Nam. Tờ thứ nhất ghi công nhân, nông dân và trí thức. Tờ thứ hai còn có doanh nhân. Trước khi gạch bớt một tên, hãy đọc câu hỏi phía trên mỗi tờ.'),
  ()=>table('Hai chỗ cần đọc cùng câu dẫn',['Tài liệu','Câu hỏi đang được trả lời'],[
   ['Cương lĩnh năm 2011, phần IV','Khi bàn về quyền lực nhà nước thuộc về nhân dân, liên minh nào được nêu làm nền tảng?'],
   ['Giáo trình, tr. 45–46','Xây dựng giai cấp công nhân lớn mạnh gắn với phát huy sức mạnh của những lực lượng nào?']
  ]),
  ()=>p('Ở dòng đầu, gọi đủ <strong>giai cấp công nhân, giai cấp nông dân và đội ngũ trí thức</strong>, dưới sự lãnh đạo của Đảng Cộng sản Việt Nam. Ở dòng sau, một giải pháp trong giáo trình còn nhắc tới đội ngũ doanh nhân. Giữ cả hai ghi chép, mỗi ghi chép đi cùng phạm vi của nó.')+
   p('Thử hình dung một vùng làm đồ gỗ. Người trồng rừng biết chất lượng gỗ từng lứa, công nhân biết chỗ hao vật liệu, kỹ sư đánh giá phương án thiết kế, doanh nhân tìm đầu ra. Nếu chỉ vẽ ba bên cho bản kế hoạch tiêu thụ cụ thể này, nhóm đã bỏ mất người phụ trách tìm khách hàng.')+
   self('Một doanh nhân tài trợ trọn kinh phí đào tạo. Từ đó có thể chuyển vị trí của đội ngũ trí thức trong sơ đồ thứ nhất sang người tài trợ không?','Không. Mức tài trợ nói về nguồn lực của một dự án. Muốn vẽ sơ đồ thứ nhất, cần đọc đoạn xác định nền tảng quyền lực nhà nước. Muốn phân công trong dự án, cần đọc nhiệm vụ của từng bên.'),
  book(2,'45–46','47, 53–54',['https://nvsk.vnanet.vn/cuong-linh-xay-dung-dat-nuoc-trong-thoi-ky-qua-do-len-chu-nghia-xa-hoi-bo-sung-phat-trien-nam-2011-1-174624.vna','Cương lĩnh bổ sung, phát triển năm 2011, phần IV, mục 2, bản đăng của TTXVN']));


 // Chương 3
 add('SP1035','3.1','Một quỹ học tập có làm thay đổi tỷ lệ chia theo lao động?',
  p('Một cộng đồng giả định có 100 phần sản phẩm quy đổi. Họ dành 16 phần để bù phương tiện đã dùng hết, 12 phần cho việc học và chia phần còn lại cho An và Bình theo lao động. Cứ An góp ba phần công thì Bình góp một phần. Mỗi người thuộc một hộ.'),
  v=>fig(art(214,
   left(10,23,'100 phần ban đầu',ink,18)+
   rect(10,35,48,37,fog,0,blue)+rect(58,35,36,37,wheat,0,gold)+rect(94,35,216,37,wash,0,green)+
   txt(34,60,16,ink,17)+txt(76,60,12,ink,17)+txt(202,60,72,ink,17)+
   trace('M94 78 v9 h216 v-9',green,2)+
   left(10,116,'72 phần chia theo lao động',ink,17)+
   rect(10,127,162,35,wash,0,green)+rect(172,127,54,35,fog,0,blue)+
   txt(91,151,'54',ink,17)+txt(199,151,'18',ink,16)+
   left(10,193,'Quỹ học · Hộ An '+(v?4:0)+', hộ Bình '+(v?8:12),ink,16),
   'Trích 16 phần để bù phương tiện, 12 cho việc học. An và Bình nhận 54 và 18 theo lao động. Quỹ học cấp thêm cho hai hộ lần lượt '+(v?'4 và 8':'0 và 12')+' phần.',320),
   'Hai thanh cùng thang. Thanh dưới tách 72 phần của thanh trên thành 54 phần cho An và 18 cho Bình. Hai khoản hỗ trợ học tập cộng lại bằng 12.'),
  v=>p('Ba phần góp của An và một phần của Bình tạo thành bốn phần góp. Mỗi phần góp ứng với 72 ÷ 4 = 18. Vậy An được 54, Bình được 18 theo lao động.')+
   p(v?'Kể cả hỗ trợ học tập, hộ An có 54 + 4 = 58, hộ Bình có 18 + 8 = 26 phần.':'Nếu cả quỹ học dành cho hộ Bình, nguồn lực tính cả hỗ trợ là 54 phần ở hộ An và 18 + 12 = 30 phần ở hộ Bình.')+
   p('Đổi cách cấp hỗ trợ chỉ đổi tổng nguồn lực của từng hộ. Theo cách phân tích giai đoạn thấp, phải tách khoản chung trước khi chia phần cá nhân theo lao động. Một quỹ xét nhu cầu học tập chưa chứng minh toàn xã hội đã ở giai đoạn cao.')+
   self('Thấy tổng hai hộ là 84 phần, một bạn định cộng thêm quỹ học để kiểm đủ 100. Sai ở đâu?','Trong 84 đã có 72 chia theo lao động và 12 hỗ trợ. Cần cộng lại 16 dùng để bù phương tiện, vì khoản ấy nằm ngoài nguồn lực được ghi cho hai hộ.'),
  book(3,'48–50','8–11',['https://www.marxists.org/archive/marx/works/1875/gotha/ch01.htm','C. Mác, Phê phán Cương lĩnh Gôta, phần I, các khoản khấu trừ']),
  choose('Hỗ trợ học tập theo nhu cầu',['Cấp cả 12 cho hộ Bình','Hộ An 4, hộ Bình 8']));

 add('SP1035','3.2','Một triển lãm có cả khách nước ngoài và nhiều cộng đồng trong nước',
  p('Ban tổ chức triển lãm dệt mời các nghệ nhân thuộc nhiều tộc người trong nước và một bảo tàng nước ngoài. Bản tổng kết muốn dùng sự kiện này để minh họa cả bình đẳng giữa các dân tộc trong một nước lẫn quan hệ hợp tác quốc tế. Cần đọc thêm gì ngoài danh sách khách mời?'),
  v=>table('Biên bản của cuộc triển lãm giả định',['Các bên','Việc đã làm'],[
   ['Hai bảo tàng','Bảo tàng trong nước và đối tác nước ngoài cùng tuyển chọn hiện vật, biên soạn danh mục.'],
   ['Các cộng đồng',v?'Đại diện từng cộng đồng cùng chọn hiện vật, duyệt tên gọi và có quyền đề nghị sửa chú thích.':'Nghệ nhân nhận vé mời khi toàn bộ hiện vật đã trưng bày xong.']
  ]),
  v=>p(v?'Ngoài sự hợp tác giữa hai bảo tàng, đã có chứng cứ về việc các cộng đồng cùng tham gia quyết định. Để đánh giá mức bình đẳng trong thực tế, có thể xem kiến nghị nào được tiếp thu và lý do từ chối từng đề nghị.':'Hai bảo tàng đã thực sự làm chung một việc qua biên giới. Với nghệ nhân trong nước, tấm vé mới cho biết họ được mời tới xem. Ta chưa biết ai có tiếng nói khi quyết định cách giới thiệu văn hóa của họ.')+
   p('Trong lý luận của chương, đây là hai phạm vi của một <strong>đặc trưng xã hội</strong>. Nếu câu hỏi chuyển thành “vì sao một hình thái xã hội mới có thể ra đời”, phải xét điều kiện kinh tế, lực lượng xã hội và các quan hệ sản xuất. Một cuộc triển lãm chưa trả lời được câu hỏi đó.')+
   self('Nếu chỉ các cộng đồng trong nước cùng làm triển lãm, nhưng chú thích được dịch ra bốn thứ tiếng, có đủ bằng chứng về hợp tác quốc tế?','Bản dịch cho thấy cách phục vụ người đọc nhiều ngôn ngữ. Để minh họa hợp tác quốc tế, cần xác định một đối tác nước ngoài cùng tham gia và phần việc của họ.'),
  book(3,'50–52, 55–56','12–13, 22–23'),choose('Sự tham gia của nghệ nhân',['Dự lễ khai mạc','Cùng chọn và duyệt']));

 add('SP1035','3.3','Hai tỷ lệ cùng tăng, có phải cùng hai người thay đổi?',
  p('Một khảo sát giả định theo dõi cùng 10 người qua hai năm. Số người làm dịch vụ tăng từ 3 lên 5. Số người ủng hộ chia đều việc nhà tăng từ 4 lên 6. Mọi người trả lời có hoặc không. Giả sử không ai rời ngành dịch vụ hay ngừng ủng hộ chia đều việc nhà. Liệu hai người mới đổi nghề có phải chính là hai người đổi ý?'),
  v=>{
   const b=v?4:7;
   return fig(art(170,
    left(8,25,'Mã từng người',ink,17)+
    many(10,i=>txt(24+30*i,56,i+1,ink,16))+
    rect(10,68,300,34,fog,4)+rect(10,114,300,34,wheat,4)+
    many(2,j=>dot(24+30*(3+j),85,9,blue)+rect(16+30*(b-1+j),123,16,16,rust,1)),
    'Người số 4 và 5 mới chuyển sang dịch vụ. Người số '+b+' và '+(b+1)+' mới chuyển sang ủng hộ chia việc nhà.',320),
    'Chấm tròn đánh dấu người mới chuyển sang dịch vụ. Ô vuông đánh dấu người mới ủng hộ chia việc nhà. Hình chỉ ghi những thay đổi.');
  },
  v=>p(v?'Lần này cả hai thay đổi rơi vào người số 4 và 5. Có thể đặt câu hỏi họ thay đổi việc nhà sau khi đổi nghề hay từ trước đó. Hai sự kiện cùng xảy ra ở một người vẫn chưa cho biết sự kiện nào là nguyên nhân.':'Người số 4 và 5 đổi nghề. Người số 7 và 8 đổi ý. Cả hai tỷ lệ đều tăng 2 trên 10, tức 20 điểm phần trăm, dù không một người nào có cả hai thay đổi.')+
   p('Khi học về thời kỳ quá độ, cần theo dõi cả cơ cấu lao động lẫn tư tưởng, tập quán. Nhịp thay đổi ở từng người có thể rất khác nhau ngay khi số tổng trông giống hệt nhau.')+
   self('Nếu năm sau phỏng vấn 10 người khác thì có còn được viết “hai người đã đổi ý” không?','Chỉ có thể báo tỷ lệ trả lời ủng hộ cao hơn trong mẫu thứ hai. Muốn xác định ai thay đổi quan điểm, phải theo dõi lại đúng từng người với câu hỏi có thể so sánh.'),
  book(3,'57–59','28–33'),choose('Ghép mã của hai thay đổi',['Hai cặp khác nhau','Cùng một cặp']));

 add('SP1035','3.4','Có máy mới, vì sao một số người vẫn chưa học được cách dùng?',
  p('Một xưởng ở Việt Nam chọn học kỹ thuật dệt từ nước ngoài. Thợ trong xưởng thử trên loại sợi địa phương rồi đề nghị điều chỉnh cách dùng. Còn 24 người cần chỗ trông con trong giờ học. Mỗi người cần một chỗ đúng ca và không thể tự đổi ca.'),
  v=>table('Lịch giả định của hai lớp trong ngày',['Ca','Cần chỗ','Có thể nhận'],[
   ['Sáng','15 trẻ',v?'15 trẻ':'12 trẻ'],
   ['Chiều','9 trẻ',v?'9 trẻ':'12 trẻ'],
   ['Cả ngày','24 lượt','24 lượt']
  ]),
  v=>p(v?'Chuyển được ba chỗ từ ca chiều sang ca sáng thì cả hai lớp đều đủ chỗ trông trẻ. Vẫn phải kiểm tra xem thợ có thực sự vận dụng được kiến thức sau buổi học.':'Buổi sáng thiếu 15 − 12 = 3 chỗ. Ba chỗ trống buổi chiều đến quá muộn. Nếu cơ sở có thể bố trí lại người và phòng, thử chuyển ba chỗ từ chiều sang sáng mà giữ nguyên tổng số lượt.')+
   p('Khâu thử và điều chỉnh minh họa việc <strong>tiếp thu thành tựu có chọn lọc</strong>. Khi nói Việt Nam bỏ qua chế độ tư bản chủ nghĩa, giáo trình xác định điều bỏ qua là việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa. Muốn người lao động học được công nghệ, còn cần tính đến việc chăm sóc con trong gia đình.')+
   self('Có thể dựa vào nước sản xuất chiếc máy để phân loại con đường quá độ trực tiếp hay gián tiếp không?','Cần xét điểm xuất phát lịch sử của xã hội bước vào quá độ, trong đó có trình độ phát triển tư bản chủ nghĩa trước đó. Nơi sản xuất một thiết bị chỉ cho biết nguồn thiết bị.'),
  book(3,'57, 59–61','35–39'),choose('Cách bố trí chỗ trông trẻ',['Đều hai ca','Theo nhu cầu từng ca']));

 add('SP1035','3.5','Nhóm thợ làm chủ máy, còn ai quyết định việc dùng máy?',
  p('Một hợp tác xã giả định có máy sấy mới. Thợ đã học cách dùng, nhưng các tổ vẫn tranh nhau giờ vận hành. Chi phí bảo dưỡng và phần thu tăng thêm chưa biết chia thế nào. Nếu bản báo cáo chỉ ghi “đã hiện đại hóa”, người đọc sẽ bỏ sót điều gì?'),
  ()=>table('Đọc một dự án dưới ba câu hỏi của Cương lĩnh năm 2011',['Câu hỏi','Đối chiếu với dự án'],[
   ['Hướng tới điều gì?','Một nền kinh tế có lực lượng sản xuất hiện đại và quan hệ sản xuất tiến bộ, phù hợp.'],
   ['Làm bằng cách nào?','Đổi thiết bị đi cùng đào tạo tay nghề, góp phần thực hiện công nghiệp hóa, hiện đại hóa.'],
   ['Cần giải quyết đồng thời việc gì?','Khi năng lực sản xuất tăng, phải xem lại ai quản lý máy và cách phân chia kết quả.']
  ]),
  ()=>p('Đọc từ dòng cuối lên. Có máy và thợ biết dùng là thay đổi ở <strong>lực lượng sản xuất</strong>. Quyền quản lý và cách phân phối lại thuộc <strong>quan hệ sản xuất</strong>. Hai mặt có thể thay đổi lệch nhịp. Muốn đánh giá mức phù hợp, hãy xem quy chế sử dụng và đối chiếu với nhật ký vận hành, sổ phân chia thực tế.')+
   p('Nếu đếm được bảy ý dưới tiêu đề tám mối quan hệ ở trang chiếu 54, hãy đối chiếu phần II của Cương lĩnh 2011 và trang 63 giáo trình. Tìm quan hệ giữa phát triển lực lượng sản xuất với từng bước xây dựng, hoàn thiện quan hệ sản xuất xã hội chủ nghĩa.')+
   self('Nếu công suất máy tăng gấp đôi, đã đủ căn cứ để viết “các tổ được hưởng thành quả công bằng hơn” chưa?','Chưa. Công suất là khả năng của thiết bị. Muốn đánh giá công bằng cần nêu tiêu chí, chẳng hạn so phần hưởng với mức đóng góp, rồi đọc số liệu từng tổ trước và sau thay đổi.'),
  book(3,'62–63','43–54',['https://nvsk.vnanet.vn/cuong-linh-xay-dung-dat-nuoc-trong-thoi-ky-qua-do-len-chu-nghia-xa-hoi-bo-sung-phat-trien-nam-2011-1-174624.vna','Cương lĩnh bổ sung, phát triển năm 2011, phần II, bản đăng của TTXVN']));


 // Chương 4
 add('SP1035','4.1','Hai buổi họp cùng chọn thứ bảy, khác nhau ở đâu?',
  p('Một nhóm phụ huynh lập tủ sách dùng chung. Quy tắc do nhóm tự đặt yêu cầu gửi cả hai lịch trước buổi họp, nghe ý kiến rồi mới bỏ phiếu. Hai tổ cùng chọn mở cửa vào thứ bảy. Người phụ trách cho rằng kết quả giống nhau chứng tỏ cách tổ chức cũng như nhau.'),
  v=>table('Đọc theo thứ tự sự việc',['Tổ','Trước khi bỏ phiếu','Sau khi bỏ phiếu'],[
   ['A','Nhận cả hai lịch, thảo luận rồi lựa chọn.','Gửi biên bản có ghi ý kiến khác.'],
   ['B',v?'Nhận cả hai lịch, thảo luận rồi lựa chọn.':'Chỉ nhận lịch thứ bảy, bỏ phiếu ngay.','Gửi biên bản và mời góp ý thêm.']
  ]),
  v=>p(v?'Tổ B cũng đã thực hiện đủ ba bước nhóm tự đặt. Muốn biết ai thật sự có cơ hội phát biểu, cần xem cả người vắng mặt và lý do vắng.':'Tổ B lấy ý kiến thêm khi việc chọn lịch đã xong. Muốn so hai tổ theo quy tắc đã đặt, phải xem người tham gia có cơ hội cân nhắc cả hai phương án trước lúc quyết định hay không.')+
   p('Quyền được lắng nghe gợi đến dân chủ như một <strong>giá trị</strong>. Thứ tự thảo luận và biểu quyết minh họa dân chủ như một <strong>nguyên tắc tổ chức</strong>. Muốn bàn dân chủ như một <strong>hình thức nhà nước</strong>, phải chuyển sang xem ai nắm và thực hiện quyền lực nhà nước.')+
   self('Một người luôn bận trông con đúng giờ họp. Có tên trong mọi thư mời đã đủ chứng minh người ấy sử dụng được quyền góp ý chưa?','Thư mời chứng minh nhóm có mời. Cần đối chiếu giờ chăm con, giờ thảo luận và liệu ý kiến gửi trước có được xem xét khi còn có thể đổi lịch không.'),
  book(4,'68–70','8–10'),choose('Xem lại cách tổ B họp',['Chọn rồi mới hỏi','Hỏi trước khi chọn']));

 add('SP1035','4.2','Tấm bia ghi tất cả đều bỏ phiếu. Tất cả là ai?',
  p('Hãy đọc một tấm bia giả định theo cách của người nghiên cứu lịch sử. Bia ghi toàn bộ người có quyền đều bỏ phiếu. Sổ cư trú cùng kỳ ghi đủ 80 tên. Trong xã hội được mô tả, có những người bị loại khỏi tư cách công dân có quyền biểu quyết.'),
  v=>{
   const n=v?40:20;
   return fig(art(184,
    many(80,i=>{
     const x=25+(i%10)*20,y=20+Math.floor(i/10)*20;
     return i<n?dot(x,y,6,green):dot(x,y,6,paper,dim,1.5);
    })+right(310,48,'Có quyền',ink,16)+right(310,73,n+' người',ink,17)+right(310,120,'Bị loại',ink,16)+right(310,145,(80-n)+' người',ink,17),
    'Trong 80 cư dân, '+n+' người có quyền và đều bỏ phiếu. '+(80-n)+' người bị loại khỏi quyền biểu quyết.',320),'Mỗi chấm là một cư dân. Chấm đặc ghi người có quyền, vòng rỗng ghi người bị loại. Các con số dùng để thử lập luận.');
  },
  v=>p(v?'Cả 40 người có quyền đã bỏ phiếu, chiếm 100% nhóm đủ điều kiện và 50% cư dân. So với trường hợp 20 người có quyền, phạm vi tham gia đã mở rộng dù tỷ lệ đi bầu trong nhóm đủ điều kiện giữ nguyên.':'Cả 20 người có quyền đều đi bỏ phiếu. Tỷ lệ này là 100% nếu chia cho 20 người có quyền, chỉ là 25% nếu chia cho 80 cư dân. Cả hai phép chia đều đúng nhưng trả lời hai câu hỏi khác nhau.')+
   p('Trong phân kỳ của học phần, dân chủ chủ nô giới hạn chủ thể tham gia và gạt người nô lệ khỏi quyền chính trị. Muốn nhận diện một hình thức dân chủ trong lịch sử, hãy tìm thêm quy tắc công nhận tư cách công dân, cơ sở kinh tế và cách tổ chức nhà nước.')+
   self('Nếu chỉ còn bản vẽ một quảng trường có đông người, kết luận nào phải tạm gác?','Chưa thể khẳng định họ đang biểu quyết, ai có quyền hay đã tồn tại một nhà nước dân chủ. Một cộng đồng cũng có thể bàn việc chung từ trước khi nhà nước ra đời.'),
  book(4,'70–73','14–16, 24–25'),choose('Thay danh sách người có quyền',['20 trong 80 cư dân','40 trong 80 cư dân']));

 add('SP1035','4.3','Bản nhạc từ nước ngoài có biến cả dự án thành đối ngoại?',
  p('Trong một dự án giả định, cơ quan nhà nước hợp tác với nước bạn để phục hồi kho nhạc cũ, sau đó tổ chức các buổi nghe miễn phí trong nước. Muốn phân loại chức năng của nhà nước, trước hết hãy khoanh đúng việc cần xét.'),
  v=>table(v?'Khâu tổ chức buổi nghe trong nước':'Khâu thỏa thuận với nước bạn',['Tiêu chí','Dấu hiệu và cách đọc'],[
   ['Phạm vi',v?'Cơ quan tổ chức phục vụ người nghe trong nước. Đây là đối nội.':'Hai cơ quan đại diện hai nước đàm phán với nhau. Đây là đối ngoại.'],
   ['Lĩnh vực',v?'Đưa âm nhạc đến công chúng, thuộc lĩnh vực văn hóa.':'Cùng bảo tồn tư liệu âm nhạc, thuộc lĩnh vực văn hóa.'],
   ['Tính chất','Tổ chức nguồn lực để gìn giữ và phổ biến giá trị chung, minh họa chức năng xã hội.']
  ]),
  v=>p(v?'Nguồn gốc của bản nhạc không đổi. Hoạt động cần xét bây giờ hướng tới công chúng trong nước, nên câu trả lời về phạm vi đã đổi.':'Nếu đề hỏi tính chất của hoạt động đàm phán, trả lời “đối ngoại” mới chỉ cho biết phạm vi. Hãy hỏi tiếp cơ quan đang tổ chức xây dựng hay thực hiện chức năng trấn áp.')+
   p('Ở trang chiếu 44, hai ô dưới tiêu chí tính chất lặp cùng một nhãn. Đọc mục 2.1.3 ở trang 78 giáo trình để khôi phục cặp <strong>chức năng giai cấp</strong> gắn với trấn áp và <strong>chức năng xã hội</strong> gắn với tổ chức, xây dựng.')+
   self('Cơ quan nhà nước hỗ trợ chi phí vận chuyển nhạc cụ cho các buổi nghe trong nước. Gọi đây là đối nội và đồng thời xét khía cạnh kinh tế có mâu thuẫn không?','Địa bàn dùng để xét phạm vi đối nội. Chi phí đặt ra câu hỏi thuộc lĩnh vực kinh tế. Hai nhãn có thể đi cùng nhau khi mỗi nhãn có tiêu chí rõ.'),
  book(4,'77–79','43–45'),choose('Chọn khâu để phân tích',['Thỏa thuận quốc tế','Mở buổi nghe tại địa phương']));

 add('SP1035','4.4','Ba mươi bảy ý kiến tán thành đủ cho việc nào?',
  p('Tháng 4/2027, một thôn giả định có 72 đại diện hộ, 60 người dự họp và 37 người tán thành. Cuộc họp chỉ quyết việc trong thôn. Giả sử các điều kiện khác đều đạt, hãy đọc riêng ngưỡng thông qua và thời điểm có hiệu lực theo Luật 38/2026/QH16, có hiệu lực chung từ 01/03/2027.'),
  v=>table(v?'Quản lý khoản dân đóng góp ngoài các khoản luật định':'Nội dung quy ước của cộng đồng dân cư',['Mốc kiểm','Dữ kiện và phép so'],[
   ['Việc gì?',v?'Điểm b khoản 1 Điều 12, khoản đóng góp tại cộng đồng.':'Điểm c khoản 1 Điều 12, nội dung quy ước.'],
   ['Tính trên ai?','Toàn bộ 72 đại diện hộ trong thôn, kể cả 12 người vắng.'],
   ['Bao nhiêu?',v?'Từ hai phần ba của 72, tức ít nhất 48. Có 37, thiếu 11.':'Trên một nửa của 72. Một nửa là 36, nên 37 vừa đủ.']
  ]),
  v=>p(v?'Theo điểm a khoản 2 Điều 14, phương án quản lý khoản đóng góp này chưa được thông qua. Nếu đủ ngưỡng và các điều kiện khác thì quyết định trong phạm vi thôn có hiệu lực từ ngày cộng đồng biểu quyết thông qua theo điểm a khoản 3.':'Quy ước đạt ngưỡng theo điểm c khoản 2 Điều 14. Chưa thể lấy ngày họp làm ngày có hiệu lực. Theo điểm c khoản 3, cần tìm ngày Ủy ban nhân dân cấp xã ban hành quyết định công nhận.')+
   p('Phép chia 37 cho 60 chỉ mô tả sự ủng hộ trong số người tới họp. Để đọc đúng căn cứ pháp lý, hãy tìm <strong>nội dung, phạm vi và tổng số cần dùng</strong> trước khi tính.')+
   self('Nếu xét quy ước cộng đồng ở thôn có 74 đại diện hộ, 37 người tán thành có đủ để thông qua không?','Không. 37 trên 74 đúng bằng 50%. Phải có ít nhất 38 đại diện tán thành để vượt một nửa.'),
  book(4,'81–82','55–56',['https://congbao.chinhphu.vn/van-ban/luat-so-38-2026-qh16-472132/72126.htm','Công báo, Luật 38/2026/QH16, Điều 12, 14 và 67, tệp PDF tr. 7, 9 và 45']),
  choose('Giữ số phiếu, đổi nội dung',['Quy ước cộng đồng','Quản lý khoản đóng góp']));

 add('SP1035','4.5','Hai nhãn cùng có chữ “tư pháp”, dán vào đâu?',
  p('Một bạn xếp cả Tòa án nhân dân lẫn Viện kiểm sát nhân dân dưới nhãn “thực hiện quyền tư pháp” vì thấy hai cơ quan cùng xuất hiện ở chương VIII Hiến pháp. Hãy thử đọc từng câu theo cặp cơ quan và động từ.'),
  ()=>table('Đối chiếu bản hợp nhất Hiến pháp năm 2025',['Điều','Chủ thể và nhiệm vụ'],[
   ['102','Tòa án nhân dân xét xử và thực hiện quyền tư pháp.'],
   ['107','Viện kiểm sát nhân dân thực hành quyền công tố và kiểm sát hoạt động tư pháp.'],
   ['103, khoản 2','Khi xét xử, Thẩm phán và Hội thẩm độc lập, chỉ tuân theo pháp luật.']
  ]),
  ()=>p('Ở Điều 102, “tư pháp” chỉ quyền được thực hiện. Ở Điều 107, hoạt động tư pháp là <strong>đối tượng của việc kiểm sát</strong>. Một từ chung chưa đủ để gán cùng thẩm quyền. Điều 103 còn cho thấy vì sao không thể suy từ quyền kiểm sát ra quyền ấn định phán quyết thay người xét xử.')+
   p('Khoản 3 Điều 2 đặt phân công, phối hợp và kiểm soát trong nguyên tắc quyền lực nhà nước thống nhất. Bảng trên cho thấy sự phân công. Nếu muốn đánh giá hiệu quả kiểm soát, cần xem thêm việc đã được kiểm tra và phản hồi thực tế.')+
   self('Nếu sơ đồ viết “Tòa án nhân dân tối cao” thay cho cả ô ở Điều 102, cần sửa thế nào?','Dùng tên Tòa án nhân dân khi nói về toàn hệ thống. Khoản 2 Điều 102 còn nêu các tòa án khác do luật định bên cạnh Tòa án nhân dân tối cao.'),
  book(4,'83–85','57–63',['https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/52-vbhn-vpqh.pdf#page=26','Hiến pháp, bản hợp nhất 52/VBHN-VPQH năm 2025, Điều 2, 102, 103 và 107']));


 // Chương 5
 add('SP1035','5.1','Vì sao một thợ mộc có tên trên ba danh sách?',
  p('Tổ khảo sát một phố nghề muốn đếm số người làm nghề mộc, số người sống tại phố và số người làm thuê. Họ gặp ba cư dân cùng làm nghề đóng bàn ghế. Nếu chỉ hỏi nghề và thu nhập, hồ sơ còn thiếu gì?'),
  v=>table('Trích ba phiếu phỏng vấn giả định',['Người','Nguồn sống và quyền quyết định'],[
   ['Lan','Nhận lương theo hợp đồng, được phân lịch sử dụng máy của chủ xưởng.'],
   ['Minh','Sở hữu xưởng, thuê thợ và quyết định nhận đơn hàng nào.'],
   ['Hà',v?'Sở hữu bộ dụng cụ, tự nhận việc và tự làm, không thuê thợ.':'Mức thu nhập tháng này bằng Lan.']
  ]),
  v=>p(v?'Hà tự làm với dụng cụ của mình. Trong ba hồ sơ đã có người làm thuê, người thuê lao động và người tự làm. Họ vẫn có thể cùng ghi một nghề. Đây là ba vị trí trong việc làm, chưa đủ để suy ra số giai cấp trong xã hội.':'Lan và Hà cùng mức thu nhập, nhưng phiếu của Hà chưa cho biết người này nhận tiền công, tự nhận việc hay thuê thợ. Hãy hỏi ai sở hữu công cụ chính, ai tổ chức công việc và ai nhận phần còn lại sau chi phí.')+
   p('Chỉ riêng Lan đã có thể nằm trên ba danh sách khác nhau nếu ta lập danh sách theo nghề mộc, theo nơi ở và theo vị trí làm thuê. Khi cần đếm số người qua nhiều bảng, nên dùng chung mã để tránh đếm lặp.')+
   self('Nếu Lan mua được căn hộ từ khoản tiết kiệm, cần thêm điều gì trước khi đổi nhãn vị trí sản xuất?','Hãy kiểm quyền đối với xưởng và máy móc có đổi không, ai còn thuê ai và ai phân phối kết quả. Căn hộ dùng để ở cho biết một phần điều kiện sống.'),
  book(5,'89–90','7–15'),choose('Bổ sung phiếu của Hà',['Hỏi thu nhập','Hỏi cách nhận việc']));

 add('SP1035','5.2','Cả hai tổ đều làm thêm việc phân tích, khoảng cách có hẹp lại?',
  p('Trong một xưởng giả định, cùng hai tổ được theo dõi ở hai kỳ. Mỗi tổ có 100 giờ công mỗi kỳ. Người quan sát đếm số giờ thợ phải tự đọc bản vẽ và chọn cách xử lý, thay vì chỉ làm theo mẫu có sẵn.'),
  v=>{
   const b=v?80:60;
   const row=(y,t,a,b)=>left(8,y,t,ink,18)+left(8,y+32,'A',ink,17)+left(8,y+61,'B',ink,17)+
      rect(35,y+15,a*2.6,20,blue,1)+rect(35,y+44,b*2.6,20,green,1)+
      left(42+a*2.6,y+31,a+'%',ink,16)+left(42+b*2.6,y+60,b+'%',ink,16);
   return fig(art(203,row(23,'Kỳ đầu',20,50)+rule(8,102,312,102,line,1)+row(130,'Kỳ sau',40,b),
    'Tổ A tăng từ 20% lên 40%. Tổ B tăng từ 50% lên '+b+'%.',320),'Mỗi thanh biểu diễn tỷ lệ giờ công có yêu cầu tự phân tích trong tổng giờ của chính tổ đó.');
  },
  v=>p(v?'Kỳ đầu, tổ B cao hơn tổ A 30 điểm phần trăm. Kỳ sau cách biệt là 80 − 40 = 40 điểm. Hai tổ cùng dành nhiều thời gian hơn cho việc phân tích mà khoảng cách lại tăng.':'Kỳ đầu, chênh lệch là 50 − 20 = 30 điểm phần trăm. Kỳ sau còn 60 − 40 = 20 điểm. Theo chỉ báo này, tính chất công việc của hai tổ đã xích lại gần nhau.')+
   p('Chương 2 hỏi tri thức tham gia vào lao động đến đâu. Chương 5 hỏi thêm <strong>khoảng cách giữa các nhóm</strong> thay đổi thế nào. Muốn nhận xét sâu hơn, cần so cả độ khó và quyền tự quyết trong những giờ được đếm.')+
   self('Giữ tổ A ở 40% trong kỳ sau. Tổ B vẫn cao hơn A. Muốn khoảng cách giữ nguyên như kỳ đầu thì tổ B cần bao nhiêu giờ tự phân tích?','Khoảng cách ban đầu là 30 điểm phần trăm. 40% + 30 điểm phần trăm = 70%. Với 100 giờ công, đó là 70 giờ.'),
  book(5,'90–92','16–19'),choose('Số giờ tự phân tích của tổ B kỳ sau',['60 giờ','80 giờ']));

 add('SP1035','5.3','Chiếc giỏ mây quay lại xưởng lần thứ hai',
  p('Một nhóm hộ trồng mây, tổ thợ làm giỏ và kỹ sư thiết kế cùng nhận đơn hàng. Chiếc giỏ mẫu lên khuôn đẹp nhưng quai dễ tuột. Người mua đã trả lại hai lần. Tại sao thêm một cuộc họp đủ ba bên có thể vẫn chưa giải quyết được việc này?'),
  ()=>table('Điều cần hỏi trước khi sửa mẫu',['Bên tham gia','Biết điều gì và cần bên nào?'],[
   ['Hộ trồng mây','Biết vật liệu thay đổi giữa các lô, cần thợ chỉ rõ loại nào hay làm quai lỏng.'],
   ['Tổ thợ','Biết vị trí quai tuột, cần người thiết kế xem lại kích thước và cách gắn.'],
   ['Kỹ sư','Có thể sửa bản vẽ, cần mẫu vật liệu của hộ trồng và phản hồi khi thợ làm thử.']
  ]),
  ()=>p('Mỗi bên giữ một phần thông tin mà hai bên kia cần. Vì thế, <strong>nhu cầu phối hợp có cơ sở trong chính công việc</strong>. Lịch họp mới cho biết ba bên có dịp gặp. Một mẫu đã sửa, kèm lý do sửa và kết quả kiểm lại, cho biết họ đã dùng thông tin của nhau thế nào.')+
   p('Khi nối với chương 2, hãy tách nhu cầu khách quan ấy khỏi năng lực tổ chức. Việc cử người theo dõi phản hồi, giải quyết bất đồng và duy trì hợp tác qua nhiều đơn hàng mới cho thấy thêm năng lực của các bên.')+
   self('Nếu khách trả 90 nghìn đồng cho chiếc giỏ, còn mây nguyên liệu giá 30 nghìn, có thể gọi 60 nghìn chênh lệch là giá trị thặng dư không?','Đó mới là chênh lệch hai mức giá. Chưa biết các đầu vào khác, quan hệ thuê lao động, giá trị mới do lao động tạo ra hay giá trị sức lao động trong mô hình ở chương 1.'),
  book(5,'93–94, 98–99','21–30'));

 add('SP1035','5.4','Hai xã đều đạt 60% dự lớp. Cơ hội giữa các cộng đồng ra sao?',
  p('Hai xã cùng mở lớp học nghề. Trong mỗi xã có 10 người thuộc cộng đồng X và 10 người thuộc cộng đồng Y đủ điều kiện. Hai cộng đồng tộc người giả định này sống xen kẽ. Báo cáo chỉ ghi mỗi xã có 12 người dự lớp trong số 20 người đủ điều kiện.'),
  v=>table('Một cách phân bổ khớp báo cáo, đơn vị là người dự',['Địa bàn','Nhóm X','Nhóm Y'],[
   ['Xã Bắc','9 trên 10','3 trên 10'],
   ['Xã Nam',v?'3 trên 10':'9 trên 10',v?'9 trên 10':'3 trên 10'],
   ['Hai xã',v?'12 trên 20':'18 trên 20',v?'12 trên 20':'6 trên 20']
  ]),
  v=>p(v?'Cộng hai xã lại, X và Y đều đạt 60%. Nhưng trong xã Bắc tỷ lệ của X cao hơn Y, ở xã Nam thì ngược lại. Xem riêng dòng cuối lại bỏ sót chênh lệch ở từng nơi.':'Cả hai xã cùng đạt 12 trên 20. Khi gộp theo cộng đồng, X đạt 18 trên 20 = 90%, Y đạt 6 trên 20 = 30%. Khoảng cách giữa hai nhóm là 60 điểm phần trăm.')+
   p('Báo cáo ban đầu chưa xác định được cách phân bổ nào đã xảy ra. Để đánh giá mặt <strong>văn hóa – xã hội</strong> của liên minh, cần biết cả số đủ điều kiện lẫn số thực dự theo từng nhóm trong từng xã. Chương 6 giúp ta hiểu vì sao nơi ở không thể thay cho thông tin về tộc người.')+
   self('Biết nhóm Y dự lớp ít hơn ở xã Bắc có đủ để nói nguyên nhân nằm ở ngôn ngữ giảng dạy không?','Chưa đủ. Hãy so cả lịch học, đường đi, nhu cầu học và khả năng sử dụng ngôn ngữ giảng dạy. Chênh lệch cho biết chỗ cần tìm hiểu thêm.'),
  book(5,'98–101','31–36, 50–54','Đọc cùng BK CNXHKH, chương 6, phần cư trú xen kẽ'),choose('Thay phân bổ ở xã Nam',['X dự 9, Y dự 3','X dự 3, Y dự 9']));

 add('SP1035','5.5','Lớp chuyển nghề và ngày tuyển dụng có gặp nhau?',
  p('Một địa phương giả định hỗ trợ người chuyển từ sản xuất nông nghiệp sang việc làm công nghiệp. Lớp học kéo dài từ tuần 2 đến hết tuần 6. Doanh nghiệp chỉ phỏng vấn người đã nhận giấy xác nhận vào cuối tuần 6. Phỏng vấn diễn ra đầu tuần được chọn.'),
  v=>{
   const w=v?7:6;
   return fig(art(154,
    left(7,24,'Tuần',ink,16)+many(8,i=>txt(104+27*i,24,i+1,ink,16))+
    many(9,i=>rule(90+27*i,32,90+27*i,143,line,1))+
    left(7,69,'Đào tạo',ink,16)+rect(117,46,135,33,wash,3,green)+txt(184.5,68,'Tuần 2–6',ink,16)+
    left(7,124,'Gặp mặt',ink,16)+rule(252,38,252,144,dim,2,'5 4')+dot(90+27*(w-1),117,8,rust),
    'Đào tạo kết thúc cuối tuần 6, phỏng vấn đầu tuần '+w+'.',320),
    'Nét đứt đánh dấu lúc đủ điều kiện. Chấm tròn là thời điểm bắt đầu phỏng vấn ở tuần '+w+'.');
  },
  v=>p(v?'Phỏng vấn đầu tuần 7 diễn ra sau khi học viên nhận giấy. Lịch mới giải quyết được vướng mắc về thời gian. Để đo hiệu quả, còn phải biết bao nhiêu người dự phỏng vấn, được nhận và tiếp tục làm việc.':'Dù đều ghi tuần 6, phỏng vấn diễn ra đầu tuần còn giấy được nhận cuối tuần. Nếu chỉ có một đợt tuyển, toàn bộ người đang học ở lớp này lỡ dịp. Chuyển sang đầu tuần 7 sẽ gỡ vướng mắc về lịch.')+
   p('Chính sách chuyển nghề cần nối được đào tạo với cơ hội việc làm. Nếu tổ đại diện kiến nghị đổi ngày tuyển, hãy đối chiếu ý kiến ban đầu của học viên với bản kiến nghị và phản hồi của bên có quyền đổi lịch.')+
   self('Hai địa phương đều báo có 30 học viên tìm được việc sau khi học xong. Còn thiếu gì để so tỷ lệ có việc giữa hai nơi?','Cần biết số người hoàn thành ở từng nơi, dùng cùng tiêu chí có việc và cùng khoảng thời gian theo dõi. Có thể so tỷ lệ có việc trong số người hoàn thành, rồi mới tìm hiểu nguyên nhân chênh lệch.'),
  book(5,'95–97, 100–103','42–46, 55–59'),choose('Phiên phỏng vấn duy nhất',['Đầu tuần 6','Đầu tuần 7']));


 // Chương 6
 add('SP1035','6.1','Cùng nói tiếng Việt trên sân khấu thì cùng một tộc người?',
  p('Trong một liên hoan nghề truyền thống giả định ở Việt Nam, mọi đội đều giới thiệu bằng tiếng Việt. Khi vào phần kể chuyện, một số người chuyển sang tiếng mẹ đẻ. Nhóm làm phụ đề định gán cùng một tên tộc người cho toàn bộ người nói tiếng Việt.'),
  ()=>table('Đọc lại ba dòng trong kịch bản',['Dòng','Nội dung cho phép nhận ra điều gì?'],[
   ['Lời chào','“Chào mừng các đoàn trong cả nước” đặt người nghe trong phạm vi quốc gia.'],
   ['Giới thiệu','Tiếng Việt giúp nhiều đoàn giao tiếp. Lựa chọn ngôn ngữ của một lượt nói chưa xác định người nói thuộc tộc người nào.'],
   ['Kể chuyện','Người kể tự giới thiệu cộng đồng của mình và giải thích ý nghĩa một tập quán bằng tiếng mẹ đẻ.']
  ]),
  ()=>p('Với nghĩa <strong>quốc gia – dân tộc</strong>, ta xét một cộng đồng có chung nhà nước và lãnh thổ. Với nghĩa <strong>tộc người</strong>, bài học xét ngôn ngữ, văn hóa và ý thức tự giác tộc người. Dòng cuối cung cấp thêm lời tự nhận và ngữ cảnh văn hóa. Không nên đoán từ giọng nói, nghề hay địa chỉ.')+
   p('Khoản 3 Điều 5 Hiến pháp Việt Nam vừa xác định ngôn ngữ quốc gia vừa ghi nhận quyền sử dụng tiếng nói, chữ viết của các dân tộc. Điều 42 còn nêu quyền của công dân sử dụng ngôn ngữ mẹ đẻ.')+
   self('Một người xuất hiện ở cả phần tiếng Việt và phần tiếng mẹ đẻ. Báo cáo có thể ghi hai lượt nói và hai người biểu diễn không?','Có hai lượt nói của một người. Ghi hai người sẽ vừa đếm lặp vừa biến khác biệt giữa ngôn ngữ sử dụng thành khác biệt giữa các cá nhân.'),
  book(6,'105–107','6–9',['https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/52-vbhn-vpqh.pdf#page=3','Hiến pháp, bản hợp nhất 52/VBHN-VPQH năm 2025, Điều 5 và Điều 42']));

 add('SP1035','6.2','Giành độc lập và liên kết trong cùng năm có mâu thuẫn không?',
  p('Năm 1960 thường được gọi là <strong>Năm châu Phi</strong>. Có 17 nước ở châu lục này giành độc lập trong năm đó. Đoạn 112 trong tư liệu Liên Hợp Quốc lại đếm 18 nước mới độc lập trên toàn thế giới, gồm cả Síp. Khi đổi phạm vi, số đếm thay đổi. Khi đổi quốc gia, hãy xem cả con đường đi đến độc lập.'),
  v=>{
   const a=v?'01/10':'26/06',b=v?'01/10':'01/07';
   const labels=v?['Nigeria độc lập','dưới hình thức','nhà nước liên bang','Nigeria gia nhập','Khối Thịnh vượng','chung']:['Somaliland do Anh','bảo hộ giành','độc lập','Hợp nhất với vùng','ủy thác do Ý quản lý,','lập Cộng hòa Somalia'];
   return fig(art(246,
    left(9,25,(v?'Nigeria':'Somalia')+' · 1960',ink,19)+
    rect(8,40,305,90,fog,6)+txt(50,91,a,blue,18)+rule(88,51,88,119,blue,1.4)+
    left(100,67,labels[0],ink,17)+left(100,90,labels[1],ink,17)+left(100,113,labels[2],ink,17)+
    rect(8,143,305,92,wash,6)+txt(50,196,b,green,18)+rule(88,155,88,224,green,1.4)+
    left(100,170,labels[3],ink,17)+left(100,193,labels[4],ink,17)+left(100,216,labels[5],ink,17),
    (v?'Ngày 1 tháng 10 năm 1960, Nigeria giành độc lập và gia nhập Khối Thịnh vượng chung.':'Ngày 26 tháng 6 năm 1960, Somaliland thuộc Anh giành độc lập. Ngày 1 tháng 7, hai vùng hợp nhất thành Cộng hòa Somalia.'),320),
    v?'Cùng ngày 1 tháng 10, hai dòng ghi hai sự việc khác nhau.':'Mốc đầu gắn với một vùng lãnh thổ. Mốc sau gắn với sự ra đời của nước cộng hòa.');
  },
  v=>p(v?'Ở đây, liên kết là việc một nước tham gia tổ chức quốc tế. Nếu dùng từ “hợp nhất” như trong trường hợp Somalia năm 1960, người đọc có thể hiểu lầm Nigeria đã sáp nhập với một nước khác.':'Chỉ ghi “độc lập năm 1960” sẽ bỏ mất việc hai vùng có lịch sử quản lý khác nhau đã hợp nhất. Cũng không thể lấy hai dòng của hồ sơ này để cộng thêm một nước vào tổng 17.')+
   p('Điểm chung của 17 nước là mốc giành độc lập, một biểu hiện của xu hướng thoát khỏi lệ thuộc. Muốn nói đến xu hướng xích lại gần nhau, hãy ghi rõ <strong>chủ thể và hình thức liên kết</strong>. Hai xu hướng có thể cùng hiện diện. Còn bình đẳng và quyền tự quyết là các nguyên tắc dùng để xem xét quan hệ dân tộc.')+
   self('Có thể dùng riêng việc một nước gia nhập tổ chức quốc tế để minh họa nội dung thứ ba trong Cương lĩnh dân tộc của Lênin không?','Cần thêm bằng chứng về sự liên hiệp của công nhân thuộc các dân tộc. Khi chủ thể trong hồ sơ là quốc gia, ta mới thấy quan hệ giữa các quốc gia.'),
  book(6,'107–109','12–15, 37–41',['https://digitallibrary.un.org/record/4014496/files/A_CONF.32_5-EN.pdf#page=51','Liên Hợp Quốc, A/CONF.32/5, đoạn 112'],['https://www.ascleiden.nl/content/webdossiers/african-leaders-independence','Đại học Leiden, Năm châu Phi, mục Somalia và Nigeria'],['https://thecommonwealth.org/history','Khối Thịnh vượng chung, mốc 1/10/1960']),
  choose('Hồ sơ lịch sử',['Somalia','Nigeria']));

 add('SP1035','6.3','Đặt bàn hướng dẫn ở đâu, chuẩn bị ngôn ngữ nào?',
  p('Trong một tình huống giả định ở Việt Nam, địa phương mở hai điểm hỗ trợ đăng ký học nghề. Người ở mỗi địa bàn thuộc nhiều tộc người khác nhau. Khảo sát 60 người muốn đăng ký, mỗi người chỉ được tính ở một điểm. Có người gặp hai trở ngại cùng lúc.'),
  v=>table('Số người còn trở ngại nếu xử lý đúng một việc',['Điểm','Trước hỗ trợ','Còn vướng'],[
   ['Đồi','30 người. Có 12 người đi xa, 8 cần phiên dịch, 5 gặp cả hai.',v?'12 còn vướng đường đi':'8 còn cần phiên dịch'],
   ['Chợ','30 người. Có 4 người đi xa, 10 cần phiên dịch, 2 gặp cả hai.',v?'4 còn vướng đường đi':'10 còn cần phiên dịch']
  ]),
  v=>p('Trước hỗ trợ, điểm Đồi có 12 + 8 − 5 = 15 người vướng ít nhất một việc. Ở điểm Chợ là 4 + 10 − 2 = 12. Trừ đi nhóm gặp cả hai vì ta vừa đếm mỗi người trong nhóm đó hai lần.')+
   p(v?'Nếu đáp ứng đủ nhu cầu phiên dịch, còn 12 + 4 = 16 người vướng đường đi. Có 27 − 16 = 11 người trước đó chỉ cần phiên dịch, nay không còn vướng việc nào trong hai việc.':'Nếu đưa dịch vụ đến gần để giải quyết hết khó khăn đi lại, còn 8 + 10 = 18 người cần phiên dịch. Có 27 − 18 = 9 người trước đó chỉ vướng đường đi, nay không còn vướng việc nào trong hai việc.')+
   p('Bài học về cư trú xen kẽ gợi cách hỏi nhu cầu tại từng điểm. Địa chỉ chưa cho biết ngôn ngữ mỗi người muốn dùng. Hết hai trở ngại trong bảng cũng chưa bảo đảm họ đăng ký thành công.')+
   self('Nếu điểm Đồi xử lý việc đi xa, điểm Chợ lo phiên dịch trước, còn bao nhiêu người vướng ít nhất một việc?','Điểm Đồi còn 8 người cần phiên dịch. Điểm Chợ còn 4 người vướng đường đi. Hai điểm có hai nhóm cư dân riêng nên cộng được 8 + 4 = 12.'),
  book(6,'109–112','43–49'),choose('Giả sử cả hai điểm cùng làm một việc',['Đưa dịch vụ đến gần','Đáp ứng phiên dịch']));

 add('SP1035','6.4','Ba bản tin cùng nhắc một ngày lễ, có đếm cùng một nhóm?',
  p('Giả sử tháng 3/2027, một bài tập đưa ra ba dòng tổng hợp đã ẩn danh. Người biên tập viết “chênh lệch giữa các số là số người bỏ đạo”. Thử kiểm tra từng dòng đang đếm ai trước khi làm phép trừ.'),
  ()=>table('Ba nguồn giả định cùng tháng',['Số ghi','Điều kiện để được tính'],[
   ['120 lượt','Qua cổng trong ngày lễ, một người có thể vào nhiều lần.'],
   ['80 người','Tự cho biết mình theo tôn giáo này khi trả lời một cuộc khảo sát tự nguyện.'],
   ['65 người','Tin và theo tôn giáo này, đồng thời được tổ chức tôn giáo đó thừa nhận trong nhóm đang xét.']
  ]),
  ()=>p('Dòng đầu đếm lượt. Hai dòng sau đếm người nhưng dùng <strong>tiêu chí khác nhau</strong>. Theo khoản 6 Điều 2 Luật Tín ngưỡng, tôn giáo 07/2026/QH16, có hiệu lực từ 01/01/2027, dòng cuối nêu đủ các dấu hiệu của tín đồ theo luật.')+
   p('Số 80 − 65 = 15 chỉ là chênh lệch số đếm. Ba nguồn cùng tháng, chưa có quan sát trước và sau theo cùng tiêu chí. Cũng chưa biết hai nhóm người trùng nhau đến đâu. Không thể suy ai thay đổi niềm tin từ ba dòng này.')+
   self('Một sinh viên đến lễ để nghe nhạc, ghé ra ngoài rồi quay lại. Bảng cho phép ghi thêm bao nhiêu lượt và bao nhiêu tín đồ?','Nếu ghi nhận cả hai lần qua cổng vào thì có hai lượt. Chưa có dữ kiện về niềm tin và sự thừa nhận, nên không thể dùng hai lượt đó để cập nhật số tín đồ.'),
  book(6,'113–115','53–59',['https://congbao.chinhphu.vn/van-ban/luat-so-07-2026-qh16-469534.htm','Công báo, Luật 07/2026/QH16, khoản 6 Điều 2 và ngày hiệu lực']));

 add('SP1035','6.5','Mỗi tổ có 10 người lo mất việc. Tỷ lệ có bằng nhau?',
  p('Hai tổ thợ cùng gặp biến động đơn hàng. Mỗi tổ có 10 người cho biết họ lo mất việc. Một bạn định dùng kết quả khảo sát này để giải thích toàn bộ đời sống tín ngưỡng ở địa phương. Ta có thể đi đến đâu với dữ liệu giả định dưới đây?'),
  ()=>fig(art(180,
    left(8,22,'Tổ A · 10 trên 50 người',ink,18)+
    many(50,i=>rect(10+6*i,34,5,25,i<10?blue:fog,0,i<10?blue:dim,.6))+
    left(8,99,'Tổ B · 10 trên 20 người',ink,18)+
    many(20,i=>rect(10+6*i,111,5,25,i<10?blue:fog,0,i<10?blue:dim,.6))+
    left(8,165,'Mỗi vạch đậm là một người lo.',ink,16),
    'Có 10 người lo mất việc trong mỗi tổ. Tổ A có 50 người, tổ B có 20 người.',320),'Vạch nhạt ghi người trả lời rằng họ không lo mất việc. Không có câu hỏi nào về niềm tin.'),
  ()=>p('Tỷ lệ lo mất việc ở A là 10 ÷ 50 = 20%, ở B là 10 ÷ 20 = 50%. Đơn hàng bấp bênh gợi đến điều kiện <strong>kinh tế – xã hội</strong>. Nỗi lo được người trả lời kể lại thuộc phương diện <strong>tâm lý</strong>.')+
   p('Muốn tìm hiểu phương diện <strong>nhận thức</strong>, có thể hỏi họ lý giải sự bất định thế nào. Biết nguyên nhân đơn hàng giảm mà vẫn lo là điều có thể xảy ra. Bảng này chưa cho biết ai có tín ngưỡng hay động cơ của họ.')+
   self('Người thợ kể rằng mình đi lễ để bày tỏ lòng biết ơn dù công việc ổn định. Chi tiết nào buộc ta sửa giả thuyết “chỉ vì sợ hãi”?','Lời kể nêu lòng biết ơn. Giáo trình xét cả tình cảm tích cực trong nguồn gốc tâm lý. Một lời kể đủ để bác cách nói tuyệt đối trong tình huống này, chưa cho biết mức phổ biến của động cơ đó.'),
  book(6,'114–115','68–72'));

 add('SP1035','6.6','Khu phố đổi giờ sinh hoạt vì lý do gì?',
  p('Một cộng đồng tôn giáo chuyển một số buổi sinh hoạt từ chiều thứ bảy sang sáng chủ nhật. Cũng năm ấy, khu công nghiệp gần đó đổi ca làm. Hãy thử viết một câu lịch sử dựa trên hồ sơ hiện có, rồi xem câu ấy thay đổi thế nào khi tìm thêm được biên bản.'),
  v=>table('Hồ sơ địa phương giả định',['Nguồn','Nội dung đọc được'],[
   ['Lịch cũ và mới','Có thay đổi giờ, nhóm vẫn sinh hoạt tại cùng một địa điểm.'],
   ['Lịch xưởng','Một số người bắt đầu làm ca chiều thứ bảy.'],
   ['Biên bản',v?'Người tham gia đề nghị chuyển giờ vì vướng ca chiều. Nhóm đồng ý thử lịch mới trong hai tháng.':'Chưa tìm được ghi chép về lý do đổi giờ.']
  ]),
  v=>p(v?'Có căn cứ ghi rằng vướng ca là một lý do được nêu khi nhóm quyết định thử giờ mới. Muốn biết thay đổi có giúp mọi người tham gia dễ hơn, cần đọc thêm phản hồi sau hai tháng.':'Có thể ghi rằng hai thay đổi diễn ra trong cùng năm. Lịch làm việc là một giả thuyết đáng kiểm, nhưng chưa nên viết rằng chính đổi ca đã gây ra đổi giờ sinh hoạt.')+
   p('Theo quan điểm <strong>lịch sử – cụ thể</strong>, cần đặt cách thực hành vào hoàn cảnh sống. Để xét tính quần chúng, tìm hiểu vai trò của buổi gặp trong đời sống nhiều nhóm. Muốn bàn mặt chính trị, phải có chứng cứ riêng về lợi ích và quan hệ quyền lực.')+
   self('Một gia đình có người tham gia và người không tham gia. Có thể lấy lịch mới làm căn cứ yêu cầu cả nhà cùng dự không?','Không. Điều 24 Hiến pháp bảo đảm quyền tự do tín ngưỡng, tôn giáo, bao gồm cả lựa chọn không theo tôn giáo. Đổi giờ có thể mở thêm cơ hội tham gia, còn lựa chọn thuộc về mỗi người.'),
  book(6,'115–118','73–77',['https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/52-vbhn-vpqh.pdf#page=7','Hiến pháp, bản hợp nhất 52/VBHN-VPQH năm 2025, Điều 24']),
  choose('Nguồn tư liệu còn lại',['Chỉ còn hai lịch','Có thêm biên bản']));


 // Chương 7
 add('SP1035','7.1','Một người có thể là chị, là mẹ và là bạn cùng phòng',
  p('Hạnh là chị của Thu. Hai chị em cùng mẹ đẻ, khác cha đẻ. Hạnh đã nhận An làm con nuôi theo đúng quy định. Khi đi học xa, Hạnh ở ghép với Mai, người bạn mới quen. Người lập sơ đồ định nối tất cả các cặp bằng cùng một nét ghi “người nhà”.'),
  ()=>fig(art(235,
   rect(4,88,80,51,wash,5,green)+txt(44,120,'Hạnh',ink,18)+
   many(3,i=>{
    const y=37+77*i;
    return trace('M84 113 L103 '+y+' H235',dim,1.9,i===2?'5 4':'')+
      txt(170,y-8,['Cùng mẹ đẻ','Con nuôi','Ở ghép'][i],ink,16)+
      rect(235,y-21,80,42,i===2?paper:fog,5,i===2?dim:blue)+txt(275,y+6,['Thu','An','Mai'][i],ink,18);
   }),'Hạnh và Thu cùng mẹ đẻ. Hạnh là mẹ nuôi của An. Hạnh ở ghép với Mai.',320),
   'Đọc từ Hạnh sang từng người. Nét đứt chỉ thông tin về nơi ở.'),
  ()=>p('Với Thu, căn cứ là <strong>huyết thống</strong>. Với An, căn cứ là quan hệ nuôi con nuôi đã được xác lập. Hai căn cứ này vẫn còn khi Hạnh đi học xa. Việc ở ghép với Mai cho biết một sắp xếp sinh hoạt, chưa đủ xác lập quan hệ gia đình.')+
   p('Nếu Hạnh và Thu lựa chọn tôn giáo khác nhau, dữ kiện mới ấy nói về niềm tin của từng người. Nó không làm thay đổi quan hệ cùng mẹ đẻ.')+
   self('Nếu chỉ biết Mai thường đón An về sau giờ học, có nên đổi nhãn “bạn” của Mai thành “mẹ nuôi” của An không?','Chưa có căn cứ. Đón trẻ là một việc chăm sóc cụ thể. Để ghi quan hệ mẹ nuôi và con nuôi cần có căn cứ về việc nuôi con nuôi đã được xác lập.'),
  book(7,'128–129','5–11',['https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/9/121-vbhn-vpqh.pdf#page=2','Luật Hôn nhân và gia đình, bản hợp nhất 121/VBHN-VPQH năm 2025, Điều 3 và Điều 78']));

 add('SP1035','7.2','Khi nào một mẹo trong nhà thành cách làm chung của tổ thợ?',
  p('Anh em Hà thường cùng đóng gói đồ khi nhà chuyển trọ. Một người ghi tên từng thùng, người kia đọc lại để tránh gửi nhầm. Hà mang ý tưởng ấy đến tổ làm hàng. Đọc đoạn kết để tìm chiều tác động giữa gia đình và xã hội.'),
  v=>table('Con đường của một kinh nghiệm nhỏ',['Nơi','Việc ghi nhận được'],[
   ['Ở nhà','Hai anh em tập kiểm tra chéo và sửa được nhãn viết nhầm.'],
   ['Ở tổ thợ',v?'Tổ thử chia cặp, phát hiện chỗ ghi địa chỉ dễ nhầm rồi bổ sung một dòng xác nhận.':'Hà kể lại cách làm khi nghỉ giữa ca. Chưa ai thử trong công việc.'],
   ['Về nhà',v?'Hà mang mẫu đã sửa về. Hai anh em dùng dòng xác nhận cho lần dọn trọ tiếp theo.':'Hai anh em tiếp tục dùng cách cũ.']
  ]),
  v=>p(v?'Có thể theo được cả hai chiều. Kinh nghiệm trong gia đình trở thành một cách phối hợp ở tổ thợ. Sáng kiến của tổ lại đi theo Hà về nhà và thay đổi thói quen của hai anh em.':'Kinh nghiệm đã đi từ gia đình tới một cuộc trò chuyện ở nơi làm việc. Chưa thể viết tổ đã áp dụng hoặc cách làm ở tổ đã tác động ngược về gia đình.')+
   p('Gọi gia đình là <strong>cầu nối</strong> khi theo dấu điều mà cá nhân học, trao đổi và mang từ môi trường này sang môi trường kia. Còn nếu muốn hiểu gia đình là tổ ấm, hãy tìm sự gắn bó, an toàn và nâng đỡ mà các thành viên cảm nhận.')+
   self('Xét một tổ khác đã dùng cách tương tự từ một năm trước khi Hà tới. Cần sửa chi tiết nào trong câu “Hà đã tạo ra thói quen ấy ở tổ”?','Phải bỏ ý cho rằng Hà khởi đầu thói quen. Có thể giữ nhận xét Hà mang một kinh nghiệm từ gia đình tới trao đổi. Muốn ghi nhận đóng góp mới, cần tìm thay đổi cụ thể sau lần trao đổi đó.'),
  book(7,'129–131','13–19'),choose('Phần cuối câu chuyện',['Hà mới kể lại','Tổ làm thử và sửa mẫu']));

 add('SP1035','7.3','Ba thế hệ cùng thu âm một điệu ru, đang làm việc gì?',
  p('Bà hát điệu ru của quê mình. Con trai ghi âm, cháu gái viết lời giới thiệu để gửi đến ngày hội của khu phố. Một bức ảnh chụp cả nhà quanh chiếc máy ghi âm chưa đủ để chọn chức năng gia đình. Hãy đổi phần trích từ cuộc trò chuyện.'),
  v=>table('Chi tiết làm thay đổi cách đọc',['Góc đọc','Dấu hiệu trong lời kể'],[
   ['Điều được chú ý',[
    'Cháu nghe chưa rõ vài từ. Bà giải nghĩa, rồi cháu tự kể lại ý từng câu.',
    'Cả nhà giữ làn điệu cũ, cùng viết thêm một đoạn về chuyến phà mới của quê mình.',
    'Cả nhà cùng đọc quy ước của khu phố về giờ sinh hoạt chung rồi chuyển buổi thu âm sang giờ phù hợp.'
   ][v]],
   ['Thử kiểm lại',[
    'Cháu đã hiểu và giải thích được gì sau khi nghe bà?',
    'Phần nào được lưu giữ và phần nào do các thế hệ sáng tạo thêm?',
    'Cả nhà đã đưa quy tắc chung nào vào cách tổ chức việc của mình?'
   ][v]]
  ]),
  v=>p([
    'Cháu đã học được nghĩa của lời ru. Đây là biểu hiện của <strong>nuôi dưỡng, giáo dục</strong>. Nếu sau đó cháu chỉ lại cho bà cách nghe bản thu, chiều truyền kỹ năng đổi từ cháu sang bà.',
    'Làn điệu được lưu giữ, lời mới gắn với đời sống hiện tại. Hai dấu hiệu ấy làm rõ chức năng <strong>văn hóa</strong> ở phần mở rộng. Chỉ chép lại nguyên lời cũ đã cho thấy lưu giữ, chưa cho thấy sáng tạo thêm.',
    'Điều được quan sát là cách gia đình đưa quy ước chung vào đời sống. Trong phần mở rộng của học phần, đó là chức năng <strong>chính trị</strong>. Việc thu âm hay có mặt ở ngày hội tự nó chưa đủ cho nhận định này.'
   ][v])+
   p('Khi câu hỏi giới hạn ở <strong>bốn chức năng cơ bản</strong>, hãy xét việc tái sản xuất ra con người, nuôi dưỡng và giáo dục, làm kinh tế và tổ chức tiêu dùng, đáp ứng nhu cầu tâm sinh lý và duy trì tình cảm. Trang 133 giáo trình và trang chiếu 31 còn bàn về văn hóa và chính trị ở phần mở rộng.')+
   self('Bà sống xa gia đình. Mỗi tối con cháu mở bản thu rồi gọi điện để bà bớt nhớ nhà. Bản thu ấy bây giờ giúp nhận ra chức năng cơ bản nào?','Nhu cầu trực tiếp là được gần gũi và chia sẻ, nên trọng tâm là duy trì tình cảm. Nếu hỏi riêng việc cân đối tiền mua máy, trọng tâm chuyển sang kinh tế và tổ chức tiêu dùng.'),
  book(7,'131–133','20–21, 26–32'),choose('Gia đình kể về đoạn nào?',['Giải nghĩa lời ru','Viết thêm lời mới','Đổi giờ thu âm']));

 add('SP1035','7.4','Hai chữ ký có cho biết vợ chồng đã cùng quyết định?',
  p('Một cặp vợ chồng dự định chuyển nhà để thuận đường đi làm. Cả hai ký vào bảng dự tính chi phí của gia đình. Khi phỏng vấn về bình đẳng trong nhà, nên hỏi thêm điều gì ngoài việc ai đã ký?'),
  v=>table('Hai cách đi đến cùng một bản dự tính',['Thời điểm','Diễn biến giả định'],[
   ['Trước khi ký',v?'Cả hai đã xem thu nhập, các khoản nợ và hai phương án. Mỗi người đề xuất một thay đổi.':'Một người giữ bảng thu nhập và nợ, người kia chỉ được biết số tiền dự chi.'],
   ['Khi ký',v?'Hai người chọn phương án đã điều chỉnh sau khi trao đổi.':'Cả hai ký vào phương án đã soạn sẵn.']
  ]),
  v=>p(v?'Lần này có bằng chứng cụ thể về chia sẻ thông tin, đề xuất và cân nhắc phương án. Có thể mô tả cách họ cùng tham gia ở quyết định này. Muốn nhận xét quan hệ lâu dài, phải xem thêm các quyết định khác.':'Hai chữ ký cho biết ai đã ký. Chưa rõ người thiếu thông tin có thể so sánh và đề nghị sửa phương án hay không. Khi phỏng vấn, cần hỏi họ được xem những gì và có cơ hội thay đổi lựa chọn vào lúc nào.')+
   p('Điều 17 Luật Hôn nhân và gia đình ghi nhận quyền và nghĩa vụ ngang nhau của vợ chồng. Khi phân tích đời sống, nên tách <strong>quyền được ghi nhận</strong> khỏi những điều kiện cụ thể giúp mỗi người thực hiện quyền.')+
   self('Ở một tình huống khác, hai người dự định kết hôn tại Việt Nam trong năm 2027. Chữ ký của hai gia đình vào biên bản đồng thuận thay được việc đăng ký không?','Không. Với trường hợp kết hôn mới, khoản 1 Điều 9 yêu cầu đăng ký tại cơ quan nhà nước có thẩm quyền. Sự đồng thuận của gia đình cũng không thay cho lựa chọn tự nguyện của chính hai người.'),
  book(7,'134–137','39, 42, 47–54',['https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/9/121-vbhn-vpqh.pdf#page=6','Luật Hôn nhân và gia đình, bản hợp nhất 121/VBHN-VPQH năm 2025, Điều 8, 9 và 17']),
  choose('Lời kể trước khi hai người cùng ký',['Chỉ biết mức dự chi','Cùng xem và đề xuất']));

 add('SP1035','7.5','Hoàn thành bình xét đúng hạn có cho biết gia đình được chăm sóc tốt hơn?',
  p('Một địa phương tổng kết phong trào xây dựng gia đình văn hóa. Bản tin đặt ngày bình xét cạnh ngày công bố danh sách rồi kết luận người đi làm xa đã yên tâm hơn về việc chăm sóc người thân. Hãy kiểm lần lượt phần nói về thời hạn và phần nói về đời sống.'),
  v=>{
   const early=v===0,day=early?'22/11':'25/11';
   return fig(art(210,
    left(10,22,'Lịch giả định · tháng 11/2026',ink,17)+
    rule(84,53,84,179,dim,2)+
    right(65,59,day,ink,17)+dot(84,53,6,early?green:rust)+left(104,59,'Bình xét xong',ink,17)+
    right(65,118,'27/11',ink,17)+dot(84,112,6,blue)+left(104,118,'Có quyết định tặng',ink,17)+
    right(65,179,'30/11',ink,17)+dot(84,173,6,blue)+left(104,179,'Công bố danh sách',ink,17),
    'Bình xét xong ngày '+day+', có quyết định tặng ngày 27 tháng 11 và công bố danh sách ngày 30 tháng 11 năm 2026.',320),
    'Ba ngày gắn với ba việc riêng. Hình xếp theo thứ tự, khoảng cách giữa các mốc không theo số ngày.');
  },
  v=>p('Khoản 1 Điều 4 quy định hoàn thành <strong>bình xét trước ngày 25 tháng 11</strong> hằng năm. '+(v?'Hoàn tất ngay ngày 25 đã trễ so với mốc này. Việc công bố sớm sau quyết định không sửa được ngày hoàn tất bình xét.':'Hoàn tất ngày 22 đáp ứng riêng yêu cầu về thời điểm đó. Công bố sau ngày 25 chưa phải bằng chứng bình xét chậm.')+' Điều 5 đặt thời hạn công bố riêng, trong 15 ngày kể từ ngày có quyết định tặng.')+
   p('Muốn biết việc chăm sóc tốt hơn hay chưa, cần hỏi gia đình. Chẳng hạn, cùng 20 hộ có người đi làm xa, số hộ được hỗ trợ đúng giờ khi cần tăng từ 12 lên 15. Tỷ lệ tăng từ 60% lên 75%, tức 15 điểm phần trăm. Cần nghe thêm trải nghiệm của từng nhà trước khi kết luận họ yên tâm hơn hoặc quy thay đổi cho phong trào.')+
   self('Chỉ còn tờ công bố ngày 30/11. Có thể khôi phục ngày bình xét và kết luận đúng hạn không?','Không. Cả hai lịch giả định đều có ngày công bố 30/11. Phải tìm tài liệu ghi khi nào hoàn thành bình xét. Muốn đánh giá riêng hạn công bố, lại cần ngày có quyết định tặng.'),
  book(7,'137–143','57–72',['https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/09-vbhn-bvhttdl.signed.pdf#page=2','Bộ Văn hóa, Thể thao và Du lịch, bản hợp nhất 9/2026/VBHN-NĐ-BVHTTDL, khoản 1 Điều 4 và Điều 5']),
  choose('Thay ngày hoàn thành bình xét',['Ngày 22/11','Ngày 25/11']));

})();

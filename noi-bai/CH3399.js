'use strict';
(()=>{
 const {lesson,see,join,range,panel,para,bold,choice,slide,tab,rgba,path,chip,hbar,point,tag,draw,fig,art,p,rect,dot,rule,txt,left,right,tip,trace,ref,fmt,ink,dim,paper,green,wash,blue,fog,rust,tint,gold,wheat,line}=VI_DU_HK262.notebook('CH3399');

 const band=(x,y,w,h,c)=>rect(x,y,w,h,c,h/2);
 const bracket=(x,y,u,c=dim)=>trace('M'+x+' '+(y-6)+'v6H'+u+'v-6',c,1.7);
 const g=(x,y,children)=>'<g transform="translate('+x+' '+y+')">'+children+'</g>';
 const anim=s=>'<g class="nb-anim">'+s+'</g>';
 const getF=(x,d=1)=>Number(x).toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d});
 const oval=(x,y,r,s,fill=wash,stroke=green,w=2,a=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'" transform="rotate('+a+' '+x+' '+y+')" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const book=(s)=>'CH3399 · '+s;
 const chemistry=(key,label)=>['https://goldbook.iupac.org/terms/view/'+key,'IUPAC · '+label];
 const ost=(url,label)=>['https://openstax.org/books/'+url,'OpenStax · '+label];
 const rel=(x,y,t,c=green,bg=wash,w=82,h=32,n=17)=>chip(x-w/2,y-h/2,w,h,t,c,bg,n);
 const phat=(x)=>fmt(x*100,1)+'%';
 const pink=['https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-1-principles-of-vaccination.html','CDC Pink Book · nguyên lý miễn dịch'];
 const bcell=['https://openstax.org/books/microbiology/pages/18-4-b-lymphocytes-and-humoral-immunity','OpenStax · lympho B và đáp ứng dịch thể'];
 const tcell=['https://openstax.org/books/microbiology/pages/18-3-t-lymphocytes-and-cellular-immunity','OpenStax · lympho T và miễn dịch tế bào'];
 const linked=['https://www.ncbi.nlm.nih.gov/books/NBK27142/','Janeway · nhận diện liên kết'];
 const globe=['https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-what-is-vaccination','WHO · chủng ngừa và miễn dịch'];
 const scale=(x,y,k,s,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+k+')">'+s+'</g>';
 const antibody=(x,y,k=1,angle=0,highlight=rust,c=blue)=>scale(x,y,k,
   join([-1,1],u=>path([[3*u,31],[3*u,-1],[25*u,-26]],c,5)+
    path([[9*u,-2],[31*u,-24]],green,4)+rule(22*u,-23,27*u,-29,highlight,5)+
    rule(28*u,-21,33*u,-27,highlight,4)+rule(u*10,-9,u*14,-7,dim,1.5))+
    rule(-3,4,3,4,dim,2)+rule(-3,11,3,11,dim,2),angle);
 const person=(x,y,c=green,bg=wash,k=1)=>scale(x,y,k,dot(0,-18,11,bg,c,2)+
   trace('M-20 20V12Q-19 -3 0 -3Q19 -3 20 12V20Z',c,2,'',bg));

 const lymph=(x,y,r,c=green,bg=wash,letter='B')=>dot(x,y,r,bg,c,2.2)+
    oval(x-r*.06,y+r*.02,r*.65,r*.69,paper,c,1.3,-24)+
    (letter?txt(x-r*.05,y+Math.min(r*.2,7),letter,c,Math.min(r*.78,21),680):'');
 const peptide=(x,y,k=1,c=rust)=>scale(x,y,k,join([-2,-1,0,1,2],n=>dot(n*10,Math.abs(n)%2?2:-2,5,n%2?tint:wheat,c,1.5)));
 const surface=(x,y,k=1)=>scale(x,y,k,trace('M-43 8 C-56 -5 -39 -23 -23 -22 L-14 -35 L0 -25 Q27 -37 32 -15 C57 -10 48 16 28 19 C18 45 -10 27 -14 24 Q-33 32 -43 8Z',green,2.5,'',wash)+trace('M-24 -22L-14 -35L0 -25',rust,5)+trace('M21 26Q10 35 0 30',blue,4.5));
 const total=(v,n,d=1)=>fmt((v/n)*100,d)+'%';
 const dotsRow=(n,x,y,step,fn)=>range(n,i=>fn(x+i*step,y,i));


lesson('1.1','Một tỷ lệ 80% có thể đang bỏ sót ai?',
 'Trong 180 người được mời vào một khảo sát giả định, 150 người có kết quả hợp lệ. Có 120 người trong số đó đạt tiêu chí về một chỉ dấu miễn dịch. Tình trạng của 30 người còn lại chưa biết. Một bản tin viết “80% được bảo vệ”. Hãy xem phép chia đúng ở đâu và câu diễn đạt đi quá dữ kiện ở đâu.',
 [globe,pink,book('Buổi 1–2 · khái niệm chủng ngừa')],choice('Điều đã biết về 30 người còn lại',['Vẫn chưa biết','Giả sử không ai đạt','Giả sử cả 30 đều đạt']),
 i=>{
   const count=[120,120,150][i],s=join(['Đạt','Chưa đạt','Thiếu'],(t,j)=>rel(80+150*j,32,t,[green,rust,blue][j],[wash,tint,fog][j],124,34,17))+
    range(18,k=>{
     const u=42+k%9*47,y=92+58*Math.floor(k/9),j=k<12?0:k<15?1:!i?2:i===1?1:0;
     return person(u,y,[green,rust,blue][j],[wash,tint,fog][j],.91)+txt(u,y+15,['+','−','?'][j],[green,rust,blue][j],16,720)
    })+
    rule(296,120,296,184,dim,1.5,'5 4')+bracket(306,196,438,blue)+txt(372,217,'30 người',blue,16)+
    txt(230,253,i?count+' / 180 ≈ '+total(count,180):'120 / 150 = 80%',ink,19,670);
   return [panel(273,anim(s),'Mỗi biểu tượng ứng với mười người. '+(i?count+' người đạt trong giả định này.':'120 đạt, 30 chưa đạt và 30 chưa có dữ liệu.'),'Ba biểu tượng cuối hàng dưới là nhóm chưa có kết quả gốc. Hai giả định chỉ dùng để tìm biên.'),
    ['Trong nhóm có dữ liệu, 120/150 = 80%. Với toàn bộ người được mời, tử số có thể từ 120 đến 150 và mẫu số là 180. Phải viết <strong>từ 66,7% đến 83,3%</strong> nếu chỉ dựa vào hai cận làm tròn này.','Đây là cận thấp. Tử số vẫn là 120 nhưng ta đã kể cả 30 người thiếu kết quả vào mẫu số. Có 120/180 ≈ 66,7%. Giả định cực biên không biến một hồ sơ thiếu thành bằng chứng về một người cụ thể.','Đây là cận cao. Tử số tăng lên 120 + 30 = 150 và mẫu số là 180, tức khoảng 83,3%. Hai cận chỉ phản ánh phần chưa biết, không phải khoảng tin cậy thống kê.'][i],
   'Tiêu chí ở đây là một chỉ dấu. Muốn mô tả mức bao phủ phải có số người đã nhận vaccine và dân số đích. Muốn đánh giá khả năng bảo vệ phải nêu kết cục, thời gian và nhóm đối chiếu. Số 80% tự nó không trả lời hai câu hỏi sau.']
 },'Nếu cuối cùng đúng 75% của cả 180 người đạt tiêu chí thì trong 30 hồ sơ bổ sung có bao nhiêu người đạt?',
 'Cần 0,75 × 180 = 135 người đạt. Trừ 120 đã biết còn 15 trong 30. Phép tính này khôi phục số đếm, không cho biết danh tính hay tình trạng sức khỏe của ai.',
 'Vẽ 18 ký hiệu, mỗi ký hiệu là 10 người. Khoanh nhóm có dữ liệu trước rồi khoanh cả 18 để nhìn ra hai mẫu số.')

lesson('1.2','Gắn mỗi mốc với chủ thể và động từ',
 ['Một tờ ghi nhớ chỉ có chữ “đầu tiên” và một con số rất dễ đánh lừa người học. Hãy đọc mỗi hàng thành câu có chủ thể, hành động và phạm vi. Khoảng cách giữa các hàng chỉ để đọc thứ tự.','Với COVID-19, <strong>EUL</strong> là <em>Emergency Use Listing</em>, tức việc WHO đưa một sản phẩm vào danh sách sử dụng khẩn cấp. Ngày 31/12/2020 đánh dấu lần đầu WHO làm việc đó cho một vaccine COVID-19. Muốn tìm quyết định cấp phép của một nước, cần xác định nước và cơ quan quản lý tương ứng.'],
 [['https://www.who.int/news/item/31-12-2020-who-issues-its-first-emergency-use-validation-for-a-COVID-19-vaccine-and-emphasizes-need-for-equitable-global-access','WHO · thông cáo 31/12/2020'],['https://www.who.int/news-room/questions-and-answers/item/q-a-for-guidelines-on-emergency-use-listing-procedure','WHO · phạm vi EUL'],['https://www.who.int/news-room/events/detail/2020/05/08/default-calendar/commemorating-the-40th-anniversary-of-smallpox-eradication','WHO · các mốc đậu mùa'],['https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-10-hepatitis-b.html','CDC · lịch sử vaccine viêm gan B'],['https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-20-rubella.html','CDC · mốc MMR tại Hoa Kỳ']],
 choice('Đối chiếu',['Đậu mùa · ba mốc cuối','COVID-19 · hai cấp quyết định','Hoa Kỳ · tên sản phẩm']),
 i=>{
  let lines=[
   [['1977','Somalia','Ca tự nhiên cuối đã biết'],['1979','Ủy ban toàn cầu','Ký văn bản chứng nhận'],['1980','Đại hội đồng Y tế Thế giới','Chính thức công nhận']],
   [['31/12','WHO · năm 2020','EUL đầu tiên cho vaccine COVID-19'],['?','Cơ quan cấp phép của nước X','Chưa có văn bản trong hồ sơ']],
   [['1971','Sởi, quai bị và rubella','Vaccine phối hợp MMR'],['1981','Viêm gan B','Vaccine nguồn gốc huyết tương'],['1986','Viêm gan B','Vaccine tái tổ hợp']]
  ][i];
  const s=(i===1?'':rule(90,44,90,220,dim,2,'4 5'))+
    join(lines,([year,a,b],j)=>{
      const y=42+88*j,c=j===0?green:j===1?blue:rust;
      return right(66,y+7,year,c,17,690)+point(90,y,7,c)+left(112,y-3,a,ink,17,650)+left(112,y+23,b,c,17,560)
    });
  return [panel(i===1?184:274,anim(s),lines.map(row=>row.join(' · ')).join('. '),i===1?'Dấu hỏi chỉ thông tin còn thiếu. Hai hàng không ngụ ý một trật tự cấp phép.':'Đọc theo hàng từ trên xuống, năm ở cột trái.'),
   ['Năm 1977 trả lời câu hỏi về ca mắc tự nhiên cuối đã biết ở Somalia. Ngày 9/12/1979, các thành viên ủy ban quốc tế ký văn bản chứng nhận. Ngày 8/5/1980 là mốc Đại hội đồng Y tế Thế giới chính thức công nhận thanh toán đậu mùa. Giữ chữ “tự nhiên” là điều quyết định khi đọc mốc 1977.','WHO đánh giá hồ sơ để đưa vào danh sách. Cơ quan quốc gia có thể dựa vào đánh giá này khi ra quyết định riêng. Không thể tự điền 31/12/2020 vào dòng trống, cũng chưa suy được quyết định quốc gia nằm trước hay sau mốc ấy.','Các mốc trong cột này chỉ xét Hoa Kỳ. Từ “tái tổ hợp” phân biệt mốc 1986 với 1981. MMR là tên phối hợp ba bệnh đích. Cần đọc đúng cả cụm trước khi đếm, xem thêm '+see('6.2','bảng tên ở 6.2')+'.'][i],
    'Một cách làm bài là che cột năm rồi thử hoàn thành từng câu. Nếu hai hàng vẫn nghe giống hệt, kiểm tra xem đã bỏ quên tên cơ quan, phạm vi hoặc loại sản phẩm nào.']
 },'Có thể sửa câu “WHO cấp phép vaccine COVID-19 đầu tiên của thế giới vào ngày 31/12/2020” như thế nào?',
 'Viết “Ngày 31/12/2020, WHO lần đầu đưa một vaccine COVID-19 vào danh sách sử dụng khẩn cấp của tổ chức này.” Câu mới giới hạn đúng hành động và chủ thể, không nói thay mọi cơ quan quốc gia.',
 'Dựng ba cột “khi nào”, “ai hoặc ở đâu” và “việc gì”. Dành riêng một dòng có dấu hỏi cho quyết định chưa có trong tài liệu.')

lesson('1.3','Ai tạo ra những kháng thể đang được nhắc đến?',
 'Trên phiếu chỉ có dòng “đã có kháng thể ở lần quan sát đầu”. Ngày quan sát đầu tiên của người nghiên cứu có thể rất muộn so với lịch sử của người được quan sát. Thử thêm một dòng thông tin rồi xem cách phân loại thay đổi thế nào.',
 [pink,['https://openstax.org/books/microbiology/pages/18-5-vaccines','OpenStax · miễn dịch chủ động và thụ động']],choice('Dòng thông tin bổ sung',['Chưa có thông tin khác','Mẹ truyền IgG qua nhau thai','Người nhận tự tạo sau chủng ngừa','Kháng thể sẵn từ chế phẩm']),
 i=>{
   const c=i===2?green:blue;
   const origin=[point(86,91,29,dim)+txt(86,100,'?',dim,26),person(86,95,blue,fog,1.46),lymph(86,90,31,green,wash,'B'),rect(50,60,72,62,fog,10,blue,2)+antibody(86,90,.67)][i];
   const s=txt(86,29,['Nguồn','Người mẹ','Trong cơ thể','Chế phẩm'][i],ink,18,640)+txt(355,29,'Người đang xét',ink,18,640)+
    origin+person(355,95,green,wash,1.5)+
    (i===2?trace('M49 47Q35 47 35 64V126Q35 142 51 142H386Q408 142 408 126V60Q408 47 390 47Z',green,1.6,'5 4'):'')+
    (i?tip(132,91,302,91,c,2.4):rule(132,91,302,91,dim,2,'6 5'))+
    antibody(217,90,.82,0,rust,c)+
    txt(230,177,['Chưa thể gán nguồn','IgG được truyền từ mẹ','Tự tạo đáp ứng','Nhận kháng thể có sẵn'][i],ink,18,630)+
    chip(37,202,386,42,['Chưa đủ để phân loại','Thụ động · tự nhiên','Chủ động · qua can thiệp','Thụ động · qua can thiệp'][i],c,i===2?wash:fog,18);
   return [panel(264,anim(s),['Chưa biết nguồn kháng thể.','IgG từ mẹ sang con.','Chính cơ thể người nhận tạo kháng thể.','Một nguồn chế phẩm cung cấp kháng thể sẵn.'][i],i===2?'Khung nét đứt bao một cơ thể. B là dòng tế bào B của chính người đang xét.':'Chữ Y biểu thị kháng thể. Xét riêng nguồn của phần kháng thể được nói đến.'),
    ['Một kết quả ban đầu phù hợp cả với khả năng cơ thể từng tự tạo kháng thể lẫn khả năng đã nhận kháng thể có sẵn. Không đủ căn cứ để chọn một nguồn hoặc kết luận về trí nhớ.','Phân tử IgG được tạo trong cơ thể mẹ. Với người con, nhận kháng thể sẵn qua nhau thai là thụ động tự nhiên. Chỉ việc nhận ấy chưa chứng minh người con đã tự xây dựng trí nhớ với đích này.','Khi chính cơ thể tạo đáp ứng, ta gọi là chủ động. Sự kiện khởi đầu ở đây là chủng ngừa nên thuộc nhánh qua can thiệp. Tương bào biệt hóa từ dòng B là tế bào tiết kháng thể.','Nhận phân tử có sẵn là thụ động đối với người nhận. Từ “qua can thiệp” mô tả hoàn cảnh. Chữ này cũng xuất hiện ở chủng ngừa nên đứng một mình chưa đủ để xác định chủ động hay thụ động.'][i],
   'Hai câu hỏi độc lập là “ai tạo kháng thể?” và “trong hoàn cảnh nào?”. Một người có thể có nhiều nguồn khác nhau theo thời gian. Mô hình chỉ xét một phần đã được xác định nguồn.']
 },'Trong một câu chuyện khác, cơ thể tự tạo đáp ứng sau khi tiếp xúc tự nhiên và mắc bệnh. Đó là ô nào còn thiếu trong bảng hai trục?',
 'Chủ động, tự nhiên. Hai ô chủ động cùng có đặc điểm người được xét tự tạo đáp ứng. Hai ô tự nhiên lại khác nhau ở chỗ người con có thể nhận sẵn IgG của mẹ.',
 'Kẻ bảng hai hàng chủ động và thụ động, hai cột tự nhiên và qua can thiệp. Điền các ví dụ vào ô. Giữ phiếu chưa rõ nguồn ở bên ngoài bảng.')

lesson('1.4','Hai nhóm cùng 5% có nghĩa là cả chương trình không có khác biệt?',
 'Hai khu giả định có cùng thời gian theo dõi và cùng định nghĩa biến cố. Khu A có chương trình, 800 người đã nhận và 200 người chưa nhận. Khu B chưa có chương trình và có 1.000 người. Hãy chọn hai hàng phù hợp với câu hỏi trước khi tính chênh lệch.',
 [['https://courses.washington.edu/b578a/readings/halloran1997.pdf#page=9','Halloran và cộng sự · các phép so sánh trong quần thể'],['https://pmc.ncbi.nlm.nih.gov/articles/PMC5735016/','Đánh giá hiệu quả trong quần thể'],book('Miễn dịch ở cấp quần thể')],choice('Câu hỏi so sánh',['Người chưa nhận ở hai khu','Hai nhóm trong A','Cả A với cả B']),
 i=>{
   const data=[['A · Đã nhận',16,800],['A · Chưa nhận',10,200],['A · Tất cả',26,1000],['B · Tất cả',50,1000]],marked=[[1,3],[0,1],[2,3]][i];
   const s=left(24,26,'Nhóm',dim,17)+txt(275,26,'Có biến cố / tổng',dim,16)+right(436,26,'Nguy cơ',dim,16)+
     join(data,([t,n,N],j)=>{
      const y=42+53*j,on=marked.includes(j),c=on?green:dim;
      return rect(10,y,440,44,on?wash:paper,7,on?green:line,on?2:1)+left(24,y+28,t,c,17,630)+txt(275,y+28,n+' / '+fmt(N),ink,17)+right(436,y+28,total(n,N),c,18,670)
     });
   return [panel(261,anim(s),'Nguy cơ bốn hàng lần lượt là 2%, 5%, 2,6% và 5%. Hàng đang xét là '+marked.map(j=>data[j][0]).join(' và ')+'.','Hai hàng viền đậm là cặp cần so. Dòng A · Tất cả đã gộp hai hàng đầu.'),
   ['Trong A, 10/200 = 5% người chưa nhận có biến cố. Trong B, 50/1.000 = 5% vì mọi người đều chưa nhận. Phép so để khảo sát tác động gián tiếp cho chênh lệch quan sát bằng 0. Kết quả này chỉ nói về cặp đang xét.','Trong A, 16/800 = 2% ở nhóm đã nhận và 10/200 = 5% ở nhóm chưa nhận. Chênh lệch là 3 điểm phần trăm. Đây là cặp để xét tác động trực tiếp trong cùng một bối cảnh chương trình.','Toàn A có (16 + 10)/(800 + 200) = 2,6%. B có 5%. Mức chênh là 2,4 điểm phần trăm. Không lấy trung bình cộng của 2% và 5% vì nhóm đã nhận có số người gấp bốn.'][i],
   'Đây là các so sánh mô tả. Muốn quy chênh lệch cho chương trình, còn phải xét tính so sánh được giữa các nhóm, yếu tố gây nhiễu, sự giao thoa giữa khu và độ không chắc chắn.']
 },'Nếu mất dòng “A · Đã nhận” nhưng còn hai dòng còn lại của A, khôi phục nguy cơ bằng cách nào?',
 'Trừ số biến cố trước rồi trừ số người. Có (26 − 10)/(1.000 − 200) = 16/800 = 2%. Trừ trực tiếp hai phần trăm sẽ không trả lại nhóm đã mất.',
 'Vẽ một khung cho mỗi khu. Chia khung A theo tỷ lệ 4 và 1. Nối từng cặp dùng để trả lời ba câu hỏi và viết tên mẫu số lên đường nối.')


lesson('2.1','Thấy một tế bào trình diện thì đã gọi được tên chưa?',
 'Một họa sĩ dùng hai ký hiệu trên mỗi thẻ. Dấu thứ nhất ghi nhận việc nhận ra một kiểu cấu trúc chung. Dấu thứ hai ghi nhận việc trình diện peptide trên MHC II cho T CD4. Dấu cộng là đã quan sát trong hình. Dấu trừ là không thấy trong bối cảnh đang xét. Dấu hỏi nghĩa là thông tin bị mất.',
 [ost('microbiology/pages/18-2-major-histocompatibility-complexes-and-antigen-presenting-cells','Trình diện kháng nguyên'),tcell,book('Buổi 1–2 · tế bào trình diện')],
 choice('Thẻ cần giải thích',['Thẻ A có hai dấu cộng','Thẻ B còn một dấu hỏi','Thẻ C còn một dấu hỏi']),
 i=>{
   const mat=[['+','+'],['+','?'],['?','+'],['−','−']];
   const s=left(28,32,'Thẻ',dim,16)+txt(184,32,'Nhận mẫu',dim,17,630)+txt(353,32,'Trình diện',dim,17,630)+
   join(mat,(row,j)=>{
    const y=72+j*52;
    return rect(12,y-23,436,46,i===j?wash:paper,6,i===j?green:line,i===j?2:1)+txt(46,y+6,'ABCD'[j],ink,18,650)+
     join(row,(m,n)=>{const c=m==='+'?green:m==='?'?rust:dim,x=184+n*169;
       return dot(x,y,17,paper,c,1.5)+txt(x,y+7,m,c,21,660)})
   });
   return [panel(261,s,'A có hai dấu cộng. B thiếu dòng trình diện. C thiếu dòng nhận mẫu. D hai dấu trừ.','Mỗi dòng là một thẻ quan sát. Dấu trừ chỉ có nghĩa trong giới hạn đã nêu.'),
    ['A có cả hai loại hoạt động trên một tế bào. Một tế bào tua có thể nối nhận diện bẩm sinh với đáp ứng thích ứng. Tuy nhiên trình diện trên MHC II cũng gặp ở các tế bào trình diện chuyên nghiệp khác. Cả hai dấu chưa tạo thành bộ nhận dạng duy nhất.','Ở B đã thấy dấu nhận mẫu. Dòng thứ hai thất lạc nên không đủ căn cứ kết luận có hoặc không có trình diện. Chép dấu hỏi thành dấu trừ làm mất một khả năng.','C ghi nhận trình diện. Không thể suy ngược rằng lần quan sát trước chắc chắn đã ghi dấu cộng về nhận mẫu. Hai cột là hai ghi nhận riêng.'][i],
   'Tế bào trình diện và tế bào T tiếp nhận tín hiệu là hai chủ thể. Vẽ chúng tiếp xúc giúp diễn tả liên hệ, không hàm ý tế bào này biến thành tế bào kia.']
 },'Trong bốn thẻ, có ít nhất và nhiều nhất bao nhiêu thẻ mang cả hai dấu cộng nếu tìm lại phần bị mất?',
 'A chắc chắn có cả hai. B và C mỗi thẻ còn có thể thêm một dấu cộng. D đã ghi hai dấu trừ. Vậy cận dưới là 1 và cận trên là 3, không có cách khôi phục một số duy nhất.',
 'Vẽ hai cột dấu. Dùng bút chì điền hai ô chưa rõ theo hai trường hợp cực biên rồi đếm lại số hàng có đủ cặp dấu cộng.')

lesson('2.2','B và T có đang nhìn cùng một bề mặt?',
 ['Cả hai cột trong hình đều nói về nhận diện đặc hiệu. Ở bên trái, hãy tìm nơi đầu chữ Y chạm đường bao của một kháng nguyên. Phần được nhận ra gọi là <strong>epitope</strong>. Ở bên phải, theo dõi ngón kẹp phía trên và vật nằm trong rãnh phía dưới.','Để đọc hình này, BCR là thụ thể của tế bào B, TCR là thụ thể của tế bào T. MHC là phân tử trình diện. Cột T chỉ xét ví dụ T CD4 thông thường nhận peptide trên MHC II.'],
 [bcell,tcell,linked,book('Vaccine-chapter 1 · nhóm hình 21–26')],choice('Phần muốn nhìn gần',['Cả hai tiếp xúc','Đầu BCR và bề mặt','TCR và phức hợp bên dưới']),
 i=>{
   const B=txt(113,27,'B · bề mặt',green,18,680)+surface(116,83,1.14)+
     antibody(75,154,1.11)+rule(75,188,75,205,blue,4)+txt(148,165,'BCR',blue,17,680)+
     trace('M18 220 Q99 184 212 220V248H18Z',green,2,'',wash)+txt(115,235,'Tế bào B',green,17,640)+
     (i===1?anim(dot(109,119,21,'none',rust,2.7)):dot(109,119,4,rust));
   const T=txt(347,27,'T · peptide và MHC',blue,18,680)+
    trace('M246 44 H444 V61 Q347 80 246 61Z',blue,1.8,'',fog)+txt(345,61,'T CD4',blue,16,680)+
    join([-1,1],k=>rule(345+k*7,73,345+k*7,88,blue,4)+oval(345+k*11,103,9,20,fog,blue,2,k*-14))+
    right(304,106,'TCR',blue,16,650)+rule(309,101,326,101,blue,1.6)+
    peptide(345,128,.97)+trace('M308 121V130Q308 143 323 143H367Q382 143 382 130V121',green,6)+
    rect(318,152,22,33,wash,6,green,2)+rect(350,152,22,33,wash,6,green,2)+
    rule(329,144,329,151,green,3)+rule(361,144,361,151,green,3)+
    rule(329,185,329,210,green,4)+rule(361,185,361,210,green,4)+left(382,175,'MHC II',green,15,650)+
    trace('M246 218 Q345 194 444 218V248H246Z',green,2,'',wash)+txt(345,235,'Bên trình diện',green,17,640)+
    (i===2?anim(oval(345,126,51,31,'none',rust,2.5)):'');
   return [panel(266,B+rule(230,10,230,250,line,1.7)+T,'BCR chạm một vùng của kháng nguyên nguyên vẹn. TCR nhận phức hợp peptide trên MHC II của tế bào trình diện.','Các hạt nhỏ ở cột T biểu thị một peptide. Hình phóng đại vùng tiếp xúc, không theo tỷ lệ và không quy định hai phần được nhận phải trùng nhau.'),
    ['BCR có thể nhận một vùng ngay trên kháng nguyên nguyên vẹn. Với T trong ví dụ, đơn vị cần đọc là <strong>peptide cùng MHC II</strong>. Chỉ vẽ đoạn peptide trôi riêng sẽ làm mất một nửa quan hệ cần giải thích.','Đầu chữ Y chạm một vùng giới hạn trên đường bao. Một vùng có thể do các phần xa nhau trên chuỗi protein tiến lại gần khi protein gấp. Nếu hình dạng đổi, khả năng nhận diện có thể đổi dù thứ tự các đơn vị trên chuỗi vẫn giữ nguyên.','Ngón kẹp TCR phía trên đọc phức hợp có cả peptide và MHC. Tế bào mang MHC nằm ở phía dưới. Trong một số sơ đồ, chính tế bào B có thể đóng vai trò bên trình diện. Nhãn B và vai trò trình diện có thể cùng đúng.'][i],
    'Đến '+see('3.4','vaccine liên hợp')+', ta sẽ gặp một ví dụ rõ hơn. B có thể nhận phần đường trong khi T hỗ trợ nhận peptide có nguồn từ protein mang. Không thể đổi nhãn D và P chỉ vì cả hai nằm trong một hình.']
 },'Hình bên phải còn TCR và MHC II nhưng phần nằm trong rãnh bị xóa. Có đủ căn cứ gọi đúng peptide đã được nhận không?',
 'Không. MHC II chỉ cho biết lớp phân tử trình diện trong mô hình. Hình thiếu dữ kiện định danh đoạn peptide. Đừng tự lấy nguyên đường bao ở hình B để điền vào rãnh.',
 'Vẽ trước hai màng tế bào ở cột phải rồi đặt TCR, MHC và peptide vào đúng phía. Che một thành phần và nói rõ điều gì không còn đọc được.')

lesson('2.3','Hỗ trợ tạo kháng thể và trực tiếp tiết kháng thể',
 'Hai câu “T CD4 góp phần vào đáp ứng kháng thể” và “tương bào tiết kháng thể” có thể cùng đúng. Chỗ dễ nhầm nằm ở động từ. Hình chỉ giữ một nhánh đáp ứng phụ thuộc T và một ví dụ về chức năng của T gây độc.',
 [bcell,tcell],choice('Động từ đang tìm',['Hỗ trợ','Tiết kháng thể','Tiêu diệt tế bào đích']),
 i=>{
   const plasma=oval(273,111,43,32,wash,green,2.3,-12)+dot(255,116,15,paper,green,2)+
     range(4,k=>trace('M276 '+(94+k*8)+'q10 4 22 -2',green,2.6));
   const ring=(x,y,r,j)=>i===j?anim(dot(x,y,r,'none',rust,2.6)):'';
   const s=lymph(50,59,30,blue,fog,'CD4')+ring(50,59,38,0)+
    tip(89,71,129,96,blue,2.8,8,'5 4')+left(96,48,'Hỗ trợ',blue,17,630)+
    lymph(163,111,28)+tip(195,111,226,111,green)+plasma+ring(273,111,49,1)+
    tip(323,111,352,111,green)+antibody(397,95,.66,18)+antibody(395,141,.55,-24)+
    txt(163,184,'B',ink,17,650)+txt(273,184,'Tương bào',ink,17,650)+txt(396,184,'Kháng thể',ink,17,650)+
    rule(15,205,445,205,line,1.6)+lymph(103,261,31,blue,fog,'CD8')+ring(103,261,39,2)+
    tip(146,261,308,261,rust,2.6)+txt(224,244,'Gây độc',rust,17,650)+
    dot(350,260,32,tint,rust,2)+trace('M340 232L354 253L340 259L355 285',rust,2.1,'4 3')+
    txt(103,321,'T gây độc',ink,17,650)+txt(350,321,'Tế bào đích',ink,17,650);
   return [panel(340,s,'T hỗ trợ tương tác với B. Tương bào của dòng B tiết kháng thể. Ở nhánh khác, T gây độc nhận diện và có thể tiêu diệt tế bào đích.','Vòng ngoài khoanh chủ thể của động từ được chọn. Mũi tên đứt là hỗ trợ. Hai mũi tên liền phía trên lần lượt chỉ biệt hóa và tiết.'),
    ['Lympho T hỗ trợ thuộc nhóm CD4 có thể cung cấp tín hiệu cho tế bào B. Việc một tế bào tham gia vào đáp ứng không buộc chất cuối cùng phải do chính nó tiết ra.','Đi từ chữ Y ngược về bên trái, ta gặp tương bào. Đây là tế bào biệt hóa từ B chuyên tiết kháng thể. Chữ B trong sơ đồ chỉ cả nguồn gốc dòng, còn “tương bào” chỉ rõ trạng thái chức năng đang xét.','Ở nhánh dưới, mô hình xét T gây độc CD8 nhận diện tế bào đích qua phức hợp peptide và MHC I. Một phép đo lượng kháng thể trong máu không đo trực tiếp chức năng này.'][i],
    'Nếu một nhóm vừa có nhiều báo cáo phản ứng sớm, vừa có điểm trung hòa trung bình cao hơn, hai quan sát ở cấp nhóm vẫn chưa cho biết chúng có đi cùng trên từng người. Chúng cũng chưa chứng minh quan hệ nhân quả.']
 },'Một phiếu chỉ còn chữ “có kháng thể”. Có thể kết luận chính người được xét đang có tương bào tiết lượng kháng thể đó không?',
 'Chưa. Có thể đây là kháng thể nhận sẵn, hoặc là phân tử đã được tiết từ trước. Muốn nói về sự tiết ở hiện tại phải có bằng chứng đúng về nguồn và thời điểm, như cách phân loại ở mục 1.3.',
 'Khoanh tương bào rồi vẽ ngược về dòng B. Dùng màu khác cho mũi tên hỗ trợ và thêm dòng T gây độc phía dưới. Ghi chủ ngữ của từng động từ.')

lesson('2.4','Xóa một mốc giữa, đỉnh cao nhất đi đâu?',
 'Đặt cả hai lần gặp cùng một kháng nguyên về thời điểm 0 của riêng chúng. Đường A có các lượt ghi ở mốc 0, 1, 2, 3, 4. Lần gặp lại B cũng được vẽ trên cùng thang chỉ số giả định. Thử xóa mốc 1 ở B và xem người đọc sẽ gọi điểm nào là đỉnh.',
 [bcell,pink,book('Hình đáp ứng sơ cấp và thứ cấp')],choice('Bảng quan sát',['Còn đủ số ghi','B mất mốc 1','B mất cả mốc 1 và 2']),
 i=>{
  const X=k=>65+87*k,Y=v=>224-v*16;
  const A=[1,2,4,6,3],B=[2,11,8,5,4];
  const curve=(vals,c,first)=>{
   let s='';
   vals.forEach((v,k)=>{
    if(k>0&&k<=first)return;
    if(k){let u=k===first+1?0:k-1;s+=rule(X(u),Y(vals[u]),X(k),Y(v),c,2.9,k-u>1?'5 5':'')}
    s+=c===blue?rect(X(k)-5,Y(v)-5,10,10,fog,0,c,2.3):point(X(k),Y(v),5,c)
   });
   return s
  };
  const s=range(4,k=>rule(65,Y(k*4),425,Y(k*4),line,1)+right(50,Y(4*k)+6,4*k,dim,16))+
   rule(65,32,65,224,dim,1.8)+rule(65,224,425,224,dim,1.8)+
   range(5,k=>txt(X(k),249,k,dim,16))+
   left(65,19,'Chỉ số',dim,16,630)+right(424,279,'Mốc từ mỗi lần gặp',dim,16)+
   curve(A,green,0)+anim(curve(B,blue,i))+
   txt(X(3),Y(6)-16,'A · 6',green,17,680)+(i===2?rule(384,95,335,141,blue,1.5)+txt(389,86,'B · 5',blue,17,680):txt(X(1+i),Y(B[i+1])-15,'B · '+B[i+1],blue,17,680));
  return [panel(293,s,'A đạt cao nhất quan sát là 6 tại mốc 3. B có giá trị lớn nhất đang thấy là '+B[i+1]+' ở mốc '+(i+1)+'.','Vòng tròn là lần A, ô vuông là lần B. Nét đứt bắc qua khoảng mất dữ liệu, không thay cho số đã đo.'),
   ['A có đỉnh quan sát 6 ở mốc 3. B lên tới 11 từ mốc 1. Ở mốc đó, mức tăng từ nền là 11 − 2 = 9 ở B, nhưng mới là 2 − 1 = 1 ở A.','B mất mốc 1, điểm cao nhất còn thấy là 8 ở mốc 2. Mũi tên thời gian không thay đổi. Chính danh sách điểm còn đọc được đã thay đổi.','B chỉ còn 2, 5, 4 tại các mốc 0, 3 và 4. Điểm 5 thấp hơn đỉnh quan sát của A. Nhìn cột còn sót rồi kết luận đáp ứng lần sau yếu hơn là bỏ qua cả một khoảng chưa quan sát.'][i],
   'Đỉnh trên bảng chỉ là giá trị lớn nhất trong các lần ghi. Trong mô hình chọn lọc dòng, nhiều tế bào đã có thụ thể khác nhau trước lần gặp đầu. Dòng có nhận diện phù hợp có thể tăng số lượng và tạo tế bào nhớ. Lần gặp sau vì vậy có thể có đáp ứng nhanh hơn. Bản thân hai đường chưa định lượng số tế bào nhớ.']
 },'Nếu có người nối các số còn lại của B bằng nét thẳng và dùng đường đó để tính chính xác giá trị ở mốc mất, họ đã thêm giả định nào?',
 'Họ giả sử biến thiên tuyến tính giữa hai mốc còn lại. Ở bản thiếu mốc 1, nối 2 tới 8 sẽ cho 5 ở giữa. Bảng đủ lại ghi 11. Đường nội suy chỉ cho kết quả theo mô hình đã chọn.',
 'Dùng vòng tròn cho A và ô vuông cho B. Đánh dấu đỉnh đã ghi rồi che hai ô vuông ở giữa, không kéo đường còn lại xuống 0.')


lesson('3.1','Một ô trống có loại bỏ cả một nhóm công nghệ?',
 'Thư viện bài tập có tám thẻ. Mỗi thẻ nhận đúng một nhãn về đích phòng bệnh và một nhãn về nền tảng. Bảng này chỉ mô tả cách biên mục. Thử đọc câu “mọi thẻ nền tảng acid nucleic đều thuộc hàng virus” theo hai chiều.',
 [pink,book('Buổi 3–5 · các trục phân loại')],choice('Đọc từ đâu?',['Cột acid nucleic','Hàng virus','Ô ghi 0']),
 i=>{
  const cell=(v,r,k)=>(!i&&k===0||i===1&&r===0||i===2&&r===1&&k===0)?bold(v):v;
  const matrix=[['Virus','3','2','5'],['Đích khác','0','3','3'],['Tổng','3','5','8']];
  const rows=matrix.map((row,r)=>row.map((v,k)=>k===0?v:cell(v,r,k-1)));
  return [tab(['Đích','Acid nucleic','Nền khác','Tổng'],rows,'Số hồ sơ trong danh mục giả định'),
   ['Bắt đầu từ ba thẻ thuộc cột acid nucleic. Cả ba cùng thuộc hàng virus nên tỷ lệ là 3/3. Mệnh đề đúng cho <strong>ba thẻ đã liệt kê</strong>. Chưa được biến nó thành định nghĩa của một nền tảng.','Bắt đầu từ năm thẻ thuộc hàng virus. Có ba thẻ acid nucleic, tỷ lệ chỉ là 3/5 = 60%. Khác biệt nằm ở điều kiện chọn thẻ. Cả hai câu dùng đúng một ô giao nhưng đổi mẫu số.','Số 0 trong bảng là “không có thẻ như vậy trong danh mục đang đọc”. Nó không thể hiện một định luật loại trừ. Nếu hồ sơ bị thiếu thông tin, người biên mục còn cần một ký hiệu riêng cho “chưa rõ”.'][i],
   'Hàng hỏi bệnh đích thuộc nhóm nào. Cột hỏi nền tảng được mô tả bằng ngôn ngữ gì. Các tên về thành phần miễn dịch nhận diện lại thuộc trục khác. Đặt chúng vào cùng một danh sách loại trừ lẫn nhau sẽ làm một thẻ có vẻ mâu thuẫn với chính nó.']
 },'Nếu mất ô giao 3 và chỉ còn tổng hàng virus 5, tổng cột acid nucleic 3, tổng chung 8, ô giao có thể bằng mấy?',
 'Ít nhất là 5 + 3 − 8 = 0 và nhiều nhất là 3. Các số 0, 1, 2, 3 đều cho bảng đếm không âm nếu chỉ giữ ba tổng trên. Không được lấy lại ô 0 ở bảng cũ vì đề mới chỉ giữ các tổng.',
 'Kẻ bảng hai hàng hai cột. Khoanh cùng một ô giao hai lần, một lần kéo khung theo hàng, một lần theo cột, rồi viết lại hai phép chia.')

lesson('3.2','Đổi màu nét vẽ có làm thay đổi tên nhóm?',
 'Giáo trình dùng hai hình bao với họa tiết giống nhau để nói về hai chế phẩm toàn thể. Tác giả in một hình đậm hơn cho dễ theo dõi. Trước khi đọc chú thích, giới hạn mình ở điều thật sự có trong hình.',
 [pink,['https://openstax.org/books/microbiology/pages/18-5-vaccines','OpenStax · phân loại vaccine']],choice('Chú giải của hình',['Chưa có chú giải','Mở tên nhóm','Đổi sắc độ, giữ chú giải']),
 i=>{
   const view=(x,j)=>{
    const dark=i===2?!j:j,fill=dark?fog:wash,c=dark?blue:green;
    const s=dot(0,0,55,fill,c,2.4)+dot(0,0,43,paper,c,1.6)+range(9,k=>scale(0,0,1,rule(0,-54,0,-66,c,2.4)+dot(0,-69,4.8,fill,c,2),40*k))+
    trace('M-21 -15Q-16 -36 0 -18Q18 -1 28 -13Q37 1 17 14Q-13 36 -24 9Q-27 -1 -10 -3Q6 -4 12 8',c,2.3);
    return txt(x,25,'Hình '+(j?'B':'A'),ink,18,670)+scale(x,119,1,s)+
     txt(x,226,i?(j?'Toàn thể bất hoạt':'Sống giảm độc lực'):'Chưa rõ nhóm',ink,17,650)
   };
   return [panel(249,anim(view(116,0)+view(344,1))+rule(230,14,230,235,line,1.3),'Hai ký hiệu cùng dạng, '+(i?'A được ghi là sống giảm độc lực, B là toàn thể bất hoạt.':'chưa có chú giải tên nhóm.'),'Biểu tượng quy ước, không đại diện cho một tác nhân cụ thể. Không gán ý nghĩa về hoạt tính cho màu.'),
   ['Chỉ có thể nói họa sĩ muốn biểu diễn hai đối tượng ở cấp toàn thể. Không thể chọn hình nào thuộc nhóm sống giảm độc lực chỉ từ độ đậm, số nét hoặc kích thước.','Thông tin phân biệt đến từ tên nhóm. Trong phạm vi mô hình, dạng sống giảm độc lực còn khả năng nhân lên có giới hạn còn dạng toàn thể bất hoạt không có khả năng đó. Cả hai hình vẫn có thể dùng đường bao nguyên vẹn.','Cùng hai tên như trước, chỉ hoán đổi màu. Nếu đáp án đổi theo màu thì người đọc đã bám vào tín hiệu trang trí. Khái niệm đặt trong chú thích mới là căn cứ phân loại.'][i],
   'Trong một số hệ phân loại, “inactivated” là nhánh rộng bao gồm cả các dạng không sống chỉ chứa thành phần. Khi ghi “toàn thể bất hoạt”, người viết đã thu hẹp nhánh ấy. Phải xác định mức phân loại trước khi đếm.']
 },'Một báo cáo chỉ cho biết chế phẩm không sống. Có thể tự thêm cụm “toàn thể” vào nhãn không?',
 'Chưa thể. Một chế phẩm chỉ chứa một thành phần cũng có thể thuộc nhóm không sống. Cần thêm thông tin về thành phần được mô tả. Nhãn này cũng chưa cho biết mức bảo vệ với một kết cục.',
 'Vẽ hai đường bao giống nhau rồi che chú giải. Ghi một điều có thể quan sát và một điều chỉ biết sau khi đọc tên nhóm.')

lesson('3.3','Cùng là protein, vai trò trong câu có giống nhau?',
 'Ba dòng trong một phiếu từ vựng mô tả ba vai trò. X là giải độc tố được nêu như kháng nguyên đích. Y là protein mang trong một ví dụ về kháng nguyên đường. Z là kháng thể nhận diện độc tố tương ứng. Thử bỏ cột tên và chỉ giữ câu hỏi đi kèm.',
 [pink,linked,book('Buổi 3–5 · thành phần và giải độc tố')],choice('Đọc theo vai trò',['X · Kháng nguyên đích','Y · Protein mang','Z · Kháng thể']),
 i=>{
  const s=join(['X','Y','Z'],(t,j)=>{
    const y=53+96*j,on=j===i,c=on?green:dim;
    let art=j===0?surface(112,y,.77):j===1?oval(112,y+10,32,17,fog,blue)+
     rule(112,y-8,112,y-18,dim)+range(4,k=>rect(78+18*k,y-29,14,14,wheat,2,gold,1.5)):antibody(112,y,.88);
    return rect(9,y-42,442,83,on?wash:paper,8,c,on?2:1.2)+txt(34,y+6,t,c,20,720)+art+
     left(176,y-5,['Được nhận diện','Giữ vai trò mang','Nhận diện đích'][j],ink,18,670)+
     left(176,y+21,['Giải độc tố','Protein dưới chuỗi ô','Kháng thể kháng độc tố'][j],dim,16)
  });
  return [panel(297,s,'X là giải độc tố ở vai trò đích. Y là protein mang. Z là kháng thể nhận diện độc tố.','Các hình tách thành ba trường hợp độc lập. Khung ngoài đậm chỉ dòng đang đọc.'),
   ['Trong X, chữ “giải độc tố” chỉ kháng nguyên có nguồn gốc từ độc tố đã mất độc tính nhưng còn tính kháng nguyên. Phân tử được nêu để mô tả đích của đáp ứng.','Dãy ô vuông tượng trưng phần đường. Protein bên dưới được gọi theo vai trò mang. Một protein có thể có tính kháng nguyên riêng, nên gọi nó là “mang” chưa có nghĩa hệ miễn dịch bỏ qua nó.','Z là chất nhận diện. Chữ “kháng độc tố” trong tình huống chỉ kháng thể chống độc tố, không cùng vai trò với giải độc tố. Một cái là phân tử nhận diện, một cái là kháng nguyên.'][i],
   'Khi hai dòng cùng ghi protein, hãy đặt câu hỏi “protein nào, được mô tả để làm gì?”. Phân loại theo bản chất hóa học và theo vai trò có thể cho hai cách nhóm khác nhau.']
 },'Nếu một người được ghi nhận có kháng thể kháng độc tố, riêng tên gọi này đã cho biết nguồn kháng thể chưa?',
 'Tên gọi cho biết đối tượng mà kháng thể hướng tới. Vẫn cần tách khả năng cơ thể tự tạo với khả năng nhận sẵn. Nguồn gốc và tính đặc hiệu là hai thông tin riêng như đã xét ở chương 1.',
 'Tạo ba cột cho đích nhận diện, chất mang và chất nhận diện. Đặt một hình chữ Y vào cột phù hợp rồi viết một câu có đủ chủ ngữ và đối tượng.')

lesson('3.4','Chữ D lặp lại có đủ để gọi cả hai là liên hợp?',
 'Ở thẻ L, D chỉ phần đường được B nhận diện, P là protein mang và chú giải xác nhận D liên kết với P. Thẻ S chỉ ghi đường D thuần. Có bạn đếm hai chữ D rồi cho rằng đó là hai đích khác nhau. Hãy kiểm lại ở từng cấp.',
 [linked,pink,book('Phân loại theo cấu trúc kháng nguyên')],choice('Thông tin trên bản sao',['Cả hai thẻ đủ nhãn','L mất chú thích về liên kết','Chỉ còn tên D trên hai thẻ']),
 i=>{
  const card=(x,j)=>{
    const gly=range(4,k=>rect(x-64+34*k,66,26,26,wheat,4,gold,1.7))+
     range(3,k=>rule(x-38+34*k,79,x-30+34*k,79,gold,2.5));
    let lower='';
    if(j||i===2)lower=txt(x,165,i===2?'?':'Đường thuần',i===2?rust:dim,17);
    else lower=(i?txt(x,124,'?',rust,22,720):rule(x,93,x,141,green,3.2))+
      oval(x,167,62,28,fog,blue)+txt(x,174,'P',blue,18,700);
    return rect(x-100,11,200,235,paper,10,line)+txt(x,43,(j?'S':'L')+'  ·  D',ink,18,670)+gly+lower+
     txt(x,226,i===2?'Chưa phân loại':j?'D có mặt':i?'Chưa rõ liên kết':'Liên hợp',i===2||i&&!j?rust:green,16,650)
  };
  return [panel(262,anim(card(119,0)+card(341,1)),'Hai thẻ ghi cùng D. '+['L có liên kết D với P, S là đường thuần.','L còn D, P nhưng mất thông tin liên kết.','Không còn thông tin về cấu trúc khác.'][i],'Các ô vuông tượng trưng cùng một phần đường D. Dấu hỏi có nghĩa chưa biết.'),
   ['Có hai hồ sơ cùng nhắc D, một danh tính D phân biệt và một hồ sơ liên hợp đã xác nhận. Tên D cho biết phần được xét, còn quan hệ giữa D và P giúp phân biệt hai loại hồ sơ.','D và P đều có tên trong hàng L. Hình bị mất phần nói về liên kết nên chưa đủ để khôi phục nhãn “liên hợp”. Đặt hai hình gần nhau trên trang không xác nhận quan hệ ấy.','Có thể nói cùng tên D xuất hiện trên hai thẻ. Chưa biết có bao nhiêu thẻ liên hợp. Ghi bằng 0 sẽ biến thông tin thất lạc thành khẳng định vắng mặt.'][i],
    'Trong mô hình nhận diện liên kết ở L, tế bào B đặc hiệu với phần đường có thể trình diện peptide của protein mang trên MHC II. T hỗ trợ nhận phức hợp ấy. Hai bên liên hệ qua cùng cấu trúc ban đầu, dù phần B và phần T nhận diện không giống nhau. Xem lại '+see('2.2','hai vùng tiếp xúc ở mục 2.2')+'.']
 },'Nếu nhãn của T chỉ ghi “nhận D nguyên vẹn giống hệt B”, điều gì cần sửa trong mô hình kinh điển đang xét?',
 'Ở đây T hỗ trợ thông thường nhận peptide của P cùng MHC II. B nhận phần đường D. Cần giữ riêng hai đối tượng nhận diện và mối liên hệ giữa chúng. Không suy mức bảo vệ chỉ từ sơ đồ.',
 'Vẽ lại thẻ L. Ghi D bên cạnh đích của B, ghi peptide từ P cạnh MHC II ở hình T. Giữ một đường riêng biểu thị liên hệ giữa hai vai trò.')


lesson('4.1','Một từ trên nhãn và một con số trên biểu đồ',
 ['Bản A gọi M là chất bổ trợ miễn dịch, bản B ghi một chất ổn định. Nếu cả hai đều được dịch gọn thành “tá dược”, hãy trở về động từ. Hỗ trợ đáp ứng miễn dịch là vai trò của <em>adjuvant</em>. Duy trì đặc tính trong thời hạn đã công bố là một mục tiêu của chất ổn định.','Một báo cáo giả định so hai sản phẩm trọn vẹn A và B. Tỷ số trung bình một chỉ dấu dương A/B là 1,30. Hồ sơ không cho biết hai sản phẩm có giống nhau về các đặc điểm còn lại hay không.'],
 [['https://www.who.int/news-room/feature-stories/detail/how-are-vaccines-developed','WHO · vai trò thành phần'],['https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15','Cochrane · đọc khoảng tin cậy'],book('Buổi 6 · thuật ngữ thành phần')],choice('Khoảng tin cậy 95% giả định',['Từ 1,10 đến 1,50','Từ 0,90 đến 1,70','Không có khoảng kèm theo']),
 i=>{
   const l=[1.1,.9][i],u=[1.5,1.7][i],X=v=>42+(v-.8)*378;
   const s=txt(230,29,'Tỷ số trung bình A/B',ink,18,640)+
     rule(X(1),53,X(1),184,dim,1.7,'5 4')+txt(X(1),48,'Bằng nhau',dim,16)+
     rule(42,162,420,162,dim,1.7)+range(6,k=>{let x=X(.8+.2*k);return rule(x,158,x,169,dim)+txt(x,190,getF(.8+.2*k),dim,17)})+
     (i===2?'':rule(X(l),112,X(u),112,green,4)+join([l,u],v=>rule(X(v),101,X(v),123,green,2.8)+txt(X(v),90,getF(v,2),green,16,640)))+
     dot(X(1.3),112,8,blue,paper,2)+txt(X(1.3),143,'1,30',blue,17,660)+
     txt(230,232,['Khoảng ở phía trên 1','Khoảng chứa 1','Chưa biết độ chính xác'][i],ink,18,640);
   return [panel(253,anim(s),'Điểm ước lượng 1,30. '+['Khoảng từ 1,10 đến 1,50.','Khoảng từ 0,90 đến 1,70.','Không có khoảng.'][i],'Đường đứng là tỷ số 1. Số 0 thường là mốc so cho hiệu, không phải tỷ số.'),
   ['Tỷ số 1,30 nghĩa là trung bình chỉ dấu ở A cao hơn B 30% theo ước lượng. Khoảng đi kèm nằm hoàn toàn trên 1. Nếu các giả định thống kê phù hợp, số liệu ủng hộ khác biệt ở chỉ dấu này giữa hai nhóm.','Ước lượng điểm vẫn là 1,30, nhưng khoảng nay chứa 1. Dữ liệu còn tương thích với khả năng hai trung bình bằng nhau theo mô hình. Chưa chứng minh hai sản phẩm tương đương.','Chỉ có thể đọc ước lượng điểm cao hơn 30%. Không có cỡ mẫu, độ tản hay khoảng ước lượng, chưa thể suy con số này chính xác đến đâu.'][i],
   'Cả ba cách đọc đều giới hạn ở hai sản phẩm trọn vẹn và chỉ dấu đã nêu. Tên vai trò của M không tách được tác động riêng của M. Chỉ dấu cao hơn 30% cũng không đồng nghĩa nguy cơ mắc bệnh giảm 30%.']
 },'Nếu đổi thứ tự thành B/A, ước lượng điểm còn bằng 0,70 không?',
 'Không. Lấy nghịch đảo, 1/1,30 ≈ 0,769. B thấp hơn A khoảng 23,1% khi lấy A làm mốc. Với khoảng dương 1,10–1,50, đảo và đổi thứ tự hai cận cho khoảng xấp xỉ 0,667–0,909.',
 'Kẻ mốc 1 trên trục tỷ số. Vẽ cùng một chấm 1,30 rồi thêm hai khoảng cắt và không cắt mốc. Dưới trục ghi tên của hai đối tượng thực sự được so.')

lesson('4.2','Mười hai dòng trong sổ có phải mười hai bản ghi độc lập?',
 'Một bài đọc nhãn dùng thang điểm về độ đầy đủ của thông tin. Bản nhập liệu có 3 nhóm, mỗi nhóm 4 dòng, trung bình đúng 5 điểm mỗi dòng. Hai dòng được tô có 8 điểm mỗi dòng. Con số là điểm chép phiếu, không biểu thị lượng thành phần trong sản phẩm.',
 [['https://www.who.int/news-room/feature-stories/detail/how-are-vaccines-developed','WHO · cách đọc thành phần'],book('Buổi 6 · nguồn gốc và dạng trình bày')],choice('Dấu trên hai dòng màu',['Đúng là hai bản ghi trùng cần bỏ','Cùng điểm, chưa biết có trùng','Cả hai là dòng độc lập']),
 i=>{
  const s=range(3,r=>{
   const y=19+r*68;
   return left(22,y+29,'Nhóm '+(r+1),ink,17,630)+range(4,k=>{
    const x=118+82*k,on=r===2&&k>1;
    return rect(x,y,72,46,on?tint:fog,6,on?rust:blue,1.5)+txt(x+36,y+30,on?'8':'•',on?rust:blue,19,660)+
     (on&&!i?rule(x+11,y+39,x+61,y+7,rust,2.3):'')
   })
  })+txt(230,249,['44 điểm / 10 dòng','Chưa biết số dòng trùng','60 điểm / 12 dòng'][i],ink,19,680);
  return [panel(269,anim(s),'Sổ có 12 dòng, hai dòng cuối có 8 điểm mỗi dòng. '+['Bỏ hai dòng ghi lặp.','Chỉ mới được đánh dấu.','Giữ cả hai.'][i],'Chấm tròn là dòng có điểm nhưng không nêu số riêng. Nét gạch chỉ một bản sao dư theo giả định.'),
   ['Tổng trước đối chiếu là 3 × 4 × 5 = 60. Mỗi dòng tô là một bản sao dư của một dòng khác vẫn còn trong sổ. Bỏ hai dòng làm tổng còn 60 − 2 × 8 = 44 và số dòng còn 10. Trung bình là <strong>4,4 điểm</strong>.','Trùng điểm chưa phải trùng hồ sơ. Cần mã hoặc thông tin liên kết để biết hai dòng có phải bản sao dư không. 5 là trung bình trên 12 dòng hiện có. Chưa biết trung bình trên bản ghi phân biệt.','Đã xác nhận hai dòng cuối là hai hồ sơ độc lập và mười dòng còn lại cũng riêng biệt. Phải giữ cả hai, nên trung bình vẫn là 60/12 = 5.'][i],
   'Tương tự, khi đọc danh sách thành phần, hãy phân biệt tên chất, vai trò trong dạng trình bày cụ thể và mục nói về nguồn gốc hay tồn dư. Đếm số dòng không đủ để suy số thành phần được chủ ý đưa vào.']
 },'Nếu hai dòng 8 chỉ trùng nhau, không trùng với mười dòng khác và phải giữ một bản, trung bình mới là bao nhiêu?',
 'Chỉ bỏ một dòng. Tổng là 60 − 8 = 52, mẫu số là 11. Trung bình 52/11 ≈ 4,73 điểm. Phải đọc rõ “hai dòng trùng nhau” hay “hai bản sao dư”.',
 'Vẽ ba hàng, mỗi hàng bốn ô. Gạch một hoặc hai ô rồi ghi lại cả tử và mẫu sau mỗi lần gạch.')

lesson('4.3','Chữ “thêm” thay đổi được phép cộng nào?',
 'Trong nhóm 200 người giả định, có 18 người chủ động gửi báo cáo về một cảm giác khó chịu. Một bảng hỏi cũng ghi 22 người có cùng mô tả, cùng khoảng quan sát. Chỉ đếm một lần mỗi người ở mỗi nguồn. Điều cần xác định là 22 người này có trùng với 18 người đầu không.',
 [['https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-good-pharmacovigilance-practices-gvp-annex-i-definitions-rev-6_en.pdf#page=28','EMA · phụ lục I, bản 6, tr. 28–29 · phân biệt nguồn ghi nhận'],book('Buổi 6 · cách đo và diễn giải phản ứng')],slide('Số người xuất hiện ở cả hai nguồn',0,18,0,1),
 n=>{
  const both=n,one=18-n,two=22-n,any=one+both+two;
  const view=left(19,28,'Báo cáo tự gửi',green,17,660)+right(441,28,'18 người',green,17,660)+
   rect(20,43,180,24,green,3)+left(225,108,'Bảng hỏi',blue,17,660)+right(441,108,'22 người',blue,17,660)+
   rect(20+10*one,121,220,24,blue,3)+
   (n?rect(20+10*one,43,10*n,24,gold,1)+rect(20+10*one,121,10*n,24,gold,1)+
      join([20+10*one,200],x=>rule(x,39,x,151,dim,1.8,'4 4')):'')+
   bracket(20,170,20+10*any)+txt(230,199,(both?'Trùng '+both+' người · tính một lần':'Hai nguồn không trùng người'),ink,17,630)+
   chip(16,219,428,45,any+' người trong 200 · '+total(any,200),green,wash,18);
  return [panel(281,anim(view),'Trùng '+n+' người, còn '+any+' người phân biệt trong ít nhất một nguồn.','Mỗi 10 đơn vị chiều ngang ứng với một người. Phần thẳng hàng thuộc cả hai nguồn.'),
   'Chỉ nguồn đầu có '+one+' người, cả hai nguồn có '+both+', chỉ nguồn sau có '+two+'. Số người phân biệt là 18 + 22 − '+n+' = '+any+', tương ứng '+total(any,200)+'. '+(n===0?'Đây là cách đọc khi đề nói rõ “thêm 22 người khác”.':'Nếu cộng thẳng thành 40, ta đã đếm hai lần '+n+' người.'),
   'Ngay cả với cùng nhóm và cùng thời gian, thay đổi cách hỏi có thể làm đổi khả năng một trải nghiệm được ghi nhận. Những số giả định này mô tả báo cáo. Chúng chưa nói về nguyên nhân, mức độ nguy hiểm hay khả năng bảo vệ.']
 },'Tìm lại được tổng 31 người phân biệt nhưng mất cột trùng. Có bao nhiêu người chỉ có trong bảng hỏi?',
 'Phần trùng là 18 + 22 − 31 = 9. Số chỉ ở bảng hỏi là 22 − 9 = 13 người. Có thể kiểm nhanh bằng cách lấy 31 trừ toàn bộ 18 người ở nguồn đầu.',
 'Đặt hai dải dài 18 và 22 thẳng hàng theo bề ngang. Cho chúng chồng lên nhau 9 đơn vị rồi đặt ngoặc dưới toàn bộ khoảng được phủ.')

lesson('4.4','Cần bao nhiêu phần trăm ở tầng I để hai bên hòa nhau?',
 'Trong tầng I, tỷ lệ đạt một tiêu chí ở A và B là 75% và 60%. Trong tầng II lần lượt là 40% và 50%. Muốn so hai nhóm ở cùng cơ cấu tham chiếu, hãy dùng đúng một tỷ trọng p của tầng I cho cả A lẫn B. Đổi p làm thay đổi câu hỏi về dân số tham chiếu.',
 [['https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15','Cochrane · diễn giải ước lượng'],book('Buổi 6 · đọc bảng phân tầng')],slide('Tỷ trọng tầng I (%)',0,100,40,5),
 n=>{
  const p=n/100,a=40+35*p,b=50+10*p,x=74+347*p,y=v=>170-7*v,D=25*p-10;
  const s=left(15,21,'Hiệu A trừ B · điểm phần trăm',ink,17,670)+
   join([-10,0,15],v=>right(59,y(v)+6,(v>0?'+':'')+v,dim,16)+rule(74,y(v),421,y(v),dim,v===0?2:1,v?'4 5':''))+
   rule(74,65,74,240,dim,1.7)+rule(74,240,421,65,blue,3.5)+
   rule(74+347*.4,170,74+347*.4,245,rust,2,'4 4')+
   join([0,40,100],v=>txt(74+347*v/100,264,v+'%',dim,16))+
   anim(rule(x,y(D),x,243,green,1.8,'6 4')+dot(x,y(D),7,green,paper,2))+
   txt(247,299,'A  '+fmt(a,2)+'%   ·   B  '+fmt(b,2)+'%',ink,18,660);
  return [panel(319,s,'Hiệu A trừ B là '+fmt(D,2)+' điểm phần trăm khi tầng I chiếm '+n+'%.','Trục ngang là tỷ trọng tầng I. Đường ngang liền là mốc hòa nhau. Hai đầu đường xiên là hiệu của từng tầng.'),
    'Tầng I có hiệu A − B bằng +15 điểm phần trăm, tầng II bằng −10. Tại tỷ trọng '+n+'%, A đạt '+fmt(a,2)+'%, B đạt '+fmt(b,2)+'%. '+(n===40?'Cả hai đều đạt 54%. Không có tầng nào hòa, nhưng hai hiệu trái dấu bù nhau hoàn toàn.':n>40?'A cao hơn B '+fmt(D,2)+' điểm phần trăm.':'A thấp hơn B '+fmt(-D,2)+' điểm phần trăm.'),
    'Viết p dưới dạng phần của 1. Hiệu gộp là 15p − 10(1 − p) = 25p − 10. Giải 25p − 10 = 0 được <strong>p = 0,40</strong>. Bên trái điểm giao, tầng II nặng hơn mức đủ để B dẫn. Bên phải, A dẫn.',
    'Một bảng chuẩn hóa làm rõ ảnh hưởng của cơ cấu đã chọn. Nó không tự loại được các khác biệt chưa đo hoặc tách riêng tác dụng của một thành phần trong sản phẩm.']
 },'Nếu tầng I cao nhất chỉ được chiếm 35%, A có thể dẫn không?',
 'Đường hiệu tăng theo p nên giá trị lớn nhất nằm ở 35%. Khi đó 25 × 0,35 − 10 = −1,25 điểm phần trăm. Ngay ở cận tốt nhất trong miền này A vẫn thấp hơn B.',
 'Nối hai điểm có tung độ −10 và +15. Từ nơi đường xiên cắt mốc 0, dóng xuống trục tỷ trọng rồi tô riêng miền giới hạn đến 35%.')


lesson('5.1','Đếm mười hai hình nhỏ có ra mười hai loại đích?',
 ['Một họa sĩ vẽ mặt ngoài của một hạt giống virus, viết tắt là VLP. Trên hình, một mô típ protein lặp lại mười hai lần. Mỗi ngôi sao nhỏ chỉ cùng một kiểu vị trí nhận diện. Hình quy ước để học cách đếm, không phải bản dựng cấu trúc của một sản phẩm thật.','Trong ví dụ vaccine HPV, có thể nói về tiểu đơn vị khi gọi tên thành phần protein và nói về VLP khi mô tả kiến trúc hạt. Hình dạng giống virus không đồng nghĩa với sự hiện diện của bộ gene virus hoàn chỉnh.'],
 [['https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-11-human-papillomavirus.html','CDC · Pink Book, chương HPV'],book('Buổi 7–10 · protein và kiến trúc hạt')],
 choice('Câu hỏi đặt cho hình',['Bao nhiêu bản sao?','Bao nhiêu kiểu ký hiệu?','Nếu một bản sao bị che?']),
 i=>{
  const petal=(x,y,a,k=1)=>scale(x,y,k,trace('M-19 -69Q-24 -89 -8 -98L0 -91L8 -98Q25 -88 19 -69Q0 -58 -19 -69Z',green,2,'',wash)+
   trace('M0 -101L3 -96L9 -95L5 -90L6 -83L0 -86L-6 -83L-5 -90L-9 -95L-3 -96Z',rust,1.6,'',tint),a);
  const s=range(12,k=>i===2&&k===1?'':petal(132,139,k*30))+dot(132,139,56,paper,line)+
   txt(132,136,'Hạt',ink,17,640)+txt(132,157,'minh họa',dim,16)+
   (i===2?scale(132,139,1,rect(-22,-104,44,42,fog,6,dim,1.5)+txt(0,-75,'?',dim,21,650),30):'')+
   rel(344,55,'Một mô típ',green,wash,163,35,17)+petal(344,272,0,1.74)+
   txt(344,206,['12 bản sao','1 kiểu dấu','11 dấu thấy rõ'][i],rust,18,670)+
   txt(344,232,i===2?'1 ô bị che':'cùng hình sao',dim,16);
  return [panel(270,anim(s),'Một mô típ được lặp quanh đường tròn. '+(i===2?'Một phần bị che.':'Cả mười hai ngôi sao như nhau.'),'Số hình nhỏ và số kiểu dấu là hai phép đếm khác nhau. Vòng tròn chỉ biểu diễn mặt ngoài.'),
   ['Đi một vòng được 12 mô típ. Đó là 12 lần họa sĩ lặp cùng một ký hiệu. Không suy ra 12 type virus hoặc 12 bệnh đích.','Tất cả ngôi sao mang cùng hình và chú thích. Trong bộ ký hiệu này chỉ có một kiểu. Không thể dùng số bản sao đã vẽ để kết luận độ mạnh của đáp ứng.','Từ riêng phần nhìn thấy đếm được 11 dấu giống nhau. Nhờ chú giải ban đầu ta biết ô thứ mười hai cũng cùng kiểu. Nếu đồng thời mất cả chú giải này, chưa thể khẳng định nội dung của ô khuất.'][i],
   'Tương tự, số vị trí trên sơ đồ, điểm gắn đo được và tác dụng chức năng là ba loại thông tin. Hình lặp lại hỗ trợ việc hiểu kiến trúc. So sánh chức năng cần cột số liệu thích hợp.']
 },'Trong một bảng giả định, A có điểm gắn 80 và điểm chức năng 20, B lần lượt 60 và 25. Thang của mỗi cột giống nhau giữa hai dòng. Ai dẫn?',
 'A cao hơn 20 điểm ở cột gắn. B cao hơn 5 điểm ở cột chức năng. Không cộng hai cột thành một điểm chung vì chúng chưa có cùng thang hoặc trọng số đã xác định. Chưa thể xếp hạng bảo vệ trên người.',
 'Vẽ một mô típ rồi lặp lại quanh vòng. Dùng ngoặc riêng cho số bản sao và cho số loại ký hiệu. Đổi màu trang trí mà giữ nguyên chú giải rồi đếm lại.')

lesson('5.2','Một thẻ ghi “protein P” có nói được nền tảng không?',
 'Người biên mục có 18 bản tóm tắt giả định. Trong đó 9 bản gọi rõ mRNA, 6 bản gọi rõ DNA, 3 bản chỉ nhắc đích protein P và chưa cho biết loại thông tin. Danh mục quy ước mỗi bản cuối cùng sẽ thuộc đúng một trong hai nhãn mRNA hoặc DNA. Không dùng quy ước này cho mọi vaccine.',
 [['https://www.who.int/news-room/feature-stories/detail/the-race-for-a-Covid-19-vaccine-explained','WHO · các nền tảng vaccine'],book('Vật mang, thông tin và đích')],choice('Đọc ba bản cuối',['Chưa rõ nhãn','Giả sử cả ba thuộc mRNA','Giả sử cả ba thuộc DNA']),
 i=>{
   const n=i===1?12:9,m=i===2?9:6;
   const s=join(['mRNA','DNA','Thiếu nhãn'],(t,j)=>rel(78+152*j,28,t,[green,blue,rust][j],[wash,fog,tint][j],131,35,16))+
    range(18,j=>{
      const x=35+j%6*67,y=62+Math.floor(j/6)*47,a=j<9?0:j<15?1:[2,0,1][i],c=[green,blue,rust][a];
      return rect(x,y,55,36,[wash,fog,tint][a],5,c,1.4)+txt(x+27.5,y+24,['R','D','?'][a],c,17,670)+(j>=15?rule(x+6,y+42,x+49,y+42,rust,2.3):'')
    })+
    txt(230,244,n+' mRNA   ·   '+m+' DNA   ·   '+(18-n-m)+' chưa rõ',ink,18,640);
   return [panel(268,anim(s),'Các bản ghi nhận '+n+' nhãn mRNA, '+m+' nhãn DNA, '+(18-n-m)+' chưa rõ.','R là mRNA, D là DNA. Ba gạch chân đánh dấu ba bản chưa rõ trong hồ sơ gốc.'),
    ['Trong các báo cáo có ghi loại thông tin, tỷ lệ mRNA là 9/15 = 60%. Trên toàn bộ tập, tỷ lệ chắc chắn có ghi mRNA là 9/18 = 50%. Tỷ lệ thực thuộc nhóm mRNA có thể cao hơn.','Cận trên là (9 + 3)/18 ≈ 66,7%. Đây là giả định về ba bản mất nhãn, không phải kết luận từ việc cả ba cùng nhắc P.','Cận dưới là 9/18 = 50%. Trong trường hợp này hai nhóm nền tảng có số lượng bằng nhau dù ban đầu số hồ sơ đã nhận diện được là 9 so với 6.'][i],
    'mRNA và DNA gọi tên dạng thông tin di truyền. Vật mang là một vai trò riêng. Protein P lại chỉ sản phẩm hoặc đích đang được mô tả. Nhiều con đường giải thích khác nhau có thể cùng kết thúc ở một tên P trên hồ sơ.']
 },'Nếu tìm lại được tỷ lệ chính xác 5/9 số báo cáo thuộc mRNA, trong ba bản mất nhãn có mấy bản thuộc mỗi nhóm?',
 '5/9 của 18 bằng 10. Đã rõ 9 bản mRNA nên còn một bản mRNA và hai bản DNA, theo giả thiết đúng hai nhóm. Nếu còn loại thứ ba thì hai bản sau chỉ có thể gọi là không thuộc mRNA.',
 'Chia một phiếu thành ba dòng “vật mang”, “loại thông tin” và “đích”. Ghi P vào dòng đã biết, giữ dấu hỏi ở hai dòng còn lại.')

lesson('5.3','Một tên xuất hiện trong hồ sơ có phải tên hoạt chất?',
 ['Hai bản mô tả được ký hiệu A và B. Cả hai đều nêu P ở mục hoạt chất. Ở phần nguồn gốc có tên một nền tế bào. Trong bài này ta chỉ đọc đối tượng mà mỗi câu nói tới. Không có mô tả kỹ thuật của nền tế bào.','Một dòng kết luận ghi “đã xem xét các khác biệt, có lý giải và không dự kiến ảnh hưởng bất lợi trong phạm vi được đánh giá”. Có được rút gọn thành “giống hệt nhau” không?'],
 [['https://www.ema.europa.eu/en/documents/scientific-guideline/ich-q-5-e-comparability-biotechnologicalbiological-products-step-5_en.pdf#page=4','ICH Q5E · ý nghĩa của tính so sánh'],book('Phân biệt chủ thể trong hồ sơ')],choice('Phần còn giữ trong bản trích',['Cả ba phần','Chỉ còn tên nguồn','Mất dòng kết luận']),
 i=>{
   const rows=[['Nguồn gốc','Ghi tên nền tế bào','Bối cảnh của hồ sơ'],['Hoạt chất','Cùng ghi P','Tên đối tượng được công bố'],['Đánh giá','Có khác biệt đã giải thích','Phạm vi đã xem xét']];
   return [tab(['Phần','Thông tin','Cho biết'],rows.filter((r,j)=>!i||(i===1?j===0:j<2)),'Bản trích giả định · đọc theo hàng'),
    ['Nội dung thận trọng hơn là “có căn cứ cho tính so sánh trong phạm vi đã đánh giá”. Câu gốc còn nói rõ có khác biệt. Suy thành đồng nhất mọi thuộc tính là tự xóa một phần bằng chứng.','Tên nền tế bào nằm ở dòng nguồn gốc. Nếu chỉ có dòng này thì không biết tên hoạt chất, những thành phần có mặt ở thành phẩm hoặc kết quả đối chiếu hai bản. Không tự điền P từ phần đã che.','Dòng hoạt chất cho phép nói rằng A và B cùng ghi P. Đó là điểm chung về tên. Khi mất phần đánh giá, không thể khôi phục một kết luận về toàn bộ đặc tính hoặc độ an toàn từ tên chung đó.'][i],
    'Khi đọc tài liệu, có thể thử thay mọi đại từ “nó” bằng danh từ đầy đủ. “Nền tế bào được nêu trong hồ sơ”, “tế bào của người nhận” và “thành phẩm được đánh giá” có thể cùng xuất hiện trong một đoạn nhưng là ba chủ thể khác nhau.']
 },'Một bản tóm tắt ghi “không có khác biệt nào” và một bản ghi “không dự kiến ảnh hưởng bất lợi từ khác biệt đã biết”. Câu nào giữ được nghĩa gốc?',
 'Câu thứ hai. Muốn giữ đủ nghĩa, nên thêm “trong phạm vi đã đánh giá”. Một kết luận về hệ quả dự kiến của khác biệt không phủ nhận sự tồn tại của khác biệt.',
 'Vẽ ba hàng như trên và gạch chân chủ thể của từng hàng. Không vẽ mũi tên từ “có tên trong hồ sơ” sang “có trong thành phẩm” nếu chưa có thông tin riêng.')

lesson('5.4','Hãy đọc điểm xuất phát trước khi đọc chữ “ung thư”',
 'Một thư viện có hai nhóm tài liệu. Nhóm thứ nhất nói đến dự phòng nhiễm có liên quan tới một số ung thư về sau. Nhóm thứ hai nghiên cứu miễn dịch điều trị ở người đã mắc ung thư. Cả hai tiêu đề đều có thể chứa cụm <em>cancer vaccine</em>.',
 [['https://www.cancer.gov/publications/dictionaries/cancer-terms/def/cancer-prevention-vaccine','NCI · vaccine dự phòng'],['https://www.cancer.gov/about-cancer/treatment/types/immunotherapy/cancer-treatment-vaccines','NCI · vaccine điều trị'],book('Đọc kết cục trong hồ sơ')],choice('Phần còn trên trang tóm tắt',['Đối tượng và kết cục','Chỉ còn dòng tiêu đề','Thêm đường xu hướng theo năm']),
 i=>{
  const s=join([['A · Dự phòng','Chưa có bệnh đích','Nhiễm mới'],['B · Điều trị','Đã có ung thư','Diễn biến bệnh']],([t,a,b],j)=>{
    const y=27+126*j,c=j?blue:green,bg=j?fog:wash;
    return left(20,y,i===1?(j?'B':'A')+' · Cancer vaccine':t,c,18,680)+
     chip(14,y+17,194,64,i===1?'Ban đầu?':a,c,bg,16)+tip(215,y+49,250,y+49,dim)+
     chip(258,y+17,188,64,i===1?'Đếm gì?':b,c,bg,16);
  });
  return [panel(257,anim(s),i===1?'Hai tiêu đề giống nhau, mất thông tin ban đầu và kết cục.':'A đặt câu hỏi về nhiễm mới. B theo dõi diễn biến khi đã có ung thư.','Đọc từ nhóm người ban đầu đến biến cố được đếm. Mũi tên chỉ trình tự đọc, không khẳng định hiệu quả.'),
    ['A minh họa dự phòng. Hạ nguy cơ nhiễm liên quan đến ung thư có thể góp phần ngăn một số ung thư về sau. B hỏi về điều trị ở người đã mắc bệnh. Tên kết cục và thời gian cần theo dõi khác nhau.','Từ hai tiêu đề đơn độc, chưa biết ai đã mắc bệnh khi vào nghiên cứu và kết cục là gì. Chưa được dùng thứ tự A, B hay màu làm bằng chứng.','Giả sử một vùng ghi tỷ lệ mắc mới giảm từ 12 xuống 9 trên 100.000 người mỗi năm sau một chương trình. Đó là giảm 3 trên 100.000, tương đối 25%. Xu hướng này còn có thể chịu ảnh hưởng của tuổi, sàng lọc và cách ghi nhận. Chưa tách được quan hệ nhân quả.'][i],
    'Một ghi nhận về nhiễm mới, một thay đổi ở bệnh đã có và một xu hướng ung thư của cả dân số là ba kết cục riêng biệt. Không dùng số liệu của kết cục này làm đáp án cho kết cục khác.']
 },'Nếu một bài chỉ báo cáo số ca nhiễm mới giảm, có thể chép cùng tỷ lệ giảm ấy vào cột ung thư mới mắc sau nhiều năm không?',
 'Không. Còn thiếu theo dõi kết cục ung thư, khoảng thời gian liên quan và nhóm so sánh phù hợp. Hai kết cục có thể nằm trên cùng một chuỗi giải thích mà vẫn có tỷ lệ thay đổi khác nhau.',
 'Kẻ hai trục thời gian. Đặt tình trạng bệnh ban đầu ở đầu trái, biến cố được ghi nhận ở đầu phải và giữ riêng một ô cho kết cục chưa đo.')


lesson('6.1','Hai bệnh viện báo cùng 12 ca, có cùng tỷ lệ không?',
 'Mỗi bệnh viện báo 100 hồ sơ viêm màng não. Ở A, 60 hồ sơ đã xác định căn nguyên, trong đó có 12 ca do phế cầu. Ở B, 80 hồ sơ đã xác định và cũng có 12 ca do phế cầu. Các căn nguyên khác có thể gặp gồm não mô cầu hoặc Hib. Một tên hội chứng chưa chỉ ra tác nhân nào.',
 [['https://www.who.int/news-room/fact-sheets/detail/meningitis/','WHO · viêm màng não'],book('Phân loại theo tác nhân và bệnh đích')],choice('Mẫu số muốn dùng',['Tất cả hồ sơ','Chỉ hồ sơ đã rõ căn nguyên','Khoảng có thể có nếu làm rõ phần thiếu']),
 i=>{
   const row=(name,k,y)=>{
     const w=414/(i===1?k:100),val=i===2?'12% đến '+(112-k)+'%':'12 / '+(i===1?k:100)+' = '+total(12,i===1?k:100);
     return left(22,y,'Viện '+name,ink,18,650)+right(436,y,val,blue,17,670)+
      rect(22,y+18,12*w,29,fog,1,blue)+rect(22+12*w,y+18,(k-12)*w,29,wash,1,green)+
      txt(22+6*w,y+39,12,blue,17,670)+txt(22+(k+12)*w/2,y+39,k-12,green,17,670)+
      (i===1?'':rect(22+k*w,y+18,(100-k)*w,29,tint,1,rust)+txt(22+(k+100)*w/2,y+39,100-k,rust,17,670))
   };
   const s=row('A',60,27)+row('B',80,133)+rel(87,233,'Phế cầu',blue,fog,126)+rel(230,233,'Đã rõ khác',green,wash,136)+(i===1?'':rel(376,233,'Chưa rõ',rust,tint,130));
   return [panel(261,anim(s),'A có 12 phế cầu trong 60 ca đã rõ. B có 12 trong 80. Mỗi viện có 100 ca.','Các số là số hồ sơ. Thanh trọn chiều ngang biểu thị mẫu số được chọn.'),
    ['Hai viện đều có 12/100 = 12% ca đã xác định do phế cầu trong toàn bộ hồ sơ. Cụm “đã xác định” rất quan trọng vì phần chưa rõ có thể còn chứa ca do phế cầu.','Trong phần đã xác định, A có 12/60 = 20% và B có 12/80 = 15%. Số đếm vẫn là 12, thay đổi nằm ở việc loại 40 hồ sơ tại A và 20 hồ sơ tại B.','Ở A, nếu không ca chưa rõ nào do phế cầu thì có 12%, nếu cả 40 đều do phế cầu thì có 52%. B có khoảng tương tự từ 12% tới 32%. Hai khoảng chồng nhau nên chưa thể xếp hạng căn nguyên thật.'][i],
   'Mẫu số đang là số hồ sơ viêm màng não. Muốn đổi câu hỏi thành “nơi nào có tỷ lệ mắc trong dân cư cao hơn”, còn phải có dân số phù hợp, thời gian quan sát và thông tin về ghi nhận ca.']
 },'Ở A, cần xác nhận thêm bao nhiêu ca phế cầu trong số chưa rõ để tỷ lệ tính trên cả 100 hồ sơ đạt 25%?',
 'Cần 25 ca, hiện có 12, nên cần thêm 13 trong 40 ca chưa rõ. Tử số mới là 25. Mẫu số 100 vẫn giữ nguyên vì các ca ấy đã có trong danh sách ban đầu.',
 'Tô riêng nhóm phế cầu, nhóm đã rõ căn nguyên khác và nhóm chưa rõ. Cắt bỏ ô cuối trên giấy để quan sát mẫu số đã đổi ra sao.')

lesson('6.2','Tên của virus, tên của đích và tên của kháng thể',
 ['Nhìn hai chữ <strong>Ag</strong> trong HBsAg. Chúng là viết tắt của <em>antigen</em>, nghĩa là kháng nguyên. Chữ s gợi <em>surface</em>, tức bề mặt. Cụm <strong>anti-</strong> trong anti-HBs lại báo rằng ta đang nói về kháng thể hướng tới kháng nguyên ấy.','Khi đổi sang hai tên MMR và MMRV, hãy đổi cách đọc. Mỗi chữ là một bệnh đích. M thứ nhất là <em>measles</em> (sởi), M thứ hai là <em>mumps</em> (quai bị), R là rubella, V ở cuối là <em>varicella</em> (thủy đậu).'],
 [['https://www.cdc.gov/hepatitis-b/media/pdfs/2025/08/FINAL-7.25.25-interpretation-differentiation-isolated-positive-hepatitis-b-core-antibody.pdf#page=2','CDC · định nghĩa ở trang 2'],['https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-10-hepatitis-b.html','CDC · viêm gan B'],['https://www.cdc.gov/vaccines/hcp/current-vis/mmr.html','CDC · MMR'],['https://www.cdc.gov/vaccines/hcp/current-vis/mmrv.html','CDC · MMRV']],
 choice('Khoanh ý cần kiểm',['Tên gọi và vai trò','Đếm số lượt trên hai thẻ','Gộp tên bệnh trùng nhau']),
 i=>{
  const defs=tab(['Ký hiệu','Tên chỉ cái gì?'],[
   [bold('HBV'),'Virus viêm gan B.'],
   [bold('HBsAg'),'Kháng nguyên bề mặt của HBV.'],
   [bold('anti-HBs'),'Kháng thể nhận diện HBsAg.']
  ],'Ba nhãn cần giữ riêng');
  const heads=['Sởi','Quai bị','Rubella','Thủy đậu'];
  const cells=join(heads,(v,j)=>{
    const x=130+89*j;
    return (i===2?rect(x-42,14,84,165,wash,7,green,1.4):'')+txt(x,40,v,ink,16,640)+
     join([0,1],k=>{
       const on=j<3||k,y=82+67*k,c=i===1?blue:green;
       return (on?dot(x,y,19,paper,c,2):'')+txt(x,y+7,on?'+':'−',on?c:dim,20,680)
     })
  });
  const s=left(11,88,'MMR',ink,18,640)+left(11,155,'MMRV',ink,18,640)+cells+
    chip(30,197,400,42,['MMRV có thêm thủy đậu','3 + 4 = 7 lượt ghi bệnh','4 cột có ít nhất một dấu cộng'][i],i===1?blue:green,i===1?fog:wash,17);
  return [defs+panel(255,anim(s),'MMR có sởi, quai bị, rubella. MMRV có cả ba và thêm thủy đậu. Tổng cộng bảy lượt ghi, bốn bệnh khác nhau.','Dấu cộng chỉ bệnh đích có mặt trong tên. Đọc một hàng để hiểu từng thẻ, đọc cột để gộp phần chung.'),
    ['Nếu cột cần điền là “kháng nguyên bề mặt”, đáp án là <strong>HBsAg</strong>. Ghi HBV sẽ mở rộng thành cả virus, còn anti-HBs đổi vai trò từ đích nhận diện sang kháng thể. Bảng chỉ giải nghĩa thuật ngữ, không diễn giải tình trạng sức khỏe của cá nhân.','Hàng MMR có 3 dấu cộng, hàng MMRV có 4. Cộng theo từng ô cho 7 lượt. Ba bệnh ở đầu được nhắc hai lần mỗi bệnh, thủy đậu một lần.','Gạch một nét lên mỗi cột có ít nhất một dấu cộng. Có 4 bệnh phân biệt. Cũng có thể dùng 3 + 4 − 3 = 4. Số bị trừ đi là ba bệnh chung của hai thẻ.'][i],
    'Quay lại '+see('1.2','cách đọc dòng thời gian')+'. Nếu một tài liệu đặt MMR và MMRV ở hai mốc, ta thấy cùng ba bệnh đích và thêm một bệnh. Không lấy 7 làm số bệnh, cũng không diễn giải chữ V là thêm một type của virus sởi.']
 },'Nếu thêm thẻ thứ ba chỉ ghi sởi và rubella, tổng số lượt và số bệnh phân biệt thay đổi thế nào?',
 'Hai ô mới làm tổng lượt tăng từ 7 lên 9. Sởi và rubella đều có cột sẵn nên số bệnh phân biệt vẫn là 4. Cùng quy tắc này giúp đọc danh mục type ở mục 6.4.',
 'Vẽ lại bảng hai hàng bốn cột. Trên một góc giấy khác, nối HBV tới HBsAg bằng chữ “có trên bề mặt”, rồi nối anti-HBs tới HBsAg bằng chữ “nhận diện”.')

lesson('6.3','Đếm người, đếm trường hay đếm lần phân nhóm?',
 'Trong một nghiên cứu lớp học về cách hiểu bản đồ sốt rét, 12 trường được phân ngẫu nhiên vào hai cách trình bày. Mỗi em chỉ làm một câu “Plasmodium là ký sinh trùng hay vật truyền bệnh?”. Dữ liệu ba trường dưới đây chỉ để minh họa cách gộp điểm, không dùng để suy kết quả của cả nghiên cứu.',
 [['https://www.who.int/news-room/questions-and-answers/item/malaria','WHO · sốt rét'],['https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-23','Cochrane · nghiên cứu phân nhóm theo cụm']],choice('Mỗi đơn vị được tính một lần',['Mỗi học sinh','Mỗi trường','Đơn vị được phân ngẫu nhiên']),
 i=>{
   const s=join([[8,10],[12,20],[12,30]],([yes,n],j)=>{
     const y=33+j*75;
     return left(18,y,'Trường '+(j+1),ink,17,650)+left(172,y,yes+' / '+n,green,17,660)+right(442,y,total(yes,n),blue,18,660)+
     (i===2?rect(16,y+12,426,35,fog,3,blue,1.5)+txt(229,y+36,'1 trường · 1 cụm',blue,17):
      range(n,k=>dot(23+k*14.25,y+28,5.2,k<yes?green:paper,green,1.35)))
   })+txt(230,268,['32 / 60 ≈ 53,3%','(80% + 60% + 40%) / 3 = 60%','Minh họa 3 trong 12 cụm'][i],ink,17,650);
   return [panel(289,anim(s),'Ba trường có 8 trên 10, 12 trên 20 và 12 trên 30 em trả lời đúng.',i===2?'Mỗi trường được xếp vào một trong hai nhóm trình bày.':'Mỗi chấm là một học sinh. Chấm đặc chỉ một câu trả lời đúng.'),
   ['Tính theo học sinh, cộng số đúng 8 + 12 + 12 = 32, chia tổng 60 em được khoảng 53,3%. Trường thứ ba có một nửa số em nên chiếm một nửa trọng số.','Tính bình quân theo trường, mỗi trường chiếm một phần ba. Kết quả là (80% + 60% + 40%)/3 = 60%. Hai tỷ lệ khác nhau vì quy mô trường khác nhau.','Toàn nghiên cứu có 12 đơn vị được phân nhóm là 12 trường, không phải từng học sinh. Các em cùng trường có thể có kết quả liên quan với nhau. Khi đánh giá độ không chắc chắn cần tính đến cấu trúc cụm.'][i],
   'Về câu trên bản đồ, Plasmodium là ký sinh trùng gây sốt rét. Muỗi Anopheles cái bị nhiễm có thể là vật truyền. Trong câu hỏi dịch tễ, từ “vector” gọi vai trò truyền bệnh, khác nghĩa trong tên một nền tảng ở chương 5.']
 },'Nếu ba trường đều có 20 em nhưng vẫn đạt lần lượt 80%, 60%, 40%, hai cách gộp có còn khác nhau?',
 'Cả hai bằng 60% vì trọng số của từng trường nay đều là một phần ba. Sự trùng số không chuyển đơn vị phân nhóm thành từng học sinh.',
 'Vẽ ba hàng chấm dài khác nhau. Khoanh mỗi hàng một lần rồi đổi sang đếm từng chấm. Ghi rõ mẫu số dưới hai cách gộp.')

lesson('6.4','Thêm hai type trong tên thì biết chắc được điều gì?',
 'Hồ sơ X ghi hai type A, B. Hồ sơ Y ghi A, B, C, D. Bốn chữ chỉ là mã trong bài tập. Một bảng quần thể giả định có 100 ca, mỗi ca gán đúng một type kể cả nhóm khác. Có 30 ca A và 20 ca B. Chưa biết 50 ca còn lại phân bố thế nào.',
 [['https://www.cdc.gov/pneumococcal/vaccines/types.html','CDC · phân biệt số type được đại diện'],book('Cách đọc hóa trị và bệnh đích')],slide('Số ca C và D cộng lại',0,50,15),
 n=>{
   const labels=['A','B','C','D'];
   const row=(y,t,m,c,bg)=>left(28,y+25,t,ink,19,650)+join(labels,(s,k)=>k<m?chip(100+k*87,y,69,38,s,c,bg,18):txt(134+k*87,y+25,'–',dim,19));
   const bar=rect(24,178,206,30,wash,3,green,1.5)+rect(230,178,n*4.12,30,blue,1)+
      rect(230+n*4.12,178,(50-n)*4.12,30,line,1);
   const s=row(14,'X',2,green,wash)+row(71,'Y',4,blue,fog)+left(24,157,'A và B · 50 ca',green,17,640)+right(436,157,'C và D · '+n+' ca',blue,17,640)+bar+
    bracket(24,224,230+4.12*n,blue)+txt(230,258,'Y khớp '+(50+n)+' trong 100 ca',blue,18,660);
   return [panel(280,anim(s),'X khớp 50 ca, Y khớp '+(50+n)+' ca trong 100.','Phần đầu thanh là A và B. Đoạn đậm kế tiếp là C và D. Phần ngoài ngoặc là các type khác.'),
    'X khớp 30 + 20 = 50 ca. Với giả định hiện tại, Y khớp 50 + '+n+' = '+(50+n)+' ca. '+(n===0?'Hai danh mục dài khác nhau nhưng khớp cùng số ca.':n===50?'Các type thêm vào tình cờ chiếm toàn bộ phần còn lại. Đây là cận trên.':'Phần tăng là '+n+' điểm phần trăm, không nhất thiết gấp đôi khi số type tăng gấp đôi.'),
    'Trong cùng quần thể và cùng quy tắc gán type, mọi type của X đều nằm trong Y nên tỷ phần khớp đích của Y không thể thấp hơn. <strong>Khớp đích</strong> chưa phải số ca được ngăn ngừa. Muốn nói đến số ca tránh được còn thiếu dữ liệu về hiệu quả theo type và phạm vi áp dụng.']
 },'Nếu Y có thêm C, D nhưng mất B thì còn bảo đảm Y khớp ít nhất bằng X không?',
 'Không. Khi đó Y chỉ khớp 30 ca A cộng số ca C và D. Cần C và D cộng lại ít nhất 20 ca để bù phần B đã mất. Chẳng hạn 15 ca chỉ cho 45, thấp hơn 50 của X.',
 'Viết hai tập lồng nhau trước. Sau đó gạch B ở tập lớn, ghi 20 bên cạnh phần vừa gạch và tìm điều kiện bù.')


lesson('7.1','Chọn ngẫu nhiên một hồ sơ hay chọn một đợt trước?',
 'Đợt A có 18 trong 20 hồ sơ đủ các trường thông tin bắt buộc. Đợt B có 40 trong 80 hồ sơ đủ. Hai đợt có cùng tiêu chí, mỗi hồ sơ chỉ xuất hiện một lần. Trưởng nhóm nói 70%, người quản sổ nói 58%. Cả hai có thể đã tính đúng một câu hỏi riêng.',
 [['https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/vaccine-standardization/regulation-and-quality-control-of-vaccines','WHO · quản lý và chất lượng'],['https://asq.org/quality-resources/quality-assurance-vs-control','ASQ · QA và QC'],book('Buổi 11–15 · đọc hồ sơ')],choice('Cách chọn',['Từ toàn bộ hồ sơ','Chọn một đợt với xác suất bằng nhau']),
 i=>{
  const row=(y,label,n,N)=>{
    const W=i?400:5*N;
    return left(25,y,label,ink,17,630)+right(435,y,n+'/'+N+'  ·  '+total(n,N),green,17,680)+
     rect(25,y+14,W,25,paper,3,dim,1.3)+rect(25,y+14,W*n/N,25,green,2);
  };
  const s=row(28,'A',18,20)+row(113,'B',40,80)+chip(29,196,402,45,i?'½ × 90% + ½ × 50% = 70%':'(18 + 40) / (20 + 80) = 58%',blue,fog,18);
  return [panel(259,anim(s),'Đợt A đủ 90%, đợt B đủ 50%. '+(i?'Hai đợt có trọng số ngang nhau.':'Đợt B có số hồ sơ gấp bốn.'),i?'Hai thanh dài như nhau vì xác suất chọn từng đợt bằng nhau. Sau đó chọn đều một hồ sơ trong đợt.':'Độ dài thanh tỷ lệ với số hồ sơ, phần đậm là số đủ thông tin.'),
    i?'Chọn một trong hai đợt với xác suất 1/2 rồi lấy ngẫu nhiên một hồ sơ của đợt đó. Xác suất đủ mục bằng 0,5 × 90% + 0,5 × 50% = <strong>70%</strong>. Mỗi hồ sơ A có cơ hội được chọn gấp bốn mỗi hồ sơ B.':'Trộn 100 hồ sơ, ta thấy 58 hồ sơ đủ trường. Chọn đều từ tập này cho xác suất <strong>58%</strong>. Trọng số hai đợt tương ứng 20% và 80% chứ không phải 50% mỗi bên.',
    'Đặt ra tiêu chí, duy trì cách ghi nhận nhất quán và xem xét bằng chứng thuộc câu chuyện bảo đảm chất lượng. Đối chiếu từng hồ sơ với tiêu chí là một công việc kiểm tra cụ thể. Tỷ lệ đủ trường không phải tỷ lệ sản phẩm đạt chất lượng.']
 },'Nếu đợt B cũng chỉ có 20 hồ sơ và vẫn có 50% đủ trường, hai cách tính có thống nhất không?',
 'Có. Bây giờ B có 10 hồ sơ đủ trường. Tính chung được (18 + 10)/40 = 70%. Mỗi đợt đúng một nửa tập nên hai bộ trọng số trùng nhau.',
 'Vẽ hai thanh dài theo đúng quy mô, rồi vẽ lại cùng chiều dài. Đánh dấu nơi tỷ lệ trong từng thanh không đổi nhưng tổng lại khác.')

lesson('7.2','Bốn hàng cùng nói về X nhưng trả lời bốn câu khác nhau',
 'Một bản tin rút ngắn câu “hàm lượng X của hai bản giống nhau” thành “hai bản giống nhau”. Từ bị xóa chính là giới hạn của bằng chứng. Bảng giả định chỉ dùng trạng thái thông tin, không có số liệu để quyết định về một sản phẩm.',
 [['https://www.ema.europa.eu/en/documents/scientific-guideline/ich-q-5-e-comparability-biotechnologicalbiological-products-step-5_en.pdf#page=4','ICH Q5E · phạm vi đối chiếu'],['https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/vaccine-standardization/regulation-and-quality-control-of-vaccines','WHO · chất lượng và tiêu chuẩn']],choice('Đọc bản trích',['Chỉ có hàng hàm lượng','Có thêm tên và độ tinh khiết','Có thêm nhận xét chức năng']),
 i=>{
  const mark=flag=>flag?'Có đối chiếu':'Chưa nêu';
  return [tab(['Thuộc tính','Đang hỏi gì?','Hồ sơ'],[
   ['Nhận dạng','Đúng đối tượng X?',mark(i>0)],
   ['Hàm lượng','Có bao nhiêu X?','Ghi bằng nhau'],
   ['Độ tinh khiết','X chiếm phần nào trên cơ sở đã nêu?',mark(i>0)],
   ['Hoạt lực','Chức năng được mô tả ra sao?',mark(i===2)]],
   'Tên thuộc tính quyết định phạm vi mỗi câu trả lời'),
   ['Chỉ thấy câu về lượng. Cùng một lượng X có thể nằm trong những tổng khác nhau. Do đó cả tỷ phần X lẫn thông tin chức năng đều chưa được trả lời.','Ba hàng có thông tin vẫn để trống câu hỏi về chức năng. Dòng “có đối chiếu” chỉ nói tài liệu đã xét vấn đề ấy, chưa cho biết kết luận là gì.','Bây giờ không còn hàng nào hoàn toàn trống, nhưng một nhận xét về chức năng vẫn cần được đọc đúng nội dung. Chứng cứ có mặt khác với kết quả phù hợp. Từ bảng này chưa có căn cứ phê duyệt hay bác bỏ.'][i],
   'Để kiểm phép suy luận, tưởng tượng hai tập giấy cùng có 20 trang mang nhãn X. Nếu một tập 40 trang, tập kia 100 trang, tỷ phần là 50% và 20%. Hai tập còn có thể khác chất lượng chữ in. Đây chỉ là phép tương tự cho lượng, tỷ phần và thuộc tính khác.']
 },'Hai dòng cùng ghi 90%. Một dòng so lượng X với lượng danh định, dòng kia so lượng X với tổng lượng các thành phần đang xét. Có thể đồng nhất hai chỉ tiêu không?',
 'Không. Tử số có thể cùng nói đến X nhưng một mẫu số là mốc danh định, mẫu số kia là tổng của tập thành phần. Một giá trị bằng nhau ở một lần ghi không làm hai định nghĩa trùng nhau.',
 'Kẻ bốn ô có nhãn “là gì”, “bao nhiêu”, “phần nào”, “chức năng gì”. Đặt mỗi mẩu bằng chứng vào đúng một ô trước khi đọc câu kết.')

lesson('7.3','Tám báo cáo cùng tên T có phải cùng một lô?',
 'Ba trong tám phiếu ghi T–K01, hai ghi T–K02, ba phiếu cuối chỉ ghi T. Giả sử không có bản sao trùng và toàn bộ phiếu chỉ thuộc hai mã lô nói trên. T là tên sản phẩm. Câu hỏi ở đây chỉ là số phiếu có thể liên kết với mỗi mã.',
 [['https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/vaccine-standardization/regulation-and-quality-control-of-vaccines','WHO · phạm vi xem xét từng lô'],book('Vòng đời · phạm vi văn bản')],slide('Trong ba phiếu thiếu mã, giả sử thuộc K01',0,3,1),
 n=>{
  const s=range(8,j=>{
    const x=29+j%4*104,y=20+94*Math.floor(j/4),known=j<5,one=j<3||j>=5&&j<5+n,c=one?green:blue;
    return rect(x,y,90,74,one?wash:fog,6,c,1.5,known?'':'stroke-dasharray="5 4"')+
     left(x+9,y+23,'T · '+(j+1),dim,16,630)+txt(x+45,y+56,(one?'K01':'K02')+(known?'':' ?'),c,18,650)
  })+left(30,234,'K01 · '+(3+n)+' phiếu',green,18,660)+right(430,234,'K02 · '+(5-n)+' phiếu',blue,18,660);
  return [panel(259,anim(s),'Ba phiếu rõ K01, hai phiếu rõ K02 và ba phiếu chưa rõ. Giả định có '+n+' trong ba thuộc K01.','Khung liền giữ dữ liệu gốc. Khung đứt và dấu hỏi chỉ một cách điền giả định.'),
    'Với cách chia đang thấy, K01 có 3 + '+n+' = '+(3+n)+' phiếu và K02 có 2 + '+(3-n)+' = '+(5-n)+' phiếu. Tổng luôn là 8. Khi chưa biết cách chia, K01 có thể từ 3 đến 6 phiếu, K02 từ 2 đến 5. Không thể đồng thời lấy hai cận trên.',
    'Quyết định cấp sản phẩm, giấy tờ của một lô và báo cáo mang tên sản phẩm có phạm vi khác nhau. Một văn bản chỉ ghi K01 không trả lời thay K02. Số phiếu cũng khác số biến cố đã xác nhận, càng chưa đủ để quy nguyên nhân cho một lô.']
 },'Nếu sổ còn lại ghi đúng bốn phiếu thuộc K01, có thể khôi phục chính xác mã từng phiếu bị thiếu không?',
 'Cần đúng một trong ba phiếu thiếu thuộc K01. Có ba cách chọn phiếu ấy, hai phiếu còn lại thuộc K02. Tổng theo lô xác định duy nhất nhưng danh tính từng phiếu chưa xác định.',
 'Vẽ năm thẻ viền liền và ba thẻ chưa rõ. Thử đổi hai thẻ chưa rõ cho nhau trong khi giữ cùng số lượng theo lô.')

lesson('7.4','Hai lần cùng hiện 8 có chắc đồng hồ đứng yên?',
 'Trước khi quay lại hồ sơ thời gian, thử với một bộ đếm điểm chỉ có thể tăng hoặc đứng yên. Màn hình làm tròn tới số nguyên gần nhất. Loại các số nằm đúng giữa hai vạch. Tại hai lần đọc trước và sau một khoảng trống, cả hai ảnh đều hiện 8.',
 [book('Buổi 11–15 · giới hạn dữ liệu tích lũy và hồ sơ theo thời gian')],choice('Giả thuyết về số gốc',['7,6 rồi 8,4','8,2 rồi 8,2','8,4 rồi 7,6']),
 i=>{
   const [a,b]=[[7.6,8.4],[8.2,8.2],[8.4,7.6]][i],X=x=>60+340*(x-7.5);
   const s=rect(60,34,340,154,wash,2)+
    join([7.5,8,8.5],v=>rule(X(v),33,X(v),199,dim,1.4,'4 4')+txt(X(v),220,fmt(v),ink,16))+
    txt(230,22,'Vùng làm tròn thành 8',ink,17,660)+
    tip(X(a),79,X(b),151,i===2?rust:green,3)+
    dot(X(a),79,6,blue)+dot(X(b),151,6,blue)+
    txt(X(a),63,'Trước '+getF(a),blue,16,640)+txt(X(b),179,'Sau '+getF(b),blue,16,640)+
    txt(230,260,i===2?'Giảm · trái giả thiết':'Mức tăng '+getF(b-a)+' điểm',i===2?rust:green,18,640);
   return [panel(282,anim(s),getF(a)+' tới '+getF(b)+'. '+(i===2?'Trái giả thiết không giảm.':'Có thể xảy ra.'),'Thời gian đi từ trên xuống. Trục ngang là giá trị gốc, hai cận ngoài không được lấy.'),
   ['Cả 7,6 lẫn 8,4 đều làm tròn thành 8. Mức tăng thật ở ví dụ này là 0,8. Hai chữ số giống nhau trên màn hình không loại được khả năng tăng.','Hai ảnh cũng phù hợp với giá trị 8,2 không đổi. Vì vậy mức tăng bằng 0 vẫn có thể xảy ra.','Chỉ nhìn phép làm tròn, cả hai số đều hợp. Nhưng 7,6 nhỏ hơn 8,4 nên chuỗi này vi phạm giả thiết bộ đếm không giảm. Phải kiểm thêm quan hệ theo thời gian.'][i],
   'Trong hồ sơ chất lượng, chỉ thị tích lũy, ngày trên nhãn và bản ghi liên tục trả lời các câu hỏi khác nhau. Không thể khôi phục đầy đủ diễn biến trong đoạn trống chỉ từ hai số tổng. Thang điểm giả lập không phải thang đánh giá sản phẩm.']
 },'Có thể tăng đúng 1 điểm giữa hai lần hiện 8 không?',
 'Không theo giả thiết của bài. Cả hai số đều lớn hơn 7,5 và nhỏ hơn 8,5. Chênh lệch có thể gần 1 tùy ý nhưng không bằng 1. Kết hợp điều kiện không giảm, ta có 0 ≤ mức tăng &lt; 1.',
 'Kẻ hai vạch thẳng đứng ở 7,5 và 8,5. Đặt một điểm trước, một điểm sau rồi xem mũi tên nào trái giả thiết không giảm.')


lesson('8.1','Hai nhánh đều hoàn tất 94%, phần mất có còn quan trọng?',
 'Bài báo giả định ghi 100 người mỗi nhánh. Cả hai nhánh có 94 người được biết kết cục ở cuối kỳ. Trong số đã biết, A có 3 người và B có 5 người gặp biến cố được định nghĩa trước. Sáu người còn lại ở mỗi nhánh hoàn toàn thiếu thông tin về kết cục. Mỗi người chỉ tính một lần.',
 [['https://www.cdc.gov/vaccines/basics/how-developed-approved.html','CDC · mục đích các pha'],['https://www.consort-spirit.org/item22b-lossesandexclusions','CONSORT · báo cáo mất theo dõi']],choice('Giả định về 6 người còn thiếu mỗi bên',['Chưa gán kết cục','Đều có biến cố ở A, không ai ở B','Đều có biến cố ở B, không ai ở A']),
 i=>{
   const s=join(['A','B'],(t,j)=>{
     const v=3+2*j,y=73+76*j,c=j?blue:green,X=x=>58+x*33,w=i===0?null:v+(i===j+1?6:0);
     return left(16,y+6,t,c,19,670)+rule(X(v),y,X(v+6),y,c,5)+rule(X(v),y-7,X(v),y+7,c,3)+rule(X(v+6),y-7,X(v+6),y+7,c,3)+
      txt(X(v),y-18,v,c,17,650)+txt(X(v+6),y-18,v+6,c,17,650)+
      (w===null?'':anim(dot(X(w),y,10,c,paper,2.1)))
   })+rule(58,194,421,194,dim)+range(12,k=>txt(58+k*33,220,k,dim,16))+
    txt(237,257,'Số người có biến cố trên 100',ink,17,640);
   return [panel(278,s,'A từ 3 đến 9 biến cố. B từ 5 đến 11. '+['Chưa gán.','Giả định A có 9, B có 5.','Giả định A có 3, B có 11.'][i],'Hai đầu mỗi đoạn là hai cận có thể đạt. Chấm đặc chỉ kịch bản đang chọn. Các số đếm là số nguyên.'),
    ['Ở A có ít nhất 3 và nhiều nhất 3 + 6 = 9 người. Ở B các cận là 5 và 11. Hai tỷ lệ hoàn tất cùng bằng 94% nên độ rộng khoảng bằng nhau. Chúng không bảo đảm hai nhóm thất lạc có cùng kết cục.','Cộng cả 6 người thiếu vào A và không thêm ai ở B, được 9% và 5%. A cao hơn B 4 điểm phần trăm dù ban đầu A chỉ có 3 biến cố trong số đã biết.','Làm ngược lại được 3% ở A và 11% ở B. A thấp hơn B 8 điểm phần trăm. Trật tự hai nhóm chưa được xác định bền vững từ phần đã biết.'][i],
    'Các cận này mô tả dữ liệu còn thiếu, không phải khoảng tin cậy. Số người và tỷ lệ hoàn tất cũng không đủ để gán pha nghiên cứu. Hãy đọc mục tiêu chính, vị trí trước hay sau cấp phép và loại bằng chứng được báo cáo.']
 },'Nếu biết thêm rằng mỗi nhánh thiếu đúng hai người có biến cố, nguy cơ trên toàn bộ nhóm ban đầu bằng bao nhiêu?',
 'A có (3 + 2)/100 = 5%, B có (5 + 2)/100 = 7%. Trong tình huống này phần bổ sung bằng nhau nên hiệu số vẫn là −2 điểm phần trăm khi dùng mẫu số ban đầu.',
 'Đặt hai đoạn cận lên cùng một trục số nguyên. Chọn bên phải đoạn A và bên trái đoạn B, rồi đổi đầu để xem thứ tự có đảo không.')

lesson('8.2','Hai con số đều đúng nhưng con số nào trả lời câu hỏi chính?',
 'Tóm tắt ban đầu quy định kết cục chính là có ít nhất một đợt bệnh trong kỳ theo dõi. Một phụ lục lại ghi tỷ lệ đạt chỉ dấu ở một lần đánh giá. Hai bảng lấy từ cùng nghiên cứu giả định, ở hai nhóm A và B. Hãy đọc cả mẫu số lẫn thời điểm.',
 [['https://www.consort-spirit.org/item14-outcomes','CONSORT · định nghĩa kết cục'],['https://www.cdc.gov/vaccines/basics/how-developed-approved.html','CDC · nghiên cứu lâm sàng']],choice('Thông tin được công bố',['Có cả hai bảng','Có mỗi phụ lục','Chưa biết bảng nào định trước']),
 i=>{
   const rows=[['Có bệnh trong kỳ','12/400','16/400'],['Đạt chỉ dấu tại một mốc','72/90','56/80']];
   return [tab(['Điều được đếm','A','B'],i===1?rows.slice(1):rows,i===2?'Xét một bản trích khác đã mất đề cương ban đầu':'Hai cột là hai nhóm người'),
    ['Ở kết cục chính, A có 12/400 = 3% và B có 16/400 = 4%. Hiệu A − B là −1 điểm phần trăm. Ở phụ lục, 72/90 = 80% và 56/80 = 70% cho hiệu +10 điểm phần trăm. Hai dấu khác nhau vì biến cố được đếm khác nhau.','Chỉ có thể tính 80% và 70% trong số người có dữ liệu về chỉ dấu. Chưa biết trong mỗi nhóm có bao nhiêu người mắc bệnh. Hàng còn lại không khôi phục được kết cục chính.','Trong bản khác này, cả hai hiệu vẫn tính được. Nhưng tỷ lệ lớn hơn hoặc cỡ mẫu lớn hơn không cho biết đâu là kết cục chính. Cần xem lại mục tiêu và định nghĩa đã định trước.'][i],
    'Phân bổ ngẫu nhiên trả lời câu hỏi ai vào nhóm nào. Làm mù trả lời ai biết thông tin phân nhóm. Không nên dùng một trong hai tên đó để suy rằng tất cả những người tham gia đều có đủ cả hai kết cục.']
 },'Trong A có 72 người đạt chỉ dấu. Viết tỷ lệ đạt chỉ dấu của cả nhóm là 72/400 = 18% có vấn đề gì?',
 'Trong ví dụ chỉ 90 người có dữ liệu về chỉ dấu. Còn 310 người chưa biết. Phép chia 72/400 có thể mô tả tỷ lệ đã xác nhận đạt trên cả nhóm, nhưng chưa ước tính được tỷ lệ thật của cả 400 người nếu thiếu giả định bổ sung.',
 'Viết bốn cột gồm tên kết cục, thời điểm, tử số và mẫu số. Dùng một hàng cho mỗi kết cục. Che cả hàng đầu rồi đánh dấu những câu không còn trả lời được.')

lesson('8.3','Ngày khởi phát và ngày gửi tin kể hai chuyện khác nhau',
 'Một bản tổng hợp giả định lấy ngày chủng ngừa làm ngày 0. Hồ sơ A khởi phát vào ngày 2, báo vào ngày 8. Hồ sơ B khởi phát vào ngày 5, báo vào ngày 6. Cả hai lúc đầu đều được ghi nhận như biến cố sau chủng ngừa (AEFI).',
 [['https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-vaccine-safety','WHO · an toàn vaccine'],['https://www.cdc.gov/vaccine-safety-systems/vaers/','CDC · ý nghĩa và giới hạn của báo cáo']],choice('Đặt câu hỏi',['Biến cố nào khởi phát trước?','Hồ sơ nào đến trước?','Đã có đánh giá nguyên nhân']),
 i=>{
  const X=d=>65+43*d;
  const s=join([[2,8],[5,6]],([a,b],j)=>{
    const y=65+j*82;
    return left(21,y+7,j?'B':'A',ink,19,680)+rule(65,y,409,y,line,2)+
     rule(X(a),y,X(b),y,dim,2.3,'4 4')+dot(X(a),y,7,green)+rect(X(b)-7,y-7,14,14,blue,1)+
     txt((X(a)+X(b))/2,y-19,(b-a)+' ngày',ink,16,630)+
     (j===i?dot(X(i?b:a),y,15,'none',rust,2.4):'')
  })+
  rule(X(0),24,X(0),187,dim)+range(9,k=>txt(X(k),201,k,dim,16))+
  dot(45,242,6,green)+left(61,248,'Khởi phát',ink,17)+rect(251,236,12,12,blue,1)+left(274,248,'Gửi báo cáo',ink,17);
  return [panel(271,s,'A khởi phát ngày 2 và báo ngày 8. B khởi phát ngày 5 và báo ngày 6.','Trục ngang tính bằng ngày từ mốc 0. Nét đứt biểu diễn độ trễ của báo cáo.'),
    ['So chấm tròn. A ở ngày 2, sớm hơn B ở ngày 5 đúng 3 ngày. Nếu đổi chấm tròn thành ô vuông, ta sẽ đảo câu trả lời.','So ô vuông. Hồ sơ B đến ngày 6, sớm hơn A hai ngày. Độ trễ B là 6 − 5 = 1 ngày. Ở A, độ trễ dài hơn, 8 − 2 = 6 ngày.','Giả sử hồ sơ A sau đó được xếp là trùng hợp vì có nguyên nhân khác, còn B chưa đủ bằng chứng. Lịch các mốc vẫn y nguyên. Có hai ghi nhận xảy ra sau mốc 0, nhưng chưa hồ sơ nào trong ví dụ này được xác nhận do sản phẩm gây ra.'][i],
   'Nhãn AEFI giữ thông tin rằng biến cố sức khỏe xuất hiện sau chủng ngừa. Đây là lý do cần ghi nhận và đánh giá. Dòng thời gian một mình không quyết định được nguyên nhân hoặc nguy cơ ở một cá nhân.']
 },'Nếu chỉ còn nhật ký tiếp nhận tới hết ngày 6, có thể nói đến lúc đó chỉ một biến cố đã khởi phát không?',
 'Không. Nhật ký lúc đó mới có báo cáo B. Theo dữ kiện đầy đủ, A đã khởi phát từ ngày 2 nhưng sẽ tới ngày 8 mới xuất hiện trong sổ. Phải ghi rõ báo cáo đã nhận và biến cố đã xảy ra là hai tổng khác nhau.',
 'Kẻ vạch đứng sau ngày 6. Đếm số chấm tròn và số ô vuông ở bên trái. Viết một câu cho từng số, không thêm mũi tên nhân quả.')

lesson('8.4','Số báo cáo gấp ba, tỷ số trên mỗi nghìn còn gấp ba không?',
 'Một bản tin giả định ghi 30 báo cáo tự nguyện liên quan về thời gian với mã A và 10 với mã B. Hồ sơ hành chính ghi B được phân phối 10.000 đơn vị. Thử thay con số của A. Bản tin không có số người thực sự đã nhận, cơ hội được ghi nhận hay kết luận nguyên nhân.',
 [['https://www.cdc.gov/vaccine-safety-systems/vaers/','CDC · hệ thống báo cáo tự nguyện'],['https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-vaccine-safety','WHO · giám sát và diễn giải']],slide('A · nghìn đơn vị phân phối',10,60,30,5),
 n=>{
  const a=30/n,rate=fmt(a,2),label=a===1?'Bằng nhau':a>1?'A cao hơn B':'A thấp hơn B';
  const s=txt(230,25,'Số báo cáo trên 1.000 đơn vị phân phối',ink,17,650)+
   hbar(25,75,410,'A · 30 / '+fmt(1000*n),a,3,rate,green,wash)+
   hbar(25,141,410,'B · 10 / 10.000',1,3,'1',blue,fog)+
   chip(39,201,382,46,label,rust,tint,18);
  return [panel(266,anim(s),'Tỷ số trên một nghìn đơn vị phân phối là '+rate+' ở A và 1 ở B.','Cùng thang từ 0 đến 3 báo cáo trên 1.000 đơn vị phân phối.'),
   'B cho 10/10.000 × 1.000 = 1. Ở A, lấy 30 chia cho '+n+' nghìn được '+rate+' báo cáo trên một nghìn đơn vị phân phối. '+(n===30?'Số báo cáo gấp ba và số đơn vị phân phối cũng gấp ba. Hai tỷ số bằng nhau.':n>30?'A có nhiều báo cáo hơn nhưng sau phép chia lại có tỷ số thấp hơn.':'A còn cao hơn B. Mức gấp ba của số báo cáo chỉ được giữ nguyên khi mẫu số cũng bằng nhau.'),
   'Đơn vị đã phân phối có thể khác đơn vị đã sử dụng và khác số người. Mức sẵn lòng báo cáo còn có thể khác nhau. Vì vậy tỷ số này chỉ mô tả báo cáo theo dữ liệu hành chính, không phải tỷ lệ mới mắc hay căn cứ xếp hạng an toàn.']
 },'Trong một hệ giám sát chủ động khác, số kỳ vọng là 8 và số quan sát là 12. Có thể kết luận ngay 4 ca do sản phẩm không?',
 'Không. 12 − 8 = 4 chỉ là phần vượt mốc kỳ vọng, còn tỷ số quan sát/kỳ vọng bằng 1,5. Muốn hiểu tín hiệu phải xét độ không chắc chắn, tính phù hợp của tỷ lệ nền, nhóm người và thời gian. Không xác định nguyên nhân từng ca bằng phép trừ.',
 'Vẽ hai cột đếm báo cáo và hai cột đã chia theo quy mô. Gạch chân chữ “phân phối” dưới mẫu số để tránh đổi thành số người.')


lesson('9.1','Hai nhóm cùng 10 ca, khác nhau ở độ dài nào?',
 'Mỗi nhóm có 50 người, quan sát trong một năm. Có 40 người theo dõi trọn năm không có biến cố và 10 người có biến cố đầu tiên. Không ai mất theo dõi. Để nhìn rõ mẫu số, giả sử cả 10 người có biến cố trong cùng một nhóm đều gặp biến cố tại một mốc như nhau. B cố định ở 0,7 năm.',
 [['https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html','CDC · nguy cơ và thời gian người'],book('Thước đo theo thời gian')],slide('A · thời điểm biến cố, phần mười năm',1,9,3),
 n=>{
   const time=n/10,m=40+n;
   const row=(t,y,a,c,bg)=>left(17,y+8,t,ink,19,650)+
    range(5,k=>rect(64,y-20+k*14,345*(k===4?a:1),10,k===4?c:bg,2,c,1.2))+
    dot(64+345*a,y+41,6,rust,paper,1.1)+
    right(435,y+70,getF(a)+' năm  ·  '+fmt(40+10*a)+' người-năm',c,16,650);
   const s=left(61,22,'0',dim,16)+txt(236,22,'0,5',dim,16)+right(425,22,'1 năm',dim,16)+
    rule(64,29,64,245,dim,1.4)+rule(409,29,409,111,dim,1.5,'5 4')+rule(409,140,409,221,dim,1.5,'5 4')+
    row('A',61,time,green,wash)+row('B',170,.7,blue,fog);
   return [panel(263,anim(s),'Mỗi thanh ứng với mười người. A có '+m+' người-năm, B có 47 người-năm.','Mỗi dải ứng với mười người. Bốn dải đầu trọn năm. Dải thứ năm dừng ở mốc biến cố đầu, đánh dấu bằng chấm.'),
   'Nguy cơ một năm của mỗi nhóm là 10/50 = <strong>20%</strong>. Với mật độ biến cố đầu, người đã có biến cố không tiếp tục đóng góp thời gian có nguy cơ cho lần đầu nữa. A cho 40 × 1 + 10 × '+getF(time)+' = '+m+' người-năm.',
   'Quy về 100 người-năm, A có 10/'+m+' × 100 ≈ '+fmt(1000/m,2)+' ca. B có 10/47 × 100 ≈ '+fmt(1000/47,2)+' ca. '+(n===7?'Cùng thời điểm nên hai mật độ bằng nhau.':n<7?'A có biến cố sớm hơn, thời gian ngắn hơn nên mật độ cao hơn.':'A có biến cố muộn hơn nên mẫu số lớn hơn và mật độ thấp hơn.'),
   'Đơn vị của mật độ là ca trên thời gian người. Viết kết quả này với dấu % sẽ khiến người đọc nhầm với nguy cơ.']
 },'Trong một bản ghi khác cùng cấu trúc, 50 người và 10 ca đầu đóng góp tổng 46 người-năm. Nhóm có biến cố đã đóng góp trung bình bao lâu?',
 'Bốn mươi người không có biến cố đóng góp 40 người-năm. Phần còn lại bằng 6 người-năm, chia 10 được 0,6 năm mỗi người. Nếu bỏ giả định cùng mốc, đó chỉ là trung bình, chưa biết từng ngày riêng.',
 'Kẻ năm dải ngang. Cắt dải cuối ở 0,6 rồi nhân tổng chiều dài của năm dải với mười. So với phép chia dùng mẫu số 50.')

// Cùng thang đếm ở hai thanh, cùng mẫu số gộp ở hai nhánh. Tỷ lệ được tính từ số ca.
const gopHaiKy=(n,V,C)=>{
 const span=316,ox=59,sx=x=>ox+span*x/140,vx=V/C,r=100*(1-vx);
 const legend=(x,fill,title)=>rect(x,10,17,17,fill,3)+left(x+25,25,title,ink,16,615);
 let d=legend(13,blue,'Kỳ I')+legend(106,green,'Kỳ II')+right(448,25,'Số ca trên '+fmt(500+n)+' người',dim,16);
 const strip=(code,y,first,N)=>{
  const cut=sx(first),end=sx(N);
  return left(19,y+20,code,ink,19,720)+rect(ox,y,span,27,fog,3,line,1.2)+
    rect(ox,y,cut-ox,27,blue,0)+rect(cut,y,end-cut,27,green,0)+rule(cut,y,cut,y+27,paper,2.2)+
    right(447,y+20,fmt(N),ink,19,670);
 };
 for(let z=0;z<=140;z+=20){
  d+=rule(sx(z),48,sx(z),145,line,1.1)+txt(sx(z),167,z,dim,15)
 }
 d+=strip('C',51,20,C)+strip('V',99,10,V);
 const base=57,bw=338,pt=k=>base+bw*(k-20)/35;
 d+=left(13,202,'Mức giảm tương đối',ink,17,605)+right(447,202,fmt(r,2)+'%',green,20,690);
 d+=rect(base,242,bw,9,line,4)+rect(pt(25),242,pt(50)-pt(25),9,wash,3,green,1.2);
 for(const pct of [25,37.5,50]){
  d+=rule(pt(pct),229,pt(pct),259,pct===37.5?rust:dim,pct===37.5?2.2:1.4,pct===37.5?'4 3':'')+
   txt(pt(pct),282,fmt(pct)+'%',pct===37.5?rust:dim,16,630)
 }
 d+=dot(pt(r),246.5,7,green,paper,2)+trace('M'+pt(r)+' 236l-5 -8h10Z',green,1,'',green);
 return fig(art(295,d,'Hai nhóm có cùng mẫu số. C có '+C+' ca, V có '+V+' ca. Chấm đặc là mức giảm tương đối gộp '+fmt(r,2)+'%. Đường đứt là trung bình đơn 37,5%.'),
   'Đọc từ trái sang phải. Phần đầu mỗi thanh thuộc kỳ I, phần nối tiếp thuộc kỳ II. Ở trục dưới, vạch đứt là trung bình đơn. Chấm đặc dịch chuyển khi đổi số người kỳ II.');
};


lesson('9.2','Vì sao 50% và 25% gộp lại không nhất thiết là 37,5%?',
 'Hai thời kỳ giả định có những người khác nhau, cùng tiêu chí và cùng thời gian theo dõi mỗi người. Trong từng kỳ, nhóm đã nhận V và nhóm đối chiếu C có số người bằng nhau. Kỳ I có nguy cơ 2% so với 4%. Kỳ II có 9% so với 12%. Câu hỏi yêu cầu gộp thô trên toàn bộ người đã quan sát.',
 [['https://www.who.int/news-room/feature-stories/detail/vaccine-efficacy-effectiveness-and-protection','WHO · hiệu lực và hiệu quả'],['https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html','CDC · thước đo nguy cơ']],slide('Số người mỗi nhánh kỳ II',100,1000,500,100),
 n=>{
   const N=500+n,V=10+9*n/100,C=20+12*n/100;
   return [gopHaiKy(n,V,C)+tab(['Kỳ','Số người mỗi nhánh','Ca ở V','Ca ở C'],[['I','500','10','20'],['II',fmt(n),fmt(V-10),fmt(C-20)],['Cả hai',fmt(N),fmt(V),fmt(C)]],'Đổi phần trăm thành số ca trước khi cộng'),
    'Mức giảm tương đối kỳ I là 1 − 2/4 = 50%, kỳ II là 1 − 9/12 = 25%. Gộp hai kỳ, V có '+V+' ca trong '+fmt(N)+' người, C có '+C+' ca trong '+fmt(N)+' người.',
    'Vì hai mẫu số gộp bằng nhau, tỷ số nguy cơ RR rút gọn thành '+V+'/'+C+'. Mức giảm tương đối thô (1 − RR) × 100% ≈ <strong>'+fmt((1-V/C)*100,2)+'%</strong>. Hiệu tuyệt đối theo chiều C trừ V là ('+C+' − '+V+')/'+fmt(N)+', khoảng '+fmt((C-V)*100/N,2)+' điểm phần trăm.',
    'Trong '+C+' ca đối chiếu có 20 ca ở kỳ I và '+(C-20)+' ca ở kỳ II. Đặt hai trọng số ấy vào phép tính (20 × 50% + '+(C-20)+' × 25%)/'+C+' ≈ '+fmt((1-V/C)*100,2)+'%. Kỳ nào có nhiều ca ở C hơn thì mức giảm gộp nghiêng về kỳ đó.',
    'Mốc 37,5% là trung bình khi mỗi kỳ có cùng sức nặng. Gộp thô bằng cách cộng số ca và số người riêng cho mỗi nhánh, rồi chia để tìm hai nguy cơ. Ở đây, hai nhánh có cùng số người trong từng kỳ nên ta còn tính được mức giảm gộp bằng cách lấy số ca ở C làm trọng số. Nếu tỷ trọng hai kỳ khác nhau giữa các nhánh, hãy so cả nguy cơ từng kỳ trước khi diễn giải kết quả gộp. Dữ liệu ở đây chỉ để học cách đọc tỷ số.']
 },'Kỳ I có 20 ca ở C. Giả sử một bộ số khác vẫn có mức giảm 50% và 25% nhưng kỳ II cũng có 20 ca ở C. Hai nhánh tiếp tục bằng nhau về số người trong từng kỳ. Mức giảm gộp là bao nhiêu?',
 'Kỳ I có 10 ca V, kỳ II có 15 ca V. Tổng 25 ca V trên 40 ca C cho 1 − 25/40 = 37,5%. Hai kỳ giờ có cùng trọng số theo số ca đối chiếu, không cần có cùng tổng số người giữa hai kỳ.',
 'Vẽ hai cột theo số ca C từng kỳ. Khoanh phần chênh C trừ V trên mỗi cột. Cộng hai phần chênh rồi chia tổng chiều cao hai cột.')

lesson('9.3','Một khoảng cắt mốc 0, một khoảng không. Hai nhóm khác nhau chưa?',
 'Cùng một báo cáo giả định, A có mức giảm tương đối 20%, khoảng tin cậy 95% từ 2% đến 38%. B có mức giảm 19%, khoảng từ −2% đến 40%. Hai khoảng trả lời hai câu riêng về từng nhóm. Hãy tìm dòng còn thiếu nếu câu hỏi là sự khác nhau giữa A và B.',
 [['https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-10','Cochrane · phân tích khác biệt giữa các nhóm'],['https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15','Cochrane · diễn giải khoảng ước lượng']],choice('Cách đọc',['So từng nhóm với 0','Có thêm khoảng cho hiệu A − B']),
 i=>{
   const X=v=>76+4.95*(v+30),row=(y,a,p,b,c,name)=>{
    return left(9,y+6,name,c,16,660)+rule(X(a),y,X(b),y,c,4)+
      join([a,b],v=>rule(X(v),y-7,X(v),y+7,c,2)+txt(X(v),y-16,(v<0?'−':'')+Math.abs(v),c,16,620))+
      dot(X(p),y,6,c,paper,1.4)+txt(X(p),y+26,p,c,16,660)
   };
   const s=join([[7,15],[37,89],[116,i?210:177]],([a,b])=>rule(X(0),a,X(0),b,dim,1.6,'4 4'))+row(45,2,20,38,green,'A')+
    row(123,-2,19,40,blue,'B')+
    (i?row(200,-23,1,25,rust,'A − B'):left(15,207,'A − B    Chưa có khoảng cho hiệu',rust,17,650))+
    rule(X(-30),248,X(45),248,dim)+join([-30,-15,0,15,30,45],v=>txt(X(v),272,v<0?'−'+(-v):v,dim,16));
   return [panel(292,anim(s),'A từ 2 đến 38, B từ âm 2 đến 40. '+(i?'Hiệu từ âm 23 đến 25 điểm phần trăm.':'Thiếu khoảng của hiệu.'),'Hai hàng đầu tính bằng %. Hàng hiệu tính bằng điểm phần trăm. Nét đứt chỉ số 0.'),
    i?'Giả sử nhóm tác giả cung cấp riêng khoảng tin cậy 95% cho hiệu A − B từ −23 đến +25 điểm phần trăm. Nó chứa 0, còn tương thích với hai chiều chênh lệch. Đây là số liệu bổ sung từ phép so trực tiếp, không phải kết quả trừ hai đầu của các khoảng cũ.':'Đặt từng hàng cạnh 0, A có khoảng nằm trên 0 còn B có khoảng chứa 0. Hai điểm ước lượng chỉ chênh 20 − 19 = 1 điểm phần trăm. Chưa biết độ chính xác của chính chênh lệch này.',
    'Câu “có bằng chứng trong A, chưa rõ ở B” không đủ để suy “có bằng chứng A khác B”. Để so hai nhóm cần ước lượng hiệu kèm khoảng phù hợp hoặc một kiểm định tương tác đúng với thiết kế. Từ việc hai khoảng chồng nhau cũng không thể tuyên bố tương đương.']
 },'Giả sử hiệu A − B được báo là 1 điểm phần trăm và khoảng của hiệu là từ −23 đến 25. Nếu đổi sang B − A, viết lại thế nào?',
 'Điểm mới bằng −1. Đổi dấu và đổi đầu mút cho khoảng từ −25 đến 23 điểm phần trăm. Số 0 vẫn ở trong khoảng, chỉ có chiều diễn giải đổi.',
 'Đặt hai thanh đầu cạnh một đường 0. Dành sẵn hàng thứ ba cho hiệu. Nếu chưa có độ không chắc chắn của hiệu, chỉ đánh dấu chấm 1 rồi để trống hai đầu.')

lesson('9.4','Hồ sơ có 24 dòng, nhưng bài báo có 24 đối tượng không?',
 'Kho dữ liệu giả định có tám mã độc lập, mỗi mã dự kiến ba lần đọc cùng đối tượng. Người viết bài mới chỉ phân tích lại tệp lưu. Nhật ký ghi “đã bỏ ba dòng” nhưng chưa giải thích chúng nằm ở đâu. Thử đánh dấu hai cách mất ba dòng.',
 [['https://nc3rs.org.uk/who-we-are/3rs','NC3Rs · nguyên tắc 3R'],['https://arriveguidelines.org/arrive-guidelines/inclusion-and-exclusion-criteria/3c/explanation','ARRIVE 3c · số đối tượng trong từng phân tích'],book('Đọc báo cáo có sẵn · đạo đức và giới hạn')],choice('Ba dòng bị loại',['Đều thuộc mã 8','Thuộc ba mã khác nhau']),
 i=>{
   const s=range(8,k=>{
     const x=85+47*k;
     return txt(x,28,k+1,ink,17,670)+range(3,j=>{
       const y=65+j*48,missing=i?j===2&&k>=5:k===7;
       return missing?rule(x-9,y-9,x+9,y+9,rust,2.9)+rule(x-9,y+9,x+9,y-9,rust,2.9):dot(x,y,10,wash,green,2.3)
     })
   })+join(['I','II','III'],(t,j)=>txt(34,71+j*48,t,dim,17,640))+
    txt(31,28,'Mã',dim,16)+chip(18,201,424,45,i?'8 mã còn số · 5 mã đủ cả ba':'7 mã còn số · 7 mã đủ cả ba',green,wash,17);
   return [panel(265,anim(s),i?'Ba mã mỗi mã mất một lần đọc.':'Mã 8 mất cả ba lần đọc.','Mỗi cột là một đối tượng. Ba hàng là ba lần đọc. Dấu chéo chỉ dòng bị loại khỏi phân tích.'),
    i?'Còn 21 dòng, cả tám mã đều có dữ liệu nhưng chỉ năm mã còn đủ ba lần. Nếu báo cáo yêu cầu đủ ba lần, tập đủ dữ liệu chỉ có 5 mã. Nếu cho phép một lần trở lên, có 8 mã.':'Còn 21 dòng, mã 8 không còn dòng nào. Bảy mã còn lại đều đủ cả ba. Chia 21 cho 3 tình cờ cho đúng số mã ở đây vì các dòng mất tập trung trong cùng một cột.',
    'Cần nêu rõ đơn vị độc lập, tiêu chí, lý do và thời điểm loại dữ liệu. Không biến các lần đọc lặp của cùng đối tượng thành những đối tượng mới.',
    'Nếu đây là dữ liệu từ nghiên cứu động vật đã hoàn tất, “không dùng thêm động vật” chỉ mô tả lần phân tích lại. Vẫn phải xem nguồn, phạm vi được phép sử dụng lại và thông tin đạo đức của nghiên cứu gốc. Nguyên tắc 3R gồm thay thế, giảm số lượng và cải thiện để giảm tổn hại.']
 },'Có đúng 21 dòng còn lại. Đã biết có một mã còn một dòng, các mã khác có ít nhất hai dòng. Có bao nhiêu mã đủ cả ba?',
 'Mã chỉ còn một dòng đã mất hai. Dòng mất thứ ba phải thuộc một mã khác, khiến mã đó còn hai. Sáu mã còn lại đủ ba, kiểm lại 1 + 2 + 6 × 3 = 21.',
 'Giữ nguyên tám cột. Di chuyển ba dấu chéo thành hai dấu ở một cột và một dấu ở cột khác. Ghi riêng số dòng, số mã còn dữ liệu và số mã đủ ba lần.')


})();


// Hình đọc số đặt ngay sau đoạn có ví dụ. Cả hai cách tính đều đọc được trước khi thao tác.
const DU_LIEU_CH3399=(()=>{
 const one=(x,y,t,anchor='middle',k='',s=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+s+'" class="'+k+'">'+t+'</text>';
 const link=(x,y,a,b,k='')=>'<path d="M'+x+' '+y+'L'+a+' '+b+'" class="cn-duong '+k+'"/>';
 const svg=(h,label,v)=>'<svg viewBox="0 0 572 '+h+'" class="cn-hinh" role="img" aria-label="'+label+'">'+v+'</svg>';
 const box=(x,y,w,h,k)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" class="'+k+'"/>';
 const ring=(x,y,i)=>i===0?'<circle cx="'+x+'" cy="'+y+'" r="5.6" class="cn-net-0"/>':i===1?'<rect x="'+(x-5.5)+'" y="'+(y-5.5)+'" height="11" width="11" rx="1" class="cn-net-1"/>':'<path class="cn-net-2" d="M'+x+' '+(y-7)+'l7 7 -7 7 -7 -7Z"/>';
 const frame=(id,t,content)=>'<figure class="cn-doi-chieu" data-ch3399-read="'+id+'"><figcaption>'+t+'</figcaption>'+content+'</figure>';
 const mid=a=>[...a].sort((a,b)=>a-b)[1];
 const pct=t=>t+'%';
 const letter=['I','II','III'];
 function paired(change){
  const a=[40,100,200],b=change?[40,160,60]:[40,60,160],ord=[...b].sort((x,y)=>x-y);
  const ratios=a.map((v,i)=>Math.round(100*b[i]/v));
  const row=i=>61+49*i;
  const subtitle='Giá trị sớm và muộn của ba người. Mỗi đường nối hai số của cùng một người.';
  let pic=one(18,23,'Người','start','cn-head')+one(123,23,'Sớm','middle','cn-head')+one(328,23,'Muộn','middle','cn-head')+one(477,23,'Muộn ÷ sớm','middle','cn-head');
  pic+=link(8,33,564,33)+link(389,35,389,190);
  for(let i=0;i<3;i++){
   const y=row(i),j=ord.indexOf(b[i]),cy=row(j),col='cn-net-'+i;
   if(a[i]===mid(a))pic+=box(89,y-17,67,34,'cn-medi');
   if(b[i]===mid(b))pic+=box(297,cy-17,63,34,'cn-medi');
   if(ratios[i]===mid(ratios))pic+=box(403,y-17,153,34,'cn-medi');
   pic+=one(38,y+6,letter[i],'middle',col,17)+one(123,y+6,a[i],'middle','cn-bold',18)+one(327,cy+6,b[i],'middle','cn-bold',18);
   pic+=link(169,y,281,cy,col+' cn-noi')+ring(169,y,i)+ring(281,cy,i);
   pic+=one(417,y+6,letter[i],'start',col)+one(531,y+6,pct(ratios[i]),'end','cn-bold',18)
  }
  pic+=link(8,190,564,190)+one(286,217,'Ô tô màu chỉ trung vị khi xếp các giá trị trong cột.','middle','',16);
  const group=100*mid(b)/mid(a),per=mid(ratios);
  const result='<div class="cn-so"><div><span>Chia hai trung vị</span><strong>'+mid(b)+' ÷ '+mid(a)+' = '+pct(group)+'</strong></div><div><span>Trung vị của ba tỷ số</span><strong>'+[...ratios].sort((x,y)=>x-y).map(x=>x===per?'<u>'+pct(x)+'</u>':pct(x)).join(' · ')+'</strong></div></div>';
  const note=change?'Giữ nguyên ba số ở từng cột và đổi người mang số 60 với người mang số 160 ở lần muộn. Trung vị của ba tỷ số tăng lên 100%.':'Người III còn 160/200 = 80%. Đó là tỷ số ở giữa, mặc dù cả hai số đứng giữa của hai lần đo đều thuộc người II.';
  return svg(234,subtitle+' '+letter.map((u,i)=>'Người '+u+' từ '+a[i]+' đến '+b[i]+', còn '+ratios[i]+'%.').join(' '),pic)+result+
   '<p>'+note+'</p>';
 }
 function follow(n){
  const eA=2*n,eB=8*(4-n),exp=eA+eB,ratio=14/exp;
  const t=(k)=>k.toLocaleString('vi-VN',{maximumFractionDigits:2});
  let fig='';
  for(let i=0;i<4;i++){
   const x=9+141*i,a=i<n,code=a?'A':'B',mark=a?'cn-net-0':'cn-net-1';
   fig+=box(x,7,130,128,a?'cn-a':'cn-b')+one(x+65,31,'Nhóm '+code,'middle',mark,16);
   for(let j=0;j<(a?2:8);j++){
    const dx=a?x+53+j*24:x+29+j%4*24,dy=a?67:54+Math.floor(j/4)*25;
    fig+=ring(dx,dy,+!a)
   }
   fig+=one(x+65,114,(a?'2':'8')+' ca','middle','cn-bold',17)
  }
  fig+=one(286,162,'Mỗi ô là 1.000 người-năm. Mỗi dấu ứng với một ca kỳ vọng.','middle','',16);
  const e='2 × '+n+' + 8 × '+(4-n)+' = '+exp;
  return svg(177,n+' ô nhóm A và '+(4-n)+' ô nhóm B. '+exp+' ca kỳ vọng trong cùng 4.000 người-năm.',fig)+
    '<div class="cn-so"><div><span>Số ca kỳ vọng E</span><strong>'+e+'</strong></div><div><span>Quan sát ÷ kỳ vọng</span><strong>14 ÷ '+exp+(n>=2?' = ':' ≈ ')+t(ratio)+'</strong></div></div>'+
    '<p>'+(n===2?'Hai nhóm có thời gian theo dõi bằng nhau nên trung bình đơn 5 trên 1.000 người-năm cũng cho đúng 20 ca kỳ vọng.':n===3?'Ba phần tư thời gian nằm ở nhóm có mức nền thấp. Trung bình đơn sẽ cho 20 ca, cao hơn mức kỳ vọng đúng 6 ca.':'Dồn ba phần tư thời gian vào nhóm có mức nền cao làm số ca kỳ vọng tăng, dù tổng thời gian và số ca quan sát vẫn giữ nguyên.')+'</p>'
 }
 const target={'4.3':2,'8.4':3};
 function insert(id,html){
  if(!(id in target))return html;
  const fragments=html.split('</p>');
  const index=target[id];
  if(!fragments[index])return html;
  const intro=id==='4.3'?frame(id,'Chia rồi tìm số giữa, hay tìm số giữa rồi chia?',
   '<p>Đọc đường nối từ trái sang phải. Ba tỷ số ở cột cuối được ghi theo số thứ tự của người, không theo thứ tự lớn bé.</p>'+
   '<div class="cn-thu noprint"><label><input type="checkbox" autocomplete="off"> Thử bộ dữ liệu khác có cùng hai trung vị</label></div>'+
   '<div class="cn-ket-qua" aria-live="polite" aria-atomic="true">'+paired(false)+'</div>'+
   '<p class="cn-ghi">Đây là hai bộ hồ sơ giả định. Với hồ sơ thật, cần mã định danh để ghép đúng người giữa hai lần đo.</p>'):
  frame(id,'Cùng 4.000 người-năm, vì sao số ca kỳ vọng thay đổi?',
   '<p>Giữ 14 ca quan sát. Mức nền của A là 2 và của B là 8 ca trên 1.000 người-năm. Thử chuyển một phần thời gian theo dõi từ A sang B.</p>'+
   '<div class="cn-thu noprint"><label>Phần thời gian của A <input type="range" min="1" max="3" step="1" value="3" autocomplete="off" aria-label="Thời gian của nhóm A tính theo nghìn người-năm" aria-valuetext="3.000 trong 4.000 người-năm"><output>3/4</output></label></div>'+
   '<div class="cn-ket-qua" aria-live="polite" aria-atomic="true">'+follow(3)+'</div>'+
   '<p class="cn-ghi">O/E mô tả số quan sát so với một mức tham chiếu. Chỉ số này chưa xác định nguyên nhân của một ca cụ thể.</p>');
  fragments[index]=fragments[index]+'</p>'+intro;
  return fragments.slice(0,index+1).join('</p>')+fragments.slice(index+1).join('</p>')
 }
 function bind(root){
  for(const f of root.querySelectorAll('[data-ch3399-read]')){
   const el=f.querySelector('input'),box=f.querySelector('.cn-ket-qua');
   if(!el||!box)continue;
   let value=el.type==='checkbox'?false:3;
   const update=()=>{
    const v=el.type==='checkbox'?el.checked:Number(el.value);
    if(v===value)return;
    value=v;box.innerHTML=el.type==='checkbox'?paired(v):follow(v);
    if(el.type==='range'){
     f.querySelector('output').textContent=v+'/4';
     el.setAttribute('aria-valuetext',v+'.000 trong 4.000 người-năm')
    }
   };
   el.oninput=el.onchange=update;update()
  }
 }
 return {insert,bind}
})();


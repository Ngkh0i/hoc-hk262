'use strict';
(()=>{
 const {lesson,see,join,range,panel,para,bold,choice,slide,tab,rgba,path,chip,hbar,point,tag,draw,fig,art,p,rect,dot,rule,txt,left,right,tip,trace,ref,fmt,ink,dim,paper,green,wash,blue,fog,rust,tint,gold,wheat,line}=VI_DU_HK262.notebook('CH3469');

 const glossary=(last,l)=>['https://www.genome.gov/genetics-glossary/'+last,'NHGRI · '+(l||last.replaceAll('-',' '))];
 const bookGenome=(last,l)=>['https://www.genome.gov/about-genomics/fact-sheets/'+last,'NHGRI · '+l];
 const gb=['https://genome.ucsc.edu/docs/genomeBrowserGlossary.html','UCSC · Genome Browser Glossary'];
 const band=(x,y,w,h,c)=>rect(x,y,w,h,c,h/2);
 const bracket=(x,y,u,c=dim)=>trace('M'+x+' '+(y-6)+'v6H'+u+'v-6',c,1.7);
 const array=(list,x,y,w,h,paint)=>join(list,(v,i)=>paint(v,i,x+w*i,y));
 const g=(x,y,children)=>'<g transform="translate('+x+' '+y+')">'+children+'</g>';
 const anim=s=>'<g class="nb-anim">'+s+'</g>';
 const stateP=(base,stroke=green)=>dot(0,0,7,paper,stroke,2.4)+dot(0,0,2.4,stroke);
 const getF=(x,d=1)=>Number(x).toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d});
 const e='https://www.genome.gov/';
 const boxrow=(y,title,values,colors,labels,units)=>left(14,y,title,ink,19,640)+right(446,y,units||'',dim,18)+join(values,(v,i)=>{
   const a=values.slice(0,i).reduce((u,n)=>u+n,0),x=14+432*a,w=432*v;
   return rect(x,y+10,w,28,colors[i],0)+(labels?.[i]?txt(x+w/2,y+62,labels[i],colors[i],18):'')
 });
 const quote=(s)=>'<i>'+s+'</i>';

lesson('1.1','Cùng 56 bản A, có mấy cá thể mang A?',
 'Trong sổ của một vườn cây có 80 cây lưỡng bội. Mỗi cây có hai bản ở locus đang xét và chỉ có hai alen A, a. Tần số A bằng 35%. Đếm trên hai nhiễm sắc thể tương đồng, ta được 0,35 × 160 = <strong>56 bản A</strong>. Bây giờ thử xếp chúng thành từng cặp.',
 [glossary('Allele'),glossary('Locus')],choice('Số cây AA đã biết',['12 cây','Không có cây AA','28 cây']),
 i=>{
  const aa=[12,0,28][i],het=56-2*aa,z=80-aa-het;
  const pair=(x,y,a,b)=>rect(x-17,y-9,34,18,wash,7)+rule(x-7,y,x+7,y,green,2.4)+dot(x-7,y,5.3,a?green:paper,green,1.8)+dot(x+7,y,5.3,b?green:paper,green,1.8);
  const chart=left(17,25,'●  A',green,19)+left(95,25,'○  a',green,19)+right(443,25,'Một cặp là một cây',ink,18)+
   anim(range(80,k=>pair(34+k%10*43.5,51+Math.floor(k/10)*24,k<aa+het,k<aa)))+
   rule(16,243,443,243,dim,1.1)+chip(17,259,121,39,'AA · '+aa)+chip(155,259,140,39,'Aa · '+het,blue,fog)+chip(312,259,130,39,'aa · '+z,rust,tint);
  return [panel(316,chart,aa+' cây AA, '+het+' cây Aa và '+z+' cây aa. Mỗi hàng có 10 cây.'),
   aa+' cây AA giữ '+(2*aa)+' bản A. Mỗi cây Aa chỉ giữ một bản A. Vậy số cây Aa bằng 56 − '+(2*aa)+' = <strong>'+het+'</strong>. Có '+(aa+het)+' cây mang ít nhất một A và '+z+' cây aa.',
   'Mỗi khi thay hai cặp Aa bằng một cặp AA và một cặp aa, tổng số A giữ nguyên nhưng số cây mang A giảm một. Đây là phép đếm trực tiếp, chưa cần giả thiết quần thể ở trạng thái cân bằng.']
 },'Chỉ còn thông tin 80 cây và 56 bản A, không còn số cây của từng kiểu gene. Có thể có ít nhất và nhiều nhất bao nhiêu cây mang A?',
 'Ít nhất 28 cây khi ghép tối đa hai A vào mỗi cây. Nhiều nhất 56 cây khi mỗi cây mang đúng một A. Với 56 bản A, báo cáo 29 cây AA là bất khả thi vì cần tới 58 bản.',
 'Dùng bốn vòng tròn, hai vòng tô màu. Thử hai cách ghép cặp và đếm số cặp có màu.');
 
lesson('1.2','Ba cách đọc cùng một bảng ghi RNA',
 'Một gene có bốn khối exon được đánh số theo chiều của bản tin. Bảng theo dõi ba kiểu đường nối có thể có. Hãy giữ nguyên địa chỉ DNA và chỉ đổi số lần mỗi kiểu xuất hiện. Một hàng biểu diễn một kiểu nối, không nhất thiết chỉ một phân tử.',
 [glossary('Alternative-Splicing'),bookGenome('Transcriptome-Fact-Sheet','Transcriptome')],choice('Hồ sơ RNA',['Lần ghi I','Lần ghi II','Lần ghi III']),
 i=>{
  const counts=[[6,3,1],[3,6,1],[8,2,0]][i],n=counts.filter(Boolean).length;
  const sx=j=>80+71*(j-1);
  const row=(y,j,a,count,bg,c)=>left(12,y+6,j,ink,17)+
    join(a,(k,l)=>l?rule(sx(a[l-1])+23,y,sx(k)-23,y,c,2.1):'')+
    join(a,k=>chip(sx(k)-23,y-17,46,34,k,c,bg,18))+
    (count==null?'':right(444,y+6,count+' lượt',c,17,650));
  const chart=row(29,'DNA',[1,2,3,4],null,fog,blue)+rule(12,63,445,63,dim,1.3,'5 5')+
    join([[1,2,3,4],[1,3,4],[1,2,4]],(a,k)=>row(99+48*k,'R'+(k+1),a,counts[k],counts[k]?wash:paper,counts[k]?green:dim))+
    txt(230,246,'1 locus · '+n+' kiểu đã thấy · 10 lượt',rust,20,650);
  return [panel(261,chart,'R1 có đủ bốn exon, R2 vắng exon 2, R3 vắng exon 3. Số lượt tương ứng '+counts.join(', ')+'.','Bốn cột thẳng hàng để so nguồn gốc exon. Khoảng trống giữa hai ô RNA không biểu diễn một intron còn lại.'),
    'Có '+n+' kiểu ghi nhận được trong 10 lượt. R2 chiếm '+counts[1]+'/10 = '+counts[1]*10+'%. '+(i===2?'Không gặp R3 trong mười lượt vẫn chưa loại trừ việc nó có mặt với lượng thấp.':'Đổi tần số R1 và R2 làm thay đổi tỷ trọng từng dạng, số kiểu vẫn là ba.'),
    'Sổ này chỉ theo dõi RNA từ một gene. Chỉ từ sơ đồ nối, ta chưa xác định có bao nhiêu dạng protein. Còn phải biết phần thay đổi có thuộc vùng mã hóa hay không, như ở '+see('3.4','mục 3.4')+'.']
 },'Một lượt mới ngoài mười lượt trên chỉ cho biết có exon 2. Xác định được dạng RNA chưa?',
 'Chưa. Cả R1 và R3 đều giữ exon 2. Cần biết thêm exon 3 có cùng nằm trên bản ghi ấy hay không. Chỉ nhìn tổng của từng cột sẽ bỏ qua quan hệ cùng xuất hiện.',
 'Đặt bốn cột exon cạnh nhau. Vẽ mỗi đường nối một lần rồi ghi số lượt cạnh đường. Đổi số lượt mà giữ nguyên cấu trúc.');
 
lesson('1.3','Một phân tử được một phiếu hay mỗi kb được một phiếu?',
 'Một bản thống kê chỉ có năm phân tử DNA sợi đôi. Bốn phân tử dài 2 kb và một phân tử dài 8 kb. Coi khối lượng trên mỗi kb bằng nhau. Nếu nhìn số dòng trong sổ, nhóm ngắn áp đảo. Hãy thử giữ nguyên các dòng và đổi cách đếm.',
 ['Công nghệ gen, chương 1 · Lượng và độ nguyên vẹn',glossary('Kilobase-kb','Kilobase')],choice('Mỗi ô vuông ứng với',['Một phân tử','Một kb chiều dài']),
 i=>{
  const q=i?8:1,small=i?8:4,sum=small+q;
  let chart='';
  for(let k=0;k<5;k++){
   const y=32+k*39,n=k===4?8:2,c=k===4?blue:green;
   chart+=left(14,y+6,'D'+(k+1),ink,18)+band(56,y-5,n*18,10,c)+left(210,y+6,n+' kb',c,18)+range(i?n:1,j=>rect(269+22*j,y-8,17,17,c,2))
  }
  chart+=rule(13,209,446,209,dim,1.3)+txt(230,240,'Phần của D5 = '+q+'/'+sum+' = '+100*q/sum+'%',blue,20,650);
  return [panel(256,chart,'Bốn đoạn 2 kb và một đoạn 8 kb. Phần của D5 theo cách đếm hiện tại bằng '+q+'/'+sum+'.'),
    i?'Bốn đoạn ngắn góp 4 × 2 = 8 kb, bằng đúng một đoạn dài. Theo khối lượng giả định, hai nhóm ngang nhau.':'Chọn đều một trong năm dòng thì xác suất chọn D5 là 1/5. Các dòng mô tả những lượng vật chất rất khác nhau.',
    'Gộp lại, con số 16 kb chỉ trả lời được câu hỏi về tổng chiều dài. Muốn đánh giá tính đại diện phải xác định các phân tử đến từ đâu. Năm bản của cùng một vùng và năm vùng khác nhau có thể có cùng tổng.']
 },'Nếu tách riêng D5 trên bản vẽ thành hai đoạn 4 kb, tỷ phần nào đổi?',
 'Hai đoạn mới chiếm 2/6 số phân tử. Chúng vẫn góp 8/16 tổng số kb nếu không mất đoạn nào. Số mảnh đã thay đổi dù lượng vật chất trong hình được bảo toàn.',
 'Dùng giấy ô vuông. Vẽ bốn đoạn dài hai ô và một đoạn dài tám ô, sau đó đánh dấu đầu bên trái của mỗi đoạn bằng một chấm. So phần của D5 trong hai cách đếm.');
 
lesson('1.4','Có khôi phục được hai số hấp thụ đã mất?',
 'Bản in mờ để lại tỷ số A₂₆₀/A₂₈₀ = 1,5. Trên hình, cứ ba phần cho số ở 260 nm thì có hai phần cho số ở 280 nm. Để đổi một phần thành một con số thật, cần biết thêm một độ lớn.',
 [['https://goldbook.iupac.org/terms/view/B00626','IUPAC · Beer–Lambert'],'Ví dụ tỷ số và hiệu trên phiếu quang học giả định'],choice('Phần còn đọc được',['Hiệu bằng 0,15','Hiệu bằng 0,05','Mất cả hiệu']),
 i=>{
  const scale=[0.15,0.05][i],u=scale?scale*600:90;
  const linebar=(y,n,label,c,bg)=>left(12,y+25,label,ink,18)+range(n,k=>rect(91+k*u,y,u-2,34,c,2))+right(448,y+25,scale?getF(n*scale,2):n+'x',c,20);
  const chart=txt(225,26,i===2?'Ba phần so với hai phần':'Độ hấp thụ của hai số đọc',ink,19)+linebar(45,3,'260 nm',green,wash)+linebar(98,2,'280 nm',blue,fog)+
    rule(91+2*u,82,91+2*u,153,dim,1.7,'4 4')+rule(91+3*u-2,82,91+3*u-2,153,dim,1.7,'4 4')+
    bracket(91+2*u,158,91+3*u-2,rust)+txt(230,189,scale?'Một phần = '+getF(scale,2):'Một phần = x chưa biết',rust,20);
  return [panel(206,chart,'Số đo ở 260 nm bằng ba phần, ở 280 nm bằng hai phần. Hiệu bằng một phần.'+(scale?' Hiệu là '+getF(scale,2)+'.':' Mất số đo hiệu.')),
   scale?'Chênh lệch đúng một phần nên A₂₆₀ = 3 × '+getF(scale,2)+' = <strong>'+getF(3*scale,2)+'</strong> và A₂₈₀ = '+getF(2*scale,2)+'. Thử chia lại hai số này, ta thu được 1,5.':'Các cặp (0,45 và 0,30) và (0,15 và 0,10) đều khớp. Khi mất hiệu, hình chỉ còn biểu diễn tỷ lệ. Mọi cặp 3x và 2x với x dương đều thỏa.',
   'Hai cột là hai điểm riêng trên phổ. Tỷ số không cho đường cong giữa hai bước sóng và cũng chưa nhận diện được chất hấp thụ.']
 },'Nếu tỷ số bằng 1 và hiệu bằng 0 thì hai dữ kiện có đủ không?',
 'Hai dữ kiện cùng nói rằng hai số bằng nhau. Chẳng hạn 0,2 và 0,2 hoặc 0,6 và 0,6 đều khớp. Số điều kiện độc lập quan trọng hơn số dòng còn nguyên trong báo cáo.',
 'Vẽ hai thanh tương ứng ba phần và hai phần. Ngoặc lấy đúng một phần chênh lệch rồi ghi giá trị hiệu đã biết vào đó.');


lesson('2.1','Chín mươi phần trăm của những vị trí nào?',
 'Hai hàng ký tự đã được đặt thẳng cột trên một đoạn dài 120 vị trí, không có khoảng chèn. Báo cáo chỉ so được một phần. Các dấu hỏi là nơi thiếu thông tin ở ít nhất một hàng. Có thêm nhiều bản sao cũng chưa điền được một chữ nào vào bảng này nếu bảng chỉ cho số bản.',
 [glossary('DNA-Sequencing')],choice('Số cột có thể đối chiếu',['100 cột','80 cột','120 cột']),
 i=>{
  const n=[100,80,120][i],a=.9*n,b=n-a,u=120-n;
  const pins=range(120,k=>{
    const x=23+k%20*21.65,y=69+Math.floor(k/20)*23;
    const v=k>=n?2:k%10===7?1:0;
    return v===2?txt(x,y+6,'?',dim,16):v===1?rule(x-5,y-5,x+5,y+5,rust,3)+rule(x+5,y-5,x-5,y+5,rust,3):dot(x,y,5.9,green)
  });
  const dr=left(17,29,'●  Trùng '+a,green)+txt(227,29,'×  Khác '+b,rust)+right(445,29,'?  Thiếu '+u,dim)+
    rect(7,49,446,155,paper,6,line)+anim(pins)+chip(13,222,172,40,a+' / '+n+' = 90%')+
    right(447,248,'Đọc được '+n+' / 120 cột',blue,18);
  return [panel(281,dr,a+' vị trí trùng, '+b+' khác, '+u+' chưa biết trên 120 vị trí.','Mỗi dấu là một cột so sánh. Đọc từ trái qua phải, mỗi hàng có 20 cột.'),
   'Trong phần đối chiếu được có '+a+' cột trùng và '+b+' cột khác. Vậy <strong>'+a+' / '+n+' = 90%</strong>. '+(u?'Trên cả 120 vị trí, nếu mọi cột còn thiếu đều khác thì có '+a+' cột trùng. Nếu tất cả đều trùng thì có '+(a+u)+' cột trùng. Tỉ lệ toàn đoạn nằm trong khoảng '+fmt(100*a/120,1)+'–'+fmt(100*(a+u)/120,1)+'%.':'Không còn cột khuyết. Với cùng phép đếm, ta có thể dùng 90% cho cả đoạn này.'),
   'Số bản, chiều dài và phần trăm trùng nhau là ba thông tin riêng. Ngay cả khi biết số cột trùng, ta vẫn chưa biết từng chữ nằm trong mỗi dãy.']
 },'Trong một bản ghi khác, chỉ đọc được 80 trong 120 cột và cả 80 cột đều trùng. Có được báo hai vùng giống hệt nhau?',
 'Chưa. Nếu 40 cột còn lại chưa xác định thì tỉ lệ trùng toàn vùng có thể từ 80/120 đến 120/120. Nên ghi “80/80 cột có dữ liệu trùng nhau, còn 40 cột chưa có dữ liệu”.',
 'Quay về trường hợp đọc được 100 cột. Vẽ một hàng 12 ô, mỗi ô thay cho 10 cột cùng trạng thái. Tô chín ô trùng, gạch một ô khác, chừa hai dấu hỏi. Tính hai cận trước khi xem lời giải.');
 
lesson('2.2','Tỉ lệ giảm một nửa, lượng X đi về đâu?',
 'Bảng đã quy hai mô về cùng một đơn vị so sánh. X chiếm 4% tổng lượng RNA ở A và 2% ở B. Muốn biết nơi nào có nhiều X hơn, hãy hình dung hai miếng giấy cắt từ hai cuộn dài khác nhau. Đổi độ dài cuộn B và nhìn phần tô đậm.',
 [['https://www.cancer.gov/publications/dictionaries/cancer-terms/def/rt-pcr','NCI · RT-PCR'],'CH3469 · buổi 2–3'],slide('Tổng RNA ở B, đơn vị quy ước',50,400,300,50),
 v=>{
  const x=v*.02,cmp=x>4?'nhiều hơn':x<4?'ít hơn':'bằng';
  const row=(y,name,n,z,c,bg)=>left(22,y,name+' · tổng '+n,ink,19,650)+right(433,y,'X = '+z,c,19,670)+
   rect(25,y+13,n,26,bg,2,c,1)+rect(25,y+13,z,26,c,0)+tip(25+z/2,y+60,25+z/2,y+43,c,1.7,6)+left(46,y+61,(name==='A'?'4':'2')+'% của '+n,c,17);
  const dr=row(29,'A',100,4,blue,fog)+anim(row(120,'B',v,x,green,wash))+
   rule(25,211,425,211,dim,1.5)+range(5,k=>rule(25+100*k,207,25+100*k,216,dim,1.5)+txt(25+k*100,237,k*100,dim,16))+
   chip(66,255,328,39,'Lượng X ở B / A = '+fmt(x/4));
  return [panel(310,dr,'A có 4 đơn vị X trong tổng 100. B có '+x+' đơn vị X trong tổng '+v+'.','Hai thanh dùng chung thước. Mũi tên chỉ phần X ở đầu thanh.'),
   'A có 0,04 × 100 = 4. B có 0,02 × '+v+' = <strong>'+x+'</strong>. Vậy lượng X ở B '+cmp+' lượng X ở A. Khi chia hai tích, ta thấy ngay B/A = (2% / 4%) × ('+v+' / 100) = '+fmt(x/4)+'.',
   'Tên RT-qPCR cho biết có bước phiên mã ngược (RT) và có theo dõi tín hiệu định lượng theo thời gian thực (qPCR). Tên đó chưa nói kết quả đang chia cho tổng RNA, một RNA tham chiếu R hay số tế bào. Muốn dùng công thức trên, phải đọc đơn vị ở đầu cột.']
 },'Nếu X/R tăng gấp đôi còn R giảm một nửa, lượng X thay đổi thế nào?',
 'Trên cùng cơ sở đo, X = (X/R) × R. Hệ số thay đổi là 2 × ½ = 1. X giữ nguyên. Một con số về protein đi kèm không làm thay đổi phép tính cho RNA.',
 'Đánh hai dấu ở mức tổng 100 và 200. Khoanh hai phần X bằng nhau rồi viết mẫu số dưới mỗi dấu.');
 
lesson('2.3','Ba đường ghi và một vạch ngang',
 'Đây là ba vùng trong cùng một ảnh kết quả giả lập. A và B đều có một vệt ở dòng trên. C có thêm vệt thấp hơn. Mỗi vị trí sáng có thể là tổng tín hiệu của nhiều thành phần. Hãy đổi cách giải thích cho B rồi quan sát xem ảnh có đổi không.',
 [glossary('Electrophoresis')],choice('Giả thuyết cho B',['Chỉ một loại X','Hai loại X và Y trùng chỗ','Chỉ một loại Y']),
 i=>{
  const glow=(x,y,w,z=1)=>rgba(range(5,j=>rgba(rect(x-w/2-1.6*j,y-3-j*2,w+j*3.2,6+4*j,'#a3d4ff',4),[1,.5,.25,.12,.06][j]))+rect(x-w/2,y-1.5,w,3,'#f2fcff',2),z);
  const dr=rect(12,10,436,222,'#13273e',12)+range(3,k=>{
   const x=92+k*139;
   return rect(x-45,50,90,160,'#1b344f',7)+txt(x,38,'ABC'[k],'#d5f4ff',22,660)
  })+glow(92,103,55,.7)+glow(231,103,60,1)+glow(370,103,60,.7)+glow(370,174,56,.95)+
   rule(17,103,442,103,'#f6cd6c',1.8,'4 6')+rule(17,174,442,174,'#dfedff',1.3,'3 8')+
   left(15,266,'B có thể là',dim,18)+anim(chip(148,242,302,38,['100 phần X','55 phần X + 45 phần Y','100 phần Y'][i],blue,fog,18));
  return [panel(295,dr,'Ba vùng đều có vệt trên. C có thêm một vệt dưới. Ba cách giải thích cho B cho cùng một ảnh.','Vạch đứt là đường kẻ của người đọc. Số phần chỉ đóng góp tín hiệu giả định, không phải khối lượng.'),
   ['Nếu chỉ có X, nó đóng góp trọn tín hiệu tại B. Điều đó phù hợp với ảnh. Phù hợp mới là một điều kiện cần.','Trong mô hình cộng tuyến tính, X góp 55 và Y góp 45 đơn vị vào cùng vị trí. Tổng 100 vẫn cho đúng vệt cũ. Không thể nhìn thấy đường ranh X và Y trong một giá trị tổng.','Nếu Y cũng cho tín hiệu ở đúng vị trí này, một mình Y giải thích được ảnh. Đây là phản ví dụ cho khẳng định “B chắc chắn có X”.'][i],
   'Với cùng thước ảnh, có thể nói các vệt trên có vị trí tương đương trong giới hạn nhìn thấy. Vị trí chịu ảnh hưởng của đặc tính phân tử. Một vệt chung chưa cho biết có bao nhiêu loại, thành phần nào hay trật tự ký tự ra sao.']
 },'X và Y là hai ứng viên duy nhất, chưa biết ứng viên nào có mặt. B có một vệt. Có chắc B chỉ chứa một loại?',
 'Chưa. Biết danh sách ứng viên vẫn để ngỏ trường hợp hai loại cùng đóng góp ở một vị trí. Chỉ khi có bằng chứng độc lập phân biệt được hai ứng viên mới loại được khả năng đó.',
 'Kẻ trước một đường ngang qua cả ba cột. Dưới cột B, viết hai tổng khác nhau cùng bằng 100 và nối về một vệt duy nhất.');
 
lesson('2.4','Một kết quả ghi bằng dấu nhỏ hơn',
 'Sổ cho bốn giá trị không âm trên cùng thang. Ba giá trị đầu là 8, 12 và 16. Ô cuối được lưu dưới dạng khoảng. Trong bài toán này, người lập sổ xác nhận khoảng là ràng buộc của giá trị ghi nhận. Mốc 2 và 5 chỉ dùng cho ví dụ.',
 [['https://goldbook.iupac.org/terms/view/L03540','IUPAC · Giới hạn phát hiện'],['https://goldbook.iupac.org/terms/view/08022','IUPAC · Giới hạn định lượng']],
 choice('Dòng cuối trong sổ',['Từ 2 đến dưới 5','Từ 0 đến dưới 2','Từ 0 đến dưới 5','Đã có số đo 6']),
 i=>{
  const [lo,hi]=[[2,5],[0,2],[0,5],[6,6]][i],m=(36+lo)/4,M=(36+hi)/4;
  const axis=(y,x,n,start,step,c)=>rule(35,y,427,y,dim,1.6)+range(n,j=>rule(x(j),y-4,x(j),y+5,dim,1.5)+txt(x(j),y+28,fmt(start+step*j),dim,17));
  const span=(y,x,z,c)=>rule(x,y,z,y,c,5)+dot(x,y,6,c)+(x===z?'':point(z,y,6,c));
  const lab=(x,n)=>n===x?fmt(n):'['+fmt(x)+' ; '+fmt(n)+')';
  const dr=left(18,28,'Ô cuối',ink,19,640)+right(443,28,lab(lo,hi),blue)+axis(82,j=>43+60*j,7,0,1)+
   anim(span(82,43+60*lo,43+60*hi,blue))+left(18,158,'Trung bình',ink,19,640)+right(443,158,lab(m,M),green)+
   axis(209,j=>43+60*j,7,9,.25)+anim(span(209,43+60*lo,43+60*hi,green))+
   dot(26,271,5,green)+left(40,277,'Có lấy đầu mút',ink,17)+point(244,271,5,green)+left(258,277,'Loại đầu mút',ink,17);
  return [panel(299,dr,'Giá trị cuối '+lab(lo,hi)+'. Trung bình '+lab(m,M)+'.','Hai trục dùng bước chia khác nhau. Mỗi đơn vị thêm vào tổng làm trung bình của bốn giá trị tăng 0,25.'),
   'Tổng ba giá trị đầu là 36. Gọi ô cuối là x. Trung bình là (36 + x) / 4. '+(i===3?'Biết x = 6 thì trung bình bằng 42 / 4 = <strong>10,5</strong>.':'Thế hai cận vào cùng công thức, giữ nguyên đầu mút bị loại. Ta được <strong>'+fmt(m)+' ≤ trung bình &lt; '+fmt(M)+'</strong>. '+(lo?'Gán x = 0 còn trái với cận dưới đã biết.':'Gán x = 0 chỉ lấy một trong nhiều khả năng.')),
   'Giới hạn phát hiện gắn với khả năng phân biệt tín hiệu trong điều kiện xác định. Giới hạn định lượng gắn với yêu cầu chất lượng của một con số. Trong báo cáo thật, nhãn “không phát hiện” tự nó không đảm bảo một cận cứng cho lượng thật. Ở đây cận được cho riêng trong đề.']
 },'Giữ ô cuối từ 2 đến dưới 5. Trung bình đúng bằng 10,25 có thể xảy ra không?',
 'Không. Suy ngược x = 4 × 10,25 − 36 = 5, trong khi đầu mút 5 bị loại. Trung bình có thể gần 10,25 tùy ý ở mô hình số thực.',
 'Đặt chấm đặc và vòng rỗng lên trục của x. Chiếu cả hai đầu qua công thức trung bình rồi đọc lại bất đẳng thức.');

lesson('3.1','Hai danh sách cùng nguồn, có bao nhiêu tên riêng biệt?',
 'Hai hồ sơ tế bào cùng dòng được ghi ở hai thời điểm. Hồ sơ A có 100 loại protein, B có 120 loại. Mỗi tên được tính một lần trong từng hồ sơ. Tô phần chung trước, rồi mới đếm những tên nằm riêng ở mỗi bên.',
 [bookGenome('Cloning-Fact-Sheet','Cloning Fact Sheet'),glossary('Phenotype')],choice('Số tên chung',['80 tên','100 tên','60 tên']),
 i=>{
  const u=[80,100,60][i],n=220-u;
  const dr=dot(166,130,111,wash,green,2.4)+dot(294,130,111,fog,blue,2.4)+
   trace('M230 39.3 A111 111 0 0 1 230 220.7 A111 111 0 0 1 230 39.3Z',rust,1.8,'',tint)+
   txt(119,114,'Chỉ A',green,18)+txt(230,114,'Chung',rust,18)+txt(341,114,'Chỉ B',blue,18)+
   anim(txt(119,155,100-u,green,29)+txt(230,155,u,rust,29)+txt(341,155,120-u,blue,29))+
   chip(62,259,336,42,'Cả hai danh sách · '+n+' loại');
  return [panel(319,dr,'Chỉ A có '+(100-u)+' loại, chung '+u+' loại, chỉ B có '+(120-u)+' loại.','Diện tích chỉ để chia nhóm. Đọc số trong từng miền để tính.'),
   'Có '+(100-u)+' tên riêng của A và '+(120-u)+' tên riêng của B. Số tên khác nhau là <strong>100 + 120 − '+u+' = '+n+'</strong>. Phép cộng ban đầu tính mỗi tên chung hai lần. Nếu trừ hai lần, ta chỉ còn '+(220-2*u)+' tên có mặt đúng ở một danh sách.',
   'Nguồn gốc chung chưa bảo đảm hai thời điểm cho một danh mục protein như nhau. Một tên chỉ xuất hiện ở A cũng chưa chứng minh B thiếu gene tương ứng. Để phân biệt phần sinh học và phần ghi nhận, cần biết thêm bối cảnh của hai hồ sơ.']
 },'Nếu 80 tên trùng nhau thì câu “hai hồ sơ giống nhau 80%” thiếu gì?',
 'Thiếu mẫu số. Có 80/100 = 80% số tên của A cũng có ở B. Đổi chiều chỉ còn 80/120 ≈ 66,7%. Nếu mẫu số là hợp của hai danh sách thì kết quả là 80/140 ≈ 57,1%.',
 'Vẽ hai vòng giao nhau và điền phần giữa. Kiểm ngược bằng cách cộng hai miền bên trong mỗi vòng.');

lesson('3.2','Một chuỗi protein có thể mang mấy vai trò?',
 'Bản chú giải gán cho protein E hai miền. Miền I liên quan đến nhận biết một đối tác, miền II liên quan đến xúc tác. Một đường liên tục đi qua cả hai. Hồ sơ tiếp theo ghi riêng hai loại bằng chứng. Thử che bớt một cột và đọc lại kết luận.',
 [['https://www.ebi.ac.uk/training/online/courses/interpro-functional-and-structural-analysis/what-is-an-interpro-entry/interpro-entry-types/','EMBL-EBI · InterPro, miền và vị trí chức năng']],choice('Thông tin đọc được',['Có hai loại bằng chứng','Chỉ có bằng chứng nhận biết','Chỉ có chú giải cấu trúc']),
 i=>{
  const dr=trace('M42 87 C31 44 84 18 126 40 S197 24 202 78 S185 153 126 135 S53 144 42 87Z',green,2.1,'',wash)+
   trace('M258 70 C262 35 315 25 337 44 L360 64 L383 46 C427 39 441 100 408 126 S320 126 298 137 Q251 142 258 70Z',blue,2.1,'',fog)+
   trace('M17 102 C46 105 64 56 95 60 S133 128 173 106 S124 57 100 88 S105 131 164 117 C204 107 206 83 241 95 S287 113 307 79 S357 91 326 111 S279 85 319 64 Q353 106 382 77 T398 110 Q416 92 442 106',ink,3.2)+
   dot(17,102,5.5,ink)+dot(442,106,5.5,ink)+txt(119,180,'I · Nhận biết',green)+txt(343,180,'II · Xúc tác',blue)+
   anim(chip(14,199,207,39,i<2?'Đã ghi nhận':'Chưa có dữ liệu',i<2?green:dim,i<2?wash:paper,18)+chip(239,199,207,39,!i?'Đã ghi nhận':'Chưa có dữ liệu',!i?blue:dim,!i?fog:paper,18));
  return [panel(258,dr,'Minh họa một chuỗi liên tục qua hai miền chức năng. '+['Cả hai đã có bằng chứng.','Chỉ miền I có bằng chứng.','Chưa có số liệu chức năng.'][i],'Hai màu viền là hai miền trên cùng chuỗi. Đây là hình khái niệm, không biểu diễn cấu trúc thật.'),
   ['Hai vai trò có bằng chứng riêng trong tình huống đã cho. Vẫn chỉ có một chuỗi. Cũng chưa có dữ liệu nói hai vai trò luôn xuất hiện cùng lúc.','Hồ sơ cho phép nói đã ghi nhận sự nhận biết. Ô trống ở cột xúc tác là <strong>chưa biết</strong>. Không thể đổi nó thành “mất xúc tác”.','Từ chú giải có thể nêu hai chức năng được gán cho E. Cả hai ô thực nghiệm còn trống, nên không thể báo mức hoạt tính ở một thời điểm.'][i],
   'Miền là một đơn vị cấu trúc hoặc chức năng trong protein. Một chức năng có thể liên quan đến nhiều miền. Muốn phân loại một hoạt tính enzyme, hãy lần theo <strong>loại biến đổi</strong> được mô tả. Chỉ đếm miền hay đếm phân tử E sẽ không cho biết mức biến đổi đã xảy ra.']
 },'Nếu hai hồ sơ đều cho cùng lượng E, hoạt tính có bắt buộc bằng nhau?',
 'Không. Lượng E và mức hoạt tính là hai đại lượng khác nhau. Muốn so hoạt tính phải có thông tin về chính đại lượng ấy trên cùng cơ sở so sánh.',
 'Vẽ một nét liền qua hai miền. Đặt dưới mỗi miền một ô cho kết quả quan sát. Để trống một ô và viết giới hạn kết luận.');

lesson('3.3','Chữ nào chỉ tên hệ, chữ nào chỉ mẫu được nói đến?',
 'Trên phiếu tra cứu có hai trường riêng. Trường thứ nhất dành cho lớp đối tượng. Trường thứ hai dành cho loài mà đoạn DNA được chú giải thuộc về. Hai phiếu hoàn toàn có thể giống nhau ở một trường và khác nhau ở trường kia.',
 [glossary('Bacterial-Artificial-Chromosome-BAC','BAC'),glossary('Yeast-Artificial-Chromosome-YAC','YAC'),glossary('Plasmid')],
 choice('Nội dung phiếu',['BAC, chưa ghi loài','YAC, đã ghi loài thực vật','Chỉ có biểu tượng vòng']),
 i=>{
  const dr=rect(15,13,430,220,paper,11,dim,1.3)+range(4,k=>dot(30,44+k*52,4.5,line))+
   left(55,47,'Trường 1 · Tên trên phiếu',dim,17)+
   (i===2?dot(78,86,17,wash,green,3)+left(113,92,'Chưa xác định',green,19):left(55,92,i?'YAC':'BAC',green,27,670)+left(131,91,i?'Yeast artificial chromosome':'Bacterial artificial chromosome',green,17))+
   rule(47,121,422,121,dim,1,'3 5')+left(55,154,'Trường 2 · Nguồn đoạn DNA',dim,17)+left(55,202,i===1?'Một loài thực vật':'Chưa có thông tin',blue,22);
  return [panel(248,anim(dr),['BAC, chưa có thông tin loài.','YAC, đoạn được ghi chú thuộc một loài thực vật.','Hình vòng không kèm hai trường chú giải.'][i]),
   ['BAC viết đầy đủ là <i>bacterial artificial chromosome</i>, thường dịch là nhiễm sắc thể nhân tạo vi khuẩn. Từ “bacterial” thuộc tên lớp. Chưa thể điền tên loài vào trường 2.','YAC là <i>yeast artificial chromosome</i>, nhiễm sắc thể nhân tạo nấm men. Thông tin về thực vật nằm ở trường khác. Hai dòng trên phiếu không mâu thuẫn.','Không có tên lớp, ta chỉ có thể mô tả nét vẽ hình vòng. Plasmid là một trong nhiều cách hiểu. Từ hình này không xác định được cả hai trường.'][i],
   'Trong BAC và YAC, chữ A chỉ <i>artificial</i>, chữ C chỉ <i>chromosome</i>. Chữ C không đại diện cho một tế bào hoặc toàn bộ protein của một loài. Đọc đúng cụm từ sẽ tránh kéo một thông tin từ trường này sang trường khác.']
 },'Nếu hai phiếu cùng ghi BAC, có bắt buộc chúng nói về cùng đoạn DNA?',
 'Không. Hai phiếu mới trùng tên lớp. Ngay cả khi cùng loài, vẫn cần mã vùng hoặc thông tin nhận diện đoạn để kết luận về tính đồng nhất.',
 'Chia phiếu thành hai hàng. Đổi BAC thành YAC, giữ nguyên thông tin của hàng thứ hai rồi diễn giải lại từng hàng.');

lesson('3.4','Một bản tin dài thêm, chuỗi amino acid có dài thêm?',
 ['Trong một hình RNA đã nối, <strong>exon</strong> là phần được giữ lại. Bây giờ đặt một câu hỏi khác. Trên bản tin này, đoạn nào quy định chuỗi amino acid? Phần không dịch mã ở hai đầu gọi là <strong>UTR</strong> (untranslated region). Phần mã hóa được chú giải là <strong>CDS</strong> (coding sequence). Một exon có thể chứa cả UTR lẫn một phần CDS.',
 'Xét bản tin trưởng thành chỉ có một vùng mã hóa theo mã di truyền chuẩn. Ở đây CDS dài 60 nucleotide, <strong>đã tính cả một bộ ba kết thúc ở cuối</strong>. Không tính mũ đầu 5′ và đuôi poly(A). Giữ cố định 3′ UTR dài 12 nucleotide rồi thay chiều dài đầu còn lại.'],
 [gb,glossary('Exon'),glossary('Stop-Codon'),glossary('copy-DNA-cDNA','cDNA')],choice('Chiều dài 5′ UTR',['15 nucleotide','30 nucleotide','24 nucleotide']),
 i=>{
  const u=[15,30,24][i],m=72+u,l=143-u*4,mid=143+27*4,end=431;
  const dr=txt((l+mid)/2,29,'Exon 1',blue,18)+txt((mid+end)/2,29,'Exon 2',blue,18)+
   rect(l,40,mid-l-1,16,fog,3,blue)+rect(mid+1,40,end-mid-1,16,fog,3,blue)+
   rule(mid,57,mid,116,blue,1.6,'4 4')+rule(l,94,end,94,ink,2.1)+
   rect(l,83,143-l,22,wash,0,green)+rect(143,72,228,44,blue,1)+rect(371,72,12,44,rust,1)+rect(383,83,48,22,wash,0,green)+
   rect(l-3,79,149-l,30,'none',2,green,1.6,'stroke-dasharray="4 4"')+
   range(19,k=>rule(155+12*k,110,155+12*k,116,paper,1.6))+
   bracket(l,131,143,green)+bracket(143,131,383,blue)+bracket(383,131,end,green)+
   txt((l+143)/2,156,'5′ UTR',green,17)+txt(263,156,'CDS · 60',blue)+txt(407,156,'3′ UTR',green,17)+
   txt((l+143)/2,182,u,green,19)+txt(407,182,12,green,19)+
   trace('M377 117V196H293',rust,1.7,'3 5')+right(285,203,'Bộ ba kết thúc',rust,17)+
   rule(15,226,445,226,line,1.4)+left(20,258,'Toàn bản tin',dim,18)+right(440,258,u+' + 60 + 12 = '+m+' nt',green,18,640)+
   left(20,292,'Được dịch thành',dim,18)+right(440,292,'19 gốc amino acid',blue,18,640);
  return [panel(312,anim(dr),'Hai exon gộp thành bản tin '+m+' nucleotide. Đầu 5′ không dịch mã dài '+u+'. CDS dài 60 có một bộ ba kết thúc. Đầu 3′ không dịch mã dài 12.','Hai hàng là hai cách chú giải cùng một bản tin. Nét đứt bao phần thay đổi. Mỗi vạch ngắn dưới CDS ngăn hai bộ ba.'),
   'Tính theo exon cũng được cùng kết quả. Exon 1 dài '+u+' + 27 = '+(u+27)+' nt, exon 2 dài 33 + 12 = 45 nt. Cộng được <strong>'+m+' nt</strong>. Đơn vị nt là nucleotide. Khi tính phần dịch mã, chỉ xét CDS. Ta có 60 / 3 = 20 bộ ba, trong đó một bộ ba báo kết thúc, còn <strong>19 gốc amino acid</strong>.',
   'Một bản cDNA đầy đủ theo RNA này có thể phản ánh cả vùng UTR. Độ dài cDNA do đó chưa xác định độ dài chuỗi amino acid. Cũng cần xem quy ước tọa độ trong từng tài liệu. Nếu con số CDS đã loại bộ ba kết thúc thì không trừ thêm một lần nữa.']
 },'Một bản dài 102 nt. Giữ nguyên 3′ UTR và CDS như hình. Tìm 5′ UTR. Nếu thiếu chiều dài 3′ UTR thì sao?',
 '5′ UTR = 102 − 60 − 12 = 30 nt. Thiếu dữ liệu đầu 3′ thì chỉ biết tổng hai UTR là 42 nt. Chẳng hạn 15 + 27 và 30 + 12 đều thỏa.',
 'Kẻ hai hàng dùng chung trục. Hàng đầu đánh dấu ranh giới exon. Hàng sau đánh dấu đầu và cuối CDS. Mở rộng riêng vùng 5′ UTR rồi so lại số bộ ba.');

lesson('4.1','Nhận ra một mảnh có đủ gọi tên cả phân tử?',
 'Trong hồ sơ có hai dạng protein I và II của cùng một gene. Mỗi dạng là một dải liên tục gồm ba miền ký hiệu. Một cột chỉ ghi nhận sự có mặt của một dấu hiệu bề mặt, gọi là epitope. Giả định cột này nhận đúng dấu, hình dạng của dấu được giữ nguyên và danh sách chỉ có hai ứng viên.',
 [['https://www.cancer.gov/publications/dictionaries/cancer-terms/def/epitope','NCI · Epitope'],glossary('Alternative-Splicing')],
 choice('Dấu hiệu đã thấy',['Hình tròn chung','Tam giác riêng của I','Hình vuông riêng của II']),
 i=>{
  const mark=(x,y,t,c)=>t===0?dot(x,y,12,c):t===1?trace('M'+(x-13)+' '+(y+11)+'l13 -23 13 23Z',c,1.2,'',c):rect(x-11,y-11,22,22,c,3);
  const row=(y,t)=>{
   const ok=!i||i===t,c=ok?green:dim;
   return left(20,y+7,t===1?'I':'II',c,21)+rule(70,y,325,y,c,4)+
    join([0,t,3],(v,k)=>{const x=93+k*105;return rect(x-39,y-24,78,48,v===i?tint:paper,20,v===i?rust:c,v===i?2.8:1.8)+(v===3?rule(x-12,y,x+12,y,c,3):mark(x,y,v,v===i?rust:c))})+
    right(442,y+6,ok?'Phù hợp':'Thiếu dấu',c,16,660)
  };
  const dr=left(20,39,'Dấu đã thấy',dim)+mark(180,33,i,rust)+rule(17,66,443,66,line,1.5)+anim(row(119,1)+row(201,2));
  return [panel(250,dr,['Cả hai dạng có hình tròn.','Chỉ I có tam giác.','Chỉ II có hình vuông.'][i],'Nét nối là cùng một chuỗi. Biểu tượng là dấu hiệu được ghi nhận, không phải hình học thật của epitope.'),
   ['Cả I và II đều mang hình tròn. Nếu cột ghi “có”, bản ghi phù hợp với I riêng, II riêng hoặc cả hai. Từ một kết quả dương chưa suy ra được số dạng cùng có mặt.','Hình tam giác chỉ có trên I. Trong mô hình, tín hiệu xác nhận sự hiện diện của I. II có thể cùng tồn tại mà không đóng góp vào cột này.','Hình vuông chỉ có trên II. Suy ra có II, nhưng không có phép suy nào ở đây loại sự có mặt đồng thời của I.'][i],
   'Trên hình, “thiếu dấu” nghĩa là dạng ấy không giải thích được <strong>riêng tín hiệu đang xét</strong>. Sự hiện diện, lượng tổng của protein và chức năng là ba kết luận khác nhau. Điều tương tự xảy ra khi một vùng RNA chung xuất hiện trong hai bản nối ở '+see('1.2','mục 1.2')+'.']
 },'Nếu danh sách mở rộng thêm dạng III cũng có tam giác, còn khẳng định chắc chắn I được không?',
 'Không. Mệnh đề “chỉ I có tam giác” đã mất. Muốn kết luận, cần có bằng chứng khác phân biệt I với III. Việc đổi màu ký hiệu trên màn hình không bổ sung bằng chứng đó.',
 'Giữ dấu tròn ở cả hai hàng, che hai đầu dải. Liệt kê tất cả các tổ hợp có thể giải thích dấu tròn.');

lesson('4.2','Cùng một chú thích RNA, hai cách đặt địa chỉ',
 'Một bảo tàng số gắn cho mỗi ảnh hai dòng mô tả. Dòng đầu cho biết đang đọc DNA, RNA hay protein. Dòng sau cho biết một điểm trên hình mang địa chỉ trong mô hay vị trí trên trục phân tách. Thử đọc hai dòng trước khi gọi tên nhóm hình.',
 [glossary('Southern-Blot'),glossary('Northern-Blot'),glossary('Western-Blot'),glossary('in-situ-hybridization','In situ hybridization')],
 choice('Nội dung chú thích',['RNA trong mô','RNA theo dải','DNA theo dải','Protein theo dải']),
 i=>{
  const t=['RNA','RNA','DNA','Protein'][i],term=['Lai tại chỗ','Northern blot','Southern blot','Western blot'][i];
  const tissue=trace('M61 48Q127 18 216 43T391 43L394 171Q318 153 252 178T65 169Z',green,2.2,'',wash)+
    range(20,k=>{
     const x=93+k%5*67,y=70+Math.floor(k/5)*26+7*Math.sin(k%5+.5);
     return rect(x-20,y-10,42,21,paper,10,green,1)+dot(x-6,y,5,green)+(k%5===4||k%5===0?dot(x+8,y-1,4.5,rust):'')
    })+txt(230,222,'Vị trí trong mô',green);
  const strips=rect(102,28,291,163,fog,6,blue)+tip(75,29,75,188,blue,2.2)+range(3,k=>rect(127+k*94,42,50,134,paper,3)+rect(132+94*k,65,40,8,blue,2)+(k?rect(132+94*k,124,40,9,blue,2):''))+txt(230,222,'Vị trí theo chiều phân tách',blue);
  const dr=anim(i?strips:tissue)+chip(30,244,121,40,t)+chip(164,244,267,40,term,blue,fog);
  return [panel(301,dr,t+' · '+term+'. '+(!i?'Dấu tại hai rìa mô.':'Các dải trên trục phân tách.'),'Minh họa trục thông tin điển hình. Cần đọc chú giải của từng ảnh thật.'),
   !i?'Trong sơ đồ lai tại chỗ này, các chấm nâu chỉ nơi ghi nhận RNA ở rìa mô. Đo khoảng cách giữa hai chấm cho biết quan hệ không gian. Khoảng cách đó không phải chiều dài của phân tử RNA.':'Bảng cho '+t+' đã phân tách. Theo quy ước điển hình của bài, ta ghép với <strong>'+term+'</strong>. Hai vệt ở hai mức mô tả hai vị trí trên cùng một thang, không phải hai vị trí giải phẫu.',
   'Có thể gặp RNA ở cả hai kiểu hình. Một hình có thể mô tả RNA nằm đâu, hình kia mô tả những dạng phân tách được. Nếu nhiều dạng cùng có mặt thì vẫn cần căn cứ nối từng dạng với từng vị trí.']
 },'Một ảnh chỉ còn hai vệt ngang, bị mất cả hai dòng chú thích. Có gọi ngay là Western blot được không?',
 'Chưa thể. Cùng cách bố trí có thể dùng cho nhiều lớp phân tử. Ngoài đối tượng còn phải biết hình thuộc phương pháp nào. Chẳng hạn, có dải protein nói chung chưa chứng minh đó là ảnh Western blot.',
 'Vẽ một mảnh mô và một trục dọc, cùng ghi RNA. Dùng hai câu khác nhau để mô tả một điểm trong mỗi hình.');

lesson('4.3','Đến trần 7, hai ảnh khác nhau trông giống hệt',
 'Chọn sáu điểm ảnh, mỗi điểm có một số không âm theo cùng thang và đã trừ nền. Bản xuất chỉ lưu các mức từ 0 đến 7. Bất cứ giá trị gốc nào từ 7 trở lên đều được hiển thị thành 7. Hàng dưới là dữ liệu còn lại nếu mất bản gốc.',
 [['https://imagej.net/ij/docs/menus/analyze.html','ImageJ · RawIntDen, tổng giá trị điểm ảnh']],
 choice('Bộ số trước khi xuất',['Hai điểm chạm 7','Một điểm vượt 7','Hai điểm vượt 7']),
 i=>{
  const data=[[1,4,7,7,3,2],[1,4,11,7,3,2],[1,4,16,9,3,2]][i],sum=data.reduce((a,b)=>a+b,0);
  const dr=left(21,25,'Giá trị gốc',ink,18,630)+right(440,25,'Tổng '+sum,green,19,660)+
    join(data,(x,k)=>{const a=29+68*k,h=8*x;return rect(a,191-h,53,h,green,2)+(x>7?rect(a,191-h,53,h-56,rust,1):'')+txt(a+26,181-h,x,x>7?rust:green,18)})+
    rule(16,135,435,135,rust,2,'4 5')+rule(18,193,443,193,dim,1.4)+
    left(20,224,'Bản xuất · trần 7',ink,18,630)+right(440,224,'Tổng 24',blue,19,660)+
    join(data,(x,k)=>{const v=Math.min(7,x);return rect(28+k*68,240,54,44,'hsl(216,38%,'+(20+10*v)+'%)',4)+txt(55+k*68,269,v,v>3?'#0f1725':'#fff',20,680)});
  return [panel(302,anim(dr),'Tổng thật của ví dụ là '+sum+'. Cả ba bản xuất cùng lưu 1, 4, 7, 7, 3, 2.','Đường đứt là trần 7. Phần vượt trần ở hàng trên biến mất khi lưu dãy dưới.'),
   'Sau khi chặn, tổng luôn là 1 + 4 + 7 + 7 + 3 + 2 = <strong>24</strong>. Trong trường hợp này phần không ghi lại là '+(sum-24)+' đơn vị. '+(!i?'Bản xuất tình cờ giữ đúng tổng. Chỉ nhìn các số đã xuất sẽ không biết được điều đó.':'Lấy 24 chia cho 6 chỉ cho trung bình của bản xuất. Trung bình ban đầu là '+sum+' / 6 ≈ '+fmt(sum/6)+'.'),
   'Nếu chỉ giữ hàng dưới, tổng 24 là <strong>cận dưới</strong> của tổng gốc theo quy tắc đã cho. Không có cận trên hữu hạn nếu chưa biết giới hạn của dữ liệu gốc. Phóng to ảnh không phục hồi phần đã bị cắt.']
 },'Cả 40 điểm đều ghi 255, đúng bằng trần. Có thể ghi tổng đúng là 10.200 không?',
 'Ghi rõ tổng hiển thị bằng 40 × 255 = 10.200. Với cùng quy ước chặn, tổng trước khi xuất ít nhất bằng số đó và có thể cao hơn. Phép tính không tự chuyển ra lượng phân tử.',
 'Vẽ ba cột cao 5, 7 và 11, kẻ đường qua 7. So sánh diện tích trước và sau khi xóa phần trên đường.');

lesson('4.4','Đổi mẫu số, thứ tự hai cột đổi theo',
 'Hồ sơ cho cả tổng hoạt tính và khối lượng protein toàn mẫu. V có 120 đơn vị hoạt tính trong 6 mg. W có 150 đơn vị trong 10 mg. Cả hai hồ sơ dùng chung quy ước. Câu “mẫu nào cao hơn” đòi hỏi thêm một lựa chọn.',
 [['https://pubmed.ncbi.nlm.nih.gov/27104977/','Liu và cộng sự · Mức protein và độ phong phú của mRNA'],'Bộ số giả định của bài'],
 choice('Đại lượng cần so',['Tổng hoạt tính','Hoạt tính trên một mg protein','Khối lượng protein']),
 i=>{
  const [a,b,unit]=[[120,150,'đơn vị'],[20,15,'đơn vị/mg'],[6,10,'mg']][i],top=Math.max(a,b);
  const dr=hbar(28,37,403,'Mẫu V',a,top,a+' '+unit,green,wash)+hbar(28,107,403,'Mẫu W',b,top,b+' '+unit,blue,fog)+
    rule(28,169,431,169,line,1.4)+left(28,203,'Tỉ số V / W',ink,19)+right(431,203,a+' / '+b+' ≈ '+fmt(a/b),a>b?green:blue,20,670);
  return [panel(229,anim(dr),'V có '+a+' và W có '+b+' '+unit+'.','Thước trong mỗi hình chạy từ 0 đến giá trị lớn hơn của hai mẫu. So chiều dài trong cùng một hình.'),
   ['Xét toàn mẫu, W có nhiều hơn 30 đơn vị, tức bằng 1,25 lần V. Đừng bỏ qua việc W cũng có nhiều protein tổng hơn.','Xét mỗi mg protein toàn mẫu, V có 120 / 6 = <strong>20</strong>, W có 150 / 10 = <strong>15</strong>. Mẫu đứng đầu đã đổi vì mức tăng của mẫu số lớn hơn mức tăng của tử số.','W chứa gấp 10 / 6 ≈ 1,67 lần lượng protein toàn mẫu của V. Chỉ riêng hai khối lượng này chưa cho biết lượng của từng protein.'][i],
   'Hoạt tính riêng tính trên protein tổng còn phụ thuộc thành phần hỗn hợp. Không thể từ đó kết luận từng phân tử E ở V hoạt động mạnh hơn, cũng không suy ra tỉ số RNA. Liên hệ phép đổi mẫu số ở '+see('2.2','mục 2.2')+'.']
 },'Nếu tổng hoạt tính của W vẫn là 150 đơn vị, W phải có bao nhiêu mg protein để hoạt tính trên mỗi mg bằng của V?',
 'Đặt 150 / m = 20. Khi đó m = 7,5 mg. Nếu m lớn hơn 7,5 mg thì 150 / m nhỏ hơn 20. Đây là suy ngược trên hồ sơ số liệu.',
 'Vẽ hai cặp cột, ghi rõ đơn vị ngay trên mỗi cặp. Khoanh mẫu đứng đầu ở từng cách so sánh.');

lesson('5.1','Hai dấu được nhìn thấy có nằm trên cùng một đoạn?',
 'Một tranh ghép gồm 12 cột đánh số. Các thanh bên dưới là những mảnh giấy đã xác định rõ địa chỉ. Mỗi bộ gồm đúng 12 ô và mỗi cột được thấy một lần. Hai dấu cần đối chiếu nằm ở cột 4 và cột 9. Có mảnh nào cho thấy cả hai cùng lúc?',
 [bookGenome('DNA-Sequencing-Fact-Sheet','DNA Sequencing Fact Sheet'),glossary('Long-Read-DNA-Sequencing')],
 choice('Cách chia 12 ô',['Hai mảnh, mỗi mảnh 6 ô','Ba mảnh dài 3, 6, 3 ô','Một mảnh dài 12 ô']),
 i=>{
  const lengths=[[6,6],[3,6,3],[12]][i],x=j=>3+35*j;
  let taken=0;
  const rows=join(lengths,(k,j)=>{
   const from=taken+1,to=taken+k,y=90+j*52,ok=from<=4&&to>=9;
   taken+=k;
   return rect(x(from)-15,y-15,35*k-5,30,ok?wash:fog,5,ok?green:blue,2)+
    range(k,u=>{const a=from+u;return a===4?dot(x(a),y,8,rust):a===9?rect(x(a)-7,y-7,14,14,rust,1):dot(x(a),y,3,dim)})
  });
  const dr=range(12,k=>txt(x(k+1),29,k+1,k===3||k===8?rust:dim,17))+
    join([4,9],k=>rule(x(k),44,x(k),214,rust,1.6,'4 4'))+anim(rows)+
    chip(28,232,404,42,i?'Có một mảnh mang cả hai dấu':'Hai dấu thuộc hai mảnh riêng',i?green:rust,i?wash:tint,18);
  return [panel(291,dr,['Mảnh thứ nhất mang dấu tròn và mảnh thứ hai mang dấu vuông.','Mảnh từ cột 4 đến cột 9 có cả hai dấu.','Mảnh dài 12 có cả hai dấu.'][i]),
   ['Mảnh 1 chứa các cột 1–6, mảnh 2 chứa 7–12. Cả hai vị trí đã được quan sát, nhưng không có mảnh nào ghi đồng thời hai dấu.','Mảnh ở giữa đi từ 4 đến 9. Vì đếm cả hai đầu, độ dài là <strong>9 − 4 + 1 = 6</strong>. Vẫn có mảnh dài 6 như bộ thứ nhất, nhưng tọa độ hai đầu khác nhau.','Mảnh duy nhất đi qua cả hai vị trí nên có bằng chứng đồng thời trên mảnh này. Điều đó không đảm bảo tất cả các bản khác trong một bộ sưu tập đều có cùng cặp dấu.'][i],
   'Trong một bộ dữ liệu trình tự, tổng số ký tự cho biết lượng thông tin ghi lại. Câu hỏi về liên hệ giữa hai dấu còn cần ranh giới từng đoạn đọc. Kể cả khi biết độ dài lớn nhất, vẫn có thể thiếu tọa độ bắt đầu và kết thúc.']
 },'Mảnh dài 5 ô có thể cho thấy đồng thời cột 4 và cột 9 trên cùng một đoạn liên tiếp không?',
 'Không. Năm là hiệu hai tọa độ. Độ dài tối thiểu để đi từ cột 4 tới cột 9, tính cả hai đầu, là sáu ô.',
 'Giữ nguyên hai đường đứt dọc. Trượt một mảnh sáu ô đến khi cả hai dấu cùng nằm trên mảnh, rồi dịch một ô và đọc lại.');

lesson('5.2','Có bao nhiêu vị trí phù hợp với phần chữ đã đọc?',
 'Xét một hàng in 11 ký hiệu. Chỉ xét chiều từ trái qua phải, so khớp nguyên văn, không bỏ ô hay thêm khoảng trống. Mỗi lần mở thêm một chữ trên mảnh giấy, hãy đếm lại những chỗ vẫn còn phù hợp.',
 [glossary('Human-Genome-Reference-Sequence'),glossary('Long-Read-DNA-Sequencing')],
 choice('Những chữ nhìn rõ',['Chỉ biết độ dài bằng 3','Nhìn rõ X Y X','Nhìn rõ X Y X Z','Nhìn rõ Y Y Y']),
 i=>{
  const original='ZXYXWXYXZWW',piece=['???','XYX','XYXZ','YYY'][i],k=piece.length,n=12-k;
  const match=Array.from({length:n},(_,j)=>!i||original.slice(j,j+k)===piece);
  const start=match.map((v,j)=>v?j+1:0).filter(Boolean),x=j=>28+40*j;
  const dr=range(11,j=>txt(x(j),27,j+1,dim,16)+chip(x(j)-17,37,34,36,original[j],blue,fog))+
   anim(range(n,j=>{const y=94+j*15;return rect(x(j)-15,y,40*k-10,10,match[j]?green:line,3)+(match[j]?dot(x(j)-8,y+5,2.6,paper):rule(x(j)-8,y+5,x(j)+4,y+5,dim,1.6))}))+
   left(15,259,'Mảnh '+piece,ink,19,640)+right(443,259,start.length+' / '+n+' chỗ phù hợp',green,18);
  return [panel(285,dr,start.length?'Vị trí bắt đầu phù hợp là '+start.join(', ')+'.':'Không có vị trí phù hợp.','Mỗi gạch là một cửa sổ. Gạch đậm có chấm đầu là một chỗ còn phù hợp. Các hàng khác nhau có thể chồng lên cùng cột.'),
   'Có <strong>11 − '+k+' + 1 = '+n+'</strong> chỗ bắt đầu để mảnh nằm trọn trong hàng. '+['Chưa biết chữ nào nên chưa loại được chỗ nào.','X Y X xuất hiện ở 2–4 và 6–8. Biết đúng cả ba chữ vẫn còn hai khả năng.','Sau cụm thứ nhất là W, sau cụm thứ hai là Z. Khi biết cả ký hiệu thứ tư, chỉ còn cửa sổ 6–9.','Không có cụm Y Y Y trong hàng này. Đó là kết luận trong giới hạn của hàng tham chiếu và quy tắc so khớp.'][i],
   'Bản tham chiếu là khung tọa độ. Việc có một chỗ đặt duy nhất trong hàng này không chứng minh mọi bản khác đều có cùng cấu trúc. Độ tin cậy của ký tự và tính duy nhất của địa chỉ là hai thuộc tính riêng.']
 },'Nếu chỉ có ký hiệu X, có bao nhiêu vị trí bắt đầu hợp lệ? Có bao nhiêu vị trí trùng?',
 'Có 11 cửa sổ dài một ký hiệu. Bốn cửa sổ trùng X ở các vị trí 2, 4, 6 và 8. Đúng một ký tự và đúng vị trí vẫn là hai câu hỏi.',
 'Viết hàng 11 ký hiệu, vẽ hai khung quanh X Y X. Mở rộng mỗi khung về bên phải một ô và so chữ vừa lộ ra.');

lesson('5.3','Nhóm nào góp nhiều lỗi kỳ vọng hơn?',
 ['Trong 300 lời gọi, nhóm xanh có điểm Q20, nhóm tím có điểm Q30. Mỗi điểm mô tả mức không chắc của <strong>một ký tự</strong> theo mô hình đã hiệu chuẩn. Q20 ứng với xác suất gọi sai 1/100, Q30 ứng với 1/1.000. Hãy đoán nhóm nào góp nhiều lỗi kỳ vọng hơn rồi thay tỉ lệ hai nhóm.',
 'Từ công thức Phred, xác suất sai là <i>p</i> = 10<sup>−Q/10</sup>. Lấy số ký tự mỗi nhóm nhân với xác suất tương ứng. Cộng hai kết quả để tìm kỳ vọng của tổng số lỗi.'],
 [['https://www.illumina.com/documents/products/technotes/technote_Q-Scores.pdf#page=1','Illumina · Điểm chất lượng, bảng 1']],slide('Số ký tự Q20 trong 300 ký tự',0,300,100,10),
 x=>{
  const y=300-x,a=x/100,b=y/1000,s=a+b,r=a/s;
  const fills=(p,k)=>rect(20,k,420*p,26,green,0)+rect(20+420*p,k,420*(1-p),26,blue,0)+rule(20+420*p,k-3,20+420*p,k+29,ink,1.5);
  const a1=20+420*x/300,a2=20+420*r;
  const dr=left(19,26,'Số ký tự',ink,19,660)+right(441,26,'Tổng 300',dim,18)+
    left(19,58,'Q20 · '+x,green,17,640)+right(441,58,'Q30 · '+y,blue,17,640)+
    trace('M20 94H'+a1+'L'+a2+' 150H20Z',wash,0,'',wash)+trace('M440 94H'+a1+'L'+a2+' 150H440Z',fog,0,'',fog)+
    fills(x/300,68)+fills(r,150)+rule(a1,94,a2,150,dim,1.65,'5 4')+
    left(19,198,'Q20 · '+fmt(a,3),green,17,640)+right(441,198,'Q30 · '+fmt(b,3),blue,17,640)+
    left(19,227,'Lỗi kỳ vọng',ink,19,660)+right(441,227,'Tổng '+fmt(s,3),ink,18,680)+
    chip(24,242,412,42,'Q20 góp '+fmt(100*r,1)+'% số lỗi kỳ vọng',green,wash,18);
  return [panel(297,anim(dr),'Q20 chiếm '+fmt(x/3,1)+'% số ký tự và '+fmt(100*r,1)+'% số lỗi kỳ vọng.','Mỗi thanh là 100% của một tổng khác nhau. Phần bên trái đường nối thuộc nhóm Q20.'),
   'Nhóm Q20 góp '+x+' × 0,01 = '+fmt(a,3)+'. Nhóm Q30 góp '+y+' × 0,001 = '+fmt(b,3)+'. Cộng lại được <strong>'+fmt(s,3)+' lỗi kỳ vọng</strong>. '+(x&&y?'Q20 chiếm '+fmt(x/3,1)+'% số ký tự nhưng góp '+fmt(100*r,1)+'% kỳ vọng vì xác suất cho mỗi chữ cao gấp mười lần.':'Chỉ còn một nhóm, nên nhóm đó đóng góp toàn bộ kỳ vọng.'),
   'Tính kỳ vọng của tổng bằng cách cộng các kỳ vọng, không cần giả thiết các lỗi độc lập. Để tính xác suất có ít nhất một lỗi, ta còn cần thông tin về quan hệ giữa các lỗi. Điểm Q của từng chữ cũng chưa cho độ nhạy của một phép phát hiện đặc điểm ở người.']
 },'Trong một bộ khác chưa biết tổng số ký tự, hai nhóm cùng góp 0,2 lỗi kỳ vọng. Mỗi nhóm có bao nhiêu ký tự?',
 'Suy ngược từ n × p = 0,2. Cần 20 ký tự Q20 và 200 ký tự Q30. Đây là bộ số mới gồm 220 ký tự. Kỳ vọng chung 0,4 không có nghĩa một tệp cụ thể có 0,4 lỗi.',
 'Kẻ hai thanh dài bằng nhau cho 100 chữ Q20 và 200 chữ Q30. Chia thanh đầu theo tỉ lệ 1 với 2, thanh sau theo tỉ lệ 5 với 1.');

lesson('5.4','Bốn ô trắng liền nhau hay rải rác?',
 'Hai bản đồ của cùng 12 vị trí đều có tám cột cao ba lượt và bốn cột trắng. Một dòng thống kê chỉ giữ tổng, trung bình và tỉ lệ cột đạt ngưỡng. Thử xem đại lượng nào phân biệt được hai hình.',
 [['https://pmc.ncbi.nlm.nih.gov/articles/PMC12859534/','Biostatistical Aspects of Whole Genome Sequencing Studies · Bề rộng theo ngưỡng'],'CH3469 · buổi 8–9'],
 choice('Ngưỡng đạt, tính cả dấu bằng',['1 lượt','3 lượt','4 lượt']),
 i=>{
  const cut=[1,3,4][i],take=cut<=3?8:0;
  const row=(k,y,zeros)=>left(12,y-56,k,ink,18,680)+range(12,j=>{
   const x=51+j*33.8,z=zeros.includes(j+1);
   return (z?rect(x-13,y-74,26,73,tint,3)+rule(x-7,y-16,x+7,y-30,rust,2.1):
    range(3,l=>rect(x-13,y-21*l-19,26,17,take?green:dim,2)))+txt(x,y+23,j+1,dim,16)
  })+rule(32,y-21*cut,445,y-21*cut,blue,2,'4 4')+rule(32,y,445,y,dim,1.3);
  const dr=left(16,29,'Ngưỡng ≥ '+cut,blue,18)+right(443,29,'Đạt '+take+' / 12',green,19,640)+
   anim(row('A',137,[1,4,7,10])+row('B',269,[5,6,7,8]))+bracket(173,310,301,rust)+txt(237,337,'4 ô trắng liền nhau',rust,18);
  return [panel(354,dr,'Cả hai có 24 lượt. A có các ô trắng riêng lẻ. B có một cụm bốn ô trắng. Mỗi hình có '+take+' vị trí đạt ngưỡng.','Một khối đậm là một lượt. Ô có gạch chéo có độ sâu 0. Đường đứt là ngưỡng đang xét.'),
   'Tổng là 8 × 3 = 24 lượt. Chia cho 12 vị trí, kể cả bốn vị trí trắng, được trung bình <strong>2×</strong>. Ở ngưỡng '+cut+', cả hai đạt '+take+'/12 = '+fmt(take/12*100,1)+'%. '+(cut===3?'Vị trí có đúng ba lượt vẫn đạt vì ngưỡng có dấu bằng.':cut===4?'Không cột nào đạt bốn lượt. Điều đó khác với nói không có dữ liệu.':'Một cột có ba lượt chỉ được đếm là một vị trí đạt.'),
   'Khoảng liên tiếp dài nhất không có dữ liệu là 1 ở A và 4 ở B. Chỉ tiêu này cần biết thứ tự các cột. Hoán vị cột giữ nguyên trung bình lẫn mọi tỉ lệ theo ngưỡng, nhưng có thể đổi độ dài khoảng trắng.']
 },'Có 23 lượt trên 10 vị trí. Với ngưỡng ít nhất 4, nhiều nhất bao nhiêu vị trí đạt nếu phân bố tùy ý?',
 'Chỉ có thể có tối đa 5 vì 6 × 4 = 24 vượt tổng. Cận này đạt được. Cho 5 vị trí mỗi vị trí 4 lượt, dồn 3 lượt còn lại vào một vị trí khác. Đó là ví dụ về cận trên, chưa xác định phân bố thực tế.',
 'Viết tám số 3 và bốn số 0. Dịch các số 0 cạnh nhau rồi xen kẽ, giữ nguyên tổng. Đánh dấu đoạn toàn số 0 dài nhất.');

lesson('6.1','Hai đầu mút ở cạnh nhau có cùng nhóm gần nhất?',
 'Trên cây có gốc, hãy lần từ mỗi tên về phía gốc cho đến nơi hai đường gặp nhau. Nút chung đầu tiên cho biết quan hệ phân nhánh được biểu diễn. Hình bên trái giữ nguyên. Hình bên phải có thể chỉ xoay nhánh hoặc thực sự đổi cặp.',
 [['https://www.ebi.ac.uk/training/online/courses/introduction-to-phylogenetics/what-is-a-phylogeny/interpreting-patterns-of-relatedness/','EMBL-EBI · Đọc quan hệ trên cây phát sinh']],choice('Cây bên phải',['Đảo thứ tự trong cặp','Đưa cả cặp sang bên kia','Ghép cặp khác']),
 i=>{
  const tree=(x,ls,iv)=>{
   const ys=iv?[200,140,65]:[65,125,200],top=(ys[0]+ys[1])/2;
   const p=iv?130:135;
   return rule(x,p,x+22,p,dim,3)+rule(x+22,top,x+22,ys[2],dim,2.6)+rule(x+22,ys[2],x+125,ys[2],dim,2.6)+
    rule(x+22,top,x+76,top,green,3)+rule(x+76,ys[0],x+76,ys[1],green,2.6)+dot(x+22,p,5,dim)+dot(x+76,top,6,green)+
    join(ys,(v,j)=>(j===2?'':rule(x+76,v,x+125,v,green,2.6))+txt(x+148,v+7,ls[j],j===2?dim:green,21,670))+
    txt(x+78,248,'Cặp '+[...ls.slice(0,2)].sort().join(' và '),green,18,650)
  };
  const dr=txt(113,27,'Cây I',ink)+txt(345,27,'Cây II',ink)+rule(230,9,230,256,line,1.6)+tree(27,'ABC')+anim(tree(260,['BAC','ABC','ACB'][i],i===1));
  return [panel(273,dr,'Cây I nhóm A với B. Cây II nhóm '+(i===2?'A với C':'A với B')+'.','Gốc ở bên trái từng cây. Nét xanh dẫn tới cặp có chung nút gần nhất. Độ dài nét chỉ để dễ đọc.'),
   i<2?'Vẫn là <strong>A và B</strong>. Hai đường từ A và B gặp nhau trước khi nhập đường của C. Dù B có nằm cạnh C trên trang giấy, thứ tự nhãn không thay quan hệ này.':'Ở cây II, <strong>A và C</strong> có chung một nút không chứa B. Không thể đổi cặp bằng thao tác xoay quanh nút. Quan hệ phân nhánh được vẽ đã thay đổi.',
   'Khi một cây gene khác cây loài, điều chắc chắn đầu tiên là hai sơ đồ cho quan hệ khác nhau. Cần xét vùng dữ liệu, sai số và cách suy luận trước khi gán nguyên nhân. Điểm Q cao của từng ký tự không tự xác nhận độ tin cậy của từng nút.']
 },'Nếu bỏ gốc và chỉ còn ba đầu mút cùng gặp nhau tại một nút, có chọn được duy nhất một cặp chị em từ hình đó không?',
 'Không. Một cây ba đầu mút không gốc như vậy chưa xác định nhánh nào tách trước. Màu mực và thứ tự nhãn cũng không thay thế thông tin đặt gốc.',
 'Vẽ lại cây I với C ở phía trên. Dùng hai ngón tay lần từ A và B về điểm gặp nhau đầu tiên.');

lesson('6.2','Vẫn sáu phiếu, vì sao tỉ lệ thay đổi?',
 'Kho từ vựng có 40 phiếu minh họa lịch sử di truyền. Tủ I có 10 phiếu, tủ II có 30 phiếu. Có 2 phiếu ở I và 6 phiếu ở II ghi rõ thuật ngữ “tải nạp”. Những phiếu còn lại có thể ghi một thuật ngữ khác hoặc thiếu thông tin. Rút đều một phiếu trong số 40 phiếu.',
 [glossary('Mutation'),'CH3469 · buổi 10–11, thuật ngữ về nguồn gốc khác biệt'],choice('Điều biết trước',['Phiếu ghi rõ tải nạp','Phiếu lấy từ tủ II','Chưa biết gì']),
 i=>{
  const m=[8,30,40][i];
  const selected=(a,b)=>!i?a===0:i===1?b===1:true;
  const count=(a,b,x)=>selected(a,b)?bold(x):x;
  const t=tab(['Tủ','Có ghi','Còn lại','Tổng'],[
   ['I',count(0,0,2),count(1,0,8),'10'],['II',count(0,1,6),count(1,1,24),i===1?bold(30):30],
   ['Tổng',i===0?bold(8):8,32,i===2?bold(40):40]
  ],'“Có ghi” chỉ các phiếu ghi rõ thuật ngữ đang xét. Chữ đậm cho biết phạm vi dùng làm mẫu số.');
  return [t,'Ở ô giao giữa hàng II và cột “Có ghi” luôn là 6 phiếu. '+['Xét 8 phiếu có ghi rõ thuật ngữ. Trong đó 6 phiếu ở II.','Xét 30 phiếu ở II. Trong đó 6 phiếu có ghi rõ thuật ngữ.','Xét toàn bộ 40 phiếu. Có 6 phiếu vừa ở II vừa ghi rõ thuật ngữ.'][i]+' Kết quả là <strong>6 / '+m+' = '+fmt(600/m)+'%</strong>.',
   'Các tên biến nạp, tải nạp và tiếp hợp phân biệt những hình thức truyền thông tin di truyền được mô tả trong tự nhiên. Một thay đổi mới phát sinh trong dòng hậu duệ còn có thể là đột biến. Bảng đang đếm <strong>từ được ghi</strong> nên không dùng nó để ước tính tần suất ngoài tự nhiên.']
 },'Gộp hai tủ có 32 phiếu không ghi rõ tải nạp. Có suy ra cả 32 đều là biến nạp không?',
 'Không. Cột này còn chứa phiếu thiếu thông tin và những thuật ngữ khác. Phần bù của một nhãn chỉ cho một nhãn xác định nếu đề đã đặt đúng hai khả năng loại trừ và bao quát.',
 'Kẻ lại bảng bốn ô. Lần lượt che hàng I rồi che cột còn lại. Giữ nguyên ô 6 và đọc lại mẫu số.');

lesson('6.3','Có một đường viền, đó là đường viền gì?',
 'Trên trang sách, một nét đứt có thể chỉ mép ảnh bị cắt. Muốn nhận ra một nhân có màng, hãy tìm chú thích về khoang chứa DNA và đường bao của chính khoang ấy. So ba thẻ dưới đây. Kích thước trên thẻ không phản ánh kích thước tế bào thật.',
 [glossary('Nucleus'),glossary('Nuclear-Membrane'),glossary('Mitochondrial-DNA')],
 choice('Phần hình còn giữ',['Sơ đồ vi khuẩn','Sơ đồ nấm men','Ảnh chỉ giữ vùng DNA']),
 i=>{
  const envelope=dot(180,114,67,fog,blue,2.2)+dot(180,114,61,fog,blue,1.6);
  const cell=rect(27,17,405,200,wash,i===0?100:98,green,2.8)+rect(33,23,393,188,'none',94,green,1.3);
  const dna=trace('M137 111C113 89 165 56 180 89S115 120 153 147S218 151 205 120S165 144 144 115S183 87 190 126S255 103 214 82Q194 68 164 107T137 111Z',rust,3.4);
  const mito=trace('M312 71Q349 53 373 92C381 113 347 125 333 101S299 98 312 71Z',green,2.5,'',paper)+trace('M318 78L337 90L336 76L356 99L355 84',green,1.9);
  const dr=(i===2?rect(111,48,139,134,paper,2,dim,2,'stroke-dasharray="6 5"'):cell)+
    (i===1?envelope+mito:'')+dna+txt(303,152,'DNA',rust,18,670)+tip(276,145,218,130,rust,1.7,7)+
    (i!==2?range(7,j=>dot(263+18*j,55+(j%3)*33+(j>=2?65:0),3.4,green)):'')+
    bracket(i===2?111:28,236,i===2?250:431,i===2?dim:green)+
    txt(230,268,['Vùng nhân không có màng nhân','Nhân có màng bao riêng','Mép cắt của hình được giữ'][i],i===2?dim:i===1?blue:green,19);
  return [panel(291,anim(dr),['Vi khuẩn, vùng nhân không có màng nhân.','Nấm men có nhân với màng riêng và có ty thể.','Không có chú giải về đường bao, chỉ còn phần DNA.'][i]),
   ['Vùng chứa DNA chính không được ngăn khỏi bào tương bằng màng nhân. Tế bào vẫn có màng sinh chất. Cụm “không có màng nhân” cần được đọc đủ cả ba chữ cuối.','Đường viền xanh lam bên trong chỉ màng nhân, khác với viền tế bào ở ngoài. Hình nhỏ có nếp gấp minh họa một ty thể. Một phần DNA của tế bào có thể ở ngoài nhân.','Dấu đứt đoạn chỉ nơi người biên tập cắt ảnh. Thẻ này không cho biết có hay không có màng nhân. Cũng không được đánh “không có ty thể” vào ô chưa quan sát.'][i],
   'Một hồ sơ chỉ thu thập thông tin từ mRNA trưởng thành ở bào tương phản ánh một phần của hoạt động biểu hiện. Không dùng nó để liệt kê đầy đủ mọi vùng DNA hoặc mọi khoang của tế bào.']
 },'Nếu sơ đồ có nhãn “không có màng nhân”, có thể điền luôn “không có DNA” không?',
 'Không. Vi khuẩn là phản ví dụ. Vùng nhân có DNA dù không có màng nhân bao quanh. Ngược lại, sự hiện diện của DNA cũng không phân biệt được hai kiểu tế bào.',
 'Vẽ hai đường bao có tên, một quanh tế bào và một quanh nhân. Che phần ngoài nhân. Viết dấu hỏi cho những gì không còn thấy.');

lesson('6.4','Khi 20 ô chưa rõ, nhóm đứng đầu có chắc thắng?',
 'Hai bảng A và B cùng ghi 100 đối tượng. A có 48 ô xác nhận có dấu, 32 ô xác nhận không có dấu và 20 ô chưa rõ. B có 55 ô có dấu và đã đọc đủ 100 ô. Ta muốn biết tỉ lệ trên <strong>toàn bộ</strong> từng bảng.',
 ['CH3469 · buổi 10–11, dấu chỉ và giới hạn suy luận','Số liệu đếm giả định'],
 slide('Số ô có dấu trong 20 ô chưa rõ',0,20,7),
 v=>{
  const a=48+v;
  const r=(x,m,k,unk)=>txt(x+86,29,k,ink,19,640)+range(100,j=>{
   const u=x+j%10*18+5,y=53+18*Math.floor(j/10);
   return (j<m?dot(u,y,5.1,green):dot(u,y,5,paper,dim,1.3))+(unk&&j>=48&&j<68?rect(u-8,y-8,16,16,'none',2,rust,1.5):'')
  })+txt(x+86,255,m+' / 100',green,20);
  return [panel(275,anim(r(30,a,'Bảng A',true)+r(262,55,'Bảng B',false)),'A có '+a+' ô có dấu trong giả thuyết này. B có 55.','Chấm đặc có dấu, vòng rỗng không có dấu. Khung vuông là 20 ô ta đang giả định để kiểm tra các khả năng.'),
   'Chỉ xét 80 ô đã rõ của A thì tỉ lệ là 48/80 = <strong>60%</strong>. Nếu có thêm '+v+' ô mang dấu trong số chưa biết, tỉ lệ toàn bảng là '+a+'%. Khi ấy A '+(a>55?'cao hơn':a<55?'thấp hơn':'ngang')+' B. Thanh kéo mô tả giả thuyết, chưa điền thêm dữ liệu vào hồ sơ.',
   'Có thể xác định cận ngay. Ít nhất 48%, nhiều nhất 68%. Vì 55% nằm trong khoảng ấy, thứ tự hai bảng chưa chắc chắn. Nếu khả năng bị ghi “chưa rõ” phụ thuộc vào tín hiệu, nhóm có số liệu có thể không đại diện cho cả bảng.']
 },'Tối thiểu phải có bao nhiêu ô trong nhóm chưa rõ mang dấu để A cao hơn B?',
 'Muốn 48 + x > 55 thì x > 7. Vì x là số nguyên, tối thiểu 8 ô. Bảy ô chỉ tạo ra thế bằng nhau.',
 'Vẽ một trục từ 48 đến 68. Đánh dấu 55 rồi tô các giá trị nguyên của A nằm hẳn bên phải.');

lesson('7.1','Đếm lá trong tủ trưng bày có nói được gì về vườn?',
 'Trong 150 cây có 60 cây lá khía và 90 cây lá nguyên. Tủ trưng bày có 30 ảnh của 30 cây khác nhau. Người biên tập chọn 24 cây lá khía và 6 cây lá nguyên. Một khách xem tủ nói “cứ năm cây trong vườn có bốn cây lá khía”. Hãy lần theo các nhánh.',
 [glossary('Phenotype'),glossary('Dominant')],null,
 ()=>{
  const dr=chip(131,10,198,38,'Vườn · 150 cây',ink,paper)+
    trace('M230 48V64H114V83M230 64H346V83',dim,1.8)+
    chip(17,83,194,40,'Lá khía · 60')+chip(249,83,194,40,'Lá nguyên · 90',blue,fog)+
    join([114,346],x=>trace('M'+x+' 123v20m-56 0h112m-112 0v17m112 -17v17',dim,1.8))+
    join([24,36,6,84],(v,j)=>{
     const x=[58,170,290,402][j];
     return rect(x-48,162,96,73,j%2?paper:tint,7,j%2?dim:rust)+txt(x,189,j%2?'Còn lại':'Vào tủ',j%2?dim:rust,17)+txt(x,220,v,ink,22,660)
    });
  return [panel(252,dr,'Lá khía có 24 cây vào tủ và 36 cây còn lại. Lá nguyên có 6 cây vào tủ và 84 cây còn lại.'),
   'Trong tủ đúng là có <strong>24 / 30 = 80%</strong> lá khía. Trong vườn chỉ có 60 / 150 = <strong>40%</strong>. Tủ giữ 24 / 60 = 40% số cây lá khía nhưng chỉ giữ 6 / 90 ≈ 6,7% số cây lá nguyên. Hai loại có cơ hội xuất hiện trong tủ khác nhau.',
   'Thành phần bộ sưu tập có thể thay đổi chỉ vì cách chọn. Chưa có dữ liệu về thế hệ sau hay cơ chế di truyền. Hơn nữa, ngay trong mô hình một locus trội hoàn toàn, cây AA và Aa có thể cùng kiểu hình. Đếm kiểu lá không cho trực tiếp tần số alen.']
 },'Chọn đều một cây trong số cây không vào tủ. Xác suất lá khía bằng bao nhiêu?',
 'Còn 150 − 30 = 120 cây, trong đó có 60 − 24 = 36 cây lá khía. Xác suất 36 / 120 = 30%. Cộng ngược 36 và 24 lấy lại đúng số ban đầu.',
 'Vẽ nhánh vào tủ và nhánh còn lại cho từng nhóm. Lấy bút khoanh hai ô cần cộng nếu chỉ xét các cây không vào tủ.');

lesson('7.2','Vì sao đổi mô hình mà hình RNA vẫn giữ nguyên?',
 ['Hai vùng mô giả định A và B có cùng nguồn từ một hợp tử. Hãy hình dung ta nhận được hai tấm giấy trong. Tấm thứ nhất ghi <strong>kiểu DNA</strong> đang xét ở mỗi tế bào. Tấm thứ hai ghi <strong>tín hiệu RNA</strong>. Đặt hai tấm cạnh nhau để thấy điều gì còn thiếu nếu chỉ được xem tấm sau.',
 'Mỗi ô là một tế bào. X và Y là hai kiểu DNA. Dấu + hay − chỉ cho biết có ghi nhận tín hiệu RNA trong mô hình hay không. Không gán Y là nguyên nhân của dấu −.'],
 [glossary('Mosaicism'),'CH3469 · chương 7, phần phân biệt tế bào và mô'],
 choice('Bản giải thích',['Cùng DNA, khác biểu hiện','Có hai dòng khác DNA']),
 i=>{
  const layer=(x,k)=>txt(x+90,29,k?'Tín hiệu RNA':'Kiểu DNA',k?blue:green,19,650)+
    range(2,j=>range(8,a=>{
     const X=x+22+a%4*45,Y=76+j*104+41*Math.floor(a/4),z=j===1&&i&&a%2===0;
     return dot(X,Y,17,k?fog:z?tint:wash,k?blue:z?rust:green,1.5)+txt(X,Y+6,k?(j?'−':'+'):z?'Y':'X',k?blue:z?rust:green,19,680)
    }));
  const dr=left(10,103,'A',ink,19,670)+left(10,207,'B',ink,19,670)+rule(10,148,450,148,line,1.5)+rule(242,43,242,251,line,1.5)+
   anim(layer(40,0))+layer(260,1)+chip(52,267,368,38,'RNA giữ nguyên trong cả hai hình',blue,fog,17);
  return [panel(320,dr,(i?'DNA ở B gồm cả X và Y.':'DNA ở cả hai vùng đều X.')+' RNA ở A có dấu cộng, B có dấu trừ.','So hai cột trên cùng một hàng, rồi mới so hai hàng A và B. Số ô ở đây để minh họa, không phản ánh cỡ mô.'),
   i?'Mô B có cả X và Y. Với giả thiết hai loại cùng bắt nguồn từ một hợp tử và khác nhau thật sự về DNA, đây là một ví dụ về <strong>thể khảm di truyền</strong>. Dữ kiện quyết định nằm ở cột trái.':'Cả hai mô cùng kiểu X ở vùng đang xét, trong khi tín hiệu RNA khác nhau. Điều này tương thích với biểu hiện đặc hiệu mô. Chưa có bằng chứng về hai dòng khác DNA từ các ô này.',
   'Nếu chỉ nhìn cột RNA, ta không thể chọn giữa hai lời giải thích. Đó cũng là lý do ở mô hình bên dưới, đổi giả thuyết khi đang xem RNA sẽ giữ nguyên cột tín hiệu. Hãy đối chiếu tầng DNA để thấy phần thay đổi.']
 },'A chiếm 20% tổng số tế bào, B chiếm 80%. Nếu 80% tế bào A và 5% tế bào B có dấu, toàn bộ có bao nhiêu phần trăm?',
 'Xét riêng ví dụ mới gồm 100 tế bào. Trong A có 20 × 0,80 = 16, trong B có 80 × 0,05 = 4. Cả hai có 20/100 = 20%. Lấy trung bình 80% và 5% sẽ ngầm cho rằng A và B có cùng cỡ.',
 'Vẽ lại riêng hai hàng RNA. Tìm hai cách điền cột DNA phù hợp. Khoanh những ô phân biệt được hai cách.');

lesson('7.3','Chọn một hạt tròn, xác suất nó là Aa bằng bao nhiêu?',
 'Trên giấy xét Aa × Aa, mỗi bố mẹ cho A hoặc a với xác suất bằng nhau, hai phía độc lập. Trong mô hình này AA và Aa đều tròn, aa nhăn. Hãy khoanh những ô còn có thể xảy ra sau khi biết hình dạng rồi mới đếm ô Aa.',
 [glossary('Mendelian-Inheritance'),glossary('Dominant')],
 choice('Thông tin về hạt được chọn',['Hạt tròn','Chưa biết hình dạng','Hạt nhăn']),
 i=>{
  const yes=[[1,1,1,0],[1,1,1,1],[0,0,0,1]][i],m=[3,4,1][i],n=i===2?0:2;
  const dr=txt(148,28,'A',dim,19)+txt(302,28,'a',dim,19)+txt(42,93,'A',dim,19)+txt(42,190,'a',dim,19)+
   anim(join(['AA','Aa','Aa','aa'],(s,k)=>{
    const x=148+154*(k%2),y=87+97*Math.floor(k/2),c=s==='Aa'?green:blue;
    return rect(x-70,y-40,140,80,yes[k]?(k===3?tint:fog):paper,6,yes[k]?c:line,1.9)+
     (k===3?trace('M'+(x-31)+' '+(y-15)+'c6 9 19 1 17 13s-3 19-13 16-21-5-17-17 8-14 13-12Z',rust,2,'',tint):dot(x-30,y,15,wash,c,2))+
     txt(x+22,y+7,s,yes[k]?c:dim,21,660)+(yes[k]?'':rule(x-66,y+34,x+64,y-35,dim,2.2))
   }))+chip(65,244,323,40,'Aa trong các ô còn lại · '+n+' / '+m);
  return [panel(302,dr,'Số ô Aa phù hợp là '+n+' trên '+m+' ô chưa loại.','Hai ô Aa được giữ riêng vì chúng đến từ hai cách nhận alen. Đường chéo gạch bỏ ô không phù hợp.'),
   ['Biết tròn thì loại aa. Trong ba ô đồng xác suất còn lại, hai ô mang Aa. Xác suất có điều kiện là <strong>2/3</strong>, không thể lấy 1/2 chỉ vì còn hai tên kiểu gene.','Chưa biết hình dạng thì cả bốn ô vẫn có thể. Xác suất Aa là <strong>2/4 = 1/2</strong>. Phép đếm này dùng mẫu số của toàn bộ đời con trong mô hình.','Chỉ aa cho hạt nhăn trong giả thiết. Số ô Aa phù hợp bằng 0, nên xác suất Aa khi đã biết nhăn là <strong>0/1 = 0</strong>.'][i],
   'Với một lô thực tế, nếu đã có bảng kiểm đếm từng kiểu gene thì dùng số quan sát của lô. Các tỉ lệ vừa suy ra là xác suất lý thuyết cho một hạt.']
 },'Trong 45 hạt tròn đã xác định được 18 hạt AA. Tỉ lệ Aa quan sát là bao nhiêu? Có bắt buộc đúng 2/3?',
 'Còn 45 − 18 = 27 hạt Aa, chiếm 27/45 = 60%. Tỉ lệ quan sát không bắt buộc trùng với xác suất lý thuyết 2/3 cho từng hạt tròn trong mô hình.',
 'Vẽ bốn ô, gạch những ô bị loại bởi điều kiện. Viết mẫu số mới trước khi đếm tử số.');

lesson('7.4','Chênh lệch nhỏ hay số liệu chưa đủ rõ?',
 'Giả sử lớp theo dõi một chỉ tiêu phụ của hai giống cây trên cùng một thang điểm. Nhóm đã thống nhất trước rằng chỉ chênh lệch nằm hẳn trong khoảng −2 đến +2 mới được coi là nhỏ về thực tiễn. Hãy so khoảng ước lượng 95% cho hiệu X trừ Y với cả mốc 0 lẫn hai rìa ấy.',
 [['https://www.bmj.com/cgi/content/full/311/7003/485','Altman và Bland · Phân biệt thiếu bằng chứng với bằng chứng về sự vắng mặt'],'Dữ kiện và quy tắc so khoảng giả định'],
 choice('Tình trạng báo cáo',['Khoảng rộng','Khoảng hẹp','Lệch về bên dương','Chưa có số liệu']),
 i=>{
  const a=[-4,-1,2.5],b=[5,1.5,4.5],x=t=>230+t*34;
  const dr=txt(230,25,'Hiệu X trừ Y · điểm',ink,19,650)+rect(x(-2),49,136,109,wash,0)+
   join([-2,0,2],v=>rule(x(v),43,x(v),163,v?green:dim,1.8,v?'4 5':''))+
   (i===3?chip(66,81,328,42,'Chưa ghi nhận khoảng ước lượng',rust,tint,17):
    anim(rule(x(a[i]),104,x(b[i]),104,blue,5)+join([a[i],b[i]],v=>rule(x(v),93,x(v),115,blue,3)+txt(x(v),84,fmt(v),blue,17,660))+dot(x((a[i]+b[i])/2),104,6.3,blue)))+
   rule(25,159,435,159,dim,1.5)+range(7,k=>txt(x(-6+2*k),187,-6+2*k,dim,17))+
   txt(230,228,'Miền chênh lệch nhỏ · từ −2 đến +2',green,18);
  return [panel(250,dr,i===3?'Không có khoảng ước lượng.':'Khoảng ước lượng từ '+fmt(a[i])+' đến '+fmt(b[i])+'. Miền nhỏ từ −2 đến 2.',i===3?'Miền tô nhạt là quy ước của bài. Ở lựa chọn này chưa có khoảng dữ liệu để vẽ.':'Đoạn đậm là khoảng đã báo cáo. Chấm giữa là ước lượng điểm của ví dụ đối xứng.'),
   ['Khoảng đi qua 0 và vượt cả hai rìa. Kết quả vẫn tương thích với chênh lệch đáng kể theo cả hai chiều. Chưa đủ cơ sở để gọi hai giống gần như nhau ở chỉ tiêu này.','Khoảng vẫn chứa 0, nhưng lần này mọi giá trị trong khoảng đều nằm giữa hai rìa. Theo quy tắc đặt trước của bài, dữ liệu ủng hộ chênh lệch nhỏ ở chỉ tiêu đã xét.','Ngay cả đầu thấp 2,5 cũng lớn hơn 2. Trong điều kiện đã khảo sát, khoảng ủng hộ X cao hơn Y quá biên đã đặt. “Cao hơn” có tốt hơn không còn tùy ý nghĩa chỉ tiêu.','Không có khoảng để so. “Chưa có số liệu” khác với “đã quan sát mà không thấy khác biệt rõ”. Điền hiệu bằng 0 sẽ tự thêm một kết quả.'][i],
   'Đây là bài đọc khoảng theo quy tắc của đề, chưa thay thế một kiểm định tương đương được thiết kế đầy đủ. Kết luận phải giữ đúng chỉ tiêu, vụ, địa bàn và đối tượng so sánh đã khảo sát.']
 },'Khoảng từ 0,3 đến 1,1 có thể vừa không chứa 0, vừa nằm trong miền nhỏ không?',
 'Có. Dữ kiện gợi khác biệt theo chiều dương, đồng thời toàn bộ khoảng vẫn nằm giữa −2 và +2. Hai câu hỏi “có khác 0?” và “độ lớn có đáng kể trong bối cảnh này?” dùng mốc so sánh khác nhau.',
 'Vẽ miền nhỏ trước. Đặt hai khoảng cùng chứa 0, một nằm gọn và một vượt rìa. Ghi kết luận riêng cho mỗi khoảng.');

lesson('8.1','Hai bức ảnh đều có 40 chấm, giữa hai ảnh có chuyện gì?',
 'Mỗi chấm biểu diễn một phân tử được tính vào cùng một nhóm protein. Có 40 chấm ở ảnh đầu và 40 chấm ở ảnh sau. Trong khoảng này không có vận chuyển vào hoặc ra. Ta so sánh hai lần chụp, chưa biết có bao nhiêu phân tử trong ảnh sau cũng từng ở ảnh đầu.',
 [['https://pubmed.ncbi.nlm.nih.gov/27104977/','Liu và cộng sự · Mức protein và độ phong phú của mRNA']],choice('Thông tin bổ sung',['Giữ lại 28 chấm cũ','Giữ lại đủ 40 chấm cũ','Không giữ chấm cũ nào']),
 i=>{
  const old=[28,40,0][i],n=40-old;
  const grid=(x,y,k)=>range(40,j=>{
   const u=x+j%8*21,v=y+Math.floor(j/8)*22;return j<k?dot(u,v,6,green):rect(u-5.5,v-5.5,11,11,rust,1.5)
  });
  const dr=txt(102,31,'Ảnh đầu',ink)+txt(356,31,'Ảnh sau',ink)+grid(29,63,40)+tip(197,106,263,106,dim,2.2)+anim(grid(282,63,old))+
   dot(27,191,6,green)+left(43,197,'Có từ đầu',green,18)+rect(236,185,12,12,rust,1)+left(257,197,'Xuất hiện sau',rust,18)+
   chip(67,223,326,42,'40 + '+n+' − '+n+' = 40');
  return [panel(282,dr,old+' phân tử cũ còn lại và '+n+' phân tử mới trong ảnh cuối.','Hai ký hiệu chỉ thời điểm xuất hiện. Các chấm được xếp lại cho dễ đếm.'),
   'Trong ảnh cuối, '+old+' phân tử cũ còn lại, '+n+' phân tử cũ đã mất và '+n+' phân tử mới đang có mặt. Phép cân đối đơn giản nhất là <strong>40 + '+n+' − '+n+' = 40</strong>.',
   'Con số '+n+' mới là <strong>mức tối thiểu</strong> cho số phân tử đã xuất hiện. Một số có thể xuất hiện rồi biến mất giữa hai ảnh, không nằm trong cả hai bảng. Hai mốc bằng nhau chỉ xác nhận biến thiên ròng bằng 0.']
 },'Nếu thay hồ sơ bằng một khoảng 2 giờ có 18 phân tử xuất hiện và số còn lại giảm 4, bao nhiêu đã mất?',
 'Viết −4 = 18 − số mất. Suy ra mất 22 phân tử, trung bình 11 phân tử mỗi giờ trong khoảng. Không có căn cứ khẳng định từng giờ đều mất đúng 11.',
 'Vẽ hai hàng bốn chấm. Gạch một chấm cũ, đặt một dấu vuông mới rồi kể thêm một sự kiện không để dấu ở hai đầu.');

lesson('8.2','Từ một chuỗi amino acid có tìm lại duy nhất bản tin?',
 'Xét một đoạn trong vùng mã hóa theo mã di truyền chuẩn, đọc đúng khung. Dùng ba thẻ P, Q và R thay cho ba bộ ba khác nhau. P và Q cùng chỉ một loại amino acid ký hiệu X, còn R chỉ loại Y. Mỗi mũi tên cho một cách tra theo chiều từ bản tin sang chuỗi.',
 [glossary('Codon'),glossary('Missense-Mutation'),glossary('Nonsense-Mutation')],null,
 ()=>{
  const dr=left(32,28,'Bộ ba',green,18,660)+right(425,28,'Gốc amino acid',blue,18,660)+
    join(['P','Q','R'],(s,j)=>chip(28,46+j*61,92,40,s))+
    tip(126,66,322,93,green,2.8)+tip(126,127,322,105,green,2.8)+tip(126,188,322,188,green,2.8)+
    chip(330,76,98,44,'X',blue,fog)+chip(330,166,98,44,'Y',blue,fog);
  return [panel(229,dr,'P và Q cùng chỉ X. R chỉ Y.','Sơ đồ ký hiệu rút gọn. P, Q, R không phải chữ viết tắt của các phân tử trong bảng mã thật.'),
   'Đổi P sang Q làm đổi bộ ba nhưng vẫn giữ X. Đó là ý của biến thể <strong>đồng nghĩa</strong>. Đổi P sang R thì X trở thành Y, minh họa biến thể <strong>sai nghĩa</strong>. Nếu một bộ ba đang chỉ amino acid đổi thành tín hiệu kết thúc sớm, ta có trường hợp <strong>vô nghĩa</strong>.',
   'Biết chuỗi X–Y chỉ cho ta hai cách ghi trong mô hình nhỏ, P–R hoặc Q–R. Cả hai đều có cùng số ký tự. Độ dài của phân tử hay hình ảnh hai dải ngang hàng còn cho ít thông tin hơn. Cùng chuỗi amino acid cũng chưa cho biết lượng protein.']
 },'Trong bảng nhỏ này có bao nhiêu bản tin dài ba bộ ba cho chuỗi X–X–Y?',
 'Mỗi X có hai lựa chọn, Y có một. Có 2 × 2 × 1 = 4 bản, khi các lựa chọn độc lập với nhau trong mô hình. Đây không phải phép đếm cho một chuỗi thật nếu chưa biết mã tương ứng.',
 'Từ X, dùng ngón tay đi ngược mũi tên và khoanh tất cả các thẻ có thể. Lặp lại cho Y rồi so số khả năng.');

lesson('8.3','Cùng 180 kDa, bảy hay tám chuỗi?',
 'Một phức giả định chỉ gồm hai loại chuỗi A và B. Cả hai đều có mặt. Mỗi bản A nặng 20 kDa, mỗi bản B nặng 30 kDa. Bỏ qua mọi nhóm ngoài chuỗi và sai số. Tổng khối lượng đúng bằng 180 kDa. Hãy thử từng cách đếm trong hình.',
 [['https://cdn.rcsb.org/pdb101/learn/resources/flyers/what-is-a-protein.pdf#page=1','RCSB PDB-101 · What is a Protein?']],choice('Ràng buộc của hồ sơ',['Hai bản B','Bốn bản B','Chỉ biết có cả A và B']),
 i=>{
  const row=(cy,a,b,k,shown)=>{
   const chain=(x,y,id,kind)=>{
    const c=kind?blue:green,bg=kind?fog:wash;
    return g(x,y,trace(kind?'M0 -20C32 -29 26 -3 18 11 S6 24 -12 19 S-36 -8 -20 -16Z':'M-15 -16Q-3 -30 13 -18T19 7Q15 23 -3 20T-22 6Q-29 -12 -15 -16',c,1.8,'',bg)+txt(0,6,(kind?'B':'A')+id,c,16))
   };
   return rgba(left(15,cy-37,k+' · '+(a+b)+' chuỗi',ink,19,670)+right(444,cy-37,a+' × 20 + '+b+' × 30',dim,17)+range(a+b,j=>chain(230+(j-(a+b-1)/2)*55,cy+2,j<a?j+1:j-a+1,j>=a)),shown?1:.81)
  };
  const dr=row(70,6,2,'I',i!==1)+rule(18,120,442,120,line,1.4)+row(195,3,4,'II',i!==0)+chip(64,243,332,39,'I và II đều nặng 180 kDa',blue,fog,18);
  return [panel(300,dr,'I gồm 6 A và 2 B. II gồm 3 A và 4 B. Cả hai có tổng 180 kDa.','Hình xếp từng chuỗi ra để đếm, không mô tả hướng tiếp xúc hay kích thước thật. Chỉ số sau chữ là số thứ tự bản.'),
   ['Với hai B, phần còn lại cho A là 180 − 2 × 30 = 120 kDa. Chia 20 được <strong>sáu A</strong>. Tổng là tám chuỗi.','Với bốn B, phần còn lại là 60 kDa. Có <strong>ba A</strong> và tổng là bảy chuỗi.','Đặt số bản là a và b. Chia phương trình khối lượng cho 10 được 2a + 3b = 18. Vì 2a và 18 đều chẵn, b phải chẵn. Với a và b đều dương, b chỉ có thể là 2 hoặc 4. Cả hai cách đều khớp.'][i],
   'Hai <strong>loại</strong> chuỗi không có nghĩa là hai chuỗi. Cấu trúc bậc bốn còn bao gồm cách các chuỗi sắp xếp với nhau. Phép cân khối lượng này chưa cho biết cách sắp xếp đó.']
 },'Nếu biết có đúng bảy chuỗi, khối lượng 180 kDa giải được duy nhất số bản mỗi loại không?',
 'Có. Bảy chuỗi đều tính tạm là A sẽ nặng 140 kDa. Mỗi lần thay một A bằng B thêm 10 kDa. Cần thêm 40 kDa, tức có bốn B và ba A.',
 'Dùng một nét riêng cho từng chuỗi và đặt chúng gần nhau, đặt nhãn A hoặc B. Đếm số nét, số loại và tổng khối lượng thành ba dòng.');

lesson('8.4','Phiếu tổng có khớp ba phiếu con?',
 'Một bảng cũ ghi hoạt tính tổng 75 U và protein tổng 15 mg. Ba phần có khối lượng protein lần lượt 2, 3 và 10 mg. Hai phần đầu ghi hoạt tính riêng 10 và 5 U/mg. Chưa đọc được số cuối. Trong mô hình này các lượng cộng được, đều dùng cùng quy ước đơn vị.',
 ['CH3469 · buổi 13–14, cách tính hoạt tính riêng','Bảng kiểm tra chéo giả định'],choice('Dòng khó đọc ở phần III',['Mất số','4 U/mg','5 U/mg']),
 i=>{
  const z=i===2?5:4,u=35+10*z;
  const t=tab(['Phần','Protein (mg)','Riêng (U/mg)','Tổng (U)'],[
   ['I',2,10,20],['II',3,5,15],['III',10,i?z:'?',i?z*10:'?'],['Cộng',15,i?fmt(u/15):'?',i?u:'?']
  ],'Cột cuối bằng khối lượng protein nhân hoạt tính riêng.');
  return [t,
   ['Phần I có 2 × 10 = 20 U. Phần II có 3 × 5 = 15 U. Phần III phải có 75 − 20 − 15 = 40 U. Do đó dòng bị mất là <strong>40 / 10 = 4 U/mg</strong>.','Cả ba phần cộng lại được 20 + 15 + 40 = 75 U. Chia cho 15 mg được <strong>5 U/mg</strong> ở phiếu tổng. Hai phép cộng đều khớp.','Với số 5, ba phần phải cộng thành <strong>85 U</strong>, lệch 10 U so với phiếu gốc. Điều này cảnh báo ít nhất một dữ kiện hoặc giả thiết cộng cần xem lại. Chưa thể xác định riêng ô nào bị chép sai.'][i],
   'Nếu dùng giá trị 4 đã suy ra từ phiếu tổng, trung bình cộng của ba tỉ số là (10 + 5 + 4) / 3 ≈ 6,33 U/mg. Kết quả ấy cho ba phần cùng trọng số. Ở phiếu tổng, phần III có đến 10/15 khối lượng nên phải dùng <strong>trọng số theo mg</strong>.']
 },'Thêm thông tin ba phần có cùng thể tích. Có thể dùng trung bình cộng ba hoạt tính riêng?',
 'Vẫn chưa được. Mẫu số ở đây là khối lượng protein. Ba phần bằng thể tích vẫn có thể chứa ba khối lượng khác nhau. Muốn dùng ba trọng số bằng nhau theo định nghĩa này thì ba lượng protein cũng phải bằng nhau.',
 'Vẽ thanh chia thành 15 ô. Tách ba khối dài 2, 3, 10 ô rồi ghi tỉ số lên từng khối. Với số 4 ở khối cuối, cộng theo từng ô để thu lại 75.');

const fda=['https://www.fda.gov/regulatory-information/search-fda-guidance-documents/statistical-guidance-reporting-results-studies-evaluating-diagnostic-tests-guidance-industry-and-fda','FDA · Bảng so sánh, chuẩn tham chiếu và giới hạn diễn giải'];

lesson('9.1','Hai dấu cùng xuất hiện trên lá 07 của cây nào?',
 'Có hai cây A và B. Mỗi cây có một lá mang số 07. Cột G ghi nhận một dấu hình thái, cột R ghi nhận một dấu RNA. Hồ sơ đã gắn nhãn khác nhau cho hai cây. Khi gộp hai bảng, thư ký có thể dùng riêng số lá hoặc dùng cả tên cây và số lá.',
 ['CH3469 · buổi 14–15, phân biệt lớp dữ kiện','Hai bảng số liệu giả định, mỗi bảng có một hàng cho từng lá'],
 choice('Ghép bằng',['Riêng số lá','Cặp tên cây và số lá']),
 i=>{
  const row=(x,y,s,c)=>chip(x,y,133,45,s,c,c===green?wash:fog,18);
  const dr=txt(83,29,'Dấu G',green)+txt(377,29,'Dấu R',blue)+
   row(17,51,'A · 07   +',green)+row(17,148,'B · 07   −',green)+
   row(310,51,'A · 07   −',blue)+row(310,148,'B · 07   +',blue)+
   rule(151,74,309,74,ink,2.6)+rule(151,171,309,171,ink,2.6)+
   anim(i?'':rule(151,74,309,171,rust,3,'6 5')+rule(151,171,309,74,rust,3,'6 5'))+
   chip(38,221,384,42,i?'2 cặp đúng · 0 lá cùng hai dấu':'4 cặp ghi ra · 2 cặp ghép nhầm',i?green:rust,i?wash:tint,18);
  return [panel(282,dr,i?'Chỉ giữ hai nét ngang, không có lá nào mang cả hai dấu.':'Đường chéo ghép nhầm hai cây cùng có lá 07.','Nét liền ghép cùng lá. Nét đứt biểu diễn các cặp tạo ra chỉ vì trùng số 07.'),
   i?'Chỉ hai đường ngang giữ lại được đúng danh tính. Lá của A có G+ và R−. Lá của B có G− và R+. Không có lá nào đồng thời mang hai dấu trong bảng.':'Dùng số 07 cho cả hai cây, mỗi dòng G khớp với hai dòng R. Trong bốn cặp in ra xuất hiện một cặp G+ và R+. Nhìn theo đường đứt từ A sang B sẽ thấy đó là <strong>hai lá khác nhau</strong>.',
   'Một cặp dữ liệu muốn nói về cùng đối tượng phải có mã nhận diện đủ cụ thể. Kể cả khi ghi nhận cả hai tín hiệu trên cùng lá, ta vẫn chưa biết chúng ở cùng tế bào hoặc có quan hệ nguyên nhân.']
 },'Nếu còn nhiều lần quan sát cùng một lá, cặp tên cây và số lá đã đủ để ghép theo từng lần chưa?',
 'Chưa. Cần thêm mã lần quan sát hoặc mốc thời gian tương ứng. Phải xác định trước mỗi hàng đại diện cho một lá, một lần hay một ảnh.',
 'Chép lại từng cột lên một phía của trang. Đặt tay lên chữ A và B, nối theo số lá rồi mở tay và gạch bỏ các cặp sai.');

lesson('9.2','Cùng phân loại 100 thẻ, đồng ý 90 lần có phải đúng 90 lần?',
 'Hai bộ đọc X và Y chấm thẻ lá có sao hoặc không có sao. Ta chỉ có bảng đối chiếu nhãn. Hãy giữ nguyên cả bốn ô rồi thay đúng một thông tin về nguồn của nhãn Y.',
 [fda],choice('Vai trò của Y',['Bộ đọc thứ hai, chưa có chuẩn','Chuẩn tham chiếu của bài']),
 i=>{
  const t=tab(['Bộ đọc X','Y có sao','Y không sao','Tổng'],[
   ['Có sao',bold(32),6,38],['Không sao',4,bold(58),62],['Tổng',36,64,100]
  ],(i?'Y là chuẩn. ':'Y là bộ đọc thứ hai. ')+'Hai ô đậm là hai trường hợp cùng kết luận. Mỗi thẻ chỉ xuất hiện một lần.');
  return [t,
   i?'Bài đã cho Y là chuẩn. X có 32 dương thật, 6 dương giả, 4 âm giả và 58 âm thật. Trong bộ thẻ này <strong>(32 + 58) / 100 = 90%</strong> là tỉ lệ đúng của X so với chuẩn.':'Có 32 + 58 = 90 thẻ hai bộ đọc cùng kết luận. Đó là <strong>90% đồng thuận</strong>. Nếu X và Y cùng sao chép sai một nhãn, thẻ ấy vẫn được tính vào đường chéo. Chưa thể phân 10 thẻ bất đồng thành số sai của từng bên.',
   i?'Độ nhạy lấy 32 / (32 + 4) ≈ 88,9%. Độ đặc hiệu lấy 58 / (58 + 6) ≈ 90,6%. Cả hai mẫu số đều lấy ở cột của chuẩn.':'Có thể báo X cho kết quả có sao ở 32/36 thẻ mà Y ghi có sao. Đó là một tỉ lệ đồng thuận theo điều kiện. Đổi X và Y cho nhau, mẫu số sẽ thành 38.']
 },'Trở về trường hợp X và Y đều là bộ đọc. Một chuẩn độc lập xác nhận cả hai cùng đọc sai đúng 3 trong 90 thẻ đồng thuận. Giả sử nhãn thật chỉ có hai khả năng. Tổng số lỗi của hai bộ đọc là bao nhiêu?',
 'Ba thẻ cùng sai góp 6 lỗi. Mỗi thẻ trong 10 thẻ bất đồng có đúng một bên sai nên góp 10 lỗi. Tổng 16 lỗi trên 200 lượt đọc. Chưa biết riêng mỗi bên mắc bao nhiêu.',
 'Kẻ bảng và đánh dấu đường chéo. Chỉ viết TP, TN, FP, FN sau khi đặt rõ bên nào là chuẩn và nhãn nào là dương.');

lesson('9.3','Cùng ra 80%, có thể dùng chung một lời giải?',
 'Một kho có 100 thẻ, trong đó 50 thẻ có sao theo chuẩn. Bộ đọc nhận đúng 40 thẻ có sao, bỏ sót 10. Trong 50 thẻ không sao, số thẻ bị báo có sao được đặt ở ô điều chỉnh. Hãy theo hai đường bao để tìm đúng mẫu số.',
 [fda],choice('Số dương giả',['10 thẻ','20 thẻ','30 thẻ']),
 i=>{
  const f=10*(i+1),tn=50-f,u=136,v=277;
  const dr=txt(201,29,'Chuẩn +',dim,18)+txt(342,29,'Chuẩn −',dim,18)+
   right(109,96,'Báo +',ink,18)+right(109,173,'Báo −',ink,18)+
   rect(u,51,130,148,wash,9,green,2.8)+rect(v,125,130,74,paper,9,dim,1.8)+
   rect(122,57,299,63,'none',7,blue,3.2,'stroke-dasharray="8 4"')+
   txt(201,96,'TP · 40',green,21,660)+txt(201,173,'FN · 10',green,21,660)+
   txt(342,96,'FP · '+f,rust,21,660)+txt(342,173,'TN · '+tn,ink,21,660)+
   rect(21,223,23,15,wash,2,green,2)+left(57,237,'Độ nhạy',green,18)+right(441,237,'40 / 50 = 80%',green,18,650)+
   rect(21,263,23,15,'none',2,blue,2,'stroke-dasharray="4 3"')+left(57,277,'Dự báo dương',blue,18)+right(441,277,'40 / '+(40+f)+' ≈ '+fmt(4000/(40+f),1)+'%',blue,18,650);
  return [panel(299,anim(dr),'Cột chuẩn dương có 50 thẻ. Hàng báo dương có '+(40+f)+' thẻ. Phần giao là 40 thẻ dương thật.','Khung liền xanh lục bao cột chuẩn dương. Khung đứt xanh lam bao hàng báo dương.'),
   'Hỏi “trong số thẻ thật sự có sao, bao nhiêu được nhận ra?” thì đi dọc cột. Độ nhạy là 40 / (40 + 10) = <strong>80%</strong>. Hỏi “trong số thẻ được báo có sao, bao nhiêu có sao thật?” thì đi ngang hàng. Giá trị dự báo dương là 40 / (40 + '+f+') ≈ <strong>'+fmt(4000/(40+f),1)+'%</strong>.',
   !i?'Hai kết quả trùng nhau vì số dương giả tình cờ bằng số âm giả. Hai nhóm 50 thẻ chỉ chung 40 thẻ, vẫn khác nhau ở 10 thẻ còn lại.':'Chỉ đổi cách gán nhãn trong nhóm chuẩn âm. Số dương giả tăng, làm mẫu số theo hàng tăng. Độ nhạy vẫn giữ nguyên vì cột chuẩn dương không đổi.']
 },'Ở bộ có 20 dương giả, biết bộ đọc báo âm. Xác suất thẻ thực sự không có sao bằng bao nhiêu?',
 'Trong hàng báo âm có 10 âm giả và 30 âm thật. Giá trị dự báo âm là 30 / (10 + 30) = 75%. Nếu lấy 30/50 = 60% thì đang tính độ đặc hiệu.',
 'Dùng nét liền theo cột và nét đứt theo hàng. Khoanh phần giao. Đổi một ô ở cột phải rồi cập nhật ô còn lại để giữ tổng 50.');

lesson('9.4','Bao nhiêu thẻ có sao thì một nửa cảnh báo là đúng?',
 'Giả định cố định độ nhạy 80% và độ đặc hiệu 90% cho các kho đang so. Trong 900 thẻ, nếu số thẻ có sao thấp thì số cảnh báo nhầm có thể vượt số cảnh báo đúng. Ta muốn tìm lúc hai số bằng nhau. Kéo để thử một vài kho.',
 [fda],slide('Số thẻ có sao trong 900 thẻ',50,450,100,50),
 x=>{
  const t=.8*x,f=(900-x)/10,y=t+f,z=100*t/y;
  const dr=hbar(23,32,413,'Cảnh báo đúng',t,360,t+' thẻ',green,wash)+hbar(23,100,413,'Cảnh báo nhầm',f,360,f+' thẻ',rust,tint)+
   rule(20,161,440,161,line,1.4)+left(23,194,'Toàn bộ '+y+' cảnh báo',ink,18)+right(436,194,fmt(z,1)+'% đúng',green,18,660)+
   rect(23,208,413*t/y,29,green,0)+rect(23+413*t/y,208,413*f/y,29,rust,0)+
   rule(229.5,201,229.5,246,ink,2,'4 3')+txt(229.5,266,'Mốc một nửa',dim,17);
  return [panel(284,anim(dr),t+' cảnh báo đúng và '+f+' nhầm, trên '+y+' cảnh báo.','Hai thanh trên cùng thang 0–360 thẻ. Thanh dưới chia theo tỉ lệ trong số thẻ được báo có sao.'),
   'Trong '+x+' thẻ có sao, có 0,8 × '+x+' = '+t+' cảnh báo đúng. Trong '+(900-x)+' thẻ không sao, có 0,1 × '+(900-x)+' = '+f+' cảnh báo nhầm. Trong số được báo có sao, phần đúng là <strong>'+t+' / '+y+' ≈ '+fmt(z,1)+'%</strong>.',
   'Gọi số thẻ có sao là n. Điều kiện cân bằng là 0,8n = 0,1(900 − n), tức 0,9n = 90 và <strong>n = 100</strong>. Ở mốc ấy có 80 cảnh báo mỗi loại. Đây là kết quả của mô hình cố định hai tỉ lệ. Sang kho khác còn cần biết quy tắc chọn thẻ, chuẩn và đặc điểm đối tượng có còn tương tự không.']
 },'Nếu tăng gấp đôi số thẻ và giữ nguyên các tỉ lệ, tỉ lệ nền tại điểm cân bằng có đổi không?',
 'Không. Số thẻ cần có sao tăng từ 100 lên 200, còn tỉ lệ vẫn là 100/900 = 200/1.800 = 1/9. Công thức theo tỉ lệ p là 0,8p = 0,1(1 − p).',
 'Đánh dấu n ở trục ngang. Một đường đi lên theo 0,8n, đường kia đi xuống theo 0,1(900 − n). Đọc giao điểm và kiểm bằng thanh kéo.');

})();

'use strict';
(()=>{
const {fm,seq,t,rc,dot,ln,path,marker,hl,focus,box,keys,scope,ask,chart,snum,card,scenario}=SoLieu;
const add=(n,f)=>scenario('CH3469',n,f);
add(1,v=>{
 const pairs=[[[1000,100],[600,60],[2000,20],[500,100]],[[800,8],[800,160],[1200,240],[300,30]],[[200,40],[1200,120],[400,4],[3000,3]]][v];
 const ans=[2,0,3][v],ids=['K','L','M','N'],q=ids[ans],target=[1,2,2][v],hit=ids[target],x=pairs[target],r=pairs[ans],loss=r[0]/r[1],val=Math.log10(x[0]/x[1]);
 let b=t(22,35,'Cửa','ink',19,'start')+t(123,35,'Tới')+t(287,35,'Tỷ lệ truyền qua')+t(475,35,'Ra');
 for(let j=0;j<4;j++){
  let [a,d]=pairs[j],y=82+64*j,w=d/a*1000;
  b+=ln(26,y-32,533,y-32)+t(41,y+6,ids[j],'blue',23)+t(123,y+6,fm(a))+rc(187,y-11,200,22,'blue-t',3)+rc(187,y-11,w,22,'blue',3)+t(475,y+6,fm(d));
  b+=focus(j,16,y-27,530,54)
 }
 for(let j=0;j<5;j++)b+=ln(187+50*j,311,187+50*j,320,'sub',1.4)+t(187+50*j,342,j*5+'','sub',17);
 b+=t(427,342,'%','sub',17);
 return {
 intro:'Bốn ô trong một bảng quang học ghi mức tới và mức truyền qua ở cùng bước sóng, cùng thang đo. Bạn muốn tìm ô làm suy giảm phần ánh sáng tới mạnh nhất. Chỉ nhìn con số ở cột “Ra” có đủ không?',
 guide:'Thanh màu biểu thị phần truyền qua T = ra / tới. Độ hấp thụ thập phân là A = log₁₀(tới / ra). Tỷ số 10 cho A = 1, tỷ số 100 cho A = 2.',
 fig:chart('Mức tới và mức truyền qua','Bốn cặp số. Các thanh đặt trên cùng trục từ 0 tới 20 phần trăm.',b,365),
 data:scope([['Cửa','Mức tới','Mức ra'],...pairs.map(([a,d],i)=>[ids[i],a,d])]),
 positions:ids.map((a,i)=>['Cửa '+a,'T = '+pairs[i][1]+' / '+pairs[i][0]+' = '+fm(100*pairs[i][1]/pairs[i][0])+'%.']),
 mark:ask('Đặt thước vào cửa có độ hấp thụ lớn nhất.',ans,'Cửa '+q+' chỉ cho qua '+r[1]+'/'+r[0]+' = '+fm(100/loss)+'%. Tới / ra bằng '+loss+', nên A = '+fm(Math.log10(loss))+'.','So bằng tỷ lệ. Một mức ra nhỏ cũng có thể do mức tới nhỏ.'),
 calc:snum('Theo đúng bảng, độ hấp thụ của cửa '+hit+' bằng bao nhiêu?',val,'A','Tới / ra bằng '+x[0]+'/'+x[1]+' = '+fm(x[0]/x[1])+'. Đọc logarit thập phân của tỷ số này, được A ≈ '+fm(val,2)+'.','Chia mức tới cho mức ra trước. Độ hấp thụ không mang đơn vị.',2),
 judge:card('Dòng nào giữ đúng giới hạn của báo cáo?', ['Nhìn được sự suy giảm, chưa biết riêng chất nào góp vào.','Bảng chỉ chứa hai mức công suất tương ứng ở một bước sóng.'],['Ô có A lớn nhất cũng là ô có độ tinh sạch cao nhất.','Chưa có thông tin về các chất cùng góp vào số đo.'],['Hai ô bằng A thì phải có thành phần hóa học trùng nhau.','Cùng tỷ lệ ánh sáng truyền qua có thể có nhiều nguyên nhân.'],'Muốn kết luận về thành phần cần bằng chứng có khả năng phân biệt chúng.',v+1),
 turn:snum('Bản sao nhân cả hai số của cửa '+q+' lên ba lần. Lúc này phần trăm truyền qua là bao nhiêu?',100/loss,'%','T mới là '+3*r[1]+'/'+3*r[0]+' = '+fm(100/loss)+'%. Hệ số nhân chung triệt tiêu.','Chú ý đề đã chuyển từ A sang 100 × T.',1),
 note:'Viết lại nhận xét cho một bạn chỉ nhìn cột mức ra. Chỉ ra đại lượng nào cần giữ khi thay thang đo.',
 sample:'Cửa '+q+' có tỷ lệ ra trên tới thấp nhất, '+fm(100/loss)+'%, nên A lớn nhất. Nhân hai cột cùng hệ số sẽ giữ tỷ lệ. Một mức A đơn lẻ chưa đủ để đánh giá độ tinh sạch.',
 ref:['IUPAC Gold Book · Absorbance, định nghĩa theo tỷ số công suất','https://goldbook.iupac.org/terms/view/A00028']
 }
});
add(2,v=>{
 const refs=[1600,800,400,200,100],mids=[1,2,0],j=mids[v],X=2*j+1,hi=refs[j],lo=refs[j+1],op=refs[j+2],Y=i=>66+i*32;
 let b=rc(35,39,322,315,'gel',10)+t(114,27,'Thang')+t(216,27,'P')+t(311,27,'R')+t(464,27,'Mốc (bp)');
 for(let k=0;k<5;k++)b+=rc(79,Y(2*k)-4,68,8,'band',3)+ln(150,Y(2*k),350,Y(2*k),'gel-line',1.5,'4 5')+ln(366,Y(2*k),393,Y(2*k),'sub',1.8)+t(470,Y(2*k)+6,fm(refs[k]),'ink',20);
 b+=rc(180,Y(X)-5,72,10,'band',4)+rc(275,Y(X)-5,72,10,'faint-band',4)+rc(275,Y(2*j+4)-5,72,10,'band',4);
 for(let k=0;k<9;k++)b+=focus(k,20,Y(k)-14,520,28);
 const labels=Array.from({length:9},(_,i)=>[i%2?'Khe '+((i+1)/2):fm(refs[i/2])+' bp',(i%2?'Giữa '+fm(refs[(i-1)/2])+' và '+fm(refs[(i+1)/2])+' bp.':'Ngang mốc '+fm(refs[i/2])+' bp.')+(i===X?' Có vệt ở cả P và R.':i===2*j+4?' R có một vệt.':'')]);
 return {
 intro:'Bạn nhận một ảnh gel minh họa đã ghi xong. Hai cột P và R có một vệt nằm ngang nhau nhưng độ sáng khác nhau. Hãy tách riêng thông tin về vị trí và thông tin về danh tính.',
 guide:'Ở thang bên trái, số cặp base (bp) giảm một nửa sau mỗi khoảng bằng nhau. Đường chấm đánh dấu mốc, còn khe nằm giữa hai đường. Báo cáo bằng khoảng khi thiếu mô hình nội suy.',
 fig:chart('Thang kích thước và hai cột vệt','Thang có năm vạch. P có một vệt. R có một vệt mờ cùng hàng với P và một vệt thấp hơn.',b,376),
 data:scope([['Hàng từ trên','Thang (bp)','P','R'],...labels.map((_,i)=>[i+1,i%2?'Giữa mốc':refs[i/2],i===X?'Sáng':'—',i===X?'Mờ':i===2*j+4?'Sáng':'—'])]),
 positions:labels,
 mark:ask('Đặt thước qua vệt xuất hiện ở cả P và R.',X,'Vệt chung rơi giữa mốc '+hi+' và '+lo+' bp. Sắc độ hai vệt khác nhau nhưng tọa độ theo chiều dọc trùng nhau.','Tìm cùng hàng ngang, kể cả khi độ sáng khác nhau.'),
 calc:snum('Cận dưới của khoảng chứa vệt P là bao nhiêu?',lo,'bp','Hai số ở hai phía là '+hi+' và '+lo+' bp. Cận dưới xét theo kích thước là số nhỏ hơn.','Dóng ngang hai mốc gần nhất, đọc số nhỏ hơn.',0),
 judge:card('Cách ghi chú thích nào được ảnh hỗ trợ?', ['P và R có tín hiệu cùng vùng kích thước, R còn một vệt khác.','Vệt thứ hai của R ngang mốc '+op+' bp.'],['Hai vệt cùng ngang xác nhận hai trình tự giống từng ký tự.','Đồng vị trí không cho biết thứ tự ký tự.'],['Vệt mờ phải ứng với đoạn ngắn hơn vệt sáng dù cùng hàng.','Kích thước trong bài đọc theo vị trí, không theo độ sáng.'],'Một vùng kích thước có thể chứa nhiều phân tử khác danh tính.',v+2),
 turn:snum('Giả sử mất nhãn ở ngay dưới vệt P, vị trí vệt vẫn nguyên. Cận dưới gần nhất còn đọc được là bao nhiêu?',op,'bp','Mốc nhỏ tiếp theo là '+op+' bp. Khoảng bao trở nên rộng hơn do mất một nhãn.','Chỉ dùng những nhãn còn đọc được. Đừng giả định đã biết số ở dòng bị xóa.',0),
 note:'Viết một câu mô tả cả hai cột, thêm một điều chưa suy ra về hai vệt cùng hàng.',
 sample:'P và R đều có một vệt trong khoảng '+lo+'–'+fm(hi)+' bp. R còn một vệt ngang '+op+' bp. Danh tính của hai vệt ngang nhau chưa được xác định.',
 ref:['NHGRI · Electrophoresis, cách hiểu vị trí vệt','https://www.genome.gov/genetics-glossary/Electrophoresis']
 }
});
add(3,v=>{
 const qs=[[30,20,10,20,30,20],[20,30,20,30,10,30],[30,10,20,20,20,30]][v],at=qs.indexOf(10),xs=i=>72+i*83,ys=s=>244-1.88*s;
 const values=qs.map((q,i)=>q===10?[83,79]:i%2?[7,80+i*2]:[91-3*i,6]);
 let b=keys([[61,'Kênh tím','plum','line'],[299,'Kênh xanh','jade','line']],30);
 for(let y of [0,50,100])b+=ln(40,ys(y),530,ys(y))+t(32,ys(y)+5,y,'sub',16,'end');
 for(let k=0;k<2;k++){
  let series=Array.from({length:481},(_,i)=>{
   let x=40+1.02*i;
   let value=values.reduce((s,a,j)=>s+a[k]*Math.exp(-Math.pow((x-xs(j)-(k===0?-3:3))/(j===at?16:12),2)),0);
   return [x.toFixed(1),ys(value).toFixed(1)]
  });b+=path(series,k?'jade':'plum',3.8,k?'9 3':'')
 }
 let total=qs.reduce((s,a)=>s+Math.pow(10,-a/10),0),copies=[10,100,20][v];
 for(let i=0;i<qs.length;i++)b+=t(xs(i),272,'S'+(i+1),'ink',19)+box(xs(i)-32,289,64,41,'Q'+qs[i],'blue',18)+focus(i,xs(i)-36,43,72,299);
 return {
 intro:'Trong báo cáo đọc tín hiệu, có một vị trí người biên tập để ngỏ. Bạn được xem hai kênh màu của một ví dụ đã lược giản. Tên S1 đến S6 chỉ đánh dấu vị trí, không mã hóa một chuỗi sinh học.',
 guide:'Bài cho sẵn xác suất sai của mỗi ký tự. Q10 ứng với 0,1, Q20 với 0,01 và Q30 với 0,001. Cộng các xác suất để được số lỗi kỳ vọng. Điểm Q trên phiếu đã được cung cấp riêng, không suy từ độ cao của hai đường.',
 fig:chart('Đường tín hiệu hai kênh và sáu điểm Q','Hai kênh cùng nổi rõ ở một vị trí. Mỗi vị trí có điểm Q ở bên dưới.',b,356),
 data:scope([['Vị trí','Đỉnh tím','Đỉnh xanh','Q'],...qs.map((q,i)=>['S'+(i+1),...values[i],q])]),
 positions:qs.map((q,i)=>['S'+(i+1),'Tím '+values[i][0]+', xanh '+values[i][1]+' đơn vị hình. Điểm Q'+q+'.']),
 mark:ask('Tìm vị trí có hai đỉnh cao sát nhau và điểm Q thấp nhất.',at,'Tại S'+(at+1)+', hai đỉnh 83 và 79 sát nhau, bảng ghi Q10. Có lý do để giữ lại dấu chưa chắc chắn.','Một đỉnh cao riêng lẻ chưa đủ. Nhìn cả hai đường rồi kiểm tra hàng Q.'),
 calc:snum('Trên cả sáu vị trí, số ký tự sai kỳ vọng là bao nhiêu?',total,'ký tự','Cộng '+qs.map(q=>fm(10**(-q/10))).join(' + ')+' = '+fm(total)+'. Đây là kỳ vọng nên có thể nhỏ hơn một.','Tính tổng xác suất, không lấy trung bình điểm Q. Ghi đến ba số thập phân.',3),
 judge:card('Nếu riêng phần này của hồ sơ không có ký tự sai, kết luận nào hợp lý?', ['Một quan sát không lỗi vẫn phù hợp với kỳ vọng vừa tính.','Kỳ vọng tóm tắt qua nhiều trường hợp, không bắt mỗi trường hợp có đúng từng ấy lỗi.'],['Một quan sát không lỗi chứng minh Q10 phải đổi thành Q30.','Mức độ chắc chắn trước khi biết kết quả khác việc ký tự ấy thực tế đúng hay sai.'],['Không có lỗi nghĩa là sáu giá trị Q đều bằng xác suất 0.','Mỗi giá trị Q biểu diễn xác suất dự kiến trên một thang logarit.'],'Mức tin cậy và sự kiện thực sự xảy ra là hai đối tượng khác nhau.',v+4),
 turn:snum('Một phụ lục khác có '+copies+' vị trí, tất cả đều Q20. Kỳ vọng có bao nhiêu ký tự sai?',copies/100,'ký tự','Mỗi vị trí góp 0,01 nên tổng bằng '+copies+' × 0,01 = '+fm(copies/100)+'.','Dùng đúng Q20 của phụ lục mới.',2),
 note:'Giải thích vì sao giữ ký hiệu chưa chắc chắn ở một điểm mà vẫn có thể tính kỳ vọng cả hàng.',
 sample:'Hai đỉnh tại S'+(at+1)+' gần nhau và Q chỉ bằng 10. Sáu điểm Q cho tổng xác suất sai '+fm(total)+'. Đó là số ký tự sai kỳ vọng, không cho biết chắc ký tự nào sai.',
 ref:['Illumina · Understanding Quality Scores, thang Q và xác suất sai','https://assets.illumina.com/content/dam/illumina-marketing/documents/products/technotes/technote_understanding_quality_scores.pdf#page=1']
 }
});
add(4,v=>{
 const A=[[1,3,1,2,3,2,3,1,2,2],[2,2,3,3,2,1,1,2,1,3],[3,2,1,2,2,2,3,1,1,3]][v],B=[[2,4,3,0,1,1,3,2,2,2],[2,3,3,1,4,0,0,2,3,2],[1,0,0,0,3,4,3,3,2,4]][v];
 let b=keys([[93,'Bản A','jade'],[283,'Bản B','blue'],[427,'Trống','rust','cross']],30),x=i=>81+48*i;
 for(let i=0;i<10;i++){
  b+=t(x(i),64,i+1,'ink',18);
  [A,B].forEach((s,k)=>{
   const col=k?'blue':'jade',low=k?312:172;
   for(let j=0;j<4;j++)b+=rc(x(i)-18,low-21*(j+1),36,17,j<s[i]?col:'empty',3);
   if(!s[i])b+=ln(x(i)-8,low-21,x(i)+8,low-6,'rust',3)+ln(x(i)-8,low-6,x(i)+8,low-21,'rust',3);
   b+=t(x(i),low+20,s[i],col,18)
  });
  b+=focus(i,x(i)-22,42,44,303)
 }
 b+=t(30,136,'A','jade',24)+t(30,277,'B','blue',24)+ln(15,210,542,210);
 const at=B.indexOf(0),non=B.filter(x=>x).length,min2=B.filter(x=>x>=2).length;
 return {
 intro:'Hai bản đồ đều ghi độ sâu trung bình 2× trên mười vị trí. Một bạn nhận xét rằng bản đồ nào cũng đủ thông tin ở mọi vị trí. Dùng các khối màu để kiểm tra nhận xét ấy.',
 guide:'Mỗi khối màu ứng với một lần xuất hiện tại vị trí tương ứng. Độ sâu trung bình lấy tổng số khối chia 10. Phần được phủ đếm số cột đạt ngưỡng rồi cũng chia 10.',
 fig:chart('Độ sâu tại mười vị trí','Hai hàng gồm mười cột. Mỗi khối là một lần xuất hiện, dấu chéo đánh dấu cột có độ sâu bằng không.',b,362),
 data:scope([['Vị trí','Độ sâu A','Độ sâu B'],...B.map((e,i)=>[i+1,A[i],e])]),
 positions:B.map((z,i)=>['Vị trí '+(i+1),'Trên A có '+A[i]+' khối, trên B có '+z+' khối.']),
 mark:ask('Đi từ trái qua phải và đặt thước vào vị trí trống đầu tiên của B.',at,'Vị trí '+(at+1)+' trên B có số 0, còn trên A có '+A[at]+' khối. Nhận xét bao phủ mọi vị trí không đúng với B.','Hãy xét hàng dưới và chọn khoảng trống đầu tiên, kể cả khi còn khoảng trống về sau.'),
 calc:snum('Bao nhiêu phần trăm số vị trí của B có độ sâu ít nhất 1×?',non*10,'%','Có '+non+' trong mười cột B chứa khối màu nên tỷ lệ là '+non*10+'%.','Đếm cột, đừng cộng số khối.',0),
 judge:card('Bằng cách nào hai số trung bình vẫn cùng bằng 2×?', ['Cả hai có 20 khối, B dồn nhiều khối vào một số cột.','Tổng vẫn như nhau dù vị trí các khối khác nhau.'],['Vị trí trống tự động được bù bởi ký tự ở bản đồ A.','Hai bảng là hai đối tượng riêng, chưa có căn cứ điền phần thiếu.'],['Độ sâu 2× bắt buộc mỗi cột trong cả hai hình có hai khối.','Đó là nhầm giữa trung bình toàn vùng và từng vị trí.'],'Tổng và phân bố cần được đọc riêng.',v+5),
 turn:snum('Đổi ngưỡng thành ít nhất 2×. Giữ nguyên tất cả số liệu. Bao nhiêu phần trăm vị trí của B còn đạt?',min2*10,'%','Các cột '+B.flatMap((z,i)=>z>=2?[i+1]:[]).join(', ')+' có từ hai khối trở lên, tổng '+min2+'/10.','Loại thêm những cột chỉ có đúng một khối.',0),
 note:'Viết hai con số phân biệt A và B dù đều sâu trung bình 2×. Nhớ ghi rõ ngưỡng.',
 sample:'Cùng tổng 20 trên mười cột. Ở ngưỡng 1×, A phủ 100% và B phủ '+non*10+'%. Ở ngưỡng 2×, B còn '+min2*10+'%. Việc thiếu thông tin ở một vị trí khác với khẳng định đặc điểm nào đó không tồn tại.',
 ref:['Biostatistical Aspects of Whole Genome Sequencing Studies · Breadth và depth','https://pmc.ncbi.nlm.nih.gov/articles/PMC12859534/']
 }
});
})();

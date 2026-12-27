'use strict';
(()=>{
const {fm,seq,t,rc,dot,ln,path,marker,hl,focus,box,keys,scope,ask,chart,snum,card,scenario}=SoLieu;
const add=(n,f)=>scenario('CH3359',n,f);
add(1,v=>{
 const a=[[[60,20],[40,20],[90,10],[72,18]],[[72,24],[90,10],[45,15],[48,24]],[[45,30],[64,16],[70,14],[80,20]]][v];
 const wet=a.map(([d,w])=>w/(w+d)),k=wet.indexOf(Math.max(...wet)),names=['An','Bình','Chi','Đào'],[d,w]=a[k],who=names[k],extra=[3,5,2][v];
 let b=keys([[100,'Chất khô','jade'],[327,'Nước','blue']],31);
 for(let i=0;i<=5;i++)b+=ln(91+i*70,61,91+i*70,304,'rule',1.2,'3 4')+t(91+i*70,331,i*20,'sub',17);
 b+=t(478,331,'g','sub',18);
 a.forEach(([D,W],i)=>{
  const y=88+60*i;
  b+=t(71,y+6,names[i],'ink',19,'end')+rc(91,y-18,D*3.5,36,'jade',3)+rc(91+D*3.5,y-18,W*3.5,36,'blue',3)+t(91+D*1.75,y+6,D,'on',18)+t(91+D*3.5+W*1.75,y+6,W,'on',17)+t(495,y+6,(D+W)+' g','ink',18)+focus(i,7,y-25,545,50)
 });
 return {
 intro:'Bốn phiếu thành phần của một kho ngũ cốc đã có số quy ước về phần khô và nước. Người lập bảng quên cột tỷ lệ. Một bạn đề nghị chỉ so chiều dài phần màu xanh dương.',
 guide:'Thanh dài biểu diễn toàn bộ khối lượng. Tỷ lệ nước trên cơ sở ướt chia lượng nước cho tổng. Trên cơ sở khô, mẫu số chỉ còn phần chất khô. Cả hai cách đều có thể ghi bằng phần trăm.',
 fig:chart('Khối lượng của bốn phần hạt','Các thanh nằm trên cùng thước gam. Màu lục chỉ khối lượng khô, màu xanh dương chỉ khối lượng nước.',b,351),
 data:scope([['Phiếu','Khô (g)','Nước (g)','Tổng (g)'],...a.map(([D,W],i)=>[names[i],D,W,D+W])]),
 positions:a.map(([D,W],i)=>[names[i],'Khô '+D+' g. Nước '+W+' g. Tổng '+(D+W)+' g.']),
 mark:ask('Đặt thước vào phiếu có phần trăm nước trên cơ sở ướt cao nhất.',k,'Kết quả từ trên xuống là '+wet.map(z=>fm(z*100,2)+'%').join(', ')+'. Phiếu '+who+' lớn nhất.','So độ dài phần nước với cả thanh của chính nó, tránh so riêng số gam.'),
 calc:snum('Trên phiếu '+who+', tỷ lệ nước theo cơ sở khô là bao nhiêu phần trăm?',100*w/d,'%','Nước / khô = '+w+'/'+d+' = '+fm(100*w/d,2)+'%. Nếu chia cho '+(d+w)+' g thì bạn đã chuyển sang cơ sở ướt.','Mẫu số chỉ gồm phần lục.',2),
 judge:card('Có thể rút ra điều gì nếu đổi mọi phiếu sang cơ sở khô?', ['Thứ tự theo tỷ lệ nước vẫn giữ nguyên.','Với phần ướt p, tỷ số theo chất khô là p/(1 − p). Tỷ số này tăng cùng p trong khoảng đang xét.'],['Phiếu nhiều gam nước nhất luôn có tỷ lệ lớn nhất.','Lượng nước và tỷ lệ nước dùng thông tin khác nhau về khối lượng.'],['Mỗi tỷ lệ sẽ giảm đi vì vừa bỏ bớt một phần ở mẫu số.','Giữ tử dương và giảm mẫu số dương thì tỷ lệ sẽ tăng.'],'Mẫu số khác làm con số thay đổi có quy luật, không làm đổi thành phần của phiếu.',v+2),
 turn:snum('Một phiếu khác có cùng tỷ lệ ướt như '+who+' nhưng tổng khối lượng là '+extra*(d+w)+' g. Có bao nhiêu gam nước?',extra*w,'g','Phần mới gấp '+extra+' lần khối lượng, cùng tỷ lệ nên nước cũng gấp '+extra+' lần, bằng '+extra*w+' g.','Sử dụng phân số nước / tổng ban đầu trước khi làm tròn.',0),
 note:'Giải thích thế nào là cùng phần nước mà trên hai phiếu lại có hai số phần trăm. Nêu rõ mẫu số.',
 sample:'Cùng '+w+' g nước ở dòng '+who+', chia cho '+(d+w)+' g vật liệu được '+fm(100*wet[k],2)+'% theo cơ sở ướt. Chia cho '+d+' g chất khô được '+fm(100*w/d,2)+'% theo cơ sở khô.',
 ref:['Kansas State University · Drying and Handling of Grain, cơ sở ướt và khô','https://entomology.k-state.edu/doc/finished-chapters/s156-ch-10-drying-and-handling-mar5.pdf#page=13']
 }
});
add(2,v=>{
 const a=[[12,16,20,32,18,15,14,17,16],[10,11,15,18,23,29,16,12,10],[19,27,16,14,10,13,20,21,20]][v];
 const s=a.map((z,i)=>i%2?null:z),m=Math.max(...a),tall=a.indexOf(m),M=Math.max(...s.filter(x=>x!=null)),extra=[3,4,2][v];
 let b=keys([[54,'Bản đầy đủ','plum','line'],[293,'Bản rút gọn','jade','dot']],33),x=i=>65+i*55,y=v=>287-v*6.1;
 for(let q of [0,10,20,30])b+=ln(53,y(q),532,y(q),'rule',1.2)+t(40,y(q)+6,q,'sub',18,'end');
 b+=path(a.map((y0,i)=>[x(i),y(y0)]),'plum',3.5);
 a.forEach((n,i)=>{
  b+=dot(x(i),y(n),5,'plum')+'<g class="raised">'+t(x(i),y(n)-21,n,'plum',19)+'</g>'+t(x(i),319,'T'+i,'ink',18);
  if(s[i]!=null)b+=dot(x(i),y(n),9,'trans','jade',4);
  b+=focus(i,x(i)-24,53,48,284)
 });
 const pair=[tall-1,tall+1],ave=(a[pair[0]]+a[pair[1]])/2;
 return {
 intro:'Trong cùng một báo cáo, biểu đồ chính dùng chín dòng và bản tóm tắt chỉ giữ các mốc chẵn. Hai người đọc ghi hai cực đại khác nhau. Tìm xem phần khác nhau đến từ đâu.',
 guide:'Đường tím nối các số đã ghi để dẫn mắt. Vòng xanh chỉ những số được giữ trong phụ lục ngắn. Trục dọc dùng đơn vị quy ước. Khoảng giữa hai mốc không có thêm quan sát nào.',
 fig:chart('Hai danh sách số đã ghi','Đường tím đi qua chín điểm của bảng gốc. Năm điểm tại các mốc chẵn được khoanh xanh.',b,354),
 data:scope([['Mốc','Bảng gốc','Tóm tắt'],...a.map((z,i)=>['T'+i,z,s[i]??'Bỏ qua'])]),
 positions:a.map((z,i)=>['T'+i,'Bản đầy đủ ghi '+z+'. '+(s[i]==null?'Bản ngắn không có dòng này.':'Cả hai bản giữ cùng số.')]),
 mark:ask('Đặt thước tại mốc làm cực đại của bản đầy đủ cao hơn bản tóm tắt.',tall,'T'+tall+' có số '+m+' nhưng không thuộc những mốc được giữ ở bản ngắn.','Tìm điểm tím cao nhất, kiểm tra xem có vòng xanh không.'),
 calc:snum('Cực đại quan sát trong hai bản chênh nhau bao nhiêu?',m-M,'đơn vị','Hiệu là '+m+' − '+M+' = '+(m-M)+'. Lấy cực đại riêng từng bản, không so hai giá trị ở một mốc.','Số lớn nhất của bản ngắn phải thuộc điểm có vòng xanh.',0),
 judge:card('Từ hai bản ghi này, có thể kết luận gì về mốc giữa hai dòng của bảng gốc?', ['Chưa xác định được giá trị giữa hai mốc từ các điểm riêng lẻ.','Đường nối là một cách minh họa. Cần giả định thêm để dùng nó làm mô hình biến thiên.'],['Tại mọi thời điểm, chắc chắn không có giá trị vượt '+m+'.','Số cao nhất đã thấy chỉ ràng buộc các điểm đã ghi.'],['Nối thẳng luôn khôi phục chính xác phần dữ liệu chưa có.','Nhiều đường cong có thể cùng đi qua hai đầu mút.'],'Cực đại trong bản ghi và cực đại của tín hiệu liên tục là hai đại lượng khác nhau.',v+3),
 turn:snum('Nếu thay số ở T'+tall+' bằng trung bình cộng hai mốc kề, con số thay thế thấp hơn số gốc bao nhiêu?',m-ave,'đơn vị','Giá trị thay thế là ('+a[pair[0]]+' + '+a[pair[1]]+')/2 = '+fm(ave)+'. Chênh '+fm(m-ave)+'.','Dùng hai mốc thuộc hai phía của điểm bị bỏ. Có thể ra số lẻ.',1),
 note:'Viết nhận xét giải thích hai cực đại và chỉ rõ giới hạn của đường nối giữa các điểm.',
 sample:'Bản tóm tắt bỏ T'+tall+' nên chỉ còn cực đại '+M+', thấp hơn bảng gốc '+(m-M)+' đơn vị. Chưa biết giá trị giữa các lần ghi, nên chưa thể thay từ “đã ghi” bằng “đã từng đạt”.',
 ref:['Open University · Sampling a continuous-time signal, mẫu rời rạc','https://www.open.edu/openlearn/science-maths-technology/electronic-applications/content-section-3.3']
 }
});
add(3,v=>{
 const picture=['..OO...O.. .OO?....O. .....??..O ..OOO?..O. .O.???.?.. ...OOO..O. ...O...OO. O...??.... OO....OO.. .O.O......','....OO?... O?....OO.. OO...O..O. ..?O...... .OOO..OO.. ......??.. O?...OOO.. OO????.O.. ...O.OO... .OO..?...O','..?...OO.. .O???O..O. ..O???..?O O...OO.?.. ....OOO... ...OO..O.. ....O?.OO. .??.O...O. OO..O..OO. OOO.O...?.'][v].split(' ');
 const groups=picture.map(row=>[...['O','?']].map(k=>row.split(k).length-1));
 const certain=groups.reduce((s,z)=>s+z[0],0),open=groups.reduce((s,z)=>s+z[1],0),great=Math.max(...groups.map(z=>z[1])),idx=groups.findIndex(z=>z[1]===great);
 const known=[4,2,5][v],exact=[3,1,2][v];
 let b=keys([[37,'Lỗ chắc chắn','blue'],[225,'Viền chưa rõ','rust'],[414,'Khung','sand']],30);
 for(let i=0;i<10;i++){
  const y=56+i*32;
  b+=t(81,y+21,'H'+(i+1),'ink',18,'end');
  for(let j=0;j<10;j++){
   const x=105+j*33;
   b+=rc(x,y,30,29,'sand',4);
   if(picture[i][j]==='O')b+=dot(x+15,y+14.5,12,'blue');
   if(picture[i][j]==='?')b+=rc(x,y,30,29,'rust-t',5,'rust')+t(x+15,y+21,'?','rust',19);
  }
  b+=t(493,y+21,groups[i][0]+' / '+groups[i][1],'ink',18)+focus(i,26,y-1.5,511,32)
 }
 b+=t(491,399,'Lỗ / viền','sub',16);
 return {
 intro:'Trên lát cắt minh họa, một số ô ven lỗ có màu khó phân biệt. Nếu buộc tất cả chúng thành một nhóm, người đọc sẽ tưởng kết quả chính xác hơn khả năng của hình.',
 guide:'Mỗi ô đại diện cho 1% diện tích trong khung đã chọn của lát A. Đếm trọn mỗi ô có hình tròn như một ô lỗ. Hình tròn chỉ là ký hiệu. Dấu hỏi là ô viền còn thiếu dữ kiện.',
 fig:chart('Một trăm ô của ảnh lát bánh','Mỗi hàng ghi hai số, số ô chắc chắn thuộc lỗ và số ô chưa rõ.',b,418),
 data:scope([['Hàng','Ô lỗ','Ô viền','Ô khung'],...groups.map(([a,d],j)=>['H'+(j+1),a,d,10-a-d])]),
 positions:groups.map(([a,d],i)=>['Hàng '+(i+1),a+' ô lỗ, '+d+' ô viền, '+(10-a-d)+' ô khung.']),
 mark:ask('Tìm hàng có nhiều ô chưa phân loại nhất.',idx,'H'+(idx+1)+' có '+great+' dấu hỏi. Hàng có nhiều ô lỗ nhất chưa chắc là hàng chưa rõ nhiều nhất.','Tìm dấu hỏi hoặc so số thứ hai ở từng dòng.'),
 calc:snum('Cận trên cho tỷ lệ diện tích lỗ của cả ảnh là bao nhiêu phần trăm?',certain+open,'%','Đã có '+certain+' ô lỗ. Nếu cả '+open+' ô viền cũng là lỗ thì tối đa có '+(certain+open)+' ô trên 100.','Cận trên bao gồm cả khả năng mọi dấu hỏi đều thuộc lỗ.',0),
 judge:card('Lát B có đúng '+(certain+Math.floor(open/2))+'% diện tích lỗ. Điều gì có thể kết luận khi so với lát A trên hình?', ['Còn cả khả năng A lớn hơn lẫn nhỏ hơn B.','Tỷ lệ của B nằm bên trong khoảng từ '+certain+'% tới '+(certain+open)+'% của A.'],['A có ít lỗ hơn B vì chỉ đếm ô đã tô tròn.','Số chắc chắn thuộc lỗ mới cho cận dưới của A.'],['A có nhiều lỗ hơn B vì có thể cộng toàn bộ ô viền.','Cận trên cho biết khả năng tối đa, không khẳng định giá trị thực.'],'Giữ riêng số đo trên một lát và suy đoán về cả ổ bánh.',v+4),
 turn:snum('Có thêm '+known+' ô viền được xác nhận. Trong đó '+exact+' ô thuộc lỗ, còn lại thuộc khung. Khoảng tỷ lệ mới rộng mấy điểm phần trăm?',open-known,'điểm %','Chỉ còn '+open+' − '+known+' = '+(open-known)+' ô chưa rõ. Cận dưới mới là '+(certain+exact)+'%, cận trên mới là '+(certain+open-known+exact)+'%.','Độ rộng phụ thuộc vào số ô chưa rõ còn lại.',0),
 note:'Ghi một kết quả bằng khoảng. Giải thích tại sao chưa thể chuyển tỷ lệ diện tích thành số lượng khoang trong cả ổ.',
 sample:'Tỷ lệ diện tích lỗ của lát A nằm từ '+certain+'% đến '+(certain+open)+'% trước khi bổ sung dữ kiện. Nhiều ô có thể nằm trong một khoang liên thông. Một lát cũng chưa mô tả đầy đủ cấu trúc ba chiều.',
 ref:['Porous Crumb Structure of Leavened Baked Products · Đo cấu trúc ruột bánh','https://pmc.ncbi.nlm.nih.gov/articles/PMC6098858/']
 }
});
add(4,v=>{
 const a=[[[3,5,3],[4,3,8],[6,6,6],[1,7,7],[8,6,5],[3,6,4]],[[6,5,6],[2,8,4],[4,3,8],[7,5,4],[3,5,3],[5,5,6]],[[5,7,4],[2,2,3],[6,7,5],[5,6,5],[3,8,6],[2,5,8]]][v];
 const diff=a.map(([x,y])=>y-x),id=diff.indexOf(Math.max(...diff)),plus=diff.filter(z=>z>0).length,above=a.filter(z=>z[1]>=6).length;
 const x=s=>80+(s-1)*48;
 let b=keys([[59,'Thích A','plum','dot'],[232,'Thích B','jade'],[383,'Mức ngọt B','rust','cross']],34);
 for(let j=1;j<=9;j++)b+=ln(x(j),79,x(j),397,'rule',1.3,'3 6')+t(x(j),68,j,'sub',18);
 a.forEach(([p,q,z],i)=>{
  let y=103+i*53;
  b+=t(36,y+6,'P'+(i+1),'ink',18)+ln(x(p),y-14,x(q),y,'sub',2.3)+dot(x(p),y-14,6,'plum')+rc(x(q)-6,y-6,12,12,'jade',2)+ln(x(z)-4.5,y+10,x(z)+4.5,y+19,'rust',2.75)+ln(x(z)+4.5,y+10,x(z)-4.5,y+19,'rust',2.75)+focus(i,8,y-24,536,48)
 });
 return {
 intro:'Sáu người đã đánh giá hai mẫu đồ uống giả định. Có hai loại điểm trên thang 1–9. Mức ưa thích được ghi cho cả A và B. Cường độ ngọt cảm nhận chỉ được ghi cho B.',
 guide:'Mỗi hàng thuộc một người. Theo đoạn nối từ chấm tròn tới hình vuông để đọc sự đổi điểm ưa thích. Dấu chéo ở cùng hàng trả lời câu hỏi khác. So chênh lệch điểm theo quy ước của bài, không coi chênh lệch là tỷ lệ cảm giác.',
 fig:chart('Điểm theo từng cặp phiếu','Chấm là thích A, vuông là thích B. Dấu chéo chỉ cường độ ngọt của B.',b,415),
 data:scope([['Phiếu','Thích A','Thích B','Ngọt B'],...a.map((row,i)=>['P'+(i+1),...row])]),
 positions:a.map(([x,y,z],i)=>['P'+(i+1),'Thích A '+x+', thích B '+y+', cường độ ngọt B '+z+'.']),
 mark:ask('Chọn người có mức tăng điểm ưa thích lớn nhất từ A sang B.',id,'P'+(id+1)+' tăng '+diff[id]+' điểm. Hiệu B − A của sáu hàng lần lượt là '+diff.join(', ')+'.','Tìm dịch chuyển sang phải nhiều nhất từ chấm tới ô vuông. Bỏ qua dấu chéo.'),
 calc:snum('Có bao nhiêu người cho B điểm ưa thích cao hơn A?',plus,'người','Các phiếu '+diff.flatMap((z,j)=>z>0?['P'+(j+1)]:[]).join(', ')+' đều có B − A dương.','Điểm bằng nhau không tính vào nhóm tăng.',0),
 judge:card('Hồ sơ có trả lời được ai thấy B ngọt hơn A không?', ['Chưa, thiếu cột cường độ ngọt của A.','Cảm giác mạnh và mức độ thích là hai đại lượng riêng.'],['Có, so ngay dấu chéo của B với chấm tròn của A.','Đó là hai câu hỏi khác nhau cho cùng một người.'],['Có, cứ tăng mức thích thì độ ngọt chắc chắn tăng.','Tăng mức thích chưa xác nhận tăng mức ngọt.'],'Cần hai giá trị cùng loại, có mã người khớp nhau, để so cảm nhận trong từng cặp.',v+5),
 turn:snum('Đổi câu hỏi thành số người cho B ít nhất 6 điểm ưa thích. Kết quả bằng bao nhiêu?',above,'người','Lúc này chỉ đọc cột thích B, gồm '+a.map(z=>z[1]).join(', ')+'. Có '+above+' điểm từ 6 trở lên.','Đọc riêng các ô vuông, tính cả điểm đúng 6.',0),
 note:'Viết hai câu nhận xét, một về chênh lệch ưa thích và một về giới hạn khi nói đến độ ngọt.',
 sample:'Trong sáu cặp, '+plus+' người cho B điểm thích cao hơn. Không biết ai thấy B ngọt hơn A vì thiếu cường độ của A. Sáu phiếu cũng chưa đủ để mô tả mọi người dùng.',
 ref:['Finding the Sweet Spot · Cường độ cảm nhận và mức độ ưa thích','https://pmc.ncbi.nlm.nih.gov/articles/PMC8634475/']
 }
});
})();

'use strict';
(()=>{
const {fm,seq,t,rc,dot,ln,path,marker,hl,focus,box,keys,scope,ask,chart,snum,card,scenario}=SoLieu;
const add=(n,f)=>scenario('CH3399',n,f);
add(1,v=>{
 const [a,b]=[[[3,4,9,14,10,8],[8,9,12,16,14,12]],[[6,10,15,11,9,8],[10,13,14,16,13,11]],[[4,6,8,13,15,11],[7,8,11,13,16,14]]][v];
 const peak=z=>Math.max(...z),up=z=>peak(z)-z[0],gap=up(a)-up(b),k=a.indexOf(peak(a));
 const x=i=>78+i*84,y=n=>310-14*n;
 let body=keys([[57,'Nhóm A','jade','dot'],[241,'Nhóm B','plum'],[416,'Nền A','blue','line']],32);
 for(let i=0;i<5;i++)body+=ln(54,y(i*4),526,y(i*4))+t(39,y(i*4)+6,i*4,'sub',18,'end');
 body+=ln(57,y(a[0]),529,y(a[0]),'blue',2,'4 5')+path(b.map((n,j)=>[x(j),y(n)]),'plum',3,'7 3')+path(a.map((n,j)=>[x(j),y(n)]),'jade',3);
 for(let j=0;j<6;j++){
  body+=rc(x(j)-8,y(b[j])-8,16,16,'plum',2)+dot(x(j),y(a[j]),6,'jade','white',1.4)+'<g class="raised">'+t(x(j),y(a[j])+(a[j]<=b[j]?30:-18),a[j],'jade',18)+t(x(j),y(b[j])+(a[j]<=b[j]?-18:30),b[j],'plum',18)+'</g>'+t(x(j),342,'T'+j,'ink',18)+focus(j,x(j)-37,45,74,306)
 }
 return {
 intro:'Trên một đồ thị chỉ số kháng thể giả định, nhóm B có đỉnh cao hơn. Một bạn viết rằng đáp ứng tính từ mức ban đầu của B vì thế cũng lớn hơn. Hãy kiểm tra lại trước khi dùng nhận xét đó.',
 guide:'T0 là mức nền riêng của mỗi nhóm. T1 đến T5 là các mốc quan sát quy ước. Mức tăng đến đỉnh lấy giá trị lớn nhất quan sát được trừ T0 của cùng nhóm. Các đơn vị tự đặt chỉ dùng để đọc đồ thị.',
 fig:chart('Chỉ số qua sáu mốc','Chấm tròn và đường liền biểu diễn A, ô vuông và đường ngắt biểu diễn B. Mức nền A được kẻ ngang.',body,365),
 data:scope([['Mốc','Chỉ số A','Chỉ số B'],...a.map((n,j)=>['T'+j,n,b[j]])]),
 positions:a.map((n,j)=>['T'+j,'A ghi '+n+' và B ghi '+b[j]+' đơn vị.']),
 mark:ask('Chọn mốc A có mức cao nhất đã quan sát.',k,'Điểm tròn A cao nhất ở T'+k+', giá trị '+peak(a)+'. Đường nối chỉ dẫn mắt.','Hãy theo riêng đường liền có chấm tròn.'),
 calc:snum('Từ nền tới đỉnh quan sát, chỉ số nhóm A tăng bao nhiêu?',up(a),'đơn vị','Đỉnh trừ nền cùng nhóm bằng '+peak(a)+' − '+a[0]+' = '+up(a)+'.','Nền A là số ghi ở T0, chưa chắc bằng 0.',0),
 judge:card('Phát biểu nào có căn cứ từ hai đường?', ['B đạt đỉnh cao hơn, còn A tăng từ nền nhiều hơn.','A tăng '+up(a)+' đơn vị, B tăng '+up(b)+' đơn vị. Khi nền khác nhau, so đỉnh và so mức tăng cho hai cách xếp hạng.'],['B có đỉnh lớn nên tất yếu tăng nhiều hơn tính từ nền.','B cũng xuất phát ở mức cao hơn A.'],['Đỉnh A thấp hơn là bằng chứng trực tiếp A có nhiều ca bệnh hơn.','Hình không có số ca bệnh hoặc tiêu chí bảo vệ lâm sàng.'],'Một chỉ số miễn dịch riêng lẻ không tự xác lập mức bảo vệ lâm sàng.',v+1),
 turn:snum('Nếu định nghĩa chênh lệch là mức tăng của A trừ mức tăng của B, chênh lệch bằng bao nhiêu?',gap,'đơn vị','B tăng '+peak(b)+' − '+b[0]+' = '+up(b)+'. A trừ B được '+up(a)+' − '+up(b)+' = '+gap+'.','Trừ nền riêng cho hai đường trước khi so sánh.',0),
 note:'Ghi hai thứ hạng có vẻ trái nhau và nêu lý do không suy số ca bệnh từ đồ thị này.',
 sample:'Đỉnh của A là '+peak(a)+', dưới '+peak(b)+' của B. Tăng từ nền thì A cao hơn B '+gap+' đơn vị. Bảng không có kết cục mắc bệnh. Chưa thể thay mức tăng chỉ số bằng hiệu lực.',
 ref:['WHO · Immunological basis for immunization, giới hạn liên hệ giữa kháng thể và miễn dịch','https://iris.who.int/bitstream/handle/10665/329389/WHO-IVB-19.10-eng.pdf#page=53']
 }
});
add(2,v=>{
 const sets=[[[1,3,4,6],[2,4,5,6,7]],[[1,2,3,6,8],[2,3,5,6,7]],[[1,3,4,5,6],[1,2,7,8]]][v];
 const X=sets[0],Y=sets[1],both=X.filter(z=>Y.includes(z)),all=[...new Set(X.concat(Y))].length,one=all-both.length;
 const flag=z=>z?'Có':'—';
 let body=t(80,35,'Hồ sơ')+t(252,35,'Nhãn X')+t(435,35,'Nhãn Y');
 for(let i=1;i<=8;i++){
  const z=44+41*(i-1),x=X.includes(i),y=Y.includes(i);
  body+=rc(28,z+2,500,35,i%2?'weak':'white')+t(80,z+27,'K'+i,'ink',20);
  body+=x?rc(207,z+5,90,31,'jade-t',15,'jade')+t(252,z+27,'K'+i,'jade',18):t(252,z+27,'—','sub',18);
  body+=y?rc(390,z+5,90,31,'blue-t',4,'blue')+t(435,z+27,'K'+i,'blue',18):t(435,z+27,'—','sub',18);
  body+=focus(i-1,20,z,520,39)
 }
 return {
 intro:'Một thư mục học liệu về vaccine có tám bản tóm tắt. Thẻ X và Y đánh dấu hai đích phòng bệnh giả định được nhắc tới. Một bản tóm tắt có thể được lập chỉ mục ở cả hai cột. Bạn cần đếm số hồ sơ để đọc.',
 guide:'Theo cùng mã K dọc theo một hàng. Mã xuất hiện hai lần chỉ cùng một hồ sơ. Số tài liệu có ít nhất một nhãn bằng số lượt nhãn trừ số mã nằm ở cả hai cột.',
 fig:chart('Mã hồ sơ thuộc hai nhóm nhãn','Mỗi hàng là một bản tóm tắt. Trong từng cột, mã có mặt nghĩa là bản tóm tắt có nhắc đích được xét.',body,390),
 data:scope([['Hồ sơ','Nhãn X','Nhãn Y'],...Array.from({length:8},(_,i)=>['K'+(i+1),flag(X.includes(i+1)),flag(Y.includes(i+1))])]),
 positions:Array.from({length:8},(_,i)=>['K'+(i+1),'Nhãn X '+(X.includes(i+1)?'có':'vắng')+', nhãn Y '+(Y.includes(i+1)?'có':'vắng')+'.']),
 mark:ask('Đi từ trên xuống và chỉ ra mã đầu tiên nằm ở cả hai cột.',both[0]-1,'Những hồ sơ có hai nhãn là '+both.map(z=>'K'+z).join(', ')+'. Mã đầu tiên là K'+both[0]+'.','Tìm hàng có cả thẻ bầu dục và thẻ chữ nhật.'),
 calc:snum('Có bao nhiêu hồ sơ riêng mang ít nhất một nhãn?',all,'hồ sơ','Có '+X.length+' lượt X và '+Y.length+' lượt Y, trong đó '+both.length+' hồ sơ bị đếm hai lần. Vậy số riêng là '+X.length+' + '+Y.length+' − '+both.length+' = '+all+'.','Bớt đúng một lần cho mỗi mã trùng.',0),
 judge:card('Một bản ghi có cả X lẫn Y cho phép phát biểu gì?', ['Bản tóm tắt đó nhắc cả hai đích theo quy ước lập chỉ mục.','Mã gắn với tài liệu được đọc.'],['Mọi sản phẩm trong bản ghi đều có đúng hai kháng nguyên.','Đích đề cập trong tài liệu khác với thành phần của từng sản phẩm.'],['Hồ sơ đó là bằng chứng về hai lần tiêm ở một người.','Không có mã người, lịch sử cá thể hay số liều trên bảng.'],'Trước khi đọc một con số, xác định nó đang đếm đích, thành phần, hồ sơ hay người.',v+3),
 turn:snum('Nếu chỉ giữ hồ sơ có đúng một trong hai nhãn, còn lại mấy hồ sơ?',one,'hồ sơ','Lấy '+all+' hồ sơ có ít nhất một nhãn trừ '+both.length+' hồ sơ có hai nhãn, còn '+one+'.','Hồ sơ mang hai nhãn bị loại hẳn. Hồ sơ không mang nhãn nào cũng không thuộc nhóm này.',0),
 note:'Viết chú thích cho bảng, gồm đơn vị đếm, số hồ sơ giao nhau và một giới hạn khi suy sang sản phẩm.',
 sample:'Đơn vị là bản tóm tắt. Có '+both.length+' bản thuộc cả hai đích, tổng '+all+' bản riêng có nhãn. Không dùng số thẻ để suy số thành phần hay lịch tiêm của sản phẩm.',
 ref:['WHO · What’s in a vaccine?, ý nghĩa của thành phần kháng nguyên','https://www.who.int/news-room/feature-stories/detail/how-are-vaccines-developed']
 }
});
add(3,v=>{
 const id=['G17','M28','R34'][v],no=['G71','M82','R43'][v],tag=['G','M','R'][v];
 const records=[
  [[1,0,tag],[3,1,id],[5,2,no],[7,1,no],[9,2,id],[12,1,id]],
  [[1,0,tag],[2,1,no],[4,1,id],[7,2,id],[10,2,no],[11,1,id]],
  [[1,0,tag],[2,1,id],[5,1,id],[6,2,no],[8,1,no],[11,2,id]]
 ][v];
 const type=['Hồ sơ sản phẩm','Phiếu ghi nhận','Quyết định riêng'],col=['plum','blue','jade'],hit=records.findIndex(a=>a[1]===2&&a[2]===id),done=records[hit][0],first=records.find(a=>a[1]===1&&a[2]===id)[0],limit=done-1,count=records.filter(a=>a[0]<=limit&&a[2]===id).length;
 let body=t(79,33,'Ngày')+t(286,33,'Loại giấy tờ')+t(486,33,'Mã');
 body+=ln(79,79,79,332,'rule',3);
 records.forEach(([d,j,k],i)=>{
  const y=76+i*52;
  body+=dot(79,y,19,'white',col[j],2.4)+t(79,y+6,d,col[j],18)+box(163,y-19,246,38,type[j],col[j],19)+t(486,y+6,k,'ink',20)+focus(i,23,y-24,516,48)
 });
 return {
 intro:'Bạn đang đọc một mục lục lưu trữ giả định. Cần biết ngày sớm nhất mục lục đã ghi nhận quyết định riêng cho mã '+id+'. Tài liệu sản phẩm dùng mã '+tag+' áp dụng ở cấp chung. Hai mã '+id+' và '+no+' chỉ hai lô khác nhau.',
 guide:'Đọc đồng thời loại giấy, mã và ngày. Các hàng cách đều để dễ đọc. Ngày ghi theo cùng một tháng. Bài chỉ cho biết sự hiện diện của giấy tờ, không cung cấp nội dung quyết định hoặc kết quả chất lượng.',
 fig:chart('Sáu giấy tờ xếp theo ngày','Hình tròn là ngày, ô dài là loại tài liệu và mã ở cột cuối ghi phạm vi.',body,375),
 data:scope([['Ngày','Loại','Mã'],...records.map(([d,j,k])=>[d,type[j],k])]),
 positions:records.map(([d,j,k])=>['Ngày '+d,type[j]+' · Mã '+k+'.']),
 mark:ask('Chỉ đúng dòng quyết định riêng liên quan đến mã '+id+'.',hit,'Dòng ngày '+done+' có đúng cả loại giấy và mã '+id+'. Quyết định gắn với '+no+' không trả lời cho '+id+'.','Khớp hai cột cùng hàng. Một phiếu ghi nhận khác với một quyết định riêng.'),
 calc:snum('Từ phiếu ghi nhận đầu tiên của '+id+' tới dòng quyết định của cùng mã cách nhau mấy ngày?',done-first,'ngày','Hiệu ngày là '+done+' − '+first+' = '+(done-first)+'. Đề hỏi khoảng cách, không đếm số ngày lịch gồm cả hai đầu.','Xác định phiếu đầu tiên đúng mã rồi trừ số ngày.',0),
 judge:card('Chỉ căn cứ vào mục lục trên, kết luận nào phù hợp?', ['Có ghi nhận một quyết định riêng, chưa đọc được nội dung quyết định.','Mục lục cho thấy tài liệu nào hiện diện và gắn với mã nào.'],['Có tên quyết định là đủ để khẳng định kết quả của lô đạt.','Chưa có dòng nêu quyết định đó chấp thuận hay từ chối.'],['Văn bản cấp sản phẩm tự xác nhận mọi lô cùng chữ cái.','Phạm vi cấp sản phẩm và phạm vi gắn với mã lô khác nhau.'],'Câu hỏi chỉ kiểm tra cách đọc hồ sơ. Không đưa ra quyết định sử dụng sản phẩm.',v+4),
 turn:snum('Nếu mục lục bị cắt sau ngày '+limit+', có bao nhiêu hàng in đúng toàn bộ mã '+id+' còn nhìn thấy?',count,'hàng','Lọc ngày không vượt '+limit+' và khớp toàn bộ mã. Còn '+count+' dòng ghi vào ngày '+records.filter(a=>a[0]<=limit&&a[2]===id).map(a=>a[0]).join(', ')+'.','Không gộp mã chung '+tag+' vào các dòng của '+id+'.',0),
 note:'Ghi lại dòng đã tra theo ngày, mã và phạm vi. Phân biệt “không thấy trong bản trích” với “giấy tờ không tồn tại”.',
 sample:'Bản đầy đủ có quyết định riêng ngày '+done+' cho '+id+'. Bản trích dừng ở ngày '+limit+' chưa hiển thị dòng đó. Từ mục lục không biết nội dung hay kết quả của quyết định.',
 ref:['WHO · Lot release of vaccines, phân biệt phạm vi tài liệu','https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/vaccine-standardization/lot-release-of-vaccines']
 }
});
add(4,v=>{
 const a=[
  [['Có',8,10],['Không',5,8],['Có',6,null],['Có',7,8],['Chưa rõ',8,7],['Có',5,9]],
  [['Chưa rõ',9,7],['Có',5,7],['Có',2,6],['Không',7,9],['Có',3,8],['Có',9,9]],
  [['Có',4,null],['Có',5,10],['Có',6,null],['Có',6,8],['Không',3,7],['Chưa rõ',7,9]]
 ][v];
 const good=a.flatMap(([a,b,d],i)=>a==='Có'&&d!==null?[i]:[]),miss=a.filter(([a,b,d])=>a==='Có'&&d===null).length,at=a.findIndex(z=>z[0]==='Không'),all=a.filter(z=>z[0]==='Có').length;
 let body=t(52,32,'Mã')+t(207,32,'Đồng ý')+t(363,32,'Đầu')+t(480,32,'Cuối');
 a.forEach(([s,p,q],i)=>{
  const y=76+i*49;
  body+=t(52,y+6,'F'+(i+1),'ink',20)+box(139,y-18,136,36,s,s==='Có'?'jade':s==='Không'?'rust':'plum',18)+t(363,y+6,p,'ink',20)+t(480,y+6,q??'Vắng',q?'ink':'rust',19)+focus(i,9,y-22,540,44)
 });
 return {
 intro:'Một buổi học đạo đức nghiên cứu dùng hồ sơ hoàn toàn hư cấu về điểm hiểu bài trước và sau khi đọc thông tin vaccine. Trong trò chơi này, một hàng chỉ được tính cho phân tích theo cặp khi có ghi “Có” cho đúng mục đích học tập và có cả hai điểm.',
 guide:'Cột đồng ý liên quan phạm vi sử dụng. Cột điểm cho biết dữ kiện nào hiện có. “Chưa rõ” chưa xác nhận đồng ý. “Vắng” là thiếu giá trị, không quy thành 0. Đây là giả thiết của bài học, không phải mẫu xét duyệt nghiên cứu.',
 fig:chart('Sáu phiếu và hai điểm đọc hiểu','Có riêng cột đồng ý và hai cột thông tin, không dùng tên người hay thông tin y tế.',body,364),
 data:scope([['Mã','Đồng ý','Đầu','Cuối'],...a.map(([s,p,q],i)=>['F'+(i+1),s,p,q??'Vắng'])]),
 positions:a.map(([s,p,q],i)=>['F'+(i+1),'Đồng ý ghi “'+s+'”. Điểm đầu '+p+', điểm cuối '+(q??'vắng')+'.']),
 mark:ask('Dòng nào có cả hai điểm và ghi rõ “Không” ở cột đồng ý?',at,'F'+(at+1)+' có đủ hai con số nhưng ghi “Không”. Hàng này nằm ngoài phạm vi theo giả thiết.','Phân biệt từ chối rõ với trạng thái còn thiếu xác nhận.'),
 calc:snum('Có bao nhiêu cặp điểm thỏa cả hai điều kiện của bài?',good.length,'cặp','Các hàng '+good.map(i=>'F'+(i+1)).join(', ')+' đều ghi “Có” và có đủ hai điểm. Tổng '+good.length+' cặp.','Xét đồng thời hai điều kiện trên cùng một hàng.',0),
 judge:card('Câu nào mô tả chính xác dòng “Chưa rõ”?', ['Điểm có thể hiện đủ, nhưng phạm vi sử dụng chưa được xác nhận.','Sự có mặt của số liệu và quyền dùng số liệu là hai thông tin riêng.'],['Có đủ hai điểm tức là đã tự nguyện đồng ý mọi mục đích.','Cột kết quả không thể thay nội dung đồng ý.'],['“Chưa rõ” là bằng chứng chắc chắn người đó đã từ chối.','Ta chỉ biết chưa có đủ xác nhận. Trạng thái này khác với dòng “Không”.'],'Với quy ước đã cho, dòng này không thuộc phân tích. Không suy đoán ý định của đối tượng.',v+2),
 turn:snum('Nếu câu hỏi chỉ dùng điểm đầu và giữ nguyên quy tắc đồng ý, có bao nhiêu dòng được tính?',all,'dòng','Có '+all+' dòng ghi “Có”. Cả '+all+' đều có điểm đầu, kể cả '+miss+' dòng thiếu điểm cuối.','Bỏ một điều kiện về dữ liệu, giữ nguyên giới hạn sử dụng.',0),
 note:'Trong hai câu, tách lý do thiếu quyền sử dụng khỏi lý do thiếu một điểm. Không ghi thông tin cá nhân có thật.',
 sample:'Theo quy tắc lớp học, chỉ dùng các dòng đã xác nhận cho đúng mục đích. Trong '+all+' dòng như vậy, '+miss+' dòng thiếu điểm cuối. Phân tích cặp còn '+good.length+' dòng. Không quy điểm vắng thành 0.',
 ref:['WHO · Research Ethics Review Committee, informed consent','https://www.who.int/groups/research-ethics-review-committee/guidelines-on-submitting-research-proposals-for-ethics-review/templates-for-informed-consent-forms']
 }
});
add(5,v=>{
 const rows=[
  [[1,1],[2,2],[1,1],[3,1],[4,3],[2,2],[5,4],[4,3]],
  [[1,1],[2,1],[3,2],[4,3],[3,2],[5,3],[6,4],[1,1]],
  [[1,1],[1,1],[2,1],[2,1],[3,2],[4,3],[4,3],[1,1]]
 ][v];
 const ev=rows.map(z=>z[0]),p=rows.map(z=>z[1]),k=ev.findIndex((z,i)=>ev.indexOf(z)!==i),num=new Set(ev).size,people=new Set(p).size;
 let body=t(72,33,'Phiếu')+t(265,33,'Biến cố')+t(459,33,'Người');
 for(let i=0;i<rows.length;i++){
  let y=68+i*40;
  body+=dot(72,y,15,'weak','sub',1.2)+t(72,y+6,i+1,'ink',16)+ln(103,y,188,y,'rule',1.8)+box(197,y-16,137,32,'E'+ev[i],'blue',18)+ln(345,y,396,y,'rule',1.8)+box(407,y-16,102,32,'P'+p[i],'plum',18)+focus(i,21,y-19,517,38)
 }
 return {
 intro:'Một tệp giám sát giả định có tám phiếu thông báo theo thứ tự ghi. Quy ước bài này gán một mã E duy nhất cho mỗi biến cố, một mã P cho mỗi người. Bản cập nhật giữ nguyên mã E. Một người có thể có nhiều biến cố.',
 guide:'Đọc theo hàng để biết phiếu nào nói về biến cố nào. Sau đó theo từng cột để đếm mã riêng. Quy ước mã đã được xác lập trước cho trò chơi. Tệp thực tế cần đánh giá chất lượng dữ liệu riêng.',
 fig:chart('Ba cách đếm trên cùng tệp','Tám dòng mỗi dòng nối một số phiếu với mã biến cố và mã người. Mã lặp biểu diễn cùng đối tượng.',body,385),
 data:scope([['Phiếu','Biến cố','Người'],...rows.map(([a,d],j)=>[j+1,'E'+a,'P'+d])]),
 positions:rows.map(([a,d],j)=>['Phiếu '+(j+1),'Biến cố E'+a+' của P'+d+'.']),
 mark:ask('Đặt thước ở phiếu cập nhật đầu tiên, tức là dòng đầu lặp lại mã E đã xuất hiện phía trên.',k,'E'+ev[k]+' đã có ở phiếu '+(ev.indexOf(ev[k])+1)+'. Đến phiếu '+(k+1)+' mã này xuất hiện lần nữa.','Tìm lần xuất hiện thứ hai sớm nhất trong cột E. Đừng dùng cột P để tìm cập nhật.'),
 calc:snum('Tám phiếu mô tả bao nhiêu biến cố khác nhau?',num,'biến cố','Các mã riêng là '+[...new Set(ev)].map(z=>'E'+z).join(', ')+'. Số phiếu cập nhật là '+(8-num)+'.','Đếm mỗi mã E một lần dù có nhiều dòng.',0),
 judge:card('Người đọc muốn tính nguy cơ do vaccine gây ra. Tệp này hỗ trợ nhận xét nào?', ['Đếm được các mã thông báo, chưa ước tính được nguy cơ do nguyên nhân ấy.','Tệp thiếu quần thể có nguy cơ, bối cảnh so sánh và đánh giá quan hệ nhân quả.'],['Lấy số mã E chia cho tám phiếu là nguy cơ của mỗi người.','Mẫu số này đếm số phiếu, không đếm số người có nguy cơ trong quần thể.'],['Mọi biến cố được báo sau chủng ngừa đều được xác định là do vaccine.','Sự kiện xảy ra sau một mốc chỉ cho biết trình tự thời gian.'],'Thông báo giúp đặt câu hỏi cần xem xét. Việc suy tỷ lệ hay nguyên nhân cần thêm dữ liệu phù hợp.',v+1),
 turn:snum('Nếu đổi đơn vị thành số người có mặt trong tệp, kết quả là bao nhiêu?',people,'người','Đếm các mã P riêng gồm '+[...new Set(p)].map(z=>'P'+z).join(', ')+'. Một người có thể góp hơn một mã E.','Đừng đếm số phiếu và cũng đừng đếm số mã E.',0),
 note:'Lập một dòng kết quả với đủ ba đơn vị. Viết thêm một điều tệp thông báo chưa chứng minh được.',
 sample:'Tám phiếu ứng với '+num+' biến cố của '+people+' người trong tệp. Số người trong tệp không phải tổng số người đã chủng ngừa. Chưa thể kết luận nguyên nhân hay tỷ lệ mắc từ bảng này.',
 ref:['CDC · VAERS, giới hạn của thông báo tự nguyện','https://www.cdc.gov/vaccine-safety-systems/vaers/access-use.html']
 }
});
add(6,v=>{
 const [x,y,p,q,r,s]=[[4000,1000,12,8,40,20],[10000,2000,30,18,60,40],[5000,1000,35,10,90,30]][v];
 const rows=[['X','T1',p,x],['Y','T1',q,y],['X','T2',r,x],['Y','T2',s,y]];
 if(v===1)rows.splice(0,4,rows[2],rows[3],rows[0],rows[1]);else if(v===2)rows.splice(0,4,rows[1],rows[0],rows[3],rows[2]);
 const k=rows.findIndex(([g,t])=>g==='X'&&t==='T2'),A=100*r/x,B=100*s/y,rel=(1-A/B)*100;
 let body=t(67,37,'Nhóm')+t(294,37,'Nguy cơ tích lũy')+t(492,37,'Ca / n');
 for(let j=0;j<=3;j++)body+=ln(146+89*j,54,146+89*j,313,'rule',1.3,'3 5')+t(146+89*j,340,j+'%','sub',18);
 for(let i=0;i<4;i++){
  let [g,m,n,den]=rows[i],z=91+60*i,col=g==='X'?'jade':'plum';
  body+=t(66,z+6,g+' · '+m,col,20)+rc(146,z-13,n/den*8900,26,col,4)+t(492,z+6,n+'/'+den,'ink',18)+focus(i,7,z-25,548,50)
 }
 return {
 intro:'Một bài toán dùng số liệu giả định của hai nhóm phân bổ ngẫu nhiên, theo dõi đầy đủ cùng thời hạn. X là nhóm nhận vaccine giả định, Y là nhóm so sánh. Từng người chỉ được tính một lần nếu có kết cục đang xét. T2 đã gồm các ca ghi ở T1.',
 guide:'So hai nhóm ở cùng một mốc. Nguy cơ = số người có kết cục / số người trong nhóm. Mức giảm tuyệt đối lấy nguy cơ Y trừ X theo điểm phần trăm. Mức giảm tương đối lấy hiệu đó chia cho nguy cơ Y.',
 fig:chart('Hai nhóm qua hai mốc tích lũy','Chiều dài thanh theo trục phần trăm. Con số bên phải là số người có kết cục trên tổng số người trong nhóm.',body,364),
 data:scope([['Nhóm','Mốc','Số ca','Số người'],...rows]),
 positions:rows.map(([g,t,n,d])=>[g+' · '+t,n+' ca trong '+fm(d)+' người, tỷ lệ '+fm(n/d*100)+'%.']),
 mark:ask('Chỉ so hai hàng T2. Chọn hàng có nhiều ca hơn nhưng nguy cơ thấp hơn.',k,'X có '+r+' ca trong '+fm(x)+' người, bằng '+fm(A)+'%. Y có '+s+' ca trong '+fm(y)+' người, bằng '+fm(B)+'%.','So độ dài thanh ở T2. Đối chiếu mẫu số khác nhau ở cột cuối.'),
 calc:snum('Ở T2, nguy cơ Y trừ nguy cơ X bằng mấy điểm phần trăm?',B-A,'điểm %',fm(B)+'% − '+fm(A)+'% = '+fm(B-A)+' điểm phần trăm. Không cộng ca ở T1 vào dòng tích lũy T2.','Tính tỷ lệ trong từng nhóm rồi mới trừ.',2),
 judge:card('Dòng diễn giải nào phù hợp với báo cáo?', ['Nhóm X có tỷ lệ kết cục thấp hơn trong thời hạn quan sát.','Bài dùng chung định nghĩa kết cục, thời hạn và hai mẫu số đã cho.'],['Số ca của X lớn hơn nên tỷ lệ của X cũng lớn hơn Y.','Số người trong nhóm X lớn hơn nhiều.'],['Hiệu nguy cơ là phần trăm người được bảo vệ tuyệt đối suốt đời.','Báo cáo chỉ xét một kết cục trong khoảng thời gian cụ thể.'],'Đây là ước lượng điểm của trò chơi. Chưa có khoảng bất định để đánh giá độ chính xác hoặc suy cho tình huống khác.',v+4),
 turn:snum('Giữ nguyên bảng T2 nhưng chuyển sang mức giảm tương đối so với Y. Kết quả là bao nhiêu phần trăm?',rel,'%','Lấy '+fm(B-A)+' chia '+fm(B)+' rồi nhân 100, được '+fm(rel)+'%. Đây cũng là [1 − nguy cơ X / nguy cơ Y] × 100%.','Lấy nhóm Y làm mốc. Mức giảm tương đối dùng đơn vị phần trăm.',1),
 note:'Viết một câu có cả mức giảm tuyệt đối và tương đối. Thêm thời hạn, nhóm tham chiếu và giới hạn suy rộng.',
 sample:'Ở T2, X có nguy cơ '+fm(A)+'% so với '+fm(B)+'% ở Y, thấp hơn '+fm(B-A)+' điểm phần trăm và giảm tương đối '+fm(rel)+'% so với Y. Ví dụ giả định này không phải số liệu của sản phẩm có thật.',
 ref:['CDC · Principles of Epidemiology, Lesson 3 Section 6, vaccine efficacy','https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section6.html']
 }
});
})();

'use strict';

plate('CH3399/1.1','Ba tập hồ sơ trong một trường','Vaccine uptake and immune response','Trong trường có 100 người, 60 người đã nhận vaccine. Trong số 60 người ấy, chỉ 20 người được đánh giá và 16 người đạt tiêu chí về chỉ dấu miễn dịch. Có thể nói 80 người trong trường được bảo vệ không?',[
 ['Đang đọc hồ sơ',['Chủng ngừa','Đáp ứng','Kết cục'],1]
],i=>{
 let s=pointField(36,26,100,10,20,j=>i===0?(j<60?0:-1):i===1?(j<16?0:j<20?3:-1):-1,7);
 let a=[['Nhận vaccine','60 / 100','60%'],['Có đáp ứng','16 / 20','80%'],['Giảm bệnh','Thiếu đối chứng','Chưa xác định']][i];
 return [s+tagBox(250,37,252,109,a,i,19)+tx(375,175,['Danh sách toàn trường','Chỉ nhóm được đánh giá','Cần theo dõi biến cố'][i],15,true)+tx(260,235,['Chấm đặc là người đã nhận','Xanh đạt · cam chưa đạt · vòng trống chưa đánh giá','Vòng trống vì chưa thu thập dữ kiện bệnh'][i],15),
 a.join(' · '),['Đếm từng dòng mười người trong quần thể đích. Sáu dòng được tô cho biết tỷ lệ đã nhận vaccine.','Hai dòng trên là 20 người được đánh giá trong 60 người đã nhận. Các vòng trống không mang nghĩa âm tính.','Không có dữ liệu về bệnh ở hai nhóm so sánh. Tỷ lệ có đáp ứng đo được giúp mô tả tính sinh miễn dịch, chưa thể quy đổi trực tiếp thành tỷ lệ được bảo vệ.'][i]]
},'Chưa thể kết luận. 80% chỉ là tỷ lệ đạt tiêu chí miễn dịch trong nhóm 20 người được chọn. Chưa biết nhóm ấy có đại diện cho cả trường hay không và chỉ dấu liên hệ với bệnh ra sao.')
plate('CH3399/1.2','Một trục năm, nhiều động từ','Milestones in vaccination','Một nhãn triển lãm ghi “1798 – thanh toán đậu mùa”. Giữ nguyên năm thì cần sửa phần nào?',[
 ['Sự kiện',['Nghiên cứu','Công bố','Chủng ngừa dại','Thanh toán','Tái tổ hợp'],1]
],i=>{
 let years=[1796,1798,1885,1980,1986],t=['Jenner nghiên cứu về đậu mùa','Công trình của Jenner được xuất bản','Mốc chủng ngừa dại ở người của Pasteur','Tuyên bố thanh toán đậu mùa toàn cầu','Mốc vaccine viêm gan B tái tổ hợp'];
 return [line(44,69,476,69,1)+years.map((y,j)=>{let x=44+108*j;return vt(x,40,y,i===j?3:1,19)+ring(x,69,j===i?10:5,i===j?3:1,j===i?colors[3]:washes[1])}).join('')+arrow(44+108*i,83,44+108*i,104,3)+tagBox(12,110,496,68,[years[i],t[i]],3,17)+tx(260,212,'Khoảng cách đều biểu diễn thứ tự sự kiện.',15),
 years[i]+' · '+t[i],['Đây là sự kiện trong quá trình nghiên cứu. Năm công bố nằm sau đó hai năm.','Quay lại mốc trước để tính khoảng cách giữa thực hiện và xuất bản.','Đọc thêm tên bệnh. Dù cùng thuộc lịch sử chủng ngừa, đây là một đích bệnh khác.','Động từ “tuyên bố” đi cùng phạm vi toàn cầu của thành tựu y tế công cộng.','Năm 1986 là mốc cấp phép vaccine viêm gan B tái tổ hợp tại Hoa Kỳ. Trước đó, năm 1981, Hoa Kỳ đã cấp phép vaccine viêm gan B có nguồn gốc huyết tương.'][i],228]
},'Giữ 1798 thì sửa thành năm xuất bản công trình của Jenner. Giữ sự kiện công nhận thanh toán toàn cầu thì dùng 1980. Giữa hai mốc có 182 năm, dù trên trục thứ tự chúng chỉ cách hai khoảng.')
plate('CH3399/1.3','Ai tạo ra kháng thể đang xét?','Active and passive immunity','Hai bản ghi đều ghi “được dự phòng bằng một chế phẩm”. Vì sao chưa thể xếp cả hai vào ô chủ động?',[
 ['Kháng thể đang xét',['Tự tạo','Nhận sẵn']],['Hoàn cảnh',['Tự nhiên','Can thiệp'],1]
],(i,j)=>{
 const a=[['Sau nhiễm','Đáp ứng tự tạo'],['Sau chủng ngừa','Đáp ứng tự tạo'],['IgG qua nhau thai','Nhận từ mẹ'],['Chế phẩm','Kháng thể sẵn có']];
 return [tx(221,29,'Tự nhiên',17,true)+tx(414,29,'Can thiệp',17,true)+tx(64,89,'Chủ động',16,true)+tx(64,180,'Thụ động',16,true)+seq(4,m=>ghost(tagBox(132+m%2*193,44+Math.floor(m/2)*91,179,75,a[m],m,16),m===2*i+j,.45)),
 a[2*i+j].join(' · '),i?'Phân tử kháng thể được chuyển tới người nhận. Sự có mặt của phân tử đó tự nó chưa chứng tỏ người nhận có trí nhớ miễn dịch đặc hiệu.':'Chính cơ thể đang xét xây dựng đáp ứng. Có thể hình thành tế bào nhớ, còn độ bền của đáp ứng cần bằng chứng theo thời gian.',228]
},'Chế phẩm gợi đáp ứng của người nhận thuộc ô chủ động qua can thiệp. Chế phẩm chuyển sẵn kháng thể thuộc ô thụ động qua can thiệp. Một người có thể mang kháng thể từ nhiều nguồn nên cần nêu rõ phần đang xét.')
plate('CH3399/1.4','Chọn cặp so sánh trong cộng đồng','Direct, indirect and overall effects','Ở A có 80 người đã nhận và 20 người chưa nhận. Trong cả hai vùng, xét cùng kỳ và giả sử có thể so sánh. Vì sao không dùng trung bình cộng hai nguy cơ của A làm nguy cơ toàn vùng?',[
 ['So sánh',['Trực tiếp','Gián tiếp','Toàn vùng'],2]
],i=>{
 let groups=[['A · đã nhận',5],['A · chưa nhận',10],['A · tất cả',6],['B · chưa triển khai',20]],p=[[0,1],[1,3],[2,3]][i];
 let s=groups.map(([a,n],j)=>ghost(tx(14,42+j*45,a,16,true,'start')+rect(170,21+j*45,n*13,27,j)+vt(184+13*n,41+j*45,n+'%',j,17,'start'),p.includes(j),.46)).join('');
 let l=groups[p[0]][1],r=groups[p[1]][1];
 return [s+tx(264,219,'Nguy cơ ghi nhận · cùng định nghĩa bệnh và thời gian',15),'Tỷ số nguy cơ '+l+'/'+r+' = '+vf(l/r),['Cả hai nhóm đều ở vùng A. Một nhóm đã nhận vaccine, nhóm kia chưa nhận. Trong dữ liệu quan sát vẫn có thể có sai lệch do khác đặc điểm cá nhân.','Hai nhóm đều chưa nhận. Nếu các điều kiện khác tương đương, chênh lệch có thể phản ánh thay đổi phơi nhiễm nhờ chương trình.','Ở A có 4 ca trong 80 người đã nhận và 2 ca trong 20 người chưa nhận. Gộp được 6/100. B giả định không triển khai và có 20 ca trong 100 người.'][i],235]
},'Vì quy mô hai nhóm khác nhau. Nguy cơ vùng A là 0,8 × 5% + 0,2 × 10% = 6%. Trung bình đơn cho 7,5% vì ngầm giả định mỗi nhóm chiếm một nửa. Chênh lệch quan sát giữa hai vùng chưa đủ xác lập nguyên nhân.')


function vacY(x,y,k=0,s=1){return line(x,y,x,y-21*s,k,false,4)+line(x,y-21*s,x-14*s,y-36*s,k,false,4)+line(x,y-21*s,x+14*s,y-36*s,k,false,4)}
function vacCell(x,y,label,k=1,r=32){return ring(x,y,r,k)+ring(x-3,y+2,r*.62,k,'none',1.1)+vt(x,y+5,label,k,15)}
plate('CH3399/2.1','Từ bề mặt đến hạch bạch huyết','Barrier, innate sensing and presentation','Một hình cho thấy tế bào tua đang tương tác với tế bào T. Vì sao tế bào tua thường được đặt ở chỗ nối hai nhánh miễn dịch?',[
 ['Lớp quan sát',['Biểu mô','Nhận diện sớm','Trình diện'],1]
],i=>{
 let layer=seq(7,j=>rect(27+37*j,45,36,54,1,washes[1],10)+ring(45+37*j,82,7,1))+sampled(70,t=>[26+259*t,33+5*Math.sin(t*22)],0,4);
 let dend=(x,y)=>seq(11,j=>{let a=2*Math.PI*j/11,r=35+j%3*4;return line(x,y,x+r*Math.cos(a),y+r*Math.sin(a),2,false,3)})+vacCell(x,y,'DC',2,23);
 return [ghost(layer,i===0,.4)+ghost(dend(104,162)+vacCell(228,166,'M',0,27),i===1)+line(305,22,305,201,1,true)+ghost(ink('M342 54 C310 141 404 203 482 151 Q516 121 469 95 Q395 8 342 54Z',0,1.5,washes[0])+dend(382,103)+vacCell(448,124,'T',1,23),i===2)+tx(141,224,'Mô tại bề mặt',16,true)+tx(413,224,'Hạch · minh họa',16,true),
 ['Một lớp phủ liên tục','Nhận diện theo mẫu','Gặp tế bào T'][i],['Các tế bào biểu mô nằm sát nhau, phía trên là lớp nhầy tượng trưng. Hàng rào góp phần bảo vệ ngay khi chưa có đáp ứng kháng thể mới.','M biểu diễn đại thực bào, DC là tế bào tua. Cả hai có thể nhận diện những mẫu phân tử chung nhờ các thụ thể có sẵn.','DC có khả năng trình diện peptide trong phức hợp với MHC và cung cấp thêm tín hiệu cho tế bào T. Hình chỉ nhấn quan hệ giữa các tế bào.'][i]]
},'Tế bào tua có thể nhận thông tin bằng hệ nhận diện bẩm sinh, đồng thời trình diện kháng nguyên và cung cấp tín hiệu cho tế bào T đặc hiệu. Hai chức năng góp phần liên hệ đáp ứng sớm với đáp ứng thích ứng.')
plate('CH3399/2.2','Cùng một kháng nguyên qua hai góc nhìn','Epitope and peptide–MHC','Một dấu nhận diện gồm hai đoạn ở xa trên chuỗi nhưng sát nhau trong cấu trúc gấp. Tại sao trải phẳng chuỗi có thể làm mất dấu này?',[
 ['Dạng đang nhìn',['Bề mặt gấp','Chuỗi trải phẳng','Peptide trên MHC']]
],i=>{
 let pts=[[49,137],[97,80],[155,114],[118,174],[200,182],[279,138],[238,88],[173,64],[276,37],[334,89],[384,49],[468,122]];
 if(i===1)pts=pts.map((p,j)=>[46+39*j,105]);
 let x=i===2?rect(64,152,392,25,1)+ink('M154 151L137 67L179 67L191 113L326 113L338 67L379 67L362 151Z',1,2,washes[1])+vt(257,141,'MHC',1,16)+vplot([[185,88],[223,82],[262,93],[300,80],[333,90]],3,7)+tx(258,57,'Peptide',17,true):vplot(pts,1,4)+pts.map(([x,y],j)=>ring(x,y,13,[2,7].includes(j)?3:0)+vt(x,y+5,j+1,[2,7].includes(j)?3:0,13)).join('')+(i?'':ring(164,89,44,3,'none',2.5));
 return [x+vt(260,225,['Hai vùng 3 và 8 ở gần nhau','Hai vùng 3 và 8 tách xa nhau','T αβ thông thường đọc cả phức hợp'][i],i,17),
 ['Bề mặt có thể được B nhận diện','Giữ thứ tự, đổi vị trí không gian','Peptide được trình diện'][i],['Số ghi vị trí dọc chuỗi. Vòng cam khoanh một epitope cấu dạng giả định. Các vị trí khác cũng góp phần duy trì hình dạng.','Thứ tự trên chuỗi vẫn nguyên. Khoảng cách mới giữa hai vùng có thể làm mất chính dấu nhận diện phụ thuộc cấu dạng.','Thụ thể tế bào T αβ thông thường tiếp xúc cả peptide và phân tử MHC. Hình không dự đoán đoạn cụ thể nào được trình diện.'][i]]
},'Dấu này phụ thuộc cả cách sắp xếp ba chiều. Khi hai vùng tách xa, bề mặt chung có thể không còn dù từng đoạn vẫn hiện diện. Mức ảnh hưởng tùy epitope, không thể suy cho mọi kháng thể.')
plate('CH3399/2.3','Một chữ Y và ba loại tế bào','Humoral and cell-mediated responses','Chỉ có số liệu nồng độ một loại kháng thể. Hãy tìm đại lượng đo trực tiếp và hai nhánh hoạt động chưa được đo.',[
 ['Theo dấu',['T hỗ trợ','Tương bào','CD8']]
],i=>{
 let a=ghost(vacCell(72,105,'CD4',0,39)+arrow(115,91,163,60,0)+arrow(113,125,165,162,0),i===0,.5);
 let b=ghost(vacCell(199,50,'B',1)+arrow(236,50,275,50,1)+ring(328,50,40,1)+ring(310,53,15,1,'none')+seq(4,j=>line(330,33+10*j,353,34+10*j,1))+seq(3,j=>vacY(403+39*j,69,1,.85))+tx(345,112,'Tương bào và kháng thể',16,true),i===1,.47);
 let c=ghost(vacCell(199,173,'CD8',3)+arrow(238,173,276,173,3)+vacCell(321,173,'Đích',2,35)+tx(432,180,'Qua tế bào',16,true),i===2,.47);
 return [a+b+c+tx(260,236,'Mũi tên chỉ liên hệ chức năng trong sơ đồ giản lược.',15),
 ['CD4 hỗ trợ nhiều nhánh','Tương bào tiết kháng thể','CD8 nhận diện tế bào đích'][i],['Trong đáp ứng phụ thuộc T, một số CD4 hỗ trợ tế bào B. Trợ giúp của CD4 cũng có thể góp phần vào đáp ứng CD8.','Các chữ Y là kháng thể. Nồng độ trong mẫu phản ánh lượng phân tử tại thời điểm đo, chưa đếm trực tiếp tương bào.','Ở đây CD8 đại diện cho nhánh gây độc tế bào. Hoạt động này và hoạt động hỗ trợ của CD4 cần thước đo riêng.'][i],251]
},'Đại lượng được báo cáo là nồng độ kháng thể. Chưa có chỉ số trực tiếp của CD4 hỗ trợ hay CD8 gây độc. Ngay cả chức năng cụ thể của kháng thể cũng cần một tiêu chí riêng.')
plate('CH3399/2.4','So hai đáp ứng từ mốc bắt đầu của từng lần','Primary and secondary responses','Lần gặp lại xảy ra rất lâu sau lần đầu. Chỉ so hai ngày trên lịch có cho biết đáp ứng nào đến đỉnh nhanh hơn không?',[
 ['Cách đặt gốc',['Lịch chung','Cùng gốc'],1],['Mốc sau mỗi lần gặp',0,10,3,1,' đơn vị']
],(i,t)=>{
 const val=(j,u)=>[0,1,4,12,26,45,53,48,39,31,24][u]*(j===0?1:0)+(j?[0,12,60,87,82,72,65,61,58,54,51][u]:0);
 let x=(j,u)=>50+(i?43*u:20*u+230*j),y=v=>187-v*1.65;
 let s=line(50,187,490,187,1)+line(50,187,50,32,1)+tx(50,21,'Chỉ dấu quy ước',15,true,'start')+seq(2,j=>vplot(Array.from({length:11},(_,q)=>[x(j,q),y(val(j,q))]),j,3)+line(x(j,t),38,x(j,t),188,j,true)+dot(x(j,t),y(val(j,t)),6,j)+vt(155+j*213,235,(j?'Gặp lại':'Lần đầu')+' · '+val(j,t),j,17));
 s+=i?seq(6,j=>tx(x(0,2*j),207,2*j,14)):tx(50,209,'Gặp lần đầu',15,true,'start')+tx(280,209,'Gặp lại',15,true,'start')+tx(265,189,'//',21,true);
 return [s,'Mốc '+t+' · Gặp lại trừ lần đầu = '+val(1,t)+' − '+val(0,t)+' = '+(val(1,t)-val(0,t))+' đơn vị','Cộng cùng khoảng thời gian vào từng mốc gặp. Trong hai đường minh họa, lần đầu đạt 53 tại mốc 6, lần sau đạt 87 tại mốc 3. Trục dọc đã trừ mức ban đầu của từng lần. Khoảng giữa hai lần được lược đi.',251]
},'So thời gian tính từ mỗi lần gặp đến đỉnh của chính đường đó. Ví dụ cho 6 và 3 đơn vị, nên lần sau cần khoảng thời gian bằng một nửa. Hình minh họa không cho phép tính trực tiếp nguy cơ bệnh hay số tế bào nhớ.')


plate('CH3399/3.1','Một hồ sơ mang được mấy nhãn?','Axes of vaccine classification','Vaccine viêm gan B tái tổ hợp vừa được ghi là vaccine virus vừa là vaccine tiểu đơn vị. Hai nhãn có mâu thuẫn?',[
 ['Tiêu chí đọc',['Đích','Vật liệu','Nguồn công nghệ','Phạm vi bệnh']]
],i=>{
 let a=[['Virus','Viêm gan B'],['Tiểu đơn vị','Protein bề mặt'],['Tái tổ hợp','Nguồn protein'],['Một bệnh','Trong ví dụ này']];
 let b=seq(4,j=>{let x=j%2?358:8,y=j>1?144:18;return ghost(line(260,119,x+77,y+37,j)+tagBox(x,y,154,74,a[j],j,16),i===j,.43)});
 return [b+ring(260,119,61,1)+vt(260,112,'Hồ sơ',1)+vt(260,136,'HBsAg',1),
 a[i].join(' · '),['Cụm “vaccine virus” ở đây gọi tên nhóm tác nhân cần phòng. Đọc thêm cột vật liệu để biết thứ hiện diện trong chế phẩm.','HBsAg là kháng nguyên bề mặt của virus viêm gan B. Trục này hỏi toàn thể hay một phần.','“Tái tổ hợp” cho biết nguồn công nghệ của protein trong hồ sơ. Cùng protein vẫn được xếp theo bản chất kháng nguyên.','Hồ sơ giả định chỉ nêu mục tiêu phòng viêm gan B. Kháng nguyên này cũng có thể xuất hiện trong một sản phẩm phối hợp.'][i]]
},'Hai nhãn trả lời hai câu hỏi độc lập. Virus mô tả nhóm tác nhân đích. Tiểu đơn vị mô tả chế phẩm dùng phần kháng nguyên. Khi học một ví dụ mới, viết đầu cột trước khi chép tên loại.')
plate('CH3399/3.2','Giới hạn của một hình toàn thể','Live attenuated and inactivated vaccines','Chỉ nhìn viền ngoài với nhiều dấu kháng nguyên, có thể xác định vaccine còn khả năng nhân lên hay không?',[
 ['Thông tin được mở',['Chỉ có hình','Có thể nhân lên','Không nhân lên']]
],i=>{
 let shape=(x,y)=>vaccineRosette(x,y,46,1,9)+ring(x,y,26,0,'none')+seq(3,j=>dot(x-12+12*j,y+7*Math.cos(3*j),5,j));
 let s=shape(122,90)+shape(398,90)+vt(122,180,'Hình A',1)+vt(398,180,'Hình B',1)+line(260,22,260,222,2,true);
 return [s+tagBox(19,193,206,41,i===1?'Sống giảm độc lực':'Còn thiếu dữ kiện',i===1?0:2,15)+tagBox(295,193,206,41,i===2?'Toàn thể bất hoạt':'Còn thiếu dữ kiện',i===2?0:2,15),
 ['Cả hai hình cùng mô tả toàn thể','Hồ sơ A ghi dạng sống giảm độc lực','Hồ sơ B ghi dạng toàn thể bất hoạt'][i],['Ký hiệu bề mặt chỉ gợi có nhiều cấu trúc kháng nguyên. Hai hình cố ý giống nhau để chỉ ra giới hạn của quan sát tĩnh.','Trong phạm vi hai nhóm đang so, khả năng nhân lên hạn chế cùng mô tả giảm độc lực giúp nhận diện A. Chưa mở hồ sơ B.','B thuộc nhóm toàn thể nhưng đã mất khả năng nhân lên. Chữ “bất hoạt” trong một số tài liệu còn được dùng cho nhóm không sống rộng hơn.'][i]]
},'Không. Cần đọc mô tả sinh học trong hồ sơ của từng hình. Cả hai nhóm đều có thể chứa nhiều thành phần kháng nguyên. Số chấm trên hình chỉ là ký hiệu minh họa.')
plate('CH3399/3.3','Giải độc tố hay kháng độc tố?','Toxoid and antitoxin','Đọc riêng hai nhãn chế phẩm “toxoid” và “antitoxin”. Mỗi nhãn nói đến loại phân tử nào? Ở ví dụ nào người nhận có sẵn kháng thể từ bên ngoài?',[
 ['Nhãn hồ sơ',['Protein','Polysaccharide','Toxoid','Antitoxin'],2]
],i=>{
 let a=[['Tiểu đơn vị','Protein'],['Chuỗi đường','Polysaccharide'],['Giải độc tố','Kháng nguyên'],['Kháng độc tố','Kháng thể sẵn có']][i];
 let s=[ink('M65 93 C56 4 182 54 129 110 S36 71 118 74 S174 163 200 56',1,8),seq(5,j=>line(53+30*j,80,83+30*j,80,2,false,4))+seq(6,j=>ring(53+30*j,80,14,2)),ink('M50 94Q31 50 88 56L118 29L145 56Q200 32 200 98Q182 129 139 115L123 133L101 112Q55 130 50 94Z',0,3,washes[0])+vt(121,92,'Toxoid',0,18),seq(3,j=>vacY(66+j*57,119-j%2*30,3,1.45))][i];
 return [s+tagBox(16,155,220,66,a,i)+arrow(245,99,291,99,1)+tagBox(299,55,208,94,i===3?['Nhận thụ động','Phân tử có sẵn']:['Đáp ứng chủ động','Cơ thể nhận diện'],i===3?3:0),
 a.join(' · '),['Đọc tên protein kháng nguyên để tránh nhầm với protein mang, chất ổn định hoặc kháng thể thụ động.','Chuỗi các vòng biểu diễn các phần đường lặp lại. Loại thành phần này được phân biệt với protein theo bản chất phân tử.','Kháng nguyên thuộc nguồn độc tố đã mất độc tính và còn khả năng gợi đáp ứng đặc hiệu.','Kháng thể đặc hiệu được đưa đến người nhận ở dạng có sẵn. Bản thân việc này chưa cho phép kết luận hình thành trí nhớ.'][i],236]
},'Toxoid là kháng nguyên gợi cơ thể tạo đáp ứng chủ động. Antitoxin là kháng thể gắn độc tố, tạo bảo vệ thụ động khi được chuyển sẵn. Hai từ có thể cùng nhắc một độc tố nhưng chỉ hai loại phân tử có vai trò khác nhau.')
plate('CH3399/3.4','Hai phần được hai tế bào đọc khác nhau','Linked recognition','Trong ví dụ liên hợp, đích của kháng thể là đường. Tại sao hình vẫn nhắc tới peptide và tế bào T?',[
 ['Đang theo dõi',['Phần đường','Protein mang','Nhận diện liên kết'],2]
],i=>{
 let p=ghost(line(64,100,240,100,0,false,5)+seq(5,j=>ring(65+33*j,100,13,0))+vt(131,58,'Phần đường',0),i!==1);
 let t=ghost(ink('M259 54 C318 13 330 103 391 61 Q486 50 447 120 C383 168 384 70 300 132 Q218 159 236 101Z',1,2,washes[1])+vt(345,102,'Protein mang',1),i>0);
 return [p+t+ghost(arrow(127,121,127,158,0)+tagBox(10,165,231,65,['Tế bào B','Đặc hiệu phần đường'],0),i!==1)+ghost(arrow(362,139,362,158,1)+tagBox(267,165,241,65,['T hỗ trợ','Nhận peptide trên MHC II'],1),i>0)+(i===2?arrow(261,196,246,196,2):''),
 ['B nhận ra phần đường','T nhận diện peptide được trình diện','Hai đặc hiệu trong cùng đáp ứng'][i],['Thụ thể của tế bào B đang xét gắn dấu ở phần đường. Đích kháng thể của dòng B này cũng là phần đường.','Peptide được trình diện có nguồn từ protein mang của cùng liên hợp. T hỗ trợ trong mô hình này nhận ra peptide gắn MHC II.','Tế bào B đặc hiệu đường có thể trình diện peptide từ phần protein của cùng cấu trúc. T hỗ trợ phù hợp có thể trợ giúp dòng B ấy. Mũi tên biểu thị liên hệ, không biểu thị biến đổi đường thành peptide.'][i]]
},'Hai tế bào đọc hai phần có liên hệ vật lý trong cùng kháng nguyên liên hợp. Vì vậy sự tham gia của T đặc hiệu peptide vẫn phù hợp với đáp ứng kháng thể nhắm phần đường. Chỉ liệt kê hai chất cùng có mặt chưa chứng minh liên kết đó.')


plate('CH3399/4.1','Đọc chức năng trên nhãn thành phần','Antigen, adjuvant and excipients','Một từ điển dịch cả excipient và adjuvant là “tá dược”. Có thể suy mọi chất trong cột excipients đều làm tăng đáp ứng miễn dịch?',[
 ['Dòng cần giải nghĩa',['Kháng nguyên','Bổ trợ','Ổn định','Bảo quản'],1]
],i=>{
 let en=['Antigen','Adjuvant','Stabilizer','Preservative'],desc=[['Hệ miễn dịch','nhận diện đích gì?'],['Thành phần nào','hỗ trợ đáp ứng?'],['Đặc tính nào','được duy trì?'],['Hạn chế nguy cơ','nhiễm bẩn nào?']];
 let s=rect(12,13,214,215,1,'none')+seq(4,j=>ghost(rect(27,26+50*j,185,39,j)+vt(39,51+50*j,en[j],j,17,'start'),i===j,.46));
 return [s+arrow(220,45+i*50,286,116,i)+tagBox(295,68,215,96,desc[i],i,18),en[i]+' · '+desc[i].join(' ').toLowerCase(),
 ['Đích nhận diện đặc hiệu là phần mà chế phẩm hướng đáp ứng tới. Cần đọc cả vai trò và dạng sản phẩm.','Chất bổ trợ miễn dịch được nêu theo vai trò tăng cường hoặc điều chỉnh đáp ứng với kháng nguyên. Từ excipient tự nó rộng hơn.','Chức năng chính được nêu là duy trì đặc tính của chế phẩm trong điều kiện đã đánh giá.','Chất bảo quản có vai trò hạn chế nguy cơ nhiễm bẩn vi sinh trong những sản phẩm phù hợp. Không phải mọi dạng trình bày đều có chất này.'][i]]
},'Không. Excipient là tên nhóm rộng tùy quy ước của tài liệu. Cần đọc mục chức năng. Stabilizer nói về tính ổn định, còn adjuvant ở đây nhấn tác dụng bổ trợ miễn dịch. Một thành phần có thể có nhiều vai trò.')
plate('CH3399/4.2','Hồ sơ có bốn dòng nhưng ba loại thông tin','Formulation, residuals and presentation','Trong một bảng có tên một chất tồn dư và một dòng ghi “lọ đơn liều”. Có nên đếm hai dòng ấy thành hai tá dược?',[
 ['Đọc dòng',['Bề mặt','Tồn dư','Dạng lọ','Dung môi kèm']]
],i=>{
 let v=rect(58,24,70,19,1)+ink('M66 44 V63 L43 85 V180 Q43 193 57 193 H129 Q143 193 143 180 V85 L120 63 V44 Z',1,2,'none')+rect(50,105,86,80,0,washes[0],4)+seq(5,j=>dot(64+14*j,104,4,0))+dot(105,158,5,3)+rect(180,84,40,14,2)+rect(174,98,52,95,2);
 let p=[[90,104],[105,158],[142,85],[200,123]][i],q=[['Chức năng','Tại bề mặt'],['Nguồn gốc','Dấu vết còn lại'],['Quy cách','Lọ đơn liều'],['Trình bày','Có dung môi kèm']][i];
 return [v+ring(...p,12,3,'none',2.8)+line(p[0]+12,p[1],266,63,3,true)+tagBox(269,29,236,79,q,3,17)+tx(388,147,'Hồ sơ giả định',16,true)+tx(388,172,'Vị trí chỉ là ký hiệu',15),q.join(' · '),
 ['Chất hoạt động bề mặt được mô tả qua ảnh hưởng ở bề mặt phân cách. Đọc tiếp mục vai trò để biết lý do xuất hiện.','Tồn dư được ghi theo nguồn gốc trong lịch sử của sản phẩm. Tên chất riêng lẻ chưa chứng minh nó được thêm vào để làm nhiệm vụ nào trong thành phẩm.','“Đơn liều” là thông tin về dạng trình bày, không phải tên một phân tử.','Thông tin “có dung môi kèm” nói về cách đóng gói những phần được cung cấp. Chưa thể kết luận dung môi là chất bổ trợ miễn dịch.'][i],211]
},'Không. Dòng tồn dư mô tả nguồn gốc một dấu vết, còn đơn liều mô tả quy cách lọ. Muốn đếm tá dược cần tìm phạm vi của bảng thành phần và vai trò đã công bố.')
plate('CH3399/4.3','Tỷ lệ duy trì và độ cao cuối kỳ','Persistence and reactogenicity','A còn 60 trên mức ban đầu 150. B còn 45 trên 75. B duy trì tỷ lệ cao hơn có đồng nghĩa mức cuối cao hơn không?',[
 ['Tiêu chí',['Mức ban đầu','Cuối kỳ','Tỷ lệ còn','Phản ứng ghi nhận'],2]
],i=>{
 let d=[[150,75],[60,45],[40,60],[12,18]][i],u=i<2?' đv':'%',m=[160,160,100,100][i];
 return [tx(259,25,['Chỉ dấu trước theo dõi','Cùng chỉ dấu ở cuối kỳ','Mỗi nhóm chuẩn hóa theo đầu kỳ','Tỷ lệ người có phản ứng quy định'][i],17,true)+seq(2,j=>{let x=105+j*221,h=d[j]/m*127;return rect(x,190-h,90,h,j)+vt(x+45,182-h,d[j]+u,j)+tx(x+45,218,'Nhóm '+(j?'B':'A'),16,true)})+line(41,190,481,190,1),
 (d[0]>d[1]?'A':'B')+' có giá trị lớn hơn trên trục đã chọn', ['Hai nhóm có điểm xuất phát khác nhau. Đặt trên cùng đơn vị cho biết chênh lệch 75 đơn vị.','Đến cuối kỳ A vẫn cao hơn 15 đơn vị. Tỷ lệ còn lại cần so với xuất phát điểm của mỗi nhóm.','A còn 60/150 = 40%, B còn 45/75 = 60%. Tỷ lệ còn là phép so trong từng nhóm.','Ví dụ có 12 trong 100 người ở A và 18 trong 100 người ở B ghi nhận ít nhất một phản ứng theo định nghĩa. Trục này không đo nồng độ hay mức giảm bệnh.'][i],234]
},'B giữ tỷ lệ lớn hơn vì mẫu số ban đầu nhỏ hơn, dù mức cuối 45 vẫn thấp hơn 60. Cả hai thước đo đều chưa thay cho số liệu chức năng, độ nặng của phản ứng hay lợi ích lâm sàng.')
plate('CH3399/4.4','Khi gộp hai tầng, thứ tự có đổi không?','Confounding and Simpson’s paradox','Trong từng tầng, tỷ lệ đạt ở A cao hơn B 5 điểm phần trăm. Nếu đa số người của A ở tầng khó đạt, thứ tự gộp có thể đảo không?',[
 ['Tỷ trọng tầng khó trong A',10,90,80,10,'%'],['Tỷ trọng tầng khó trong B',10,90,20,10,'%']
],(a,b)=>{
 let rates=[.95-.5*a/100,.90-.5*b/100],mix=[a,b];
 let s=seq(2,j=>vt(14,58+j*69,j?'B':'A',j,18,'start')+vstrip(48,33+j*69,326,40,[[mix[j],3,mix[j]+'%'],[100-mix[j],1,(100-mix[j])+'%']])+vt(445,59+j*69,pc(rates[j]),j,18));
 return [tx(208,20,'Cơ cấu hai tầng',15,true)+tx(445,20,'Tỷ lệ đạt',15,true)+s+vt(259,180,'Cam · Tầng khó đạt       A 45%    B 40%',3,16)+vt(259,207,'Lam · Tầng dễ đạt         A 95%    B 90%',1,16),
 Math.abs(rates[0]-rates[1])<1e-6?'Hai tỷ lệ gộp bằng nhau':rates[0]>rates[1]?'A cao hơn khi gộp':'B cao hơn khi gộp',
 'A đạt '+a+'% × 45% + '+(100-a)+'% × 95% = '+pc(rates[0])+'. B đạt '+b+'% × 40% + '+(100-b)+'% × 90% = '+pc(rates[1])+'. Trong mô hình này, nếu tỷ trọng tầng khó bằng nhau thì A luôn hơn B 5 điểm phần trăm.',225]
},'Có. Khi tầng khó chiếm 80% ở A và 20% ở B, A đạt 55%, B đạt 80%. Đặt tỷ trọng cả hai bằng 50% thì A đạt 70%, B đạt 65%. Số gộp phụ thuộc cơ cấu, vì thế chênh lệch thô chưa tách được riêng tác dụng của một thành phần.')


plate('CH3399/5.1','Một phân tử hay cả kiến trúc hạt?','Recombinant protein and virus-like particle','Hai hồ sơ đều ghi protein tái tổ hợp. Chỉ từ dòng này có biết kháng nguyên được tổ chức thành VLP không?',[
 ['Cấp cấu trúc',['Phân tử','Hạt VLP','So hai cấp'],2]
],i=>{
 let glyph=(x,y,k)=>ring(x,y,14,k)+ink('M'+(x-8)+' '+y+' q6 -16 10 0 t7 0',k,2.8);
 let s=ghost(glyph(66,85,1)+glyph(126,132,1)+glyph(175,66,1)+vt(122,209,'Protein riêng lẻ',1),i!==1)+line(258,28,258,213,2,true);
 let b=seq(12,j=>glyph(390+67*Math.cos(j*Math.PI/6),103+67*Math.sin(j*Math.PI/6),0))+vt(390,98,'Không có',0,14)+vt(390,119,'bộ gene đích',0,14)+vt(390,209,'Cấu trúc hạt',0);
 return [s+ghost(b,i!==0),['Đọc nguồn của phân tử','Đọc hình thái tập hợp','Hai trục mô tả có thể cùng đúng'][i],
 ['Biểu tượng tròn nhỏ đại diện một tiểu đơn vị. Tên công nghệ sản xuất phân tử chưa mô tả cách sắp xếp chúng.','Hình hạt giống virus cho thấy các đơn vị cấu trúc lặp lại ở bề mặt. Khoảng trống ở giữa nhấn mạnh vắng bộ gene của virus đích.','Một sản phẩm có thể chứa protein tái tổ hợp được tổ chức thành VLP. Một epitope có thể phụ thuộc cấu trúc ba chiều, nên chỉ đếm đơn vị là chưa đủ.'][i],228]
},'Chưa biết. “Tái tổ hợp” miêu tả nguồn của protein, còn VLP miêu tả cấu trúc cấp cao của tập hợp. Đọc phần đặc trưng cấu trúc để xác nhận hạt có hiện diện.')
plate('CH3399/5.2','Tách vật mang, thông tin và đích','Cargo, carrier and antigen','Câu “đã đo protein đích nên biết chế phẩm ban đầu là mRNA” còn thiếu thông tin nào?',[
 ['Hồ sơ mô tả',['mRNA','DNA','Vector virus','Protein có sẵn']]
],i=>{
 let rna=(x,y,k)=>sampled(46,t=>[x+128*t,y+12*Math.sin(4*Math.PI*t)],k,4);
 let prot=(x,y)=>ink('M'+x+' '+y+' c-4 -43 95 -22 53 17 s-39 -57 20 -12 s24 -24 61 -14',0,5);
 let s=[rna(53,89,1),rna(53,78,1)+rna(53,100,2),vaccineRosette(119,89,44,2,10)+vt(119,94,'Tin',2),prot(52,89)][i];
 return [s+prot(333,90)+tx(117,21,'Trong chế phẩm',16,true)+tx(393,21,'Đích đang xét',16,true)+line(256,28,256,157,3,true)+tagBox(6,166,229,50,['RNA thông tin','DNA','Vector mang thông tin','Protein kháng nguyên'][i],1)+tagBox(277,166,235,50,'Protein được nhận diện',0),
 ['Phân tử RNA','Phân tử DNA','Phương tiện mang','Kháng nguyên trực tiếp'][i],
 ['mRNA mang thông tin mã hóa protein đích. Hai hình biểu trưng cho hai loại phân tử.','DNA và protein có thể cùng được đề cập vì một bên chứa thông tin di truyền và bên kia là kháng nguyên biểu hiện.','Cụm “vector virus” nêu hệ mang thông tin. Cần phân biệt vật mang với tác nhân gây bệnh mà mục tiêu dự phòng hướng tới.','Trong ví dụ này protein kháng nguyên hiện diện trực tiếp trong chế phẩm. Phía phải vẫn vẽ cùng biểu tượng như các hồ sơ khác.'][i],231]
},'Còn thiếu mô tả thành phần và nền tảng của chế phẩm. Cùng một loại đích protein có thể được nêu trong hồ sơ mRNA, DNA, vector hoặc protein. Đọc ngược từ tên đích không cho một đáp án duy nhất.')
plate('CH3399/5.3','Ba chủ thể trong một bản thuyết minh','Cell substrate and product attributes','Nếu tài liệu chỉ công bố thay đổi nguồn tế bào trong sản xuất thì có đủ kết luận hai thành phẩm tương đương?',[
 ['Câu hỏi của người đọc',['Nguồn','Sản phẩm','Người nhận','So sánh']]
],i=>{
 let s=seq(3,j=>{let x=84+176*j;let a=[seq(4,k=>ring(x-23+46*(k%2),61+45*Math.floor(k/2),19,0)+dot(x-18+46*(k%2),61+45*Math.floor(k/2),6,0)),rect(x-29,45,58,19,1)+rect(x-35,65,70,66,1)+vt(x,105,'P',1,19),ring(x,56,23,2)+ink('M'+(x-45)+' 134 Q'+x+' 31 '+(x+45)+' 134Z',2,2,washes[2])][j];
 return ghost(a+tagBox(x-75,157,150,61,[['Nền tế bào','Nguồn'],['Thành phẩm','Thuộc tính'],['Người nhận','Đáp ứng']][j],j),i===j||i===3&&j===1,.43)});
 return [s+(i===3?vt(260,26,'So sánh trước và sau thay đổi',3):''),['Nêu nguồn trong hồ sơ','Tìm đặc tính của thành phẩm','Xem dữ liệu người nhận','Tìm bằng chứng so sánh'][i],
 ['Một dòng về nền tế bào mô tả lịch sử công nghệ. Chưa thể hiểu mọi cấu phần ở nguồn là thành phần của sản phẩm.','Nhận dạng, thành phần và hoạt lực là các câu hỏi về sản phẩm. Mỗi thuộc tính cần thông tin phù hợp.','Tế bào ở người nhận thuộc bối cảnh sinh học của người nhận. Tên một dòng tế bào sản xuất không tự mô tả đặc điểm của người được chủng ngừa.','Hồ sơ thay đổi là lý do đặt câu hỏi. Kết luận cần đánh giá có thể so sánh dựa trên tổng thể bằng chứng và mức độ liên quan của khác biệt.'][i],233]
},'Chưa đủ. Gọi tên nguồn tế bào chỉ nhận diện điều đã thay đổi. Muốn kết luận tính so sánh, cần xem bằng chứng về thuộc tính thành phẩm và các đánh giá bổ sung phù hợp với thay đổi.')
plate('CH3399/5.4','Kết cục nào đã được quan sát?','Preventive and therapeutic cancer vaccines','Một nghiên cứu ghi nhận giảm nhiễm kéo dài với các type đích. Có thể viết ngay “giảm từng ấy phần trăm mọi ung thư” không?',[
 ['Phạm vi dữ liệu',['Nhiễm đích','Tổn thương','Ung thư','Điều trị']]
],i=>{
 let p=['Nhiễm kéo dài','Tổn thương','Ung thư'],s=seq(3,j=>ghost(tagBox(6+177*j,56,153,62,[p[j],['Type đích','Xác định trước','Liên quan đích'][j]],j,15),i===j,.45)+(j<2?arrow(162+177*j,87,179+177*j,87,2):''));
 return [tx(260,28,'Dự phòng · các mốc bệnh có thể gặp',16,true)+s+tx(260,146,'Không phải mọi trường hợp đều tiến triển.',15)+ghost(tagBox(38,169,444,51,'Điều trị · bệnh đã có, theo dõi diễn biến',3),i===3,.41),
 ['Mục tiêu trung gian','Mốc tổn thương','Kết cục bệnh được định nghĩa','Câu hỏi điều trị'][i],['Cần giữ tên type, định nghĩa nhiễm kéo dài và thời gian theo dõi trong kết luận.','Một tổn thương xác định trước có thể là kết cục trung gian gần hơn với bệnh. Vẫn cần căn cứ khi suy đến ung thư.','Ngay khi đã có kết cục ung thư, chỉ kết luận trong phạm vi loại ung thư, quần thể và thời gian đã đánh giá.','Nghiên cứu điều trị đặt câu hỏi ở người đã có bệnh. Đối tượng và tiêu chí khác nghiên cứu dự phòng nhiễm.'][i],236]
},'Không. Kết cục đang đo là nhiễm kéo dài với type đích. Có thể cần thời gian dài để quan sát một kết cục khác và nhiều nguyên nhân ung thư nằm ngoài đích đã nêu. Không chuyển nguyên phần trăm giữa hai kết cục.')


plate('CH3399/6.1','Một hội chứng, nhiều căn nguyên','Syndrome and etiology','Một sổ báo cáo gộp 100 ca viêm màng não. Nếu 20 ca chưa xác định nguyên nhân, cần giữ chúng ở đâu khi tính tỷ trọng Hib?',[
 ['Mẫu số',['Mọi ca','Chỉ ca rõ căn nguyên'],0]
],i=>{
 let n=[32,25,8,15,20],lab=['Não mô cầu','Phế cầu','Hib','Khác đã rõ','Chưa rõ'],k=[0,1,3,2,-1];
 let s=pointField(25,27,100,10,21,j=>k[[32,57,65,80,100].findIndex(t=>j<t)],7);
 return [s+seq(5,j=>ghost((k[j]<0?ring(262,34+j*39,8,1,'none'):dot(262,34+j*39,8,k[j]))+tx(283,40+j*39,lab[j],16,true,'start')+tx(497,40+j*39,n[j],17,true,'end'),j!==4||!i,.38))+tx(260,246,'Mỗi chấm là một ca ghi nhận trong báo cáo.',15),
 i?'Hib chiếm 8/80 = 10% trong nhóm đã rõ':'Hib đã xác định chiếm 8/100 = 8% tổng số ca',
 i?'Loại 20 ca chưa biết làm đổi mẫu số thành 80. Tỷ trọng này mô tả nhóm có kết quả căn nguyên, có thể khác tỷ trọng thật ngoài cộng đồng.':'Cả 100 ca đều có hội chứng. Chỉ 8 ca đã được quy cho Hib. Chưa rõ có thêm ca Hib nào trong 20 vòng trống hay không.',260]
},'Khi mô tả toàn bộ 100 ca, giữ riêng nhóm chưa rõ và báo 8% đã xác định là Hib. Khi hỏi trong các ca đã xác định căn nguyên, mẫu số là 80 và tỷ lệ là 10%. Dù cách nào cũng không tự xếp ca thiếu dữ liệu vào nhóm nguyên nhân khác.')
plate('CH3399/6.2','Giải nghĩa các chữ viết tắt trên bốn hồ sơ','Viral targets and vaccine platforms','Cặp nào có cùng đích bệnh nhưng khác khả năng nhân lên của dạng vaccine toàn thể?',[
 ['Tìm theo',['Cùng đích','Cùng nền tảng sống','Protein tái tổ hợp']]
],i=>{
 let m=[[1,2],[0,2],[3]][i],rows=[['MMR','Sởi, quai bị, rubella','Sống giảm độc lực'],['IPV','Bại liệt','Bất hoạt'],['OPV','Bại liệt','Sống giảm độc lực'],['HepB*','Viêm gan B','Protein tái tổ hợp']];
 let s=tx(55,23,'Tên',15,true)+tx(205,23,'Đích',15,true)+tx(412,23,'Dạng đang xét',15,true)+rows.map(([n,t,b],j)=>ghost(tagBox(11,34+j*43,88,37,n,j,15)+tx(205,58+j*43,t,15,true)+vt(412,58+j*43,b,j,15),m.includes(j),.36)).join('');
 return [s+tx(260,232,'* Hồ sơ HepB ở đây là sản phẩm tái tổ hợp.',15),m.map(j=>rows[j][0]).join(' và '),
 ['Cùng phòng bại liệt nhưng I trong IPV chỉ inactivated. OPV là dạng sống giảm độc lực. Không suy nền tảng từ tên bệnh.','MMR là phối hợp cho ba bệnh và OPV phòng bại liệt. Chúng cùng thuộc nhóm sống giảm độc lực trong phân loại này.','Viêm gan B là tên bệnh. HBV là virus gây bệnh này. Cụm protein tái tổ hợp mô tả nguồn và bản chất kháng nguyên trong hồ sơ.'][i]]
},'IPV và OPV đều phòng bại liệt. Hai chữ viết tắt nhấn những khía cạnh khác nhau, nên phải đối chiếu cột mô tả. Đáp án phân loại này không phải chỉ định sử dụng.')
plate('CH3399/6.3','Tác nhân, vật truyền và số ca trong báo cáo','Parasite, vector and disease burden','Trong 100 phần của tổng số ca ban đầu, 30 phần nằm ngoài nhóm đích. Giả sử số ca ngoài đích giữ nguyên và số ca trong nhóm đích giảm một nửa. Tổng số ca giảm bao nhiêu phần trăm?',[
 ['Tỷ trọng ca thuộc đích',0,100,70,5,'%'],['Mức giảm giả định ở nhóm đích',0,100,50,5,'%']
],(p,d)=>{
 let a=100-p,b=p*(1-d/100),m=p*d/100;
 return [tx(12,27,'Tác nhân · ký sinh trùng',16,true,'start')+tx(507,27,'Vật truyền · muỗi',16,true,'end')+tx(18,70,'Ban đầu · 100 phần',16,true,'start')+vstrip(18,83,484,33,[[p,0,'Đích'],[a,1,'Ngoài đích']])+tx(18,157,'Sau giả định · còn '+vf(a+b)+' phần',16,true,'start')+vstrip(18,170,484,33,[[b,0,'Đích'],[a,1,'Ngoài đích'],[m,3,'Giảm']])+vt(260,233,'Phần giảm = '+p+'% × '+d+'% = '+vf(m)+'%',3,17),
 'Giảm '+vf(m)+'% trên toàn bộ số ca ban đầu',p===0?'Ban đầu không có ca thuộc đích nên phần giảm trong tổng số ca bằng 0. Thanh thứ hai chỉ cho một giả định. Không thể tính tỷ lệ giảm quan sát trong nhóm đích vì mẫu số của nhóm này bằng 0.':'Ca ngoài đích giữ nguyên, chưa xét tác động gián tiếp. Sau thay đổi giả định, ca thuộc đích còn '+vf(b)+'% tổng số ca ban đầu. Trong hình này, vector chỉ vật truyền bệnh.',250]
},'70% thuộc đích, giảm một nửa phần này làm tổng số ca giảm 35% với các giả định trên. Không được đánh đồng mức giảm trong nhóm đích với mức giảm toàn bộ số ca, hoặc chuyển con số giả định thành hiệu quả của một vaccine cụ thể.')
plate('CH3399/6.4','Khi type hiếm và type thường gặp đổi chỗ','Valency and serotype distribution','Có 100 ca giả định thuộc bốn type A, B, C và D, lần lượt là 60, 20, 10 và 10 ca. Hai danh sách A + B và B + C + D lần lượt khớp bao nhiêu ca? Khi nào hai số đếm bằng nhau?',[
 ['Số ca type A trong 100 ca',0,80,60,2,' ca']
],a=>{
 let v=[a,20,(80-a)/2,(80-a)/2],p=a+20,q=100-a;
 return [seq(4,j=>{let x=38+124*j,h=v[j]*1.4;return (h?rect(x,154-h,72,h,j):'')+vt(x+36,145-h,v[j],j)+tx(x+36,175,'ABCD'[j],16,true)})+line(20,154,500,154,1)+tagBox(9,194,244,46,'A + B · '+p+' ca',1)+tagBox(265,194,245,46,'B + C + D · '+q+' ca',0),
 p===q?'Hai bộ cùng khớp '+p+' ca':(p>q?'Bộ hai type':'Bộ ba type')+' khớp nhiều hơn '+Math.abs(p-q)+' ca',
 'Giữ B ở 20 ca, chia đôi phần còn lại sau khi trừ A và B cho C và D. Hai bộ cùng có B nên chỉ cần so A với C + D. Đây là mức khớp căn nguyên. Dự báo số ca ngăn được còn cần hiệu quả theo type và thông tin khác.',255]
},'A+B khớp 80 ca, B+C+D khớp 40 ca. Hai bộ ngang nhau tại A = 40 vì phần C+D cũng là 40. Nhiều type hơn chưa chắc bao phủ tỷ trọng căn nguyên lớn hơn tại một địa phương.')


plate('CH3399/7.1','Đâu là hệ thống, đâu là kết quả kiểm tra?','Quality assurance and quality control','Một báo cáo cho thấy các chỉ tiêu đã kiểm đều nằm trong giới hạn. Chừng đó đã mô tả đủ toàn bộ hệ thống QA chưa?',[
 ['Đọc bằng chứng',['Quản lý thay đổi','Kết quả kiểm','Tiêu chuẩn','GMP']]
],i=>{
 let s=rect(10,10,500,220,0)+vt(260,39,'QA · Hệ thống bảo đảm chất lượng',0)+ghost(tagBox(27,63,183,62,['Quản lý','thay đổi'],2),i===0,.45)+ghost(tagBox(27,143,183,63,['GMP','Thực hành tốt'],1),i===3,.45)+rect(229,60,259,146,1,'none')+vt(358,85,'QC · Kiểm tra',1)+ghost(tagBox(247,97,223,39,'Kết quả đo',0),i===1,.4)+ghost(tagBox(247,151,223,39,'Tiêu chí để đối chiếu',3),i===2,.4);
 return [s,['Hồ sơ quản lý thay đổi','Kết quả QC theo phạm vi kiểm','Tiêu chuẩn chất lượng','Thực hành tốt sản xuất'][i],
 ['Ghi nhận lý do, đánh giá và phê duyệt thay đổi phản ánh hoạt động của hệ thống chất lượng rộng hơn một phép kiểm.','Một kết quả QC trả lời cho chỉ tiêu và đối tượng được kiểm. Hình đặt QC trong phạm vi QA theo cách nhìn quản lý chất lượng tổng thể.','Tiêu chuẩn quy định các thuộc tính, phương pháp tham chiếu và tiêu chí chấp nhận. Hình đặt tiêu chí cạnh kết quả để minh họa vai trò đối chiếu.','GMP là khung thực hành tốt trong sản xuất và kiểm soát. Các ô chỉ nêu ví dụ, hoạt động GMP và QC có phần giao nhau.'][i]]
},'Chưa. Kết quả đạt cung cấp bằng chứng cho phần kiểm đã xác định. Để nhận xét QA còn cần dữ liệu về hệ thống như tài liệu, phân công trách nhiệm, quản lý thay đổi và theo dõi sai lệch.')
plate('CH3399/7.2','Bốn câu hỏi về cùng một thành phẩm','Identity, content, purity and potency','Hai hồ sơ A và B có cùng tên kháng nguyên và cùng lượng danh định. Dòng nào còn thiếu nếu cần so khả năng tạo tác dụng sinh học đã định nghĩa?',[
 ['Cột mở ra',['Nhận dạng','Hàm lượng','Độ tinh khiết','Hoạt lực'],3]
],i=>{
 let a=['Đúng chất X','Cùng lượng','Chưa có số liệu','Thiếu kết quả'],q=['Đúng đối tượng?','Có bao nhiêu?','Thành phần khác?','Tác dụng sinh học?'];
 let s=tagBox(7,14,506,48,q[i],i,19)+seq(2,j=>{let x=9+254*j;return rect(x,82,246,131,j,'none')+vt(x+123,109,'Hồ sơ '+(j?'B':'A'),j,17)+line(x+12,121,x+234,121,j)+vt(x+123,155,a[i],i,18)+tx(x+123,190,i<2?'Đã nêu':'Để trống',15)});
 return [s,q[i],['Xác nhận đúng đối tượng được nhận diện. Điều này chưa cho biết bao nhiêu X hoặc chức năng sinh học của X.','Hai hồ sơ ghi cùng lượng danh định. Từ lượng bằng nhau chưa thể tính mức hoạt lực tương đối.','Để đánh giá thành phần không mong muốn cần trường thông tin riêng. Ô trống không thể đọc là không có tạp chất.','Đây là cột cần khi so tác dụng sinh học đã quy định. Phải xét cùng căn cứ và đơn vị tham chiếu, tránh dùng tên hoặc khối lượng để lấp ô trống.'][i],230]
},'Cần bằng chứng về hoạt lực. Tên, lượng và độ tinh khiết là các thuộc tính khác nhau. Ngay cả kết quả hoạt lực đạt cũng chưa định lượng trực tiếp mức giảm bệnh ở người.')
plate('CH3399/7.3','Phân biệt mã sản phẩm và mã lô','Licensure and independent lot release','Một hồ sơ cấp phép có liên hệ tới ba lô, chỉ lô 02 có bản ghi đánh giá độc lập trong tập tài liệu. Có thể suy gì cho hai lô còn lại?',[
 ['Xem nhánh',['Lô 01','Lô 02','Lô 03'],1]
],i=>{
 let s=tagBox(100,9,320,47,'Cấp sản phẩm · P',1,17)+seq(3,j=>ghost(line(260,56,84+176*j,94,1)+tagBox(7+176*j,94,154,46,'P / 0'+(j+1),j)+arrow(84+176*j,145,84+176*j,162,j)+tagBox(7+176*j,168,154,57,j===1?['Có bản ghi','đánh giá']:['Chưa thấy','bản ghi'],j===1?0:2,15),i===j,.46));
 return [s,'Đang tra P / 0'+(i+1),i===1?'Tài liệu liên kết đúng mã 02. Vẫn phải đọc nội dung, thẩm quyền và kết luận của bản ghi. Có hồ sơ chưa đồng nghĩa kết quả đạt.':'Tập được cung cấp còn thiếu bản ghi cho lô đang tra. Không lấy tài liệu của mã 02 thay thế, cũng không kết luận ngoài tập này chưa từng có đánh giá.',241]
},'Tập tài liệu chưa chứng minh kết quả đánh giá độc lập của lô 01 và 03. Cấp phép sản phẩm và xem xét từng lô có đơn vị quyết định khác nhau. Truy xuất đúng mã giúp phát hiện chỗ thiếu bằng chứng.')
plate('CH3399/7.4','Đoạn nào có bản ghi, đoạn nào còn thiếu?','Stability and traceability','Nhãn còn hạn, đầu kỳ và cuối kỳ đều có hồ sơ. Hai mốc đã biết có chứng minh cả quãng giữa được ghi nhận liên tục?',[
 ['Số đoạn thiếu liên tiếp',0,5,3,1,' đoạn']
],n=>{
 let s=seq(10,j=>{let miss=j>=2&&j<2+n;return (miss?line(15+j*49,96,61+j*49,96,3,true,3):rect(15+j*49,79,45,34,0))+tx(37+j*49,138,j+1,14,true)})+tx(15,29,'Mốc đầu',16,true,'start')+tx(501,29,'Mốc cuối',16,true,'end')+line(15,38,15,68,1)+line(501,38,501,68,1)+vt(260,176,'Xanh · có bản ghi     Nét đứt · thiếu bản ghi',1,16)+vt(260,209,'Thời hạn trên nhãn còn hiệu lực trong ví dụ',2,16);
 return [s,10-n+'/10 đoạn có hồ sơ',n?'Thiếu thông tin ở '+n+' đoạn. Hai đầu có bản ghi không thay cho phần giữa. VVM chỉ phản ánh một khía cạnh phơi nhiễm nhiệt tích lũy, không tái tạo toàn bộ lịch sử.':'Đã có bản ghi ở cả mười đoạn. Tính đầy đủ và nội dung có phù hợp yêu cầu hay không vẫn là hai câu hỏi khác nhau.',228]
},'Chưa. Hạn dùng gắn với những điều kiện được quy định. Khoảng trống trong hồ sơ tạo sự không chắc chắn, tự nó không chứng minh đã có sai lệch. Đánh giá sản phẩm cụ thể thuộc quy trình và người có thẩm quyền.')


plate('CH3399/8.1','Bốn câu hỏi trước và sau cấp phép','Phases of clinical evaluation','Một nghiên cứu sau cấp phép theo dõi một biến cố hiếm. Chỉ nhìn số người tham gia có thể xác định đây là pha III hay IV?',[
 ['Chọn trọng tâm',['Ban đầu','Mở rộng','Xác nhận','Sau cấp phép'],3]
],i=>{
 let a=[['I','An toàn ban đầu'],['II','Đáp ứng, an toàn'],['III','Xác nhận lợi ích'],['IV','Sử dụng rộng rãi']];
 let s=seq(4,j=>ghost(ring(65+128*j,91,38,j)+vt(65+128*j,100,a[j][0],j,24)+tx(65+128*j,156,'Pha '+a[j][0],16,true),i===j,.4))+line(386,15,386,172,3,true)+tx(382,22,'Mốc cấp phép thường gặp',15,true,'end')+tagBox(65,183,390,48,a[i][1],i,18);
 return [s,'Pha '+a[i][0]+' · '+a[i][1],['Đặc biệt quan tâm các dấu hiệu an toàn ban đầu, có thể ghi nhận đáp ứng miễn dịch.','Các đánh giá mở rộng thường mô tả cả tính sinh miễn dịch và an toàn ở phạm vi lớn hơn.','Trọng tâm thường là xác nhận lợi ích trên kết cục được xác định trước và tiếp tục đánh giá an toàn.','Nghiên cứu sau cấp phép cho phép xem xét câu hỏi trong điều kiện sử dụng rộng. Ngoài thử nghiệm pha IV còn có các hoạt động giám sát khác.'][i]+' Sơ đồ khái quát, các pha có thể chồng lấp.',246]
},'Cỡ mẫu riêng lẻ không định nghĩa pha. Xét thời điểm so với cấp phép, mục tiêu và thiết kế. Một nghiên cứu pha IV thuộc bối cảnh sau cấp phép, nhưng một báo cáo tự phát riêng lẻ chưa phải thử nghiệm pha IV.')
plate('CH3399/8.2','Tìm chỗ sai lệch có thể xuất hiện','Randomization and blinding','Một nghiên cứu phân nhóm ngẫu nhiên nhưng người đánh giá triệu chứng biết nhóm của từng đối tượng. Phương diện nào còn dễ bị ảnh hưởng?',[
 ['Xem phần',['Phân bổ','Đánh giá mù','Đối chứng','Kết cục'],1]
],i=>{
 let s=ghost(vacCell(52,104,'N',1,31)+arrow(84,95,137,55,1)+arrow(84,114,137,161,1),i===0,.5)+ghost(tagBox(143,30,123,52,'Nhóm A',0)+tagBox(143,131,123,52,'Đối chứng',1),i===2,.52)+ghost(line(267,56,299,56,3,true)+line(267,157,299,157,3,true)+rect(301,27,24,160,2)+vt(313,113,'?',2,19),i===1,.5)+ghost(tagBox(357,31,149,51,'Kết cục X',0)+tagBox(357,131,149,51,'Kết cục X',1),i===3,.5);
 return [s+vt(260,225,['Cơ chế phân bổ','Thông tin người đánh giá biết','Nhóm làm mốc so sánh','Cùng định nghĩa và khoảng theo dõi'][i],i),
 ['Giảm sai lệch chọn nhóm','Ảnh hưởng của kỳ vọng','Bối cảnh đối chiếu','Giảm lựa chọn kết quả sau khi xem dữ liệu'][i],
 ['Ngẫu nhiên hóa giúp cân bằng yếu tố nền theo kỳ vọng. Hai nhóm thực tế vẫn có thể khác nhau do ngẫu nhiên.','Dấu hỏi là tình trạng biết nhóm. Khi người chấm biết nhóm, cách diễn giải triệu chứng chủ quan có thể khác giữa A và đối chứng.','Kết quả đối chứng giúp ước lượng điều có thể xảy ra nếu không có can thiệp đang xét, trong các điều kiện so sánh phù hợp.','Quy định trước biến cố X và khoảng theo dõi giúp việc so sánh nhất quán. Cả hai nhóm phải được ghi nhận theo quy tắc tương xứng.'][i]]
},'Đánh giá kết cục, nhất là triệu chứng chủ quan, còn có thể chịu ảnh hưởng của kỳ vọng. Phân bổ ngẫu nhiên tác động ở bước hình thành nhóm. Làm mù người đánh giá nhắm vào thông tin khi đánh giá.')
plate('CH3399/8.3','Một đường thời gian không có mũi tên nhân quả','Adverse events following immunization','Một biến cố sức khỏe bất lợi khởi phát hai ngày sau chủng ngừa. Thanh trượt chỉ ngày khởi phát. Nếu biến cố khởi phát trước ngày 0 thì thứ tự hai sự kiện đổi ra sao? Hai mốc thời gian có đủ để giải thích nguyên nhân không?',[
 ['Ngày xảy ra biến cố',-3,7,2,1,' ngày']
],t=>{
 let x=162+45*t;
 let s=line(24,118,485,118,1)+seq(11,j=>line(27+45*j,112,27+45*j,125,1)+tx(27+45*j,146,j-3,14,j===3))+line(162,57,162,118,0,false,3)+vt(162,40,'Chủng ngừa · ngày 0',0)+line(x,154,x,178,3,true,3)+dot(x,119,6,3)+vt(Math.max(92,Math.min(x,425)),205,'Khởi phát · ngày '+t,3);
 return [s,t<0?'Biến cố có trước':t===0?'Cùng ngày, chưa rõ thứ tự':'Biến cố khởi phát sau '+t+' ngày',
 t<0?'Biến cố đã khởi phát trước mốc đang xét nên không thỏa điều kiện xảy ra sau mốc này.':t===0?'Độ phân giải theo ngày không đủ sắp thứ tự hai sự kiện trong ngày 0.':'Với giả định là biến cố sức khỏe bất lợi, trình tự này phù hợp thuật ngữ AEFI. Muốn kết luận nguyên nhân phải xem thêm đánh giá và bằng chứng khác.',223]
},'Sau hai ngày đáp ứng quan hệ thời gian của khái niệm AEFI. Chuyển về ngày âm thì thứ tự đảo và biến cố ấy không còn là biến cố sau lần chủng ngừa này. Mốc sau hai ngày tự nó chưa xác định nguyên nhân.')
plate('CH3399/8.4','Từ tần suất nền đến số biến cố kỳ vọng','Observed versus expected events','Tần suất nền là 4 biến cố trên 10.000 người-tháng. Nếu theo dõi tổng cộng 30.000 người-tháng thì 12 biến cố có vượt mức kỳ vọng về số học?',[
 ['Tổng theo dõi',10000,60000,30000,5000,' người-tháng'],['Biến cố quan sát',0,30,12,1,' ca']
],(u,o)=>{
 let e=4*u/10000;
 return [vchart(['Quan sát','Kỳ vọng'],[o,e],' ca',30)+vt(260,151,'Nền · 4 ca / 10.000 người-tháng',1,17)+tx(260,187,'Kỳ vọng = 4 × '+vf(u)+' / 10.000 = '+e,16,true),
 'Quan sát / kỳ vọng = '+vf(o/e,3),'Chênh lệch '+vf(o-e)+' biến cố so với giá trị kỳ vọng. So sánh có ý nghĩa khi định nghĩa biến cố, cấu trúc dân số, cách ghi nhận và khoảng thời gian tương thích. Còn phải xét dao động ngẫu nhiên.',205]
},'Kỳ vọng 4 × 30.000 / 10.000 = 12. Tỷ số bằng 1 nên không vượt về số học. Sự trùng này chưa chứng minh hoàn toàn không có nguy cơ, cũng không cho biết nguyên nhân ở từng trường hợp. Báo cáo tự phát thường thiếu mẫu số để làm phép tính tương tự.')


plate('CH3399/9.1','Mỗi người đóng góp một đoạn thời gian','Person-time at risk','Bốn người đóng góp lần lượt 6, 4, 2 và 6 tháng có nguy cơ. Người 2 và người 3 kết thúc theo dõi đúng lúc mỗi người có biến cố đầu tiên. Hai người còn lại chưa có biến cố khi kết thúc quan sát. Mẫu số của mật độ mới mắc là bao nhiêu?',[
 ['Thời gian người thứ tư',1,6,6,1,' tháng']
],t=>{
 let pts=[6,4,2,t],u=t+12;
 let s=seq(7,j=>line(94+61*j,41,94+61*j,189,1,true,1)+tx(94+61*j,27,j,15,true))+seq(4,j=>{let x=94+61*pts[j],y=59+j*39;return tx(11,y+5,'Người '+(j+1),16,true,'start')+line(94,y,x,y,0,false,7)+(j===1||j===2?dot(x,y,9,3):ring(x,y,7,1,'var(--paper)'))});
 return [s+tx(260,216,'Trục tháng · chấm cam là biến cố đầu tiên',15),
 '2 / '+u+' × 100 ≈ '+vf(200/u,2)+' biến cố trên 100 người-tháng','Cộng chiều dài bốn đoạn, 6 + 4 + 2 + '+t+' = '+u+' người-tháng. Dừng đóng góp khi có biến cố đầu tiên hoặc kết thúc quan sát. Hai chấm cam vẫn giữ nguyên khi thay độ dài dòng cuối.',234]
},'Với dữ kiện ban đầu, mẫu số là 18 người-tháng. Mật độ là 2/18 × 100 ≈ 11,11 trên 100 người-tháng. Tỷ phần thô 2/4 có đơn vị khác và không tự ước lượng được nguy cơ tại một mốc chung nếu có người kết thúc sớm.')
plate('CH3399/9.2','Mức giảm tương đối và tuyệt đối liên hệ thế nào?','Relative and absolute risk reduction','Cùng giảm tương đối 60%, khi nguy cơ nền đổi từ 5% lên 20% thì mức giảm tuyệt đối đổi thế nào?',[
 ['Nguy cơ ở đối chứng',1,40,5,1,'%'],['Giảm tương đối giả định',0,100,60,10,'%']
],(r,d)=>{
 let a=r*(100-d)/100;
 return [vchart(['Đối chứng','Nhóm xét'],[r,a],'%',40)+line(155+213*a/40,121,155+213*r/40,121,3,false,3)+vt(257,158,'Chênh '+vf(r-a)+' điểm phần trăm',3,18)+tx(260,193,'Cùng kết cục · cùng khoảng thời gian',16),
 'RR = '+vf(1-d/100)+' · ARR = '+vf(r-a)+' điểm phần trăm',
 'Nguy cơ ở nhóm xét = '+r+'% × '+pc(1-d/100)+' = '+vf(a)+'%. Trên 1.000 người ở mỗi nhóm, chênh lệch tương ứng '+vf((r-a)*10)+' ca theo mô hình. Để gọi là hiệu lực hay hiệu quả thực tế, xem bối cảnh nghiên cứu.',213]
},'Khi đối chứng 5%, nhóm xét 2%, giảm 3 điểm phần trăm. Khi đối chứng 20%, nhóm xét 8%, giảm 12 điểm phần trăm. Mức giảm tuyệt đối gấp bốn dù RR vẫn là 0,40.')
plate('CH3399/9.3','Khoảng tin cậy có chứa mốc hai nguy cơ bằng nhau?','Confidence interval for a risk ratio','Một RR được ước lượng bằng 0,75. Khi khoảng tin cậy đổi từ 0,60–0,94 sang 0,50–1,13, kết luận nào phải dè dặt hơn?',[
 ['Khoảng giả định',['0,60 – 0,94','0,50 – 1,13','0,45 – 1,25'],1],['Thang đọc',['RR','1 − RR theo %']]
],(i,j)=>{
 let [a,b]=[[.6,.94],[.5,1.13],[.45,1.25]][i],v=u=>j?pc(1-u):vf(u),x=u=>j?480-(u-.4)*453:45+(u-.4)*453,u=j?b:a,w=j?a:b;
 return [line(42,160,487,160,1)+seq(5,k=>{let z=.4+.2*k;return tx(x(z),187,v(z),15,true)})+line(x(1),58,x(1),161,3,true)+vt(x(1),35,'Mốc '+v(1),3,16)+line(x(u),109,x(w),109,0,false,5)+seq(2,k=>{let p=k? w:u;return line(x(p),99,x(p),119,0)+vt(x(p),91,v(p),0,15)})+dot(x(.75),109,8,1)+vt(x(.75),141,v(.75),1,16)+tx(260,221,'Khoảng tin cậy 95% giả định · trục tuyến tính',15),
 (b>=1?'Có chứa ':'Không chứa ')+v(1),'Giữ nguyên ước lượng điểm, chỉ đổi hai cận. '+(j?'Khi đổi từ RR sang 1 − RR, cận trên của RR cho cận dưới của mức giảm và ngược lại.':'RR bằng 1 ứng với hai nguy cơ bằng nhau. Khoảng càng rộng, ước lượng càng kém chính xác trên cùng thang đo.')+' Không suy ra xác suất cá nhân từ khoảng này.',238]
},'Khoảng thứ hai chứa 1 nên dữ liệu còn tương thích với cả hướng giảm và tăng nguy cơ ở mức tin cậy đang xét. Đổi 1 − RR được từ −13% tới 50%. Điều đó chưa chứng minh hai nhóm tương đương.')
plate('CH3399/9.4','Đếm riêng số đối tượng và số lần đọc','Unit of analysis and repeated measures','Một báo cáo có 6 đối tượng độc lập, mỗi đối tượng được đọc 4 lần. Có thể ghi 24 đối tượng độc lập khi đánh giá sai số giữa đối tượng?',[
 ['Đối tượng',3,8,6,1,''],['Lần đọc mỗi đối tượng',1,5,4,1,'']
],(n,r)=>{
 let s=seq(n,j=>{let x=15+124*(j%4),y=15+Math.floor(j/4)*94;return rect(x,y,114,83,j%4)+vt(x+57,y+27,'Mã '+(j+1),j%4,16)+pointField(x+57-(r-1)*9,y+55,r,r,18,j%4,6)});
 return [s+tx(260,221,'Một khung là một đối tượng · một chấm là một lần đọc',15),
 n*r+' số đo từ '+n+' đơn vị độc lập','Cùng mã có thể chia sẻ biến thiên của cùng một đối tượng. Tăng số chấm trong khung chỉ tăng số lần đo, số khung vẫn là '+n+'. Báo cáo cả hai con số và cách đã tính đến phụ thuộc giữa các lần đọc.',240]
},'Không. Có 24 số đo, 6 đối tượng độc lập theo giả định. Nếu coi mọi số đo là người hay đơn vị mới, độ chính xác có thể bị phóng đại. Hãy kiểm tra thêm đơn vị phân bổ, các cụm và số bị mất theo dõi.')


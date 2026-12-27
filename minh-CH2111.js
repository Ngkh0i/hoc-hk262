'use strict';

plate('CH2111/1.1','Một nhãn hóa chất trả lời được phần nào?','RAMP framework','Hai tình huống dùng cùng sản phẩm nên có cùng biểu tượng trên nhãn. Có thể từ biểu tượng ấy kết luận mức rủi ro trong hai tình huống giống nhau?',[
 ['Câu hỏi',['Nhận diện','Đánh giá','Giảm thiểu','Chuẩn bị']]
],i=>{
 let a=[['R','Có mối nguy gì?'],['A','Ai có thể phơi nhiễm?'],['M','Biện pháp nào đã có?'],['P','Ai hỗ trợ khi có sự cố?']];
 let s=seq(4,j=>{let x=68+128*j;return ghost(ring(x,55,37,j)+vt(x,64,a[j][0],j,25),i===j,.43)+(j<3?arrow(x+41,55,x+86,55,1):'')})+arrow(68+128*i,99,68+128*i,121,i)+tagBox(12,127,495,65,a[i][1],i,18);
 return [s+tx(260,227,'Bốn câu hỏi để đọc tình huống an toàn',15),
 ['Recognize hazards','Assess risks','Minimize risks','Prepare for emergencies'][i],
 ['Nhãn và phiếu dữ liệu an toàn giúp nhận diện đặc tính nguy hại. Cần khớp đúng tên sản phẩm.','Rủi ro còn phụ thuộc hoàn cảnh, đường tiếp xúc, mức phơi nhiễm và hậu quả có thể xảy ra.','Đánh giá thông tin về biện pháp kiểm soát hiện có và rủi ro còn lại trong hồ sơ được phê duyệt.','Cần biết kênh báo sự cố, vai trò người phụ trách và quy định ứng phó đã phổ biến tại phòng học.'][i],243]
},'Không. Mối nguy gắn với khả năng gây hại. Rủi ro còn phụ thuộc điều kiện tiếp xúc và mức kiểm soát. Thông tin trên hình chỉ hướng dẫn đọc tình huống, việc đánh giá tại phòng phải theo người phụ trách và quy định áp dụng.')
plate('CH2111/1.2','Mở đúng trang của phiếu an toàn','Safety data sheet sections','Nhìn thấy một con số nhiệt độ sôi ở mục 9, có thể dùng nó thay cho thông tin kiểm soát phơi nhiễm không?',[
 ['Thông tin muốn tìm',['Mã sản phẩm','Nguy hại','Thành phần','Kiểm soát','Tính chất']]
],i=>{
 let n=[1,2,3,8,9][i],a=['Nhận dạng','Nhận diện nguy hại','Thành phần','Kiểm soát tiếp xúc','Tính chất vật lý, hóa học'][i];
 let s=seq(16,j=>ghost(tagBox(11+(j%4)*54,18+49*Math.floor(j/4),46,40,j+1,n===j+1?3:1,15),j+1===n,.43))+tagBox(238,59,270,104,['SDS · Mục '+n,a],3,17);
 return [s+tx(260,236,'Số thứ tự trong khung SDS 16 mục',15),
 'Mục '+n+' · '+a,
 ['Đối chiếu mã nhận dạng và nhà cung cấp của sản phẩm trong hồ sơ. Cùng tên thông dụng chưa đủ bảo đảm cùng chế phẩm.','Xem phân loại nguy hại và các yếu tố ghi nhãn. Muốn xem thành phần hỗn hợp hãy so với mục 3.','Tìm thông tin về cấu tử theo phạm vi phải công bố. Tên một cấu tử không thể hiện tất cả đặc tính của hỗn hợp.','Đây là mục về giới hạn phơi nhiễm, kiểm soát và bảo vệ cá nhân. Cần dùng bản hiện hành đúng sản phẩm và quy định tại phòng học.','Các tính chất như trạng thái, khối lượng riêng và điểm sôi cần đọc kèm điều kiện. Tính chất riêng không thay thế đánh giá rủi ro.'][i],254]
},'Không. Điểm sôi là một đặc tính ở mục 9. Kiểm soát phơi nhiễm thuộc mục 8. Trước khi đọc hai mục đó cần khớp mã sản phẩm ở mục 1 và tình trạng cập nhật của phiếu.')
plate('CH2111/1.3','Dữ kiện độc tính thiếu cột nào?','Acute toxicity endpoints','Một bảng chỉ chép “50” và “120” từ hai nguồn. Có thể sắp hạng độc tính cấp chỉ bằng thứ tự hai số này không?',[
 ['Phần chú thích',['Bị cắt','Đơn vị','Tiêu chí','Bối cảnh']]
],i=>{
 let v=[['50','120'],['mg/kg','mg/L'],['LD₅₀','LC₅₀'],['Hệ A · theo liều','Hệ B · nồng độ']];
 let s=seq(4,j=>{let y=11+52*j;return tx(10,y+26,['Con số','Đơn vị','Tiêu chí','Mô tả'][j],15,true,'start')+seq(2,k=>tagBox(102+203*k,y,196,44,j<=i?v[j][k]:'…',j<=i?k:2,15))});
 return [s+tx(260,237,'Dữ liệu giả định minh họa cách đọc chú thích',15),
 i<1?'Thiếu cả đơn vị':'Hai cột khác đại lượng',
 ['Thứ tự số học chưa có ý nghĩa nếu chưa biết đại lượng, đơn vị và điều kiện.','mg/kg nêu khối lượng trên khối lượng. mg/L nêu khối lượng trên thể tích. Chưa có cơ sở xếp chung.','LD₅₀ là liều trung vị gây chết, LC₅₀ là nồng độ trung vị gây chết trong bối cảnh thử cụ thể.','Ngoài tiêu chí còn cần loài hay hệ đánh giá, đường phơi nhiễm và thời gian phù hợp. Không suy giới hạn an toàn cho người từ các số này.'][i],252]
},'Không. Trong hình, một số là liều và một số là nồng độ. Ngay cả cùng đơn vị cũng cần đối chiếu hệ thử, thời gian và đường phơi nhiễm. Tính tương thích hóa học lại là một câu hỏi riêng.')
plate('CH2111/1.4','Đọc hình dáng cùng ký hiệu hiệu chuẩn','Volumetric glassware','Một bình và một pipet đều ghi 25 mL. Vì sao ký hiệu In/TC và Ex/TD vẫn có ý nghĩa nếu cùng thể tích danh định?',[
 ['Dụng cụ',['Bình định mức','Pipet bầu','Ống đong','Bình cầu']]
],i=>{
 let p=[ink('M108 24V94L53 177Q41 199 65 199H188Q210 199 198 178L143 94V24M101 24H150',1,3,washes[1])+line(107,58,144,58,3,false,3),
 ink('M122 16V67C85 80 85 132 122 143L128 206L135 143C173 132 173 80 135 67V16',1,3,washes[1])+line(121,44,136,44,3,false,3),
 rect(94,24,65,165,1,washes[1],4)+line(79,191,177,191,1,false,6)+seq(13,j=>line(96,42+10*j,j%5===0?142:118,42+10*j,1)),
 ink('M109 20V77A62 62 0 1 0 145 77V20M103 20H151',1,3,washes[1])][i];
 let a=[['Bình định mức','Ví dụ In / TC'],['Pipet bầu','Ví dụ Ex / TD'],['Ống đong','Nhiều vạch thể tích'],['Bình cầu','Bình phản ứng']][i];
 return [p+tagBox(234,51,268,109,a,0,18)+tx(260,235,'Chức năng và ký hiệu mới quyết định cách đọc.',15),
 a.join(' · '),['To contain nghĩa là được hiệu chuẩn theo thể tích chứa ở vạch và điều kiện ghi trên bình.','To deliver nghĩa là được hiệu chuẩn theo thể tích chuyển ra theo quy ước của dụng cụ.','Ống đong có nhiều vạch. Độ phân giải và dung sai phải đọc trên đúng dụng cụ.','Bình cầu có thể ghi dung tích danh định. Dung tích ấy không biến bình thành dụng cụ đo thể tích chính xác.'][i],252]
},'TC nói thể tích chứa ở dấu mức. TD nói thể tích chuyển theo điều kiện hiệu chuẩn. Không mặc định thể tích chuyển ra bằng thể tích chứa khi còn phần lỏng bám. Kiểm tra thêm dung sai và nhiệt độ hiệu chuẩn trên chính dụng cụ.')


plate('CH2111/1.5','Tách điều mắt thấy khỏi điều suy ra','Raw data, calculation and interpretation','Sổ chỉ ghi “thu 3,2 g tinh thể tinh khiết”. Trong câu này, phần nào cần số cân ban đầu và phần nào cần bằng chứng khác?',[
 ['Lớp ghi chép',['Số gốc','Quan sát','Tính toán','Diễn giải']]
],i=>{
 let a=['Bì 12,80 g · Cả bì 16,00 g','Có chất rắn dạng tinh thể màu trắng','Phần thu 16,00 − 12,80 = 3,20 g','Độ tinh khiết còn cần dữ liệu riêng'];
 return [seq(4,j=>ghost(tagBox(10,10+55*j,126,46,['Dữ liệu','Mắt thấy','Suy ra','Kết luận'][j],j,15)+tx(151,39+55*j,a[j],16,true,'start'),j===i,.47)),
 ['Số đọc trực tiếp','Mô tả định tính','Khối lượng sau trừ bì','Đánh giá phạm vi bằng chứng'][i],
 ['Cần lưu số gốc, đơn vị và ký hiệu mẫu để có thể kiểm tra lại hiệu hai lần cân.','Màu sắc và dạng bên ngoài là thông tin quan sát. Không tự gắn nhãn tinh khiết từ màu trắng.','Hiệu hai số đọc cho khối lượng phần thu trong phạm vi đã cân. Hai số cùng ghi đến phần trăm gam nên kết quả viết 3,20 g trong ví dụ.','Khối lượng vừa tính có thể gồm tạp hoặc ẩm. Danh tính và độ tinh khiết cần căn cứ khác.'][i],237]
},'3,20 g được tính từ hai số cân. “Dạng tinh thể” mô tả quan sát. “Tinh khiết” là một kết luận cần chỉ tiêu và dữ kiện phân tích thích hợp. Lưu cả bốn lớp để người đọc có thể kiểm chứng.')
plate('CH2111/1.6','Theo đơn vị từ mL đến mmol','Mass fraction and amount of substance','Một bảng ghi 25 mL dung dịch, ρ = 1,20 g/mL, w = 10% và M = 60 g/mol. Số mol chất đang xét tính từ 30 g hay 3 g?',[
 ['Thể tích dung dịch',5,50,25,5,' mL'],['Phần khối lượng',5,40,10,5,'%']
],(v,w)=>{
 let total=v*1.2,m=total*w/100,n=m/60;
 let a=[[vf(v)+' mL','Dung dịch'],[vf(total)+' g','Toàn bộ'],[vf(m)+' g','Chất X'],[vf(1000*n,3)+' mmol','Chất X']];
 let s=seq(4,j=>tagBox(9+260*(j%2),14+131*Math.floor(j/2),230,73,a[j],j,17))+arrow(241,50,265,50,1)+arrow(383,91,134,141,2)+arrow(241,182,265,182,3);
 return [s+tx(260,248,'V × ρ     →     m dung dịch × w     →     m chất / M',16),
 'Lượng X ≈ '+vf(n,5)+' mol · c ≈ '+vf(n*1000/v,3)+' mol/L',
 'Tính m dung dịch = '+v+' × 1,20 = '+vf(total)+' g. Phần X chiếm '+w+'% khối lượng này. Chia khối lượng X cho M = 60 g/mol. Để tính nồng độ mol, dùng thể tích dung dịch theo lít.',264]
},'Từ 3 g của X. Dung dịch có khối lượng 30 g, trong đó 10% là X. Vậy n = 3/60 = 0,050 mol = 50 mmol và c = 0,050/0,025 = 2,0 mol/L.')
plate('CH2111/2.1','Dòng ngưng quay lại đâu?','Reflux and distillation','Hãy so ba chế độ trên hình. Dấu hiệu nào cho biết có dòng thu riêng? Nếu đã thấy một nhánh quay về thì có loại trừ được dòng thu không?',[
 ['Sơ đồ dòng',['Quay lại toàn bộ','Có dòng thu','Vừa hồi vừa thu']]
],i=>{
 let s=tagBox(19,132,176,68,'Hệ ban đầu',0,17)+tagBox(19,20,176,67,'Phần hơi',1,17)+arrow(102,127,102,92,1)+tagBox(315,20,186,67,'Phần ngưng',1,17)+arrow(202,54,306,54,1);
 s+=ghost(tagBox(315,132,186,68,'Phần thu riêng',2,17)+arrow(408,91,408,129,2),i>0,.19)+ghost(line(342,87,342,108,0)+line(342,108,234,108,0)+line(234,108,234,167,0)+arrow(234,167,200,167,0),i!==1,.07);
 return [s+tx(260,235,'Mũi tên đậm chỉ nơi phần vật chất đi tới.',15),
 ['Hồi lưu toàn phần','Chưng cất có thu','Dòng ngưng được chia'][i],
 ['Phần ngưng được biểu diễn quay lại hệ. Không có dòng sản phẩm ngưng tách riêng trong sơ đồ.','Có phần ngưng đi tới một phần thu tách biệt. Cần dữ kiện thành phần để biết phần thu chứa gì.','Một phần ngưng quay lại, phần khác được thu. Hai khái niệm có thể cùng xuất hiện trong một hệ chưng cất.'][i]+' Đây là sơ đồ cân bằng vật chất.',252]
},'Nếu có mũi tên đậm đến phần thu riêng thì sơ đồ có dòng thu. Một nhánh quay về vẫn có thể đi cùng một nhánh thu, như ở chế độ thứ ba. Chỉ khi toàn bộ phần ngưng trở về hệ mới là hồi lưu toàn phần trong mô hình này.')
plate('CH2111/2.2','Khi đường cân bằng cắt đường chéo','Vapor–liquid equilibrium and azeotrope','Tại một điểm bên trong miền thành phần, pha hơi và pha lỏng đều có phần mol X bằng 0,6. Có thể gọi đây là X tinh khiết không?',[
 ['Phần mol X trong lỏng',0,1,.6,.05,'']
],x=>{
 let f=t=>t+t*(1-t)*(.6-t),u=t=>45+414*t,y=t=>201-167*t,w=f(x);
 let s=line(45,201,461,201,1)+line(45,201,45,32,1)+line(45,201,459,34,2,true)+sampled(90,t=>[u(t),y(f(t))],0,3.5)+line(u(x),201,u(x),y(w),3,true)+line(45,y(w),u(x),y(w),3,true)+ring(u(.6),y(.6),8,2,'none')+dot(u(x),y(w),6,3)+seq(6,j=>tx(u(j/5),224,vf(j/5),14,true)+tx(33,y(j/5)+5,vf(j/5),14,true,'end'));
 return [s+tx(260,251,'Ngang · x lỏng     Dọc · y hơi     Nét đứt vàng · y = x',15),
 'y ≈ '+vf(w,4)+' · y − x ≈ '+vf(w-x,4),
 'Đường minh họa y = x + x(1 − x)(0,6 − x) trong hệ hai cấu tử ở áp suất cố định. Giao điểm bên trong tại x = 0,6 có y = x. Hai đầu x = 0 và 1 là các cấu tử tinh khiết trong mô hình.',267]
},'Không. Vì 0 < 0,6 < 1 nên vẫn có hai cấu tử. Khi hai pha cân bằng cùng thành phần ở điểm đẳng phí, sự hóa hơi và ngưng tụ cân bằng không làm giàu X tại điểm đó. Một đoạn nhiệt độ không đổi chưa đủ kết luận tinh khiết.')
plate('CH2111/2.3','Một tỷ phần hơi, hai cách cân','Mole fraction and mass fraction in vapor','Hơi chỉ gồm X và nước. Ở bộ số ban đầu, X chiếm 20% số mol, M của X là 144 g/mol và M của nước là 18 g/mol. Có người cho rằng thanh biểu diễn khối lượng X chỉ nên dài bằng một phần tư thanh nước, giống như khi đếm mol. Bạn sẽ kiểm tra lập luận đó thế nào?',[
 ['Tỷ phần mol X',5,60,20,5,'%'],['Khối lượng mol X',36,180,144,18,' g/mol']
],(p,M)=>{
 let a=p*M,b=(100-p)*18,w=a/(a+b);
 let s=vt(15,33,'Theo mol',1,16,'start')+vstrip(15,49,490,44,[[p,0,'X'],[100-p,1,'Nước']])+vt(15,135,'Theo khối lượng',1,16,'start')+vstrip(15,151,490,44,[[a,0,'X'],[b,1,'Nước']]);
 return [s+tx(260,228,'Quy về 100 mol hơi · giả định phần hơi được thu trọn',15),
 'X chiếm '+p+'% số mol và '+pc(w,2)+' khối lượng',
 'Trong 100 mol, X góp '+vf(a)+' g và nước '+vf(b)+' g. Tỷ lệ số mol theo áp suất riêng phần khi pha hơi gần lý tưởng. Phải nhân từng số mol với khối lượng mol tương ứng trước khi cộng khối lượng.',244]
},'X góp 20 × 144 = 2.880 g, nước góp 80 × 18 = 1.440 g. X chiếm 2/3 khối lượng. Dù ít phân tử hơn, mỗi mol X nặng gấp tám lần một mol nước.')


plate('CH2111/2.4','Pha đậm đặc hơn có chứa nhiều chất hơn?','Partition coefficient and phase inventory','K = Cₒ/Cₙ = 3. Pha hữu cơ 10 mL, pha nước 90 mL. Pha nào giữ nhiều X hơn, giả sử không ion hóa và hệ đạt cân bằng?',[
 ['Thể tích pha hữu cơ',10,90,10,5,' mL'],['Hệ số K',1,6,3,.5,'']
],(v,k)=>{
 let n=100-v,p=k*v/(k*v+n);
 let s=tx(17,29,'Thể tích hai pha · tổng 100 mL',16,true,'start')+vstrip(17,43,486,47,[[v,0,v+' mL'],[n,1,n+' mL']])+tx(17,130,'Lượng X tương đối',16,true,'start')+vstrip(17,143,486,47,[[p,0,pc(p)],[1-p,1,pc(1-p)]]);
 return [s+tx(260,225,'Lục · pha hữu cơ     Lam · pha nước',15),
 'Tỷ phần X ở pha hữu cơ '+pc(p,2),
 'Lượng chất tỷ lệ với nồng độ nhân thể tích. Chia cả hai lượng cho Cₙ thu được K × Vₒ = '+vf(k*v)+' và Vₙ = '+n+'. Vì thế phần ở pha hữu cơ là '+vf(k*v)+' / '+vf(k*v+n)+'. Bỏ qua mất mát và thay đổi thể tích.',241]
},'Pha nước giữ nhiều hơn. Tỷ số lượng hữu cơ/nước là 3 × 10/90 = 1/3. Vì vậy 25% X ở pha hữu cơ, 75% ở pha nước. Hệ số phân bố so nồng độ, không trực tiếp so tổng lượng.')
plate('CH2111/2.5','Lớp nào ở trên và lớp nào cần giữ?','Phase density and separation objective','Một bảng chỉ ghi “lớp trên”. Có đủ để xác định đó là pha hữu cơ hoặc là lớp cần giữ không?',[
 ['Khối lượng riêng pha hữu cơ',['0,80 g/mL','1,20 g/mL']],['Đích trong dữ liệu',['Chủ yếu ở hữu cơ','Chủ yếu ở nước']]
],(i,j)=>{
 let s=seq(2,k=>{let o=i===k,y=20+k*93,hit=o?j===0:j===1;
 return rect(23,y,259,91,o?0:1)+vt(151,y+34,o?'Hữu cơ':'Nước',o?0:1)+vt(151,y+64,o?(i?'1,20 g/mL':'0,80 g/mL'):'1,00 g/mL',o?0:1,15)+pointField(322,y+28,hit?8:2,4,26,3,7)+vt(473,y+52,hit?'80%':'20%',3,16)});
 return [s+tx(260,236,'Chấm cam · phần chất đích trong mỗi pha',15),
 'Phần lớn X trong lớp '+(i===j?'trên':'dưới'),
 'Pha có khối lượng riêng thấp hơn nằm trên trong mô hình hai lớp ổn định. Vị trí này không tự cho biết phân bố của X. Trích nhấn chuyển chất đích, rửa nhấn giảm tạp trong phần quan tâm, làm khan nhắm lượng nước còn lẫn.',253]
},'Chưa. Một pha hữu cơ có thể nhẹ hoặc nặng hơn nước. Phải đối chiếu khối lượng riêng của hai pha và số liệu phân bố của chính chất cần xét. “Trên” chỉ mô tả vị trí.')
plate('CH2111/2.6','Hằng số của một dạng và tỷ số của mọi dạng','Partition coefficient versus distribution ratio','Giả sử ở pha hữu cơ chỉ có HA, còn trong nước HA chiếm 1/4 tổng lượng acid. Hệ số của riêng HA là K = 4. Sau khi tính D cho tất cả các dạng, bạn có thể kết luận hai pha giữ số mol acid bằng nhau chưa?',[
 ['Tỷ phần HA trong lượng X ở nước',0,100,25,5,'%'],['K của HA',1,8,4,1,'']
],(p,k)=>{
 let d=k*p/100;
 return [tx(260,25,'Tổng nồng độ các dạng của X trong nước = 1 đơn vị',15,true)+vstrip(14,42,492,42,[[p,0,'HA'],[100-p,1,'A⁻']])+seq(2,j=>tagBox(14+251*j,116,241,81,j?['D · tính mọi dạng',vf(d)]:['K · riêng HA',k],j,17))+tx(260,230,'Mô hình bỏ qua A⁻ trong pha hữu cơ',15),
 'D = K × phần HA = '+k+' × '+vf(p/100)+' = '+vf(d,3),
 'K dùng riêng các nồng độ HA cân bằng làm tỷ số. D dùng tổng các dạng trong mỗi pha. '+(p?'Thêm phần A⁻ vào mẫu số làm D không lớn hơn K trong giả định này.':'Ở giới hạn HA tiến về 0, D tiến về 0. K cho trước là đặc trưng mô hình, không tính lại bằng phép chia 0/0.'),247]
},'D = 4 × 1/4 = 1. Tổng nồng độ ở hai pha bằng nhau theo mô hình, dù nồng độ HA ở hữu cơ gấp bốn HA trong nước. Muốn so tổng lượng cần thêm thể tích từng pha.')
plate('CH2111/2.7','Phần chất tan còn nằm trong dịch mẹ','Solubility and mother liquor','Hồ sơ ghi 12 g X ban đầu. Ở cân bằng, 100 mL dung môi trong hệ giữ tối đa 5 g X hòa tan. Giả sử không mất chất và phần rắn chỉ gồm tinh thể X khan. Tinh thể chiếm bao nhiêu phần trăm lượng X ban đầu?',[
 ['Khối lượng X trong báo cáo',3,16,12,1,' g'],['Lượng tan tối đa ở trạng thái cuối',1,10,5,1,' g']
],(m,s)=>{
 let a=Math.min(m,s),b=m-a;
 let h=rect(12,20,216,179,1,'none')+rect(17,76,206,118,1,washes[1],0)+pointField(41,91,a,5,41,1,5)+seq(b,j=>{let x=34+(j%8)*24,y=181-24*Math.floor(j/8);return ink('M'+x+' '+(y-9)+'l9 9l-9 9l-9 -9Z',2,2,washes[2])});
 return [h+tagBox(251,23,253,72,['Hòa tan',a+' g'],1)+tagBox(251,116,253,72,['Pha tinh thể',b+' g'],2)+tx(260,230,'Mỗi chấm và mỗi hình thoi đại diện 1 g trong mô hình.',15),
 'Cân bằng lượng '+m+' = '+a+' + '+b+' g',
 'Giả định không mất chất và đã đạt cân bằng. '+(m>s?'Phần vượt sức chứa bão hòa có thể ở pha tinh thể. Lượng cô lập thực tế còn phụ thuộc mất mát.':'Lượng có mặt không vượt sức chứa ở trạng thái cuối. Không dự đoán một khối lượng tinh thể âm.')+' Khả năng quá bão hòa liên quan việc phân biệt cân bằng với trạng thái tạm thời.',247]
},'Ở cân bằng còn 5 g trong dịch mẹ, nên có 12 − 5 = 7 g tinh thể trong mô hình. Tỷ lệ 7/12 ≈ 58,33%. Thiếu khối lượng trong phần tinh thể chưa tự chứng minh phản ứng không hoàn toàn.')


plate('CH2111/2.8','Theo dấu chất X ở hai nhánh lọc','Filtrate, residue and mass balance','Một phần có 8 g X được chia thành bã và dịch lọc. Dịch lọc chứa 6,5 g X. Nếu không có mất mát, bã chứa bao nhiêu X và có suy được khối lượng cả bã không?',[
 ['X trong dịch lọc',0,8,6.5,.5,' g'],['Theo dõi',['Dịch lọc','Bã lọc']]
],(d,i)=>{
 let m=[d,8-d];
 let s=tagBox(118,7,284,48,'Đầu vào · 8 g X',1)+line(260,56,260,81,1)+line(127,81,393,81,1)+seq(2,j=>ghost(arrow(127+266*j,81,127+266*j,111,j)+tagBox(8+266*j,117,238,79,[j?'Bã lọc':'Dịch lọc',vf(m[j])+' g X'],j,18),i===j,.44));
 return [s+tx(260,230,'Cân bằng riêng chất X, không phải toàn bộ hỗn hợp.',15),
 'Nhánh đã chọn có '+pc(m[i]/8,2)+' lượng X ban đầu',
 'Dịch lọc là phần đi qua, bã là phần giữ lại. X có thể xuất hiện ở cả hai. 8 − '+vf(d)+' = '+vf(8-d)+' g X trong bã. Tên lọc trọng lực hay lọc hút mô tả động lực, không tự chỉ phần nào là sản phẩm.',247]
},'Bã chứa 1,5 g X. Cả bã có thể còn chất khác hoặc chất lỏng giữ lại, nên chưa tính được khối lượng toàn bã. Ghi rõ “g X” để không nhầm hai phép cân bằng.')
plate('CH2111/2.9','Đọc riêng điểm giữa và độ rộng khoảng nóng chảy','Melting range and identification','Chuẩn có khoảng 134–136 °C, mẫu có 131–139 °C. Cùng điểm giữa 135 °C có đủ để nói cùng độ tinh khiết?',[
 ['Nửa độ rộng của mẫu',1,8,4,.5,' °C'],['Độ lệch tâm của mẫu',-4,4,0,1,' °C']
],(w,b)=>{
 let x=t=>261+17*(t-135);
 let s=seq(2,j=>{let c=135+j*b,h=j?w:1,y=53+86*j;return tx(11,y-22,j?'Mẫu':'Chuẩn',15,true,'start')+line(x(c-h),y,x(c+h),y,j,false,8)+dot(x(c-h),y,7,j)+dot(x(c+h),y,7,j)+vt(260,y-19,vf(c-h)+' – '+vf(c+h)+' °C',j,16)})+line(40,181,481,181,1)+seq(7,j=>tx(x(123+4*j),207,123+4*j,15,true));
 return [s+tx(260,235,'Trục nhiệt độ (°C) · hai đầu là bắt đầu và kết thúc',15),
 'Độ rộng chuẩn 2 °C · Mẫu '+vf(2*w)+' °C',
 'Mẫu có điểm giữa '+vf(135+b)+' °C. Khoảng rộng có thể liên quan thành phần, điều kiện đo hay độ trễ nhiệt. Cần xét thêm thông tin như kết quả hỗn hợp với chuẩn và dữ liệu nhận dạng độc lập.',250]
},'Không. Hai điểm giữa đều 135 °C nhưng khoảng rộng lần lượt 2 và 8 °C. Đọc cả hai đầu và điều kiện đo. Ngay cả một khoảng hẹp trùng chuẩn cũng chỉ là một bằng chứng hỗ trợ.')
plate('CH2111/2.10','Ba khối lượng, hai tỷ lệ','Isolated yield and purification recovery','Theo lý thuyết có thể tạo 10 g X. Phần thô có 8 g X, cuối cùng cô lập 6 g X tinh. 60% và 75% lần lượt có ý nghĩa gì?',[
 ['Lượng X trong phần thô',5,10,8,.5,' g'],['Thu hồi từ phần thô',10,100,75,5,'%']
],(m,r)=>{
 let q=m*r/100;
 return [vchart(['Lý thuyết','Trong thô','Đã cô lập'],[10,m,q],' g X',10)+vt(260,197,'Hiệu suất '+pc(q/10,2)+' · Thu hồi '+r+'%',1)+tx(260,229,'Các thanh cùng biểu diễn riêng chất đích.',15),
 'Y = '+pc(m/10)+' × '+r+'% = '+pc(q/10,2),
 'Thu hồi dùng '+vf(m)+' g X trước phần tinh chế làm mẫu số. Hiệu suất cô lập dùng 10 g X lý thuyết. Khi cân cả hỗn hợp cần biết tỷ phần X trước khi lập các tỷ số này.',246]
},'6/10 = 60% là hiệu suất cô lập so với lý thuyết. 6/8 = 75% là thu hồi của giai đoạn tinh chế. Nếu 8 g chỉ là khối lượng toàn phần thô thì chưa đủ dữ kiện để tính tỷ lệ thứ hai.')


function organicCO(x,y,k=1,up=true){
 let d=up?-1:1;
 return vt(x,y+7,'C',k,20)+line(x-4,y+d*15,x-4,y+d*46,k)+line(x+4,y+d*15,x+4,y+d*46,k)+vt(x,y+d*59+6,'O',k,20)
}
plate('CH2111/3.1','Theo dấu hai nhóm O–H của acid salicylic','Phenolic hydroxyl and carboxylic acid','Khi so cấu trúc acid salicylic và aspirin, nhánh nào vẫn còn liên kết O–H? Vì sao không gọi nhóm ấy là phenol?',[
 ['Cấu trúc',['Acid salicylic','Aspirin'],1],['Theo dấu',['O gắn trực tiếp vòng','O trong COOH']]
],(i,j)=>{
 let k=j?1:3,c=j?3:1;
 let s=benz(119,137,67)+line(152.5,79,206,79,c)+organicCO(220,79,c)+line(233,79,279,79,c)+vt(307,86,'OH',c,20)+line(186,137,236,137,k)+vt(251,144,'O',k,20);
 if(i)s+=line(265,137,326,137,k)+organicCO(341,137,k,false)+line(356,137,410,137,k)+vt(441,144,'CH₃',k,20);
 else s+=line(263,137,306,137,k)+vt(321,144,'H',k,20);
 return [s+vt(260,239,j?'Nhánh carboxyl · COOH':i?'O ở phần ester':'OH phenol',3,17),
 j?'OH thuộc acid carboxylic':i?'O trực tiếp gắn vòng không còn mang H':'OH phenol tự do',
 j?'Liên kết O–H đang xét nằm trong C(=O)–OH. Oxygen này nối với carbon carbonyl. Cả hai công thức đều giữ nhóm carboxyl trong hình.':i?'O được tô nằm giữa vòng thơm và carbon của phần acetyl. Đây là liên kết ester.':'O bên phải gắn trực tiếp với vòng thơm và mang H. Chuyển sang aspirin để đối chiếu đúng nguyên tử này.',256]
},'Aspirin vẫn có O–H của nhóm carboxyl. Một phenol cần O của OH gắn trực tiếp vào carbon thơm. O gắn vòng trong aspirin hiện nối tiếp với carbonyl của phần acetyl, nên không phải OH phenol tự do.')
plate('CH2111/3.2','Kiểm tra tổng bậc liên kết ở carbon acyl','Tetrahedral intermediate in acyl substitution','Trong sơ đồ cộng vào carbonyl, nếu giữ C=O nguyên và thêm một liên kết đơn vào C đang có hai liên kết đơn khác, tổng bậc liên kết ở C sẽ là bao nhiêu?',[
 ['Mô hình liên kết',['Carbonyl','Tứ diện','Carbonyl mới'],1]
],i=>{
 let s=i===1?vt(260,119,'C',1,21)+line(260,96,260,45,1)+vt(260,32,'O⁻',1,20)+line(245,118,175,149,0)+vt(155,161,'R',0,19)+ink('M258 128L233 188L253 192Z',3,1,colors[3])+vt(236,213,'Nu',3,19)+seq(8,j=>line(277+j*8,116+j*3,278+j*9,113+j,2,false,2.5))+vt(362,138,'Z',2,19):organicCO(260,113,1)+line(245,122,175,163,0)+vt(155,181,'R',0,19)+line(275,122,345,163,2)+vt(368,181,i===2?'Nu':'Z',2,19);
 return [s+tx(260,242,'Nu · nhóm đi vào      Z · nhóm được thay thế',15),
 i===1?'Bốn liên kết đơn quanh carbon trung tâm':'Một liên kết đôi và hai liên kết đơn',
 ['Carbonyl phân cực làm C có tính ái điện. Tổng bậc liên kết ở C là 2 + 1 + 1 = 4.','Khi hình thành liên kết mới với Nu, cặp electron π được quy về O. Bốn liên kết đơn phù hợp mô hình tứ diện. Nêm đặc hướng ra trước, nêm gạch hướng ra sau mặt phẳng hình vẽ.','Liên kết π của carbonyl được tái lập và nhóm Z không còn nối với C trung tâm.'][i]+' Sơ đồ điện tử rút gọn giả định Nu mang điện âm trước khi cộng, lược bỏ các chuyển proton.',261]
},'Nếu giữ nguyên mọi liên kết, tổng là 5, không phù hợp mô hình bát tử của carbon đang xét. Sơ đồ đúng biểu diễn sự thay đổi bậc C–O cùng liên kết mới, rồi tái lập carbonyl ở sản phẩm thế.')
plate('CH2111/3.3','Tác chất danh nghĩa và lượng thực có','Limiting reagent and assay correction','Nếu cả mẫu đều là acid salicylic thì khối lượng ghi trên phiếu ứng với 12 mmol. Thực tế acid chỉ chiếm 75% khối lượng mẫu. Phiếu còn ghi 10 mmol anhydride acetic tinh. Theo tỷ lượng 1 : 1, chất nào giới hạn lượng aspirin lý thuyết?',[
 ['Hàm lượng acid theo giả định',50,100,75,5,'%'],['Số mmol chất còn lại',5,15,10,1,' mmol']
],(p,n)=>{
 let a=12*p/100,m=Math.min(a,n);
 return [vchart(['Acid danh nghĩa','Acid thực có','Anhydride','Trần sản phẩm'],[12,a,n,m],' mmol',15)+tx(260,211,'Một mmol mỗi chất ứng với một mmol sản phẩm.',15),
 'Trần '+vf(m)+' mmol, tương ứng '+vf(m*.18016,4)+' g aspirin',
 'Lấy 12 × '+p+'% = '+vf(a)+' mmol. '+(a<n?'Acid là giới hạn.':a===n?'Hai phía vừa đủ theo tỷ lượng.':'Anhydride là giới hạn.')+' Khối lượng mol aspirin dùng 180,16 g/mol. Trần lý thuyết chưa phải khối lượng khô cô lập.',228]
},'Acid thực có 9 mmol nên giới hạn trước mức 10 mmol của anhydride. Trần là 9 mmol aspirin, khoảng 1,621 g. Không lấy luôn 12 mmol danh nghĩa hoặc cộng hai lượng chất để tìm lượng sản phẩm.')
plate('CH2111/3.4','Đọc màu cùng mẫu trắng và chuẩn','Qualitative response and controls','Trên thang minh họa, chuẩn dương ở mức 8, mẫu trắng và mẫu chưa rõ cùng ở mức 4. Chỉ dựa vào ba cột này, có thể khẳng định mẫu chưa rõ chứa chất có nhóm phenol không?',[
 ['Tín hiệu quy ước của mẫu',0,8,4,1,''],['Tín hiệu trắng',0,8,4,1,'']
],(m,b)=>{
 let s=[b,8,m].map((v,j)=>{let x=39+163*j;
 return rect(x,22,112,132,1,'none',16)+seq(8,k=>ghost(line(x+13,139-14*k,x+99,139-14*k,j===1?0:1,false,8),k<v,.1))+tx(x+56,182,['Trắng','Chuẩn dương','Mẫu'][j],15,true)+vt(x+56,213,'Mức '+v,j,16)}).join('');
 return [s,b===8?'Chuẩn và trắng không tách được':m>b?'Dấu hiệu cao hơn trắng trong hình':'Mẫu không vượt trắng trong hình',
 'Thang 0 đến 8 chỉ minh họa cường độ tương đối. Chuẩn dương cần phân biệt được với trắng để việc đối chiếu có ý nghĩa. Nền, độ đặc hiệu và giới hạn phát hiện ảnh hưởng nhận xét. Không nội suy nồng độ từ sơ đồ định tính này.',232]
},'Không. Mẫu và trắng cùng mức nên hình chưa cho thấy tín hiệu vượt nền. Điều đó cũng không chứng minh hàm lượng phenol bằng 0. Khi có tín hiệu, còn cần đối chiếu tính đặc hiệu trước khi gán danh tính.')
plate('CH2111/3.5','Khối lượng “hơn lý thuyết” nằm ở phần nào?','Wet mass and assay-corrected yield','Phiếu ghi 1,20 g mẫu thô, trong đó chất khô chiếm 80% khối lượng. Phần khô chứa 90% aspirin theo khối lượng. Trần aspirin là 1,00 g. Một bạn báo 120%. Ngoài aspirin, hai phần nào của mẫu cũng bị tính vào tử số?',[
 ['Tỷ lệ chất khô',55,100,80,5,'%'],['Aspirin trong phần khô',60,100,90,5,'%']
],(p,h)=>{
 let a=1.2*p/100,b=a*h/100;
 let s=vstrip(15,35,490,62,[[b,0,'Aspirin'],[a-b,2,'Tạp'],[1.2-a,1,'Ẩm']])+seq(3,j=>{let y=131+32*j;return dot(37,y,6,j===1?2:j===2?1:0)+tx(57,y+5,['Aspirin','Chất khô khác','Ẩm và phần bay hơi'][j],15,true,'start')+tx(479,y+5,vf([b,a-b,1.2-a][j],4)+' g',16,true,'end')});
 return [s,'1,2 g × '+p+'% × '+h+'% = '+vf(b,4)+' g · '+pc(b,2),
 'Dùng tỷ lệ thứ hai trên phần đã quy khô. '+(b>1.000001?'Dữ liệu sau hiệu chỉnh vẫn vượt trần. Cần xem lại cơ sở tính và độ tin cậy của từng kết quả.':'Con số 120% từ cân thô ban đầu đã thay đổi sau khi quy về chất đích.')+' Chưa đủ bằng chứng quy toàn bộ tạp cho thủy phân.',219]
},'Không. Phần khô nặng 0,96 g, trong đó aspirin là 0,864 g. Hiệu suất theo dữ liệu bằng 86,4%. Cân cả phần ẩm và tạp cho ra con số biểu kiến 120%, không phải hiệu suất của riêng aspirin.')


plate('CH2111/4.1','Hydrogen aldehyde nằm trên carbon nào?','Alpha carbon and aldehydic hydrogen','Cả acetone và benzaldehyde đều có H. Vì sao H của nhóm –CHO không được gọi là H ở carbon α?',[
 ['Công thức',['Acetone','Benzaldehyde'],1],['Vị trí cần xét',['Carbonyl','Carbon α'],1]
],(i,j)=>{
 let k=j?1:3,a=j?3:0;
 let s=organicCO(287,113,k)+line(272,113,210,113,a)+line(302,113,373,113,i?1:a)+vt(407,120,i?'H':'CH₃',i?1:a,20);
 s+=i?benz(147,113,63,0)+(j?ring(210,113,11,3,'none',3):''):vt(176,120,'H₃C',a,20);
 return [s+vt(260,211,i?'Benzaldehyde · C₆H₅CHO':'Acetone · CH₃COCH₃',1,17),
 j?(i?'Carbon vòng gắn trực tiếp với carbonyl không mang H':'Hai carbon methyl đều ở vị trí α'):'C ở tâm liên kết C=O',
 i?'H ở phía phải gắn chính carbon carbonyl của –CHO. Carbon vòng ở bên trái kề carbonyl đã gắn với hai carbon vòng và nhóm formyl, nên không còn H ở đó.':'Đếm từ carbonyl sang mỗi carbon lân cận, gặp một nhóm methyl ở mỗi phía. Hai nhóm tương đương do tính đối xứng của acetone.',231]
},'Vị trí α phải ở carbon kề carbon carbonyl. H của –CHO gắn trực tiếp vào carbon carbonyl nên là hydrogen aldehyde. Trong cặp đang xét, acetone có hydrogen α, benzaldehyde không có.')
plate('CH2111/4.2','Tìm vị trí β trên một nhánh carbonyl','Aldol addition and conjugated enone','Ở hình đầu, hãy tìm hai carbon mang nhãn α và β trên đường từ C=O tới Ph. Khi chuyển sang hình enone, mỗi carbon mất đi nhóm hay nguyên tử nào? Đoạn nào trong hình mới tạo hệ liên hợp?',[
 ['Cấu trúc',['β-hydroxyketone','Enone']]
],i=>{
 let s=vt(34,120,'H₃C',1,19)+line(60,114,109,114,1)+organicCO(124,114)+line(139,114,195,114,1)+vt(223,120,i?'CH':'CH₂',0,19)+line(248,i?110:114,305,i?110:114,3,false,3)+(i?line(248,118,305,118,3,false,3):'')+vt(331,120,'CH',0,19)+line(355,114,416,114,0)+vt(443,120,'Ph',1,19);
 if(!i)s+=line(330,97,330,55,2)+vt(330,41,'OH',2,19);
 return [s+vt(222,160,'α',0,19)+vt(331,160,'β',0,19)+tx(260,214,i?'O=C–C=C · liên kết đôi và đơn xen kẽ':'Ph là nhóm phenyl · xét carbonyl của ketone',16,true),
 i?'Enone có C=C kề C=O':'Nhóm OH ở carbon β',
 i?'Mạch O=C–C=C có các orbital p kề nhau, tạo khả năng liên hợp. So với cấu trúc kia, công thức chênh một H₂O.':'Carbon thứ nhất sau carbonyl là α. Carbon thứ hai, gắn OH và Ph, là β. Liên kết giữa α và β là liên kết đơn trong sản phẩm cộng.',232]
},'Đọc phần chênh giữa hai công thức. Ở α, CH₂ thành CH nên bớt một H. Ở β, CH(OH) thành CH nên bớt nhóm OH. Cộng lại vừa đủ các nguyên tử của một H₂O. Liên kết α–β thành liên kết đôi. Đoạn O=C–C=C có hai nối đôi xen một nối đơn nên có thể liên hợp. Hai công thức khác thành phần nguyên tử nên không phải hai dạng cộng hưởng.')
plate('CH2111/4.3','Một khung acetone, bao nhiêu vòng phenyl?','Mono- and bis-condensation products','Hỗn hợp có 3 mmol mono và 2 mmol bis, tổng cộng 5 mmol sản phẩm. Có thể dùng số 5 mmol cho cả lượng khung acetone và lượng khung benzaldehyde không? Dùng các ô C₃ và Ph để giải thích.',[
 ['Sản phẩm mono',0,6,3,1,' mmol'],['Sản phẩm bis',0,6,2,1,' mmol']
],(m,b)=>{
 let part=(x,y,k)=>tagBox(x,y,74,39,k?'Ph':'C₃',k?1:0,16);
 let s=part(92,13,1)+part(175,13,0)+tx(363,40,m+' mmol mono',16,true)+part(9,76,1)+part(92,76,0)+part(175,76,1)+tx(363,103,b+' mmol bis',16,true);
 return [s+vt(260,166,'Khung acetone · '+(m+b)+' mmol',0)+vt(260,198,'Phần từ benzaldehyde · '+(m+2*b)+' mmol',1)+tx(260,235,'Ô Ph đếm nguồn vòng phenyl, không biểu diễn đủ mọi C.',15),
 'Phần benzaldehyde được tính '+m+' + 2 × '+b+' = '+(m+2*b)+' mmol',
 'Cả mono lẫn bis đều giữ đúng ba nguyên tử carbon từ một phân tử acetone. Mỗi phân tử mono còn nhận khung carbon của một benzaldehyde, còn bis nhận khung carbon của hai benzaldehyde. Trong cân bằng hình thức, lượng nước tương ứng '+(m+2*b)+' mmol nếu chỉ xét hai đường ngưng tụ này.',251]
},'Khung acetone là 3 + 2 = 5 mmol. Phần từ benzaldehyde là 3 + 2 × 2 = 7 mmol. Đếm mol phân tử sản phẩm không đồng nghĩa đếm mol từng loại khung ban đầu.')
plate('CH2111/4.4','Đọc ba thanh cùng quy về lượng bis','Stoichiometric extent for a 2:1 ratio','Theo phương trình, hai phân tử benzaldehyde và một phân tử acetone cho một phân tử bis. Hồ sơ có 15 mmol benzaldehyde và 9 mmol acetone. Nếu chỉ tạo bis và đạt trần, chất nào còn dư và dư bao nhiêu mmol?',[
 ['Aldehyde',6,30,15,1,' mmol'],['Ketone',4,15,9,1,' mmol']
],(a,b)=>{
 let v=Math.min(a/2,b);
 return [vchart(['Từ aldehyde','Từ ketone','Trần chung'],[a/2,b,v],' mmol',15)+tx(260,198,'Tất cả thanh đều đã quy về mmol sản phẩm bis.',15),
 'x tối đa = min('+vf(a/2)+' , '+b+') = '+vf(v)+' mmol',
 'Tỷ lượng 2 aldehyde + 1 ketone cho 1 bis và 2 nước. Sau khi quy đổi, còn dư lý thuyết '+vf(a-2*v)+' mmol aldehyde và '+vf(b-v)+' mmol ketone nếu chỉ có phản ứng chính đến mức tối đa. Không dùng kết quả này làm số liệu thực đo.',220]
},'15 mmol aldehyde chỉ đủ cho 7,5 mmol bis. 9 mmol ketone đủ cho 9 mmol bis. Khả năng thấp hơn là 7,5 mmol và phần ketone dư lý thuyết là 1,5 mmol. Không làm tròn xuống vì mmol là lượng liên tục.')
plate('CH2111/4.5','Lật cả trang giấy hay đổi hai nhóm?','E and Z alkene geometry','Hai nhóm ưu tiên cao nằm ở hai phía đối nhau của một nối đôi. Nếu quay cả công thức 180° trong mặt giấy, cấu hình có đổi không?',[
 ['Quan hệ',['Đối phía','Cùng phía']],['Trang giấy',['Gốc','Quay 180°']]
],(i,j)=>{
 let s=line(177,110,342,110,1,false,3)+line(177,119,342,119,1,false,3);
 s+=seq(4,t=>{let side=t%2,top=t<2,x=side?342:177,u=side?406:113,y=top?48:181,k=(side===0?top:(i?top:!top))!==(i===1&&j===1);return line(x,114,u,y,k?3:1,false,3)+vt(u+(side?32:-32),y+5,k?('Cao '+((side===j)?'A':'B')):'H',k?3:1,17)});
 return [s+tx(260,237,'Mỗi C của nối đôi có một H và một nhóm ưu tiên cao hơn.',15),
 i?'Z · hai nhóm ưu tiên cao cùng phía':'E · hai nhóm ưu tiên cao đối phía',
 'Hai nhãn “Cao A” và “Cao B” đại diện các nhóm khác H trên từng carbon của nối đôi. '+(j?'Sau phép quay cả hình, vị trí trên giấy có thể đổi nhưng quan hệ hai phía được giữ.':'Xét riêng hai carbon của một nối đôi.')+' Với dibenzalacetone cần xét độc lập cả hai nối đôi C=C.',253]
},'Không. Đối phía vẫn đối phía nên cấu hình E giữ nguyên. Hoán đổi hai nhóm ở chỉ một đầu nối đôi sẽ thay đổi quan hệ, trái với thao tác quay cả công thức. Màu sắc riêng lẻ chưa xác nhận cấu hình E,E.')


plate('CH2111/5.1','Hai ester cùng công thức phân tử','Acyl and alkoxy portions of esters','Ethyl acetate và methyl propionate đều có bốn carbon. Nhìn ký hiệu O nằm ngoài carbonyl, bên nào cho biết tên ethyl hay methyl?',[
 ['Cấu trúc',['Ethyl acetate','Methyl propionate']],['Tô phần',['Acyl','Alkoxy'],1]
],(i,j)=>{
 let a=j?1:3,b=j?3:1,x=i?211:165;
 let s=vt(x-96,127,i?'CH₃CH₂':'CH₃',a,20)+line(x-51,120,x-15,120,a,false,3)+organicCO(x,120,a)+line(x+14,120,x+75,120,0,false,3)+vt(x+89,127,'O',b,21)+line(x+103,120,x+155,120,b,false,3)+vt(x+211,127,i?'CH₃':'CH₂CH₃',b,20)+line(x+45,91,x+45,158,2,true)+tx(260,189,'C₄H₈O₂ · công thức phân tử của cả hai ester',16,true);
 return [s+vt(260,224,j?(i?'–OCH₃':'–OCH₂CH₃'):(i?'CH₃CH₂CO–':'CH₃CO–'),3,17),
 j?(i?'Methoxy':'Ethoxy'):(i?'Propanoyl':'Acetyl'),
 'Đường đứt là ranh giới quy ước để đọc tên, không biểu diễn liên kết bị cắt trong một phản ứng. '+(j?'Nhìn phía oxygen nối đơn rồi đếm carbon trong nhóm alkyl gắn với nó.':'Phần acyl gồm cả carbon của C=O. Đếm carbon đó khi gọi tên phần bắt nguồn từ acid.'),244]
},'Đọc nhóm alkyl gắn với O nối đơn. Hai carbon cho ethyl, một carbon cho methyl. Số carbon bên acyl lần lượt là hai và ba. Hai chất là đồng phân cấu tạo cùng chức ester.')
plate('CH2111/5.2','Đổi tốc độ tiến tới cân bằng có đổi đích?','Catalysis and equilibrium','Hai hệ A và B có cùng thành phần ban đầu và cùng nhiệt độ. Cả hai cùng tiến tới mức chuyển hóa 70%. Khi hệ số tốc độ trên hình là 3, lúc đầu đường B cao hơn đường A. Điều đó có cho phép kết luận B có hằng số cân bằng K lớn hơn không?',[
 ['Mốc đọc thời gian',1,20,4,1,' đv'],['Hệ số tốc độ minh họa',1,5,3,.5,' lần']
],(t,k)=>{
 let f=(b,v)=>.7*(1-Math.exp(-.18*b*v)),x=v=>37+22*v,y=v=>202-227*v;
 let s=line(37,202,486,202,1)+line(37,202,37,25,1)+line(37,y(.7),489,y(.7),2,true)+vt(260,29,'Cùng tiệm cận 0,70',2,15)+seq(2,j=>sampled(80,u=>[x(20*u),y(f(j?1:k,20*u))],j,3)+dot(x(t),y(f(j?1:k,t)),6,j))+line(x(t),41,x(t),204,3,true)+seq(5,j=>tx(x(5*j),224,j*5,14,true))+tx(260,251,'Ngang · thời gian quy ước    Dọc · phần chuyển hóa',15);
 return [s+vt(85,29,'A · hệ gốc',1,15)+vt(425,29,'B · so sánh',0,15),'Tại mốc '+t+' · A '+pc(f(1,t),2)+' · B '+pc(f(k,t),2),
 (k===1?'Hệ số bằng 1 nên hai đường chồng khít.':'Sau điểm xuất phát, B là đường phía trên và A ở phía dưới.')+' Hình dùng hàm minh họa 0,70 × (1 − exp(−bt)), với b của A bằng 0,18 và b của B bằng 0,18 × '+vf(k)+'. Đây chỉ là mô hình đọc đồ thị. Ở cùng nhiệt độ, xúc tác giúp hệ tiến nhanh hơn tới cân bằng mà vẫn giữ nguyên K.',269]
},'Không. Chênh lệch tại thời điểm hữu hạn phản ánh diễn biến theo thời gian. K gắn với quan hệ hoạt độ ở cân bằng. Ngay cả mức chuyển hóa cân bằng 0,70 cũng không đồng nhất về định nghĩa với K.')
plate('CH2111/5.3','Khi bảng cân bằng có nước từ đầu','Reaction extent and initial water','Ban đầu có 1 mol acid, 1 mol alcohol và chưa có ester. Với K = 4 trong mô hình lý tưởng, khi có sẵn 1 mol nước, x = 2/3 mol còn là nghiệm không? Hãy thử trên giấy vì mốc 0,65 mol gần nhất của thanh trượt vẫn khác 2/3 mol.',[
 ['Nước ban đầu',0,2,1,.25,' mol'],['Thử mức tiến triển x',0,1,.65,.05,' mol']
],(w,x)=>{
 let n=[1-x,1-x,x,w+x],q=x<1?x*(x+w)/(1-x)**2:null,t=8/(8+w+Math.sqrt((8+w)**2-48));
 let s=['Acid','Alcohol','Ester','Nước'].map((l,j)=>vt(135+j*109,24,l,j,15)+tagBox(87+109*j,37,97,40,[1,1,0,vf(w)][j],j,15)+tagBox(87+109*j,86,97,40,j<2?'−x':'+x',j,15)+tagBox(87+109*j,135,97,40,vf(n[j]),j,15)).join('')+['Đầu','Đổi','Còn'].map((l,j)=>tx(11,62+49*j,l,15,true,'start')).join('');
 return [s+vt(260,215,'Nghiệm Q = K · x ≈ '+vf(t,4)+' mol',1,17),
 q===null?'Q không xác định vì mẫu số bằng 0':'Q = '+vf(q,4)+' · '+(Math.abs(q-4)<1e-6?'đạt cân bằng':q<4?'nhỏ hơn K':'lớn hơn K'),
 'Q = x('+vf(w)+' + x)/(1 − x)². Phương trình cân bằng là 3x² − ('+vf(8+w)+')x + 4 = 0. Chỉ nhận nghiệm vật lý trong [0, 1). Thanh thử nhảy 0,05 mol nên có thể không trùng chính xác nghiệm.',232]
},'Không. Khi w = 0 có x²/(1 − x)² = 4, cho x = 2/3. Khi w = 1, thế 2/3 được Q = 10. Nghiệm vật lý mới của 3x² − 9x + 4 = 0 là (9 − √33)/6 ≈ 0,543 mol.')
plate('CH2111/5.4','Pha loãng vẫn có thể mang nhiều gam ester','Mass balance across liquid phases','Pha A nặng 20 g, chứa 80% ester theo khối lượng. Pha B nặng 400 g, chứa 5%. Một bạn lấy 80 chia 5 rồi kết luận A chứa số gam ester gấp 16 lần B. Bạn ấy đã bỏ qua dữ kiện nào khi so hai phần trăm?',[
 ['Khối lượng pha B',100,500,400,20,' g'],['Phần ester trong B',1,10,5,1,'%']
],(m,p)=>{
 let b=m*p/100;
 let s=vchart(['Pha A','Pha B'],[16,b],' g ester',50)+tagBox(11,126,243,76,['A · 20 g × 80%','16 g ester'],0)+tagBox(267,126,243,76,['B · '+m+' g × '+p+'%',vf(b)+' g ester'],1);
 return [s,b===16?'Hai pha có lượng bằng nhau':(b>16?'B':'A')+' chứa nhiều hơn '+vf(Math.abs(b-16))+' g ester',
 'Cùng cơ sở khối lượng, tổng ester của hai pha là '+vf(16+b)+' g. Tên “pha nước” hoặc “pha hữu cơ” không cho phép mặc định lượng chất trong pha kia bằng 0. Dữ liệu phân bố cũng chưa cho nhiệt độ sôi hay độ tinh khiết của dịch cất.',221]
},'A chứa 16 g, B chứa 20 g. Dù phần trăm của B thấp hơn nhiều, khối lượng toàn pha gấp 20 lần. Chỉ nhìn nồng độ sẽ bỏ qua phần ester đáng kể.')
plate('CH2111/5.5','Từ 100 phần acid đến ester thực thu','Conversion, selectivity and recovery','Nếu chuyển hóa 80%, chọn lọc 75% và thu hồi 90%, có thể lấy trung bình ba tỷ lệ để báo hiệu suất chung không?',[
 ['Chuyển hóa',40,100,80,5,'%'],['Chọn lọc',40,100,75,5,'%'],['Thu hồi',40,100,90,5,'%']
],(x,s,r)=>{
 let y=x*s*r/10000,a=[100,x,x*s/100,y],l=['Acid ban đầu','Đã phản ứng','Tạo ester','Thu ester'];
 return [vchart(l,a,'',100)+tx(260,213,'Cùng quy về phần mol trên 100 phần acid ban đầu.',15),
 'Hiệu suất chung '+vf(y,4)+'%',
 'Dùng tỷ lượng một acid cho một ester. Trong '+x+' phần đã phản ứng, có '+vf(x*s/100)+' phần đi vào ester. Thu được '+vf(y,4)+' phần sau khi nhân tiếp với tỷ lệ thu hồi. Mỗi tỷ lệ dùng đầu vào của chính khâu đó.',230]
},'Không. Nhân 0,80 × 0,75 × 0,90 = 0,54. Từ 100 phần ban đầu còn lần lượt 80, 60 và 54 phần theo các tiêu chí. Trung bình cộng không biểu diễn chuỗi tỷ lệ có điều kiện này.')


plate('CH2111/6.1','Đếm carbon trên khung α-terpineol','Degree of unsaturation and alcohol class','Công thức C₁₀H₁₈O cho DBE bằng 2. Trên hình α-terpineol, hai đơn vị ấy nằm ở đâu? Vì sao đây là alcohol bậc ba?',[
 ['Theo dấu',['Khung carbon','Vòng và nối đôi','Carbon mang OH']]
],i=>{
 let p=(j,r=78)=>[185+r*Math.cos(j*Math.PI/3),115+r*Math.sin(j*Math.PI/3)],k=i===1?3:0,l=i===2?3:1;
 let s=seq(6,j=>line(...p(j),...p(j+1),k,false,3))+line(...p(2,66),...p(3,66),k,false,3)+line(107,115,62,115,1,false,3)+vt(33,121,'H₃C',1,18)+line(263,115,326,115,l,false,3)+vt(341,122,'C',l,20)+line(341,99,341,51,l,false,3)+vt(341,36,'OH',2,18)+line(355,115,409,115,l,false,3)+vt(441,121,'CH₃',l,18)+line(341,130,341,176,l,false,3)+vt(341,201,'CH₃',l,18);
 if(i===0)s+=seq(6,j=>dot(...p(j),5,0));
 if(i===2)s+=ring(341,115,20,3,'none',2.5);
 return [s+tx(260,241,'α-Terpineol · C₁₀H₁₈O',17,true),
 ['6 + 1 + 3 = 10 carbon','Một vòng và một C=C','Ba carbon kề trực tiếp'][i],
 ['Có 6 carbon vòng, 1 carbon methyl bên trái và nhánh ba carbon bên phải. O không được tính vào số carbon.','DBE = (2 × 10 + 2 − 18)/2 = 2. Một đơn vị do vòng, đơn vị thứ hai do nối đôi nằm trên vòng.','Carbon ngoài vòng gắn với OH, hai carbon methyl và một carbon vòng. Đếm ba carbon lân cận để gọi alcohol bậc ba.'][i],259]
},'Một vòng và một nối đôi. Nhóm OH gắn trên carbon bên ngoài vòng có ba hàng xóm là carbon. Bậc alcohol xét các liên kết trực tiếp đó, khác với số nhóm OH trong phân tử.')
plate('CH2111/6.2','Dấu chấm nước làm đổi cơ sở mol','Hydrate and water of reaction','Nếu cùng ghi 1,90 g, dùng M = 172 g/mol cho terpin monohydrat sẽ làm số mol khung tăng hay giảm so với cách đọc đúng?',[
 ['Cơ sở khối lượng',['Terpin khan','Terpin monohydrat'],1],['Khối lượng',.95,3.8,1.9,.05,' g']
],(i,m)=>{
 let M=i?190:172;
 return [vt(260,27,i?'C₁₀H₂₀O₂ · H₂O':'C₁₀H₂₀O₂',1,20)+vstrip(16,45,488,45,i?[[172,1,'Khung diol · 172'],[18,2,'18']]:[[172,1,'Khung diol · 172']])+vt(260,128,'Cùng một mol khung hữu cơ',0,17)+vstrip(16,147,488*172/M,44,[[154,0,'Terpineol · 154'],[18,3,'18']])+tx(260,220,i?'Trên · 18 là nước kết tinh. Dưới · 18 là nước phản ứng.':'Trên · diol khan. Dưới · 18 là nước phản ứng.',15)+tagBox(12,236,496,44,vf(m,2)+' g ÷ '+M+' g/mol × 1.000 ≈ '+vf(1000*m/M,3)+' mmol',1,16),
 'Lượng khung hữu cơ ≈ '+vf(1000*m/M,3)+' mmol',
 'M dùng trong phép chia là '+M+' g/mol. Thanh dưới chỉ kiểm toán khối lượng hình thức 172 = 154 + 18 cho một mol diol. '+(i?'Phần nước sau dấu chấm ở thanh trên được tính riêng.':'Ở cơ sở khan, không có phần nước kết tinh trong khối lượng ghi trên nhãn.'),292]
},'Tính đúng 1,90/190 = 0,010 mol. Chia nhầm cho 172 cho khoảng 0,01105 mol, cao hơn 10,47%. Hai phần nước có cùng khối lượng mol nhưng vai trò trong công thức và cân bằng khác nhau.')
plate('CH2111/6.3','Đếm carbon β và đếm các loại vị trí β','Beta hydrogen and positional isomerism','Sơ đồ có C⁺ nối trực tiếp với hai nhóm CH₃ tương đương và một nhóm CH₂–R khác biệt. Có bao nhiêu loại vị trí β mang H nếu chỉ xét tương đương cấu tạo?',[
 ['Xét nhánh',['CH₃ bên trái','CH₃ phía trên','CH₂–R']]
],i=>{
 let s=vt(238,129,'C⁺',3,21)+seq(3,j=>{let q=[[152,121,110,128,'H₃C'],[238,57,238,39,'CH₃'],[331,121,384,128,'CH₂–R']][j],k=i===j?0:1;
 return line([218,238,258][j],j===1?104:121,q[0],q[1],k,false,i===j?4:2)+vt(q[2],q[3],q[4],k,20)+(i===j?rect(q[2]-48,q[3]-29,96,42,0,'none',8):'')});
 return [s+tx(260,193,'Hai methyl tương đương trong mô hình cấu tạo này.',15)+tx(260,222,'R đại diện một nhóm carbon khác H.',15),
 i<2?'Vị trí β thuộc cùng loại methyl':'Vị trí β thuộc nhánh CH₂–R',
 'Đếm carbon lân cận C⁺ rồi xét carbon ấy có H và có tương đương với nhánh khác hay không. Cấu trúc rút gọn minh họa cách đếm vị trí. Không dự đoán tỷ lệ đồng phân hay khẳng định mọi khả năng đều quan sát được.',239]
},'Có ba carbon kề nhưng hai loại vị trí β không tương đương. Hai methyl cho cùng một khả năng về liên kết theo cấu tạo. Nhánh CH₂–R cho khả năng khác. Số loại vị trí chưa chứng minh số chất thực có trong mẫu.')
plate('CH2111/6.4','Từ tỷ lệ diện tích pic đến tỷ phần khối lượng','Chromatographic response factor','Ở bộ số liệu ban đầu, mẫu chỉ có A và B. Hai pic tách rõ và có cùng diện tích. Tín hiệu tỷ lệ thuận với khối lượng, mỗi gam A cho tín hiệu gấp đôi mỗi gam B. Hai bạn cùng mô tả lượng A. Một bạn nói “bằng một nửa”, bạn kia nói “bằng một phần ba”. Mỗi bạn có thể đã dùng mẫu số nào?',[
 ['Diện tích pic A',20,80,50,5,'%'],['kₐ / kᵦ',.5,3,2,.25,'']
],(a,k)=>{
 let p=a/k/(a/k+100-a);
 let s=line(25,140,494,140,1)+seq(2,j=>{let m=j?100-a:a,x=j?356:150;return sampled(92,t=>[x+180*(t-.5),140-1.29*m*Math.exp(-36*(t-.5)**2)],j,3)+vt(x,127-1.29*m,(j?'B · ':'A · ')+m+'%',j,15)})+vstrip(25,169,469,37,[[p,0,'A'],[1-p,1,'B']])+tx(260,236,'Trên · tín hiệu     Dưới · khối lượng đã hiệu chỉnh',15);
 return [s,'Khối lượng A chiếm '+pc(p,2),
 'Giả định chỉ có hai cấu tử, pic tách rõ và tín hiệu tuyến tính theo khối lượng. Quy kᵦ = 1. Lượng tương đối A là '+vf(a/k,3)+', B là '+(100-a)+'. Chuẩn hóa sau khi chia từng diện tích cho hệ số đáp ứng.',251]
},'Cả hai đều có lý nếu ghi rõ mẫu số. Quy mỗi diện tích về 50 và lấy kᵦ = 1 thì kₐ = 2. Khối lượng tương đối của A và B lần lượt là 50/2 = 25 và 50/1 = 50. So A với B, ta được 25/50 = 1/2. So A với cả mẫu, ta được 25/(25 + 50) = 1/3, tức khoảng 33,33%.')
plate('CH2111/6.5','Hàm lượng trong nhóm hay trong toàn mẫu?','Target-specific yield','Mẫu 2 g chứa 75% terpineol theo khối lượng. Trong nhóm ấy, α chiếm 60%. Mỗi khung cho tối đa một terpineol, các đồng phân có cùng M. Nếu mọi khung đều cho α thì được 1,5 g. Tính hiệu suất riêng α. Nếu phần terpineol giảm còn 50% mẫu mà α vẫn chiếm 60% trong nhóm, hiệu suất ấy có đổi không?',[
 ['Terpineol trong mẫu',40,90,75,5,'%'],['α trong nhóm terpineol',20,100,60,5,'%']
],(p,a)=>{
 let g=2*p/100,v=g*a/100;
 return [tx(260,23,'Toàn mẫu 2 g',17,true)+vstrip(16,39,488,49,[[v,0,'α'],[g-v,1,'Đồng phân khác'],[2-g,2,'Khác nhóm']])+tagBox(12,112,241,76,['Nhóm terpineol',vf(g,3)+' g'],1,17)+tagBox(266,112,241,76,['Riêng α',vf(v,3)+' g'],0,17)+tx(260,221,'Hàm lượng α trong toàn mẫu = '+pc(v/2,2),15,true),
 (g>1.500001?'Số liệu vượt trần nhóm · α so với trần = ':'Hiệu suất riêng α = ')+pc(v/1.5,2),
 'Nhóm terpineol có '+vf(g,3)+' g, ngoài nhóm có '+vf(2-g,3)+' g. Riêng α có 2 × '+p+'% × '+a+'% = '+vf(v,4)+' g. '+(g>1.500001?'Mỗi khung cho tối đa một terpineol nên cả nhóm cũng chỉ có thể đạt 1,5 g. '+(v>1.500001?'Riêng α đã vượt trần.':'Dù riêng α chưa vượt trần, tổng nhóm đã vượt.')+' Tỷ số trên chỉ để kiểm số liệu, chưa thể báo hiệu suất hợp lệ.':'Lấy lượng α chia cho trần 1,5 g để tính hiệu suất riêng. Tỷ lệ α trong nhóm lại lấy lượng cả nhóm làm mẫu số.'),238]
},'Mẫu đầu chứa 2 × 0,75 = 1,50 g terpineol, trong đó có 1,50 × 0,60 = 0,90 g α. Hiệu suất α bằng 0,90/1,50 = 60%. Khi phần terpineol giảm còn 50% mẫu, cả nhóm chỉ nặng 1,00 g, trong đó có 0,60 g α. Hiệu suất α còn 0,60/1,50 = 40%. Lúc đầu hai tỷ lệ bằng nhau vì khối lượng nhóm tình cờ bằng trần lý thuyết.')


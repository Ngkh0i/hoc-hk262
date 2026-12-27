'use strict';

plate('IM1023/1.1','Một hóa đơn đi qua quầy in','Input, transformation, output and feedback','Quầy nhận 100 lệnh in khác nhau. Có 92 lệnh đã qua lượt in đầu, trong đó 87 lệnh đạt ngay và 5 lệnh phải sửa. Có tính 5 lệnh phải sửa thành 5 đơn mới không?',[
 ['Lệnh qua lượt in đầu',80,100,92,1,''],['Cần sửa sau lượt đầu',0,12,5,1,'']
],(n,r)=>{
 let s=tagBox(7,23,132,78,['Đầu vào','100 lệnh'],1)+arrow(143,62,179,62,1)+tagBox(184,23,150,78,['Lượt in đầu',n+' lệnh'],2)+arrow(338,62,371,62,0)+tagBox(376,23,137,78,['Kiểm tra',(n-r)+' đạt · '+r+' sửa'],0,15)+(r?line(444,101,444,135,3)+line(444,135,260,135,3)+arrow(260,135,260,105,3)+vt(351,161,'Phản hồi '+r+' lỗi',3,15):vt(351,152,'Không có lệnh cần sửa',0,15))+vstrip(16,183,488,36,[[n-r,0,'Đạt'],[r,3,''],[100-n,2,'']]);
 return [s+tx(260,244,'Xanh · đạt      Cam · cần sửa      Vàng · còn dở',15),
 n-r+' đạt + '+r+' cần sửa + '+(100-n)+' còn dở = 100 lệnh',
 'Xét trạng thái của từng mã lệnh tại cuối ca. Phản hồi cung cấp thông tin cho người xử lý. Một lệnh có thể phát sinh thêm lượt thao tác mà không làm tăng số lệnh nhận mới. Giả định một lỗi cần sửa trên mỗi lệnh chưa đạt.',261]
},'Không. Có 87 mã đạt, 5 mã cần sửa, 8 mã còn dở. Quầy có thể phải làm thêm việc cho 5 mã đó. Cần phân biệt số lệnh khác nhau, số lượt xử lý và số đầu ra đạt yêu cầu.')
plate('IM1023/1.2','Một sản lượng, ba mẫu số','Labor productivity, utilization and efficiency','Một ca đạt 72 sản phẩm với 24 giờ công. Công suất thiết kế là 100 và hữu hiệu là 80 sản phẩm mỗi ca. 90% là chỉ số nào?',[
 ['Sản lượng đạt trong ca',40,100,72,2,' sp'],['Tổng giờ công',12,36,24,2,' giờ']
],(q,h)=>{
 let s=tx(260,23,'Sản phẩm cùng loại trong một ca',16,true)+seq(3,j=>{let n=[q,80,100][j],y=40+j*46;return tx(8,y+21,['Thực tế','Hữu hiệu','Thiết kế'][j],15,true,'start')+rect(104,y,3.55*n,29,j)+vt(116+3.55*n,y+21,n,j,16,'start')});
 return [s+tagBox(10,184,243,51,'Sử dụng '+pc(q/100),1)+tagBox(265,184,245,51,'Hiệu suất '+pc(q/80),0)+
 tagBox(10,246,500,44,q+' sản phẩm ÷ '+h+' giờ công ≈ '+vf(q/h)+' sản phẩm/giờ công',2,15),
 'Năng suất lao động '+vf(q/h)+' sản phẩm/giờ công',
 'Chia '+q+' sản phẩm cho '+h+' giờ công để đo năng suất. Mức sử dụng lấy công suất thiết kế làm mẫu số. Hiệu suất lấy công suất hữu hiệu. '+(q>80?'Hiệu suất có thể vượt 100% khi thực tế vượt mức hữu hiệu dự kiến.':'Các công suất cần được quy về cùng khoảng thời gian.'),302]
},'Hiệu suất là 72/80 = 90%. Mức sử dụng công suất là 72/100 = 72%. Năng suất một yếu tố bằng 72/24 = 3 sản phẩm/giờ công. Mỗi tỷ số trả lời một câu khác nhau.')
plate('IM1023/1.3','Đổi lời hứa, kiểm tra lại lựa chọn','Competitive priorities and strategic fit','Xưởng hứa giao nhanh các đơn nhỏ nhưng chỉ giảm giá thành bằng cách đợi đủ lô lớn. Chỉ số nào giúp phát hiện hai quyết định đang xung đột?',[
 ['Lời hứa chính',['Giá thấp','Cá nhân hóa','Giao nhanh'],2]
],i=>{
 const a=[['Chi phí mỗi cuốn','Chuẩn hóa quy cách','Chi phí do lỗi'],['Tùy chọn được đáp ứng','Mô-đun bìa, ruột','Độ phức tạp đơn'],['Thời gian từ đặt tới giao','Tách luồng đơn gấp','Phút chờ ghép lô']][i];
 let s=tagBox(66,9,388,55,['Chi phí thấp','Khác biệt hóa','Đáp ứng nhanh'][i],i,18)+arrow(260,69,260,95,i)+tagBox(111,100,298,48,a[1],i)+line(260,149,260,167,2)+line(133,167,388,167,2)+seq(2,j=>arrow(133+255*j,167,133+255*j,183,2)+tagBox(8+255*j,186,248,54,j?a[2]:a[0],j?3:0,15));
 return [s,'Xem cả mục tiêu và cái giá phải trả',
 ['Chuẩn hóa có thể giảm độ phức tạp. Chi phí mỗi cuốn nên tính trên sản phẩm đạt để không bỏ qua lỗi.','Thiết kế mô-đun có thể tăng khả năng cá nhân hóa. Đo tỷ lệ lựa chọn được đáp ứng và công sức xử lý mỗi đơn.','Để kiểm tra lợi ích, theo dõi thời gian khách thực chờ. Một công đoạn nhanh có thể bị che bởi thời gian đợi ghép lô.'][i]+' Đây là giả thuyết cần kiểm tra bằng số liệu.',255]
},'Đo thời gian từ khi nhận đơn đến lúc giao và tách riêng phần chờ ghép lô. Nếu chi phí giảm nhưng chờ tăng làm tỷ lệ đúng hẹn giảm, lựa chọn đó đang xung đột với lời hứa giao nhanh.')
plate('IM1023/2.1','Khách đi từ xem thử đến quay lại','Conversion funnel and minimum viable product','Một bản thử nhận 200 lượt xem từ 200 người khác nhau, 50 người dùng thử và 10 người quay lại. Tỷ lệ quay lại là 5% hay 20%?',[
 ['Người dùng thử',20,120,50,5,''],['Quay lại trong nhóm thử',0,20,10,1,' người'],['Mẫu số',['Người xem','Người thử'],1]
],(n,m,i)=>{
 let a=[200,n,m],s=seq(3,j=>{let x=20,y=21+64*j,w=280*a[j]/200;return tx(10,y+25,['Xem','Thử','Quay lại'][j],15,true,'start')+rect(102,y,280,39,j,'none')+(w?rect(102,y,w,39,j,washes[j],5):'')+vt(425,y+26,a[j],j,17)+(i===j?vt(490,y+27,'÷',3,21):'')});
 return [s+tx(260,231,'Người quay lại thuộc nhóm đã thử. Nhóm thử thuộc nhóm xem.',15),
 'Tỷ lệ '+m+' / '+a[i]+' = '+pc(m/a[i],2),
 i?'Trong số người đã thử, bao nhiêu người quay lại? Phù hợp hơn khi kiểm tra giả thuyết về giá trị sau trải nghiệm ban đầu.':'Trong số người đã xem, bao nhiêu người đi hết cả hai bước? Con số này chịu ảnh hưởng cả việc thu hút dùng thử và giữ người dùng.',249]
},'Cả hai có thể đúng. 10/200 = 5% tính từ người xem, 10/50 = 20% tính trong người dùng thử. Một MVP cần gắn với hành vi, mẫu số và khoảng thời gian theo dõi đủ rõ để kiểm chứng giả thuyết.')
plate('IM1023/2.2','Tăng số đơn có nên mở rộng ngay?','Process innovation and scaling','Sau thay đổi, thời gian đóng mỗi hộp giảm 30% còn tỷ lệ khách quay lại vẫn là 20 trên 100. Có thể kết luận quá trình và nhu cầu cùng cải thiện không?',[
 ['Thời gian đóng một hộp',3,12,7,1,' phút'],['Khách quay lại trên 100 người',5,40,20,1,'']
],(t,n)=>{
 let s=seq(2,j=>{let v=j?[10,t]:[20,n],m=j?12:40,y=j*115;
 return tx(18,y+21,j?'Đóng hộp (phút)':'Quay lại trên 100 người',16,true,'start')+seq(2,k=>tx(20,y+52+36*k,k?'Sau':'Trước',15,true,'start')+rect(94,y+33+36*k,335*v[k]/m,26,k)+vt(450,y+52+36*k,v[k],k,16,'start'))});
 return [s,'Thời gian đổi '+vf(10*(t-10))+'% · Khách quay lại đổi '+(n-20)+' điểm %',
 'Cùng tiêu chí và thời gian theo dõi giả định. Cải tiến cách đóng hộp tác động trực tiếp lên quá trình. Đánh giá sản phẩm và quyết định mở rộng còn liên quan giá trị khách nhận, công suất, chi phí và độ bền của nhu cầu.',229]
},'Thời gian giảm từ 10 xuống 7 phút là bằng chứng về thay đổi chỉ số quá trình. Tỷ lệ quay lại vẫn 20%, nên chưa có bằng chứng tăng ở chỉ số nhu cầu này. Cần xem cả cỡ mẫu và các thay đổi đồng thời trước khi gán nguyên nhân.')


function imForecast(data,guess=[],cut=data.length,marks=[],lo=0,hi=180){
 let n=Math.max(data.length,guess.length),x=j=>42+j*448/(n-1),y=v=>186-153*(v-lo)/(hi-lo),l=x(cut-1);
 let s=(cut<n?rect(l,28,495-l,160,2,washes[2],2):'')+seq(4,j=>line(42,186-51*j,494,186-51*j,1,true,1)+tx(35,191-51*j,vf(lo+(hi-lo)*j/3,1),13,true,'end'))+seq(n,j=>tx(x(j),209,j+1,14,true));
 let plot=(a,k)=>{let p=a.map((v,j)=>v==null?null:[x(j),y(v)]).filter(Boolean);return (p.length>1?vplot(p,k,2.6,k===3):'')+p.map(([u,w])=>k===3?ring(u,w,6,k,'none',2.5):dot(u,w,4,k)).join('')};
 return s+plot(data,1)+plot(guess,3)+marks.map(j=>ring(x(j),y(data[j]),10,2,'none',2.4)).join('')
}
plate('IM1023/3.1','Ngày chốt dự báo nằm ở đâu?','Forecast origin and holdout period','Ở cuối tháng 6 cần dự báo trước 3 tháng. Có thể lấy doanh số tháng 8 để điều chỉnh dự báo rồi gọi đó là kiểm định tại thời điểm tháng 6?',[
 ['Tháng chốt',4,8,6,1,''],['Tầm hạn',1,4,3,1,' tháng']
],(c,h)=>{
 let a=[64,83,80,91,106,94,110,120,128,101,133,160],p=Array(12).fill(null);p[c-1]=a[c-1];p[c+h-1]=a[c-1];
 let s=imForecast(a,p,c,[c+h-1])+vt(263,20,'Mốc tháng '+c+' · dự báo ngây thơ tới tháng '+(c+h),1,16)+tx(260,237,'Lam · thực tế     Cam · dự báo     Vàng · ngoài mẫu',15);
 return [s,'Mục tiêu tháng '+(c+h)+' · F = '+a[c-1]+' · Thực tế '+a[c+h-1],
 'Chỉ các tháng 1 đến '+c+' được dùng để lập dự báo. Phương pháp ngây thơ giữ mức cuối đã biết cho các kỳ cần dự báo. Dãy phía sau được mở để đánh giá. Sai số tại mục tiêu là '+(a[c+h-1]-a[c-1])+' đơn vị.',253]
},'Không. Tháng 8 ở tương lai so với cuối tháng 6. Dùng nó sẽ làm lộ thông tin ngoài mẫu. Có thể lập dự báo mới vào cuối tháng 8, nhưng đó là một mốc và tầm hạn khác.')
plate('IM1023/3.2','Dãy quý tăng do xu thế hay mùa vụ?','Trend and additive seasonality','Quý IV luôn cao hơn quý III. Chỉ điều đó có chứng minh doanh số đang tăng từ năm này qua năm khác?',[
 ['Xu thế mỗi quý',-3,4,2,1,' sp'],['Biên độ mùa',0,30,18,3,' sp']
],(b,m)=>{
 let trend=Array.from({length:12},(_,j)=>80+b*j),a=trend.map((x,j)=>x+[0,-1,0,1][j%4]*m);
 return [imForecast(a,trend,12,[3,7,11])+vt(260,20,'Ba năm · 12 quý',1,16)+tx(260,234,'Cam · xu thế      Vòng vàng · quý IV từng năm',15),
 'So hai quý IV liên tiếp · chênh '+4*b+' sản phẩm',
 'Mỗi quý có mức nền 80 + '+b+' × số quý đã qua. Hiệu ứng mùa lần lượt 0, '+(-m)+', 0, +'+m+' và lặp sau 4 quý. So cùng quý giúp loại phần mùa vụ trong mô hình cộng này.',251]
},'Không. Đặt xu thế bằng 0 và giữ biên độ mùa dương. Quý IV cao hơn quý III nhưng các quý IV vẫn bằng nhau. Muốn kết luận tăng dài hạn cần tách xu thế khỏi dao động lặp theo mùa.')
plate('IM1023/3.3','Cửa sổ nào được dùng để dự báo tháng 8?','Moving average and recency weights','Ba tháng cuối ghi 90, 120, 150. Dự báo tháng 8 bằng trung bình đều và bằng trọng số 0,2 – 0,3 – 0,5 từ cũ đến mới chênh nhau bao nhiêu?',[
 ['Phương pháp',['Ngây thơ','Trượt 3 kỳ','Có trọng số'],2],['Doanh số tháng 7',60,180,150,10,'']
],(i,n)=>{
 let a=[53,69,78,80,90,120,n],w=[[0,0,1],[1/3,1/3,1/3],[.2,.3,.5]][i],f=w.reduce((s,q,j)=>s+q*a[4+j],0),p=Array(8).fill(null);p[7]=f;
 return [imForecast(a,p,7,i?[4,5,6]:[6])+vt(260,20,'Vòng vàng · kỳ làm căn cứ',2,16)+tx(260,237,'Vòng cam · dự báo ở tháng 8',15),
 'F₈ ≈ '+vf(f,3)+' sản phẩm',
 [n+' là quan sát cuối cùng nên chuyển sang kỳ kế tiếp.','(90 + 120 + '+n+') / 3. Mỗi quan sát có trọng số bằng nhau.','0,2 × 90 + 0,3 × 120 + 0,5 × '+n+'. Tổng trọng số là 1, tháng gần nhất nhận trọng số lớn nhất.'][i]+' So ba cách khi số tháng cuối tăng mạnh hoặc giảm mạnh.',256]
},'Trung bình đều cho 120. Cách có trọng số cho 18 + 36 + 75 = 129, cao hơn 9 sản phẩm. Dự báo ngây thơ cho 150. Chưa biết cách nào chính xác hơn đến khi có thực tế để đối chiếu.')
plate('IM1023/3.4','Một cú nhảy đi qua bộ san bằng','Simple exponential smoothing','Nhu cầu tăng từ 60 lên 140 ở kỳ 4. Nếu F₄ = 60 và α = 0,25, tại sao đường dự báo chưa thể nhảy lên ngay ở kỳ 4?',[
 ['Hệ số α',0,1,.25,.05,''],['Giá trị F₁',40,100,60,10,'']
],(a,f)=>{
 let data=[60,60,60,140,140,140,140,140],p=[f];data.forEach((x,j)=>p.push(p[j]+a*(x-p[j])));
 return [imForecast(data,p,8,[])+vt(260,20,'Lam · thực tế      Cam · dự báo một kỳ trước',1,15)+tx(260,238,'Kỳ 9 chỉ có dự báo, chưa có số thực tế.',15),
 'F₄ = '+vf(p[3])+' · F₅ = '+vf(p[4])+' · F₉ = '+vf(p[8]),
 'F₅ = F₄ + α(140 − F₄). Kết quả tính bằng số chưa làm tròn. '+(a===0?'α bằng 0 giữ nguyên mức đầu.':a===1?'α bằng 1 cho dự báo ngây thơ một bước.':'α lớn làm dự báo phản ứng mạnh hơn với sai số gần nhất. Chênh do khởi đầu giảm theo lũy thừa 1 − α.'),255]
},'F₄ được lập khi chưa biết A₄. Ở cuối kỳ 4 có sai số 140 − 60 = 80 nên F₅ = 60 + 0,25 × 80 = 80. Đưa 140 vào F₄ sẽ dùng thông tin tương lai.')
plate('IM1023/3.5','Sai số dương âm có triệt tiêu được tổn thất?','Mean error, MAD, MSE and MAPE','Nhu cầu hai kỳ là 40 và 160 sản phẩm. Kỳ đầu dự báo thấp hơn thực tế 20, kỳ sau cao hơn thực tế 20. Sai số trung bình bằng 0 có đảm bảo MAPE cũng bằng 0?',[
 ['Sai số kỳ 1',-40,40,20,5,' sp'],['Sai số kỳ 2',-40,40,-20,5,' sp']
],(p,q)=>{
 let v=[p,q],m=(p+q)/2,d=(Math.abs(p)+Math.abs(q))/2,s=(p*p+q*q)/2,u=(Math.abs(p)/40+Math.abs(q)/160)/2;
 let h=line(17,105,261,105,1)+seq(2,j=>{let y=105-1.7*v[j];return (v[j]?rect(42+115*j,Math.min(105,y),76,Math.abs(105-y),v[j]<0?3:0):'')+tx(80+115*j,v[j]>=0?y-8:y+19,v[j],15,true)+tx(80+115*j,222,'Kỳ '+(j+1),15,true)});
 return [h+tagBox(286,15,220,88,['ME = '+vf(m),'MAD = '+vf(d)],0)+tagBox(286,117,220,92,['MSE = '+vf(s),'MAPE = '+pc(u,3)],1),
 'Dự báo tương ứng '+(40-p)+' và '+(160-q)+' sản phẩm',
 'Dùng e = thực tế − dự báo. ME xét dấu, MAD lấy trị tuyệt đối, MSE bình phương và có đơn vị sản phẩm². MAPE lấy trung bình của '+pc(Math.abs(p)/40,3)+' và '+pc(Math.abs(q)/160,3)+'. Hai kỳ đều có thực tế dương.',241]
},'Không. Với e₁ = 20 và e₂ = −20, ME = 0, MAD = 20, MSE = 400. MAPE = (20/40 + 20/160)/2 = 31,25%. Cùng độ lớn sai số nhưng kỳ có nhu cầu nhỏ chịu tỷ lệ lớn hơn.')


plate('IM1023/4.1','Đổi trọng số, đặc tính nào được ưu tiên?','Quality function deployment','Trong ma trận quan hệ, cột X có liên hệ 9 và 1, cột Y có 3 và 9. Nếu hai nhu cầu có trọng số 5 và 3, cột nào được ưu tiên?',[
 ['Trọng số giao nhanh',1,5,5,1,''],['Trọng số giá hợp lý',1,5,3,1,'']
],(a,b)=>{
 let p=9*a+b,q=3*a+9*b;
 let s=tx(237,23,'Trọng số',15,true)+vt(346,23,'X',0)+vt(454,23,'Y',1)+seq(2,j=>tx(11,70+57*j,j?'Giá hợp lý':'Giao nhanh',16,true,'start')+tagBox(202,40+57*j,70,47,j?b:a,2)+seq(2,k=>tagBox(296+108*k,40+57*j,100,47,[[9,3],[1,9]][j][k],k)))+tx(12,192,'Điểm kỹ thuật',16,true,'start')+tagBox(296,165,100,46,p,0)+tagBox(404,165,100,46,q,1);
 return [s+tx(260,239,'X · thời gian xử lý       Y · chi phí trên đơn',15),
 p===q?'Hai cột cùng điểm':'Ưu tiên '+(p>q?'X':'Y')+' theo mô hình',
 'X = 9 × '+a+' + 1 × '+b+' = '+p+'. Y = 3 × '+a+' + 9 × '+b+' = '+q+'. Điểm quan hệ 9, 3, 1 lần lượt chỉ mạnh, vừa, yếu. Điểm cao cho biết nên chú ý đặc tính nào, không quy định tăng hay giảm giá trị của nó.',256]
},'X đạt 48 điểm, Y đạt 42. Ưu tiên xem xét thời gian xử lý. Để đặt mục tiêu kỹ thuật cụ thể còn cần thông số, hướng cải thiện, giới hạn chi phí và khả năng thực hiện.')
plate('IM1023/4.2','Qua kiểm tra thiết kế, khách có dùng được?','Design verification and validation','Một khóa kéo đáp ứng giới hạn lực đã ghi trong bản vẽ nhưng chỉ 6 trên 10 người đeo găng mở được. Nếu mục tiêu là 9 người, cột nào chưa đạt?',[
 ['Lực đo được',4,16,8,1,' N'],['Người thao tác thành công',0,10,6,1,'/10']
],(f,u)=>{
 let s=tx(126,26,'Xác minh đặc tả',17,true)+tx(390,26,'Xác nhận sử dụng',17,true)+line(260,14,260,221,1,true)+rect(17,70,214,29,1,'none')+rect(17,70,214*f/16,29,1)+line(150.75,51,150.75,115,3,false,3)+pointField(302,64,10,5,44,j=>j<u?0:-1,12)+tx(125,143,'Giới hạn ≤ 10 N',16,true)+tx(391,150,'Mục tiêu ≥ 9/10',16,true)+seq(2,j=>{let ok=j?u>=9:f<=10;return tagBox(19+j*264,169,218,51,ok?'Đạt trong bảng':'Chưa đạt',ok?0:3)});
 return [s,'Đạt '+(Number(f<=10)+Number(u>=9))+' trong hai tiêu chí',
 'Giới hạn kỹ thuật và mục đích sử dụng cần căn cứ riêng. Đánh giá ở đây chỉ theo quy tắc của đề. Một nhóm 10 người chưa tự đại diện cho toàn bộ khách hàng.',239]
},'Đạt phần xác minh vì 8 N ≤ 10 N trong ví dụ. Chưa đạt phần xác nhận với người dùng vì 6/10 < 9/10. Khoảng trống có thể nằm ở cách chuyển nhu cầu sang đặc tả, không chỉ ở độ chính xác chế tạo.')
plate('IM1023/4.3','Ít chi tiết hay dễ chế tạo từng chi tiết?','Design for manufacture and assembly','Một cụm có bốn chi tiết được thay bằng hai mô-đun. Số lần ghép giảm nhưng mỗi mô-đun khó gia công hơn. Cần đánh giá riêng những phần nào?',[
 ['Phương án',['Bốn chi tiết','Hai mô-đun'],1],['Gia công mỗi mô-đun',3,12,7,1,' phút']
],(i,t)=>{
 let m=i?2:4,a=i?2*t:8,b=(m-1)*2;
 let s=seq(m,j=>{let x=13+j*500/m,w=500/m-21;return tagBox(x,24,w,68,i?['Mô-đun '+(j+1),t+' phút']:['Chi tiết '+(j+1),'2 phút'],j,15)+(j<m-1?line(x+w+2,58,x+w+19,58,1,false,4):'')})+tx(260,123,m-1+' lần ghép × 2 phút',16,true)+vstrip(20,147,480,44,[[a,1,'Chế tạo'],[b,2,'Ghép']])+tx(260,222,'Lam · '+a+' phút chế tạo     Vàng · '+b+' phút ghép',15);
 return [s,'Tổng thời gian nối tiếp '+(a+b)+' phút',
 'Bốn chi tiết tốn 4 × 2 + 3 × 2 = 14 phút. Hai mô-đun tốn 2 × '+t+' + 2 = '+(2*t+2)+' phút. Mỗi thanh chỉ biểu diễn tỷ phần trong một phương án. Chưa tính lợi ích thay thế mô-đun khi bảo trì.',241]
},'DFA quan tâm số và độ khó thao tác ghép. DFM xét khả năng chế tạo từng chi tiết. Ở 7 phút mỗi mô-đun, phần ghép giảm từ 6 xuống 2 phút nhưng tổng tăng từ 14 lên 16. Còn cần xét chất lượng và dịch vụ sau bán.')


plate('IM1023/5.1','Theo dấu chiếc hộp hoặc người thợ','Facility layout types','Một xưởng lắp hộp có một tuyến lặp lại. Xưởng khác làm một sản phẩm lớn đứng yên, người và thiết bị di chuyển đến đó. Điểm phân biệt chính nằm ở đâu?',[
 ['Kiểu mặt bằng',['Quá trình','Sản phẩm','Cố định','Tế bào']]
],i=>{
 let s=[seq(3,k=>tagBox(12+171*k,27,144,50,['Cắt','In','Dán'][k],k)+tagBox(12+171*k,130,144,50,['Cắt','In','Dán'][k],k))+vplot([[84,79],[84,100],[427,100],[427,125]],0,3)+vplot([[253,79],[253,111],[157,111],[157,148]],3,3,true),seq(4,j=>tagBox(9+130*j,76,104,63,['Cắt','In','Gấp','Dán'][j],j)+(j<3?arrow(115+j*130,107,136+j*130,107,j):'')),
 tagBox(156,72,208,79,['Vật lớn','Đứng yên'],1)+seq(2,j=>tagBox(13+392*j,22,100,49,j?'Máy':'Thợ',j)+arrow(117+286*j,76,150+220*j,99,j))+tagBox(195,181,130,38,'Vật tư',2)+arrow(260,179,260,153,2),
 seq(2,j=>rect(17+249*j,16,234,182,j,'none')+vt(135+249*j,43,'Họ '+(j?'Y':'X'),j,16)+seq(3,k=>tagBox(26+249*j+72*k,61+39*(k%2),68,56,[['Cắt','In','Dán'],['In','Gấp','Dán']][j][k],j,14)))][i];
 return [s+tx(260,246,['Gom máy cùng chức năng','Sắp theo thứ tự công việc','Đối tượng chính ở nguyên vị trí','Gom nhiều chức năng theo họ sản phẩm'][i],16,true),
 ['Theo quá trình','Theo sản phẩm','Vị trí cố định','Tế bào sản xuất'][i],
 ['Các cột chứa nguồn lực cùng chức năng. Tuyến của từng đơn có thể khác nhau.','Dãy trạm bám theo trình tự lặp lại của sản phẩm. Khi một trạm chậm, dòng qua tuyến có thể bị giới hạn.','Các đầu vào đi tới sản phẩm lớn. Điều phối vị trí làm việc và tránh tranh chấp không gian trở nên quan trọng.','Mỗi vùng tập hợp nhiều chức năng cho một họ sản phẩm có tuyến gần nhau. Có thể phải bố trí lặp một số nguồn lực.'][i],263]
},'Tuyến lặp theo công đoạn phù hợp bố trí theo sản phẩm. Khi sản phẩm ở nguyên vị trí và nguồn lực tới đó thì là vị trí cố định. Cần quan sát thứ di chuyển, không chỉ đếm số máy.')
plate('IM1023/5.2','Một lần đổi chỗ, nhiều tuyến cùng đổi','Load–distance analysis','A ở (0,0), B ở (4,0), C ở (4,3). Có 20 chuyến A–B, 5 chuyến A–C và 10 chuyến B–C. Đổi chỗ B, C có làm giảm tổng tải – khoảng cách?',[
 ['Sơ đồ',['Ban đầu','Đổi B và C']],['Chuyến A–C',0,40,5,5,' chuyến']
],(i,n)=>{
 let a=i?7:4,b=i?4:7,T=20*a+n*b+30;
 let s=seq(5,k=>line(40+48*k,36,40+48*k,180,1,true,1))+seq(4,k=>line(40,36+48*k,232,36+48*k,1,true,1))+vplot([[40,180],[40,36],[232,36]],i?0:3,4)+line(40,180,232,180,i?3:0,false,4)+line(232,180,232,36,1,false,4)+[[40,180,'A'],[232,180,i?'C':'B'],[232,36,i?'B':'C']].map(([x,y,t],j)=>ring(x,y,19,j)+vt(x,y+6,t,j)).join('');
 return [s+tagBox(271,26,234,151,['A–B · 20 × '+a,'A–C · '+n+' × '+b,'B–C · 10 × 3','Tổng '+T],1,17)+tx(260,229,'Mỗi bước lưới 1 m · đường đi vuông góc',15),
 'Điểm hiện tại '+T+' chuyến·m',
 'Ban đầu '+(110+7*n)+' chuyến·m. Sau đổi '+(170+4*n)+' chuyến·m. Chênh sau − trước là '+(60-3*n)+'. Giả định chi phí như nhau trên mỗi chuyến·m, luồng đã gộp hai chiều và không có ràng buộc cấm.',246]
},'Ban đầu 80 + 35 + 30 = 145. Đổi xong 140 + 20 + 30 = 190, tăng 45 chuyến·m. Khi A–C cũng có 20 chuyến, hai phương án ngang điểm. Cần cộng tất cả tuyến bị tác động.')
plate('IM1023/5.3','Cận dưới có xếp vừa từng trạm?','Assembly line balancing','Ba công việc nối tiếp A → B → C mất 6, 6 và 6 phút, không được chia. Chu kỳ mục tiêu 10 phút. Vì sao 18/10 làm tròn lên thành 2 mà vẫn cần ba trạm?',[
 ['Chu kỳ mục tiêu',6,18,10,1,' phút']
],c=>{
 let n=Math.ceil(3/Math.floor(c/6)),a=Math.ceil(18/c),m=Math.floor(c/6);
 let s=seq(3,j=>{let y=16+55*j;return tx(13,y+26,'Trạm '+(j+1),15,true,'start')+ghost(rect(94,y,c*21,40,1,'none',4),j<n,.25)+seq(3,k=>Math.floor(k/m)===j?tagBox(94+126*(k%m),y,126,40,'ABC'[k]+' · 6',k):'')})+vt(260,205,'Hiệu suất = 18 / ('+n+' × '+c+') = '+pc(18/(n*c)),0);
 return [s,'Cận dưới '+a+' · Số trạm nhỏ nhất xếp được '+n,
 'Một trạm chứa tối đa '+m+' việc nguyên vẹn, nên cần ít nhất '+n+' trạm. Phương án trên giữ thứ tự A, B, C và đạt số ấy. Tổng nhàn rỗi mỗi chu kỳ là '+(n*c-18)+' phút trên các trạm đang dùng.',225]
},'Cận dưới xét tổng phút, chưa xét kích thước việc. Hai việc bất kỳ cần 12 phút, vượt 10 phút. Vì vậy mỗi trạm chỉ nhận một việc. Hiệu suất là 18/30 = 60%. Tăng chu kỳ lên 12 phút thì xếp được hai trạm, nhưng nhịp ra hàng cũng đổi.')


plate('IM1023/6.1','Tăng sản lượng có làm mỗi mẫu được lặp lại nhiều hơn?','Volume–variety relationship','Một xưởng tăng từ 100 lên 600 sản phẩm mỗi ngày nhưng số mẫu cũng tăng từ 5 lên 30. Số sản phẩm bình quân mỗi mẫu có thay đổi?',[
 ['Sản lượng trong ngày',100,1000,600,100,' sp'],['Số mẫu trong ngày',5,50,30,5,' mẫu']
],(q,v)=>{
 let x=t=>64+t*.408,y=t=>210-3.55*t;
 let s=line(64,210,491,210,1)+line(64,210,64,16,1)+seq(6,j=>tx(x(200*j),230,j*200,13,true)+tx(51,y(j*10)+5,j*10,13,true,'end'))+line(x(0),y(0),x(1000),y(50),2,true,2.5)+ring(x(100),y(5),8,1,'none',3)+dot(x(q),y(v),6,3)+tx(265,259,'Ngang · sản lượng      Dọc · số mẫu',15);
 return [s,'Bình quân '+vf(q/v)+' sản phẩm/mẫu',
 'Điểm xanh là mốc 100 sản phẩm và 5 mẫu. Đường đứt biểu diễn các tổ hợp có bình quân 20 sản phẩm/mẫu. Vị trí điểm cam chỉ giúp đặt câu hỏi về mức lặp. Cần xét thêm tuyến công việc, tính đồng nhất và sự liên tục của dòng vật liệu.',275]
},'Không. Cả hai mức đều là 20 sản phẩm mỗi mẫu. Tổng lượng tăng chưa chứng tỏ mức lặp trong từng mẫu tăng. Nên xem phân bố đơn hàng và khả năng dùng chung quy trình trước khi phân loại đơn chiếc, theo lô, lặp lại hay liên tục.')
plate('IM1023/6.2','Định phí trên từng sản phẩm đi đâu?','Average and marginal cost','Định phí 1,2 triệu đồng, biến phí 30 nghìn mỗi sản phẩm. Khi sản lượng tăng từ 20 lên 40, tổng chi phí tăng hay giảm? Chi phí bình quân thì sao?',[
 ['Sản lượng',10,120,40,5,' sp']
],q=>{
 let avg=30+1200/q,s=seq(2,j=>{let y=32+84*j,n=j?q:20,w=2.5*(30+1200/n);
 return tx(13,y+26,n+' sp',15,true,'start')+rect(86,y,75,43,0,washes[0],0)+rect(161,y,3000/n,43,1,washes[1],0)+vt(92+w,y+26,vf(30+1200/n),1,15,'start')});
 return [s+tx(260,199,'Nghìn đồng/sp · xanh lục 30, lam 1.200/Q',15),
 'Tổng '+vf(1200+30*q)+' nghìn · Bình quân '+vf(avg)+' nghìn/sp',
 'Đoạn xanh lục là biến phí trên một sản phẩm. Đoạn lam là định phí phân bổ trên một sản phẩm. Trong miền giả định, tổng định phí giữ ở 1.200 nghìn và mỗi sản phẩm thêm làm tổng chi phí tăng 30 nghìn.',219]
},'Ở 20 sản phẩm, tổng 1.800 nghìn, bình quân 90 nghìn. Ở 40, tổng 2.400 nghìn, bình quân 60 nghìn. Chi phí bình quân giảm vì định phí được phân bổ cho nhiều đơn vị hơn.')
plate('IM1023/6.3','Sản lượng đầu tiên đạt lợi nhuận mục tiêu','Break-even and target profit','Định phí 950 nghìn, giá bán 80 nghìn và biến phí 50 nghìn mỗi món. Muốn lãi ít nhất 200 nghìn cần bán 38 hay 39 món?',[
 ['Lợi nhuận yêu cầu',0,800,200,50,' nghìn'],['Sản lượng thực tế',0,65,38,1,' món']
],(t,q)=>{
 let n=Math.ceil((950+t)/30),x=a=>44+6.9*a,y=v=>115-v*.084,p=q*30-950;
 let s=line(44,115,497,115,1)+line(44,22,44,207,1)+[-950,0,500,1000].map(v=>tx(34,y(v)+5,v,13,true,'end')).join('')+line(44,y(-950),x(65),y(1000),0,false,3.4)+line(44,y(t),496,y(t),2,true)+line(x(n),y(t),x(n),206,2,true)+dot(x(n),y(n*30-950),6,2)+ring(x(q),y(p),8,3,'none',3)+seq(7,j=>tx(x(10*j),224,10*j,14,true))+tx(260,251,'Ngang · số món      Dọc · lợi nhuận (nghìn đồng)',15);
 return [s,'Cần ít nhất '+n+' món · Với '+q+' món, '+(p<0?'lỗ '+vf(-p)+' nghìn':p>0?'lãi '+vf(p)+' nghìn':'hòa vốn'),
 'Mỗi món đóng góp 80 − 50 = 30 nghìn. Ngưỡng tính được là (950 + '+t+')/30 ≈ '+vf((950+t)/30,3)+' món. Chấm vàng ở số nguyên nhỏ nhất đạt mục tiêu, tức '+n+' món với lợi nhuận '+vf(n*30-950)+' nghìn. Bớt một món, lợi nhuận là '+vf((n-1)*30-950)+' nghìn. Vòng cam là sản lượng đang xét. '+(p>=t?'Đã đủ mục tiêu.':'Còn thiếu '+vf(t-p)+' nghìn.')+' Giả sử bán hết.',269]
},'38 món chỉ cho 38 × 30 − 950 = 190 nghìn. 39 món cho 220 nghìn, là số nguyên nhỏ nhất đạt ít nhất 200 nghìn. Đặt lợi nhuận yêu cầu bằng 0 để tìm mức không lỗ.')
plate('IM1023/6.4','Giao điểm có nằm trong khả năng tự làm?','Make-or-buy feasibility','Tự làm tốn 2.000 nghìn cố định và 15 nghìn mỗi món. Mua giá 25 nghìn mỗi món. Nếu xưởng chỉ làm được 180 món mà cần 240, có thể chọn tự làm toàn bộ chỉ vì vượt giao điểm 200?',[
 ['Lượng cần',80,320,240,10,' món'],['Công suất còn trống',100,320,180,10,' món']
],(q,c)=>{
 let x=t=>45+1.36*t,y=v=>204-v*.021,p=25*q,m=2000+15*q;
 let s=(c<320?rect(x(c),24,x(320)-x(c),180,3,washes[3],0):'')+line(45,204,x(320),204,1)+line(45,13,45,204,1)+[0,2000,5000,8000].map(v=>tx(34,y(v)+5,v,13,true,'end')).join('')+line(45,204,x(320),y(8000),1,false,3)+line(45,y(2000),x(c),y(2000+15*c),0,false,3)+line(x(c),y(2000+15*c),x(320),y(6800),0,true)+ring(x(200),y(5000),6,2)+line(x(q),18,x(q),204,3,true,2.5)+seq(5,j=>tx(x(j*80),224,80*j,14,true))+vt(112,24,'Mua',1)+vt(200,24,'Làm',0)+tx(260,252,'Hoành · lượng cần      Tung · tổng chi phí (nghìn)',15);
 return [s,q>c?'Không thể tự làm toàn bộ':p===m?'Chi phí hai phương án bằng nhau':(p<m?'Mua':'Tự làm')+' thấp hơn '+vf(Math.abs(p-m))+' nghìn',
 'So hai lựa chọn trọn gói. Mua hết tốn '+vf(p)+' nghìn. Công thức tự làm cho '+vf(m)+' nghìn, '+(q>c?'nhưng thuộc phần nét đứt ngoài công suất.':'nằm trong công suất trống.')+' Bài chưa cho phương án thuê một phần hay tăng công suất.',267]
},'Không. Mốc 200 làm hai đường chi phí bằng nhau, nhưng 240 vượt năng lực 180. Tự làm toàn bộ bị loại. Nếu cho phép chia đơn, cần lập thêm một phương án và xác định lại định phí có phát sinh hay không.')


plate('IM1023/7.1','Tổng số chiếc và tải quy đổi','Aggregate capacity planning','Hai cơ cấu sản phẩm đều có 100 chiếc. A cần 1 giờ mỗi chiếc và B cần 3 giờ. Nếu năng lực chỉ 180 giờ, mọi cơ cấu đều khả thi không?',[
 ['Số sản phẩm B',0,100,40,5,' chiếc']
],b=>{
 let h=100+2*b;
 let s=tx(16,25,'Số chiếc',16,true,'start')+vstrip(16,38,488,40,[[100-b,0,'A'],[b,1,'B']])+tx(16,119,'Tải giờ · cùng tỷ lệ chiều dài theo tổng 300 giờ',16,true,'start')+vstrip(16,133,488,42,[[100-b,0,'A'],[3*b,1,'B'],[300-h,2,'']])+line(308.8,124,308.8,195,3,false,3)+vt(309,216,'Công suất 180 giờ',3,15);
 return [s,h+' giờ · '+(h>180?'vượt '+(h-180):'còn '+(180-h))+' giờ so với năng lực',
 'A cần '+(100-b)+' giờ, B cần '+3*b+' giờ. Ở thanh dưới, phần vàng nhạt chỉ phần còn lại trên thang 300 giờ. Quy đổi giờ giúp kiểm tra kế hoạch tổng hợp. Việc nào làm lúc nào thuộc lịch chi tiết hơn.',236]
},'Không. Tải là (100 − B) + 3B = 100 + 2B. Muốn không vượt 180 giờ thì B tối đa 40 chiếc. Đủ tổng giờ là điều kiện cần, chưa kiểm tra tải từng máy hay thứ tự công việc.')
plate('IM1023/7.2','Một đợt thiếu hàng đi đâu ở kỳ sau?','Backorders versus lost sales','Đầu kỳ không tồn, kỳ 1 có 70 sản phẩm so với nhu cầu 100. Kỳ 2 có 120 và nhu cầu mới 90. Tồn cuối kỳ 2 có bằng 30 trong cả hai chính sách?',[
 ['Ứng xử khi thiếu',['Ghi nợ giao','Mất doanh số']],['Cung kỳ 1',40,100,70,5,' sp']
],(i,p)=>{
 let lack=100-p,b=i?0:lack,net=30-b;
 let s=tagBox(8,9,244,62,['Kỳ 1','Cung '+p+' · cần 100'],1)+tagBox(268,9,244,62,['Kỳ 2','Cung 120 · cần 90 mới'],0)+tagBox(8,98,244,51,(i?'Mất ':'Nợ ')+lack+' sp',3)+tagBox(268,98,244,51,'Phải giao '+(90+b)+' sp',2)+(i?'':arrow(221,158,306,158,3))+tx(260,192,'Kỳ 2 giao '+Math.min(120,90+b)+' sp',16,true)+vt(260,225,'Tồn '+Math.max(0,net)+' · Nợ còn '+Math.max(0,-net),0);
 return [s,'Tồn ròng cuối kỳ 2 bằng '+net,
 i?'Phần mất của kỳ 1 không trở lại. Kỳ 2 chỉ có 90 yêu cầu mới, còn 30 sản phẩm. Không được ghi 30 này như bằng chứng đã phục vụ khách bị mất.':'Chuyển '+lack+' đơn vị chưa giao sang kỳ sau. Hàng có 120, nhu cầu gồm 90 mới và '+b+' cũ. Tồn ròng âm được diễn giải là nợ còn lại.',241]
},'Không. Ghi nợ giao thì 30 sản phẩm thừa so với nhu cầu mới dùng trả nợ, còn 0. Nếu mất doanh số, không mang nợ sang kỳ sau, còn 30 sản phẩm và đã mất 30 yêu cầu trước đó.')
plate('IM1023/7.3','Đủ tổng sản lượng vẫn có thể thiếu sớm','Level and chase strategies','Nhu cầu bốn kỳ là 140, 60, 80, 120. Sản xuất đều 100 mỗi kỳ. Tồn đầu bằng 0 có đủ để mọi kỳ đều giao đúng hạn?',[
 ['Chiến lược',['Mức ổn định','Đuổi theo','Hỗn hợp']],['Tồn ban đầu',0,50,0,5,' sp']
],(i,n)=>{
 let d=[140,60,80,120],q=d.map(v=>[100,v,(v+100)/2][i]),x=n,stock=q.map((v,j)=>x+=v-d[j]);
 let s=seq(4,j=>{let a=30+122*j;return rect(a,160-.92*d[j],43,.92*d[j],1)+rect(a+45,160-.92*q[j],43,.92*q[j],0)+vt(a+21,152-.92*d[j],d[j],1,14)+vt(a+67,152-.92*q[j],q[j],0,14)+tx(a+44,181,'Kỳ '+(j+1),15,true)+vt(a+44,207,stock[j],stock[j]<0?3:0,17)});
 return [s+tx(260,240,'Lam · cầu      Lục · cung      Dòng dưới · tồn ròng',15),
 'Mức tồn ròng thấp nhất '+Math.min(...stock)+' sp · Kết thúc '+x+' sp',
 'Tổng cung và cầu đều bằng 400. Tính tồn lũy kế theo thời gian, cho phép biểu diễn nợ bằng số âm. '+(Math.min(...stock)<0?'Có kỳ giao trễ nếu không có nguồn bổ sung.':'Đủ về lượng từng kỳ theo mô hình.')+' Chưa kiểm tra trần công suất và chi phí đổi mức sản xuất.',257]
},'Kỳ 1 thiếu 40. Kỳ 2 bù đủ và cuối kỳ 4 về 0, nhưng không xóa việc từng giao trễ. Muốn giữ mức 100 và không cho nợ, phải có ít nhất 40 sản phẩm đầu kỳ trong ví dụ.')
plate('IM1023/7.4','Tồn cuối kỳ làm đổi số người cần','Workforce and ending inventory','Mỗi người có 120 giờ hữu ích, một sản phẩm cần 2 giờ, nhu cầu 530 và tồn đầu 50. Nếu muốn tồn cuối 30 thay vì 0, tối thiểu cần thêm bao nhiêu người nguyên ca?',[
 ['Tồn cuối kỳ mục tiêu',0,120,30,5,' sp'],['Số người hiện có',6,12,8,1,' người']
],(t,n)=>{
 let q=480+t,m=Math.ceil(q/60);
 let s=seq(12,j=>{let x=23+j*41;return ghost(ring(x,49,11,j<n?0:3)+rect(x-13,65,26,38,j<n?0:3),j<m,.18)})+vt(260,134,'Cần '+q+' sp × 2 = '+2*q+' giờ',1)+tagBox(16,157,233,61,['Hiện có',n*120+' giờ'],0)+tagBox(269,157,233,61,['Tối thiểu',m+' người'],1);
 return [s,'Cần thêm '+Math.max(0,m-n)+' người · Dư '+(60*m-q)+' suất ở mức tối thiểu',
 'Sản lượng phải làm = 530 + '+t+' − 50. Chia số giờ cần cho 120 và làm tròn lên khi chỉ dùng người nguyên ca. Hình tô đậm người cần bố trí, màu cam là phần thiếu so với nhân lực hiện có. Chưa tính tăng ca hoặc thuê ngoài.',235]
},'Nếu tồn mục tiêu 0, cần 480 sản phẩm và đúng 8 người. Nếu tồn mục tiêu 30, cần 510 sản phẩm, tương đương 8,5 người nên bố trí 9. Số tăng tối thiểu là một người, có 30 suất chưa dùng.')


plate('IM1023/8.1','Xếp ABC bằng số lượng hay giá trị?','Annual usage value and ABC analysis','Mã A dùng 1.000 chiếc giá 2 nghìn. B chỉ dùng 100 chiếc nhưng giá 40 nghìn. Mã nào đóng góp nhiều hơn vào giá trị sử dụng năm?',[
 ['Đơn giá B',5,60,40,5,' nghìn'],['Thứ tự theo',['Số lượng','Giá trị'],1]
],(p,i)=>{
 let a=[['A',1000,2],['B',100,p],['C',400,3],['D',50,10]],sum=3700+100*p,f=z=>i?z[1]*z[2]:z[1];
 a.sort((u,v)=>f(v)-f(u));
 let s=vchart(a.map(([l,n,v])=>l+' · '+vf(n)+' × '+v),a.map(f),i?' nghìn':' chiếc',i?6000:1000);
 return [s+tx(260,210,'Nhãn trái · mã, lượng năm × đơn giá nghìn đồng',15),
 'Mã B chiếm '+pc(p*100/sum)+' giá trị năm',
 'Tổng giá trị '+vf(sum)+' nghìn đồng. Xếp theo giá trị sử dụng năm trước khi tính tỷ lệ tích lũy. A, B, C, D trong hình là tên mặt hàng, chưa phải nhóm ABC. Ngưỡng phân nhóm cần theo đề bài.',229]
},'B đóng góp 100 × 40 = 4.000 nghìn, gấp đôi A là 2.000 nghìn. Số lượng riêng lẻ làm sai thứ tự ưu tiên nếu câu hỏi là giá trị sử dụng năm.')
plate('IM1023/8.2','Đâu là đáy của tổng hai chi phí?','Economic order quantity','D = 1.200 chiếc/năm, S = 60 nghìn/đơn và H = 4 nghìn mỗi chiếc mỗi năm. Tại Q = 200, chi phí nào đang lớn hơn? Q tối ưu có đúng 200 không?',[
 ['Lượng mỗi đơn Q',50,450,200,5,' chiếc']
],q=>{
 let x=t=>52+(t-50)*1.09,y=t=>205-t*.116,s=t=>72000/t,h=t=>2*t,n=Math.sqrt(36000);
 let b=line(52,205,500,205,1)+line(52,205,52,20,1)+[0,400,800,1200,1600].map(v=>tx(41,y(v)+5,v,13,true,'end')).join('')+[s,h,t=>s(t)+h(t)].map((f,j)=>sampled(150,t=>[x(50+t*400),y(f(50+t*400))],j,2.7)+dot(x(q),y(f(q)),5,j)).join('')+line(x(q),22,x(q),205,3,true)+ring(x(n),y(s(n)+h(n)),9,2,'none')+seq(5,j=>tx(x(50+j*100),226,50+100*j,14,true))+vt(145,20,'Đặt',0,15)+vt(273,20,'Giữ',1,15)+vt(420,20,'Tổng',2,15);
 return [b+tx(260,250,'Ngang · Q     Dọc · nghìn đồng/năm',15),
 'Đặt '+vf(s(q))+' + giữ '+vf(h(q))+' = '+vf(s(q)+h(q))+' nghìn/năm',
 'Đặt D/Q đơn, tồn chu kỳ bình quân Q/2. Đường tổng thấp nhất tại Q* = √(2DS/H) ≈ '+vf(n,3)+' chiếc. Vòng vàng đánh dấu đáy liên tục. Giả định bổ sung tức thời, không thiếu hàng và giá mua không đổi.',266]
},'Tại 200, chi phí đặt là 360 nghìn và giữ là 400 nghìn. EOQ liên tục bằng √36.000 ≈ 189,74. Khi bắt buộc đặt nguyên chiếc, so các lượng nguyên lân cận. Mức 190 cho khoảng 758,95 nghìn mỗi năm.')
plate('IM1023/8.3','Hàng về dần trong khi vẫn có nhu cầu','Economic production quantity','Một lô Q = 120 chiếc được sản xuất 30 chiếc/ngày và sử dụng 10 chiếc/ngày. Khi sản xuất xong, kho đạt 120 hay 80 chiếc?',[
 ['Tốc độ sản xuất p',15,60,30,5,' chiếc/ngày'],['Quy mô lô Q',60,180,120,20,' chiếc']
],(p,q)=>{
 let d=10,m=q*(1-d/p),t=q/p,T=q/d,x=v=>47+421*v/T,y=v=>193-151*v/q;
 let s=line(47,193,486,193,1)+line(47,193,47,24,1)+vplot([[47,193],[x(t),y(m)],[468,193]],0,3.5)+line(x(t),y(m),x(t),193,3,true)+line(47,42,468,42,2,true)+vt(39,47,q,2,14,'end')+dot(x(t),y(m),6,0)+vt(x(t),y(m)-10,vf(m),0,15)+tx(x(t),216,vf(t)+' ngày',15,true)+tx(467,216,T+' ngày',15,true)+tx(260,249,'Nét ngang · quy mô lô      Nét dọc · lúc dừng sản xuất',15);
 return [s,'Tồn cực đại '+vf(m)+' · Bình quân '+vf(m/2)+' chiếc',
 'Trong '+vf(t)+' ngày chạy lô, tốc độ tích lũy ròng là '+(p-d)+' chiếc/ngày. Do đó tồn cực đại Q(1 − d/p). Khi dừng sản xuất, tồn giảm với tốc độ nhu cầu. Giả sử p lớn hơn d, không có tồn an toàn hay thiếu hàng.',266]
},'Lô chạy 120/30 = 4 ngày. Trong 4 ngày đã dùng 40 chiếc, nên tồn cao nhất là 80, bình quân 40. Đây là lý do phần giữ hàng trong EPQ khác mô hình EOQ bổ sung tức thời.')
plate('IM1023/8.4','Giảm giá cho cả lô hay chỉ phần vượt?','All-units and incremental discount','Một đơn giá 10 nghìn cho 100 chiếc đầu và 8 nghìn cho từng chiếc sau đó. Nếu đặt 120, có thể nhân toàn bộ 120 với 8 không?',[
 ['Số lượng đặt',60,180,120,5,' chiếc'],['Hợp đồng',['Toàn lô khi trên 100','Lũy tiến'],1]
],(q,i)=>{
 let a=i?Math.min(100,q):q>100?0:q,b=q-a,v=10*a+8*b;
 return [vstrip(16,30,488,53,[[a,1,a+' chiếc'],[b,0,b+' chiếc']])+tagBox(17,105,235,79,['Giá 10 nghìn',a+' × 10 = '+10*a],1)+tagBox(268,105,235,79,['Giá 8 nghìn',b+' × 8 = '+8*b],0)+tx(260,218,'Đơn vị tiền · nghìn đồng cho đơn hàng đang xét',15),
 'Tiền mua '+vf(v)+' nghìn · Bình quân '+vf(v/q,3)+' nghìn/chiếc',
 i?'Chỉ phần vượt 100 được hưởng 8 nghìn mỗi chiếc. Cần giữ riêng phần 100 chiếc đầu nếu đơn lớn hơn ngưỡng.':'Theo hợp đồng toàn lô của hình, đơn trên 100 chiếc nhận đơn giá 8 nghìn cho mọi chiếc. Khi so chi phí năm còn phải tính đặt hàng và tồn kho.',236]
},'Không. Điều khoản trong câu là lũy tiến, nên 100 × 10 + 20 × 8 = 1.160 nghìn. Nếu là chiết khấu toàn lô thì mới được 120 × 8 = 960 nghìn. Chênh lệch do loại hợp đồng.')
plate('IM1023/8.5','Tồn thực tế và vị thế tồn kho','Reorder point and inventory position','Nhu cầu 12 chiếc/ngày, thời gian chờ 5 ngày, dự trữ an toàn 15. Kho có 55, đã đặt 40, nợ khách 10. Kho dưới 75 có đồng nghĩa phải đặt thêm ngay?',[
 ['Đang đặt',0,80,40,5,' chiếc'],['Nợ khách',0,40,10,5,' chiếc']
],(a,b)=>{
 let p=55+a-b,x=t=>35+t*3.28;
 let s=seq(2,j=>{let q=j?p:55,y=57+77*j;return tx(35,y-11,j?'Vị thế tồn kho':'Tồn tại kho',15,true,'start')+rect(35,y,x(q)-35,32,j)+vt(x(q)+9,y+22,q,j,16,'start')})+line(x(75),18,x(75),186,3,true,3)+vt(x(75),211,'ROP = 12 × 5 + 15 = 75',3,16);
 return [s,'IP = 55 + '+a+' − '+b+' = '+p+' · '+(p<=75?'chạm hoặc dưới mốc':'chưa chạm mốc'),
 'Giả định kiểm tra liên tục, dùng quy tắc đặt khi vị thế tồn kho không vượt ROP. Phải tính cả hàng đã đặt và lượng cam kết nợ. Mức an toàn 15 được đề cho, không suy ra duy nhất một xác suất phục vụ từ riêng số này.',230]
},'Không. Vị thế bằng 55 + 40 − 10 = 85 chiếc, cao hơn ROP 75. Nếu chỉ nhìn 55 chiếc tại kho, có thể tính trùng lượng đã đặt. Hạ hàng đang đặt xuống 30 thì IP chạm 75.')


plate('IM1023/9.1','Đếm chân bàn từ lệnh lắp thành phẩm','Master schedule and bill of materials','Lịch cần giao 30 bàn tuần 6. Có 5 bàn hoàn chỉnh dùng được, không cần tồn an toàn. Mỗi bàn cần 4 chân. Nhu cầu chân do lắp mới là 120 hay 100?',[
 ['Bàn tồn hoàn chỉnh',0,30,5,5,' chiếc'],['Thời gian lắp',1,3,1,1,' tuần']
],(b,l)=>{
 let n=30-b,t=6-l;
 let s=tagBox(102,8,316,54,'Cần giao 30 bàn tuần 6',1)+arrow(259,65,259,85,1)+tagBox(108,88,304,53,'Cần lắp '+n+' bàn',0)+line(260,142,260,158,2)+line(129,158,392,158,2)+seq(2,j=>arrow(129+j*263,158,129+j*263,177,2)+tagBox(9+263*j,180,239,64,j?['4 chân mỗi bàn',4*n+' chân']:['1 mặt mỗi bàn',n+' mặt'],j));
 const X=j=>54+137*(j-3),xf=X(t),xn=X(6);
 s+=line(X(3),295,xn,295,1)+seq(4,j=>{let u=X(3+j),k=j+3===6?1:j+3===t&&n?0:2;
 return dot(u,295,k===2?3:6,k)+vt(u,321,'Tuần '+(j+3),k,15)});
 s+=vt(xn,278,'Giao',1,15)+(n?vt(xf,278,'Phát lệnh',0,15)+arrow(xf+10,295,xn-10,295,0)+vt(260,350,l+' tuần lắp · Cấp '+n+' mặt và '+(4*n)+' chân ở tuần '+t,0,15):
 vt(260,350,'Đủ 30 bàn · lịch giao giữ nguyên dù lắp mất '+l+' tuần',2,15));
 return [s,n?'Lệnh lắp tuần '+t+' · '+4*n+' chân':'Không phát lệnh lắp mới',
 'Từ nhu cầu giao 30 bàn trừ '+b+' bàn sẵn có. Nếu MPS đã ghi số phải lắp mới sau đối trừ, dùng thẳng số ấy. '+(n?'Giả định lắp theo đúng nhu cầu và cần linh kiện ngay đầu kỳ phát lệnh, lùi '+l+' tuần từ tuần 6.':'Tồn hoàn chỉnh đủ giao nên không khai triển thêm linh kiện cho đơn này.')+' Các con số ở tầng dưới là nhu cầu gộp, chưa trừ tồn linh kiện.',366]
},'Chỉ lắp thêm 30 − 5 = 25 bàn, nên phát sinh 25 × 4 = 100 chân. Phải dùng hồ sơ tồn kho ở cấp thành phẩm trước khi nhân định mức. Nhu cầu mua chân thực sự còn tùy tồn và đơn đã có.')
plate('IM1023/9.2','Từng dòng của một cột MRP','Gross-to-net calculation','Cần 85 linh kiện, đầu tuần có 30, đơn có sẵn về 35, yêu cầu tồn cuối ít nhất 10. Nếu đặt đúng nhu cầu, phải nhận thêm bao nhiêu?',[
 ['Đơn có sẵn về tuần này',0,90,35,5,''],['Tồn an toàn',0,30,10,5,'']
],(a,h)=>{
 let p=Math.max(0,85+h-30-a),end=30+a+p-85;
 let s=[['Tồn đầu',30],['Đơn sẵn có',a],['Nhận kế hoạch',p],['Nhu cầu',85],['Tồn cuối',end]].map(([l,v],j)=>{let y=9+43*j;return tx(9,y+22,l,15,true,'start')+(v?rect(151,y,v*3.2,29,j%4):'')+vt(163+v*3.2,y+22,v,j%4,16,'start')}).join('');
 return [s,'NR = max(0, 85 + '+h+' − 30 − '+a+') = '+p,
 'Phân biệt lượng nhận từ đơn đã có với lượng còn phải lập kế hoạch. Cuối tuần còn 30 + '+a+' + '+p+' − 85 = '+end+'. Tồn an toàn là mốc tối thiểu cuối kỳ, không phải một khoản trừ thêm khi tính tồn thực cuối kỳ.',232]
},'Nhận kế hoạch 30 vì 85 + 10 − 30 − 35 = 30. Khi nhận đủ, tồn cuối 30 + 35 + 30 − 85 = 10. Nếu đơn sẵn có tăng đủ lớn thì NR về 0, không chuyển thành số âm.')
plate('IM1023/9.3','Lùi ngày ở cấp cha rồi mới nhân định mức','Planned release and component explosion','A cần nhận 20 chiếc tuần 6, thời gian chờ 2 tuần. B cần nhận 10 chiếc tuần 5, thời gian chờ 1 tuần. A dùng 3 chốt, B dùng 2. Tuần nào cần 80 chốt?',[
 ['Thời gian chờ A',1,4,2,1,' tuần'],['Thời gian chờ B',1,3,1,1,' tuần']
],(a,b)=>{
 let u=6-a,v=5-b,z=Array.from({length:6},(_,j)=>(j+1===u?60:0)+(j+1===v?20:0)),x=t=>69+68*t;
 let s=seq(6,j=>vt(x(j+1),26,'T'+(j+1),1,15))+seq(2,j=>{let y=64+j*61,l=j?v:u,t=j?5:6;return tx(9,y+5,j?'B · 10':'A · 20',15,true,'start')+arrow(x(t)-21,y,x(l)+22,y,j)+ring(x(t),y,18,j,'none')+vt(x(t),y+5,'N',j,15)+ring(x(l),y,18,j)+vt(x(l),y+5,'P',j,15)})+tx(8,187,'Chốt',16,true,'start')+seq(6,j=>tagBox(x(j+1)-29,161,58,41,z[j],z[j]?0:2,16));
 return [s+tx(260,236,'N · nhận kế hoạch     P · phát lệnh',15),
 u===v?'Gộp 80 chốt tại tuần '+u:'60 chốt tuần '+u+' và 20 chốt tuần '+v,
 'Lùi từ tuần nhận A, B theo thời gian chờ của chính chúng. Phát sinh nhu cầu gộp chốt khi phát lệnh cha. Giả định đầu tuần phát lệnh dùng đủ chốt và không có tồn thành phẩm. Thời điểm đặt chốt còn cần thời gian chờ riêng.',252]
},'A phát tuần 4 và B cũng phát tuần 4. Nhân 20 × 3 + 10 × 2 = 80 chốt tuần 4. Chuyển thời gian chờ A sang 1 tuần sẽ tách thành hai nhu cầu ở tuần 5 và 4.')
plate('IM1023/9.4','Bớt một lần đặt phải giữ thêm bao nhiêu hàng?','Lot sizing and carrying cost','Nhu cầu ba tuần là 20, 50, 30. Mỗi lần đặt tốn 60 nghìn, mỗi đơn vị chuyển sang tuần sau tốn 1 nghìn. Gom cả ba tuần có rẻ hơn đặt từng tuần?',[
 ['Cách nhận',['L4L','Gom 2 tuần','Gom cả 3','Bội 40']],['Chi phí mỗi lần đặt',10,120,60,5,' nghìn']
],(i,S)=>{
 let a=[[20,50,30],[70,0,30],[100,0,0],[40,40,40]][i],d=[20,50,30],v=0,z=a.map((r,j)=>v+=r-d[j]),n=a.filter(t=>t>0).length,h=z[0]+z[1];
 let s=seq(3,j=>vt(203+120*j,26,'Tuần '+(j+1),1,16))+[d,a,z].map((values,j)=>tx(14,68+j*54,['Nhu cầu','Nhận','Tồn cuối'][j],16,true,'start')+seq(3,k=>tagBox(146+120*k,39+54*j,113,46,values[k],j))).join('');
 let chi=n*S+h;
 s+=tx(260,221,'Đầu kỳ không tồn · chỉ tính giữ qua hai ranh giới tuần',15)+
 tagBox(12,237,155,60,['Phí đặt',n+' × '+S+' = '+n*S],1,15)+tagBox(182,237,155,60,['Giữ qua tuần',z[0]+' + '+z[1]+' = '+h],2,15)+tagBox(352,237,155,60,['Tổng',chi+' nghìn đồng'],0,15);
 return [s,
 n+' lần × '+S+' + '+h+' = '+(n*S+h)+' nghìn đồng',
 'Mỗi đơn vị qua một ranh giới tốn 1 nghìn. Đếm tồn cuối tuần 1 và 2. '+(v?'Phương án bội 40 còn '+v+' đơn vị cuối chân trời, phải xét thêm giá trị hoặc yêu cầu tồn cuối nếu so toàn chi phí.':'Không còn hàng ở cuối tuần 3.')+' Chỉ đang so phí đặt và giữ trong ba tuần.',309]
},'Có, theo quy ước của hình. L4L tốn 180 nghìn. Gom cả ba nhận 100 ngay tuần đầu, giữ 80 rồi 30, tổng 60 + 110 = 170 nghìn. Gom hai tuần đầu cũng cho 120 + 50 = 170 nghìn. Chi phí bằng nhau chưa nói hai lịch nhận giống nhau.')


plate('IM1023/10.1','Cùng thời điểm hoàn thành, khác độ trễ','Flow time, lateness and tardiness','Một việc tới lúc 2, bắt đầu lúc 5 và hoàn tất lúc 9. Hạn giao 11. Thời gian lưu là 4 hay 7? Độ trễ có âm không?',[
 ['Lúc việc đến',0,5,2,1,' giờ'],['Hạn giao',4,14,11,1,' giờ']
],(r,d)=>{
 let x=t=>22+34*t,L=9-d;
 let s=seq(15,j=>tx(x(j),147,j,14,true))+(r<5?rect(x(r),65,34*(5-r),57,2,washes[2],0):'')+rect(x(5),65,136,57,0,washes[0],0)+vt(x(7),99,'Xử lý 4 giờ',0,16)+line(x(d),39,x(d),126,3,true,3)+vt(Math.min(479,x(d)),27,'Hạn '+d,3,15)+line(x(r),162,x(9),162,1,false,3)+vt((x(r)+x(9))/2,198,'Lưu '+(9-r)+' giờ',1);
 return [s+tx(260,233,'Vàng · chờ      Xanh · xử lý      Hoàn thành ở giờ 9',15),
 'L = '+L+' giờ · T = '+Math.max(0,L)+' giờ',
 'Lưu trong hệ = C − r = 9 − '+r+'. Độ lệch hạn L = C − d có thể âm. Độ trễ T = max(0, L) chỉ tính phần vượt hạn. '+(L<0?'Ở đây hoàn tất sớm '+(-L)+' giờ.':L===0?'Việc xong đúng hạn.':'Việc xong muộn '+L+' giờ.'),250]
},'Lưu 9 − 2 = 7 giờ gồm 3 giờ chờ và 4 giờ xử lý. L = 9 − 11 = −2 giờ còn T = 0. Sớm ở việc này không thể dùng để trừ độ trễ không âm của việc khác.')
plate('IM1023/10.2','Ba quy tắc trên cùng ba công việc','Single-machine dispatching rules','Ba việc đều sẵn sàng từ 0. A mất 6 giờ, hạn 7. B mất 2, hạn 10. C mất 3, hạn 6. Quy tắc nào cho thời gian hoàn thành trung bình thấp hơn, SPT hay EDD?',[
 ['Thứ tự ưu tiên',['FCFS','SPT','EDD','CR cập nhật'],1]
],i=>{
 let jobs=[['A',6,7,0],['B',2,10,1],['C',3,6,2]],q=jobs.slice(),t=0,seqs=[],sum=0,m=-1e3,tr=0;
 while(q.length){
  let rank=v=>[v[3],v[1],v[2],(v[2]-t)/v[1]][i];q.sort((a,b)=>rank(a)-rank(b)||a[3]-b[3]);
  let [l,p,d,k]=q.shift();seqs.push([l,t,p,d,k]);t+=p;sum+=t;m=Math.max(m,t-d);tr+=Math.max(0,t-d)
 }
 let s=seqs.map(([l,b,p,d,k],j)=>tagBox(16+b*44,13,p*44,46,l,k)+tx(16+44*b,80,b,14,true)+tagBox(9+170*j,100,161,99,[l+' · hạn '+d,'C = '+(b+p),'T = '+Math.max(0,b+p-d)],k,16)).join('')+tx(500,80,11,14,true);
 return [s+tx(260,232,'Thời gian tính bằng giờ · khi hòa ưu tiên A, B, C',15),
 seqs.map(t=>t[0]).join(' → ')+' · C bình quân '+vf(sum/3)+' giờ',
 'Độ lệch hạn lớn nhất '+m+' giờ. Tổng độ trễ '+tr+' giờ. '+['Cùng sẵn sàng tại 0, thứ tự danh sách giả định là A, B, C.','Xếp theo thời gian xử lý tăng dần.','Xếp theo hạn giao tăng dần.','Mỗi lúc máy rảnh, tính lại (hạn − giờ hiện tại)/thời gian cần xử lý cho các việc còn lại và chọn nhỏ nhất.'][i],250]
},'SPT cho B → C → A, các mốc 2, 5, 11 nên trung bình 6 giờ. EDD cho C → A → B, các mốc 3, 9, 11 nên trung bình 7,67 giờ. Độ lệch hạn lớn nhất của EDD là 2 giờ, thấp hơn mức 4 giờ của SPT. Tiêu chí khác nhau có thể đổi thứ tự ưu tiên.')
plate('IM1023/10.3','Máy 2 đang đợi máy 1 hay đợi việc trước?','Johnson’s rule and two-machine makespan','A mất (6, 2), B mất (2, 5) và C mất (4, 3) giờ trên M1 rồi M2. Nếu cả hai máy đi theo thứ tự B → C → A thì M2 bắt đầu C ở giờ 6 hay 7?',[
 ['Thứ tự',['B → C → A','A → B → C','C → A → B','B → A → C','A → C → B','C → B → A']]
],i=>{
 let times=[[6,2],[2,5],[4,3]],order=['BCA','ABC','CAB','BAC','ACB','CBA'][i],a=0,b=0,steps=[];
 let s=Array.from(order,l=>{let j='ABC'.indexOf(l),[p,q]=times[j],h=a;a+=p;let r=Math.max(a,b);b=r+q;steps.push([l,a,r,b]);return tagBox(63+h*21,31,p*21,53,l,j)+tagBox(63+r*21,113,q*21,53,l,j)+line(63+a*21,85,63+r*21,111,j,true)}).join('');
 s+=tx(30,63,'M1',16,true)+tx(30,145,'M2',16,true)+seq(11,j=>tx(63+j*42,189,2*j,14,true))+tx(260,223,'Thời gian (giờ) · nét đứt nối cùng một việc',15);
 return [s,order.split('').join(' → ')+' · Cmax = '+b+' giờ',
 steps.map(([l,t,r,c])=>l+' xong M1 lúc '+t+', chạy M2 từ '+r+' đến '+c+'.').join(' ')+' M2 chỉ bắt đầu khi cả việc lẫn máy đã sẵn sàng.',239]
},'B xong M2 ở 7, C xong M1 ở 6. Vì vậy C trên M2 bắt đầu ở max(6, 7) = 7. Johnson có thể đặt B đầu và A cuối với hai cực tiểu cùng bằng 2. Cmax bằng 14 giờ. Có thể kiểm tra cả sáu hoán vị bằng các nút trên.')


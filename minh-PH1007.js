'use strict';

plate('PH1007/1.1','Kim chỉ ở đâu khi chuẩn bằng 0?','Zero error and correction','Khi chuẩn bằng 0 mm, đồng hồ chỉ −0,2 mm. Khi đo vật, nó chỉ 5,1 mm. Phải cộng hay trừ 0,2 mm vào số đọc?',[
 ['Lệch không',-4,4,-2,1,' × 0,1 mm'],['Số đọc vật',46,54,51,1,' × 0,1 mm']
],(b,r)=>{
 let scale=(y,o,v,k,label)=>vt(12,y-27,label,k,15,'start')+line(52,y,468,y,k)+seq(17,t=>{let x=52+26*t,q=o+t-8;return line(x,y,x,y+(t%2?8:16),k)+((t%2)?'':tx(x,y+35,vf(q/10),14,true))})+arrow(260+26*(v-o),y-27,260+26*(v-o),y-2,3);
 return [scale(54,0,b,1,'Chuẩn 0 mm')+scale(160,50,r,0,'Đọc vật')+vt(260,237,'Kết quả đã chỉnh '+vf((r-b)/10)+' mm',0),
 'Hiệu chỉnh = '+vf(b===0?0:-b/10)+' mm',
 'Hiển thị = giá trị + b trong mô hình lệch cộng không đổi. Vì vậy lấy '+vf(r/10)+' − ('+vf(b/10)+') = '+vf((r-b)/10)+' mm. Mỗi khoảng nhỏ là 0,1 mm, độ phân giải và độ lệch điểm không là hai đặc tính khác nhau.',254]
},'Cộng 0,2 mm vì số chỉ đang thấp hơn giá trị chuẩn. Kết quả 5,1 − (−0,2) = 5,3 mm. Chỉ áp dụng phép trừ trực tiếp này khi có thể xem độ lệch cộng là không đổi trên vùng đo.')
plate('PH1007/1.2','Cả cụm điểm dịch đi, độ chụm có đổi?','Trueness and precision','Bảy lần đo đang nằm thành cụm. Nếu cộng đúng 3 đơn vị vào từng lần đo, độ lệch chuẩn mẫu đổi bao nhiêu?',[
 ['Độ lệch tâm theo trục ngang',-4,4,3,1,' đv'],['Độ tản quanh tâm',1,4,1,1,' mức']
],(b,d)=>{
 let cx=164+b*16,pts=[[0,0],[-1,1],[1,-1],[1,2],[-1,-2],[2,0],[-2,0]];
 let s=seq(4,j=>ring(164,120,26*(j+1),1,'none',1))+line(50,120,278,120,1,true)+line(164,6,164,234,1,true)+pts.map(([x,y])=>dot(cx+7*d*x,120+7*d*y,5,3)).join('')+ring(cx,120,10,0,'none',3);
 return [s+tagBox(312,37,195,69,['Lệch tâm ngang',vf(b)+' đv'],3,16)+tagBox(312,130,195,69,['Độ tản ngang','sₓ ≈ '+vf(7*d/16*Math.sqrt(2))+' đv'],0,16),
 'Tâm cụm ở x = '+vf(b)+' · đích ở x = 0',
 'Mỗi đơn vị x dài 16 đơn vị hình vẽ. Bảy điểm có trung bình ở vòng xanh nhỏ. Khi chỉ dịch tâm, mọi hiệu xᵢ − x̄ giữ nguyên. Thay độ tản làm thay độ lệch chuẩn và giữ nguyên tâm theo mô hình.',245]
},'Độ lệch chuẩn không đổi vì trung bình cũng tăng 3. Độ lệch của trung bình so với chuẩn có thể tăng hoặc giảm tùy vị trí cũ. Cần phân biệt phân tán của từng phép đo và độ lệch có hệ thống.')
plate('PH1007/1.3','Một điểm thay đổi kéo trung bình đi đâu?','Mean absolute deviation and standard uncertainty','Bốn số đọc đều là 10 mm, số thứ năm là 15 mm. Độ lệch tuyệt đối trung bình có bằng độ không đảm bảo chuẩn loại A của trung bình?',[
 ['Số đọc thứ năm',5,15,15,1,' mm']
],a=>{
 let v=[10,10,10,10,a],m=(40+a)/5,d=v.map(p=>p-m),mad=d.reduce((s,r)=>s+Math.abs(r),0)/5,u=Math.sqrt(d.reduce((s,r)=>s+r*r,0)/20),y=t=>186-(t-5)*15;
 let s=line(29,y(m),489,y(m),0,true,3)+seq(5,j=>{let x=53+97*j;return line(x,y(m),x,y(v[j]),3,false,5)+dot(x,y(v[j]),7,1)+tx(x,y(v[j])-14,v[j],15,true)+tx(x,217,'Lần '+(j+1),15,true)});
 return [s+vt(260,248,'Nét đứt · trung bình '+vf(m)+' mm',0),
 'Độ lệch tuyệt đối TB '+vf(mad)+' mm · uₐ = '+vf(u,3)+' mm',
 'Đoạn màu cam biểu diễn chênh lệch với trung bình. Một cách lấy tổng trị tuyệt đối chia 5. Cách tính uₐ dùng căn bậc hai của tổng bình phương chênh lệch chia cho 5 × 4, giả sử các lần đo độc lập và cùng điều kiện.',266]
},'Trung bình 11 mm. Bốn độ lệch −1 và một độ lệch +4 cho độ lệch tuyệt đối trung bình (4 + 4)/5 = 1,6 mm. uₐ = √[(4 + 16)/20] = 1 mm. Cần ghi đúng đại lượng mà mẫu báo cáo yêu cầu.')
plate('PH1007/1.4','Cạnh huyền hay tổng hai cạnh?','Uncertainty propagation','Hai đại lượng chiều dài được cộng lại. Nếu hai đóng góp là 3 và 4 mm, khi nào kết quả tổng hợp là 5 mm, khi nào là 7 mm?',[
 ['Đóng góp thứ nhất',1,6,3,1,' mm'],['Đóng góp thứ hai',1,6,4,1,' mm'],['Giả thiết',['Biên giới hạn','Chuẩn độc lập'],1]
],(a,b,i)=>{
 let u=54+27*a,y=205-27*b,h=Math.hypot(a,b);
 let s=line(54,205,u,205,0,false,i?3:6)+line(u,205,u,y,1,false,i?3:6)+line(54,205,u,y,3,i===0,i?5:2)+vt(54+13.5*a,231,a+' mm',0,15)+vt(u+12,210-13.5*b,b+' mm',1,15,'start')+tagBox(307,53,200,97,[i?'Căn tổng bình phương':'Cộng hai biên',(i?vf(h,3):a+b)+' mm'],i?3:1,16);
 return [s,i?'u = √('+a+'² + '+b+'²) ≈ '+vf(h,3)+' mm':'Δ = '+a+' + '+b+' = '+(a+b)+' mm',
 i?'Với độ không đảm bảo chuẩn và hiệp phương sai bằng 0, cộng các phương sai rồi lấy căn. Tam giác minh họa quan hệ số học.':'Nếu từng số mô tả cận tuyệt đối, trường hợp cùng dấu có thể cộng dồn. Lấy tổng hai biên cho cận bảo thủ của phép cộng.',250]
},'Khi 3 và 4 là các độ không đảm bảo chuẩn độc lập, u = √25 = 5 mm. Khi chúng là các cận tuyệt đối, cận của tổng là 3 + 4 = 7 mm. Không chọn giá trị nhỏ hơn chỉ vì có vẻ chính xác hơn.')


plate('PH1007/2.1','Kéo du xích qua một vạch nguyên','Vernier caliper and micrometer','Thước kẹp có 10 khoảng du xích bằng 9 mm thang chính. Khi vạch 0 vừa qua 12 mm và vạch 7 trùng, số đọc bằng bao nhiêu? Sau ba bước nhỏ nữa, đọc thế nào?',[
 ['Dụng cụ',['Thước kẹp','Panme']],['Vị trí trên dải mô phỏng',0,19,7,1,' bước']
],(i,t)=>{
 if(!i){
  let x=79+t*3.4,c=t%10,p=x+c*30.6;
  let s=rect(7,21,505,85,1,'none',4)+seq(14,j=>line(11+j*34,106,11+j*34,j%5?77:57,1)+tx(11+j*34,47,10+j,14,true))+rect(x-13,108,334,82,0,'none',4)+seq(11,j=>line(x+j*30.6,108,x+j*30.6,j===0?163:142,0)+tx(x+j*30.6,181,j,14,true))+line(p,70,p,147,3,false,4)+arrow(x,222,x,194,0);
  return [s+vt(310,228,'Thang chính + phần du xích',0,15),'Số đọc '+(12+Math.floor(t/10))+' + '+vf(c/10)+' = '+vf(12+t/10)+' mm',
  'Mỗi khoảng du xích là 0,9 mm. Chênh với khoảng 1 mm là 0,1 mm. Lấy vạch nguyên bên trái hoặc đúng vạch 0 rồi cộng '+c+' × 0,1 mm. Khi vạch 0 đã trùng thì phần lẻ là 0.',245]
 }
 let q=43+t,r=q%50,h=12+Math.floor(q/50)*.5,m=h+.01*r,x=110+(m-12)*370;
 let s=rect(10,38,x-10,134,1,washes[1],4)+line(10,102,x,102,1)+[12,12.5].map((a,j)=>{let u=110+j*185;return u<=x?line(u,102,u,j?150:55,1,false,3)+tx(u-19,j?166:33,vf(a),15,true):''}).join('')+rect(x,10,122,184,0,washes[0],4)+seq(7,j=>{let y=102+24*(j-3),z=(r+3-j+50)%50;return line(x,y,x+(j===3?75:42),y,j===3?3:0,false,j===3?4:2)+tx(x+92,y+5,z,15,true)});
 return [s+tx(256,225,'Panme · bước ren 0,5 mm, 50 vạch trên một vòng',15),'Panme · '+vf(h)+' + '+vf(.01*r)+' = '+vf(m)+' mm',
 'Ở chế độ panme, bước đầu dải là 12,43 mm, mỗi bước thêm 0,01 mm. Một vòng có 50 vạch ứng với 0,5 mm. Lấy mốc nửa milimét đã lộ rồi cộng số trên thang quay trùng đường chuẩn nhân 0,01 mm. Hình giả định điểm không đúng.',243]
},'Thước kẹp đọc 12 + 7 × 0,1 = 12,7 mm. Thêm ba bước thì vạch 0 trùng 13 mm, phần lẻ về 0. Đổi sang panme để thấy vai trò tương tự của mốc nửa milimét khi thang quay đi qua 0.')
plate('PH1007/2.2','Phần giữa của trụ có phải vật liệu?','Volume of a hollow cylinder','Ống cao 10 cm, đường kính ngoài 8 cm, đường kính trong 4 cm. Vật liệu chiếm bao nhiêu phần trăm thể tích bao ngoài?',[
 ['Đường kính trong',0,7,4,1,' cm'],['Đại lượng',['Vật liệu','Lỗ rỗng','Bao ngoài']]
],(d,i)=>{
 let A=160*Math.PI,B=10*Math.PI*d*d/4,v=[A-B,B,A][i];
 let s=ring(121,113,94,0,i===1?'none':washes[0],3)+(d?ring(121,113,d*94/8,3,i===0?'var(--leaf)':i===2?washes[0]:washes[3],2):'')+line(27,113,215,113,0,true)+vt(120,235,'D = 8 cm',0,16)+tagBox(252,32,246,61,['Chiều cao 10 cm','d = '+d+' cm'],1)+tagBox(252,111,246,80,[['πh(D² − d²) / 4','πhd² / 4','πhD² / 4'][i],vf(v)+' cm³'],2,17);
 return [s,'Chiếm '+pc(v/A,2)+' thể tích bao',
 'Diện tích tiết diện tròn tỷ lệ bình phương đường kính. Tỷ phần lỗ là ('+d+'/8)² = '+pc(B/A,2)+'. '+(d?'Vùng được tô là phần đang tính.':'Khi d = 0 thì công thức về trụ đặc.')+' Giả sử lỗ đồng trục chạy suốt chiều cao.',250]
},'Phần rỗng chiếm (4/8)² = 1/4. Phần vật liệu chiếm 3/4 = 75%, tương ứng 120π cm³. Nếu đo đường kính, chú ý hệ số 1/4 trong công thức thể tích.')
plate('PH1007/2.3','Vì sao đường kính có hệ số hai?','Density sensitivity to diameter','Nếu đường kính trụ được ghi cao hơn 5% trong khi m và h giữ nguyên, khối lượng riêng suy ra giảm đúng 10% hay chỉ gần 10%?',[
 ['Chênh đường kính',-15,15,5,1,'%']
],p=>{
 let x=t=>260+13.5*t,y=t=>123-2.38*t,f=t=>100*((1+t/100)**(-2)-1);
 let s=line(50,123,472,123,1)+line(260,16,260,211,1)+sampled(72,t=>[x(30*t-15),y(f(30*t-15))],0,3)+line(x(-15),y(30),x(15),y(-30),3,true)+dot(x(p),y(f(p)),7,0)+vt(57,221,'−15%',1,15)+vt(260,221,'0%',1,15)+vt(463,221,'+15%',1,15)+tx(260,248,'Ngang · sai lệch d     Dọc · sai lệch ρ',15);
 return [s,'Chính xác '+vf(f(p))+'% · Tuyến tính '+(-2*p)+'%',
 'Với ρ = 4m/(πd²h), tỷ số mới/cũ là 1/('+vf(1+p/100)+')². Đường liền dùng biểu thức đầy đủ, nét đứt lấy gần đúng −2 lần thay đổi tương đối của d. Hai đường gần nhau nhất quanh gốc.',264]
},'Chỉ gần đúng. 1/1,05² ≈ 0,9070, tức giảm khoảng 9,30%. Hệ số −2 bắt nguồn từ số mũ −2 khi tuyến tính hóa. Khi tính biên độ không âm, thường lấy trị tuyệt đối hệ số.')


plate('PH1007/3.1','Đọc giao điểm từ hiệu hai chu kỳ','Reversible pendulum and zero crossing','Tại hai vị trí x = 2 và 6 cm, hiệu T₁ − T₂ lần lượt là −4 và +12 ms. Nếu nội suy tuyến tính, vị trí bằng chu kỳ có ở giữa đoạn không?',[
 ['Hiệu tại x = 2',-16,-2,-4,2,' ms'],['Hiệu tại x = 6',2,16,12,2,' ms']
],(a,b)=>{
 let v=2+4*(-a)/(b-a),x=t=>72+95*(t-2),y=t=>116-5*t;
 let s=line(34,116,493,116,1)+seq(5,j=>line(x(j+2),116,x(j+2),205,1,true,1)+tx(x(j+2),225,j+2,15,true))+line(72,y(a),452,y(b),0,false,3)+dot(72,y(a),6,0)+dot(452,y(b),6,0)+vt(58,y(a)+5,a,0,15,'end')+vt(464,y(b)+5,'+'+b,0,15,'start')+dot(x(v),116,7,3)+line(x(v),116,x(v),205,3,true,3)+tx(25,21,'ΔT (ms)',15,true,'start')+tx(490,225,'cm',15,true);
 return [s,'ΔT = 0 tại x ≈ '+vf(v,3)+' cm',
 'Nội suy theo đoạn nối hai điểm. Đi từ 2 cm một phần '+(-a)+'/'+(b-a)+' của khoảng 4 cm. Giao với đường ngang 0 cho vị trí hai chu kỳ bằng nhau trong xấp xỉ. Xác nhận điều kiện thuận nghịch còn cần giả thiết về hai trục.',241]
},'Không. Độ tăng toàn đoạn là 16 ms, từ −4 tới 0 cần 4 ms, tức đi 1/4 đoạn. Vị trí 2 + 4 × 1/4 = 3 cm. Chỉ khi hai hiệu đối nhau về dấu và cùng độ lớn thì giao điểm ở giữa.')
plate('PH1007/3.2','Đếm mốc hay đếm khoảng dao động?','Period measurement and gravitational acceleration','Từ lần qua mốc đầu tiên đến lần thứ 11 cùng chiều mất 20,0 giây. Với L = 0,994 m, nếu chia 20 cho 11 thay cho 10, g sẽ lệch về phía nào?',[
 ['Số lần qua mốc cùng chiều',3,13,11,1,''],['Tổng thời gian',4,26,20,.1,' s']
],(n,t)=>{
 let T=t/(n-1),g=4*Math.PI**2*.994/T**2;
 let s=sampled((n-1)*22,u=>[26+468*u,88-46*Math.sin(2*Math.PI*u*(n-1))],0,2.6)+line(26,88,494,88,1,true,1)+seq(n,j=>{let x=26+468*j/(n-1);return dot(x,88,5,3)+tx(x,25,j+1,13,true)})+line(26,160,494,160,1)+line(26,150,26,170,1)+line(494,150,494,170,1)+vt(260,191,n-1+' chu kỳ trong '+vf(t)+' s',1,17);
 return [s,'T = '+vf(T,4)+' s · g ≈ '+vf(g,3)+' m/s²',
 'Giữa '+n+' mốc cùng pha liên tiếp có '+(n-1)+' khoảng trọn vẹn. Dùng g = 4π²L/T² với L = 0,994 m, góc nhỏ và đúng điều kiện thuận nghịch. Các số chọn tự do để thử cách đếm, kể cả các bộ không khớp trọng trường tại phòng học.',209]
},'T đúng bằng 2,0 s nên g ≈ 9,810 m/s². Chia nhầm cho 11 làm T thấp hơn, khiến g lớn theo hệ số (11/10)² = 1,21. Sai lệch 21% do đếm khoảng trước khi bình phương.')
plate('PH1007/4.1','Bán kính đĩa và bán kính quấn dây','Moment of inertia and no-slip condition','Đĩa đặc có M = 2 kg và R = 10 cm. Với v = 0,2 m/s, nếu bán kính trục quấn r giảm từ 4 xuống 2 cm, động năng quay tại cùng v đổi bao nhiêu lần?',[
 ['Bán kính quấn r',1,6,4,.5,' cm'],['Tốc độ dây v',.05,.4,.2,.05,' m/s']
],(r,v)=>{
 let w=v*100/r,I=.01,K=.5*I*w*w,u=131+9*r;
 let s=ring(131,107,90,1)+ring(131,107,r*9,0)+dot(131,107,4,1)+line(131,107,70,41,1)+vt(79,88,'R',1,17)+line(131,107,u,107,0,false,3)+line(221,70,(131+u)/2+1,106,0,true,1.5)+vt(230,70,'r',0,17)+line(u,107,u,216,3,false,3)+arrow(249,114,249,114+v*230,3)+vt(247,97,'v',3,17)+tagBox(282,29,224,74,['ω = v / r',vf(w,2)+' rad/s'],0,17)+tagBox(282,119,224,72,['K quay = Iω² / 2',vf(K,4)+' J'],1,17);
 return [s+tx(260,240,'R = 10 cm · I = MR²/2 = 0,010 kg·m²',16,true),
 'Với r = '+vf(r/100,3)+' m, tốc độ góc là '+vf(w,3)+' rad/s',
 'R gắn với phân bố khối lượng của đĩa. r gắn với vận tốc dây khi không trượt. Để tách hai tác động, hình bỏ qua quán tính của trục và giữ I cố định khi đổi r.',257]
},'Ở cùng v, r giảm một nửa nên ω tăng gấp đôi từ 5 lên 10 rad/s. Động năng quay tăng gấp bốn từ 0,125 lên 0,5 J. Động năng tịnh tiến của vật cùng khối lượng và vận tốc thì giữ nguyên.')
plate('PH1007/4.2','Quãng đường chịu cản và độ hụt thế năng','Energy loss and equivalent friction','Một vật khối lượng 0,2 kg hạ 80 cm rồi đi lên 60 cm. Hãy dự đoán lực cản tương đương khi g = 9,8 m/s² và vận tốc tại hai đầu bằng 0.',[
 ['Độ cao trở lại',0,80,60,5,' cm']
],h=>{
 let F=1.96*(80-h)/(80+h),loss=1.96*(.80-h/100),y=196-h*2;
 let s=line(26,196,256,196,1)+arrow(66,36,66,193,1)+line(66,36,228,36,3,true)+dot(66,36,6,1)+tx(43,116,'80',15,true)+(h?arrow(168,196,168,y,0):'')+dot(168,y,6,0)+vt(198,y+5,h,0,16)+tagBox(266,20,242,76,['Đường đi',80+h+' cm'],1)+tagBox(266,116,242,76,['Hụt độ cao',80-h+' cm'],3);
 return [s+tx(260,230,'Độ cao tính bằng cm · hai đoạn cùng chung mốc đáy',15),
 'Mất '+vf(loss,4)+' J · F ≈ '+vf(F,4)+' N',
 h===0?'Phép chia công hao hụt cho quãng đường cho F = mg. Nếu lực cản ấy thực sự không đổi, vật thả từ nghỉ không thể bắt đầu đi xuống. Đây là biên đại số của mô hình. Hãy tăng h₂ rồi kiểm tra F < mg.':'Quy toàn bộ hao hụt cơ năng về công của lực cản không đổi trên cả hai đoạn. Chia mg(h₁ − h₂) cho h₁ + h₂. Khi hai độ cao bằng nhau, lực cản suy ra bằng 0.',246]
},'Độ hụt thế năng là 0,2 × 9,8 × 0,20 = 0,392 J. Đường đi 0,8 + 0,6 = 1,4 m. F = 0,392 / 1,4 = 0,28 N. Không lấy hiệu độ cao làm quãng đường chịu cản.')


plate('PH1007/5.1','Cùng hiệu điện thế, hai nhiệt độ khác nhau','Thermocouple reference temperature','Ở hình này, E = SΔT + b với S = 0,04 mV/°C và b = 0,10 mV. Hai lần đều đọc E = 2,10 mV nhưng đầu tham chiếu đổi từ 10 °C lên 25 °C. Nhiệt độ đang đo có giữ nguyên?',[
 ['Nhiệt độ tham chiếu',0,40,10,5,' °C'],['Số đọc E',.1,3.3,2.1,.1,' mV']
],(ref,E)=>{
 let d=Math.round((E-.1)/.04*10)/10,t=d+ref;
 let s=seq(2,j=>{let r=j?t:ref,x=109+299*j;return ring(x,183,25,j)+rect(x-12,14,24,157,j,'none',10)+line(x,183,x,177-1.25*r,j,false,9)+vt(x,236,vf(r)+' °C',j,16)+tx(j?475:46,117,j?'Đo':'Mốc',15,true)})+tagBox(153,44,211,65,['ΔT = (E − b)/S',vf(d)+' °C'],2)+tagBox(153,123,211,59,['E = '+vf(E)+' mV','b = 0,10 mV'],3,15);
 return [s,'T đo = '+vf(ref)+' + '+vf(d)+' = '+vf(t)+' °C',
 'Hệ số S = 0,04 mV/°C trong vùng tuyến tính giả định. Ở đây b là độ lệch của kênh đo, nên E là số chỉ còn lệch ngay cả khi ΔT = 0. Trừ b trước khi chia cho S. Hiệu nhiệt độ có cùng trị số nếu biểu diễn bằng K. Giá trị trên nhiệt kế là minh họa cho từng đầu.',252]
},'ΔT = (2,10 − 0,10) / 0,04 = 50 °C cho cả hai lần. Nhiệt độ đo lần lượt là 60 và 75 °C. Cùng E chỉ ấn định cùng chênh nhiệt trong mô hình đã cho.')
plate('PH1007/5.2','Khi nào phần trăm số đọc tăng mạnh?','Full-scale and reading-dependent limits','Một đồng hồ kim cấp 1,0 trên thang 10 V chỉ 2 V. Biên tuyệt đối theo toàn thang và biên phần trăm của số đọc lần lượt là bao nhiêu?',[
 ['Số đọc',.5,10,2,.5,' V'],['Quy tắc',['1% toàn thang','1% số đọc + 2 số đếm']]
],(u,i)=>{
 let d=i? .01*u+.02 : .1,x=42+43.6*u;
 let s=seq(11,j=>line(42+43.6*j,66,42+43.6*j,87,1)+tx(42+43.6*j,51,j,15,true))+line(42,87,478,87,1)+arrow(x,125,x,88,3)+vt(260,25,'Thang 10 V',1,16)+tagBox(12,147,238,68,['Biên tuyệt đối','± '+vf(d,3)+' V'],0)+tagBox(269,147,239,68,['So với số đọc',pc(d/u,2)],3);
 return [s,'Biên theo quy tắc đang chọn là '+vf(d,3)+' V',
 i?'Giả sử đồng hồ số có bước hiển thị 0,01 V. Hai số đếm đóng góp 0,02 V, cộng 1% của '+vf(u)+' V. Đây là quy ước minh họa của một bản thông số.':'Lấy 1% của 10 V cho 0,10 V trên toàn dải. Phần trăm so với số đọc là 0,10 / '+vf(u)+' × 100%. Cùng biên tuyệt đối chiếm tỷ lệ lớn hơn ở số đọc nhỏ.',232]
},'Biên tuyệt đối bằng 0,10 V. Tỷ lệ so với số đọc là 0,10/2 = 5%. Không thay toàn thang bằng giá trị kim đang chỉ. Nếu dùng thông số kiểu đồng hồ số thì phải đọc thêm độ phân giải và số đếm.')
plate('PH1007/6.1','Vận tốc khác 0, hợp lực có thể bằng 0','Terminal speed and force balance','Một viên bi đang đi xuống. Trọng lực 10 phần, lực đẩy 4 phần, lực cản tăng theo v. Khi lực cản đạt 6 phần, viên bi có dừng lại ngay không?',[
 ['Vận tốc so với vận tốc giới hạn',0,150,100,10,'%']
],p=>{
 let d=.06*p,r=6-d;
 let s=ring(107,108,36,1)+arrow(107,108,107,208,3)+arrow(85,108,85,68,0)+(d?arrow(129,108,129,108-10*d,1):dot(129,108,4,1))+vt(55,53,'B',0)+vt(162,28,'F',1)+vt(83,224,'P',3)+vt(258,50,'P = 10 ↓',3,17,'start')+vt(258,89,'B = 4 ↑',0,17,'start')+vt(258,128,'F = '+vf(d)+(d?' ↑':''),1,17,'start')+tagBox(231,155,265,58,'Hợp lực = '+vf(r),2,17);
 return [s,'Chiều dương hướng xuống · '+(p===100?'đi đều':r>0?'gia tốc xuống':'gia tốc lên'),
 'Trong miền Stokes, lực cản tỷ lệ với vận tốc tương đối. Vận tốc đang xét hướng xuống hoặc bằng 0. Bỏ qua thành bình. Hình tách gốc ba vectơ cho dễ nhìn. Các giá trị lực dùng cùng đơn vị quy ước.',247]
},'Không. Khi P − B − F = 0, gia tốc bằng 0, viên bi tiếp tục chuyển động đều trong mô hình. Nếu tốc độ vượt giới hạn, hợp lực hướng lên trong khi vận tốc vẫn có thể hướng xuống.')
plate('PH1007/6.2','Đường nào phù hợp với v tỷ lệ r²?','Stokes scaling and model validity','Hai viên bi cùng vật liệu và trong cùng chất lỏng, bán kính lần lượt 1 và 2 theo đơn vị quy ước. Nếu tỷ số tốc độ giới hạn quan sát là 3, hai hệ số nhớt suy từ công thức lý tưởng có bằng nhau?',[
 ['Tỷ số bán kính',1,3,2,.25,' lần'],['Tỷ số tốc độ quan sát',1,9,3,.25,' lần']
],(r,k)=>{
 let q=r*r/k,x=v=>63+131*v,y=v=>198-18*v;
 let s=line(63,198,472,198,1)+line(63,198,63,21,1)+sampled(66,t=>[x(t*3),y(9*t*t)],0,3)+seq(4,j=>tx(x(j),220,j,15,true))+seq(4,j=>tx(49,y(3*j)+5,j*3,14,true,'end'))+dot(x(1),y(1),5,1)+line(x(r),y(k),x(r),y(r*r),3,true,2)+ring(x(r),y(k),7,3,'none',3)+tx(260,246,'Ngang · r/r₁     Dọc · v/v₁     Vòng cam · quan sát',15);
 return [s,'η₂ / η₁ = '+vf(r*r,4)+' / '+vf(k)+' ≈ '+vf(q,3),
 'Nếu mật độ không đổi và mô hình phù hợp thì v₂/v₁ = (r₂/r₁)² = '+vf(r*r,4)+'. Khi hai cách suy ra η chênh nhau cần xem bất định, điều kiện đạt vận tốc giới hạn và ảnh hưởng thành ống trước khi diễn giải.',262]
},'Không. Hệ số suy ra có tỷ số 4/3 ≈ 1,33. Đây là dấu hiệu hai số không khớp hoàn toàn với mô hình lý tưởng. Một chênh lệch đơn lẻ chưa chỉ đích danh nguyên nhân.')


plate('PH1007/7.1','Thời gian đi từ ngưỡng tắt đến ngưỡng sáng','RC charging time between thresholds','Với hai ngưỡng ở 0,2U và 0,6U, thời gian nạp có bằng RC không? Nếu chỉ đổi ngưỡng trên, đại lượng nào thay đổi?',[
 ['Ngưỡng dưới theo U',10,40,20,5,'%'],['Ngưỡng trên theo U',50,90,60,5,'%']
],(a,b)=>{
 let k=Math.log((100-a)/(100-b)),x=t=>53+174*t,y=u=>191-1.55*u;
 let s=line(53,191,477,191,1)+line(53,191,53,25,1)+line(53,y(100),482,y(100),1,true)+vt(30,32,'U',1,15)+[a,b].map((r,j)=>line(53,y(r),483,y(r),j?3:0,true)+vt(46,y(r)+5+(j?-1:1)*Math.max(0,(24-(b-a)*1.55)/2),r+'%',j?3:0,14,'end')).join('')+sampled(64,t=>[x(k*t),y(100-(100-a)*Math.exp(-k*t))],1,3)+sampled(40,t=>{let z=k+(2.42-k)*t;return [x(z),y(100-(100-a)*Math.exp(-z))]},1,2,true)+line(x(k),y(b),x(k),191,3,true)+dot(x(k),y(b),6,3)+seq(5,j=>tx(x(.5*j),213,vf(.5*j),14,true))+tx(260,240,'Ngang · t / (RC)      Dọc · điện áp tụ theo % của U',15);
 return [s,'Thời gian nạp ≈ '+vf(k,4)+' RC',
 'Dùng ln[(100 − '+a+')/(100 − '+b+')] = '+vf(k,4)+'. Đường cong tiến dần về điện áp nguồn U. Đổi ngưỡng làm đổi phần đường được tính thời gian. Chỉ đồng nhất thời gian nạp với chu kỳ khi bỏ qua thời gian phóng.',255]
},'Thời gian là RC × ln(0,8/0,4) = RC × ln 2 ≈ 0,693 RC. Ngưỡng trên càng gần U, đường càng thoải nên cùng bước tăng điện áp có thể cần một khoảng thời gian dài hơn.')
plate('PH1007/7.2','Hai cặp R, C cho cùng một nhịp','Identifiability of the RC product','Hai bộ dùng cùng hệ số ngưỡng và bỏ qua thời gian phóng. Nếu R gấp đôi và C giảm một nửa, chu kỳ chớp có đổi không?',[
 ['R so với chuẩn',['Một nửa','Bằng','Gấp đôi'],2],['C so với chuẩn',['Một nửa','Bằng','Gấp đôi'],0]
],(i,j)=>{
 let a=[.5,1,2][i],b=[.5,1,2][j],t=a*b;
 let row=(y,v,k,l)=>tx(11,y+5,l,15,true,'start')+line(112,y,492,y,k)+seq(Math.floor(4/v)+1,n=>line(112+95*v*n,y-17,112+95*v*n,y+17,k,false,3));
 return [row(55,1,1,'Chuẩn')+row(118,t,0,'Đang xét')+seq(5,n=>tx(112+95*n,164,n+'T₀',14,true))+tx(260,208,'Mỗi vạch là một lần sáng · cùng khoảng quan sát',15),
 'T/T₀ = '+vf(a)+' × '+vf(b)+' = '+vf(t),
 'Khi hệ số logarit giống nhau và thời gian phóng không đáng kể, chu kỳ tỷ lệ với tích RC. Từ vạch đầu tới vạch cuối ở hàng chuẩn là 4 khoảng và 5 lần sáng. Để suy một linh kiện riêng cần thêm dữ kiện về linh kiện kia.',225]
},'Chu kỳ không đổi vì 2 × 1/2 = 1. Hai hàng vạch hoàn toàn trùng nhịp khi quan sát, dù từng linh kiện khác. Chỉ một số đo chu kỳ không xác định riêng được cả R và C.')


plate('PH1007/8.1','Vôn kế có làm thay đổi điện áp cần đo?','Voltmeter loading effect','Nguồn lý tưởng 12 V, R₁ = R₂ = 10 kΩ. Nếu điện trở trong vôn kế chỉ bằng 10 kΩ và đo trên R₂, số chỉ có còn là 6 V?',[
 ['Điện trở trong của vôn kế',['10 kΩ','100 kΩ','1 MΩ','Lý tưởng']]
],i=>{
 let r=[10,100,1000,Infinity][i],p=1/(.1+1/r),u=12*p/(10+p),v=u/r;
 let s=line(70,24,168,24,1)+tagBox(168,6,122,38,'R₁ · 10 kΩ',1,15)+vplot([[290,24],[456,24],[456,71]],1)+line(70,24,70,86,1)+line(43,86,97,86,3,false,4)+line(53,104,87,104,3,false,4)+line(70,104,70,186,1)+line(70,186,456,186,1)+vt(63,137,'12 V',3,15,'end')+line(318,24,318,76,1)+tagBox(258,77,120,51,'R₂ · 10 kΩ',1,15)+line(318,129,318,186,1)+dot(318,24,5,1)+dot(318,186,5,1)+ring(456,104,33,0)+vt(456,111,'V',0,19)+line(456,137,456,186,1)+vt(151,229,'I₂ = '+vf(u/10,4)+' mA',1,16)+vt(379,229,'Iᵥ = '+vf(v,4)+' mA',0,16);
 return [s,'Điện áp đọc được '+vf(u,4)+' V',
 'Nhánh song song R₂ và Rᵥ có điện trở tương đương '+vf(p,4)+' kΩ. Chia áp với R₁ cho '+vf(u,4)+' V. Dòng qua R₁ bằng tổng hai dòng nhánh, xấp xỉ '+vf(u/10+v,4)+' mA. Mô hình thuần trở.',248]
},'Không. Hai điện trở song song 10 kΩ cho 5 kΩ. Điện áp nhánh là 12 × 5/(10 + 5) = 4 V. Khi điện trở trong của vôn kế tiến tới vô hạn thì dòng qua vôn kế tiến về 0 và số chỉ trở về 6 V.')
plate('PH1007/8.2','Tần số đổi, hai phản kháng đi ngược chiều','Inductive and capacitive reactance','Hai phần tử lý tưởng có Xᴸ = Xᶜ = 40 Ω ở tần số f₀. Khi tần số tăng gấp đôi, có còn bằng nhau?',[
 ['Tỷ số f/f₀',.25,3,2,.05,'']
],r=>{
 let x=t=>45+144*t,y=v=>206-v*1.12;
 let s=line(45,206,493,206,1)+line(45,206,45,13,1)+seq(4,j=>tx(45+144*j,229,j,15,true))+seq(5,j=>tx(38,y(j*40)+4,j*40,13,true,'end'))+sampled(64,t=>[x(.25+2.75*t),y(40*(.25+2.75*t))],0,3)+sampled(92,t=>[x(.25+2.75*t),y(40/(.25+2.75*t))],3,3)+line(x(r),24,x(r),206,1,true)+dot(x(r),y(40*r),6,0)+ring(x(r),y(40/r),7,3,'none',3)+vt(277,27,'Xᴸ tăng',0,16)+vt(421,27,'Xᶜ giảm',3,16)+tx(260,256,'Ngang · f / f₀     Dọc · độ lớn phản kháng (Ω)',15);
 return [s,'Xᴸ ≈ '+vf(40*r)+' Ω · Xᶜ ≈ '+vf(40/r)+' Ω',
 'Xᴸ = 2πfL, Xᶜ = 1/(2πfC). Giữ L và C cố định. Khi có điện trở cuộn dây r, độ lớn tổng trở riêng của cuộn bằng √(r² + Xᴸ²). Không cộng hai độ lớn X như hai điện trở thuần.',273]
},'Xᴸ = 80 Ω, Xᶜ = 20 Ω nên chênh 60 Ω. Xᴸ đi lên tuyến tính, Xᶜ giảm theo nghịch đảo tần số. Hai độ lớn chỉ bằng nhau tại điểm chuẩn trong mô hình này.')
plate('PH1007/8.3','Vì sao số oát không thể vượt số vôn ampe?','Power triangle and measurement consistency','Điện áp và dòng đều hình sin, có giá trị hiệu dụng U = 12 V và I = 2 A. Cùng lúc đó máy chỉ P = 26 W. Có thể lấy arccos của P/(UI) để tìm góc lệch pha không?',[
 ['Công suất đọc P',0,30,26,1,' W']
],p=>{
 let s=24,q=Math.sqrt(Math.max(0,s*s-p*p)),x=42+7*p,y=206-7*q;
 let art=line(42,206,252,206,1)+line(42,206,42,25,1)+line(42,206,x,206,0,false,6)+vt(139,234,'P = '+p+' W',0,16);
 if(p<=s)art+=line(x,206,x,y,2,false,4)+line(42,206,x,y,1,false,4)+dot(x,y,6,1)+tagBox(280,25,222,73,['S = 24 VA','|Q| ≈ '+vf(q)+' var'],1);
 else art+=line(210,47,210,217,3,true,3)+tagBox(278,25,228,73,['S = 24 VA','P vượt S về trị số'],3);
 return [art+tagBox(280,117,222,73,['P / (UI)',vf(p/s,4)],p>s?3:0),
 p>s?'Không có góc thực thỏa phép tính':'|φ| ≈ '+vf(180*Math.acos(p/s)/Math.PI)+'°',
 'Với điện áp và dòng hình sin, số đo hiệu dụng và cùng trạng thái, S = UI = 24 VA. '+(p>s?'Tỷ số lớn hơn 1 nằm ngoài miền cos. Không ép kết quả về 1.':'Tam giác dùng P theo phương ngang và |Q| theo phương đứng. Dấu góc cần thông tin sớm hay trễ pha.'),250]
},'Không. P/(UI) = 26/24 > 1. Hãy đánh dấu bộ số liệu không tương thích với giả thiết và xem lại đơn vị, độ không đảm bảo cũng như điều kiện ghi nhận. Không suy góc hay điện cảm từ bộ số này. Thử kéo P về 18 W. Khi ấy P/(UI) = 0,75 và |φ| ≈ 41,41°. Chưa biết dòng sớm hay trễ pha.')


plate('PH1007/9.1','Dấu thật, tia ló và giao điểm kéo dài','Apparent depth and paraxial approximation','Một dấu dưới bản sâu 12 mm, chiết suất tương đối 1,5. Ảnh cận trục sâu 8 mm. Nếu nhìn lệch hơn, phép chia cho 1,5 còn chính xác tuyệt đối?',[
 ['Góc tới trong kính',2,30,20,1,'°'],['Chiết suất tương đối',1.2,1.8,1.5,.05,'']
],(ang,n)=>{
 let a=ang*Math.PI/180,b=Math.asin(n*Math.sin(a)),d=12*Math.tan(a)/Math.tan(b),h=106+11*d,x=122+132*Math.tan(a),u=x+84*Math.tan(b);
 let s=rect(8,106,504,147,1,washes[1],2)+line(122,238,122,18,1)+arrow(122,238,x,106,0)+arrow(x,106,u,22,0)+line(x,106,122,h,3,true,2.5)+line(x,16,x,175,2,true,1)+dot(122,238,6,1)+dot(122,h,6,3)+vt(101,244,'Vật',1,16,'end')+vt(101,h+5,'Ảnh',3,16,'end')+tx(41,28,'Khí',15,true)+tx(37,131,'Kính',15,true)+tagBox(292,131,201,88,['i = '+vf(ang)+'° · r = '+vf(b*180/Math.PI,1)+'°','h′ ≈ '+vf(d,3)+' mm'],0,16);
 return [s,'Theo tia đang xét, h′ = '+vf(d,3)+' mm · Cận trục '+vf(12/n,3)+' mm',
 'Góc tới i trong kính và góc ló r trong không khí đều đo từ pháp tuyến tại điểm tới. Định luật khúc xạ cho sin r = n sin i. Kéo dài tia ló về trục qua vật, được h′ = h tan i / tan r. Nét đứt màu cam là phần kéo dài ảo. Hình cho thấy các tia xa trục không nhất thiết quy về cùng điểm.',266]
},'Không. Khi góc nhỏ, tan i / tan r gần sin i / sin r nên h′ gần h/n. Ở góc lớn hơn, tỷ số hai tang thay đổi theo góc. Vì thế mô hình thực hành nhấn điều kiện cận trục.')
plate('PH1007/9.2','Thay mốc tọa độ có thay chiết suất?','Focus readings and depth difference','Mặt trên ở số 5, ảnh ở số 13 và đáy thật ở số 17 mm. Nếu cả ba số cùng cộng 10 mm, chiết suất suy ra có thay đổi?',[
 ['Mốc mặt trên',0,20,5,1,' mm'],['Độ nâng ảnh δ',2,6,4,.5,' mm']
],(z,d)=>{
 let p=12-d;
 let s=line(51,30,51,217,1)+seq(13,j=>line(41,34+15*j,61,34+15*j,1))+[0,p,12].map((v,j)=>{let k=[0,3,1][j],h=34+15*v;return line(52,h,269,h,k,j===1,2)+dot(51,h,6,k)+vt(75,h-7,['Mặt','Ảnh','Đáy'][j]+' · '+vf(z+v)+' mm',k,15,'start')}).join('');
 s+=tagBox(290,28,215,76,['h = 12 mm','h′ = '+vf(p)+' mm'],1)+tagBox(290,116,215,83,['δ = '+vf(d)+' mm','n ≈ '+vf(12/p,3)],0);
 return [s+tx(260,250,'Trục z tăng xuống dưới · khoảng cách lấy bằng hiệu',15),
 'h′ = '+vf(z+p)+' − '+vf(z)+' = '+vf(p)+' mm',
 'Tính h từ đáy thật đến mặt, h′ từ ảnh đến mặt. Độ nâng δ là hiệu giữa đáy thật và ảnh. Nhìn từ không khí có chiết suất xấp xỉ 1, với tia cận trục ta có n ≈ h/h′ = h/(h − δ). Dịch toàn bộ thang không đổi ba khoảng cách.',268]
},'Không. Ban đầu h = 17 − 5 = 12 mm và h′ = 13 − 5 = 8 mm. Sau dịch mốc cả hai hiệu vẫn vậy, n ≈ 1,5. Lấy 12/4 sẽ chia nhầm cho độ nâng ảnh.')


plate('PH1007/10.1','Vật đi qua tiêu điểm, ảnh đi đâu?','Thin lens ray diagram','Thấu kính hội tụ có f = 10 cm. Dịch vật từ 20 cm lại gần còn 6 cm, ảnh đổi phía và đổi chiều thế nào?',[
 ['Khoảng vật u',['30 cm','20 cm','15 cm','10 cm','6 cm'],1]
],i=>{
 let u=[30,20,15,10,6][i],v=i===3?null:10*u/(u-10),s=5.5,O=258,y=126,h=28,a=O-u*s,x=v===null?441:v<0?355:O+v*s,im=O+s*v,yp=y+h*v/u;
 let t=line(10,y,508,y,1)+line(O,16,O,236,1,false,4)+seq(2,j=>{let q=O+(j?55:-55);return dot(q,y,4,1)+tx(q,y+23,j?'F′':'F',15,true)})+arrow(a,y,a,y-h,0)+line(a,y-h,O,y-h,0)+line(O,y-h,x,y-h+h*(x-O)/(10*s),0)+line(a,y-h,x,y+h*(x-O)/(u*s),2);
 if(v<0)t+=line(O,y-h,im,yp,3,true)+line(O,y,im,yp,3,true);
 if(v!==null)t+=arrow(im,y,im,yp,3)+dot(im,yp,4,3);
 return [t+vt(16,260,'Vật · xanh',0,16,'start')+vt(503,260,v===null?'Tia ló song song':v>0?'Ảnh thật · ngược chiều':'Ảnh ảo · cùng chiều',3,16,'end'),
 v===null?'Ảnh ở vô cực trong mô hình lý tưởng':'v = '+vf(v)+' cm · k = '+vf(-v/u),
 'Tia qua quang tâm đi thẳng. Tia tới song song trục cho tia ló qua F′. '+(v===null?'Khi u = f, hai tia ló song song nên không có ảnh hữu hạn.':v<0?'Hai nét đứt kéo dài về phía vật gặp nhau. v âm và k dương.':'Hai tia ló thực cắt nhau phía sau kính. Khoảng ảnh dương và độ phóng đại ngang âm.'),275]
},'Tại u = 20 cm, v = 20 cm và k = −1, ảnh thật ngược chiều cùng cỡ. Tại u = 6 cm, v = −15 cm và k = 2,5, ảnh ảo cùng phía vật, cùng chiều và lớn hơn. Ở giữa, khi u = f không có vị trí ảnh hữu hạn.')
plate('PH1007/10.2','Bessel có phải lúc nào cũng cho hai vị trí?','Bessel displacement method','Nếu f = 12 cm và L = 48 cm, có hai vị trí rõ nét tách biệt để đo khoảng dịch ℓ không?',[
 ['Khoảng cách vật và màn L',36,96,48,2,' cm']
],L=>{
 let f=12,D=L*(L-4*f),l=Math.sqrt(Math.max(0,D)),a=(L-l)/2,b=(L+l)/2,x=t=>32+456*t/96;
 let s=arrow(32,155,32,60,0)+line(17,156,507,156,1)+line(x(L),36,x(L),170,3,false,5)+vt(32,40,'Vật',0,15)+vt(x(L),23,'Màn',3,15);
 if(D>=0)s+=line(x(a),59,x(a),151,1,false,5)+line(x(b),59,x(b),151,1,false,5)+(D>0?line(x(a),78,x(b),78,2,true)+vt(x(L/2),60,'ℓ',2,17):'');
 return [s+tx(260,199,'L = '+L+' cm · f = 12 cm',17,true)+vt(260,230,D<0?'Chưa có nghiệm thực':D===0?'Một vị trí trùng tại 24 cm':'u₁ ≈ '+vf(a)+' cm      u₂ ≈ '+vf(b)+' cm',1,16),
 D<0?'L nhỏ hơn 4f':D===0?'L = 4f · ℓ = 0':'ℓ = √[L(L − 4f)] ≈ '+vf(l)+' cm',
 'Từ u + v = L và uv = fL, suy ra u² − Lu + fL = 0. Biệt thức là '+D+' cm². '+(D>0?'Mỗi nghiệm cho một vị trí thấu kính. Hai vị trí đổi vai u và v.':'Cần L lớn hơn 4f để có hai nghiệm phân biệt trong mô hình kính mỏng.'),248]
},'Không. Với L = 48 cm = 4f, biệt thức bằng 0, chỉ có một vị trí u = v = 24 cm. Đổi sang L = 60 cm, khoảng dịch trở thành √720 ≈ 26,83 cm.')
plate('PH1007/10.3','Vật ảo ở bên phải kính phân kỳ','Virtual object for a diverging lens','Một chùm tới đang hội tụ về điểm cách kính phân kỳ 10 cm phía sau. Với f = −20 cm, chùm ló có thể tạo ảnh thật không?',[
 ['Khoảng tới điểm hội tụ cũ',['5 cm','10 cm','15 cm','20 cm','40 cm'],1]
],i=>{
 let u=[5,10,15,20,40][i],v=u===20?null:20*u/(20-u),x=179,z=116,h=28,s=4,t=v===null?60:v<0?50:v;
 let body=line(14,z,503,z,1)+line(x,12,x,223,1,false,5)+dot(x+s*u,z,u===5?2.6:6,2)+seq(2,j=>{let d=(j?-1:1)*h;
 return line(x-50,z+d*(1+50/(s*u)),x,z+d,0)+line(x,z+d,x+s*u,z,2,true)+line(x,z+d,x+s*t,z+(v===null?d:d*(1-t/v)),0,false,2.5)+(v<0?line(x,z+d,x+s*v,z,3,true):'')});
 if(v!==null)body+=dot(x+s*v,z,u===5?2.6:6,3);
 return [body+vt(83,252,'Kính sau',1,15)+vt(243,252,'Điểm cũ',2,15)+vt(423,252,v===null?'Song song':'Ảnh cuối',3,15),
 'u = −'+u+' cm · '+(v===null?'Không có ảnh hữu hạn':'v = '+vf(v,2)+' cm'),
 'Theo quy ước vật thật dương, điểm chùm tới đang hướng đến nằm sau kính nên u âm. Viết 1/v = −1/20 + 1/'+u+' (đơn vị cm⁻¹). '+(v===null?'Tổng bằng 0 nên chùm ló song song.':v>0?'Ảnh cuối là ảnh thật xa kính hơn điểm hội tụ cũ.':'Chùm ló phân kỳ, đường kéo dài về phía trước kính gặp nhau ở ảnh ảo.'),270]
},'Có. Với u = −10 cm, 1/v = −1/20 + 1/10 = 1/20 nên v = 20 cm. Tia tới vốn đang hội tụ. Kính phân kỳ làm giảm mức hội tụ, đẩy điểm gặp xa thêm. Vật thật của một kính phân kỳ đơn lẻ là tình huống khác.')


plate('PH1007/11.1','Bậc cao nhất có nằm trên màn?','Grating order and angular limit','Với chu kỳ cách tử d = 2.000 nm và λ = 500 nm, điều kiện |sin θ| ≤ 1 cho phép bậc 4. Có nhất thiết thấy bậc này trên màn phẳng hữu hạn đặt vuông góc trục?',[
 ['Chu kỳ d',1000,2500,2000,100,' nm'],['Bước sóng λ',400,700,500,10,' nm']
],(d,l)=>{
 let m=Math.floor(d/l),s=line(260,202,260,18,1,true)+line(220,204,300,204,1,false,5)+line(49,104,471,104,2,false,3),n=0;
 s+=seq(2*m+1,j=>{let z=j-m,r=z*l/d,c=Math.sqrt(1-r*r),hit=c>0&&Math.abs(98*r/c)<=211;if(hit)n++;let len=hit?Math.min(184/c,241/Math.abs(r),98/c+45):241/Math.abs(r);return line(260,202,260+len*r,202-len*c,hit?0:3,false,2)+(hit?dot(260+98*r/c,104,4,2):'')});
 return [s+tx(260,232,'Màn là đoạn ngang phía trên · mỗi chấm là một vệt',15),
 'Giới hạn đại số |m| ≤ '+m+' · '+n+' hướng gặp màn trong hình',
 'Khi chiếu vuông góc, sin θ = mλ/d. Màn cách cách tử 98 đơn vị và có nửa chiều dài 211 đơn vị. Tia chỉ gặp đoạn màn nếu |98 tan θ| ≤ 211 và cos θ > 0. Chưa xét cường độ và bậc khuyết.',247]
},'Không. Bậc 4 ứng với sin θ = 1, tức θ = 90°. Tia truyền song song mặt màn trong hình, không gặp đoạn màn. Những bậc nhỏ hơn cũng có thể vượt mép nếu màn hẹp.')
plate('PH1007/11.2','Nửa khoảng hai phía và góc chính xác','Diffraction geometry and angular approximation','Hai vệt đối xứng ở 18 và 78 cm trên thước. Màn cách cách tử 40 cm. Tính sin θ bằng 30/40 có đúng không?',[
 ['Tọa độ tâm',40,60,48,1,' cm'],['Độ lệch một phía',8,40,30,1,' cm']
],(a,x)=>{
 let z=Math.hypot(40,x),u=x/z,y=121,v=2.47*x,m=150+2.47*40;
 let s=line(150,y,m,y-v,0,false,3)+line(150,y,m,y+v,0,false,3)+line(150,y,m,y,1,true)+line(m,14,m,228,1,false,4)+dot(150,y,5,3);
 s+=[a+x,a,a-x].map((k,j)=>dot(m,y+(j-1)*v,5,j===1?1:3)+vt(j===1?297:267,y+(j-1)*v+5,k+' cm',j===1?1:3,15,'start')).join('');
 return [s+tagBox(364,56,143,123,['L = 40 cm','x = '+x+' cm','r ≈ '+vf(z)+' cm'],1,15)+tx(260,249,'Tọa độ tăng lên trên · cách tử tại chấm bên trái',15),
 'tan θ = '+vf(x/40,4)+' · sin θ ≈ '+vf(u,4),
 'Lấy nửa hiệu hai tọa độ để loại mốc chung. Cạnh huyền r = √(L² + x²) ≈ '+vf(z,3)+' cm. Phải chia x cho r khi thế vào phương trình cực đại. Dịch mốc tâm sẽ đổi tọa độ nhưng giữ góc.',265]
},'Không. 30/40 = 0,75 là tan θ. Cạnh huyền bằng 50 cm, nên sin θ = 30/50 = 0,6. Dùng tang thay sin làm λ suy ra cao hơn 25% trong ví dụ.')


plate('PH1007/12.1','Kéo hai xe và đổi ranh giới hệ','Free-body diagram and system boundary','Xe A khối lượng 1 kg kéo xe B khối lượng 2 kg bằng dây nhẹ, lực ngoài lên A là 6 N. Không có ma sát. Vì sao tính gia tốc chung lại không cộng thêm lực căng?',[
 ['Vật được xét',['Cả hai xe','Riêng A','Riêng B']],['Lực kéo',3,12,6,1,' N']
],(i,f)=>{
 let a=f/3,T=2*a;
 let s=line(18,168,499,168,1)+tagBox(47,95,144,57,'B · 2 kg',1)+tagBox(304,95,85,57,'A · 1 kg',0)+line(191,123,304,123,1)+[73,166,321,371].map(x=>ring(x,160,8,1)).join('')+rect([32,284,32][i],83,[375,122,178][i],97,2,'none',14);
 s+=ghost(arrow(349,61,349+10*f,61,0)+vt(409,42,'F = '+f+' N',0,15),i!==2,.23)+ghost(arrow(148,59,148+10*T,59,1)+vt(161,39,'T = '+vf(T)+' N',1,15),i===2,.24)+ghost(arrow(322,61,322-10*T,61,3)+vt(279,42,'T = '+vf(T)+' N',3,15),i===1,.24);
 return [s+vt(260,216,['F = (mₐ + mᵦ)a','F − T = mₐa','T = mᵦa'][i],i,18),
 'a = '+vf(a,3)+' m/s² · T = '+vf(T,3)+' N',
 'Hình chỉ vẽ lực ngang, dây không dãn và bỏ qua khối lượng. '+['Hai tác dụng của dây triệt tiêu trong tổng nội lực khi gộp hệ xe và dây. Chỉ còn F theo phương ngang.','Dây kéo A về bên trái. Hợp lực trên A là '+vf(f-T,3)+' N về phải.','Dây kéo B về bên phải. Đây là ngoại lực ngang duy nhất trên B trong mô hình.'][i],237]
},'Gia tốc bằng 6/(1 + 2) = 2 m/s². Từ xe B, T = 2 × 2 = 4 N. Trên A còn 6 − 4 = 2 N. Cộng hai phương trình làm mất T. Hai lực căng tác dụng trên hai xe khác nhau, không cân bằng nhau trên cùng một xe.')
plate('PH1007/12.2','Từ hai khoảng che sáng đến độ dốc','Photogate speed and acceleration','Xe chuyển động thẳng theo chiều dương với gia tốc không đổi. Tấm chắn 4 cm lần lượt che hai cổng trong 80 ms và 40 ms. Hai thời điểm giữa cách nhau 0,5 s. Tìm gia tốc.',[
 ['Thời gian che cổng 2',20,120,40,5,' ms'],['Khoảng cách hai thời điểm giữa',.2,1,.5,.1,' s']
],(t,d)=>{
 let v=40/t,a=(v-.5)/d,x=53+d*420,y=207-v*85;
 let s=line(53,207,481,207,1)+line(53,207,53,22,1)+line(53,164.5,x,y,0,false,3)+line(x,y,x,164.5,3,true)+line(53,164.5,x,164.5,1,true)+dot(53,164.5,6,0)+dot(x,y,6,3)+seq(6,j=>tx(53+84*j,228,vf(j/5),14,true))+seq(5,j=>tx(43,212-42.5*j,vf(j*.5),14,true,'end'))+tx(260,252,'Ngang · t (s)     Dọc · v (m/s)',15);
 return [s,'v₁ = 0,5 m/s · v₂ ≈ '+vf(v,3)+' m/s · a ≈ '+vf(a,3)+' m/s²',
 'Đổi 4 cm thành 0,04 m và '+t+' ms thành '+vf(t/1000,3)+' s. Chia chiều dài cho thời gian che của từng cổng. Lấy hiệu hai vận tốc chia '+vf(d)+' s. Nếu gia tốc không đổi thì vận tốc trung bình mỗi lần che sáng đúng bằng vận tốc tại thời điểm giữa lần đó. Khi gia tốc biến thiên, việc gán về giữa chỉ là gần đúng.',269]
},'Tốc độ tại hai cổng lần lượt 0,04/0,08 = 0,5 m/s và 0,04/0,04 = 1 m/s. Lấy (1 − 0,5)/0,5 = 1 m/s² theo cùng chiều dương. Khoảng 0,5 s khác hai thời gian che sáng.')
plate('PH1007/13.1','Cộng hưởng nhìn từ hai vectơ ngược chiều','Series RLC resonance','Ở tần số cộng hưởng, Xᴸ và Xᶜ có nhất thiết bằng 0 hay chỉ có hiệu của chúng bằng 0?',[
 ['Tần số f theo f₀',.5,2,1,.05,'']
],q=>{
 let l=50*q,c=50/q,x=l-c,z=Math.hypot(30,x);
 let s=line(21,116,281,116,1)+line(93,16,93,218,1)+arrow(93,116,93,116-l,0)+arrow(126,116,126,116+c,3)+vt(55,62,'Xᴸ',0)+vt(162,186,'Xᶜ',3)+arrow(219,116,249,116,1)+(Math.abs(x)>1e-8?arrow(249,116,249,116-x,2):dot(249,116,5,2))+line(219,116,249,116-x,1,false,3)+tagBox(295,23,209,79,['Xᴸ = '+vf(l)+' Ω','Xᶜ = '+vf(c)+' Ω'],0)+tagBox(295,117,209,78,['R = 30 Ω','|Z| ≈ '+vf(z)+' Ω'],1);
 return [s+tx(260,245,'Trái · phản kháng    Giữa · R và Xᴸ − Xᶜ',15),
 q===1?'Cộng hưởng · |Z| nhỏ nhất':q<1?'Miền thiên dung':'Miền thiên cảm',
 'Đặt Xᴸ = Xᶜ = 50 Ω tại f₀. Khi đổi f, hai độ lớn lần lượt nhân và chia cho f/f₀. Phần phản kháng có dấu Xᴸ − Xᶜ ≈ '+vf(x)+' Ω. Dùng |Z| = √(R² + (Xᴸ − Xᶜ)²).',262]
},'Hai đại lượng vẫn khác 0, cùng bằng 50 Ω trong ví dụ. Chúng có dấu ngược nhau trong tổng trở nên triệt tiêu. Mạch nối tiếp còn R = 30 Ω và dòng hiệu dụng cực đại nếu nguồn hiệu dụng giữ cố định.')
plate('PH1007/13.2','Đỉnh dòng và băng thông nửa công suất','Half-power bandwidth and quality factor','Nếu tần số cộng hưởng là 1.000 Hz và Q = 5, khoảng cách giữa hai tần số nửa công suất là bao nhiêu? Mức dòng có bằng một nửa đỉnh không?',[
 ['Hệ số Q',2,12,5,1,''],['Trục đứng',['Dòng / đỉnh','Công suất / đỉnh']]
],(q,i)=>{
 let g=1/(2*q),a=Math.hypot(1,g)-g,b=a+2*g,x=f=>43+(f-.4)*369,y=v=>200-v*163,u=f=>1/Math.sqrt(1+q*q*(f-1/f)**2),v=i? .5 : Math.SQRT1_2;
 let s=line(43,200,487,200,1)+line(43,200,43,24,1)+sampled(200,t=>{let f=.4+1.2*t;return [x(f),y(u(f)**(i+1))]},1,3)+line(43,y(v),487,y(v),2,true)+[a,b].map(f=>dot(x(f),y(v),6,3)+line(x(f),y(v),x(f),200,3,true)).join('')+vt(45,20,(i?'P/P₀ = ':'I/I₀ ≈ ')+vf(v,3),2,15,'start')+seq(5,j=>tx(x(.4+.3*j),220,400+300*j,14,true))+tx(260,245,'Tần số (Hz) · điện trở nối tiếp không đổi',15);
 return [s,'f₁ ≈ '+vf(1000*a,1)+' Hz · f₂ ≈ '+vf(1000*b,1)+' Hz',
 'Băng thông f₂ − f₁ = f₀/Q ≈ '+vf(1000/q,2)+' Hz. '+(i?'Tại nửa công suất, giá trị chuẩn hóa P/P₀ = 0,5.':'Vì P = I²R nên I/I₀ bằng 1/√2, xấp xỉ 0,707.')+' Đổi trục đứng vẫn giữ nguyên hai tần số.',262]
},'Δf = 1.000/5 = 200 Hz. Mỗi điểm ứng với 70,71% dòng đỉnh, tức 50% công suất. Hai tần số có trung bình nhân bằng f₀ trong mạch RLC lý tưởng, không đối xứng hoàn toàn trên trục tần số tuyến tính.')


plate('PH1007/14.1','Độ cong khác độ lớn vận tốc','Magnetic deflection of an electron','Trong vùng chỉ có từ trường đều và v vuông góc B, nếu B tăng gấp đôi còn vận tốc ban đầu giữ nguyên, bán kính và động năng thay đổi thế nào?',[
 ['Độ lớn B theo mốc',1,3,2,.25,' lần'],['Vị trí trên đường tròn',0,360,45,15,'°']
],(k,w)=>{
 let R=84/k,t=w*Math.PI/180,c=Math.cos(t),s=Math.sin(t),x=140+R*c,y=128-R*s;
 let b=ring(140,128,R,1,'none')+dot(140,128,4,1)+line(140,128,x,y,1,true)+arrow(x,y,x-53*s,y-53*c,0)+arrow(x,y,x-Math.min(33,R-2)*c,y+Math.min(33,R-2)*s,3)+dot(x,y,7,1)+tagBox(272,21,231,66,['v · tiếp tuyến','Độ lớn giữ nguyên'],0)+tagBox(272,99,231,66,['F từ · hướng tâm','Vuông góc với v'],3)+vt(384,201,'r / r₀ ≈ '+vf(1/k,3),1,17);
 return [b+tx(260,256,'Electron · B hướng ra khỏi mặt phẳng hình',15),
 'Bán kính còn '+pc(1/k)+' · Động năng không đổi',
 'Xét các quỹ đạo riêng ứng với từ trường đều khác nhau, không phải từ trường biến thiên trong một lần bay. Lực từ vuông góc vận tốc nên công bằng 0. r = mv/(|e|B). Mũi tên chỉ hướng, độ dài không biểu diễn độ lớn lực.',271]
},'r giảm một nửa. Động năng trong vùng chỉ có từ trường tĩnh vẫn giữ nguyên. Số hạng eU trong công thức điện tích riêng đến từ công của điện trường ở giai đoạn gia tốc trước đó.')
plate('PH1007/14.2','Ngưỡng đọc theo quy ước nào?','Cutoff current and interpolation','Một đoạn đặc tuyến đi từ J = 8 mA ở I = 1,0 A xuống J = 2 mA ở I = 1,3 A. Nếu tiêu chí quy định J* = 5 mA, I* nằm ở đâu?',[
 ['Ngưỡng J* trong bài',2,8,5,.5,' mA']
],j=>{
 let a=1+(8-j)*.05,x=i=>50+(i-.7)*452,y=k=>204-18*k;
 let s=line(50,204,475,204,1)+line(50,204,50,12,1)+vplot([[.7,9],[.9,8.9],[1,8],[1.3,2],[1.45,.8],[1.6,.6]].map(([p,q])=>[x(p),y(q)]),1,3)+seq(4,n=>tx(x(.7+.3*n),225,vf(.7+.3*n),14,true))+seq(6,n=>tx(34,y(2*n)+5,2*n,14,true,'end'))+line(50,y(j),x(a),y(j),3,true)+line(x(a),y(j),x(a),204,3,true)+dot(x(a),y(j),6,3)+tx(260,252,'Ngang · I cuộn (A)     Dọc · J anốt (mA)',15);
 return [s,'Theo ngưỡng trong bài I* ≈ '+vf(a,3)+' A',
 'Nội suy giữa (1,0 A, 8 mA) và (1,3 A, 2 mA). I* = 1,0 + 0,3 × (8 − '+vf(j)+')/6. Ngưỡng được quy định cho ví dụ này. Khi đề yêu cầu giao tiếp tuyến hay tiêu chí khác, trị số có thể khác.',269]
},'I* = 1,0 + 0,3 × 3/6 = 1,15 A. Đọc giao điểm trên trục ngang. J* tính bằng mA là tiêu chí, không phải dòng cuộn dây để thế vào hệ số chuyển từ trường.')
plate('PH1007/15.1','Phát ra vẫn có thể bằng nhận vào','Net thermal radiation','Vật ở 300 K trong môi trường 300 K. Công suất bức xạ ròng bằng 0 có đồng nghĩa vật ngừng phát bức xạ không?',[
 ['Nhiệt độ vật',200,450,300,10,' K'],['Hệ số phát xạ',.1,1,.8,.1,'']
],(T,e)=>{
 let w=5.67e-8*.01*e,a=w*T**4,b=w*300**4;
 let s=ring(94,113,64,3)+vt(94,119,T+' K',3,19)+rect(375,34,134,154,1)+vt(442,101,'Nền',1,16)+vt(442,130,'300 K',1,18)+arrow(168,76,362,76,3)+arrow(362,148,168,148,1)+vt(266,60,vf(a,3)+' W',3,16)+vt(266,177,vf(b,3)+' W',1,16)+tx(260,227,'Diện tích 0,01 m² · môi trường lớn bao quanh',15);
 return [s,'P ròng ra ngoài ≈ '+vf(Number((a-b).toFixed(9)),3)+' W',
 'Với vật xám, môi trường đẳng nhiệt lớn và hệ số nhìn bằng 1, dùng εσA(T⁴ − T₀⁴). Lấy σ ≈ 5,67 × 10⁻⁸ W/(m²·K⁴). '+(T>300?'Vật mất năng lượng ròng do bức xạ.':T===300?'Hai chiều bù nhau.':'Dấu âm báo vật nhận thêm năng lượng ròng.')+' Các mũi tên chỉ chiều.',244]
},'Không. Với ε = 0,8 và A = 0,01 m², mỗi chiều xấp xỉ 3,674 W. Công suất ròng là hiệu hai chiều nên bằng 0. Khi dùng lũy thừa bậc bốn phải đổi nhiệt độ sang kelvin.')
plate('PH1007/15.2','Độ dốc logarit có luôn bằng bốn?','Log–log slope and net power','Một vật có nhiệt độ tăng từ 400 K lên 800 K trong nền 300 K. Nếu vẽ log công suất ròng theo log T, có chắc độ dốc bằng 4?',[
 ['Công suất',['Phát toàn phần','Ròng so với nền'],1],['T₂',500,1000,800,50,' K']
],(i,T)=>{
 let p=t=>(t/400)**4-(i?(3/4)**4:0),a=Math.log(T/400),b=Math.log(p(T)/p(400)),x=t=>53+455*t,y=t=>210-40*t;
 let s=line(53,210,480,210,1)+line(53,210,53,21,1)+sampled(90,t=>{let q=400+600*t;return [x(Math.log(q/400)),y(Math.log(p(q)/p(400)))]},1,3)+line(53,210,x(a),y(b),3,true,3)+dot(x(a),y(b),6,3)+dot(53,210,6,3)+vt(72,31,'ln(P / P₁)',1,15,'start')+vt(470,233,'ln(T / T₁)',1,15,'end');
 return [s,'Độ dốc hai điểm ≈ '+vf(b/a,4),
 'Độ dốc = ln('+vf(p(T)/p(400),4)+') / ln('+vf(T/400,3)+'). '+(i?'Trừ nền làm P không còn tỷ lệ trực tiếp với T⁴. Trong mô hình ròng, vẽ P theo T⁴ − T₀⁴ sẽ thu được đường thẳng.':'Khi P = hằng số × T⁴, lấy log đưa số mũ thành hệ số góc. Các hệ số vật lý được giữ cố định.'),250]
},'Không. Với công suất phát toàn phần, tăng T gấp đôi làm P gấp 16. Với công suất ròng, tỷ số là (800⁴ − 300⁴)/(400⁴ − 300⁴) = 401.500/17.500 ≈ 22,94. Độ dốc hai điểm xấp xỉ 4,52. Cần xem thêm tổn hao ngoài bức xạ khi đọc số đo thật.')


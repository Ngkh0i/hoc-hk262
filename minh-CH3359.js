plate('CH3359/11.3','Ít lỗ hơn, phần rỗng lớn hơn?','Pore area fraction','Hai mặt cắt đều rộng 25 mm và cao 20 mm. Nếu A có 60 lỗ, mỗi lỗ 2 mm² và B chỉ có 40 lỗ, mỗi lỗ 4 mm², bên nào có tỷ phần rỗng lớn hơn?',[
 ['Số lỗ trong B',20,60,40,10,' lỗ'],['Diện tích mỗi lỗ B',1,4,4,.25,' mm²']
],(n,s)=>{
 const slice=(x,count,a,v)=>{
   let r=Math.sqrt(a/Math.PI)*8,rows=count/10;
   return rect(x,37,200,160,2,washes[2],12)+seq(count,i=>{
    let y=Math.floor(i/10),j=i%10;
    return ring(x+10+20*j,37+(y+.5)*160/rows+Math.sin(i*1.39)*1.8,r,v,'var(--leaf)',1)
   })+vt(x+100,224,count+' × '+vf(a)+' = '+vf(count*a)+' mm²',v,16)
 };
 return [vt(126,22,'Ảnh A · 24%',1,18)+vt(394,22,'Ảnh B · '+pc(n*s/500),0,18)+slice(26,60,2,1)+slice(294,n,s,0),
 'A có 120 mm² lỗ · B có '+vf(n*s)+' mm² lỗ',
 'Mỗi vùng xét rộng 500 mm². Tỷ phần của B là '+n+' × '+vf(s)+' / 500 = '+pc(n*s/500)+', '+(n*s>120?'cao hơn':n*s===120?'bằng':'thấp hơn')+' A. Hình quy ước lỗ tròn rời nhau có cùng diện tích trong một vùng. Viền nét chỉ để nhận biết.',239]
},'Ban đầu A có 24% diện tích rỗng, B có 32%. Với 40 lỗ ở B, đổi diện tích một lỗ thành 3 mm² để hai tỷ phần bằng nhau. Hai ảnh vẫn khác số lỗ và kích thước lỗ. Chưa thể từ một lát xác định toàn bộ cấu trúc ba chiều.')

plate('CH3359/1.1','Một từ nhìn từ hai ngành','Biochemical and industrial fermentation','Một tài liệu viết “lên men hiếu khí” còn một tài liệu định nghĩa lên men theo con đường tái sinh chất mang electron. Đâu là điểm cần làm rõ trước khi gọi hai tài liệu mâu thuẫn?',[
 ['Góc đọc',['Công nghiệp','Sinh hóa','Phần giao']]
],i=>{
 let s=ghost(ring(175,109,99,0,'none',3)+vt(132,94,'Quá trình',0,16)+vt(132,117,'sản xuất',0,16),i!==1,.48)+ghost(ring(345,109,99,1,'none',3)+vt(385,94,'Cách tế bào',1,16)+vt(385,117,'chuyển hóa',1,16),i!==0,.48)+dot(260,111,i===2?10:6,3)+vt(260,237,'Chấm cam · ví dụ thỏa cả hai cách dùng',3,15);
 return [s,['Tên một hoạt động sản xuất','Tên một cơ chế chuyển hóa','Hai cách gọi có thể cùng phù hợp'][i],
 ['Theo nghĩa rộng trong công nghiệp, tên lên men có thể bao gồm quá trình sinh học sử dụng hô hấp hiếu khí.','Nghĩa sinh hóa phân biệt cách cân bằng electron của lên men với hô hấp dùng chuỗi vận chuyển electron. Hô hấp kỵ khí cũng tồn tại, nên thiếu oxy chưa đủ để phân loại.','Lên men rượu trong bối cảnh sản xuất thực phẩm là ví dụ có thể được thảo luận ở cả mức chuyển hóa và mức công nghiệp. Hai vòng chỉ phạm vi từ ngữ, không biểu diễn tỷ lệ.'][i],252]
},'Cần xác định từ “lên men” đang gọi tên một quá trình công nghiệp hay một cơ chế sinh hóa. Tính từ hiếu khí có thể xuất hiện với nghĩa công nghiệp rộng. Khi đọc nghĩa sinh hóa, hãy xem vai trò chất nhận electron.')
plate('CH3359/1.2','Sáu nguyên tử carbon được đếm ở đâu?','Carbon accounting and redox balance','Trong mô hình một glucose cho hai phân tử hai carbon và hai CO₂, nếu chỉ cộng carbon trong sản phẩm hai carbon thì còn thiếu bao nhiêu?',[
 ['Mô hình lý tưởng',['Lactic đồng hình','Rượu'],1],['Cách đếm',['Chỉ sản phẩm hữu cơ','Cả CO₂'],0]
],(i,j)=>{
 let group=(x,y,n,k,lab)=>rect(x-49,y-29,98,58,k)+seq(n,t=>ring(x+24*(t-(n-1)/2),y-6,9,k))+vt(x,y+19,lab,k,13);
 let s=tx(260,22,'Một glucose · 6 carbon',17,true)+seq(6,t=>ring(180+32*t,49,12,1))+arrow(260,70,260,98,1);
 let a=i?2:3;
 s+=seq(2,t=>group((i?84:181)+t*(i?115:157),144,a,0,a+' C'))+(i?ghost(group(324,144,1,3,'CO₂')+group(439,144,1,3,'CO₂'),j,.22):'');
 return [s+tx(260,209,'Mỗi vòng là một nguyên tử carbon.',15),
 'Đang tính '+(2*a+(i&&j?2:0))+' trong 6 carbon',
 (i?'Mô hình rượu có 2 × 2 carbon trong ethanol và 2 × 1 carbon trong CO₂.':'Mô hình lactic đồng hình lý tưởng giữ cả 2 × 3 carbon trong hai phân tử lactate.')+' Cân bằng carbon không thay thế cân bằng electron. Tái sinh NAD⁺ gắn với khả năng duy trì đường phân.',227]
},'Còn hai carbon ở hai CO₂. Bật “Cả CO₂” để khép đủ sáu. Đây là phép kiểm số nguyên tử của phương trình lý tưởng, chưa phải cân bằng vật chất của một lô sản phẩm thực.')
plate('CH3359/1.3','Tên sản phẩm chỉ thứ được tính','Biomass, metabolites and biotransformation','Hai bài cùng bàn về một hệ vi sinh. Bài A báo khối lượng tế bào, bài B báo lượng một hợp chất. Có được gộp cả hai dưới tên “khối lượng sinh khối” không?',[
 ['Đối tượng báo cáo',['Tế bào','Chất chuyển hóa','Sự chuyển đổi']]
],i=>{
 let s=ghost(seq(6,j=>ring(44+j%3*51,62+Math.floor(j/3)*62,23,0)+ring(39+j%3*51,58+Math.floor(j/3)*62,9,0)),i===0,.36)+ghost(seq(6,j=>ring(221+31*(j%3),77+Math.floor(j/3)*39,8,1)),i===1,.36)+ghost(tagBox(347,68,56,55,'X',2,20)+arrow(407,96,441,96,2)+tagBox(445,68,58,55,'Y',3,20),i===2,.36);
 return [s+vt(94,188,'Sinh khối',0)+vt(250,188,'Hợp chất',1)+vt(423,188,'Chuyển hóa',2),['Đếm phần vật chất tế bào','Đếm một chất cụ thể','Theo mối quan hệ X và Y'][i],
 ['Sinh khối là vật chất tế bào theo cơ sở đã quy định. Khối lượng khô và ướt cần ghi rõ.','Một chất chuyển hóa có thể là sản phẩm đích. Sơ cấp và thứ cấp là cách phân loại vai trò sinh học, không thể gán chỉ từ đơn vị gam.','Chuyển hóa sinh học nhấn mối quan hệ từ chất ban đầu đến chất được biến đổi. Tên X và Y là ký hiệu giả định.'][i],210]
},'Không. Cùng đơn vị khối lượng vẫn có thể đo hai đại lượng khác đối tượng. Nếu chất được tính nằm trong tế bào, cộng thẳng còn có nguy cơ đếm hai lần một phần vật chất.')


plate('CH3359/2.1','Nhìn phạm vi trước khi gọi tên chế độ','Batch, fed-batch and continuous modes','Một bản ghi có hai dòng vật chất liên tục qua biên. Có thể từ đó kết luận mọi nồng độ đều không đổi theo thời gian?',[
 ['Chú giải dòng chính',['Mẻ','Mẻ có bổ sung','Liên tục'],2],['Đại lượng quan sát',['Không đổi','Có biến thiên'],1]
],(i,j)=>{
 let s=rect(179,34,162,97,1,'none',19)+vt(260,78,'Hệ đang xét',1,17)+tx(260,105,'Khoảng giữa kỳ',15,true);
 s+=ghost(arrow(34,86,170,86,0)+vt(100,64,'Vào',0),i>0,.16)+ghost(arrow(349,86,487,86,3)+vt(420,64,'Ra',3),i===2,.16);
 s+=line(68,220,461,220,1)+line(68,220,68,152,1)+sampled(50,t=>[69+391*t,182+(j?17*Math.cos(t*5):0)],0,3)+tx(264,243,'Đại lượng đo theo thời gian',15);
 return [s,['Mẻ','Mẻ có bổ sung','Liên tục'][i]+' · '+(j?'chỉ số thay đổi':'chỉ số đang ổn định'),
 'Mũi tên đậm chỉ trao đổi dòng vật chất chính trong mô hình giản lược, không tính khí và các dòng phụ. Chế độ liên quan kiểu trao đổi. '+(j?'Đường thay đổi cho biết chỉ số này chưa ổn định.':'Đường ngang của một chỉ số chưa xác nhận mọi đại lượng đều ổn định.'),259]
},'Chưa. Liên tục mô tả sự trao đổi vật chất theo thời gian. Trạng thái ổn định đòi hỏi những biến trạng thái có liên quan không đổi trong khoảng xét. Hai cách phân loại trả lời hai câu hỏi riêng.')
plate('CH3359/2.2','Đoạn nằm ngang có hai cách đọc?','Population growth phases','Một đường biểu diễn số cá thể còn sống có hai đoạn gần ngang, một ở đầu và một sau khi đã tăng. Tại sao không gán cả hai cùng tên pha?',[
 ['Đoạn được tô',['Thích nghi','Tăng','Cân bằng','Suy giảm'],2]
],i=>{
 let pts=[[[40,173],[119,170]],[[119,170],[248,53]],[[248,53],[384,53]],[[384,53],[480,144]]];
 let s=line(36,195,487,195,1)+line(36,195,36,36,1)+tx(38,23,'Log số cá thể sống · đơn vị quy ước',15,true,'start')+seq(4,j=>ghost(vplot(pts[j],j,6)+vt((pts[j][0][0]+pts[j][1][0])/2,220,['I','II','III','IV'][j],j,17),i===j,.46));
 return [s,['I · Thích nghi','II · Đoạn tăng trên trục log','III · Cân bằng','IV · Suy giảm'][i],
 ['Đoạn đầu có ít biến đổi ròng về số cá thể sống trong mô hình. Không thể kết luận mọi hoạt động đều dừng.','Một đoạn thẳng đi lên trên trục log tương ứng tăng theo hàm mũ trong mô hình lý tưởng. Trục thường sẽ cho hình khác.','Sau giai đoạn tăng, tổng sống gần như giữ nguyên. Số tăng và số giảm có thể bù nhau.','Chỉ số còn sống giảm trong khoảng này. Tổng vật chất tế bào không nhất thiết giảm theo cùng đường.'][i]+' Trục ngang là thời gian.',237]
},'Cần đọc thứ tự và bối cảnh. Đoạn đầu được mô hình gắn với thích nghi. Đoạn ngang sau tăng được gọi là pha cân bằng. Độ dốc gần 0 chỉ nói biến thiên ròng nhỏ, không tự xác định cơ chế.')
plate('CH3359/2.3','Cùng khối lượng, khác mẫu số','Concentration, total amount and productivity','Hai báo cáo cùng ghi 120 kg thành phẩm. Báo cáo A ghi 6 m³ trong 8 giờ, B ghi 12 m³ trong 12 giờ. Báo cáo nào có nồng độ cao hơn? Báo cáo nào có lượng thành phẩm bình quân mỗi giờ lớn hơn?',[
 ['Thể tích thành phẩm',2,12,6,1,' m³'],['Thời lượng báo cáo',4,24,8,2,' giờ']
],(v,t)=>{
 let s=tagBox(153,10,214,57,['Tổng lượng','120 kg'],1)+arrow(212,72,125,110,0)+arrow(307,72,394,110,2)+tagBox(8,116,245,81,['Chia '+v+' m³',vf(120/v)+' kg/m³'],0,18)+tagBox(268,116,244,81,['Chia '+t+' giờ',vf(120/t)+' kg/giờ'],2,18);
 return [s+tx(260,230,'Mũi tên đổi cách biểu diễn cùng một khối lượng.',15),
 'Nồng độ '+vf(120/v)+' kg/m³ · Bình quân '+vf(120/t)+' kg/giờ',
 'Thay thể tích chỉ thay tỷ số bên trái. Thay thời lượng chỉ thay tỷ số bên phải. Bình quân trên giờ của toàn báo cáo chưa phải tốc độ tức thời hay năng suất trên một đơn vị thể tích.',248]
},'A lớn hơn B theo cả hai cách so. Nồng độ lần lượt là 120/6 = 20 và 120/12 = 10 kg/m³. Lượng bình quân mỗi giờ lần lượt là 120/8 = 15 và 120/12 = 10 kg/giờ. Hai trị số 10 ở B ứng với hai đơn vị khác nhau.')


plate('CH3359/3.1','Mô tả hình thái đến đâu thì dừng?','Morphology and taxonomic resolution','Một hình cho thấy tế bào bầu dục có cấu trúc giống chồi. Ghi tên một chủng cụ thể trong chú thích có quá mức bằng chứng không?',[
 ['Biểu tượng',['Vi khuẩn','Nấm men','Nấm sợi'],1]
],i=>{
 let s=[seq(3,j=>rect(67+138*j,57+23*(j%2),106,43,1,washes[1],22)+ink('M'+(86+j*138)+' '+(79+23*(j%2))+' q18 -24 33 0 t33 0',1,2)),seq(3,j=>ring(107+151*j,100,42,0)+ring(141+151*j,65,20,0)+ring(101+151*j,102,13,0)),ink('M49 147Q153 53 259 109 T466 44M179 89L147 31M245 100L284 33L327 18M282 39L255 19M356 117L398 163M106 108L66 41',2,9)][i];
 return [s+vt(260,199,['Dạng que minh họa','Tế bào có chồi minh họa','Hệ sợi phân nhánh minh họa'][i],i)+tx(260,228,'Không cùng tỷ lệ · chưa định danh đến chủng',15),
 ['Một hình thái vi khuẩn','Nấm men là một dạng sinh trưởng của nấm','Dạng sợi của nấm'][i],
 ['Vi khuẩn có nhiều hình thái. Dạng que là một ví dụ, không bao quát mọi loài.','Dấu giống chồi gợi một dạng hình thái nấm men. Từ “nấm men” không phải tên một loài duy nhất.','Các sợi có thể tạo mạng hệ sợi. Phân nhánh là mô tả hình học. Cần thêm hồ sơ để đi tới định danh.'][i],246]
},'Có. Hình minh họa chỉ gợi nhóm hình thái. Một chủng là dòng cụ thể trong phạm vi loài, cần thông tin định danh và truy xuất phù hợp. Không suy tên chủng từ đường viền.')
plate('CH3359/3.2','Bốn mệnh đề độc lập trong hồ sơ','Identity, purity, viability and stability','Có tài liệu định danh và dữ liệu về khả năng sống tại một thời điểm. Dữ liệu ấy tự đủ để viết “thuần và ổn định” chưa?',[
 ['Thông tin được cung cấp',['Tên','Tên và sức sống','Thêm độ thuần','Thêm chuỗi thời gian'],1]
],i=>{
 let a=['Định danh','Khả năng sống','Độ thuần','Ổn định đặc tính'],b=['Đúng đối tượng?','Còn sống?','Có thành phần khác?','Duy trì qua thời gian?'];
 let s=seq(4,j=>{let y=11+55*j;return tagBox(10,y,166,46,a[j],j,15)+tx(189,y+29,b[j],15,true,'start')+vt(502,y+29,j<=i?'Có dữ liệu':'Chưa rõ',j<=i?0:3,15,'end')});
 return [s,(i+1)+'/4 nội dung có dữ liệu',
 'Có dữ liệu không đồng nghĩa kết luận đạt. '+['Một bản ghi tên không mô tả độ thuần hay sức sống.','Hai mệnh đề được hỗ trợ riêng. Chưa có đánh giá tạp thành phần hay sự duy trì qua thời gian.','Thêm bằng chứng về độ thuần vẫn chưa thay cho dữ liệu theo thời gian.','Đã có thông tin ở bốn cột. Đọc riêng thời điểm, định nghĩa và phạm vi của từng cột.'][i],238]
},'Chưa. Mệnh đề “thuần” hỏi về thành phần cùng hiện diện và giới hạn đánh giá. Mệnh đề “ổn định” cần xem cùng một đặc tính qua những mốc có thể so sánh. Một thời điểm không đủ trả lời.')
plate('CH3359/3.3','Đếm nguồn gốc trên một phả hệ hồ sơ','Provenance and independent observations','Ba tệp báo cáo dẫn về cùng mã gốc. Nếu câu hỏi là có bao nhiêu nguồn gốc độc lập, ta nên trả lời một hay ba?',[
 ['Quan hệ giữa các tệp',['Cùng mã gốc','Hai mã gốc','Ba mã gốc']]
],i=>{
 let s=seq(3,j=>{let x=94+166*j,k=Math.min(j,i),u=260+(k-i/2)*166;return line(u,65,x,115,k)+tagBox(x-68,115,136,54,['Tệp '+(j+1),'Mã '+(k+1)],k,15)});
 s+=seq(i+1,j=>tagBox(194+(j-i/2)*166,14,132,51,'Nguồn '+(j+1),j));
 return [s+tx(260,208,'Đường nối chỉ quan hệ truy xuất trong hồ sơ.',15),
 '3 tệp · '+(i+1)+' mã gốc khác nhau',
 'Câu hỏi về nguồn phải đếm mã gốc, không đếm tên tệp. Phân biệt hồ sơ ngân hàng gốc và các bản ghi ngân hàng làm việc có liên quan. Mã khác nhau cũng chưa chứng minh độc lập thống kê nếu còn yếu tố chung.',227]
},'Một mã nguồn gốc được đại diện. Ba tệp có thể cung cấp thêm thông tin về cùng nguồn. Chúng không tự tạo thêm ba nguồn độc lập. Khi viết cỡ mẫu cần nêu rõ đơn vị suy luận.')


plate('CH3359/4.1','Một chất có thể thuộc hai cột vai trò','Material roles in a composition table','Nếu một chất đồng thời chứa carbon và nitơ, việc cộng “khối lượng chất chứa carbon” với “khối lượng chất chứa nitơ” có thể sai ở đâu?',[
 ['Cột đang đọc',['Có C','Có N','Khoáng','Nước']]
],i=>{
 let a=['Phân tử P','Phân tử Q','Khoáng R','Nước'],m=[[1,1,0,0],[1,0,0,0],[0,0,1,0],[0,0,0,1]];
 let s=seq(4,j=>ghost(vt(193+j*88,29,['C','N','Khoáng','Nước'][j],j,16)+seq(4,k=>m[k][j]?dot(193+j*88,61+42*k,9,j):line(184+j*88,61+42*k,202+j*88,61+42*k,1,true,1)),j===i,.43))+seq(4,k=>tx(17,67+42*k,a[k],16,true,'start'));
 return [s+tx(260,231,'Chấm đặc · có thuộc tính theo hồ sơ giả định',15),
 ['P và Q đều có carbon','P còn chứa nitơ','R thuộc nhóm khoáng trong ví dụ','Nước là một phần khối lượng'][i],
 ['Carbon góp vào bộ khung nhiều phân tử hữu cơ. Có C và cung cấp năng lượng là hai thông tin cần tách riêng.','Nitơ hiện diện trong amino acid và nhiều base nitơ. Dòng P thuộc cả cột C lẫn cột N.','Khoáng có thể có vai trò cấu trúc, cân bằng ion hoặc liên quan chức năng enzyme. Đây là cột phân loại của bảng giả định.','Nước là dung môi và góp vào khối lượng trên cơ sở ướt. Giữ nguyên chất khô mà thay lượng nước sẽ đổi tỷ phần khối lượng.'][i]]
},'Phân tử P bị tính hai lần nếu cộng nguyên khối lượng các chất trong hai cột. Khối lượng của một chất khác với khối lượng từng nguyên tố trong nó. Bảng này chỉ đánh dấu sự hiện diện.')
plate('CH3359/4.2','Một tên nguyên liệu, nhiều phân bố thành phần','Batch variation and matrix','Hai lô đều nặng 100 kg và cùng tên nguyên liệu. Cần thêm dữ liệu nào để nói chúng có cùng tỷ lệ thành phần X?',[
 ['Tỷ phần X ở lô B',10,80,55,5,'%'],['Cách hiển thị',['Chỉ tổng','Tách thành phần'],1]
],(b,i)=>{
 let s=seq(2,j=>{let v=j?b:40,y=39+j*78;return tx(11,y+29,'Lô '+(j?'B':'A'),16,true,'start')+vstrip(76,y,423,47,i?[[v,0,v+' kg'],[100-v,1,(100-v)+' kg']]:[[100,2,'100 kg']])});
 return [s+tx(260,207,i?'Xanh lục · X      Xanh lam · phần còn lại':'Chỉ nhìn tổng khối lượng hai lô',16,true),
 i?'Khối lượng X chênh '+Math.abs(b-40)+' kg':'Hai tổng bằng nhau',
 i?'Cùng một tên nguyên liệu phức không ấn định tỷ lệ X. Ngay cả khi X bằng nhau, thành phần nền khác vẫn có thể ảnh hưởng phép đo và cách diễn giải.':'Tổng 100 kg của mỗi lô cố định trong mọi lựa chọn. Đổi sang thành phần để thấy thông tin nào bị phép cộng che đi.',229]
},'Cần số liệu thành phần X theo cùng cơ sở và phương pháp có thể so sánh. Ví dụ 40 và 55 kg trên 100 kg có nghĩa chênh 15 điểm phần trăm. Khối lượng tổng bằng nhau chưa đủ.')
plate('CH3359/4.3','Độ ẩm có thể vượt 100% không?','Wet basis and dry basis','Một lô 100 kg có 60 kg nước, được báo giá 800.000 đồng cả lô. Tính độ ẩm trên cơ sở khô và giá một kg chất khô.',[
 ['Nước trong 100 kg',5,95,60,5,' kg'],['Giá trọn lô',200,1600,800,50,' nghìn đồng']
],(w,p)=>{
 let m=100-w,d=w/m;
 return [vstrip(15,23,490,53,[[w,1,'Nước'],[m,2,'Chất khô']])+vt(16,107,w+' kg nước',1,16,'start')+vt(501,107,m+' kg khô',2,16,'end')+tagBox(12,131,240,77,['Trên cơ sở ướt',w+' / 100 = '+w+'%'],1,16)+tagBox(268,131,240,77,['Trên cơ sở khô',w+' / '+m+' ≈ '+pc(d)],2,16)+tagBox(12,219,496,45,vf(p*1000)+' đồng ÷ '+m+' kg ≈ '+vf(p*1000/m,0)+' đồng/kg khô',0,16),
 'Một kg khô có giá '+vf(p*1000/m,0)+' đồng',
 'Cùng tử số là khối lượng nước. Cơ sở ướt chia cho toàn lô, cơ sở khô chia cho '+m+' kg chất khô. Giá quy đổi bằng '+vf(p*1000)+' ÷ '+m+' đồng/kg khô. Giả định toàn bộ chi phí được quy cho chất khô.',276]
},'Có 40 kg chất khô. Độ ẩm cơ sở khô là 60/40 = 150%, vì khối lượng nước lớn hơn mẫu số. Trên cơ sở ướt là 60%. Mỗi kg khô có giá 800.000/40 = 20.000 đồng.')


plate('CH3359/5.1','Hai chiều của cùng một ranh giới','System boundary, asepsis and containment','Báo cáo chỉ nói “bảo vệ hệ”. Cần hỏi thêm gì để biết mục tiêu là bảo vệ phần bên trong hay môi trường bên ngoài?',[
 ['Tập trung vào',['Phía trong','Phía ngoài','Dung tích']]
],i=>{
 let s=rect(138,26,244,150,1,'none',35)+rect(157,85,206,76,0,washes[0],15)+vt(259,127,'Bên trong',0)+vt(260,57,'Ranh giới',1,16);
 if(i===0)s+=arrow(24,80,119,80,3)+line(122,58,122,102,3,false,5);
 if(i===1)s+=arrow(259,72,377,72,3)+line(399,52,399,92,3,false,5)+vt(451,131,'Ngoài',3,15);
 if(i===2)s+=line(400,27,400,175,1)+line(428,85,428,161,0)+vt(451,49,'V₁',1)+vt(468,130,'V₂',0);
 return [s+tx(260,213,['Bảo vệ phần trong trước nguồn từ ngoài','Bảo vệ phần ngoài trước nguy cơ từ trong','V₁ danh định · V₂ làm việc · ký hiệu minh họa'][i],16,true),
 ['Asepsis · hướng vào','Containment · hướng ra','Hai phạm vi thể tích'][i],
 ['Hướng mũi tên biểu diễn chiều nguy cơ đang xét. Mục tiêu ở đây là tránh đưa yếu tố ngoại lai vào phần được bảo vệ.','Ngăn phát tán đặt trọng tâm ở con người và môi trường ngoài ranh giới. Một hồ sơ có thể phải đề cập cả hai chiều.','Dung tích danh định là thông tin mô tả thiết bị. Thể tích làm việc là lượng trong phạm vi đang xét. Hình không quy định tỷ lệ hai giá trị.'][i],234]
},'Hỏi đối tượng nào cần bảo vệ và nguy cơ được xét theo chiều nào qua biên. Một câu về vô khuẩn phía trong không tự xác nhận mức ngăn phát tán ra ngoài.')
plate('CH3359/5.2','Các hình thiết bị được đặt tên theo cùng một trục?','Fermenter categories','Một hình được gọi là hệ quang sinh học và đồng thời mô tả cách trộn. Hai nhãn đó có nhất thiết loại trừ nhau?',[
 ['Đọc biểu tượng',['Thùng khuấy','Cột bọt','Nâng khí','Quang sinh học']]
],i=>{
 let s=seq(4,j=>{let x=68+j*128,v=rect(x-40,40,80,106,j,'none',18);
 v+=[line(x,27,x,124,j,false,4)+line(x-25,111,x+25,111,j,false,8),seq(6,k=>ring(x+17*Math.sin(4*k),58+k*14,k%3+4,j)),ink('M'+(x-16)+' 116q-27 -82 19 -60q34 20 8 61Z',j,3,'none',true),seq(5,k=>line(x-30+15*k,16,x-38+15*k,57,2,false,3))+dot(x,24,9,2)][j];
 return ghost(v+vt(x,180,['Khuấy','Cột bọt','Nâng khí','Ánh sáng'][j],j,15),i===j,.35)});
 return [s+tx(260,216,'Biểu tượng phân loại · không phải bản vẽ thiết kế',15),
 ['Khuấy cơ học','Khí phân tán','Tuần hoàn gắn với khí','Vai trò ánh sáng'][i],
 ['Tên nhóm nhấn đặc trưng trộn bằng cơ cấu khuấy. Chưa có dữ liệu về dòng vật chất theo thời gian.','Cột bọt được gọi theo hình thức tiếp xúc với pha khí phân tán. Vòng tròn chỉ là ký hiệu nhận biết.','Airlift nhấn sự tuần hoàn có liên quan chênh lệch do phân bố khí. Nét đứt là ký hiệu khái niệm.','Quang sinh học là cách gọi nhấn ánh sáng và quá trình sinh học. Nó trả lời một tiêu chí khác với cách gọi theo cơ chế trộn.'][i],231]
},'Không nhất thiết. Cách gọi theo ánh sáng, cơ chế trộn và chế độ trao đổi vật chất là các trục phân loại khác nhau. Chỉ nên loại trừ hai nhãn khi chúng thực sự mâu thuẫn trên cùng một tiêu chí.')
plate('CH3359/5.3','Cảm biến lệch theo chiều nào?','Bias, lag and display resolution','Ở chế độ Trễ, hai đường cùng có đoạn đi lên và đoạn đi xuống. Đường đứt đạt đỉnh muộn hơn đường liền. Hiệu hai giá trị tại cùng thời điểm có giữ nguyên trên toàn đồ thị không?',[
 ['Tình trạng minh họa',['Trễ','Lệch cộng','Làm tròn']],['Mức biểu diễn',1,3,2,1,'']
],(i,n)=>{
 let f=t=>42+19*Math.sin(t*7.3),pt=(t,v)=>[40+445*t,225-v*2.55],g=t=>i===0?f(Math.max(0,t-.05*n)):i===1?f(t)+n*5:Math.round(f(t)/(n*4))*(n*4);
 let s=line(40,192,489,192,1)+line(40,192,40,24,1)+sampled(160,t=>pt(t,f(t)),1,3)+sampled(300,t=>pt(t,g(t)),3,2.7,true)+vt(138,219,'Liền · tham chiếu',1,15)+vt(381,219,'Đứt · hiển thị',3,15);
 return [s,['Dạng sóng đến muộn','Dịch theo trục giá trị','Hiển thị từng bậc'][i],
 'Ngang là thời gian, dọc là đại lượng giả định. '+['Tín hiệu trễ so với tham chiếu. Khoảng cách theo trục dọc có thể đổi dấu tùy đoạn đang lên hay xuống.','Mỗi giá trị cao hơn tham chiếu '+5*n+' đơn vị. Chênh lệch theo trục dọc gần như giữ nguyên.','Dữ liệu được làm tròn tới bội của '+4*n+' đơn vị. Các bậc ngang che biến thiên nhỏ. Thêm chữ số hiển thị không tự tăng độ đúng.'][i],237]
},'Không. Khi đường liền đang tăng, đường đứt có thể nằm thấp hơn. Khi đường liền đã giảm, đường đứt có thể nằm cao hơn. Hiệu đổi dấu nên không thể là một độ lệch cộng cố định. Quan sát này gợi độ trễ, chưa xác định nguyên nhân.')


function binderSymbol(x,y,t){return t===0?ring(x,y,19,0)+ring(x-4,y+2,9,0):ink('M'+(x-15)+' '+y+' q0 -23 17 -10 q19 -8 15 11 t-20 11 q-14 4 -12 -12Z',1,2,washes[1])}
plate('CH3359/6.1','Vật được giữ và vật làm giá','Immobilized cells and enzymes','Một ảnh có các chấm trên nền rắn. Chỉ thấy vị trí có đủ phân biệt tế bào được giữ và enzyme được giữ?',[
 ['Lời chú giải',['Tế bào tự do','Tế bào được giữ','Enzyme được giữ','Chỉ có giá'],1]
],i=>{
 let s=rect(34,137,452,53,2)+vt(260,169,'Giá mang',2)+seq(i===3?0:5,j=>binderSymbol(84+88*j,i?116:54+j%2*30,i===2?1:0));
 return [s+tx(260,224,'Ký hiệu có vòng trong là tế bào theo quy ước của hình.',15),
 ['Tế bào phân tán','Đối tượng là tế bào','Đối tượng là phân tử enzyme','Giá mang là cấu trúc đỡ'][i],
 ['Khoảng trống giữa tế bào và bề mặt biểu diễn trạng thái tự do. Cùng một hình vẫn có thể chứa giá nhưng tế bào không gắn với giá.','Tế bào là đơn vị sinh học nguyên vẹn theo chú giải. Vị trí gần giá tự nó chưa xác nhận khả năng sống hay hoạt tính.','Biểu tượng nét gấp chỉ phân tử enzyme riêng. Đo hoạt tính enzyme và xác định số tế bào là hai câu hỏi khác nhau.','Phần nền là giá mang. Tên chất làm giá không thay thế danh tính đối tượng được giữ.'][i]]
},'Chưa. Cần chú giải hoặc bằng chứng về bản chất của các chấm. Cùng quan hệ không gian với một bề mặt vẫn có thể ứng với các đối tượng khác nhau.')
plate('CH3359/6.2','Bề mặt, mạng và khoang trên hình cắt','Adsorption, attachment, entrapment and encapsulation','Một chấm ở bên trong đường viền hạt có đủ để phân biệt bị giam trong mạng với nằm trong một khoang không?',[
 ['Hình cắt giả định',['Hấp phụ','Liên kết','Trong mạng','Trong khoang'],2]
],i=>{
 let s=i<2?rect(68,138,384,42,2)+seq(4,j=>line(104+104*j,111,104+104*j,138,3,i===0,i?4:2)+ring(104+104*j,92,18,0)):i===2?seq(5,j=>line(138+j*61,23,138+j*61,176,1)+line(138,23+j*38,382,23+j*38,1))+seq(4,j=>ring(169+j*61,42+38*(j%4),12,0)):ring(260,100,84,1,'none',8)+seq(4,j=>ring(233+54*(j%2),74+54*Math.floor(j/2),16,0));
 return [s+vt(260,217,['Tiếp xúc bề mặt','Liên kết cộng hóa trị theo chú giải','Khoảng trống xen giữa mạng','Khoang chung có vỏ bao'][i],i,17),
 ['Hấp phụ','Gắn cộng hóa trị','Giam trong mạng','Bao trong khoang'][i],
 ['Nét đứt tượng trưng tương tác bề mặt. Hấp phụ khác với vật chất đi sâu vào toàn khối.','Nét liền được quy ước là liên kết cộng hóa trị. Ảnh vị trí không tự xác nhận bản chất liên kết.','Những chấm nằm xen giữa các mắt mạng. Đường ranh giới phía ngoài riêng lẻ không cho biết kiến trúc bên trong.','Vòng đậm biểu trưng cho vỏ bao quanh một khoang. Các chấm ở trong khoang nhưng không nhất thiết liên kết vào vỏ.'][i],237]
},'Chưa đủ. Cần hình cắt thể hiện bên trong là mạng phân bố khắp vùng hay một khoang có vỏ giới hạn. Tương tự, chỉ nhìn thấy điểm tiếp xúc bề mặt chưa thể xác nhận kiểu liên kết hóa học.')
plate('CH3359/6.3','Giữ khối lượng và giữ chức năng','Retention and relative activity','Một báo cáo còn 80% khối lượng và 60% tổng hoạt tính. Hoạt tính trên một đơn vị khối lượng còn bao nhiêu phần trăm so với đầu kỳ?',[
 ['Khối lượng còn',20,100,80,5,'%'],['Hoạt tính còn',10,100,60,5,'%']
],(m,a)=>{
 let q=a/m;
 return [vchart(['Khối lượng','Tổng hoạt tính'],[m,a],'%',100)+tagBox(17,125,486,68,['Hoạt tính trên một đơn vị khối lượng',a+'% / '+m+'% ≈ '+pc(q)],2,17)+tx(260,222,'Mỗi đại lượng so với chính nó ở mốc gốc.',15),
 'Tỷ số hoạt tính riêng bằng '+vf(q,3)+' lần ban đầu',
 'Viết (A sau / m sau) ÷ (A đầu / m đầu) rồi gom các tỷ số cùng loại. '+(q>1?'Tỷ số vượt 100% vì khối lượng giảm theo tỷ lệ lớn hơn mức giảm hoạt tính.':'Hai đại lượng có mẫu số gốc riêng.')+' Phép tính không xác định nguyên nhân thay đổi.',240]
},'Lấy 0,60/0,80 = 0,75. Còn 75% hoạt tính trên cùng đơn vị khối lượng, với giả định cách đo tương thích. Hai mốc riêng lẻ chưa mô tả được mọi diễn biến giữa chúng.')


plate('CH3359/7.1','Phần rắn có mặt trong cả hai hình','Solid-state and submerged systems','Một ảnh có các hạt rắn. Chi tiết nào còn thiếu để phân biệt hệ trên cơ chất rắn với hệ có pha lỏng liên tục?',[
 ['Môi trường quanh hạt',['Khoảng khí','Pha lỏng']],['Vai trò trong thuyết minh',['Cơ chất','Chất mang trơ']]
],(i,j)=>{
 let s=rect(24,20,472,155,i?1:2,i?washes[1]:'none')+seq(9,k=>{let u=62+47*k,v=100+(k%2?28:-18);return ring(u,v,33,1,washes[1])+ring(u,v,26,j?3:2)+vt(u,v+5,j?'M':'S',j?3:2,16)});
 return [s+vt(260,210,(i?'Pha lỏng liên tục':'Hạt ẩm và khoảng khí')+' · '+(j?'M là chất mang':'S là cơ chất'),i,16),
 ['Không gian giữa hạt chủ yếu là khí','Không gian giữa hạt là pha lỏng'][i],
 (i?'Các hạt nằm trong một pha lỏng chung. Vẫn có thể nhìn thấy vật rắn trong hệ chìm.':'Viền xanh tượng trưng phần ẩm đi cùng hạt. Hệ trên cơ chất rắn có ít hoặc không có nước tự do chảy thành khối.')+' '+(j?'Hồ sơ giả định chất mang chỉ nâng đỡ.':'Hồ sơ nêu phần rắn tham gia vai trò dinh dưỡng.')+' Vai trò này do chú giải cung cấp.',230]
},'Cần xem tính liên tục của pha lỏng và vị trí nước trong hệ. Sự có mặt của một hạt rắn chưa đủ phân loại. Cũng cần nguồn riêng để biết hạt là chất mang hay cơ chất dinh dưỡng.')
plate('CH3359/7.2','Cùng hàm lượng nước, khác hoạt độ nước','Water content and water activity','Hai vật liệu có cùng lượng nước trên cơ sở khô. Có thể dùng một đường đẳng nhiệt để suy hoạt độ nước cho cả hai mà bỏ qua thành phần nền?',[
 ['Hàm lượng nước quy ước',5,30,20,1,' đv']
],m=>{
 let val=[Math.sqrt(m/40),Math.sqrt(m/60)],y=q=>193-q*2.62,x=t=>61+420*t;
 let s=line(61,193,486,193,1)+line(61,193,61,27,1)+tx(61,21,'Hàm lượng nước · cùng nhiệt độ',15,true,'start')+seq(6,j=>tx(x(.2*j),213,vf(.2*j),14,true))+line(60,y(m),484,y(m),3,true)+seq(2,j=>sampled(45,t=>[x(t),y((j?60:40)*t*t)],j,3)+dot(x(val[j]),y(m),6,j))+vt(140,243,'A · '+vf(val[0],3),0,16)+vt(379,243,'B · '+vf(val[1],3),1,16)+tx(260,245,'a_w',15,true);
 return [s,'Chênh lệch a_w ≈ '+vf(val[0]-val[1],3),
 'Trục ngang là hoạt độ nước a_w, trục dọc là hàm lượng. Đọc theo đường ngang nét đứt rồi chiếu hai giao điểm xuống. Hai đường giả định m = 40a_w² và m = 60a_w² chỉ minh họa khác biệt nền, không dùng để dự đoán cho vật liệu thật.',262]
},'Không. Mỗi đường gắn với một vật liệu và điều kiện xác định. Ở mức 20 trong mô hình, a_w lần lượt khoảng 0,707 và 0,577. Lượng nước mô tả khối lượng, còn a_w liên quan tỷ số áp suất hơi ở cùng nhiệt độ.')
plate('CH3359/7.3','Một vùng nhỏ có giá trị rất cao','Spatial heterogeneity and weighted mean','Vùng A có 90% khối lượng và chỉ số bằng 2. Vùng B có chỉ số bằng 12. Vì sao lấy (2 + 12) / 2 có thể sai?',[
 ['Tỷ trọng vùng A',10,90,90,10,'%']
],p=>{
 let q=12-.1*p;
 let s=pointField(32,27,100,10,20,j=>j<p?0:3,7)+tagBox(253,19,252,69,['A · chỉ số 2',p+'% khối lượng'],0)+tagBox(253,99,252,69,['B · chỉ số 12',100-p+'% khối lượng'],3)+vt(382,204,'Trung bình '+vf(q),1,19);
 return [s+tx(260,241,'Một chấm biểu diễn 1% khối lượng, không phải diện tích.',15),
 'Có trọng số '+vf(q)+' · Không trọng số 7',
 'Lấy 2 × '+p+'% + 12 × '+(100-p)+'% = '+vf(q)+'. Đổi trọng số làm trung bình thay đổi dù từng vùng giữ nguyên. Khi so gánh nặng môi trường, cần thống nhất cả đơn vị chức năng và phạm vi được tính.',257]
},'Nếu cần trung bình theo khối lượng, kết quả là 2 × 0,9 + 12 × 0,1 = 3. Giá trị 7 cho hai vùng trọng số bằng nhau. Một trung bình thấp cũng chưa cho biết mọi điểm trong hệ đều thấp.')


plate('CH3359/8.1','Bốn thuật ngữ, bốn phạm vi tuyên bố','Cleaning, disinfection, sterilization and antisepsis','Một hồ sơ chỉ mô tả bề mặt không còn vết bẩn nhìn thấy. Gọi bề mặt đó là vô khuẩn có vượt quá bằng chứng không?',[
 ['Cụm từ trên hồ sơ',['Cleaning','Disinfection','Sterilization','Antisepsis']]
],i=>{
 let a=[['Làm sạch','Chất bẩn'],['Khử khuẩn','Vật vô tri'],['Tiệt trùng','Phạm vi vi sinh vật'],['Sát khuẩn','Mô sống']][i],s=seq(4,j=>ghost(tagBox(12+249*(j%2),16+90*Math.floor(j/2),240,75,[['Cleaning','Làm sạch'],['Disinfection','Khử khuẩn'],['Sterilization','Tiệt trùng'],['Antisepsis','Sát khuẩn']][j],j),i===j,.42));
 return [s+vt(260,220,'Từ khóa · '+a[1],i,17),a[0],
 ['Chỉ dấu nhìn thấy gắn với chất bẩn. Hình thức bên ngoài không cho phép kết luận vô khuẩn.','Trong nhóm thuật ngữ này, khử khuẩn chỉ việc loại trừ nhiều hay hầu hết tác nhân gây bệnh trên vật vô tri, không nhất thiết bao gồm mọi bào tử.','Tiệt trùng có phạm vi đích rộng, bao gồm cả bào tử vi khuẩn. Cần căn cứ xác nhận cho tuyên bố cụ thể.','Sát khuẩn gắn với mô sống. Tên gọi được phân biệt qua đối tượng và mục đích, không nêu cách sử dụng một sản phẩm.'][i],238]
},'Có. Hết dấu bẩn nhìn thấy chỉ cung cấp dữ liệu về khía cạnh quan sát được của độ sạch. Tuyên bố vô khuẩn đòi hỏi cơ sở xác nhận khác. Hình này phục vụ đọc thuật ngữ.')
plate('CH3359/8.2','Tín hiệu vật chất và trạng thái chức năng','Removal, inactivation and inhibition','Một báo cáo ghi tín hiệu vật chất còn dương nhưng tín hiệu chức năng đang xét không ghi nhận. Hai dòng ấy có thể cùng đúng không?',[
 ['Mô tả khái niệm',['Khác vị trí','Mất chức năng','Ức chế','Chỉ đo vật chất'],1]
],i=>{
 let a=[['Ở phần khác','Chưa xác định'],['Còn dấu','Đã mất theo tiêu chí'],['Còn dấu','Bị hạn chế trong bối cảnh'],['Còn dấu','Chưa khảo sát']][i];
 let s=rect(11,15,498,183,1,'none')+line(12,101,508,101,1,true)+tx(28,61,'Vật chất',17,true,'start')+tx(28,151,'Chức năng',17,true,'start')+tagBox(165,32,325,49,a[0],0)+tagBox(165,119,325,49,a[1],3);
 return [s+tx(260,229,'Hai hàng có thể cần hai loại phép đo khác nhau.',15),
 ['Loại khỏi phạm vi quan sát','Bất hoạt theo tiêu chí xác định','Ức chế trong bối cảnh đã xét','Thiếu thông tin về chức năng'][i],
 ['Không còn ở một phần chưa có nghĩa biến mất khỏi toàn hệ. Chưa thể từ vị trí suy trạng thái hoạt động.','Dấu vật chất có thể vẫn hiện diện khi chức năng cần xét đã mất theo bằng chứng độc lập.','Không quan sát sự tăng trưởng trong điều kiện xét chưa chứng minh mất khả năng sống vĩnh viễn.','Chỉ thị vật chất không tự cung cấp bằng chứng trực tiếp về khả năng hoạt động.'][i]]
},'Có. Hai phép đo có đích khác nhau. Chưa ghi nhận chức năng còn có thể liên quan giới hạn phát hiện và phạm vi đánh giá. Không tự chọn một nguyên nhân khi báo cáo chỉ có hai dòng trên.')
plate('CH3359/8.3','Đọc đúng dấu nhỏ hơn trong bảng','Non-detect and reporting limits','Nếu quy ước của bảng ghi ND cho tín hiệu dưới 3, còn số định lượng chỉ báo từ 8, kết quả mã “phát hiện, dưới 8” có đồng nghĩa bằng 0?',[
 ['Mức trong mô hình',0,12,5,1,'']
],z=>{
 let x=t=>45+36*t;
 let s=vstrip(45,77,432,54,[[3,1,'ND'],[5,2,'Dưới LOQ'],[4,0,'Định lượng']])+seq(13,j=>tx(x(j),156,j,14,true))+arrow(x(z),27,x(z),71,3)+line(x(3),165,x(3),181,1)+line(x(8),165,x(8),181,1)+vt(x(3),207,'LOD',1)+vt(x(8),207,'LOQ',0);
 return [s,z<3?'ND theo quy ước':z<8?'Phát hiện, dưới giới hạn định lượng':'Có thể báo số trong mô hình',
 'Mức '+z+' được so với hai mốc giả định theo quy tắc làm bài. LOD liên quan khả năng phát hiện, LOQ liên quan độ tin cậy định lượng. Thực tế phát hiện có tính xác suất. Hai mốc này không phải chuẩn cho mẫu thật.',225]
},'Không. Câu ấy ghi đã có dấu hiệu nhưng chưa đủ cơ sở báo giá trị định lượng. Ngay cả ND cũng chỉ có nghĩa không phát hiện trong phạm vi đã xét. Không tự gán mọi kết quả có ký hiệu giới hạn bằng 0.')


plate('CH3359/9.1','Một điểm khác thường cho phép viết câu nào?','Observation and causal attribution','Trên chuỗi báo cáo, lô 5 có chỉ số cao hơn các lô còn lại. Chỉ nhìn dạng đường có đủ xác định nguồn gốc tạp nhiễm?',[
 ['Mức khẳng định',['Dữ kiện','Giả thuyết','Quy nguyên nhân']]
],i=>{
 let a=[7,8,7,6,16,8,7,7],p=a.map((n,j)=>[42+62*j,160-7*n]);
 let s=line(21,154,499,154,1)+vplot(p,1,2)+p.map(([x,y],j)=>dot(x,y,j===4?8:5,j===4?3:1)+tx(x,y-13,a[j],15,true)+tx(x,177,'L'+(j+1),14)).join('');
 return [s+tagBox(18,192,484,41,['Lô 5 có giá trị ghi nhận 16','Có thể do nhiều yếu tố','Chưa đủ căn cứ khẳng định nguồn'][i],i),
 ['Có thể kiểm tra trực tiếp trên hình','Một giải thích cần bằng chứng','Kết luận mạnh hơn dữ liệu hiện có'][i],
 ['Sáu đến tám là khoảng giá trị của bảy lô còn lại. Gọi lô 5 cao hơn là mô tả trong chính tập dữ liệu này.','Biến thiên nội tại, sai sót ghi nhận hoặc khác thành phần là những nhóm giải thích có thể có. Đồ thị không tách chúng.','Ngay cả nếu có kết quả xác nhận tạp nhiễm từ hồ sơ khác, việc xác định nguồn vẫn là một mệnh đề riêng.'][i]]
},'Chưa. Đồ thị chỉ xác nhận giá trị lô 5 là 16. Mệnh đề có tạp nhiễm cần bằng chứng về thành phần ngoài dự kiến. Gán nguồn gốc còn cần bằng chứng bổ sung.')
plate('CH3359/9.2','Đọc chữ Q và chữ G theo phạm vi','QA, QC, GLP and GMP','Một bảng liệt kê kết quả kiểm tra thành phẩm được dùng thay cho toàn bộ hồ sơ GMP. Hai phạm vi này trùng nhau không?',[
 ['Mục hồ sơ',['QA','QC','GLP','GMP']]
],i=>{
 let a=[['QA','Bảo đảm chất lượng'],['QC','Kiểm soát chất lượng'],['GLP','Nghiên cứu phi lâm sàng'],['GMP','Hoạt động sản xuất']][i];
 let s=seq(4,j=>ghost(ring(72+125*j,68,39,j)+vt(72+125*j,74,['QA','QC','GLP','GMP'][j],j,19),i===j,.4))+line(72+125*i,108,260,149,i)+tagBox(32,148,456,58,a[1],i,17);
 return [s,a.join(' · '),
 ['Đọc chính sách, quản lý tài liệu, trách nhiệm và bằng chứng hệ thống duy trì chất lượng.','Tìm đối tượng được kiểm, tiêu chí và kết quả. Đây là một phần của bức tranh quản lý chất lượng.','Theo phạm vi GLP kiểu OECD, trọng tâm là tổ chức và chất lượng dữ liệu của nghiên cứu an toàn phi lâm sàng thuộc phạm vi áp dụng.','Thực hành tốt sản xuất bao quát điều kiện, con người, tài liệu, hoạt động sản xuất và kiểm soát. Kiểm thành phẩm không đại diện cho tất cả nội dung.'][i],225]
},'Không trùng nhau. Kết quả QC là một nguồn bằng chứng. Hồ sơ GMP bao gồm những mặt khác của hệ thống sản xuất và kiểm soát. Hãy kiểm tra văn bản áp dụng khi tên viết tắt được dùng trong lĩnh vực khác.')
plate('CH3359/9.3','Tỷ lệ lô và tỷ lệ lần ghi','Lot-level and record-level proportions','Trong mười lô có một lô không phù hợp. Nếu riêng lô ấy có mười bản ghi cùng kết luận, còn mỗi lô khác có một, tỷ lệ lô có thành 10/19 không?',[
 ['Bản ghi của lô đầu',1,12,10,1,'']
],n=>{
 let s=seq(10,j=>{let x=33+j*50,v=j===0?n:1;return tx(x,195,j+1,14,true)+seq(v,k=>dot(x,168-13*k,5,j?0:3))+rect(x-17,12,34,165,j?0:3,'none',6)});
 return [s+tx(260,230,'Một khung là một lô · một chấm là một bản ghi',15),
 'Lô không phù hợp 10% · Bản ghi không phù hợp '+pc(n/(n+9)),
 'Đếm theo lô cho 1/10. Đếm theo bản ghi cho '+n+'/'+(n+9)+'. Nhiều bản ghi cùng kết luận của một lô làm thay đổi trọng số khi gộp. Cả hai tỷ lệ đều chưa mô tả toàn bộ rủi ro vì chưa xét hậu quả.']
},'Tỷ lệ lô vẫn là 1/10 = 10%. 10/19 ≈ 52,63% là tỷ lệ theo bản ghi. Việc xem từng bản ghi cùng lô như một lô độc lập tạo vấn đề lặp giả.')


plate('CH3359/10.1','Nồng độ tăng có nghĩa thu hồi vượt 100%?','Concentration factor and mass recovery','Trong cùng báo cáo giả định, A là lượng ban đầu có 100 g chất đích trong 10 L, B là toàn bộ phần thu được từ A, có 80 g chất đích trong 2 L. Vì sao báo cáo có thể ghi đồng thời “nồng độ gấp 4” và “thu hồi 80%”?',[
 ['Khối lượng đích ở B',20,100,80,10,' g'],['Thể tích B',1,10,2,1,' L']
],(m,v)=>{
 let jar=(x,t,a,k)=>rect(x,15,114,140,k,'none',5)+rect(x+4,151-13*t,106,13*t,k,washes[k],0)+vt(x+57,180,a+' g / '+t+' L',k,17)+tx(x+57,210,vf(a/t)+' g/L',16,true);
 return [jar(29,10,100,1)+jar(378,v,m,0)+tagBox(165,40,191,82,['Lượng B / A',m+'%'],2,16)+tx(258,158,'Cột chất lỏng',15,true)+tx(258,180,'chỉ thể tích',15),
 'Nồng độ gấp '+vf(m/(v*10),3)+' lần · Thu hồi '+m+'%',
 'B có nồng độ '+m+' / '+v+' ≈ '+vf(m/v,3)+' g/L. So với A có 10 g/L cho hệ số bên trái. Nếu B đại diện phần thu được từ đúng lượng A, thu hồi dựa trên '+m+' g chia 100 g. Hai chỉ số dùng hai mẫu số khác nhau.',228]
},'A có 10 g/L, B có 40 g/L, nên tỷ số nồng độ bằng 4. Khối lượng đích giảm từ 100 g xuống 80 g, thu hồi bằng 80%. Độ tinh khiết theo khối lượng còn cần tổng khối lượng hỗn hợp.')
plate('CH3359/10.2','Từ khóa vật lý trên bốn sơ đồ','Separation principles','Một chú thích chỉ ghi “có hai pha”. Có đủ để gọi tên sắc ký không, hay cần biết thêm quan hệ giữa hai pha?',[
 ['Quan hệ đang đọc',['Trường lực','Vách ngăn','Hai pha','Pha động và tĩnh'],2]
],i=>{
 let s=[rect(36,32,189,138,0,'none')+seq(12,j=>dot(53+31*(j%6),145+(j>5?11:0),5,0))+arrow(130,53,130,119,0),
 rect(112,26,30,157,1)+seq(5,j=>ring(69,43+j*31,9,1))+seq(10,j=>dot(171+j%2*28,42+Math.floor(j/2)*31,4,1)),
 rect(28,29,192,73,1)+rect(28,102,192,73,2)+seq(12,j=>dot(44+j%6*32,46+30*Math.floor(j/6),4,1))+seq(4,j=>dot(57+42*j,140,4,2)),
 rect(28,38,192,137,0)+seq(8,j=>ring(58+j%4*44,79+57*Math.floor(j/4),16,1))+seq(7,j=>dot(41+28*j,107,5,3))+arrow(29,24,220,24,3)][i];
 return [s+tagBox(245,56,261,92,[['Phân riêng','Dưới tác động trường lực'],['Lọc','Ranh giới vật lý'],['Phân bố','Giữa hai pha'],['Sắc ký','Pha động và pha tĩnh']][i],i,16)+tx(260,220,'Các chấm và kích thước chỉ biểu diễn khái niệm.',15),
 ['Khác đáp ứng với trường lực','Phân biệt hai phía của vách','Chất có thể hiện diện ở cả hai pha','Mức tương tác tương đối khác nhau'][i],
 ['Hình gợi phân bố vật chất trong một trường lực. Vị trí của hạt không tự chứng minh độ tinh khiết.','Điểm phân biệt trong hình là ranh giới vật lý giữa hai phần. Hạt ở phía nào chưa cho biết chức năng hay danh tính.','Một chất có thể có tỷ phần khác nhau giữa hai pha. Chỉ thấy hai lớp chưa mô tả sự di chuyển tương đối.','Khái niệm sắc ký gắn với pha động, pha tĩnh và phân bố hay tương tác khác nhau. Một đỉnh tín hiệu chưa nhất thiết tương ứng một chất tinh khiết.'][i],237]
},'Chưa đủ. Cần có thông tin về vai trò pha động và pha tĩnh cùng sự phân bố hay tương tác tương đối của đối tượng. Hình hai lớp có thể chỉ minh họa cân bằng phân bố.')
plate('CH3359/10.3','Hai tỷ số rẽ theo hai hướng','Purification fold and activity recovery','Bản A ghi 500 U trên 250 mg protein. B ghi 300 U trên 50 mg. Tại sao hoạt tính riêng gấp ba dù tổng hoạt tính nhỏ hơn?',[
 ['Tổng hoạt tính B',50,500,300,50,' U'],['Protein tổng B',25,250,50,25,' mg']
],(a,m)=>{
 let s=tagBox(10,13,241,74,['A · 500 U / 250 mg','2 U/mg'],1)+tagBox(268,13,241,74,['B · '+a+' U / '+m+' mg',vf(a/m,3)+' U/mg'],0);
 return [s+tx(12,118,'B so với A',16,true,'start')+tx(12,156,'Hoạt tính',15,true,'start')+rect(130,137,270*a/500,25,0)+vt(503,156,pc(a/500),0,16,'end')+tx(12,202,'Protein',15,true,'start')+rect(130,183,270*m/250,25,1)+vt(503,202,pc(m/250),1,16,'end'),
 'Hệ số tinh sạch biểu kiến '+vf(a/(m*2),3)+' · Thu hồi '+pc(a/500),
 'Giả định hai báo cáo thuộc cùng phạm vi cân bằng và cùng đơn vị hoạt tính. Chia tỷ lệ còn của hoạt tính cho tỷ lệ còn của protein tổng cũng ra hệ số '+vf(a/(m*2),3)+'. Chỉ số này chưa chứng minh thành phần phân tử đồng nhất.',224]
},'A có 2 U/mg, B có 6 U/mg. Còn 60% tổng hoạt tính nhưng chỉ còn 20% protein tổng. Tỷ số 0,60 / 0,20 = 3 chính là hệ số tăng hoạt tính riêng.')


plate('CH3359/11.1','Lượng khí và hình dạng khoang','Gas retention and viscoelasticity','Hai hình bánh minh họa cùng tổng lượng khí hình thành. Có bắt buộc lượng khí còn giữ trong các khoang bằng nhau không?',[
 ['Phần khí còn lại trong mô hình',10,100,60,10,'%'],['Biểu diễn khung',['Ban đầu','Đang giãn','Sau khi hồi'],1]
],(p,i)=>{
 let s=seq(2,j=>{let x=128+264*j,a=j?p:80,k=[1,1.44,1.1][i],r=63*Math.sqrt(a/100),u=r*k,v=r/k;
 return ink('M'+(x-u)+' 104a'+u+' '+v+' 0 1 0 '+(2*u)+' 0a'+u+' '+v+' 0 1 0 -'+(2*u)+' 0',j,6,washes[j])+vt(x,110,a+'%',j,16)+tx(x,199,j?'Hình B':'Hình A',17,true)});
 return [s+tx(260,231,'Diện tích quy ước theo lượng giữ, không mô phỏng thể tích.',15),
 'A giữ 80 phần · B giữ '+p+' phần trên 100',
 'Độ giãn và khả năng hồi phục mô tả khung, còn tỷ lệ còn lại mô tả lượng khí giữ được. Đổi hình dạng giữ nguyên diện tích trong mô hình phẳng. Với bánh mì lúa mì, gluten góp phần tạo mạng có tính nhớt đàn hồi.',248]
},'Không. Ví dụ cùng tạo 100 phần nhưng giữ 80 và 60 phần. Lượng khí có sẵn, lượng giữ và biến dạng của khung là ba vấn đề khác nhau. Không thể suy lượng CO₂ đã hình thành chỉ từ độ nở của bánh.')
plate('CH3359/11.2','Trên một lát bánh, đang hỏi vùng nào?','Crumb, crust and staling','Một lát bánh có vỏ nâu và ruột cứng dần khi để lâu. Có nên giải thích cả hai bằng cùng một phản ứng tạo màu?',[
 ['Dấu hiệu',['Ruột hình thành','Khung protein','Màu vỏ','Ruột sau bảo quản'],2]
],i=>{
 let s=ink('M62 171V97C21 47 112 13 197 23C290 9 382 54 338 99V171Q342 198 309 199H88Q56 199 62 171Z',i===2?3:2,13,washes[2])+seq(20,j=>ring(97+49*(j%5),62+34*Math.floor(j/5),6+5*(j%3)/2,2,'var(--leaf)',1.2));
 let a=[['Tinh bột','Hồ hóa'],['Protein','Biến tính'],['Lớp vỏ','Maillard'],['Tinh bột','Thoái hóa']][i];
 return [s+line(i===2?332:239,i===2?58:136,374,102,3,false,2)+dot(i===2?332:239,i===2?58:136,5,3)+tagBox(374,68,139,74,a,3,16)+tx(259,235,'Vị trí chỉ gợi đặc điểm, không tách riêng mọi quá trình.',15),
 a.join(' · '),['Hồ hóa liên quan thay đổi cấu trúc hạt tinh bột trong tương tác với nước và nhiệt. Điều này góp phần hình thành ruột.','Biến đổi cấu trúc protein cũng góp phần tạo khung. Không thể từ một lỗ riêng lẻ định lượng mức biến tính.','Maillard liên quan nhóm amino và đường khử, góp phần tạo màu và hương vỏ. Màu nâu tự nó không định lượng duy nhất phản ứng này.','Sự sắp xếp lại của các chuỗi tinh bột và sự phân bố nước góp phần làm ruột cứng dần. Hình dạng chưa đủ xác nhận cơ chế duy nhất.'][i],253]
},'Không. Phản ứng Maillard góp phần tạo màu và hương ở vỏ. Ruột cứng dần trong bảo quản liên quan nhiều quá trình, trong đó có thoái hóa tinh bột. Cần giữ đúng vị trí và thời điểm của hiện tượng.')
plate('CH3359/12.1','Bốn tên trong bản mô tả thành phần','Malt, hops, yeast and water','Một đoạn giới thiệu chỉ ghi bia có vị đắng rõ. Từ đó có thể suy ra một con số chính xác cho thành phần hoa bia không?',[
 ['Thành phần',['Malt','Hoa bia','Nấm men','Nước'],1]
],i=>{
 let a=[['Mạch nha','Chất chiết từ hạt'],['Hoa bia','Đắng và hương'],['Nấm men','Chuyển hóa'],['Nước','Pha chính, khoáng']][i];
 let s=[seq(4,j=>ink('M115 '+(148-j*28)+'q-54 -4 -54 -42q37 0 54 42q54 0 54 -42q-43 0 -54 42',2,2,washes[2]))+line(115,31,115,184,2,false,3),
 seq(4,j=>{let u=115,v=37+j*26;return ink('M'+u+' '+v+'q-50 -17 -58 33q38 17 58 40q34 -30 58 -40q-9 -50 -58 -33Z',0,2,washes[0])}),
 seq(3,j=>ring(68+48*j,121-47*(j%2),29,1)+ring(89+48*j,98-47*(j%2),14,1)),
 ink('M114 23 Q91 61 61 109 A61 61 0 1 0 167 109 Q129 48 114 23Z',1,2,washes[1])][i];
 return [s+tagBox(242,48,264,104,a,i,18)+tx(260,222,'Biểu tượng thành phần, không thể hiện tỷ lệ.',15),
 a.join(' · '),['Mạch nha có nguồn gốc từ hạt ngũ cốc nảy mầm. Đặc điểm của phần chiết gắn với nhiều yếu tố cảm quan.','Hoa bia đóng góp vào vị đắng và hương. Cường độ cảm nhận còn phụ thuộc nhiều thành phần khác trong nền đồ uống.','Nấm men là đối tượng sinh học liên quan chuyển hóa và các hợp chất cảm quan. Hình không chỉ chủng cụ thể.','Nước là pha chính trong đồ uống. Thành phần khoáng cũng có thể liên quan cảm nhận về vị.'][i],240]
},'Không. “Đắng rõ” là mô tả cảm quan. Muốn xác định lượng thành phần cần dữ liệu thành phần hay hồ sơ tương ứng. Không có quan hệ một đối một giữa một từ mô tả vị với lượng hoa bia.')
plate('CH3359/12.2','Đọc tỷ lệ theo thể tích trên nhãn','Alcohol by volume','Nhãn 4% thể tích trên hai bao bì 250 mL và 500 mL có nghĩa lượng ethanol quy đổi bằng nhau không?',[
 ['Dung tích trên nhãn',100,600,250,50,' mL'],['ABV',0,8,4,.5,'%']
],(m,a)=>{
 let v=m*a/100;
 return [tagBox(11,20,237,74,['Thể tích đồ uống',m+' mL'],1)+tagBox(271,20,237,74,['Tỷ lệ theo thể tích',vf(a)+'%'],0)+vstrip(16,123,488,40,[[a,3,''],[100-a,1,'Toàn chiều dài là thể tích ghi nhãn']])+vt(260,205,vf(a)+'% × '+m+' mL = '+vf(v)+' mL',3,18),
 'Thể tích ethanol quy đổi '+vf(v)+' mL',
 'ABV biểu diễn tỷ lệ thể tích ở điều kiện quy chiếu. Phần cam là phần quy đổi. Kết quả có đơn vị mL, không phải gam hay nồng độ trong cơ thể. Nhãn ABV chưa mô tả lượng CO₂ hoặc chất chiết còn lại.',224]
},'Không. 4% của 250 mL bằng 10 mL, 4% của 500 mL bằng 20 mL. Tỷ lệ giống nhau còn tổng lượng quy đổi tỷ lệ với dung tích. Bài chỉ luyện đọc đơn vị trên nhãn.')
plate('CH3359/12.3','Điểm cảm nhận và điểm ưa thích','Sensory intensity and liking','Trong một bộ dữ liệu, mẫu B được chấm đắng hơn A. Có bắt buộc nhóm đánh giá thích B hơn?',[
 ['Cặp số liệu',['Độ đắng','Ưa thích','Độ bền bọt','Độ đục']]
],i=>{
 let v=[[4,8],[7,5],[60,42],[5,5]][i],u=[' / 9',' / 9',' giây',' đv'][i];
 return [vchart(['Mẫu A','Mẫu B'],v,u,[9,9,90,10][i])+tagBox(18,130,482,61,['Mức cảm nhận vị đắng','Mức ưa thích của nhóm','Thời gian theo tiêu chí của bảng','Chỉ số liên hệ tán xạ'][i],i,17),
 v[0]===v[1]?'Hai giá trị bằng nhau':(v[0]>v[1]?'Mẫu A':'Mẫu B')+' có số đo lớn hơn',
 ['Thang cường độ trả lời cảm nhận mạnh đến đâu. Đổi sang thang ưa thích để xem đánh giá của nhóm.','Cùng giới hạn 9 điểm nhưng câu hỏi đã đổi. Đây là điểm trung bình giả định của một nhóm, không đại diện mọi người.','Thời gian duy trì bọt theo cùng định nghĩa có đơn vị giây, không thể cộng trực tiếp với điểm cảm quan.','Cùng chỉ số đục chưa đủ kết luận giống màu. Tán xạ gây đục và hấp thụ chọn lọc liên quan màu là hai hiện tượng khác nhau.'][i],211]
},'Không. B có cường độ 8 so với 4 nhưng mức ưa thích 5 so với 7 trong ví dụ. Muốn nói về khác biệt trong quần thể còn cần thiết kế đánh giá, cỡ mẫu và mức phân tán.')


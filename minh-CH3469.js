plate('CH3469/5.4','Cùng trung bình, khác bề rộng','Mean depth and breadth','Hai báo cáo đều có trung bình 4 lượt trên 100 vị trí. Nếu chỉ đếm vị trí có ít nhất 3 lượt, hai tỷ lệ có bằng nhau không?',[
 ['Tối thiểu mỗi vị trí',1,11,3,1,' lượt']
],k=>{
 const set1=[[0,20],[2,50],[10,30]],set2=[[4,100]],tot=d=>d.filter(([v,n])=>v>=k).reduce((s,[v,n])=>s+n,0);
 const hist=(x,a,v,label)=>vt(x+99,24,label,v,17)+seq(3,j=>line(x,188-64*j,x+198,188-64*j,1,true,1)+tx(x-6,193-64*j,50*j,13,false,'end'))+
 seq(11,j=>{
   let y=a.find(t=>t[0]===j)?.[1]||0,mid=x+9+j*18,col=j>=k?v:3;
   return tx(mid,208,j,13,j===k)+(y?rect(mid-7,188-y*1.28,14,y*1.28,col,j>=k?colors[col]:washes[3],1)+vt(mid+(j===k?2:j===k-1?-2:0),181-y*1.28,y,col,14):'')
 })+line(x+18*k,60,x+18*k,195,3,true,2)+line(x,188,x+198,188,1)+vt(x+100,236,tot(a)+'% đạt ≥ '+k,v,18);
 let a=tot(set1),b=tot(set2);
 return [hist(40,set1,0,'Phân bố trong bài')+hist(300,set2,1,'Mỗi vị trí 4 lượt')+tx(260,266,'Ngang · lượt tại một vị trí     Dọc · số vị trí',15),'Ngưỡng '+k+' lượt · Bên trái '+a+'% · Bên phải '+b+'%',
 'Mỗi biểu đồ có 400 lượt trên 100 vị trí. Trục ngang cho số lượt, chiều cao cột cho số vị trí. Cộng số vị trí ở các cột có từ '+k+' lượt trở lên, kể cả cột đúng ngưỡng. Bên trái được '+a+'/100, bên phải được '+b+'/100.',280]
},'Tại ngưỡng 3, bên trái có 30/100 vị trí đạt, bên phải 100/100. Nếu đổi thành 5, thứ tự đảo lại vì bên phải không còn vị trí nào đạt. Trung bình giữ nguyên khi câu hỏi về ngưỡng thay đổi. Đây là bài đọc phân bố thống kê, chưa đánh giá độ đúng của các ký tự.')

plate('CH3469/1.1','Vị trí giữ nguyên, phiên bản thay đổi','Gene, locus and allele','Một cá thể lưỡng bội có hai bản khác nhau tại cùng một locus. Có nên vẽ hai vị trí gene khác nhau trên trục bản đồ?',[
 ['Cặp phiên bản',['A và A','A và B','B và B'],1],['Điểm cần nhìn',['Vị trí','Phiên bản']]
],(i,j)=>{
 let v=['AA','AB','BB'][i];
 let s=rect(213,30,96,143,2,washes[2],6)+seq(2,t=>{let y=68+64*t,k=v[t]==='A'?0:1;return tx(15,y+6,'Bản '+(t+1),16,true,'start')+rect(88,y-9,413,18,1,washes[1],9)+tagBox(226,y-21,70,42,v[t],j?k:2,18)})+line(261,177,261,196,2,true)+vt(261,221,'Cùng một locus trên cặp tương đồng',2);
 return [s,j?(i===1?'Hai allele khác nhau':'Hai bản cùng allele'):'Một vị trí trên bản đồ',
 j?'Ký hiệu '+v+' mô tả hai bản ở cùng vị trí tương ứng. A và B chỉ phiên bản, chưa cho biết allele nào trội hay chiều dài phân tử.':'Theo cột được đánh dấu. Hai thanh là hai nhiễm sắc thể tương đồng trong mô hình, không phải hai mạch của cùng phân tử DNA.',240]
},'Chỉ cần một tọa độ tương ứng trên hai nhiễm sắc thể tương đồng. Hai ký hiệu A và B biểu diễn hai phiên bản có thể có ở locus đó. Một allele có thể khác allele kia ở một hoặc nhiều nucleotide.')
plate('CH3469/1.2','Hai mô có cần cùng lượng RNA?','Genome, transcriptome and proteome','Hai mô của cùng cơ thể có bản DNA đang xét như nhau. Nếu tín hiệu RNA khác, có bắt buộc tín hiệu protein chênh cùng tỷ lệ?',[
 ['Dữ liệu',['Bản DNA','RNA','Protein','Đặc điểm mô'],1]
],i=>{
 let a=[[2,2],[80,20],[42,35],[15,40]][i],units=[' bản',' đv',' đv',' đv'][i];
 return [tx(258,26,['Số bản DNA của gene X','RNA của X','Protein từ X','Đặc điểm P quan sát ở mô'][i],17,true)+seq(2,j=>{let y=53+73*j,w=270*a[j]/[3,100,50,50][i];return tagBox(10,y,84,44,'Mô '+(j?'B':'A'),j)+rect(112,y,w,44,j)+vt(462,y+28,a[j]+units,j,17)})+tx(260,205,'Đơn vị riêng theo từng tầng, chỉ so A và B trong một tầng.',15),
 'A / B = '+vf(a[0]/a[1],3)+' ở tầng đang xem',
 ['Mỗi mô có hai bản DNA của gene X trên mỗi tế bào theo giả định. Hình chỉ xét một gene trong hệ gene.','Trong phần dữ liệu phiên mã về X, mô A cho tín hiệu gấp bốn mô B. Cùng DNA vẫn có thể khác biểu hiện.','Tỷ số protein là 42/35. Mức protein còn phụ thuộc dịch mã và vòng đời phân tử.','P có thể chịu tác động của nhiều yếu tố. Hai giá trị P chưa thiết lập quan hệ nhân quả với protein X.'][i],224]
},'Không. Trong ví dụ, RNA gấp 4 lần, protein chỉ gấp 1,2 lần. Mỗi tầng báo một đại lượng riêng. Cần dữ liệu bổ sung để quyết định vì sao có khác biệt.')
plate('CH3469/1.3','Tổng độ dài không kể hết câu chuyện','Integrity and representation','Hai tập dữ liệu cùng tổng độ dài quy ước 120. Một tập có ít đoạn dài, tập kia nhiều đoạn ngắn. Có thể xem chúng giống hệt nhau?',[
 ['Hồ sơ',['Ít đoạn dài','Nhiều đoạn ngắn','Thiên lệch nguồn']]
],i=>{
 let m=i===1?5:1;
 let s=seq(6,j=>{let y=33+j*30,k=j<(i===2?5:3)?0:1;return vt(32,y+5,k?'B':'A',k,16)+seq(m,t=>rect(64+415*t/m,y-8,375/m,16,k,colors[k],5))+tx(481,y+5,20,15,true)});
 return [s+tx(260,224,'Mỗi hàng 20 đơn vị · chữ A, B chỉ nguồn',16),
 6*m+' đoạn · '+(i===2?'A chiếm 5/6':'A và B bằng nhau'),
 ['Sáu đoạn, mỗi đoạn dài 20. Trong mô hình rút gọn, hai nguồn A và B đóng góp ngang nhau.','Mỗi hàng có 5 đoạn dài 4, tổng là 30 × 4 = 120. Thông tin liên tục trên một đoạn ngắn hơn.','Vẫn có sáu đoạn dài 20 nhưng chỉ một hàng từ B. Nếu hai nguồn ban đầu có tỷ trọng bằng nhau thì tập này mô tả lệch thành phần.'][i]]
},'Không. Tổng độ dài giống nhau vẫn cho phép phân bố chiều dài hoặc tỷ trọng nguồn khác nhau. Để đánh giá độ nguyên vẹn cần thêm mốc so sánh với vật liệu ban đầu. Độ tinh sạch lại cần một loại dữ liệu khác.')
plate('CH3469/1.4','Tỷ số và một mức nền cộng chung','Additive background in absorbance ratios','Hai số đọc giả định là 0,04 và 0,02. Nếu cả hai cùng tăng 0,02 do nền, tỷ số có được giữ nguyên?',[
 ['Nền cộng vào mỗi số',0,8,2,1,' × 0,01'],['Thang tín hiệu',['Nhỏ','Lớn gấp 10']]
],(b,i)=>{
 let f=i?10:1,a=4*f,z=2*f,r=(a+b)/(z+b),M=4*f+8;
 let s=[a,z].map((u,j)=>{let y=37+j*69;return vt(11,y+25,['A₂₆₀','A₂₈₀'][j],j,18,'start')+rect(85,y,300*u/M,40,j)+(b?rect(85+300*u/M,y,300*b/M,40,3,washes[3],0):'')+vt(449,y+26,vf((u+b)/100),j,18)}).join('');
 return [s+vt(260,184,b?'Phần cuối mỗi thanh · nền cộng '+vf(b/100):'Không có phần nền cộng thêm',3)+tx(260,220,'Tỷ số gốc 2     →     tỷ số quan sát '+vf(r,3),17,true),
 'Tỷ số = '+vf((a+b)/100)+' / '+vf((z+b)/100)+' ≈ '+vf(r,3),
 'Trước khi cộng nền, hai giá trị là '+vf(a/100)+' và '+vf(z/100)+'. '+(b?'Cùng cộng một số dương làm mẫu số tăng theo tỷ lệ lớn hơn tử số, nên thương giảm.':'Cộng 0 giữ nguyên cả hai số và tỷ số vẫn là 2.')+' Khi đổi thang, độ dài thanh được vẽ lại theo mốc riêng. Hãy so các số ghi bên cạnh.',236]
},'Tỷ số từ 2 thành 0,06 / 0,04 = 1,5. Thừa số chung triệt tiêu trong phép chia, còn số hạng cộng chung nói chung không triệt tiêu. Không thể dùng riêng tỷ số này để nhận dạng một phân tử.')


plate('CH3469/2.1','Thêm bản sao có thêm thứ tự ký tự?','Amplification versus sequencing','Một bản tin chỉ ghi số lượng bản sao tăng. Điều này có tự cho biết ký tự ở vị trí thứ ba là gì?',[
 ['Số bản tượng trưng',1,6,4,1,' bản'],['Dữ liệu đi kèm',['Chỉ đếm','Có thứ tự minh họa']]
],(n,i)=>{
 let s=seq(n,j=>seq(6,m=>tagBox(31+m*44,12+j*35,37,29,i?'αβγβαδ'[m]:'?',i?m%4:1,16)));
 return [s+tagBox(312,51,191,123,['Số bản · '+n,'Vị trí 3',i?'Ký hiệu γ':'Chưa biết'],i,18)+tx(260,244,'Bảng chữ cái giả định · không phải trình tự sinh học',15),
 i?'Có thêm dữ liệu thứ tự':'Dữ liệu đếm chưa xác định ký tự',
 i?'Các ký hiệu được cung cấp riêng để mô phỏng thông tin trình tự. Mọi dòng được giả định giống hệt trong hình.':'Khuếch đại nói về số bản của vùng quan tâm. Ngay cả khi có nhiều bản, câu hỏi về thứ tự từng ký tự vẫn cần dữ liệu có khả năng phân biệt chúng.',260]
},'Không. Tăng số bản giữ nguyên câu hỏi “bản ấy viết gì?”. Trình tự bổ sung thông tin về thứ tự, còn tính đặc hiệu phân tích trả lời tín hiệu có thực sự thuộc đối tượng cần xét hay không.')
plate('CH3469/2.2','Hai chữ RT và q trả lời hai câu khác nhau','Reverse transcription and real-time monitoring','Trong ngữ cảnh dùng RT cho reverse transcription, một báo cáo ghi RT-PCR đã đủ khẳng định theo dõi tín hiệu trong thời gian thực chưa?',[
 ['Có nêu phiên mã ngược?',['Không','Có'],1],['Theo dõi tín hiệu',['Điểm cuối','Thời gian thực']]
],(r,q)=>{
 let labels=['PCR điểm cuối','qPCR','RT-PCR','RT-qPCR'];
 return [tx(233,24,'Điểm cuối',16,true)+tx(415,24,'Thời gian thực',16,true)+tx(63,87,'Không RT',16,true)+tx(63,173,'Có RT',16,true)+seq(4,j=>{let x=132+183*(j%2),y=45+86*Math.floor(j/2);return j===2*r+q?tagBox(x,y,172,66,labels[j],j,17)+rect(x+4,y+4,164,58,j,'none',6):ghost(rect(x,y,172,66,j),false,.38)+tx(x+86,y+39,labels[j],17,true)}),
 labels[2*r+q],
 (r?'RT nêu có phiên mã ngược. ':'Trong quy ước của hình, tên không có RT khi ví dụ không nêu phiên mã ngược. ')+(q?'qPCR chỉ nhóm theo dõi tín hiệu trong quá trình khuếch đại. Giá trị định lượng còn cần căn cứ của báo cáo.':'Kết quả được đọc ở điểm cuối. Cách viết tắt có thể khác giữa các tài liệu nên cần kiểm tra chú giải.'),218]
},'Chưa. RT mô tả phiên mã ngược. qPCR mô tả theo dõi tín hiệu theo thời gian thực trong quy ước đang dùng. Hai thông tin cùng xuất hiện trong RT-qPCR. Khi một tài liệu dùng RT theo nghĩa khác, chú giải của tác giả là căn cứ.')
plate('CH3469/2.3','Một dải có thể che bao nhiêu thành phần?','Co-migration and apparent size','Hai dạng có cùng vị trí biểu kiến và cường độ cộng lại đúng bằng một dạng duy nhất. Chỉ dựa vào hình dải có tách được hai lời giải thích?',[
 ['Mô hình bên dưới',['Một dạng','Hai dạng trùng','Hai dạng tách']]
],i=>{
 let arr=i===0?[[106,1]]:i===1?[[106,.55],[106,.45]]:[[90,.55],[137,.45]];
 let s=rect(28,35,179,161,1,washes[1])+seq(5,j=>line(44,54+j*26,99,54+j*26,1,false,5))+((i===1?[[106,1]]:arr).map(([y,z])=>line(134,y,191,y,0,false,z*12)).join(''))+tx(74,22,'Mốc',15,true)+tx(159,22,'Ảnh',15,true);
 s+=tx(364,22,'Mô hình giải thích',15,true)+line(225,106,488,106,2,true,1)+arr.map(([y,z],j)=>ring(307+j*124,y,21,j)+vt(307+j*124,y+6,pc(z),j,14)).join('');
 return [s+tx(260,225,'Bề dày tượng trưng cho cường độ trong hình.',15),
 i===0?'Một dải · một thành phần giả định':i===1?'Một dải · hai thành phần giả định':'Hai dải được phân giải',
 ['Một dạng đóng góp 100% tín hiệu của dải. Đổi sang giả thuyết hai dạng trùng để so ảnh.','Trong mô hình cộng tuyến tính, 55% + 45% cho cùng tín hiệu 100% ở cùng vị trí. Hai lời giải thích cho ảnh giống nhau.','Khi hai vị trí biểu kiến tách biệt trong ảnh có thể thấy hai dải. Mốc cung cấp điểm so sánh về độ di chuyển, chưa xác nhận danh tính.'][i]]
},'Không tách được chỉ từ ảnh giả định đó. Một dải cho biết có tín hiệu tại vùng quan sát, còn số loại phân tử có thể lớn hơn số dải. Cùng độ linh động cũng chưa bảo đảm cùng trình tự.')
plate('CH3469/2.4','Nhìn thấy và đo được là hai mốc','Detection, quantitation and saturation','Một đồ thị báo có tín hiệu từ mức 2, định lượng tin cậy từ mức 4 đến 8. Một mẫu ở mức 3 nên được mô tả thế nào theo quy ước này?',[
 ['Mức quy ước trên biểu đồ',0,12,3,1,'']
],x=>{
 let y=v=>183-17*Math.min(v,8),a=x<2?0:x<4?1:x<=8?2:3;
 return [rect(189,27,140,156,0,washes[0],0)+vplot([[49,183],[329,47],[469,47]],1,3)+line(49,183,469,183,1)+seq(7,j=>tx(49+70*j,207,2*j,15,true))+[2,4,8].map((k,j)=>line(49+k*35,30,49+k*35,183,j,true)+vt(49+35*k,21,['Thấy','Đo','Trần'][j],j,15)).join('')+dot(49+35*x,y(x),7,3)+tx(260,236,'Ngang · mức quy ước     Dọc · tín hiệu',15),
 ['Dưới mốc phát hiện','Phát hiện, chưa đủ định lượng','Trong khoảng định lượng của ví dụ','Vượt khoảng, tín hiệu bị chặn trên'][a],
 'Hình dùng đường đáp ứng lý tưởng để minh họa thuật ngữ. '+['Chưa phát hiện không đồng nghĩa vắng tuyệt đối.','Có thể ghi nhận dấu hiệu nhưng không dùng giá trị này như một số đo chính xác.','Mô hình gán khoảng 4 đến 8 là miền số đo được chấp nhận.','Cùng độ cao có thể ứng với nhiều mức đầu vào. Không thể suy ngược duy nhất từ đoạn nằm ngang.'][a],253]
},'Theo giả định, mức 3 nằm giữa hai mốc nên báo có tín hiệu nhưng dưới giới hạn định lượng. Đây là hình học của một thang đo giả định, không phải ngưỡng cho phép thử thực tế.')


plate('CH3469/3.1','Cùng chữ “dòng” nhưng đang đếm cái gì?','Molecular, cellular and organismal clones','Một tài liệu ghi “ba dòng”, tài liệu khác ghi “ba bản của cùng phân tử”. Có thể gộp thành sáu tế bào không?',[
 ['Danh từ đi kèm',['Phân tử','Tế bào','Cơ thể','Tái tổ hợp']]
],i=>{
 let glyph=(x,y)=>[ring(x,y,22,0,'none',4),ring(x,y,24,1)+ring(x-6,y+3,9,1),ink('M'+x+' '+(y+24)+' v-47 m0 19 q-28 -2 -23 -18 q22 -2 23 18 m0 -6 q20 -22 24 -7 q-7 12 -24 7',0,3,washes[0]),line(x-30,y,x,y,1,false,9)+line(x,y,x+30,y,3,false,9)][i];
 return [glyph(260,45)+seq(3,j=>line(260,76,94+166*j,117,i,true)+glyph(94+166*j,149))+tx(260,213,i===3?'Hai màu chỉ hai nguồn đoạn trong cùng cấu trúc.':'Sơ đồ chung nguồn gốc, không theo tỷ lệ.',15),
 ['Các bản phân tử','Các tế bào cùng nguồn','Các cơ thể trong mô hình','Nguồn của từng phần DNA'][i],
 ['Một dòng phân tử nói tới những bản có chung nguồn ở cấp phân tử. Số bản không tự cho số tế bào.','Ba biểu tượng dưới có chung tổ tiên tế bào. Chung nguồn không bảo đảm mọi trạng thái biểu hiện mãi giống nhau.','Hình cây biểu diễn cá thể. Có chung nguồn di truyền vẫn có thể khác kiểu hình do môi trường và quá trình phát triển.','“Tái tổ hợp” nói tới cấu trúc có các phần từ những nguồn được ghép trong cùng phân tử. Từ này không cho biết có bao nhiêu bản phân tử đang được đếm.'][i],232]
},'Không. Đơn vị ở hai mệnh đề khác nhau, và từ “dòng” còn thiếu cấp tổ chức. Trước khi cộng phải xác định đối tượng, phạm vi và quan hệ giữa hai tập.')
plate('CH3469/3.2','Tên enzyme báo loại quan hệ nào?','Classes of DNA enzymes','Trong một câu mô tả, hai từ “bên trong” và “ở đầu mút” phân biệt cặp thuật ngữ nào? Có phân biệt được hai loại tạo liên kết bằng vị trí này không?',[
 ['Thuật ngữ',['Endonuclease','Exonuclease','Ligase','Polymerase']]
],i=>{
 let s=seq(10,j=>{let active=i===0?j===4||j===5:i===1?j===0||j===9:i===2?j===3||j===4:j===8;return ghost((j<9?line(53+46*j,94,53+46*(j+1),94,1,false,3):'')+ring(53+46*j,94,16,active?3:1),active,.5)});
 if(i===3)s+=seq(10,j=>dot(53+46*j,137,6,0))+line(53,137,467,137,0);
 return [s+tx(261,30,['Nội phần','Đầu mút','Liên kết giữa các đoạn','Liên hệ với khuôn'][i],18,true)+tagBox(30,174,460,49,['Endo · trong chuỗi','Exo · từ đầu chuỗi','Ligase · nối cộng hóa trị','Polymerase · tổng hợp theo khuôn'][i],i),
 ['Phân giải từ bên trong','Phân giải từ đầu mút','Liên kết giữa các phần có sẵn','Tạo chuỗi theo thông tin khuôn'][i],
 ['“Endo” chỉ vị trí tác động bên trong chuỗi. Hai vòng tô đậm gợi phần bên trong, không biểu diễn vị trí đặc hiệu.','“Exo” chỉ hoạt động khởi từ đầu chuỗi. Sơ đồ đánh dấu hai đầu để định nghĩa đầu mút, không gán chiều cho một enzyme cụ thể.','DNA ligase liên quan nối cộng hóa trị tại chỗ gián đoạn thích hợp. Từ khóa là nối.','Ở đây xét DNA polymerase phụ thuộc DNA. Dãy chấm xanh tượng trưng vai trò thông tin của khuôn.'][i],238]
},'Endonuclease và exonuclease được phân biệt theo vị trí phân giải. Khi so ligase với polymerase cần chuyển sang bản chất của biến đổi, nối các phần và tổng hợp theo khuôn là hai ý khác nhau.')
plate('CH3469/3.3','Hình vòng có đủ để đặt tên?','Plasmid, bacteriophage and artificial chromosomes','Thấy một vòng DNA trong sơ đồ, có thể khẳng định tên họ vector và nguồn của nó không?',[
 ['Đọc chú giải',['Plasmid','Phage','BAC','YAC']]
],i=>{
 let a=[['Plasmid','Phân tử ngoài NST'],['Phage','Virus của vi khuẩn'],['BAC','Bacterial'],['YAC','Yeast']][i];
 let s=[ring(116,100,57,0,'none',6),ink('M116 23L156 47L156 91L116 112L76 91L76 47Z M116 112V158L83 179M116 158L148 179',1,4,washes[1]),ring(116,100,57,2,'none',6)+ink('M116 43A57 57 0 0 1 173 100',1,9),line(32,100,198,100,3,false,6)+seq(2,j=>rect(27+161*j,80,18,40,3))+ring(94,100,12,1)][i];
 return [s+tagBox(228,54,276,87,a,i,18)+tx(260,218,'Hình biểu trưng · NST là nhiễm sắc thể',15),a.join(' · '),
 ['Plasmid trong hình là phân tử ngoài nhiễm sắc thể dạng vòng thường thấy trên sơ đồ. Hình học đơn độc chưa định danh họ.','Tên phage chỉ virus của vi khuẩn. Hình có đầu và đuôi minh họa một kiểu hình, không mô tả mọi phage.','BAC viết tắt của bacterial artificial chromosome. Tên gợi bối cảnh vi khuẩn, còn hình tròn cũng có ở sơ đồ plasmid.','YAC viết tắt của yeast artificial chromosome. Hình thẳng minh họa tương quan với nhiễm sắc thể nhân thực.'][i],235]
},'Chưa đủ. Plasmid và BAC đều có thể được vẽ hình vòng trong bài nhập môn. Cần chú giải và bối cảnh của thuật ngữ. Phage là tên một nhóm virus, còn BAC và YAC là tên các họ nhiễm sắc thể nhân tạo.')
plate('CH3469/3.4','Cùng một vùng DNA, hai cách nối RNA','Alternative splicing and cDNA','Bấm vào một ô exon để tìm nó ở các hàng khác. Nếu dạng II không có exon 2 thì dữ liệu có bắt buộc DNA đã mất đoạn không?',[
 ['Tầng dữ liệu',['Vùng DNA','RNA dạng I','RNA dạng II','Đối chiếu'],3],
 ['Theo dõi một đoạn',['Cả ba exon','Exon 1','Exon 2','Exon 3'],0]
],(i,e)=>{
 const names=['DNA','RNA I','RNA II'],width=[120,60,150],c=[0,0,1,2];
 let s=tx(10,23,'Ví dụ ba exon  ·  số trong ô là độ dài trên một mạch',15,true,'start');
 s+=seq(3,j=>{
   let a=j===2?[1,3]:[1,2,3],y=43+79*j,active=j===i||i===3;
   let g=tx(10,33+y,names[j],16,true,'start')+line(100,y+27,j===0?491:100+a.length*100-6,y+27,1,j===0,3);
   for(let [k,v] of a.entries()){
    let x=100+k*(j===0?148:100),box=tagBox(x,y,94,54,['Exon '+v,String(width[v-1])],c[v],15);
    if(v===e)box+=rect(x-2,y-3,98,60,c[v],'none',9);
    g+='<g class="pick-piece" data-pick="1" data-value="'+v+'"><title>So exon '+v+' giữa ba hàng</title>'+box+'</g>';
   }
   if(j===0)for(let [p,z] of [300,200].entries())g+=vt(221+148*p,y+17,z,1,14);
   if(j>0)g+=vt(502,33+y,j===1?'330 nt':'270 nt',j===1?0:2,16,'end');
   return g+(active&&i!==3&&!e?rect(4,y-8,512,70,0,'none',8):'')
 });
 const base=['830 bp từ đầu exon 1 đến hết exon 3','RNA I có 330 nucleotide','RNA II có 270 nucleotide','Hai dạng RNA chênh nhau 60 nucleotide'];
 const desc=['Ba exon dài 120, 60 và 150, hai intron lần lượt dài 300 và 200 theo cách đếm trên một mạch. Tổng độ dài vùng DNA là 830 cặp base.','Bản RNA trưởng thành này giữ 120 + 60 + 150 = 330 nucleotide thuộc ba exon. Hai đoạn xen giữa đã vắng.','Dạng này có 120 + 150 = 270 nucleotide thuộc exon 1 và 3. Sự nối tắt qua exon 2 làm thay đổi thành phần của RNA.','Bài tính dùng ba exon, khác hình bốn exon trong giáo trình. Hai đoạn nét đứt là intron. Kích thước ô không biểu diễn chiều dài. Bấm vào exon để so giữa ba hàng.'];
 const why=['','Exon 1 có 120 nucleotide trên mỗi RNA. Ở dạng I nó nằm cạnh exon 2, còn ở dạng II nó nằm cạnh exon 3.','Exon 2 dài 60 nucleotide. Nó còn trong vùng DNA và RNA I. Chính phần 60 nucleotide này giải thích độ chênh giữa hai RNA.','Exon 3 có 150 nucleotide trên cả hai RNA. Nhìn khối ngay trước nó để phát hiện chỗ nối khác nhau.'];
 return [s+tx(10,292,'Nét đứt · intron      Ô liền · exon      Kích thước ô quy ước',15,false,'start'),e?'Exon '+e+' · '+(e===2?'riêng RNA I giữ đoạn này':'cả hai dạng RNA đều giữ')+' · '+width[e-1]+' nt':base[i],e?why[e]+' '+desc[i]:desc[i],310]
},'Không. Ở hai bản RNA, hai đoạn intron của mô hình không còn. Dạng II còn thiếu exon 2. Các RNA khác nhau có thể cùng xuất phát từ một vùng DNA. Số liệu chỉ tính các đoạn được vẽ, chưa kể phần nào khác.')

plate('CH3469/4.1','Cặp nhận biết và phần phát tín hiệu','Molecular recognition and reporter','Nếu hai báo cáo đều dùng cùng một màu để hiển thị tín hiệu, có thể kết luận chúng cùng nhận diện một loại phân tử?',[
 ['Cơ sở nhận biết',['Bổ sung','Epitope']],['Màu hiển thị',['Lam','Cam'],1]
],(i,j)=>{
 let k=j?3:1;
 let s=i?ink('M61 153 Q36 100 97 99 L115 73 L137 99 Q204 90 187 152 Q155 186 61 153Z',0,3,washes[0])+ink('M83 48L97 66L115 44L137 66L156 47 M115 44L115 26',1,5)+dot(115,23,10,k):seq(6,n=>ring(40+33*n,118,13,n%2)+ring(40+33*n,62,13,(n+1)%2)+line(40+33*n,79,40+33*n,103,2,true))+dot(219,41,10,k);
 return [s+tagBox(254,38,250,69,i?['Kháng thể','Vùng nhận diện']:['Acid nucleic','Quan hệ bổ sung'],0,17)+dot(276,148,10,k)+tx(295,154,'Nhãn tín hiệu',16,true,'start')+tx(260,213,'Ký hiệu minh họa mối quan hệ, không theo tỷ lệ.',15),
 i?'Nhận diện một epitope':'Nhận biết dựa trên tính bổ sung',
 (i?'Vùng tiếp xúc trên kháng nguyên là epitope. ':'Hai dãy ký hiệu minh họa quan hệ bổ sung của acid nucleic. ')+'Đổi màu nhãn chỉ đổi cách quan sát trên hình. Phần tạo tín hiệu và phần quyết định nhận biết có nhiệm vụ khác nhau.',233]
},'Không. Cùng một quy ước màu có thể biểu diễn các cơ sở nhận biết khác nhau. Muốn xác định phân tử đích phải xem chú giải về đối tượng và cơ chế nhận biết.')
plate('CH3469/4.2','Đọc dải hay đọc vị trí trong mô?','Blotting and in situ hybridization','Hai hình cùng mô tả RNA. Vì sao một hình dùng trục kích thước còn hình kia giữ đường viền tế bào?',[
 ['Chú giải ảnh',['Southern','Northern','Western','ISH'],1]
],i=>{
 let s=i<3?rect(19,16,221,172,1)+seq(6,j=>line(38,37+j*25,79,37+j*25,1,false,4))+[[54,80,80],[124,124,140],[56,145,98]][i].map((y,j)=>line(98+j*43,y,128+43*j,y,i,false,8)).join('')+tx(127,215,'Dải theo độ di chuyển',15,true):
 seq(12,j=>{let x=44+52*(j%4)+12*(Math.floor(j/4)%2),y=44+56*Math.floor(j/4);return ring(x,y,24,1)+ring(x,y,11,1,'none')+([2,5,6,9].includes(j)?dot(x+9,y-8,7,3):'')})+tx(134,215,'Tín hiệu trên mô',15,true);
 let a=[['Southern','DNA'],['Northern','RNA'],['Western','Protein'],['Lai tại chỗ','Ví dụ đích RNA']][i];
 return [s+tagBox(260,55,243,92,a,i,19),a.join(' · '),
 ['Southern gắn với đích DNA. Các vạch mốc ở trái chỉ giúp đọc vị trí tương đối.','Northern cho thông tin về dạng RNA theo độ di chuyển và tín hiệu. Hình không lưu tọa độ gốc từng tế bào.','Western thường đọc tín hiệu nhận diện protein. Vị trí dải là dữ liệu biểu kiến, không tự cho biết chức năng.','ISH giữ thông tin không gian ở tế bào hoặc mô. Ví dụ chọn RNA. Tùy câu hỏi, lai tại chỗ cũng có thể xét DNA.'][i],229]
},'Northern nhấn vị trí dải sau phân tách, ISH nhấn nơi có tín hiệu trong bối cảnh tế bào hoặc mô. Cùng tầng RNA nhưng hai câu hỏi khác nhau, kích thước biểu kiến và vị trí không gian.')
plate('CH3469/4.3','Đỉnh cao hay tổng diện tích?','Integrated signal','Một vùng rộng 20 đơn vị có độ cao 3. Vùng khác rộng 10 và cao 6. Nếu nền bằng 0 và tín hiệu đều, vùng nào có tổng lớn hơn?',[
 ['Bề rộng vùng B',5,40,10,5,' đv'],['Độ cao vùng B',1,8,6,1,' đv']
],(w,h)=>{
 let s=seq(2,j=>{let x=131+j*258,W=4*(j?w:20),H=17*(j?h:3);return line(x-106,176,x+106,176,1)+rect(x-W/2,176-H,W,H,j,washes[j],0)+vt(x,166-H,j?h:3,j,17)+tx(x,199,'Rộng '+(j?w:20),15,true)+vt(x,231,(j?'B · ':'A · ')+(j?w*h:60),j,17)});
 return [s,w*h===60?'Hai vùng có tổng bằng nhau':w*h>60?'B có tổng lớn hơn':'A có tổng lớn hơn',
 'Với hai hình chữ nhật trên cùng thang đo, tổng tích hợp bằng bề rộng nhân độ cao. A là 20 × 3 = 60. B là '+w+' × '+h+' = '+w*h+'. Vị trí của hai vùng trên hình chỉ để tách chúng ra.',248]
},'Hai tổng đều bằng 60. Chỉ so điểm sáng nhất sẽ bỏ qua bề rộng vùng. Tín hiệu tích hợp bằng nhau vẫn không chứng minh hai vùng có cùng danh tính phân tử.')
plate('CH3469/4.4','Một giá trị gộp che hai hướng thay đổi','Aggregate versus subgroup signals','Ở A, hai nhóm bằng nhau có tín hiệu 80 và 20. Ở B, mỗi nhóm đều có 50. Nếu đọc trung bình là 50, có thể nói hai nhóm nhỏ đều giống nhau?',[
 ['Tỷ trọng nhóm I trong cả A và B',0,100,50,10,'%'],['Chế độ',['Gộp','Tách nhóm'],0]
],(p,i)=>{
 let m=20+.6*p;
 return [(i?vchart(['A · I','A · II','B · I','B · II'],[80,20,50,50],' đv',100):vchart(['A · gộp','B · gộp'],[m,50],' đv',100))+vt(260,210,'Gộp với '+p+'% nhóm I · A = '+vf(m)+' · B = 50 · A − B = '+vf(m-50),0,16),
 'Tỷ trọng nhóm II là '+(100-p)+'%',
 'Tín hiệu trung bình A = 80 × '+p+'% + 20 × '+(100-p)+'% = '+vf(m)+'. B giữ nguyên 50 vì hai nhóm con cùng giá trị. So sánh trong hình ở cùng một tầng dữ liệu.',227]
},'Không. Ở tỷ trọng 50%, phần cao hơn 30 đơn vị của nhóm I bù cho phần thấp hơn 30 của nhóm II. Trung bình gộp che khác biệt, chưa đủ để suy ra đồng nhất ở mỗi nhóm hoặc ở tầng protein và chức năng.')


plate('CH3469/5.1','Số đoạn và độ dài là hai trục','Read length and throughput','Báo cáo A có 8 đoạn dài 5 ký hiệu. B có 2 đoạn dài 20. Cùng tổng số ký hiệu có đồng nghĩa cùng độ dài trung bình?',[
 ['Cách sắp 40 ký hiệu',['8 × 5','4 × 10','2 × 20']],['Đánh dấu',['Mỗi ký hiệu','Mỗi đoạn'],1]
],(i,j)=>{
 let n=8/2**i,w=40/n;
 let s=seq(n,k=>{let y=27+22*k;return tx(31,y+5,k+1,15,true,'end')+(j?rect(54,y-8,w*22,16,k%3,washes[k%3],4):seq(w,r=>dot(65+r*22,y,6,k%3)))});
 return [s+vt(263,233,n+' đoạn × '+w+' ký hiệu = 40 ký hiệu',1),
 'Độ dài trung bình '+w+' ký hiệu mỗi đoạn',
 'Mỗi hàng ứng với một đoạn đọc trong dữ liệu giả lập. Cách đọc song song nhấn số đoạn được ghi nhận, đọc dài nhấn độ dài mỗi đoạn. Một hệ có thể có cả hai đặc điểm. Chỉ sơ đồ này chưa xác định tên công nghệ.',250]
},'Không. Độ dài trung bình A là 40/8 = 5 và B là 40/2 = 20. Tên Sanger và Maxam–Gilbert còn gắn với lịch sử nguyên lý đo, không thể suy chỉ từ hai số trên.')
plate('CH3469/5.2','Hai chỗ trùng nhau trên một dòng ký hiệu','Reference and multi-mapping','Dòng tham chiếu ghi ○ △ □ ◇ ○ △ □ ☆. Nếu đoạn chỉ chứa ○ △ □ thì có mấy vị trí phù hợp hoàn toàn?',[
 ['Ký hiệu đã có',['○ △ □','○ △ □ ◇','○ △ □ ☆']]
],i=>{
 let ref=['○','△','□','◇','○','△','□','☆'],starts=i===0?[0,4]:i===1?[0]:[4];
 let s=ref.map((z,j)=>tx(49+60*j,25,j+1,15,true)+tagBox(22+60*j,38,54,50,z,1,22)).join('');
 s+=starts.map((a,k)=>seq(i?4:3,j=>line(49+60*(a+j),94,49+60*(a+j),120,k,true)+tagBox(22+60*(a+j),125,54,46,ref[a+j],k,22))+vt(84+60*a,203,'Từ vị trí '+(a+1),k,15)).join('');
 return [s,starts.length+' vị trí khớp trong mô hình',
 'Hàng trên là chuỗi tham chiếu ký hiệu hình học. Mỗi nhóm bên dưới biểu diễn một cách đặt cùng đoạn đã quan sát. '+(i?'Ký hiệu cuối khác giữa hai vùng lặp nên chỉ một cách đặt khớp trọn vẹn.':'Lặp lại cùng thông tin ba ký hiệu vẫn giữ hai cách giải thích.'),223]
},'Hai, bắt đầu tại 1 và 5. Hai cách đặt đều khớp trọn ba ký hiệu. Mô hình bỏ qua lỗi và khoảng trống để tách riêng sự mơ hồ do vùng lặp. Tham chiếu cũng chưa chắc trùng tuyệt đối với đối tượng thật.')
plate('CH3469/5.3','Kỳ vọng lỗi của hai nhóm chất lượng','Phred quality and expected errors','Trong 1.000 lời gọi có 200 ở Q20 và 800 ở Q30. Phải cộng xác suất hay lấy trung bình hai điểm rồi mới đổi?',[
 ['Số lời gọi ở Q20',0,1000,200,50,'']
],n=>{
 let a=n/100,b=(1000-n)/1000;
 return [tx(260,26,'1.000 lời gọi ký tự · mô hình đã hiệu chuẩn',16,true)+vstrip(15,42,490,45,[[n,0,'Q20'],[1000-n,1,'Q30']])+vt(12,120,'Q20 · '+n+' × 0,01 = '+vf(a),0,16,'start')+vt(508,120,'Q30 · '+(1000-n)+' × 0,001 = '+vf(b),1,16,'end')+vstrip(15,143,490,36,[[a,0,'Q20'],[b,1,'Q30']])+tx(260,208,'Trên · số lời gọi     Dưới · phần đóng góp vào kỳ vọng',15),
 'Tổng kỳ vọng '+vf(a+b,3)+' lỗi',
 'Q20 tương ứng xác suất lỗi 0,01 và Q30 là 0,001 theo mô hình Phred. Cộng xác suất từng lời gọi. Dải dưới chuẩn hóa theo tổng kỳ vọng, khác mẫu số với dải trên.',225]
},'Cộng được 200 × 0,01 + 800 × 0,001 = 2,8 lỗi kỳ vọng. Điểm Q dùng thang logarit nên đổi điểm trung bình về xác suất thường cho kết quả khác. Số lỗi thực tế là số nguyên và có thể khác kỳ vọng.')


plate('CH3469/6.1','Một cây loài và một cây gene','Gene tree and species tree','Trong cây loài, A gần B. Trong cây của một gene, A lại gần C. Có đủ căn cứ chọn duy nhất một lời giải thích là truyền ngang?',[
 ['Quan hệ trên cây gene',['A gần B','A gần C','B gần C'],1]
],i=>{
 let tree=(x,p,k,name)=>vt(x+101,22,name,k)+line(x,115,x+44,115,k)+line(x+44,77,x+44,168,k)+line(x+44,168,x+176,168,k)+line(x+44,77,x+98,77,k)+line(x+98,49,x+98,105,k)+seq(2,j=>line(x+98,49+56*j,x+176,49+56*j,k))+seq(3,j=>vt(x+200,[55,111,174][j],p[j],k,18))+dot(x+98,77,5,k);
 return [tree(22,'ABC',0,'Cây loài')+tree(287,['ABC','ACB','BCA'][i],1,'Cây một gene')+tx(260,217,'Chấm đặc · nút chung gần nhất của cặp phía trên',15),
 i?'Hai cây khác cách nhóm':'Hai cách nhóm trùng nhau',
 i?'Đọc nhánh có nút chung riêng, không chỉ nhìn thứ tự lá. Khác biệt có thể gợi lịch sử riêng của gene hoặc bất định trong suy luận cây.':'Hai cây cùng nhóm A với B. Kết quả tương thích truyền dọc trong mô hình, không chứng minh toàn bộ lịch sử chỉ có một cơ chế.',235]
},'Chưa đủ. Lịch sử một gene có thể khác cây loài vì nhiều lý do, kể cả sai số suy luận. Cần đánh giá độ tin cậy của cây và các giả thuyết cạnh tranh trước khi chọn nguyên nhân.')
plate('CH3469/6.2','Nguồn của khác biệt di truyền','Horizontal transfer and mutation','Một hình chỉ vẽ hai nhánh có chung đặc điểm. Nếu không có chú thích nguồn gốc, có thể gọi ngay tên cơ chế truyền ngang nào?',[
 ['Chú thích lịch sử',['DNA tự do','Vai trò phage','Tiếp xúc','Thay đổi nội tại']]
],i=>{
 let a=[['Biến nạp tự nhiên','DNA tự do'],['Tải nạp','Phage'],['Tiếp hợp','Tiếp xúc'],['Đột biến','Biến đổi di truyền']][i];
 let s=line(60,35,60,166,1,false,4)+line(60,60,133,126,1,false,3)+line(133,126,133,167,1,false,3)+line(60,74,205,128,1,false,3)+line(205,128,205,166,1,false,3)+seq(3,j=>ring(60+73*j,166,14,j?0:1))+vt(137,208,'Dấu hiệu chung',0,16);
 return [s+tagBox(247,41,258,62,a[1],2,17)+arrow(376,110,376,134,1)+tagBox(247,142,258,61,a[0],i,17),
 a[0]+' · '+a[1],
 ['Trong thuật ngữ tự nhiên, dấu hiệu phân loại là nguồn DNA tự do ngoài tế bào.','Trong nghĩa di truyền vi khuẩn, tên gọi gắn với vai trò của thực khuẩn thể.','Trong bộ thuật ngữ đang so, tiếp xúc trực tiếp giữa các tế bào là dấu hiệu của tiếp hợp.','Một đặc điểm mới cũng có thể phát sinh từ biến đổi vật chất di truyền trong dòng. Điều đó không đòi hỏi nguồn DNA từ dòng khác.'][i]+' Nhánh bên trái giữ nguyên để cho thấy hình giống nhau chưa xác định nguyên nhân.',226]
},'Chưa thể gọi tên. Hai nhánh giống nhau có thể phản ánh tổ tiên chung hoặc các lịch sử khác. Các ô bên phải là chú giải giả định bổ sung, không phải kết luận rút ra từ màu nhánh.')
plate('CH3469/6.3','Vùng nhân và nhân có màng','Nucleoid and nucleus','Vì sao sự hiện diện của DNA ở cả hai tế bào chưa trả lời được câu hỏi phiên mã và dịch mã có bị ngăn cách bởi màng nhân?',[
 ['Tô cấu trúc',['Vật chất di truyền','Màng nhân','Bào tương'],1]
],i=>{
 let s=rect(18,54,218,113,0,i===2?washes[0]:'none',54)+ring(388,110,92,0,i===2?washes[0]:'none')+ghost(ring(377,107,48,1,'var(--paper)',4)+ring(377,107,42,1,'none',1),i===1,.55);
 s+=seq(2,j=>ghost(sampled(65,t=>[j?377+24*Math.sin(17*t):124+56*Math.sin(15*t),107+24*Math.cos(22*t)],3,3.5),i===0,.52));
 s+=ghost(seq(5,j=>dot(51+37*j,145-j%2*65,4,0)+dot(322+j*32,169-j%2*5,4,0)),i===2,.4);
 return [s+vt(125,223,'E. coli · vùng nhân',0)+vt(392,223,'Nấm men · có nhân',1),
 ['Cả hai có DNA','Chỉ bên phải có màng nhân','Chấm biểu trưng ribosome bào tương'][i],
 ['Hình chỉ xét DNA chính của tế bào. Vị trí vật chất di truyền ở vi khuẩn được gọi là vùng nhân.','Vòng kép là màng bao nhân tế bào nấm men. Vùng nhân E. coli không có màng bao nhân tương đương.','Ở vi khuẩn, phiên mã và dịch mã có thể ghép đôi. Với gene trong nhân nấm men, phiên mã trong nhân và dịch mã ở bào tương thuộc hai khoang.'][i],242]
},'Cần xem tổ chức màng bao. DNA ở vùng nhân vi khuẩn và DNA trong nhân nấm men khác nhau về quan hệ không gian với ribosome. Hình lược bỏ bào quan và không dùng để so kích thước thật.')
plate('CH3469/6.4','Một giá trị gộp, nhiều cấu trúc quần thể','Population heterogeneity','Một báo cáo có tín hiệu trung bình 2 đơn vị trên mỗi cá thể. Nếu chỉ 5 trong 20 cá thể có tín hiệu, mỗi cá thể dương cần trung bình bao nhiêu để vẫn có mức gộp ấy?',[
 ['Cá thể có tín hiệu',['20','10','5','4'],2]
],i=>{
 const n=[20,10,5,4][i],v=40/n;
 let s=seq(20,j=>{let x=39+49*(j%10),y=54+69*Math.floor(j/10);return ring(x,y,20,j<n?0:1,j<n?washes[0]:'none')+vt(x,y+6,j<n?v:0,j<n?0:1,16)});
 return [s+vt(260,179,n+' × '+v+' = 40 đơn vị',0,18)+tx(260,213,'Tổng 40 ÷ 20 cá thể = 2 đơn vị mỗi cá thể',16),
 'Tỷ lệ có dấu chỉ '+pc(n/20),'Giữ tổng bằng 40 và cho các cá thể có tín hiệu đóng góp như nhau. Một số đo gộp còn thiếu thông tin về phân bố giữa cá thể, vị trí di truyền của dấu chỉ và sự duy trì qua thế hệ.',231]
},'Năm cá thể đóng góp 40 nên trung bình là 8 đơn vị mỗi cá thể dương. Cũng có thể cả 20 cá thể cùng có 2 đơn vị. Mức gộp giống nhau không phân biệt hai tình huống này.')


plate('CH3469/7.1','Kiểu hình có kể được lịch sử của giống?','Trait and breeding history','Hai cây có cùng màu quả nhưng hồ sơ hình thành giống khác nhau. Chỉ từ màu quả có thể gán nhãn “chuyển gene” cho một cây không?',[
 ['Hồ sơ mở thêm',['Quan sát','Lai hữu tính','Chọn lọc','Biến đổi gene']]
],i=>{
 let tree=(x)=>ink('M'+x+' 174 v-103 m0 40 q-65 1 -62 -51 q65 3 62 51 m0 19 q60 4 64 -55 q-59 0 -64 55',0,3,washes[0])+ring(x,45,24,3)+line(x-38,174,x+38,174,2,false,3);
 return [tree(99)+tree(421)+tagBox(182,47,156,82,[['Cùng màu','quả'],['Nguồn từ','bố và mẹ'],['Khác tần số','qua chọn lọc'],['Cần hồ sơ','phân tử']][i],i)+tx(260,214,'Cây A và cây B có cùng màu quả trong cả bốn hình.',15),
 ['Kiểu hình quan sát','Thông tin về bố mẹ','Thay đổi thành phần quần thể','Phân biệt hai thuật ngữ phân tử'][i],
 ['Màu là kiểu hình. Nhiều lịch sử di truyền và ảnh hưởng môi trường có thể cho cùng biểu hiện.','Lai hữu tính liên quan sự kết hợp thông tin di truyền qua sinh sản. Nhìn màu không cho biết phả hệ.','Chọn lọc nhân tạo liên quan sự đóng góp khác nhau của các cá thể vào thế hệ sau theo tiêu chí con người.','Chuyển gene nhấn vật liệu di truyền được đưa vào. Chỉnh sửa hệ gene nhấn thay đổi trong hệ gene và không tự đồng nghĩa còn gene ngoại lai trong sản phẩm cuối.'][i],231]
},'Không. Cần tách mô tả kiểu hình khỏi thông tin phả hệ và bằng chứng phân tử. Lai và chọn lọc có thể cùng có mặt trong lịch sử của một giống.')
plate('CH3469/7.2','Khác DNA hay khác biểu hiện?','Mosaicism and tissue-specific expression','Hai vùng mô có màu tín hiệu RNA khác nhau. Dữ liệu nào còn thiếu để gọi đó là thể khảm di truyền?',[
 ['Mô hình',['Đặc hiệu mô','Khảm giả định']],['Tầng xem',['DNA','RNA'],1]
],(i,j)=>{
 let s=seq(2,k=>{let x=23+250*k;return vt(x+108,27,'Mô '+(k?'B':'A'),k)+seq(12,n=>{let y=65+48*Math.floor(n/4),u=x+31+51*(n%4),v=j?(k===0):i&&k&&n%2===0;return ring(u,y,20,k)+vt(u,y+6,j?(v?'+':'−'):(v?'Y':'X'),v?3:1,17)})});
 return [s+tx(260,216,j?'Dấu + và − biểu diễn hai trạng thái tín hiệu RNA.':'X và Y là hai kiểu DNA ở vùng đang xét.',15)+tagBox(13,231,494,42,j?(i?'Khảm giả định · tín hiệu RNA vẫn như cũ':'Đặc hiệu mô · tín hiệu RNA vẫn như cũ'):i?'Khảm giả định · mô B có cả X và Y':'Đặc hiệu mô · hai mô cùng có X',i?2:0,15),
 j?'Hình RNA giống nhau trong cả hai mô hình':i?'Có hai dòng tế bào khác kiểu DNA':'Cùng kiểu DNA ở hai mô',
 'Giả định mọi tế bào bắt nguồn từ một hợp tử. '+(j?'Đổi mô hình khi đang xem RNA, rồi mở tầng DNA để tìm thêm bằng chứng.':i?'Trong mô B có cả X và Y, phù hợp khảm ở vùng đang xét. Chưa có thông tin về dòng sinh dục.':'Mô A và B cùng mang X tại vị trí đang xét. Khác RNA không đòi hỏi hai kiểu DNA tại vị trí này.'),284]
},'Cần chứng cứ về các dòng tế bào có kiểu DNA khác nhau trong cùng cá thể phát sinh từ một hợp tử. Khác mức RNA giữa hai mô có thể chỉ phản ánh điều hòa đặc hiệu mô. Dữ liệu soma chưa cho biết khả năng truyền cho thế hệ sau.')
plate('CH3469/7.3','Bốn ô xác suất và hai kiểu hình','Mendelian segregation','Hai bố mẹ đều Aa, mỗi loại giao tử có xác suất 1/2 và kết hợp độc lập. Vì sao có ba kiểu gene nhưng chỉ hai kiểu hình khi A trội hoàn toàn?',[
 ['Cách gộp',['Theo kiểu gene','Theo kiểu hình'],1],['Cỡ nhóm giả định',4,100,20,4,'']
],(i,n)=>{
 let s=seq(2,j=>tx(98+90*j,31,j?'a':'A',18,true)+tx(28,86+84*j,j?'a':'A',18,true))+seq(4,j=>tagBox(55+90*(j%2),44+84*Math.floor(j/2),86,79,[['AA','Aa','Aa','aa'][j],'25%'],i?(j===3?3:0):[0,1,1,3][j]));
 s+=i?tagBox(260,55,248,61,'Trội · '+3*n/4,0)+tagBox(260,130,248,61,'Lặn · '+n/4,3):['AA','Aa','aa'].map((t,j)=>tagBox(261,42+59*j,244,48,t+' · '+[n/4,n/2,n/4][j],[0,1,3][j])).join('');
 return [s+tx(260,236,'Cột phải · số kỳ vọng trong '+n+' cá thể',15),
 i?'Kiểu hình 3 : 1':'Kiểu gene 1 : 2 : 1',
 'Hai ô Aa có cùng kiểu gene vì chỉ khác nguồn giao tử mang A. '+(i?'AA và Aa cho cùng kiểu hình trội trong giả định.':'Xác suất AA và aa đều là 1/4, còn Aa là 1/2.')+' Số quan sát của một nhóm nhỏ có thể lệch khỏi kỳ vọng.',252]
},'Ba kiểu gene là AA, Aa, aa. Vì AA và Aa cho cùng kiểu hình khi trội hoàn toàn, cộng 1/4 + 1/2 = 3/4 cho kiểu hình trội. Mô hình còn giả định khả năng sống và ghi nhận như nhau.')
plate('CH3469/7.4','Khi hai đường biểu diễn cắt nhau','Genotype by environment interaction','A cao hơn B ở môi trường I. Có đủ căn cứ nói A cao hơn ở mọi môi trường nếu hai đường đổi thứ tự ở II?',[
 ['Giá trị A tại II',20,100,35,5,' đv'],['Giá trị B tại II',20,100,80,5,' đv']
],(a,b)=>{
 let y=v=>207-1.72*v;
 let s=tx(260,17,'Trục dọc · giá trị theo đơn vị quy ước',15,true)+seq(5,j=>line(112,y(20+j*20),434,y(20+j*20),1,true,1)+tx(61,y(20+j*20)+5,20+j*20,14,true,'end'))+seq(2,j=>{let l=j?40:70,r=j?b:a;return line(121,y(l),392,y(r),j,false,3)+dot(121,y(l),6,j)+ring(392,y(r),j?5:8,j,j?colors[j]:'none')+vt(101,y(l)+5,j?'B':'A',j,16)})+tx(121,212,'Môi trường I',16,true)+tx(392,212,'Môi trường II',16,true);
 return [s,'A − B ở I = 30 · ở II = '+(a-b),
 'Chênh lệch giữa hai giống đổi '+(a-b-30)+' đơn vị từ I sang II. '+(a-b===30?'Hai đoạn song song trên thang cộng này.':a===b?'Hai giá trị bằng nhau ở II. Chênh lệch từ 30 về 0.':a<b?'Hai giống đảo thứ tự, ví dụ rõ về tương tác.':'A vẫn cao hơn B nhưng chênh lệch ở II khác 30.')+' Đây là giá trị mô hình. Dữ liệu thật còn cần đánh giá bất định.',230]
},'Không. Với A = 35 và B = 80 tại II, thứ tự đảo và chênh lệch từ +30 thành −45. Kết luận phải gắn với môi trường và đặc điểm đã quan sát. Hai điểm không mô tả mọi môi trường trung gian.')


plate('CH3469/8.1','Lượng protein là số còn lại tại một thời điểm','Protein turnover','Hai mô đều có 50 đơn vị protein đầu kỳ. Một mô tạo 20 và mất 20, mô kia tạo 5 và mất 5. Nhìn số cuối kỳ có biết tốc độ luân chuyển?',[
 ['Tổng được tạo thêm',0,40,20,5,' đv'],['Tổng bị mất',0,40,20,5,' đv']
],(a,b)=>{
 let c=50+a-b;
 let s=seq(4,j=>{let l=[0,50,50+a-b,0][j],h=[50,a,b,c][j],x=29+124*j;
 return (h?rect(x,192-(l+h)*1.6,85,h*1.6,j):'')+vt(x+42,182-(l+h)*1.6,(j===1?'+':j===2?'−':'')+h,j,17)+tx(x+42,218,['Ban đầu','Tạo thêm','Mất đi','Còn lại'][j],15,true)})+line(18,192,502,192,1);
 return [s,'50 + '+a+' − '+b+' = '+c+' đơn vị',
 'Giả định không có nguồn khác. Hai cột giữa biểu diễn lượng thay đổi trong cùng khoảng thời gian. '+(c===50?'Lượng cuối bằng lượng đầu, dù các quá trình có thể vẫn diễn ra.':'Chênh lệch ròng khác 0 do hai lượng không bằng nhau.')+' Lượng RNA riêng lẻ chưa cho biết cân bằng này.',235]
},'Cả hai mô đều còn 50. Luân chuyển khác nhau nhưng thay đổi ròng đều bằng 0. Cần phân biệt lượng hiện có, lượng được tạo và lượng mất trong khoảng thời gian xét.')
plate('CH3469/8.2','Quan hệ giữa thay đổi và nghĩa của một nhóm','Synonymous, missense, nonsense and frameshift','Trong mô hình đọc từng nhóm ba ký hiệu, việc đổi một ký hiệu có luôn làm ranh giới của mọi nhóm phía sau dịch đi?',[
 ['Quan sát',['Đồng nghĩa','Sai nghĩa','Vô nghĩa','Lệch khung']]
],i=>{
 let labels=[['α','β','γ','δ'],['α','χ','γ','δ'],['α','Dừng','',''],['α','?','?','?']][i];
 let row=(y,d)=>seq(4,j=>{let x=17+125*j,k=d&&j===1?3:1;return ghost(rect(x,y,111,78,k)+seq(3,n=>dot(x+25+n*30,y+20,7,d&&(j===1&&n===0||i===3&&j>0)?3:1))+vt(x+55,y+62,d?labels[j]:'αβγδ'[j],k,17),!(d&&i===2&&j>1),.25)});
 return [row(14,0)+row(125,1)+(i===3?arrow(152,112,184,112,3):'')+tx(260,234,'Ký hiệu giả định · trên là mốc, dưới là trường hợp xét',15),
 ['Cùng nghĩa của nhóm thứ hai','Nghĩa nhóm thứ hai đã đổi','Có dấu dừng sớm','Ranh giới phía sau thay đổi'][i],
 ['Một thay đổi ở mức chữ có thể vẫn cho cùng amino acid. Thuật ngữ đồng nghĩa chỉ xét mức mã hóa này.','Amino acid tại một vị trí thay đổi. Hình không kết luận tác động chức năng của thay đổi.','Ô thứ hai là tín hiệu kết thúc sớm. Các nhóm sau không được dịch tiếp trong mô hình.','Dấu hỏi nhắc rằng việc đọc từ chỗ đổi khung trở đi đã khác cách chia nhóm. Chấm chỉ là ký hiệu cho vị trí, không phải trình tự thật.'][i],249]
},'Không. Phép thay thế một ký tự giữ nguyên số ký tự và ranh giới nhóm trong mô hình này. Lệch khung liên quan thay đổi cách chia nhóm ba từ một vị trí, nên ảnh hưởng có thể lan tới nhiều nhóm về sau.')
function genFold(x,y,k=0){
 return ink('M'+(x-67)+' '+(y+7)+' c18 -71 83 -65 68 -14 s-73 -4 -32 -26 s89 121 98 54 s-81 -6 -59 26 s7 -75 55 -91',k,5)
}
plate('CH3469/8.3','Từ chuỗi đơn đến phức hợp','Levels of protein structure','Hai tiểu đơn vị cùng loại liên kết trong một phức hợp. Có cấu trúc bậc bốn dù hai chuỗi có cùng trình tự không?',[
 ['Bậc cấu trúc',['Một','Hai','Ba','Bốn'],3]
],i=>{
 let s=[seq(14,j=>line(48+30*j,99,78+30*j,99,1,false,3))+seq(15,j=>ring(48+30*j,99,11,j%4)),sampled(210,t=>[54+400*t+16*Math.cos(50*t),98+48*Math.sin(50*t)],0,5),genFold(260,102),genFold(192,102)+genFold(328,102,1)][i];
 return [s+vt(260,199,['Thứ tự dọc chuỗi','Sắp xếp cục bộ','Dạng ba chiều một chuỗi','Tổ chức nhiều chuỗi'][i],i,18)+tx(260,232,'Biểu diễn giản lược, không theo tỷ lệ phân tử.',15),
 ['Bậc một','Bậc hai','Bậc ba','Bậc bốn'][i],
 ['Đọc theo trật tự các amino acid trong chuỗi. Màu chỉ để phân biệt đơn vị liền kề.','Đường xoắn gợi một dạng cấu trúc cục bộ. Một protein cũng có thể có các đoạn phiến và các đoạn nối.','Theo liên tục một nét để nhận ra một chuỗi gấp trong không gian. Nhiều miền trong cùng chuỗi chưa tạo bậc bốn.','Hai nét khác màu tượng trưng hai chuỗi có thể giống nhau. Điểm cốt lõi là cách các tiểu đơn vị liên hệ trong phức hợp.'][i],249]
},'Có. Phức hợp của hai chuỗi giống nhau vẫn có tổ chức giữa các tiểu đơn vị. Phân biệt số chuỗi với số loại chuỗi. Một chuỗi gấp lại có thể có nhiều miền nhưng vẫn chỉ là một chuỗi.')
plate('CH3469/8.4','Mẫu số của ba chỉ số chất lượng','Mass fraction, specific activity and recovery','Một báo cáo có 40 mg protein đích, 100 mg protein tổng và 120 đơn vị hoạt tính trên mức ban đầu 200. Chỉ số nào không đổi khi chỉ thay con số protein tổng?',[
 ['Protein tổng trong bảng',40,200,100,10,' mg']
],m=>{
 let s=vstrip(28,44,464,44,[[40,0,'Đích'],[m-40,1,'Khác']])+tx(260,27,'Tổng '+m+' mg, trong đó 40 mg là protein đích',16,true)+tagBox(9,113,161,96,['Tinh khiết',pc(40/m),'theo khối lượng'],0,15)+tagBox(179,113,161,96,['Hoạt tính riêng',vf(120/m,3)+' U/mg','protein tổng'],1,15)+tagBox(349,113,161,96,['Thu hồi','120 / 200','60% hoạt tính'],2,15);
 return [s,'Thu hồi giữ nguyên 60%','Giữ khối lượng đích và hai giá trị hoạt tính cố định trong ví dụ toán học. Hai chỉ số đầu cùng chia cho '+m+' mg. Chỉ số thu hồi dùng hoạt tính ban đầu làm mẫu số. U là đơn vị hoạt tính trong cùng hệ đo.',227]
},'Thu hồi vẫn 120/200 = 60%. Ở mốc 100 mg, độ tinh khiết là 40% và hoạt tính riêng là 1,2 U/mg protein tổng. Ba con số mô tả ba quan hệ khác nhau, không thể thay thế lẫn nhau.')


plate('CH3469/9.1','Chứng cứ nào trả lời đúng câu hỏi?','Morphological, molecular and functional evidence','Một dấu hiệu hình thái và một tín hiệu acid nucleic cùng được báo cáo. Muốn kết luận về chức năng còn thiếu loại dữ liệu gì?',[
 ['Thông tin trực tiếp',['Hình thái','Miễn dịch','Acid nucleic','Chức năng']]
],i=>{
 let glyph=[ring(119,102,55,0)+ring(94,87,18,0)+ring(141,119,12,0),seq(3,j=>ink('M'+(63+55*j)+' 144v-44l-19 -26m19 26l19 -26',1,5)),seq(2,j=>sampled(51,t=>[38+165*t,104+32*Math.sin(t*10+Math.PI*j)],j,4)),vplot([[39,154],[69,147],[99,129],[129,84],[159,59],[198,47]],3,4)+line(35,27,35,162,1)+line(35,162,202,162,1)][i];
 let a=[['Nhìn thấy gì?','Cấu trúc quan sát'],['Dấu nhận diện nào?','Tín hiệu gắn kết'],['Tìm thấy thông tin gì?','Dấu phân tử'],['Đặc tính nào đã đo?','Đáp ứng chức năng']][i];
 return [glyph+tagBox(232,45,276,110,a,i,17)+tx(260,213,'Mỗi loại dữ liệu có phạm vi kết luận riêng.',15),
 a[1],['Hình thái có thể gợi một nhóm đối tượng. Những đối tượng khác nhau có thể cùng đặc điểm quan sát được.','Dữ liệu miễn dịch dựa vào nhận diện phân tử. Tín hiệu có thể liên quan nhận diện chéo.','Có dấu acid nucleic không tự xác nhận còn hoạt tính hoặc khả năng sống.','Chỉ số chức năng chỉ trả lời cho tiêu chí được định nghĩa và bối cảnh đã đánh giá. Đường vẽ là biểu tượng, không có thang số.'][i],230]
},'Cần kết quả đo trực tiếp đặc tính chức năng đang được hỏi hoặc bằng chứng đã được xác nhận cho phép suy từ một chỉ dấu phù hợp. Hai dữ kiện về hình thái và phân tử chưa tự lấp được khoảng trống này.')
function geneTable(d,pick){
 let a=['TP','FP','FN','TN'];
 return tx(323,21,'Theo chuẩn tham chiếu',15,true)+vt(242,51,'Có',0,16)+vt(409,51,'Không',1,16)+tx(78,104,'Báo dương',16,true)+tx(78,180,'Báo âm',16,true)+seq(4,j=>{let x=164+j%2*165,y=63+Math.floor(j/2)*75,k=[0,3,3,1][j];return pick.includes(j)?tagBox(x,y,156,67,[a[j],String(d[j])],k,16)+(pick.length===1?rect(x+4,y+4,148,59,k,'none',6):''):ghost(rect(x,y,156,67,k),false,.36)+tx(x+78,y+27,a[j],16,true)+tx(x+78,y+50,d[j],16)})
}
plate('CH3469/9.2','Lần theo hàng và cột của một kết quả','Confusion matrix','Một trường hợp được xếp dương nhưng chuẩn tham chiếu xếp không có đặc điểm. Ghi thêm một đơn vị vào ô nào?',[
 ['Kết quả đọc',['Dương','Âm']],['Theo chuẩn',['Có','Không'],1]
],(i,j)=>{
 let t=2*i+j,d=[40,8,10,142],a=['Dương thật','Dương giả','Âm giả','Âm thật'];
 d[t]++;
 return [geneTable(d,[t])+tx(260,237,'Tổng sau khi thêm · 201 đối tượng',15),
 a[t]+' · '+['TP','FP','FN','TN'][t]+' tăng lên '+d[t],
 'Bắt đầu tại hàng '+(i?'âm':'dương')+' tính, sau đó đọc cột '+(j?'không có':'có')+' theo chuẩn. '+(i===j?'Hai phía trùng nhau.':'Hai phía khác nhau.')+' Các ô khác được giữ nguyên so với bảng gốc 200 trường hợp.',253]
},'Tăng FP từ 8 lên 9. Dương mô tả kết quả cần đánh giá, giả mô tả sự bất đồng với chuẩn. Nếu đổi vai trò hai nguồn, ý nghĩa của ô bất đồng cũng đổi.')
plate('CH3469/9.3','Đổi điều kiện, đổi đường bao mẫu số','Sensitivity, specificity and predictive values','Với 40 dương thật, 10 âm giả và 8 dương giả, xác suất dương khi có đặc điểm có bằng xác suất có đặc điểm khi dương?',[
 ['Câu hỏi',['Độ nhạy','Độ đặc hiệu','Dự báo dương','Dự báo âm']]
],i=>{
 let d=[40,8,10,142],p=[[0,2],[3,1],[0,1],[3,2]][i],a=d[p[0]],b=d[p[1]],r=[[158,57,168,154],[323,57,168,154],[158,57,333,79],[158,132,333,79]][i];
 return [geneTable(d,p)+rect(...r,2,'none',12)+tx(260,239,'Đường bao là nhóm dùng làm mẫu số.',15),
 ['Độ nhạy','Độ đặc hiệu','PPV','NPV'][i]+' = '+a+' / ('+a+' + '+b+') = '+pc(a/(a+b),2),
 ['Xuất phát từ cột có đặc điểm theo chuẩn. Đếm các kết quả dương trong cột đó.','Xuất phát từ cột không có theo chuẩn. Đếm các kết quả âm.','Xuất phát từ hàng dương. Đếm số có đặc điểm theo chuẩn trong hàng đó.','Xuất phát từ hàng âm. Đếm số không có đặc điểm theo chuẩn trong hàng đó.'][i],255]
},'Độ nhạy là 40/50 = 80%. PPV là 40/48 ≈ 83,33%. Cùng tử số mà điều kiện cho trước khác nhau. Muốn chọn đúng mẫu số, hãy đọc thành tiếng cụm sau chữ “trong số”.')
plate('CH3469/9.4','Tỷ lệ hiện có thay đổi giá trị dự báo','Prevalence and predictive value','Hai quần thể đều có 1.000 người, độ nhạy và độ đặc hiệu đều giả định 90%. PPV sẽ thế nào khi tỷ lệ hiện có giảm từ 50% xuống 10%?',[
 ['Tỷ lệ hiện có',1,99,10,1,'%']
],p=>{
 let d=[9*p,100-p,p,9*(100-p)];
 return [geneTable(d,[0,1])+tx(260,236,'Tổng 1.000 · độ nhạy và độ đặc hiệu giữ ở 90%',15),
 'PPV = '+d[0]+' / '+(d[0]+d[1])+' ≈ '+pc(d[0]/(d[0]+d[1]),2),
 'Theo chuẩn, có '+10*p+' trường hợp mang đặc điểm và '+10*(100-p)+' trường hợp không mang. Số dương giả bằng 10% của nhóm thứ hai. Hai chỉ số cố định là giả định để tách tác động của tỷ lệ hiện có.',252]
},'Ở 50%, PPV = 450/500 = 90%. Ở 10%, PPV = 90/180 = 50%. Mẫu chọn có chủ ý theo tình trạng có thể có tỷ lệ khác quần thể. Không nên chuyển nguyên PPV từ mẫu ấy sang đối tượng khác.')


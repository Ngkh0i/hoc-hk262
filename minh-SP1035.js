'use strict';

function viPerson(x,y,k=0,r=9){return ring(x,y-1.15*r,r*.83,k)+ink('M'+(x-1.27*r)+' '+(y+1.9*r)+' q0 -'+1.86*r+' '+1.27*r+' -'+1.86*r+' q'+1.27*r+' 0 '+1.27*r+' '+1.86*r+'Z',k,1.8,washes[k])}
function viBook(x,y,k=0){return ink('M'+x+' '+y+' q-33 -17 -62 -8v65q30 -8 62 7q31 -15 62 -7v-65q-31 -9 -62 8Z',k,2,washes[k])+line(x,y,x,y+64,k)+seq(3,j=>line(x-49,y+10+15*j,x-13,y+16+15*j,k)+line(x+13,y+16+15*j,x+49,y+10+15*j,k))}
plate('SP1035/1.1','Khoanh phạm vi trước khi định nghĩa','Scientific socialism in two senses','Đề hỏi vị trí của CNXH khoa học trong ba bộ phận cấu thành chủ nghĩa Mác – Lênin. Phải khoanh cả sơ đồ hay một bộ phận?',[
 ['Cách dùng trong câu',['Nghĩa rộng','Nghĩa hẹp','Phong trào','Chế độ'],1]
],i=>{
 let s=ghost(rect(8,9,504,129,1,'none')+vt(260,36,'Chủ nghĩa Mác – Lênin',1)+seq(3,j=>ghost(tagBox(20+163*j,51,154,71,[['Triết học','Mác – Lênin'],['Kinh tế chính trị','Mác – Lênin'],['CNXH','khoa học']][j],j,15),i!==1||j===2,.35)),i<2,.34);
 s+=ghost(seq(4,j=>viPerson(43+32*j,179,0,10))+tx(93,226,'Phong trào',16,true),i===2,.35)+ghost(tagBox(246,162,251,59,['Quan hệ và thiết chế','của một xã hội'],3,15),i===3,.36);
 return [s,['Toàn hệ thống ở góc nhìn của bài','Bộ phận lý luận chính trị – xã hội','Hoạt động thực tiễn của các lực lượng','Cách tổ chức đời sống xã hội'][i],
 ['Nghĩa rộng của CNXH khoa học trong giáo trình nhìn toàn bộ hệ thống lý luận từ câu hỏi về sự chuyển biến lên chủ nghĩa xã hội.','Nghĩa hẹp xác định đối tượng riêng của học phần trong hệ thống ba bộ phận.','Khi một câu kể các lực lượng tham gia hoạt động tập thể, nó có thể nói tới phong trào thực tiễn.','Khi một câu mô tả quan hệ xã hội và thiết chế, nó có thể đang nói về một chế độ.'][i],244]
},'Khoanh riêng bộ phận CNXH khoa học, tức nghĩa hẹp. Từ khóa “vị trí trong ba bộ phận” quyết định phạm vi. Nếu đề chuyển sang hoạt động tập thể hay tổ chức xã hội, phải xét nghĩa thực tiễn của thuật ngữ.')
plate('SP1035/1.2','Một trung tâm sản xuất qua ba lớp quan sát','Socialization of production','Tư liệu mô tả nhiều người cùng làm ra một tấm vải. Chừng đó đã nêu đủ hai vế của mâu thuẫn kinh tế cơ bản trong lý luận của chương chưa?',[
 ['Đoạn tư liệu đang đọc',['Phối hợp','Chiếm hữu','Phong trào']]
],i=>{
 let a=seq(5,j=>viPerson(42+j*44,63,0,11)+line(42+44*j,91,130,126,0))+tagBox(44,128,172,51,'Sản phẩm chung',0,16);
 let b=viPerson(399,48,3,13)+line(398,78,398,105,3)+tagBox(304,108,198,70,['Quyền định đoạt','tư liệu sản xuất'],3,16);
 return [ghost(a,i!==1,.39)+ghost(b,i===1,.35)+ghost(line(42,21,217,21,2,false,4)+tagBox(62,194,388,41,'Hành động chung có tổ chức',2),i===2,.38),
 ['Tính xã hội hóa của sản xuất','Hình thức chiếm hữu trong ví dụ','Đời sống chính trị – xã hội'][i],
 ['Nhiều công đoạn và người lao động phụ thuộc nhau. Đây là dữ kiện về tính chất của quá trình sản xuất.','Trong giả định của bài, tư liệu sản xuất chính thuộc sở hữu tư nhân tư bản chủ nghĩa. Cần đọc đồng thời với sự phối hợp lao động.','Khi người lao động tập hợp và nêu yêu cầu chung, tư liệu đã chuyển sang mô tả phong trào. Mức tổ chức cần bằng chứng riêng.'][i]]
},'Chưa. Mới thấy tính xã hội hóa của sản xuất. Theo giáo trình cần thêm vế chiếm hữu tư nhân tư bản chủ nghĩa về tư liệu sản xuất. Một sự bất đồng giữa hai cá nhân cũng không đại diện cho cả quan hệ này.')
plate('SP1035/1.3','Tiền đề nào trả lời câu hỏi nào?','Intellectual and scientific antecedents','Bài đọc nêu phê phán bất công xã hội và phác họa một cộng đồng lý tưởng. Dấu hiệu này gần dòng tư tưởng nào, và có phải một phát kiến của Mác và Ăngghen không?',[
 ['Từ khóa',['Biện chứng','Lao động và giá trị','Xã hội lý tưởng','Quy luật tự nhiên'],2]
],i=>{
 let a=[['Triết học','cổ điển Đức'],['Kinh tế chính trị','cổ điển Anh'],['CNXH không tưởng','phê phán'],['Khoa học','tự nhiên']];
 let s=seq(4,j=>ghost(tagBox(7+256*(j%2),14+84*Math.floor(j/2),249,70,a[j],j,16),j===i,.4));
 return [s+vt(260,209,i===3?'Nhóm tiền đề khoa học tự nhiên':'Một trong ba nguồn tư tưởng – lý luận',i,17),
 a[i].join(' '),['Trong khung bài học, phép biện chứng và quan niệm duy vật được bàn qua các đại biểu khác nhau của triết học Đức.','Câu hỏi về lao động, giá trị và phân phối gợi kinh tế chính trị cổ điển Anh. Phải phân biệt với học thuyết giá trị thặng dư của Mác.','Việc phê phán xã hội đương thời và mô tả xã hội lý tưởng là đóng góp của dòng không tưởng phê phán theo cách phân loại của giáo trình.','Các thành tựu về tế bào, chuyển hóa năng lượng và tiến hóa thường được xếp trong nhóm khoa học tự nhiên. Cần tách lịch sử phát triển tư tưởng khỏi mốc công bố một văn kiện.'][i],229]
},'Gần chủ nghĩa xã hội không tưởng phê phán. Đây là tiền đề tư tưởng được kế thừa có phê phán. Các phát kiến của Mác và Ăngghen thuộc câu hỏi khác. Không gộp nguồn có trước với kết quả lý luận mới.')
plate('SP1035/1.4','Ba câu hỏi và một văn kiện','Theoretical contributions and publication milestone','Trong bốn thẻ, thẻ nào đánh dấu sự ra đời công khai của học thuyết mà không được đếm thành phát kiến thứ tư?',[
 ['Đọc thẻ',['Lịch sử','Kinh tế','Chủ thể','Văn kiện'],3]
],i=>{
 let a=['Duy vật lịch sử','Giá trị thặng dư','Sứ mệnh của công nhân'];
 let s=seq(3,j=>ghost(vt(21,49+57*j,j+1,j,18)+tagBox(45,16+57*j,249,49,a[j],j,16),i===j,.45))+line(312,19,312,180,2,true)+ghost(viBook(412,55,3)+vt(412,157,'Tháng 2/1848',3,17),i===3,.42);
 return [s+tx(260,214,'Cột trái · phát kiến       Cột phải · mốc công bố',15),
 [...a,'Tuyên ngôn của Đảng Cộng sản'][i],
 ['Câu hỏi gốc là giải thích sự vận động của xã hội bằng điều kiện vật chất và quan hệ xã hội trong lịch sử như thế nào.','Câu hỏi kinh tế là cơ chế tạo và chiếm hữu giá trị thặng dư trong phương thức sản xuất tư bản chủ nghĩa theo Mác.','Câu hỏi chính trị – xã hội là lực lượng nào được học thuyết xác định có vai trò lịch sử và điều kiện thực hiện vai trò ấy.','Tháng 2/1848 là mốc công bố Tuyên ngôn được giáo trình dùng để đánh dấu sự ra đời của CNXH khoa học. Các lý luận còn tiếp tục phát triển sau mốc này.'][i],232]
},'Thẻ văn kiện. Ba thẻ kia gọi tên các phát kiến theo bố cục của chương. Đừng hiểu mốc 1848 là năm mọi công trình kinh tế học của Mác đã hoàn thành.')
plate('SP1035/1.5','Một nhận định cần loại chứng cứ nào?','Historical, logical and survey methods','Bạn phỏng vấn 12 người tại một xưởng về lịch sử nghề. Dữ liệu này có tự đủ để kết luận tỷ lệ chung của mọi xưởng trong thành phố?',[
 ['Câu hỏi nghiên cứu',['Khi nào?','Vì sao liên hệ?','Bao nhiêu?','Kinh nghiệm gì?']]
],i=>{
 let a=['Tiến trình theo thời gian','Mối liên hệ bản chất','Tỷ lệ trong mẫu','Tổng kết thực tiễn'];
 let s=[line(39,106,460,106,1)+seq(4,j=>dot(56+132*j,106,8,1)+vt(56+132*j,78,'Mốc '+(j+1),1,16)),
 ring(145,103,74,0,'none')+ring(244,103,74,1,'none')+vt(194,107,'?',3,22)+arrow(328,103,394,103,2)+vt(447,108,'Lý giải',2,16),
 seq(12,j=>viPerson(96+65*(j%6),69+67*Math.floor(j/6),j<9?0:1,12)),
 seq(3,j=>tagBox(8+172*j,26,158,55,'Trường hợp '+(j+1),j,15)+line(87+j*172,81,260,124,j))+tagBox(127,124,266,55,'Điều kiện chung và riêng',1,16)][i];
 return [s+vt(260,215,a[i],i,18),a[i],
 ['Xếp tư liệu theo mốc, xác định nguồn và bối cảnh của từng lời kể.','Phương pháp logic tìm quan hệ có tính hệ thống. Hai sự kiện cùng xuất hiện chưa đủ để suy nguyên nhân.','Giả sử 9 trong 12 người nêu một ý kiến. Có thể báo 75% trong mẫu này. Muốn suy rộng cần xem cách chọn mẫu và quần thể đích.','Đối chiếu nhiều trường hợp để rút kinh nghiệm. Phải nêu điều kiện có thể áp dụng và điểm khác bối cảnh.'][i],234]
},'Chưa. Các phỏng vấn có thể giúp hiểu một trường hợp và hình thành giả thuyết. Một mẫu ở một xưởng chưa đại diện cho mọi xưởng. Ngoài ra, đếm ý kiến người lao động và đếm tỷ lệ xưởng là hai đơn vị phân tích khác nhau.')


plate('SP1035/2.1','Một chức danh chưa nói hết vị trí xã hội','Labor process and relations of production','Một kỹ thuật viên giám sát dây chuyền tự động, nhận lương nhưng chưa biết người này có quyền sở hữu và chi phối gì. Còn thiếu thông tin nào trước khi phân loại theo chương?',[
 ['Mảnh hồ sơ',['Làm gì?','Trong quan hệ nào?','Ghép hai mặt']]
],i=>{
 let s=viPerson(260,73,1,21)+ghost(tagBox(8,132,236,76,['Giám sát dây chuyền','Sản xuất công nghiệp'],0,16)+arrow(233,101,149,128,0),i!==1,.4)+ghost(tagBox(274,132,238,76,['Sở hữu và chi phối','Quan hệ lao động'],3,16)+arrow(286,101,375,128,3),i!==0,.4);
 return [s+tx(260,235,'Cùng một người, hai nhóm câu hỏi',15),
 ['Phương thức lao động','Vị trí trong quan hệ sản xuất','Đối chiếu hai phương diện'][i],
 ['Người lao động có thể vận hành hay tham gia gián tiếp vào quá trình sản xuất công nghiệp. Công việc trí óc không tự loại người đó khỏi phạm vi đang xét.','Trong bối cảnh chủ nghĩa tư bản của giáo trình, cần xem quan hệ với tư liệu sản xuất chủ yếu và việc bán sức lao động.','Một tên chức danh hoặc mức lương đơn độc còn thiếu bối cảnh. Cần kết hợp hoạt động lao động, quan hệ với tư liệu sản xuất và chế độ xã hội đang được xét.'][i],252]
},'Đã biết một phần phương thức lao động. Còn thiếu vị trí trong quan hệ sản xuất, nhất là quyền đối với tư liệu sản xuất chủ yếu trong bối cảnh được hỏi. Phải tách câu mô tả nghề khỏi kết luận về giai cấp.')
plate('SP1035/2.2','Đọc ba mục tiêu trong cùng một kế hoạch','Dimensions of a historical mission','Một lớp học nghề vừa nâng năng lực sản xuất vừa hình thành tác phong hợp tác. Phải chọn duy nhất một nội dung cho toàn bộ lớp học không?',[
 ['Tìm dấu hiệu',['Kinh tế','Chính trị – xã hội','Văn hóa – tư tưởng']]
],i=>{
 let a=[['Năng lực','sản xuất'],['Tham gia','quyết định'],['Chuẩn mực','hợp tác']];
 let s=seq(3,j=>{let x=[110,410,260][j],y=[72,72,176][j];return ghost(line(260,93,x,y,j)+ring(x,y,59,j)+vt(x,y-4,a[j][0],j,15)+vt(x,y+17,a[j][1],j,15),j===i,.46)})+viPerson(260,66,1,12);
 return [s,['Nội dung kinh tế','Nội dung chính trị – xã hội','Nội dung văn hóa – tư tưởng'][i],
 ['Nếu đề nhấn người lao động làm chủ kỹ năng và tham gia phát triển lực lượng sản xuất, chi tiết đó thuộc mặt kinh tế.','Nếu đề nhấn vai trò trong tổ chức và thực hiện quyền lực chính trị, trọng tâm chuyển sang mặt chính trị – xã hội. Một góp ý chuyên môn riêng lẻ chưa đủ phản ánh nội dung này.','Nếu đề nhấn giá trị, ý thức và chuẩn mực ứng xử, chi tiết đó được đọc ở mặt văn hóa – tư tưởng.'][i]+' Ba vòng là ba mặt trong cách trình bày của môn.',246]
},'Không. Một hoạt động thực tế có thể biểu hiện nhiều nội dung. Nếu đề chỉ hỏi tác phong hợp tác, chọn bình diện văn hóa – tư tưởng. Nếu hỏi năng lực sản xuất, chọn kinh tế. Cần bám đúng chi tiết được gạch dưới.')
plate('SP1035/2.3','Từ khả năng khách quan tới điều kiện thực hiện','Objective position and subjective conditions','Một địa phương tăng mạnh số công nhân trong các ngành công nghiệp. Có thể từ một số đếm kết luận mọi điều kiện chủ quan đã chín muồi?',[
 ['Dữ kiện nổi bật',['Địa vị','Trưởng thành','Lãnh đạo','Liên minh']]
],i=>{
 let a=[['Sản xuất xã hội hóa','Địa vị kinh tế'],['Trình độ và ý thức','của công nhân'],['Vai trò lãnh đạo','của Đảng Cộng sản'],['Phối hợp với','lực lượng khác']];
 let s=ghost(tagBox(8,75,197,78,a[0],0),i===0,.45)+line(220,18,220,213,1,true)+seq(3,j=>ghost(tagBox(239,8+74*j,271,63,a[j+1],j+1,15),i===j+1,.4));
 return [s+vt(105,189,'Khách quan',0,15)+vt(371,247,'Điều kiện chủ quan',1,15),
 ['Cơ sở của khả năng','Năng lực của bản thân giai cấp','Nhân tố tổ chức chính trị','Quan hệ với các lực lượng lao động'][i],
 ['Giáo trình lý giải vai trò lịch sử từ địa vị trong nền sản xuất công nghiệp mang tính xã hội hóa.','Số lượng, trình độ nghề nghiệp và nhận thức chính trị là các mặt của sự trưởng thành. Một chỉ số không thể đại diện tất cả.','Theo học thuyết trong chương, vai trò lãnh đạo của Đảng Cộng sản là nhân tố chủ quan quan trọng nhất.','Liên minh với nông dân, trí thức và các lực lượng thích hợp được xét như điều kiện thực hiện những mục tiêu xã hội chung.'][i],263]
},'Không. Tăng về số lượng mới là một chỉ báo. Còn cần thông tin về năng lực, ý thức, tổ chức lãnh đạo và liên minh. Tách nguyên nhân của khả năng lịch sử theo lý luận khỏi các điều kiện để khả năng ấy thành hiện thực.')
plate('SP1035/2.4','Cổ phần nhỏ và quyền quyết định','Occupational change and control rights','Một lao động có thu nhập khá, bằng kỹ sư và một số cổ phần nhỏ. Có thể đồng nhất ba dữ kiện đó với quyền chi phối doanh nghiệp không?',[
 ['Thông tin đang xét',['Trình độ','Thu nhập','Cổ phần','Quyền quyết định']]
],i=>{
 let a=[['Kỹ năng','Trí thức hóa'],['Mức sống','Thu nhập'],['Tài sản','Phần sở hữu'],['Quản trị','Quyền chi phối']];
 let s=seq(4,j=>ghost(tagBox(10+254*(j%2),15+93*Math.floor(j/2),244,78,a[j],j,16),j===i,.45));
 return [s+tx(260,222,'Một hồ sơ cá nhân · bốn nhóm chỉ báo',15),
 a[i].join(' · '),['Cần xem nội dung lao động và mức sử dụng tri thức. Bằng cấp là một chỉ báo, chưa thể hiện toàn bộ công việc.','Mức sống khá hơn có thể liên quan biểu hiện trung lưu hóa. Chưa thể suy quyền quyết định tư liệu sản xuất.','Nắm một phần vốn là thông tin sở hữu. Ý nghĩa quản trị phụ thuộc loại quyền gắn với phần sở hữu ấy.','Xem quyền ra quyết định thực tế, phân bố quyền biểu quyết và bối cảnh tổ chức. Bài này phân tích quan hệ xã hội, chưa xét nghĩa vụ pháp lý của cổ đông.'][i],239]
},'Không. Trình độ, thu nhập, sở hữu một phần và quyền chi phối là những trục khác nhau. Khi đề hỏi quan hệ sản xuất, nên nêu phần thông tin còn thiếu thay vì suy từ lương hay bằng cấp.')
plate('SP1035/2.5','Ba thời điểm trong một bài viết về Việt Nam','Historical context of Vietnamese workers','Một bài dùng dữ kiện công nhân có kỹ năng số hôm nay để giải thích trực tiếp hoàn cảnh hình thành giai cấp công nhân Việt Nam. Sai ở đâu?',[
 ['Câu hỏi',['Hình thành','Liên hệ xã hội','Hiện nay']]
],i=>{
 let s=line(64,110,460,110,1)+seq(3,j=>{let x=80+180*j;return ghost(ring(x,110,16,j)+dot(x,110,6,j)+vt(x,68,['Lịch sử','Quan hệ','Nhiệm vụ'][j],j,16)+tx(x,158,['Bối cảnh ra đời','Gắn với nông dân','Công nghiệp hóa'][j],15,true),i===j,.4)});
 return [s+tx(260,207,'Ba góc đọc · khoảng cách không biểu thị số năm',15),
 ['Bối cảnh thuộc địa','Gốc gác và mối liên hệ','Chuyển dịch kỹ năng'][i],
 ['Theo giáo trình, giai cấp công nhân Việt Nam hình thành gắn với các cuộc khai thác thuộc địa của thực dân Pháp và ra đời trước giai cấp tư sản dân tộc.','Một bộ phận lớn có xuất thân nông dân. Mối liên hệ lịch sử và lợi ích liên quan là cơ sở để bàn về liên minh, không đồng nhất hai giai cấp.','Nâng kỹ năng, năng lực công nghệ và tổ chức lao động thuộc câu hỏi về phát triển đội ngũ trong công nghiệp hóa hiện nay.'][i],225]
},'Bài viết đã đưa một đặc điểm đương đại về giải thích trực tiếp nguyên nhân lịch sử. Cần dùng tư liệu đúng giai đoạn khi nói sự hình thành, rồi mới đối chiếu biến đổi của đội ngũ ngày nay.')


plate('SP1035/3.1','Câu hỏi về giai đoạn hay nguyên tắc phân phối?','Transition and phases of development','Đề nêu nguyên tắc phân phối theo lao động trong mô hình lý luận. Có thể thay ngay bằng nguyên tắc phân phối theo nhu cầu không?',[
 ['Phần đang xem',['Quá độ','Giai đoạn thấp','Giai đoạn cao'],1]
],i=>{
 let a=[['Quá độ','Yếu tố đan xen'],['CNXH','Giai đoạn thấp'],['CNCS','Giai đoạn cao']];
 let s=line(190,39,494,39,1)+line(190,39,190,53,1)+line(494,39,494,53,1)+vt(342,24,'Hai giai đoạn trong phân kỳ của bài',1,15)+seq(3,j=>ghost(tagBox(7+172*j,64,160,84,a[j],j,16),i===j,.42))+arrow(87+172*i,151,87+172*i,176,i)+tagBox(8,179,504,52,['Chuyển biến trên nhiều lĩnh vực','Nguyên tắc theo lao động','Nguyên tắc theo nhu cầu'][i],i,17);
 return [s,a[i].join(' · '),
 ['Quá độ là thời kỳ biến đổi từ xã hội cũ sang xã hội mới, với những yếu tố thuộc nhiều hình thức kinh tế và xã hội còn cùng tồn tại.','Theo phân kỳ của giáo trình, giai đoạn thấp gắn với trình độ phát triển còn có giới hạn và phân phối theo lao động. Ở Việt Nam trong quá độ có nhiều hình thức phân phối.','Theo mô hình giai đoạn cao, phân phối theo nhu cầu gắn với những điều kiện phát triển cao hơn của sản xuất và con người.'][i],247]
},'Không. Hai nguyên tắc thuộc những điều kiện và giai đoạn khác nhau trong mô hình. Cũng cần phân biệt sơ đồ lý luận này với mô tả thực tế của một nền kinh tế trong thời kỳ quá độ.')
plate('SP1035/3.2','Nguyên nhân hình thành hay đặc trưng của xã hội?','Conditions versus characteristics','Một bài viết chuyển từ “vì sao có khả năng chuyển biến” sang “con người được phát triển toàn diện”. Hai câu có đang trả lời cùng một câu hỏi?',[
 ['Chọn mệnh đề',['Lực lượng sản xuất','Lực lượng xã hội','Con người','Quan hệ dân tộc']]
],i=>{
 let m=['Trình độ xã hội hóa sản xuất','Sự phát triển của lực lượng xã hội','Phát triển toàn diện con người','Bình đẳng, đoàn kết giữa các dân tộc'];
 let s=tagBox(12,8,496,57,m[i],i,16)+seq(2,j=>ghost(arrow(260,72,131+255*j,131,j)+tagBox(10+255*j,135,245,78,j?['Đặc trưng','Xã hội được mô tả ra sao?']:['Điều kiện','Vì sao có thể hình thành?'],j,15),+(i>1)===j,.29));
 return [s,i<2?'Đang lý giải khả năng hình thành':'Đang mô tả một đặc trưng',
 ['Phân tích quan hệ giữa tính xã hội hóa của sản xuất và quan hệ sở hữu trong lý luận của chương.','Đọc sự trưởng thành và khả năng tổ chức của các lực lượng xã hội như một điều kiện chính trị – xã hội.','Trong bộ đặc trưng của bài, giải phóng và phát triển con người mô tả mục tiêu và tính chất của xã hội được xây dựng.','Câu này mô tả quan hệ được hướng tới giữa các dân tộc. Nó chưa cung cấp chứng cứ rằng mọi chênh lệch thực tế đã được giải quyết.'][i],232]
},'Không cùng câu hỏi. Câu đầu yêu cầu nêu điều kiện kinh tế và chính trị – xã hội. Câu sau mô tả một đặc trưng, cũng là mục tiêu về con người. Khi làm tự luận nên đặt đúng mỗi ý vào vế mà đề hỏi.')
plate('SP1035/3.3','Bốn thay đổi có phải cùng một thời điểm?','Uneven social transformation','Trong một tình huống, nhà máy mở trước khi khu dân cư, quy chế tham gia và tập quán làm việc mới hình thành. Có nên dùng năm mở nhà máy cho cả bốn biến đổi?',[
 ['Mốc quan sát',1,6,3,1,'']
],t=>{
 let a=[['Kinh tế',1,'Nhà máy mở'],['Chính trị',3,'Quy chế tham gia'],['Tư tưởng',5,'Tập quán mới'],['Xã hội',4,'Khu dân cư']];
 let s=a.map(([l,j,n],k)=>{let y=34+49*k;return tx(9,y+5,l,15,true,'start')+line(107,y,319,y,1,true,1)+ghost(dot(103+36*j,y,7,k)+tx(341,y+5,n,15,true,'start'),j<=t,.33)}).join('')+line(103+36*t,13,103+36*t,199,3,true,2.5)+seq(6,j=>tx(139+36*j,221,j+1,14,true));
 return [s+tx(260,249,'Mốc giả định, không phải niên biểu lịch sử',15),
 a.filter(z=>z[1]<=t).length+' trong 4 dấu mốc đã xuất hiện',
 'Đọc theo đường dọc. Mỗi dòng chỉ ghi lần xuất hiện của một sự kiện đại diện. Những sự kiện có thể tác động qua lại mà không cùng thời điểm. Số mốc xuất hiện không phải thước đo phần trăm hoàn thành thời kỳ quá độ.',266]
},'Không. Năm mở cơ sở sản xuất cung cấp dữ kiện kinh tế. Sự hình thành cộng đồng, quy tắc tham gia và nếp nghĩ cần tư liệu riêng. Thứ tự trong ví dụ là giả định, không phải quy luật cố định cho mọi nơi.')
plate('SP1035/3.4','Đọc trọn tân ngữ sau cụm “bỏ qua”','Direct and indirect transition','Theo nội dung về Việt Nam, “bỏ qua chế độ tư bản chủ nghĩa” có bao gồm bỏ qua cả thành tựu khoa học và công nghệ không?',[
 ['So sánh',['Trực tiếp','Gián tiếp','Trường hợp Việt Nam'],2]
],i=>{
 let a=[['CNTB phát triển cao','Trực tiếp'],['Điểm xuất phát thấp hơn','Gián tiếp'],['Việt Nam theo bài học','Bỏ qua chế độ TBCN']][i];
 let s=tagBox(11,9,498,55,a[0],1,17)+arrow(260,69,260,91,1)+tagBox(89,96,342,55,a[1],i,17);
 s+=i===2?tagBox(12,170,237,67,['Phân biệt vị trí','thống trị của quan hệ'],3,15)+tagBox(267,170,240,67,['Kế thừa thành tựu','khoa học, công nghệ'],0,15):tx(260,205,'Tên loại quá độ gắn với điểm xuất phát.',16,true);
 return [s,a[1],
 ['Trực tiếp là cách phân loại lý luận khi điểm xuất phát là chủ nghĩa tư bản đã phát triển cao. Tên gọi này không có nghĩa là quá trình diễn ra ngay lập tức.','Trong mô hình gián tiếp, xuất phát điểm chưa trải qua giai đoạn tư bản chủ nghĩa phát triển cao. Cần tính tới những nhiệm vụ phát triển lực lượng sản xuất.','Theo nội dung học phần, bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa. Vẫn tiếp thu, kế thừa thành tựu phát triển của nhân loại.'][i],252]
},'Không. Phải nêu đúng phạm vi bị bỏ qua và vế kế thừa. Thành tựu khoa học, công nghệ và kinh nghiệm phù hợp vẫn được tiếp thu. Câu trả lời chỉ dừng ở hai chữ “bỏ qua” sẽ thiếu ý.')
plate('SP1035/3.5','Đặt câu vào cột đích đến hay việc cần làm','Characteristics and directions in the 2011 Platform','“Nền kinh tế phát triển cao” và “đẩy mạnh công nghiệp hóa, hiện đại hóa” đều nói về kinh tế. Vì sao cần đặt vào hai cột khác nhau?',[
 ['Đọc câu',['Mục tiêu','Kinh tế','Công nghiệp hóa','Đối ngoại']]
],i=>{
 let a=[['Dân giàu, nước mạnh, dân chủ,','công bằng, văn minh'],['Nền kinh tế phát triển cao,','lực lượng sản xuất hiện đại'],['Đẩy mạnh công nghiệp hóa,','hiện đại hóa đất nước'],['Thực hiện đường lối đối ngoại','độc lập, tự chủ']][i];
 let s=tagBox(26,9,468,76,a,i,17)+seq(2,j=>ghost(arrow(258,91,133+255*j,137,j)+vt(133+255*j,168,j?'Phương hướng':'Đặc trưng',j)+pointField(39+j*255,202,8,8,27,j,6),j===+(i>=2),.32));
 return [s+tx(260,238,'Cương lĩnh 2011 · mỗi cột có tám nội dung',15),
 i<2?'Mô tả xã hội hướng tới':'Nêu phương hướng xây dựng',
 ['Mệnh đề thứ nhất trong tám đặc trưng nêu mục tiêu tổng quát trên nhiều phương diện.','Cần đọc đầy đủ vế về lực lượng sản xuất hiện đại và quan hệ sản xuất tiến bộ phù hợp.','Động từ “đẩy mạnh” cho biết định hướng hành động. Cần phân biệt với mô tả kết quả mong muốn.','Cụm này mô tả phương hướng đối ngoại. Nếu câu khác chỉ mô tả quan hệ hữu nghị và hợp tác với các nước thì đang nói đặc trưng.'][i],255]
},'Câu thứ nhất mô tả trạng thái kinh tế hướng tới trong nhóm đặc trưng. Câu thứ hai nêu phương hướng hành động. Hai cột đều có tám nội dung nhưng không có quy tắc ghép từng số thứ tự của cột này với cùng số của cột kia.')


plate('SP1035/4.1','Cùng nói dân chủ, đang hỏi về điều gì?','Democratic values, institutions and principles','Một quy chế ghi thành viên được tự do phát biểu, cuộc họp quyết định theo đa số. Phần “quyết định theo đa số” minh họa rõ nhất nghĩa nào?',[
 ['Cách đặt câu',['Điều coi trọng','Thiết chế','Cách hoạt động','Vị thế và hành động']]
],i=>{
 let a=[['Tự do, bình đẳng','Giá trị'],['Tổ chức quyền lực','Chế độ'],['Thảo luận, quyết định','Nguyên tắc'],['Có quyền và thực hiện','Làm chủ']][i];
 let s=seq(5,j=>viPerson(76+92*j,65,i===2?(j<=2?0:1):i,12))+seq(5,j=>line(76+92*j,93,260,128,i))+tagBox(74,131,372,83,a,i,18);
 return [s,a[1],['Khi câu hỏi nhấn điều con người coi trọng và muốn bảo vệ, hãy xem dân chủ với tư cách giá trị.','Khi bàn về chủ thể quyền lực và các thiết chế thực hiện quyền lực nhà nước, trọng tâm ở dân chủ với tư cách chế độ.','Ba trong năm thành viên tán thành là ví dụ cơ chế đa số trong mô hình cuộc họp. Tính dân chủ còn liên quan quyền tham gia của thành viên và quy chế hợp lệ.','“Dân là chủ” nhấn vị thế chủ thể quyền lực. “Dân làm chủ” nhấn khả năng và hành động thực hiện quyền trong đời sống.'][i],234]
},'Nguyên tắc tổ chức và hoạt động. Phần cho phép phát biểu còn gợi giá trị tự do. Cùng một quy chế có nhiều chi tiết, vì vậy cần phân loại đúng cụm mà đề đang yêu cầu.')
plate('SP1035/4.2','Có bàn bạc chung đã có nhà nước dân chủ?','Historical forms of democracy','Một cộng đồng tự quản chưa có nhà nước nhưng có bàn bạc chung. Theo phân kỳ của giáo trình, có thể gọi đó là một kiểu nhà nước dân chủ không?',[
 ['Bối cảnh trong bài',['Tự quản','Chủ nô','Tư sản','XHCN']]
],i=>{
 let name=['Cộng đồng tự quản','Dân chủ chủ nô','Dân chủ tư sản','Dân chủ XHCN'],s=ghost(seq(4,j=>viPerson(57+75*(j%2),58+73*Math.floor(j/2),0,12))+ring(96,92,27,0,'none')+tx(96,193,'Tự quản',15,true),i===0,.34)+line(191,25,191,208,1,true)+seq(3,j=>ghost(tagBox(217,14+69*j,290,57,name[j+1],j+1,16),i===j+1,.4));
 return [s+tx(260,240,'Bên phải · cách phân loại gắn với hình thức nhà nước',15),
 name[i],['Bàn việc chung có thể diễn ra trong tự quản cộng đồng. Bài phân biệt hiện tượng này với dân chủ với tư cách hình thức nhà nước.','Giáo trình dùng tiêu chí phạm vi chủ thể được hưởng quyền để nêu giới hạn lịch sử của dân chủ chủ nô, trong đó nô lệ bị loại trừ.','Bài đặt các quyền tự do, bình đẳng pháp lý bên cạnh giới hạn xã hội và kinh tế được phân tích theo quan điểm của môn.','Theo khung lý luận của học phần, dân chủ XHCN nhấn quyền làm chủ của nhân dân trên nhiều lĩnh vực và cơ sở xã hội tương ứng.'][i],257]
},'Không, vì giả định chưa có nhà nước. Cần nói đây là biểu hiện tự quản hoặc dân chủ sơ khai theo nghĩa rộng của bài. Khi đếm kiểu dân chủ gắn với nhà nước phải dùng tiêu chí hẹp hơn.')
plate('SP1035/4.3','Một việc được xếp trên nhiều trục','Classification of state functions','Chương trình xây dựng trường công trong nước được gọi là hoạt động đối nội và hoạt động tổ chức xây dựng. Có phải đáp án tự mâu thuẫn?',[
 ['Điểm nhìn',['Phạm vi','Lĩnh vực','Cách tác động','Tính xã hội']]
],i=>{
 let a=[['Trong nước','Đối nội'],['Giáo dục','Văn hóa – xã hội'],['Tổ chức dịch vụ','Tổ chức xây dựng'],['Nhu cầu chung','Tính xã hội']][i];
 let s=ink('M48 94L137 34L226 94Z',1,3,washes[1])+rect(62,95,151,95,1)+rect(117,121,41,69,1,'none',0)+seq(2,j=>rect(74+94*j,128,33,29,1,'none',2))+tx(137,84,'Trường',15,true)+tagBox(256,54,252,108,a,i,17);
 return [s+tx(260,223,'Tình huống giả định · xây trường công trong nước',15),
 a.join(' · '),['Phạm vi hoạt động trong nước được đối chiếu với chức năng đối ngoại.','Đọc trường học như một dịch vụ giáo dục để xác định lĩnh vực.','Nếu phân loại theo cách tác động, nội dung nhấn tổ chức và xây dựng thiết chế phục vụ đời sống.','Đáp ứng nhu cầu chung minh họa tính xã hội. Khi giáo trình hỏi bản chất giai cấp, còn cần xác định quan hệ quyền lực và cơ sở lợi ích.'][i],241]
},'Không. Đối nội trả lời phạm vi ở đâu. Tổ chức xây dựng trả lời tính chất hoạt động. Có thể thêm lĩnh vực giáo dục. Các tiêu chí độc lập cho phép cùng một ví dụ mang nhiều nhãn.')
plate('SP1035/4.4','Ai ra quyết định cuối cùng?','Consultation, representation and oversight','Cư dân góp ý về hai phương án rồi hội đồng có thẩm quyền quyết định. Việc cư dân tham dự rất đông có biến lần góp ý ấy thành họ trực tiếp quyết định không?',[
 ['Vai trò cư dân',['Nêu ý kiến','Bỏ phiếu quyết định','Qua đại diện','Theo dõi kết quả']]
],i=>{
 let a=[['Góp ý','Cơ quan quyết định'],['Biểu quyết trực tiếp','Kết quả quyết định'],['Thông qua đại diện','Đại diện quyết định'],['Theo dõi việc làm','Yêu cầu giải trình']][i];
 let s=seq(3,j=>viPerson(47+j*46,53,0,12))+arrow(190,53,251,53,0)+tagBox(258,16,247,74,a[0],i,16)+arrow(381,95,381,131,i)+tagBox(258,138,247,67,a[1],i,16)+vt(96,123,'Người dân',0)+tx(96,162,['Tham vấn','Trực tiếp','Đại diện','Giám sát'][i],16,true);
 return [s,['Tham vấn trước quyết định','Dân chủ trực tiếp trong quyết định','Dân chủ đại diện','Giám sát việc thực hiện'][i],
 ['Đông người phát biểu cho biết mức tham gia, chưa quyết định hiệu lực của ý kiến.','Trong giả định này chính kết quả biểu quyết của người dân làm phát sinh quyết định theo quy chế được nêu.','Người đại diện thực hiện quyền quyết định trong phạm vi được giao. Phân biệt hành vi bầu với quyết định về nội dung sau đó.','Hành vi đang xét xảy ra trong lúc theo dõi việc thực hiện. Cần phân biệt quyền yêu cầu giải trình với quyền tự quyết định thay.'][i],225]
},'Không. Trong tình huống này cư dân tham vấn, hội đồng quyết định. Hỏi chủ thể nào có thẩm quyền và kết quả nào tạo quyết định. Số người tham gia không tự thay đổi quy chế.')
plate('SP1035/4.5','Ba quan hệ trong thực hiện quyền lực nhà nước','Assignment, coordination and control','Một sơ đồ chỉ ghi cơ quan A làm việc X, cơ quan B làm việc Y. Nếu câu hỏi yêu cầu đủ ba quan hệ trong Điều 2 Hiến pháp, còn thiếu gì?',[
 ['Thông tin trên sơ đồ',['Phân công','Phối hợp','Kiểm soát']]
],i=>{
 let s=tagBox(114,11,292,55,'Quyền lực nhà nước thống nhất',1,16)+line(260,66,260,92,1)+line(107,92,413,92,1)+seq(2,j=>line(107+306*j,92,107+306*j,113,1)+tagBox(13+306*j,115,188,72,['Cơ quan '+(j?'B':'A'),j?'Nhiệm vụ Y':'Nhiệm vụ X'],j));
 if(i===1)s+=arrow(208,139,311,139,0)+arrow(311,166,208,166,1);
 if(i===2)s+=arrow(312,151,208,151,3)+vt(260,136,'Xem xét',3,14);
 return [s+vt(260,224,['Xác định nhiệm vụ','Trao đổi để thực hiện nhiệm vụ','Xem xét trong phạm vi thẩm quyền'][i],i),
 ['Phân công','Phối hợp','Kiểm soát'][i],
 ['Phân công đặt câu hỏi cơ quan nào thực hiện phần quyền hạn, nhiệm vụ nào.','Hai cơ quan cùng trao đổi, cung cấp thông tin và phối hợp trong phạm vi nhiệm vụ.','Kiểm soát gắn với căn cứ, thẩm quyền, giám sát hay xem xét việc thực hiện quyền lực.'][i]+' A và B là ký hiệu minh họa, không xác lập thẩm quyền pháp lý cụ thể.',242]
},'Thiếu phối hợp và kiểm soát. Khi trình bày theo khoản 3 Điều 2, nêu tính thống nhất của quyền lực nhà nước và cả ba quan hệ giữa các cơ quan trong thực hiện quyền lập pháp, hành pháp, tư pháp.')


plate('SP1035/5.1','Biết hai tổng có biết phần giao?','Cross-classification and overlap','Trong 100 người có 60 làm nghề X và 40 sống ở vùng Y. Dựa vào hai tổng này có thể nói chắc 24 người đồng thời thuộc cả hai nhóm không?',[
 ['Số người thuộc cả hai nhóm',0,40,24,1,'']
],n=>{
 let m=[n,60-n,40-n,n];
 let s=pointField(25,28,100,10,20,j=>j<n?0:j<60?1:j<100-n?2:3,6)+vt(349,25,'Ở Y',0,15)+vt(448,25,'Ngoài Y',1,15)+tx(265,83,'X',16,true)+tx(265,160,'Khác',15,true)+seq(4,j=>tagBox(302+99*(j%2),44+77*Math.floor(j/2),94,66,m[j],j,18));
 return [s+tx(260,238,'Một chấm là một người, được xếp vào đúng một ô.',15),
 'Giao '+n+' · Tổng theo nghề X = 60 · Tổng ở Y = 40',
 'Cột Y có '+n+' người làm nghề X và '+(40-n)+' người làm nghề khác. Cả hai tổng biên giữ nguyên khi thay số trong ô giao. Có thể phân loại cùng một cộng đồng theo nghề và lãnh thổ mà không cộng hai tổng thành hai cộng đồng.',255]
},'Chưa biết chính xác. Khi kéo về 0, cả 40 người ở Y đều có thể nằm trong 40 người làm nghề khác. Khi kéo tới 40, cả 40 người ở Y đều có thể làm nghề X. Hai tổng vẫn là 60 và 40. Nếu nghề và nơi ở độc lập, số kỳ vọng là 60 × 40/100 = 24. Muốn biết số thật, cần nhìn cả hai thuộc tính của từng người.')
plate('SP1035/5.2','Số người và tỷ trọng có luôn đổi cùng chiều?','Absolute and relative structural change','Cùng một nhóm tăng từ 300 lên 360 người, tổng lao động tăng từ 1.000 lên 1.500. Có mâu thuẫn khi báo nhóm tăng người nhưng giảm tỷ trọng?',[
 ['Số người của nhóm ở kỳ 2',200,600,360,10,''],['Tổng lao động kỳ 2',800,2000,1500,100,'']
],(a,n)=>{
 let d=100*a/n-30;
 return [seq(2,j=>{let y=35+j*93,x=j?a:300,u=j?n:1000;return vt(14,y-8,'Kỳ '+(j+1)+' · '+vf(x)+'/'+vf(u),j,16,'start')+vstrip(14,y+6,492,42,[[x,0,pc(x/u)],[u-x,1,'Phần còn lại']])})+tx(260,213,'Hai thanh cùng dài vì đều chuẩn hóa về 100%.',15),
 'Thay đổi '+(a-300)+' người · '+vf(d,2)+' điểm phần trăm',
 'So số tuyệt đối với 300 người. So tỷ trọng '+pc(a/n,2)+' với 30%. '+('Muốn giữ đúng 30% trong '+vf(n)+' người, nhóm này cần '+vf(3*n/10)+' người. '+(10*a===3*n?'Đã đúng mốc ấy.':10*a>3*n?'Số hiện tại cao hơn mốc ấy.':'Số hiện tại thấp hơn mốc ấy.'))+' Chuyển dịch tỷ trọng cần đọc với bối cảnh kinh tế và cách phân nhóm.',232]
},'Không mâu thuẫn. Nhóm tăng 60 người, tương ứng 20%. Tổng tăng 50%. Tỷ trọng từ 30% xuống 24%, giảm 6 điểm phần trăm. Hai kết luận dùng hai cơ sở so sánh.')
plate('SP1035/5.3','Ba vai trò trong một chuỗi giá trị','Economic basis of cooperation','Trong chuỗi nông sản, nếu chỉ kể tên nông dân, công nhân và trí thức mà chưa nêu quan hệ nào, đã giải thích được cơ sở kinh tế của liên minh chưa?',[
 ['Quan hệ được tô',['Vật chất','Tri thức','Phản hồi']]
],i=>{
 let s=tagBox(9,144,192,61,['Nông dân','Nguyên liệu'],0)+tagBox(320,144,192,61,['Công nhân','Chế biến'],1)+tagBox(155,8,210,64,['Trí thức','Tri thức chuyên môn'],2)+ghost(arrow(206,159,315,159,0),i===0,.27)+ghost(arrow(181,78,108,139,2)+arrow(333,78,414,139,2),i===1,.27)+ghost(arrow(313,187,207,187,3)+arrow(365,136,294,78,3),i===2,.27);
 return [s+vt(260,238,['Dòng nguyên liệu','Hỗ trợ bằng kiến thức','Thông tin nhu cầu và chất lượng'][i],i),
 ['Đầu ra gắn với đầu vào','Tri thức gắn với hoạt động sản xuất','Yêu cầu truyền ngược trong chuỗi'][i],
 ['Sản phẩm nông nghiệp là nguyên liệu cho khâu chế biến. Khả năng tiêu thụ của khâu sau liên quan đầu ra của khâu trước.','Kiến thức từ nhiều chuyên môn góp phần xử lý vấn đề chung. Người sản xuất cũng có tri thức thực tiễn để phản hồi.','Thông tin về chất lượng và nhu cầu tạo chiều phối hợp ngược. Một cơ chế chia sẻ thông tin có thể ảnh hưởng phân bổ chi phí và lợi ích.'][i]+' Ba vai trò là minh họa, một người có thể đảm nhiệm nhiều việc.',255]
},'Chưa. Phải nêu ít nhất một quan hệ phụ thuộc, chẳng hạn nguyên liệu gắn với chế biến và hai khâu cùng cần tri thức chuyên môn. Sau đó phân tích lợi ích chung, khác biệt lợi ích và cách phối hợp.')
plate('SP1035/5.4','Tổng lợi ích tăng, phần từng bên có tăng?','Distribution of gains','Trước hợp tác, ba nhóm nhận lần lượt 40, 30, 30 đơn vị. Sau đó tổng tăng lên 120 nhưng nhóm đầu chỉ còn 35. Có thể lấy mức tăng tổng để chứng minh cả ba đều được lợi?',[
 ['Phần nhóm đầu sau thay đổi',20,70,35,5,' đv'],['Phần nhóm hai sau thay đổi',20,45,40,5,' đv']
],(a,b)=>{
 let arr=[40,30,30],now=[a,b,120-a-b],s=seq(2,j=>tx(10,52+73*j,j?'Sau':'Trước',15,true,'start')+vstrip(73,23+73*j,j?432:360,48,(j?now:arr).map((v,k)=>[v,k,v+''])))+seq(3,j=>tagBox(9+170*j,170,160,60,['Nhóm '+(j+1),'Đổi '+(now[j]-arr[j])],j,15));
 return [s,now.every((v,k)=>v>arr[k])?'Cả ba cùng tăng':now.some((v,k)=>v<arr[k])?'Có nhóm giảm dù tổng tăng':'Có nhóm giữ nguyên',
 'Tổng sau cao hơn 20 đơn vị. Độ dài thanh cùng thang cho phép nhìn cả phần từng nhóm và tổng. Giả định các con số là lợi ích ròng cùng đơn vị. Hài hòa lợi ích còn cần xem đóng góp, rủi ro và tiếng nói khi thỏa thuận.',249]
},'Không. Phần nhóm đầu thấp hơn 5 đơn vị. Tổng tăng chỉ chứng minh có thêm lợi ích để phân bổ. Nội dung kinh tế của liên minh cần được đối chiếu cơ chế phối hợp và cách phân chia cụ thể.')
plate('SP1035/5.5','Có dịch vụ và dùng được dịch vụ','Service availability and effective access','Một trăm người làm ca sáng đều cần gửi một trẻ từ 6 giờ. Có 80 chỗ, nhưng 30 chỗ chỉ nhận trẻ từ 8 giờ. Không ai có người đưa trẻ thay. Tỷ lệ tối đa có thể dùng dịch vụ đúng giờ là bao nhiêu?',[
 ['Tổng số chỗ',40,100,80,5,' chỗ'],['Chỗ lệch giờ',0,40,30,5,' chỗ']
],(n,k)=>{
 let s=pointField(25,27,100,10,20,j=>j<n-k?0:j<n?3:-1,7)+[n-k,k,100-n].map((v,j)=>tagBox(238,11+69*j,268,58,[['Chỗ phù hợp','Chỗ lệch giờ','Thiếu chỗ theo tổng'][j],v+''],[0,3,1][j],15)).join('');
 return [s+tx(260,238,'Mỗi người cần một chỗ · tổng nhu cầu 100',15),
 'Khả năng tiếp cận tối đa '+(n-k)+'%',
 'Giả định không có trở ngại khác và không dùng được chỗ lệch giờ. Tỷ lệ danh nghĩa là '+n+'%. Còn '+(100-n+k)+' nhu cầu chưa có chỗ phù hợp. Dữ liệu thực dùng và đánh giá của người lao động là bằng chứng bổ sung.',253]
},'Tối đa (80 − 30)/100 = 50%. Nên phân biệt số chỗ trên danh mục, số phù hợp theo ca và số người thực dùng. Tổ chức đại diện có thể tập hợp ý kiến về rào cản để đề xuất thay đổi.')


plate('SP1035/6.1','Một từ trên hai bản đồ khái niệm','Nation and ethnic community','Trong câu “các dân tộc cùng sinh sống trong một quốc gia”, cụm “các dân tộc” đang chỉ các quốc gia có chủ quyền hay những cộng đồng tộc người?',[
 ['Góc nhìn',['Quốc gia','Tộc người','Ngôn ngữ']]
],i=>{
 let s=rect(18,13,484,179,i===0?3:1,'none',28)+seq(15,j=>viPerson(62+j%5*99,45+56*Math.floor(j/5),i===0?1:(j*2+Math.floor(j/5))%3,10));
 if(i===2)s+=line(61,74,463,74,3,true)+line(61,131,463,131,3,true);
 return [s+tx(260,224,['Khung chung · cộng đồng quốc gia','Các nhóm ký hiệu cùng hiện diện trong khung','Có thể dùng ngôn ngữ chung và tiếng của tộc người'][i],15,true),
 ['Phạm vi quốc gia – dân tộc','Phạm vi cộng đồng tộc người','Một người có thể sử dụng nhiều ngôn ngữ'][i],
 ['Câu về chủ quyền, lãnh thổ và cộng đồng chính trị chung thường dùng nghĩa quốc gia. Khung không phải bản đồ địa lý.','Màu chỉ những nhóm giả định có ý thức cộng đồng và nét văn hóa riêng, không mã hóa đặc điểm ngoại hình hay suy đoán căn tính cá nhân.','Dùng ngôn ngữ giao tiếp chung không làm mất khả năng duy trì tiếng nói và bản sắc riêng. Không xác định tộc người chỉ qua một lần nghe ngôn ngữ.'][i],243]
},'Cụm ở số nhiều chỉ các tộc người trong cùng một cộng đồng quốc gia. Hãy đọc cả vế “trong một quốc gia” để xác định cấp nghĩa. Một cá nhân có thể đồng thời thuộc hai phạm vi này.')
plate('SP1035/6.2','Hai xu hướng lịch sử và ba nội dung Cương lĩnh','National development and principles','Khi đề hỏi ba nội dung của Cương lĩnh dân tộc theo Lênin, trả lời “xác lập độc lập và liên hiệp” còn thiếu điều gì về loại câu hỏi?',[
 ['Điểm nhìn',['Xu hướng','Bình đẳng','Tự quyết','Liên hiệp công nhân']]
],i=>{
 let s=ghost(vt(112,24,'Xu hướng lịch sử',0,15)+tagBox(9,48,207,62,['Xác lập','độc lập dân tộc'],0)+tagBox(9,133,207,62,['Liên hiệp giữa','các dân tộc'],1),i===0,.43)+line(232,13,232,211,1,true)+vt(375,24,'Nội dung Cương lĩnh',1,15)+seq(3,j=>ghost(tagBox(248,41+j*60,261,53,[['Bình đẳng hoàn toàn'],['Quyền tự quyết'],['Liên hiệp công nhân','tất cả các dân tộc']][j],j,15),j+1===i,.39));
 return [s,['Mô tả xu hướng','Nguyên tắc bình đẳng','Nguyên tắc tự quyết','Đoàn kết lực lượng công nhân'][i],
 ['Một xu hướng nhấn tự chủ dân tộc, xu hướng kia nhấn tăng cường liên hệ và liên hiệp. Cả hai là mô tả xu hướng khách quan theo bài học.','Nêu quyền bình đẳng giữa các dân tộc trên các lĩnh vực và yêu cầu chống đặc quyền, áp bức dân tộc.','Trong Cương lĩnh của bài học, tự quyết nói về quyền dân tộc quyết định vận mệnh của mình. Không đồng nhất với một lựa chọn cá nhân riêng lẻ.','Nội dung thứ ba chỉ rõ chủ thể là công nhân tất cả các dân tộc. Từ “liên hiệp” ở đây có chủ thể cụ thể hơn tên một xu hướng lịch sử.'][i],230]
},'Câu trả lời đã lấy hai xu hướng thay cho ba nội dung nguyên tắc. Cần nêu dân tộc hoàn toàn bình đẳng, quyền tự quyết và liên hiệp công nhân tất cả các dân tộc. Chữ “liên hiệp” dễ gây nhầm nếu bỏ phần chủ thể.')
plate('SP1035/6.3','Hai địa bàn có cùng số điểm phục vụ','Equality and access to services','Cả hai địa bàn đều có một điểm phục vụ. Mỗi nơi tiếp nhận tối đa 80 lượt, nhưng nhu cầu lần lượt 100 và 200. Có thể từ số điểm kết luận cơ hội như nhau?',[
 ['Nhu cầu ở B',80,240,200,20,' lượt'],['Khả năng phục vụ ở B',40,200,80,20,' lượt']
],(d,r)=>{
 let s=seq(2,j=>{let n=j?d:100,p=Math.min(n,j?r:80),x=21+252*j;
 return vt(x+110,26,'Địa bàn '+(j?'B':'A'),j,16)+pointField(x+15,55,Math.ceil(n/10),6,36,k=>k<p/10?j:-1,9)+vt(x+111,204,p+'/'+n+' = '+pc(p/n),j,16)});
 return [s+tx(260,238,'Mỗi chấm là 10 lượt nhu cầu · vòng trống chưa đáp ứng',15),
 'Khả năng đáp ứng ở A 80% · B '+pc(Math.min(1,r/d),2),
 'Bài chỉ xét công suất theo địa bàn giả định. Phải xem thêm quãng đường, ngôn ngữ và điều kiện thực tế để bàn bình đẳng trong tiếp cận. Địa bàn có thể có nhiều tộc người cư trú xen kẽ. Không gán kết quả cấp địa bàn cho một tộc người.',254]
},'Không. A có khả năng phục vụ 80%, B là 40%. Số cơ sở bằng nhau chưa cho biết tỷ lệ nhu cầu được đáp ứng. Nên dùng đúng mẫu số và tránh kết luận về từng cộng đồng khi chưa có dữ liệu tách nhóm.')
plate('SP1035/6.4','Tách mô tả niềm tin khỏi đánh giá hành vi','Belief, religion and conduct','Một bản tin nói có nghi lễ đông người. Chỉ từ số người tham dự có đủ xác nhận một hành vi lợi dụng niềm tin không?',[
 ['Chi tiết được cung cấp',['Nghi lễ','Hệ thống giáo lý','Dấu hiệu hành vi','Quyền tự do']]
],i=>{
 let a=[['Thực hành nghi lễ','Cộng đồng'],['Giáo lý và tổ chức','Cùng nghi lễ'],['Hành vi cụ thể','Chứng cứ về tác động'],['Theo hoặc không theo','Sự lựa chọn của mỗi người']][i];
 let s=seq(3,j=>viPerson(54+j*46,95,1,13))+line(203,24,203,179,2,true)+tagBox(221,51,287,92,a,i,16)+tx(260,208,'Quan sát chung và căn cứ cần cho từng nhận định',15);
 return [s,['Hiện tượng được ghi nhận','Xác định thêm đặc điểm tôn giáo','Đánh giá hành vi độc lập','Tôn trọng quyền tự do tín ngưỡng, tôn giáo'][i],
 ['Thông tin về nghi lễ chưa đủ để phân biệt mọi trường hợp tín ngưỡng và tôn giáo. Cần bối cảnh văn hóa và cách tổ chức.','Theo bài học, có thể xét giáo lý, nghi lễ, tổ chức và cộng đồng tín đồ. Đây là mô tả hiện tượng.','Muốn đánh giá một cáo buộc, cần chứng cứ về chủ thể, hành vi và hệ quả cụ thể. Không suy động cơ từ niềm tin hoặc quy mô đám đông.','Khi phân tích tình huống cần tôn trọng cả người có và không có tôn giáo. Một nhận định về hành vi không được biến thành quy chụp cộng đồng.'][i],227]
},'Không. Số người dự chỉ cho thông tin quy mô trong bối cảnh cụ thể. Muốn kết luận về hành vi cần dữ kiện độc lập. Cần tránh suy từ một sự kiện hoặc một cá nhân sang toàn thể người cùng niềm tin.')
plate('SP1035/6.5','Cùng một trận lũ, bốn câu hỏi giải thích','Sources of religion in the course framework','Một đoạn kể người dân lo âu trước thiên tai và tìm chỗ dựa tinh thần. Nếu đề gạch dưới “lo âu”, chọn nguồn gốc tự nhiên hay tâm lý?',[
 ['Phần được gạch dưới',['Trận lũ','Mất sinh kế','Chưa lý giải được','Lo âu'],3]
],i=>{
 let t=[['Hiện tượng','tự nhiên'],['Đời sống','kinh tế – xã hội'],['Giới hạn','nhận thức'],['Cảm xúc','tâm lý']];
 let s=ink('M48 60 Q75 22 110 52Q158 3 192 52Q216 30 229 69H48Z',1,2,washes[1])+seq(7,j=>line(64+25*j,84,54+25*j,112,1))+seq(3,j=>sampled(50,t=>[30+205*t,139+j*17+5*Math.sin(19*t)],0,2))+tagBox(265,54,243,114,t[i],i,18);
 return [s+tx(260,220,'Tình huống dùng để phân loại theo giáo trình.',15),t[i].join(' '),
 ['Tập trung vào sức mạnh tự nhiên ngoài khả năng kiểm soát của con người trong tình huống.','Đọc khó khăn vật chất, quan hệ và sự bất ổn đời sống sau sự kiện.','Từ khóa là giới hạn hiểu biết hoặc khả năng lý giải hiện tượng ở một bối cảnh lịch sử.','Từ khóa là lo âu, hy vọng và nhu cầu được an ủi. Đây là một cách phân tích của giáo trình, không khái quát động cơ của mọi người có niềm tin.'][i],239]
},'“Lo âu” trực tiếp mô tả trạng thái tâm lý. Trận lũ là hoàn cảnh tự nhiên, còn thiếu sinh kế là mặt kinh tế – xã hội. Một câu chuyện có thể chứa nhiều lớp, nên cần bám phần được hỏi.')
plate('SP1035/6.6','Đặt hai bản tin trở lại thời điểm của chúng','Historical and contextual analysis','Hai bản tin cách nhau 30 năm cùng gọi tên một lễ hội. Chỉ vì tên giống nhau có thể khẳng định vai trò xã hội và mục đích của người tham dự không đổi?',[
 ['Tư liệu bổ sung',['Chỉ có tên','Đổi quy mô','Đổi hình thức','Quan hệ lợi ích']]
],i=>{
 let a=[['Lễ hội X','Lễ hội X'],['200 lượt','800 lượt'],['Sinh hoạt tại chỗ','Có thêm giao lưu'],['Chưa rõ lợi ích','Có tranh luận về nguồn lực']][i];
 let s=vt(59,43,'Năm t',0)+vt(65,140,'t + 30',1)+line(118,37,118,134,2)+seq(2,j=>dot(118,37+j*97,8,j)+tagBox(148,11+j*97,357,61,a[j],j,16));
 return [s+tx(260,213,'Tư liệu giả định · cùng tên gọi, cần xét thêm bối cảnh',15),
 ['Còn thiếu dữ kiện','Khía cạnh quần chúng','Tính lịch sử và biến đổi','Cần làm rõ chủ thể và lợi ích'][i],
 ['Cùng tên chỉ giúp đặt câu hỏi so sánh. Cần xác định nơi, thời gian, nhóm người tham gia và nội dung hoạt động.','Số lượt có thể tăng bốn lần nhưng chưa cho số người duy nhất. Quy mô đông cũng chưa chứng minh mục tiêu chính trị.','Sự thay đổi hình thức minh họa việc sinh hoạt xã hội có thể biến đổi theo hoàn cảnh. Cần giữ nguyên tiêu chí khi so.','Tranh luận về nguồn lực là lý do khảo sát quan hệ lợi ích và quyền lực. Một dấu hiệu không đủ để gán cùng động cơ cho mọi người.'][i],231]
},'Không. Quan điểm lịch sử – cụ thể yêu cầu tách giai đoạn, địa bàn, chủ thể và hành vi. Tính lịch sử, tính quần chúng và tính chính trị trong khung lý luận là những mặt cần căn cứ riêng.')


plate('SP1035/7.1','Hai địa chỉ và một quan hệ gia đình','Family ties and household membership','An sống cùng bạn cùng phòng, còn cha mẹ ở nơi khác. Nếu chỉ có danh sách chung địa chỉ, có thể xác định ai là người thân của An không?',[
 ['Lớp thông tin',['Nơi cư trú','Hôn nhân','Huyết thống','Nuôi dưỡng']]
],i=>{
 let s=ghost(rect(11,15,257,177,0,'none')+rect(281,15,227,177,1,'none')+vt(140,41,'Địa chỉ A',0,15)+vt(395,41,'Địa chỉ B',1,15),i===0,.46);
 s+=[['Cha',60,83],['Mẹ',201,83],['Con nuôi',130,149],['An',331,83],['Bạn',448,83]].map(([l,x,y],j)=>viPerson(x,y,j<3?0:1,9)+tx(x,y+35,l,14,true)).join('');
 s+=[line(365,82,414,82,1,true),line(76,83,185,83,3,false,4),line(218,83,314,83,3,false,4),line(77,87,122,130,3,false,3)+line(184,87,138,130,3,false,3)][i];
 return [s+tx(260,226,['Nét đứt · hai bạn chung nơi ở','Giả định cha mẹ có quan hệ hôn nhân','An và mẹ có quan hệ huyết thống','Quan hệ nuôi con nuôi được thừa nhận'][i],15),
 ['Hộ cư trú','Quan hệ hôn nhân','Quan hệ huyết thống','Quan hệ nuôi dưỡng'][i],
 ['Khung phân nhóm theo nơi ở, không xác lập quan hệ thân thuộc. Nhãn quan hệ do tình huống cung cấp thêm.','Đường cam đánh dấu cơ sở hôn nhân. Không kết luận có hôn nhân chỉ từ việc chung địa chỉ.','Quan hệ giữa An và mẹ vẫn tồn tại qua hai nơi ở. Đường cam chỉ chọn một quan hệ trong nhiều quan hệ có thể vẽ.','Gia đình còn có thể được xác lập thông qua quan hệ nuôi dưỡng được thừa nhận, ngoài hôn nhân và huyết thống.'][i],243]
},'Không. Cùng địa chỉ có thể là bạn cùng phòng. Người thân có thể sống ở nơi khác. Khi làm bài, phân biệt đơn vị cư trú với các cơ sở tạo nên quan hệ gia đình.')
plate('SP1035/7.2','Một chuẩn mực đi từ nhà đến trường và trở lại','Family and socialization','Trẻ học thói quen phân loại rác ở trường rồi đề nghị cả nhà cùng làm. Tình huống minh họa chiều tác động nào?',[
 ['Chiều quan sát',['Trường tới nhà','Nhà tới trường','Hai chiều']]
],i=>{
 let s=ink('M20 83L108 22L196 83Z',0,2,washes[0])+rect(34,83,148,90,0)+vt(108,132,'Gia đình',0,17)+rect(341,49,157,124,1)+vt(420,116,'Trường học',1,17)+seq(3,j=>rect(359+44*j,138,30,23,1,'none',2))+ghost(arrow(328,94,194,94,1)+vt(260,79,'Học ở lớp',1,15),i!==1,.28)+ghost(arrow(194,152,328,152,0)+vt(260,139,'Thói quen',0,15),i!==0,.28);
 return [s+tx(260,217,'Trẻ là một chủ thể tham gia trao đổi giữa hai nơi.',15),
 ['Từ thiết chế xã hội tới gia đình','Từ gia đình ra cộng đồng','Gia đình như cầu nối'][i],
 ['Kiến thức từ nhà trường có thể được tiếp nhận và điều chỉnh trong sinh hoạt gia đình.','Một nếp sinh hoạt được rèn ở nhà có thể theo thành viên ra lớp và cộng đồng.','Hai mũi tên minh họa tính qua lại. Gia đình vừa là môi trường gần gũi của cá nhân, vừa tiếp nhận và truyền các chuẩn mực xã hội.'][i],235]
},'Trong chi tiết được kể, ảnh hưởng đi từ nhà trường qua trẻ vào gia đình. Nếu gia đình sau đó chia sẻ kinh nghiệm với lớp, ví dụ có thêm chiều ngược. Hãy chỉ cụ thể sự kiện trên mỗi chiều.')
plate('SP1035/7.3','Một bữa cơm, nhiều chức năng','Functions of the family','Cả nhà cùng nấu ăn, người lớn hướng dẫn trẻ chia phần, rồi các thành viên kể chuyện trong ngày. Nếu hỏi riêng việc chia ngân sách mua thức ăn thì chọn chức năng nào?',[
 ['Tình tiết',['Sinh con','Hướng dẫn trẻ','Chia ngân sách','Lắng nghe nhau'],2]
],i=>{
 let a=[['Tái sản xuất','ra con người'],['Nuôi dưỡng','và giáo dục'],['Kinh tế và tổ chức','tiêu dùng'],['Tình cảm và nhu cầu','tâm sinh lý']];
 let s=ring(260,111,55,0)+seq(4,j=>{let x=j%2?410:110,y=j>1?165:57;return ghost(line(260,111,x,y,j)+tagBox(x-89,y-36,178,72,a[j],j,15),j===i,.38)})+ring(260,111,44,1)+viPerson(260,111,1,13);
 return [s,a[i].join(' '),
 ['Chức năng này liên quan sinh thành và tiếp nối thế hệ. Đây là phạm trù phân tích xã hội, không phải yêu cầu mọi gia đình phải có con.','Người lớn chỉ dẫn kỹ năng và thói quen cho trẻ là một ví dụ về giáo dục trong gia đình.','Quyết định dùng một phần thu nhập để mua thức ăn thuộc việc phân bổ nguồn lực và tổ chức tiêu dùng.','Chia sẻ và lắng nghe để an ủi phản ánh khía cạnh đáp ứng tình cảm và nhu cầu tâm lý.'][i],223]
},'Chọn kinh tế và tổ chức tiêu dùng. Nếu đổi trọng tâm sang dạy trẻ cách chia phần thì là nuôi dưỡng, giáo dục. Cùng một bữa ăn có thể thực hiện nhiều chức năng nhưng mỗi câu hỏi nhấn một hành vi.')
plate('SP1035/7.4','Từ có điều kiện tới tự mình lựa chọn','Conditions for equality and voluntary marriage','Một người có thu nhập riêng và biết quyền của mình. Hai dữ kiện ấy đã đủ để xác nhận quyết định kết hôn thực sự tự nguyện chưa?',[
 ['Chi tiết',['Việc làm','Quyền bình đẳng','Nếp ứng xử','Ý chí cá nhân']]
],i=>{
 let a=[['Việc làm, thu nhập','Cơ sở kinh tế'],['Bảo vệ quyền','Cơ sở chính trị – xã hội'],['Tôn trọng, chia sẻ','Cơ sở văn hóa']];
 let s=seq(3,j=>ghost(tagBox(8+170*j,17,162,75,a[j],j,14)+line(89+170*j,92,260,150,j,true),j===i,.46))+ghost(tagBox(92,148,336,68,['Quyết định của người trong cuộc','Căn cứ về sự tự nguyện'],3,16),i===3,.48);
 return [s,i===3?'Đọc ý chí khi quyết định':a[i][1],
 ['Độc lập kinh tế có thể tạo điều kiện cho khả năng tự quyết. Không thể từ mức lương suy ra ý chí cá nhân.','Quyền được ghi nhận tạo căn cứ chuẩn mực. Cần thông tin thêm về cách thực hiện quyền trong trường hợp cụ thể.','Quan niệm và cách ứng xử có thể hỗ trợ hoặc cản trở quyền tự quyết.','Trọng tâm của hôn nhân tự nguyện là ý chí của chính những người kết hôn. Sự đồng thuận của người thân không tự thay thế sự lựa chọn đó.'][i],232]
},'Chưa. Thu nhập và hiểu biết quyền là các điều kiện hỗ trợ. Muốn đánh giá sự tự nguyện phải xét ý chí thực tế của người trong cuộc và có hay không sự cưỡng ép. Bài tập đang phân biệt các mặt của lý luận gia đình.')
plate('SP1035/7.5','Tách chỗ ở có làm mất chăm sóc?','Household structure and care arrangements','Sau khi một gia đình tách chỗ ở, giờ chăm sóc trực tiếp giảm từ 14 còn 8 mỗi tuần. Nếu có thêm người hỗ trợ 6 giờ, có thể kết luận chất lượng gắn bó vẫn y nguyên không?',[
 ['Giờ người thân trực tiếp',0,16,8,1,' giờ'],['Giờ hỗ trợ bổ sung',0,12,6,1,' giờ']
],(a,b)=>{
 let s=seq(2,j=>{let y=34+j*81,m=j?a:14,n=j?b:0;return tx(11,y+23,j?'Sau':'Trước',16,true,'start')+(m?rect(84,y,13*m,38,0,washes[0],1):'')+(n?rect(84+13*m,y,13*n,38,1,washes[1],1):'')+vt(97+13*(m+n),y+25,(m+n)+' h',1,16,'start')});
 return [s+tx(260,202,'Lục · giờ người thân      Lam · giờ hỗ trợ khác',15),
 'Tổng thời gian đổi '+(a+b-14)+' giờ/tuần',
 'Giả định các giờ không chồng nhau và cùng tính việc chăm sóc. Tách nơi cư trú nói về kết cấu hộ. Cơ cấu người chăm sóc nói về cách thực hiện chức năng. Cảm nhận gắn bó và chất lượng hỗ trợ cần thông tin riêng.',220]
},'Không. Tổng thời lượng sau vẫn 14 giờ nhưng phân công đã đổi. Hai số bằng nhau chưa chứng minh trải nghiệm, nhu cầu được đáp ứng và quan hệ tình cảm không đổi. Nên bổ sung ý kiến của người nhận chăm sóc và người thực hiện.')


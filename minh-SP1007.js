'use strict';

plate('SP1007/1.1','Bốn câu trả lời về nguồn gốc quyền lực','Theories of the origin of the state','Một luận điểm lấy sự thỏa thuận của những người tự do làm cơ sở của quyền lực nhà nước. Dấu hiệu phân biệt với cách giải thích gia trưởng nằm ở đâu?',[
 ['Tiền đề được nêu',['Ý chí thần linh','Quyền trong nhà','Sự thỏa thuận','Phân hóa giai cấp'],2]
],i=>{
 let a=['Thuyết thần quyền','Thuyết gia trưởng','Thuyết khế ước xã hội','Quan điểm Mác – Lênin'],s=[seq(8,j=>line(260+28*Math.cos(j*Math.PI/4),69+28*Math.sin(j*Math.PI/4),260+44*Math.cos(j*Math.PI/4),69+44*Math.sin(j*Math.PI/4),2))+ring(260,69,22,2),
 viPerson(258,32,1,11)+seq(3,j=>line(258,53,164+94*j,78,1)+viPerson(164+j*94,96,0,9)),
 seq(4,j=>viPerson(74+124*j,59,0,11)+line(74+j*124,83,260,124,0)),
 seq(2,k=>seq(4,j=>viPerson(65+268*k+j*41,66,k,10)))+line(259,25,259,107,3,true)][i];
 return [s+arrow(260,125,260,152,i)+tagBox(67,157,386,59,a[i],i,17),
 a[i],['Luận điểm trong học thuyết này đặt nguồn gốc quyền lực ở ý chí siêu nhiên.','Hình quan hệ trong gia đình minh họa cách lý giải quyền lực nhà nước như sự mở rộng quyền gia trưởng.','Sự thỏa thuận của các cá nhân là dấu hiệu cần tìm. Các nhà tư tưởng khế ước có thể khác nhau về điều kiện và phạm vi quyền lực.','Học phần xét biến đổi kinh tế, tư hữu, phân hóa giai cấp và mâu thuẫn giai cấp trong lịch sử.'][i]+' Đây là cách phân loại học thuyết, không phải các mốc liên tiếp.',234]
},'Khế ước lấy thỏa thuận làm nền tảng giải thích. Gia trưởng xuất phát từ quyền trong gia đình được mở rộng. Tránh chọn đáp án chỉ vì cả hai cùng nói đến trật tự xã hội.')
plate('SP1007/1.2','Nhà nước và hội tự nguyện cùng có khoản thu','Public authority and taxation','Một hội thu hội phí và một nhà nước quy định thuế. Việc cùng có khoản thu có đủ để gọi hội phí là thuế không?',[
 ['Xét theo',['Thành viên','Lãnh thổ','Quyền lực công','Thuế']]
],i=>{
 let s=rect(16,19,488,157,1,'none',22)+seq(14,j=>viPerson(49+j%7*70,59+Math.floor(j/7)*72,([1,2,4,9,11].includes(j)&&i===0?0:1),10));
 s+=i===0?'':i===1?rect(16,19,488,157,3,'none',22):i===2?tagBox(126,73,271,43,'Quyền lực công cộng',2):tagBox(126,73,271,43,'Căn cứ luật định',3);
 return [s+vt(260,213,['Các thành viên được tô lục','Phạm vi lãnh thổ','Bộ máy quyền lực công','Nghĩa vụ thuế theo luật'][i],i),
 ['Quan hệ hội viên','Quản lý dân cư theo lãnh thổ','Quyền lực công cộng đặc biệt','Quyền quy định thuế'][i],
 ['Tư cách hội viên là căn cứ tổ chức của một hội giả định. Các hội viên có thể ở nhiều nơi khác nhau.','Việc quản lý theo lãnh thổ là đặc trưng của nhà nước, khác cách tập hợp theo huyết thống hay hội viên.','Phải xét nguồn và phạm vi quyền lực, thẩm quyền công và bộ máy bảo đảm thực hiện, không chỉ tên gọi chức vụ.','Nghĩa vụ nộp thuế có căn cứ luật định. Điều 47 Hiến pháp nêu nghĩa vụ nộp thuế theo luật định. Không phải mọi người đều là đối tượng của mọi sắc thuế.'][i],230]
},'Không. Cần đọc căn cứ đặt ra nghĩa vụ, thẩm quyền và đối tượng phải đóng. Thu hội phí theo quan hệ thành viên khác với quyền quy định thuế của nhà nước.')
plate('SP1007/1.3','Câu đang hỏi việc làm hay cách tổ chức?','Functions and forms of the state','Một đề mô tả việc ký kết điều ước với quốc gia khác rồi hỏi chức năng. Vì sao đáp án “nhà nước đơn nhất” sai loại câu hỏi?',[
 ['Dữ kiện',['Trong nước','Đối ngoại','Cơ quan tối cao','Tổ chức lãnh thổ']]
],i=>{
 let a=[['Đối nội','Đối ngoại'],['Chính thể','Cấu trúc nhà nước']];
 let s=seq(2,j=>{let x=13+255*j;return vt(x+119,24,j?'Hình thức':'Chức năng',j,16)+seq(2,k=>ghost(tagBox(x,45+68*k,238,56,a[j][k],j),i===j*2+k,.38))});
 return [s+tx(260,214,'Hình chỉ đặt cạnh bốn đáp án của ví dụ.',15),
 a[Math.floor(i/2)][i%2],
 ['Một nhiệm vụ trong phạm vi đời sống trong nước được xét theo chức năng đối nội.','Quan hệ chính thức giữa các quốc gia gợi chức năng đối ngoại. Câu hỏi về cơ quan nào có thẩm quyền là một bước khác.','Cách thành lập, tổ chức và quan hệ giữa những cơ quan quyền lực tối cao gợi hình thức chính thể.','Quan hệ giữa toàn quốc và các bộ phận lãnh thổ gợi hình thức cấu trúc nhà nước. Khi học hình thức nhà nước còn có chế độ chính trị.'][i],231]
},'Ký kết trong quan hệ giữa các quốc gia gợi chức năng đối ngoại. Đơn nhất mô tả hình thức cấu trúc. Một nhà nước có cùng cấu trúc vẫn thực hiện cả chức năng đối nội và đối ngoại.')
plate('SP1007/1.4','Lần theo động từ trong Hiến pháp','Constitutional functions of central institutions','Câu “thực hành quyền công tố và xét xử đều do một cơ quan thực hiện” đã ghép nhầm hai chủ thể nào?',[
 ['Động từ',['Lập hiến, lập pháp','Hành pháp','Xét xử','Công tố']]
],i=>{
 let a=[['Quốc hội','Điều 69'],['Chính phủ','Điều 94'],['Tòa án nhân dân','Điều 102'],['Viện kiểm sát nhân dân','Điều 107']];
 let s=seq(4,j=>ghost(tagBox(8+255*(j%2),15+92*Math.floor(j/2),248,76,a[j],j,16),i===j,.39));
 return [s+tx(260,220,'Hiến pháp · đối chiếu bản hợp nhất 52/VBHN-VPQH',15),
 a[i].join(' · '),['Quốc hội là cơ quan đại biểu cao nhất của Nhân dân, cơ quan quyền lực nhà nước cao nhất và thực hiện quyền lập hiến, lập pháp.','Chính phủ là cơ quan hành chính nhà nước cao nhất, thực hiện quyền hành pháp và là cơ quan chấp hành của Quốc hội.','Tòa án nhân dân thực hiện quyền tư pháp với chức năng xét xử.','Viện kiểm sát nhân dân thực hành quyền công tố, đồng thời kiểm sát hoạt động tư pháp.'][i],237]
},'Viện kiểm sát nhân dân gắn với công tố. Tòa án nhân dân gắn với xét xử. Các cơ quan cùng tham gia một vụ án hình sự có chức năng tố tụng khác nhau. Đọc Điều 102 và 107 để đối chiếu.')
plate('SP1007/1.5','Hai cấp hành chính và hai loại cơ quan','Local government and representative institutions','Sơ đồ cũ có ba cấp hành chính địa phương. Khi đề yêu cầu khuôn khổ sau sửa đổi 2025, có nên coi HĐND và UBND là tên hai cấp mới?',[
 ['Lớp thông tin',['Đơn vị hành chính','Cơ quan đại diện','Cơ quan chấp hành']]
],i=>{
 let s=seq(2,j=>ghost(tagBox(10,12+81*j,500,65,j?['Cấp xã','Xã · phường · đặc khu']:['Cấp tỉnh','Tỉnh · thành phố trực thuộc trung ương'],j,16),i===0,.57));
 s+=seq(2,j=>ghost(tagBox(10+255*j,177,244,59,j?'UBND':'HĐND',j+2,18),i===j+1,.42));
 return [s,['Hai cấp đơn vị hành chính','Hội đồng nhân dân','Ủy ban nhân dân'][i],
 ['Điều 110 Hiến pháp và Điều 1 Luật Tổ chức chính quyền địa phương năm 2025 là mốc để đọc lại sơ đồ cũ. Hai dòng trên là các loại đơn vị.','HĐND là cơ quan quyền lực nhà nước ở địa phương, đại diện ý chí, nguyện vọng và quyền làm chủ của Nhân dân địa phương. Xem Điều 113 Hiến pháp.','Ở cấp chính quyền có tổ chức tương ứng, UBND là cơ quan chấp hành của HĐND và là cơ quan hành chính nhà nước ở địa phương. Xem Điều 114 Hiến pháp và quy định riêng cho địa bàn.'][i],250]
},'Không. Cấp tỉnh và cấp xã là hai cấp đơn vị hành chính. HĐND và UBND là tên cơ quan với chức năng khác nhau. Khi đề nêu một địa bàn cụ thể, cần đối chiếu quy định tổ chức tương ứng.')


plate('SP1007/2.1','Từ lời khuyên đến nghĩa vụ có căn cứ','Legal and social norms','Ở nhà, mọi người nhắc nhau giữ lời hứa. Trong hợp đồng hợp pháp, hai bên cũng cam kết về ngày giao hàng. Có thể chỉ dựa vào lời khuyên đạo đức để suy mọi lời hứa đều có chế tài nhà nước?',[
 ['Căn cứ được nêu',['Ứng xử','Nội quy','Quy phạm','Cam kết']]
],i=>{
 let a=[['Tôn trọng lời hứa','Dư luận và lương tâm'],['Quy tắc riêng của nhóm','Trong phạm vi nội bộ'],['Quy tắc xử sự chung','Do Nhà nước bảo đảm'],['Giao hàng theo thỏa thuận','Quyền và nghĩa vụ cụ thể']][i];
 let s=seq(2,j=>viPerson(83+j*351,58,j,14))+line(110,59,410,59,2,true)+tagBox(153,22,212,74,'Lời hứa giao đúng hẹn',1,15)+arrow(260,102,260,136,i)+tagBox(64,143,392,74,a,i,17);
 return [s,a[0],['Chuẩn mực đạo đức giúp đánh giá ứng xử. Muốn có kết luận pháp lý cần căn cứ phát sinh nghĩa vụ phù hợp.','Quy tắc nội bộ có phạm vi chủ thể nhất định. Có văn bản chưa làm một nội quy thành văn bản quy phạm pháp luật.','Xét tính áp dụng chung, hình thức xác định và cơ chế bảo đảm bởi Nhà nước. Cần tìm văn bản hoặc nguồn phù hợp.','Hợp đồng có hiệu lực làm phát sinh quyền và nghĩa vụ cụ thể của các bên. Không đồng nhất chính bản hợp đồng với văn bản quy phạm.'][i],234]
},'Không. Một chuẩn mực có thể đồng thời được nhìn dưới góc đạo đức và pháp lý. Muốn suy trách nhiệm cụ thể cần chỉ ra căn cứ pháp lý, quyền nghĩa vụ và sự kiện liên quan. Lời khuyên đạo đức không tự thực hiện vai trò đó.')
plate('SP1007/2.2','Tên gọi văn bản có đủ để phân loại?','Normative instrument and individual decision','Cùng mang tên “quyết định”, một văn bản chứa quy tắc chung và một văn bản xử lý hồ sơ riêng của A. Cần kiểm tra thêm gì trước khi gọi văn bản thứ nhất là văn bản quy phạm?',[
 ['Văn liệu',['Quy tắc chung','Hồ sơ A','Bản án','Tập quán']]
],i=>{
 let a=[['Nhiều trường hợp','Quy tắc chung'],['Một việc cụ thể','Cá biệt'],['Phán quyết đã có','Chưa rõ là án lệ'],['Ứng xử lặp lại','Xét điều kiện áp dụng']][i];
 let s=viBook(95,67,1)+arrow(167,100,214,100,1)+tagBox(221,54,282,98,a,i,17)+tx(260,202,['Đối chiếu Điều 2 và 3 Luật Ban hành VBQPPL','Đọc chủ thể, đối tượng và nội dung quyết định','Đối chiếu việc lựa chọn và công bố án lệ','Đối chiếu Điều 5 Bộ luật Dân sự'][i],15);
 return [s,a[1],['Ngoài nội dung có quy phạm, còn phải xét thẩm quyền, hình thức, trình tự và thủ tục ban hành theo luật.','Một quyết định áp dụng cho một hồ sơ xác định không đương nhiên chứa quy tắc xử sự chung.','Cần kiểm tra bản án, quyết định có lập luận hoặc phán quyết được lựa chọn và công bố thành án lệ theo thủ tục hay không.','Trong dân sự, khi các bên không thỏa thuận và pháp luật không quy định, có thể xét tập quán phù hợp với các nguyên tắc cơ bản của pháp luật dân sự.'][i],220]
},'Kiểm tra đúng chủ thể có thẩm quyền, đúng hình thức, trình tự và thủ tục theo Luật Ban hành văn bản quy phạm pháp luật, Điều 2–3. Tên “quyết định” hoặc việc đăng trên trang web không tự xác định hiệu lực và loại văn bản.')
plate('SP1007/2.3','Một quy tắc có thể nằm rải ở mấy điều?','Hypothesis, disposition and sanction','Quy tắc giả định ghi “Khi thuộc nhóm A, người nộp phải gửi bảng X. Hệ quả của việc không gửi quy định tại Điều Y”. Chỉ từ đây có kết luận không có chế tài không?',[
 ['Phần được đánh dấu',['Điều kiện','Xử sự','Dẫn chiếu','Hệ quả']]
],i=>{
 let a=[['Khi thuộc nhóm A','Giả định'],['Phải gửi bảng X','Quy định'],['Xem Điều Y','Dẫn chiếu'],['Hậu quả tại Y','Chế tài giả định']];
 let s=seq(4,j=>ghost(tagBox(11+251*(j%2),11+103*Math.floor(j/2),244,77,a[j],j,15),j===i,.47))+arrow(201,101,305,101,2)+tx(260,226,'Ví dụ tự đặt, không phải một điều luật đang có hiệu lực.',15);
 return [s,a[i].join(' · '),['Tìm người và tình huống làm cho quy tắc phát sinh tác dụng.','Đây là cách xử sự bắt buộc trong câu giả định, khác với vế mô tả điều kiện.','Lời dẫn chỉ nơi phải đọc tiếp. Chưa biết nội dung cụ thể của hậu quả.','Nếu Điều Y thực sự quy định hậu quả pháp lý bất lợi đối với vi phạm này thì mới ghép được phần chế tài tương ứng.'][i]]
},'Chưa. Phân biệt điều khoản đang đọc với quy phạm cần tái dựng. Việc chưa thấy chế tài ngay trong câu không có nghĩa không có. Cần đọc Điều Y và điều kiện áp dụng trước khi nêu hệ quả.')
plate('SP1007/2.4','Ngày ký, ngày hiệu lực hay ngày nộp hồ sơ?','Effective date and transitional provision','Quy tắc giả định ký ngày 1, có hiệu lực ngày 10. Hồ sơ nộp ngày 8, giải quyết ngày 15. Điều khoản chuyển tiếp giữ quy tắc cũ cho hồ sơ đã nộp trước ngày 10. Dùng bản nào?',[
 ['Ngày nộp trong tháng giả định',2,18,8,1,''],['Điều khoản chuyển tiếp',['Theo ngày nộp','Theo ngày giải quyết']]
],(d,i)=>{
 let x=t=>25+24*(t-1),v=Math.max(15,d),t=i?v:d;
 let s=line(25,109,484,109,1)+line(x(10),33,x(10),176,3,true)+vt(x(10),24,'Ngày 10 · hiệu lực',3,15)+seq(20,j=>line(x(j+1),103,x(j+1),115,1,false,1))+dot(x(d),109,6,0)+dot(x(v),109,4,3)+vt(Math.max(60,x(d)),78,'Nộp · '+d,0,15)+vt(Math.min(436,x(v)),151,'Giải quyết · '+v,3,15)+vt(25,145,'Ký · 1',1,15,'start');
 return [s+tx(260,211,(i?'Xét ngày giải quyết · ':'Xét ngày nộp · ')+t+(t<10?' trước ngày 10':' từ ngày 10 trở đi'),16),
 'Mốc xét là ngày '+t+' · '+(t<10?'bản cũ':'bản mới'),
 'Bài cố ý cho hai cách viết quy định chuyển tiếp khác nhau. '+(i?'Ngày giải quyết trong hình là ngày '+v+'. Theo điều khoản giả định này, từ ngày 10 dùng bản mới.':d<10?'Nộp ngày '+d+', trước ngày 10 nên dùng bản cũ.':'Nộp ngày '+d+', không còn trước ngày 10 nên dùng bản mới.')+' Với văn bản thật, đọc thêm phạm vi địa bàn và đối tượng.',231]
},'Dùng bản cũ theo đúng điều khoản giả định của câu hỏi. Khi thử đổi điều khoản thành căn cứ ngày giải quyết thì kết quả thay đổi. Không có quy tắc duy nhất lấy ngày ký hoặc ngày xử lý cho mọi hồ sơ.')


plate('SP1007/2.5','Chiếc xe đạp và quyền dùng chiếc xe','Elements of a legal relationship','An cho Bình mượn xe miễn phí rồi hai người thỏa thuận trả xe sớm. Xe vẫn nằm ở cùng một chỗ. Việc đổi hạn có làm thay đổi quan hệ pháp luật không?',[
 ['Xem thành phần',['Chủ thể','Lợi ích','Quyền và nghĩa vụ','Sự kiện']]
],i=>{
 let s=ghost(viPerson(64,59,0,14)+vt(64,111,'An',0)+viPerson(451,59,1,14)+vt(451,111,'Bình',1),i===0,.46)+ghost(ring(210,79,28,1,'none')+ring(313,79,28,1,'none')+vplot([[210,79],[237,34],[261,79],[210,79],[261,79],[292,34],[237,34],[261,79]],0,3)+line(285,18,313,79,0,false,3),i===1,.5)+ghost(arrow(103,120,412,120,2)+arrow(412,143,103,143,2),i===2,.48)+ghost(tagBox(45,166,432,55,'Thỏa thuận mới về thời hạn trả xe',3,16),i===3,.42);
 return [s,['Hai bên của quan hệ mượn tài sản','Lợi ích gắn với việc sử dụng tài sản','Phải phân biệt quyền và nghĩa vụ của mỗi bên','Thỏa thuận thay đổi làm đổi nội dung'][i],
 ['An và Bình là chủ thể. Chiếc xe là tài sản được nhắc tới, không phải chủ thể.','Trong cách tiếp cận của bài, khách thể liên quan lợi ích mà các bên hướng tới. Chiếc xe là đối tượng vật chất cụ thể.','Bình được sử dụng trong phạm vi đã thỏa thuận và phải hoàn trả theo nghĩa vụ. An có quyền và nghĩa vụ tương ứng theo quan hệ mượn.','Nếu thỏa thuận sửa hạn có hiệu lực, thời điểm phải thực hiện nghĩa vụ đã đổi. Không cần chiếc xe di chuyển ngay mới phát sinh thay đổi pháp lý.'][i]]
},'Có, với giả định thỏa thuận mới có hiệu lực. Việc đổi hạn là sự kiện pháp lý làm thay đổi nội dung nghĩa vụ hoàn trả. Hai chủ thể và đối tượng vật chất vẫn giữ nguyên.')
plate('SP1007/2.6','Được làm, phải làm hay không được làm?','Forms of legal implementation','A gửi đơn yêu cầu bảo vệ quyền của mình, B nộp khoản có nghĩa vụ phải nộp. Cả hai đều hành động tích cực. Vì sao chưa thể gọi cả hai là thi hành pháp luật?',[
 ['Tình huống',['Kiềm chế','Làm nghĩa vụ','Dùng quyền','Quyết định cá biệt'],2]
],i=>{
 let a=[['Điều cấm','Không làm điều bị cấm'],['Nghĩa vụ','Làm điều bắt buộc'],['Quyền','Chọn sử dụng quyền'],['Thẩm quyền','Xử lý vụ việc cụ thể']];
 let s=seq(4,j=>ghost(tagBox(8+127*j,14,121,56,a[j][0],j,15),i===j,.39))+arrow(69+i*127,76,260,130,i)+tagBox(49,135,422,72,a[i][1],i,18);
 return [s,['Tuân thủ pháp luật','Thi hành pháp luật','Sử dụng pháp luật','Áp dụng pháp luật'][i],
 ['Trong phân loại bốn hình thức của học phần, tuân thủ nhấn việc kiềm chế điều bị cấm.','Thi hành nhấn chủ thể chủ động thực hiện một nghĩa vụ bắt buộc.','Khi lựa chọn thực hiện quyền mà pháp luật cho phép, chủ thể sử dụng pháp luật.','Trường hợp điển hình là chủ thể có thẩm quyền căn cứ pháp luật để giải quyết một việc cụ thể theo quy định.'][i],226]
},'A chủ động sử dụng quyền, B chủ động thực hiện nghĩa vụ. Dấu hiệu cần xét là tính bắt buộc hay lựa chọn và tư cách chủ thể. Chỉ dựa vào hành động hay không hành động chưa phân biệt đủ bốn hình thức.')
plate('SP1007/2.7','Cùng là tiền, trách nhiệm nào đang được xét?','Grounds for legal liability','Một người bồi thường thiệt hại cho người khác. Có thể coi khoản này tự động thay thế mọi trách nhiệm hành chính hay hình sự nếu có không?',[
 ['Nguồn yêu cầu',['Bù thiệt hại','Phạt hành chính','Bản án hình sự','Kỷ luật lao động']]
],i=>{
 let a=[['Hậu quả dân sự','Khắc phục thiệt hại'],['Xử phạt hành chính','Theo căn cứ xử phạt'],['Hình phạt tiền','Theo bản án hình sự'],['Xử lý kỷ luật','Không được phạt tiền thay']][i];
 let s=ring(82,109,57,2)+vt(82,117,'₫',2,35)+arrow(150,109,198,109,1)+tagBox(207,53,303,108,a,i,17)+tx(260,217,'Xem căn cứ, chủ thể quyết định và mục đích.',15);
 return [s,a[0],['Tìm căn cứ bồi thường, thiệt hại, quan hệ nhân quả và điều kiện trách nhiệm tương ứng.','Cần có hành vi thuộc phạm vi xử phạt, căn cứ pháp luật và quyết định của chủ thể có thẩm quyền.','Không phân loại phạt tiền chỉ dựa vào số tiền. Cần đọc loại quyết định và chế định của luật hình sự được áp dụng.','Điều 127 Bộ luật Lao động cấm phạt tiền hoặc cắt lương thay việc xử lý kỷ luật. Trách nhiệm vật chất có căn cứ riêng.'][i],235]
},'Không tự động thay thế. Cần phân tích từng căn cứ. Một hành vi có thể gây thiệt hại phải bồi thường đồng thời đặt ra trách nhiệm khác. Không tự cộng các chế tài khác nhau cho cùng hành vi khi chưa kiểm tra quy định áp dụng.')


plate('SP1007/3.1','Cùng một bức ảnh, hai lợi ích khác nhau','Personal rights and property interests','Một người thuê chụp ảnh và trả đủ tiền. Sau đó xuất hiện tranh luận về việc dùng chân dung để quảng cáo. Phiếu thanh toán tự nó đã trả lời câu hỏi về quyền đối với hình ảnh chưa?',[
 ['Đọc tài liệu',['Bảng giá','Phiếu thu','Thỏa thuận dùng ảnh','Phạm vi công bố']]
],i=>{
 let s=rect(18,27,176,161,1,'none')+viPerson(106,106,1,30)+seq(2,j=>ghost(arrow(202,107,256,56+j*98,j)+tagBox(261,19+98*j,247,75,j?['Quyền đối với hình ảnh','Điều 32 BLDS']:['Thù lao dịch vụ','Quan hệ tài sản'],j,15),i<2?j===0:j===1,.36));
 return [s+tx(260,225,['Bảng giá · Xem giá dịch vụ','Phiếu thu · Xem khoản đã trả','Thỏa thuận · Xem sự đồng ý','Phạm vi công bố · Xem cách dùng ảnh'][i],16),
 ['Số tiền phải trả','Bằng chứng về thanh toán','Có sự đồng ý nào?','Mục đích sử dụng và giới hạn'][i],
 ['Giá dịch vụ mô tả lợi ích có thể định lượng bằng tiền.','Mức và nội dung ghi trên phiếu là chứng cứ cần đối chiếu về thanh toán. Không mặc định phiếu chứa điều khoản về quyền dùng ảnh.','Cần đọc nội dung đồng ý, mục đích sử dụng, thỏa thuận về thù lao và ngoại lệ nếu có theo Điều 32.','So cách dùng ảnh thực tế với thỏa thuận và các trường hợp luật quy định. Sự tồn tại của khoản tiền không làm quyền đối với hình ảnh mất tính nhân thân.'][i],244]
},'Chưa. Trả tiền dịch vụ thuộc quan hệ tài sản. Quyền đối với hình ảnh là quyền nhân thân. Điều 32 BLDS có quy tắc về đồng ý, mục đích thương mại và các ngoại lệ. Phải xét từng nội dung, không suy quyền sử dụng vô hạn chỉ từ việc đã trả tiền.')
plate('SP1007/3.2','Vạch tuổi phải đi cùng loại giao dịch','Civil act capacity of minors','Một người vừa đủ 15 tuổi muốn bán động sản phải đăng ký. Chỉ căn cứ việc đã qua mốc 15, có thể kết luận tự quyết định mọi giao dịch chưa?',[
 ['Tuổi đã đủ',4,18,15,1,' tuổi'],['Tình huống',['Sinh hoạt hằng ngày phù hợp','Động sản phải đăng ký'],1]
],(n,i)=>{
 let x=t=>32+25*t,j=n<6?0:n<15?1:n<18?2:3;
 let s=seq(4,k=>{let a=[0,6,15,18,19],t=a[k],u=a[k+1];return rect(x(t),70,x(u)-x(t),41,k,washes[k],0)+tx(x(t),138,t,16,true)})+arrow(x(n),26,x(n),66,3)+tagBox(20,166,480,59,[['Chưa đủ 6 tuổi','Từ đủ 6 đến chưa đủ 15 tuổi','Từ đủ 15 đến chưa đủ 18 tuổi','Từ đủ 18 tuổi'][j],i?'Động sản phải đăng ký':'Sinh hoạt hằng ngày phù hợp'],j,16);
 return [s,'Đối chiếu '+['khoản 2 Điều 21','khoản 3 Điều 21','khoản 4 Điều 21','Điều 20'][j]+' BLDS',
 [ 'Giao dịch dân sự của người chưa đủ 6 tuổi do người đại diện theo pháp luật xác lập, thực hiện.',i?'Cần sự đồng ý của người đại diện theo pháp luật trong ví dụ.':'Giao dịch phục vụ nhu cầu sinh hoạt hằng ngày phù hợp lứa tuổi thuộc ngoại lệ theo khoản 3.',i?'Dù đã đủ 15, vẫn phải có sự đồng ý của người đại diện theo pháp luật đối với giao dịch liên quan động sản phải đăng ký.':'Được tự xác lập, thực hiện trong trường hợp thông thường của ví dụ. Chú ý bất động sản, động sản phải đăng ký và ngoại lệ khác theo luật.','Theo nguyên tắc, người thành niên có năng lực hành vi dân sự đầy đủ, trừ các trường hợp luật quy định tại Điều 22 đến 24.'][j]+' Chỉ xét yêu cầu về tuổi theo BLDS trong mô hình.',244]
},'Chưa. Người từ đủ 15 đến chưa đủ 18 tuổi giao dịch liên quan động sản phải đăng ký vẫn cần sự đồng ý của người đại diện theo pháp luật theo khoản 4 Điều 21 BLDS. Phân biệt khả năng có tài sản với khả năng tự mình định đoạt nó.')
plate('SP1007/3.3','Ba tên xuất hiện trong một hợp đồng','Legal person, branch and representative','Hợp đồng có tên công ty P, chi nhánh C và chữ ký của D. Có thể đếm ngay ba pháp nhân cùng giao kết không?',[
 ['Hồ sơ đang mở',['Công ty P','Chi nhánh C','Người ký D','Phạm vi ký']]
],i=>{
 let s=ghost(tagBox(149,8,222,62,['P · công ty','Giả định là pháp nhân'],1,15),i===0,.55)+ghost(line(260,70,114,112,1)+tagBox(8,112,222,65,['C · chi nhánh','Đơn vị phụ thuộc'],0,15),i===1,.49)+ghost(line(260,70,392,112,1)+tagBox(275,112,237,65,['D · người ký','Xét căn cứ đại diện'],2,15),i===2,.49)+ghost(tagBox(63,194,394,43,'Hành vi có thuộc phạm vi đại diện?',3),i===3,.43);
 return [s,['Tư cách pháp nhân','Vị trí của chi nhánh','Căn cứ đại diện','Phạm vi đại diện'][i],['P được giả định đáp ứng các điều kiện của pháp nhân theo Điều 74 BLDS. Tên thương mại riêng lẻ chưa đủ cho mọi loại đơn vị.','Chi nhánh là đơn vị phụ thuộc, không phải pháp nhân. Văn phòng đại diện cũng là đơn vị phụ thuộc nhưng có chức năng riêng. Xem Điều 84.','Cần xem D ký nhân danh ai, theo căn cứ nào và văn bản liên quan còn hiệu lực hay không.','Đối chiếu nội dung giao dịch với phạm vi, thời hạn đại diện theo Điều 139, 141 và quy định liên quan. Nếu vượt phạm vi, phải xem cả quy tắc và ngoại lệ tương ứng.'][i],253]
},'Không. C là đơn vị phụ thuộc, D là người ký. Nếu D đại diện hợp lệ cho P và giao dịch trong phạm vi, quyền và nghĩa vụ theo giao dịch phát sinh với P. Bài thực tế cần đọc tư cách các bên ghi trong hồ sơ.')
plate('SP1007/3.4','Nắm giữ, khai thác hay chuyển quyền?','Possession, use and disposition','An cho Bình thuê căn hộ đúng thỏa thuận. Bình đang giữ chìa khóa và dùng căn hộ. Chỉ từ hai dữ kiện này có thể kết luận Bình được bán căn hộ không?',[
 ['Chi tiết',['Giữ và kiểm soát','Sử dụng','Chuyển sở hữu','Thu tiền thuê']]
],i=>{
 let s=ink('M30 90L120 24L210 90Z',1,2,washes[1])+rect(46,90,149,100,1)+rect(78,119,38,70,0)+rect(138,117,32,35,1,'none')+dot(106,155,3,0)+arrow(206,117,260,117,i)+tagBox(269,64,238,105,[['Chiếm hữu','Nắm giữ, chi phối'],['Sử dụng','Khai thác công dụng'],['Định đoạt','Chuyển quyền sở hữu'],['Lợi tức','Khoản lợi từ khai thác']][i],i,16);
 return [s+tx(260,225,'BLDS · Điều 109, 158, 179, 189 và 192',15),
 ['Chiếm hữu có thể có căn cứ hợp đồng','Sử dụng trong phạm vi thuê','Bán là một hình thức định đoạt','Tiền thuê có thể là lợi tức'][i],
 ['Nhìn hành vi nắm giữ và chi phối tài sản trong hoàn cảnh cụ thể. Người chiếm hữu không nhất thiết là chủ sở hữu.','Quyền khai thác công dụng có thể được chuyển theo thỏa thuận trong phạm vi hợp pháp.','Cần quyền định đoạt hoặc căn cứ được thực hiện thay chủ thể có quyền. Việc thuê riêng nó chưa trao quyền bán.','Theo Điều 109, phân biệt lợi tức do khai thác tài sản với hoa lợi là sản vật tự nhiên mà tài sản mang lại.'][i],242]
},'Không. Dữ kiện sử dụng và chiếm hữu theo hợp đồng thuê chưa cho quyền định đoạt. Muốn bán thay chủ sở hữu cần có căn cứ hợp pháp riêng. Đọc Điều 158 và các quy định về quyền định đoạt trong BLDS.')


plate('SP1007/3.5','Có chữ ký đã đủ chưa?','Conditions for validity of a civil transaction','Một đề chỉ cho biết có chữ ký hai bên và đã trả tiền. Nếu không cung cấp thêm dữ kiện, có thể kết luận chắc chắn giao dịch có hiệu lực không?',[
 ['Điều kiện cần đối chiếu',['Chủ thể','Ý chí','Nội dung','Hình thức']]
],i=>{
 let a=[['Chủ thể','Năng lực phù hợp'],['Ý chí','Tự nguyện'],['Mục đích và nội dung','Điều cấm, đạo đức xã hội'],['Hình thức','Khi luật quy định']];
 let s=seq(4,j=>ghost(tagBox(7+256*(j%2),12+93*Math.floor(j/2),250,80,a[j],j,15),i===j,.43));
 return [s+tx(260,220,'Điều 117 và 119 BLDS · hình thức có điều kiện',15),
 a[i][0],['Kiểm tra năng lực pháp luật và năng lực hành vi phù hợp với giao dịch, cùng việc đại diện nếu có.','Chữ ký là dữ kiện về biểu hiện ý chí. Cần xét thêm việc tự nguyện, nhầm lẫn, lừa dối hay cưỡng ép nếu đề nêu.','Xem mục đích và nội dung có vi phạm điều cấm của luật hoặc trái đạo đức xã hội hay không.','Chỉ khi luật quy định hình thức là điều kiện có hiệu lực mới xét theo căn cứ ấy. Phải kiểm tra cả ngoại lệ, gồm trường hợp ở Điều 129 khi đủ điều kiện.'][i],238]
},'Chưa đủ. Đối chiếu chủ thể, ý chí, mục đích, nội dung rồi điều kiện về hình thức nếu pháp luật có quy định. Cũng không suy ngược rằng hễ thiếu một dữ kiện trong đề thì giao dịch đương nhiên vô hiệu.')
plate('SP1007/3.6','Khoản yêu cầu và thiệt hại có căn cứ','Damage and contributory fault','Trong bài bồi thường ngoài hợp đồng, yêu cầu 120 triệu nhưng thiệt hại có căn cứ 100 triệu, trong đó 20 triệu do lỗi bên bị thiệt hại. Theo giả định chỉ có các yếu tố này, lấy 120 hay 100 làm cơ sở?',[
 ['Thiệt hại có căn cứ',60,120,100,5,' triệu'],['Tỷ lệ phần do lỗi bên bị thiệt hại',0,60,20,5,'%']
],(m,p)=>{
 let a=m*p/100,b=m-a;
 return [tx(260,25,'Yêu cầu ban đầu · 120 triệu đồng',16,true)+vstrip(15,43,490,50,[[b,0,'Phần còn'],[a,3,'Tự chịu'],[120-m,2,'']])+['Phần có căn cứ còn lại','Do lỗi của bên bị thiệt hại','Chưa có căn cứ trong đề'].map((z,j)=>dot(26,127+j*37,6,[0,3,2][j])+tx(44,132+j*37,z,15,true,'start')+tx(492,132+j*37,vf([b,a,120-m][j])+' triệu',15,true,'end')).join(''),
 'Phần còn lại trong bài '+vf(b)+' triệu đồng',
 'Khoản 4 Điều 585 BLDS loại phần thiệt hại do lỗi của bên bị thiệt hại. Đề giả định các điều kiện phát sinh trách nhiệm và quan hệ nhân quả đã được làm rõ, phần lỗi đã được phân bổ, không có yếu tố giảm khác.',230]
},'Lấy phần 100 triệu đã có căn cứ, loại 20 triệu do chính bên bị thiệt hại gây ra. Kết quả trong bài là 80 triệu. Khoản yêu cầu trong đơn không tự xác định mức bồi thường. Các vụ thực còn phụ thuộc chứng cứ và quy định áp dụng.')
plate('SP1007/3.7','Khoanh phần của người mất trước khi chia','Estate and outstanding obligations','Tài sản chung 900 triệu, người mất có phần được xác định là 1/3. Tài sản riêng 120 triệu, nghĩa vụ và chi phí hợp lệ 70 triệu. Có phải chia ngay cả 1.020 triệu?',[
 ['Phần đã xác định trong khối chung',['1/3','1/2','2/3']],['Nghĩa vụ và chi phí',0,200,70,10,' triệu']
],(i,d)=>{
 let m=[300,450,600][i],t=m+120;
 let s=tx(16,29,'Tài sản chung · 900 triệu',16,true,'start')+vstrip(16,47,468,43,[[m,0,'Phần người mất'],[900-m,1,'Phần người khác']])+tx(16,129,'Di sản gồm '+m+' chung và 120 riêng',15,true,'start')+vstrip(16,146,468*t/900,43,[[t-d,0,'Còn để chia'],[d,3,'Trừ']])+tx(260,229,'Hai thanh cùng thang đo · triệu đồng',15);
 return [s,'Di sản '+t+' triệu · Còn '+(t-d)+' triệu để chia',
 'Theo Điều 612 BLDS, chỉ tính tài sản riêng và phần của người mất trong tài sản chung. Thực hiện nghĩa vụ và chi phí theo phạm vi, thứ tự luật định ở Điều 615 và 658. Tỷ phần trong hình do đề bài cho sẵn.',247]
},'Không. Tách 600 triệu của người khác ra trước. Di sản là 900/3 + 120 = 420 triệu. Khối còn lại để chia theo giả định là 420 − 70 = 350 triệu. Cần phân biệt số di sản ban đầu và số sau thanh toán.')
plate('SP1007/3.8','Chia theo nhánh trước khi đếm cháu','Inheritance by representation','P mất không di chúc, để lại 600 triệu ròng. P chỉ có con A còn sống và nhánh con B đã chết trước, B có ba con. Có chia đều 600 cho bốn người đang sống không?',[
 ['Số con của B',1,4,3,1,''],['Di sản ròng',240,960,600,60,' triệu']
],(n,m)=>{
 let s=tagBox(169,9,182,44,'P · '+m+' triệu',1)+line(260,53,123,88,1)+line(260,53,372,88,1)+tagBox(11,87,224,59,['A còn sống',m/2+' triệu'],0)+tagBox(267,87,237,59,['B chết trước','Nhánh '+m/2+' triệu'],2);
 s+=seq(n,j=>{let x=262+(j-(n-1)/2)*125;return line(384,147,x,184,2)+tagBox(x-55,182,110,56,['Cháu '+(j+1),vf(m/(2*n))+' tr'],1,15)});
 return [s,'A nhận '+m/2+' triệu · Mỗi cháu '+vf(m/(2*n))+' triệu',
 'Điều 651 và 652 BLDS. Giả định không còn ai khác ở hàng thứ nhất, các cháu là con của B, tất cả đủ điều kiện và B sẽ được hưởng nếu còn sống. Các cháu cùng hưởng phần của nhánh B. Không chia di sản riêng của B ở đây.',253]
},'Không. Tính như có hai suất A và B, mỗi suất 300 triệu. A nhận 300, ba con của B chia đều 300 nên mỗi người nhận 100 triệu. Thế vị cần xét đúng trường hợp chết trước hoặc cùng thời điểm, không áp dụng cho mọi trường hợp vắng mặt.')
plate('SP1007/3.9','Bảo vệ hai phần ba của một suất nào?','Compulsory share under a will','Di sản ròng 900 triệu, nếu chia theo luật có ba suất bằng nhau. Một người thuộc diện Điều 644 đủ điều kiện đã được di chúc cho 120 triệu. Còn thiếu bao nhiêu tới mức bảo vệ?',[
 ['Số suất theo pháp luật',2,6,3,1,' suất'],['Người được bảo vệ đã nhận theo di chúc',0,360,120,10,' triệu']
],(n,m)=>{
 let a=900/n,b=2*a/3,p=Math.max(0,b-m);
 let s=vchart(['Một suất luật','Mức 2/3','Được cho','Còn thiếu'],[a,b,m,p],' triệu',450);
 return [s+tx(260,211,'Một người đang xét · không giải chia lại toàn bộ di sản',15),
 'Mức bảo vệ '+vf(b)+' triệu · Cần đối chiếu thêm '+vf(p)+' triệu',
 'Điều 644 BLDS áp dụng cho nhóm luật chỉ định như con chưa thành niên, cha, mẹ, vợ, chồng, con thành niên không có khả năng lao động. Đã giả định người này không từ chối, có quyền hưởng và không còn phần hưởng khác.',231]
},'Một suất luật bằng 900/3 = 300 triệu. Hai phần ba của một suất là 200 triệu, nên còn thiếu 80 triệu. Không lấy hai phần ba toàn di sản, cũng không cộng đủ 200 vào 120 triệu đã được cho.')


plate('SP1007/3.10','Ai yêu cầu, ai bị yêu cầu và ai liên quan?','Civil proceedings and party roles','A kiện B để đòi khoản tiền. Kết quả có thể ảnh hưởng quyền của C nhưng A không kiện C. Chỉ vì C xuất hiện trong hồ sơ, có phải C cũng là bị đơn?',[
 ['Chi tiết đang xét',['A khởi kiện','B bị kiện','Quyền của C','Yêu cầu không tranh chấp']]
],i=>{
 let s=i===3?tagBox(23,65,179,70,'Người yêu cầu',1)+arrow(209,101,302,101,1)+tagBox(309,65,185,70,'Tòa án',1):ghost(tagBox(8,25,176,70,['A','Khởi kiện'],0),i===0,.44)+arrow(191,61,327,61,1)+ghost(tagBox(333,25,176,70,['B','Bị kiện'],1),i===1,.44)+ghost(line(261,70,261,124,2,true)+tagBox(141,128,240,60,['C','Có thể bị ảnh hưởng'],2,15),i===2,.45);
 return [s+tx(260,223,'Giả định đơn vị, người tham gia và yêu cầu đã được nêu rõ.',15),
 ['Nguyên đơn','Bị đơn','Xét tư cách người có quyền lợi, nghĩa vụ liên quan','Phân biệt việc dân sự'][i],
 ['A tự khởi kiện yêu cầu bảo vệ quyền của mình theo giả định. Xem Điều 68 Bộ luật Tố tụng dân sự.','B là người bị A khởi kiện trong tranh chấp được nêu. Tư cách không có nghĩa đã xác định B vi phạm.','Nếu việc giải quyết liên quan quyền hoặc nghĩa vụ của C thì xem xét việc C tham gia theo khoản 4 Điều 68.','Nếu không có tranh chấp và yêu cầu thuộc nhóm việc luật định, xem thủ tục việc dân sự. Không tự gán nguyên đơn và bị đơn cho mọi yêu cầu.'][i],241]
},'Không. Đối chiếu Điều 68 BLTTDS, B là người bị kiện. C có thể tham gia với tư cách người có quyền lợi, nghĩa vụ liên quan nếu đủ căn cứ. Không dùng tên xuất hiện trong tài liệu thay cho hướng yêu cầu của vụ án.')
plate('SP1007/3.11','Bản án đang ở mốc hiệu lực nào?','Appellate and extraordinary review','Một bản án dân sự đã có hiệu lực. Sau đó phát hiện tình tiết mới có thể thay đổi cơ bản nội dung vụ án, trước đây Tòa và các bên không biết. Cần kiểm tra cơ chế nào?',[
 ['Trạng thái và lý do',['Sơ thẩm chưa hiệu lực','Vi phạm nghiêm trọng','Tình tiết mới'],2]
],i=>{
 let a=[['Sơ thẩm chưa có hiệu lực','Có kháng cáo hoặc kháng nghị hợp lệ'],['Đã có hiệu lực','Xem căn cứ vi phạm luật định'],['Đã có hiệu lực','Xem căn cứ tình tiết mới']][i];
 let s=tagBox(33,9,454,79,a,1,17)+seq(3,j=>ghost(line(260,90,89+j*171,140,j)+tagBox(10+j*171,140,157,62,['Phúc thẩm','Giám đốc thẩm','Tái thẩm'][j],j,15),i===j,.35));
 return [s+tx(260,232,'Phân biệt đề nghị của đương sự và kháng nghị có thẩm quyền.',15),
 ['Phúc thẩm · Điều 270–271','Giám đốc thẩm · Điều 325–326','Tái thẩm · Điều 351–352'][i],
 ['Phúc thẩm xét lại bản án, quyết định sơ thẩm chưa có hiệu lực bị kháng cáo hoặc kháng nghị theo thủ tục.','Giám đốc thẩm cần có kháng nghị của người có thẩm quyền theo căn cứ luật định, chẳng hạn vi phạm nghiêm trọng thủ tục tố tụng thỏa điều kiện.','Tình tiết mới quan trọng là hướng xem xét tái thẩm khi đáp ứng đủ điều kiện. Không tự động mở lại vụ án chỉ vì có đơn của đương sự.'][i],249]
},'Kiểm tra căn cứ tái thẩm tại Điều 351–352 Bộ luật Tố tụng dân sự và thẩm quyền kháng nghị. Tình tiết phải có ý nghĩa luật định. Bản án đã có hiệu lực nên không chọn phúc thẩm thông thường chỉ theo ý muốn của một bên.')


plate('SP1007/4.1','Hợp đồng mang tên “cộng tác”','Substance of an employment contract','A ký văn bản tên “cộng tác”. Đề xác nhận A làm việc có trả lương theo ca do B điều hành, chịu sự quản lý và giám sát của B. Có thể loại quan hệ lao động chỉ vì tên hợp đồng không?',[
 ['Thông tin thực hiện',['Chỉ có tên','Có thù lao','Có quản lý và lương'],2]
],i=>{
 let s=tagBox(71,12,378,58,'Tên trên giấy · thỏa thuận cộng tác',1)+seq(2,j=>ghost(line(260,71,130+j*259,115,j)+tagBox(11+258*j,115,239,72,j?['B quản lý,','điều hành, giám sát']:['A thực hiện việc','có trả công, lương'],j,16),i>j,.3));
 return [s+tx(260,220,'Bộ luật Lao động · Điều 13 và Điều 14',15),
 i===2?'Đủ nhóm dấu hiệu của Điều 13 trong đề':'Còn thiếu dữ kiện để phân loại',
 ['Tên do các bên đặt chưa cho biết nội dung thật. Đọc cả thỏa thuận và thực tế của quan hệ.','Chỉ có trả thù lao chưa phân biệt hết hợp đồng dịch vụ với hợp đồng lao động.','Với các giả định này, dù có tên khác vẫn được coi là hợp đồng lao động. Hình thức văn bản, thông điệp dữ liệu hoặc trường hợp được giao kết bằng lời nói là câu hỏi riêng tại Điều 14.'][i],239]
},'Không. Khoản 1 Điều 13 yêu cầu xét nội dung về việc làm có trả công, tiền lương và sự quản lý, điều hành, giám sát của một bên. Việc đặt tên khác không tự loại các dấu hiệu ấy.')
plate('SP1007/4.2','Sàn lương và trần thời gian là hai phép kiểm','Probation period and probationary pay','Công việc đòi hỏi trình độ đại học, không phải chức danh quản lý doanh nghiệp, lương 10 triệu/tháng. Thỏa thuận thử 45 ngày với lương 8 triệu/tháng có đạt cả hai tiêu chí?',[
 ['Mức lương thử so với công việc',70,100,80,1,'%'],['Thời gian thỏa thuận',20,90,45,5,' ngày']
],(p,t)=>{
 let s=seq(2,j=>{let v=j?t:p,m=j?60:85,y=43+j*99;
 return tx(11,y-11,j?'Thời gian · trần 60 ngày':'Tiền lương · sàn 85%',15,true,'start')+rect(11,y,363,35,1,'none',2)+rect(11,y,3.63*v,35,(j?v<=m:v>=m)?0:3)+line(11+m*3.63,y-6,11+m*3.63,y+52,2,false,3)+vt(438,y+23,v+(j?' ngày':'%'),1,16)});
 return [s+tx(260,222,'Công việc chuyên môn yêu cầu trình độ đại học',15),
 (p>=85?'Đạt sàn lương':'Dưới sàn lương')+' · '+(t<=60?'Trong trần thời gian':'Quá trần thời gian'),
 'Lương công việc 10 triệu/tháng, sàn theo Điều 26 bằng 8,5 triệu. Đang xét '+vf(p/10)+' triệu. Điều 25 quy định trần theo công việc. Giả định trường hợp được phép thử và chỉ thử một lần đối với công việc này.',239]
},'Không đạt cả hai. 45 ngày nằm trong trần 60 ngày. 8 triệu chỉ bằng 80%, thấp hơn 85% của mức lương công việc. Hai yêu cầu độc lập. Đối chiếu Điều 24–26 Bộ luật Lao động.')
plate('SP1007/4.3','Hết hạn hôm qua và đã quá 30 ngày','Continued work after expiration','Một hợp đồng xác định thời hạn hết hạn, người lao động vẫn làm thêm 12 ngày và chưa ký hợp đồng mới. Có thể áp dụng ngay kết quả của trường hợp đã quá 30 ngày chưa?',[
 ['Số ngày đã qua sau khi hết hạn',1,45,12,1,' ngày']
],n=>{
 let x=t=>39+9.8*t;
 let s=rect(39,65,294,53,0,washes[0],0)+rect(333,65,147,53,2,washes[2],0)+vt(185,98,'Trong 30 ngày',0,16)+vt(407,98,'Sau 30 ngày',2,16)+arrow(x(n),25,x(n),61,3)+[0,15,30,45].map(j=>tx(x(j),146,j,15,true)).join('')+tagBox(30,173,460,55,n<=30?'Đang trong khoảng phải ký hợp đồng mới':'Xét chuyển sang không xác định thời hạn',n<=30?0:2,16);
 return [s,'Ngày '+n+' · khoản 2 Điều 20 Bộ luật Lao động',
 'Giả định người lao động liên tục làm việc và chưa ký mới, thuộc trường hợp thông thường. '+(n<=30?'Quyền, nghĩa vụ và lợi ích trong lúc chưa ký mới theo hợp đồng đã giao kết.':'Hết thời hạn 30 ngày mà không ký mới thì hợp đồng xác định thời hạn chuyển thành hợp đồng không xác định thời hạn theo quy định.')+' Điều 22 không cho sửa thời hạn bằng phụ lục.',244]
},'Chưa. 12 ngày vẫn trong khoảng 30 ngày. Phải phân biệt ngày hợp đồng hết hạn với thời điểm hết khoảng luật định để ký mới. Giả định trong đề không áp dụng ngoại lệ hay quy định chuyên biệt.')
plate('SP1007/4.4','Mốc 12 tháng thuộc nhánh nào?','Notice periods for employee resignation','Người lao động muốn đơn phương chấm dứt hợp đồng xác định thời hạn đúng 12 tháng, còn 2 tháng mới hết. Không có ngoại lệ. Chọn mốc 3 ngày làm việc hay 30 ngày?',[
 ['Thời hạn đã giao kết',['8 tháng','12 tháng','24 tháng','Không xác định'],1],['Căn cứ',['Trường hợp thông thường','Đủ điều kiện khoản 2 Điều 35']]
],(i,j)=>{
 let k=j?3:[0,1,1,2][i],a=[['Dưới 12 tháng','3 ngày làm việc'],['Từ 12 đến 36 tháng','30 ngày'],['Không xác định','45 ngày'],['Ngoại lệ khoản 2','Không cần báo trước']];
 let s=seq(4,n=>ghost(tagBox(9+254*(n%2),14+95*Math.floor(n/2),245,79,a[n],n,16),n===k,.39));
 return [s+tx(260,224,['8 tháng','12 tháng','24 tháng','Không xác định thời hạn'][i]+' · Loại trừ ngành nghề đặc thù',16),
 (j?'':'Ít nhất ')+a[k][1],
 j?'Đề đã xác nhận thuộc một trường hợp tại khoản 2 Điều 35. Không áp thời hạn thông thường của khoản 1.':'Xét thời hạn của hợp đồng đã giao kết. '+(i===0?'Đơn vị là ngày làm việc, không tự quy về 72 giờ liên tục.':'Khoản 1 dùng đơn vị ngày cho nhánh này.')+' Các thời hạn trong hình không dùng thay cho quy định về người sử dụng lao động đơn phương.',241]
},'Ít nhất 30 ngày trong giả định của đề. Hợp đồng được ký cho đúng 12 tháng thuộc khoảng từ đủ 12 đến 36 tháng. Không phân loại lại hợp đồng bằng hai tháng còn lại. Xem khoản 1 Điều 35 Bộ luật Lao động.')


plate('SP1007/4.5','Tên thứ trong tuần chưa nói hết mức trả','Daytime overtime premiums','Đơn giá căn cứ 50.000 đồng/giờ, làm thêm ban ngày 2 giờ vào thứ Ba. Nếu thứ Ba là ngày nghỉ hằng tuần theo lịch của người này, mức tối thiểu riêng cho hai giờ là bao nhiêu?',[
 ['Loại ngày',['Làm việc bình thường','Nghỉ hằng tuần','Lễ hưởng lương'],1],['Số giờ làm thêm ban ngày',1,4,2,1,' giờ']
],(i,t)=>{
 let u=[1.5,2,3],v=u[i]*50*t;
 let s=['Ngày thường','Nghỉ tuần','Ngày lễ'].map((l,k)=>ghost(tx(7,45+57*k,l,15,true,'start')+rect(113,22+57*k,92*u[k],35,k)+vt(124+92*u[k],45+57*k,u[k]*50*t+' nghìn',k,15,'start'),i===k,.43)).join('');
 return [s+tx(260,214,'Mức tối thiểu cho thời gian làm thêm ban ngày',15),
 vf(50000)+' × '+t+' × '+pc(u[i])+' = '+vf(v*1000)+' đồng',
 'Căn cứ khoản 1 Điều 98 Bộ luật Lao động. Giả định đơn giá 50.000 đồng/giờ đã xác định đúng. '+(i===2?'Phần 300% chưa kể tiền lương ngày nghỉ đối với người hưởng lương ngày theo quy định.':'Ngày nghỉ hằng tuần xác định theo lịch áp dụng, không mặc định là Chủ nhật.')+' Chưa xét làm thêm ban đêm.',234]
},'Mức tối thiểu cho hai giờ là 50.000 × 2 × 200% = 200.000 đồng. Đọc loại ngày trước khi chọn hệ số. Phần trả cho làm đêm và giới hạn số giờ được làm thêm là các câu hỏi khác.')
plate('SP1007/4.6','Đặt danh mục ngày nghỉ lên trục hiệu lực','Effective date of a labor-law amendment','Một bài dùng danh mục ngày nghỉ hưởng nguyên lương năm 2026, bài kia hỏi quy định từ 01/03/2027. Hai ngày nào cần đối chiếu riêng trong khoản 1 Điều 112?',[
 ['Phiên bản để học',['Trong năm 2026','Từ 01/03/2027'],1]
],i=>{
 let s=line(28,70,490,70,1)+line(258,49,258,97,3,false,3)+vt(260,32,'01/03/2027',3,17)+seq(2,j=>ghost(dot(122+270*j,70,8,j)+vt(122+270*j,108,j?'Từ mốc hiệu lực':'Trước mốc',j,16),i===j,.78))+seq(2,j=>ghost(tagBox(8+254*j,124,245,98,j?(i?['24/11','Ngày Văn hóa Việt Nam']:['24/11 · Năm 2026','Nghỉ theo Nghị quyết 28']):(i?['27/7','Ngày Tổ quốc tri ân và','Ngày Thương binh, liệt sĩ']:['27/7 · Năm 2026','Chưa có trong danh mục','của Điều 112']),j,15),i===1||j===1,.79));
 return [s+tx(260,248,i?'Luật 52/2026/QH16 · khoản 8 Điều 1 và Điều 6':'Điều 112 và Điều 2 Nghị quyết 28/2026/QH16',15),
 i?'Điểm g và h nâng danh mục lên 13 ngày.':'Điều 112 ghi 11 ngày. Năm 2026 được nghỉ 12 ngày.',
 i?'Bổ sung 27/7, Ngày Tổ quốc tri ân và Ngày Thương binh, liệt sĩ, cùng 24/11, Ngày Văn hóa Việt Nam. Mỗi ngày được bổ sung một ngày nghỉ theo khoản 1 Điều 112.':'Năm 2026, khoản 1 Điều 112 liệt kê 11 ngày. Riêng 24/11/2026 được nghỉ hưởng nguyên lương theo Điều 2 Nghị quyết 28/2026/QH16. Như vậy, người lao động Việt Nam có 12 ngày nghỉ lễ, tết hưởng nguyên lương trong năm 2026.',267]
},'Đối chiếu ngày 27/7 và 24/11 dương lịch. Luật 52/2026/QH16 bổ sung cả hai vào Điều 112 từ 01/03/2027. Năm 2026, riêng ngày 24/11 đã được nghỉ theo Nghị quyết 28/2026/QH16. Xác định thời điểm của câu hỏi trước khi đếm. Đây là ngày nghỉ của người lao động theo Bộ luật Lao động, lịch học của trường có căn cứ riêng.')
plate('SP1007/4.7','Tách hồ sơ kỷ luật và yêu cầu bồi thường','Labor discipline and material liability','Nội quy giả định ghi “đi muộn nộp phạt tiền thay khiển trách”. Nếu người lao động đã ký nhận nội quy thì khoản phạt thay kỷ luật này có tự trở thành hợp lệ?',[
 ['Vấn đề đang xét',['Lỗi','Hình thức','Phạt thay','Thiệt hại']]
],i=>{
 let a=[['Chứng minh lỗi','Điều 122'],['Hình thức kỷ luật','Điều 124'],['Hành vi bị cấm','Điều 127'],['Trách nhiệm vật chất','Điều 129–130']];
 let s=seq(3,k=>ghost(tagBox(9+169*k,59,161,78,a[k],k,15),k===i,.36))+vt(260,29,'Xử lý kỷ luật lao động',1)+line(18,153,502,153,2,true)+ghost(tagBox(69,169,382,61,a[3],3,16),i===3,.4);
 return [s,a[i].join(' · '),
 ['Người sử dụng lao động phải chứng minh lỗi của người lao động. Cần xem thêm trình tự xử lý và các điều kiện bảo đảm.','Các hình thức gồm khiển trách, kéo dài thời hạn nâng lương không quá 6 tháng, cách chức và sa thải. Không tự sáng tạo thêm hình thức.','Khoản 2 Điều 127 cấm phạt tiền và cắt lương thay việc xử lý kỷ luật lao động.','Nếu có thiệt hại tài sản, phải xét căn cứ bồi thường, lỗi, thiệt hại và các yếu tố liên quan theo quy định riêng. Không gọi mọi khoản khấu trừ là tiền phạt.'][i],247]
},'Không. Ký nhận nội quy không làm mất điều cấm tại khoản 2 Điều 127 Bộ luật Lao động. Một yêu cầu bồi thường tài sản có căn cứ là vấn đề riêng, không dùng để hợp thức hóa phạt tiền thay kỷ luật.')
plate('SP1007/4.8','Một số năm, hai cách tính trợ cấp','Severance and job-loss allowance','Đề đã xác nhận đủ điều kiện tương ứng, có 1 năm được tính trợ cấp và lương căn cứ 12 triệu đồng mỗi tháng. Mức tính theo Điều 46 và Điều 47 có chỉ chênh gấp đôi không?',[
 ['Năm được tính sau các khoản trừ',1,8,1,1,' năm'],['Lương tháng làm căn cứ',6,24,12,1,' triệu']
],(n,w)=>{
 let s=.5*n*w,m=Math.max(2,n)*w;
 return [vchart(['Thôi việc','Mất việc làm'],[s,m],' triệu',Math.max(4*w,m))+tagBox(16,125,487,78,['Hai giả định độc lập, đã đủ điều kiện','Điều 47 có mức tối thiểu hai tháng lương'],2,16),
 'Thôi việc '+vf(s)+' triệu · Mất việc '+vf(m)+' triệu',
 'Điều 46 tính '+n+' × 0,5 × '+w+'. Điều 47 lấy mức lớn hơn giữa '+n+' tháng và sàn 2 tháng, nhân với '+w+' triệu đồng. Giả định thời gian và lương bình quân làm căn cứ đã tính theo luật, không cộng hai kết quả cho một trường hợp.',222]
},'Không. Với một năm được tính, trợ cấp thôi việc là 6 triệu. Trợ cấp mất việc áp dụng sàn hai tháng nên là 24 triệu nếu đủ điều kiện, gấp bốn lần. Cần chọn đúng căn cứ chấm dứt trước khi tính.')


plate('SP1007/5.1','Đặt hành vi lên hai phía của ngày 01/03/2027','Criminal law in time','Hành vi đã kết thúc trong tháng 2/2027, đến tháng 4/2027 mới phát hiện. Nếu quy định mới bất lợi hơn, có thể áp dụng chỉ vì phát hiện sau ngày 01/03 không?',[
 ['Thời điểm hành vi',['Trước mốc','Kéo dài qua mốc','Từ mốc']],['So với quy định cũ',['Có lợi hơn','Bất lợi hơn'],1]
],(i,j)=>{
 let range=[[45,203],[83,353],[301,460]][i];
 let s=line(21,121,499,121,1)+line(257,46,257,159,3,true,3)+vt(257,31,'0 giờ 00 · 01/03/2027',3,17)+line(range[0],91,range[1],91,0,false,9)+vt((range[0]+range[1])/2,74,'Hành vi',0,15)+dot(481,121,6,1)+vt(500,151,'Phát hiện sau mốc',1,15,'end');
 let ref=[j?3:2,4,1][i];
 return [s+tagBox(18,178,484,53,'Khoản '+ref+' Điều 1 Nghị quyết 54/2026/QH16',1,16),
 i===2?'Hành vi từ mốc · áp dụng Bộ luật 2026':j?'Xét quy định trước mốc':'Xét quy định có lợi của Bộ luật 2026',
 ['Ví dụ hành vi kết thúc trước mốc, sau mốc mới bị phát hiện. '+(j?'Không áp dụng bất lợi của luật mới.':'Quy định có lợi thuộc phạm vi khoản 2 được áp dụng.'),'Hành vi liên tục, kéo dài qua mốc theo khoản 4 áp dụng Bộ luật 2026, trừ khi quy định mới bất lợi thì áp dụng quy định có hiệu lực trước mốc.','Khoản 1 quy định áp dụng Bộ luật Hình sự số 36/2026/QH16 cho hành vi từ mốc hiệu lực.'][i]+' Hình giả định không có quy tắc đặc thù khác của nghị quyết.',246]
},'Không. Khoản 3 Điều 1 Nghị quyết 54/2026/QH16 không cho dùng thay đổi bất lợi như vậy cho hành vi đã xảy ra trước mốc trong trường hợp này. Cần tách thời điểm thực hiện khỏi thời điểm phát hiện và kiểm tra thêm các khoản chuyên biệt nếu đề nêu.')
plate('SP1007/5.2','Cùng một câu chuyện, bốn ô chứng minh','Elements of a criminal offense','Một hồ sơ chỉ mô tả thiệt hại tài sản và thời điểm xảy ra. Có thể từ số thiệt hại điền luôn tuổi, khả năng chịu trách nhiệm và dạng lỗi không?',[
 ['Dữ kiện được mở',['Quan hệ bị xâm hại','Biểu hiện ra ngoài','Người thực hiện','Thái độ tâm lý']]
],i=>{
 let a=[['Khách thể','Quan hệ được bảo vệ'],['Mặt khách quan','Hành vi, hậu quả…'],['Chủ thể','Điều kiện của chủ thể'],['Mặt chủ quan','Lỗi, động cơ, mục đích']];
 let s=seq(4,j=>ghost(tagBox(10+254*(j%2),13+96*Math.floor(j/2),244,82,a[j],j,16),i===j,.43))+tx(260,226,'Mỗi ô là một nhóm câu hỏi, chưa phải kết luận có tội.',15);
 return [s,a[i][0],['Khách thể trong cách phân tích của môn là quan hệ xã hội được luật hình sự bảo vệ và bị xâm hại. Phân biệt với chính đồ vật bị tác động.','Hành vi và biểu hiện bên ngoài thuộc mặt khách quan. Hậu quả và quan hệ nhân quả có vai trò tùy cấu thành cụ thể.','Khi xét cá nhân, cần đối chiếu tuổi, năng lực trách nhiệm và dấu hiệu chủ thể đặc biệt nếu có. Pháp nhân thương mại có điều kiện và phạm vi riêng.','Lỗi là vấn đề nhận thức và ý chí. Động cơ, mục đích có ý nghĩa tùy quy định. Không suy ý chí chỉ từ độ lớn thiệt hại.'][i],242]
},'Không. Số tiền và thời điểm chỉ là dữ liệu liên quan mặt khách quan. Chủ thể và mặt chủ quan đòi hỏi căn cứ riêng. Phải đọc đúng cấu thành trong phiên bản luật áp dụng trước khi kết luận.')
plate('SP1007/5.3','Cùng không mong hậu quả, khác ở chữ nào?','Intent and negligence','Hai người đều thấy trước khả năng có hậu quả và không mong muốn. Một người để mặc, một người tin sẽ ngăn được. Theo các giả định của bài, dạng lỗi khác nhau ở điểm nào?',[
 ['Dữ kiện về ý chí',['Mong muốn','Để mặc','Tin tránh được','Không thấy trước'],1]
],i=>{
 
 let s=ghost(tagBox(8,14,370,53,'Có thấy trước',1),i<3,.4)+ghost(tagBox(386,14,126,53,'Không thấy',3,15),i===3,.38)+seq(4,j=>ghost(line(j<3?193:449,67,68+128*j,109,j)+tagBox(6+128*j,110,123,85,[['Mong','muốn'],['Có ý thức','để mặc'],['Tin tránh','được'],['Phải và có','thể thấy']][j],j,15),j===i,.38));
 return [s+tx(260,231,'Sơ đồ giả định đã xác minh các điều kiện nhận thức cần thiết.',15),
 ['Cố ý trực tiếp','Cố ý gián tiếp','Vô ý vì quá tự tin','Vô ý vì cẩu thả'][i],
 ['Giả định người thực hiện nhận thức rõ tính nguy hiểm, thấy trước và mong muốn hậu quả.','Đã nhận thức tính nguy hiểm, thấy trước khả năng hậu quả, không mong nhưng có ý thức để mặc.','Dù thấy trước khả năng hậu quả, người này cho rằng hậu quả không xảy ra hoặc có thể ngăn ngừa.','Không thấy trước chỉ là một dấu hiệu. Đề còn phải xác nhận cả nghĩa vụ và khả năng thấy trước. Nếu không có đủ hai điều kiện, không tự kết luận cẩu thả.'][i],249]
},'Điểm phân biệt là thái độ đối với hậu quả. Để mặc có ý thức gợi cố ý gián tiếp, còn tin hậu quả không xảy ra hoặc ngăn được gợi vô ý vì quá tự tin. Đối chiếu Điều 10 và 11 BLHS. Đề giả định đã đủ dữ kiện còn lại.')
plate('SP1007/5.4','Mức án tuyên và mức cao nhất của khung','Classification by statutory maximum','Khung áp dụng có mức cao nhất 7 năm tù, bản án tuyên 2 năm. Nếu chỉ xét tiêu chí Điều 9 cho cá nhân, đây là loại nào?',[
 ['Trần tù có thời hạn của khung',2,20,7,1,' năm'],['Mức tuyên minh họa',['1 năm','2 năm'],1]
],(n,t)=>{
 let x=v=>25+23.5*v,j=n<=3?0:n<=7?1:n<=15?2:3;
 let s=seq(4,i=>{let a=[0,3,7,15,20];return ghost(rect(x(a[i]),82,x(a[i+1])-x(a[i]),45,i,washes[i],0)+vt((x(a[i])+x(a[i+1]))/2,110,['I','II','III','IV'][i],i,16),j===i,.44)})+[0,3,7,15,20].map(v=>tx(x(v),151,v,14,true)).join('')+arrow(x(n),31,x(n),77,3)+vt(Math.max(83,Math.min(438,x(n))),22,'Trần '+n+' năm',3,15)+vt(260,193,'Án tuyên minh họa '+(t+1)+' năm',1,16);
 return [s+tx(260,225,'Đọc mốc đúng 3, 7, 15 vào khoảng kết thúc tại mốc đó.',15),
 ['I · Ít nghiêm trọng','II · Nghiêm trọng','III · Rất nghiêm trọng','IV · Đặc biệt nghiêm trọng'][j],
 'Điều 9 xét mức cao nhất của khung tương ứng. Đổi mức tuyên không làm đổi loại khi giữ nguyên khung. Đồ thị chỉ mô tả trường hợp trần tù có thời hạn. Các trường hợp phạt tiền, cải tạo không giam giữ, chung thân và tử hình tra riêng trong điều luật.',242]
},'Thuộc nhóm nghiêm trọng vì trần trên 3 năm đến 7 năm tù, gồm cả 7. Mức tuyên 2 năm không làm thay đổi loại. Chuyển thanh tới 8 năm để thấy ranh giới tiếp theo.')


plate('SP1007/5.5','Đã bắt đầu thực hiện hay mới chuẩn bị?','Stages of an offense and voluntary abandonment','Trong ví dụ pháp lý, người đã bắt đầu thực hiện nhưng chưa hoàn thành. Chỉ biết họ dừng lại đã đủ phân biệt chưa đạt với tự ý nửa chừng chấm dứt chưa?',[
 ['Dữ kiện hồ sơ',['Chuẩn bị','Bị ngăn cản','Tự nguyện dừng','Có nhiều người']]
],i=>{
 let s=line(40,76,480,76,1)+seq(3,j=>ring(65+195*j,76,10,j)+vt([84,260,446][j],43,['Chuẩn bị','Bắt đầu thực hiện','Hoàn thành'][j],j,15))+arrow([145,341,341,265][i],133,[145,341,341,265][i],88,3)+tagBox(28,150,464,63,['Xét phạm vi phải chịu trách nhiệm khi chuẩn bị','Không đến cùng vì nguyên nhân ngoài ý muốn','Có thể tiếp tục nhưng tự mình dừng hẳn','Cần xem có cố ý cùng thực hiện hay không'][i],3,15);
 return [s,['Chuẩn bị phạm tội','Hướng xét phạm tội chưa đạt','Hướng xét tự ý nửa chừng chấm dứt','Câu hỏi riêng về đồng phạm'][i],
 ['Phải kiểm tra trường hợp luật quy định trách nhiệm ngay ở giai đoạn chuẩn bị, không khái quát cho mọi tội.','Với hành vi cố ý đã bắt đầu thực hiện, cần xác định nguyên nhân khách quan khiến không thể thực hiện đến cùng.','Điều 16 yêu cầu việc tự chấm dứt dù không bị ngăn cản. Nếu hành vi thực tế đã đủ cấu thành tội khác, trách nhiệm về tội ấy vẫn được xem xét.','Đồng phạm liên quan ý chí cùng thực hiện của từ hai người trở lên. Chỉ cùng có mặt chưa đủ. Tiêu chí này không phải một giai đoạn trên trục thời gian.'][i]+' Đối chiếu Điều 14–17 BLHS.',229]
},'Chưa. Cần làm rõ việc dừng có dứt khoát, tự nguyện và trong khi vẫn có thể tiếp tục hay do nguyên nhân ngoài ý muốn. Đồng thời kiểm tra thời điểm hoàn thành theo cấu thành được nêu trong đề.')
plate('SP1007/5.6','Phân loại căn cứ theo câu hỏi còn bỏ ngỏ','Circumstances excluding criminal liability','Hồ sơ chỉ nói “nhằm tránh một thiệt hại lớn”. Còn phải làm rõ những điểm gì trước khi bàn tình thế cấp thiết?',[
 ['Câu hỏi',['Thấy trước?','Năng lực?','Chống trả?','Tránh hại lớn?'],3]
],i=>{
 let a=[['Sự kiện bất ngờ','Điều 21'],['Không có năng lực TNHS','Điều 22'],['Phòng vệ chính đáng','Điều 23'],['Tình thế cấp thiết','Điều 24']];
 let s=seq(4,j=>ghost(tagBox(7+256*(j%2),9+91*Math.floor(j/2),250,79,a[j],j,15),i===j,.38));
 return [s+tx(260,218,'Số điều theo Bộ luật Hình sự 36/2026/QH16',15),
 a[i][0],['Xem người thực hiện có thể thấy trước hoặc có buộc phải thấy trước hậu quả hay không. Đọc đủ điều kiện để phân biệt lỗi vô ý.','Xem tình trạng bệnh và khả năng nhận thức hoặc điều khiển hành vi tại thời điểm được xét. Tên bệnh đơn độc chưa đủ kết luận.','Kiểm tra lợi ích cần bảo vệ, thời điểm xâm hại hoặc đe dọa luật định, đối tượng và tính cần thiết của việc chống trả.','Làm rõ nguy cơ, việc không còn cách khác và thiệt hại gây ra nhỏ hơn thiệt hại cần ngăn ngừa. Mục đích tốt tự nó chưa chứng minh đủ điều kiện.'][i]+' Tình huống học theo bản từ 01/03/2027.',237]
},'Xem có tình thế thực tế cần tránh gây thiệt hại cho lợi ích được bảo vệ hay không, có còn cách khác hay không và so hai thiệt hại. Theo Điều 24 BLHS 2026, phần gây ra phải nhỏ hơn phần cần ngăn ngừa. Chưa đủ dữ kiện thì để ngỏ kết luận.')
plate('SP1007/5.7','Trần tổng hợp khác mức của từng tội','Aggregate fixed-term imprisonment','Trong một lần xét xử người thành niên về hai tội, hình phạt từng tội là 19 và 15 năm tù có thời hạn. Kết quả có bằng phép cộng 34 năm không?',[
 ['Tù có thời hạn tội thứ nhất',1,20,19,1,' năm'],['Tù có thời hạn tội thứ hai',1,20,15,1,' năm']
],(a,b)=>{
 let total=a+b,n=Math.min(30,total),s=tx(15,29,'Tổng số học',16,true,'start')+rect(15,45,a*12,42,0,washes[0],0)+rect(15+12*a,45,12*b,42,1,washes[1],0)+tx(15,130,'Tổng hợp theo trần',16,true,'start')+rect(15,148,n*12,42,2,washes[2],0)+line(375,29,375,196,3,true,3)+vt(375,220,'30 năm',3,16);
 return [s,a+' + '+b+' = '+total+' · Hình phạt chung '+n+' năm',
 'Minh họa cùng một lần xét xử nhiều tội, hai hình phạt chính đều là tù có thời hạn đã xác định hợp pháp. Xét người thành niên và quy tắc thông thường theo Điều 58 BLHS 2026. Không dùng hình để tổng hợp phạt tiền, chung thân hoặc trường hợp người chưa thành niên.',237]
},'Không. Phép cộng cho 34 nhưng tổng hợp tù có thời hạn trong tình huống này không vượt 30 năm. Số học chỉ là một bước. Án treo là chế định khác, cần đủ điều kiện luật định chứ không chỉ dựa vào một con số.')
plate('SP1007/5.8','Đọc sự kiện trước và sau khi giao tài sản','Property disputes and evidentiary timeline','Một khoản nợ đã quá hạn. Không có dữ kiện nào khác. Có thể kết luận người nhận tài sản đã gian dối từ đầu hoặc đã chiếm đoạt không?',[
 ['Chứng cứ đề cho',['Chậm trả','Có gian dối trước','Nhận có căn cứ','Không có giao nhận']]
],i=>{
 let a=[['Hợp đồng','Đã giao','Quá hạn'],['Gian dối','Tin nhầm, giao','Chiếm đoạt'],['Hợp đồng','Giao hợp lệ','Dấu hiệu sau'],['Quản lý tài sản','Không tự giao','Bị lấy lén']][i];
 let s=line(69,112,442,112,1)+seq(3,j=>{let x=89+171*j;return dot(x,112,8,j)+vt(x,72,['Trước','Tại thời điểm','Sau'][j],j,15)+tagBox(x-80,137,160,57,a[j],j,15)});
 return [s+tx(260,225,'Manh mối để tra luật, chưa phải kết luận định tội.',15),
 ['Xem nghĩa vụ dân sự trước','Đối chiếu Điều 157','Đối chiếu Điều 158','Đối chiếu Điều 156'][i],
 ['Quá hạn là dữ kiện về nghĩa vụ. Hình không cung cấp chứng cứ về ý định hoặc hành vi chiếm đoạt.','Phải có căn cứ về gian dối làm bên giao nhầm lẫn dẫn tới việc giao và chiếm đoạt, cùng các điều kiện khác.','Nhận qua hợp đồng rồi có hành vi thuộc trường hợp luật quy định là hướng cần kiểm tra. Cụm “dấu hiệu sau” chưa thay cho chứng cứ cụ thể.','Lén lút chiếm đoạt cần được chứng minh. Chỉ phát hiện thất lạc tài sản không cho biết hành vi và người thực hiện.'][i]+' Số điều theo BLHS 2026.',243]
},'Không. Chậm trả không tự chứng minh gian dối có trước hay hành vi chiếm đoạt. Cần tìm thời điểm, mối quan hệ giữa thông tin và việc giao tài sản, các dấu hiệu luật định cùng chứng cứ. Không suy tội phạm chỉ từ một tranh chấp nợ.')
plate('SP1007/5.9','Khi nào tư cách tố tụng thay đổi?','Procedural status and presumption of innocence','Một thông báo cho biết vụ án đã được khởi tố. Chỉ từ thông báo đó có thể gọi tất cả người được nhắc tên là bị can không?',[
 ['Tài liệu đã có',['Khởi tố vụ án','Khởi tố bị can','Đưa ra xét xử','Bản án sơ thẩm']]
],i=>{
 let a=[['Vụ án','Khởi tố'],['Chủ thể cụ thể','Bị can'],['Quyết định của Tòa','Bị cáo'],['Bản án sơ thẩm','Xét hiệu lực']][i];
 let s=seq(4,j=>ghost(ring(66+129*j,40,17,j)+vt(66+129*j,46,j+1,j,16)+(j<3?arrow(90+129*j,40,170+129*j,40,1):''),j<=i,.32))+tagBox(61,83,398,78,a,i,17)+vt(260,204,'BLTTHS 2015 đã sửa đổi · Hồ sơ 26/12/2026',1,16);
 return [s,a.join(' · '),
 ['Khởi tố vụ án không tự khởi tố mọi cá nhân hay pháp nhân có tên trong hồ sơ.','Điều 60 BLTTHS gắn tư cách bị can với việc chính người hoặc pháp nhân đó bị khởi tố về hình sự.','Điều 61 xác định bị cáo theo quyết định của Tòa án đưa người hoặc pháp nhân ra xét xử.','Phải xem nội dung và hiệu lực thực tế của bản án, tình trạng kháng cáo, kháng nghị. Không đồng nhất tuyên sơ thẩm với đã có bản án kết tội có hiệu lực trong mọi trường hợp.'][i]+' Xét tư cách riêng với hiệu lực bản án. Các số điều ở hình này theo BLTTHS 2015 đã sửa đổi, trong đó Điều 13 quy định suy đoán vô tội. Đối với vụ việc mới từ 01/03/2027, xem Điều 14, 64 và 65 BLTTHS 2026.',222]
},'Không. Cần quyết định khởi tố đối với chính chủ thể được nói đến. Người được nêu có thể ở tư cách khác, chẳng hạn bị hại hoặc người làm chứng. Bị can hay bị cáo là tư cách tố tụng, chưa đủ để gọi là người có tội.')


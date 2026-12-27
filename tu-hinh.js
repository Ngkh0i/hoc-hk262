'use strict';
// Một câu hỏi gắn với hình đầu mỗi chương, đọc từ trái sang phải.
const GOI_HINH={
 "IM1023": [
  [
   "Xưởng còn đủ vật tư nhưng chỉ lắp được 90 bình mỗi ngày. Trên sơ đồ, điều gì giới hạn lời hứa giao 120 bình?",
   "Theo mũi tên từ trái sang phải, nguyên liệu phải đi qua khâu chuyển đổi mới thành hàng giao được. Nếu không có hàng sẵn, sau một ngày xưởng vẫn thiếu 30 bình. Khi xét lời hứa với khách, hãy đặt năng lực của xưởng bên cạnh lượng vật tư.",
   "Sang ví dụ in sổ, thử giữ cách phân tích ấy. Tệp và giấy thay cho bản vẽ và vật tư, còn đầu ra chỉ có giá trị khi khách nhận đúng cuốn mình cần."
  ],
  [
   "Trong bản đồ đồng cảm, lời “em sẽ mua” và lần trả tiền đầu tiên nằm ở cùng một nhánh không?",
   "Ghi lời hứa vào nhánh **nói**, ghi lần trả tiền vào nhánh **làm**. Khoảng cách giữa hai nhánh cho nhóm một điều cần tìm hiểu. Chẳng hạn, người học có thể thích hộp cơm nhưng bỏ mua khi thấy hàng chờ."
  ],
  [
   "Vì sao chấm cam đứng sau chấm xanh cuối cùng ở mỗi hàng?",
   "Hãy tưởng tượng mình đứng ở cuối một tuần. Chỉ những tuần đã qua mới có thể giúp ta dự báo. Che tuần kế tiếp, viết dự báo rồi mới mở số thật để đo sai số. Lặp lại theo hàng giúp so các cách dự báo ở cùng một khoảng nhìn trước."
  ],
  [
   "Vì sao cột khối lượng đạt 38 điểm dù chỉ có hai nhu cầu của khách?",
   "Mỗi ý kiến đi qua hai hệ số. Nhu cầu dễ mang có trọng số 4 và quan hệ mạnh 9 với khối lượng, đóng góp 36 điểm. Nhu cầu còn lại góp 2 điểm. Tổng này giúp xếp ưu tiên thiết kế, còn đơn vị gam phải được quyết định riêng."
  ],
  [
   "Trong ba hình, khi nào người và thiết bị phải đi tới sản phẩm?",
   "Ở công trường, công trình đứng yên. Trên dây chuyền tivi, sản phẩm di chuyển qua một tuyến. Khi máy được gom theo chức năng, hai đơn có thể đi hai đường khác nhau. Muốn tính lợi ích của việc đổi chỗ, hãy bắt đầu từ thứ phải di chuyển."
  ],
  [
   "Vì sao cùng mất 20 phút chuẩn bị mà mỗi cuốn trong lô lớn lại chiếm ít thời gian máy hơn?",
   "Chia phần chuẩn bị cho số cuốn. Lô 20 cuốn chịu thêm 1 phút mỗi cuốn, lô 200 chỉ thêm 0,1 phút. Phần làm trực tiếp vẫn là 1 phút mỗi cuốn. Khi cân nhắc tự làm hay mua, ta cũng phải tách phần phát sinh một lần khỏi phần tăng theo từng sản phẩm."
  ],
  [
   "Sổ dày chỉ chiếm 40% số cuốn. Vì sao máy lại dành tới 62,5% thời gian cho chúng?",
   "Máy cần 15 phút cho một cuốn dày và 6 phút cho một cuốn mỏng. Trong 1.000 cuốn, 400 cuốn dày chiếm 6.000 trên tổng số 9.600 phút. Trước khi so nhu cầu với năng lực, hãy đổi mọi mã hàng về một đơn vị tải chung rồi kiểm từng kỳ giao."
  ],
  [
   "Tại sao đường bình quân đi qua mức 65 cuốn dù mỗi lần chỉ nhận thêm 100 cuốn?",
   "Hãy tách phần nền 15 cuốn có suốt kỳ. Khi hàng rút đều từ 115 xuống 15 rồi được bù ngay, phần biến thiên trung bình là 50. Cộng hai phần mới ra 65. Câu hỏi khi nào phải đặt hàng còn phụ thuộc thời gian chờ."
  ],
  [
   "Cần 100 bánh mà đã có 40 bánh hoàn chỉnh. Cây định mức đòi bao nhiêu vòng đệm mới nếu kho chưa có vòng rời?",
   "Chỉ 60 bánh còn thiếu mới phát sinh nhu cầu làm thêm. Mỗi bánh cần hai vòng nên phải chuẩn bị 120 vòng. Đọc cây từ trên xuống và trừ phần đã có ở từng cấp trước khi nhân xuống cấp con. Cách đọc này cũng áp dụng cho những bộ quà đã đóng sẵn."
  ],
  [
   "Đơn nằm ở xưởng bao lâu nếu đến lúc 9 giờ, chạy máy 3 giờ và xong lúc 14 giờ?",
   "Từ 9 đến 14 giờ là 5 giờ, gồm 2 giờ chờ và 3 giờ chạy. Nếu hạn giao là 15 giờ, đơn này sớm một giờ và thời gian trễ bằng 0. Khi đổi thứ tự hai đơn, hãy xem cả thời gian chờ lẫn hạn giao của từng khách."
  ]
 ],
 "PH1007": [
  [
   "Hai vạch trùng nhau khi khép panme. Ta đã kiểm được điều gì?",
   "Đó là kiểm tra tại điểm 0. Với một vật khác, ngay cả khi điểm 0 đúng, số đọc vẫn có độ phân giải hữu hạn và có thể dao động giữa các lần đo. Hãy giữ cả các số đọc gốc."
  ],
  [
   "Vạch trùng nằm ở mốc 50 mm. Vì sao vật chỉ dài hơn 32 mm một chút?",
   "Chiều dài bắt đầu được đọc tại **số 0 của du xích**. Vạch trùng thứ 18 chỉ cho phần lẻ 18 × 0,02 mm. Kết quả là 32,36 mm. Với ống rỗng, nhớ ghi rõ con số ấy thuộc đường kính nào."
  ],
  [
   "Khi đổi từ điểm treo O₁ sang O₂, đại lượng nào của thanh vẫn giữ nguyên?",
   "Khối tâm G vẫn ở cùng vị trí trên thanh. Khoảng cách từ G đến trục treo và mômen quán tính đối với trục ấy đều có thể thay đổi. Đó là lý do phải quan sát chu kỳ ở cả hai chiều treo."
  ],
  [
   "Hai khối đặt đối xứng có triệt tiêu đóng góp của nhau vào mômen quán tính không?",
   "Mỗi khối góp một lượng dương tỉ lệ với bình phương bán kính. Dời cả hai từ 5 cm ra 15 cm khiến phần đóng góp của cặp đó tăng 9 lần. Mômen quán tính toàn bộ còn có phần của trục và thanh."
  ],
  [
   "Nếu hai đầu có cùng nhiệt độ, ta nên nhìn vào đâu trên đồ thị điện áp?",
   "Tìm điểm có chênh lệch nhiệt độ bằng 0 trên trục ngang. Giá trị đọc trên trục dọc chính là hệ số chặn. Khi suy ngược từ điện áp, phải trừ hệ số chặn rồi mới chia cho độ dốc."
  ],
  [
   "Viên bi có thể đi xuống thêm một quãng dù ba lực trên hình cân bằng không?",
   "Hợp lực bằng 0 giữ vận tốc hiện có. Nếu viên bi đang rơi thẳng đều, trong hai khoảng thời gian bằng nhau nó sẽ đi hai quãng đường bằng nhau. Đây là một dấu hiệu để nhận ra đoạn dùng được trong mô hình."
  ],
  [
   "Hai điểm nào trên đường điện áp giới hạn đúng một chu kỳ chớp?",
   "Chọn hai lần liền nhau chạm cùng ngưỡng theo cùng chiều, chẳng hạn hai đỉnh kế tiếp. Từ ngưỡng tắt lên ngưỡng sáng mới là phần nạp. Chu kỳ đầy đủ còn gồm thời gian phóng."
  ],
  [
   "Ở nút điện này, những mũi tên nào phải cộng cùng phía khi cân bằng dòng?",
   "Theo đầu mũi tên, I₁, I₂, I₄ và I₅ đi vào, còn I₃ và I₆ đi ra. Khi nút không tích điện, tổng hai nhóm bằng nhau. Nhờ đó ta phân biệt được dòng qua một nhánh với dòng tổng mà nguồn cung cấp."
  ],
  [
   "Dùng đường đứt hay mặt phân cách làm mốc để đọc góc tới?",
   "Đo từ đường pháp tuyến, tức đường đứt vuông góc với mặt phân cách. Góc 30° so với mặt kính là 60° so với pháp tuyến. Chọn nhầm mốc sẽ đổi giá trị sin dùng trong định luật khúc xạ."
  ],
  [
   "Nếu che một trong ba tia, hai tia còn lại có đủ để tìm vị trí ảnh không?",
   "Trong gần đúng thấu kính mỏng, hai tia khác phương xác định được một điểm ảnh qua giao điểm của tia ló hoặc đường kéo dài. Tia thứ ba là cách kiểm tra xem hình dựng có nhất quán hay không."
  ],
  [
   "Hai vạch ở hai phía tâm ảnh có phải luôn khác bậc về độ lớn không?",
   "Đếm từ vạch giữa, lấy dấu theo phía. Hai vạch đối xứng ứng với +m và −m trong bố trí tới vuông góc, cùng bước sóng. Khoảng cách giữa chúng gấp đôi khoảng lệch một phía trong mô hình đối xứng."
  ],
  [
   "Thay xe bằng một chấm có làm biến mất lực nào trên xe không?",
   "Chấm đại diện cho xe trong bài toán chuyển động tịnh tiến. Giữ đủ lực ngoài tác dụng lên xe. Sau khi tách lực kéo thành hai thành phần, chỉ cộng hai thành phần ấy một lần để tính hợp lực."
  ],
  [
   "Vì sao cần đọc cả tọa độ ngang và dọc của đỉnh đường dòng điện?",
   "Hoành độ cho tần số cộng hưởng, tung độ cho dòng cực đại ở điện áp đang xét. Hai mạch có cùng tần số cộng hưởng vẫn có thể có đỉnh cao thấp khác nhau nếu điện trở khác nhau."
  ],
  [
   "Lực từ luôn hướng vào tâm. Vì sao electron đổi hướng mà không cần tăng tốc độ?",
   "Trên cung tròn, lực từ vuông góc với vận tốc nên công của lực từ bằng 0. Nếu chỉ có lực ấy, độ lớn vận tốc giữ nguyên nhưng hướng thay đổi liên tục. Đường cong hơn có thể làm electron đi hụt anốt."
  ],
  [
   "Vì sao một tia đã lọt qua lỗ nhỏ khó quay trở ra?",
   "Tia có thể gặp vách nhiều lần. Nếu mỗi lần chỉ còn một nửa năng lượng được phản xạ thì sau bốn lần chỉ còn 1/16. Đây là ví dụ giúp hình dung vì sao lỗ nhỏ của khoang hấp thụ tốt."
  ]
 ],
 "SP1035": [
  [
   "Tên môn được đặt lên toàn bộ sơ đồ hay lên một ô trong sơ đồ?",
   "Nếu câu hỏi xét một trong ba bộ phận của chủ nghĩa Mác – Lênin, hãy dùng nghĩa hẹp. Nếu xét toàn bộ học thuyết từ góc độ biến đổi xã hội, giáo trình dùng nghĩa rộng. Hãy giữ ranh giới này khi đọc câu chuyện xưởng dệt."
  ],
  [
   "Từ một bức ảnh lắp ráp ô tô, ta kết luận được gì về người đứng bên dây chuyền?",
   "Ta có thể mô tả công việc gắn với máy móc và phụ thuộc nhiều khâu khác. Muốn phân tích địa vị của người ấy theo giáo trình, cần thêm thông tin về quan hệ với tư liệu sản xuất và cách họ tham gia sản xuất."
  ],
  [
   "Vì sao ô “Thời kỳ quá độ” nằm ngoài ngoặc chung của giai đoạn thấp và giai đoạn cao?",
   "Theo cách phân kỳ của chương, thời kỳ quá độ nói về quá trình cải biến xã hội cũ. Giai đoạn thấp và giai đoạn cao phân biệt hai trình độ phát triển của hình thái mới. Đọc đúng ô trước khi gắn một nguyên tắc phân phối vào đó."
  ],
  [
   "Cùng là một cuộc họp, “được lên tiếng” và “ai có quyền quyết định” thuộc hai phần nào của hình?",
   "Quyền được lắng nghe gợi giá trị dân chủ. Thẩm quyền quyết định thuộc cách tổ chức quyền lực. Còn thứ tự thảo luận và biểu quyết cho ta thấy cách thực hiện. Hãy thử dùng ba câu hỏi đó với một khoảng sân chung."
  ],
  [
   "Có thể cộng số kỹ thuật viên và số người 25–29 tuổi để đếm số người trong hình không?",
   "Một người có thể đồng thời thuộc cả hai nhóm. Cộng thẳng sẽ tính lặp người ấy. Khi phân tích cơ cấu xã hội, hãy chọn tiêu chí phân loại trước rồi mới xét những điểm giao nhau giữa các nhóm."
  ],
  [
   "Một tộc người sống ở hai quốc gia có khiến hai đường biên trên hình mâu thuẫn không?",
   "Mỗi đường biểu thị một tiêu chí. Một đường khoanh phạm vi quốc gia, đường kia mô tả cộng đồng tộc người. Phân biệt hai nghĩa của “dân tộc” giúp xác định đối tượng đang được hỏi và tránh gán niềm tin tôn giáo từ thông tin cư trú."
  ],
  [
   "Nếu một người chuyển ra ngoài vùng xám, đường nối gia đình có nhất thiết mất theo không?",
   "Vùng xám ghi nơi ở tại thời điểm quan sát. Đường nối biểu thị quan hệ gia đình. Một người con đi học xa có thể thay đổi chỗ ở trong khi quan hệ và trách nhiệm với gia đình vẫn còn."
  ]
 ],
 "CH2111": [
  [
   "Hai biểu tượng đều có ngọn lửa. Chi tiết nào làm thay đổi cách đọc nhãn?",
   "Tìm vòng tròn dưới ngọn lửa. Biểu tượng có vòng tròn cảnh báo tính oxy hóa. Ngọn lửa riêng có thể báo tính dễ cháy và một số nguy hại khác. Để xác định nguy hại cụ thể, cần đọc nhãn đầy đủ và phiếu an toàn của chính hóa chất đó."
  ],
  [
   "Trên hình, giọt lỏng sau khi ngưng tụ đi về đâu?",
   "Lần theo ống trong từ trên xuống. Giọt lỏng trở lại bình ban đầu, đó là dấu hiệu của sơ đồ hồi lưu. Muốn nhận ra một sơ đồ thu chất riêng, hãy tìm thêm đường dẫn sang bình hứng khác."
  ],
  [
   "Hai nhóm chứa O–H trên acid salicylic có thay đổi giống nhau không?",
   "Dùng vòng thơm làm mốc. O của nhóm phenol vẫn nối với vòng, còn đầu kia đã liên kết với nhóm acetyl. Nhóm carboxyl vẫn ở vị trí cũ. Khi so phổ hay tính chất hai chất, hãy tập trung vào phần thay đổi này."
  ],
  [
   "Hydrogen gắn trực tiếp với carbon của nhóm aldehyde có được tính là hydrogen α không?",
   "Carbon α là carbon kề carbon của nhóm C=O. Trên hình benzaldehyde, H gắn ngay với carbon của nhóm C=O. Với acetone, hai nhóm methyl ở hai bên mới là nơi tìm H ở vị trí α."
  ],
  [
   "Cùng có bốn carbon, tại sao hai ester trong hình lại có tên khác nhau?",
   "Tìm oxygen nối đơn ở cạnh C=O và đếm số carbon về hai phía, tính cả nguyên tử carbon trong C=O. Ethyl acetate cho cách chia 2 + 2, methyl propanoate cho 3 + 1. Tổng bằng nhau nhưng cách nối nguyên tử khác nhau."
  ],
  [
   "Có nên đếm số nhóm OH để xác định bậc của α-terpineol không?",
   "Hãy khoanh carbon mang OH rồi đếm các nguyên tử carbon liên kết trực tiếp với nó. Có ba carbon lân cận nên đây là alcohol bậc ba. Số nhóm OH và số phân tử nước trong công thức hydrat là hai thông tin cần đọc riêng."
  ]
 ],
 "SP1007": [
  [
   "Vì sao thân người khổng lồ trong tranh lại được ghép từ rất nhiều người nhỏ?",
   "Bức tranh gợi cách Hobbes giải thích sự hình thành quyền lực chung từ thỏa thuận giữa con người. Hãy coi đó là một cách lý giải nguồn gốc nhà nước. Để so một cơ quan công quyền với câu lạc bộ, cần xét thêm quyền ra quyết định và phạm vi ràng buộc."
  ],
  [
   "Cả ba nhánh đều có chữ “phải”. Dựa vào đâu để nhận ra nguồn của từng nghĩa vụ?",
   "Tạm che chữ ấy và hỏi ai đặt quy tắc, áp dụng cho ai, điều gì bảo đảm thực hiện. Một nội quy có thể dựa trên luật. Muốn phân loại văn bản, còn phải xét thẩm quyền, hình thức và cách ban hành."
  ],
  [
   "Khách đã trả tiền chụp ảnh. Chi tiết ấy giải quyết được cả hai quan hệ trên hình chưa?",
   "Thanh toán làm rõ một phần nghĩa vụ tài sản. Việc dùng hình ảnh của người trong ảnh để quảng cáo còn đặt ra câu hỏi về sự đồng ý, thù lao, thỏa thuận và ngoại lệ tại Điều 32 Bộ luật Dân sự. Hãy tách từng quan hệ trước khi giải quyết tranh chấp."
  ],
  [
   "Nếu che tên “thỏa thuận cộng tác”, cần đọc những dòng nào để xét quan hệ lao động?",
   "Xem người đó làm việc gì, nhận tiền ra sao và bên kia quản lý, điều hành, giám sát công việc thế nào. Điều 13 Bộ luật Lao động cho phép nhận diện quan hệ qua nội dung thực tế dù hai bên chọn tên gọi khác."
  ],
  [
   "Vì sao phải đặt cả đoạn thời gian của hành vi lên trục thay vì chỉ chấm ngày phát hiện?",
   "Một hành vi có thể kết thúc trước, bắt đầu sau hoặc kéo dài qua ngày 01/03/2027. Mỗi trường hợp cần đối chiếu quy định chuyển tiếp phù hợp. Thời điểm phát hiện vụ việc tự nó chưa cho biết phải áp dụng quy định hình sự nào."
  ]
 ],
 "CH3469": [
  [
   "Ở hình xoắn và hình trải phẳng, đâu là phần nối tiếp dọc theo từng mạch?",
   "Dọc theo một dải, ta bắt gặp khung đường và phosphate. Đổi hướng nhìn qua khe giữa, ta thấy các base bắt cặp. Hai hình diễn tả cùng một cấu trúc. Muốn hiểu thông tin di truyền, còn phải xét thứ tự các base trên một mạch."
  ],
  [
   "Một thành tựu về số bản sao có trả lời luôn câu hỏi về thứ tự từng chữ của DNA không?",
   "Số bản và thứ tự các chữ là hai đại lượng khác nhau. Tư liệu lịch sử gợi cách phân biệt vai trò của PCR và giải trình tự. Sang ảnh điện di, hãy tự hỏi vị trí một dải cho phép kết luận đến đâu."
  ],
  [
   "Hai hình cừu giống hệt nhau có đủ để đếm số cá thể hay kết luận chúng cùng một dòng không?",
   "Một bức ảnh có thể được dùng hai lần. Hai cá thể cũng có thể rất giống nhau. Muốn kết luận về nguồn gốc, ta cần hồ sơ liên hệ giữa các đối tượng và phải nói rõ đang xét cơ thể hay phân tử."
  ],
  [
   "Các vạch nối ở giữa hai mạch biểu diễn sự giống hệt hay sự bổ sung?",
   "Một base ở mạch này có thể ghép với một base khác loại ở mạch kia. Đọc cả ký hiệu đầu mạch lẫn cặp base sẽ giải thích vì sao người ta nói đến sự bổ sung. Dấu hiệu ấy thuộc tầng thông tin acid nucleic."
  ],
  [
   "Trên dòng thời gian, phát hiện cấu trúc, phát triển phương pháp đọc và hoàn thành một dự án có cùng ý nghĩa không?",
   "Cấu trúc cho biết thông tin nằm ở đâu. Phương pháp đọc cho biết cách diễn giải tín hiệu thành ký tự. Dự án cho thấy quy mô có thể đạt được. Khi xem một bản ghi riêng lẻ, ta vẫn phải hỏi độ tin cậy của từng ký tự."
  ],
  [
   "Một đường nối ngang trên cây khác nhánh đi từ gốc lên ngọn ở điểm nào?",
   "Nhánh dọc biểu diễn sự tiếp nối qua thế hệ. Đường ngang gợi một mối liên hệ giữa những dòng đã tách. Sơ đồ minh họa hai cách giải thích sự giống nhau, còn việc lựa chọn giả thuyết cần thêm bằng chứng độc lập."
  ],
  [
   "Trên dòng thời gian, hình một bắp ngô có xác nhận được năng suất của một giống cây không?",
   "Hình nhỏ giúp nhận diện đối tượng gắn với mốc lịch sử. Muốn kết luận về năng suất, cần số đo trên một đơn vị diện tích, đối tượng so sánh và bối cảnh ghi nhận. Sự xuất hiện của một tính trạng là câu hỏi riêng."
  ],
  [
   "Chuỗi hạt tím đi ra từ ribosome đã cho biết protein có hoạt tính hay chưa?",
   "Hình đang mô tả sự hình thành chuỗi polypeptide. Số lượng chuỗi, cấu trúc không gian và chức năng là ba đặc tính cần phân biệt. Một hình về quá trình dịch mã chỉ trả lời trực tiếp một phần của câu chuyện."
  ],
  [
   "Một vùng có hai màu chồng lên nhau có đủ để gọi hai đối tượng là một không?",
   "Ba kênh được hiển thị trong cùng một hệ tọa độ. Màu chồng cho biết tín hiệu có thể trùng vị trí ở độ phân giải của ảnh. Để diễn giải một kết quả dương, còn phải biết mỗi kênh chỉ điều gì và chuẩn so sánh là gì."
  ]
 ],
 "CH3359": [
  [
   "Bức ảnh cơ sở sản xuất cho ta biết gì về nghĩa của từ “lên men”?",
   "Trong bối cảnh công nghiệp, từ ấy có thể chỉ cả một hoạt động sản xuất nhờ sinh vật. Muốn dùng nó theo nghĩa chuyển hóa, cần đặt câu hỏi khác về đường chuyển hóa của tế bào. Chỉ nhìn quy mô nhà xưởng chưa đủ để chọn nghĩa thứ hai."
  ],
  [
   "Hai đường trên hình chạm cùng một độ cao. Chúng có đang thay đổi nhanh như nhau không?",
   "Độ cao biểu diễn tổng đã tích lũy. Độ dốc mới phản ánh mức thay đổi theo thời gian. Thử so hai đoạn có cùng độ dài trên trục ngang và đọc phần tăng của mỗi đường để tránh nhầm hai thông tin."
  ],
  [
   "Từ mặt cắt một tế bào, ta có đọc được mã chủng không?",
   "Hình giúp nhận ra vùng nhân, ribosome và lớp bao bên ngoài. Những đặc điểm chung đó chưa xác định một cá thể hay mã chủng cụ thể. Khi đọc hồ sơ, hãy phân biệt mô tả hình thái với thông tin nhận dạng."
  ],
  [
   "Vì sao các phân tử nước quay hai phía khác nhau quanh Na⁺ và Cl⁻?",
   "Phía oxygen thiên âm nên hướng về ion dương. Phía hydrogen thiên dương nên hướng về ion âm. Sơ đồ giải thích một tương tác ở mức phân tử. Khi chuyển sang bảng thành phần của một vật liệu ẩm, ta còn phải tính phần nước trong khối lượng báo cáo."
  ],
  [
   "Một vật nằm ngoài bình có nhất thiết nằm ngoài hệ đang xét không?",
   "Điều đó phụ thuộc đường biên. Nếu đường biên bao quanh phòng, khoảng trống giữa hai bình vẫn thuộc hệ. Trước khi đọc một đồ thị, hãy xác định tên đại lượng và vị trí mà số đo đại diện."
  ],
  [
   "Có phải mọi chấm trong bốn khung đều biểu diễn tế bào nguyên vẹn?",
   "Hãy dựa vào chú giải để phân biệt tế bào và enzyme. Hình dạng ký hiệu chỉ ra đối tượng, còn vị trí cho thấy đối tượng nằm ở đâu. Muốn đánh giá mức hoạt động còn lại, cần dữ kiện khác."
  ],
  [
   "Khoảng trống thấy được giữa các mảnh rắn có cho biết tổng lượng nước không?",
   "Ảnh cho thấy bề mặt và khe hở. Một phần nước có thể nằm trong cấu trúc vật liệu. Khi đọc một con số về độ ẩm, cần hỏi nó đại diện cho vùng nào và được tính theo khối lượng nào."
  ],
  [
   "Dòng nào trong bảng chỉ nói đến việc loại bỏ chất bẩn nhìn thấy?",
   "Tìm mục **làm sạch**. Một bề mặt nhìn sạch cho biết điều mắt quan sát được. Cụm từ “được xác nhận tiệt trùng” là một kết luận có phạm vi và yêu cầu bằng chứng khác. Khi đọc hồ sơ, nên giữ đúng mức mà tài liệu xác nhận."
  ],
  [
   "Nếu che nhãn tên nguyên nhân, ta vẫn có thể mô tả phần nào của ảnh?",
   "Ghi màu, vị trí và phần bề mặt có biểu hiện khác thường. Tên nguyên nhân là bước diễn giải cần nguồn xác nhận riêng. Tách hai dòng ghi chú giúp ta nhận ra lúc nào một báo cáo đã đi xa hơn dữ liệu."
  ],
  [
   "Thu hồi 80% và độ tinh khiết 80% có dùng cùng mẫu số không?",
   "Thu hồi so lượng chất quan tâm ở B với lượng chất ấy ở A. Độ tinh khiết so lượng chất quan tâm ở B với tổng lượng vật chất ở B trên cùng cơ sở tính. Hai tỉ lệ có thể trùng số dù trả lời hai câu hỏi."
  ],
  [
   "Hai họ protein trong hình giúp giải thích điều gì về một lỗ khí trong ruột bánh?",
   "Có thể hình dung khung bột quanh lỗ khí cần vừa giãn được vừa giữ được hình. Trong mô hình giản lược, gliadin góp phần vào tính chảy giãn, glutenin góp phần vào tính đàn hồi. Thể tích lỗ khí còn phụ thuộc lượng khí được giữ lại."
  ],
  [
   "Cắt ngang một hạt đại mạch cho biết điều gì mà nhìn màu đồ uống không cho biết?",
   "Hình cắt cho ta thấy vị trí tương đối của vỏ, nội nhũ và phôi. Màu đồ uống là một quan sát trên đối tượng khác. Đi từ nguyên liệu đến thành phẩm, hãy luôn ghi rõ con số hay nhận xét đang mô tả đối tượng nào."
  ]
 ],
 "CH3399": [
  [
   "Khi đáp ứng ban đầu đã lắng xuống, điều gì còn lại ở phía cuối hình?",
   "Một phần tế bào đặc hiệu có thể tồn tại dưới dạng tế bào nhớ. Điều ấy khác với việc phát hiện kháng thể ở một thời điểm. Muốn hiểu một kết quả xét nghiệm, trước hết cần biết kháng thể có nguồn gốc từ đâu."
  ],
  [
   "Vì sao hình đặt hàng rào biểu mô ở đầu trục thời gian và lympho bào đặc hiệu ở phần sau?",
   "Hình nhấn mạnh sự khác nhau về nhịp đáp ứng trong lần gặp đầu. Hàng rào đã có sẵn, còn việc mở rộng quần thể lympho đặc hiệu cần thời gian. Các thành phần bẩm sinh và thích ứng vẫn có thể cùng hoạt động."
  ],
  [
   "Hai vật trên thang kích thước cách nhau hai khoảng lớn. Kích thước có thể chênh nhau bao nhiêu lần?",
   "Nếu mỗi khoảng ứng với một bậc mười, hai khoảng nghĩa là 10 × 10, tức 100 lần. Thang này giúp phân biệt cấp độ cấu trúc. Tên công nghệ dùng để tạo một thành phần là một tiêu chí phân loại khác."
  ],
  [
   "Dòng nào trong bảng cho phép dịch adjuvant theo đúng nghĩa của miễn dịch học?",
   "Tìm chức năng hỗ trợ đáp ứng miễn dịch với kháng nguyên. Những dòng nói về giữ ổn định hoặc tạo môi trường hòa tan trả lời câu hỏi khác. Khi gặp một tên thành phần lạ, hãy tra cột chức năng của hồ sơ cụ thể."
  ],
  [
   "Các mặt lặp trên hình cho ta biết gì về phần bên trong một hạt?",
   "Những mặt lặp mô tả tổ chức bề mặt. Từ dáng ngoài, ta chưa thể xác định vật chất bên trong. Với hạt giống virus, cần đọc cả mô tả cấu trúc và thông tin về vật chất di truyền để hiểu tên gọi."
  ],
  [
   "Trên hình, ngoặc Meninges chỉ tên một tác nhân hay một vùng giải phẫu?",
   "Đó là các màng bao quanh não và tủy sống. Cụm từ “viêm màng não” cho biết tình trạng và vị trí, còn nguyên nhân có thể khác nhau. Vì vậy, khi đọc đích phòng bệnh, cần ghi cả tác nhân và kết cục được báo cáo."
  ],
  [
   "Điểm rẽ hình thoi trong vòng xem xét chất lượng khác một ô ghi nhận kết quả ở đâu?",
   "Một ô ghi nhận cho ta một bằng chứng. Điểm rẽ thể hiện quyết định sau khi đối chiếu bằng chứng với tiêu chí. Một kết quả riêng lẻ có thể phù hợp trong khi hồ sơ tổng thể còn thiếu thông tin."
  ],
  [
   "Sau cột cấp phép còn có một giai đoạn theo dõi. Giai đoạn ấy trả lời thêm câu hỏi nào?",
   "Theo dõi sau cấp phép giúp nhận ra các tín hiệu cần xem xét ở quần thể rộng hơn và trong thời gian dài hơn. Quan hệ về thời gian giữa hai sự kiện là điểm bắt đầu để tìm hiểu, chưa xác nhận quan hệ nhân quả."
  ],
  [
   "Chỉ có ba người, tại sao tổng thời gian trên hình lại bằng 11 người-tháng?",
   "Mỗi đoạn thẳng đóng góp đúng khoảng người đó được theo dõi. Người B từ tháng 1 đến tháng 4 đóng góp 3 người-tháng. Cộng các độ dài để tính mẫu số của mật độ mắc. Khi tính nguy cơ tích lũy, cần trở lại số người có nguy cơ và khoảng quan sát."
  ]
 ]
};


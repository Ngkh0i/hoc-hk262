/* CH2111 · Sổ đọc hồ sơ và hình nhận diện. Dữ liệu tách theo bài và bộ. */
const PhieuHH=(()=>{
'use strict';
const {esc}=BanVe.api;
const chapters=[
{
 ref:'Sổ tay 2020 tr. 3–10, hình 1.1–1.9. Bản Việt 2021 tr. 4–9. Unit 1 năm 2023 tr. 43, 65–72.',
 focus:'Một nhãn mờ có thể làm hỏng cả phép đối chiếu. Tìm mã mẫu trước khi ghép bất cứ số nào.',
 guide:'Đọc nhãn, tra phiếu, rồi ghép hai số cân với một thể tích. Cuối bài, kiểm tra xem hồ sơ đã đủ để nhận dạng duy nhất chưa.',
 station:'Trạm buret dùng nước và một thang tăng từ trên xuống. Số ghi trên thang và lượng đã chuyển là hai đại lượng khác nhau.',
 inputs:['Phiếu mẫu','Ảnh cân','Ảnh thang'], flow:['Ghép theo mã','Số đọc gốc','Tính và đối chiếu','Nhận xét'],
 flowQuestion:'Ghép một ảnh cân với ảnh thang cần đối chiếu dấu hiệu nào trước tiên?',
 flowOptions:['Mã mẫu và điều kiện ghi','Màu nền của ảnh','Số chữ số sau dấu phẩy'],answer:0,
 flowWhy:'Tên đại lượng và mã mẫu phải khớp. Một phép chia đúng số học vẫn có thể ghép nhầm hai mẫu.',
 material:'Dùng tên hoặc mã thực sự đọc được trên phiếu. Nếu thiếu nhãn, ghi “chưa xác định” và nêu điểm cần hỏi. Không suy tên chất từ màu.',
 apparatus:'Trên ảnh ống đong, đánh dấu thứ tự vạch chia. Nối hai mã bì tương ứng trên ảnh cân. Đây là hai dụng cụ riêng.',
 pins:['Vạch chia trên ống đong','Đáy mặt khum lõm','Khay đặt bì trên cân','Màn hình số và đơn vị'],
 raw:[9,10,7],result:[11,12,14,15],stationRows:[2,4,5],
 notes:['Mã mẫu trên hai ảnh cân','Vạch nào là mốc đầu, mốc cuối của trạm?','Dấu hiệu khiến em dừng và kiểm tra lại'],
 report:'Ghi riêng số cân cả bì, số cân bì và thể tích. Viết phép tính ρ, đơn vị và phần chưa thể kết luận về tên mẫu.',
 compare:'Nếu cùng cộng 0,03 mL vào cả hai mốc, hiệu có đổi không? Nếu thay vì cộng, cả thang bị nhân với một hệ số thì sao?',
 compareWhy:'Một độ lệch cộng chung triệt tiêu khi lấy hiệu. Một hệ số nhân chung vẫn nhân vào hiệu. Cả hai nhận định cần cùng một thang và cùng kiểu sai lệch.',
 stationGuides:[5,6,6,7,11,13]
},
{
 ref:'Sổ tay 2020 tr. 9–29, 53–59. Bản Việt 2021 tr. 8–24, 49–54. Unit 1 tr. 67–72, 76–78, 90–111.',
 focus:'Hãy tìm X ở đâu sau mỗi lần tách. Nhìn một phễu chưa đủ để biết nên theo dõi chất rắn hay phần dịch.',
 guide:'Các phiếu cất, trích ly và kết tinh là những ví dụ riêng. Trong phiếu kết tinh, theo dõi X từ dịch trong đến tinh thể và dịch mẹ.',
 station:'Trạm dùng một dãy ảnh mao quản độc lập. So hai khung liền nhau để đặt mốc bắt đầu và mốc kết thúc.',
 inputs:['Mẫu chứa X','Dung môi'],flow:['Đọc phiếu độ tan','Dịch chứa X','Phân biệt hai phần','Tinh thể X'],
 flowQuestion:'Sau khi đã tính lượng X tối đa có thể thành tinh thể, còn phải ghi riêng phần X nào?',
 flowOptions:['Lượng dung môi ở đầu bài','Lượng X còn trong dịch mẹ','Toàn bộ khối lượng bì'],answer:1,
 flowWhy:'X còn hòa tan thuộc kiểm kê ban đầu. Chỉ phần chưa giải thích sau khi trừ cả lượng đã thu và lượng trong dịch mẹ mới là chênh lệch còn lại.',
 material:'Theo từng phiếu riêng, ghi X hoặc chất đối chiếu và dung môi tương ứng. Không ghép số liệu giữa ví dụ hai pha và ví dụ kết tinh.',
 apparatus:'So phần nằm trên phễu với phần đi vào bình. Ở hình bên phải, phân biệt mao quản chứa mẫu với nhiệt kế trong bể.',
 pins:['Phễu và lớp giữ hạt','Bình chứa dịch lọc','Ống mao quản có mẫu','Nhiệt kế cạnh mao quản'],
 raw:[5,12,17,18,19],result:[7,9,20,21],stationRows:[2,3,4,5,6],
 notes:['Lớp trên, lớp dưới và căn cứ gán tên trong phiếu hai pha','Phần cần theo dõi ở hai lần lọc','Khoảng nóng chảy thô và sau hiệu chính, kèm đơn vị'],
 report:'Tách lượng X trong dịch mẹ khỏi lượng chưa được kiểm kê. Ghi rõ mẫu số của phần trăm thu hồi.',
 compare:'Một kết quả có thể vừa bằng 72% vừa bằng 90% mà không mâu thuẫn không?',
 compareWhy:'Ví dụ khác, thu 7,2 g từ 10 g ban đầu, trần theo độ tan là 8 g. Hai tỷ lệ lần lượt là 7,2/10 và 7,2/8. Tên tỷ lệ phải đi cùng mẫu số.',
 stationGuides:[18,18,19,19,19,19,23]
},
{
 ref:'Sổ tay 2020, Unit 7 tr. 46–48, sơ đồ phản ứng tr. 46, hình thiết bị tr. 48. Bản Việt 2021 bài 7 tr. 42–44. Unit 1 tr. 111.',
 focus:'Phép cân cho biết lượng mẫu. Muốn báo lượng aspirin, cần biết phần nào trong mẫu thực sự là aspirin.',
 guide:'Lần theo O của nhóm phenol. Đọc hồ sơ mẫu, so ống đối chứng, rồi dùng kết quả định lượng độc lập để tính phần chất đích.',
 station:'Trạm bản mỏng là ví dụ đọc ảnh bổ sung. Rf so hai quãng đường đo từ cùng vạch xuất phát. Màu hay độ đậm không tự cho hàm lượng.',
 inputs:['Acid salicylic','Anhydride acetic'],flow:['Đọc biến đổi acyl','Mẫu thô','Đối chiếu mẫu thu','Aspirin'],
 flowQuestion:'Bảng cân ghi 1,20 g mẫu còn lẫn tạp. Ghi cả 1,20 g ở cột lượng aspirin được không?',
 flowOptions:['Được nếu màu phù hợp','Được vì cân có nhiều số lẻ','Cần thêm tỷ phần aspirin'],answer:2,
 flowWhy:'Khối lượng của đúng chất đích bằng khối lượng mẫu nhân tỷ phần chất đích theo khối lượng. Một dấu màu chưa cho tỷ phần.',
 material:'Tách dòng hai chất đầu và aspirin. Với mẫu thô và mẫu đã tinh chế, dùng mã khác nhau. Không dùng thông số tra cứu như kết quả đã đo.',
 apparatus:'Trong hình mẫu, đầu đo nằm ngoài bình tam giác. Khoanh vùng mà nhiệt kế thực sự đọc và vùng chất lỏng trong bình.',
 pins:['Bể bao quanh bình','Đầu đo của nhiệt kế','Bình tam giác','Phần mẫu trong bình'],
 raw:[10,11,12,13,15,16],result:[2,17,18],stationRows:[3,4,5,6],
 notes:['Mã mẫu thô và mẫu sau tinh chế','Quan sát ở mẫu trắng, chuẩn và mẫu cần xét','Vạch đầu, tâm vết, mặt trước dung môi trên ảnh bản mỏng'],
 report:'Đặt khối lượng mẫu đã cân và lượng aspirin đã hiệu chỉnh cạnh nhau. Dùng trần theo chất đầu để tính hiệu suất và nêu giới hạn của phép thử màu.',
 compare:'Hai vết có cùng Rf có chứng minh hai mẫu giống hệt nhau không?',
 compareWhy:'Trên cùng bản, hai vết có thể ở cùng độ cao dù chứa chất khác nhau. Vị trí là dấu hiệu đối chiếu. Muốn nhận diện chắc cần thêm bằng chứng độc lập.',
 stationGuides:[1,6,13,13,13,14,14]
},
{
 ref:'Sổ tay 2020, Unit 3 tr. 33–36, hình 1, 2 và 3. Bản Việt 2021 bài 3 tr. 28–31. Tên dibenzylideneacetone cũng chỉ DBA trong bài này.',
 focus:'Một phân tử dạng mono đã giữ một khung của mỗi chất đầu. Đừng đếm lại những khung đó khi xét phần còn có thể tạo bis.',
 guide:'Đọc hai liên kết mới và sổ mol. Phân biệt trần theo đầu vào với giới hạn sau khi ghi nhận mono, rồi tính lượng bis trong mẫu.',
 station:'Trạm dùng mô hình cấu trúc giả định. Xoay cả mô hình để nhìn hai nhánh. Ghi E hoặc Z riêng cho từng nối đôi được đánh dấu.',
 inputs:['Acetone','Benzaldehyde'],flow:['Nhận diện liên kết mới','Dạng mono','Kiểm kê hai khung','Dạng bis'],
 flowQuestion:'Đã có mono trong hồ sơ. Phải đổi trần nào khi tính lượng bis còn có thể tạo?',
 flowOptions:['Trần còn lại sau kiểm kê','Trần theo số mol ban đầu','Cả hai đều đổi giống nhau'],answer:0,
 flowWhy:'Trần còn lại trừ phần đã đi vào mono. Trần ban đầu dùng làm mẫu số cho hiệu suất theo chất đầu vẫn giữ nguyên.',
 material:'Ghi riêng acetone, benzaldehyde và dạng bis. Nếu hồ sơ có mono, dành một dòng riêng để không tính lặp.',
 apparatus:'So vị trí bình, bể bao quanh và thanh khuấy. Trên hai ô quan sát cùng diện tích, đánh dấu dấu hiệu phân bố hạt không đều.',
 pins:['Bình tam giác','Bể bao quanh bình','Thanh khuấy trong bình','Hai vùng quan sát cùng diện tích'],
 raw:[8,11,12,13,14,15],result:[2,16,17,18],stationRows:[2,3,4,5],
 notes:['Số khung đã thuộc về mono','Quan sát tại hai vùng trong hình','Cấu hình hai cánh, kèm thứ tự đánh số'],
 report:'Viết trần ban đầu, trần còn lại và lượng bis đã hiệu chỉnh thành ba dòng. Nêu vì sao mô hình E/Z chưa cho thành phần thực của mẫu.',
 compare:'Nếu đổi tên cánh I và II, E,Z được ghi theo thứ tự nào? Phân tử có đổi vì đổi tên không?',
 compareWhy:'Thứ tự ghi thành Z,E. Đây là đổi cách liệt kê. Chuyển góc nhìn hoặc đổi tên không tự biến đổi cấu hình của một liên kết đôi.',
 stationGuides:[1,7,7,7,7,7,20]
},
{
 ref:'Sổ tay 2020, Unit 5 tr. 40–42, bảng 1 và hình 1a–c. Bản Việt 2021 bài 5 tr. 36–38. Unit 1 tr. 71–72, 90–103 và 116–117.',
 focus:'Trong mẫu thu có bao nhiêu ester? Cần phân biệt phần đã hình thành, phần nằm ở mỗi pha và phần được tính là thu hồi.',
 guide:'Nhận diện hai nguyên tử O, đọc trạng thái cân bằng và các phân đoạn, rồi tách ba tỷ lệ có mẫu số khác nhau.',
 station:'Trạm hai pha dùng hồ sơ riêng. Từ vị trí lớp, suy ra thể tích. Từ thể tích, khối lượng riêng và tỷ phần, suy ra số gam ester trong mỗi lớp.',
 inputs:['Acid acetic','Ethanol'],flow:['Đọc cân bằng ester hóa','Hỗn hợp','Đối chiếu phân đoạn','Ester thu'],
 flowQuestion:'Có 5 mmol ester đã hình thành và thu được 4 mmol. Nếu muốn tính thu hồi phần đã tạo, dùng mẫu số nào?',
 flowOptions:['Số mmol acid ban đầu','5 mmol ester đã tạo','4 mmol ester đã thu'],answer:1,
 flowWhy:'4/5 = 80% là tỷ lệ thu hồi. Muốn tính hiệu suất chung cần lượng tối đa theo chất đầu.',
 material:'Tách dòng acid acetic, ethanol và ethyl acetate. Ghi riêng từng pha hoặc phân đoạn có số liệu. Pha giàu ester vẫn có thể là hỗn hợp.',
 apparatus:'Theo đường đi của giọt ngưng tụ. Ở hệ I, quan sát nó trở về đâu. Ở hệ II, tìm bình hứng. Sau đó chỉ vạch chia hai pha trên hình III.',
 pins:['Sinh hàn của hệ hồi lưu','Đường đi sang bình hứng','Bình hứng dịch cất','Ranh giới trong phễu chiết'],
 raw:[7,10,11,13,14,15],result:[8,16,17,18],stationRows:[1,2,3,4,5,7],
 notes:['Tên hai lớp và khối lượng riêng theo phiếu','Phân đoạn theo dõi và khoảng thu ghi trên phiếu nếu có','Lượng ester trong mỗi pha X và Y của trạm, kèm đơn vị'],
 report:'Viết ba tỷ lệ với ba tử số và mẫu số rõ ràng. Nêu bằng chứng chọn pha trong từng hồ sơ. Không lấy số gam ở trạm thay số mmol của bài hướng dẫn.',
 compare:'Một pha có tỷ phần ester cao hơn. Có chắc pha ấy chứa nhiều gam ester hơn?',
 compareWhy:'Còn cần khối lượng toàn pha. Ví dụ riêng, 20 g × 50% = 10 g, còn 100 g × 20% = 20 g. Tỷ phần thấp hơn vẫn có thể cho số gam lớn hơn.',
 stationGuides:[10,10,10,10,16,16,18]
},
{
 ref:'Sổ tay 2020, Unit 6 tr. 43–45, hình 1–2, đối chiếu hình 1.18 tr. 24. Bản Việt 2021 bài 6 tr. 39–41, hình 1.18 tr. 20.',
 focus:'Trong công thức, nước sau dấu chấm và nước sinh ra do biến đổi của khung có nguồn khác nhau. Trong sắc ký đồ, diện tích và khối lượng cũng cần tách riêng.',
 guide:'Đọc dạng hydrat, đếm khung, rồi dùng hệ số đáp ứng của từng pic để tính lượng α-terpineol và hiệu suất theo chất đầu.',
 station:'Trạm sắc ký khí (GC) dùng một hồ sơ riêng. Trục ngang là thời gian lưu, trục dọc là tín hiệu. Đọc phần diện tích nằm trên đường nền.',
 inputs:['Terpin hydrat'],flow:['Phân biệt hai nguồn nước','Hỗn hợp đồng phân','Đọc phiếu định lượng','Phần α'],
 flowQuestion:'Một ghi chú viết “pic lớn nhất là cấu tử có nhiều gam nhất”. Cần biết thêm gì?',
 flowOptions:['Màu của pha','Mã số trang ghi','Hệ số đáp ứng và căn cứ gán pic'],answer:2,
 flowWhy:'Các cấu tử có thể cho tín hiệu khác nhau với cùng khối lượng. Cần kiểm tra pic thuộc về ai, đường nền và mối liên hệ giữa diện tích và khối lượng.',
 material:'Tách dạng hydrat, khung không ngậm nước và chất đích. Ghi rõ dạng công thức đi cùng khối lượng mol. Không tự dùng dữ liệu của đồng phân khác.',
 apparatus:'Đánh dấu hai vùng hơi cùng đi tới phần ngưng tụ và hai lớp của dịch thu. Hình minh họa hai phần của hồ sơ, không dùng để lắp hệ.',
 pins:['Bình chứa hỗn hợp','Vùng ngưng tụ trên hình','Bình hứng dịch','Ranh giới hai pha của mẫu đã tách lớp'],
 raw:[2,3,8,10,11,12,13],result:[7,14,15,16],stationRows:[1,3,4,5,6,7],
 notes:['Dạng terpin được ghi và cách đếm nước','Lớp được theo dõi và căn cứ trên phiếu','Mã pic, hai cận, đường nền và hệ số đáp ứng trên trạm'],
 report:'Ghi riêng diện tích thuần, lượng quy đổi, tỷ phần trong mẫu và hiệu suất theo chất đầu. Nêu điều chưa biết nếu có hai tín hiệu trùng nhau.',
 compare:'Tại sao phần trăm α tính trên tổng pic có thể cao hơn phần trăm α trong toàn mẫu?',
 compareWhy:'Nếu mẫu còn phần không cho pic, tổng các lượng suy từ pic có thể nhỏ hơn khối lượng toàn mẫu. Cùng một tử số chia cho mẫu số nhỏ hơn sẽ cho tỷ lệ lớn hơn.',
 stationGuides:[13,14,13,13,14,14,18,18]
}
];

const current=ch=>chapters[ch-1];
const guideMap={
 bench:'Tìm mã, tên và nhãn nguyên vẹn. Tách điều đọc được khỏi điều đoán từ màu hoặc hình dạng.',
 ramp:'Mối nguy là điều có thể gây hại. Rủi ro còn phụ thuộc việc ai có thể tiếp xúc, bằng cách nào và hậu quả ra sao.',
 sds:'SDS là phiếu an toàn hóa chất. Tìm nội dung cần biết rồi dò tên mục. Mục 1 cho danh tính, mục 2 nêu mối nguy, mục 9 ghi tính chất vật lý và hóa học.',
 ld:'Số độc tính đi kèm loài, đường tiếp xúc, đơn vị và tiêu chí quan sát. Chỉ so những hồ sơ cùng cơ sở. Không dùng số này để suy liều an toàn.',
 glass:'Đọc TC (to contain, thể tích chứa) và TD (to deliver, thể tích cấp) trước khi nhìn dung tích danh định. Chọn theo việc cần thực hiện trên phiếu.',
 cylinder:'Thang chia là khoảng cách giữa hai vạch liên tiếp tính theo đơn vị của dụng cụ. Trên hình mặt khum lõm, dùng đường ngang qua điểm thấp nhất ở giữa.',
 crack:'Một hình chụp không cho biết dụng cụ còn chịu được tác động nào. Nếu phát hiện hư hỏng, dừng và báo cán bộ phụ trách.',
 panel:'Chọn trên hình hoặc dùng các nút. Quan sát mốc ban đầu, ghép đúng mã bì, theo dõi dấu ổn định và ảnh đã ghi. Thanh tiến độ đếm từng mốc trong bốn mốc này.',
 balance:'Ghi cả số cuối màn hình, kể cả số 0. Hai ảnh dùng cùng bì. Khối lượng mẫu bằng số cả bì trừ số bì.',
 density:'Kiểm tra hai số cùng nói về một mẫu. Khối lượng riêng ρ = m/V. Nếu m tính bằng g và V tính bằng mL thì đơn vị là g/mL.',
 unc:'Mỗi số đọc có bước r và sai lệch làm tròn đều thì u = r/√12. Hai số đọc độc lập có cùng r cho u của hiệu bằng r/√6. Chỉ tính nguồn bất định được hỏi.',
 assay:'Tỷ phần 90% viết dưới dạng 0,90 khi nhân với khối lượng mẫu. Trần dùng cho hiệu suất theo chất đầu phải cùng loại chất và đơn vị với tử số.',
 apparatus:'Hãy theo một giọt đã ngưng tụ. Hồi lưu đưa giọt trở về bình đầu, cất thu dịch ở bình khác. Sinh hàn có nhiều hình, chẳng hạn ống thẳng Liebig, dạng bầu Allihn và dạng xoắn Graham.',
 distill:'Phần mol X trong chất lỏng và phần mol X trong hơi là hai cột khác nhau. Theo dấu giọt ngưng từ hơi, rồi đọc thành phần của đúng phần được hỏi.',
 steam:'Với giả thiết của phiếu, số mol trong hơi tỉ lệ với áp suất riêng phần. Khối lượng còn phụ thuộc M, khối lượng mol. Dùng m(X)/m(nước) = p(X)M(X)/[p(nước)M(nước)].',
 phase:'Ở hai lớp đã tách rõ trong mô hình, lớp có khối lượng riêng lớn hơn nằm dưới. Xác định chất cần theo dõi bằng phiếu thành phần. Màu chỉ giúp phân biệt vùng trên hình.',
 partition:'Nồng độ là lượng chia cho thể tích. Hai pha chứa cùng lượng X vẫn có thể có nồng độ khác nhau. Ghi riêng V và n của từng pha trước khi chia.',
 twice:'Nếu sau mỗi lần còn một tỷ phần q của lượng ngay trước đó, sau hai lần còn q × q của lượng ban đầu.',
 wash:'Nhìn dấu chấm của chất đích, tạp và nước. Trích theo phần chất đích được chuyển, rửa theo tạp và làm khan theo phần nước còn lẫn.',
 ion:'Phân biệt tổng lượng acid trong cả hai dạng với riêng phần trung hòa HA. Tỷ số phân bố tính trên tổng, còn K của mô hình chỉ áp dụng cho HA.',
 solubility:'So cặp số thuộc cùng một dung môi và lượng dung môi đã cho. Kiểm cả lúc muốn hòa tan và lúc muốn thu tinh thể.',
 filter:'Chất tan có thể đi cùng dịch qua phễu. Hạt rắn có thể ở lại trên phễu. Dữ kiện nào cho biết X đang ở dạng nào?',
 crystals:'Tách lượng ban đầu, lượng cân bằng còn trong dịch và tổn thất chưa định lượng. Trần theo độ tan giả sử chưa mất thêm trong quá trình thu.',
 capillary:'Theo dõi từng khung. Co khối khác xuất hiện giọt. Ghi riêng mốc đầu thấy lỏng và mốc cuối không còn rắn.',
 ledger:'Đặt lượng chất đích ban đầu ở vế trái. Vế phải là lượng đã thu, còn hòa tan và chưa giải thích. Giữ cùng một đơn vị.',
 range:'Vẽ hai đoạn trên cùng một trục nhiệt độ. Hai khoảng giao nhau chỉ cho biết chúng có các giá trị chung.',
 stoich:'Đổi về cùng đơn vị mol hoặc mmol. Chia từng số mol cho hệ số trong phương trình đang xét rồi so các giới hạn.',
 tubes:'Dùng ống trắng để đọc màu nền và chuẩn dương để biết hướng thay đổi. Ảnh màu riêng lẻ không tự cho hàm lượng.',
 apparatusZoom:'Đầu cảm biến nằm ở đâu thì số đo trực tiếp thuộc vùng đó. Hai vùng quan sát phải có cùng diện tích mới so mật độ bằng số điểm.',
 mechanism:'Phân biệt liên kết với cặp electron tự do. Khi vẽ mũi tên cong, bắt đầu ở nơi có cặp electron và chỉ về vị trí nhận. Nếu đọc cấu hình, kiểm tra hai đầu của từng nối đôi riêng.',
 ice:'Bảng gồm lượng đầu, thay đổi và lượng sau. Chọn x trong miền để mọi lượng sau đều không âm. Nếu mẫu số bằng 0 thì thương số phản ứng không xác định.',
 fractions:'Một phân đoạn là một phần dịch thu có mã riêng. So tỷ phần của cùng chất trên cùng cơ sở. Chưa thể suy ra số gam chỉ từ phần trăm.',
 split:'Chuyển hóa so phần chất đầu đã biến đổi với lượng đầu. Thu hồi so chất đích thu được với lượng đã tạo. Hiệu suất chung so lượng thu với trần lý thuyết.',
 kinetics:'Đọc cả tốc độ tiến đến giới hạn lẫn giá trị giới hạn. Hai đường có thể khác độ dốc và cùng kết thúc ở một mức.',
 hydrate:'Dấu chấm trong công thức hydrat biểu thị nước đi kèm trong tinh thể. Khối lượng mol của dạng đã cân phải kể cả phần nước này.',
 gc:'GC là sắc ký khí. Định vị pic bằng thời gian lưu, đối chiếu định lượng bằng diện tích và hệ số đáp ứng. Trùng vị trí đơn thuần chưa chứng minh danh tính.'
};
const extra2=[
 ['Hồi lưu, cất và đẳng phí','Hồi lưu trả dịch về bình ban đầu. Cất theo dõi phần thu riêng. Ở thành phần đẳng phí, hơi cân bằng có cùng thành phần với lỏng nên cất đơn giản không làm giàu thêm. So Unit 1 tr. 71–72, 90–103.'],
 ['Đọc đúng loại hình tách','Rắn–lỏng có khối rắn và dung môi. Lỏng–lỏng có hai pha lỏng. Nhãn “hữu cơ” chưa quyết định lớp trên hay dưới. Xem Unit 1 tr. 76–78.'],
 ['Nhiệt độ, lọc và làm khan','Hỏi số đo thuộc bể hay thuộc mẫu. Ở phiếu lọc, xác định chất đích nằm trong dịch hay trong phần rắn. Phân biệt nước trong chất lỏng với nước ở mẫu rắn. Xem Unit 1 tr. 67–68 và 83–89.'],
 ['Dung môi và độ tan','Với một dung môi, so độ tan ở hai trạng thái. Với hai dung môi có thể trộn lẫn, còn phải xét thành phần hỗn hợp. Xem Unit 1 tr. 104–111.']
];
const stations=[
 ['Mốc và khoảng trên thang','Đọc chiều tăng, tìm đáy mặt khum rồi tách số chỉ khỏi hiệu hai mốc. Ở khung có khóa ảo, mỗi lần nhấn chỉ thay đổi hình nước.','2,10 → 3,40 mL','3,40 − 2,10 = 1,30 mL. Đo từ đầu thang sẽ thừa 2,10 mL.'],
 ['Hai đầu khoảng nóng chảy','Theo dõi dấu hiệu rắn và lỏng thay vì dùng chiều cao của lớp hạt. Dùng hai nút − và + để so hai ảnh sát nhau.','110,2 → 112,0 °C','Nếu máy đọc cao đều 0,4 °C, khoảng đã sửa là 109,8–111,6 °C. Độ rộng 1,8 °C giữ nguyên.'],
 ['Ba đường trên bản mỏng','Sắc ký lớp mỏng (TLC) cho các vết ở những độ cao khác nhau. Rf là quãng đường tâm vết đi được chia quãng đường mặt trước dung môi đi được, cùng đo từ vạch đầu.','Vạch đầu 5 mm, vết 23 mm, mặt trước 50 mm','Rf = (23 − 5)/(50 − 5) = 0,40. Cả hai quãng đường dùng mm nên tỷ số không có đơn vị.'],
 ['Đổi góc nhìn hay đổi cấu trúc?','Với mỗi C=C, tìm nhánh ưu tiên cao hơn ở từng đầu. Ở ví dụ trong bài, nhánh có C trực tiếp được ưu tiên hơn H. Hai nhánh cùng phía ứng với Z, khác phía ứng với E.','Cánh I và cánh II được đổi tên','Cách ghi E,Z trở thành Z,E nếu đổi thứ tự liệt kê. Quay cả phân tử chỉ đổi hình chiếu. Thước xoay liên kết đơn ở một bước khác mô tả góc giữa hai trục orbital p.'],
 ['Từ lớp đến khối lượng','Mặt chia cho thể tích lớp dưới. Lấy tổng trừ phần dưới để tìm lớp trên. Tính khối lượng toàn pha bằng ρV. Sau đó nhân tỷ phần khối lượng của chất đang theo dõi.','40 mL, ρ = 0,80 g/mL, 25% theo khối lượng','Toàn pha có 32 g. Riêng chất đích trong pha đó có 32 × 0,25 = 8 g.'],
 ['Chân pic và đường nền','Trên sắc ký đồ GC, chọn đúng cửa sổ thời gian. Lấy diện tích tín hiệu trừ phần nền trong chính cửa sổ đó. Với A = k × m, chia diện tích thuần A cho hệ số k để tìm m.','Tín hiệu 19, nền 3, k = 4 đơn vị diện tích/mg','Diện tích thuần là 16, tương ứng 4 mg. Nếu toàn mẫu là 20 mg, tỷ phần theo khối lượng là 20%.']
];
const route=(n,practice,from='')=>'#'+n+(practice?'-tram':'')+(from&&from.startsWith(n+'.')?'?tu='+from:'');
function locate(hash){
 const code=String(hash||'').replace(/^#/,'');
 const [main]=code.split('?');
 const m=/^([1-6])(-tram)?$/.exec(main);
 const ch=m?Number(m[1]):1;
 const match=m&&/^\?tu=([1-6])\.([1-9][0-9]?)$/.exec(code.slice(main.length));
 const from=match&&Number(match[1])===ch&&Number(match[2])<=Hoahoc.chapters[ch-1].topics.length?match[1]+'.'+match[2]:'';
 return {ch,practice:!!m?.[2],from};
}
function guideTip(ch,step){
 const text=guideMap[step.v.type];
 if(!text)return '';
 const name=step.v.type==='mechanism'&&step.kind==='trace'?'Cách đọc mũi tên':'Cách đọc bước này';
 return `<details class="hh-teach"><summary>${name}</summary><p>${esc(text)}</p></details>`;
}
function stationTip(ch){
 const [title,about,caseTitle,why]=stations[ch-1];
 return `<details class="hh-teach"><summary>${esc(title)}</summary><p>${esc(about)}</p><p class="tiny">Ví dụ riêng để tập đọc</p><p class="hh-example"><b>${esc(caseTitle)}</b>${esc(why)}</p></details>`;
}
function introduction(n){
 const c=current(n);
 return `<p class="hh-focus">${esc(c.focus)}</p><ol class="hh-route"><li><b>Bài có hướng dẫn</b>${esc(c.guide)}</li><li><b>Trạm tự thao tác</b>${esc(c.station)}</li></ol>
 ${n===2?extra2.map(([a,b])=>`<details class="hh-teach"><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join(''):''}
 <p class="tiny">${esc(c.ref)}</p>`;
}
function flowFigure(n,profile,id){
 return `<div class="flow-picture">${HinhSoHH.flow(n,profile,id)}</div><p class="tiny">Bầu dục chỉ từng đầu vào. Chữ nhật chỉ việc đang xét. Bát giác ghi trạng thái trung gian. Hình thoi là kết quả cần báo. Đây là bản tóm tắt để đọc hồ sơ, không thể hiện toàn bộ quy trình của lớp.</p>`;
}
function gearFigure(n,profile,id){
 return `<div class="flow-picture">${HinhSoHH.gear(n,profile,id)}</div><p class="tiny">Hình nhận diện đã lược bỏ bộ phận và điều kiện vận hành. Nét nối đánh số chỉ vị trí, không phải đường ống.</p>`;
}
function prep(n){
 const x=current(n);
 return `<h3>Đọc từ đầu vào đến kết quả</h3>${flowFigure(n,x,'prepare')}
 <p>${esc(x.flowQuestion)}</p><div class="hh-probe" role="group" aria-label="Câu tự kiểm lưu đồ">${x.flowOptions.map((name,i)=>`<button type="button" data-probe="${i}" aria-pressed="false">${esc(name)}</button>`).join('')}</div><p id="hh-probe-result" role="status"></p>
 <h3>Nhận ra bốn vị trí trên hình</h3><p>${esc(x.apparatus)}</p>${gearFigure(n,x,'prep-gear')}
 <details><summary>Mở chú giải theo số</summary><ol>${x.pins.map(v=>`<li>${esc(v)}</li>`).join('')}</ol></details>
 <div class="tools"><button data-open="notes" data-part="hh-4" type="button" class="compact">Vẽ và ghi chú vào mục 5</button></div>`;
}
function probe(n,k){
 const x=current(n);
 if(!Number.isInteger(k)||!x.flowOptions[k])return;
 const area=document.getElementById('hh-probe-result');
 if(!area)return;
 const ok=k===x.answer;
 document.querySelectorAll('[data-probe]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.probe)===k)));
 area.textContent=(ok?'Đúng. ':'Xem lại. ')+x.flowWhy;
 area.className=ok?'correct':'error';
}

const sectionTitles=['Mục tiêu','Phản ứng và cơ chế','Bảng tính chất','Lưu đồ','Hình và dụng cụ','Giải thích','Kết quả và hiệu suất'];
const noteLabels=['Mục tiêu theo lời của bạn','Phản ứng, cơ chế và khả năng khác','Hóa chất, tính chất và an toàn','Sơ đồ công việc','Dụng cụ và phép đo','Câu hỏi, trả lời và giới hạn','Tính toán và nhận xét kết quả'];
const matLabels=['Chất hoặc mã mẫu','Hàm lượng hoặc nồng độ','Dạng và màu','Lượng và đơn vị','T nóng chảy (°C)','T sôi (°C)','ρ và đơn vị','Độ tan trong nước và dung môi','Nguồn, điều kiện hoặc ghi chú'];
const maxRows=40;
function safeSheet(data){
 const rec=data&&typeof data==='object'?data:{};
 const entries=Object.create(null);
 if(rec.entries&&typeof rec.entries==='object')for(const [key,v] of Object.entries(rec.entries)){
  if(/^(?:mat\d{1,2}-[0-8]|meta[0-6]|pin[0-3]|row[0-2]|branch[0-7]|obs[0-2])$/.test(key)&&typeof v==='string')entries[key]=v.slice(0,1400);
 }
 return {count:Number.isInteger(rec.count)&&rec.count>=3&&rec.count<=maxRows?rec.count:6,entries};
}
function edit(sheet,el){
 const field=el?.dataset?.hh;
 if(!field||!sheet)return false;
 if(!/^(?:mat\d{1,2}-[0-8]|meta[0-6]|pin[0-3]|row[0-2]|branch[0-7]|obs[0-2])$/.test(field))return false;
 sheet.entries[field]=String(el.value).slice(0,1400);
 if(field.startsWith('mat')&&field.endsWith('-0')){
  const elTitle=el.closest('.hh-material')?.querySelector('.hh-mat-name');
  if(elTitle)elTitle.textContent=el.value.trim()||'Chất hoặc mã mẫu';
 }
 return true;
}
function field(sheet,key,title,printing,options={}){
 const value=sheet.entries[key]||'',long=!!options.long;
 const label=esc(title);
 if(printing)return `<div class="hh-cell ${options.full?'hh-full':''}"><b>${label}</b><span>${esc(value)||'—'}</span></div>`;
 const attrs=`data-hh="${key}" maxlength="${long?1400:240}" autocomplete="off"${options.tip?' placeholder="'+esc(options.tip)+'"':''}`;
 return `<label class="hh-cell ${options.full?'hh-full':''}"><b>${label}</b>${long?`<textarea rows="2" ${attrs}>${esc(value)}</textarea>`:`<input type="text" ${attrs} value="${esc(value)}">`}</label>`;
}
function materials(sheet,j,printing,open=false){
 const label=sheet.entries['mat'+j+'-0']?.trim()||'Chất hoặc mã mẫu';
 const title=`<span class="hh-marker">${j+1}</span><span class="hh-mat-name">${esc(label)}</span>`;
 const grid=`<div class="hh-fields hh-mat-grid">${matLabels.map((t,k)=>field(sheet,'mat'+j+'-'+k,t,printing,{full:k===8})).join('')}</div>`;
 if(printing){
  const has=matLabels.some((_,k)=>sheet.entries['mat'+j+'-'+k]?.trim());
  return has?`<div class="hh-material"><h4>${title}</h4>${grid}</div>`:'';
 }
 return `<details class="hh-material" ${open?'open':''}><summary>${title}</summary>${grid}</details>`;
}
function addMaterial(sheet){
 if(sheet.count>=maxRows||!document.getElementById('hh-list'))return false;
 const j=sheet.count++;
 document.getElementById('hh-list').insertAdjacentHTML('beforeend',materials(sheet,j,false,true));
 const el=document.querySelector('[data-hh="mat'+j+'-0"]');
 el?.focus();
 if(sheet.count>=maxRows)document.getElementById('hh-add').hidden=true;
 return true;
}
function meta(sheet,printing){
 const labels=['Lớp hoặc mã buổi','Nhóm','Ngày','Mã phiếu hoặc phiên bản','Người ghi (tùy chọn)','Cán bộ phụ trách (tùy chọn)','Mã sinh viên (tùy chọn)'];
 return `<p class="tiny">Ghi theo phiếu đang sử dụng. Thông tin nhận diện là tùy chọn, có trong bản tải xuống nếu bạn điền.</p><div class="hh-fields hh-meta">${labels.map((t,j)=>field(sheet,'meta'+j,t,printing)).join('')}</div>`;
}
function materialGrid(sheet,profile,printing){
 const items=Array.from({length:sheet.count},(_,j)=>materials(sheet,j,printing,!j)).join('');
 return `<p>${esc(profile.material)}</p><p class="tiny">Mỗi dòng cho một chất hoặc một mã mẫu. Trên phiếu an toàn hóa chất (SDS), xem mục 1 để đối chiếu tên, mục 2 về mối nguy, mục 9 về tính chất. Ghi nguồn và điều kiện ở dòng cuối. Thiếu dữ kiện thì để trống hoặc ghi “chưa có”.</p>
 <div id="hh-list">${items||'<p class="tiny">Chưa ghi dòng tính chất nào.</p>'}</div>
 ${printing?'':`<button type="button" id="hh-add" class="compact" data-action="add-chemical" ${sheet.count>=maxRows?'hidden':''}>+ Thêm dòng chất</button>`}`;
}
function support(n,profile,kind,id){
 return kind==='flow'?HinhSoHH.flow(n,profile,id):HinhSoHH.gear(n,profile,id);
}
function drawing(n,record,kind,save,clean){
 const x=current(n),flow=kind==='flow',h=flow?456:390;
 return {title:flow?'Lưu đồ · Mục 4':'Hình dụng cụ · Mục 5',notePart:flow?'hh-3':'hh-4',height:h,width:680,
 paths:clean(record.ink[kind],680,h),source:id=>support(n,x,kind,id),commit:paths=>{record.ink[kind]=paths;save();},
 advice:flow?'Đánh dấu từng đầu vào và nhánh chứa phần cần theo dõi. Dùng màu riêng cho phần không đi vào kết quả.':x.apparatus};
}
function sketchPanel(ctx,kind){
 const {ch,record,printing,profile,clean,merge}=ctx;
 const flow=kind==='flow',height=flow?456:390;
 const saved=clean(record.ink[kind],680,height);
 const id=(printing?'pr-':'note-')+kind;
 const drawing=saved.length?`<div class="copied">${merge(support(ch,profile,kind,id),saved)}</div><p class="tiny">Hình có ${saved.length} nét tự vẽ trên nền mẫu.</p>`:
 flow?flowFigure(ch,profile,id):gearFigure(ch,profile,id);
 const text=saved.length?'Sửa nét đã vẽ':flow?'Vẽ nhánh và mũi tên':'Vẽ và đánh dấu dụng cụ';
 return `<div class="hh-sketch">${drawing}${printing?'':`<div class="tools"><button type="button" data-open="sketch" data-sheet-drawing="${kind}" class="compact">${text}</button></div>`}</div>`;
}
function branches(ctx){
 const {sheet,ch,printing}=ctx;
 const labels=ch===1?['Mã đầu vào, mẫu đối chiếu','Chỗ cần dừng khi dữ kiện thiếu']:['Đầu vào khác trên phiếu, mỗi chất ghi riêng','Vai trò và điều kiện cần đối chiếu trên phiếu'];
 if([2,5,6].includes(ch))labels.push('Mã lớp trên và căn cứ','Mã lớp dưới và căn cứ','Lớp chứa phần theo dõi, theo hồ sơ','Mã phân đoạn và khoảng thu nếu có, kèm đơn vị');
 if([2,3,4].includes(ch))labels.push('Chất cần theo dõi nằm ở phần nào sau lọc?','Phần còn lại ở đâu theo phiếu?');
 return `<p class="tiny">Nếu phiếu có thêm đầu vào, dành mỗi chất một bầu dục riêng. Ghi điều kiện cạnh thao tác tương ứng. Để trống trường không áp dụng.</p>
 <div class="hh-fields">${labels.map((name,j)=>field(sheet,'branch'+j,name,printing)).join('')}</div>`;
}
function apparatus(ctx){
 const {profile,sheet,printing}=ctx;
 const legend=`<ol>${profile.pins.map(v=>`<li>${esc(v)}</li>`).join('')}</ol>`;
 return `<p>${esc(profile.apparatus)}</p>${sketchPanel(ctx,'gear')}
 <div class="hh-fields">${profile.pins.map((_,j)=>field(sheet,'pin'+j,'Vị trí '+(j+1),printing,{tip:'Tên và chức năng'})).join('')}</div>
 ${printing?`<h4>Chú giải đối chiếu</h4>${legend}`:`<details class="hh-teach"><summary>Đối chiếu bốn chú thích</summary>${legend}</details>`}`;
}
function dataPanel(ctx){
 const {ch,batch,profile,record,steps,station,printing}=ctx;
 function rows(items){
  return items.map(([i,name,value,isStation,locked])=>{
   const btn=printing||locked?'':`<button type="button" data-action="${isStation?'tr-log':'go'}-${i-1}" class="textbutton">${isStation?'Trạm':'Bước'} ${i}</button>`;
   return `<tr><th scope="row">${esc(name)}</th><td>${esc(value||'Chưa ghi')}</td>${printing?'':'<td>'+btn+'</td>'}</tr>`;
  }).join('');
 }
 const group=(title,items)=>`<tbody><tr><th class="hh-table-title" colspan="${printing?2:3}">${title}</th></tr>${rows(items)}</tbody>`;
 const lines=ix=>ix.map(i=>[i,steps[i-1].title,record.log[i-1],false]);
 const tr=station.entries(ch,batch,profile.stationRows);
 return `<p class="tiny">Dữ liệu giả định cập nhật từ những bước đã chốt. Mỗi hồ sơ có bộ số riêng, kể cả khi cùng ký hiệu A, B hoặc C. Hãy ghi diễn giải ở mục 6 và 7.</p>
 <div class="grid-table hh-data"><table><caption>Bài ${ch} · Bộ ${Hoahoc.sets[batch]} · Những mốc cần đối chiếu</caption>
 ${group('Quan sát và số liệu của bài hướng dẫn',lines(profile.raw))}
 ${group('Kết quả cần giải thích',lines(profile.result))}
 ${group('Trạm tự thao tác · Hồ sơ riêng',tr)}</table></div>`;
}
function recordArea(ctx,i){
 const {course,profile,record,printing,sheet}=ctx;
 const prompt=[course.aim,course.scheme,course.haz,'Theo dấu phần cần kiểm kê từ đầu vào tới kết quả.',course.equipment,course.after,profile.report][i];
 const value=typeof record.notes[i]==='string'?record.notes[i]:'';
 const fields=printing?`<div class="writing">${esc(value)||'Chưa ghi.'}</div>`:
 `<label class="hh-free">${esc(noteLabels[i])}<textarea name="note-${i}" data-note="${i}" rows="3" maxlength="4000" placeholder="Viết bằng lời của bạn…">${esc(value)}</textarea></label>`;
 let extra='';
 if(i===2)extra=materialGrid(sheet,profile,printing);
 if(i===3)extra=sketchPanel(ctx,'flow')+branches(ctx);
 if(i===4)extra=apparatus(ctx);
 if(i===5)extra=`<div class="hh-fields">${profile.notes.map((name,j)=>field(sheet,'row'+j,name,printing,{long:true,full:j===2})).join('')}</div>`;
 if(i===6){
  extra=`<div class="hh-fields">${['Công thức và mẫu số','Kết quả và đơn vị','Giới hạn của kết luận'].map((name,j)=>field(sheet,'obs'+j,name,printing,{long:true,full:j===2})).join('')}</div>`;
  if(!printing)extra+=`<details class="hh-teach"><summary>Tự kiểm trước khi kết luận</summary><p>${esc(profile.compare)}</p><details><summary>Đối chiếu lập luận</summary><p>${esc(profile.compareWhy)}</p></details></details>`;
 }
 return `<section class="notefield" id="hh-${i}" tabindex="-1"><h3>${i+1}. ${sectionTitles[i]}</h3><p>${esc(prompt)}</p>${extra}${fields}</section>`;
}
const title=(key,name)=>`<h3 class="section-title" id="${key}" tabindex="-1">${name}</h3>`;
function sections(context){
 const {ch,record,printing}=context;
 const profile=current(ch),sheet=record.sheet;
 const ctx={...context,profile,sheet};
 const area=i=>recordArea(ctx,i);
 return `${title('hh-before','Trước buổi học · Mục 1–5')}
 <p>Phần này theo mẫu bảy mục trong <i>Lab report template</i> và Unit 1 năm 2023, tr. 113–117. Mẫu sáu mục lưu cùng năm bắt đầu bằng phần phản ứng. Hãy dùng đúng mẫu viết tay hoặc biểu mẫu mà giảng viên đang yêu cầu.</p>
 ${meta(sheet,printing)}${[0,1,2,3,4].map(area).join('')}
 ${title('hh-after','Sau buổi học · Mục 6–7')}
 ${dataPanel(ctx)}${area(5)}${area(6)}
 <p class="tiny">${esc(profile.ref)}</p>`;
}
function menu(){
 const options=[['hh-top','Đầu sổ và tải về'],['hh-before','Trước buổi học'],...sectionTitles.slice(0,5).map((t,j)=>['hh-'+j,(j+1)+'. '+t]),['hh-after','Sau buổi học và dữ liệu'],['hh-5','6. Giải thích'],['hh-6','7. Kết quả và hiệu suất'],['hh-history','Nhật ký chi tiết'],['hh-station','Hồ sơ trạm'],['hh-sources','Tài liệu']];
 return `<select id="hh-menu" aria-label="Đi tới mục trong sổ"><option value="">Đến mục…</option>${options.map(([key,title])=>`<option value="${key}">${esc(title)}</option>`).join('')}</select>`;
}
function focus(part){
 const popup=document.getElementById('popup'),target=part&&document.getElementById(part);
 if(!target||!popup?.contains(target))return;
 const top=popup.firstElementChild.getBoundingClientRect().bottom;
 const change=target.getBoundingClientRect().top-top-12;
 popup.scrollTop=part==='hh-top'?0:popup.scrollTop+change;
 target.focus({preventScroll:true});
}
function blank(ch,course){
 const line=n=>`<div class="hh-rulelines" style="--rows:${n}">${'<i></i>'.repeat(n)}</div>`;
 const box=()=>'<div class="hh-space" aria-hidden="true"></div>';
 const head=(n,t)=>`<div class="hh-band"><span>CH2111 · ${n===4?'Sau':'Trước'} buổi học</span><span>${n} / 4</span></div><h2>${esc(t)}</h2>`;
 const table=(cols,rows)=>`<table><thead><tr>${cols.map(t=>`<th>${esc(t)}</th>`).join('')}</tr></thead><tbody>${('<tr>'+'<td></td>'.repeat(cols.length)+'</tr>').repeat(rows)}</tbody></table>`;
 const paper=(j,title,html)=>`<section class="hh-paper">${head(j,title)}${html}<footer>Phiếu luyện viết tay · Bài ${ch} · ${esc(course.short)} · Đối chiếu mẫu giảng viên giao.</footer></section>`;
 const fields=['Họ tên','Giảng viên','Mã sinh viên','Lớp','Nhóm','Ngày'];
 return `<article class="notebook hh-print-pages">
 ${paper(1,'Bài '+ch+' · '+course.name,`
 <div class="hh-ident">${fields.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
 <h3>1. Mục tiêu</h3>${line(2)}
 <h3>2. Phản ứng và cơ chế nếu có</h3><p>Đánh dấu thay đổi chính. Phân biệt đường phản ứng chính và khả năng khác.</p>${box()}
 <h3>3. Tính chất của nguyên liệu và sản phẩm</h3>
 ${table(['Chất hoặc mã','Hàm lượng','Dạng, màu','Lượng dùng','T nóng chảy','T sôi','ρ','Độ tan trong nước và dung môi'],6)}
 <p>Ghi kèm đơn vị, nguồn tra và điều kiện. Mối nguy cần đối chiếu với phiếu an toàn của đúng sản phẩm.</p>${line(2)}`)}
 ${paper(2,'4. Lưu đồ công việc',`<p>Mỗi đầu vào có một bầu dục riêng. Chữ nhật chỉ thao tác, bát giác chỉ phần trung gian, hình thoi chỉ sản phẩm hoặc kết quả. Ghi điều kiện từ phiếu cạnh thao tác liên quan.</p>${box()}
 <h3>Theo dõi lớp hoặc phân đoạn nếu có</h3>
 ${table(['Mã hoặc giai đoạn','Lớp trên và lớp dưới','Phần cần theo dõi hoặc khoảng thu','Căn cứ và đơn vị'],3)}`)}
 ${paper(3,'5. Hình thiết bị và chú thích',`<p>Dùng hình trên phiếu của giảng viên làm căn cứ. Vẽ và đánh số các bộ phận cần chú thích.</p><p>Gợi ý từ hồ sơ mô phỏng · ${esc(course.equipment)}</p>${box()}
 <h3>Chú giải</h3>${table(['Ký hiệu','Tên bộ phận','Chức năng','Điều cần hỏi lại'],4)}`)}
 ${paper(4,'Số liệu và kết luận',`<h3>6. Câu hỏi và giải thích</h3>${line(5)}
 <h3>7. Kết quả, hiệu suất hoặc tỷ lệ thu hồi</h3>
 <p>Ghi số gốc, mã mẫu và đơn vị. Nêu rõ phần giả định, nếu có.</p>
 ${table(['Mã mẫu','Đại lượng và đơn vị','Số đọc','Quan sát riêng'],5)}
 <h3>Công thức, phép thế số và kiểm tra đơn vị</h3>${box()}
 <h3>Kết luận và giới hạn dữ liệu</h3>${line(3)}`)}
 </article>`;
}
function preview(ch,course){
 return `<p>Phiếu trắng bốn trang theo bố cục của <i>Lab report template</i>, dành để tập viết tay. Phiếu không chứa ghi chú đã lưu, số đo mô phỏng hoặc đáp án. Hãy dùng đúng mẫu mà lớp yêu cầu khi nộp.</p>
 <div class="tools"><button type="button" class="primary" data-action="print-empty">In 4 trang hoặc lưu PDF</button><button type="button" data-open="notes">Về sổ đã ghi</button></div>
 <p class="tiny">Bản xem trước có thể cuộn ngang trên điện thoại. Khi in, chọn A4 dọc, tỷ lệ mặc định.</p>
 <div class="hh-print-review" tabindex="0" role="region" aria-label="Bốn trang viết tay">${blank(ch,course)}</div>`;
}

return {route,locate,current,blank,preview,guideTip,stationTip,introduction,prep,probe,safeSheet,edit,addMaterial,drawing,sections,menu,focus,title};
})();


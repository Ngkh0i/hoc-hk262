/* Sáu bài tự thao tác. Mỗi bài dùng hồ sơ giả định A, B hoặc C, độc lập với bộ số của bài có hướng dẫn. */
const BaiTram=(()=>{
'use strict';
const f=(x,d=0)=>Number(x).toFixed(d).replace('.',','),sign=(x,d=1)=>(x>0?'+':'')+f(x,d);
const pick=(name,lead,q,options,correct,why,hint)=>({kind:'pick',name,lead,q,options,correct,why,hint});
const calc=(name,lead,q,correct,dp,unit,why,hint,errors=[])=>({kind:'calc',name,lead,q,correct,dp,unit,why,hint,errors});
const meter=(name,lead,q,correct,lo,hi,start,label,format,why,hint,below,above,settings={})=>({kind:'meter',name,lead,q,correct,lo,hi,start,label,format,why,hint,below,above,...settings});
const bc=['A','B','C'];
const lit={
 buret:['Purdue University · Đọc buret','https://chemed.chem.purdue.edu/genchem/lab/equipment/buret/use.html'],
 meniscus:['Chemistry LibreTexts · Đọc mặt khum','https://chem.libretexts.org/Ancillary_Materials/Laboratory_Experiments/Wet_Lab_Experiments/General_Chemistry_Labs/General_Chemistry_Labs_II/01.01%3A_Introduction_to_Laboratory_Techniques'],
 melt:['Lisa Nichols · Khoảng nóng chảy','https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/06%3A_Miscellaneous_Techniques/6.01%3A_Melting_Point/6.1C%3A__Melting_Point_Theory'],
 tlc:['Lisa Nichols · Sắc ký lớp mỏng và Rf','https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/02%3A_Chromatography/2.03%3A_Thin_Layer_Chromatography_%28TLC%29/2.3C%3A_The_Retention_Factor'],
 acyl:['OpenStax · Dẫn xuất của acid carboxylic','https://openstax.org/books/organic-chemistry/pages/21-summary'],
 ez:['OpenStax · Cấu hình E và Z','https://openstax.org/books/organic-chemistry/pages/7-5-alkene-stereochemistry-and-the-e-z-designation'],
 conj:['Chemistry LibreTexts · Sự xen phủ trong hệ liên hợp','https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Map%3A_Organic_Chemistry_%28Smith%29/14%3A_Conjugation_Resonance_and_Dienes/14.01%3A_Conjugation'],
 rdkit:['RDKit · Tọa độ 3D và ETKDG','https://www.rdkit.org/docs/RDKit_Book.html'],
 orbital:['Chris Schaller · Xen phủ giữa hai orbital p','https://chem.libretexts.org/Bookshelves/General_Chemistry/Book%3A_Structure_and_Reactivity_in_Organic_Biological_and_Inorganic_Chemistry_%28Schaller%29/I%3A__Chemical_Structure_and_Properties/13%3A_Molecular_Orbital_Theory/13.05%3A_Pi_Bonding_with_p_Orbitals'],
 layers:['Lisa Nichols · Khối lượng riêng và vị trí hai pha','https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/04%3A_Extraction/4.04%3A_Which_Layer_is_Which'],
 detector:['UC Davis · Thời gian lưu và đáp ứng của detector','https://chem.libretexts.org/Courses/University_of_California_Davis/CHE_115%3A_Instrumental_Analysis_-_Lab_Manual/Lab_5%3A_Gas_Chromatography_Mass_Spectrometry_%28GSMS%29'],
 phase:['Lisa Nichols · Phân bố giữa hai pha','https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/04%3A_Extraction/4.05%3A_Extraction_Theory'],
 gc:['Chemistry LibreTexts · Đọc sắc ký đồ và hiệu chuẩn','https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Supplemental_Modules_%28Analytical_Chemistry%29/Analytical_Sciences_Digital_Library/Courseware/Separation_Science/07_Specialty_Topics/Ion-exchange_Chromatography/05_Chromatograms'],
};
function buret(b){
 const initial=[234,127,322][b],finish=[609,742,787][b],delta=finish-initial,fmt=n=>f(n/100,2)+' mL',lo=Math.floor(initial/100)*100-10;
 const low=fmt(initial),up=fmt(finish),delivered=fmt(delta);
 const tasks=[
 pick('Đếm khoảng giữa hai số','Cùng một thân ống có hai cách nhìn. Bên trái là toàn buret, bên phải phóng to một đoạn thang. Trong mô phỏng chỉ có nước.','Một khoảng giữa hai vạch nhỏ liên tiếp ứng với bao nhiêu?',[
 ['0,01 mL','Đây là mức ước lượng khi chia tiếp một khoảng nhỏ thành mười phần, chưa phải độ chia in trên ống.'],
 ['0,10 mL',''],
 ['1,00 mL','Khoảng cách giữa hai số nguyên chứa mười khoảng nhỏ. Đếm khoảng, không đếm số đầu mút.']],1,'Mỗi đoạn 1 mL có mười khoảng bằng nhau. Vạch nhỏ cách 0,10 mL. Khi đọc, bài này cho ước lượng thêm đến 0,01 mL.','Chọn hai vạch dài cạnh nhau. Tính hiệu hai số rồi chia cho số khoảng ngắn ở giữa.'),
 meter('Gióng đáy mặt khum','Mặt nước trong ống lõm xuống. Kéo đường tím trên ô phóng to tới điểm thấp nhất ở giữa, hoặc dùng hai nút tinh chỉnh.','Chốt số chỉ ban đầu đến 0,01 mL.',initial,lo,lo+120,lo+90,'Vạch gióng',fmt,'Mốc đầu là '+low+'. Thang tăng từ trên xuống, vì thế khi mặt nước hạ, số chỉ tăng.','Tìm đáy chữ U ở giữa ống. Vạch gióng đúng tiếp xúc đáy mà không cắt hai nhánh của cung cong.','Vạch gióng còn cao hơn đáy. Hạ đường tím một chút.','Vạch đã đi quá đáy về phía số lớn. Nâng đường tím lên.',{axis:'y',tol:1}),
 {kind:'dose',name:'Đưa mức nước vào dải đích',lead:'Điều khiển khóa ảo bằng hai mức. Chọn nấc. Chạm tay khóa để mở một lần, hoặc dùng nút một lần và ba lần. Nếu vượt đích, mô hình dừng tại xung vượt đầu tiên. Quan sát dải lục khi mặt nước đến gần.',q:'Dừng khi đáy mặt khum ở trong dải lục.',correct:finish,start:initial,format:fmt,why:'Đáy mặt khum đã nằm trong dải. Mỗi lần mở là một xung mô phỏng cố định. Dụng cụ thật không có hai mức xung này.',hint:'Quan sát cả vạch trên ống và ô phóng to. Có thể đổi sang nấc nhỏ trước khi tới đích. Nếu vượt, lùi lượt vừa mở hoặc khôi phục khung đầu của mô phỏng.'},
 calc('Đọc mốc cuối','Mặt nước đã đứng yên. Dùng thang ở ô bên phải và ước lượng phần lẻ giữa hai vạch nhỏ.','Số chỉ cuối cùng của buret bằng bao nhiêu?',finish/100,2,'mL','Theo thang mô hình, đáy mặt khum ở '+up+'. Đây là số chỉ cuối. Muốn biết lượng nước đã chuyển phải dùng cả mốc đầu.','Các số tăng theo chiều xuống. Một khoảng ngắn bằng 0,10 mL. Chữ số cuối là phần mười của khoảng ấy.',[[delta/100,'Đó là hiệu hai mốc. Ở bước này chỉ ghi số đọc ở mốc cuối.'],[initial/100,'Đây là mốc đầu, trước các lần điều khiển khóa.']]),
 calc('Chuyển từ số chỉ sang thể tích','Cùng một buret, không đặt lại mốc giữa hai lần đọc. Sổ ghi ban đầu '+low+', sau cùng '+up+'. Giả định lượng nước ra khỏi ống đến hết bình nhận.','Có bao nhiêu mL nước trong bình nhận ban đầu rỗng?',delta/100,2,'mL',up+' − '+low+' = '+delivered+'. Đoạn thang phía trên mốc đầu không thuộc lần chuyển này.','Lấy số cuối trừ số đầu. Cả hai phải dùng cùng thang và cùng đơn vị.',[[finish/100,'Số cuối chỉ bằng lượng đã chuyển nếu xuất phát đúng mốc 0,00 mL.'],[(finish+initial)/100,'Cộng hai số sẽ tính cả phần thang đã nằm phía trên mặt nước từ đầu.'],[-delta/100,'Hiệu đang đảo chiều. Trên buret này số tăng khi mặt nước hạ.']]),
 pick('Sai lệch chung có bị cộng hai lần?','Đối chiếu hồ sơ mới thấy mọi số chỉ của buret đều cao hơn giá trị quy chiếu 0,03 mL. Đây là độ lệch cộng cố định, bỏ qua sai số khác.','Hiệu hai số sau hiệu chính bằng bao nhiêu?',[
 [fmt(delta-3),'Đã sửa mốc cuối nhưng chưa sửa mốc đầu. Cùng độ lệch cộng cần được trừ ở cả hai mốc.'],
 [fmt(delta+6),'Cộng hai độ lớn chỉ thích hợp khi tìm cận xấu nhất của hai sai lệch có thể trái dấu.'],
 [delivered,'']],2,'('+up+' − 0,03 mL) − ('+low+' − 0,03 mL) = '+delivered+'. Sai lệch cộng chung triệt tiêu. Nếu sai lệch thay đổi theo vị trí trên thang, kết luận này có thể đổi.','Thử viết hai số đã trừ 0,03 mL trong hai ngoặc rồi lấy hiệu.')
 ];
 // Chấp nhận sai khác một đơn vị ở chữ số ước lượng. Bài sau dùng mốc quy chiếu.
 tasks[3].tolerance=.01000001;
 return {name:'Hai lần đọc buret',note:'Buret chứa nước. Mức xung và dải đích chỉ thuộc mô hình này.',refs:['buret','meniscus'],guide:6,initial,finish,delta,tasks};
}
function capillary(b){
 const base=[1260,1370,1180][b],on=[8,11,7][b],end=[21,22,23][b],bias=[8,-4,6][b],standard=[1300,1400,1200][b];
 const t=j=>base+j*2,fmt=j=>f(j/10,1)+' °C',time=j=>fmt(t(j)),width=t(end)-t(on);
 const rec='Kênh chuẩn ghi '+fmt(standard+bias)+' khi giá trị quy chiếu là '+fmt(standard)+'.';
 const tasks=[
 pick('Co khối hay đã chảy?','Trong cửa sổ quan sát, chiều cao lớp rắn đã giảm. Phiếu quy ước bắt đầu khi thấy phần lỏng đầu tiên và kết thúc khi hạt rắn cuối cùng biến mất.','Ở khung đang thấy, điều gì ghi được ngay?',[
 ['Mẫu đã chảy xong','Vẫn còn nhiều hạt có mặt phẳng và cạnh riêng biệt trong ống.'],
 ['Rắn co lại, chưa thấy giọt',''],
 ['Đã có pha lỏng do chiều cao giảm','Chiều cao thay đổi chưa đủ chỉ ra có pha lỏng. Hãy so với dấu hiệu hình giọt trong chú giải.']],1,'Ở đây rắn co lại trước khi xuất hiện pha lỏng. Ghi co khối riêng với hai mốc của khoảng nóng chảy.','So các cạnh tinh thể với vùng cong màu xanh trong chú giải. Tìm dấu hiệu thật trong ống.'),
 meter('Bắt khung có phần lỏng đầu','Tua bản ghi theo từng khung. Hạt tím có cạnh là phần rắn, vùng xanh có mặt cong là phần lỏng. Số đo giả định tăng đều 0,2 °C mỗi khung.','Khung đầu tiên có cả lỏng và rắn ở nhiệt độ nào?',on,0,30,3,'Khung ảnh',time,'Khung liền trước còn toàn rắn. Tại '+time(on)+' mới thấy phần lỏng đầu tiên. Đây là mốc theo quy ước quan sát của phiếu.','Khi vừa thấy giọt, lùi một khung rồi so hai ảnh cạnh nhau.','Khung này chưa có viền cong của giọt lỏng trong lớp rắn.','Đã đi qua mốc đầu. Lùi đến khi phần lỏng vừa biến mất rồi tiến một khung.',{axis:'time',play:true}),
 meter('Bắt khung không còn hạt rắn','Từ mốc đầu '+time(on)+', tiếp tục theo dõi những hạt tím nhỏ cuối cùng. Đừng dừng chỉ vì phần lớn ống đã trong.','Đâu là khung đầu tiên không còn hạt rắn nào?',end,on,30,on,'Khung ảnh',time,'Khung trước vẫn còn hạt nhỏ. Mốc kết thúc là '+time(end)+'. Khoảng đọc thô là '+time(on)+' đến '+time(end)+'.','So với khung ngay trước, chú ý sát đáy ống.','Vẫn có ít nhất một hạt rắn. Hãy xem khung sau.','Đã qua thời điểm vừa hết rắn. Lùi tới khung cuối còn hạt, sau đó tiến một khung.',{axis:'time',play:true}),
 calc('Tìm độ lệch của cảm biến',rec+' Quy ước độ lệch là số máy trừ số quy chiếu.','Độ lệch có dấu bằng bao nhiêu?',bias/10,1,'°C',fmt(standard+bias)+' − '+fmt(standard)+' = '+sign(bias/10)+' °C. Dùng cùng một độ lệch cho hai đầu trong mô hình này.','Giữ thứ tự máy trừ quy chiếu. Nếu máy đọc thấp, kết quả phải âm.',[[-bias/10,'Đây là số phải cộng để hiệu chính. Câu hỏi yêu cầu độ lệch theo chiều ngược lại.']]),
 calc('Hiệu chính hai đầu','Số chỉ bằng giá trị quy chiếu cộng độ lệch '+sign(bias/10)+' °C. Khoảng thô từ '+time(on)+' đến '+time(end)+'.','Nhiệt độ hết rắn sau hiệu chính là bao nhiêu?',(t(end)-bias)/10,1,'°C','Trừ độ lệch khỏi cả hai mốc. Khoảng hiệu chính từ '+fmt(t(on)-bias)+' đến '+fmt(t(end)-bias)+'. Độ rộng vẫn bằng '+fmt(width)+'.','Giải biểu thức số chỉ = giá trị đúng + độ lệch. Cần mốc hết rắn, tức đầu trên.',[[t(end)/10,'Đây là số chỉ chưa hiệu chính.'],[(t(end)+bias)/10,'Bạn đang cộng lại độ lệch đã có trong số chỉ.'],[(t(on)-bias)/10,'Đó là mốc đầu đã hiệu chính. Chọn mốc hết rắn.']]),
 calc('Đặt cận khi hai mốc có thể lệch khác nhau','Khoảng đã hiệu chính là '+fmt(t(on)-bias)+' đến '+fmt(t(end)-bias)+'. Giả định mới cho phép từng mốc lệch độc lập tối đa 0,2 °C về mỗi phía, chỉ xét hai sai lệch này.','Độ rộng lớn nhất còn phù hợp là bao nhiêu?',(width+4)/10,1,'°C','Lấy đầu trên tăng 0,2 °C, đầu dưới giảm 0,2 °C. Độ rộng lớn nhất bằng '+fmt(width)+' + 0,4 °C = '+fmt(width+4)+'.','Hai sai lệch riêng có thể trái dấu. Muốn khoảng rộng nhất, dịch hai đầu ra xa nhau.',[[width/10,'Đây là độ rộng danh định. Hai mốc được phép dịch theo hai phía khác nhau.'],[(width+2)/10,'Bạn mới nới một đầu. Đầu kia cũng có thể lệch 0,2 °C theo hướng làm khoảng rộng hơn.']]),
 pick('Một khoảng có xác nhận tên chất?','Thư viện có hai chất khác nhau với các khoảng tham chiếu đều giao khoảng hiệu chính vừa đọc. Ngoài hình ảnh mao quản chưa có phép đo khác.','Kết luận nào phù hợp với dữ kiện?',[
 ['Còn ít nhất hai khả năng cần đối chiếu',''],
 ['Mẫu chắc chắn là hỗn hợp của hai chất','Hai khoảng cùng giao khoảng đo không có nghĩa hai chất đều hiện diện.'],
 ['Chất có trung điểm gần hơn chắc chắn đúng','Khoảng chảy và trung điểm chưa phải căn cứ định danh duy nhất.']],0,'Có thể giữ cả hai ứng viên. Để nhận dạng cần thêm bằng chứng về thành phần hoặc cấu trúc, nhất là khi độ bất định đáng kể.','Phép đo có thể loại một số ứng viên. Kiểm lại số ứng viên chưa bị loại sau phép so.')
 ];
 return {name:'Đọc ảnh nóng chảy',note:'Chuỗi ảnh mao quản dựng từ dữ liệu giả định. Màu được quy ước để theo dõi hai pha.',refs:['melt'],guide:18,base,on,end,bias,standard,tasks};
}
function plate(b){
 const origin=[8,12,10][b],front=[58,52,60][b],a=[38,40,30][b],s=[18,24,45][b],spot=[18,40,45][b],sample=b===1?[a]:[a,s],rf=(spot-origin)/(front-origin),fmt=n=>n+' mm';
 const label=b===1?'A':'S';
 const tasks=[
 pick('Nhận đúng OH trên vòng','Hình trái là acid salicylic. Hai nhóm OH đều có oxygen nhưng nối với vòng theo hai cách khác nhau. Chạm số trên hình hoặc chọn ở cột bên.','O nào thuộc nhóm phenol tự do?',[
 ['Điểm 1 · O nối đôi với C','O ở đây thuộc carbonyl. Trong cấu trúc trung hòa đang thấy, O này không mang H.'],
 ['Điểm 2 · O của COOH','O mang H nhưng carbon bên cạnh là carbon carboxyl. O ấy không nối trực tiếp với carbon thơm.'],
 ['Điểm 3 · O nối thẳng với vòng','']],2,'Từ O số 3 đi một liên kết đơn là đến carbon của vòng thơm. O số 2 cần đi qua carbon của nhóm carboxyl.','Theo một cạnh từ từng O đến nguyên tử C mà nó gắn. Carbon đó có nằm trong vòng không?'),
 pick('Lần theo oxygen ấy','Trong đường acetyl hóa đang xét, không có trao đổi đồng vị. Khung vòng và liên kết vòng–O của nhóm phenol được giữ lại.','Ở aspirin bên phải, O nào chính là O vừa chọn?',[
 ['Điểm 1 · O cầu nối vòng với acyl',''],
 ['Điểm 2 · O carbonyl của ester','Đây là oxygen của nhóm carbonyl. Giữa nó và vòng còn cả carbon acyl và O cầu.'],
 ['Điểm 3 · O của nhóm COOH','Nhóm carboxyl vẫn có mặt. Oxygen cần tìm thuộc nhóm ester mới.']],0,'O phenol cũ giữ liên kết với vòng và nối thêm với carbon acetyl trong sản phẩm. Phần COOH ở nhánh trên vẫn còn.','Từ đỉnh bên phải của vòng lần sang phải một liên kết. Tìm nguyên tử vừa nối vòng vừa nối C của C=O.'),
 meter('Mốc đầu nằm ở đâu?','Hồ sơ có bản mỏng theo cùng một hệ, làn S đối chiếu acid salicylic, A đối chiếu aspirin, M là mẫu. Tọa độ y tăng từ mép dưới đi lên.','Kéo thước tới đường xuất phát chung của các làn.',origin,0,65,3,'Thước đo',fmt,'Mốc đầu y₀ = '+fmt(origin)+'. Khoảng di chuyển được đo từ đường có ba dấu nhỏ, không đo từ cạnh tấm.','Nhìn đường ngang nối ba vị trí chấm ban đầu ở phần dưới của bản mỏng.','Thước còn dưới đường xuất phát. Mép tấm không trùng mốc chấm.','Thước đang trên mốc đầu. Tìm đường ngang đi qua ba dấu nhỏ phía dưới.',{axis:'tlc'}),
 meter('Mép dung môi','Đường lượn mảnh sát đầu trên đánh dấu nơi mặt trước dung môi dừng trong hình giả định. Dùng phần đường ở ngay làn M.','Gióng thước vào mốc của mặt trước dung môi.',front,0,65,origin,'Thước đo',fmt,'Mặt trước ở yF = '+fmt(front)+'. Khoảng di chuyển của dung môi là '+front+' − '+origin+' = '+fmt(front-origin)+'.','Tìm đường lượn ở phía trên các vết, ngay trên trục làn M.','Thước chưa tới đường lượn phía trên.','Thước đang vượt khỏi mốc dung môi. Cạnh trên bản mỏng không dùng làm mốc này.',{axis:'tlc'}),
 meter('Đặt thước qua tâm vết','Chỉ xét vết khoanh nét đứt ở làn M. Mỗi vết có bề rộng hữu hạn, phiếu này đo tại tâm.','Tọa độ y của tâm vết đang xét là bao nhiêu?',spot,0,65,front,'Thước đo',fmt,'Tâm ở '+fmt(spot)+', tương ứng quãng đường '+fmt(spot-origin)+' kể từ mốc chấm. Vết này thẳng hàng với làn '+label+'.','Gióng theo trục làn M qua tâm vùng tối trong vòng đứt nét. Tránh đọc mép của vết.','Đường gióng thấp hơn tâm vết được khoanh.','Đường gióng cao hơn tâm vết được khoanh.',{axis:'tlc'}),
 calc('Tính tỷ số Rf','Ba tọa độ vừa đọc từ cùng một mép tấm là '+fmt(origin)+' ở mốc đầu, '+fmt(front)+' ở mặt trước và '+fmt(spot)+' ở tâm vết.','Rf của vết khoanh bằng bao nhiêu?',rf,2,'','Rf = ('+spot+' − '+origin+') / ('+front+' − '+origin+') = '+f(rf,2)+'. Hai độ dài đều dùng mm nên tỷ số không có đơn vị.','Lấy quãng đường vết chia quãng đường dung môi, cả hai cùng trừ mốc xuất phát.',[[spot/front,'Cả hai tọa độ đều tính từ cạnh bản. Trừ mốc xuất phát ở cả tử và mẫu.'],[1/rf,'Bạn đã đảo tử và mẫu. Mặt trước đi xa hơn vết nên tỷ số ở ví dụ này nhỏ hơn một.']]),
 pick('Bằng chứng đến đâu?',b===1?'Làn M có một vết thấy được, ở cùng độ cao với A. Chưa có dữ liệu về các cấu tử không hiện vết.':'Làn M có hai vết ở hai mức quan sát được, mỗi vết thẳng hàng với một làn đối chiếu. Không có đường chuẩn định lượng.','Nhận xét nào giữ đúng giới hạn của bản mỏng này?',[
 [b===1?'M là aspirin tinh khiết tuyệt đối':'M chỉ gồm đúng hai chất S và A','Các chất khác nhau có thể cho vết cùng vị trí. Ngoài ra, có chất không hiện rõ trong hệ quan sát.'],
 [b===1?'Vết M phù hợp vị trí A trong hệ này':'Hai vị trí phù hợp với S và A trong hệ này',''],
 [b===1?'Rf chính là phần khối lượng aspirin':'Vết đậm hơn cho đúng gấp đôi lượng','Rf đo mức di chuyển tương đối. Độ đậm cũng chưa thể đổi thẳng thành lượng khi chưa có hiệu chuẩn.']],1,'Đồng vị trí là căn cứ đối chiếu. Một vết có thể gồm nhiều cấu tử và độ đậm còn phụ thuộc cách ghi nhận. Cần phép đo độc lập cho nhận dạng chắc chắn hoặc định lượng.','Tách ba câu hỏi về vị trí, về tên và về lượng. Bản hiện tại đo trực tiếp điều nào?')
 ];
 return {name:'Aspirin và bản mỏng',note:'Bản mỏng giả định phục vụ đọc kết quả. Dữ liệu không mô tả quy trình phân tích thật.',refs:['acyl','tlc'],guide:3,origin,front,a,s,spot,sample,tasks};
}
function stereochem(b){
 const conf=KhungDBA.models[b].stereo,order=conf.split('').join(','),swap=conf.split('').reverse().join(',');
 const wing=(side,index)=>{
  const name=side===0?'I':'II',other=side===0?'II':'I',letter=conf[side];
  return pick('Đọc cấu hình cánh '+name,'Khung nhỏ là phép chiếu riêng của cánh '+name+' theo mặt phẳng nối đôi. So vị trí nhánh phenyl và nhánh hướng về carbonyl với đường qua hai C của C=C.','Cấu hình của liên kết đôi được tô màu là gì?',[
    ['E · hai nhánh ưu tiên đối phía','Trong khung phóng to, hai nhánh ưu tiên nằm cùng phía đường C=C nên cần dùng Z.'],
    ['Z · hai nhánh ưu tiên cùng phía','Trong khung phóng to, hai nhánh ưu tiên nằm đối phía đường C=C nên cần dùng E.'],
    ['Chưa thể gán vì có hai H','Mỗi H nằm trên một carbon khác nhau của nối đôi. Tại mỗi đầu, H và nhánh chứa C vẫn là hai nhóm khác nhau.']
  ],letter==='E'?0:1,'Cánh '+name+' là '+letter+'. Ở mỗi đầu, C được ưu tiên hơn H. Hai nhánh chứa C nằm '+(letter==='E'?'đối phía':'cùng phía')+' đường C=C trong khung phóng to. Xét cánh '+other+' riêng.','Tìm H nhỏ ở mỗi đầu, rồi nhìn hai nhánh còn lại. So hai nhánh đó với đường đi qua nối đôi, không so đỉnh của hai vòng.');
 };
 const tasks=[
 pick('Tìm carbonyl ở giữa','Đây là mô hình dibenzalacetone gồm hai cánh đánh số I và II. Kéo trên hình để xoay cả phân tử. Ký hiệu O màu đỏ đánh dấu nguyên tử oxygen duy nhất.','C nào nối trực tiếp với O bằng liên kết đôi?',[
 ['Điểm 1 · C ở vòng thơm I','C thuộc vòng nối với các C của vòng, không có O gắn trực tiếp.'],
 ['Điểm 2 · C giữa hai cánh',''],
 ['Điểm 3 · C cạnh vòng II','Từ đây phải đi qua C của nối đôi rồi mới đến carbonyl.']],1,'Carbonyl C nối đôi với O và nối đơn tới một Cα của mỗi cánh. Hai vòng thơm nằm xa hơn về hai phía.','Tìm quả cầu đỏ, nhìn dọc cặp thanh song song đến quả cầu carbon ngay bên cạnh.'),
 wing(0,1),wing(1,2),
 pick('Đổi cách gọi hai cánh','Theo nhãn hiện tại, kết quả I,II là '+order+'. Giả sử người vẽ đổi số hai cánh của cùng một phân tử không đánh dấu đồng vị, không thay đổi liên kết.','Sau đổi số, nên ghi thế nào?',[
 [swap+' · cùng một phân tử',''],
 [swap+' · thêm một đồng phân mới','Đổi số hai cánh không thay liên kết và không tạo chất mới.'],
 ['Không còn xác định E hoặc Z','Đổi tên cánh không làm hai nhóm thế trên cùng carbon của nối đôi trở nên giống nhau.']],0,'Nếu hoán đổi I và II, thứ tự nhãn trở thành '+swap+'. Hai cách ghi E,Z và Z,E ứng với cùng một đồng phân của khung đối xứng này.','Giữ từng đầu nối đôi cùng các nhóm thế của nó, chỉ đổi thứ tự đọc hai cánh.'),
 meter('Xoay quanh liên kết đơn','Đổi sang sơ đồ cục bộ minh họa hai orbital p kề nhau qua một liên kết đơn. Kéo thùy tím đậm trong hình tròn để đổi góc giữa hai orbital. Màu tím và xanh biểu diễn hai pha, không phải điện tích.','Chọn góc nhỏ nhất mà hai trục p vuông góc, xét từ 0° đến 180°.',90,0,180,20,'Góc xoắn',n=>n+'°','Ở 90°, hai trục p vuông góc, sự xen phủ bên lý tưởng mất đi tại liên kết này. Góc này không phải số đo cấu dạng thật của mẫu.','So hướng hai trục nét đứt ở hình nhìn dọc liên kết. Một góc vuông bằng một nửa góc bẹt.','Góc giữa hai trục chưa tới góc vuông.','Bạn đã đi qua 90°. Ở 180° hai trục lại cùng phương.',{axis:'twist',increment:5}),
 pick('Xoay góc nhìn có đổi cấu hình?','Trở về cấu dạng ban đầu. Thử xoay góc nhìn để hai vòng chồng lên nhau trên màn hình rồi trở lại. Các khoảng cách giữa nguyên tử vẫn được giữ nguyên.','Khi xoay cả phân tử như vậy, điều gì đổi?',[
 ['Cấu hình E/Z của cánh gần người xem','Đổi góc nhìn không làm thay đổi quan hệ hai nhóm thế tại liên kết đôi.'],
 ['Mức xen phủ p của hai cánh trong phân tử','Xoay cứng cả phân tử giữ nguyên góc giữa mọi cặp orbital. Khác với xoay nội tại ở bước vừa rồi.'],
 ['Vị trí trên ảnh và phần bị che','']],2,'Phép chiếu lên màn hình thay đổi. Các nhãn '+order+' và định hướng tương đối của orbital vẫn được giữ nguyên vì toàn phân tử cùng quay.','Phân biệt thay đổi góc nhìn với xoay nội tại của một phần phân tử.'),
 pick('Từ mô hình sang mẫu','Một lọ được ghi là dibenzalacetone. Ảnh kèm theo có màu vàng nhưng không có phép đo phân biệt đồng phân. Hình 3D vừa xem là mô hình tính toán của một cấu trúc có thể có.','Có thể báo thành phần E,E của lọ từ hai dữ kiện này không?',[
 ['Bằng 100% nếu mô hình có E,E','Tệp cấu trúc minh họa không phải phép đo thành phần của lọ.'],
 ['Chưa thể định lượng riêng E,E',''],
 ['Bằng một phần ba vì có ba đồng phân','Số cấu hình phân biệt không xác định tỷ lệ của chúng trong một mẫu.']],1,'Một mô hình giúp đọc cấu hình giả định. Muốn biết tỷ lệ E,E trong lọ cần dữ liệu phân biệt đồng phân và căn cứ định lượng thích hợp.','Bằng chứng nào trong tay là phép đo phân biệt E,E, E,Z và Z,Z của chính mẫu?')
 ];
 return {name:'Xoay mô hình E/Z',note:'Một cấu dạng minh họa cho từng đồng phân C₁₇H₁₄O. Tọa độ từ RDKit '+KhungDBA.version+' với ETKDGv3 và MMFF94s. Sơ đồ orbital là mô hình riêng.',refs:['ez','conj','orbital','rdkit'],guide:7,tasks,conf};
}
function twoPhase(b){
 const vx=[30,60,20][b],vy=100-vx,dx=[.90,1.05,.90][b],dy=[1,.90,1.05][b],wx=[.60,.40,.50][b],wy=[.10,.25,.125][b];
 const xTop=dx<dy,lower=xTop?vy:vx,upper=100-lower,mx=vx*dx,my=vy*dy,ex=mx*wx,ey=my*wy,total=ex+ey,share=100*ex/total;
 const bottom=xTop?'Y':'X',top=xTop?'X':'Y',rich=ex>ey?'X':'Y';
 const mass=m=>f(m,2)+' g',pct=n=>f(100*n,Number.isInteger(100*n)?0:1)+'%',v=n=>n+' mL';
 const tasks=[
 pick('Nhận dạng hai lớp','Ảnh lưu một ống thẳng có hai pha ổn định, không còn bọt hoặc nhũ. Hồ sơ ghi X có khối lượng riêng '+f(dx,2)+' g/mL, Y có '+f(dy,2)+' g/mL. Cả hai pha đều chứa ester.','Từ dưới lên trên, hai pha có thứ tự nào?',[
  ['X dưới, Y trên','Trong bộ này X có khối lượng riêng thấp hơn Y nên X nằm ở trên.'],
  ['Y dưới, X trên','Trong bộ này Y có khối lượng riêng thấp hơn X nên Y nằm ở trên.'],
  ['Chưa thể phân biệt nếu chưa biết phần trăm ester','Khi hai khối lượng riêng đã biết và hai lớp lỏng ở trạng thái ổn định, có thể xác định vị trí theo trọng lực.']
 ],xTop?1:0,'Pha '+bottom+' có khối lượng riêng lớn hơn nên ở dưới. Tỷ lệ ester không trực tiếp quyết định vị trí.','So hai số g/mL cùng điều kiện. Lớp nào có khối lượng riêng lớn hơn?'),
 meter('Đặt đường chia trên ảnh','Đây là ảnh số hóa của ống chia độ thẳng. Một trăm mL nằm từ vạch 0 đến mặt trên. Giữa hai vùng màu có một đường phân cách, coi mặt phân cách phẳng.','Kéo thước đến mặt phân cách để xác định thể tích lớp dưới.',lower,0,100,50,'Mốc phân lớp',v,'Lớp dưới chiếm '+v(lower)+'. Phần trên chiếm '+v(upper)+' vì hai thể tích cộng thành 100 mL.','Đọc theo vạch tăng từ dưới lên. Cần đường giữa hai lớp, không phải đường giữa không khí và chất lỏng.','Đường gióng đang cắt phần trong của lớp dưới. Nâng nó lên tới mặt phân cách.','Đường gióng cao hơn mặt phân cách. Hạ nó xuống.',{axis:'phase'}),
 pick('Ghép hai phần với phiếu','Hai ô trống là nơi ghi dữ liệu của phần trên và phần dưới trên ảnh. Chọn ô sẽ nhận hồ sơ X. Mã phải theo lớp, không theo màu quen thuộc.','Phiếu X thuộc ô nào?',[
  ['Ô 1 · phần trên','Hồ sơ X trong bộ này có khối lượng riêng cao hơn nên cần ghép vào phần dưới.'],
  ['Ô 2 · phần dưới','Hồ sơ X trong bộ này có khối lượng riêng thấp hơn nên cần ghép vào phần trên.']
 ],xTop?0:1,'X là phần '+(xTop?'trên':'dưới')+' có thể tích '+v(vx)+'. Y ở '+(xTop?'dưới':'trên')+' chiếm '+v(vy)+'. Mỗi hồ sơ gắn với một phần duy nhất.','Dùng lại hai khối lượng riêng và mốc vừa phân chia. Không áp quy tắc màu đậm đồng nghĩa chứa nhiều ester.'),
 calc('Từ mL ra g của cả pha','X chiếm '+v(vx)+' và có khối lượng riêng '+f(dx,2)+' g/mL. Phiếu ghi ester chiếm '+pct(wx)+' khối lượng trong X.','Khối lượng của toàn pha X là bao nhiêu?',mx,2,'g',vx+' mL × '+f(dx,2)+' g/mL = '+mass(mx)+'. Tỷ lệ ester chỉ dùng ở bước tách khối lượng chất đích.','Tìm phép toán làm đơn vị mL triệt tiêu. Đây vẫn là khối lượng cả pha.',[[ex,'Đây là khối lượng phần ester trong X. Bạn đã nhân thêm tỷ phần quá sớm.'],[vx/dx,'Chia thể tích cho khối lượng riêng không cho đơn vị gam.'],[vx,'Số mL và số gam chỉ bằng nhau về trị số khi khối lượng riêng là 1 g/mL.']]),
 calc('Định lượng ester ở pha Y','Phiếu Y ghi '+v(vy)+', khối lượng riêng '+f(dy,2)+' g/mL và ester chiếm '+pct(wy)+' khối lượng pha.','Bao nhiêu gam ester nằm trong Y?',ey,2,'g',vy+' mL × '+f(dy,2)+' g/mL × '+f(wy,wy===.125?3:2)+' = '+mass(ey)+'. So với X có '+mass(ex)+' ester.','Tính gam của toàn pha Y trước, sau đó dùng tỷ phần khối lượng của riêng pha đó.',[[my,'Đây là khối lượng cả pha Y. Cần nhân phần khối lượng ester trong Y.'],[ex,'Đây là lượng ester ở X, hãy dùng dòng số liệu của Y.'],[ey*100,'Tỷ lệ phần trăm cần chia 100 để ra tỷ phần.']]),
 pick('So lượng với tỷ phần','Pha X có '+mass(mx)+' với '+pct(wx)+' ester. Pha Y có '+mass(my)+' với '+pct(wy)+' ester.','Pha có tỷ phần ester cao hơn và pha chứa nhiều gam ester hơn lần lượt là?',[
 ['X rồi X','X có tỷ phần lớn hơn nhưng trong bộ này khối lượng Y đủ lớn để mang nhiều ester hơn.'],
 ['X rồi Y','Trong bộ này, tích khối lượng pha với tỷ phần của X vẫn lớn hơn của Y.'],
 ['Y rồi X','Tỷ phần trong Y nhỏ hơn tỷ phần trong X. Đừng dùng thể tích thay cho tỷ phần.']
 ],ex>ey?0:1,'X có tỷ phần cao hơn. Lượng ester là '+mass(ex)+' ở X và '+mass(ey)+' ở Y nên pha chứa nhiều hơn là '+rich+'.','So riêng hai phần trăm. Sau đó so hai tích khối lượng toàn pha nhân tỷ phần ester.'),
 calc('Đặt lại mẫu số khi xét thu hồi','Mô hình không có thất thoát vào dòng khác. Lượng ester trong X bằng '+mass(ex)+', trong Y bằng '+mass(ey)+'. Giả sử chỉ tính phần ở X là lượng thu.','Tỷ lệ thu hồi trên tổng ester đã có trước tách là bao nhiêu?',share,1,'%',f(ex,2)+' / ('+f(ex,2)+' + '+f(ey,2)+') × 100 = '+f(share,1)+'%. Phần trăm ester trong X dùng mẫu số khác.','Muốn tính thu hồi, mẫu số là lượng ester có sẵn trước tách. Kiểm kê lại hai phần để tìm mẫu số này.',[[100*wx,'Đó là độ giàu ester tính trên cả pha X. Đề đang hỏi thu hồi so với tổng ester.'],[100-share,'Đó là tỷ lệ đi theo Y. X mới được tính là phần thu.'],[100*ex/(mx+my),'Mẫu số này tính cả các chất khác trong hai pha. Chỉ dùng tổng lượng ester ở mẫu số.']])
 ];
 return {name:'Hai pha và thu hồi',note:'Sơ đồ phân vùng ảnh và kiểm kê khối lượng. Hai pha X, Y là hệ giả định, không phải dữ liệu cân bằng của một cặp dung môi cụ thể.',refs:['layers','phase'],guide:10,vx,vy,dx,dy,wx,wy,mx,my,ex,ey,top,bottom,lower,tasks};
}
const wave=(peak,tick)=>Math.abs(tick-peak.x)>=peak.w?0:peak.h*(1+Math.cos(Math.PI*(tick-peak.x)/peak.w))/2;
const background=(d,tick)=>d.zero+d.slope*tick/10;
const ySignal=(d,tick)=>background(d,tick)+d.peaks.reduce((sum,p)=>sum+wave(p,tick),0);
function integrate(d,a,b){
 let gross=0,base=0;
 for(let j=a;j<b;j++){
  gross+=(ySignal(d,j)+ySignal(d,j+1))/20;
  base+=(background(d,j)+background(d,j+1))/20;
 }
 return {gross,base,net:gross-base};
}
function chrom(b){
 const peaks=[
  [{x:20,w:8,h:15},{x:48,w:10,h:24},{x:80,w:6,h:20}],
  [{x:22,w:8,h:30},{x:54,w:10,h:16},{x:82,w:6,h:25}],
  [{x:20,w:8,h:25},{x:47,w:7,h:20},{x:76,w:10,h:18}]
 ][b];
 const target=[1,0,2][b],peak=peaks[target],left=peak.x-peak.w,right=peak.x+peak.w,k=[4,3,2][b],total=[15,25,30][b],zero=[4,5,7][b],slope=[.5,-.25,.25][b],label=['I','II','III'][target];
 const d={target,peak,left,right,k,total,zero,slope,peaks};
 const {gross,base,net}=integrate(d,left,right),matched=f(peak.x/10,1),mass=net/k,pct=mass/total*100,fmt=n=>f(n/10,1)+' phút';
 const tasks=[
 pick('Chọn đúng cửa sổ tín hiệu','Đồ thị là tín hiệu detector theo thời gian. Chất chuẩn α-terpineol có thời gian lưu '+matched+' phút trong cùng hệ. Chỉ xét ba pic đã tách như hình.','Chạm pic có đỉnh trùng thời gian lưu chuẩn.',peaks.map(({x},i)=>['Pic '+['I','II','III'][i]+' · '+fmt(x),'Đỉnh này ở '+fmt(x)+'. So lại với mốc chuẩn '+matched+' phút thay vì chọn theo chiều cao.']),target,'Pic '+label+' có đỉnh tại '+matched+' phút. Tạm gán theo mô hình có các pic tách biệt. Trùng thời gian lưu riêng lẻ chưa khẳng định danh tính trong mẫu phức tạp.','Tìm vị trí trên trục ngang trước rồi dò thẳng lên đỉnh.'),
 pick('Phần nào là nền?','Đường đứt nét là nền đã biết trong hồ sơ giả định. Nó thay đổi đều theo thời gian. Detector vẫn có số chỉ ở những đoạn không có pic.','Khi đo tín hiệu của riêng pic, nên tính phần nào?',[
 ['Từ trục thời gian đến toàn đường tín hiệu','Cách này cộng cả phần nền bên dưới pic.'],
 ['Từ đường nền tới đường tín hiệu trong khoảng pic',''],
 ['Chỉ chiều cao đỉnh so với trục ngang','Chiều cao không tính độ rộng và còn chứa phần nền tại mốc đỉnh.']
 ],1,'Phần nằm trên nền mới thuộc tín hiệu thuần của pic trong mô hình cộng. Đề sử dụng chuẩn theo diện tích, không dùng chuẩn theo chiều cao.','Hãy xét một đoạn đường tín hiệu nằm ngay trên đường nền. Phần đóng góp của cấu tử ở đó phải bằng 0.'),
 meter('Chọn cận trái','Mỗi vạch mảnh trong cửa sổ phóng to cách 0,1 phút. Dữ liệu lý tưởng hóa cho biết hai chân pic bằng dấu vòng nhỏ nơi tín hiệu vừa tách khỏi nền và vừa trở lại nền.','Kéo con trỏ qua chân trái pic '+label+'.',left,peak.x-14,peak.x+14,peak.x,'Cận trái',fmt,'Chân trái thuộc mốc '+fmt(left)+'. Tính từ đây đến đỉnh mới bao quát một phần diện tích.','Đưa con trỏ từ đỉnh về phía thời gian sớm hơn cho tới vòng nhỏ trên đường nền.','Cận này lấy thừa một đoạn nền phía trước pic. Tìm đúng vòng nhỏ.','Cận đang bỏ mất phần đầu pic. Đi về phía thời gian sớm hơn.',{axis:'peak'}),
 meter('Khép cửa sổ tích phân','Cận trái đã khóa ở '+fmt(left)+'. Theo dõi phần gạch chéo phủ dưới đường tín hiệu khi trượt cận phải.','Chọn chân phải vừa đủ bao trọn pic '+label+'.',right,left,peak.x+14,peak.x,'Cận phải',fmt,'Cửa sổ từ '+fmt(left)+' đến '+fmt(right)+' chứa trọn tín hiệu thuần của pic '+label+'.','Vùng gạch chéo cần phủ đến đúng vòng nhỏ thứ hai ở bên phải đỉnh.','Vẫn còn phần đuôi ở ngoài vùng tính. Tăng cận phải.','Cận đã gồm thêm đoạn nền phía sau. Dừng tại chân pic thứ hai.',{axis:'peak'}),
 calc('Trừ đúng diện tích nền','Trong cửa sổ vừa chọn, máy báo tổng diện tích tới trục là '+f(gross,2)+' đơn vị. Phần nền có diện tích '+f(base,2)+' theo cùng thang.','Diện tích thuần của pic '+label+' là bao nhiêu?',net,2,'đv',f(gross,2)+' − '+f(base,2)+' = '+f(net,2)+' đơn vị diện tích. Vùng tô trên hình là phần chênh lệch này.','Hai diện tích được tính trong cùng một cửa sổ. Phần nằm dưới nền đã nằm trong số tổng.',[[gross,'Đây là diện tích tổng trước khi trừ nền.'],[base,'Đây là phần cần loại đi.'],[gross+base,'Cộng như vậy đếm phần nền hai lần.']]),
 calc('Dùng hệ số đáp ứng','Đường chuẩn qua gốc cho '+k+' đơn vị diện tích thuần trên mỗi mg α-terpineol. Pic đang xét có '+f(net,2)+' đơn vị thuần và được quy cho một chất theo giả thiết.','Có bao nhiêu mg α-terpineol trong phần mẫu đại diện?',mass,2,'mg',f(net,2)+' / '+k+' = '+f(mass,2)+' mg. Chia cho hệ số để đơn vị diện tích triệt tiêu.','Nhân thử số mg với hệ số để xem có trở lại diện tích thuần hay không.',[[net*k,'Nhân hệ số phù hợp khi đã có số mg và muốn dự báo diện tích.'],[gross/k,'Bạn đã dùng tín hiệu còn chứa nền.'],[net,'Đây là trị số diện tích, chưa đổi sang mg.']]),
 calc('Theo dõi cả phần không có pic','Phần mẫu có khối lượng '+total+' mg, trong đó có thể có chất không tạo pic. Lượng α-terpineol vừa tính là '+f(mass,2)+' mg.','Tỷ lệ khối lượng α-terpineol trên toàn phần mẫu là bao nhiêu?',pct,1,'%',f(mass,2)+' / '+total+' × 100 = '+f(pct,1)+'%. Mẫu số lấy từ hồ sơ khối lượng, không phải tổng diện tích các pic.','Đặt mg của α ở tử và mg của toàn mẫu ở mẫu. Chỉ đổi tỷ số thành phần trăm sau cùng.',[[mass/total,'Đây là tỷ phần. Nhân 100 để biểu diễn bằng phần trăm.'],[100-pct,'Đây là tỷ lệ của tất cả phần ngoài α.']]),
 pick('Nếu có cấu tử đi cùng','Một hồ sơ bổ sung cho biết một chất khác cũng góp tín hiệu dương vào đúng pic vừa tích phân. Chưa biết mức đóng góp riêng. Hệ vẫn tuyến tính và cộng tín hiệu.','Nếu vẫn quy cả diện tích thuần cho α, sai lệch sẽ theo hướng nào?',[
 ['Đánh giá thấp vì hai chất cùng đến','Cấu tử kia làm tăng diện tích. Với hệ số dương, chia phần cộng thêm cho k làm số mg tính ra cao hơn.'],
 ['Không lệch vì đã trừ nền','Trừ đường nền không loại được tín hiệu thật của cấu tử đi cùng.'],
 ['Đánh giá cao lượng α','']
 ],2,'Gọi S là diện tích dương do chất kia đóng góp. Lấy diện tích thuần chia k sẽ cho (k × mα + S) / k = mα + S/k, lớn hơn mα. Bài toán chưa cho đủ dữ kiện để tách hai phần.','Viết tổng gồm phần do α và phần dương còn lại, rồi chia cả tổng cho k.')
 ];
 return {name:'Diện tích pic sắc ký',note:'Dữ liệu sắc ký dựng bằng hàm trơn, nền tuyến tính và bước 0,1 phút. Diện tích được tích phân hình thang trên đúng các mốc hiển thị.',refs:['detector','gc'],guide:13,...d,tasks};
}
const make=(ch,b)=>({ch,b,code:bc[b],...[buret,capillary,plate,stereochem,twoPhase,chrom][ch-1](b)});
return {make,f,sign,lit,wave,background,ySignal,integrate};
})();

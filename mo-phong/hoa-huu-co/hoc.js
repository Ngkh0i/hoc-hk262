/* Mỗi bộ số liệu có sổ độc lập. Tính từ giá trị gốc rồi mới làm tròn. */
const Hoahoc = (()=>{
'use strict';
const f=(v,d=2)=>Number(v).toFixed(d).replace('.',',');
const pct=(n,d)=>100*n/d, ur=(r=.001)=>r/Math.sqrt(6);
const sets=['A','B','C'];
const groups=['Chuẩn bị','Khảo sát','Ghi số liệu','Xử lý','Tự kiểm'];
const chapters=[
 {name:'An toàn và phép đo',short:'An toàn, phép đo',aim:'Kiểm tra hồ sơ, chọn đúng dụng cụ và nhận dạng một mẫu mã hóa từ số cân và thể tích.',topics:['Nhận diện nguy cơ','Tra SDS','Độc tính','Dụng cụ','Sổ tay','Đổi đơn vị'],
 scheme:'m = m(cả) − m(bì)   ·   ρ = m/V   ·   n = mw/M',equipment:'Dụng cụ TC và TD, ống đong, cân điện tử, cốc có mã mẫu.',flow:['Mẫu mã hóa','Đọc thể tích','Cân hai lần','Đối chiếu ρ','Hồ sơ mẫu'],pages:'Sổ tay 2020, tr. 3–10, hình 1.1–1.9. Unit 1, tr. 9–13, 43, 113–117.',refs:['ramp','sds','ld','tc','eye','u','uc'],haz:'Dừng nếu nhãn không đọc được hoặc dụng cụ hỏng. Báo cán bộ phụ trách. Không nhận dạng hóa chất bằng cách ngửi hay nếm.',prep:'Ghi cách đối chiếu nhãn với SDS, vị trí thiết bị ứng phó theo sơ đồ phòng và giới hạn của dụng cụ đo.',after:'Ngoài độ phân giải, yếu tố nào có thể làm lệch kết quả? Bổ sung phép đo nào để kiểm tra danh tính?'},
 {name:'Tách và tinh chế',short:'Tách, tinh chế',aim:'Theo một cấu tử qua các công đoạn, tìm đúng phần cần giữ và xác định vì sao lượng thu được giảm.',topics:['Hồi lưu và cất','Tính bay hơi','Lôi cuốn hơi nước','Trích ly','Rửa, làm khan','Ion hóa','Kết tinh','Lọc','Khoảng nóng chảy','Thu hồi'],
 scheme:'D = C(hữu cơ)/C(nước)   ·   Thu hồi = lượng chất đích ra/lượng chất đích vào',equipment:'Bình, sinh hàn và bình hứng, phễu chiết, hai hệ lọc, ống mao quản, cân.',flow:['Mẫu thô','Đọc độ tan','Dịch trong','Lọc tinh thể','Mẫu khô'],pages:'Sổ tay 2020, tr. 9–29, hình 1.6–1.19, tr. 53–59, Unit 9 và 10. Hồ sơ cất, chiết và tinh chế có số liệu riêng.',refs:['tech','steam','part','u','uc'],haz:'Chỉ đọc sơ đồ và hồ sơ đã ghi. Cất, chiết, gia nhiệt và các hệ có chênh lệch áp suất phải có cán bộ hướng dẫn và kiểm tra trực tiếp.',prep:'Vẽ riêng các đường đi của hơi ngưng tụ, hai pha lỏng và chất rắn sau lọc. Ghi điều kiện để từng mô hình đúng.',after:'Lượng chưa thu có còn trong dung dịch hay nằm ngoài kiểm kê? Vì sao khoảng nóng chảy hẹp vẫn cần thêm bằng chứng?'},
 {name:'Aspirin',short:'Aspirin',aim:'Theo dấu oxygen của phenol, đọc mẫu đối chứng và phân biệt khối lượng mẫu với khối lượng aspirin.',topics:['Nhóm chức','Thế acyl','Tỷ lượng','Phép thử phenol','Tinh chế, thủy phân'],
 scheme:'C₇H₆O₃ + C₄H₆O₃ → C₉H₈O₄ + C₂H₄O₂',equipment:'Bình phản ứng và bể điều nhiệt trên sơ đồ, phễu lọc, cân, ống so màu, mao quản.',flow:['Salicylic','Thế acyl','Mẫu thô','Tách tinh thể','Aspirin'],pages:'Sổ tay 2020, Unit 7, tr. 46–48, hình phản ứng và hệ thiết bị. Phép thử màu và phiếu định lượng là bài tập bổ sung.',refs:['acyl','fe','tech','u','uc'],haz:'Không sử dụng sản phẩm thí nghiệm làm thuốc. Dữ liệu màu chỉ dùng để đọc kết quả của bộ mẫu đã chuẩn bị.',prep:'Khoanh hai nhóm có O–H trong phân tử đầu. Nêu vì sao cần mẫu trắng và đối chứng dương.',after:'So sánh hiệu suất biểu kiến với hiệu suất đã hiệu chỉnh. Tại sao có màu tím chưa xác định được nguyên nhân duy nhất?'},
 {name:'Dibenzalacetone',short:'Dibenzalacetone',aim:'Ghép đúng cặp carbon của phản ứng aldol, kiểm kê sản phẩm mono và tính hiệu suất riêng cho dạng bis.',topics:['Chất cho và nhận','Cộng và loại','Mono và bis','Giới hạn','Liên hợp, E/Z'],
 scheme:'C₃H₆O + 2 C₇H₆O → C₁₇H₁₄O + 2 H₂O',equipment:'Bình có khuấy trên sơ đồ, phễu lọc, cân, bàn soi cấu trúc và phiếu định lượng.',flow:['Hai carbonyl','Tạo C–C','Dạng mono','Ngưng tụ tiếp','Dạng bis'],pages:'Sổ tay 2020, Unit 3, tr. 33–36, hình 1–3. Số đo mono và tỷ phần bis là số liệu giả định riêng.',refs:['aldol','dba','ez','u','uc'],haz:'Màu của chất rắn không chứng minh chất đó an toàn, đúng đồng phân hoặc tinh khiết. Chỉ đọc các mẫu và sơ đồ ảo.',prep:'Đánh dấu carbon α, nhóm nhận và liên kết mới. Dành một dòng riêng cho sản phẩm mono.',after:'Giải thích chênh lệch giữa trần lý thuyết ban đầu và trần còn lại khi đã có mono. Màu vàng cho biết được gì?'},
 {name:'Ethyl acetate',short:'Ethyl acetate',aim:'Lần theo nguyên tử O, đọc bảng cân bằng và tách ba đại lượng chuyển hóa, thu hồi và hiệu suất.',topics:['Nguồn nguyên tử','Fischer','Cân bằng','Phân đoạn, hai pha','Ba tỷ lệ'],
 scheme:'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O',equipment:'Bình, sinh hàn, bình hứng, phễu chiết, cân và bảng phân tích các dòng.',flow:['Acid và alcohol','Cân bằng','Hỗn hợp','Phân lập','Ester thu'],pages:'Sổ tay 2020, Unit 5, tr. 40–42, bảng 1 và hình 1. Giá trị K, số đo hai pha và cân bằng khối lượng đều do mô hình đặt ra.',refs:['fischer','tech','part','u','uc'],haz:'Không dùng mùi để nhận dạng chất. Việc sử dụng dung môi dễ cháy, gia nhiệt và tách pha thật cần cán bộ hướng dẫn trực tiếp.',prep:'Tô màu O của alcohol, kẻ bảng đầu – biến thiên – cân bằng và ghi giới hạn của x.',after:'Tách phần ester chưa hình thành khỏi phần đã hình thành nhưng chưa thu được. Nêu vì sao nhiệt độ ổn định chưa đủ để xác định thành phần.'},
 {name:'Terpineol',short:'Terpineol',aim:'Phân biệt hai nguồn nước, đọc nhánh tạo đồng phân và tính lượng α-terpineol từ sắc ký đồ có hiệu chuẩn.',topics:['Khung carbon','Nước kết tinh','Phản ứng loại','Đồng phân, tín hiệu','Hiệu suất đích'],
 scheme:'C₁₀H₂₀O₂·H₂O → C₁₀H₁₈O + 2 H₂O   (nhánh tạo một alcohol)',equipment:'Mô hình khung vòng, phễu chiết, cân và sắc ký đồ của phép sắc ký khí (GC) có chất chuẩn tham chiếu.',flow:['Terpin hydrat','Loại nước','Nhiều cấu tử','Định lượng','Phần α'],pages:'Sổ tay 2020, Unit 6, tr. 43–45, hình 1–2. Sắc ký đồ GC, thời gian lưu và hệ số đáp ứng là ví dụ định lượng tự dựng.',refs:['hydrate','terpin','e1','gc','u','uc'],haz:'Đọc hồ sơ thiết bị sẵn có. Không nhận dạng sản phẩm bằng mùi và không tự thao tác với hệ phản ứng hay máy phân tích.',prep:'Đếm số nguyên tử trước và sau dấu chấm trong công thức hydrat. Vẽ một cặp đồng phân có vị trí nối đôi khác nhau.',after:'Phân biệt tỷ lệ diện tích pic, tỷ phần khối lượng trong mẫu thu và hiệu suất theo chất đầu. Cần kiểm tra giả thiết nào khi thiếu pic?'}
];
const refs={
 plan:['ĐH Bách khoa TP.HCM · CH2111, đề cương 8.1','https://www.hcmutvn.com/study/handbook/subject/CH2111'],
 ramp:['ACS · Nhận diện, đánh giá và kiểm soát rủi ro theo RAMP','https://institute.acs.org/acs-center/lab-safety/safety-basics-and-ramp/what-is-ramp.html'],
 sds:['OSHA · Phiếu an toàn hóa chất, cấu trúc 16 mục','https://www.osha.gov/sites/default/files/publications/OSHA3493QUICKCARDSAFETYDATASHEET.pdf'],
 ld:['CCOHS · Ý nghĩa và giới hạn của LD₅₀, LC₅₀','https://www.ccohs.ca/oshanswers/chemicals/ld50.pdf'],
 tc:['University of Arkansas at Little Rock · Dụng cụ TC và TD','https://chem.libretexts.org/Courses/University_of_Arkansas_Little_Rock/Chem_1402%3A_General_Chemistry_1_Lab/01%3A_General_Chemistry_1_Lab_%282021_Spring%29/1.13%3A_Appendix_1_-_Precision_of_Measuring_Devices'],
 eye:['NIST · GMP 3, đọc mặt khum và kiểm tra thị sai','https://www.nist.gov/system/files/documents/2019/05/14/gmp-3-reading-meniscus-20190507.pdf'],
 u:['NIST · TN 1297, mục 4, độ không đảm bảo chuẩn loại B','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-4-type-b-evaluation-standard-uncertainty'],
 uc:['NIST · TN 1297, phụ lục A, lan truyền độ không đảm bảo','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty'],
 tech:['Lisa Nichols · Organic Chemistry Lab Techniques, chương 1, 3–5','https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29'],
 steam:['Lisa Nichols · Mô hình cất lôi cuốn hơi nước','https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/05%3A_Distillation/5.05%3A_Steam_Distillation'],
 part:['David Harvey · Phân bố lỏng – lỏng, trích ly và ion hóa','https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_by_David_Harvey/Analytical_Chemistry_2.1_%28Harvey%29/07%3A_Obtaining_and_Preparing_Samples_for_Analysis/7.07%3A_Liquid-Liquid_Extractions'],
 acyl:['John McMurry · Thế acyl ở anhydride','https://openstax.org/books/organic-chemistry/pages/21-5-chemistry-of-acid-anhydrides'],
 fe:['Bellevue College · Phép thử salicylic acid và màu phức Fe(III)','https://www.bellevuecollege.edu/wp-content/uploads/sites/140/2014/06/aspirin-purity.pdf#page=5'],
 aldol:['John McMurry · Cộng aldol','https://openstax.org/books/organic-chemistry/pages/23-1-carbonyl-condensations-the-aldol-reaction'],
 dba:['Minnesota State University Moorhead · Ngưng tụ tạo dibenzalacetone','https://web.mnstate.edu/jasperse/chem365/Aldol%20Reaction.pdf'],
 ez:['John McMurry · Cách đọc cấu hình E/Z','https://openstax.org/books/organic-chemistry/pages/7-5-alkene-stereochemistry-and-the-e-z-designation'],
 fischer:['John McMurry · Ester hóa Fischer và dấu đồng vị oxygen','https://openstax.org/books/organic-chemistry/pages/21-3-reactions-of-carboxylic-acids'],
 hydrate:['USP · Terpin hydrat và cách tính trên cơ sở khan','https://doi.usp.org/USPNF/USPNF_M80920_02_01.html'],
 terpin:['NIST Chemistry WebBook · Cấu trúc α-terpineol','https://webbook.nist.gov/cgi/cbook.cgi?ID=C98555&Mask=107F&Units=CAL'],
 e1:['John McMurry · Cơ chế loại E1','https://openstax.org/books/organic-chemistry/pages/11-10-the-e1-and-e1cb-reactions'],
 gc:['Duke University · Định tính và hiệu chuẩn sắc ký khí','https://chem.libretexts.org/Courses/Duke_University/CHEM_401L%3A_Analytical_Chemistry_Lab/06%3A_Instrument_Facilities_for_CHEM401L/04%3A_Gas_Chromatogram_Mass_Spectrometer_%28GCMS%29/4.02%3A_Quantitative_and_Qualitative_GC_and_GC-MS']
};
function make(ch,b){
const A=(...xs)=>xs[b], C=chapters[ch-1], steps=[];
const V=(type,cap,values={},table)=>({type,cap,...values,table});
const add=(sub,title,lead,v,q,response,why,hint)=>steps.push({sub,title,lead,v,q,why,hint,phase,...response});
let phase=0;
const pick=(sub,title,lead,v,q,choices,why,hint)=>{
  const ordered=choices.map((a,i)=>({i,label:typeof a==='string'?a:a[0],wrong:typeof a==='string'?'':a[1]}));
  const offset=(steps.length*7+ch*3+b*5+Math.floor(steps.length/3))%choices.length;
  let order=ordered.slice(offset).concat(ordered.slice(0,offset));
  if((b+steps.length)%2)order.reverse();
  add(sub,title,lead,v,q,{kind:'pick',choices:ordered,order,correct:0},why,hint);
};
const num=(sub,title,lead,v,q,correct,unit,dp,why,hint,errors=[])=>add(sub,title,lead,v,q,{kind:'num',correct,unit,dp,errors},why,hint);
const dial=(sub,title,lead,v,q,scale,why,hint)=>add(sub,title,lead,v,q,{kind:'dial',correct:scale.goal,scale},why,hint);
const trace=(sub,title,lead,ch,mode,q,pts,target,why,hint)=>add(sub,title,lead,V('mechanism','Chọn lần lượt hai điểm hoặc dùng bút để tự vẽ. Khung chuẩn hiện sau khi kiểm tra.',{ch,mode,pts}),q,{kind:'trace',correct:target},why,hint);
const massRead=(sub,tare,mass,type,label='mẫu khô')=>{
 const gross=tare+mass;
 add(sub,'Điều khiển cân ảo','Tập đọc cân bằng một bộ vật mẫu mã hóa. Trên màn hình, kiểm tra mốc ban đầu, chọn đúng bì rồi đợi tín hiệu ổn định trước khi ghi. Các nút này chỉ điều khiển bản mô phỏng.',V('panel','Chọn trên cân hoặc dùng các nút bên cạnh. Hình tam giác là số chỉ còn dao động, chấm tròn là số ổn định.',{tare,gross,batch:sets[b],other:sets[(b+1)%3]}),'Hoàn tất bốn thao tác để mở bản ghi bì '+sets[b]+'.',{kind:'panel',correct:[1,2,0,3],keys:['So tín hiệu ổn định','Kiểm tra mốc không','Chọn bì '+sets[b],'Lưu số chỉ','Chọn bì '+sets[(b+1)%3]]},'Đã lưu ảnh bì '+sets[b]+'. Hai ảnh phải có cùng mã bì và đều là số chỉ ổn định. Giữ cả hai số đọc trước khi lấy hiệu.','Chọn mốc không, bì đúng mã, tín hiệu ổn định rồi nút lưu. Không trừ bì hai lần.');
 const mview=state=>V('balance','Cân ảo · Hai bản ghi độc lập, bước hiển thị 0,001 g.',{state,tare,gross,sample:type,label,batch:sets[b]});
 num(sub,'Ghi khối lượng bì','Kiểm tra mã bì. Đọc đủ các chữ số trên màn hình trước khi chuyển sang ảnh có mẫu.',mview('tare'),'Khối lượng bì là bao nhiêu?',tare,'g',3,`Bì ${sets[b]} có khối lượng ${f(tare,3)} g. Lưu số gốc để người khác kiểm tra được phép trừ.`,'Đọc cả phần thập phân. Chỉ nhập số, giữ nguyên đơn vị trên phiếu.');
 num(sub,'Đọc số cân cả bì',`Ảnh tiếp theo dùng đúng bì ${sets[b]}. Đọc tổng khối lượng bì và ${label} trước khi tính hiệu.`,mview('full'),'Ghi số chỉ ở ảnh thứ hai.',gross,'g',3,`Cả bì là ${f(gross,3)} g. Bản ghi này vẫn chứa ${f(tare,3)} g vật chứa.`,'Vẫn đang xem tổng hai phần. Chưa trừ bì.',[[mass,'Đây là hiệu hai lần cân. Hãy ghi đúng giá trị gốc trên màn hình.']]);
 num(sub,'Tách phần đóng góp của bì',`Đối chiếu hai lần cân cùng mã. Tìm khối lượng ${label}.`,mview('compare'),'Khối lượng của phần mẫu là bao nhiêu?',mass,'g',3,`m = ${f(gross,3)} − ${f(tare,3)} = ${f(mass,3)} g. Số này bao gồm mọi cấu tử còn trong mẫu.`,'Lấy số chỉ của cả bì trừ số chỉ của bì rỗng.',[[gross,'Số này còn bao gồm bì. Hãy lấy hiệu hai lần cân.']]);
};
const bound=(sub,max,assay,unit='điểm %')=>{
 const value=ur()*assay/max*100;
 num(sub,'Độ không đảm bảo do cân','Mỗi số cân làm tròn đến 0,001 g. Giả sử hai sai lệch làm tròn độc lập và phân bố đều. Chỉ xét nguồn này, coi hàm lượng và mẫu số cố định.',
 V('unc','u là độ không đảm bảo chuẩn. Thay đổi tuyệt đối trên thang phần trăm được ghi bằng điểm phần trăm.',{max,assay},[['Bước cân r','Hệ số khối lượng w','Trần m₀'],['0,001 g',f(assay,3),f(max,3)+' g']]),
 'Tính phần đóng góp của cân vào u(hiệu suất).',value,unit,3,
 `u(m) = 0,001/√6 g. Với H = 100wm/m₀, u(H) = 100 × ${f(assay,3)} × u(m) / ${f(max,3)} ≈ ${f(value,3)} điểm %. Sai lệch do hiệu chuẩn, tạp, lấy mẫu và độ không đảm bảo của w chưa được tính.`,
 'Mỗi số chỉ có u = r/√12. Hai số độc lập cho u(hiệu) = r/√6. Nhân với 100w/m₀ và chỉ làm tròn ở kết quả cuối.');
};
const mp=(sub,start,end,kind='white')=>{
 const lo=start-2, hi=end+2, count=hi-lo;
 const chart=mode=>V('capillary','Tua lại ảnh chụp đã ghi. Mỗi nấc cách nhau 1 °C. Kính lúp phóng đại đáy mao quản.',{lo,hi,start,end,mode,sample:kind});
 dial(sub,'Dấu hiệu lỏng đầu tiên','Ở các khung đầu, các hạt còn góc cạnh. Tìm khung đầu tiên có một giọt lỏng giữa các hạt.',chart('first'),'Tua tới ảnh đầu có phần lỏng, rồi chốt số đọc.',{min:0,max:count,start:0,goal:2,fmt:v=>f(v+lo,0)+' °C',below:'Chưa thấy giọt lỏng. Xem tiếp một ảnh.',above:'Bạn đã đi qua lúc xuất hiện giọt đầu. Lùi lại để so hai ảnh liền nhau.'},
 `Mốc bắt đầu là ${start} °C. Chưa thể kết luận khoảng nóng chảy từ một mốc.`,'Tìm giọt hình bầu dục đầu tiên xuất hiện cạnh các hạt.');
 dial(sub,'Hạt rắn cuối cùng biến mất',`Mốc đầu đã ghi ở ${start} °C. So khung còn một hạt với khung ngay sau.`,chart('last'),'Chốt ảnh đầu mà vùng quan sát đã lỏng hoàn toàn.',{min:0,max:count,start:2,goal:count-2,fmt:v=>f(v+lo,0)+' °C',below:'Còn ít nhất một hạt rắn. Đi tiếp một ảnh.',above:'Tìm khung sớm nhất vừa hết hạt. Hãy lùi từng nấc.'},
 `Khoảng quan sát là ${start}–${end} °C, rộng ${end-start} °C. Hai đầu khoảng còn chịu giới hạn bước quan sát và hiệu chuẩn cảm biến.`,'Hình thoi tượng trưng hạt rắn còn sót. Chọn ảnh đầu chỉ thấy một vùng lỏng liên tục.');
};
const phaseLayer=(sub,up,name='cấu tử X',extra='')=>{
 const ro=up?0.86:1.18, rw=1.03;
 pick(sub,'Gắn nhãn cho hai lớp',`Bảng của chính hệ này cho biết pha hữu cơ giàu ${name}. Hai lớp đã tách rõ và có khối lượng riêng khác nhau. ${extra}`.trim(),
 V('phase','Màu chỉ để phân biệt lớp. Quyết định dựa vào khối lượng riêng của hai pha đã đo cùng điều kiện.',{up},[['Pha','Khối lượng riêng (g/mL)'],['Hữu cơ',f(ro)],['Nước',f(rw)]]),
 'Chạm lớp giàu chất cần theo dõi để ghi vào sổ.',[up?'Lớp trên':'Lớp dưới',[up?'Lớp dưới':'Lớp trên','Trong hệ đứng yên này, pha có khối lượng riêng lớn hơn nằm dưới. Hãy so hai số trên phiếu.'],['Mặt phân cách','Mặt phân cách cho biết ranh giới giữa hai pha, không đại diện cho một pha lỏng.']],
 `Pha hữu cơ có ρ = ${f(ro)} g/mL, ${up?'nhỏ':'lớn'} hơn ${f(rw)} g/mL nên ở ${up?'trên':'dưới'}. Hữu cơ có thể nằm trên hoặc dưới tùy hệ. Tên pha chưa chứng minh độ tinh khiết.`,
 'So số của pha hữu cơ với số của pha nước. Pha nhẹ hơn ở trên.');
};
const isolate=(sub,raw,w,max,name,extra='')=>{
 const assay=raw*w;
 const card=done=>V('assay','Khối lượng mẫu được chia theo kết quả định lượng độc lập. Tỷ phần áp dụng cho toàn mẫu.',{raw,w,max,name,done},[['Mẫu thu','Tỷ phần đích','Khối lượng tối đa'],[f(raw,3)+' g',f(100*w,1)+' %',f(max,3)+' g']]);
 num(sub,'Từ mẫu thu đến chất đích',`Phiếu định lượng cho biết phần khối lượng ${name} trong mẫu. ${extra}`.trim(),card(false),`Tìm khối lượng ${name} thực thu.`,assay,'g',4,`m(đích) = ${f(raw,3)} × ${f(w,3)} = ${f(assay,4)} g. Giữ đủ chữ số cho bước tiếp theo.`,
 'Đổi phần trăm sang phân số rồi nhân với khối lượng mẫu.',[[raw,'Đó là toàn mẫu, gồm cả cấu tử khác.']]);
 num(sub,'Hiệu suất theo đúng chất đích','Giữ trần lý thuyết ban đầu ở mẫu số. Ghi rõ cơ sở của tỷ lệ vào sổ.',card(true),'Tính hiệu suất phân lập đã hiệu chỉnh.',pct(assay,max),'%',2,`H = 100 × ${f(assay,4)}/${f(max,3)} = ${f(pct(assay,max))} %. Nếu dùng cả mẫu, tỷ lệ biểu kiến sẽ là ${f(pct(raw,max))} %.`,'Lấy khối lượng chất đích chia cho khối lượng lý thuyết, nhân 100.',[[pct(raw,max),'Tỷ lệ này còn tính cả phần khối lượng ngoài chất đích.']]);
};
const filt=(sub,solid,kind='white')=>{
 pick(sub,solid?'Thu tinh thể ở đâu?':'Theo chất tan qua lần lọc đầu',solid?'Chất đích đã kết tinh. Hãy chọn phần chứa các hạt rắn để đưa vào hồ sơ sản phẩm.':'Chất đích còn hòa tan, tạp là các hạt rắn không tan. Cần theo dõi chất đích sang giai đoạn kết tinh.',
 V('filter','Lược đồ phân biệt phần lưu trên màng và phần đi qua. Các chấm xanh nhỏ là chất còn hòa tan.',{solid,sample:kind}),
 'Chạm vùng cần giữ trên hình.',[solid?'Tinh thể trên màng':'Dịch lọc trong bình',[solid?'Dịch lọc trong bình':'Cặn trên màng',solid?'Dịch mẹ còn một phần chất tan nhưng tinh thể đã hình thành nằm trên màng.':'Phần rắn là tạp ở thời điểm này. Chất đích đi cùng chất lỏng.']],
 solid?'Tinh thể nằm trên màng. Dịch mẹ vẫn có thể chứa chất đích hòa tan, cần giữ thông tin này khi kiểm kê.':'Ở bước loại cặn, chất đích đi qua màng cùng chất lỏng. Khi chuyển sang thu tinh thể, phần cần giữ sẽ đổi.',
 'Xác định trạng thái của chất đích ngay tại thời điểm lọc.');
};
const pathQ=(sub,collect)=>{
 pick(sub,collect?'Giọt lỏng đi sang bình nào?':'Đường về của một giọt lỏng',collect?'Mục đích là thu phần hơi đã ngưng tụ trong một bình khác. Theo nét liền từ sinh hàn tới đích.':'Mục đích là để phần hơi ngưng tụ trở về bình ban đầu. Tìm đường có điểm đi và điểm về trùng nhau.',
 V('apparatus','Sơ đồ chức năng · Nét đứt là hơi đi, nét liền là giọt lỏng về. Không dùng sơ đồ này để lắp thiết bị thật.',{collect}),'Chọn hệ có đường đi phù hợp.',
 [collect?'Hệ II':'Hệ I',[collect?'Hệ I':'Hệ II',collect?'Ở I, chất ngưng tụ quay lại chỗ cũ.':'Ở II, phần ngưng tụ đi sang bình bên phải.']],
 'Hệ I là hồi lưu. Hệ II là chưng cất, có bình hứng riêng. Dấu hiệu phân biệt là đích đến của chất ngưng tụ.',
 'Sinh hàn có ở cả hai hình. Lần theo đầu mũi tên xanh.');
};
if(ch===1){
 const v=A(12.6,13.4,12.2),rho=A(.950,1.020,.900),m=+(v*rho).toFixed(3),tare=A(21.343,19.738,23.025);
 const w=A(.1,.05,.15),M=A(60,90,75);
 const scene=V('bench','Chạm vào vật để chọn. Đọc nhãn và mã trước khi đối chiếu các phiếu đi kèm.',{missing:A(1,2,0)});
 pick(1,'Tìm điểm phải dừng','Cùng một màu, ba lọ có thể chứa ba chất khác nhau. Trên bàn ảo có một lọ chưa thể ghép với hồ sơ. Hãy phát hiện trước khi làm việc.',
 scene,'Lọ nào phải để nguyên và báo người phụ trách?',[A('Lọ II','Lọ III','Lọ I'),[A('Lọ I','Lọ II','Lọ III'),'Lọ này vẫn có mã rõ. Tìm lọ mất thông tin nhận dạng.'],[A('Lọ III','Lọ I','Lọ II'),'Có thể đối chiếu mã này với hồ sơ. Hãy kiểm tra lọ có nhãn bị rách.']],
 'Dừng, không tự thử hay đoán theo màu. Báo cán bộ phụ trách về lọ có nhãn hỏng. Các phép đo sau dùng bộ mẫu học tập khác, có hồ sơ đầy đủ.',
 'Tìm đoạn nhãn bị rách ngang qua tên và mã.');
 pick(1,'Từ mối nguy tới rủi ro','Vật liệu đã được xác nhận có nguy cơ cháy. Giảng viên hỏi điều gì thay đổi khi cơ hội tiếp xúc với hơi tăng lên.',
 V('ramp','RAMP · Bốn câu hỏi cần trả lời trước khi bắt đầu. Mẫu phải được kiểm tra theo quy định của phòng.'),
 'Yếu tố nào thay đổi trực tiếp trong tình huống này?',
 ['Khả năng xảy ra sự cố trong bối cảnh đang xét',['Bản chất dễ cháy của cùng vật liệu','Cùng chất và điều kiện vật lý, đặc tính nguy hại vẫn có dù được quản lý tốt.'],['Mặc áo blouse sẽ loại bỏ mọi rủi ro','Áo chỉ bảo vệ trong phạm vi nhất định. Cần đánh giá đầy đủ nguồn nguy và các biện pháp kiểm soát.']],
 'Bốn việc của RAMP gồm nhận diện mối nguy, đánh giá rủi ro, giảm thiểu rủi ro và chuẩn bị ứng phó. Trước buổi học cần kiểm tra kính bảo hộ, áo blouse dài tay và giày kín mũi theo yêu cầu của trường.',
 'Tách điều chất đó có thể gây ra khỏi xác suất xảy ra trong từng hoàn cảnh.');
 const sds=['Nhận dạng','Nguy hại','Thành phần','Sơ cứu','Chữa cháy','Sự cố tràn','Dùng và lưu','Phơi nhiễm','Tính chất','Ổn định','Độc tính','Sinh thái','Thải bỏ','Vận chuyển','Quy định','Thông tin khác'];
 const key=A(8,10,11);
 pick(2,'Mở đúng trang trong SDS','Phiếu an toàn hóa chất (SDS) cần khớp tên sản phẩm, nhà cung cấp, dạng và nồng độ. Khi đã kiểm tra đúng phiếu, hãy chọn mục phù hợp.',
 V('sds','Tên rút gọn của 16 mục. Mục 8 bao gồm bảo vệ cá nhân. Mục 10 bao gồm khả năng phản ứng.',{sds,key}),
 A('Xem kiểm soát phơi nhiễm và bảo hộ ở mục nào?','Xem các vật liệu không tương thích ở mục nào?','Xem đường phơi nhiễm và dữ liệu độc tính ở mục nào?'),
 [key,...sds.map((_,i)=>i+1).filter(i=>i!==key)].map((n,i)=>i?[`${n} · ${sds[n-1]}`,`Mục ${n} tập trung vào “${sds[n-1]}”. Hãy tìm mục gắn trực tiếp với thông tin đề bài đang hỏi.`]:`${n} · ${sds[n-1]}`),
 'Mục 8 ghi kiểm soát phơi nhiễm và bảo vệ cá nhân. Mục 10 ghi ổn định, khả năng phản ứng và tính không tương thích. Mục 11 ghi thông tin độc tính. Luôn kiểm tra cả ngày cập nhật.',
 A('Tìm mục ngay trước tính chất lý hóa.','Ghép “không tương thích” với ổn định và phản ứng.','Tra ngay sau mục ổn định và phản ứng.'));
 pick(3,'Đọc trọn một con số độc tính','LD₅₀ là liều gây chết 50% quần thể thử theo điều kiện xác định. Các con số dưới đây hoàn toàn giả định và dùng để tập đọc hồ sơ.',
 V('ld','Độc tính cấp có thể so theo LD₅₀ khi cùng loài, đường tiếp xúc và phương pháp thử tương ứng.',{},[['Mã','Loài','Đường','LD₅₀ (mg/kg)'],['P','I','Uống','140'],['Q','I','Uống','410'],['R','II','Da','90']]),
 'Với P và Q cùng phương pháp thử, nhận xét nào có căn cứ?',
 ['P có LD₅₀ thấp hơn Q trong phép thử này.',['R chắc chắn nguy hiểm nhất cho người.','Loài và đường tiếp xúc của R khác. Số liệu không cho phép ngoại suy trực tiếp sang người.'],['Dưới 140 mg/kg là ngưỡng an toàn.','LD₅₀ là ước lượng trên quần thể thử. Tác hại có thể xảy ra ở mức thấp hơn.']],
 'Cùng đường tiếp xúc, loài và điều kiện thử, LD₅₀ thấp hơn gợi ý độc tính cấp cao hơn theo chỉ tiêu này. Không suy ra giới hạn phơi nhiễm an toàn từ LD₅₀.',
 'Khoanh hai dòng có cùng loài và đường tiếp xúc.');
 phase=1;
 const deliver=b!==1;
 pick(4,'Chọn đúng dụng cụ theo ký hiệu','Hai dụng cụ cùng ghi 25 mL có thể được hiệu chuẩn cho hai mục đích khác nhau. Xem ký hiệu cạnh vạch định mức.',
 V('glass','TC hoặc In biểu thị thể tích chứa. TD hoặc Ex biểu thị thể tích chuyển theo quy ước hiệu chuẩn.',{deliver}),
 deliver?'Chọn dụng cụ hiệu chuẩn để chuyển một thể tích xác định.':'Chọn dụng cụ hiệu chuẩn để chứa một thể tích xác định tại vạch.',
 [deliver?'Pipet TD':'Bình TC',[deliver?'Bình TC':'Pipet TD',deliver?'Bình TC được hiệu chuẩn cho thể tích bên trong khi ở vạch.':'Pipet TD được hiệu chuẩn cho thể tích chuyển theo quy ước.'],['Cốc có vạch gần đúng','Vạch của cốc trong hình dùng để ước lượng. Hãy so TC với TD.']],
 'Thể tích chứa và thể tích chuyển có thể khác do lượng lỏng còn bám. Đọc đúng ký hiệu, dung sai và điều kiện hiệu chuẩn trước khi dùng.',
 'TC viết tắt to contain. TD viết tắt to deliver.');
 const meas=reading=>V('cylinder','Ống đong đã được ghi hình. Vạch lớn cách 1 mL, vạch nhỏ cách 0,2 mL. Đọc đáy mặt khum lõm trong suốt.',{v,reading});
 dial(4,'Đưa mắt về ngang mặt khum','Nếu nhìn chéo, đáy mặt khum có thể bị gióng nhầm vạch. Kéo vị trí của mắt ảo cho đến khi tia nhìn nằm ngang.',
 meas(false),'Đưa tia nhìn qua đáy mặt khum rồi chốt.',{min:0,max:12,start:A(1,10,3),goal:6,fmt:x=>x===6?'Ngang tầm':(x<6?'Cao hơn ':'Thấp hơn ')+Math.abs(x-6)+' nấc',below:'Mắt đang cao hơn đáy mặt khum. Hạ mắt ảo xuống.',above:'Mắt đang thấp hơn đáy mặt khum. Nâng mắt ảo lên.'},
 'Đường nhìn vuông góc với trục ống và đi qua điểm thấp nhất của mặt khum. Mô hình này áp dụng cho mặt khum lõm, nhìn xuyên được.',
 'Dùng thanh trượt hoặc hai nút từng nấc. Giữ đường ngắm ngang.');
 phase=2;
 num(4,'Chép số đọc thể tích','Ống đong đã đứng thẳng. Đếm số khoảng nhỏ tính từ vạch nguyên gần nhất phía dưới.',meas(true),'Thể tích mẫu là bao nhiêu?',v,'mL',1,
 `Đáy mặt khum nằm ở ${f(v,1)} mL. Đọc mép cong sát thành sẽ cho số lớn hơn trong hình này.`,'Giữa hai vạch nguyên có năm khoảng. Mỗi khoảng tương ứng 0,2 mL.');
 massRead(5,tare,m,'liquid','dung dịch mã hóa');
 phase=3;
 const card=V('density','Mẫu mã hóa có hồ sơ an toàn, nhiệt độ ở hai phép đo như nhau. Bảng quy chiếu chỉ có ba ứng viên.',{v,m},[['Mã','Khối lượng riêng quy chiếu (g/mL)'],['K','0,900'],['L','0,950'],['M','1,020']]);
 num(5,'Ghép hai phép đo','Khối lượng riêng trả lời câu hỏi một mililít mẫu nặng bao nhiêu. Dùng đúng hai số đã ghi của cùng mẫu.',card,'Tính ρ của dung dịch.',rho,'g/mL',3,
 `ρ = m/V = ${f(m,3)}/${f(v,1)} = ${f(rho,3)} g/mL. Chỉ so với mẫu quy chiếu ở cùng điều kiện.`,
 'Chia số gam sau trừ bì cho số mililít.',[[1/rho,'Đơn vị đang là mL/g. Đảo lại thứ tự chia.']]);
 num(5,'Hai số cân đóng góp bao nhiêu?','Với hai lần cân độc lập cùng bước hiển thị r = 0,001 g, giả sử sai lệch làm tròn mỗi lần phân bố đều từ −r/2 đến +r/2.',
 V('unc','Mỗi khoảng rộng r cho u = r/√12. Cộng hai phương sai dù đang trừ hai giá trị.',{one:true}),
 'Tính u của hiệu hai số cân, đổi ra mg.',ur()*1000,'mg',3,
 'u(m) = √2 × 0,001/√12 g ≈ 0,408 mg. Đây chỉ là đóng góp từ bước hiển thị trong mô hình độc lập. Còn có thể có lệch hiệu chuẩn hoặc trôi.',
 'Dùng r = 1 mg. Hai phương sai bằng nhau cho u(hiệu) = 1/√6 mg.',[[1/Math.sqrt(12),'Đó là u của một lần đọc. Cần cả hai lần.']]);
 const uv=0.1/Math.sqrt(3),uDensity=rho*Math.hypot(ur()/m,uv/v);
 num(5,'Gộp ảnh hưởng của phép đo thể tích','Giả sử phần đọc thể tích phân bố đều trong ±0,1 mL, độc lập với cân. Tính gần đúng bậc nhất cho ρ = m/V.',
 V('density','u(ρ) = ρ × √[(u(m)/m)² + (u(V)/V)²]. Dùng cùng đơn vị ở tử và mẫu trong mỗi tỷ số.',{v,m},[['ρ (g/mL)','u(m) (g)','u(V) (mL)'],[f(rho,3),'0,001/√6','0,1/√3']]),
 'Tính độ không đảm bảo chuẩn của ρ.',uDensity,'g/mL',4,
 `u(ρ) ≈ ${f(uDensity,4)} g/mL. Với số liệu này, độ chia của ống đong đóng góp nhiều hơn độ phân giải của cân. Chưa xét hiệu chuẩn, nhiệt độ hoặc thất thoát.`,'Bình phương từng độ không đảm bảo tương đối, cộng, lấy căn rồi nhân với ρ.');
 const n=m*w/M*1000;
 num(6,'Đổi khối lượng dung dịch ra lượng chất tan','Phiếu đã cho phần khối lượng w của chất tan trong dung dịch. Không dùng toàn bộ khối lượng dung dịch làm khối lượng chất tan.',
 V('assay','M là khối lượng mol giả định của chất tan. 1 mol = 1 000 mmol.',{raw:m,w,name:'Chất tan'},[['Dung dịch','w','M'],[f(m,3)+' g',f(100*w,0)+' %',M+' g/mol']]),
 'Trong mẫu đã cân có bao nhiêu mmol chất tan?',n,'mmol',3,
 `n = 1 000 × ${f(m,3)} × ${f(w)}/${M} = ${f(n,3)} mmol. Các chữ số ở đây để đối chiếu bài tính, độ chính xác thực tế còn phụ thuộc phiếu hàm lượng.`,
 'Nhân số gam với w ở dạng phân số, chia M rồi nhân 1 000.',[[n/1000,'Bạn vừa tính mol. Cần đổi sang mmol.'],[m*1000/M,'Khối lượng này vẫn gồm dung môi. Nhân thêm w.']]);
 phase=4;
 const id=A('L','M','K');
 pick(5,'Nhận dạng trong phạm vi hồ sơ',`Mẫu cho ρ = ${f(rho,3)} g/mL và u(ρ) ≈ ${f(uDensity,4)} g/mL. Sổ cần tách rõ quan sát với kết luận.`,card,
 'Câu ghi nào phù hợp nhất?',
 [`Phù hợp với ${id} trong ba ứng viên, cần thêm chỉ tiêu để xác nhận.`,[`Chắc chắn là ${id} tinh khiết 100 %.`,'Một tính chất trùng khớp chưa chứng minh duy nhất danh tính hoặc độ tinh khiết.'],['Không thể so sánh vì có độ không đảm bảo.','Vẫn có thể so khoảng cách giữa các ứng viên với độ không đảm bảo của phép đo.']],
 `Trong bảng giới hạn này, ${id} phù hợp nhất. Ghi cả mã mẫu, phương pháp, điều kiện, số gốc, đơn vị và giới hạn nhận dạng.`,
 'Tìm hàng gần kết quả nhất rồi xem câu nào còn giữ giới hạn của phép so.');
 pick(1,'Khi dữ kiện thay đổi','Ngay cuối buổi, ảnh kiểm kê cho thấy cốc xuất hiện vết nứt. Một bạn muốn dùng tiếp vì cốc vẫn giữ được chất lỏng.',
 V('crack','Dữ liệu quan sát trên ảnh. Dừng trước khi có nguy cơ tiếp xúc.'),
 'Nên chọn quyết định nào?',
 ['Dừng sử dụng, cảnh báo người bên cạnh và báo cán bộ phụ trách.',['Giữ nguyên kế hoạch vì cốc chưa rò.','Chưa rò không loại trừ nguy cơ vỡ. Dừng và báo người phụ trách.'],['Tự dọn phần hỏng như rác thông thường.','Vật sắc và nguy cơ nhiễm hóa chất cần quy trình của phòng. Không tự xử lý.']],
 'Báo rõ vị trí, vật dụng và tình trạng quan sát được. Làm theo kế hoạch ứng phó của phòng và hướng dẫn trực tiếp.',
 'Khi thông tin an toàn thay đổi, phải dừng đánh giá trước khi có hành động tiếp theo.');
}
if(ch===2){
 pathQ(1,false);
 pathQ(1,true);
 const x=A(.30,.40,.35), y=x+.25;
 pick(2,'Một lần ngưng tụ thay đổi gì?','Đường chấm ngang nối hai điểm cân bằng của cùng một hỗn hợp. x là phần mol X trong pha lỏng, y là phần mol X trong pha hơi.',
 V('distill','Hai mẫu ở cùng một trạng thái cân bằng. Giả sử thu trọn và ngưng hoàn toàn lượng hơi đang xét.',{x,y}),
 'Kết luận nào đúng về phần vừa ngưng tụ?',
 [`Giàu X hơn mẫu ban đầu, với phần mol ${f(y)}.`,[`Giữ nguyên phần mol ${f(x)}.`,'Đó là thành phần pha lỏng ban đầu. Hãy đọc đầu bên hơi.'],['Chỉ có X vì nhiệt độ không thay đổi.','Nhiệt độ ổn định có thể đi cùng hỗn hợp đẳng phí. Hãy đọc tỷ phần còn lại.']],
 'Nếu ngưng toàn bộ một phần hơi mà không mất chất, dịch nhận có thành phần của phần hơi đó. Hơi giàu X hơn chứng tỏ có sự làm giàu, chưa đạt X tinh khiết.',
 'So hai tỷ phần. Một phần mol nhỏ hơn 1 vẫn để chỗ cho cấu tử còn lại.');
 const xo=A(12,15,10),mw=A(144,126,180),h=100-xo;
 num(3,'Hai chất lỏng cùng góp phần vào hơi','Ví dụ lý tưởng có hai pha lỏng hầu như không trộn lẫn, đều còn hiện diện. Độ lớn đóng góp vào áp suất hơi chung là 100 phần quy ước. Mô hình chỉ dùng để tính thành phần hơi.',
 V('steam','Phần mol trong hơi lý tưởng bằng phần áp suất. Dùng khối lượng mol đã làm tròn.',{xo,mw},[['Cấu tử','Phần áp suất','M (g/mol)'],['X',xo,mw],['H₂O',h,18]]),
 'Tìm tỷ số khối lượng X so với nước trong hơi.',xo*mw/(h*18),'lần',2,
 `m(X)/m(nước) = (${xo} × ${mw})/(${h} × 18) ≈ ${f(xo*mw/(h*18))}. Ít mol hơn vẫn có thể chiếm nhiều khối lượng nếu M đủ lớn. Đây là mô hình cất lôi cuốn hơi nước.`,
 'Lấy tỷ số mol từ hai phần áp suất, rồi nhân với tỷ số khối lượng mol.',[[xo/h,'Đây là tỷ số mol. Cần nhân thêm M(X)/M(nước).']]);
 phase=1;
 phaseLayer(4,b!==1,'X','Bắt đầu hồ sơ chiết độc lập.');
 const org=100,water=200,D=A(2,4,1),all=12,goal=D*org*all/(D*org+water);
 dial(4,'Chia mười hai phần chất tan',`Đổi cách chia lượng chất X giữa hai pha. Hãy làm cho tỷ số nồng độ D = C(hữu cơ)/C(nước) bằng ${D}. Mỗi chấm là 1 mmol.`,
 V('partition','Hai ô biểu diễn lượng chất trong hai pha, không cho biết vị trí lớp. Mỗi lần dịch thanh trượt, tổng số chấm giữ nguyên.',{org,water,D,all}),
 'Đặt số mmol trong pha hữu cơ để đạt D của phiếu.',{min:0,max:all,start:A(3,4,8),goal,fmt:n=>n+' mmol',below:'Pha hữu cơ còn thiếu X. So nồng độ ở mỗi pha sau khi chia cho thể tích riêng.',above:'Pha hữu cơ đang giữ quá nhiều X. Dựa vào tỷ số nồng độ thay cho tỷ số số chấm.'},
 `${goal} mmol trong ${org} mL và ${all-goal} mmol trong ${water} mL cho D = ${D}. Pha hữu cơ giữ ${f(pct(goal,all))} % tổng X.`,
 'Với n mmol ở pha hữu cơ, D = (n/100)/[(12 − n)/200]. Dùng hai nút để dịch từng mmol.');
 const left=all*(water/(water+D*org/2))**2;
 num(4,'Đọc hai lần phân bố liên tiếp','Cũng lượng X ban đầu, hồ sơ thứ hai chia tổng dung môi hữu cơ thành hai phần mới bằng nhau. Ở mỗi lần, phần còn trong nước bằng q lần lượng có trước lần đó.',
 V('twice','Giả sử D cố định, hai pha tách hoàn toàn và thể tích pha nước giữ nguyên.',{D,all},[['D','V nước','V hữu cơ mỗi lần','X ban đầu'],[D,'200 mL','50 mL','12 mmol']]),
 'Sau cả hai lần, pha nước còn bao nhiêu mmol X?',left,'mmol',2,
 `q = 200/(200 + ${D} × 50). Sau hai lần còn 12q² ≈ ${f(left)} mmol. Hồ sơ dùng 100 mL một lần còn ${all-goal} mmol. So sánh chỉ đúng trong giả thiết đã nêu.`,
 'q = V nước/(V nước + D × V hữu cơ mỗi lần). Nhân 12 với q hai lần.',[[all-goal,'Bạn đang dùng kết quả một lần với toàn thể tích. Mỗi lần mới chỉ dùng một nửa thể tích đó.']]);
 pick(5,'Trích, rửa hay làm khan?','Đọc ba ảnh tư liệu. Ở ảnh cuối, hai lớp đã tách nhưng vẫn có phân tử nước hòa tan trong phần hữu cơ.',
 V('wash','X là chất đích, T là tạp. Các vòng có chữ W biểu diễn nước hòa tan, không phải một lớp nước riêng.'),
 'Chạm ảnh mô tả mục tiêu làm khan.',
 ['Ảnh III · Giảm nước còn hòa tan',['Ảnh I · Chuyển X sang pha khác','Đó là trích ly chất đích.'],['Ảnh II · Chuyển tạp T khỏi pha giữ X','Đó là rửa. Phần hữu cơ vẫn có thể chứa nước hòa tan.']],
 'Trích theo X, rửa theo tạp T cần loại, làm khan theo lượng nước còn hòa tan. Việc thấy ranh giới pha rõ không chứng minh pha hữu cơ đã khô.',
 'Tìm hình có W phân tán trong pha giữ X.');
 const frac=A(.25,.50,.75),K=4;
 num(6,'Một acid, hai dạng tồn tại','Trong ví dụ, chỉ dạng trung hòa HA đi vào pha hữu cơ. K = [HA] hữu cơ/[HA] nước. Tỷ số phân bố D tính cả HA và A⁻ trong pha nước.',
 V('ion','D = K × phần HA trung hòa trong pha nước. Các ký hiệu mô tả trạng thái phân bố, không phải hướng dẫn xử lý dung dịch.',{frac,K}),
 'Tính D biểu kiến cho hồ sơ này.',K*frac,'lần',2,
 `D = ${K} × ${f(frac)} = ${f(K*frac)}. Phần ion hóa tăng sẽ làm D giảm trong mô hình chỉ HA đi sang pha hữu cơ.`,
 'Đếm số HA trên tổng 8 tiểu phân ở pha nước, rồi nhân với K.',[[K,'Bạn đang bỏ qua dạng A⁻ trong mẫu số.']]);
 phase=2;
 const pure=A(4,5,6),warm=pure+1,sink=A(.8,1,.9),raw=A(2.880,3.600,4.590),max=pure-sink;
 const good=A(1,0,2),labels=['P','Q','R'],mat=labels.map((s,i)=>[s,...(i===good?[warm,sink]:i===(good+1)%3?[pure-.5,.1]:[warm,pure-.3])]);
 const sol=V('solubility','Khả năng hòa tan cho cùng một lượng dung môi trong từng hồ sơ. Không xét phản ứng phụ hoặc thay đổi thể tích.',{mat,pure,good},[['Dung môi','Ấm (g)','Nguội (g)'],...mat.map(([s,a,b])=>[s,f(a,1),f(b,1)])]);
 pick(7,'Chọn theo cả hai trạng thái',`Hồ sơ tinh chế độc lập có ${f(pure,1)} g X và một tạp rắn không tan. Cần hòa tan hết X ở trạng thái ấm và giữ càng ít X trong dung dịch nguội càng tốt.`,sol,
 'Chọn dung môi phù hợp nhất với hai điều kiện.',
 [labels[good],[labels[(good+1)%3],'Độ tan khi nguội rất thấp, nhưng lượng hòa tan lúc ấm không đủ cho toàn bộ X.'],[labels[(good+2)%3],'Dung môi này giữ lại gần hết X khi nguội. Hãy so với dung môi khác cũng đủ khả năng hòa tan khi ấm.']],
 `Dung môi ${labels[good]} chứa được ${f(warm,1)} g lúc ấm, còn ${f(sink,1)} g khi nguội. Xét khả năng hòa tan của chất đích và tạp riêng rẽ.`,
 'Loại cột không đạt vạch X ban đầu ở trạng thái ấm, sau đó so phần nguội.');
 filt(8,false);
 num(7,'Dự đoán lượng tinh thể tối đa',`Dịch trong chứa đủ ${f(pure,1)} g X. Khi tới trạng thái nguội, dịch mẹ bão hòa còn giữ ${f(sink,1)} g X.`,
 V('crystals','Các ảnh của cùng một mẫu, giả sử cân bằng và không mất chất lúc chuyển dòng.',{pure,sink}),
 'Tối đa có bao nhiêu gam X ở dạng tinh thể?',max,'g',2,
 `${f(pure)} − ${f(sink)} = ${f(max)} g. Đây là giới hạn theo độ tan, trước mọi tổn thất khi thu và chuyển mẫu.`,
 'Tách phần trong dịch mẹ khỏi tổng X ban đầu.',[[pure,'Đang tính cả phần còn hòa tan.']]);
 filt(8,true);
 massRead(10,A(11.473,14.825,13.211),raw,'white','tinh thể khô');
 mp(9,A(118,120,119),A(121,122,123));
 phase=3;
 const ledger=V('ledger','Trong phép kiểm kê này, tinh thể khô được coi là X tinh khiết. Khối lượng tạp ban đầu đã được loại khỏi mẫu số.',{pure,sink,raw},[['X ban đầu','X trong dịch mẹ','Khối lượng thu'],[f(pure,3)+' g',f(sink,3)+' g',f(raw,3)+' g']]);
 num(10,'Tỷ lệ thu hồi theo X ban đầu','Khác với phản ứng tạo chất mới, ở đây ta kiểm kê cùng một chất trước và sau tinh chế.',ledger,
 'Tỷ lệ thu hồi X so với lượng X đầu vào?',pct(raw,pure),'%',2,
 `Thu hồi = 100 × ${f(raw,3)}/${f(pure,3)} = ${f(pct(raw,pure))} %. So với trần kết tinh ${f(max)} g thì thu được ${f(pct(raw,max))} % của trần. Hai tỷ lệ có mẫu số khác nhau.`,
 'Chọn đúng mẫu số là toàn bộ X lúc đầu.',[[pct(raw,max),'Bạn đang so với trần kết tinh. Câu hỏi dùng lượng X ban đầu.']]);
 num(10,'Tìm phần chưa kiểm kê','Ngoài lượng X hòa tan dự kiến và lượng X đã thu, một phần X có thể chưa được theo dõi.',ledger,
 'Khối lượng X chưa giải thích được?',pure-sink-raw,'g',3,
 `${f(pure,3)} − ${f(sink,3)} − ${f(raw,3)} = ${f(pure-sink-raw,3)} g. Cần kiểm tra thêm lượng bám dụng cụ, hồ sơ chuyển mẫu và giả thiết cân bằng. Chưa quy toàn bộ phần thiếu cho một nguyên nhân.`,
 'Tổng vào bằng phần thu, phần còn trong dịch mẹ và phần chưa kiểm kê.');
 num(10,'Giới hạn do số chỉ của cân','Coi lượng X đầu vào biết chính xác. Hai số cân bì và cả bì độc lập, bước hiển thị 0,001 g. Chỉ tính đóng góp do làm tròn đều.',
 V('unc','u(m) = r/√6 cho hiệu hai lần cân độc lập. u(thu hồi) = 100u(m)/m đầu.',{max:pure,assay:1},[['Bước cân r','m đầu'],['0,001 g',f(pure,3)+' g']]),
 'Tìm độ không đảm bảo chuẩn của tỷ lệ thu hồi.',100*ur()/pure,'điểm %',3,
 `100 × 0,001/(√6 × ${f(pure,3)}) ≈ ${f(100*ur()/pure,3)} điểm %. Cần đánh giá thêm độ tinh khiết và lượng X đầu vào nếu muốn ước lượng đầy đủ.`,'Nhân u(m) với 100 rồi chia cho khối lượng X đầu vào.');
 phase=4;
 pick(9,'Đọc kết quả khi hai khoảng trùng nhau','Hai mẫu khác nhau cùng cho khoảng nóng chảy biểu kiến 120–122 °C. Cách đo và độ chia dụng cụ giống nhau.',
 V('range','Dấu chấm trái là mốc bắt đầu. Dấu chấm phải là lúc vừa hết hạt rắn.',{a:120,z:122,other:120,last:122}),
 'Kết luận nào đủ thận trọng?',
 ['Hai mẫu có khoảng trùng nhau, cần thêm dữ liệu nhận dạng.',['Hai mẫu chắc chắn là cùng một chất tinh khiết.','Các chất khác nhau vẫn có thể trùng khoảng nóng chảy.'],['Khoảng hẹp cho phép bỏ kiểm tra hiệu chuẩn.','Sai lệch hệ thống có thể dịch cả hai mốc cùng chiều.']],
 'Khoảng nóng chảy là bằng chứng hỗ trợ. Cần xét tốc độ đáp ứng, độ chia, dữ liệu chuẩn và phương pháp nhận dạng độc lập.',
 'Cùng một tín hiệu có nhất thiết chỉ ứng với một chất?');
 pick(10,'Nếu cân được nhiều hơn trần','Một hồ sơ khác ghi 3,20 g sau lọc, cao hơn trần kết tinh đã tính 3,00 g. Mẫu còn ẩm theo biên bản.',
 V('assay','Phiếu cân gộp ghi cả nước và tạp có trong mẫu. Chưa có phép định lượng X.',{raw:3.2,max:3,name:'X'}),
 'Cần ghi nhận điều gì trước?',
 ['Kiểm tra tình trạng mẫu, bì và giả thiết dùng tính trần.',['Báo cáo ngay đã tạo thêm X.','Tinh chế không tạo X. Số cân có thể chứa thành phần ngoài X.'],['Sửa số cân về 3,00 g cho khớp.','Giữ nguyên số gốc và ghi nhận điểm bất thường.']],
 'Bảo toàn dữ liệu gốc. Kiểm tra phần ẩm, phần tạp và cơ sở mô hình trước khi giải thích khối lượng vượt giới hạn.',
 'Hỏi cân đã ghi X hay toàn bộ những gì có trong vật chứa.');
}
if(ch===3){
 const a=A(10,11,8),ac=A(13,9,10),n=Math.min(a,ac),max=n*.180,raw=A(1.440,1.200,1.116),w=A(.95,.98,.90);
 const picture=(mode,cap)=>V('mechanism',cap,{ch,mode});
 pick(1,'Hai nhóm O–H khác nhau','Salicylic acid mang một O–H gắn trực tiếp vào vòng và một O–H nằm trong nhóm carboxyl. Trong aspirin, nhóm nào đã nhận phần acetyl?',
 picture('sites','Vòng sáu cạnh có sáu carbon. Mỗi đỉnh chưa ghi nguyên tố là một carbon. Đọc từ vòng ra ngoài.'),'Chọn nguyên tử O tạo liên kết mới với carbon của nhóm acetyl.',
 ['O phenol gắn thẳng vào vòng',['O trong nhóm –COOH','Aspirin vẫn còn nhóm carboxyl tự do. So nhánh –COOH ở hai hình.'],['Carbon nằm trong vòng','Cần tìm oxygen nối hai phần của ester.']],
 'O phenol được giữ trên vòng. H của nó được thay bằng nhóm –C(=O)CH₃ trong công thức sản phẩm. Nhóm –COOH vẫn còn.',
 'Theo sợi liên kết đi thẳng từ vòng tới một chữ O bên ngoài.');
 const sto=V('stoich','Đọc sổ mol giả định sau khi quy đổi. Đây là bài tính tỷ lượng, không dùng làm hướng dẫn định lượng hóa chất.',{a,ac,coef:1,name1:'Salicylic',name2:'Anhydride',prod:'Aspirin'},[['Chất','Số mmol','Hệ số'],['Salicylic acid',a,1],['Acetic anhydride',ac,1],['Aspirin','?','1']]);
 num(3,'Dự đoán trần khối lượng','Mỗi lần phản ứng lý tưởng tiêu thụ một đơn vị salicylic acid và một đơn vị acetic anhydride, tạo một aspirin. Dùng M aspirin ≈ 180 g/mol.',sto,
 'Tính khối lượng aspirin tối đa theo sổ mol.',max,'g',3,
 `Tối đa min(${a}, ${ac}) = ${n} mmol. Khối lượng lý thuyết = ${n} × 180/1 000 = ${f(max,3)} g. Trần giả sử chỉ tạo sản phẩm theo phương trình chính.`,
 'Chia số mmol cho hệ số, lấy số nhỏ hơn rồi nhân với 0,180 g/mmol.',[[Math.max(a,ac)*.18,'Chất dư không đặt giới hạn. Hãy đối chiếu cả hai dòng.']]);
 phase=1;
 const pts=['Cặp e trên O phenol','C acyl đã hoạt hóa','Liên kết π của C=O','O carbonyl mang H⁺','O cầu của anhydride'];
 trace(2,'Vẽ đường đi của cặp electron','Mũi tên cong bắt đầu ở cặp electron tự do hoặc một liên kết. Ở khung này, anhydride đã được proton hóa tại O carbonyl. Dấu hai chấm là cặp electron tự do.',ch,'attack',
 'Vẽ mũi tên tạo liên kết O–C mới. Chọn nơi cho rồi nơi nhận.',pts,[0,1],
 'Cặp electron tự do trên O phenol đi tới carbon acyl. Liên kết π của carbonyl phải dịch chuyển đồng thời để carbon không vượt quá bát tử.',
 'Điểm đầu ở O gắn với vòng. Điểm cuối ở carbon nối đôi với O mang điện dương.');
 trace(2,'Hoàn tất cặp mũi tên cùng lúc','Giữ nguyên vị trí các nguyên tử và mũi tên vừa vẽ. Mũi tên thứ hai mô tả cách carbon nhận liên kết mới mà vẫn đủ tám electron.',ch,'pi',
 'Vẽ từ liên kết π đến nguyên tử nhận cặp electron.',pts,[2,3],
 'Cặp electron π về O carbonyl. Liên kết C=O trở thành C–O trong trung gian tứ diện. Hai mũi tên mô tả cùng một biến đổi.',
 'Điểm đầu là nét thứ hai của C=O, điểm cuối là O của chính nhóm ấy.');
 pick(2,'Đọc trung gian tứ diện','So với hình vừa vẽ, tâm acyl bây giờ có bốn liên kết đơn. Sau các chuyển proton, C=O có thể tái lập đồng thời một liên kết C–O đứt.',
 picture('tetra','Giữ nguyên khung carbon. Hình chiếu phẳng thể hiện liên kết, không mô tả góc liên kết thật.'),
 'Nhóm nào rời tâm acyl theo nhánh tạo aspirin?',
 ['Nhánh hướng tới acetic acid sau chuyển proton',['O của vòng phenol','Nếu O này rời, liên kết vừa tạo bị mất. Nhánh đó không cho aspirin.'],['Nhóm CH₃','Nhóm methyl vẫn thuộc phần acetyl trong sản phẩm.']],
 'Sau chuyển proton thích hợp, nhánh –O–C(=O)CH₃ rời dưới dạng acetic acid. Carbonyl tái lập, mất proton thu được ester. Các chuyển proton trung gian được lược gọn.',
 'Tìm nhánh O đang nối sang carbonyl thứ hai của anhydride.');
 pick(2,'So cấu trúc sau biến đổi','Quan sát sản phẩm ở cùng hướng với khung ban đầu. Đường nhấn màu cho biết liên kết vừa hình thành giữa hai phần.',
 picture('product','Liên kết mới nối O phenol với C của phần acetyl. Phần carboxyl ở vị trí kề bên vẫn nguyên vẹn.'),
 'Nhóm nào còn có thể cho proton acid ở nhánh trên của vòng?',
 ['Nhóm carboxyl –COOH',['O phenol tự do','O này đã nằm trong liên kết ester. Trên O đó không còn H.'],['Nhóm methyl của acetyl','Cần tìm nhóm O–H của acid.']],
 'Aspirin có một nhóm carboxyl tự do cùng một nhóm ester. Phép thử phenol hướng tới phần phenol tự do còn sót hoặc xuất hiện trở lại.',
 'Tìm O–H cạnh một carbonyl ở nhánh trên.');
 phase=2;
 pick(5,'Cảm biến đang đọc vùng nào?','Trên sơ đồ hồ sơ aspirin, đầu cảm biến nằm trong bể điều nhiệt ở ngoài bình. Hai phần chất lỏng có thể thay đổi nhiệt độ khác nhau theo thời gian.',V('apparatusZoom','Sơ đồ nhận dạng vùng đo. Các chi tiết lắp đặt và vận hành thực đã lược bỏ.',{bath:true}),'Chạm vùng được cảm biến theo dõi trực tiếp.', ['Chất lỏng trong bể',['Mẫu trong bình','Đầu cảm biến không nằm trong mẫu. Hai vùng có thể có độ trễ nhiệt khác nhau.'],['Không khí phía trên','Đầu cảm biến trong ảnh đi xuống dưới mặt chất lỏng của bể.']], 'Số đo bể mô tả vùng quanh đầu đo. Muốn khẳng định nhiệt độ của mẫu cần dữ liệu về chính mẫu và thời điểm đo.','Theo đường của cảm biến đến tận đầu tròn phía dưới.');
 filt(5,true);
 massRead(5,A(18.334,16.291,19.003),raw,'white');
 const weak=b!==1;
 pick(4,'Đọc ba ống cạnh nhau','Phiếu màu đã ghi dưới cùng ánh sáng. Ống trắng cho màu nền, ống chuẩn dương chứa salicylic acid, ống mẫu là phần cần đánh giá.',
 V('tubes','Tím là tín hiệu phức Fe(III) trong hệ so màu này. Nhãn mức màu giúp đọc khi khó phân biệt sắc độ.',{weak}),
 'Chạm ống xác nhận phép thử có thể cho tín hiệu dương.',
 ['Chuẩn dương',['Mẫu trắng','Mẫu trắng xác định nền của hệ, không kiểm tra khả năng phát hiện chất dương.'],['Mẫu đang xét','Đây là ống chưa biết kết quả, cần so với hai ống đã biết.']],
 'Chỉ diễn giải mẫu khi đã kiểm tra cả nền và đáp ứng của chuẩn dương. Màu quan sát riêng lẻ chưa phải số đo hàm lượng.',
 'Tìm ống đã biết có salicylic acid.');
 pick(4,'Giới hạn của một dấu màu',weak?'Ống mẫu tím nhẹ hơn chuẩn dương nhưng khác mẫu trắng.':'Ống mẫu trong ảnh chưa cho tín hiệu tím vượt nền.',
 V('tubes','Ảnh so sánh ban đầu. Chỉ đọc kết quả trong giới hạn phát hiện của phép thử.',{weak,passive:true}),
 'Kết luận nào được phép ghi?',
 [weak?'Có tín hiệu phù hợp với chất tạo phức, chưa biết chính xác nguồn.':'Chưa phát hiện tín hiệu tím vượt nền trong phép thử này.',[weak?'Do duy nhất phản ứng ban đầu chưa hết.':'Mẫu tinh khiết tuyệt đối.','Chưa loại trừ nguồn khác, sai khác nền hoặc lượng chất dưới giới hạn phát hiện.'],['Đọc phần trăm aspirin trực tiếp từ màu bằng mắt.','Không có đường chuẩn định lượng và kiểm soát các chất gây nhiễu.']],
 'Phenol tự do có thể đến từ salicylic acid còn sót hoặc aspirin đã thủy phân. Tín hiệu âm cũng không loại trừ hàm lượng nhỏ. Cần phép định lượng độc lập.',
 'Tách điều mắt nhìn thấy khỏi giả thuyết giải thích nguyên nhân.');
 mp(5,A(131,134,128),A(135,136,133));
 phase=3;
 isolate(5,raw,w,max,'aspirin','Hàm lượng này được cho riêng, không suy từ ảnh màu.');
 bound(5,max,w);
 phase=4;
 pick(5,'Kiểm tra giả thuyết thủy phân','Hai phần cùng nguồn cho kết quả khác nhau ở hai thời điểm. Phần lưu lâu hơn có tín hiệu phenol mạnh hơn. Giả định phép đo lặp lại ổn định.',
 picture('side','Sơ đồ biến đổi theo chiều thủy phân ester. Không mô phỏng điều kiện vận hành.'),
 'Giả thuyết nào phù hợp với vị trí liên kết bị đứt?',
 ['Một phần ester thủy phân, tái tạo salicylic acid.',['Nhóm carboxyl bay mất nên màu đậm.','Phản ứng thủy phân ester này giữ nguyên khung salicylic, gồm cả –COOH.'],['Mẫu chắc chắn chứa nhiều aspirin hơn trước.','Màu đang theo dõi chất có nhóm phenol tự do.']],
 'Tín hiệu tăng phù hợp với thủy phân tái tạo phenol, song cần dữ liệu độc lập và đối chứng theo thời gian để xác nhận nguyên nhân.',
 'Lần ngược liên kết ester tại O cũ của phenol.');
 pick(3,'Nếu mất tinh thể khi chuyển mẫu','Hồ sơ xác nhận phản ứng và phép định lượng không đổi. Một phần tinh thể đã tạo bị giữ lại trên vật chứa trước khi cân.',
 V('crystals','Minh họa định tính các vị trí có thể còn chất đích.',{miss:true}),
 'Đại lượng nào giảm trực tiếp so với khi thu trọn?',
 ['Hiệu suất phân lập',['Khối lượng lý thuyết tính theo ban đầu','Sổ mol ban đầu không đổi.'],['Khối lượng mol của aspirin','Thất thoát không làm thay đổi công thức phân tử.']],
 'Hiệu suất phân lập phản ánh cả việc tạo thành và việc thu được sản phẩm. Mất lúc chuyển làm giảm lượng cân mà chưa chứng minh phản ứng kém hơn.',
 'Xét tử số và mẫu số của hiệu suất một cách riêng rẽ.');
}
if(ch===4){
 const a=A(8,6,9),ac=A(14,15,18),n=Math.min(a,ac/2),max=n*.234,raw=A(1.300,1.120,1.650),w=A(.90,.95,.92),mono=A(2,1,2),limit=Math.min(a-mono,(ac-mono)/2);
 // Phần bis không vượt lượng khung còn lại sau khi dành phần cho mono.
 const picture=(mode,cap)=>V('mechanism',cap,{ch,mode});
 pick(1,'Tìm H ở vị trí α','Carbon α nằm ngay cạnh carbon của C=O. Hãy phân biệt H gắn vào carbon α với H gắn trực tiếp vào carbonyl của aldehyde.',
 picture('sites','Hai phía methyl của acetone tương đương trước khi có phản ứng. Vòng thơm của benzaldehyde nối trực tiếp với –CHO.'),
 'Chất nào đóng vai trò cho carbon của enolate trong mô hình?',
 ['Acetone',['Benzaldehyde nhờ H của –CHO','H này gắn trực tiếp với carbonyl, không phải H ở carbon α.'],['Cả hai cho enolate tương đương','Carbon cạnh –CHO trên vòng đã có liên kết với hai carbon vòng và nhóm –CHO. Nó không mang H α.']],
 'Acetone có H α ở cả hai phía. Một cách viết cộng hưởng của enolate đặt điện tích âm lên carbon α. Benzaldehyde đóng vai trò nhận tại carbon của C=O.',
 'Đếm từ carbonyl sang đúng một carbon trước khi tìm H.');
 const sto=withMono=>V('stoich','Sổ mol giả định · Một dạng mono còn giữ một khung acetone và một khung benzaldehyde.',{a,ac,coef:2,name1:'Acetone',name2:'Benzaldehyde',prod:'Dạng bis',mono:withMono?mono:0},[['Khung','Ban đầu (mmol)','Cần cho 1 bis'],['Acetone',a,1],['Benzaldehyde',ac,2]]);
 num(4,'Đếm cặp benzaldehyde','Để tạo một dạng bis cần một khung acetone và hai khung benzaldehyde. Giả sử không có nhánh phụ. M của dibenzalacetone lấy gần đúng 234 g/mol.',sto(false),
 'Tìm trần khối lượng của sản phẩm bis.',max,'g',3,
 `n tối đa = min(${a}, ${ac}/2) = ${n} mmol. Do đó trần ban đầu là ${f(max,3)} g. Đây là mẫu số của hiệu suất phân lập theo chất đầu.`,
 'Chia lượng từng chất theo hệ số, lấy số nhỏ hơn rồi nhân 0,234 g/mmol.');
 phase=1;
 const pts=['Cặp e trên carbon α','C carbonyl của aldehyde','Liên kết π của aldehyde','O của aldehyde','O của enolate'];
 trace(2,'Nối hai nguyên tử carbon','Khung dùng dạng cộng hưởng có cặp electron ở carbon α. Chọn đường tạo liên kết C–C của bước cộng aldol. Đây là quy ước ghi electron trong một mô hình.',ch,'attack',
 'Vẽ đường từ cặp electron cho đến tâm nhận.',pts,[0,1],
 'Carbon α của enolate cho một cặp electron đến carbon của aldehyde. O của aldehyde sẽ nhận cặp electron π. Carbonyl còn nguyên ở phía acetone.',
 'Tìm carbon cạnh C=O mang điện âm ở bên trái, rồi tìm tâm C=O của aldehyde bên phải.');
 trace(2,'Theo dấu oxygen của aldehyde','Một liên kết C–C mới đòi hỏi cặp π ở carbonyl nhận phải dịch chuyển đồng thời. So hai nguyên tử O, một bên mỗi chất.',ch,'pi',
 'Vẽ mũi tên thứ hai để tránh carbon có năm liên kết.',pts,[2,3],
 'Liên kết π của C=O thuộc aldehyde chuyển lên O của aldehyde. O này tạo alkoxide rồi nhận proton. Sau bước cộng thu được β-hydroxyketone.',
 'Chọn liên kết π thuộc chất nhận rồi đến O ngay phía trên nó.');
 pick(2,'Phân biệt cộng với ngưng tụ','Trong sản phẩm cộng, O xuất phát từ aldehyde đã trở thành phần của –OH ở carbon β. So với dạng sau khi loại nước.',
 picture('tetra','Màu xanh đánh dấu phần từ acetone. Nét cam theo dấu O và C có nguồn gốc từ aldehyde.'),
 'Biến đổi ròng nào đưa sản phẩm cộng tới enone?',
 ['Mất H ở Cα và OH ở Cβ, hình thành Cα=Cβ.',['Mất luôn O của carbonyl ketone.','Nhóm C=O của ketone vẫn có mặt trong enone.'],['Ngắt liên kết Cα–Cβ vừa hình thành.','Enone cần liên kết này và tăng bậc liên kết từ đơn thành đôi.']],
 'Sau cộng, loại nước ròng tạo hệ C=C–C=O liên hợp. Đây là cân bằng nguyên tử của bước loại, không khẳng định H và OH cùng rời trong một biến cố.',
 'Trong tên enone, “en” chỉ nối đôi và “one” chỉ ketone.');
 pick(3,'Mở rộng từ mono sang bis','Dạng mono đã mang một nhánh có vòng phenyl. Hãy tìm vị trí còn có H α ở phía kia của carbonyl có thể tham gia ngưng tụ tiếp.',
 picture('mono','Ph là viết tắt C₆H₅–. Một đơn vị benzaldehyde bổ sung đóng góp ròng 106 − 18 = 88 g/mol.'),
 'Chọn vị trí còn lại trên cấu trúc mono.',
 ['Nhóm methyl cạnh C=O',['O của ketone','Vị trí cần tìm là carbon có thể mất H α, không phải O.'],['Carbon ở vòng phenyl xa C=O','Carbon đó không kề tâm carbonyl của ketone.']],
 'Dạng mono có M xấp xỉ 146 g/mol. Ngưng tụ tiếp ở methyl còn lại cho dạng bis M xấp xỉ 234 g/mol. Mỗi nhánh phản ứng ròng tạo một nước.',
 'Đi từ carbonyl về phía chưa mang vòng phenyl.');
 pick(5,'Hai nối đôi, hai lần kiểm tra','Ở mỗi đầu C=C của cấu trúc đang xét, nhánh carbon ưu tiên cao hơn H. So hai nhánh ưu tiên ở hai đầu của từng nối đôi.',
 picture('product','Cấu hình E nghĩa là hai nhóm ưu tiên cao nằm ở hai phía đối nhau của chính nối đôi đang xét.'),
 'Mô hình dạng bis trong hình có cấu hình nào?',
 ['E,E',['E,Z','Hai phía của phân tử có cùng quan hệ cấu hình ở mỗi nối đôi.'],['Z,Z','Ở từng nối đôi, hai nhánh carbon ưu tiên nằm khác phía.']],
 'Hai nhánh carbon đối nhau ở cả hai nối đôi nên cấu trúc được vẽ là dạng E,E. Quay cả hình trên giấy không làm đổi cấu hình.',
 'Kéo dài từng trục C=C trong trí tưởng tượng. So phía của carbonyl với phía của vòng tương ứng.');
 phase=2;
 pick(3,'Mẫu trong hình đã đồng đều chưa?','Hai ảnh cắt từ cùng một thời điểm của mô hình khuấy. Một vùng có nhiều hạt vàng hơn rõ rệt. Mục tiêu là xem liệu một ảnh cục bộ có đại diện toàn bình.',V('apparatusZoom','Vệt cong mô tả chuyển động tuần hoàn trong mô hình, các chấm là hạt rắn. Sơ đồ không mô tả lắp đặt hay điều kiện vận hành.',{bath:false}),'Chọn vùng có mật độ hạt vàng cao hơn trên hình.', ['Vùng dưới trong bình',['Vùng trên trong bình','Đếm số hạt ở hai vùng có khung bằng nhau.'],['Ngoài bình','Khu vực ngoài bình không thuộc mẫu.']], 'Hạt tập trung ở phần dưới nên ảnh cục bộ không đại diện cho cả bình. Dấu hiệu không đồng nhất cần được nêu khi nhận xét mẫu.','So hai khung có cùng diện tích, dựa vào hạt màu vàng.');
 filt(3,true,'yellow');
 massRead(4,A(13.041,14.055,15.091),raw,'yellow');
 mp(5,A(107,109,108),A(111,112,112),'yellow');
 phase=3;
 num(4,'Giữ riêng phần mono',`Phân tích sau phản ứng cho biết còn ${mono} mmol mono. Mỗi mmol mono đã giữ một mmol khung acetone và một mmol khung benzaldehyde. Bỏ qua các nhánh khác.`,
 sto(true),'Số mmol bis cao nhất còn tương thích với kiểm kê?',limit,'mmol',1,
 `Sau khi trừ mono, hai cơ sở lần lượt cho ${a-mono} và (${ac} − ${mono})/2 = ${f((ac-mono)/2,1)} mmol bis. Giới hạn mới là ${f(limit,1)} mmol. Mẫu số hiệu suất theo đầu vào vẫn giữ trần ban đầu.`,
 'Trừ lượng khung nằm trong mono khỏi từng chất rồi mới chia hệ số của bis.',[[n,'Đây là trần khi chưa dành khung cho mono.']]);
 isolate(4,raw,w,max,'dạng bis','Tỷ phần phân tích gộp các đồng phân của dạng bis.');
 bound(4,max,w);
 phase=4;
 pick(5,'Một màu có đủ để gọi tên đồng phân?','Một bạn ghi “tinh thể vàng nên chắc chắn chỉ gồm E,E”. Phiếu định lượng của lô chỉ phân biệt mono và tổng bis, chưa tách các cấu hình.',
 picture('product','Liên hợp kéo dài có thể làm thay đổi vùng hấp thụ. Màu là thông tin quan sát định tính.'),
 'Sửa kết luận như thế nào?',
 ['Màu phù hợp với hệ liên hợp. Cần thêm bằng chứng để gán cấu hình.',['Gán E,E vì đồng phân khác không thể có màu.','Đồng phân có cùng kiểu liên hợp vẫn có thể hấp thụ ở các vùng tương tự.'],['Tỷ phần bis chính là tỷ phần E,E.','Phép đo gộp đồng phân không nhận diện tỷ lệ từng cấu hình.']],
 'Nên ghi màu, khoảng nóng chảy và phép định lượng riêng. Muốn phân biệt E,E với dạng khác cần dữ liệu cấu trúc hoặc phương pháp phân tách phù hợp.',
 'Tìm điều phiếu phân tích thật sự tách được.');
 pick(3,'Kiểm tra một báo cáo ngược',`Một báo cáo mới giữ nguyên ${mono} mmol mono và ghi thu được ${f(limit+.5,1)} mmol bis. Vẫn chỉ dùng hai nguồn khung trong sổ ban đầu.`,
 sto(true),'Nhận xét nào kiểm tra đúng báo cáo?',
 ['Có ít nhất một khung carbon bị dùng vượt lượng ban đầu.',['Hợp lý vì số bis chưa lớn hơn trần ban đầu.','Số mono còn lại cũng cần khung. Phải so với trần sau khi trừ mono.'],['Có thể bỏ qua mono vì sản phẩm đích là bis.','Kiểm kê vật chất phải tính mọi nhánh dùng cùng nguồn khung.']],
 `Khi giữ ${mono} mmol mono, trần bis là ${f(limit,1)} mmol. Báo cáo vượt trần 0,5 mmol, phải đối chiếu đơn vị, phép định lượng và hồ sơ đầu vào.`,
 'Cộng mono + bis để kiểm tra khung acetone. Cộng mono + 2 × bis để kiểm tra khung aldehyde.');
}
if(ch===5){
 const n=A(9,12,15),x=n*2/3,w=A(.96,.88,.94),raw=A(.440,.600,.800),max=n*.088,amount=raw*w/.088;
 const picture=(mode,cap)=>V('mechanism',cap,{ch,mode});
 pick(1,'Tách tên ester thành hai phần','Một oxygen của ethanol được đánh dấu bằng ¹⁸O. Ta theo mô hình ester hóa Fischer thông thường, bỏ qua trao đổi đồng vị thứ cấp.',
 picture('sites','Dấu ¹⁸O luôn đi cùng nhánh ethyl trong mô hình. Nhãn này cho biết nguồn gốc nguyên tử.'),
 'Trong ethyl acetate, vị trí nào giữ nhãn?',
 ['O nối C acyl với nhánh ethyl',['O của C=O','Trong mô hình đang xét, O carbonyl đã có từ acid.'],['Nước tạo thành','Phần ethoxy của alcohol đi nguyên vào ester theo nhánh đang theo dõi.']],
 'Liên kết ethyl–O của alcohol được giữ. Liên kết mới nối O này với carbon của phần acetate.',
 'Tìm nguyên tử O nằm giữa nhánh –CH₂CH₃ và tâm C=O.');
 pathQ(4,false);
 phase=1;
 const pts=['Cặp e trên ¹⁸O của alcohol','C acyl đã hoạt hóa','Liên kết π của C=O','O carbonyl mang H⁺','O thuộc OH của acid'];
 trace(2,'Vẽ mũi tên của alcohol','Ta bắt đầu ở carbonyl đã proton hóa. Dấu ¹⁸O nhận diện oxygen của alcohol, còn dấu cộng cho biết điện tích hình thức.',ch,'attack','Vẽ đường đi của cặp electron tạo liên kết mới.',pts,[0,1],
 'Cặp electron của ¹⁸O đi tới carbon acyl. Liên kết mới sẽ là liên kết đơn C–O ở ester sau các bước chuyển proton và loại nước.',
 'Nơi cho là cặp electron trên oxygen có nhãn. Nơi nhận là tâm carbonyl của acid.');
 trace(2,'Giữ carbon đủ tám electron','Để tạo trung gian tứ diện, cặp π carbonyl phải dịch chuyển đồng thời khi alcohol tạo liên kết mới.',ch,'pi','Chọn liên kết xuất phát rồi O nhận cặp electron.',pts,[2,3],
 'O carbonyl đã proton hóa nhận lại cặp π. Trung gian tứ diện có ba nhánh qua oxygen. Sau chuyển proton, một nhánh có thể rời dưới dạng nước.',
 'Mũi tên bắt đầu từ nét π của carbonyl và kết thúc ở O của carbonyl đó.');
 pick(2,'Theo nhãn qua trung gian','Hình biểu diễn trung gian sau các chuyển proton thích hợp. Nhánh –OH₂⁺ có thể rời. Carbonyl tái lập rồi mất proton.',
 picture('tetra','Mô hình rút gọn giữ nguyên nhãn ¹⁸O. Bỏ qua các đường trao đổi đồng vị và các phân tử chuyển proton.'),
 'Đặc điểm nào phù hợp với vai trò của xúc tác?',
 ['Được tái sinh trong chu trình và làm tăng tốc độ đạt cân bằng.',['Làm thay đổi hằng số cân bằng khi giữ nguyên nhiệt độ.','Xúc tác ảnh hưởng động học của cả hai chiều. Hằng số nhiệt động ở cùng nhiệt độ không đổi.'],['Mỗi phân tử ester tiêu thụ vĩnh viễn một đơn vị xúc tác.','Các bước proton hóa được bù bởi bước trả proton trong chu trình.']],
 'Xúc tác tạo con đường có rào cản thấp hơn và được tái sinh. Vị trí cân bằng của cùng hệ ở cùng nhiệt độ do nhiệt động học quyết định.',
 'So điểm bắt đầu và kết thúc của một chu trình đầy đủ.');
 pick(1,'Kiểm lại hai oxygen của ester','Cấu trúc sau cùng giữ nguyên nhãn ¹⁸O. Xét chiều thủy phân theo đường ngược của mô hình này, bỏ qua trao đổi đồng vị và mọi nhánh phụ.',picture('product','Xanh là phần đi cùng ethanol, cam là phần xuất phát từ acid. Hai sản phẩm được vẽ tách rời.'),'Nếu lần ngược đường phản ứng, nhãn ¹⁸O trở về chất nào?', ['Ethanol',['Acetic acid','Liên kết giữa ¹⁸O và ethyl vẫn được giữ trong mô hình đã nêu.'],['Nước','Nước là phần tách ra từ các bước chuyển proton và loại nhóm. Nó không mang nhãn trong sơ đồ này.']], 'Khi lần ngược, nhãn vẫn ở đầu mạch hai carbon của ethanol. Mô hình giả định không có trao đổi đồng vị phụ.','Đọc liên kết nào từ ¹⁸O vẫn giữ nguyên khi ghép và tách.');
 const ice=V('ice','Từ đây dùng bộ số riêng, các chất không gắn nhãn ¹⁸O. Bảng ghi số mmol của hỗn hợp lý tưởng ở thể tích cố định. K giả định = 4. K không có đơn vị.',{n},[['Mốc','Acid','Alcohol','Ester','Nước'],['Đầu',n,n,0,0],['Đổi','−x','−x','+x','+x'],['Cuối',n+' − x',n+' − x','x','x']]);
 dial(3,'Đặt mức tiến triển x','Từ bảng, thương số Q = x²/(n − x)². Hệ đạt cân bằng khi Q bằng K. Kéo x để so hai vế, quan sát cả bốn cột.',
 ice,'Chọn x sao cho Q = 4.',{min:0,max:n,start:1,goal:x,fmt:v=>v+' mmol',below:'Q đang nhỏ hơn 4. Tăng x và nhìn hai cột chất đầu giảm.',above:'Bạn đã qua điểm cân bằng. Nếu chất đầu bằng 0, Q còn không xác định.'},
 `x/(${n} − x) = 2 cho x = ${x} mmol. Nghiệm còn lại của phương trình bình phương không thỏa 0 ≤ x ≤ ${n}.`,
 'Căn bậc hai của 4 là 2. Trong miền có ý nghĩa, x gấp đôi lượng acid còn lại.');
 num(3,'Đo mức chuyển hóa',`Ban đầu có ${n} mmol acid. Ở cân bằng đã đi theo nhánh tạo ester ${x} mmol. Giả sử không có phản ứng phụ.`,
 {...ice,fixed:x},'Tính phần trăm chuyển hóa acid.',pct(x,n),'%',2,
 `X = 100 × ${x}/${n} = ${f(pct(x,n))} %. Số này được tính trước khi tách sản phẩm.`,
 'Chia lượng acid đã chuyển hóa cho lượng acid ban đầu.');
 phase=2;
 pathQ(4,true);
 phaseLayer(4,true,'ester','Đây là số đo của hai pha hỗn hợp.');
 const rich=A(1,2,0),mix=[0,1,2].map(i=>i===rich?A(87,92,89):[51,64,48][i]);
 pick(4,'So ba phân đoạn','Trong hồ sơ phân tích riêng, ba phân đoạn có tỷ phần ester khác nhau. Quan sát thanh thành phần, không dựa vào mùi hoặc chỉ nhìn độ trong.',
 V('fractions','Tỷ phần khối lượng đã hiệu chuẩn. Ba phân đoạn có thể có khối lượng khác nhau. Hồ sơ so sánh độc lập với mẫu cân tiếp theo.',{rich,mix}),
 'Chạm phân đoạn có tỷ phần ester cao nhất.',
 [`Phân đoạn ${rich+1}`,[`Phân đoạn ${(rich+1)%3+1}`,'Tỷ phần trên nhãn này thấp hơn ít nhất một nhãn còn lại.'],[`Phân đoạn ${(rich+2)%3+1}`,'Quan sát chiều dài phần ester trong cả ba thanh.']],
 `Phân đoạn ${rich+1} có ${mix[rich]} % ester. Tỷ phần lớn nhất chưa chắc ứng với khối lượng ester lớn nhất. Cần biết khối lượng từng phân đoạn.`,
 'Tìm số phần trăm lớn nhất trên ba nhãn.');
 massRead(5,A(25.171,21.323,24.616),raw,'liquid','mẫu lỏng thu cuối');
 phase=3;
 isolate(5,raw,w,max,'ethyl acetate','Dùng M ester ≈ 88 g/mol. Trần trên phiếu ứng với chuyển hóa hết lượng acid ban đầu.');
 const split=V('split','Theo cùng cơ sở mmol của một nhánh có hệ số 1. Chỉ tính ester đã được thu vào mẫu, có hiệu chỉnh tỷ phần.',{n,x,amount},[['Acid đầu','Ester đã tạo','Ester thu'],[n+' mmol',x+' mmol',f(raw*w,4)+' g']]);
 num(5,'Định lượng phần thu hồi','Mỗi mmol ester có khối lượng 0,088 g. Hãy tìm phần ester đã tạo thực sự có mặt trong mẫu cuối.',split,
 'Thu hồi ester đã tạo là bao nhiêu phần trăm?',pct(amount,x),'%',2,
 `n thu = ${f(raw*w,4)}/0,088 ≈ ${f(amount,4)} mmol. Thu hồi = 100 × n thu/${x} ≈ ${f(pct(amount,x))} %. Trong ví dụ, hiệu suất tổng ở dạng phân số bằng chuyển hóa nhân thu hồi.`,
 'Đổi gam ester thành mmol. Mẫu số là ester đã hình thành tại cân bằng.',[[pct(amount,n),'Đó là hiệu suất theo lượng đầu. Mẫu số của thu hồi là lượng đã tạo.']]);
 bound(5,max,w);
 phase=4;
 pick(5,'Nếu không thất thoát khi tách','Giả sử hệ vẫn dừng ở cùng thành phần cân bằng, chỉ thay đổi phần ester thu được. Xét trường hợp thu trọn mọi phân tử ester đã hình thành.',split,
 'Hiệu suất tổng tối đa lúc này bằng bao nhiêu?',
 [f(pct(x,n))+' %',['100 %','Đã thu trọn ester hình thành nhưng vẫn còn acid và alcohol ở cân bằng.'],['0 %','Bảng ghi có ester đã tạo.']],
 'Với đúng một nhánh và thu hồi 100 %, hiệu suất tổng bằng phần chuyển hóa. Vẫn không được coi chuyển hóa cân bằng là chuyển hóa toàn phần.',
 'Thay phần thu hồi bằng 1 trong tích chuyển hóa × thu hồi.');
 pick(2,'Hai đường cùng đích','Hai mô hình cùng nhiệt độ, thành phần đầu và hằng số cân bằng. Khác biệt duy nhất là xúc tác. Đường liền và nét đứt dần tiến tới cùng giá trị.',
 V('kinetics','Trục thời gian quy ước. Hai đường minh họa tốc độ tiếp cận, không phải dữ liệu động học thực.',{x}),
 'Nếu chỉ xem một mốc sớm, dễ mắc sai lầm nào?',
 ['Nhầm đường tăng nhanh hơn với cân bằng dịch về sản phẩm.',['Cho rằng hai đường có tốc độ tiếp cận khác nhau.','Hai đường thực sự tiến tới đích với thời gian đặc trưng khác nhau.'],['Nhận ra cần theo dõi cho đến khi ổn định.','Đây là cách giảm nhầm lẫn giữa tốc độ và cân bằng.']],
 'So tốc độ ở thời điểm sớm và giá trị giới hạn là hai phép so khác nhau. Xúc tác rút ngắn thời gian tiến gần cân bằng mà không đổi K trong điều kiện đã cho.',
 'Đặt một vạch đứng ở đầu đồ thị rồi so với đường ngang giới hạn.');
}
if(ch===6){
 const n=A(10,12,8),m0=n*.190,max=n*.154,raw=A(1.155,1.476,.924);
 const picture=(mode,cap)=>V('mechanism',cap,{ch,mode});
 const names=['I','II','III'],pos=A(1,2,0),times=[2,4,6],w=A(.60,.50,.75);
 const ratios=[0,1,2].map(i=>i===pos?w:i===(pos+1)%3?A(.25,.40,.15):A(.15,.10,.10));
 const k=[0,1,2].map(i=>i===pos?A(2,.5,1):i===(pos+1)%3?A(1,1,2):1);
 const areas=ratios.map((v,i)=>Math.round(v*k[i]*100));
 const tt=times[pos],sa=areas.reduce((a,c)=>a+c,0);
 pick(1,'Đếm khung carbon trước','Khung terpin có một vòng sáu cạnh, một methyl và một nhánh có carbon trung tâm gắn hai methyl. Chấm giữa hai công thức tách phần nước kết tinh.',
 picture('sites','Trong công thức khung, mỗi đỉnh không ghi ký hiệu là carbon. Chỉ đếm nguyên tử C.'),
 'Có bao nhiêu carbon trong một đơn vị terpin?',
 ['10',['6','Bạn chỉ vừa đếm carbon trong vòng. Hãy cộng các nhánh.'],['9','Nhánh có hai methyl còn một carbon trung tâm gắn với OH.']],
 'Sáu carbon vòng, một methyl gắn vòng, một carbon trung tâm của nhánh và hai methyl trên nhánh cho tổng 10. Nước kết tinh không góp carbon.',
 'Cộng phần vòng, nhánh methyl và nhánh –C(OH)(CH₃)₂.');
 const hyd=V('hydrate','Khối lượng mol được làm tròn để kiểm tra sổ nguyên tử. Mỗi đơn vị hydrat có một khung terpin.',{m0},[['Terpin hydrat','Terpin khan','Terpineol','Nước'],['190 g/mol','172 g/mol','154 g/mol','18 g/mol']]);
 num(2,'Tính từ đúng dạng cân',`Phiếu ghi ${f(m0,3)} g terpin monohydrat tinh khiết. Mỗi mmol hydrat nặng 0,190 g. Không đổi chéo khối lượng dạng cân và M của dạng khan.`,hyd,
 'Mẫu đầu tương ứng bao nhiêu mmol khung terpin?',n,'mmol',2,
 `n = ${f(m0,3)}/0,190 = ${n} mmol. Dùng 172 g/mol trực tiếp cho mẫu ngậm nước sẽ đánh giá quá cao số khung.`,
 'Dùng số hiệu 190 đi với chính dạng nguyên liệu trên phiếu.',[[m0/.172,'Bạn đang dùng M của terpin khan với khối lượng hydrat.']]);
 num(2,'Phân biệt hai nguồn nước',`Giả sử mỗi khung trong ${n} mmol terpin monohydrat đi theo đúng nhánh tạo một phân tử alcohol. Tính nước mới sinh ra từ biến đổi khung hữu cơ.`,hyd,
 'Khối lượng nước được tạo mới do phản ứng loại?',n*.018,'g',3,
 `Mỗi khung hữu cơ từ 172 xuống 154 g/mol, chỉ sinh thêm một H₂O. Khối lượng nước mới là ${f(n*.018,3)} g. Nước kết tinh có sẵn cũng là ${f(n*.018,3)} g.`,
 'Tách nước sau dấu chấm ra khỏi phép tính số nước sinh mới.',[[n*.036,'Đây là tổng cả nước kết tinh và nước do phản ứng loại.']]);
 phase=1;
 const pts=['Liên kết C₁–O','O của –OH₂⁺','Liên kết C₂–H','Liên kết C₁–C₂','O của alcohol nhánh'];
 trace(3,'Đánh dấu bước rời nhóm','Để xét một nhánh E1, ta bắt đầu từ dạng đã proton hóa tại OH trên vòng. Nhóm rời mang theo cặp electron liên kết. C₁ và C₂ chỉ là nhãn theo dõi trên hình.',ch,'attack',
 'Vẽ mũi tên từ liên kết bị đứt tới nguyên tử giữ cặp electron.',pts,[0,1],
 'Cặp electron C₁–O về O. Nước trung hòa rời và C₁ trở thành tâm carbocation trong mô hình này. Nhánh bên kia vẫn còn nhóm alcohol.',
 'Điểm đầu là liên kết giữa C₁ và nhóm –OH₂⁺, điểm cuối là O của nhóm ấy.');
 trace(3,'Dựng nối đôi trong vòng','Ở khung này C₁ mang điện dương. Một base B nhận proton ở C₂ trong nhánh tạo α-terpineol. Hãy theo dõi cặp electron còn lại của liên kết C₂–H.',ch,'pi',
 'Vẽ đường đi từ liên kết C₂–H tới vị trí tạo liên kết π.', ['C₁ mang điện dương','H gắn với C₂','Liên kết C₂–H','Liên kết C₁–C₂','O của alcohol nhánh'],[2,3],
 'Cặp electron C₂–H tạo phần π của C₁=C₂ trong khi B nhận H⁺. Đây là một nhánh khả dĩ. Khung vòng và nhóm alcohol của nhánh bên vẫn được giữ.',
 'Chọn nét nối tới H rồi nét giữa hai carbon kề nhau của vòng.');
 pick(3,'Một tâm, nhiều đường kết thúc','Ngoài C₂, methyl gắn với C₁ cũng có H ở vị trí kề carbocation. So hai cấu trúc thu được khi lấy proton từ hai vị trí khác nhau.',
 picture('product','Cả hai hình giữ cùng tổng số C, H, O. Đường đậm đánh dấu vị trí nối đôi.'),
 'Chạm cấu trúc α-terpineol của nhánh vừa dựng.',
 ['Nối đôi C₁=C₂ trong vòng',['Nối đôi hướng sang methyl ngoài vòng','Đó là một vị trí nối đôi khác. Cấu trúc vẫn có thể cùng công thức phân tử.']],
 'Nhánh vừa dựng cho α-terpineol có nối đôi trong vòng và nhóm –C(OH)(CH₃)₂. Công thức phân tử C₁₀H₁₈O không xác định duy nhất vị trí nối đôi.',
 'Theo đúng cặp carbon mà cặp electron vừa đi tới.');
 num(5,'Đặt trần cho chất đích',`Phiếu ban đầu có ${n} mmol hydrat. Theo nhánh chính, một khung đầu cho tối đa một khung α-terpineol. Dùng M = 154 g/mol.`,hyd,
 'Tính trần khối lượng α-terpineol.',max,'g',3,
 `Trần ban đầu bằng ${n} × 0,154 = ${f(max,3)} g. Đồng phân khác dùng cùng nguồn khung có thể làm giảm lượng đích thu được.`,
 'Đổi 154 g/mol thành 0,154 g/mmol rồi nhân với số mmol khung ban đầu.');
 phase=2;
 phaseLayer(4,true,'hỗn hợp terpineol');
 massRead(5,A(17.704,16.317,21.403),raw,'liquid','hỗn hợp đã tách');
 const gc=show=>V('gc','GC là sắc ký khí. Thời gian lưu và diện tích pic là số giả định. Dữ liệu chuẩn cùng điều kiện, các pic được tách hoàn toàn.',{pos,areas,times,tt,k,show},show?[['Pic','Thời gian (phút)','Diện tích A','Hệ số k'],...names.map((s,i)=>[s,times[i],areas[i],f(k[i],1)])]:null);
 dial(4,'Gióng đỉnh với chất chuẩn','Đường trên biểu diễn tín hiệu chuẩn α-terpineol. Đường dưới là hỗn hợp của cùng một phương pháp. Di chuyển thước qua đỉnh của chuẩn và pic tương ứng.',
 gc(false),'Chốt thời gian lưu trùng với chuẩn α.',{min:0,max:16,start:1,goal:tt*2,fmt:v=>f(v/2,1)+' phút',below:'Thước còn bên trái đỉnh chuẩn. Tiến sang phải.',above:'Thước đã vượt đỉnh chuẩn. Lùi sang trái.'},
 `Pic ${names[pos]} ở ${f(tt,1)} phút trùng thời gian lưu chuẩn. Trong bài này có dữ liệu xác nhận bổ sung. Với mẫu chưa biết, trùng thời gian lưu một mình chưa loại trừ đồng rửa giải.`,
 'Gióng cùng một hoành độ ở hai đường. Đỉnh cao nhất của mẫu chưa chắc là chất cần tìm.');
 phase=3;
 num(4,'Hiệu chỉnh độ nhạy của detector',`Phép xác nhận độc lập gán pic ${names[pos]} cho α. Trong miền tuyến tính qua gốc, Aᵢ = kᵢmᵢ với mᵢ là lượng theo cùng thang tương đối. Chỉ có ba cấu tử và đã ghi đủ ba pic.`,
 gc(true),'Tìm phần trăm khối lượng α trong mẫu.',100*w,'%',2,
 `Các lượng theo A/k lần lượt bằng ${areas.map((a,i)=>f(a/k[i],1)).join(' · ')}. Tỷ phần α = lượng đã hiệu chỉnh của pic ${names[pos]} chia tổng ba lượng, bằng ${f(w*100)} %.`,
 'Chia diện tích từng pic cho k của chính nó, rồi lấy phần α trên tổng đã chia.',[[pct(areas[pos],sa),'Bạn đang dùng trực tiếp tỷ phần diện tích. Các k khác nhau nên phải hiệu chỉnh.']]);
 isolate(5,raw,w,max,'α-terpineol','Tỷ phần từ ba pic đã hiệu chỉnh.');
 bound(5,max,w);
 phase=4;
 pick(4,'Một cấu tử không có pic','Hồ sơ khác phát hiện phần không bay hơi trong mẫu cân nhưng ba pic GC vẫn giống trước. Không biết phần còn lại nặng bao nhiêu.',
 gc(true),'Có thể nhân tỷ phần chuẩn hóa ba pic với toàn bộ mẫu cân không?',
 ['Chưa đủ dữ kiện để quy sang toàn mẫu.',['Có, vì ba tỷ phần chuẩn hóa luôn cộng thành 100 %.','Chuẩn hóa ba pic chỉ tính trên ba cấu tử đó. Mẫu cân còn chứa phần ngoài GC.'],['Có, vì đã biết thời gian lưu chất chuẩn.','Biết vị trí một pic chưa cho biết khối lượng phần không xuất hiện trên sắc ký đồ.']],
 'Cần biết tỷ lệ khối lượng thuộc ba cấu tử hoặc một phép định lượng tuyệt đối phù hợp. Tín hiệu bị thiếu làm thay đổi cơ sở mẫu số.',
 'Xác định chính xác phần vật chất mà tổng A/k đại diện.');
 pick(5,'Đọc đúng tên của tỷ lệ',`Tỷ phần α trong mẫu cuối là ${f(w*100,1)} %. Chưa có bảng phân tích hỗn hợp trước khi tách hoặc chất đầu còn lại.`,
 V('assay','Hồ sơ chỉ mô tả mẫu đã phân lập và trần theo khung ban đầu.',{raw,w,max,name:'α-terpineol',done:true}),
 'Chỉ tiêu nào còn thiếu dữ kiện để kết luận?',
 ['Độ chọn lọc phản ứng theo số mol khung đã chuyển hóa',['Khối lượng α trong mẫu đã thu','Đã có khối lượng mẫu và tỷ phần khối lượng α.'],['Hiệu suất phân lập α theo hydrat đầu vào','Đã có khối lượng α và trần tính từ hydrat đầu vào.']],
 'Phân lập có thể làm giàu một cấu tử. Tỷ phần α sau tách không tự cho biết phản ứng đã phân phối số khung chuyển hóa vào từng nhánh như thế nào.',
 'Muốn biết độ chọn lọc trước khi tách, cần theo dõi cả quá trình phản ứng và các nhánh khác.');
}
return steps;
}
return {make,chapters,groups,sets,refs,f};
})();

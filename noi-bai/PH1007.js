(()=>{
'use strict';
// PH1007. Số liệu minh họa do người soạn đặt. Tài liệu dẫn cuối mỗi ví dụ giải thích nguyên tắc.
const {add,art,fig,p,ref,txt,left,right,rect,tip,trace,dot,rule,fmt,ink,dim,green,wash,paper,blue,fog,rust,tint,gold,wheat,line}=NOI_BAI;
const S={
 "1.1": [
  [
   "https://jcgm.bipm.org/vim/en/2.16.html",
   "JCGM, VIM 2.16, sai số đo"
  ],
  [
   "https://jcgm.bipm.org/vim/en/2.53.html",
   "JCGM, VIM 2.53, hiệu chính"
  ]
 ],
 "1.2": [
  [
   "https://jcgm.bipm.org/vim/en/2.15.html",
   "JCGM, VIM 2.15, độ chụm"
  ],
  [
   "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty",
   "NIST, TN 1297, phụ lục A"
  ],
  [
   "https://jcgm.bipm.org/vim/en/2.14.html",
   "JCGM, VIM 2.14, độ đúng"
  ]
 ],
 "1.3": [
  [
   "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-3-type-evaluation-standard-uncertainty",
   "NIST, TN 1297, mục 3"
  ],
  [
   "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty",
   "NIST, TN 1297, phụ lục A"
  ]
 ],
 "1.4": [
  [
   "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty",
   "NIST, TN 1297, phụ lục A"
  ],
  [
   "https://www.nist.gov/pml/sensor-science/thermodynamic-metrology/mercury-thermometer-alternatives/mercury-thermometer-5",
   "NIST, Thermocouples"
  ]
 ],
 "2.1": [
  [
   "https://www.physics.smu.edu/scalise/apparatus/caliper/",
   "SMU, Vernier Caliper"
  ],
  "Given data, tr. 2, bài 1",
  "Given data, tr. 2, bài 8"
 ],
 "2.2": [
  [
   "https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy",
   "OpenStax, University Physics 1, mục 14.4"
  ],
  "Given data, tr. 2, bài 1"
 ],
 "3.1": [
  [
   "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums",
   "OpenStax, University Physics 1, mục 15.4"
  ],
  [
   "https://employees.csbsju.edu/cgearhart/courses/physics332/kater.pdf#page=2",
   "CSB/SJU, con lắc thuận nghịch, tr. 1–2"
  ]
 ],
 "3.2": [
  "Given data, tr. 2, bài 2",
  [
   "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums",
   "OpenStax, University Physics 1, mục 15.4"
  ]
 ],
 "4.1": [
  [
   "https://openstax.org/books/university-physics-volume-1/pages/10-7-newtons-second-law-for-rotation",
   "OpenStax, University Physics 1, mục 10.7"
  ],
  [
   "https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law",
   "OpenStax, University Physics 1, mục 5.3"
  ]
 ],
 "5.1": [
  [
   "https://www.nist.gov/pml/sensor-science/thermodynamic-metrology/mercury-thermometer-alternatives/mercury-thermometer-5",
   "NIST, Thermocouples"
  ],
  "Given data, tr. 2, bài 4"
 ],
 "5.2": [
  "Given data, tr. 2, bài 4",
  [
   "https://www.nist.gov/pml/sensor-science/thermodynamic-metrology/mercury-thermometer-alternatives/mercury-thermometer-5",
   "NIST, Thermocouples"
  ]
 ],
 "6.1": [
  [
   "https://openstax.org/books/university-physics-volume-1/pages/6-4-drag-force-and-terminal-speed",
   "OpenStax, University Physics 1, mục 6.4"
  ],
  [
   "https://www.mdpi.com/2624-8174/8/3/65",
   "Physics, 8(3), 65, mô hình bi rơi"
  ]
 ],
 "7.1": [
  [
   "https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits",
   "OpenStax, University Physics 2, mục 10.5"
  ],
  [
   "https://spademos.umn.edu/5F30.60",
   "ĐH Minnesota, minh họa 5F30.60"
  ],
  "Given data, tr. 2, bài 6"
 ],
 "7.2": [
  [
   "https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits",
   "OpenStax, University Physics 2, mục 10.5"
  ],
  [
   "https://spademos.umn.edu/5F30.60",
   "ĐH Minnesota, minh họa 5F30.60"
  ],
  "Given data, tr. 2, bài 6"
 ],
 "8.1": [
  "Given data, tr. 2, bài 7",
  [
   "https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments",
   "OpenStax, University Physics 2, mục 10.4"
  ]
 ],
 "8.2": [
  [
   "https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit",
   "OpenStax, University Physics 2, mục 15.4"
  ],
  [
   "https://openstax.org/books/university-physics-volume-2/pages/15-3-rlc-series-circuits-with-ac",
   "OpenStax, University Physics 2, mục 15.3"
  ]
 ],
 "9.1": [
  [
   "https://openstax.org/books/university-physics-volume-3/pages/1-3-refraction",
   "OpenStax, University Physics 3, mục 1.3"
  ],
  [
   "https://openstax.org/books/university-physics-volume-3/pages/2-3-images-formed-by-refraction",
   "OpenStax, University Physics 3, mục 2.3"
  ],
  "Given data, tr. 2, bài 8"
 ],
 "10.1": [
  [
   "https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses",
   "OpenStax, University Physics 3, mục 2.4"
  ],
  "Given data, tr. 2, bài 9"
 ],
 "10.2": [
  [
   "https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses",
   "OpenStax, University Physics 3, mục 2.4"
  ],
  "Given data, tr. 2, bài 9"
 ],
 "10.3": [
  [
   "https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses",
   "OpenStax, University Physics 3, mục 2.4"
  ],
  "Given data, tr. 2, bài 9"
 ],
 "11.1": [
  [
   "https://openstax.org/books/university-physics-volume-3/pages/4-4-diffraction-gratings",
   "OpenStax, University Physics 3, mục 4.4"
  ],
  "Given data, tr. 2, bài 10"
 ],
 "11.2": [
  [
   "https://openstax.org/books/university-physics-volume-3/pages/4-4-diffraction-gratings",
   "OpenStax, University Physics 3, mục 4.4"
  ],
  "Given data, tr. 2, bài 10"
 ],
 "12.1": [
  [
   "https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law",
   "OpenStax, University Physics 1, mục 5.5"
  ],
  [
   "https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions",
   "OpenStax, University Physics 1, mục 9.2"
  ],
  [
   "https://sim.hcmut.edu.vn/File/De-cuong-mon-hoc-2022/DAI-CUONG/DCMH.PH1007_General%20Physics%20Labs%202022-min.pdf#page=6",
   "ĐHBK TP.HCM, đề cương PH1007 năm 2022, tr. 6"
  ]
 ],
 "13.1": [
  [
   "https://openstax.org/books/university-physics-volume-2/pages/15-3-rlc-series-circuits-with-ac",
   "OpenStax, University Physics 2, mục 15.3"
  ],
  [
   "https://openstax.org/books/university-physics-volume-2/pages/15-5-resonance-in-an-ac-circuit",
   "OpenStax, University Physics 2, mục 15.5"
  ],
  [
   "https://sim.hcmut.edu.vn/File/De-cuong-mon-hoc-2022/DAI-CUONG/DCMH.PH1007_General%20Physics%20Labs%202022-min.pdf#page=6",
   "ĐHBK TP.HCM, đề cương PH1007 năm 2022, tr. 6"
  ]
 ],
 "13.2": [
  [
   "https://openstax.org/books/university-physics-volume-2/pages/15-5-resonance-in-an-ac-circuit",
   "OpenStax, University Physics 2, mục 15.5"
  ],
  [
   "https://openstax.org/books/college-physics-ap-courses-2e/pages/23-12-rlc-series-ac-circuits",
   "OpenStax, College Physics for AP Courses 2e, mục 23.12"
  ],
  [
   "https://sim.hcmut.edu.vn/File/De-cuong-mon-hoc-2022/DAI-CUONG/DCMH.PH1007_General%20Physics%20Labs%202022-min.pdf#page=6",
   "ĐHBK TP.HCM, đề cương PH1007 năm 2022, tr. 6"
  ]
 ],
 "14.1": [
  [
   "https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field",
   "OpenStax, University Physics 2, mục 11.3"
  ],
  [
   "https://sim.hcmut.edu.vn/File/De-cuong-mon-hoc-2022/DAI-CUONG/DCMH.PH1007_General%20Physics%20Labs%202022-min.pdf#page=7",
   "ĐHBK TP.HCM, đề cương PH1007 năm 2022, tr. 7"
  ]
 ],
 "15.2": [
  [
   "https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer",
   "OpenStax, University Physics 2, mục 1.6"
  ],
  [
   "https://sim.hcmut.edu.vn/File/De-cuong-mon-hoc-2022/DAI-CUONG/DCMH.PH1007_General%20Physics%20Labs%202022-min.pdf#page=7",
   "ĐHBK TP.HCM, đề cương PH1007 năm 2022, tr. 7"
  ]
 ]
};
const ask=(s,a)=>'<details class="nb-check"><summary>'+s+'</summary>'+p(a)+'</details>';
const grid=(name,head,rows)=>'<table class="ph1007-bang"><caption>'+name+'</caption><thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
const choose=(label,choices,value=0)=>({label,choices,value});
const fixed=(x,n=2)=>x.toFixed(n).replace('.',',').replace('-','−');
const span=(x,z,y,c=dim)=>rule(x,y,z,y,c,1.8)+rule(x,y-6,x,y+6,c,1.8)+rule(z,y-6,z,y+6,c,1.8);
const tag=(x,y,w,t,c=ink,b=paper,s=19)=>rect(x,y,w,39,b,5,c,1.3)+txt(x+w/2,y+26,t,c,s);

// Mở đầu. Nhận diện số chỉ, bản ghi lặp, độ tản và nguồn chung.
add('PH1007','1.1','Cột nào phải đổi dấu trước khi tính khối lượng?',
 p('Khay đựng mẫu được cân trên máy A. Khay rỗng được cân trên máy B. Hai phiếu giả định đều ghi dấu cộng nhưng tên cột khác nhau. Mỗi phiếu áp dụng tại đúng mức tải đang xét.'),
 ()=>grid('Hai phiếu cùng dùng đơn vị gam',['Lần cân','Số chỉ','Phiếu ghi','Sau sửa'],[
    ['Cả khay và mẫu','62,62','Sai số +0,02','62,60'],['Khay rỗng','12,12','Hiệu chính +0,01','12,13']]),
 ()=>p('Sai số chỉ thị bằng số chỉ trừ giá trị quy chiếu. Máy A đọc cao 0,02 g nên phải trừ. Phiếu B đã ghi số cần cộng, vì thế lấy 12,12 + 0,01. Khối lượng mẫu là <strong>62,60 − 12,13 = 50,47 g</strong>.')+
   ask('Nếu cả hai số chỉ đến từ cùng một cân có sai lệch cộng ổn định nhưng chưa biết, tính được khối lượng mẫu không?','Có. Cùng một lượng b bị trừ khỏi cả hai số nên triệt tiêu trong hiệu. Khối lượng khi đó là 62,62 − 12,12 = 50,50 g. Nếu hệ số thang còn sai thì hiệu vẫn chịu ảnh hưởng của hệ số ấy.'),
 S['1.1']);

add('PH1007','1.2','Sáu dòng nhật ký có phải sáu lần đo?',
 p('Bộ ghi lưu bốn lượt đo thời gian độc lập A, B, C, D. Khi ghép tệp, lượt D xuất hiện ba lần cùng mã. Mỗi phép đo độc lập có độ lệch chuẩn đã biết là 0,20 s.'),
 ()=>{
   const x=i=>48+73*i;
   const chart=txt(230,25,'Mã và số giây trên từng dòng',ink,20)+
     [1.2,1.4,1.6,1.8,1.8,1.8].map((a,i)=>tag(x(i)-31,45,62,['A','B','C','D','D','D'][i],i<3?green:blue,i<3?wash:fog)+txt(x(i),111,fixed(a),ink,19)).join('')+
     [3,4,5].map(i=>tip(x(i),120,x(4),160,blue,2)).join('')+
     txt(x(4),187,'Chỉ một lần D',blue,19)+left(14,163,'A, B, C có ba lần đọc',green,18);
   return art(205,chart,'Ba lần đọc đầu lần lượt 1,20, 1,40, 1,60 giây. Lần D ghi 1,80 giây bị lưu thành ba dòng.');
 },
 ()=>p('Tính trung bình sáu dòng được 1,60 s vì lượt D được tính ba lần. Lấy mỗi mã một lần được <strong>1,50 s</strong>. Độ không đảm bảo chuẩn do phần ngẫu nhiên của trung bình là 0,20 / √4 = 0,10 s. Chép thêm dữ liệu không tạo thêm phép đo.')+
   ask('Nếu sáu mã thật sự khác nhau và ba lần cuối tình cờ có cùng số chỉ thì sao?','Nếu sáu mã thuộc sáu phép đo độc lập, dùng đủ sáu dòng. Trung bình là 1,60 s, thành phần ngẫu nhiên là 0,20 / √6 ≈ 0,082 s. Dù vậy, muốn đánh giá độ đúng còn cần đối chiếu với giá trị quy chiếu.'),
 S['1.2']);

add('PH1007','1.3','Làm tròn ở bước nào thì mất cả độ tản?',
 p('Đồng hồ lưu từng lượt đến 0,01 s. Năm lượt độc lập cho 2,46, 2,48, 2,50, 2,52 và 2,54 s. Tệp xuất có tùy chọn chỉ giữ một chữ số sau dấu phẩy.'),
 ()=>{
   const x=i=>56+i*87;
   const chart=txt(230,24,'Từng số trước khi xuất (s)',ink,20)+[2.46,2.48,2.50,2.52,2.54].map((v,i)=>
      txt(x(i),61,fixed(v),blue,20)+dot(x(i),77,5,blue)+tip(x(i),88,230+(i-2)*12,144,dim,1.9)).join('')+
      tag(120,155,220,'5 lượt cùng ghi 2,5 s',rust,tint,19);
   return art(210,chart,'Năm giá trị khác nhau khi lưu đến phần trăm giây đều thành 2,5 giây khi làm tròn tới phần mười.');
 },
 ()=>p('Trung bình vẫn bằng 2,50 s. Với số gốc, tổng bình phương độ lệch là 2 × (0,04² + 0,02²) = 0,0040 s². Độ lệch chuẩn mẫu s = √(0,0040/4) ≈ 0,0316 s. Độ không đảm bảo chuẩn loại A của trung bình là <strong>s/√5 ≈ 0,014 s</strong>.')+
   p('Nếu chỉ báo thành phần này với hai chữ số có nghĩa, có thể ghi trung bình 2,500 s và uₐ = 0,014 s. Chữ số cuối theo hàng của uₐ. Tệp rút gọn lại cho độ tản bằng 0.')+
   ask('Nếu chỉ còn năm dòng 2,5 s, có thể phục hồi chính xác uₐ không?','Không. Năm số gốc bằng nhau cũng có thể cho tệp ấy, khi đó s tính từ mẫu bằng 0. Cần tìm số trước làm tròn. Ngay cả khi s bằng 0, vẫn phải xét thông tin về dụng cụ.'),
 S['1.3']);

add('PH1007','1.4','Độ dốc có đổi khi cả đường chuẩn cùng dịch lên?',
 p('Hai mốc chênh nhiệt 10 K và 35 K được coi là biết chính xác. Điện áp tương ứng 0,50 mV và 1,50 mV. Mỗi số đọc có phần ngẫu nhiên riêng với độ không đảm bảo chuẩn 0,03 mV. Hai phần này độc lập.'),
 v=>{
  const b=v?0.10:0,x=[81,366],y=e=>192-90*e;
  const chart=left(14,24,'E (mV)',ink,18)+rule(47,40,47,192,dim,1.7)+rule(47,192,430,192,dim,1.7)+
    rule(x[0],y(.5),x[1],y(1.5),dim,2,'5 5')+rule(x[0],y(.5+b),x[1],y(1.5+b),green,3)+
    [.5+b,1.5+b].map((e,i)=>dot(x[i],y(e),5,green)+txt(x[i],y(e)-14,fixed(e),green,20)+txt(x[i],218,[10,35][i]+' K',ink,18)).join('')+
    span(81,366,178,blue)+txt(222,169,'25 K',blue,18)+
    rule(390,y(.5+b),390,y(1.5+b),blue,2)+rule(383,y(.5+b),397,y(.5+b),blue)+rule(383,y(1.5+b),397,y(1.5+b),blue)+right(373,127,'1,00 mV',blue,19);
  return fig(art(232,chart,'Mốc đầu '+fixed(.5+b)+' mV, mốc sau '+fixed(1.5+b)+' mV. Độ tăng luôn bằng 1,00 mV.'),
    v?'Nét đứt là đường cũ. Hai điểm cùng dịch lên 0,10 mV.':'Nối hai mốc ban đầu. Khoảng ngang là chênh nhiệt độ, khoảng đứng là chênh điện áp.');
 },
 v=>p('Độ dốc bằng ('+fixed(1.5+(v ? .10 : 0))+' − '+fixed(.5+(v ? .10 : 0))+') / 25 = <strong>0,040 mV/K</strong>. Một lệch cộng chung triệt tiêu trong hiệu. Hai nhiễu riêng vẫn còn, nên độ không đảm bảo chuẩn của độ dốc là √(0,03² + 0,03²) / 25 ≈ 0,00170 mV/K.')+
   ask('Muốn hạ con số này xuống tối đa 0,001 mV/K thì khoảng cách giữa hai mốc ít nhất là bao nhiêu kelvin nguyên?','Giữ nguyên độ không đảm bảo của từng số đọc. Cần khoảng nhiệt ít nhất √2 × 0,03 / 0,001 ≈ 42,43 K, nên lấy 43 K. Chỉ mở rộng nếu mô hình tuyến tính còn phù hợp trên cả khoảng.'),
 S['1.4'],choose('Vị trí hai mốc điện áp',['Số ban đầu','Cộng cùng 0,10 mV']));

// Bài 1. Đọc ngược từ số hiển thị về khoảng kích thước, rồi chọn thể tích.
add('PH1007','2.1','Hai thước đọc khác nhau có nhất thiết mâu thuẫn?',
 p('Trên một ảnh thước kẹp, mốc 0 của du xích đã qua 6 mm và vạch 17 trùng với một vạch thước chính. Mỗi nấc là 0,02 mm nên số đọc là 6 + 17 × 0,02 = 6,34 mm. Một panme có độ đọc 0,01 mm được dùng để đối chiếu. Tạm xét riêng việc làm tròn gần nhất, cả hai đã chỉnh điểm không.'),
 v=>{
   const mm=v?6.32:6.33,x=a=>67+(a-6.31)*8850;
   const bar=(y,label,a,b,c,bg)=>left(12,y-14,label,ink,19)+right(443,y-14,fixed(a,3)+' – '+fixed(b,3)+' mm',c,18)+
     rect(x(a),y,x(b)-x(a),27,bg,1,c)+dot(x((a+b)/2),y+13.5,4,c);
   const chart=[6.31,6.32,6.33,6.34,6.35].map(a=>rule(x(a),47,x(a),97,line,1,'3 4')+rule(x(a),129,x(a),175,line,1,'3 4')+txt(x(a),198,fixed(a),dim,18)).join('')+
      bar(51,'Thước kẹp',6.33,6.35,green,wash)+bar(135,'Panme',mm-.005,mm+.005,blue,fog)+
      rule(x(6.33),79,x(6.33),164,green,1.7,'4 4')+rule(x(mm+.005),52,x(mm+.005),134,blue,1.7,'4 4')+
      txt(230,234,v?'Hai dải tách nhau':'Có miền chung',v?rust:green,20);
   return fig(art(248,chart,'Thước kẹp có khoảng từ 6,330 đến 6,350 mm. Panme có khoảng từ '+fixed(mm-.005,3)+' đến '+fixed(mm+.005,3)+' mm.'),
     'Hai đầu dải cách số chỉ nửa bước đọc, bỏ qua quy ước làm tròn ở đúng điểm giữa. Chấm giữa là số hiển thị.');
 },
 v=>p('Nửa bước đọc là 0,010 mm ở thước kẹp và 0,005 mm ở panme. '+
   (v?'Giới hạn trên của panme chỉ là 6,325 mm, còn thước kẹp từ 6,330 mm. <strong>Chỉ làm tròn không giải thích được</strong> chênh lệch. Cần tra lại vị trí đo, điểm không và biên dụng cụ.':
   'Ví dụ 6,332 mm có thể làm tròn thành cả 6,34 mm và 6,33 mm tùy bước đọc. Chưa có căn cứ kết luận một trong hai thước hỏng.'))+
   ask('Với số đọc 6,34 và 6,32 mm, nếu đề đã cho hai biên tổng ±0,02 và ±0,01 mm thì còn mâu thuẫn không?','Hai khoảng mới là 6,32 đến 6,36 mm và 6,31 đến 6,33 mm. Chúng giao nhau từ 6,32 đến 6,33 mm. Dùng biên tổng đã cho, không tự cộng thêm nửa bước đọc.'),
 S['2.1'],choose('Số đọc panme',['6,33 mm','6,32 mm']));

add('PH1007','2.2','Một ống, vì sao có hai thể tích chiếm chỗ?',
 p('Trong mô phỏng, ống tròn dài 50 mm, đường kính ngoài 20 mm, lỗ xuyên suốt đường kính 12 mm. Ống ngập hẳn trong chất lỏng. So trường hợp chất lỏng vào đầy lỗ với trường hợp hai đầu có màng kín mỏng, bỏ qua thể tích màng.'),
 ()=>{
   const tube=(x,closed)=>txt(x,27,closed?'Hai đầu kín':'Hai đầu mở',ink,20)+rect(x-95,49,190,111,fog,5)+
     rect(x-71,64,142,17,wash,2,green)+rect(x-71,128,142,17,wash,2,green)+
     (closed?rect(x-71,81,142,47,paper,0)+rule(x-71,63,x-71,146,rust,4)+rule(x+71,63,x+71,146,rust,4)+txt(x,111,'Khoang kín',rust,18):
       tip(x-87,104,x-52,104,blue)+tip(x+87,104,x+52,104,blue)+txt(x,111,'Chất lỏng',blue,17))+
     txt(x,190,closed?'5.000π mm³':'3.200π mm³',closed?rust:green,20);
   return fig(art(206,tube(116,false)+tube(344,true),'Ở ống mở, chỉ hai thành ống chặn chất lỏng. Màng ở hai đầu ống kín chặn thêm phần khoang rỗng.'),
     'Mặt cắt dọc minh họa phần chất lỏng vào được. Các số bên dưới là thể tích chất lỏng bị chiếm chỗ.');
 },
 ()=>p('Bán kính ngoài 10 mm, bán kính lỗ 6 mm. Khi lỗ thông, chỉ phần vật liệu chiếm chỗ, bằng π × (10² − 6²) × 50 = <strong>3.200π mm³</strong>. Khi lỗ kín, cả bao ngoài chiếm chỗ, bằng π × 10² × 50 = <strong>5.000π mm³</strong>. Thể tích vật liệu vẫn giữ nguyên.')+
   ask('Chỉ biết ống mở chiếm 64% thể tích ống kín và đường kính ngoài 20 mm, suy được đường kính lỗ không?','Lỗ chiếm 100% − 64% = 36% tiết diện vì nó xuyên suốt. Tỷ số đường kính bằng √0,36 = 0,6. Vậy lỗ rộng 20 × 0,6 = 12 mm. Nếu lỗ khoan chưa xuyên thì còn cần biết độ sâu.'),
 S['2.2']);

// Bài 2. Điều kiện hai trục liên hợp và cách nhận ra độ trễ của đồng hồ.
add('PH1007','3.1','Hai trục cho cùng nhịp, lấy ngay khoảng giữa chúng được chưa?',
 p('Con lắc dao động góc nhỏ. Hai trục song song, trong mặt cắt vuông góc với trục thì A, B và khối tâm G thẳng hàng. Đặt k² = I<sub>G</sub>/M = 0,10 m², với I<sub>G</sub> là mômen quán tính qua G và M là khối lượng. Trục cách G một đoạn a cho chiều dài tương đương ℓ = a + k²/a.'),
 ()=>{
   const x=z=>154+z*540;
   const row=(y,b)=>left(12,y-40,b<0?'A và B khác phía G':'A và B cùng phía G',ink,19)+
     rule(x(-.22),y,x(.52),y,dim,3)+[[b,'A',green],[0,'G',ink],[.5,'B',blue]].map(([v,n,c])=>
       dot(x(v),y,6,c)+txt(x(v),y-9,n,c,18)).join('')+
     span(x(b),x(.5),y+17,dim)+txt((x(b)+x(.5))/2,y+43,'AB = '+fixed(.5-b)+' m',b<0?green:rust,19);
   return fig(art(253,row(68,-.2)+row(192,.2),'GA bằng 0,20 m và GB bằng 0,50 m trong cả hai hàng. Khoảng AB là 0,70 m khi khác phía và 0,30 m khi cùng phía.'),
     'Hai hình đều có GA = 0,20 m và GB = 0,50 m. Vị trí A đổi phía, khoảng cách GA vẫn giữ nguyên.');
 },
 ()=>p('Thử cả hai trục. Với A, ℓ = 0,20 + 0,10 / 0,20 = 0,70 m. Với B, ℓ = 0,50 + 0,10 / 0,50 cũng bằng 0,70 m. Cùng ℓ nên cùng chu kỳ. Chỉ ở hàng đầu mới có <strong>AB = ℓ</strong>. Ở hàng sau, lấy AB thay ℓ sẽ làm g chỉ còn 3/7 giá trị đúng.')+
   ask('Đặt hai trục cách đều G mỗi bên 0,35 m. Vẫn cùng chu kỳ và AB = 0,70 m. Có dùng AB ngay được không?','Không. Mỗi trục cho ℓ = 0,35 + 0,10 / 0,35 ≈ 0,636 m. Tính đối xứng tự tạo ra cùng chu kỳ. Muốn suy ℓ = AB từ hai chu kỳ bằng nhau, cần hai trục song song ở hai phía G và cách G hai khoảng khác nhau.'),
 S['3.1']);

add('PH1007','3.2','Tổng thời gian luôn dư một lượng, còn tìm được g?',
 p('Sau khi đã kiểm điều kiện thuận nghịch, một bộ ghi thử cho 16,91 s ở 10 chu kỳ và 50,51 s ở 30 chu kỳ. Giả sử mỗi tổng có cùng một khoảng trễ c, nên số chỉ t = NT + c. Hai lượt có cùng chu kỳ T. Dùng khoảng cách giữa hai trục L = 0,700 m.'),
 ()=>grid('Trừ hai dòng để loại khoảng trễ',['Lượt','Số chu kỳ N','Thời gian (s)'],[['Ngắn',10,'16,91'],['Dài',30,'50,51'],['Hiệu',20,'33,60']]),
 ()=>p('Thêm 20 chu kỳ mất 33,60 s nên <strong>T = 1,680 s</strong>. Lấy lượt ngắn kiểm lại, c = 16,91 − 10 × 1,680 = 0,11 s. Lấy π trên máy tính, g = 4π²L/T² ≈ <strong>9,791 m/s²</strong>.')+
   ask('Một lượt 20 chu kỳ ghi 33,77 s. Nếu mỗi tổng chỉ có thêm biên ±0,01 s, ba dòng còn khớp mô hình không?','Vì 20 nằm giữa 10 và 30, thời gian dự kiến là (16,91 + 50,51)/2 = 33,71 s. Biên của trung bình hai đầu tối đa 0,01 s. Thêm biên 0,01 s của lượt giữa chỉ cho phép lệch 0,02 s. Chênh 0,06 s vượt cận ấy. Cần kiểm nhịp, số chu kỳ và giả thiết c cố định.'),
 S['3.2']);

// Bài 3. Tách vật treo và trục quay trước khi ghép phương trình.
add('PH1007','4.1','Lực nào thật sự kéo trục quay?',
 p('Trong một bài tính riêng, quả nặng có khối lượng 0,250 kg đi xuống nhanh dần với gia tốc 0,20 m/s². Dây nhẹ, không giãn, không trượt trên trục bán kính 20 mm. Lấy g = 9,80 m/s². Gọi lực căng là T.'),
 ()=>{
   const chart=txt(104,25,'Xét quả treo',ink,20)+txt(337,25,'Xét trục quay',ink,20)+
     rect(75,104,58,46,fog,5,blue)+txt(104,134,'m',blue,23)+
     tip(104,104,104,47,green,3)+left(119,66,'T',green,21)+tip(104,150,104,208,rust,3)+left(120,205,'mg',rust,20)+
     rule(220,44,220,219,line,1.7)+
     dot(317,121,56,wash,green,2)+dot(317,121,4,green)+span(317,373,121,dim)+txt(345,110,'r',ink,20)+
     rule(373,121,373,198,green,2)+tip(373,122,373,210,green,3)+left(388,204,'T',green,21)+
     trace('M280 61 Q315 37 349 59',dim,2)+tip(342,55,349,59,dim,2,8);
   return fig(art(229,chart,'Trọng lực hướng xuống và lực căng hướng lên trên quả treo. Dây kéo tiếp tuyến xuống ở mép phải của trục.'),
    'Hai hình tách riêng hai vật. Mũi tên T ở hình phải đặt tại nơi dây rời trục. Các mũi tên chỉ hướng.');
 },
 ()=>p('Chọn chiều xuống dương cho quả. Từ mg − T = ma suy ra T = 0,250 × (9,80 − 0,20) = 2,40 N. Mômen do dây là <strong>Tr = 2,40 × 0,020 = 0,048 N·m</strong>. Không trượt nên gia tốc góc α = a/r = 10 rad/s².')+
   ask('Nếu I = 0,0040 kg·m², có mômen cản nào cần tính đến không?','Tổng mômen theo chiều quay chỉ là Iα = 0,040 N·m. Phần còn thiếu để cân bằng phương trình Tr − M<sub>cản</sub> = Iα là 0,048 − 0,040 = 0,008 N·m. Nếu bỏ qua cản, ta sẽ suy I quá lớn.'),
 S['4.1']);

// Bài 4. Nhãn tín hiệu và biên dụng cụ.
add('PH1007','5.1','Tệp đã bù mốc nhiệt đến bước nào?',
 p('Cặp nhiệt trong ví dụ có độ nhạy S = 0,040 mV/K. Gọi T là nhiệt độ đầu đo theo °C. Đầu tham chiếu ở 25 °C, điện áp thô theo mV là E = 0,040(T − 25) + 0,10. Ba dòng dưới đây mô tả một lần đọc ở ba bước xử lý.'),
 ()=>{
    const chart=tag(12,12,176,'Thô · 1,70 mV',blue,fog)+left(221,38,'Còn lệch +0,10 mV',blue,19)+
     tip(100,54,100,94,dim)+left(117,81,'Trừ 0,10 mV',ink,18)+
     tag(12,99,176,'Còn 1,60 mV',green,wash)+left(221,125,'Ứng với T − 25',green,19)+
     tip(100,142,100,182,dim)+left(117,170,'Cộng 0,040 × 25 mV',ink,18)+
     tag(12,187,176,'Đã bù · 2,60 mV',rust,tint)+left(221,213,'Ứng với T so với 0 °C',rust,19);
    return art(241,chart,'Số thô 1,70 mV. Sau trừ lệch 0,10 mV còn 1,60 mV. Quy về đầu tham chiếu 0 độ C được 2,60 mV.');
 },
 ()=>p('Dòng giữa cho chênh nhiệt 1,60 / 0,040 = 40 K, nên T = 25 + 40 = <strong>65 °C</strong>. Dòng cuối đã quy về 0 °C, chỉ chia 2,60 cho 0,040 cũng ra 65 °C. Cộng thêm 25 ở dòng cuối sẽ làm nhiệt độ cao hơn thật 25 °C.')+
   ask('Tệp chỉ ghi 2,60 mV và mất tên cột. Nếu đây là số thô thì nhiệt độ bằng bao nhiêu?','Nếu là số thô, T = 25 + (2,60 − 0,10)/0,040 = 87,5 °C. Nếu đã bù cả lệch lẫn mốc thì T = 65 °C. Muốn chọn phải xem mô tả cột hoặc nhật ký xử lý.'),
 S['5.1']);

add('PH1007','5.2','Máy ghi 0,5% có luôn cho biên nhỏ hơn máy 1,5%?',
 p('Cùng xét số chỉ 2,0 mV. Theo phiếu bài 4, đồng hồ kim có thang 15 mV, cấp 1,5%. Đồng hồ số có thang 200 mV, biên 0,5% trị số đọc cộng 3 nấc, mỗi nấc 0,1 mV.'),
 ()=>grid('Phần đóng góp vào biên điện áp, đơn vị mV',['Máy','Theo phần trăm','Do số nấc','Biên tổng'],[
   ['Kim','0,015 × 15','—','0,225'],['Số','0,005 × 2','3 × 0,1','0,310']]),
 ()=>p('Dấu phần trăm của máy kim đi với <strong>toàn thang</strong>. Ở máy số, riêng ba nấc đã góp 0,300 mV, lớn hơn cả biên 0,225 mV của máy kim. Trong miền 0 đến 15 mV mà cả hai cùng đọc được, biên công bố của máy kim nhỏ hơn theo hai quy tắc này.')+
   ask('Nếu độ nhạy là 0,050 mV/K, máy nào giữ được phần biên do điện áp ở mức tối đa 5 K tại số chỉ trên?','Biên điện áp cho phép là 5 × 0,050 = 0,250 mV. Máy kim góp 0,225 / 0,050 = 4,5 K, máy số góp 0,310 / 0,050 = 6,2 K. Chỉ máy kim đạt riêng phần này. Chưa tính biên của đầu tham chiếu và đường chuẩn.'),
 S['5.2']);

// Bài 5. Cân bằng lực khi tốc độ khác không.
add('PH1007','6.1','Bi đi xuống mà gia tốc hướng lên có được không?',
 p('Trong mô hình riêng, chất lỏng đứng yên. Bi có trọng lượng 8 mN, lực đẩy nổi 2 mN. Ở miền Stokes, lực cản có độ lớn kv với k = 0,30 N·s/m. Xét ba trạng thái riêng, trong cả ba bi đang đi xuống.'),
 v=>{
   const speed=[10,20,30][v],drag=.3*speed,net=6-drag,y=143;
   const chart=left(245,26,'Tốc độ '+speed+' mm/s',ink,20)+
    dot(118,y,27,fog,blue,2)+txt(118,y+6,'Bi',blue,18)+
    tip(118,y+29,118,y+29+8*10,rust,3.2)+left(132,244,'8 mN',rust,19)+
    tip(98,y-21,98,y-21-2*10,blue,3.2,8)+right(85,111,'2 mN',blue,19)+
    tip(138,y-21,138,y-21-drag*10,green,3.2)+left(151,y-19-drag*10+8,drag+' mN',green,19)+
    left(245,65,'Cản ↑',green,20)+left(245,100,'Đẩy nổi ↑',blue,20)+left(245,135,'Trọng lực ↓',rust,20)+
    rule(236,153,439,153,line,1.8)+left(245,184,'Hợp lực',ink,19)+left(245,219,net?Math.abs(net)+' mN '+(net>0?'xuống':'lên'):'0 mN',ink,21);
   return fig(art(269,chart,'Bi đi xuống. Trọng lực 8 mN hướng xuống. Lực nổi 2 mN và lực cản '+drag+' mN hướng lên.'),
     'Mũi tên vẽ theo độ lớn và tách ngang để dễ nhìn. Không dùng hình này để tính mômen.');
 },
 v=>p('Chọn chiều xuống dương. Lực cản theo mN bằng 0,30 nhân với tốc độ theo mm/s. '+
    ['Hợp lực là 8 − 2 − 3 = 3 mN hướng xuống. Bi nhanh dần nên chưa thể dùng vận tốc này làm tốc độ giới hạn.',
     'Hợp lực là 8 − 2 − 6 = 0 mN. Tốc độ 20 mm/s là <strong>tốc độ giới hạn</strong>. Bi tiếp tục chuyển động đều.',
     'Hợp lực là 8 − 2 − 9 = −3 mN. Chẳng hạn bi vừa được truyền vận tốc ban đầu lớn. Bi còn đi xuống nhưng <strong>gia tốc hướng lên</strong>, nên chậm dần.'][v])+
   ask('Ở tốc độ giới hạn, công suất tiêu tán do lực cản có bằng 0 không?','Lực cản có độ lớn 6 mN, tốc độ 0,020 m/s. Công suất tiêu tán là 6 × 0,020 = 0,12 mW. Động năng giữ nguyên vì công của trọng lực bù cả công âm của lực nổi lẫn lực cản.'),
 S['6.1'],choose('Chọn tốc độ đi xuống',['10 mm/s','20 mm/s','30 mm/s'],2));

// Bài 6. Xử lý đường nạp mô phỏng, chỉ dùng số trong ảnh và sổ.
add('PH1007','7.1','Nửa thời gian nạp có đi được nửa đoạn điện áp?',
 p('Trên đồ thị ảo, điện áp tăng từ 55 V đến 75 V, hướng về mức giới hạn 90 V. Hãy thử dự đoán giá trị ở giữa khoảng thời gian ấy. Các số này là thông số mô hình trên màn hình.'),
 ()=>{
   const x=t=>60+327*t,y=u=>196-3.95*(u-55),u=t=>90-35*Math.exp(-Math.log(35/15)*t);
   const curve=Array.from({length:61},(_,i)=>(i?'L':'M')+x(i/60)+' '+y(u(i/60))).join('');
   const chart=left(9,23,'u (V)',ink,18)+[90,75,55].map(v=>right(47,y(v)+6,v,dim,18)+rule(60,y(v),413,y(v),line,1.5,'5 4')).join('')+
     rule(60,y(90),60,y(55),dim,1.6)+rule(60,y(55),413,y(55),dim,1.6)+
     trace(curve,green,3.2)+rule(x(.5),y(55),x(.5),y(u(.5)),blue,1.8,'5 4')+
     [0,.5,1].map((t,i)=>dot(x(t),y(u(t)),5,i===1?blue:green)+txt(x(t),225,['Đầu','Giữa','Cuối'][i],ink,18)).join('')+
     txt(x(.5),105,'67,09 V',blue,20)+rule(x(.5),111,x(.5),y(u(.5))-8,blue,1.6,'4 5')+
     right(405,43,'Mức giới hạn',dim,18);
   return fig(art(240,chart,'Đường nạp đi lên chậm dần từ 55 đến 75 V. Tại nửa thời gian, số chỉ xấp xỉ 67,09 V.'),
    'Trục ngang là thời gian, theo chiều từ trái sang phải. Mỗi khoảng thời gian bằng nhau làm phần điện áp còn thiếu giảm theo cùng tỷ lệ.');
 },
 ()=>p('So với 90 V, phần còn thiếu lúc đầu là 35 V và lúc cuối là 15 V. Gọi phần thiếu ở giữa là x. Với đường nạp mũ, x/35 = 15/x nên x = √(35 × 15) ≈ 22,91 V. Số chỉ ở giữa là <strong>90 − 22,91 = 67,09 V</strong>, cao hơn trung bình cộng 65 V. Phần đầu tăng nhanh hơn phần sau.')+
   ask('Một đồ thị khác vẫn đi từ 55 V về mức 90 V. Nếu mốc giữa là 70 V thì mốc cuối của đoạn nạp là bao nhiêu?','Ở giữa còn thiếu 20 V. Sau một khoảng thời gian bằng vậy, phần thiếu còn 20 × (20/35) ≈ 11,43 V. Mốc cuối là 90 − 11,43 ≈ 78,57 V, với điều kiện chưa chuyển sang nhánh phóng.'),
 S['7.1']);

add('PH1007','7.2','Nhật ký đã bỏ sót một lần chớp?',
 p('Trong mô hình T = KRC, giữ K và R cố định. Tụ chuẩn có chu kỳ 0,80 s. Từ một phép so riêng, Cₓ/C₀ nằm trong khoảng 1,48 đến 1,52. Với tụ X, tệp đánh dấu 14 lần sáng từ đầu tới cuối, cách nhau tổng cộng 16,80 s. Coi hai số thời gian đã cho là chính xác, nhịp chớp đều, không có dấu trùng hay dấu giả.'),
 ()=>grid('Chia 16,80 s cho các số khoảng có thể có',['Số khoảng','Số mốc cần có','Chu kỳ (s)'],[[13,14,'≈ 1,292'],[14,15,'1,200'],[15,16,'1,120']]),
 ()=>p('Chu kỳ của X phải nằm từ 0,80 × 1,48 = 1,184 s đến 0,80 × 1,52 = 1,216 s. Chia 16,80 cho cận trên rồi cận dưới, ta được hai giới hạn xấp xỉ 13,82 và 14,19. Chỉ có <strong>14 khoảng</strong>, tương ứng 15 mốc. Nếu mốc đầu và cuối đều đúng, tệp thiếu một mốc ở giữa.')+
   ask('Có biết mốc bị thiếu nằm ở đâu không? Nếu thời điểm từng dấu còn lưu thì tìm thế nào?','Tổng thời gian chỉ cho biết số khoảng. Nếu nhịp không đổi và chỉ thiếu một mốc, trong các hiệu thời gian liên tiếp sẽ có một khoảng 2 × 1,20 = 2,40 s thay cho 1,20 s. Dấu bị thiếu nằm giữa hai đầu khoảng dài đó.'),
 S['7.2']);

// Bài 7. So sổ Ω với dòng DC, phân biệt dạng sóng với trị hiệu dụng.
add('PH1007','8.1','Mất nhãn tải, số đo DC có giúp nhận lại?',
 p('Xét bộ tải giả định khác với bàn đo. Sổ đã ghi riêng cuộn dây 40,0 Ω và bóng đèn 60,0 Ω trước hai phần DC và AC. Một phép đo DC mất nhãn tải, vẫn còn số đọc 3,00 V và dòng tương ứng. Giữ điện trở không đổi, xét trạng thái ổn định và bỏ qua ảnh hưởng của đồng hồ lên mạch. Dùng biên trên phiếu bài 7.'),
 v=>{
    const i=v?60:75,e=i*.012+.5,a=2955/(i+e),b=3045/(i-e);
    const x=z=>20+14*(z-35);
    const rows=[[39.3,40.7,'Cuộn dây',blue,fog],[59.1,60.9,'Bóng đèn',green,wash],[a,b,'Suy từ DC',rust,tint]];
    const chart=rows.map(([l,h,label,c,bg],j)=>{
      const y=40+j*60;
      return left(16,y-9,label,ink,19)+right(440,y-9,fixed(l)+' – '+fixed(h)+' Ω',c,19)+
        rule(20,y+12,440,y+12,line,1.5)+rect(x(l),y,x(h)-x(l),24,bg,1,c,1.7);
    }).join('')+[35,40,45,50,55,60,65].map(r=>rule(x(r),193,x(r),199,dim,1.5)+txt(x(r),221,r,dim,17)).join('')+
      rule(20,193,440,193,dim,1.5);
    return fig(art(235,chart,'Cuộn có thể từ 39,30 đến 40,70 Ω, bóng từ 59,10 đến 60,90 Ω. Dải DC từ '+fixed(a)+' đến '+fixed(b)+' Ω.'),
      'Ba dải cùng trục điện trở. Giá trị đầu mút hiển thị được làm tròn, phép so dùng số chưa làm tròn.');
 },
 v=>{
    const i=v?60:75,e=.012*i+.5;
    return p('Biên của ôm kế là 1% số đọc cộng 3 × 0,1 Ω. Biên điện áp DC là 0,5% × 3,00 + 3 × 0,01 = 0,045 V. Biên dòng là 1,2% × '+i+' + 5 × 0,1 = '+fixed(e)+' mA.')+
     p('Vì mV/mA = Ω, lấy điện áp thấp chia dòng cao được 2.955/('+i+' + '+fixed(e)+') ≈ '+fixed(2955/(i+e))+' Ω. Đảo hai đầu biên được 3.045/('+i+' − '+fixed(e)+') ≈ '+fixed(3045/(i-e))+' Ω. '+
        (v?'Dải DC <strong>không giao dải nào</strong>. Cần tra đơn vị, tên tải và điều kiện đo trước khi dùng dòng này.':
        'Dải DC <strong>chỉ giao dải của cuộn dây</strong>. Đây là tải duy nhất trong hai tải còn phù hợp với dữ kiện.'))+
     ask('Nếu mất hẳn dòng đo Ω của bóng, có thể dùng phép suy từ DC để thay vào đó không?','Không. Đây là kiểm tra tính phù hợp trên mô hình. Sổ bài 7 cần hai phép đọc Ω độc lập cho đúng hai tải trước các dòng DC và AC. Không được lấy chính số cần kiểm làm mốc đối chiếu.');
 },
 S['8.1'],choose('Dòng DC còn ghi trong sổ',['75,0 mA','60,0 mA']));

add('PH1007','8.2','Điện áp trung bình bằng 0, điện trở có tỏa nhiệt?',
 p('Khác với sóng hình sin của bàn đo, tín hiệu giả định này giữ +4 V trong 1 ms rồi −2 V trong 2 ms và lặp lại. Tải thuần trở có R = 8 Ω. Tìm điện áp không đổi cho cùng công suất trung bình.'),
 ()=>{
   const x=t=>66+119*t;
   const chart=left(15,25,'u (V)',ink,19)+[4,0,-2].map(u=>right(52,120-18*u+6,u===-2?'−2':u,dim,18)+rule(66,120-18*u,423,120-18*u,line,1.6)).join('')+
    rect(x(0),48,119,72,wash,0)+rect(x(1),120,238,36,fog,0)+
    rule(x(0),120,x(3),120,dim,1.7)+rule(x(0),48,x(1),48,green,3.7)+rule(x(1),48,x(1),156,ink,2.2)+rule(x(1),156,x(3),156,blue,3.7)+
    txt(x(.5),83,'+4 V',green,20)+txt(x(2),145,'−2 V',blue,20)+[0,1,2,3].map(k=>txt(x(k),188,k,dim,18)).join('')+
    txt(236,220,'Thời gian trong một chu kỳ (ms)',ink,19);
   return art(235,chart,'Điện áp giữ 4 V trong một phần ba chu kỳ và âm 2 V trong hai phần ba chu kỳ.');
 },
 ()=>p('Trung bình có dấu là (4 × 1 − 2 × 2)/3 = 0 V. Công suất trên điện trở lại theo u²/R. Trung bình của u² bằng (4² × 1 + 2² × 2)/3 = 8 V². Vậy <strong>U hiệu dụng = √8 ≈ 2,83 V</strong>, công suất trung bình bằng 8/8 = 1 W.')+
   p('Chia đỉnh 4 V cho √2 cũng cho đúng con số này do trùng hợp. Quy tắc đó dành cho sóng hình sin có tâm ở 0.')+
   ask('Vẫn +4 V và −2 V nhưng mỗi chu kỳ dài 12 ms, cần giữ mức +4 V trong bao lâu để U hiệu dụng bằng 3 V?','Gọi t là số mili giây ở mức +4 V. Cần 16t + 4(12 − t) = 9 × 12. Giải ra t = 5 ms, còn 7 ms ở mức −2 V. Đỉnh vẫn là 4 V nhưng trị hiệu dụng đã thay đổi.'),
 S['8.2']);

// Bài 8. So dấu thật với vị trí ảnh dưới cùng một mặt phân cách.
add('PH1007','9.1','Vẫn bản ấy, vì sao dấu đáy có thể trông sâu hơn?',
 p('Một bản phẳng dày 12,0 mm, chiết suất 1,50. Dấu nằm ngay ở đáy. Quan sát từ phía trên, chỉ xét tia rất gần pháp tuyến. Vị trí của ảnh thay đổi thế nào khi môi trường ngay trên bản đổi chiết suất?'),
 v=>{
   const n=v?1.2:1,h=12*n/1.5,y=59+15*h;
   const top=132+48*54/(y-59);
   const pic=rect(8,59,444,203,fog,0)+rule(8,59,452,59,dim,2)+
    left(201,35,'Phía trên, n = '+fixed(n),ink)+left(201,89,'Bản, n = 1,50',blue)+
    tip(84,239,84,9,dim,2)+tip(84,239,132,59,green,2.8)+tip(132,59,top,5,green,2.8)+
    rule(132,59,84,y,rust,2.3,'5 4')+dot(84,239,5.5,green)+dot(84,y,6,rust)+
    rule(116,y,168,y,rust,1.7,'3 4')+left(178,y+6,'Ảnh sâu '+fixed(h,1)+' mm',rust,20)+
    rule(97,239,168,239,green,1.7)+left(178,245,'Đáy sâu 12,0 mm',green,20);
   return fig(art(271,pic,'Theo chiều sâu, ảnh cách mặt trên '+fixed(h,1)+' mm. Dấu thật vẫn ở 12,0 mm.'),
    'Kéo dài tia ló về phía sau theo nét đứt. Giao với tia thẳng đứng là ảnh của dấu đáy. Chiều ngang được phóng đại để tách hai tia.');
 },
 v=>p('Gọi i là góc tới từ trong bản và r là góc ló, đều tính từ pháp tuyến. Hai tam giác có cùng bề ngang nên h/h′ = tan r/tan i. Với góc nhỏ, tỉ số này gần bằng sin r/sin i, tức n bản/n ngoài theo định luật khúc xạ.')+
    p(v?'Vậy h′ ≈ 12,0 × 1,20/1,50 = <strong>9,6 mm</strong>. Ánh sáng đổi hướng ít hơn so với khi ló ra không khí. Ảnh nằm gần đáy thật hơn.':
      'Trong không khí, h′ ≈ 12,0 × 1,00/1,50 = <strong>8,0 mm</strong>. Lấy 12,0/8,0 cho ngay 1,50 vì đã biết n ngoài xấp xỉ 1.')+
    ask('Biết h = 12,0 mm và h′ = 9,6 mm, có xác định được chiết suất bản nếu mất nhãn môi trường phía trên?',
        'Hai độ sâu chỉ cho tỉ số 1,25. Cặp 1,25 và 1,00 hay cặp 1,50 và 1,20 đều phù hợp. Cần thêm chiết suất của một môi trường. Nếu hai bên có cùng chiết suất thì h′ = h.'),
 S['9.1'],choose('Môi trường ngay trên mặt bản',['Không khí, n ≈ 1,00','Môi trường giả định, n = 1,20']));

// Bài 9. Cùng quy ước khoảng có dấu cho từng lần tạo ảnh.
add('PH1007','10.1','Màn chỉ đi xa được 80 cm. Ảnh thật có nằm trong tầm?',
 p('Kính hội tụ mỏng có tiêu cự 10 cm. Vật thật ở bên trái. Màn ở bên phải, đi được tới vị trí cách kính 80 cm. Trong mô hình này chỉ cần ảnh thật nằm đúng mặt màn để thấy ảnh rõ.'),
 ()=>{
   const x=u=>62+88*(u-11),y=v=>250-1.8*v;
   const curve=Array.from({length:101},(_,j)=>{const u=11+.04*j;return (j?'L':'M')+x(u)+' '+y(10+100/(u-10))}).join('');
   const chart=left(12,25,'Khoảng ảnh v (cm)',ink)+rect(62,y(80),352,144,wash,0)+
    [0,30,60,80,110].map(v=>right(43,y(v)+6,v,dim,17)+rule(62,y(v),414,y(v),v===80?green:line,1.6,v===80?'5 3':'')).join('')+
    [11,12,13,14,15].map(u=>txt(x(u),273,u,dim,17)+rule(x(u),250,x(u),255,dim,1.8)).join('')+
    rule(62,42,62,250,dim,1.8)+rule(62,250,414,250,dim,1.8)+trace(curve,blue,3)+
    dot(x(11),y(110),5,rust)+left(99,78,'Ngoài tầm',rust,18)+dot(x(12),y(60),5,green)+
    left(175,133,'Trong tầm',green,18)+right(414,96,'Giới hạn màn',green,18)+txt(238,302,'Khoảng vật u (cm)',ink);
   return art(317,chart,'Khi u tăng từ 11 lên 12 cm, v giảm từ 110 xuống 60 cm và đi vào vùng màn có thể tới được.');
 },
 ()=>p('Từ 1/v = 1/f − 1/u suy ra v = 10 + 100/(u − 10), với các độ dài tính bằng cm. Khi u = 12 cm, ảnh ở 60 cm. Đưa vật gần kính thêm 1 cm khiến mẫu số giảm một nửa, ảnh lùi ra 110 cm.')+
    p('Cả hai trường hợp đều có <strong>ảnh thật</strong>. Chỉ một trường hợp nằm trong tầm của màn. Càng gần tiêu điểm ở phía ngoài, thay đổi nhỏ của u càng làm v thay đổi mạnh.')+
    ask('Vật cần cách kính ít nhất bao nhiêu để ảnh thật còn nằm trong tầm? Nếu đọc u theo từng milimét thì chọn mốc nhỏ nhất nào?',
        'Trong miền u lớn hơn 10 cm, v giảm khi u tăng. Đặt v = 80 cm được u = 10 × 80/(80 − 10) ≈ 11,429 cm. Cần u từ 114,29 mm trở lên, nên mốc nguyên nhỏ nhất là 115 mm. Làm tròn về 114 mm sẽ đưa ảnh ra ngoài tầm.'),
 S['10.1']);

add('PH1007','10.2','Ba dòng Bessel, có dòng nào cần đối chiếu lại?',
 p('Cùng một kính hội tụ cho hai vị trí ảnh rõ ở mỗi khoảng vật–màn L. Gọi ℓ là độ dịch giữa hai vị trí kính. Dưới đây là một bản chép giả định ở ba mốc L của bài 9. Liệu cả ba dòng có cho cùng tiêu cự?'),
 ()=>grid('Tất cả độ dài tính bằng mm. Hai cột cuối làm tròn đến 0,1 mm.',
    ['L','ℓ','ℓ²/L','L − ℓ²/L'],[['450','202','90,7','359,3'],['470','238','120,5','349,5'],['490','252','129,6','360,4']]),
 ()=>p('Đổi cách viết công thức Bessel thành <strong>L − ℓ²/L = 4f</strong>. Cột cuối phải gần như không đổi. Chia cột cuối cho 4, hai dòng ngoài cho f ≈ 89,8 và 90,1 mm. Dòng giữa chỉ cho 87,4 mm.')+
    p('Thử giả thuyết f = 90 mm. Tại L = 470 mm, dự đoán ℓ = √[470 × (470 − 360)] ≈ 227,4 mm. Chênh với 238 mm gần 11 mm. Nên xem lại hai tọa độ gốc và điều kiện tạo ảnh. Chưa có căn cứ tự sửa số chép.')+
    ask('Giả sử các L chính xác và mỗi ℓ có thể lệch tối đa 1 mm. Liệu cả ba dòng còn có thể cùng đúng?',
        'Với L cố định, ℓ càng lớn thì 4f càng nhỏ. Ở dòng đầu, giá trị nhỏ nhất của 4f là 450 − 203²/450 ≈ 358,4 mm. Ở dòng giữa, giá trị lớn nhất là 470 − 237²/470 ≈ 350,5 mm. Hai miền đã tách nhau. Biên của ℓ ở đây do bài đặt, không suy trực tiếp từ độ đọc của băng.'),
 S['10.2']);

add('PH1007','10.3','Chùm tia còn gặp nhau sau kính phân kỳ không?',
 p('Nếu thiếu kính thứ hai, hai tia từ kính trước sẽ gặp nhau tại A. Đặt tâm kính thứ hai ở K, trước A một đoạn a. Xét kính mỏng có f = −55 mm do người soạn chọn. Ba khoảng KA theo phiếu bài 9.'),
 j=>{
   const a=[50,55,60][j],K=160,A=K+2*a;
   const rays=[-1,1].map(s=>{
      const h=146+s*50,i=h+s*50*146/(2*a),end=h-s*50*284/2*(1/a-1/55);
      return tip(14,i,K,h,blue,2.7)+rule(K,h,A,146,dim,1.8,'6 5')+tip(K,h,444,end,green,2.8);
   }).join('');
   const chart=rule(9,146,450,146,line,2)+rule(K,39,K,253,rust,3.2)+
    trace('M149 39L160 51L171 39M149 253L160 241L171 253',rust,2.7)+
    rays+dot(K,146,4.5,rust)+dot(A,146,4.5,ink)+right(K-10,138,'K',rust,19)+left(A+10,139,'A',ink,19)+
    left(14,135,'Tia tới',blue,18)+left(331,39,'Tia ló',green,19)+
    span(K,A,256,dim)+txt((K+A)/2,282,a+' mm',ink,18);
   return fig(art(296,chart,'K là tâm kính phân kỳ, A ở bên phải K. '+['Hai tia ló vẫn tiến lại gần nhau.','Hai tia ló song song.','Hai tia ló tách xa nhau.'][j]),
     'Ánh sáng đi từ trái sang phải. Nét đứt cho biết đường đi nếu thiếu kính tại K. Hình phóng đại chiều cao và chỉ vẽ đoạn tia gần kính.');
 },
 j=>p('Vì hai tia tới đang hội tụ về A bên phải nên A là vật ảo của kính tại K. Lấy u = −a. Từ 1/f = 1/u + 1/v được <strong>1/v = 1/a − 1/55</strong>, với độ dài tính bằng mm.')+
    p(['Khi a = 50 mm, 1/v còn dương. Tia ló vẫn hội tụ, tạo ảnh thật ở v = +550 mm, xa hơn A và ngoài khung hình.',
       'Khi a = 55 mm, 1/v = 0. Tia ló song song. Ảnh ở vô cực, không có vị trí màn hữu hạn cho điểm ảnh rõ.',
       'Khi a = 60 mm, 1/v âm. Tia ló phân kỳ. Kéo dài chúng ngược về trái được ảnh ảo ở v = −660 mm.'][j])+
    ask('Với cùng kính f = −55 mm, một ảnh thật cách K đúng 220 mm. Trước khi có kính này, điểm A ở đâu? Điểm hội tụ đã dời bao xa?',
        'Đảo công thức, 1/a = 1/220 + 1/55 = 1/44. A nằm cách K 44 mm về bên phải. Điểm hội tụ dời xa thêm 220 − 44 = 176 mm. Độ dịch này khác khoảng ảnh v đo từ K. Đây là biến thể trên giấy ngoài ba mốc của phiếu.'),
 S['10.3'],choose('Khoảng từ K đến A',['50 mm','55 mm','60 mm']));

// Bài 10. Tách điều kiện có hướng cực đại và điều kiện đọc được trên ảnh.
add('PH1007','11.1','Chọn cách tử để có bậc hai, nhưng không có bậc ba',
 p('Trong mô hình tới vuông góc, dùng ánh sáng có bước sóng 600 nm. Cần bậc hai ở góc nhỏ hơn 90° và bậc ba phải bị loại bởi phương trình cách tử. Mật độ N nào dưới đây thỏa cả hai yêu cầu?'),
 ()=>grid('Giá trị mλ/d cần có cho mỗi bậc m',
    ['N (vạch/mm)','d (nm)','Bậc 2','Bậc 3'],[['500','2.000','0,60','0,90'],['600','≈ 1.667','0,72','1,08'],['900','≈ 1.111','1,08','1,62']]),
 ()=>p('Một milimét có 10⁶ nm nên d = 10⁶/N theo nm. Điều kiện cực đại là sin θ = mλ/d. Số lớn hơn 1 không thể là sin của một góc thực.')+
    p('Cần 2λ nhỏ hơn d và 3λ lớn hơn d, tức d nằm giữa 1.200 và 1.800 nm. Chỉ <strong>600 vạch/mm</strong> thỏa. Nếu 3λ đúng bằng d thì hướng bậc ba sát mặt cách tử, không gặp màn song song ở khoảng cách hữu hạn.')+
    ask('Với cách tử vừa chọn, màn song song cách 500 mm và chỉ rộng 500 mm mỗi bên tính từ tâm. Có thấy bậc hai không?',
        'Bậc hai có sin θ = 0,72 nên x = 500 tan θ = 500 × 0,72/√(1 − 0,72²) ≈ 519 mm. Vạch nằm ngoài màn dù hướng cực đại tồn tại. Mô hình chỉ xét hướng, chưa tính độ sáng.'),
 S['11.1']);

add('PH1007','11.2','Sai lệch dưới 2% ở số giữa có đủ yên tâm?',
 p('Trên một ảnh, hai vệt đối xứng cùng bậc nằm ở 195 và 395 mm. Giả sử mỗi tọa độ có thể lệch độc lập tối đa 1 mm. Khoảng cách vuông góc đến màn L = 500 mm được coi là đúng. Xét riêng sai lệch do dùng tan θ thay sin θ.'),
 ()=>{
   const x=t=>46+(t-98.5)*120,xc=x(500*Math.sqrt(1.02**2-1));
   const pic=left(19,29,'Độ lệch vệt x (mm)',ink,19)+rect(46,88,xc-46,58,wash,0)+rect(xc,88,406-xc,58,tint,0)+
     span(x(99),x(101),65,ink)+txt(x(100),54,'Khoảng có thể',ink,17)+
     txt(152,123,'Trong giới hạn',green,18)+txt(348,123,'Vượt',rust,18)+
     rule(xc,76,xc,153,ink,2.4)+rule(46,146,406,146,dim,1.5)+
     [99,100,101].map(t=>rule(x(t),146,x(t),152,dim)+txt(x(t),175,t,dim,18)).join('')+
     txt(230,210,'Mốc 2% ở x ≈ 100,499 mm',ink,19);
   return art(226,pic,'Khoảng 99 đến 101 mm đi qua mốc sai lệch 2% tại 100,499 mm.');
 },
 ()=>p('Độ lệch một phía x bằng nửa khoảng hai vệt. Nhỏ nhất là (394 − 196)/2 = 99 mm, lớn nhất là (396 − 194)/2 = 101 mm.')+
    p('Tỉ số bước sóng tính gần đúng trên giá trị đúng bằng tan θ/sin θ = √[1 + (x/L)²]. Tại x = 100 mm, kết quả cao khoảng 1,98%. Để không vượt 2%, cần x ≤ 500√(1,02² − 1) ≈ 100,499 mm. Đầu trên 101 mm cho khoảng 2,02% nên <strong>chưa bảo đảm</strong>.')+
    ask('Nếu giữ nguyên số đọc 195 và 395 mm, mỗi tọa độ được phép lệch độc lập tối đa bao nhiêu để bảo đảm điều kiện?',
        'Gọi biên từng tọa độ là b. Khi hai số lệch về hai phía, x lớn nhất là 100 + b. Cần b ≤ 500√(1,02² − 1) − 100 ≈ 0,49876 mm. Biên 0,50 mm vẫn hơi lớn. Có thể dùng ngay sin θ = x/√(L² + x²) để loại riêng sai lệch xấp xỉ.'),
 S['11.2']);

// Bài 11. Một hệ gồm hai xe, đổi ranh giới khi giải thích xung lượng.
add('PH1007','12.1','Xe nhẹ đổi vận tốc nhiều hơn, có chịu lực lớn hơn?',
 p('Hai xe A và B trượt dọc một đường thẳng, chiều dương sang phải. Chúng tiếp xúc trong 0,080 s. Bỏ qua mọi lực ngang khác. Đọc vận tốc ngay trước và sau tương tác trong mô hình sau.'),
 ()=>{
   const car=(x,y,w,c,b,label)=>rect(x,y,w,37,b,6,c,1.8)+dot(x+14,y+38,6,c)+dot(x+w-14,y+38,6,c)+txt(x+w/2,y+25,label,c,18);
   const pic=left(12,28,'Trước',ink)+car(18,83,126,blue,fog,'A · 0,40 kg')+
     car(268,83,156,green,wash,'B · 0,60 kg')+tip(40,68,160,68,blue,3)+txt(100,55,'+0,60 m/s',blue,18)+
     txt(345,58,'Đứng yên',green,18)+
     rule(12,127,448,127,dim,1.6)+left(12,161,'Sau',ink)+car(93,215,126,blue,fog,'A · 0,40 kg')+
     car(291,215,156,green,wash,'B · 0,60 kg')+txt(155,194,'Đứng yên',blue,18)+
     tip(326,199,406,199,green,3)+txt(366,185,'+0,40 m/s',green,18)+rule(12,259,448,259,dim,1.6);
   return fig(art(277,pic,'Xe A nặng 0,40 kg giảm từ 0,60 m/s về 0. Xe B nặng 0,60 kg tăng từ 0 lên 0,40 m/s.'),
     'Độ dài mũi tên theo vận tốc. Hình chỉ minh họa hai trạng thái, không dùng để đo khoảng cách.');
 },
 ()=>p('Xét riêng từng xe. Xung lượng là độ biến thiên động lượng mΔv. Xe A nhận 0,40 × (0 − 0,60) = −0,24 N·s. Xe B nhận 0,60 × (0,40 − 0) = +0,24 N·s. Chia cho cùng 0,080 s được <strong>lực trung bình −3 N và +3 N</strong>.')+
    p('Theo định luật III, hai lực tiếp xúc đặt trên hai xe, đối nhau ở từng thời điểm. Xe nhẹ đổi vận tốc nhiều hơn vì cùng độ lớn xung lượng được chia cho khối lượng nhỏ hơn. Khi xét cả hai xe, nội lực triệt tiêu trong tổng. Sau khi rời nhau, mỗi xe giữ vận tốc vừa có.')+
    ask('Nếu B được ghi là +0,50 m/s sau tương tác và mọi số khác giữ nguyên, cần xung lượng từ bên ngoài bằng bao nhiêu?',
        'Động lượng cả hệ tăng từ 0,24 lên 0,30 kg·m/s. Nếu số đúng, cần xung lượng ngoài +0,06 N·s, trái với giả thiết ban đầu. Phải xem lại biên hệ và các số đọc. Chênh lệch này chưa đủ để bác định luật III.'),
 S['12.1']);

// Bài 12. Đọc dấu của lệch pha và đặt giới hạn từ các điểm quét thưa.
add('PH1007','13.1','Hai tần số cho cùng dòng. Tần số nào ở phía dưới đỉnh?',
 p('Trong mô phỏng RLC nối tiếp, nguồn hình sin có điện áp hiệu dụng 2,70 V và điện trở tổng là 27 Ω. Hai nhãn 400 Hz và 1.600 Hz đã rời khỏi bảng. Cả hai cho 60 mA hiệu dụng. Còn lại hai đồ thị trong một chu kỳ của từng tín hiệu.'),
 ()=>{
   const x=t=>100+336*t;
   const wave=(y,phi,c,d='')=>trace(Array.from({length:101},(_,i)=>(i?'L':'M')+x(i/100)+' '+(y-34*Math.sin(2*Math.PI*i/100+phi))).join(''),c,2.8,d);
   const pic=rule(21,24,59,24,dim,2.5,'6 5')+left(70,30,'Áp nguồn',dim,18)+rule(260,24,298,24,blue,2.8)+left(309,30,'Dòng',blue,18)+
    [0,1].map(i=>{
       const y=94+109*i,phi=(i?-1:1)*Math.atan(36/27);
       return rule(100,y,436,y,line,1.8)+rule(100,y-43,100,y+43,dim,1.6)+left(26,y+6,i?'B':'A',ink,21)+
        wave(y,0,dim,'6 5')+wave(y,phi,blue)+dot(100,y-34*Math.sin(phi),4.5,blue);
    }).join('')+
    left(91,271,'0',dim,17)+txt(268,271,'½ chu kỳ',dim,17)+right(446,271,'1 chu kỳ',dim,17);
   return fig(art(286,pic,'Khi áp nguồn qua 0 theo chiều tăng, dòng ở A dương và ở B âm. Dòng A sớm pha, B trễ pha.'),
     'Mỗi sóng được chia cho biên độ của chính nó. Bắt đầu mỗi hàng tại lúc điện áp nguồn đi từ âm sang dương.');
 },
 ()=>p('Ở hàng A, dòng đã dương lúc áp vừa lên 0. Dòng sớm pha, dung kháng lớn hơn cảm kháng. Khi tăng tần số thì dung kháng giảm và cảm kháng tăng. Do đó <strong>A là 400 Hz</strong>, dưới cộng hưởng. Dòng ở B trễ pha, ứng với 1.600 Hz.')+
    p('Độ lớn tổng trở cả hai lần đều là 2,70/0,060 = 45 Ω. Hiệu hai kháng có độ lớn √(45² − 27²) = 36 Ω. Bình phương khi tính tổng trở làm mất dấu của hiệu này.')+
    ask('Biết thêm ở 400 Hz, cảm kháng là 12 Ω. Tìm tần số cộng hưởng và dòng tại đó.',
        'Ở 400 Hz, dung kháng là 12 + 36 = 48 Ω. Tăng tần số gấp đôi đưa cả hai về 24 Ω, vì một bên nhân hai và bên kia chia hai. Vậy f₀ = 800 Hz. Khi ấy chỉ còn 27 Ω trong tổng trở, dòng hiệu dụng đạt 2,70/27 = 0,100 A.'),
 S['13.1']);

add('PH1007','13.2','Thiếu đúng hai mốc nửa công suất, còn kết luận được gì?',
 p('Một bảng quét khác xác nhận đỉnh dòng hiệu dụng 100,0 mA tại 1.000 Hz. Hai sườn liên tục, mỗi sườn chỉ cắt mức cần tìm một lần. Điện trở và điện áp hiệu dụng giữ nguyên. Dùng các điểm đã cho để khoanh khoảng, chưa khớp phương trình mạch.'),
 ()=>grid('Các số mô phỏng đã làm tròn tới 0,1 mA',
    ['f (Hz)','I (mA)','So với ngưỡng'],[['880','61,5','Dưới'],['920','76,8','Trên'],['1.000','100,0','Đỉnh'],['1.080','79,2','Trên'],['1.140','60,6','Dưới']]),
 ()=>p('Vì P = I²R nên nửa công suất ứng với 100/√2 ≈ 70,71 mA. Mốc thấp nằm giữa 880 và 920 Hz, mốc cao giữa 1.080 và 1.140 Hz.')+
    p('Hai đầu gần nhau nhất cho cận dưới 1.080 − 920 = 160 Hz. Hai đầu xa nhau nhất cho cận trên 1.140 − 880 = 260 Hz. Vậy băng thông <strong>lớn hơn 160 và nhỏ hơn 260 Hz</strong>. Khi lấy Q = 1.000/Δf phải đảo hai cận, nên Q nằm giữa 1.000/260 ≈ 3,846 và 1.000/160 = 6,25, không lấy hai đầu.')+
    ask('Nếu chấp nhận nối thẳng từng đoạn theo I, hai mốc xấp xỉ bao nhiêu? Có thể gọi đó là số đo trực tiếp không?',
        'Sườn trái cho 880 + 40 × (70,71 − 61,5)/(76,8 − 61,5) ≈ 904,1 Hz. Sườn phải cho 1.080 + 60 × (79,2 − 70,71)/(79,2 − 60,6) ≈ 1.107,4 Hz. Lấy hiệu được khoảng 203,3 Hz, suy ra Q ≈ 4,92. Đây là ước lượng nội suy. Nối theo I² có thể cho mốc khác.'),
 S['13.2']);

// Bài 13 là phương án A. Phân biệt hai cách suy điện tích riêng.
add('PH1007','14.1','Đường tròn lớn gấp đôi, thời gian quay có dài gấp đôi?',
 p('Trong hai ảnh mô phỏng, cùng loại hạt bay vuông góc với từ trường đều B = 2,00 mT. Chỉ có lực từ trong vùng quay. Cả hai lượt đều mất 71,4 ns từ lần qua mốc thứ nhất tới lần thứ năm, mỗi vòng qua mốc đúng một lần theo chiều đã vẽ.'),
 ()=>{
   const orbit=(x,r,c,s)=>{
      const y=108;
      return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="2.7"/>'+
        tip(x-17,y-r,x+18,y-r,c,2.9)+dot(x,y-r,4.5,c)+rule(x,y,x+r,y,c,2.2)+dot(x,y,3.7,c)+
        txt(x,217,s,c,19);
   };
   const time=[0,1,2,3,4].map(i=>dot(50+i*90,251,4.4,ink)+txt(50+i*90,281,i+1,dim,18)).join('');
   const pic=orbit(98,40,blue,'r = 5 mm')+orbit(327,80,green,'r = 10 mm')+
      txt(98,40,'Mốc',ink,18)+rule(98,48,98,60,dim,1.6)+
      span(50,410,251,dim)+time+txt(230,313,'5 lần qua mốc, 4 khoảng',ink,19);
   return fig(art(328,pic,'Hai quỹ đạo bán kính 5 và 10 mm. Mỗi quỹ đạo có mốc tại điểm cao nhất. Năm lần qua mốc cùng chiều tạo bốn chu kỳ.'),
     'Mũi tên chỉ chiều quay, r là bán kính đã biết. Phương án A trên bàn đo dùng mốc của đường đặc tuyến và quy ước hình học riêng.');
 },
 ()=>p('Năm lần qua mốc cho bốn vòng. Cả hai có T = 71,4/4 = 17,85 ns. Trong cùng thời gian, hạt trên đường tròn lớn đi quãng đường gấp đôi nên tốc độ cũng gấp đôi.')+
    p('Lực từ đóng vai trò hướng tâm. Từ |q|vB = mv²/r và v = 2πr/T, bán kính triệt tiêu. Lấy <strong>|q|/m = 2π/(BT) ≈ 1,76 × 10¹¹ C/kg</strong> với B = 0,00200 T và T = 17,85 × 10⁻⁹ s. Chỉ độ dài chu kỳ chưa cho biết dấu điện tích.')+
    ask('Nếu hai lượt đều tăng tốc từ nghỉ bằng hiệu điện thế có độ lớn U trước khi vào vùng quay, U ở lượt bán kính lớn gấp mấy lần?',
        'Khi toàn bộ công điện chuyển thành động năng, |q|U = mv²/2. Tốc độ gấp đôi nên U phải gấp bốn. Trong vùng chỉ còn từ trường, lực luôn vuông góc với vận tốc, chỉ đổi hướng chuyển động.'),
 S['14.1']);

// Bài 14 là phương án B. Kiểm hệ số trước khi suy số mũ.
add('PH1007','15.2','Độ dốc khoảng 3,45 đã đủ để bác số mũ bốn?',
 p('Mô phỏng cho tín hiệu y ứng với công suất phát toàn phần P, đã tách phần nền và trừ lệch gốc. Giả sử y = gP, với g là độ nhạy có thể đổi giữa các lượt. Trong mỗi lượt, cùng kênh đó còn đọc một nguồn chuẩn phát công suất không đổi.'),
 ()=>grid('Tín hiệu không đơn vị sau khi chia từng cột cho số đầu cột',
    ['T vật (K)','Tín hiệu vật','Tín hiệu chuẩn'],[['400','1','1'],['500','2,1973','0,90'],['600','4,0500','0,80']]),
 ()=>p('Nếu chỉ dùng hàng đầu và hàng cuối của tín hiệu vật, số mũ biểu kiến là ln(4,05)/ln(600/400) ≈ 3,45. Nhưng cùng một chuẩn mà máy chỉ còn đọc 80%. Tỉ số độ nhạy ở hai lượt là 0,80.')+
    p('Chia tín hiệu vật cho tín hiệu chuẩn ở từng hàng để khử g. Tỉ số công suất phát cuối trên đầu là <strong>4,05/0,80 = 5,0625 = 1,5⁴</strong>. Hàng giữa cũng cho 2,1973/0,90 ≈ 2,4414 ≈ 1,25⁴. Các điểm phù hợp quy luật lũy thừa bốn khi hệ số phát xạ và diện tích không đổi.')+
    ask('Nếu số của chuẩn luôn là 1 nhưng số của vật vẫn như bảng, có đủ dữ kiện để quy riêng cho hệ số phát xạ không?',
        'Khi kênh vẫn tuyến tính, độ nhạy không đổi. Trong mô hình P = εσAT⁴, tỉ số tích εA ở lượt cuối so với đầu là 4,05/5,0625 = 0,80. Chỉ khi biết A giữ nguyên mới suy được ε giảm 20%. Cũng cần kiểm tra nhiệt độ và phần nền.'),
 S['15.2']);
})();

(()=>{
'use strict';
// IM1023. Số liệu minh họa do người soạn đặt. Tài liệu dẫn cuối mỗi ví dụ giải thích nguyên tắc.
const {add,art,fig,p,ref,txt,left,right,rect,tip,trace,dot,rule,fmt,ink,dim,green,wash,paper,blue,fog,rust,tint,gold,wheat,line}=NOI_BAI;
const S={
 "1.1": [
  [
   "https://pressbooks.bccampus.ca/fundamentalsbusiness/chapter/opsmanagement/",
   "BCcampus, Fundamentals of Business, ch. 13"
  ],
  [
   "https://online.stat.psu.edu/stat200/Lesson02",
   "Penn State, STAT 200, bài 2"
  ]
 ],
 "1.2": [
  [
   "https://www.bls.gov/opub/hom/msp/concepts.htm",
   "BLS, Productivity, mục Concepts"
  ]
 ],
 "1.3": [
  [
   "https://ruby.fgcu.edu/Courses/ekirche/MSci/modules/6603/m1_notes.htm",
   "FGCU, Decision Analysis, mục Expected Value"
  ]
 ],
 "2.1": [
  [
   "https://openstax.org/books/entrepreneurship/pages/10-1-launching-the-imperfect-business-lean-startup",
   "OpenStax, Entrepreneurship, mục 10.1"
  ]
 ],
 "2.2": [
  [
   "https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars",
   "OpenStax, Managerial Accounting, mục 3.2"
  ],
  [
   "https://openstax.org/books/entrepreneurship/pages/10-1-launching-the-imperfect-business-lean-startup",
   "OpenStax, Entrepreneurship, mục 10.1"
  ]
 ],
 "3.1": [
  [
   "https://otexts.com/fpp3/intro.html",
   "Hyndman và Athanasopoulos, mục 1.3"
  ]
 ],
 "3.3": [
  [
   "https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/open/download?type=pdf#page=93",
   "Fanshawe, Fundamentals of Operations Management, tr. 93–94"
  ]
 ],
 "3.4": [
  [
   "https://otexts.com/fpp3/regression.html",
   "Hyndman và Athanasopoulos, mục 7.2"
  ]
 ],
 "3.5": [
  [
   "https://otexts.com/fpp3/toolbox.html",
   "Hyndman và Athanasopoulos, mục 5.8"
  ]
 ],
 "4.1": [
  [
   "https://www.egr.msu.edu/classes/ece480/capstone/s17/3A_MSU_QFD_08.pdf#page=16",
   "Michigan State, QFD, tr. 16–19"
  ]
 ],
 "4.2": [
  [
   "https://service-manual.ons.gov.uk/content/numbers/percentages",
   "Office for National Statistics · Phần trăm và điểm phần trăm"
  ],
  [
   "https://www.nasa.gov/reference/2-0-fundamentals-of-systems-engineering/",
   "NASA, Systems Engineering Handbook, mục 2.4"
  ]
 ],
 "4.3": [
  [
   "https://communitycolleges.wy.edu/sites/default/files/2023-10/Math-for-Manufacturing.pdf#page=34",
   "Math for Manufacturing, tr. 34"
  ]
 ],
 "5.1": [
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/dcf4056308c4f06358bf2abc71d16f1d_MIT2_854F16_MultiplePart.pdf#page=8",
   "S. Gershwin, Setups, tr. 8–10"
  ],
  [
   "https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/open/download?type=print_pdf#page=305",
   "Fanshawe, Fundamentals of Operations Management, tr. 305"
  ]
 ],
 "5.2": [
  [
   "https://utw11041.utweb.utexas.edu/ORMM/omie/design/unit/layout/evaluation.html",
   "UT Austin, Facility Layout, mục Distance"
  ]
 ],
 "5.3": [
  [
   "https://user.engineering.uiowa.edu/~dbricker/working_papers/ALB1_Model.pdf#page=1",
   "ĐH Iowa, Assembly Line Balancing, tr. 1"
  ]
 ],
 "6.1": [
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/dcf4056308c4f06358bf2abc71d16f1d_MIT2_854F16_MultiplePart.pdf#page=8",
   "S. Gershwin, Setups, tr. 8–10"
  ]
 ],
 "6.2": [
  [
   "https://openstax.org/books/principles-managerial-accounting/pages/2-2-identify-and-apply-basic-cost-behavior-patterns",
   "OpenStax, Managerial Accounting, mục 2.2"
  ]
 ],
 "6.3": [
  [
   "https://openstax.org/books/principles-managerial-accounting/pages/3-5-calculate-and-interpret-a-companys-margin-of-safety-and-operating-leverage",
   "OpenStax, Managerial Accounting, mục 3.5"
  ],
  [
   "https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars",
   "OpenStax, Managerial Accounting, mục 3.2"
  ]
 ],
 "6.4": [
  [
   "https://openstax.org/books/principles-managerial-accounting/pages/10-3-evaluate-and-determine-whether-to-make-or-buy-a-component",
   "OpenStax, Managerial Accounting, mục 10.3"
  ],
  [
   "https://riot.ieor.berkeley.edu/Applications/Scheduling/algorithms.html",
   "UC Berkeley, RIOT, Scheduling Algorithms"
  ]
 ],
 "7.1": [
  [
   "https://www.open.edu/openlearn/mod/oucontent/view.php?id=116404&section=9",
   "The Open University, Capacity and Demand Management, mục 9"
  ],
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/dcf4056308c4f06358bf2abc71d16f1d_MIT2_854F16_MultiplePart.pdf#page=8",
   "S. Gershwin, Setups, tr. 8–10"
  ]
 ],
 "7.2": [
  [
   "https://utw11041.utweb.utexas.edu/ORMM/supplements/units/inventory/inventory.pdf#page=35",
   "UT Austin, Inventory Theory, tr. 34–35"
  ]
 ],
 "7.3": [
  [
   "https://www.open.edu/openlearn/mod/oucontent/view.php?id=116404&section=9",
   "The Open University, Capacity and Demand Management, mục 9"
  ],
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/dcf4056308c4f06358bf2abc71d16f1d_MIT2_854F16_MultiplePart.pdf#page=8",
   "S. Gershwin, Setups, tr. 8–10"
  ]
 ],
 "7.4": [
  [
   "https://www.bls.gov/opub/hom/msp/concepts.htm",
   "BLS, Productivity, mục Concepts"
  ],
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/dcf4056308c4f06358bf2abc71d16f1d_MIT2_854F16_MultiplePart.pdf#page=8",
   "S. Gershwin, Setups, tr. 8–10"
  ]
 ],
 "8.1": [
  [
   "https://ocw.mit.edu/courses/16-660j-introduction-to-lean-six-sigma-methods-january-iap-2012/f044431285fe865dd395b27f5d3c83ce_MIT16_660JIAP12_1-3part2.pdf#page=13",
   "MIT, Lean Thinking II, tr. 13"
  ]
 ],
 "8.2": [
  ["https://openlibrary-repo.ecampusontario.ca/jspui/bitstream/123456789/2312/2/Fundamentals-of-Operations-Management-1724770083.pdf#page=277","Fundamentals of Operations Management · EOQ"],
  [
   "https://www.columbia.edu/~gmg2/4000/pdf/lect_02.pdf#page=3",
   "G. Gallego, IEOR 4000, tr. 1–3"
  ]
 ],
 "8.3": [
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/dcf4056308c4f06358bf2abc71d16f1d_MIT2_854F16_MultiplePart.pdf#page=8",
   "S. Gershwin, Setups, tr. 8–10"
  ],
  [
   "https://www.columbia.edu/~gmg2/4000/pdf/lect_02.pdf#page=3",
   "G. Gallego, IEOR 4000, tr. 1–3"
  ]
 ],
 "8.5": [
  [
   "https://online.stat.psu.edu/stat414/Lesson24",
   "Penn State, STAT 414, mục 24.3"
  ],
  [
   "https://web.mit.edu/course/2/2.810/www/files/readings/King_SafetyStock.pdf#page=2",
   "P. L. King, Crack the Code, tr. 2"
  ]
 ],
 "9.1": [
  [
   "https://utw11041.utweb.utexas.edu/ORMM/omie/computation/unit/mrp_add/mrp_formulas.html",
   "UT Austin, MRP Formulas, Part Form"
  ],
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf#page=14",
   "S. Gershwin, MRP, tr. 14–16"
  ]
 ],
 "9.2": [
  [
   "https://utw11041.utweb.utexas.edu/ORMM/omie/computation/unit/mrp_add/mrp_formulas.html",
   "UT Austin, MRP Formulas, Part Form"
  ]
 ],
 "9.3": [
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf#page=14",
   "S. Gershwin, MRP, tr. 14–16"
  ],
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf#page=23",
   "S. Gershwin, MRP, tr. 23–25"
  ],
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/dcf4056308c4f06358bf2abc71d16f1d_MIT2_854F16_MultiplePart.pdf#page=8",
   "S. Gershwin, Setups, tr. 8–10"
  ]
 ],
 "9.4": [
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf#page=23",
   "S. Gershwin, MRP, tr. 23–25"
  ],
  [
   "https://utw11041.utweb.utexas.edu/ORMM/omie/computation/unit/mrp_add/mrp_formulas.html",
   "UT Austin, MRP Formulas, Part Form"
  ]
 ],
 "10.1": [
  [
   "https://web-static.stern.nyu.edu/om/faculty/pinedo/book2/downloads/Nottingham/02_intro%20to%20sch.pdf#page=4",
   "Nottingham, Automated Scheduling, tr. 3–4"
  ],
  [
   "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/dcf4056308c4f06358bf2abc71d16f1d_MIT2_854F16_MultiplePart.pdf#page=8",
   "S. Gershwin, Setups, tr. 8–10"
  ]
 ],
 "10.2": [
  [
   "https://riot.ieor.berkeley.edu/Applications/Scheduling/algorithms.html",
   "UC Berkeley, RIOT, Scheduling Algorithms"
  ],
  [
   "https://web-static.stern.nyu.edu/om/faculty/pinedo/book2/downloads/Nottingham/02_intro%20to%20sch.pdf#page=4",
   "Nottingham, Automated Scheduling, tr. 3–4"
  ]
 ]
};
const ask=(s,a)=>'<details class="nb-check"><summary>'+s+'</summary>'+p(a)+'</details>';
const grid=(name,head,rows)=>'<table class="im1023-bang"><caption>'+name+'</caption><thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
const choose=(label,choices,value=0)=>({label,choices,value});

// Chương 1. Từ từng đơn đến quyết định của cả xưởng.
add('IM1023','1.1','Có mấy đơn vừa đúng mẫu vừa đúng hẹn?',
 p('Tổ in nhận 12 đơn. Sổ kiểm mẫu báo 10 đơn đúng mẫu. Sổ giao hàng báo 9 đơn đúng hẹn. Hai sổ cùng theo dõi 12 đơn ấy nhưng chưa ghép mã. Thử xếp hai nhóm đơn theo hai cách.'),
 ()=>{
   const example=(y,n,label)=>{
      const row=(Y,name,start,size,c)=>left(10,Y+6,name,ink,18)+Array.from({length:12},(_,j)=>{
        const x=133+j*27,active=j>=start&&j<start+size;
        return active?dot(x,Y,9,c):rule(x-7,Y,x+7,Y,dim,2.2);
      }).join('');
      return left(10,y,label,ink,20)+row(y+32,'Đúng mẫu',0,10,green)+row(y+62,'Đúng hẹn',n,9,blue);
   };
   return fig(art(230,example(27,3,'Ít nhất · 7 đơn đạt cả hai')+rule(10,113,450,113,line,1.5)+example(144,0,'Nhiều nhất · 9 đơn đạt cả hai'),
    'Hai cách ghép mã cùng cho 10 đơn đúng mẫu và 9 đơn đúng hẹn. Số đơn có hai chấm cùng cột có thể là 7 hoặc 9.'),
    'Mỗi cột là một đơn. Chấm là đạt, gạch là chưa đạt. Đếm cột có hai chấm.');
 },
 ()=>p('Chỉ có 2 đơn sai mẫu. Dù cả hai nằm trong 9 đơn giao đúng hẹn, vẫn còn 9 − 2 = 7 đơn đạt cả hai. Nếu cả 9 đơn đúng hẹn đều đúng mẫu thì có 9. Muốn biết chính xác, phải <strong>ghép hai sổ theo mã đơn</strong>.')+
   ask('Nếu sổ đầu ghi 10 trong 12 chiếc đúng mẫu, còn sổ sau vẫn ghi theo đơn, có dùng ngay khoảng 7 đến 9 không?','Chưa được. Cần biết mỗi chiếc thuộc đơn nào, sổ kiểm có đủ các chiếc của từng đơn không và điều kiện để cả đơn đạt. Hai mẫu số cùng bằng 12 chưa bảo đảm hai sổ đang đếm cùng đối tượng.'),
 S['1.1']);

add('IM1023','1.2','Cả hai nhóm đều làm nhanh hơn, sao năng suất chung giảm?',
 p('Hai ca đều dùng 10 giờ công. Sổ mỏng và sổ dày cùng được đếm bằng cuốn đạt. Mỗi ô của hai loại sổ ghi số giờ công rồi nhân với số cuốn làm được trong một giờ.'),
 ()=>grid('Giờ công × cuốn mỗi giờ',['Ca','Sổ mỏng','Sổ dày','Tổng'],[['Trước','8 × 8','2 × 2','68'],['Sau','2 × 9','8 × 3','42'],['Thử lại','8 × 9','2 × 3','78']]),
 ()=>p('Năng suất chung giảm từ 68 / 10 = 6,8 xuống 42 / 10 = 4,2 cuốn mỗi giờ công. Ca sau dành nhiều giờ hơn cho sổ dày. Dòng cuối giữ tốc độ mới nhưng trả số giờ về cơ cấu cũ, được <strong>7,8 cuốn mỗi giờ công</strong>. Đó là một phép so giả định để tách ảnh hưởng của cơ cấu.')+
   ask('Ở tốc độ mới, phải dành ít nhất bao nhiêu giờ nguyên cho sổ mỏng để đạt 68 cuốn trong 10 giờ công?','Nếu làm toàn sổ dày thì có 30 cuốn. Mỗi giờ chuyển sang sổ mỏng tăng 9 − 3 = 6 cuốn. Cần ít nhất 38 / 6 ≈ 6,33 giờ, nên lấy 7 giờ nguyên. Sáu giờ chỉ được 66 cuốn, bảy giờ đạt 72.'),
 S['1.2']);

add('IM1023','1.3','Có nên giữ suất in cuối cho đơn gấp?',
 p('Đơn thường chắc chắn đem lại 90 nghìn đồng sau các chi phí riêng. Nếu để dành suất cuối, có đơn gấp thì thu được 240 nghìn đồng sau chi phí, còn vắng đơn thì được 0. Tiệm muốn so mức thu bình quân qua nhiều ngày tương tự.'),
 ()=>grid('Khoản còn lại theo từng khả năng, nghìn đồng',['Phương án','Có đơn gấp','Vắng đơn gấp'],[['Nhận thường','90','90'],['Giữ suất','240','0']]),
 ()=>p('Nếu 10 ngày có khoảng 3 ngày nhận đơn gấp, giữ suất chỉ mang về 3 × 240 / 10 = 72 nghìn đồng mỗi ngày. Gọi p là xác suất có đơn gấp. Muốn giữ suất không kém nhận thường, cần 240p ≥ 90, tức <strong>p ≥ 37,5%</strong>.')+
   p('Nếu tiệm đã cam kết luôn nhận đơn gấp, cần kiểm tra khả năng giữ lời trước khi so tiền. Bảng này chưa tính thiệt hại do lỡ hẹn.')+
   ask('Nếu lúc vắng đơn gấp vẫn kiếm được 40 nghìn từ việc khác, xác suất ngang tiền còn bao nhiêu?','Giữ suất đem lại trung bình 240p + 40(1 − p) = 40 + 200p. Cho bằng 90, ta được p = 0,25. Việc dự phòng làm ngưỡng giảm còn 25%.'),
 S['1.3']);

// Chương 2. Thử một lời hứa và đánh giá việc mở thêm quầy.
add('IM1023','2.1','Ai biến mất khỏi bảng thử dịch vụ?',
 p('Quầy in hứa ít nhất 80% <strong>mọi khách đến đúng hẹn</strong> nhận được tài liệu trong 5 phút. Trong số khách đến đúng hẹn, 40 người nhận tài liệu, gồm 34 người kịp. Còn 10 người đã đợi quá 5 phút rồi bỏ về.'),
 ()=>{
   const row=(x,y,w,label,c,b)=>rect(x,y,w,40,b,4,c)+txt(x+w/2,y+27,label,c,19);
   const chart=row(119,7,222,'50 khách đúng hẹn',ink,paper)+
    tip(167,49,130,86,green)+tip(292,49,345,86,rust)+
    row(14,91,218,'40 khách nhận hàng',green,wash)+row(248,91,198,'10 khách bỏ về',rust,tint)+
    tip(81,135,69,168,green)+tip(172,135,199,168,rust)+
    row(7,174,124,'34 kịp',green,wash)+row(145,174,120,'6 trễ',rust,tint);
   return art(224,chart,'Trong 50 khách đến đúng hẹn có 34 khách nhận kịp, 6 khách nhận trễ và 10 khách bỏ về khi đã quá hạn.');
 },
 ()=>p('Sổ giao riêng cho 34 / 40 = 85%. So với lời hứa, phải ghép thêm sổ khách đến. Kết quả là <strong>34 / 50 = 68%</strong>. Cần 40 lượt kịp mới đạt mục tiêu, đang thiếu 6 lượt. Lần thử sau nên ghép giờ đến và giờ nhận theo cùng mã khách.')+
   ask('Nếu lần tới vẫn có 50 khách đến, phục vụ đúng hạn thêm 5 khách từng phải đợi lâu có đủ không?','Chưa đủ. Giữ nguyên kết quả của 34 lượt đã kịp thì đạt 39 / 50 = 78%. Việc khách chịu đợi đến lúc nhận hàng cũng chưa cho biết có nhận trong 5 phút hay không.'),
 S['2.1']);

add('IM1023','2.2','Quầy mới có mang thêm đơn cho cả tiệm?',
 p('Một tháng thử, quầy mới nhận 100 đơn. Mỗi đơn góp 20 nghìn sau biến phí. Riêng quầy mới tốn thêm 1,2 triệu trong tháng. Có 50 khách từng mua ở quầy cũ, mỗi khách đặt một đơn. Nếu vẫn bán tại quầy cũ, mỗi đơn ấy cũng góp 20 nghìn.'),
 ()=>grid('Ảnh hưởng trong tháng, đơn vị nghìn đồng',['Số đơn chuyển','Quầy cũ mất','Cả tiệm tăng'],[[0,0,800],[30,600,200],[50,'1.000','−200']]),
 ()=>p('Tính riêng quầy mới, sau khoản chi riêng còn 100 × 20 − 1.200 = 800 nghìn đồng. Với mỗi đơn vốn sẽ mua ở quầy cũ, phải trừ tiếp 20 nghìn. <strong>Chuyển 40 đơn thì cả tiệm ngang tiền.</strong>')+
   p('Khách cũ vẫn có thể đặt thêm nhờ quầy mới tiện hơn. Muốn ước lượng số đơn thực sự chuyển, hãy so tổng lượng mua với một giai đoạn hoặc khu vực tương tự chưa mở quầy, đồng thời kiểm tra thay đổi về giá và mùa.')+
   ask('Nếu xác định có 25 đơn chuyển, khoản chi riêng tối đa bao nhiêu để cả tiệm không giảm phần còn lại?','Có 100 − 25 = 75 đơn tăng thêm. Khoản chi riêng tối đa là 75 × 20 = 1.500 nghìn đồng. Với chi phí đã cho, cả tiệm tăng 300 nghìn đồng.'),
 S['2.2']);

// Chương 3. Chọn biến, chọn trọng số và kiểm sai số.
add('IM1023','3.1','Hết hàng sớm thì dự báo từ số nào?',
 p('Tiệm cần dự báo nhu cầu mỗi ngày. Ngày thứ hai tiệm hết hàng trước giờ đóng cửa. Qua sổ hỏi mua, tiệm ước lượng khách còn muốn mua thêm từ 9 đến 18 bộ. Hai ngày kia phục vụ đủ.'),
 ()=>grid('Ba ngày quan sát tại tiệm, đơn vị bộ',['Ngày','Đã bán','Còn thiếu','Nhu cầu'],[[1,36,0,36],[2,24,'9 – 18','33 – 42'],[3,42,0,42]]),
 ()=>p('Bình quân bán được (36 + 24 + 42) / 3 = 34 bộ/ngày. Để tính nhu cầu, cộng phần bị bỏ lỡ đúng một lần. Cả ba ngày cần từ 102 + 9 đến 102 + 18 bộ. Bình quân nằm trong <strong>37 đến 40 bộ/ngày</strong>. Khoảng này mô tả ba ngày vừa qua. Chưa biết ngày mai có cùng điều kiện hay không.')+
   ask('Nếu nhật ký chỉ xác nhận ít nhất 9 bộ bị lỡ thì còn suy được gì?','Nhu cầu bình quân ít nhất 37 bộ/ngày. Chưa có cận trên từ nhật ký này. Nếu một khách hỏi nhiều lần, cần ghép lượt trùng trước khi dùng số lượt để suy số bộ.'),
 S['3.1']);

add('IM1023','3.3','Dự báo 46 đơn đã dùng trọng số nào?',
 p('Ba tuần từ cũ đến mới có 20, 40 và 60 đơn. Trọng số tuần giữa cố định 0,3. Gọi trọng số tuần mới nhất là w. Cả ba trọng số không âm và cộng thành 1.'),
 ()=>{
   const chart=txt(230,26,'Chia tổng trọng số bằng 1',ink,20)+
    rect(18,48,280,44,wash,2,green)+rect(298,48,120,44,fog,2,blue)+
    txt(158,76,'Tuần cũ và mới · 0,7',green,20)+txt(358,76,'Giữa · 0,3',blue,18)+
    tip(90,95,80,123,green)+tip(229,95,229,123,green)+tip(356,95,375,123,blue)+
    txt(80,150,'20(0,7 − w)',green,20)+txt(229,150,'60w',green,20)+txt(376,150,'40 × 0,3',blue,20)+
    txt(230,191,'Dự báo = 26 + 40w',ink,21);
   return art(207,chart,'Hai tuần ngoài chia nhau trọng số 0,7. Phần tuần cũ là 0,7 trừ w, tuần mới là w. Tổng dự báo 26 cộng 40w.');
 },
 ()=>p('Nếu chuyển 0,1 trọng số từ tuần 20 đơn sang tuần 60 đơn, dự báo tăng (60 − 20) × 0,1 = 4 đơn. Muốn từ 26 lên 46, cần <strong>w = (46 − 26) / 40 = 0,5</strong>. Kiểm lại theo thứ tự thời gian, 20 × 0,2 + 40 × 0,3 + 60 × 0,5 = 46.')+
  ask('Bản khác ghi 58 đơn mà vẫn giữ tuần giữa ở 0,3. Có thể không?','Mức lớn nhất đạt khi w = 0,7 và tuần cũ có trọng số 0. Dự báo cao nhất là 26 + 40 × 0,7 = 54 đơn. Kết quả 58 đòi trọng số tuần cũ âm nên trái quy ước.'),
 S['3.3']);

add('IM1023','3.4','Sửa số ở tuần giữa có đổi độ dốc?',
 p('Sổ cũ ghi 20, 24, 34 hộp ở tuần 1, 2, 3. Người bán phát hiện tuần 2 thực ra bán 33 hộp. Hãy khớp lại đường thẳng có hệ số chặn bằng bình phương tối thiểu.'),
 v=>{
   const a=v?[20,33,34]:[20,24,34],m=v?29:26;
   const x=t=>64+(t-1)*110,y=z=>226-(z-15)*5.6;
   const chart=txt(230,26,'Số hộp bán theo tuần',ink,20)+
    [20,30,40].map(n=>right(38,y(n)+6,n,dim,18)+rule(46,y(n),404,y(n),line,1.5)).join('')+
    [1,2,3,4].map(k=>txt(x(k),258,'T'+k,ink,18)).join('')+
    rule(x(1),y(m-7),x(3),y(m+7),green,3)+rule(x(3),y(m+7),x(4),y(m+14),green,3,'7 5')+
    a.map((n,j)=>{
      const X=x(j+1),Y=y(n)+(j===0?23:j===1&&v?-15:30);
      return dot(X,y(n),6,paper,blue,3)+rect(X-15,Y-17,30,21,paper,0)+txt(X,Y,n,blue,19);
    }).join('')+
    dot(x(4),y(m+14),6,green)+right(441,y(m+14)+7,m+14,green,21);
   return fig(art(272,chart,'Số bán ba tuần là '+a.join(', ')+'. Đường xu thế tăng 7 hộp mỗi tuần. Dự báo tuần 4 là '+(m+14)+' hộp.'),
    'Vòng tròn rỗng là quan sát. Nét đứt kéo dài đường ước lượng đến tuần 4. Trục đứng chỉ trích vùng cần xem.');
 },
 v=>p('Ba mốc cách đều có tâm ở tuần 2. Khi tính độ dốc, các hệ số của ba số bán là −1, 0 và 1 trước khi chia cho 1² + 0² + 1². Vì vậy <strong>độ dốc = (34 − 20) / 2 = 7 hộp/tuần</strong> trong cả hai bản.')+
  p(v?'Sửa thêm 9 hộp làm bình quân tăng 9 / 3 = 3 hộp. Đường mới đi qua mức 29 tại tuần 2. Dự báo tuần 4 tăng từ 40 lên 29 + 2 × 7 = 43 hộp.':
     'Đường cũ đi qua mức trung bình 26 hộp tại tuần 2. Tuần 4 cách tâm hai bước, nên dự báo 26 + 2 × 7 = 40. Sửa tuần giữa thêm 9 hộp nâng cả đường lên 3 hộp.')+
  ask('Nếu giữ tuần 2 ở mức cũ 24 nhưng sửa tuần 3 từ 34 lên 40, dự báo tuần 4 là bao nhiêu?','Bình quân mới là (20 + 24 + 40) / 3 = 28. Độ dốc thành (40 − 20) / 2 = 10. Dự báo là 28 + 2 × 10 = 48 hộp. Công thức lấy hai đầu chia 2 ở đây dùng đúng ba kỳ cách nhau một đơn vị.'),
 S['3.4'],choose('Số bán ở tuần giữa',['Sổ cũ · 24 hộp','Đã sửa · 33 hộp'],1));

add('IM1023','3.5','Chỉ còn hai số bình quân, có tìm lại số thiếu?',
 p('Tiệm chuẩn bị đúng dự báo mỗi ngày, xử lý hết phần thừa hoặc thiếu trong ngày. Năm ngày có sai số trung bình ME = +2 và độ lệch tuyệt đối trung bình MAD = 8 hộp. Sai số bằng nhu cầu thực trừ dự báo.'),
 ()=>{
   const chart=txt(230,25,'Cùng hai phần, khác dấu',ink,20)+
    [0,1].map(j=>{
     const y=44+j*61;
     return left(10,y+25,j?'5 ME':'5 MAD',ink,18)+rect(78,y,162,37,wash,2,green)+txt(159,y+25,'Thiếu',green,20)+
      txt(258,y+25,j?'−':'+',ink,25)+rect(277,y,97,37,fog,2,blue)+txt(326,y+25,'Thừa',blue,20)+right(448,y+25,j?'= 10':'= 40',ink,19);
    }).join('')+txt(230,180,'Cộng hai dòng → 2 × thiếu = 50',green,20);
   return fig(art(194,chart,'Nhân mỗi bình quân với 5 ngày. Tổng thiếu cộng thừa là 40 hộp. Tổng thiếu trừ thừa là 10 hộp.'),
    'Nhân hai số bình quân với 5 ngày. MAD cộng cả thiếu và thừa theo độ lớn. ME tính thiếu dương, thừa âm.');
 },
 ()=>p('Cộng hai dòng thì phần thừa triệt tiêu. Tổng thiếu là 50 / 2 = <strong>25 hộp</strong>, tổng thừa là 40 − 25 = <strong>15 hộp</strong>. Nếu thiếu tốn 4 nghìn và thừa tốn 1 nghìn mỗi hộp, tổng phí là 25 × 4 + 15 × 1 = 115 nghìn đồng.')+
  ask('Mỗi ngày chỉ mua bù được 10 hộp. Có chắc bù đủ trong cả năm ngày?','Chưa chắc. Hai dãy sai số (+10, +10, +5, −8, −7) và (+15, +5, +5, −8, −7) cùng có tổng thiếu 25 và tổng thừa 15. Dãy sau có một ngày vượt sức bù.'),
 S['3.5']);

// Chương 4. Thiết kế từ dữ kiện người dùng.
add('IM1023','4.1','Cột ưu tiên 32 điểm có thể ghi đúng không?',
 p('Nhóm thiết kế hộp đựng bút chấm hai nhu cầu. “Dễ mở” có trọng số 4, “dễ lau” có trọng số 2. Mỗi quan hệ với một đặc tính kỹ thuật được 0, 1, 3 hoặc 9 điểm, từ không liên quan đến liên quan mạnh. Một cột trong ma trận QFD bị mất hai ô, chỉ còn tổng 32.'),
 ()=>grid('Thử lần lượt bốn điểm của hàng “dễ mở”',['Điểm','Nhân 4','Tổng cột có thể có'],[[0,0,'0, 2, 6, 18'],[1,4,'4, 6, 10, 22'],[3,12,'12, 14, 18, 30'],[9,36,'36, 38, 42, 54']]),
 ()=>p('Mỗi dòng lấy số ở cột giữa cộng lần lượt 0, 2, 6 và 18 từ hàng “dễ lau”. Nếu “dễ mở” được tối đa 3 điểm thì tổng cao nhất là 30. Chuyển lên 9 điểm thì riêng hàng này đã cho 36. <strong>Không có cách nào ra 32</strong>. Cần kiểm lại phiếu gốc.')+
  ask('Nếu tổng đúng là 42 thì hai ô bị mất có thể ghi gì?','Hàng “dễ mở” phải được 9 điểm để góp 36. Còn 6 điểm từ hàng có trọng số 2 nên ô kia ghi 3. Kiểm lại 4 × 9 + 2 × 3 = 42.'),
 S['4.1']);

add('IM1023','4.2','Chỉ đổi nhóm người thử, tỷ lệ chung có đổi?',
 p('Trên màn hình tự lấy số, 60% khách mới và 90% khách quen tự hoàn thành. Khi thử có 30 khách mới trong 100 người. Khi mở quầy, dự kiến có 70 khách mới trong 100 người. Giả sử tỷ lệ thành công trong từng nhóm giữ nguyên.'),
 ()=>{
   const chart=[[18,63,'Thử mẫu'],[42,27,'Mở quầy']].map(([a,b,label],j)=>{
     const y=46+j*80;
     return left(12,y-12,label,ink,19)+right(447,y-12,(a+b)+' người tự làm được',ink,19)+
       rect(14,y,432,34,tint,2)+rect(14,y,a*4.32,34,wash,2,green)+rect(14+a*4.32,y,b*4.32,34,fog,2,blue)+
       txt(14+a*2.16,y+24,a,green,21)+txt(14+a*4.32+b*2.16,y+24,b,blue,21)+txt(446-(100-a-b)*2.16,y+24,100-a-b,rust,20);
   }).join('')+txt(75,194,'1. Mới · đạt',green,17)+txt(226,194,'2. Quen · đạt',blue,17)+txt(383,194,'3. Chưa đạt',rust,17);
   return fig(art(206,chart,'Trong 100 người thử có 18 khách mới và 63 khách quen thành công. Trong 100 lượt dự kiến có 42 khách mới và 27 khách quen thành công.'),'Hai dải đều ứng với 100 người. Đọc từ trái qua phải, hai phần đầu là những người tự hoàn thành.');
 },
 ()=>p('Lúc thử có 30 × 60% + 70 × 90% = 81 người làm được. Mở quầy dự kiến còn 70 × 60% + 30 × 90% = 69 người. Từ 81% xuống 69% là giảm <strong>12 điểm phần trăm</strong>, tương đương 12/81 ≈ 14,8% mức cũ. Chỉ thay cơ cấu khách đã đủ tạo chênh lệch này.')+
   ask('Trong 100 khách, tối đa bao nhiêu khách mới để tỷ lệ dự kiến vẫn từ 75% trở lên?','Nếu tất cả là khách quen, số thành công kỳ vọng là 90. Mỗi lần thay một khách quen bằng một khách mới làm giảm kỳ vọng 0,9 − 0,6 = 0,3 người. Có thể thay tối đa (90 − 75)/0,3 = 50 người.'),
 S['4.2']);

add('IM1023','4.3','Kích thước đặt đúng mà chi tiết vẫn có thể hỏng?',
 p('Nắp hộp lắp vừa khi bề rộng nằm từ 19,90 đến 20,10 mm, kể cả hai đầu. Bề rộng thực tế có thể lệch tối đa 0,04 mm về mỗi phía so với mức đặt m. Muốn mọi nắp đều lắp vừa, hãy nhìn cả hai đầu của dải dao động.'),
 v=>{
   const m=[20.08,20.06,19.94][v],x=n=>230+(n-20)*1440;
   const f=n=>n.toFixed(2).replace('.',','),a=m-.04,b=m+.04,c=v===0?rust:green;
   return art(206,txt(230,24,'Kích thước cho phép (mm)',ink,20)+
    rect(x(19.90),54,288,18,wash,1,green)+txt(x(19.90),47,'19,90',green,18)+txt(x(20.10),47,'20,10',green,18)+
    [19.9,20.1].map(k=>rule(x(k),74,x(k),122,dim,1.7,'3 5')).join('')+
    rect(x(a),99,x(b)-x(a),18,v===0?tint:fog,1,c)+dot(x(m),108,4,c)+
    txt(x(a),145,f(a),c,20)+txt(x(b),145,f(b),c,20)+txt(230,185,'Dải thực tế khi đặt '+f(m)+' mm',ink,20),
    'Dải cho phép từ 19,90 đến 20,10 mm. Khi đặt '+f(m)+' mm, dải thực tế từ '+f(a)+' đến '+f(b)+' mm.');
 },
 v=>p(['Dù 20,08 nằm trong giới hạn, một nắp rộng 20,12 mm có thể vượt trần 0,02 mm.','Ở mức đặt này, đầu trên vừa chạm 20,10 mm. Mọi giá trị trong dải đều đạt.','Đầu dưới vừa chạm 19,90 mm. Dời xuống thêm sẽ có nguy cơ hụt bề rộng.'][v])+
   p('Đầu dưới phải có m − 0,04 ≥ 19,90 và đầu trên phải có m + 0,04 ≤ 20,10. Mức đặt bảo đảm cả hai điều kiện là <strong>19,94 ≤ m ≤ 20,06 mm</strong>.')+
   ask('Nếu biên mỗi phía tăng lên 0,11 mm, còn mức đặt nào bảo đảm tất cả đều đạt?','Dải thực tế rộng 0,22 mm còn khoảng lắp vừa chỉ rộng 0,20 mm. Dời tâm không thể đưa toàn bộ dải vào trong. Dữ kiện này chưa cho biết tỷ lệ nắp sẽ bị loại.'),
 S['4.3'],choose('Mức đặt danh nghĩa',['20,08 mm','20,06 mm','19,94 mm']));

// Chương 5. Kiểm mặt bằng bằng đường đi và quỹ thời gian.
add('IM1023','5.1','Chia máy theo số lô có đủ cho từng khu?',
 p('Xưởng định dành riêng máy cho hai khu. Khu chuẩn nhận 8 lô, mỗi lô chạy 2 giờ. Khu đặt riêng chỉ nhận 2 lô nhưng mỗi lô cần 12 giờ. Năm máy giống nhau, mỗi máy có 8 giờ. Công việc của mỗi lô chia được cho nhiều máy, bỏ qua thời gian đổi mã.'),
 ()=>{
   const strip=(y,label,a,b)=>left(18,y,label,ink,19)+
    rect(20,y+12,420*a/(a+b),34,wash,2,green)+rect(20+420*a/(a+b),y+12,420*b/(a+b),34,fog,2,blue)+
    txt(20+210*a/(a+b),y+36,100*a/(a+b)+'%',green,20)+txt(440-210*b/(a+b),y+36,100*b/(a+b)+'%',blue,20);
   return fig(art(167,strip(27,'Theo số lô',8,2)+strip(106,'Theo giờ máy',16,24),
    'Khu chuẩn chiếm 80% số lô và 40% giờ máy. Khu đặt riêng chiếm 20% số lô và 60% giờ máy.'),
    'Mỗi dải là 100% của một đại lượng. Khu chuẩn ở trái, khu đặt riêng ở phải.');
 },
 ()=>p('Nếu chia bốn máy và một máy theo số lô, khu đặt riêng chỉ có 8 giờ cho 24 giờ việc. Chia theo tải thì khu chuẩn cần 16 / 8 = <strong>2 máy</strong>, khu đặt riêng cần 24 / 8 = <strong>3 máy</strong>. Cả hai vừa đủ, không còn giờ dự phòng.')+
   ask('Nếu mỗi lô phải chạy trọn trên một máy trong ca, thêm máy có giúp xong hai lô đặt riêng không?','Mỗi lô đặt riêng cần 12 giờ liên tục, dài hơn ca 8 giờ. Thêm máy chỉ tăng tổng quỹ giờ. Cần đổi thời lượng cho phép hoặc cách chia công việc.'),
 S['5.1']);

add('IM1023','5.2','Đi qua cửa thì phải vòng thêm mấy mét?',
 p('Từ A(1, 1) đến B(8, 3), xe chỉ đi ngang hoặc dọc, mỗi ô rộng 1 m. Vách thẳng ở x = 5 chắn suốt kho, chỉ có một cửa. Hãy tự vạch một đường ngắn nhất rồi kiểm trên hình.'),
 v=>{
   const x=n=>68+n*33,y=n=>241-n*33,h=v?2:5;
   const gridX=Array.from({length:10},(_,n)=>rule(x(n),y(6),x(n),y(0),line,1.3)+txt(x(n),266,n,dim,17)).join('');
   const gridY=Array.from({length:7},(_,n)=>rule(x(0),y(n),x(9),y(n),line,1.3)+right(54,y(n)+6,n,dim,17)).join('');
   const wall=rule(x(5),y(6)-9,x(5),y(h)-13,rust,6)+rule(x(5),y(h)+13,x(5),y(0),rust,6);
   const road=trace('M'+x(1)+' '+y(1)+'H'+x(4)+'V'+y(h)+'H'+x(7)+'V'+y(3)+'H'+x(8),green,4);
   return fig(art(281,gridX+gridY+wall+road+
    dot(x(1),y(1),6,green)+txt(x(1),y(1)-14,'A',ink,21)+dot(x(8),y(3),6,green)+left(x(8)+13,y(3)+7,'B',ink,21)+
    rule(167,y(h)-12,x(5)-8,y(h)-5,dim,1.7)+dot(x(5),y(h),7,paper,green,3)+left(83,y(h)-8,'Cửa (5, '+h+')',ink,18)+
    txt(230,23,'Vách tại x = 5 m',rust,19)+left(384,266,'x (m)',dim,18)+left(9,24,'y (m)',dim,18),
    'A ở 1, 1. Đường đi ngang dọc qua cửa tại 5, '+h+' rồi tới B ở 8, 3.'),
    'Đường gấp khúc qua khe trên vách là một phương án. Mỗi đoạn đều nằm trên lưới cho phép.');
 },
 v=>p(v?'Với cửa ở (5, 2), xe đi 4 + 1 = 5 m đến cửa, rồi 3 + 1 = 4 m đến B. Tổng <strong>9 m</strong>. Độ cao cửa nằm giữa hai đầu, xe không phải quay lại theo chiều dọc.':
   'Đến cửa mất 4 + 4 = 8 m, từ cửa đến B thêm 3 + 2 = 5 m. Hai đoạn đều ngắn nhất và xe buộc đi qua cửa, nên tối thiểu <strong>13 m</strong>. So với lưới trống 7 + 2 = 9 m, xe phải đi thêm 4 m.')+
   ask('Nếu được đặt cửa tại bất cứ điểm nào trên vách, ở những độ cao nào quãng đường vẫn chỉ là 9 m?','Tổng ngang ít nhất 7 m. Để tổng dọc chỉ bằng 2 m, xe phải luôn đi lên hoặc ngang. Mọi độ cao từ 1 đến 3 m đều được, lấy các điểm nguyên nếu chỉ đi trên lưới.'),
 S['5.2'],choose('Vị trí cửa',['Cửa tại (5, 5)','Cửa tại (5, 2)']));

add('IM1023','5.3','Bớt một phút công, sao lại cần thêm trạm?',
 p('Một bộ có ba việc 7 phút và hai việc 5 phút. Các việc độc lập, mỗi việc phải nằm trọn trong một trạm. Chu kỳ tối đa là 12 phút. Nhóm thiết kế gộp hai việc 5 phút thành một việc 9 phút. Thử xếp trạm trước khi cộng tổng.'),
 ()=>{
   const draw=(x,rows,label)=>txt(x+99,27,label,ink,19)+rows.map((parts,i)=>{
     const y=49+42*i;
     let start=x+32;
     return left(x,y+22,'T'+(i+1),dim,18)+rect(start,y,162,30,paper,2,dim,1.4)+parts.map(n=>{
       const a=start;start+=n*13.5;
       return rect(a,y,n*13.5,30,n===7?wash:fog,1,n===7?green:blue)+txt((a+start)/2,y+22,n,n===7?green:blue,19);
     }).join('');
   }).join('');
   return fig(art(218,draw(14,[[7,5],[7,5],[7]],'Trước · 31 phút')+draw(248,[[7],[7],[7],[9]],'Sau · 30 phút'),
     'Trước khi gộp có ba trạm với tải 12, 12 và 7 phút. Sau khi gộp phải dùng bốn trạm với tải 7, 7, 7 và 9 phút.'),
     'Khung mỗi trạm là 12 phút. Khoảng trống trong khung là phần phút chưa dùng.');
 },
 ()=>p('Trước khi gộp, ba việc dài cần ít nhất ba trạm và hai việc ngắn lấp vừa hai chỗ trống. Sau khi gộp, cả bốn việc đều quá nửa chu kỳ. Ghép bất kỳ hai việc nào cũng vượt 12 phút. Vì vậy cần <strong>4 trạm</strong> dù 30 / 12 chỉ cho cận dưới là 3 khi làm tròn lên.')+
   ask('Sau khi gộp, chu kỳ nhỏ nhất để quay lại ba trạm là bao nhiêu?','Cần ghép ít nhất hai việc, cặp ngắn nhất mất 7 + 7 = 14 phút. Có thể xếp các trạm với tải 14, 7 và 9 phút. Cận 14 phút đạt được.'),
 S['5.3']);

// Chương 6. Chọn cách làm và so chi phí.
add('IM1023','6.1','Chuyển nhóm nhỏ hơn có giao sớm hơn?',
 p('Mười hai cuốn sổ lần lượt qua bàn in rồi đến bàn đóng. In mất 1 phút/cuốn, đóng mất 2 phút/cuốn. Đủ một nhóm thì chuyển ngay. Bàn đóng phải nhận được nhóm rồi mới dành 2 phút chỉnh gá cho riêng nhóm ấy. Không mất thời gian chuyển.'),
 ()=>{
  const x=t=>36+t*11;
  const strip=(y,n)=>{
    const groups=12/n;
    const parts=Array.from({length:groups},(_,i)=>{
     const t=n+i*(2+2*n);
     return rect(x(t),y,22,26,tint,0,rust)+rect(x(t+2),y,22*n,26,wash,0,green)+txt(x(t+2+n),y+19,2*n,green,18);
    }).join('');
    return left(12,y-12,'Nhóm '+n+' cuốn',ink,19)+right(442,y-12,'Xong phút '+(n+2*groups+24),ink,19)+
      rect(x(0),y,n*11,26,fog,0,blue)+txt(x(n/2),y+19,n,blue,18)+parts;
  };
  return fig(art(206,strip(44,3)+strip(122,6)+
    [0,10,20,30,35].map(t=>rule(x(t),155,x(t),164,dim)+txt(x(t),187,t,ink,18)).join('')+rule(x(0),155,x(35),155,dim),
    'Trên bàn đóng, nhóm 3 phải chỉnh gá 4 lần, xong phút 35. Nhóm 6 chỉnh 2 lần, xong phút 34.'),
    'Lịch bàn đóng tính bằng phút. Ô đầu là chờ in, mỗi ô hẹp trống là 2 phút chỉnh gá, ô có số tiếp theo là thời gian đóng nhóm.');
 },
 ()=>p('Bàn in làm nhanh hơn nên sau nhóm đầu, bàn đóng luôn có việc. Cả hai cách đều cần 24 phút đóng. Nhóm 3 cuốn mất 3 + 4 × 2 + 24 = 35 phút. Nhóm 6 mất 6 + 2 × 2 + 24 = <strong>34 phút</strong>. Chờ đầu ca thêm 3 phút giúp bớt 4 phút chỉnh gá.')+
   ask('Mỗi lượt chỉnh gá mất bao lâu thì hai cách ngang nhau?','Gọi thời gian mỗi lượt là s phút. Giải 3 + 4s + 24 = 6 + 2s + 24 được s = 1,5. Nếu chỉ mất 1 phút, nhóm 3 xong ở phút 31, nhóm 6 ở phút 32.'),
 S['6.1']);

add('IM1023','6.2','Một hóa đơn có thêm khoản nào?',
 p('Xưởng trả 9 triệu đồng ở mức 100 bộ và 15 triệu ở mức 400 bộ. Hai đơn dùng cùng một biểu phí, có khoản cố định và tiền tính đều trên từng bộ. Hóa đơn 250 bộ lại ghi 12,6 triệu đồng.'),
 ()=>grid('Kiểm tra hóa đơn, đơn vị triệu đồng',['Số bộ','Theo biểu phí','Thực trả'],[ [100,'9','9'],[250,'12','12,6'],[400,'15','15'] ]),
 ()=>p('Thêm 300 bộ làm chi phí tăng 6 triệu, nên mỗi bộ tăng thêm 20 nghìn. Suy ngược phần cố định 9 − 100 × 0,02 = 7 triệu. Ở 250 bộ, tiền theo biểu phí là 7 + 250 × 0,02 = 12 triệu. Còn <strong>600 nghìn đồng cần giải thích</strong>.')+
   p('Có thể kiểm nhanh vì 250 nằm đúng giữa 100 và 400. Trên đường thẳng, chi phí ở giữa cũng bằng (9 + 15) / 2. Cần xem hóa đơn chi tiết trước khi gán phần lệch cho một loại phí.')+
   ask('Nếu 400 bộ đã phải trả thêm tiền thuê máy cả tháng, còn 100 bộ thì chưa, có suy được 20 nghìn mỗi bộ không?','Chưa đủ dữ kiện. Khoản tăng 6 triệu gồm cả bước nhảy tiền thuê. Phải biết tiền thuê hoặc thêm hai quan sát trong cùng một khoảng phí để tách biến phí.'),
 S['6.2']);

add('IM1023','6.3','Doanh số có thể hụt bao nhiêu trước khi lỗ?',
 p('Xưởng dự kiến bán 600 bộ. Mỗi bộ bán ra còn 20 nghìn đồng sau biến phí. Xưởng muốn vẫn hòa vốn nếu bán hụt 25% kế hoạch. Giả sử giá và biến phí đơn vị không đổi.'),
 ()=>{
   const chart=txt(230,26,'Kế hoạch bán 600 bộ',ink,20)+
      rect(20,53,315,44,wash,2,green)+rect(335,53,105,44,fog,2,blue)+
      txt(177,82,'450 bộ bù định phí',green,20)+txt(388,82,'150 bộ',blue,19)+
      rule(335,40,335,110,rust,2.5)+txt(335,133,'Mốc hòa vốn cao nhất',rust,19)+txt(230,172,'Biên an toàn = 150 / 600 = 25%',ink,20);
   return art(187,chart,'Nếu bán hụt 150 bộ thì còn 450 bộ để bù định phí. Phần hụt chia cho kế hoạch 600 bộ là 25%.');
 },
 ()=>p('Phần có thể hụt là 600 × 25% = 150 bộ. Chỉ còn 450 bộ để gánh toàn bộ định phí, nên định phí tối đa là 450 × 20 = <strong>9 triệu đồng</strong>. Tỷ lệ biên an toàn dùng 600 ở mẫu số vì đang đo mức giảm so với kế hoạch.')+
   ask('Giữ định phí 9 triệu nhưng khoản góp mỗi bộ còn 18 nghìn. Cần lập kế hoạch bán ít nhất bao nhiêu bộ nguyên để biên an toàn vẫn đạt 25%?','Hòa vốn ở 9.000 / 18 = 500 bộ. Cần 0,75 lần lượng kế hoạch ít nhất bằng 500. Chia 500 cho 0,75 được 666,67 nên kế hoạch nhỏ nhất là 667 bộ. Còn phải kiểm tra xưởng có đủ sức làm và bán mức ấy.'),
 S['6.3']);

add('IM1023','6.4','Mua ngoài giải phóng máy, nhận thêm được mấy đơn?',
 p('Làm đơn chính tốn 12 triệu đồng và chiếm đủ 8 giờ máy. Đặt bên ngoài tốn 16 triệu, giao đúng hạn và giải phóng cả 8 giờ máy. Hai đơn phụ sẵn từ giờ 0, cùng dùng máy ấy. X cần 3 giờ, hạn giờ 5, góp 2 triệu. Y cần 5 giờ, hạn giờ 7, góp 3 triệu. Khách từ chối đơn trễ.'),
 ()=>grid('Giờ xong khi nhận cả hai, mỗi đơn chạy liền một lượt',['Thứ tự','X xong','Y xong','Trễ hạn'],[['X rồi Y','3','8','Y'],['Y rồi X','8','5','X']]),
 ()=>p('Tổng giờ vừa đủ nhưng cả hai thứ tự đều làm một đơn trễ. Nếu mua ngoài, nhận riêng Y đem lại phần góp cao nhất là 3 triệu. Đây là <strong>chi phí cơ hội</strong> khi tự làm. Tự làm tốn tương đương 12 + 3 = 15 triệu, vẫn thấp hơn mua 16 triệu.')+
   ask('Nếu khách Y chấp nhận đến giờ 8, kết luận có đổi không?','X rồi Y xong lần lượt ở giờ 3 và 8. Nay có thể thu cả 2 + 3 = 5 triệu. Tự làm mất cơ hội ấy, nên chi phí so sánh là 17 triệu. Mua ngoài 16 triệu có lợi hơn 1 triệu. Chỉ tính lợi ích giải phóng máy một lần.'),
 S['6.4']);

// Chương 7. Từ tổng kế hoạch đến từng tuần, từng khoản và từng giờ công.
add('IM1023','7.1','Khi nào tổng công suất đủ mà vẫn không xếp được lịch?',
 p('Xưởng sổ còn hai tuần, mỗi tuần đóng được tối đa 110 cuốn, hai cỡ tốn công như nhau. Đơn 120 cuốn A5 được chia giữa hai tuần. Riêng tuần đầu, A5 phải đi theo thùng đủ 20 cuốn. Cỡ B5 chỉ nhận được bìa ở tuần hai.'),
 v=>{
   const b=v?95:80;
   return grid('Thử các mức A5 gần giới hạn, tính theo cuốn',['A5 tuần 1','A5 tuần 2','Cả hai cỡ tuần 2'],[80,100,120].map(a=>[a,120-a,120-a+b]));
 },
 v=>p(v?'Đơn 95 cuốn B5 chỉ dành lại 15 chỗ cho A5 ở tuần hai. Tuần đầu phải làm từ 105 đến 110 cuốn A5. Khoảng này <strong>không có bội của 20</strong>. Dù còn dư 220 − 215 = 5 chỗ tính chung, kế hoạch này không xếp được.':
   'Sau khi dành 80 chỗ cho B5, tuần hai còn tối đa 30 chỗ cho A5. Tuần đầu phải làm ít nhất 120 − 30 = 90 cuốn và nhiều nhất 110 cuốn. Chỉ <strong>100 cuốn A5</strong> đóng vừa thùng trong khoảng ấy. Tuần hai làm 20 A5 và 80 B5.')+
   ask('Nếu được chọn quy mô đơn B5, tối đa nhận bao nhiêu cuốn?','Tuần đầu đóng nhiều nhất 5 thùng A5, tức 100 cuốn. Vì thế tuần hai vẫn phải dành 20 chỗ cho A5. Có thể nhận tối đa 110 − 20 = 90 cuốn B5 và lịch này vừa khít tuần cuối.'),
 S['7.1'],choose('Số B5 cần đóng ở tuần hai',['80 cuốn','95 cuốn']));

add('IM1023','7.2','Giao trễ 18 bộ, vì sao sổ phí tính đến 26?',
 p('Cuối tuần đầu có 18 bộ trễ hẹn. Tuần sau xưởng giao được một phần và không phát sinh nợ mới. Đầu tuần thứ ba giao hết. Mỗi bộ trễ lần đầu bị tính 5 nghìn đồng. Mỗi cuối tuần còn nợ tính thêm 2 nghìn mỗi bộ, kể cả tuần đầu. Tổng bồi thường là 142 nghìn đồng.'),
 ()=>grid('Hai cách đếm trên cùng một đơn',['Mốc chốt','Mới trễ (bộ)','Còn nợ (bộ)'],[['Tuần 1',18,18],['Tuần 2',0,'x'],['Tuần 3',0,0]]),
 ()=>p('Khoản tính một lần là 18 × 5 = 90 nghìn đồng. Còn 52 nghìn nên tổng lượng nợ qua các mốc là 52 / 2 = 26 bộ·tuần. Trong đó tuần đầu đã có 18, vậy x = 26 − 18 = <strong>8 bộ</strong>. Xưởng giao 10 bộ trong tuần hai và 8 bộ đầu tuần ba.')+
   ask('Nếu 8 bộ còn nợ cuối tuần hai gồm 5 bộ cũ và 3 bộ mới trễ, tổng phí đổi thế nào?','Tổng theo mốc vẫn là 18 + 8 = 26 bộ·tuần. Đã có 21 bộ khác nhau trễ lần đầu, nên cộng thêm 3 × 5 = 15 nghìn. Tổng mới là 157 nghìn đồng.'),
 S['7.2']);

add('IM1023','7.3','Giữ hàng qua tuần để bớt một lần cài máy có đáng?',
 p('Khách lấy 30 hộp tuần này, 90 hộp tuần sau. Đầu kỳ không có hàng, phải giao đúng hạn. Mỗi đợt làm tối đa 60 hộp trong một tuần, mỗi lần cài máy tốn 180 nghìn đồng. Giữ một hộp qua tuần tốn 4 nghìn. Máy có đủ giờ cho cả ba lịch, chi phí chạy từng hộp như nhau.'),
 ()=>grid('So ba lịch cùng làm 120 hộp',['Làm từng tuần','Số đợt','Giữ (hộp)','Chi (nghìn)'],[['30 rồi 90',3,0,540],['45 rồi 75',3,15,600],['60 rồi 60',2,30,480]]),
 ()=>p('Làm trước 15 hộp vẫn phải chia 75 hộp còn lại thành hai đợt. Đến khi làm trước đủ 30 hộp mới bớt được một lần cài. Làm đều tốn 2 × 180 + 30 × 4 = <strong>480 nghìn đồng</strong>, tiết kiệm 60 nghìn so với bám cầu.')+
   ask('Nếu kho chỉ giữ được 25 hộp, nên làm trước bao nhiêu? Phí giữ bao nhiêu thì hai lịch ngoài cùng ngang tiền khi kho đủ lớn?','Giữ tối đa 25 hộp thì tuần hai vẫn phải làm ít nhất 65 hộp. Không bớt được lần cài nào nên làm trước 0 hộp là rẻ nhất. Khi giữ được 30 hộp, tiền giữ vừa bằng tiền cài tiết kiệm được ở mức 180 / 30 = 6 nghìn đồng mỗi hộp qua tuần.'),
 S['7.3']);

add('IM1023','7.4','Thiếu 60 giờ trực tiếp thì cần trả thêm bao nhiêu giờ?',
 p('Đội từng làm được 360 bộ đạt trong 180 giờ trực tiếp. Tháng tới cần giao 950 bộ, có sẵn 30 bộ và muốn còn 40 bộ cuối tháng. Bốn người, mỗi người nhận lương 140 giờ. Một phần tư số giờ này dành cho việc khác. Giữ nguyên năng suất khi trực tiếp sản xuất.'),
 ()=>{
  const bar=(y,a,b,color,shade,note)=>rect(20,y,a*.75,35,shade,2,color)+txt(20+a*.375,y+24,note,color,20)+
    (b?rect(20+a*.75,y,b*.75,35,fog,2,blue)+txt(20+(a+b/2)*.75,y+24,b,blue,19):'');
  return fig(art(202,left(20,26,'Quỹ 560 giờ được trả lương',ink,20)+bar(40,420,140,green,wash,'420 giờ trực tiếp')+
    left(20,111,'Số giờ trực tiếp cần cho đơn',ink,20)+bar(124,480,0,rust,tint,'480 giờ trực tiếp')+
    rule(335,78,335,121,dim,1.5,'5 4')+rule(335,162,335,177,dim)+rule(380,162,380,177,dim)+rule(335,171,380,171,dim)+txt(357,195,'Thiếu 60 giờ',rust,18),
    'Trong 560 giờ lương có 420 giờ trực tiếp và 140 giờ việc khác. Để sản xuất đủ cần 480 giờ trực tiếp.'),
    'Hai dải cùng thang giờ. Ô 140 giờ ở góc trên dành cho việc khác.');
 },
 ()=>p('Cần làm 950 + 40 − 30 = 960 bộ. Năng suất 360 / 180 = 2 bộ mỗi giờ trực tiếp nên cần 480 giờ. Quỹ hiện có 4 × 140 × 0,75 = 420 giờ trực tiếp. Nếu tăng ca chỉ để làm hàng thì trả thêm <strong>60 giờ</strong>. Nếu tăng ca vẫn dành một phần tư cho việc khác thì cần trả thêm <strong>80 giờ</strong> vì 60 / 0,75 = 80.')+
   ask('Không tăng ca, đội còn dành được tối đa bao nhiêu phần trăm giờ lương cho việc khác?','Còn 560 − 480 = 80 giờ, bằng 80 / 560 = 1/7 quỹ giờ lương, xấp xỉ 14,29%. Nếu chỉ chọn phần trăm nguyên thì 14% cho đủ giờ, 15% chỉ để lại 476 giờ trực tiếp.'),
 S['7.4']);

// Chương 8. Tồn kho.
add('IM1023','8.1','Bao nhiêu thùng thực sự ở trên đường?',
 p('Cứ 4 ngày lại có một xe chở 60 thùng rời kho. Xe đi đúng 10 ngày. Tuyến đã chạy đều từ lâu. Chọn lúc xe C vừa xuất phát làm mốc 0. Quan sát đến khi chuyến kế tiếp rời kho.'),
 ()=>{
  const x=n=>65+n*82;
  const blocks=[['A',2,'đến sau 2 ngày'],['B',4,'còn trên đường'],['C',4,'vừa xuất phát']];
  const chart=[0,1,2,3,4].map(n=>txt(x(n),28,n,ink,19)+rule(x(n),40,x(n),169,dim,1,'3 6')).join('')+
    right(450,28,'ngày',dim,18)+blocks.map(([name,d,s],j)=>{
     const y=46+j*42;
     return left(22,y+22,name,ink,20)+rect(x(0),y,d*82,30,j===0?fog:wash,2,j===0?blue:green)+txt(x(0)+d*41,y+21,s,j===0?blue:green,18);
    }).join('')+txt(x(1),196,'180 thùng',blue,20)+txt(x(3),196,'120 thùng',green,20);
  return fig(art(208,chart,'Từ mốc 0 đến 2 có ba chuyến cùng trên đường. Từ 2 đến 4 còn hai chuyến.'),'Mỗi dải chỉ phần hành trình nằm trong bốn ngày đang xét. A đã đi 8 ngày và B đã đi 4 ngày trước mốc 0.');
 },
 ()=>p('Hai ngày đầu có ba xe, hai ngày sau còn hai. Tồn trên đường bình quân là (180 × 2 + 120 × 2) / 4 = <strong>150 thùng</strong>. Kiểm lại bằng tốc độ 60 / 4 = 15 thùng/ngày nhân với 10 ngày. Tại từng thời điểm giữa hai lần giao nhận, trên đường chỉ có 120 hoặc 180 thùng.')+
   ask('Nếu thời gian đi giảm còn 9 ngày, trong một vòng có bao lâu cả ba xe cùng đi?','A chỉ còn đi 1 ngày. Có ba xe trong 1 ngày và hai xe trong 3 ngày. Bình quân (180 + 3 × 120) / 4 = 135 thùng, đúng bằng 15 × 9.'),
 S['8.1']);

// Cùng hai trục khi đổi S. Các đường đều được tính từ D, S, H.
const tonKho=v=>{
 const D=7200,H=12,S=[12,27,48][v],Q=Math.sqrt(2*D*S/H),dat=q=>D*S/q,giu=q=>H*q/2,tong=q=>dat(q)+giu(q);
 const lo=[80,120,180],tot=lo.reduce((a,b)=>tong(a)<=tong(b)?a:b);
 return {S,D,H,Q,dat,giu,tong,lo,tot}
};
add('IM1023','8.2','Đặt bao nhiêu bộ mỗi lần thì ít tốn nhất?',
 p('Kho dùng đều 7.200 bộ mỗi năm. Mỗi lần đặt tốn S nghìn đồng, bất kể lô lớn hay nhỏ. Giữ một bộ suốt một năm tốn 12 nghìn đồng. Kho nhận trọn lô khi vừa hết hàng và mua cùng đơn giá. Thử đoán xem khi phí đặt tăng, kho nên đặt lô lớn hơn hay nhỏ hơn.'),
 v=>{
   const {S,D,H,Q,dat,giu,tong,lo,tot}=tonKho(v);
   const X=q=>67+(q-80)*362/220,Y=u=>265-180*u/5000;
   const curve=(cost,color,width,dash='')=>trace(Array.from({length:111},(_,i)=>{const q=80+i*2;return (i?'L':'M')+X(q).toFixed(2)+' '+Y(cost(q)).toFixed(2)}).join(''),color,width,dash);
   const legend=(x,color,tag,dash='')=>rule(x,24,x+30,24,color,3.4,dash)+left(x+39,30,tag,color,17,650);
   let w=legend(11,rust,'Phí đặt','7 5')+legend(155,blue,'Phí giữ','2 5')+legend(300,green,'Tổng phí');
   w+=left(9,62,'Nghìn đồng/năm',dim,16)+right(445,62,'Đáy ở Q* = '+Q+' bộ',green,17,690);
   for(let u=0;u<=5000;u+=1000) w+=rule(67,Y(u),429,Y(u),u?line:dim,u?1:1.4)+right(56,Y(u)+5,fmt(u,0),dim,15);
   for(const q of [80,120,180,240,300])w+=rule(X(q),265,X(q),271,dim,1.4)+txt(X(q),290,String(q),Q===q?green:dim,16,Q===q?700:540);
   w+=rule(67,85,67,265,dim,1.4)+rule(X(Q),Y(tong(Q)),X(Q),265,green,1.8,'4 4')+
       curve(dat,rust,2.9,'7 5')+curve(giu,blue,2.8,'2 5')+curve(tong,green,3.2)+
       lo.map(q=>dot(X(q),Y(tong(q)),4.3,paper,green,2.5)).join('')+
       dot(X(Q),Y(tong(Q)),6.5,green,paper,2.0)+dot(X(Q),Y(dat(Q)),4.6,paper,ink,2)+
       txt(244,319,'Cỡ lô Q (bộ mỗi lần đặt)',ink,17,600);
   const description='Với phí đặt '+S+' nghìn đồng, hai khoản bằng nhau ở lô '+Q+' bộ. Tổng chi phí đặt và giữ thấp nhất là '+fmt(tong(Q))+' nghìn đồng một năm.';
   return fig(art(333,w,description),'Mỗi vòng tròn rỗng trên đường tổng ứng với một cỡ lô trong bảng. Chấm đặc đánh dấu đáy. Dóng xuống, bạn sẽ gặp giao điểm của hai đường chi phí thành phần.')+
    grid('Ba cỡ lô nhà cung cấp chấp nhận · nghìn đồng/năm',['Lô (bộ)','Đặt','Giữ','Tổng'],lo.map(q=>[q,fmt(dat(q)),fmt(giu(q)),q===tot?'<strong>'+fmt(tong(q))+'</strong>':fmt(tong(q))]));
 },
 v=>{
  const {S,D,H,Q,dat,giu,tong,lo,tot}=tonKho(v);
  return p('Với lô Q, số lần đặt trong năm là 7.200/Q. Kho giảm đều từ Q về 0 nên tồn trung bình là Q/2. Nhân mỗi lượng với đơn giá tương ứng, ta được <strong>7.200 × '+S+'/Q</strong> cho đặt hàng và <strong>12 × Q/2</strong> cho lưu kho. Hai số đều tính bằng nghìn đồng mỗi năm.')+
   p('Tích hai khoản phí luôn bằng '+fmt(D*S*H/2)+'. Với hai số dương có tích cố định, tổng nhỏ nhất khi chúng bằng nhau. Giải 7.200 × '+S+'/Q = 12 × Q/2 cho <strong>Q* = '+Q+' bộ</strong>. Mỗi khoản tốn '+fmt(dat(Q))+' nghìn, tổng '+fmt(tong(Q))+' nghìn đồng/năm.')+
   p(tot===Q?'Trong ba lô được phép, '+tot+' bộ cũng là lô rẻ nhất. '+(v===0?'Hai lô 80 và 180 cùng tốn 1.560 nghìn do tiền đặt và tiền giữ đổi chỗ.':'So với khi S = 12, phí đặt tăng 2,25 lần nhưng cỡ lô chỉ tăng 1,5 lần. Cỡ lô tỷ lệ với căn bậc hai của phí đặt.'):'Nhà cung cấp chỉ giao lô 80, 120 hoặc 180 bộ. Dù đáy ở 240 bộ, phương án khả thi rẻ nhất là 180 bộ, tốn 3.000 nghìn đồng/năm, cao hơn mức đáy 120 nghìn.')+
   p('<strong>Đi ngược từ hai lô ngang phí.</strong> Với hai cỡ khác nhau a và b, phần phí đặt giảm DS(b − a)/(ab) vừa bằng phần phí giữ tăng H(b − a)/2. Khử b − a được ab = 2DS/H = Q*². Khi S = 12, ta kiểm lại bằng √(80 × 180) = 120 bộ.')+
   ask('Kho khác có hai lô 50 và 200 bộ ngang tổng phí đặt và giữ. Cỡ tối ưu liên tục là bao nhiêu?','√(50 × 200) = 100 bộ. Nếu giá mua thay đổi theo bậc, cần tính thêm tiền mua và so các phương án hợp lệ ở từng bậc.');
 },S['8.2'],choose('Phí đặt S mỗi lần',['12 nghìn đồng','27 nghìn đồng','48 nghìn đồng']));


add('IM1023','8.3','Một máy chạy hai mã, vòng lặp dài bao lâu?',
 p('Mỗi vòng dài T giờ nguyên, máy chạy mỗi mã một lần và mất tổng cộng 2 giờ đổi mã. Mỗi giờ dùng đều 15 kg X và 5 kg Y. Khi làm X máy cấp 30 kg/giờ, khi làm Y máy cấp 20. Khi bắt đầu chạy X thì kho X trống. Chỉ xét giờ máy và chỗ chứa X.'),
 v=>{
   const cap=[75,60,50][v],lim=cap/7.5;
   const cells=Array.from({length:6},(_,j)=>{
     const t=6+j,x=95+60*j,ok=t>=8&&t<=lim;
     return txt(x,31,t,ink,20)+txt(x,70,fmt(.25*t),t>=8?green:rust,19)+txt(x,111,fmt(7.5*t),t<=lim?green:rust,19)+
      rect(x-27,130,54,34,ok?wash:tint)+txt(x,154,ok?'Đạt':'Loại',ok?green:rust,18);
   }).join('');
   return fig(art(176,left(8,31,'T (giờ)',ink,18)+left(8,70,'Dư giờ',dim,17)+left(8,111,'Đỉnh X',dim,17)+cells,
    'Sức chứa X là '+cap+' kg. Các vòng từ 8 giờ mới đủ thời gian đổi mã. '+(lim>=8?'Vòng đạt từ 8 đến '+Math.floor(lim)+' giờ.':'Không có vòng đáp ứng cả hai giới hạn.')),
    'Dư giờ là thời gian còn lại trước khi đổi mã. Đỉnh X đo bằng kg. Dòng cuối xét cả hai điều kiện.');
 },
 v=>p('Phần thời gian máy chạy là 15/30 + 5/20 = 0,75. Cần 0,25T ≥ 2 nên <strong>T ≥ 8 giờ</strong>. X chạy nửa vòng, mỗi giờ kho tăng 30 − 15 = 15 kg. Đỉnh X là 7,5T kg.')+
   p(['Kho chứa 75 kg nên T ≤ 10. Các vòng 8, 9 và 10 giờ đều đạt.','Kho chứa 60 kg nên T ≤ 8. Chỉ vòng 8 giờ đạt.','Kho chứa 50 kg nên T ≤ 50 / 7,5, tức dưới 7 giờ. Không có vòng nào đủ cả thời gian và chỗ chứa.'][v])+
   ask('Nếu kho chứa 75 kg, thời gian đổi mã tổng cộng được phép dài nhất bao lâu?','Vòng dài nhất là 10 giờ, dành được 0,25 × 10 = 2,5 giờ để đổi mã. Tăng tiếp sẽ buộc vượt trần kho hoặc thiếu giờ máy.'),
 S['8.3'],choose('Chỗ chứa X',['75 kg','60 kg','50 kg']));

add('IM1023','8.5','Chờ bốn ngày, đệm có phải gấp bốn?',
 p('Trung bình mỗi ngày khách cần 30 bộ. Độ lệch chuẩn của nhu cầu ngày là 5 bộ, cho biết mức dao động quanh con số 30. Kho dành đệm bằng hai độ lệch chuẩn của <strong>tổng</strong> nhu cầu trong lúc chờ hàng. Hãy xem các ngày biến động cùng nhau hay độc lập.'),
 v=>{
   if(v===3){
    const pair=(x,d,f,b)=>rect(x,54,204,75,b,4,f)+txt(x+102,82,d+' ngày · 50%',f,20)+txt(x+102,110,d+' × 30 = '+(d*30)+' bộ',f,20);
    const chart=txt(230,27,'Trung bình chờ 4 ngày',ink,21)+pair(12,3,green,wash)+pair(244,5,blue,fog)+
       tip(114,134,186,172,green)+tip(346,134,274,172,blue)+txt(230,199,'Trung bình chung 120 bộ',ink,20);
    return fig(art(216,chart,'Thời gian chờ có hai khả năng ngang nhau. Nếu chờ 3 ngày thì trung bình cần 90 bộ, nếu chờ 5 ngày thì 150 bộ.'),
      'Chỉ riêng số ngày chờ đã làm hai mức nhu cầu trung bình lệch 30 bộ về hai phía của 120.');
   }
   const k=[2,3,4][v],sd=k*5;
   const box=Array.from({length:k*k},(_,i)=>rect(20+i%k*34,20+Math.floor(i/k)*34,34,34,v===2?fog:wash,0,v===2?blue:green)).join('');
   const label=['4 ngày độc lập','9 ngày độc lập','4 ngày lệch y hệt'][v];
   return fig(art(198,box+rule(20,165,20+k*34,165,green,2)+rule(20,161,20,169,green)+rule(20+k*34,161,20+k*34,169,green)+
    left(20,191,sd+' bộ',green,19)+txt(308,35,label,ink,20)+txt(308,75,'Phương sai = '+sd**2+' bộ²',blue,19)+
    txt(308,111,'Độ lệch chuẩn = '+sd+' bộ',green,19)+txt(308,151,'Đệm = 2 × '+sd+' = '+sd*2+' bộ',ink,19),
    label+'. Phương sai tổng là '+(sd**2)+' bộ bình phương. Độ lệch chuẩn của tổng là '+sd+' bộ.'),
    'Mỗi ô vuông có cạnh 5 bộ, diện tích 25 bộ². Cạnh của cả hình cho biết độ lệch chuẩn của tổng.');
 },
 v=>{
   const test=ask('Chờ 4 ngày độc lập. Muốn đệm không quá 24 bộ, độ lệch chuẩn mỗi ngày tối đa bao nhiêu nếu các ngày cùng độ lệch chuẩn?','Gọi độ lệch chuẩn một ngày là σ. Đệm bằng 2 × σ × √4 = 4σ. Từ 4σ ≤ 24 suy ra σ ≤ 6 bộ. Trung bình ngày quyết định phần nhu cầu dự kiến, nên không cần nó để xét riêng đệm.');
   if(v===3)return p('Giả sử nhu cầu các ngày độc lập với nhau và với thời gian chờ. Phương sai trong mỗi trường hợp là 3 × 25 hoặc 5 × 25 bộ², bình quân bằng 100 bộ². Hai mức trung bình 90 và 150 lại cách 120 cùng một khoảng 30 bộ, góp thêm 30² = 900 bộ².')+
     p('Phương sai tổng bằng 100 + 900 = 1.000 bộ². Ngưỡng đặt lại là 120 + 2√1.000 ≈ 183,25 bộ. Làm tròn lên thành <strong>184 bộ</strong>. Nếu thay thời gian chờ bằng đúng 4 ngày, phép tính sẽ bỏ mất phần 900 bộ².')+test;
   const d=[4,9,4][v],sd=[10,15,20][v],mean=d*30;
   const why=v===2?'Nếu hôm đầu lệch bao nhiêu thì cả ba ngày sau cũng lệch y hệt, tổng sai lệch gấp 4. Độ lệch chuẩn là 4 × 5 = 20 bộ. Diện tích lúc này gồm 16 ô.':
    'Bình phương độ lệch chuẩn cho ta phương sai. Khi các ngày độc lập, cộng phương sai rồi lấy căn. Với thời gian chờ cố định L ngày, độ lệch chuẩn tổng là 5√L. Ở đây √('+d+' × 25) = '+sd+' bộ.';
   return p(why)+p('Đặt lại ở vị thế tồn kho <strong>'+d+' × 30 + 2 × '+sd+' = '+(mean+2*sd)+' bộ</strong>. Nếu số ngày chờ cũng biến động, cần xét thêm nguồn dao động ấy.')+test;
 },
 S['8.5'],choose('Thử thay thời gian và quan hệ giữa các ngày',['4 ngày độc lập','9 ngày độc lập','4 ngày lệch y hệt','Chờ 3 hoặc 5 ngày']));

// Chương 9. Từ thời điểm cần linh kiện đến lịch có thể thực hiện.
add('IM1023','9.1','Sổ báo 150 chốt, có đủ để bắt đầu lắp?',
 p('Đầu tuần 1, vị thế tồn kho là 150 chốt. Trong đó có 40 chốt hẹn về đầu tuần 4 và 30 chốt đầu tuần 6. Kho không nợ, không dành riêng hàng. Phải lắp mới và giao 24 giá sách đầu tuần 5. Lắp mất 2 tuần và mỗi giá cần 4 chốt ngay khi bắt đầu.'),
 ()=>{
  const rows=[[1,'Trên kệ',80],[4,'Nhận 40',120],[6,'Nhận 30',150]];
  const chart=txt(230,25,'Số chốt có thể cấp nếu chưa dùng',ink,20)+
    rows.map(([w,n,q],j)=>{
      const y=49+j*46;
      return left(10,y+20,'T'+w,ink,19)+left(55,y+20,n,dim,18)+rect(148,y,1.65*q,26,j?green:blue,2)+right(445,y+20,q,ink,19);
    }).join('')+rule(306.4,35,306.4,176,paper,5)+rule(306.4,35,306.4,176,rust,2,'4 5')+txt(306.4,199,'Cần 96',rust,19);
  return fig(art(211,chart,'Nếu chưa cấp chốt nào, đầu tuần 1 có 80, đầu tuần 4 có 120 và đầu tuần 6 có 150 chốt. Cần cấp 96 chốt một lần.'));
 },
 ()=>p('Cần cấp cùng lúc 24 × 4 = 96 chốt. Muốn giao đầu tuần 5 phải phát lệnh đầu tuần 3. Khi đó chỉ có 150 − 40 − 30 = 80 chốt, còn thiếu <strong>16 chốt</strong>. Biết tổng trên sổ chưa đủ, phải đọc cả tuần nhận từng lô.')+
   ask('Nếu giao đầu tuần 6 và chỉ cấp chốt khi bắt đầu lắp, có còn thiếu không?','Phát đầu tuần 4. Lô 40 về kịp trước khi cấp, nên còn 80 + 40 − 96 = 24 chốt sau khi cấp. Lô tuần 6 chưa tham gia.'),
 S['9.1']);

add('IM1023','9.2','Cuối tuần dư hàng, khách nào vẫn phải đợi?',
 p('Quầy có 20 bộ đầu ngày 1. Hai khách hẹn lấy 27 bộ cuối ngày 2 và 24 bộ cuối ngày 4. Một đơn cũ gồm 36 bộ sẽ về trong tuần. Nếu có nợ, quầy giao bù ngay khi nhận hàng.'),
 v=>{
   const days=[20,v?29:-7,29,5],x=i=>78+i*100,y=t=>155-2.85*t;
   const chart=txt(230,25,'Tồn trừ nợ cuối ngày (bộ)',ink,20)+rule(24,155,432,155,dim,1.6)+left(5,161,'0',dim,18)+
    days.map((q,i)=>rect(x(i)-26,Math.min(y(q),155),52,Math.abs(y(q)-155),q<0?rust:green,1)+
      txt(x(i),q<0?y(q)+23:y(q)-8,q<0?'−'+Math.abs(q):q,q<0?rust:green,20)+txt(x(i),232,'Ngày '+(i+1),ink,18)).join('');
   return fig(art(244,chart,'Số bộ tồn trừ nợ vào bốn cuối ngày lần lượt là '+days.join(', ')+'.'),
    'Cột dưới vạch 0 biểu thị hàng còn nợ. Số bộ trên kệ luôn từ 0 trở lên.');
 },
 v=>p(v?'Nhận trước khi giao ngày 2, quầy còn 20 + 36 − 27 = 29 bộ. Sau ngày 4 còn 5 bộ, cả hai khách đúng hẹn.':
   'Khách đầu lấy 20 bộ đúng hẹn, <strong>7 bộ giao muộn</strong>. Ngày 3 nhận 36 bộ, bù 7 còn 29. Sau ngày 4 còn 5. Phép cộng cả tuần 20 + 36 − 27 − 24 = 5 đã che mất thời điểm bị thiếu.')+
   ask('Nếu đơn cũ vốn về ngày 3, tối thiểu bao nhiêu bộ phải chuyển về trước hạn thứ nhất để tránh trễ?','Chuyển 7 bộ. Ngày 2 vừa đủ 20 + 7 = 27. Đơn cũ ngày 3 chỉ còn 36 − 7 = 29 bộ. Phải giảm dòng hẹn ngày 3 đúng phần đã chuyển.'),
 S['9.2'],choose('Ngày nhận trọn 36 bộ',['Đầu ngày 3','Đầu ngày 2']));

add('IM1023','9.3','Hai nhánh trên sơ đồ có thể làm cùng lúc?',
 p('Một bộ kệ cần hai cụm H và J lúc bắt đầu lắp. H mất 3 tuần, J mất 4 tuần, lắp chung mất 2 tuần. Vật liệu sẵn từ đầu tuần 1, hạn giao đầu tuần 9. Mỗi thanh kéo từ đầu tuần này đến đầu tuần khác.'),
 v=>{
   const x=t=>58+(t-1)*39.8;
   const data=v?[[1,4,'H'],[1,5,'J'],[5,7,'Lắp']]:[[1,4,'H'],[4,8,'J'],[8,10,'Lắp']];
   const chart=txt(230,24,v?'Hai máy riêng cho H và J':'H và J dùng chung một máy',ink,20)+
    Array.from({length:10},(_,j)=>txt(x(j+1),55,j+1,dim,18)+rule(x(j+1),64,x(j+1),191,dim,1,'3 6')).join('')+
    data.map(([a,b,s],i)=>{
     const y=72+i*41;
     return right(46,y+22,s,ink,18)+rect(x(a),y,x(b)-x(a),30,i===2?fog:wash,2,i===2?blue:green)+txt((x(a)+x(b))/2,y+22,a+' → '+b,i===2?blue:green,18);
    }).join('')+rule(x(9),58,x(9),69,rust,2.6)+rule(x(9),190,x(9),201,rust,2.6)+txt(x(9),221,'Hạn 9',rust,19);
   return art(234,chart,v?'Hai nhánh chạy song song. Cụm cuối xong đầu tuần 5, lắp đến đầu tuần 7.':'Cùng máy nên H xong đầu tuần 4 rồi J mới bắt đầu. J xong đầu tuần 8, lắp đến đầu tuần 10.');
 },
 v=>p('Từ hạn giao lùi 2 tuần, <strong>cả hai cụm phải có chậm nhất đầu tuần 7</strong>. '+
    (v?'Hai cụm làm đồng thời từ đầu tuần 1. Nhánh dài hơn mất 4 tuần, đủ cụm đầu tuần 5. Lắp ngay thì xong đầu tuần 7, sớm 2 tuần.':
    'Máy chỉ có 7 − 1 = 6 tuần để làm hai cụm. Cần 3 + 4 = 7 tuần nên dù đổi thứ tự cũng trễ ít nhất 1 tuần. Lịch trên đạt đúng mức trễ đó.'))+
   ask('Nếu dùng chung một máy, muốn giao đúng hạn thì phải chuẩn bị từ lúc nào?','Đếm lùi 7 tuần từ đầu tuần 7 được đầu tuần 0, tức một tuần trước mốc có vật liệu. Cần báo thiếu thời gian để điều chỉnh cam kết hoặc năng lực. Đổi nhãn tuần không tạo thêm giờ máy.'),
 S['9.3'],choose('Năng lực làm cụm',['Chung một máy','Hai máy độc lập']));

add('IM1023','9.4','Khôi phục số hàng đã dùng từ tiền giữ kho',
 p('Kho trống trước khi nhận 72 bộ đầu tuần 1. Dùng ngay 24 bộ, phần còn lại chỉ dùng ở tuần 2 và 5. Cuối tuần 5 hết hàng. Kho tính 3 nghìn đồng mỗi bộ qua mỗi lần chuyển tuần và thu tổng 324 nghìn đồng.'),
 ()=>{
  const chart=txt(230,24,'Số bộ còn lại cuối từng tuần',ink,20)+
   [48,20,20,20,0].map((n,i)=>{
     const x=53+88*i,y=164-2.1*n;
     return (n?rect(x-29,y,58,164-y,i?fog:wash,2,i?blue:green):'')+
      txt(x,y-10,i>0&&i<4?'x':n,i?blue:green,21)+txt(x,193,'T'+(i+1),ink,19);
   }).join('')+rule(12,164,448,164,dim,1.5)+txt(230,227,'48 + x + x + x = 108 bộ·tuần',green,20);
  return fig(art(239,chart,'Cuối tuần 1 còn 48 bộ. Số x cuối tuần 2 được giữ thêm qua ba mốc trước khi dùng hết ở tuần 5.'),'Ba cột x cùng chiều cao vì tuần 3 và 4 không có lượt dùng. Hình minh họa quan hệ, không có thang chia để đọc x.');
 },
 ()=>p('Gọi x là số bộ dành cho tuần 5. Tiền giữ tương ứng 324 / 3 = 108 bộ·tuần. Sau mốc đầu còn 108 − 48 = 60 bộ·tuần, nên <strong>x = 60 / 3 = 20 bộ</strong>. Tuần 2 đã dùng 48 − 20 = 28 bộ.')+
   ask('Nếu vẫn dùng 20 bộ cuối cùng nhưng sớm hơn một tuần thì phí giảm bao nhiêu?','Hai mươi bộ bớt qua một lần chuyển tuần. Phí giảm 20 × 1 × 3 = 60 nghìn đồng. Kiểm bằng 3 × (48 + 20 + 20) = 264 nghìn đồng.'),
 S['9.4']);

// Chương 10. Lịch mở máy, mốc sẵn sàng và hạn khách.
add('IM1023','10.1','Còn 20 giờ đến hạn, sao phải tăng ca?',
 p('Đơn cần 6 giờ máy, tới lúc 15 giờ hôm nay và được làm ngay. Hẹn khách 11 giờ mai. Mỗi ngày xưởng chạy từ 8 đến 12 giờ và từ 13 đến 17 giờ, chỉ ngừng đơn theo lịch nghỉ. Có thể tăng ca ngay sau 17 giờ hôm nay.'),
 ()=>{
   const x=h=>76+(h-8)*36;
   const axis=(y,name)=>left(9,y+23,name,ink,19)+rule(x(8),y+35,x(18),y+35,dim,1.5)+
     [8,11,12,13,15,17,18].map(h=>rule(x(h),y+35,x(h),y+41,dim,1.5)+txt(x(h),y+63,h,dim,18)).join('');
   const slot=(y,a,b,lab,bg,col)=>rect(x(a),y,x(b)-x(a),34,bg,1,col)+txt((x(a)+x(b))/2,y+24,lab,col,20);
   const chart=left(9,25,'Giờ theo đồng hồ mỗi ngày',ink,20)+
      axis(63,'Nay')+slot(63,15,17,'2 giờ',wash,green)+slot(63,17,18,'+1',tint,rust)+
      right(439,51,'Tăng ca',rust,18)+
      axis(180,'Mai')+slot(180,8,11,'3 giờ',wash,green)+rule(x(11),163,x(11),216,rust,2.8)+txt(x(11),156,'Hạn 11 giờ',rust,19);
   return fig(art(261,chart,'Để kịp 11 giờ mai cần chạy 15 tới 17 giờ hôm nay, tăng ca 17 đến 18 giờ và chạy 8 đến 11 giờ mai.'),
     'Mỗi dòng là một ngày. Chỉ các ô có số trong dải được dùng để làm đơn. Hai hàng dùng chung thang giờ.');
 },
 ()=>p('Khoảng từ lúc nhận tới hạn dài 20 giờ. Giờ máy thường trước hạn chỉ có (17 − 15) + (11 − 8) = 5. Vì vậy phải <strong>tăng ca ít nhất 1 giờ</strong>. Lịch trên đạt đúng mức ấy. Nếu không tăng ca, đến 12 giờ mai mới xong. Thời gian lưu là 21 giờ, trễ 1 giờ theo đồng hồ.')+
   ask('Nếu cần 7 giờ máy và khách cho đến 13 giờ 30 ngày mai, có thể bỏ tăng ca không?','Ngày đầu chỉ chạy được 2 giờ. Hôm sau có 4 giờ buổi sáng và nửa giờ sau giờ nghỉ trưa. Tổng 6,5 giờ, nên tối nay vẫn cần tăng ca ít nhất nửa giờ.'),
 S['10.1']);

add('IM1023','10.2','Máy đang rảnh, có nên đợi thêm một giờ?',
 p('Một máy làm trọn từng việc. A tới ở giờ 0, chạy 6 giờ. B tới ở giờ 1, chạy 2 giờ và hẹn ở giờ 4. Xưởng muốn giảm độ trễ lớn nhất. So cách chọn hạn sớm nhất trong số việc đã sẵn với cách chủ động đợi B.'),
 v=>{
   const due=v?4:11,x=h=>36+h*35;
   const task=(y,a,b,l,c,bg)=>rect(x(a),y,x(b)-x(a),34,bg,2,c)+txt((x(a)+x(b))/2,y+24,l,c,20);
   const row=(y,title,late)=>left(17,y-12,title,ink,19)+right(440,y-12,'Trễ nhất '+late+' giờ',rust,19);
   const markup=row(55,'Làm ngay',4)+task(55,0,6,'A',green,wash)+task(55,6,8,'B',blue,fog)+
     row(148,'Chờ B',v?5:0)+rect(x(0),148,35,34,paper,0,dim)+task(148,1,3,'B',blue,fog)+task(148,3,9,'A',green,wash)+
     rule(x(0),203,x(11),203,dim,1.8)+[0,1,3,4,6,8,9,11].map(h=>rule(x(h),203,x(h),210,dim,1.6)+txt(x(h),232,h,ink,18)).join('')+
     rule(x(4),188,x(4),204,rust,2.5)+(v?'':rule(x(11),188,x(11),204,rust,2.5))+
     txt(230,267,v?'A và B cùng hạn giờ 4':'Hạn B ở giờ 4, hạn A ở giờ 11',rust,19);
   return fig(art(282,markup,'A hẹn ở giờ '+due+'. Làm A trước thì A và B xong ở 6 và 8. Chờ B thì B và A xong ở 3 và 9.'),
     'Trục ngang tính theo giờ. Ô trống đầu dòng dưới là 1 giờ chủ động để máy nghỉ.');
 },
 v=>p('Nếu cứ có việc sẵn là làm, tại giờ 0 chỉ chọn được A. B phải đợi tới giờ 6, xong lúc 8, trễ 8 − 4 = 4 giờ. '+
   (v?'A cũng trễ 2 giờ nên mức lớn nhất là 4 giờ. Chờ B thì A xong lúc 9, trễ 9 − 4 = 5 giờ. Lần này <strong>làm ngay</strong> tốt hơn.':
   'Nếu đợi B đến giờ 1, B xong ở giờ 3 và A xong ở giờ 9. Cả hai còn sớm, nên mức trễ lớn nhất giảm từ 4 giờ xuống <strong>0 giờ</strong>. Độ lệch hạn lớn nhất lại là −1 giờ.'))+
   ask('Giữ hạn B ở giờ 4. Hạn A phải là mấy giờ để hai lịch cùng có mức trễ lớn nhất bằng 4 giờ?','Khi chờ B, chỉ A có thể trễ. A xong ở giờ 9 nên phải hẹn A ở giờ 9 − 4 = 5. Kiểm ngược lịch làm ngay, A trễ 1 giờ, B trễ 4 giờ, mức lớn nhất đúng bằng 4 giờ.'),
 S['10.2'],choose('Hạn giao của A',['Giờ 11','Giờ 4']));
})();

// Hình giải thích theo đúng dữ liệu của từng câu IM1023. Tái sử dụng bảng màu của sổ học.
const CauNoiIM262=(()=>{
 const {art,fig,p,ref,rect,txt,left,right,trace,tip,rule,dot,fmt,paper,ink,dim,green,wash,blue,fog,rust,tint,gold,wheat,line}=NOI_BAI;
 const mini={"1.1":{"kind":"trực tiếp","title":"Biến đầu vào thành giá trị","note":"","refs":[[15,"5","Buổi 1–2, chức năng tổ chức và quản lý sản xuất."],[0,"5","Phạm vi chương đầu."],[1,"3–7","Phân công giữa các bộ phận và vai trò vận hành."],[1,"8–9","Đầu vào, chuyển hóa, đầu ra, dòng phản hồi và quản lý."],[13,"1–2","Ôn lại chức năng và khái niệm quản lý."]],"quick":[[1,"3–7"],[13,"1–2"]],"links":["1.2"],"cases":[{"id":"1.1a","title":"Khách đổi cách nhận hàng, ta đếm đầu ra thế nào?","q":"Khách đặt 40 bộ tài liệu. Tổ in đã in xong cả 40, đóng được 36 và giao đủ bộ cho 32 khách. Mỗi khách đặt một bộ. Hai tổ cùng dùng dòng báo cáo “hoàn thành”. Tổ in báo 40, quầy giao báo 32. Hai số có mâu thuẫn không?","table":null,"steps":["Vẽ ba cửa kiểm theo thứ tự in, đóng, giao. Trước cửa đóng còn 40 − 36 = 4 bộ. Trước cửa giao còn 36 − 32 = 4 bộ.","Đếm số đã đến tay khách cho tỷ lệ 32/40 = 80%. Nếu chỉ xem công đoạn in, đầu ra của công đoạn là 40 và tỷ lệ đạt kế hoạch in là 100%.","Hai số mô tả hai ranh giới khác nhau. Hỏi tiếp khách cần nhận bộ giấy hay chỉ cần tệp. Đổi cam kết có thể làm thay đổi cả công đoạn cuối lẫn cách đếm."],"answer":"Ghi rõ điểm bắt đầu, điểm kết thúc và đơn vị trước khi gắn một con số với kết quả của cả hệ thống.","tryQ":"Nếu 4 trong 8 khách còn chờ đồng ý nhận tệp thay giấy và đã nhận đủ tệp, tỷ lệ hoàn tất theo cam kết mới là bao nhiêu?","tryA":"Có 32 bộ giấy và 4 tệp đã giao, tổng 36 khách khác nhau. Tỷ lệ là 36/40 = 90%. Tách riêng số bộ giấy còn ở xưởng để theo dõi vật tư.","level":"vận dụng"}]},"1.2":{"kind":"liên hệ","title":"Năng suất và công suất","note":"Bài giảng cũ minh họa quy đổi giờ công và sản lượng. Công thức năng suất và hai loại công suất có nguồn riêng trong sổ.","refs":[[1,"5","Xác định năng lực phục vụ là một việc của vận hành."],[6,"21–23","Giờ công một đơn vị, suất lao động ngày và số lao động."]],"quick":[[1,"5"],[6,"21–23"]],"links":["7.4"],"cases":[{"id":"1.2a","title":"Tổ nào làm được nhiều hơn với cùng một giờ công?","q":"Xét hai ca của cùng dây chuyền, mỗi ca kéo dài 8 giờ. Tất cả lao động có mặt suốt ca. Công suất thiết kế là 360 bộ/ca, công suất hữu hiệu là 300 bộ/ca. Chỉ tính bộ đạt. Quản đốc thấy ca B có sản lượng cao hơn và cho rằng B cũng có năng suất lao động cao hơn.","table":[["Ca","Số người","Bộ đạt"],["A","3","240"],["B","4","288"]],"steps":["Nếu hỏi mức dùng công suất thiết kế, B đạt 288/360 = 80%. So với công suất hữu hiệu, B đạt 288/300 = 96%. Hai cách chia cùng dùng bộ trên một ca.","Để tính năng suất lao động, đổi người thành giờ công. A dùng 3 × 8 = 24 giờ công, B dùng 4 × 8 = 32 giờ công.","A đạt 240/24 = 10 bộ mỗi giờ công. B chỉ đạt 288/32 = 9. Dây chuyền đưa ra thêm 48 bộ nhưng mỗi giờ công làm ít hơn một bộ."],"answer":"Tổng số bộ tăng giúp giao nhiều hơn. Năng suất giờ công giảm là một thông tin khác cần giải thích.","tryQ":"Giữ 32 giờ công, B cần bao nhiêu bộ để bằng năng suất của A? Có vượt công suất hữu hiệu đã cho không?","tryA":"B cần 32 × 10 = 320 bộ, cao hơn công suất hữu hiệu 20 bộ và thấp hơn mức thiết kế 40 bộ. Cần xem lại điều kiện vận hành trước khi nhận mức này làm kế hoạch.","level":"vận dụng"}]},"1.3":{"kind":"trực tiếp","title":"Chiến lược và mười quyết định","note":"","refs":[[15,"5","Mười quyết định và chiến lược vận hành."],[0,"5","Chương giới thiệu và chiến lược."],[1,"10","Danh mục quyết định, gồm cả bảo trì và chuỗi cung ứng."],[1,"11–12","Giao đúng lúc và phối hợp trong chuỗi."],[1,"15–16","Chu kỳ thiết kế, cá biệt hóa, tổ chức công việc và môi trường."],[1,"17–18","Ba hướng cạnh tranh và chi phí."],[1,"21–24","Khác biệt hóa và đáp ứng."],[13,"2–3","Tổng hợp mười nhóm, xu hướng và chiến lược."]],"quick":[[1,"10"],[13,"2–3"]],"links":[],"cases":[{"id":"1.3a","title":"Hai lần giao giấy có giữ được lời hẹn?","q":"Xưởng dùng đều 6 ram mỗi giờ suốt 4 giờ. Kho trống. Có thể nhận đủ 24 ram lúc mở cửa hoặc nhận 12 ram lúc mở cửa và 12 ram đúng cuối giờ thứ hai. Xưởng muốn giảm số ram phải chứa mà vẫn in liên tục. Điều gì xảy ra nếu lần giao thứ hai chậm nửa giờ?","table":null,"steps":["Nhận cả lô cần chỗ cho 24 ram. Chia đôi và giao đúng nhịp sử dụng thì kho chứa nhiều nhất 12 ram.","Sau hai giờ, 12 ram đầu đã hết. Nếu giữ lịch giao 12 rồi 12 mà chuyến sau trễ nửa giờ, xưởng phải dừng nửa giờ, hụt 6 × 0,5 = 3 ram so với nhu cầu.","Muốn đủ cho độ trễ đã nêu mà giữ tổng 24 ram, có thể hẹn chuyến đầu 15 ram, chuyến sau 9 ram. Kiểm tra xem nhà cung cấp có chấp nhận đổi lượng giao hay không."],"answer":"Chia lô giảm nhu cầu chỗ chứa. Để vận hành đúng lúc (JIT), xưởng cần kiểm cả thời điểm giao và khả năng giữ cam kết của nguồn cung.","tryQ":"Nếu lần sau có thể trễ một giờ, tối thiểu phải nhận bao nhiêu ram lúc mở cửa?","tryA":"Nhận đủ cho ba giờ đầu, tức 3 × 6 = 18 ram. Chuyến sau còn 6 ram.","level":"vận dụng"}]},"2.1":{"kind":"không trực tiếp","title":"Kiểm chứng nhu cầu","note":"Đề cương lưu năm 2022 chưa tách khởi nghiệp thành một chương. Dùng bản đồ cảm nhận để đặt giả thuyết về khách hàng. Ngưỡng mua trong bài do người soạn đặt.","refs":[[15,"5","Buổi 3–4 mang tên Dự báo."],[0,"5","Chương 2 cũ là Dự báo."],[3,"16–20","Nguồn ý tưởng, cách nhìn của khách, nhóm khách và đối sánh."],[3,"21–22","Kiểm tra nhu cầu trong nghiên cứu khả thi."],[13,"10","Ôn ý tưởng và thị trường."]],"quick":[[3,"16–20"],[13,"10"]],"links":["4.2"],"cases":[{"id":"2.1a","title":"Từ bản đồ cảm nhận đến một lần trả tiền","q":"Khảo sát 100 người cùng phân khúc, 60 người thích giao nhanh và 45 người thích giá thấp. Mỗi người có thể chọn cả hai. Nhóm khởi nghiệp muốn kết luận có 45 khách sẵn sàng trả thêm tiền cho dịch vụ giao nhanh. Kết luận vướng ở đâu?","table":null,"steps":["Khoanh hai nhóm trên cùng tập 100 người. Số chọn cả hai ít nhất là 60 + 45 − 100 = 5, nhiều nhất là 45. Chưa biết hai nhóm chồng lên nhau bao nhiêu.","Ngay cả khi có đủ 45 người muốn cả hai, “thích giá thấp” và “chịu trả phí giao nhanh” vẫn là hai câu hỏi khác nhau.","Đưa cùng một lựa chọn có ghi rõ giá, thời hạn và mức phí tới những khách đủ điều kiện. Ghi số thực sự đặt và trả tiền trong khoảng quan sát, cùng số người được mời."],"answer":"Bản đồ nhu cầu giúp quyết định nên thử điều gì. Một cam kết thanh toán cho chính dịch vụ đó cung cấp thêm bằng chứng về khả năng mua.","tryQ":"Trong 40 khách được mời, 12 người chọn gói và 9 người trả tiền. Nếu đích là ít nhất 25% số được mời thực sự trả tiền, còn thiếu mấy khách?","tryA":"Cần 0,25 × 40 = 10 khách. Chín người trả tiền là 22,5%, còn thiếu một. Tỷ lệ 9/12 trả lời câu hỏi khác.","level":"vận dụng"}]},"2.2":{"kind":"không trực tiếp","title":"Đổi mới ở đâu và quyết định tiếp theo","note":"Tài liệu cũ cho ví dụ thiết kế và thay đổi công nghệ. Dùng nguồn riêng của mục này khi xem xét mô hình kinh doanh và dòng tiền.","refs":[[15,"5–6","Buổi 3–5 đi từ dự báo sang thiết kế."],[3,"22–24","Sàng lọc thị trường, kinh tế và kỹ thuật."],[3,"43–44","Mục đích ứng dụng công nghệ và đối tượng được thay đổi."],[13,"11–12","Ôn công nghệ sản phẩm và quá trình."]],"quick":[[3,"22–24"],[13,"11–12"]],"links":["4.3","6.3","4.2"],"cases":[{"id":"2.2a","title":"Một thay đổi giúp ai trước?","q":"Quầy photo thử hai thay đổi độc lập trên cùng loại đơn. Nhóm A cho khách xem trước bản dàn trang, chưa đổi thiết bị. Nhóm B đổi cách xếp lệnh in, khách vẫn gửi và nhận tài liệu như cũ. Hãy nêu điều mỗi nhóm cần đo trước khi quyết định mở rộng.","table":null,"steps":["Nhóm A thay đổi phần dịch vụ khách được dùng. Đếm số đơn được khách chấp nhận ngay, số phải sửa và thời gian khách tự kiểm.","Nhóm B thay đổi quy trình bên trong. Đếm phút chuyển việc, số đơn đúng hẹn và số lỗi trên cùng loại đơn. Nếu thời gian chạy giảm nhưng hàng chờ tăng, khách vẫn có thể nhận trễ.","Giữ quy mô, loại đơn và thời hạn tương đương giữa các lần so. Một thay đổi có thể vừa cải thiện trải nghiệm vừa giảm chi phí, nên kiểm cả hai phía."],"answer":"Quyết định mở rộng dựa vào lợi ích tăng thêm sau chi phí và điều kiện tối thiểu mà dịch vụ đã hứa.","tryQ":"Nhóm A tiết kiệm 3 nghìn đồng mỗi đơn và tốn thêm 900 nghìn mỗi tháng. Có 280 đơn phù hợp mỗi tháng, chưa định giá lợi ích khác. Đã bù được phí chưa?","tryA":"Tiết kiệm 840 nghìn, còn thiếu 60 nghìn đồng. Mốc bù phí là 900/3 = 300 đơn. Nếu cần cân nhắc lợi ích giữ khách, phải có số liệu bổ sung.","level":"vận dụng"}]},"3.1":{"kind":"trực tiếp","title":"Quy trình dự báo và tầm hạn","note":"","refs":[[2,"2–3","Dự báo phục vụ quyết định và cần kiểm tra sai số."],[2,"5–8","Tầm hạn, chi phí triển khai, tổn thất do sai và khả năng giải thích."],[12,"2","Nêu bảy bước trong danh mục nội dung, không liệt kê từng bước."],[15,"5","Đề cương học kỳ 20212, chương 2, gồm tầm hạn và bảy bước."]],"quick":[[2,"2–3"],[12,"2"]],"links":["3.5"],"cases":[{"id":"3.1a","title":"Dùng tám tháng có đáng trả phí mở dịch vụ?","q":"Một tiệm định mua dữ liệu để dự báo đơn hàng. Qua thử trên cùng những tuần bán hàng, tiệm ước tính mỗi tháng sẽ bớt được 80 nghìn đồng tiền giao gấp và hủy hàng. Dịch vụ thu 300 nghìn lúc mở và 50 nghìn mỗi tháng. Tạm coi mức tiết kiệm duy trì đều. Có nên mua cho tám tháng nếu chỉ tính các khoản trên?","level":"đọc thêm","steps":["Mỗi tháng dùng dịch vụ, tiệm còn lợi 80 − 50 = 30 nghìn đồng trước khi trừ phí mở.","Sau tám tháng, lợi 8 × 30 = 240 nghìn. Trừ 300 nghìn ban đầu còn âm 60 nghìn. Nếu hợp đồng chỉ kéo dài tám tháng, giữ cách cũ ít tốn tiền hơn.","Mỗi tháng thu lại được 30 nghìn sau phí tháng. Cần 300/30 = 10 tháng để bù phí mở. Mức tiết kiệm 80 nghìn là ước tính từ đợt thử, nên kiểm tra lại khi lượng đơn thay đổi."],"tables":[],"tryQ":"Nếu định dùng trong 12 tháng, mỗi tháng phải giảm thiệt hại ít nhất bao nhiêu để đủ bù phí?","tryA":"Chia 300 nghìn cho 12 tháng được 25 nghìn một tháng. Cộng 50 nghìn phí tháng được 75 nghìn. Nếu vẫn giảm được 80 nghìn, lợi cả năm là 60 nghìn đồng."}]},"3.2":{"kind":"trực tiếp","title":"Phân biệt loại thông tin và dạng biến động","note":"","refs":[[2,"4–5","Tách chuỗi thời gian, biến giải thích và nhận định khi lịch sử ít phù hợp."],[2,"9–13","Nhận biết dạng dữ liệu và tổng hợp ý kiến quản lý, lưu ý thứ tự phát biểu."],[2,"14–16","Delphi, phản hồi ẩn danh và thiên lệch khi dùng dự báo từ người bán."],[12,"2–3","Vị trí các cách dự báo trong bài tập."],[15,"5","Đề cương nêu phân biệt định tính, định lượng và chuỗi thời gian."]],"quick":[[2,"4–5"],[12,"2–3"]],"links":["3.1"],"cases":[{"id":"3.2a","title":"Ba người báo ba số, có thể lấy ngay số trung bình?","q":"Tiệm mở dịch vụ đóng lịch theo yêu cầu, chưa có lịch sử bán. Trưởng cửa hàng dự đoán 60 đơn tuần đầu. Hai nhân viên bán hàng báo 30 và 36 đơn, chưa nói rõ phạm vi. Tiệm định dùng số nhân viên tự báo để giao chỉ tiêu cá nhân sau này. Có nên lấy ngay bình quân 42 đơn làm cam kết cho cả tiệm?","level":"cốt lõi","steps":["Bình quân (60 + 30 + 36)/3 = 42 chỉ có nghĩa khi cả ba cùng ước lượng tổng số đơn của tiệm trong một tuần. Nếu 30 và 36 là hai khu vực riêng, trước hết cần gộp các đơn không trùng.","Gắn chỉ tiêu vào số tự báo có thể khiến người bán dè dặt. Hãy tách ước lượng khỏi thương lượng chỉ tiêu và yêu cầu nêu số khách đã hỏi, số đã đặt cọc cùng giả thiết chuyển thành đơn.","Muốn dùng Delphi, hãy thu riêng ý kiến chuyên gia, gửi lại bản tổng hợp ẩn danh kèm lý do, rồi lấy ước lượng vòng sau. Thống nhất cao vẫn có thể sai nếu cả nhóm cùng bỏ sót một sự kiện."],"tables":[{"title":"Ba cách lấy ý kiến cho cùng một dịch vụ","header":["Nguồn","Điều có thể biết","Điều cần hỏi lại"],"rows":[["Nhóm quản lý","Lịch mở cửa và quảng bá","Có ai đổi số chỉ vì nghe trưởng nhóm nói trước?"],["Người bán tại quầy","Khách nào đã hỏi và định mua bao nhiêu","Một khách ghé hai quầy có bị đếm hai lần?"],["Nhóm chuyên gia theo Delphi","Ước lượng độc lập và các giả thiết","Sau phản hồi chung, vì sao mỗi người giữ hay sửa số?"]],"stage":"solution"}],"tryQ":"Ba người đều sửa về đúng 42 sau khi trưởng nhóm công khai chốt 42. Đã đủ dấu hiệu của Delphi chưa?","tryA":"Chưa. Việc nghe một con số công khai rồi đồng ý chưa cho thấy có vòng đánh giá riêng và phản hồi tổng hợp ẩn danh. Nên kiểm tra giả thiết và đối chiếu với số đơn thực nhận khi có dữ liệu."}]},"3.3":{"kind":"trực tiếp","title":"Dự báo bằng các quan sát gần nhất","note":"","refs":[[2,"21–25","Trượt cửa sổ hai và ba kỳ, so độ lệch tuyệt đối."],[2,"26–27","Gắn trọng số theo tuổi dữ liệu. Dòng tuần 7 có một số hạng in nhầm."],[12,"6","Bài 2 yêu cầu tự lập chuỗi dự báo và tính sai số."],[12,"8","Bài 4 đặt trung bình trượt cạnh trung bình có trọng số và san bằng."],[12,"10–11","Bài 6 và 7 dùng trọng số tương đối, đổi thang và đổi thứ tự."]],"quick":[[2,"21–25"],[12,"6"]],"links":["3.4","3.5"],"cases":[{"id":"3.3a","title":"Một phần cho tuần cũ, ba phần cho tuần mới","q":"Tiệm bán túi vải ghi số túi giao đủ theo tuần là 56, 60, 48, 52 và 60. Cuối mỗi tuần, tiệm dùng hai số thực gần nhất để dự báo tuần kế. Nếu cho tuần mới gấp ba phần tuần cũ thì dự báo tuần 6 là bao nhiêu?","level":"cốt lõi","steps":["Một phần cộng ba phần thành bốn. Dự báo tuần 3 bằng (56 + 3 × 60)/4 = 59 túi. Đổi sang 2 phần và 6 phần sẽ nhân cả tử và mẫu lên hai lần.","Khi đã biết tuần 3 giao 48, hãy đẩy khung đi một tuần. Số 60 từ tuần mới trở thành tuần cũ. Dự báo tuần 4 là (60 + 3 × 48)/4 = 51.","Tuần 6 dùng 52 và 60, cho 58 túi. Nếu chia đều thì được 56. Chưa có số thực tuần 6 để chấm hai dự báo này."],"tables":[{"title":"Mỗi dòng chỉ dùng hai tuần nằm trước tuần cần dự báo","header":["Dự báo cho tuần","Số cũ","Số mới","Chia đều","Một phần cũ, ba phần mới"],"rows":[[3,56,60,58,59],[4,60,48,54,51],[5,48,52,50,51],[6,52,60,56,58]],"stage":"solution"}],"tryQ":"Giữ tuần 5 là 60 túi nhưng đổi quy tắc thành ba phần cho tuần cũ, một phần cho tuần mới. Dự báo tuần 6 có giữ nguyên không?","tryA":"Kết quả thành (3 × 52 + 60)/4 = 54 túi. Nhân mọi trọng số với cùng một số dương giữ nguyên tỷ lệ. Hoán đổi vị trí hai trọng số làm tỷ lệ giữa hai tuần thay đổi."}]},"3.4":{"kind":"trực tiếp","title":"San bằng mũ và xu thế tuyến tính","note":"Nên tính lại từng kỳ theo công thức dự báo, nhất là khi đổi hệ số và thời điểm khởi tạo.","refs":[[2,"28–31","San bằng mũ từ giá trị khởi đầu và thử hệ số khác trên cùng chuỗi."],[12,"7–9","Bài 3–5 cập nhật liên tiếp và đánh giá hai giá trị α."],[12,"10","Bài 6 đặt san bằng mũ cạnh hai dạng trung bình trượt."]],"quick":[[2,"28–31"],[12,"7–9"]],"links":["3.3","3.5"],"cases":[{"id":"3.4a","title":"Sau tuần bán chậm, nên hạ dự báo bao nhiêu?","q":"Tiệm có dãy số túi giao trong năm tuần là 56, 60, 48, 52, 60. Trước tuần 1, cả hai cách đều dự báo 40 túi. Một cách sửa một phần tư chênh lệch mỗi lần, cách kia sửa một nửa. Hãy tính đến tuần 6.","level":"cốt lõi","steps":["Dự báo tuần 1 thấp hơn thực tế 56 − 40 = 16 túi. Bù một phần tư thì dự báo tuần 2 là 44. Bù một nửa thì được 48.","Sang tuần 3, hai dự báo đã tách thành 48 và 54. Mở số thực 48. Cách đầu giữ nguyên 48 cho tuần 4. Cách sau sửa xuống 54 + 0,5 × (48 − 54) = 51.","Sau khi biết số thực tuần 5, dự báo tuần 6 lần lượt là 49 + 0,25 × 11 = 51,75 và 51,5 + 0,5 × 8,5 = 55,75 túi. Giữ số lẻ để chấm mô hình. Chuyện đặt bao nhiêu túi nguyên là bước sau."],"tables":[{"title":"Ghi dự báo trước khi mở số thực cùng hàng","header":["Tuần","Thực tế","Dự báo với α = 0,25","Dự báo với α = 0,5"],"rows":[[1,56,40,40],[2,60,44,48],[3,48,48,54],[4,52,48,51],[5,60,49,"51,5"],[6,"Chưa có","51,75","55,75"]],"stage":"solution"}],"tryQ":"Nếu sửa số thực tuần 5 từ 60 thành 64, dự báo của tuần nào thay đổi đầu tiên và mỗi cách thay đổi bao nhiêu?","tryA":"Dự báo tuần 5 đã lập từ trước. Từ tuần 6, cách thứ nhất tăng 0,25 × 4 = 1 thành 52,75. Cách thứ hai tăng 0,5 × 4 = 2 thành 57,75."}]},"3.5":{"kind":"trực tiếp","title":"Đánh giá sai số trên cùng các kỳ","note":"","refs":[[2,"17–20","Độ lệch có dấu, MSE, căn của MSE và MAD. Tệp dùng ký hiệu SE cho căn MSE."],[2,"24–25","Hai cửa sổ bắt đầu dự báo ở hai tuần khác nhau."],[2,"27","Trung bình có trọng số bắt đầu chấm từ tuần 4."],[2,"30–31","Chấm san bằng từ tuần 1 và nhận xét chọn hệ số. Cần tính lại trên kỳ chung nếu so nhiều mô hình."],[12,"4–6","Các thước đo và bài 1–2 so sai số theo kỳ."],[12,"9–10","Bài 5–6 yêu cầu MAD và MSE sau khi lập các dãy dự báo."]],"quick":[[2,"17–20"],[12,"4–6"]],"links":["3.3","3.4"],"cases":[{"id":"3.5a","title":"Cùng ba tuần, hai tiêu chí có thể chọn hai cách khác nhau","q":"Tiệm giao 56, 60, 48, 52 và 60 túi trong năm tuần. Dự báo trước một tuần bằng trung bình trượt hai kỳ, trượt hai kỳ với trọng số 1 và 3 từ cũ đến mới, rồi san bằng mũ với α bằng 0,25 và 0,5. Hai cách san bằng cùng dự báo 40 túi trước tuần 1. Trên những tuần có đủ dữ liệu để so, cách nào có MAD nhỏ nhất và cách nào có MSE nhỏ nhất?","level":"cốt lõi","steps":["Lấy số thực trừ dự báo cùng tuần. Muốn tính MAD, lấy trị tuyệt đối từng sai số rồi tính trung bình. Muốn tính MSE, bình phương từng sai số rồi tính trung bình. Chỉ chấm tuần 3, 4 và 5 vì hai cách trượt cần đủ hai tuần trước, còn tuần 6 chưa có số thực. Cả hai chỉ tiêu đều chia cho 3. Chỉ làm tròn ở kết quả cuối.","Với α = 0,25, tổng độ lệch tuyệt đối bằng 0 + 4 + 11 = 15, còn tổng bình phương bằng 0 + 16 + 121 = 137. Chia ba, ta có MAD thấp nhất, bằng 5 túi.","Với α = 0,5, tổng độ lệch tuyệt đối là 15,5 nhưng tổng bình phương chỉ là 36 + 1 + 72,25 = 109,25. MSE thấp nhất thuộc cách này. Sai lệch 11 túi ở cách trước bị phạt nặng khi bình phương.","Trang 18 của bài giảng Kỹ thuật dự báo trong bộ cũ dùng SE để chỉ căn của MSE. Theo ký hiệu trong sổ, đại lượng ấy là RMSE. Với α = 0,5, RMSE = √(109,25/3) ≈ 6,03 túi. Đọc định nghĩa trước khi dùng chữ viết tắt."],"tables":[{"title":"Chỉ chấm ba tuần có đủ dự báo và số thực","header":["Cách","Dự báo tuần 3, 4, 5","Sai số từng tuần","MAD (túi)","MSE (túi²)"],"rows":[["Trượt hai tuần","58 · 54 · 50","−10 · −2 · 10","7,33","68,00"],["Trượt có trọng số","59 · 51 · 51","−11 · 1 · 9","7,00","67,67"],["San bằng α = 0,25","48 · 48 · 49","0 · 4 · 11","5,00","45,67"],["San bằng α = 0,5","54 · 51 · 51,5","−6 · 1 · 8,5","5,17","36,42"]],"stage":"solution"}],"tryQ":"Nếu chỉ so hai cách san bằng trên cả năm tuần, hãy thêm hai sai số đầu là 16 và 16 cho α = 0,25, còn 16 và 12 cho α = 0,5. Cách nào có MAD thấp hơn?","tryA":"Với α = 0,25, MAD bằng (32 + 15)/5 = 9,4 túi. Với α = 0,5, MAD bằng (28 + 15,5)/5 = 8,7 túi. Thứ tự đổi vì đã đổi tập tuần. Cả năm tuần dùng được khi chỉ so hai cách san bằng. Muốn so cả bốn cách trong bảng, hãy trở về ba tuần chung."}]},"4.1":{"kind":"trực tiếp","title":"Từ tiếng nói khách hàng tới đặc tính kỹ thuật","note":"Đọc hình nhu cầu và mái QFD. Khi cộng điểm, dùng đúng trọng số trong câu đang làm. Một số tổng mẫu trên trang 39 không tái hiện được theo dữ kiện của chính bảng.","refs":[[15,"6","Buổi 5, thiết kế sản phẩm và dịch vụ."],[3,"31","Mô hình Kano, phản ứng khi có và khi thiếu một thuộc tính."],[3,"32–34","Bốn ma trận nối tiếp và sáu vùng của ngôi nhà chất lượng."],[3,"35–38","Nhu cầu, so với đối thủ và đặc tính thiết kế."],[3,"39","Thang liên hệ và cách bố trí hàng, cột. Tránh chép tổng cột."],[3,"40–41","Tương quan giữa thông số và đặt đích thiết kế."],[13,"9–10","Tên các nhóm Kano. Đọc cùng hình gốc."],[13,"12–13","Các phần của QFD và mục đích liên kết ma trận."]],"quick":[[3,"31"],[13,"9–10"]],"links":[],"cases":[{"id":"4.1a","title":"Thêm một tiện ích thì khách có vui hơn?","q":"Người dùng ứng dụng đặt chỗ phản ứng thế nào khi có hoặc thiếu từng tính năng? Dựa vào cả hai cột, tính năng nào thuộc nhóm cơ bản, tính năng nào khiến khách càng được đáp ứng càng hài lòng, tính năng nào tạo bất ngờ dễ chịu?","table":[["Tính năng","Khi có","Khi vắng"],["Giữ đúng ghế đã đặt","Coi là đương nhiên","Rất bực"],["Hiển thị nhanh","Càng nhanh càng hài lòng","Chờ lâu thì khó chịu"],["Tặng hình nền theo chuyến","Thích bất ngờ","Vẫn thấy bình thường"]],"steps":["Đúng ghế là điều cơ bản (M). Thiếu làm khách bực, đáp ứng thì thường chỉ đạt mức họ mong đợi.","Tốc độ trong khoảng khảo sát là thuộc tính một chiều (O). Sự hài lòng tăng khi chờ ít hơn.","Hình nền có dấu hiệu hấp dẫn (A). Người dùng thích khi được tặng và vẫn chấp nhận lúc thiếu."],"answer":"Bảo đảm đúng ghế trước khi lấy số lượt thích hình nền làm bằng chứng chất lượng. Phân nhóm Kano phụ thuộc khách và thời điểm khảo sát.","tryQ":"Nếu có hay thiếu hình nền đều như nhau thì sao? Nếu khách còn thấy nó gây phiền?","tryA":"Thờ ơ cả hai chiều gợi ý nhóm trung tính (I). Nếu khách thích tính năng này biến mất, có thể xếp vào nhóm đảo ngược (R). Cần hỏi riêng từng nhóm người dùng.","level":"vận dụng"},{"id":"4.1b","title":"Cột nhiều điểm có xóa được đánh đổi?","q":"Đèn phải nặng không quá 300 g và sáng ít nhất 6 giờ. Nhóm chấm mức liên hệ mạnh 9 điểm, yếu 1 điểm. Khi nhân với trọng số từng nhu cầu rồi cộng theo cột, hướng cải tiến nào được ưu tiên? Mẫu X nặng 285 g và sáng 5 giờ, Y nặng 298 g và sáng 6,5 giờ ở cùng độ sáng. Mẫu nào đạt cả hai đích?","table":[["Nhu cầu","Trọng số","Giảm khối lượng","Tăng giờ sáng"],["Dễ mang","4","9","1"],["Sáng suốt ca","3","1","9"]],"steps":["Trong thân bảng QFD, hai cột có điểm 4 × 9 + 3 × 1 = 39 và 4 × 1 + 3 × 9 = 31. Đây là điểm ưu tiên nghiên cứu.","Phần mái của ngôi nhà chất lượng cho biết hai hướng cải tiến hỗ trợ hay cản nhau. Nếu chỉ có cách lắp thêm pin để sáng lâu hơn, đèn sẽ nặng hơn. Ghi dấu trừ cho cặp hướng đang xét, vẫn giữ nguyên 39 và 31 ở thân bảng.","Y đạt cả hai đích. X thiếu một giờ. Để theo dõi yêu cầu qua các ma trận, có thể nối từ dễ mang đến khối lượng đèn, khối lượng tối đa của vỏ, độ dày vỏ khi tạo hình rồi tiêu chí kiểm lô."],"answer":"Mẫu Y vượt qua hai điều kiện đã nêu. Muốn so giá, độ bền hay lợi thế trước đối thủ còn cần dữ liệu tương ứng.","tryQ":"Nếu thay mạch để đèn sáng lâu hơn mà khối lượng giữ nguyên, có buộc phải giữ dấu trừ cũ?","tryA":"Không. Dấu mô tả quan hệ trong phương án đang xét. Dữ kiện mới chưa cho thấy xung đột theo hướng giảm khối lượng.","level":"vận dụng"}]},"4.2":{"kind":"trực tiếp","title":"Phát triển và thử nghiệm","note":"","refs":[[0,"6","Chương 3 cũ, thiết kế."],[15,"6","Buổi 5, quá trình phát triển sản phẩm."],[3,"7–13","Hàng hóa, dịch vụ, vòng đời và vai trò các bộ phận."],[3,"14–16","Khung phát triển và xuất phát điểm ý tưởng."],[3,"17–20","Cảm nhận, nhóm khách và đối sánh."],[3,"21–24","Ba mặt khả thi trước khi cam kết đầu tư."],[3,"25–27","Mẫu, thử lại, chức năng và hình thức."],[13,"7–11","Ôn vai trò các bộ phận, vòng đời, phát sinh ý tưởng và thử mẫu."]],"quick":[[3,"7–13"],[13,"7–11"]],"links":["2.1","2.2"],"cases":[{"id":"4.2a","title":"Bản đồ còn chỗ trống, có nên đặt khuôn?","q":"Bản đồ cảm nhận cho thấy ít mẫu hộp vừa gọn vừa dễ mở. Nhóm dự kiến bán 120 hộp/tháng ở giá 70 nghìn đồng. Mỗi hộp tốn 45 nghìn, khuôn tốn 2.500 nghìn/tháng. Máy chỉ làm được 80 hộp/tháng, không có tồn hay thuê ngoài. Có thể coi dự án khả thi chưa?","table":null,"steps":["Về thị trường, vị trí còn trống là giả thuyết về nhu cầu. Cần xem nhóm khách nào thật sự đặt mua ở giá đã nêu.","Về kinh tế, bán một hộp còn 70 − 45 = 25 nghìn đồng để bù phí khuôn. Cần bán 2.500/25 = 100 hộp mỗi tháng để hòa vốn. Giả sử làm và bán được 120 hộp, phần còn lại là 120 × 25 − 2.500 = 500 nghìn.","Về kỹ thuật, với giới hạn 80 hộp, ngay cả bán hết cũng chỉ đóng góp 2.000 nghìn, còn thiếu 500 nghìn."],"answer":"Kế hoạch chưa khả thi với máy hiện tại. Cần kiểm cả người mua, tiền và khả năng làm được cùng một sản lượng.","tryQ":"Nếu trả thêm 750 nghìn mỗi tháng để nâng công suất lên 120 hộp thì sao?","tryA":"Bán hết 120 hộp chỉ góp 3.000 nghìn. Chi phí cố định thành 3.250 nghìn, vẫn thiếu 250 nghìn.","level":"vận dụng"},{"id":"4.2b","title":"Lượng bán tăng đã đủ để nhận ra giai đoạn vòng đời?","q":"Hai kỳ dài bằng nhau, cùng thị trường và cùng cách đếm. Dòng sổ bỏ túi bán 80 rồi 96 cuốn. Cả phân khúc bán 400 rồi 600 cuốn. Có thể kết luận sản phẩm đang ở giai đoạn tăng trưởng không?","table":null,"steps":["Số cuốn bán ra tăng (96 − 80)/80 = 20%. Cả phân khúc tăng (600 − 400)/400 = 50%.","Thị phần theo số lượng đi từ 80/400 = 20% xuống 96/600 = 16%, giảm 4 điểm phần trăm.","Vòng đời thường được mô tả qua giới thiệu, tăng trưởng, trưởng thành rồi suy giảm. Hai quan sát chưa tách được xu hướng dài hạn khỏi mùa vụ hay một đợt giảm giá."],"answer":"Kết luận được lượng bán tăng và thị phần giảm. Muốn xác định giai đoạn cần một chuỗi dài hơn cùng bối cảnh mở bán, giá và lợi nhuận.","tryQ":"Kỳ sau cùng phân khúc này bán 650 cuốn. Dòng sổ bỏ túi phải bán bao nhiêu cuốn để lấy lại thị phần 20% trong phân khúc?","tryA":"Cần 650 × 20% = 130 cuốn nếu giữ cùng cách đếm.","level":"vận dụng"},{"id":"4.2c","title":"Khách nào thấy mẫu mới hợp với mình?","q":"Khách chấm độ gọn và độ dễ mở theo hai thang 1 đến 5. Trên bản đồ cảm nhận, mỗi nhóm có một điểm mong muốn. Giả sử hai trục quan trọng ngang nhau và so bằng tổng độ lệch tuyệt đối trên hai trục. Mỗi nhóm thấy mẫu nào gần mong muốn hơn?","table":[["Vị trí trên bản đồ","Độ gọn","Độ dễ mở"],["Mẫu X","5","2"],["Mẫu Y","3","5"],["Mong muốn nhóm đi học","5","3"],["Mong muốn nhóm văn phòng","3","4"]],"steps":["Với nhóm đi học, X lệch |5 − 5| + |2 − 3| = 1. Y lệch |3 − 5| + |5 − 3| = 4. X gần hơn.","Với nhóm văn phòng, X lệch 2 + 2 = 4 và Y lệch 0 + 1 = 1. Y gần hơn.","Nếu muốn cải tiến X, có thể đối sánh với Y về độ dễ mở rồi kiểm thời gian mở thực tế trong cùng điều kiện. Điểm cảm nhận chưa đo trực tiếp số giây."],"answer":"Hai nhóm có thể ưu tiên hai mẫu khác nhau. Bản đồ giúp chọn điều cần hỏi tiếp, còn lượng mua phụ thuộc cả số người, giá và hành vi đặt hàng.","tryQ":"Nếu chỉ biết có 30 người đi học và 10 người văn phòng trong mẫu khảo sát, có thể dự báo bán đúng 30 chiếc X và 10 chiếc Y không?","tryA":"Không. Gần điểm mong muốn chưa đủ để xác nhận mỗi người mua một chiếc hoặc để ngoại suy từ mẫu khảo sát ra thị trường.","level":"đọc thêm"}]},"4.3":{"kind":"trực tiếp","title":"Thiết kế cho sản xuất và lắp ráp","note":"","refs":[[15,"6","Buổi 5 nêu thiết kế cho chế tạo."],[3,"26–29","Đặc tính sử dụng, hình thức, chuẩn hóa, đơn giản hóa và mô-đun."],[3,"44–46","Công nghệ sản phẩm, quá trình và hỗ trợ bằng máy tính."],[3,"47–48","Ước chi phí theo thành phần, lắp ráp và sản xuất phụ."],[3,"51","Những mục tiêu về môi trường khi thiết kế."],[13,"11–12","Thiết kế sản xuất và công nghệ."]],"quick":[[3,"26–29"],[13,"11–12"]],"links":["2.2"],"cases":[{"id":"4.3a","title":"Giảm chi phí lắp ráp có lợi với đơn nào?","q":"Hai kiểu vỏ cùng đạt yêu cầu. Các khoản tiền tính theo nghìn đồng. Phí dụng cụ phát sinh một lần cho mỗi đơn. Đơn 400 chiếc và đơn 800 chiếc nên chọn kiểu nào?","table":[["Kiểu","Chi tiết/chiếc","Lắp/chiếc","Hỗ trợ/chiếc","Dụng cụ/đơn"],["A","14","5","1","0"],["B","13","2","3","1.200"]],"steps":["A tốn 20 mỗi chiếc. B tốn 18 mỗi chiếc, vì giảm 1 cho chi tiết và 3 cho lắp nhưng tăng 2 cho hỗ trợ.","Mỗi chiếc bù được 2 cho phí dụng cụ. Hai phương án bằng nhau tại 1.200 ÷ 2 = 600 chiếc.","Đơn 400 chiếc tốn 8.000 với A và 8.400 với B. Đơn 800 chiếc tốn 16.000 với A và 15.600 với B."],"answer":"Đơn 400 chọn A, đơn 800 chọn B. Thiết kế có máy tính hỗ trợ (CAD) giúp kiểm hình dạng. Chế tạo có máy tính hỗ trợ (CAM) liên quan đến cách gia công. Muốn so khả năng tháo, sửa hay tái chế cần tiêu chí riêng.","tryQ":"Nếu phí dụng cụ đã trả từ năm trước, không thu hồi được và dùng tiếp miễn phí thì sao?","tryA":"Lúc này cả hai đơn đều có lợi khi dùng B, tiết kiệm lần lượt 800 và 1.600 nghìn đồng.","level":"vận dụng"}]},"5.1":{"kind":"một phần","title":"Bốn dạng mặt bằng","note":"","refs":[[15,"6","Buổi 6, vai trò và các dạng mặt bằng."],[0,"6","Chương 4 cũ, mặt bằng."],[4,"3–6","Mục tiêu, yếu tố chi phối và hai nhóm được dạy."],[4,"7–9","Bố trí theo chức năng, dòng đi khác nhau."],[4,"10–15","Bố trí theo sản phẩm, hình tuyến và đánh đổi. Chữ U nằm ở trang 13."],[13,"13–15","Ôn mục tiêu và hai nhóm bố trí."]],"quick":[[4,"3–6"],[13,"13–15"]],"links":[],"cases":[{"id":"5.1a","title":"Dây chuyền gập hình chữ U thuộc kiểu bố trí nào?","q":"Trong xưởng A, mọi hộp đều qua bốn trạm cố định theo đúng một thứ tự. Xưởng gập đường đi thành chữ U để đầu vào và đầu ra gần nhau. Xưởng B gom toàn bộ máy cắt vào một khu, máy in vào khu khác. Có lô qua cả hai khu, có lô bỏ qua in. Em cần nhìn dấu hiệu nào để phân loại?","table":null,"steps":["Ở A, thứ tự thiết bị đi theo tuyến của sản phẩm. Theo dấu một hộp sẽ thấy cùng chuỗi trạm dù mặt bằng gập lại.","Ở B, máy cùng chức năng nằm chung khu. Có lô qua cả khu cắt và khu in, có lô bỏ qua in. Tuyến đi thay đổi theo việc từng lô cần làm."],"answer":"A bố trí theo sản phẩm, B bố trí theo quá trình. Riêng đường đi chữ U chỉ cho biết hình học. Để gọi là tế bào sản xuất cần thêm thông tin về nhóm thiết bị và họ sản phẩm mà nhóm phụ trách.","tryQ":"Nếu chỉ thấy ảnh chụp từ trên cao, cần hỏi thêm gì?","tryA":"Hỏi trạm phục vụ những mã hàng nào và từng mã đi theo thứ tự nào. Một hình chữ U có thể xuất hiện ở nhiều cách tổ chức.","level":"vận dụng"}]},"5.2":{"kind":"liên hệ","title":"Lượng vận chuyển và khoảng cách","note":"","refs":[[4,"3–5","Mục tiêu di chuyển và hiệu quả bố trí."],[5,"10–12","Đọc biểu đồ quá trình với công đoạn, thời gian và quãng đường."],[13,"14","Ảnh hưởng của quãng đường và thời gian chờ."]],"quick":[[4,"3–5"],[5,"10–12"]],"links":["6.1"],"cases":[{"id":"5.2a","title":"Rút ngắn quãng đường có xóa hết thời gian chờ?","q":"Mỗi ca có 12 lô đi riêng theo thứ tự các hàng trong bảng. Chỉ tính lượt có hàng. Thời gian ở hai hàng vận chuyển chỉ gồm lúc xe chạy. Nếu cả hai đoạn đường đều ngắn đi một nửa, tốc độ xe và thời gian các khâu còn lại giữ nguyên, mỗi lô tiết kiệm mấy phút?","table":[["Khâu","Phút/lô","Mét/lô"],["Chờ in","7","0"],["In","5","0"],["Chuyển sang kiểm","2","30"],["Kiểm","3","0"],["Chuyển ra cửa","1","15"]],"steps":["Một lô đi 30 + 15 = 45 m và mất 7 + 5 + 2 + 3 + 1 = 18 phút từ khi bắt đầu chờ.","Cả ca có 12 × 45 = 540 mét di chuyển có hàng. Sau thay đổi còn 270 m. Trong phép tính này mỗi lượt chở một lô.","Thời gian đi giảm từ 3 còn 1,5 phút. Nếu các khâu khác giữ nguyên, thời gian của một lô còn 16,5 phút."],"answer":"Tiết kiệm 1,5 phút trên mỗi lô. Bảy phút chờ vẫn còn trong dữ kiện. Chưa biết nút thắt nên chưa thể hứa tăng gấp đôi sản lượng.","tryQ":"Nếu xe chở được hai lô cùng chuyến trên cả hai đoạn và luôn ghép đủ, số mét xe chạy có hàng trước khi rút đường là bao nhiêu?","tryA":"Sáu chuyến trên mỗi đoạn cho 6 × (30 + 15) = 270 m xe chạy. Tổng quãng đường của 12 lô vẫn là 540 lô·m.","level":"vận dụng"}]},"5.3":{"kind":"liên hệ","title":"Cân bằng dây chuyền","note":"Hình cũ giúp nhận ra thứ tự công việc và nơi phát sinh chờ. Công thức phân trạm nằm trong tài liệu riêng của mục này.","refs":[[4,"10–15","Bối cảnh dây chuyền sản phẩm."],[13,"14–15","Nút thắt, chờ và bán thành phẩm giữa trạm."]],"quick":[[4,"10–15"],[13,"14–15"]],"links":["1.2","7.1"],"cases":[{"id":"5.3a","title":"Thêm một trạm có cứu được hạn giao?","q":"Dây chuyền làm tuần tự bốn việc A → B → C → D. Mỗi việc do một trạm làm trọn, không được tách. Một trạm có thể ghép các việc liên tiếp. Sau khi đã chạy ổn định, dây chuyền cần ra 60 sản phẩm trong 300 phút sản xuất hữu ích. Có thể đạt bằng cách thêm trạm nối tiếp không?","table":[["Việc","A","B","C","D"],["Phút/sản phẩm","2","6","2","3"]],"steps":["Cứ 300/60 = 5 phút phải xong một sản phẩm. Tổng công là 13 phút nên phép chia 13/5 chỉ cho cận dưới 3 trạm.","Riêng B mất 6 phút. Kể cả giao B cho hẳn một trạm, trạm ấy chỉ làm được 300/6 = 50 sản phẩm. Thêm trạm sau B sẽ tạo thêm thời gian chờ ở khâu sau.","Giả sử cho phép hai trạm B giống nhau xử lý hai sản phẩm khác nhau song song. Chia đều dòng đến, mỗi trạm nhận một sản phẩm mỗi 10 phút, đủ cho việc dài 6 phút. Dùng một trạm A và một trạm ghép C với D, tải lần lượt là 2 và 5 phút."],"answer":"Với điều kiện ban đầu, không có cách phân trạm nối tiếp nào đạt yêu cầu. Tình huống hai trạm B minh họa tác động của việc nới đúng ràng buộc.","tryQ":"Giữ nguyên dây chuyền nối tiếp, đổi mục tiêu thành 50 sản phẩm. Ba trạm có đủ không?","tryA":"Có. Chu kỳ cho phép là 6 phút. Phân A riêng, B riêng, C và D chung. Tải 2, 6 và 5 phút. Hiệu suất cân bằng là 13/(3 × 6) ≈ 72,22%.","level":"vận dụng"}]},"6.1":{"kind":"một phần","title":"Khối lượng và mức đa dạng","note":"","refs":[[15,"6","Buổi 7, phân loại quá trình."],[0,"6","Chương 5 cũ, chọn quy trình."],[5,"3–6","Khối lượng, đa dạng, chuẩn hóa và hàng loạt theo yêu cầu."],[5,"8–12","Phân tích sản phẩm, biểu đồ lắp ráp và bảng công đoạn."],[5,"21","Sản lượng và mức chuẩn hóa khi chọn quy trình."],[13,"15–16","Ôn lựa chọn quá trình và khả năng tùy chỉnh."],[13,"18","Lưu đồ công đoạn và các cách mô tả quá trình."]],"quick":[[5,"3–6"],[13,"15–16"]],"links":["5.2"],"cases":[{"id":"6.1a","title":"Nhiều cấu hình có buộc phải làm từng chiếc riêng biệt?","q":"Quầy nhận đơn cho ba loại bìa, hai cỡ và hai màu. Chỉ bìa C không có cỡ lớn, ở cả hai màu. Xưởng dùng lõi và bìa chuẩn, lắp theo đơn trên cùng dây chuyền cho hàng nghìn cuốn. Có bao nhiêu cấu hình hợp lệ?","table":null,"steps":["Nếu kết hợp tự do có 3 × 2 × 2 = 12 cấu hình.","Bìa C cỡ lớn bị loại ở hai màu. Còn 12 − 2 = 10 cấu hình. Có thể kiểm lại theo bìa bằng 4 + 4 + 2.","Các bước lắp chuẩn lặp lại nhiều lần. Khác biệt giữa đơn hình thành khi chọn mô-đun, nên quy mô lớn vẫn đi cùng nhiều lựa chọn."],"answer":"Đây là ví dụ cá biệt hóa hàng loạt. “Theo đơn” cho biết lúc chốt cấu hình. “Lặp lại” mô tả cách tổ chức công việc. Một xưởng có thể có cả hai đặc điểm.","tryQ":"Thêm màu thứ ba cho mọi cặp bìa và cỡ hợp lệ thì được bao nhiêu cấu hình?","tryA":"Có 3 × 2 − 1 = 5 cặp, mỗi cặp nhận ba màu, thành 15 cấu hình. Số cấu hình chưa cho biết số cuốn mỗi loại.","level":"vận dụng"}]},"6.2":{"kind":"trực tiếp","title":"Viết phương trình chi phí","note":"","refs":[[5,"22–23","Ký hiệu chi phí, sản lượng, doanh thu và lợi nhuận."],[5,"34–35","Dữ kiện thiết bị và mức tiền tối đa để hạ biến phí."],[5,"36","Tìm mức giá tại sản lượng đã biết."],[13,"18","Ôn tổng chi phí, biến phí và doanh thu."]],"quick":[[5,"22–23"],[13,"18"]],"links":["6.3"],"cases":[{"id":"6.2a","title":"Giá thấp nhất và khoản phí đáng trả","q":"Xưởng dự kiến làm và bán hết 600 hộp/tháng. Định phí là 3.000 nghìn đồng/tháng và biến phí 20 nghìn đồng/hộp. Bộ gá mới làm biến phí giảm 10% nhưng phải thuê theo tháng. Hỏi giá đủ bù chi phí khi chưa thuê và mức thuê tối đa để ngang chi phí cũ.","table":null,"steps":["Tổng phí cũ là 3.000 + 20 × 600 = 15.000 nghìn đồng. Chia cho 600 được giá đủ bù phí là 25 nghìn đồng/hộp.","Biến phí mới bằng 20 × 0,9 = 18. Mỗi hộp tiết kiệm 2 nghìn, nên cả tháng dành được 2 × 600 = 1.200 nghìn cho phí thuê.","Thuê đúng 1.200 nghìn cho tổng 3.000 + 1.200 + 18 × 600 = 15.000 nghìn. Muốn thực sự giảm tổng phí, tiền thuê phải thấp hơn mức ấy."],"answer":"Ở mức 600 hộp mỗi tháng, bán 25 nghìn đồng một hộp vừa đủ bù chi phí cũ. Thuê bộ gá với giá 1,2 triệu đồng mỗi tháng khiến hai phương án tốn ngang nhau. Đây là mức phí thuê bàng quan.","tryQ":"Nếu còn 450 hộp mỗi tháng và bên cho thuê đòi 1 triệu đồng thì sao?","tryA":"Tiết kiệm được 450 × 2 = 900 nghìn, thấp hơn phí thuê 100 nghìn. Chưa có lợi nếu các khoản khác giữ nguyên.","level":"vận dụng"}]},"6.3":{"kind":"trực tiếp","title":"Điểm hòa vốn doanh thu – chi phí","note":"","refs":[[15,"6","Buổi 7, phân tích hòa vốn."],[5,"22–26","Doanh thu, tổng phí, điểm không lãi không lỗ."],[5,"35–36","Giá đủ bù phí khi đã ấn định số lượng."],[13,"18","Ôn khái niệm hòa vốn theo tổng chi phí và tổng doanh thu."]],"quick":[[5,"22–26"],[13,"18"]],"links":["6.2","7.3","6.4"],"cases":[{"id":"6.3a","title":"Cùng tổng số đơn, vì sao một ngày lỗ và một ngày lãi?","q":"Quầy có định phí 1,2 triệu đồng/ngày. Sau biến phí, một đơn in thường còn 10 nghìn đồng, một đơn đóng quyển còn 30 nghìn đồng. Không có chi phí nào khác. Nếu mỗi ngày đều có 80 đơn, phải có ít nhất bao nhiêu đơn đóng quyển để hòa vốn?","table":null,"steps":["Đổi định phí thành 1.200 nghìn đồng. Nếu cả 80 đơn đều là in thường, phần dùng bù định phí là 80 × 10 = 800 nghìn.","Mỗi lần thay một đơn thường bằng một đơn đóng quyển, tổng số đơn không đổi nhưng phần đóng góp tăng 30 − 10 = 20 nghìn.","Còn thiếu 400 nghìn, cần đổi ít nhất 400/20 = 20 đơn. Thử ngược với 60 đơn thường và 20 đơn đóng quyển được 600 + 600 = 1.200 nghìn."],"answer":"Điểm hòa vốn theo tổng số đơn chỉ có nghĩa khi biết cơ cấu hoặc mức đóng góp bình quân tương ứng.","tryQ":"Nếu chỉ đóng được tối đa 18 quyển mỗi ngày và vẫn nhận đúng 80 đơn, cần tăng mức đóng góp tối thiểu mỗi đơn đóng quyển lên bao nhiêu?","tryA":"62 đơn thường góp 620 nghìn. Còn thiếu 580 nghìn cho 18 quyển, cần ít nhất 580/18 ≈ 32,222 nghìn mỗi quyển. Nếu định mức theo nghìn đồng nguyên thì cần 33 nghìn, tăng 3 nghìn mỗi quyển.","level":"vận dụng"}]},"6.4":{"kind":"trực tiếp","title":"Tự làm hay mua ngoài","note":"","refs":[[15,"6","Buổi 7, mua ngoài hoặc tự làm và phân tích chi phí."],[5,"13–19","Chi phí, năng lực, chất lượng, thời gian, tin cậy, chuyên môn và bảo mật."],[5,"27–29","Điểm bàng quan mua và làm."],[5,"30–32","So sánh ba đường chi phí và điều kiện dùng giao điểm kề nhau."],[5,"33–35","So sánh nhiều thiết bị."],[5,"37","Tìm miền rẻ nhất, có phương án bị lấn át."],[13,"17–18","Yếu tố định tính khi so sánh nhà cung cấp."]],"quick":[[5,"13–19"],[13,"17–18"]],"links":["6.3"],"cases":[{"id":"6.4a","title":"Ba quy trình, ba giao điểm, mấy lần đổi cách làm?","q":"Chọn đúng một quy trình cho cả đơn Q chiếc nguyên dương. Ba quy trình đều đủ công suất, cho cùng chất lượng. Chi phí tính theo nghìn đồng. Với mỗi Q, quy trình nào rẻ nhất?","table":[["Quy trình","Định phí/đơn","Biến phí/chiếc","Tổng phí"],["A","100","9","100 + 9Q"],["B","400","6","400 + 6Q"],["C","460","3","460 + 3Q"]],"steps":["A và B bằng nhau tại Q = 100. B chỉ rẻ hơn A khi Q > 100. B và C bằng nhau tại Q = 20. B chỉ rẻ hơn C khi Q < 20.","Muốn rẻ nhất hoặc cùng rẻ nhất, B phải có Q ≥ 100 và Q ≤ 20 cùng lúc. Điều đó bất khả thi.","A và C ngang tiền khi 100 + 9Q = 460 + 3Q, tức Q = 60. Cả hai tốn 640, B tốn 760. Thêm mỗi chiếc, A tăng 9 còn C chỉ tăng 3. Vì vậy A rẻ hơn dưới mốc 60 và C rẻ hơn phía trên. Ở Q = 20, A tốn 280, dưới cả B và C cùng tốn 520."],"answer":"Từ 1 đến 59 chọn A. Tại 60 chọn A hay C đều được. Từ 61 chọn C. Chỉ có một mốc đổi lựa chọn rẻ nhất. Muốn kết luận lãi hay lỗ còn cần doanh thu.","tryQ":"Nếu C chỉ nhận tối đa 80 chiếc, Q = 110 và vẫn cấm chia đơn thì sao?","tryA":"Loại C do công suất. A tốn 1.090 và B tốn 1.060 nghìn đồng. B rẻ hơn 30 nghìn đồng.","level":"vận dụng"},{"id":"6.4b","title":"Báo giá rẻ có qua được điều kiện nhận đơn?","q":"Đơn 100 bìa phải đủ trong hai ngày. Muốn làm đơn này phải có bản vẽ. Xưởng được dùng nội bộ nhưng chỉ gửi bản vẽ cho cơ sở đã ký cam kết bảo mật. Chọn một nguồn cho cả đơn, mọi nguồn đều đạt yêu cầu chất lượng. Với thông tin hiện tại, ai đủ điều kiện?","table":[["Nguồn","Tổng phí (nghìn đồng)","Khả năng giao","Ràng buộc bản vẽ"],["Tự làm","920","100 trong hai ngày","Giữ nội bộ"],["Nhà A","760","100 trong một ngày","Chưa ký"],["Nhà B","810","100 trong ba ngày, chỉ 80 trong hai ngày","Đã ký"]],"steps":["A nhanh và rẻ nhất nhưng chưa thỏa điều kiện giữ kín bản vẽ.","B được tiếp nhận bản vẽ nhưng thiếu 100 − 80 = 20 bìa vào hạn.","Tự làm đáp ứng hạn và giữ bản vẽ trong xưởng. Nếu phải bỏ đơn khác để tự làm, khi so phí còn cần giá trị cơ hội bị mất."],"answer":"Với điều kiện hiện tại chỉ tự làm là khả thi. Khi có nhiều nguồn cùng qua các điều kiện bắt buộc, mới có cơ sở so phí và lịch sử giao đúng hẹn.","tryQ":"Nếu A ký trước khi phải nhận bản vẽ, giữ nguyên hạn, phí và mọi điều kiện khác, tiết kiệm bao nhiêu trên báo giá?","tryA":"Chọn A thay tự làm tiết kiệm 920 − 760 = 160 nghìn đồng nếu không có chi phí liên quan nào khác.","level":"vận dụng"}]},"7.1":{"kind":"trực tiếp","title":"Đặt kế hoạch đúng cấp độ","note":"","refs":[[15,"6","Buổi 8–9, hoạch định và kế hoạch sản xuất."],[0,"6","Chương 6 cũ, hoạch định tổng hợp."],[6,"3–4","Sơ đồ các cấp kế hoạch và luồng sang MPS, MRP."],[6,"5–6","Đối tượng, mục tiêu và chi phí."],[9,"3","Điều độ nằm ở cấp gần khi thực hiện."],[14,"1–2","Ôn chức năng và mục tiêu hoạch định."]],"quick":[[6,"3–4"],[9,"3"]],"links":["7.2","10.2"],"cases":[{"id":"7.1a","title":"Từ kế hoạch tháng đến danh sách việc sáng mai","q":"Suốt tháng xưởng còn 120 giờ gia công. Mẫu mỏng mất 1 giờ, mẫu dày mất 2 giờ. Kế hoạch tổng hợp ghi 100 cuốn. Lịch sản xuất chính dự kiến 80 mỏng và 20 dày. Tối nay có người đề nghị đổi 10 mỏng thành 10 dày rồi chỉ sửa thứ tự in sáng mai. Cần xem lại quyết định nào?","table":null,"steps":["Đổi kế hoạch gốc về cùng đơn vị tải. 80 × 1 + 20 × 2 = 120 giờ. Xưởng vừa đủ năng lực cho cơ cấu ban đầu.","Cơ cấu mới cho 70 × 1 + 30 × 2 = 130 giờ. Thứ tự trước sau trong một ngày không tạo thêm 10 giờ gia công cả tháng.","Quay lại lịch sản xuất chính để đổi số lượng hay kỳ giao. Nếu cam kết phải giữ nguyên, người lập kế hoạch tổng hợp cần xét thêm nguồn giờ. Sau đó mới lập lại trình tự từng việc."],"answer":"Tên cấp kế hoạch gắn với quyết định còn được thay đổi. Khi thấy lịch chi tiết vô nghiệm, hãy tìm điều kiện ở cấp trên đang làm tổng tải vượt khả năng.","tryQ":"Giữ đủ 30 cuốn dày và giới hạn 120 giờ. Nếu chỉ được chuyển đơn mỏng sang tháng sau, phải chuyển ít nhất bao nhiêu?","tryA":"Ba mươi cuốn dày cần 60 giờ. Còn 60 giờ cho 60 cuốn mỏng nên phải chuyển 70 − 60 = 10 cuốn. Đây là kiểm tổng tải, chưa đủ để hứa từng ngày giao.","level":"vận dụng"}]},"7.2":{"kind":"trực tiếp","title":"Cân đối từng kỳ","note":"Khi so với bảng cuối kỳ, nhớ cộng cả lượng nhận từ bên ngoài nếu đề có thuê ngoài.","refs":[[6,"11–12","Tồn kho và khả năng dời nhu cầu."],[6,"22–24","Tính sản lượng, biến động kho và chi phí lưu."],[6,"32–36","Mẫu bảng vận tải, số liệu, phân bổ và kiểm tra theo kỳ."],[14,"19–21","Bài ôn phân bổ nguồn và kiểm tồn. Không suy tối ưu chỉ từ bước chọn ô rẻ."]],"quick":[[6,"11–12"],[14,"19–21"]],"links":[],"cases":[{"id":"7.2a","title":"Mỗi ô nối một nguồn sản xuất với một kỳ giao","q":"Khách cần 4 thùng kỳ 1 và 7 thùng kỳ 2. Giao đúng kỳ, không nợ. Tồn trước kỳ 1 và sau kỳ 2 bằng 0. Mỗi ô tiền là chi phí giao một thùng cho kỳ ghi ở cột, tính bằng nghìn đồng, đã gồm 2 nghìn nếu cần giữ qua một kỳ. Công suất bỏ trống không tốn phí. Làm sớm bao nhiêu thùng để tổng chi phí nhỏ nhất?","table":[["Nguồn","Giao kỳ 1","Giao kỳ 2","Tối đa (thùng)"],["Giờ thường kỳ 1","10","12","6"],["Giờ thường kỳ 2","Cấm","11","5"],["Tăng ca kỳ 2","Cấm","15","2"]],"steps":["Cột 1 chỉ nhận được hàng từ kỳ 1. Dành 4 thùng cho cột này, còn công suất làm sớm tối đa 2 thùng.","Cột 2 cần 7 thùng. Lấy hết 5 thùng giá 11 là hợp lý vì nguồn này chỉ dùng được ở kỳ 2 và rẻ nhất. Hai thùng còn lại có thể lấy sớm giá 12 hoặc tăng ca giá 15.","Nếu làm sớm x thùng thì tổng phí là 4 × 10 + 5 × 11 + 12x + 15(2 − x). Với x lần lượt 0, 1, 2, tổng phí là 125, 122, 119."],"answer":"Làm 6 thùng kỳ 1, giữ 2, làm 5 kỳ 2, giao đủ 7. Đối chiếu theo kỳ cho 6 × 10 + 5 × 11 + 2 × 2 = 119 nghìn. Kết quả đã gồm phí lưu kho đúng một lần.","tryQ":"Nếu phí giữ một kỳ tăng từ 2 lên 6 nghìn mỗi thùng thì sao?","tryA":"Chi phí làm từ kỳ 1 để giao đúng kỳ 2 là 10 + 6 = 16, cao hơn 15 khi tăng ca. Làm 4 kỳ đầu, 5 thường và 2 tăng ca kỳ sau, hết 125 nghìn. Khách vẫn nhận đúng hạn.","level":"vận dụng"}]},"7.3":{"kind":"trực tiếp","title":"Chiến lược và đánh đổi","note":"","refs":[[15,"6","Buổi 8–9, các chiến lược và kỹ thuật hoạch định."],[6,"7–10","Điều chỉnh cầu, hàng trái mùa và điều kiện nguồn lực."],[6,"11–16","Kho, nhân lực, làm thêm, thời gian nhàn, thầu phụ và bán thời gian."],[6,"17–20","Thử các phương án, giữ mức và bám nhu cầu."],[6,"22–31","Đối chiếu giữ người, mua ngoài, thay đổi công suất và làm thêm."],[14,"2–4","Ôn chính sách và đánh đổi."]],"quick":[[6,"7–10"],[14,"2–4"]],"links":["7.4"],"cases":[{"id":"7.3a","title":"Hai dòng hàng trái mùa có làm đều tải?","q":"Xưởng dự kiến ghép đơn túi và bìa để dùng đều một máy. Cả hai loại đều làm được trên máy này, mỗi kỳ có 100 giờ, không có tồn đầu và phải giao đúng kỳ. Số lượng tổng cộng mỗi kỳ bằng nhau. Kế hoạch có khả thi?","table":[["Dòng hàng","Giờ/chiếc","Kỳ 1 (chiếc)","Kỳ 2 (chiếc)"],["Túi","2","50","10"],["Bìa","1","10","50"]],"steps":["Mỗi kỳ đều có 60 chiếc. Kỳ 1 cần 50 × 2 + 10 × 1 = 110 giờ. Kỳ 2 cần 10 × 2 + 50 × 1 = 70 giờ.","Hai kỳ cần 180 giờ trên tổng 200 giờ. Kỳ 1 vẫn thiếu 10 giờ và 30 giờ trống kỳ 2 đến quá muộn."],"answer":"Ghép hai dòng có đỉnh cầu ngược nhau giúp san bớt tải nếu cùng nguồn lực phù hợp. Trong ví dụ này, chưa đủ để đáp ứng hạn giao.","tryQ":"Nếu khách cho dời 5 túi từ kỳ 1 sang kỳ 2 thì sao?","tryA":"Chuyển được 5 × 2 = 10 giờ. Tải mới là 100 và 80 giờ, vừa trong hạn mức từng kỳ. Đây là thay đổi lịch nhận của khách.","level":"vận dụng"}]},"7.4":{"kind":"trực tiếp","title":"Chi phí, nhân lực và kiểm tra tính khả thi","note":"","refs":[[6,"19–24","Số ngày làm, định mức, tiền công và kho với lực lượng cố định."],[6,"25–26","Nguồn ngoài khi công suất thường quy đổi sang lao động tương đương."],[6,"27–30","Tính phí trên chênh lệch công suất tháng, cộng tổng để so."],[14,"15–18","Bài ôn về giữ mức, thay đổi công suất và phối hợp nguồn."]],"quick":[[6,"19–24"],[14,"15–18"]],"links":["7.3"],"cases":[{"id":"7.4a","title":"Giữ nguyên người, vì sao có khoản phí thay đổi?","q":"Xưởng có 4 người, mỗi người làm 5 bộ/ngày. Hai tháng có 20 rồi 22 ngày làm việc. Cả đội làm đủ giờ, không ai vào hay nghỉ. Chỉ xét chuyển từ tháng 1 sang tháng 2. Hai hợp đồng giả định tính phí riêng biệt như dưới đây. Số tiền có giống nhau không?","table":[["Hợp đồng","Căn cứ tính phí tăng","Đơn giá"],["A","Một người tuyển thêm","300 nghìn đồng/người"],["B","Một bộ tăng trong công suất tháng, kể cả do đổi số ngày","6 nghìn đồng/bộ tăng"]],"steps":["Cả đội làm được 4 × 5 = 20 bộ mỗi ngày. Công suất tháng lần lượt là 20 × 20 = 400 và 22 × 20 = 440 bộ.","A tính theo người nên phí tuyển là 0. B tính theo công suất tháng tăng nên thu (440 − 400) × 6 = 240 nghìn đồng."],"answer":"Phải đọc đơn vị đi cùng đơn giá. Đây là hai cách tính thay thế theo hợp đồng giả định. Chỉ cộng cả hai khi đề bài quy định cùng phát sinh.","tryQ":"Giả sử tháng 2 xưởng phải tự làm đủ 462 bộ trong tháng, không dùng tồn kho, không thuê ngoài hay tăng ca. Người mới làm đủ từ ngày đầu, năng suất như người cũ. Nếu chỉ tuyển trọn người, phí tuyển ít nhất theo A là bao nhiêu?","tryA":"Một người làm được 22 × 5 = 110 bộ/tháng. Nhu cầu tương đương 462 ÷ 110 = 4,2 người toàn thời gian. Cần 5 người nên tuyển thêm 1, trả 300 nghìn đồng.","level":"vận dụng"}]},"8.1":{"kind":"trực tiếp","title":"Chức năng tồn kho và phân loại ABC","note":"","refs":[[7,"2–6","Khác biệt giữa các bộ phận, vai trò đệm và khả năng che khuất trục trặc."],[7,"7–10","Mục tiêu quản trị, nguyên vật liệu, bán thành phẩm, thành phẩm và vật tư khác."],[7,"11–12","Ví dụ ABC theo tỷ trọng giá trị dùng cả năm."],[7,"14","Vốn, lưu giữ, đặt hàng và tổn thất thiếu hàng."],[15,"7","Đề cương chương 7 nêu chức năng, tác động của tồn kho và ABC."]],"quick":[[7,"2–6"]],"links":["8.5","9.1"],"cases":[{"id":"8.1a","title":"Kho đếm được 100 chiếc, có giao ngay 45 túi được không?","q":"Xưởng có 40 bộ vải đã cắt nhưng chưa may, 32 túi đã may còn chờ gắn khóa và 28 túi hoàn chỉnh đã kiểm tra. Cả ba nhóm cùng mẫu và tách biệt. Khách muốn lấy ngay 45 túi. Quản đốc nói đã có tới 100 chiếc trong kho.","level":"cốt lõi","steps":["Ba nhóm cộng thành 100 đơn vị đang ở những công đoạn khác nhau. Chỉ có 28 túi hoàn chỉnh để giao ngay, còn thiếu 45 − 28 = 17.","Từ góc nhìn cả xưởng, vải cuộn chưa đưa vào cắt là nguyên vật liệu. Hàng đã qua cắt hoặc may mà chưa hoàn tất là sản phẩm dở dang. Xếp theo công đoạn trả lời một câu khác với xếp ABC theo giá trị dùng năm.","Nếu trước bàn gắn khóa luôn dồn nhiều túi, hãy kiểm tra tốc độ xử lý hoặc các lần máy ngừng. Hàng chờ có thể giúp bàn sau tiếp tục làm khi bàn trước trục trặc, nhưng làm đầy kho chưa giải quyết nguyên nhân chậm."],"tables":[{"title":"Chọn đơn vị đếm phù hợp với câu hỏi giao hàng","header":["Đang nằm ở đâu","Số bộ hoặc túi","Giao được ngay"],"rows":[["Chờ may sau khi cắt",40,0],["Chờ gắn khóa",32,0],["Thành phẩm đã kiểm tra",28,28]],"stage":"solution"}],"tryQ":"Nếu có thể gắn khóa và kiểm tra xong 12 túi trước giờ xe tới, giả sử tất cả đạt, còn thiếu bao nhiêu?","tryA":"Được giao 28 + 12 = 40 túi nên còn thiếu 5. Chuyển 12 túi giữa hai nhóm giữ nguyên tổng 100."}]},"8.2":{"kind":"trực tiếp","title":"Lượng đặt hàng kinh tế EOQ","note":"","refs":[[7,"15–20","Giả định EOQ, mô hình nhận cả lô, tổng chi phí, số lần và độ dài chu kỳ."],[7,"21–22","Ví dụ tính cả tiền mua và khoảng cách hai lần đặt."],[11,"2","Bài 1 cấp D và H theo tháng nhưng yêu cầu chi phí năm, đồng thời đổi H."],[11,"3–4","Bài 2–3 kết nối cỡ lô, ngày làm việc, ROP và chi phí năm."]],"quick":[[7,"15–20"],[11,"2"]],"links":["8.3","8.5"],"cases":[{"id":"8.2a","title":"Đổi sang sổ năm, có cần đặt lô lớn hơn?","q":"Xưởng dùng đều 600 hộp mỗi tháng. Năm có 12 tháng, mỗi tháng 20 ngày làm việc. Đặt một lần tốn 18 nghìn đồng và giữ một hộp một tháng tốn 1,5 nghìn đồng. Nhận trọn lô khi kho vừa hết. Đơn giá không đổi. Tìm cỡ lô, khoảng cách giữa hai lần đặt và tổng phí đặt với giữ trong năm.","level":"cốt lõi","steps":["Theo tháng, Q* = √(2 × 600 × 18 / 1,5) = 120 hộp. Đổi sang năm, cả nhu cầu lẫn phí giữ đều nhân 12. Tỷ số của chúng giữ nguyên. Phí đặt tính theo đơn cũng giữ nguyên.","Mỗi ngày dùng 600/20 = 30 hộp. Một lô đủ 120/30 = 4 ngày làm việc. Kiểm bằng cách khác, mỗi năm có 7 200/120 = 60 đơn và 240/60 = 4 ngày giữa hai lần đặt.","Tiền đặt năm là 60 × 18 = 1 080 nghìn đồng. Bình quân giữ 60 hộp nên phí giữ cũng là 60 × 18 = 1 080 nghìn. Tổng hai khoản là 2 160 nghìn đồng."],"tables":[{"title":"Đổi cả nhu cầu và phí giữ về cùng một kỳ","header":["Cơ sở","Nhu cầu (hộp)","Phí giữ một hộp (nghìn đồng)","Phí một đơn (nghìn đồng)"],"rows":[["Một tháng",600,"1,5",18],["Một năm","7 200",18,18]],"stage":"solution"}],"tryQ":"Nếu phí giữ mỗi tháng tăng gấp đôi, cỡ lô tối ưu liên tục có giảm một nửa không?","tryA":"Cỡ lô mới bằng 120/√2 ≈ 84,85 hộp. Nếu lô phải nguyên, so hai số kề theo chi phí bình quân tháng 600 × 18/Q + 3 × Q/2. Với 84 hộp tốn khoảng 254,571 nghìn, với 85 hộp tốn khoảng 254,559 nghìn. Chọn 85 nếu được chuyển tồn qua tháng."}]},"8.3":{"kind":"trực tiếp","title":"Lô sản xuất hữu hạn POQ hay EPQ","note":"","refs":[[7,"25–26","POQ nghĩa là lô sản xuất. Tồn cực đại và nghiệm có tốc độ sản xuất hữu hạn."],[7,"27–29","Chia chu kỳ thành thời gian máy chạy và thời gian chỉ xuất kho."],[11,"5–6","Bài 4–5 nối sản lượng tối ưu, số lần chạy, chi phí, đỉnh tồn và chu kỳ."],[8,"20–21","Cùng chữ POQ nhưng ở MRP là số kỳ một lệnh bao phủ."]],"quick":[[7,"25–26"],[8,"20–21"]],"links":["8.2","9.4"],"cases":[{"id":"8.3a","title":"Máy chạy sáu ngày, vì sao tám ngày mới mở lô tiếp?","q":"Xưởng dùng 7 200 hộp trong 240 ngày làm việc. Máy làm 40 hộp mỗi ngày và xưởng vẫn lấy ra 30 hộp mỗi ngày, kể cả khi máy chạy. Mỗi lần chuẩn bị máy tốn 18 nghìn đồng. Giữ một hộp cả năm cũng tốn 18 nghìn. Không có hàng dự phòng. Tìm lô sản xuất kinh tế và kiểm tra một vòng nhập, xuất.","level":"đọc thêm","steps":["Mỗi ngày chạy máy, kho chỉ tăng 40 − 30 = 10 hộp. Khi làm xong, phần còn lại trong kho bằng 10/40 = 1/4 lô.","Tồn kho tăng đều từ 0 đến Q/4 rồi giảm đều về 0. Bình quân giữ nửa đỉnh, tức Q/8. Có thể dùng công thức EOQ với phí giữ hiệu dụng bằng 18 × 1/4. Vậy Q* = √[2 × 7 200 × 18 / (18 × 1/4)] = 240 hộp. Máy chạy 240/40 = 6 ngày, kho đầy nhất có 6 × 10 = 60 hộp.","Mất thêm 60/30 = 2 ngày để dùng hết. Vậy mỗi vòng là 8 ngày, cũng bằng 240/30. Có 240 ngày làm việc nên mỗi năm mở 30 lô.","Bình quân giữ 60/2 = 30 hộp. Phí chuẩn bị và giữ mỗi khoản 30 × 18 = 540 nghìn đồng, tổng 1 080 nghìn. Muốn so mua ngoài với tự làm còn phải biết chi phí một hộp và khả năng bố trí máy."],"tables":[],"tryQ":"Nếu chỉ có chỗ cho 55 hộp, cỡ lô sản xuất lớn nhất còn phù hợp là bao nhiêu khi máy được phép dừng giữa ngày?","tryA":"Đỉnh tồn bằng một phần tư lô, nên 55 × 4 = 220 hộp là giới hạn. Khi ấy máy chạy 5,5 ngày. Nếu công nghệ chỉ cho chạy số ngày nguyên, phải xét lại điều kiện đó."}]},"8.4":{"kind":"trực tiếp","title":"Chiết khấu theo số lượng","note":"Kiểm đơn vị của tỷ lệ giữ hàng và tính lại tổng phí trước khi chọn bậc giá.","refs":[[7,"30–32","Dùng tỷ lệ giá mua để tính phí giữ và xét từng khoảng giá."],[7,"33–34","So tiền mua, đặt và giữ theo bậc khả thi. Hai tổng in sai, cần tự cộng lại."],[11,"7–9","Bài 6–8 về bậc giá toàn lô và điều kiện mua tối thiểu."],[11,"10","Bài 9 so phí giữ bằng tiền cố định với phí giữ theo tỷ lệ giá mua."]],"quick":[[7,"30–32"],[11,"7–9"]],"links":["8.2"],"cases":[{"id":"8.4a","title":"Cùng một bảng giá mà hai kế toán chọn hai cỡ lô","q":"Kho dùng đều 600 hộp mỗi năm. Phí mỗi đơn là 50 nghìn đồng. Mua dưới 600 hộp giá 30 nghìn một hộp. Từ 600 trở lên, cả lô giá 28 nghìn một hộp. Nhận trọn lô, không thiếu hàng, không giới hạn sức chứa. So hai quy định về phí giữ một hộp trong năm. Quy định A thu cố định 6 nghìn. Quy định B thu 20% giá mua. Mọi số tiền trong bảng tính bằng nghìn đồng.","level":"cốt lõi","steps":["Ở bậc 30 nghìn, hai cách đều cho H = 6. Nghiệm tự do là √(2 × 600 × 50 / 6) = 100 hộp, đúng khoảng được hưởng giá ấy.","Ở bậc 28 nghìn, quy định A vẫn cho nghiệm tự do 100. Quy định B cho H = 0,2 × 28 = 5,6 nên nghiệm khoảng 103,51. Cả hai đều nằm dưới mốc 600. Trong bậc giảm giá, tổng phí đặt và giữ đã tăng theo cỡ lô nên chọn ứng viên nhỏ nhất là 600.","Ở A, lô 100 rẻ hơn 18 650 − 18 600 = 50 nghìn một năm. Ở B, lô 600 rẻ hơn 18 600 − 18 530 = 70 nghìn. Vì sao đổi lựa chọn? Với lô 600, phí giữ giảm 0,4 nghìn mỗi hộp trên 300 hộp tồn bình quân, bớt 120 nghìn. Với lô 100, phí giữ không đổi."],"tables":[{"title":"Giữ nguyên đơn giá và nhu cầu khi đổi cách tính phí giữ","header":["Quy định và cỡ lô","H","Mua cả năm","Đặt","Giữ","Tổng năm"],"rows":[["A hoặc B · 100 hộp",6,"18 000",300,300,"18 600"],["A · 600 hộp",6,"16 800",50,"1 800","18 650"],["B · 600 hộp","5,6","16 800",50,"1 680","18 530"]],"stage":"solution"}],"tryQ":"Phí giữ ở bậc giá thấp phải bằng bao nhiêu để hai lô vừa ngang tiền, nếu mọi số khác trong bảng giữ nguyên?","tryA":"Tiền mua và đặt của lô 600 là 16 850 nghìn. Còn 18 600 − 16 850 = 1 750 nghìn để giữ bình quân 300 hộp. Điểm hòa là 1 750/300 ≈ 5,833 nghìn đồng mỗi hộp mỗi năm, nằm giữa 5,6 và 6."}]},"8.5":{"kind":"trực tiếp","title":"Điểm đặt hàng lại ROP","note":"","refs":[[7,"7–8","Hai quyết định về thời điểm và số lượng đặt."],[7,"13","Phân biệt kiểm soát liên tục và xem định kỳ. Trang này chỉ minh họa hai chính sách."],[7,"23–24","Điểm tái đặt hàng theo nhu cầu trong thời gian chờ khi cầu đều."],[11,"3","Bài 2 yêu cầu suy nhu cầu ngày và điểm tái đặt từ số ngày làm việc."],[15,"7","Đề cương chỉ nêu ROP, không quy định một công thức xem xét định kỳ."]],"quick":[[7,"7–8"],[11,"3"]],"links":["9.1","9.2"],"cases":[{"id":"8.5a","title":"Đơn hôm nay về ngày 4, vì sao phải tính cả ngày 5?","q":"Cửa hàng xem lại kho và chỉ được đặt hàng vào đầu các ngày 1, 3, 5 rồi cứ cách hai ngày một lần. Mỗi đơn mới đến sau đúng ba ngày kể từ lúc đặt, trước khi bán. Đầu ngày 1 có 32 cuốn trên kệ, một đơn cũ 18 cuốn về đầu ngày 2 và không nợ khách. Nhu cầu từ ngày 1 đến 5 dự kiến là 12, 13, 15, 11 và 14 cuốn. Hôm nay cần đặt thêm bao nhiêu để bán đủ và còn 5 cuốn ngay trước khi đơn của lần xem kế tiếp có thể về?","level":"cốt lõi","steps":["Đơn ngày 1 về đầu ngày 4. Lần kế được đặt là đầu ngày 3, hàng của lần ấy sớm nhất đầu ngày 6 mới về. Kế hoạch hôm nay phải đủ qua năm ngày đầu, gồm hai ngày giữa hai lần xem và ba ngày chờ.","Trong năm ngày cần 12 + 13 + 15 + 11 + 14 = 65 cuốn. Thêm đệm 5, cần có nguồn cho 70 cuốn. Vị thế tồn kho là số trên kệ cộng số đã đặt chưa về rồi trừ số còn nợ khách, hiện bằng 32 + 18 − 0 = 50. Vậy đặt thêm 70 − 50 = 20 cuốn. Nếu vị thế đã đạt hoặc vượt mục tiêu thì đặt 0.","Đọc xuôi từng hàng để kiểm tra không hụt trước ngày 4. Ngày 2 nhận 18 cuốn đã đặt từ trước. Chúng đã nằm trong vị thế 50, nên khi về chỉ chuyển từ hàng đang đặt sang kệ.","Nếu theo dõi liên tục bằng ngưỡng nhu cầu ba ngày chờ cộng cùng 5 cuốn đệm, ngưỡng hôm nay là 12 + 13 + 15 + 5 = 45. Vị thế 50 vẫn cao hơn ngưỡng, nên quy tắc đó chưa gọi hàng."],"tables":[{"title":"Kiểm lại sau khi chọn lượng đặt ở đầu ngày 1","header":["Ngày","Cần bán","Nhận đơn cũ","Nhận từ đơn ngày 1","Cuối ngày"],"rows":[[1,12,0,0,20],[2,13,18,0,25],[3,15,0,0,10],[4,11,0,20,19],[5,14,0,0,5]],"stage":"solution"}],"tryQ":"Nếu đơn cũ 18 cuốn trễ tới đầu ngày 4, tiếp tục đặt 20 cuốn như trên có phục vụ đủ từng ngày không?","tryA":"Đến hết ngày 3 khách cần 40 cuốn, kệ chỉ có 32. Còn 8 cuốn phải giao bù nếu khách chịu đợi. Dù tổng nguồn đến hết ngày 5 vẫn vậy, đơn về ngày 4 không giải quyết được thiếu hụt trước đó."}]},"9.1":{"kind":"trực tiếp","title":"Ba hồ sơ và thời gian chờ","note":"","refs":[[8,"3–7","Nhu cầu độc lập và phụ thuộc, lịch chính, danh mục vật tư, kho, đơn hàng và thời gian thực hiện."],[8,"8–9","Cấu trúc cha và con, định mức trên từng nhánh."],[10,"2–3","Bài 1–2 cho tồn ban đầu, thời gian chờ và định mức theo mã."],[15,"7","Đề cương gồm thành phần của hệ thống, lập kế hoạch và xác định cỡ lô."]],"quick":[[8,"3–7"],[10,"2–3"]],"links":["9.2","9.3"],"cases":[{"id":"9.1a","title":"Một dòng bị thiếu có làm đổi ngày phát lệnh?","q":"Xưởng cần hoàn tất 12 bộ kệ đầu tuần 6. Lắp kệ mất một tuần. Mỗi kệ dùng 3 thanh đỡ ngay khi bắt đầu lắp. Có sẵn 10 thanh và một đơn đã đặt 8 thanh chắc chắn về đầu tuần 5 trước khi lắp. Không có nhu cầu khác hay tồn an toàn. Nhà cung cấp giao đúng lượng thiếu. Phiếu bị mất thông tin thời gian chờ mua thanh.","table":null,"steps":["Đọc lịch thành phẩm để lùi một tuần. Cần 12 × 3 = 36 thanh vào đầu tuần 5, không phải tuần 6.","Đọc hồ sơ tồn và đơn đã phát. Đến lúc dùng có 10 + 8 = 18 thanh. Cần nhận thêm 36 − 18 = 18 thanh.","Dòng mất thông tin chỉ làm mờ ngày phát lệnh. Chờ một tuần thì phát đầu tuần 4. Chờ hai tuần thì phát đầu tuần 3. Cả hai đều phải nhận đầu tuần 5."],"answer":"Tách mốc cần có hàng khỏi mốc bắt đầu đặt. Có thể biết chính xác lượng cần nhận dù chưa biết phải đặt hôm nào.","tryQ":"Nếu phát hiện 8 thanh kia đã nằm trong số 10 thanh có sẵn, đơn ấy không còn hàng về và thời gian chờ là hai tuần, hai lượng nhận và phát kế hoạch sẽ đổi ra sao?","tryA":"Xóa khoản 8 thanh hẹn về bị ghi trùng. Lượng nhận kế hoạch đầu tuần 5 thành 36 − 10 = 26 thanh. Lệnh dự kiến đầu tuần 3 cũng tăng thành 26 thanh.","level":"vận dụng"}]},"9.2":{"kind":"trực tiếp","title":"Từ nhu cầu gộp đến nhu cầu ròng","note":"","refs":[[8,"15–17","Chuyển tồn đầu qua nhu cầu từng tuần trước khi đặt đúng phần thiếu."],[8,"19","Bảng EOQ có hàng dư sau khi nhận lô. Phải phân biệt nhu cầu đã trừ tồn ban đầu với chỗ thiếu khi tính lại từng tuần."],[10,"2–3","Bài 1–2 yêu cầu tính ròng ở từng cấp."],[10,"4–8","Bài 3–4 có cột nhận theo đơn cũ và các tuần trống."]],"quick":[[8,"15–17"],[10,"2–3"]],"links":["9.4"],"cases":[{"id":"9.2a","title":"Tuần có xuất kho vẫn có thể không cần nhận lô mới","q":"Kho có 6 miếng lót trước tuần 1. Hai tuần cần 14 rồi 9 miếng. Không có đệm hoặc đơn cũ. Nhà cung cấp chỉ giao nguyên gói 20. Khi thiếu, kho nhận số gói ít nhất đủ dùng ngay đầu tuần. Hãy tính riêng chỗ thiếu trước khi nhận mới và số thật sự nhận.","level":"cốt lõi","steps":["Tuần 1 thiếu 14 − 6 = 8. Mua nguyên gói 20 nên sau khi dùng còn 6 + 20 − 14 = 12.","Tuần 2 cần 9 và có sẵn 12. Thiếu ròng tại thời điểm này bằng 0, cuối tuần còn 3.","Nếu chỉ khấu trừ 6 miếng ban đầu, lịch còn 8 rồi 9 miếng cần cấp. Sau khi chọn nhận gói 20, hãy chuyển số còn lại sang tuần sau. Tuần 2 vẫn dùng 9 miếng nhưng chỉ thiếu ròng 0 miếng."],"tables":[{"title":"Tồn cuối dòng trên trở thành tồn đầu dòng dưới","header":["Tuần","Đầu tuần","Cần dùng","Thiếu trước nhận mới","Nhận mới","Cuối tuần"],"rows":[[1,6,14,8,20,12],[2,12,9,0,0,3]],"stage":"solution"}],"tryQ":"Nếu tuần 2 cần 13 thay cho 9, hai con số nào cần ghi ở cột thiếu và nhận mới?","tryA":"Thiếu 13 − 12 = 1 miếng. Phải nhận thêm 20, cuối tuần còn 19. Kiểm cả hai tuần bằng 6 + 40 − 14 − 13 = 19."}]},"9.3":{"kind":"trực tiếp","title":"Đếm lùi và truyền xuống cấp con","note":"","refs":[[8,"8–12","Vật tư chung xuất hiện ở nhiều nhánh, cộng theo mã và định mức."],[8,"13–14","Lùi thời gian thực hiện từng cấp. Cần đọc theo mũi tên trước khi đặt tên các dòng."],[10,"2","Bài 1 thêm lần giao thành phẩm thứ hai rồi tính lại kế hoạch ròng."],[10,"3","Bài 2 tách tồn và thời gian chờ theo từng cấp."]],"quick":[[8,"8–12"],[10,"2"]],"links":["9.1","9.2"],"cases":[{"id":"9.3a","title":"Thêm đợt giao tuần 8, vì sao phải sửa lệnh ở tuần 4?","q":"Khách đặt 9 kệ vào tuần 6 rồi thêm 7 kệ vào tuần 8. Kho có 2 kệ, 4 khung và 8 chốt. Một đơn cũ giao 5 chốt đầu tuần 5. Mỗi kệ dùng 2 khung và 1 chốt trực tiếp. Mỗi khung mới dùng 3 chốt. Lắp kệ mất 1 tuần, làm khung mất 2 tuần, mua chốt mất 1 tuần. Mọi vật tư cần ngay khi bắt đầu lắp hoặc làm. Nhận hàng đầu tuần, đặt đúng phần thiếu và không giữ đệm.","level":"cốt lõi","steps":["Đợt đầu chỉ lắp mới 9 − 2 = 7 kệ, bắt đầu tuần 5. Đợt sau làm đủ 7 kệ, bắt đầu tuần 7. Mỗi đợt cần 14 khung và 7 chốt trực tiếp.","Tuần 5 cần 14 khung, đã có 4 nên chỉ làm 10, bắt đầu tuần 3. Tuần 7 cần 14 khung mới, phải bắt đầu tuần 5. Hai lần bắt đầu làm khung lần lượt cần 30 và 42 chốt.","Tuần 3 cần 30 chốt, đã có 8 nên nhận 22 và phải phát đơn tuần 2. Tuần 5 vừa cần 7 chốt lắp kệ đợt đầu vừa cần 42 chốt làm khung đợt sau. Trừ đúng một đơn cũ 5 chốt, phải nhận 7 + 42 − 5 = 44 chốt, phát đơn tuần 4. Tuần 7 còn cần 7 chốt để lắp kệ, phát đơn tuần 6.","Kiểm tổng với 8 chốt có sẵn, 5 chốt đơn cũ và 22 + 44 + 7 chốt đặt mới. Cộng lại có 86, đúng bằng 30 + 49 + 7 chốt đã dùng."],"tables":[{"title":"Lập sổ riêng cho chốt sau khi đã xác định tuần bắt đầu làm khung","header":["Tuần cần","Chốt cho khung mới","Chốt cho kệ","Tồn đầu + đơn cũ","Nhận mới","Tuần phát đơn mới"],"rows":[[3,30,0,"8 + 0",22,2],[5,42,7,"0 + 5",44,4],[7,0,7,"0 + 0",7,6]],"stage":"solution"}],"tryQ":"Nếu khách hủy đợt tuần 8 trước khi xưởng phát bất kỳ lệnh nào, đơn mua chốt ở tuần 4 giảm bao nhiêu? Đơn ở tuần 2 có thay đổi không?","tryA":"Tuần 5 chỉ cần 7 chốt lắp kệ và có 5 chốt về. Đơn tuần 4 từ 44 giảm còn 2, tức bớt 42. Đơn 22 chốt ở tuần 2 vẫn cần cho 10 khung đợt đầu. Đơn tuần 6 cũng được bỏ."}]},"9.4":{"kind":"trực tiếp","title":"Kích thước lô và tác động qua các kỳ","note":"POQ ở bài lập lô theo kỳ chỉ cách gom tuần. Ở mục 8.3, cần phân biệt với mô hình sản xuất hữu hạn.","refs":[[8,"15–17","Cùng một lịch có tồn đầu và tuần không dùng, lập phương án L4L."],[8,"18–19","Tính lô EOQ từ nhu cầu bình quân rồi xét các lần thực nhận và tổng tồn cuối tuần."],[8,"20–21","Period Order Quantity, số kỳ một lô bao phủ được suy ra từ EOQ chia nhu cầu bình quân mỗi kỳ."],[8,"22–23","Cân bằng chi phí theo đơn vị-kỳ, mốc EPP = S/H."],[10,"4–7","Bài 3 dành một bảng cho mỗi phương án L4L, EOQ và POQ."],[10,"8–9","Bài 4–5 lập lịch nhiều tuần và so chi phí, có tuần trống."],[15,"7","Đề cương nêu cỡ lô, không chỉ đích danh thuật toán cân bằng đơn vị-kỳ."]],"quick":[[8,"15–17"],[10,"4–7"]],"links":["8.2","8.3","9.2","9.3"],"cases":[{"id":"9.4a","title":"Cùng bốn lần đặt, vì sao tổng tiền khác nhau?","q":"Xưởng cần hộp trong chín tuần lần lượt là 20, 20, 0, 20, 34, 10, 36, 40, 0. Có sẵn 20 hộp đầu tuần 1, không có đơn cũ và không cần dự phòng. Đặt mất một tuần. Hộp về đầu tuần trước khi dùng. Phí mỗi lần đặt là 80 nghìn đồng, giữ một hộp qua một tuần tốn 2 nghìn. Giả sử giá mua cố định. So tổng phí đặt và giữ khi nhận đúng phần thiếu, nhận lô theo EOQ và gom theo số tuần suy từ EOQ.","level":"cốt lõi","steps":["Đầu tuần 1 có đủ 20 hộp. Từ tuần 2, nếu chỉ nhận đúng phần thiếu mỗi lần, ta nhận ở tuần 2, 4, 5, 6, 7 và 8. Cách này gọi là L4L. Phát mỗi đơn sớm hơn một tuần, lần lượt ở tuần 1, 3, 4, 5, 6 và 7.","Chín tuần cần 180 hộp, kể cả hai tuần nhu cầu bằng 0. Lấy nhu cầu gộp bình quân 180/9 = 20 hộp mỗi tuần để ước lượng cỡ lô. Phí giữ cũng theo tuần nên EOQ = √(2 × 20 × 80 / 2) = 40 hộp. Đến bước lập lịch nhận, trừ 20 hộp có sẵn. Hai bước này giải thích vì sao nhu cầu là 180 mà chỉ phải nhận thêm 160.","Với lô 40, tuần 2 còn 20 và qua tuần 3 vẫn còn 20. Tuần 4 dùng hết. Tuần 5 nhận 40 còn 6. Tuần 6 cần 10 nên nhận thêm 40, dùng xong còn 36 cho tuần 7. Chỉ cần phát đơn ở tuần 1, 4, 5 và 7.","Một lô 40 tương đương 40/20 = 2 tuần nhu cầu trung bình. Theo POQ ở đây, cứ gặp tuần thiếu thì nhận đủ cho tuần đó và tuần kế tiếp. Tuần 2 và 3 cần 20 + 0. Tuần 4 và 5 cần 20 + 34. Hai cặp sau cần 46 rồi 40. Phát đơn ở tuần 1, 3, 5 và 7. POQ trong bảng này là gom theo thời đoạn, còn ở mục 8.3 là lô sản xuất.","Mỗi cách đều nhận thêm 160 hộp và kết thúc bằng 0. Cộng các số sau mũi tên để tính hộp-tuần. Hai cách cùng đặt bốn lần nhưng gom theo kỳ bớt 82 − 70 = 12 hộp-tuần, tiết kiệm 24 nghìn đồng. Trong ba cách vừa thử, gom hai tuần rẻ nhất."],"tables":[{"title":"Mỗi ô ghi số nhận mới rồi đến số còn cuối tuần. Dấu → tách hai lượng.","header":["Tuần","Cần dùng","Đúng phần thiếu","Mỗi lô 40 hộp","Gom hai tuần"],"rows":[[1,20,"0 → 0","0 → 0","0 → 0"],[2,20,"20 → 0","40 → 20","20 → 0"],[3,0,"0 → 0","0 → 20","0 → 0"],[4,20,"20 → 0","0 → 0","54 → 34"],[5,34,"34 → 0","40 → 6","0 → 0"],[6,10,"10 → 0","40 → 36","46 → 36"],[7,36,"36 → 0","0 → 0","0 → 0"],[8,40,"40 → 0","40 → 0","40 → 0"],[9,0,"0 → 0","0 → 0","0 → 0"]],"stage":"solution"},{"title":"Chi phí của chín tuần, đơn vị nghìn đồng","header":["Cách nhận","Số lệnh","Hộp-tuần","Đặt","Giữ","Tổng"],"rows":[["Đúng phần thiếu (L4L)",6,0,480,0,480],["Lô 40 từ EOQ",4,82,320,164,484],["Gom hai tuần (POQ)",4,70,320,140,460]],"stage":"solution"}],"tryQ":"Tuần 3 không dùng hộp. Nếu bỏ cột này và ghép tuần 2 với tuần 4, đó còn là chính sách bao phủ hai tuần liên tiếp không?","tryA":"Không. Từ tuần 2 đến hết tuần 4 có ba tuần theo lịch. Giao sớm 20 hộp của tuần 4 vào tuần 2 khiến chúng nằm trong kho qua hai mốc, tạo 40 hộp-tuần và tốn 80 nghìn đồng."},{"id":"9.4b","title":"Đổi số tuần gom theo từng lần đặt","q":"Vẫn có 20 hộp đầu tuần 1, không đệm hoặc đơn cũ. Chín tuần cần 20, 20, 0, 20, 34, 10, 36, 40, 0 hộp. Đặt trước một tuần, mỗi đơn 80 nghìn đồng, mỗi hộp qua một tuần tốn 2 nghìn. Thay vì lần nào cũng gom hai tuần, hãy tìm nhóm nhu cầu có tiền giữ gần nhất với phí một lần đặt.","level":"đọc thêm","steps":["Phí đặt một lần đủ trả tiền giữ 80/2 = 40 hộp-tuần. Đây là mốc cân bằng EPP. Với một nhóm bắt đầu tuần t, mỗi hộp cần ở tuần sau đó k tuần sẽ góp k hộp-tuần. Cộng dần, so hai mức ngay trước và sau khi vượt mốc rồi chọn mức gần 40 hơn. Cuối bảng chỉ xét các tuần còn lại.","Bắt đầu tuần 2, hàng dùng ngay không phải chờ. Tuần 3 trống. Thêm 20 hộp của tuần 4 làm phát sinh 20 × 2 = 40 hộp-tuần, đúng mốc. Nhận 40 hộp ở tuần 2.","Bắt đầu tuần 5, gộp 10 hộp tuần 6 cho 10 hộp-tuần. Nếu thêm cả tuần 7 thì được 10 + 36 × 2 = 82. Mức 10 cách mốc 30, mức 82 cách mốc 42. Chọn dừng ở tuần 6, nhận 34 + 10 = 44 hộp.","Tuần 7 nhận 36 + 40 = 76 hộp. Có 40 hộp phải chờ một tuần. Tổng tiền đặt và giữ là 3 × 80 + (40 + 10 + 40) × 2 = 420 nghìn đồng. Cách này rẻ hơn mức 460 nghìn khi luôn gom hai tuần. Đây là so sánh các lịch đã thử, chưa chứng minh quy tắc luôn cho lịch rẻ nhất."],"tables":[{"title":"Mỗi nhóm bắt đầu tại tuần thiếu đầu tiên chưa được cấp hàng","header":["Nhận đầu tuần","Tuần có nhu cầu được cấp","Số hộp nhận","Hộp-tuần phải giữ","Tuần phát đơn"],"rows":[[2,"2 và 4",40,40,1],[5,"5 và 6",44,10,4],[7,"7 và 8",76,40,6]],"stage":"solution"}],"tryQ":"Nếu tách lô nhận tuần 2 thành 20 hộp ở tuần 2 và 20 hộp ở tuần 4, giữ nguyên các nhóm sau, tổng chi phí thay đổi thế nào?","tryA":"Thêm một lần đặt tốn 80 nghìn nhưng bỏ được 40 hộp-tuần, cũng là 80 nghìn. Tổng vẫn là 420 nghìn đồng. Hai lịch khác nhau có thể cùng chi phí."}]},"10.1":{"kind":"trực tiếp","title":"Thước đo trên một máy","note":"","refs":[[15,"7","Buổi 13, khái niệm điều độ và một máy."],[0,"7","Chương 9 cũ, điều độ."],[9,"3–6","Đặt lộ trình, xếp thứ tự, phát lệnh và theo dõi."],[9,"7–8","Giờ sẵn sàng, gia công, hoàn thành, hạn giao, lưu và trễ."],[9,"10–13","Bảng tích lũy và sơ đồ thời gian."],[14,"12–14","Ôn thuật ngữ và các tỷ số có mẫu số khác nhau."],[14,"40–42","Ví dụ tính các chỉ số. Đọc kèm giả định về khoảng quan sát."]],"quick":[[9,"3–6"],[14,"12–14"]],"links":[],"cases":[{"id":"10.1a","title":"Máy bận bao lâu, đơn ở trong xưởng bao lâu?","q":"Một máy xử lý A, B, C theo thứ tự trong bảng. Quan sát từ giờ 0 tới giờ 8. Không có việc khác hoặc thời gian chuẩn bị. Tính phần thời gian máy bận, thời gian lưu trung bình và số việc trung bình trong hệ thống.","table":[["Việc","Sẵn sàng (giờ)","Máy chạy từ giờ","Xong lúc (giờ)"],["A","0","0","2"],["B","1","2","4"],["C","6","6","8"]],"steps":["Máy chạy tổng cộng 6 giờ, rỗi từ giờ 4 đến 6. Tỷ lệ bận trong cửa sổ 8 giờ là 6/8 = 75%.","Từ khi sẵn sàng tới lúc xong, A lưu 2 giờ, B lưu 3 giờ và C lưu 2 giờ. Trung bình mỗi việc lưu 7/3 ≈ 2,33 giờ.","Từ giờ 0 đến 1 có một việc, từ 1 đến 2 có hai việc, từ 2 đến 4 có một việc, từ 4 đến 6 không có việc, từ 6 đến 8 có một việc. Diện tích dưới đường bậc thang là 1 + 2 + 2 + 0 + 2 = 7 việc·giờ. Chia cho 8 giờ quan sát được 0,875 việc trung bình."],"answer":"Ba kết quả trả lời ba câu hỏi khác nhau. Nếu đề còn yêu cầu tỷ số tổng giờ gia công trên tổng giờ lưu, tính riêng 6/7 ≈ 85,71%. Tỷ lệ máy bận vẫn là 75%.","tryQ":"Đổi giờ sẵn sàng của C về 4, làm ngay và dừng quan sát khi C xong. Điều gì thay đổi?","tryA":"C xong lúc 6, máy bận 6/6 = 100%. Tổng giờ lưu vẫn bằng 7, nên số việc trung bình là 7/6 ≈ 1,17. Tỷ số 6/7 giữ nguyên.","level":"vận dụng"}]},"10.2":{"kind":"trực tiếp","title":"Chọn quy tắc ưu tiên","note":"","refs":[[15,"7","Buổi 13 ghi một và hai máy, chưa liệt kê phần song song."],[9,"9–19","FCFS, SPT, EDD và biểu đồ từng lịch."],[9,"20–22","Trang 21 tách mục tiêu ít đơn trễ nhất và tổng thời gian trễ nhỏ nhất. Trang 22 dùng ngày lịch làm việc."],[9,"23–27","Phân tải trên chuyền giống nhau có và không cho ngắt."],[9,"37","Bài tập nhiều chuyền giữ nguyên từng việc."],[14,"13–14","Ưu nhược các quy tắc. Lưu ý lời khuyên chung về LPT."],[14,"35–38","Bài một máy và mở rộng song song."],[14,"40–42","So nhiều tiêu chí trên cùng tập việc."]],"quick":[[9,"9–19"],[14,"13–14"]],"links":[],"cases":[{"id":"10.2c","title":"Ít việc trễ hay ít giờ trễ?","q":"Một máy nhận ba việc cùng lúc ở giờ 0. Mỗi việc chạy liền, không mất giờ đổi mã. Có lịch nào tốt nhất cả về số việc trễ lẫn tổng số giờ trễ không?","table":[["Việc","Giờ xử lý","Hạn tính từ giờ 0"],["A","6","6"],["B","5","8"],["C","4","9"]],"steps":["Mỗi việc trễ max(0, giờ xong − hạn) giờ. Các việc đều sẵn sàng lúc 0. Với từng thứ tự, bỏ khoảng máy rỗi sẽ giúp mỗi việc xong sớm hơn hoặc giữ nguyên giờ xong. Vì vậy chỉ cần so sáu thứ tự chạy liền mạch.","Thứ tự ACB có giờ xong 6, 10, 15. Độ trễ theo thứ tự đó là 0, 1, 7 giờ. Hai việc trễ, tổng 8 giờ. Thứ tự BCA xong ở 5, 9, 15. Độ trễ là 0, 0, 9 giờ.","Làm tương tự với bốn thứ tự còn lại. So theo từng cột vì số việc, tổng giờ và mức trễ lớn nhất đo ba điều khác nhau."],"answer":"Muốn ít việc trễ nhất chọn BCA. Muốn tổng số giờ trễ nhỏ nhất chọn ACB. Xếp theo hạn sớm nhất (EDD) cho ABC, có độ trễ lớn nhất trong lịch là 6 giờ, thấp hơn mức 7 của ACB và 9 của BCA.","tryQ":"Nếu mỗi việc trễ chịu phí cố định 2 nghìn cộng 1 nghìn cho mỗi giờ trễ, nên chọn lịch nào?","tryA":"BCA tốn 2 × 1 + 9 = 11 nghìn. ACB tốn 2 × 2 + 8 = 12 nghìn, bốn lịch còn lại đều tốn ít nhất 13 nghìn. Chọn BCA.","level":"vận dụng","tables":[{"header":["Lịch","Giờ xong lần lượt","Việc trễ","Tổng trễ (giờ)","Trễ nhất (giờ)"],"rows":[["ABC","6 · 11 · 15",2,9,6],["ACB","6 · 10 · 15",2,8,7],["BAC","5 · 11 · 15",2,11,6],["BCA","5 · 9 · 15",1,9,9],["CAB","4 · 10 · 15",2,11,7],["CBA","4 · 9 · 15",2,10,9]],"title":"Sáu lịch của ba việc cùng sẵn sàng"}]},{"id":"10.2a","title":"Được chuyển máy thì giao sớm hơn bao lâu?","q":"Hai máy giống nhau cùng rảnh lúc 0. Ba việc độc lập A, B, C đều sẵn sàng. Mỗi việc cần 4 giờ và không được chạy cùng lúc trên hai máy. Tìm thời điểm sớm nhất xong cả ba việc khi mỗi việc phải chạy liền trên một máy. Nếu được ngắt và chuyển máy mà không mất thời gian, mốc đó thay đổi ra sao?","table":null,"steps":["Khi chạy liền, có ít nhất một máy nhận hai việc, cần 8 giờ. Cho A rồi B trên máy 1, C trên máy 2 là đạt cận ấy.","Khi được ngắt, cả ba việc cần 12 giờ máy. Hai máy cùng chạy nên cần ít nhất 12/2 = 6 giờ. Riêng việc dài nhất cần 4 giờ. Cả hai điều kiện phải thỏa nên lấy cận lớn hơn, tức 6 giờ.","Máy 1 chạy A từ 0 đến 4 rồi B từ 4 đến 6. Máy 2 chạy B từ 0 đến 2 rồi C từ 2 đến 6. B dừng trong khoảng từ 2 tới 4, tổng cộng làm đủ 4 giờ và không chồng lấn."],"answer":"Trong ví dụ này, cho ngắt và chuyển việc đang dở giúp hoàn tất sớm 2 giờ, từ giờ 8 xuống giờ 6. Khi đọc đề, kiểm riêng quyền ngắt, quyền đổi máy và thời gian chuyển.","tryQ":"Đổi thời lượng thành 9, 2 và 1 giờ. Có thể hoàn tất sau 6 giờ nếu được ngắt không?","tryA":"Không. Riêng việc 9 giờ đã cần ít nhất 9 giờ. Cho nó chạy một máy, hai việc nhỏ chạy trên máy kia thì đạt 9 giờ. Cận tổng quát là max(việc dài nhất, tổng giờ chia số máy).","level":"đọc thêm"},{"id":"10.2b","title":"Việc dài trước có luôn làm hai máy xong sớm nhất?","q":"Hai máy giống nhau đang rảnh. Năm việc độc lập dài 3, 3, 2, 2, 2 giờ, cùng sẵn sàng tại 0. Mỗi việc phải chạy liền trên một máy. Nếu luôn giao việc dài nhất còn lại cho máy đang có ít giờ nhất, lịch kết thúc khi nào?","table":null,"steps":["Giao hai việc 3 giờ lên hai máy, tải là (3, 3). Giao tiếp hai việc 2 giờ thì tải là (5, 5).","Việc 2 giờ cuối đưa một máy lên 7 giờ, máy kia giữ 5 giờ.","Thử đổi cách nhóm. Một máy nhận 3 + 3, máy kia nhận 2 + 2 + 2. Cả hai xong tại giờ 6, đúng cận 12/2."],"answer":"Quy tắc việc dài trước (LPT) cho lịch 7 giờ. Lịch 6 giờ mới là tối ưu trong bài này vì đã đạt cận dưới. Không thể suy từ độ dài việc ra mức quan trọng của khách.","tryQ":"Nếu bỏ một việc dài 2 giờ, lịch LPT có đạt cận dưới mới không?","tryA":"Tổng giờ còn 10. Mỗi máy nhận 3 + 2 = 5 giờ nên đạt cận 10/2.","level":"đọc thêm"}]},"10.3":{"kind":"trực tiếp","title":"Hai máy nối tiếp và quy tắc Johnson","note":"Giữ một bảng thời gian cố định khi so các lịch. Không dùng số của ví dụ sau để kết luận cho ví dụ trước.","refs":[[15,"7","Buổi 13 ghi rõ bài hai máy. Ba máy là phần mở rộng trong slide."],[9,"28–32","Johnson hai máy, sơ đồ Gantt và bài tập."],[9,"33","Điều kiện đủ và hai máy quy đổi cho trường hợp ba máy."],[9,"34–36","Hai bộ dữ kiện gần nhau cần kiểm riêng."],[14,"38–39","Ôn cách chọn đầu và cuối."],[14,"42–43","Bài hai công đoạn, cần tính lại thời gian hoàn thành và rỗi."]],"quick":[[9,"28–32"],[14,"38–39"]],"links":[],"cases":[{"id":"10.3a","title":"Máy thứ hai rỗi ba giờ hay năm giờ?","q":"Ba việc đều sẵn sàng lúc 0 và cùng qua máy 1 rồi máy 2, theo cùng thứ tự trên hai máy. Có chỗ chờ giữa máy, mỗi việc chạy liền ở từng máy, bỏ qua thời gian chuyển và chuẩn bị. Dùng quy tắc Johnson để xếp lịch. Máy 2 rỗi mấy giờ từ 0 đến khi xong việc cuối? Nếu chỉ tính các khoảng rỗi giữa các việc thì sao?","table":[["Việc","Máy 1 (giờ)","Máy 2 (giờ)"],["A","2","3"],["B","8","4"],["C","4","6"]],"steps":["Thời gian nhỏ nhất là 2 trên máy 1 của A, đặt A đầu. Giữa B và C, số 4 nằm ở máy 1 của C và máy 2 của B, nên có thể đặt C kế tiếp, B cuối.","Theo A, C, B, máy 1 xong ở 2, 6, 14. Máy 2 bắt đầu mỗi việc khi cả việc và máy đều sẵn sàng, lần lượt chạy từ 2 tới 5, từ 6 tới 12 và từ 14 tới 18.","Tính từ 0 đến 18, máy 2 bận 3 + 6 + 4 = 13 giờ, rỗi 5 giờ. Hai khoảng giữa các việc là từ 5 tới 6 và từ 12 tới 14, cộng 3 giờ."],"answer":"Hai con số 5 và 3 đều có nghĩa nếu ghi rõ mốc. Chênh lệch là 2 giờ chờ việc đầu tiên.","tryQ":"Đảo hai việc đầu thành C, A, B thì giờ xong cuối có đổi không?","tryA":"Máy 1 xong tại 4, 6, 14. Máy 2 xong tại 10, 13, 18. Thời điểm cuối vẫn là 18, cho thấy có thể có nhiều lịch đạt cùng giá trị tốt nhất.","level":"vận dụng"},{"id":"10.3b","title":"Ba máy có quy về hai máy được không?","q":"Ba việc sẵn sàng lúc 0, mỗi việc lần lượt qua máy 1, 2, 3. Cả ba máy đều rảnh lúc 0 và xử lý các việc theo cùng thứ tự. Có chỗ chờ, không ngắt việc, bỏ qua thời gian chuyển và đổi mã. Điều kiện nào đủ để dùng quy tắc Johnson mở rộng? Lịch tìm được kết thúc lúc nào?","table":[["Việc","Máy 1 (giờ)","Máy 2 (giờ)","Máy 3 (giờ)"],["A","6","4","7"],["B","2","1","9"],["C","8","3","5"]],"steps":["Điều kiện đủ là thời gian nhỏ nhất trên máy 1 hoặc trên máy 3 ít nhất bằng thời gian lớn nhất trên máy 2. Ở đây min máy 1 bằng 2, min máy 3 bằng 5 và max máy 2 bằng 4. Nhánh 5 ≥ 4 thỏa.","Cộng theo từng hàng thành hai cột quy đổi (máy 1 + máy 2, máy 2 + máy 3). A có (10, 11), B có (3, 10), C có (11, 8). Đặt B đầu vì 3 ở cột trái, C cuối vì 8 ở cột phải, còn A giữa.","Trở lại ba máy thật. Mỗi ô lấy mốc xong lớn hơn giữa máy trước của cùng việc và việc trước trên cùng máy rồi cộng thời lượng ô đó. Ba mốc xong của B là (2, 3, 12), của A là (8, 12, 19), của C là (16, 19, 24)."],"answer":"Thứ tự B, A, C kết thúc ở giờ 24. Hai cột quy đổi giúp xếp thứ tự. Đồng hồ giao hàng phải đọc trên máy thật thứ ba.","tryQ":"Thay đúng thời gian máy 2 của B từ 1 lên 9. Nếu vẫn áp dụng máy móc cách quy đổi thì chuyện gì xảy ra?","tryA":"Cả 2 và 5 đều nhỏ hơn 9 nên mất bảo đảm. Cặp của B thành (11, 18). Quy đổi sẽ xếp A, B, C và ba mốc xong trên máy 3 là 17, 28, 33. Xếp B, A, C lại cho 20, 27, 32, sớm hơn một giờ.","level":"đọc thêm"}]}};
 const docs=["Giới thiệu","Vận hành","Dự báo","Thiết kế sản phẩm","Mặt bằng","Lựa chọn quy trình","Hoạch định tổng hợp","Tồn kho","Hoạch định vật tư","Điều độ","Bài tập vật tư","Bài tập tồn kho","Bài tập dự báo","Ôn giữa kỳ","Ôn cuối kỳ","Đề cương 2022"];
 const join=(arr,f)=>arr.map(f).join('');
 const box=(x,y,w,t,c=green,f=wash,n=17,h=38)=>rect(x,y,w,h,f,5,c,1.4)+txt(x+w/2,y+h/2+n*.34,t,c,n,635);
 const panel=(h,draw,title,caption)=>fig(art(h,draw,title),caption);
 const schedule=(rows,limit,ruler,desc,cap,unit='Giờ')=>{
  const cols=[[green,wash],[blue,fog],[rust,tint],[gold,wheat]],scale=346/limit,X=t=>82+t*scale;
  let b=left(8,22,unit,dim,16,620)+join(ruler,t=>txt(X(t),22,t,dim,16,575)+rule(X(t),30,X(t),33+rows.length*55,line,1));
  b+=join(rows,([key,items],j)=>{
    const y=42+55*j;
    return left(7,y+24,key,ink,17,645)+join(items,([start,end,tag,c])=>{
     let [fg,bg]=cols[c];return box(X(start)+1,y,(end-start)*scale-2,tag,fg,bg,16,35)
    })
  });
  return panel(42+rows.length*55,b,desc,cap)
 };
 const extra={
 '1.1a':()=>{
  const stages=[['In xong',40],['Đóng xong',36],['Đã giao',32]];
  const b=join(stages,([t,k],j)=>left(12,35+j*49,t,ink,16,645)+join(Array.from({length:10},(_,v)=>v),u=>
    rect(138+u*25,14+j*49,21,27,u*4<k?green:wash,3,green,1.1))+right(443,35+j*49,k,ink,18,660));
  return panel(157,b,'Cứ bốn bộ là một ô. In xong mười ô, đóng xong chín ô, giao tám ô.','Mỗi ô đặc ứng với bốn bộ đã vượt qua cửa kiểm của hàng đó. Đọc dọc để tìm nơi tám bộ còn lại đang chờ.')
 },
 '1.2a':()=>{
  let b='';
  for(const [x,arr,title,mx] of [[15,[240,288],'Sản lượng (bộ)',300],[246,[10,9],'Bộ mỗi giờ công',12]]){
   b+=left(x,26,title,ink,17,625);
   arr.forEach((v,i)=>{const y=48+i*45,col=i?blue:green;b+=left(x,y+18,'AB'[i],col,17)+rect(x+24,y,128,24,i?fog:wash,3)+rect(x+24,y,128*v/mx,24,col,3)+right(x+201,y+18,v,ink,17)})
  }
  return panel(137,b+rule(228,10,228,124,line,1.7),'Sản lượng ca B cao hơn, năng suất giờ công ca A cao hơn.','Chỉ so độ dài hai thanh cùng một bên. Bên trái đếm sản phẩm, bên phải chia cho số giờ công.')
 },
 '2.1a':()=>{
  const b=left(10,25,'100 người',ink,17,660)+right(449,25,'Cùng chọn hai tiêu chí',dim,15)+
   join([[55,5,40,0],[15,45,0,40]],([quick,both,cheap,other],j)=>{
    const y=47+73*j;
    let start=15;
    return left(11,y+22,j?'Nhiều nhất':'Ít nhất',dim,15)+
     join([[quick,blue,fog],[both,gold,wheat],[cheap,green,wash],[other,dim,paper]],([count,c,bg])=>{
      const w=count*3.4,b=count?rect(105+(start-15),y,w,34,bg,1,c,1.6)+txt(105+(start-15)+w/2,y+23,count,c,16,680):'';
      start+=w;return b
     })
   });
  return panel(172,b,'Tối thiểu 5 người chọn cả hai. Tối đa 45 người chọn cả hai.','Từ trái sang phải là chỉ chọn nhanh, chọn cả hai, chỉ chọn rẻ và không chọn phương án nào. Dòng trên chia thành 55, 5, 40 và 0 người. Dòng dưới chia thành 15, 45, 0 và 40 người.')
 },
 '2.2a':()=>{
  let b=left(9,25,'Nhìn từ phía khách',blue,17,650)+left(9,135,'Nhìn từ phía xưởng',green,17,650);
  for(const [labels,j] of [[['Gửi tệp','Xem trước','Duyệt'],0],[['Nhận lệnh','Xếp lại','In'],1]]){
   const y=41+j*110;
   b+=join(labels,(name,k)=>box(9+k*154,y,132,name,k===1?(j?green:blue):ink,k===1?(j?wash:fog):paper,16)+(k===2?'':tip(142+k*154,y+19,160+k*154,y+19,dim,1.6,6)))
  }
  return panel(206,b,'Hai nhóm đặt thay đổi tại các điểm khác nhau trong dòng công việc.','Ô giữa là nơi can thiệp. Dùng chỉ số có thể quan sát ở bước sau để kiểm tra tác động của từng thay đổi.')
 },
 '4.1b':()=>{
  const b=trace('M190 94L313 15L436 94Z',dim,1.8,'',paper)+
    txt(313,64,'−',rust,28,700)+left(12,27,'Mái QFD',ink,17,680)+left(12,55,'Hai hướng',dim,16)+left(12,78,'cản nhau',dim,16)+
    tip(113,63,224,63,dim,1.5,6)+
    box(190,94,123,'Nhẹ hơn',blue,fog,16)+box(313,94,123,'Sáng lâu',green,wash,16)+
    join([['Dễ mang',4,9,1],['Đủ cả ca',3,1,9]],([title,w,u,v],j)=>{
     let y=143+j*48;
     return left(12,y+25,title,ink,16)+box(124,y,51,String(w),dim,paper,16)+box(190,y,123,'× '+u,blue,u>1?fog:paper,17)+box(313,y,123,'× '+v,green,v>1?wash:paper,17)
    })+rule(12,239,436,239,dim,1.6)+txt(135,119,'Trọng số',dim,16,640)+left(12,269,'Điểm ưu tiên',ink,16,650)+txt(251,269,'39',blue,19,680)+txt(374,269,'31',green,19,680);
  return panel(289,b,'Ma trận QFD với điểm ưu tiên 39 và 31. Trên mái là dấu trừ nếu thêm pin khiến đèn nặng hơn.','Đọc từng hàng để nhân trọng số với điểm quan hệ, sau đó cộng dọc từng cột. Dấu trừ trên mái ghi nhận đánh đổi, không đi vào phép cộng.')
 },
 '5.3a':()=>schedule([['A',[[0,2,'2 phút',0]]],['B',[[0,5,'5 phút',1],[5,6,'+1',2]]],['C + D',[[0,2,'C',0],[2,5,'D',1]]]],6,[0,1,2,3,4,5,6],'Tải trạm B vượt chu kỳ cho phép một phút.','Cả ba hàng bắt đầu ở 0 vì đây là tải trong một chu kỳ, không phải lịch đi qua ba trạm của cùng một sản phẩm.','Phút'),
 '6.3a':()=>{
  const X=n=>75+11.4*n,Y=y=>160-.135*(y-800);
  let b=left(8,25,'Phần đóng góp (nghìn đồng)',ink,17,635);
  for(const k of [800,1000,1200,1400])b+=rule(75,Y(k),417,Y(k),k===1200?rust:line,1.7,k===1200?'5 4':'')+right(62,Y(k)+5,fmt(k),dim,15);
  for(const n of [0,10,20,30])b+=txt(X(n),185,n,dim,15);
  b+=rule(75,66,75,160,dim,1.4)+rule(75,160,417,160,dim,1.4)+rule(X(0),Y(800),X(30),Y(1400),green,3.3)+
   rule(X(20),Y(1200),X(20),160,green,1.6,'4 4')+dot(X(20),Y(1200),6,green,paper,1.4)+
   rect(79,94,161,24,paper,4)+left(88,111,'Định phí 1.200',rust,16,620)+right(434,54,'Hòa vốn ở 20 đơn',green,16,685)+txt(244,218,'Số đơn đóng quyển trên 80 đơn',ink,17,620);
  return panel(235,b,'Mỗi đơn đóng quyển thay đơn thường làm tăng phần đóng góp thêm 20 nghìn đồng. Đạt 1.200 nghìn ở đơn thứ 20.','Đọc giao điểm theo hai chiều. Dóng ngang ra số tiền và dóng xuống số đơn đóng quyển cần có.')
 },
 '6.4a':()=>{
  const X=q=>72+2.94*q,Y=cost=>243-.155*cost;
  let b=left(12,24,'Tổng phí (nghìn đồng)',ink,16,630);
  for(const k of [0,400,800,1200])b+=rule(72,Y(k),425,Y(k),line,1.3)+right(60,Y(k)+5,fmt(k),dim,15);
  for(const q of [0,20,60,100,120])b+=txt(X(q),267,q,dim,15);
  for(const [c,f,v,dash,tag,x]of [[green,100,9,'','A',264],[blue,400,6,'6 5','B',327],[rust,460,3,'2 6','C',390]]){
   b+=rule(X(0),Y(f),X(120),Y(f+120*v),c,2.6,dash)+rule(x,19,x+19,19,c,3,dash)+left(x+25,25,tag,c,16)
  }
  b+=rule(X(0),Y(100),X(60),Y(640),green,4.3)+rule(X(60),Y(640),X(120),Y(820),rust,4.2,'2 6')+rule(X(60),Y(640),X(60),243,dim,1.7,'4 4')+dot(X(60),Y(640),6.5,paper,ink,2.5)+
   txt(238,298,'Số chiếc trong đơn Q',ink,16,625);
  return panel(313,b,'A rẻ nhất đến trước 60 chiếc. Tại 60 chiếc A và C bằng nhau. Sau đó C rẻ nhất. B chưa bao giờ ở đáy.','Ở mỗi cỡ đơn, đi từ mép dưới lên. Đường gặp đầu tiên thuộc phương án rẻ nhất. Điểm khoanh tròn là lần đổi giữa A và C.')
 },
 '7.1a':()=>{
  let b=left(10,25,'Tải tháng (giờ)',ink,17,670)+right(449,25,'Giới hạn 120 giờ',rust,16,630);
  for(const [lab,n,k,j]of [['Cũ',80,40,0],['Mới',70,60,1]]){
   const y=48+j*58;
   b+=left(9,y+23,lab,ink,16,620)+box(67,y,n*2.5,'Mỏng · '+n,blue,fog,16)+box(67+n*2.5,y,k*2.5,'Dày · '+k,green,wash,16)+right(449,y+23,n+k,ink,17,700);
  }
  b+=rule(367,37,367,161,rust,2.3,'4 4')+rule(367,167,392,167,rust,2.2)+txt(376,191,'Dư tải 10 giờ',rust,16,640);
  return panel(202,b,'Cùng số cuốn nhưng tải đổi từ 120 lên 130 giờ.','Cùng chiều dài đại diện cho cùng số giờ. Phần vượt đường đứt phải được xử lý trước khi chia việc cho từng ngày.')
 },
 '8.5a':()=>{
  const X=t=>46+(t-1)*72;
  let b=left(9,23,'Thời điểm đầu ngày',ink,16,640)+right(451,23,'Thời gian chờ · 3 ngày',dim,15);
  for(let k=1;k<=6;k++)b+=rule(X(k),59,X(k),177,line,1.2)+txt(X(k),50,k,ink,16);
  b+=tip(X(1),85,X(4),85,green,2.3,8)+dot(X(1),85,4,green)+rect(X(1)+3,59,111,23,paper,3)+left(X(1)+5,77,'Đơn hôm nay',green,16)+rect(X(4)+3,73,98,23,paper,3)+left(X(4)+6,90,'Nhận hàng',green,16)+
    tip(X(3),141,X(6),141,blue,2.3,8)+dot(X(3),141,4,blue)+rect(X(3)+3,114,136,22,paper,3)+left(X(3)+5,131,'Đơn lần xem tới',blue,16)+rect(X(6)-99,151,102,22,paper,3)+right(X(6),168,'Nhận hàng',blue,16)+
    box(X(1),181,X(6)-X(1),'Phải đủ dùng qua 5 ngày đầu',rust,tint,16);
  return panel(230,b,'Đặt ngày 1 nhận ngày 4, đặt ngày 3 nhận ngày 6. Mốc che phủ của lần đầu là ngay trước ngày 6.','Nhìn điểm kết thúc của mũi tên thứ hai. Phải đủ hàng cho tới lúc đơn kế tiếp có thể về.')
 },
 '9.1a':()=>{
  let b=left(9,27,'Đầu tuần',ink,17,650);
  for(const k of [3,4,5,6])b+=txt(153+(k-3)*92,27,k,ink,17,665)+rule(153+(k-3)*92,33,153+(k-3)*92,172,line,1.3);
  b+=left(7,65,'Lắp kệ',dim,16)+box(337,40,92,'1 tuần',green,wash,16)+left(7,112,'Mua chậm',dim,16)+box(153,87,184,'Chờ 2 tuần',blue,fog,16)+left(7,159,'Mua nhanh',dim,16)+box(245,134,92,'1 tuần',blue,fog,16)+
    rule(337,35,337,180,green,2,'4 3')+right(443,205,'Cần đủ thanh ở đầu tuần 5',green,17,640);
  return panel(219,b,'Hai mốc phát lệnh cùng dẫn đến đầu tuần 5. Đặt sớm một tuần khi thời gian chờ tăng một tuần.','Đọc từ phải sang trái. Dừng ở đầu tuần lắp trước khi lùi tiếp theo thời gian chờ của thanh đỡ.')
 },
 '9.4a':()=>{
  let b=left(8,24,'Phí đặt',blue,16,650)+left(105,24,'+ Phí giữ',rust,16,650)+right(447,24,'Nghìn đồng',dim,16);
  for(const [j,t,d,h]of [[0,'L4L',480,0],[1,'Lô 40',320,164],[2,'2 tuần',320,140]]){
   let y=45+50*j;
   b+=left(9,y+24,t,ink,16,660)+box(88,y,d*.6,d,blue,fog,17)+(h?box(88+d*.6,y,h*.6,h,rust,tint,17):'')+right(446,y+24,d+h,ink,17,670)
  }
  return panel(198,b,'L4L tốn 480 nghìn. Lô 40 tốn 484 nghìn. Gom hai tuần tốn 460 nghìn.','Hai dòng cuối cùng có bốn lần đặt. Số hộp để qua tuần làm chi phí giữ khác nhau.')
 },
 '10.2c':()=>schedule([['ACB',[[0,6,'A',0],[6,10,'C',2],[10,15,'B',1]]],['BCA',[[0,5,'B',1],[5,9,'C',2],[9,15,'A',0]]]],15,[0,5,6,9,10,15],'Lịch ACB hoàn thành ở 6, 10, 15. Lịch BCA hoàn thành ở 5, 9, 15.','Đọc mép phải của từng ô để lấy giờ xong. So với hạn của đúng việc đó, rồi mới đếm số việc trễ và cộng số giờ trễ.'),
 '10.3a':()=>schedule([['Máy 1',[[0,2,'A',0],[2,6,'C',2],[6,14,'B',1]]],['Máy 2',[[2,5,'A',0],[6,12,'C',2],[14,18,'B',1]]]],18,[0,2,5,6,12,14,18],'Máy 2 chờ 0 đến 2, 5 đến 6 và 12 đến 14. Cộng ba khoảng được năm giờ.','Đọc các khoảng trống trên hàng máy 2. Khi chỉ hỏi rỗi giữa các việc, bỏ đoạn 0 đến 2 giờ ở đầu lịch.'),
 '4.2c':()=>{
  const X=x=>60+(x-1)*79,Y=y=>250-(y-1)*48;
  let b=left(14,26,'Độ dễ mở',dim,16,615)+right(439,26,'○ Mẫu    ◇ Mong muốn',dim,16,610);
  for(let i=1;i<=5;i++) b+=rule(X(i),Y(1),X(i),Y(5),line,1.3)+txt(X(i),273,i,dim,16)+
   rule(X(1),Y(i),X(5),Y(i),line,1.3)+right(45,Y(i)+5,i,dim,16);
  for(const [x,a,y,k,group,c] of [[5,2,3,'X','Đi học',green],[3,5,4,'Y','Văn phòng',blue]]){
   const X0=X(x),Y0=Y(a),Y1=Y(y);
   b+=rule(X0,Y0,X0,Y1,c,2.3,'4 4')+dot(X0,Y0,7,paper,c,2.5)+left(X0+15,Y0+6,k,c,17,680)+
     trace('M'+X0+' '+(Y1-8)+'l8 8 -8 8 -8 -8Z',c,2.4,'',paper)+rect(X0-(x===5?80:114),Y1-11,x===5?68:102,22,paper,4)+right(X0-16,Y1+6,group,c,16,650);
  }
  return panel(307,b+right(440,298,'Độ gọn',dim,16,620),'X ở (5, 2), cách mong muốn của nhóm đi học một đơn vị. Y ở (3, 5), cách mong muốn của nhóm văn phòng một đơn vị.','Đi ngang để đo chênh lệch về độ gọn, đi dọc để đo chênh lệch về độ dễ mở. Cộng hai quãng đường. Không dùng đoạn chéo nối hai điểm.')
 },
 '8.3a':()=>{
  const X=n=>55+46*n,Y=k=>210-2.4*k;
  let b=left(8,25,'Tồn (hộp)',dim,16,640)+right(438,25,'Đỉnh 60 hộp',green,17,670);
  for(const k of [0,20,40,60])b+=rule(55,Y(k),423,Y(k),line,1.4)+right(46,Y(k)+5,k,dim,16);
  for(const t of [0,2,4,6,8])b+=txt(X(t),234,t,dim,16);
  b+=trace('M55 210L331 66L423 210Z','none',0,'',wash)+rule(55,210,331,66,green,3.2)+rule(331,66,423,210,rust,3.2)+rule(331,66,331,210,dim,1.5,'4 4')+dot(331,66,5,green,paper,1.6)+
    left(72,83,'Vừa làm vừa dùng',green,16,640)+left(74,108,'+10 hộp/ngày',green,16)+txt(237,193,'Chỉ dùng',rust,16,620)+tip(279,187,382,160,rust,1.6,6)+txt(240,264,'Số ngày tính từ lúc bắt đầu lô',ink,16,600);
  return panel(282,b,'Kho tăng từ 0 lên 60 sau sáu ngày rồi giảm còn 0 ở ngày tám.','Độ dốc bên trái là tốc độ tăng tồn ròng. Sau khi máy dừng, hàng ra với tốc độ 30 hộp một ngày.')
 },
 '9.3a':()=>{
  const X=t=>133+(t-2)*56;
  let b=left(10,24,'Đầu tuần',ink,17,660)+join([2,3,4,5,6,7],t=>txt(X(t),24,t,ink,17,690)+rule(X(t),33,X(t),182,line,1.2))+
   left(8,62,'Cần dùng',dim,16)+left(8,120,'Nhận mới',dim,16)+left(8,177,'Phát lệnh',dim,16);
  for(const [week,need,n]of [[3,30,22],[5,49,44],[7,7,7]]){
   b+=box(X(week)-23,39,46,need,dim,paper,16,32)+box(X(week)-23,97,46,n,green,wash,16,32)+box(X(week-1)-23,154,46,n,blue,fog,16,32)+
    tip(X(week),73,X(week),95,dim,1.5,5)+tip(X(week)-9,131,X(week-1)+9,152,blue,1.8,5);
  }
  return panel(202,b,'Chốt mới phải nhận ở tuần 3, 5, 7. Mua mất một tuần nên phát lệnh ở tuần 2, 4, 6.','Đọc dọc để trừ chốt có sẵn hoặc đơn cũ. Theo mũi tên chéo sang trái để lùi đúng một tuần. Mỗi ô là một số chốt.')
 },
 '10.2a':()=>schedule([['Máy 1',[[0,4,'A',0],[4,6,'B',1]]],['Máy 2',[[0,2,'B',1],[2,6,'C',2]]]],6,[0,1,2,3,4,5,6],'Hai máy đều chạy sáu giờ. B chạy từ giờ 0 đến 2 trên máy 2 và từ giờ 4 đến 6 trên máy 1.','Lần theo hai ô B cùng màu. Mỗi ô dài hai giờ và chúng không đè lên nhau. Phương án này cần được phép ngắt việc, chuyển máy mà không mất thời gian.')
 };
 const grid=([h,...r],label='')=>'<table class="im1023-bang">'+(label?'<caption>'+esc(label)+'</caption>':'')+'<thead><tr>'+
   join(h,k=>'<th scope="col">'+esc(String(k))+'</th>')+'</tr></thead><tbody>'+join(r,row=>'<tr>'+
   join(row,(k,j)=>j?'<td>'+esc(String(k))+'</td>':'<th scope="row">'+esc(String(k))+'</th>')+'</tr>')+'</tbody></table>';
 const draw=x=>{
   const graph=extra[x.id]?.()||'';
   const body='<p>'+esc(x.q)+'</p>'+(x.table?grid(x.table):'');
   const steps='<ol>'+join(x.steps,z=>'<li>'+esc(z)+'</li>')+'</ol>';
   const check='<details class="nb-check"><summary><b>Thử đổi điều kiện</b> · '+esc(x.tryQ)+'</summary>'+p(esc(x.tryA))+'</details>';
   return '<article class="im-lien" data-im-case="'+x.id+'"><h5><span>'+(x.level==='đọc thêm'?'Đọc thêm':'Vận dụng')+'</span> '+esc(x.title)+'</h5>'+body+
      graph+steps+join(x.tables||[],t=>grid([t.header,...t.rows],t.title))+(x.answer?p('<strong>Rút ra</strong> · '+esc(x.answer)):'')+check+'</article>'
 };
 const locate=(k,pg,title='')=>{
   const label=docs[k];
   return '<span>'+esc((title||label)+' · tr. '+pg)+'</span>'
 };
 const related=(m)=>m.kind==='trực tiếp'?'Xem lại':'Đọc liên hệ';
 const insert=(id,main)=>{
   const m=mini[id];
   if(!m||!main)return main;
   const links=m.links.slice(0,2).map(key=>ref('#IM1023/'+key+'/'+('vd'+key),key+' · '+mini[key].title));
   const refs=join(m.quick,([k,pg],i)=>(i?' · ':'')+locate(k,pg));
   const note='<p class="nb-source im-pages">'+(links.length?'Nối với '+links.join(' · ')+'<br>':'')+related(m)+' trong tài liệu cũ · '+refs+'</p>';
   const end=main.lastIndexOf('</section>');
   if(end<0)return main;
   return main.slice(0,end)+join(m.cases,draw)+note+main.slice(end);
 };
 const index=()=>{
   const sections=Object.entries(mini);
   return '<details class="im-ref"><summary>Tra trang bài giảng và bài tập cũ theo 36 tiểu mục</summary>'+
    p('Bảng tra dành cho người có bộ bài giảng chín chương của các khóa trước. Tìm theo tên tài liệu và số trang PDF, tính cả bìa. Phần đổi mới sáng tạo nằm riêng trong sổ tay.')+
    p('Các bài vận dụng được soạn lại bằng dữ kiện riêng. Tài liệu cũ giúp đối chiếu cách lập luận. Một số tổng và nhãn ở mục QFD, dự báo, tồn kho và điều độ cần tính lại từ bảng đầu vào.')+
    join(sections,([key,m])=>'<div class="im-ref-unit"><h4>'+ref('#IM1023/'+key+'/vd'+key,key+' · '+m.title)+'</h4>'+
      (m.note?p(esc(m.note)):'')+'<ul>'+join(m.refs,([k,pg,t])=>'<li>'+locate(k,pg)+' · '+esc(t)+'</li>')+'</ul></div>')+'</details>'
 };
 return {insert,index}
})();


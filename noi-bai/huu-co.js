/* CH2111. Các hình là sơ đồ đọc dữ liệu, không phải bản hướng dẫn lắp hoặc vận hành. */
(() => {
'use strict';
const cA='var(--hc-a)', cB='var(--hc-b)', cC='var(--hc-c)', ink='var(--hc-text)', faint='var(--hc-muted)', bg='var(--hc-paper)';
const num=(n,d=1)=>Number(n).toFixed(d).replace('.',',').replace('-','−');
const quiz={
 "1.4": [
  "Một bản vẽ chỉ có các vòng xoắn. Đã biết chắc hơi đi trong cuộn chưa?",
  "Chưa. Hãy vẽ lại hai đầu của cuộn thành hai dấu hỏi. Chỉ khi có hình đầy đủ hoặc chú giải các đường thông nhau mới lần theo được đường hơi. Dấu hiệu ở thân giúp nhận dạng theo quy ước của hình trong bài."
 ],
 "2.1": [
  "Nếu phần dịch quay về là 80%, tỷ số L/D bằng bao nhiêu?",
  "Chọn tổng 100 g. Có 80 g quay về và 20 g sang bình hứng. Khi ấy L/D = 80/20 = 4. Nếu toàn bộ dịch quay về, D bằng 0 nên không thể báo một tỷ số hữu hạn."
 ],
 "2.2": [
  "Bản ghi vừa ghi “phân đoạn” vừa ghi “giảm áp”. Hai cụm có mâu thuẫn?",
  "Không. Một cụm mô tả cách tổ chức các lần tiếp xúc lỏng – hơi, cụm kia mô tả áp suất. Muốn dự đoán mức độ tách còn cần dữ liệu cân bằng của cặp cấu tử ở áp suất ấy."
 ],
 "2.4": [
  "Nếu chỉ còn hai nồng độ, đã tính được phần chất ở lớp thứ hai chưa?",
  "Chưa. Cùng nồng độ 2 mg/mL, 5 mL chứa 10 mg còn 15 mL chứa 30 mg. Dù tỷ số hai nồng độ giữ nguyên, phần lượng vẫn thay đổi theo tỷ lệ thể tích."
 ],
 "2.5": [
  "Vẫn còn 90% lượng α nhưng thể tích bằng đúng 20,0 mL. Tín hiệu sẽ là bao nhiêu?",
  "Tín hiệu cần là 0,90 × 2.000 / 20,0 = 90 đơn vị. Con số 80 trong bảng chịu ảnh hưởng của cả mất chất và thay đổi thể tích."
 ],
 "2.6": [
  "Kéo về pH 4,00. Tỷ số nồng độ tổng D bằng 5 có nghĩa 5% chất ở pha hữu cơ?",
  "Không. D = 5 nghĩa là nồng độ tổng ở pha hữu cơ gấp 5 lần pha nước. Với hai thể tích bằng nhau và chỉ hai pha, phần lượng ở pha hữu cơ là 5/(5 + 1) ≈ 83,3%. Nếu thiếu thể tích, dừng ở tỷ số nồng độ."
 ],
 "2.7": [
  "Chỉ thay thể tích M thành 40 mL. Lợi thế của M còn không?",
  "Ở cùng mốc lạnh, M giữ 2 × 40 / 100 = 0,8 g X trong dịch mẹ, bằng N ở 20 mL. Nếu ban đầu đều đã hòa tan hết X và không hao hụt, cả hai có thể cho cùng 4,2 g tinh thể."
 ],
 "2.8": [
  "Nếu toàn bộ X còn hòa tan, đổi sang lọc hút có tự giữ X trên giấy không?",
  "Với lớp lọc trong mô hình này, X hòa tan đi cùng dung dịch. Đổi chênh áp có thể thay đổi tốc độ dòng, còn việc giữ hạt tùy trạng thái, kích thước của hạt và vật liệu lọc."
 ],
 "2.9": [
  "Nếu chỉ thấy một pic thì đã loại được khả năng có hai chất chưa?",
  "Chưa. Hai tín hiệu có thể chồng lên nhau, hoặc một cấu tử ở ngoài phạm vi phát hiện của phép đo. Một pic chỉ cho biết số vùng tín hiệu phân biệt được trong bản ghi này."
 ],
 "5.5": [
  "Nếu chỉ biết H = 54% và X = 80%, có suy ra R duy nhất không?",
  "Từ hai số đó chỉ có S × R = 0,54/0,80 = 0,675. Cặp S = 90%, R = 75% và cặp S = 75%, R = 90% đều khớp. Cần thêm một thông tin phân biệt hai giai đoạn."
 ],
 "6.2": [
  "Cùng 30 mmol khung, một phiếu cân ghi 5,78 g. Có khớp giả thiết không?",
  "Nếu tất cả là monohydrat, khối lượng tối đa là 0,030 × 190 = 5,70 g. Giá trị 5,78 g nằm ngoài khoảng 5,16–5,70 g. Cần xét lại dữ kiện hoặc giả thiết về thành phần trước khi tính tỷ lệ."
 ]
};
const docs={"v":["2.3"],"a":["2.4","2.6"],"s":["2.7"],"g":["2.5","2.9","6.4"]};
const refs={
 "v": [
  "https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Equilibria/Physical_Equilibria/Immiscible_Liquids_and_Steam_Distillation",
  "LibreTexts, hai chất lỏng không trộn lẫn"
 ],
 "a": [
  "https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_by_David_Harvey/Analytical_Chemistry_2.1_%28Harvey%29/07%3A_Obtaining_and_Preparing_Samples_for_Analysis/7.07%3A_Liquid-Liquid_Extractions",
  "Harvey, mục 7.7"
 ],
 "s": [
  "https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/03%253A_Crystallization/3.03%253A_Choice_of_Solvent/3.3D%253A_Using_Solubility_Data",
  "Nichols, mục 3.3D"
 ],
 "g": [
  "https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/02%3A_Chromatography/2.05%3A_Gas_Chromatography_%28GC%29/2.5D%3A_Quantitating_with_GC",
  "Nichols, mục 2.5D"
 ]
};
function withCheck(id,html){
 const key=Object.keys(docs).find(k=>docs[k].includes(id));
 const part=quiz[id]||[];
 const extra=part.length?'<details class="nb-check"><summary>'+part[0]+'</summary><p>'+part[1]+'</p></details>':'';
 const link=key?' · <a href="'+refs[key][0]+'" target="_blank" rel="noopener noreferrer">'+refs[key][1]+'</a>':'';
 return html.replace('<p class="hc-ref">',extra+'<p class="hc-ref">').replace('</p></section>',link+'</p></section>')
}
function panel(title,body,ref){
 return `<section class="noi-bai nb-hc"><h4>${title}</h4>${body}<p class="hc-ref">Đối chiếu · ${ref}</p></section>`;
}
function svg(h,alt,content){
 return `<svg class="hc-picture" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${alt}" viewBox="0 0 450 ${h}"><title>${alt}</title>${content}</svg>`;
}
function label(x,y,t,col=ink,anchor='middle',size=21,bold=620){
 return `<text x="${x}" y="${y}" fill="${col}" font-size="${size}" font-weight="${bold}" text-anchor="${anchor}">${t}</text>`;
}
function path(d,col=ink,width=2,fill='none',more=''){
 return `<path d="${d}" fill="${fill}" stroke="${col}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
}
function box(x,y,w,h,fill,r=4,opacity=1){
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" opacity="${opacity}"/>`;
}
function table(top,rows){
 return `<table class="hc-rows"><thead><tr>${top.map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${rows.map(([x,y])=>`<tr><th scope="row">${x}</th><td>${y}</td></tr>`).join('')}</tbody></table>`;
}
function condensers(){
 const cols=[['Liebig','thẳng'],['Allihn','chuỗi bầu'],['Graham','xoắn']];
 const drawing=cols.map(([name,detail],i)=>{
  const coil=Array.from({length:6},(_,j)=>{
   const y=54+18*j;
   return path(`M-25 ${y} L25 ${y+10}`,faint,7)+path(`M-25 ${y} L25 ${y+10}`,bg,3.5);
  }).join('')+Array.from({length:6},(_,j)=>{
   const y=54+18*j;
   return path(`M25 ${y+10} L-25 ${y+18}`,cA,7)+path(`M25 ${y+10} L-25 ${y+18}`,bg,3.5);
  }).join('');
  const bulbs=[-1,1].map(s=>path(`M${s*7} 38 V48`+Array.from({length:4},(_,j)=>` C${s*32} ${52+31*j} ${s*32} ${75+31*j} ${s*7} ${79+31*j}`).join('')+' V182',cA,3.8)).join('');
  const center=i===0?path('M-8 38 V182 M8 38 V182',cA,3.8):i===1?bulbs:
    path('M0 38 Q2 47 -25 54 M-25 162 Q0 167 0 182',cA,7)+path('M0 38 Q2 47 -25 54 M-25 162 Q0 167 0 182',bg,3.5)+coil;
  return `<g transform="translate(${75+i*150} 0)">${label(0,24,name,ink,'middle',22,700)}${box(-39,39,78,142,cB,7,.08)}${path('M-39 40 V180 M39 40 V180',cB,2.7)}${center}${label(0,210,detail,cA)}</g>`;
 }).join('');
 return panel('Nhận ra ba kiểu sinh hàn từ phần giữa ống',
  '<p>Che tên rồi nhìn dọc thân. Ống nào thẳng, ống nào phình thành dãy bầu, ống nào có vòng xoắn?</p>'+
  svg(222,'Ba hình rút gọn theo nhãn trên slide. Liebig thẳng, Allihn có dãy bầu và Graham có cuộn xoắn.',drawing)+
  '<p>Đây chỉ là phần giữa ống. Nhiều thiết kế cùng có cuộn xoắn. Muốn biết đường nào mang hơi phải xem đủ hai đầu và các nhánh nối. Muốn nhận ra hồi lưu, xem giọt lỏng trở về đâu ở mục 2.1.</p>',
  'Unit 1 (2023), tr. 71–72.');
}
function twoPaths(){
 const branch=path('M225 41 V61 H102 V82 M225 61 H348 V82',faint,2.5,'none','stroke-dasharray="6 7"')+
  path('M95 76 L102 85 L109 76 M341 76 L348 85 L355 76',faint,3)+
  label(225,27,'Dịch ngưng',ink,'middle',23)+
  label(102,113,'L · về cột',cA,'middle',22)+label(348,113,'D · sang bình hứng',cB,'middle',20);
 return panel('Hai nhánh trên hình có cùng chảy không?',
  svg(130,'Dịch ngưng có thể theo L về cột hoặc theo D đến bình hứng. Nét đứt là đường có thể đi.',branch)+
  '<p>Hình có hai nhánh chỉ cho biết các đường có thể đi. Cần số đo để biết nhánh nào đang có dòng. Nếu cùng khoảng thời gian có L = 9 g và D = 3 g, phần quay về là 9/(9 + 3) = 75%. Tỷ số hồi lưu L/D lại bằng 3.</p>',
  'Unit 1, tr. 71–72, 90–94. Đề 1, câu 49 và 63.');
}
function mapUnit(){
 return panel('Đọc các kỹ thuật tách theo câu hỏi cần trả lời',
  '<p>Cất đơn giản xét một lần cân bằng lỏng – hơi lý tưởng hóa. Cất phân đoạn tận dụng nhiều lần cân bằng. Cất giảm áp thay đổi áp suất để giảm nhiệt độ sôi. Các cách phân loại này có thể cùng áp dụng cho một hệ.</p>'+
  table(['Trang Unit 1','Dấu hiệu cần tìm'],[
   ['67–68 · Lọc','X đang hòa tan hay ở dạng hạt? Từ đó tìm dòng mang X ở mục 2.8.'],
   ['76–78 · Trích','Chất ban đầu ở trong chất rắn hay trong một pha lỏng? Mục 2.4 xét hai pha lỏng.'],
   ['83–89 · Nhiệt và nước','Phân biệt cấp nhiệt, kiểm soát sự sôi và làm lạnh. Khi đọc chữ “làm khô”, xác định mẫu là chất rắn hay lớp lỏng ở mục 2.5.'],
   ['90–101 · Cất','Trang 93–96 so cách cất. Trang 97–101 xét hai chất lỏng gần như không trộn lẫn. Nguồn hơi nước nằm ngoài bình hay ngay trong bình chứa mẫu?'],
   ['102–103 · Đẳng phí','Tại điểm đẳng phí ở áp suất đã cho, hơi và lỏng có cùng thành phần. Một lần cất đơn giản tại đúng điểm này không làm giàu thêm cấu tử.'],
   ['104–111 · Kết tinh','Đang so hai lựa chọn dùng riêng hay đọc một hệ dung môi phối hợp? Xem mục 2.7.']
  ]),'Unit 1 – Organic Chemistry Lab (2023), theo trang PDF trong bảng.');
}
function vapour(){
 const circles=Array.from({length:6},(_,i)=>`<circle cx="${41+23*i}" cy="131" r="9" fill="${cB}"/>`).join('');
 const graphic=label(109,27,'Số mol',ink,'middle',22)+label(339,27,'Khối lượng',ink,'middle',22)+
 path('M220 11 V155',faint,1.1,'none','stroke-dasharray="4 5"')+
 label(6,81,'A',cA,'start',22)+box(32,64,18,18,cA,3)+label(200,81,'1',cA,'end',22)+
 label(2,138,'W',cB,'start',22)+circles+label(200,138,'6',cB,'end',22)+
 box(244,59,190,28,cA,4,.17)+box(244,117,190,28,cB,4,.17)+
 label(339,81,'1 × 108 = 108 g',cA,'middle',20)+label(339,138,'6 × 18 = 108 g',cB,'middle',20);
 return panel('Một mol A có thể nặng bằng sáu mol nước',
  '<p>Trong đề, W là nước, A là cấu tử hữu cơ. Chữ <i>p</i> chỉ áp suất riêng phần, <i>M</i> là khối lượng mol. Với hơi lý tưởng ở cùng nhiệt độ và thể tích, mỗi cấu tử đều theo <i>pV = nRT</i>, nên tỷ số áp suất bằng tỷ số mol.</p>'+
  '<p class="hc-math"><i>n</i><sub>A</sub>/<i>n</i><sub>W</sub> = <i>p</i><sub>A</sub>/<i>p</i><sub>W</sub> = 1/6. Đề cho thêm <i>M</i><sub>A</sub>/<i>M</i><sub>W</sub> = 6. Với <i>M</i><sub>W</sub> = 18 g/mol, ta có <i>M</i><sub>A</sub> = 6 × 18 = 108 g/mol. Riêng tỷ số áp suất chưa đủ để suy ra khối lượng mol.</p>'+
  svg(161,'Quy một ký hiệu thành một mol. 1 mol A nặng 108 g, 6 mol W cũng nặng 108 g.',graphic)+
  '<p>Ngưng và thu trọn cả hai cấu tử thì <i>m</i><sub>A</sub>/<i>m</i><sub>W</sub> = (1/6) × 6 = 1. A chiếm <b>1/7 số mol</b> nhưng <b>1/2 khối lượng</b> của toàn dịch.</p>'+
  '<details><summary>Dịch ngưng có 60% khối lượng X với M = 90 g/mol. Tỷ số áp suất X trên nước bằng bao nhiêu?</summary><p>Trong 100 g dịch có 60 g X và 40 g nước. Nếu <i>M</i><sub>X</sub> = 90 g/mol thì <i>p</i><sub>X</sub>/<i>p</i><sub>W</sub> = (60/90)/(40/18) = 0,30. Tỷ số giữa X và nước dùng mẫu số là phần nước.</p></details>',
  'Unit 1, tr. 97–101. Đề 2, câu 64 và đề 6, câu 22. Số liệu mô phỏng.');
}


function twoLiquids(){
 return panel('Vì sao phải có hai thể tích lỏng?',
  '<p>Ở ví dụ rắn – lỏng như trà và nước, chất tan rời vật liệu rắn đi vào nước. Ở mục này, chất tan chia giữa <b>hai pha lỏng</b> gần như không trộn lẫn. Chỉ trường hợp sau mới có hai tích nồng độ × thể tích lỏng để cộng theo mô hình đang học.</p>'+
  '<p>Đọc một bảng cân bằng giả định. X phân bố trong hai lớp, không có X ở nơi khác. Lớp nào chứa nhiều X hơn?</p>'+
  table(['Pha','Nồng độ × thể tích = lượng X'],[['Nước','1 mg/mL × 30 mL = 30 mg'],['Hữu cơ','2 mg/mL × 5 mL = 10 mg']])+
  '<p>Lớp hữu cơ đậm đặc gấp đôi nhưng chỉ giữ 10 trong tổng 40 mg, tức 25%. Đơn vị mL ở mẫu số triệt tiêu khi nhân thể tích.</p>',
  'Unit 1 (2023), tr. 76–78.');
}
function washing(){
 return panel('Tín hiệu giảm 20% thì mất 20% chất đích?',
  '<p>Máy sắc ký khí (GC) cho tín hiệu đã trừ nền tỷ lệ với nồng độ của α, cùng độ nhạy ở hai mẫu. Hãy đọc cả thể tích của lớp đang giữ.</p>'+
  table(['Mẫu','Tín hiệu × thể tích'],[
   ['Trước rửa','100 × 20,0 mL = 2.000 đơn vị tương đối'],
   ['Sau rửa','80 × 22,5 mL = 1.800 đơn vị tương đối']
  ])+
  '<p>Phần lượng α còn lại là 1.800/2.000 = <b>90%</b>. Lớp này có thể vẫn chứa nước hòa tan. Phép tính trên chưa cho biết mẫu đã khô hay chưa.</p>',
  'Unit 1, tr. 74–75, 87–89. Đề 10, câu 20. Đọc pic GC ở mục 2.9.');
}
function phValue(value){
 const ph=Number.isFinite(value)?Math.max(3,Math.min(5,value)):4.3;
 const diff=Math.round((ph-4)*10)/10;
 const ratio=Math.pow(10,diff), neutral=1/(1+ratio), dist=10*neutral;
 const shifted=diff>0?'+'+num(diff,2):num(diff,2);
 const x=225+174*diff, span=396*neutral;
 const ticks=[3,4,5].map((v,i)=>path(`M${51+i*174} 60 v13`,ink,2.4)+label(51+i*174,98,i===1?'4,0 (pKₐ)':num(v),ink,'middle',19)).join('');
 const pinText=label(Math.max(58,Math.min(392,x)),24,'pH '+num(ph,2),cC,'middle',21);
 const pin=path(`M${x} 33 V57`,cC,3.2)+`<circle cx="${x}" cy="60" r="7" fill="${cC}"/>`;
 const arrow=Math.abs(diff)<0.01?'':path(`M225 44 H${x} l${diff>0?-7:7} -6 M${x} 44 l${diff>0?-7:7} 6`,cC,2.7);
 const fig=svg(190,`pH ${num(ph,2)} so với pKₐ bằng 4. Tỷ phần HA trong nước ${num(neutral*100)} phần trăm và A trừ ${num(100-neutral*100)} phần trăm.`,
   path('M51 60 H399',ink,2.4)+path('M225 32 V60',faint,1.6,'none','stroke-dasharray="4 5"')+ticks+arrow+pin+pinText+
   box(27,118,span,21,cA,0)+box(27+span,118,396-span,21,cB,0)+path(`M${27+span} 116 V141`,bg,2.8)+
   label(27,171,'HA '+num(neutral*100)+'%',cA,'start',21)+label(423,171,'A⁻ '+num(100-neutral*100)+'%',cB,'end',21));
 return fig+`<p class="hc-math" aria-live="polite">[A⁻]/[HA] = 10<sup>${shifted}</sup> ≈ <b>${num(ratio,3)}</b><br><i>D</i> = 10/(1 + 10<sup>${shifted}</sup>) ≈ <b>${num(dist,3)}</b></p>`;
}
function phPanel(){
 return panel('pH tăng 0,30 thì tỷ số thay đổi bao nhiêu?',
  '<p>Với acid HA trong nước, khi pH = pKₐ thì [A⁻]/[HA] = 1. Nếu cảm biến báo cao hơn 0,30, tỷ số tính từ số báo bị <b>nhân với 10<sup>0,30</sup> ≈ 2</b>. Nồng độ thật của mẫu vẫn như cũ.</p>'+
  '<p>Thử một acid có pKₐ = 4,00. Chỉ HA đi vào pha hữu cơ, với tỷ số nồng độ riêng của HA giữa hữu cơ và nước bằng 10. Gọi <i>D</i> là tỷ số <b>nồng độ tổng</b> giữa hai pha theo thứ tự đó.</p>'+
  '<div class="hc-ph"><label class="hc-slider"><span>Thay pH dùng để tính</span><input type="range" min="3" max="5" step="0.1" value="4.3" aria-valuetext="pH 4,30" data-hc-ph></label>'+
  '<div class="hc-values">'+phValue(4.3)+'</div></div>'+
  '<p>Tổng nồng độ trong nước bằng [HA] + [A⁻]. Chia cả hai số hạng cho [HA] cho thấy vì sao mẫu số của <i>D</i> là 1 + [A⁻]/[HA].</p><p>Ở pH 4,50, số mũ là 4,50 − 4,00 = 0,50. Tỷ số [A⁻]/[HA] ≈ 3,162, nên <i>D</i> ≈ 10/4,162 ≈ <b>2,403</b>. Phần HA trong nước càng nhỏ, <i>D</i> càng giảm trong mô hình này.</p>',
  'Đề 32, câu 48 và đề 33, câu 45. Các giá trị hiển thị làm tròn sau khi tính.');
}
function crystals(){
 return panel('Hai lựa chọn hay một cặp dung môi?',
  '<p>Hai cột M, N có thể là <b>hai thí nghiệm riêng</b>. Nếu cả hai cùng hòa tan hết X khi nóng, cùng thể tích và đều có tinh thể khi nguội, cột có độ tan lạnh thấp hơn cho lượng tinh thể tối đa cao hơn.</p>'+
  '<p>Giả sử mỗi mẫu có 5,0 g X tinh khiết và 20 mL dung môi. X tan hết ở mốc nóng, thể tích xem như không đổi. Đọc lượng X còn trong dịch mẹ ở cân bằng lạnh rồi lấy 5,0 g trừ đi lượng đó.</p>'+
  table(['Độ tan lạnh','Lượng hòa tan và tinh thể tối đa'],[['M · 2 g/100 mL','2 × 20/100 = 0,4 g còn tan. Có thể thu 4,6 g tinh thể.'],['N · 4 g/100 mL','4 × 20/100 = 0,8 g còn tan. Có thể thu 4,2 g tinh thể.']])+
  '<p>Với <b>một hệ phối hợp</b>, hai dung môi phải hòa lẫn được trong điều kiện xét. X có thể tan tốt trong một dung môi nhưng ít tan trong dung môi kia. Độ tan của X trong hỗn hợp cần dữ liệu riêng. Muốn so độ sạch, còn cần biết tạp đi vào pha nào.</p>',
  'Unit 1, tr. 104–111. Đề 18, câu 37 và đề 20, câu 24.');
}
function filters(){
 return panel('Cùng là lọc, phần nào mang X?',
  table(['Hình trong Unit 1','Ví dụ đọc hồ sơ'],[
   ['Tr. 68 · Lọc trọng lực khi nóng','X đang hòa tan, có hạt tạp không tan. Hạt bị giữ trên giấy, X đi cùng dịch lọc.'],
   ['Tr. 67 · Lọc hút','X đã tạo tinh thể đủ lớn. Tinh thể X nằm trong bã, một phần X còn hòa tan trong dịch mẹ.']
  ])+
  '<p>Trọng lực hay chênh áp do hút giải thích vì sao dịch đi qua màng. Dòng mang X phụ thuộc trạng thái của X. Nếu X vẫn là hạt lớn qua hai lần lọc thì cả hai lần đều có thể thu X trong bã.</p>',
  'Unit 1, tr. 67–68, 109–110. Đề 1, câu 17.');
}


function peaks(){
 const base=162, at=t=>44+54*t;
 const xAxis=path('M44 36 V162 H431 M425 157 L432 162 L425 167 M39 43 L44 35 L49 43',ink,2.1);
 function peak(t,h,s,col){
  const x=at(t);
  let d=`M${x-66} ${base}`;
  for(let i=-65;i<=66;i++)d+=` L${x+i} ${(base-h*Math.exp(-.5*(i/s)**2)).toFixed(2)}`;
  return path(d,'none',0,col,'fill-opacity=".10"')+path(d,col,3)+
   path(`M${x} ${base-h+3} V${base}`,col,2,'none','stroke-dasharray="5 4"')+
   label(x,base-h-11,t===2?'Pic 1':'Pic 2',col,'middle',20);
 }
 const marks=[0,1,2,3,4,5,6,7].map(t=>path(`M${at(t)} 162 v8`,ink,2)+label(at(t),191,String(t),t===2?cA:t===5?cB:ink,'middle',19)).join('');
 const picture=label(17,22,'Tín hiệu',ink,'start',20)+xAxis+marks+peak(2,98,12,cA)+peak(5,75,15,cB)+label(425,224,'Thời gian lưu (phút)',ink,'end',21);
 return panel('Một khoảng nóng chảy hẹp và hai pic GC',
  '<p>GC là <b>sắc ký khí</b>. Trên sắc ký đồ minh họa, gióng từ đỉnh mỗi pic xuống trục thời gian. Một tín hiệu đạt cực đại ở phút thứ 2, tín hiệu còn lại ở phút thứ 5.</p>'+
  svg(235,'Sắc ký đồ mô phỏng hai pic tách rõ ở 2 và 5 phút. Đường đứt nét chỉ cách đọc thời gian lưu.',picture)+
  '<p>Đề đã loại trừ pic nền và sự phân hủy khi đo. Phải xét khả năng có nhiều cấu tử dù khoảng nóng chảy hẹp. Hai thời điểm riêng chưa cho tên chất hoặc tỷ lệ khối lượng. Mục 6.4 giải thích cách đọc diện tích pic.</p>',
  'Đề 4, câu 40. Hai mốc phút ở hình chỉ để tập đọc trục.');
}
function yields(){
 const rows=[['Acid ban đầu',100],['Acid đã phản ứng',80],['Ester tạo thành',72],['Ester thu được',54]];
 const bars=rows.map(([name,value],i)=>{
  const y=18+52*i,col=[faint,cB,cA,cC][i];
  return label(12,y+13,name,ink,'start',20)+label(434,y+13,value+' mmol',col,'end',20)+
   box(12,y+20,422,11,ink,2,.10)+box(12,y+20,422*value/100,11,col,2);
 }).join('');
 return panel('Biết hiệu suất chung, tìm phần ester thu được',
  '<p>Acid là chất giới hạn và cho ester theo tỷ lệ một đối một. Chọn mốc 100 mmol acid. Có 80% đã phản ứng, trong đó 90% đi vào ester đích. Vậy trước tách đã có 80 × 0,90 = 72 mmol ester.</p>'+
  svg(217,'100 mmol acid ban đầu, 80 mmol đã phản ứng, 72 mmol ester hình thành và 54 mmol ester được thu.',bars)+
  '<p>Trong <i>H = X × S × R</i>, <i>X</i> là độ chuyển hóa, <i>S</i> là độ chọn lọc và <i>R</i> là tỷ lệ thu hồi. Nếu hiệu suất chung <i>H</i> là 54%, phần thu cuối có 54 mmol. Vậy <b><i>R</i> = 54/72 = 75%</b> lượng ester đã tạo.</p>',
  'Đề 20, câu 14. Số liệu trên cùng một cơ sở mol.');
}
function hydrate(){
 const units=Array.from({length:30},(_,i)=>{
  const row=Math.floor(i/10),x=32+i%10*43,y=22+34*row;
  const ring=`<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${i<20?cA:cB}" stroke-width="2.8"/>`;
  return ring+(i<20?`<circle cx="${x}" cy="${y}" r="5" fill="${cA}"/>`:'');
 }).join('');
 return panel('Mẫu gồm cả terpin khan và monohydrat',
  '<p>Mẫu nặng 5,52 g, có 30 mmol khung terpin. Nếu cả 30 mmol đều khan thì khối lượng là 0,030 × 172 = 5,16 g. Phần hơn 0,36 g do nước kết tinh, vì đề chỉ cho hai dạng này.</p>'+
  svg(175,'Ba mươi vòng ứng với ba mươi mmol khung. Hai mươi vòng có chấm chỉ phần đi cùng nước kết tinh, mười vòng rỗng chỉ phần khan.',units+
   label(225,133,'Có chấm · 20 mmol monohydrat',cA,'middle',20)+label(225,163,'Vòng rỗng · 10 mmol khan',cB,'middle',20))+
  '<p>Mỗi vòng là 1 mmol khung. Mỗi mol monohydrat mang thêm 18 g nước. Vậy số mol monohydrat là 0,36/18 = 0,020 mol, tức <b>20 mmol</b>. Nước kết tinh làm tăng khối lượng mỗi đơn vị công thức. Số khung vẫn là 20 + 10 = 30 mmol.</p>',
  'Đề 1, câu 2. Khối lượng mol làm tròn theo đề.');
}
function gcMass(){
 const line=(y,name,left,right)=>{
  const a=402*left/(left+right);
  return label(24,y,name,ink,'start',20)+box(24,y+11,a-1.5,18,cA,2)+box(25.5+a,y+11,400.5-a,18,cB,2)+
   label(24+a/2,y+55,'α · '+left,cA,'middle',21)+label(225+a/2,y+55,'B · '+right,cB,'middle',21);
 };
 return panel('Hai pic bằng diện tích, lượng α bằng bao nhiêu?',
  '<p>Giả sử hai pic sắc ký khí (GC) đã được nhận diện và trừ nền, mỗi pic có diện tích 60 đơn vị. Mỗi mg α cho 2 đơn vị diện tích, mỗi mg chất B cho 1 đơn vị. Tín hiệu tỷ lệ thuận với khối lượng.</p>'+
  svg(204,'GC cho hai diện tích bằng nhau. Chia diện tích cho độ nhạy riêng thì lượng α còn 30 mg, lượng chất B là 60 mg.',
   
   line(29,'Diện tích hai pic',60,60)+line(130,'Khối lượng quy đổi (mg)',30,60))+
  '<p>Chia diện tích cho độ nhạy riêng. Có 60/2 = 30 mg α và 60/1 = 60 mg B. Nếu mẫu chỉ có hai chất, phần khối lượng α là <b>30/(30 + 60) = 1/3</b>.</p>'+
  '<details><summary>Nếu 15% khối lượng không xuất hiện trên sắc ký đồ?</summary><p>Giả sử α và B là toàn bộ phần đã đo và phần còn lại không có α. Khi đó α chiếm (1/3) × 85% ≈ 28,3% khối lượng toàn mẫu. Nếu chưa biết phần còn lại có α hay không, dữ liệu chưa đủ để khẳng định tỷ phần của toàn mẫu.</p></details>',
  'Đề 13, câu 47 và tình huống mở rộng từ đề 19, câu 20. Số liệu minh họa.');
}
function coreLesson(t){
 switch(t?.id){
 case '1.4':return condensers();
 case '2.1':return twoPaths();
 case '2.2':return mapUnit();
 case '2.3':return vapour();
 case '2.4':return twoLiquids();
 case '2.5':return washing();
 case '2.6':return phPanel();
 case '2.7':return crystals();
 case '2.8':return filters();
 case '2.9':return peaks();
 case '5.5':return yields();
 case '6.2':return hydrate();
 case '6.4':return gcMass();
 default:return '';
 }
}
function themHuuCo(t){
 const html=coreLesson(t);
 return html?withCheck(t.id,html):''
}
function noiHuuCo(root){
 if(!root?.querySelectorAll)return;
 for(const input of root.querySelectorAll('.nb-hc input[data-hc-ph]')){
  const area=input.closest('.hc-ph')?.querySelector('.hc-values');
  if(!area||input.hcPhBound)continue;
  const update=()=>{
   const value=input.valueAsNumber;
   input.setAttribute('aria-valuetext','pH '+num(value,2));
   area.innerHTML=phValue(value);
  };
  input.hcPhBound=true;
  input.addEventListener('input',update);
  if(input.value!==input.defaultValue)update();
 }
}
Object.assign(globalThis,{themHuuCo,noiHuuCo});
})();


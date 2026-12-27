/* Các ví dụ PH1007 dùng số mô phỏng hoặc bộ đề tự luyện. Hoạt động ngay khi mở ngoại tuyến. */
'use strict';
const viDuDocPH262=(()=>{
  const ink='var(--ink,#362A24)',dim='var(--muted,#694F41)',paper='var(--leaf,#fffbf5)';
  const green='var(--mechanism,#285952)',wash='var(--mechanism-wash,#e8f0e9)';
  const blue='var(--observation,#485779)',fog='var(--observation-wash,#eceef5)';
  const rust='var(--accent,#86401F)',tint='var(--tint,#f7e4d4)';
  const num=(x,n=2)=>Number(x).toFixed(n).replace('.',',');
  const box=(x,y,w,h,c,r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
  const line=(x,y,u,v,c=ink,k=2,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+k+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
  const dot=(x,y,r,c=ink,inside=c,k=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="'+inside+'" stroke-width="'+k+'"/>';
  const text=(x,y,t,c=ink,n=20,a='middle',weight=600)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" font-weight="'+weight+'" fill="'+c+'" text-anchor="'+a+'">'+t+'</text>';
  function arrow(x,y,u,v,c=ink){
    const a=Math.atan2(v-y,u-x),tip=b=>line(u,v,u-9*Math.cos(a+b),v-9*Math.sin(a+b),c,2.5);
    return line(x,y,u,v,c,2.5)+tip(.48)+tip(-.48);
  }
  const span=(x,u,y,c)=>line(x,y,u,y,c)+line(x,y-6,x,y+6,c)+line(u,y-6,u,y+6,c);
  const svg=(h,art,desc)=>'<svg viewBox="0 0 440 '+h+'" role="img" aria-label="'+desc+'" font-family="Segoe UI, Arial, sans-serif" stroke-linecap="round" stroke-linejoin="round" style="display:block;width:100%;max-width:32rem;height:auto;margin:.65em auto;background:'+paper+'"><title>'+desc+'</title>'+box(0,0,440,h,paper,0)+art+'</svg>';
  // Các câu thử thêm giữ nguyên số liệu, hình và bộ chọn từ M2.
  const tuThu={
    '2.3':['Nếu chỉ D có lệch +0,04 mm, còn d đo bằng thước khác đã đúng, thành ống dày bao nhiêu?',
      'Lúc này D = 22,36 mm và d = 12,86 mm. Bề dày là (22,36 − 12,86)/2 = 4,75 mm. Chỉ khi cùng trừ một lượng ở cả hai đường kính mới giữ được bề dày 4,77 mm.'],
    '4.2':['Nếu cùng một thước làm h₁ và h₂ tăng 2%, còn t, m, r và g giữ nguyên, F và a đổi ra sao? I có giảm đúng 2% không?',
      'Tỷ số (h₁ − h₂)/(h₁ + h₂) giữ nguyên nên F không đổi. Còn a = 2h₁/t² tăng 2%. Trong công thức của I, chỉ số hạng (mg − F)/a bị chia cho 1,02 trước khi trừ m. Ví dụ nếu ban đầu số hạng này bằng 2m, thì I mới bằng (2/1,02 − 1) lần I cũ, tức giảm khoảng 3,92%.'],
    '6.2':['Đề cho sẵn cả hai khối lượng riêng. Nếu số nhập d tăng 10% và v giữ nguyên thì η tăng bao nhiêu?',
      'Với mô hình môi trường rộng ở cột trái, η tỷ lệ với d². Hệ số mới là 1,1² = 1,21, tức tăng 21%. Khi giữ khối lượng bi và tính lại khối lượng riêng từ d, lập luận này không còn áp dụng.'],
    '8.3':['Cuộn dây trên có một dòng ghi 3,00 V, 60 mA và 180 mW. Kiểm tra P ≤ UI đã đủ chưa?',
      'Chưa đủ. Tích UI bằng 180 mVA, nhưng phần điện trở chỉ tỏa (0,060)² × 30 = 0,108 W, tức 108 mW. Cần đối chiếu tải và cột công suất trước khi dùng dòng này. Giữ lại số ghi gốc.'],
    '9.2':['Bộ ban đầu có u = 5,00 mm, a = 11,00 mm và b = 14,00 mm. Nếu chỉ tăng a lên 11,01 mm thì vì sao n giảm?',
      'Khoảng thật vẫn 9,00 mm, còn khoảng biểu kiến tăng lên 6,01 mm. Lấy 9,00 / 6,01 ≈ 1,4975, thấp hơn 1,5000. Biên 0,01 mm ở đây do đề luyện đặt. Phiếu Given data, trang 2, bài 8 ghi 0,002 mm cho kính hiển vi.'],
    '12.2':['Nếu hai mốc cách nhau 0,325 m và vẫn cách 0,500 s thì tốc độ cuối phải bằng bao nhiêu? Có lượt nào khớp?',
      'Vận tốc trung bình là 0,325 / 0,500 = 0,650 m/s. Vẫn giữ v₁ = 0,4 m/s và gia tốc không đổi, suy ra v₂ = 2 × 0,650 − 0,4 = 0,9 m/s. Giá trị này nằm giữa B và C, không khớp lượt nào.'],
    '14.2':['Nếu đề ghi đường kính quỹ đạo D = 20 mm mà người tính lại chia đôi hai lần, kết quả lệch về đâu?',
      'Bán kính đúng là 10 mm. Dùng 5 mm làm mẫu số chứa r² nhỏ đi 4 lần. Với cùng U và B, kết quả |e|/m bị tính cao gấp 4.'],
    '15.1':['Nếu chênh đến 0,002 W, chỉ làm tròn ba số tới 0,001 W gần nhất có đủ để giải thích?',
      'Mỗi số lệch nhiều nhất 0,0005 W. Hai số hạng và một tổng có thể làm chênh tối đa 3 × 0,0005 = 0,0015 W theo cận cộng. Vì các số sau làm tròn đều là bội của 0,001 W nên mức chênh thực tế chỉ có thể là 0 hoặc 0,001 W. Chênh 0,002 W vượt cận ấy. Cần tra lại điều kiện, đơn vị và số gốc.']
  };
  const themNguon={
    "2.3": [
      "https://jcgm.bipm.org/vim/en/2.53.html",
      "JCGM, VIM 2.53, hiệu chính"
    ],
    "4.2": [
      "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty",
      "NIST, TN 1297, phụ lục A"
    ],
    "6.2": [
      "https://www.mdpi.com/2624-8174/8/3/65",
      "Physics, 8(3), 65, mô hình bi rơi"
    ],
    "8.3": [
      "https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit",
      "OpenStax, University Physics 2, mục 15.4"
    ],
    "9.2": [
      "https://openstax.org/books/university-physics-volume-3/pages/2-3-images-formed-by-refraction",
      "OpenStax, University Physics 3, mục 2.3"
    ],
    "12.2": [
      "https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration",
      "OpenStax, University Physics 1, mục 3.4"
    ],
    "14.2": [
      "https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field",
      "OpenStax, University Physics 2, mục 11.3"
    ],
    "15.1": [
      "https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer",
      "OpenStax, University Physics 2, mục 1.6"
    ]
  };
  function part(id,title,intro,visual,ending,ref){
    const [q,a]=tuThu[id], [href,label]=themNguon[id];
    return '<section class="noi-bai nb-ly"><h4>'+title+'</h4><p>'+intro+'</p>'+visual+
      (ending?'<p>'+ending+'</p>':'')+'<details class="nb-check"><summary>'+q+'</summary><p>'+a+'</p></details>'+
      '<p class="minor nb-source">'+ref+' · '+NOI_BAI.ref(href,label)+'</p></section>';
  }
  function tube(){
    const draw=text(220,27,'D đọc = 22,40 mm     ·     d đọc = 12,86 mm',ink,19)+
      box(10,42,420,65,wash)+text(90,69,'D − d',green,22)+text(90,94,'b triệt tiêu',green,18)+
      line(165,52,165,97,green,1.5)+text(297,66,'22,40 − 12,86',green,20)+text(297,96,'= 9,54 mm',green,20)+
      box(10,116,420,65,tint)+text(90,143,'D + d',rust,22)+text(90,168,'trừ hai lần b',rust,18)+
      line(165,126,165,171,rust,1.5)+text(297,140,'22,40 + 12,86 − 0,08',rust,20)+text(297,170,'= 35,18 mm',rust,20);
    return part('2.3','Lệch điểm không có làm đổi bề dày thành ống?',
      'Trong ví dụ ống rỗng, cả đường kính ngoài D và đường kính lỗ d đều cần trừ cùng b = 0,04 mm. Hãy tách D² − d² thành (D − d)(D + d).',
      svg(191,draw,'Khi trừ cùng độ lệch b khỏi hai số đọc, hiệu hai đường kính giữ nguyên, còn tổng giảm hai lần b.'),
      'Bề dày (D − d)/2 giữ nguyên. Thể tích vẫn đổi vì còn D + d và chiều cao. Với trụ đặc trong đề luyện, bỏ phần lỗ. Đề đã cho biên sau hiệu chỉnh nên tránh cộng thêm biên của b.',
      'Đối chiếu bàn đo bài 1 với bảng “Trụ đặc đồng nhất” trong đề luyện.');
  }
  function pulley(){
    const draw=box(113,8,214,38,tint)+text(220,34,'Một số đo h₁',rust,22)+
      arrow(173,48,111,72,rust)+arrow(267,48,329,72,rust)+
      box(5,78,210,72,wash)+box(225,78,210,72,fog)+
      text(110,104,'Cả hai chặng',green,20)+text(110,132,'F phụ thuộc h₁, h₂',green,19)+
      text(330,104,'Riêng chặng xuống',blue,19)+text(330,132,'a = 2h₁/t²',blue,21)+
      arrow(111,155,172,179,green)+arrow(329,155,268,179,blue)+
      text(220,205,'I = r²[(mg − F)/a − m]',ink,22);
    return part('4.2','Nếu h₁ lệch thì cả F và a cùng đổi',
      'Độ cao ban đầu dùng để tìm cả lực cản F và gia tốc a. Khi thay đổi h₁, hãy thay ở cả hai nhánh.',
      svg(218,draw,'Độ cao h₁ cùng quyết định lực cản F và gia tốc a trước khi hai đại lượng được dùng để suy mômen quán tính.'),
      'Thay mg − F = 2mgh₂/(h₁ + h₂) và a vào I, ta được <strong>I = mr²[gt²h₂/(h₁(h₁ + h₂)) − 1]</strong>. Bây giờ mới xét biên theo từng số đo gốc. Trong đề luyện, r là bán kính cuốn dây và t chỉ tính đến đáy.',
      'Biên dụng cụ tham khảo trong Given data, trang 2, bài 3.');
  }
  function bead(){
    const draw=text(220,26,'Số đọc d tăng từ 6,32 lên 6,33 mm',ink,20)+
      box(8,43,205,111,wash)+box(227,43,205,111,fog)+
      text(110,71,'Giữ ρ bi cố định',green,19)+text(110,102,'d² tăng',green,20)+text(110,137,'η tăng 0,32%',green,21)+
      text(329,71,'Giữ m cố định',blue,19)+text(329,102,'ρ bi giảm theo 1/d³',blue,18)+text(329,137,'η giảm 0,25%',blue,21);
    return part('6.2','Đọc d lớn hơn một nấc thì η tăng hay giảm?',
      'Giữ nguyên vận tốc. Xét bi có m = 1,04 g trong chất lỏng có khối lượng riêng 1.260 kg/m³. Chỉ thay số nhập cho đường kính, vẫn là cùng viên bi.',
      svg(164,draw,'Với khối lượng riêng của bi cho độc lập, độ nhớt tăng theo d bình phương. Nếu tính lại khối lượng riêng từ cùng đường kính, độ nhớt giảm khi số đọc đường kính tăng.'),
      'Đề luyện cho sẵn ρ bi nên xét như cột trái. Bàn đo cho m nên xét như cột phải. Khi d tăng, 6m/(πd) giảm còn lượng phải trừ ρ lỏng d² tăng. Vì thế η giảm.',
      'Khối lượng và bước panme theo Given data, trang 2, bài 5. Tỉ lệ thay đổi tính từ mô hình miền rộng.');
  }
  function impedances(){
    const draw=text(220,25,'Điện trở và độ lớn tổng trở (Ω)',ink,20)+
      line(77,48,103,48,green,8)+text(113,54,'Đo Ω',green,18,'start')+
      line(222,48,248,48,blue,8)+text(258,54,'U/I trong AC',blue,18,'start')+
      text(11,103,'Cuộn dây',ink,19,'start')+text(11,166,'Bóng đèn',ink,19,'start')+
      [[30,70,green],[50,95,blue],[60,133,green],[60,158,blue]].map(([r,y,c])=>
        box(125,y,r*4,15,c,3)+text(137+r*4,y+15,r,c,19,'start')).join('');
    return part('8.3','Hai số đo Ω dùng để kiểm tra điều gì?',
      'Sổ cần cả điện trở cuộn dây r và điện trở bóng đèn Rₚ trước khi ghi DC hoặc AC. Xét cùng số chỉ 3,00 V.',
      svg(188,draw,'Cuộn dây có điện trở 30 ôm, tổng trở 50 ôm. Bóng mô hình cho cả hai trị số bằng 60 ôm.'),
      'Cuộn dây cho U/I = 50 Ω. Chỉ r = 30 Ω tiêu thụ công suất, nên P/(UI) = r/Z = 0,60. Bóng ở nhiệt độ cố định được mô hình hóa bằng điện trở thuần nên cho hệ số 1.',
      'Thứ tự theo Given data, trang 2, bài 7. Trị số hai tải là giả định.');
  }
  const readings=[
    ['Bộ số ban đầu',5,11,14,'Cùng một u được trừ ở cả tử và mẫu.'],
    ['Cả ba mốc cùng tăng 0,40 mm',5.40,11.40,14.40,'Cộng cùng 0,40 mm vào mọi tọa độ giữ nguyên cả hai khoảng cách.'],
    ['Chỉ mốc mặt trên tăng 0,01 mm',5.01,11,14,'Hai khoảng cùng giảm 0,01 mm. Khoảng ngắn hơn giảm nhiều hơn về tỉ lệ, nên n tăng.'],
    ['Kết hợp các biên để n lớn nhất',5.01,10.99,14.01,'Tăng b, giảm a và tăng u. Khoảng thật giữ nguyên, khoảng biểu kiến ngắn lại.'],
    ['Kết hợp các biên để n nhỏ nhất',4.99,11.01,13.99,'Giảm b, tăng a và giảm u. Khoảng thật giữ nguyên, khoảng biểu kiến dài ra.']
  ];
  function depthChoice(i){
    const [,u,a,b,why]=readings[i]||readings[0],h=b-u,p=a-u,n=h/p;
    const x=[52,252,352],t=[u,a,b];
    const art=text(220,24,'Tọa độ tăng khi đi sâu (mm)',ink,19)+
      arrow(24,86,421,86,dim)+x.map((X,j)=>line(X,66,X,82,dim,1.5,'4 5')+line(X,118,X,j===1?135:184,dim,1.5,'4 5')+
        dot(X,86,5,[rust,green,blue][j])+text(X,60,num(t[j]),[rust,green,blue][j],21)+
        text(X,111,['u','a','b'][j],[rust,green,blue][j],19)).join('')+
      span(x[0],x[1],131,green)+text(152,155,'h′ = '+num(p)+' mm',green,20)+
      span(x[0],x[2],179,blue)+text(202,203,'h = '+num(h)+' mm',blue,20);
    return svg(215,art,'Mặt trên u, ảnh đáy a, đáy thật b. Khoảng biểu kiến '+num(p)+' mm và khoảng thật '+num(h)+' mm.')+
      '<p><strong>n = '+num(h)+' / '+num(p)+' ≈ '+num(n,5)+'.</strong> '+why+'</p>';
  }
  function depth(){
    const control='<label>Thử đổi số đọc <select data-moc-ly style="display:block;width:100%;max-width:28em;min-height:2.65em;margin-top:.35em;font-size:1rem">'+
      readings.map(([t],i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select></label>';
    return part('9.2','Dời cả thước khác gì đọc lệch một mốc?',
      'Ở đề luyện, u là mặt trên, a là ảnh đáy và b là đáy thật. Mỗi mốc có biên riêng ±0,01 mm ngoài lệch gốc chung. Với tia gần pháp tuyến từ bản ra không khí, n ≈ (b − u)/(a − u).',
      control+'<div class="ly-khoang" aria-live="polite" aria-atomic="true">'+depthChoice(0)+'</div>',
      'Muốn xét ảnh hưởng của u, viết n = 1 + (b − a)/(a − u). Trên bàn đo, h lấy từ panme nên chỉ h′ dùng mốc u.',
      'Đề luyện bài 8, bảng ba tọa độ. Hình biểu diễn thứ tự các mốc.');
  }
  function car(){
    const art=text(220,26,'Cùng Δt = 0,500 s giữa hai mốc',ink,20)+
      [0,1,2].map(i=>{
        const v2=.6+.2*i,y=69+i*49,s=(.4+v2)/2*.5,x=146+510*s;
        return text(12,y+6,String.fromCharCode(65+i),ink,20,'start')+
          text(42,y+6,num(v2,1)+' m/s',blue,19,'start')+
          line(146,y,x,y,green,4)+dot(146,y,5,green)+dot(x,y,5,green)+
          text(428,y+6,num(s,3)+' m',green,19,'end');
      }).join('')+text(74,201,'Tốc độ cuối',blue,18)+text(293,201,'Quãng đường giữa hai mốc',green,18);
    return part('12.2','Cùng thời gian có đi cùng quãng đường?',
      'Ba lượt độc lập đều bắt đầu khoảng xét ở 0,4 m/s. Với gia tốc không đổi và xe không đảo chiều, quãng đường giữa hai mốc thời gian bằng (v₁ + v₂)Δt/2.',
      svg(215,art,'Trong cùng nửa giây, ba lượt có tốc độ cuối 0,6, 0,8 và 1,0 mét mỗi giây đi được 0,250, 0,300 và 0,350 mét.'),
      'Ba quãng đường khác nhau dù Δt như nhau. Δt là độ chênh hai thời điểm giữa xung, còn τ là thời lượng chắn để tính v = ℓ/τ.',
      'Tốc độ làm tròn từ đề luyện bài 11. Chủ đề theo đề cương PH1007 năm 2022, trang 6.');
  }
  function orbit(){
    const art=text(110,28,'Bàn đo',green,20)+text(330,28,'Đề luyện',blue,20)+
      dot(110,117,74,dim,'none',2)+dot(110,80,37,green,'none',3)+
      dot(110,117,4,ink)+dot(110,80,3,green)+dot(110,43,4,green)+
      span(110,184,117,dim)+text(147,142,'R',dim,18)+
      line(110,117,110,43,green,2)+text(94,106,'r',green,19)+text(94,70,'r',green,19)+
      dot(330,117,62,blue,'none',3)+line(268,117,392,117,blue,2)+dot(330,117,4,ink)+
      text(330,105,'D',blue,19)+line(330,117,330,179,blue,2)+text(345,154,'r',blue,20)+
      text(110,217,'R = 12 mm',green,20)+text(110,244,'r = 6 mm',green,20)+
      text(330,217,'D = 20 mm',blue,20)+text(330,244,'r = 10 mm',blue,20);
    return part('14.2','Bán kính nào đi vào công thức?',
      'Ở ngưỡng của mô hình, quỹ đạo tròn tương đương đi qua tâm vòng ngoài và vừa chạm vành. Đường kính quỹ đạo bằng bán kính R của vòng ngoài.',
      svg(258,art,'Ở hình trái, hai bán kính quỹ đạo nối tiếp nhau bằng R. Ở hình phải, đề đã cho thẳng đường kính quỹ đạo D.'),
      'Đề luyện cho thẳng đường kính quỹ đạo D. Chỉ chia đôi một lần để có r. Vì |e|/m tỉ lệ với 1/r² khi U và B cố định, lấy nhầm đường kính thay r làm kết quả nhỏ đi bốn lần.',
      'Số tự luyện bài 13. Phương án A theo đề cương PH1007 năm 2022, trang 7.');
  }
  function radiation(){
    const art=text(220,25,'Ở 500 K, cùng một công suất phát',ink,20)+
      text(104,65,'Ròng',green,19)+text(336,65,'Nhận từ nền',blue,19)+
      box(8,76,192,47,wash)+box(240,76,192,47,fog)+
      text(104,106,'24,677 W',green,22)+text(336,106,'3,674 W',blue,22)+text(220,106,'+',ink,24)+
      arrow(104,130,166,150,green)+arrow(336,130,274,150,blue)+
      text(220,176,'Cộng số đã ghi → 28,351 W',ink,21)+
      text(220,207,'Đọc trực tiếp → 28,352 W',rust,21);
    return part('15.1','Chênh ở chữ số cuối có phải do mất nhiệt?',
      'Trên bàn đo, vật xám có diện tích A = 0,010 m² nhận bức xạ từ nền 300 K. Dùng ε = 0,80 và σ = 5,670374419 × 10⁻⁸ W/(m²·K⁴) như mô phỏng. Muốn tìm phần phát, cộng phần vật nhận từ nền vào số ròng.',
      svg(220,art,'Tổng hai số đã làm tròn bằng 28,351 W, trong khi công suất phát toàn phần đọc trực tiếp là 28,352 W.'),
      'Máy tính giữ 28,351872… W rồi làm tròn một lần. Sổ cộng hai số đã làm tròn riêng, vì vậy có thể lệch 0,001 W. Muốn tìm phần mất theo đường khác, hãy so công suất cấp với công suất ròng khi vật đã ổn định.',
      'Bàn đo bài 14 dùng A = 0,010 m². Phương án B theo đề cương PH1007 năm 2022, trang 7.');
  }
  const examples={'2.3':tube,'4.2':pulley,'6.2':bead,'8.3':impedances,'9.2':depth,'12.2':car,'14.2':orbit,'15.1':radiation};
  function render(t){
    return typeof t?.id==='string'&&Object.hasOwn(examples,t.id)?examples[t.id]():'';
  }
  function bind(root){
    for(const s of root.querySelectorAll('.nb-ly select[data-moc-ly]')){
      const box=s.closest('.nb-ly').querySelector('.ly-khoang');
      if(!box)continue;
      s.onchange=()=>{box.innerHTML=depthChoice(Number(s.value))};
      if(s.value!=='0')s.onchange();
    }
  }
  return {render,bind};
})();
function themVatLy(t){return viDuDocPH262.render(t)}
function noiVatLy(root){viDuDocPH262.bind(root)}


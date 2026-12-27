/* Thí nghiệm số. Dùng đúng các dòng mà lớp tính của bài gốc đã chấp nhận.
   Bài vận dụng độc lập với năm yêu cầu hoàn thành. */
'use strict';
VL.practice=(()=>{
  const {by,f,esc,numeric,task,options,ok}=VL;
  function build(lab,rows){
    const tasks=lab.calc(rows).tasks;
    const t=i=>tasks[i].value,row=k=>by(rows,k);
    switch(lab.id){
      case 1:{
        const D=t(1),d=row('d').x-row('b').x,p=(d/D)**2,rho=t(4);
        return {
          title:'Nếu sổ thiếu đường kính trong',
          story:'Một bạn dùng đúng khối lượng ống và các kích thước đã chỉnh, nhưng tính thể tích như một trụ đặc. Khối lượng riêng đó thấp hơn bao nhiêu phần trăm so với kết quả có trừ lỗ? Lấy kết quả có trừ lỗ làm mẫu số.',
          calc:task('Mức đánh giá thấp',100*p,'%',2,'Viết tỉ số hai khối lượng riêng. Khối lượng và chiều cao có triệt tiêu không?'),
          steps:[
            `Sau khi trừ lệch gốc, D = ${f(D,2)} mm và d = ${f(d,2)} mm. Cả hai thể tích cùng hệ số πh/4.`,
            'ρ tính đặc / ρ ống = V ống / V đặc = (D² − d²)/D². Vậy phần giảm bằng d²/D², không phải tỉ số d/D.',
            `Thử thay số. Từ ${f(rho,4)} g/cm³, kết quả khi bỏ quên lỗ còn ${f(rho*(1-p),4)} g/cm³.`
          ],
          check:options('Nếu chỉ mất số đo chiều cao, ta còn xác định được gì từ hai đường kính đã chỉnh?',
            ['Cả hai giá trị khối lượng riêng','Tỉ lệ sai do quên lỗ','Thể tích vật liệu của ống'],1,
            'Chiều cao cùng xuất hiện ở tử và mẫu của tỉ số. Vẫn cần chiều cao để tính thể tích tuyệt đối hoặc khối lượng riêng.')
        };
      }
      case 2:{
        const g=t(3),T=t(2),wrong=g*(19/20)**2;
        return {
          title:'Sai một nhịp khi chia thời gian',
          story:'Đồng hồ ghi đúng thời gian của 20 chu kỳ ở cả hai trục gần vị trí khớp. Khi xử lý, bạn lại chia mỗi thời gian cho 19. Giữ nguyên chiều dài tương đương và cách lấy trung bình. Kết quả g sai sẽ là bao nhiêu?',
          calc:task('Giá trị g khi chia nhầm',wrong,'m/s²',3,'Xét tỉ số hai chu kỳ trước, sau đó dùng g tỉ lệ nghịch với T².'),
          steps:[
            `Chu kỳ đúng từ sổ là ${f(T,5)} s. Khi chia cho 19, chu kỳ tính được bằng T × 20/19 ≈ ${f(T*20/19,5)} s.`,
            `Cùng khoảng cách giữa hai trục nên g mới = g × (19/20)². Thay g = ${f(g,6)} m/s². Kết quả giảm 9,75%.`,
            'Quy tắc đếm phụ thuộc sự kiện mốc. Nếu ghi các lần trở về cùng biên và kể cả vị trí ban đầu, 21 mốc mới bao quanh 20 chu kỳ.'
          ],
          check:options('Nếu cả hai trục đều bị chia nhầm như nhau, vì sao hai đường chu kỳ vẫn có thể giao đúng vị trí?',
            ['Sai số thời gian luôn bằng nhau ở mọi x','Giao điểm chỉ do biên độ quyết định','Cả hai chu kỳ cùng nhân với một hệ số'],2,
            'Nhân hai hàm T với cùng hệ số khác 0 giữ nghiệm T₁ = T₂. Điều này giữ giao điểm, còn giá trị chu kỳ tại đó đã thay đổi.')
        };
      }
      case 3:{
        const r=row('A500'),z=row('A600'),q=r.up/r.h,h=500/q;
        return {
          title:'Chọn độ cao ban đầu theo đích hồi lên',
          story:'Trong mô hình quả A, ta muốn quả đi xuống rồi hồi lên đúng 500 mm tính từ điểm thấp nhất. Dùng lượt A thả từ 500 mm để ước lượng độ cao thả mới. Giả sử lực cản quy đổi không đổi cả hai chiều và không có mất mát đột ngột ở đáy.',
          calc:task('Độ cao ban đầu',h,'mm',1,'Rút h₂/h₁ từ phương trình công của lực cản cho toàn hành trình.'),
          steps:[
            'Động năng ở đầu và cuối đều bằng 0. Do mg(h₁ − h₂) = F(h₁ + h₂), tỉ số h₂/h₁ bằng (mg − F)/(mg + F).',
            `Với cùng quả A, tỉ số đo được là ${r.up}/${r.h} = ${f(q,3)}. Suy ra h₁ cần tìm bằng 500 chia cho ${f(q,3)}.`,
            `Đối chiếu độc lập bằng lượt A còn lại. Từ ${z.h} mm dự đoán hồi lên ${f(z.h*q,1)} mm, còn sổ ghi ${z.up} mm. Độ cao hồi lên giảm theo tỉ lệ.`
          ],
          check:options('Nếu đổi sang quả B nhẹ hơn, giữ cùng F dương nhỏ hơn trọng lượng, điều gì có thể dự đoán trước khi làm tròn?',
            ['Tỉ số hồi lên giảm','Tỉ số hồi lên không đổi','Tỉ số hồi lên tăng'],0,
            'Chia cả tử và mẫu cho mg. Khi m giảm, F/(mg) tăng, nên (1 − F/mg)/(1 + F/mg) giảm. Số đọc tới mm có thể chưa phân biệt được hai tỉ số.')
        };
      }
      case 4:{
        const S=t(0),b=t(1),T=t(2),R=T-(1.4-b)/S,z=row('X');
        return {
          title:'Khôi phục nhiệt độ đầu chuẩn',
          story:'Giữ mẫu kín ở đúng nhiệt độ đã suy từ sổ. Trong lần tính giả định tiếp theo, số chỉ giảm còn 1,4 mV và ô ghi nhiệt độ đầu chuẩn bị bỏ trống. Nếu độ dốc và phần chặn của đường chuẩn giữ nguyên, nhiệt độ đầu chuẩn mới bằng bao nhiêu?',
          calc:task('Nhiệt độ đầu chuẩn',R,'°C',1,'Tách phần chặn b trước khi chia S. Điện áp chỉ cho chênh lệch giữa hai đầu.'),
          steps:[
            `Từ hai mốc chuẩn, S = ${f(S,3)} mV/°C, b = ${f(b,1)} mV. Dòng mẫu cũ cho T = ${z.R} + (${f(z.v,1)} − b)/S = ${f(T,1)} °C.`,
            `Ở lần sau, T − T₀ = (1,4 − b)/S = ${f(T-R,1)} °C. Lấy nhiệt độ mẫu trừ chênh lệch đó để tìm T₀.`,
            `Kiểm tra chiều biến đổi. Mẫu giữ nguyên mà số chỉ giảm ${f(z.v-1.4,1)} mV, nên đầu chuẩn phải ấm thêm ${f(R-z.R,1)} °C.`
          ],
          check:options('Nếu không còn biết nhiệt độ mẫu và cũng không biết nhiệt độ đầu chuẩn, một số chỉ điện áp còn cho biết gì?',
            ['Nhiệt độ tuyệt đối của mẫu','Hiệu nhiệt độ của hai đầu','Tổng nhiệt độ của hai đầu'],1,
            'Với S và b đã biết, điện áp chỉ xác định T − T₀. Cùng tăng hai nhiệt độ một lượng sẽ giữ nguyên số chỉ trong miền tuyến tính.')
        };
      }
      case 5:{
        const a=row('v00').t,b=row('v01').t,beta=a/b,eta=t(2),newTime=4.750;
        return {
          title:'Ước lượng độ nhớt khi chỉ còn cột hẹp',
          story:'Một chất lỏng giả định khác có cùng khối lượng riêng. Bi nhỏ đi hết 60 mm trong 4,750 s ở cột hẹp. Giả sử cả hai chất đều ở miền Stokes, bi đã đạt vận tốc giới hạn và hệ số thành β = v ống/v rộng chỉ phụ thuộc tỉ lệ hai đường kính. Dùng sổ để suy độ nhớt mới.',
          calc:task('Độ nhớt đã xét ảnh hưởng thành ống',eta*newTime/b,'Pa·s',3,'Từ hai lần đo bi nhỏ, tìm β. Đổi thời gian trong ống về thời gian tương đương ở miền rộng.'),
          steps:[
            `Quãng đường như nhau nên β = t rộng/t ống = ${f(a,3)}/${f(b,3)} ≈ ${f(beta,5)}. Do thành ống làm bi chậm lại, β nhỏ hơn 1.`,
            `Với chất lỏng mới, t rộng tương đương = β × 4,750 ≈ ${f(beta*newTime,5)} s. Trong công thức Stokes, η tỉ lệ với t rộng nếu độ chênh khối lượng riêng và bi giữ nguyên.`,
            `Tính η mới = ${f(eta,6)} × (β × 4,750)/${f(a,3)} Pa·s. Có thể rút gọn thành η cũ × 4,750/${f(b,3)}. Giữ chữ số trung gian.`
          ],
          check:options('Thay bằng viên bi lớn trong chính cột đó, dữ kiện nào cần xét lại ngay cả khi Re vẫn nhỏ?',
            ['Chiều dài cố định của đoạn A → B','Gia tốc trọng trường tại chỗ','Hệ số thành ống dùng cho bi nhỏ'],2,
            'Đường kính bi thay đổi làm đổi tỉ số d/D. Không thể lấy luôn hệ số thành đã ước lượng cho bi nhỏ để sửa số đo của bi lớn.')
        };
      }
      case 6:{
        const T=i=>{const q=row('P'+i);return q.t/(q.marks-1)};
        const a=T(0),b=T(1),bad=(b+.2)/(a+.2);
        return {
          title:'Khi thời gian phóng không còn bỏ qua được',
          story:'Dùng hai cấu hình cùng C chuẩn trong sổ. Giả sử mỗi chu kỳ của cả hai cấu hình đều dài thêm 0,20 s do thời gian phóng. Nếu vẫn dùng tỉ số hai chu kỳ mới để nhân với R chuẩn 1,000 MΩ, ta sẽ báo nhầm Rₓ bằng bao nhiêu?',
          calc:task('Rₓ báo nhầm',bad,'MΩ',3,'Đổi tổng thời gian từng hàng thành thời gian một khoảng. Chỉ sau đó mới cộng 0,20 s vào mỗi chu kỳ.'),
          steps:[
            `Hàng chuẩn cho T₀ = ${f(row('P0').t,2)}/${row('P0').marks-1} s. Hàng Rₓ và C chuẩn cho Tₓ = ${f(row('P1').t,2)}/${row('P1').marks-1} s. Mỗi mẫu số ít hơn số mốc sáng một đơn vị.`,
            `Khi có trễ cộng, giá trị báo là 1,000 × (${f(b,6)} + 0,20)/(${f(a,6)} + 0,20) MΩ. Nó gần 1 MΩ hơn kết quả cũ ${f(t(2),4)} MΩ.`,
            'Nếu thời gian phóng chung đã biết, trừ nó khỏi từng chu kỳ quan sát trước khi lấy tỉ số. Điều này vẫn đòi hỏi cùng K và cùng C.'
          ],
          check:options('Giả sử chỉ còn hai chu kỳ đã có trễ, K chưa biết và trễ chung cũng chưa biết. Phép nào khử được trễ cộng?',
            ['Lấy hiệu hai chu kỳ','Lấy tỉ số hai chu kỳ','Lấy trung bình hai chu kỳ'],0,
            'Hiệu bằng KC(Rₓ − R₀). Trễ cộng bị khử nhưng hệ số KC vẫn còn. Riêng hiệu này chưa cho Rₓ nếu thiếu KC.')
        };
      }
case 7:{
        const x=row('12'),r=t(0),Z=t(1),XL=Math.sqrt(Z*Z-r*r);
        const Z2=Math.hypot(r,2*XL),P=1000*x.U*x.U*r/(Z2**2);
        return {
          title:'Tăng tần số mà giữ nguyên điện áp',
          story:'Lấy các số đo ở cuộn dây, giữ nguyên điện áp hiệu dụng và đổi tần số mô phỏng từ 50 lên 100 Hz. Giả sử r và L không đổi, chỉ phần điện trở tiêu thụ công suất trung bình. Tính công suất trung bình ở 100 Hz.',
          calc:task('Công suất trung bình mới',P,'mW',2,'Cảm kháng tăng gấp đôi. Tính tổng trở mới, rồi lấy I²r với I theo ampe.'),
          steps:[
            `Từ lượt một chiều, r = ${f(r,1)} Ω. Lượt xoay chiều cho Z = ${f(Z,1)} Ω nên Xᴸ = √(Z² − r²) = ${f(XL,1)} Ω.`,
            `Khi tần số gấp đôi, Xᴸ thành ${f(2*XL,1)} Ω. Tổng trở mới = √(r² + 4Xᴸ²) ≈ ${f(Z2,5)} Ω, dòng mới xấp xỉ ${f(1000*x.U/Z2,4)} mA.`,
            `P mới = 1.000 × ${f(x.U,2)}² × ${f(r,1)} / (r² + 4Xᴸ²) mW. Kiểm tra lại bằng công suất cũ ${x.P} mW nhân với tỉ số bình phương hai dòng.`
          ],
          check:options('Dòng điện mới so với dòng điện cũ như thế nào khi r và Xᴸ ban đầu đều dương?',
            ['Bằng đúng một nửa','Lớn hơn một nửa nhưng nhỏ hơn dòng cũ','Nhỏ hơn một nửa'],1,
            'Bình phương tổng trở mới là r² + 4Xᴸ², nằm giữa Z² và 4Z². Vì điện áp giữ nguyên, tỉ số dòng nằm giữa 1/2 và 1.')
        };
      }
      case 8:{
        const h=row('h').z,a=row('z0').z,b=row('z1').z,newH=b-a+.05;
        return {
          title:'Phát hiện một lần trôi gốc khi lấy nét',
          story:'Trong một bản sao của sổ, cả hai tọa độ mặt trên và ảnh đáy cùng bị cộng 0,250 mm. Riêng lần ghi ảnh đáy còn bị cộng thêm 0,050 mm. Chiều dày h từ panme giữ nguyên. Nếu dùng bản sao mà không hiệu chỉnh thì chiết suất tính ra là bao nhiêu?',
          calc:task('Chiết suất biểu kiến mới',h/newH,'',4,'Lấy tọa độ ảnh trừ tọa độ mặt. Theo dõi hai số cộng có cùng đi vào cả hai mốc hay không.'),
          steps:[
            `Hai tọa độ trên bản sao là ${f(a+.25,3)} mm và ${f(b+.30,3)} mm. Khi lấy hiệu, phần cộng chung 0,250 mm triệt tiêu.`,
            `Độ sâu biểu kiến tăng từ ${f(b-a,3)} lên ${f(newH,3)} mm. Tính n mới = ${f(h,2)}/${f(newH,3)} trong giới hạn gần trục.`,
            `So với ${f(t(3),4)} ban đầu, n phải giảm vì h giữ nguyên còn mẫu số tăng. Nhớ dùng số panme độc lập cho h.`
          ],
          check:options('Kiểm tra h bằng hai tọa độ mặt trên và đáy thật cho kết quả khớp panme. Có kết luận gì về riêng lần lấy nét ảnh đáy?',
            ['Ảnh đáy chắc chắn đúng','Sai lệch của ảnh đáy bằng sai lệch đáy thật','Vẫn có thể sai riêng ở ảnh đáy'],2,
            'Phép kiểm chiều dày thật không dùng tọa độ ảnh đáy. Do đó nó có thể đúng ngay cả khi lần lấy nét ảnh bị lệch.')
        };
      }
      case 9:{
        const focal=t(3),L=420,d=Math.sqrt(L*(L-4*focal));
        return {
          title:'Dự đoán hai vị trí nét trước khi dịch kính',
          story:'Dùng tiêu cự hội tụ trung bình từ cả ba cặp Bessel. Trong bài toán giả định mới, khoảng cách từ vật đến màn là 420 mm. Với mô hình thấu kính mỏng, hai vị trí kính cho ảnh nét sẽ cách nhau bao nhiêu?',
          calc:task('Khoảng dịch giữa hai vị trí',d,'mm',1,'Giải ngược 4Lf = L² − ℓ². Giữ tiêu cự trung bình chưa làm tròn.'),
          steps:[
            `Sổ cho f trung bình ≈ ${f(focal,6)} mm. Điều kiện có hai vị trí riêng biệt là L lớn hơn 4f ≈ ${f(4*focal,4)} mm.`,
            `Ta có ℓ² = L(L − 4f). Tại 420 mm, ℓ² ≈ ${f(d*d,4)} mm². Lấy căn dương vì ℓ là khoảng cách.`,
            `Hai vị trí kính tính từ vật là (L − ℓ)/2 ≈ ${f((L-d)/2,2)} mm và (L + ℓ)/2 ≈ ${f((L+d)/2,2)} mm. Tổng của chúng phải bằng L.`
          ],
          check:options('Nếu tiếp tục giảm khoảng cách vật và màn xuống 390 mm trong cùng mô hình, điều gì xảy ra?',
            ['Không có vị trí kính nào tạo ảnh thật rõ trên màn này','Có đúng một vị trí kính ở giữa băng','Hai vị trí kính hoán đổi cho nhau'],0,
            'Khi L nhỏ hơn 4f, ℓ² âm. Hai nghiệm trùng ở giữa băng chỉ xảy ra tại L = 4f. Giảm khoảng cách dưới giới hạn ấy làm mất cả hai nghiệm thực.')
        };
      }
      case 10:{
        const d=t(0),lambda=t(4),s=4*lambda/d;
        const origin=(row('L1').x+row('R1').x)/2,r=320-origin,L=r*Math.sqrt(1-s*s)/s;
        return {
          title:'Đưa vạch bậc bốn vào phần màn quan sát được',
          story:'Dùng bước sóng trung bình của ba bậc, cách tử 300 vạch/mm và gốc sáng suy từ cặp bậc một. Mép phải màn ở +320 mm. Hãy tính khoảng cách L lớn nhất để tâm vạch +4 còn nằm trên màn. Giả sử gốc sáng không dịch khi thay đổi L.',
          calc:task('Khoảng cách L giới hạn',L,'mm',1,'Tính sin θ cho bậc +4. Chuyển sang tan θ trước khi dùng x = L tan θ.'),
          steps:[
            `Trung điểm cặp bậc một là (${row('R1').x} + (${row('L1').x}))/2 = ${origin} mm. Phía phải còn ${r} mm tính từ tâm sáng.`,
            `Đặt s = 4λ/d. Với λ ≈ ${f(lambda,5)} nm và d ≈ ${f(d,5)} nm, s ≈ ${f(s,6)}. Vì s nhỏ hơn 1 nên tồn tại góc truyền hữu hạn.`,
            `Khi tâm vạch vừa chạm mép, L = ${r} × √(1 − s²)/s. Nếu L lớn hơn giới hạn này, góc vẫn tồn tại nhưng vạch đã ra ngoài màn.`
          ],
          check:options('Nếu đổi sang bậc +6 với cùng d và λ ước lượng, vì sao không thấy tâm vạch?',
            ['Chỉ vì gốc sáng lệch khỏi tâm thước','Vì điều kiện góc đòi sin θ lớn hơn 1','Chỉ vì khoảng cách L chưa đủ ngắn'],1,
            `Điều kiện của bậc +6 cần sin θ = 6λ/d ≈ ${f(6*lambda/d,3)}. Giá trị vượt quá 1 nên thu ngắn khoảng cách màn cũng không tạo được bậc này.`)
        };
      }
      case 11:{
        const a=t(2),F0=t(5),M=row('g1-24').M,F=M*a+F0;
        return {
          title:'Tăng khối lượng nhưng giữ nguyên gia tốc',
          story:'Lấy gia tốc đo ở xe nhẹ dưới lực kéo 0,24 N làm mục tiêu. Dùng lực cản ước lượng từ hai lượt biên 0,14 và 0,34 N. Nếu chuyển sang xe nặng, cần lực kéo giả định bao nhiêu để đạt đúng gia tốc trên? Xem lực cản là hằng số.',
          calc:task('Lực kéo xe nặng',F,'N',4,'Lấy khối lượng xe nặng nhân với gia tốc mục tiêu. Xét xem còn lực nào phải bù.'),
          steps:[
            `Cặp xung chắn sáng cho gia tốc mục tiêu a ≈ ${f(a,7)} m/s². Dùng giá trị suy từ số đọc, chưa làm tròn thành 0,4 m/s².`,
            `Với M = ${f(M,2)} kg, hợp lực cần có bằng Ma ≈ ${f(M*a,7)} N. Lực cản ngược chiều có độ lớn ước lượng ${f(F0,7)} N.`,
            'Phương trình F kéo − F cản = Ma cho thấy cần cộng lại phần cản. Kiểm tra ngược bằng cách lấy lực kéo mới trừ phần cản và chia cho M.'
          ],
          check:options('Nếu lực cản thật tăng khi chuyển sang xe nặng, kết quả lực vừa tính có xu hướng nào?',
            ['Cao hơn lực cần có','Vẫn đúng vì a giữ nguyên','Thấp hơn lực cần có'],2,
            'Để giữ Ma, mỗi phần tăng của lực cản phải được bù đúng bằng lượng tăng của lực kéo. Dữ liệu xe nhẹ chưa xác nhận được giả thiết lực cản chung.')
        };
      }
      case 12:{
        const a=row('r0f500'),b=row('r1f500'),w=t(1)*b.R/a.R;
        const low=(Math.hypot(w,2*a.freq)-w)/2;
        return {
          title:'Dự đoán sườn trái khi băng thông thay đổi',
          story:'Giữ nguyên điện áp, L và C của mạch RLC nối tiếp. Tăng điện trở tổng từ 20 Ω lên 40 Ω. Dùng băng thông đo với 20 Ω và quan hệ f₁f₂ = f₀² để tìm tần số nửa công suất phía thấp của cấu hình mới.',
          calc:task('Tần số nửa công suất phía thấp',low,'Hz',1,'Băng thông tỉ lệ với R. Thay f₂ = f₁ + Δf mới vào hệ thức tích.'),
          steps:[
            `Ở 20 Ω, Δf = ${f(t(1),0)} Hz. Vì Δf = R/(2πL), băng thông mới là ${f(w,0)} Hz. Tần số đỉnh vẫn bằng ${a.freq} Hz.`,
            `Hai mốc thỏa f₁(f₁ + ${f(w,0)}) = ${a.freq}². Nghiệm dương f₁ = [√(Δf² + 4f₀²) − Δf]/2. Nghiệm còn lại âm nên loại.`,
            `Đối chiếu bằng f₂ ≈ ${f(low+w,3)} Hz. Hai mốc nằm ở mức I = ${f(b.i,2)}/√2 ≈ ${f(b.i/Math.SQRT2,2)} mA của đường 40 Ω.`
          ],
          check:options('Vì sao không được lấy f₀ trừ nửa băng thông để tìm chính xác f₁?',
            ['f₀ là trung bình nhân của hai tần số','f₀ là trung bình cộng của hai tần số','f₀ giảm một nửa khi R tăng gấp đôi'],0,
            'Tại nửa công suất, ωL − 1/(ωC) bằng ±R. Hai nghiệm dương ở hai phía có tích 1/(LC) theo ω, nên f₀ = √(f₁f₂). Trung bình cộng lớn hơn f₀ khi hai mốc khác nhau.')
        };
      }
      case 13:{
        const I=t(0),ratio=1.21;
        return {
          title:'Suy ngưỡng mới bằng tỉ số',
          story:'Trên đồ thị mô phỏng, lấy dòng cuộn tới hạn đã nội suy tại 30 V làm mốc. Nếu tham số U tăng 21% trong mô hình toán, còn k, R và |e|/m giữ nguyên, dòng cuộn tới hạn dự đoán bằng bao nhiêu? Đây là phép tính trên số liệu ảo.',
          calc:task('Dòng cuộn tại ngưỡng mới',I*Math.sqrt(ratio),'A',4,'Thay B* = kI* vào công thức điện tích riêng. Tìm tỉ số hai bình phương dòng.'),
          steps:[
            `Hai điểm kẹp mức J = 5 mA ở 30 V cho I* ≈ ${f(I,7)} A. Mốc J dùng để nội suy, còn I* mới là đại lượng đi vào B*.`,
            'Với cùng |e|/m và bán kính tương đương, U/(kI*)² không đổi. Giữ k cố định cho (I* mới/I* cũ)² = 1,21.',
            'Lấy căn dương vì đang xét độ lớn. Dòng tới hạn tăng 10%. Kiểm tra ngược bằng bình phương tỉ số hai dòng.'
          ],
          check:options('Vẫn tăng U thêm 21% nhưng hệ số k cũng tăng 10%. Dòng cuộn tới hạn thay đổi thế nào?',
            ['Tăng 10%','Giữ nguyên','Giảm 10%'],1,
            'B* cần tăng 10%. Hệ số k cũng tăng đúng 10% nên I* = B*/k giữ nguyên. Không thể dùng riêng tỉ số căn bậc hai của U nếu k thay đổi.')
        };
      }
      case 14:{
        const P=row('P0-500').P,N=row('P1-300').P;
        const fourth=300**4+(500**4-300**4)*12/P;
        return {
          title:'Dùng công suất ròng làm nhiệt kế mô phỏng',
          story:'Một trạng thái mới có công suất bức xạ ròng 12,000 W. Nền vẫn ở 300 K, diện tích và hệ số phát xạ không đổi. Dùng số đọc ròng ở 500 K làm chuẩn để ước lượng nhiệt độ của vật. Không dùng công suất cấp.',
          calc:task('Nhiệt độ của vật',Math.sqrt(Math.sqrt(fourth)),'K',2,'Lấy tỉ số hai công suất ròng. Chỉ sau khi cộng lại 300⁴ mới lấy căn bậc bốn.'),
          steps:[
            `Từ sổ, P ròng ở 500 K là ${f(P,3)} W. Khi chia hai phương trình, εσA bị khử nên 12/${f(P,3)} = (T⁴ − 300⁴)/(500⁴ − 300⁴).`,
            `Suy ra T⁴ ≈ ${f(fourth/1e10,7)} × 10¹⁰ K⁴. Lấy căn bậc bốn dương. Đối chiếu với hai hàng 400 và 450 K có công suất nằm hai phía của 12 W.`,
            `Dùng nhất quán số trong sổ. Từ ${f(P,3)} + ${f(N,3)} tính được ${f(P+N,3)} W phát toàn phần ở 500 K. Thanh phát đọc trực tiếp 28,352 W vì từng số được làm tròn riêng.`
          ],
          check:options('Nếu vật và nền cùng ở 300 K, phép đo nào trong mô hình vẫn có số chỉ dương?',
            ['Trao đổi ròng','Công suất cấp bù tổn thất','Công suất vật phát ra'],2,
            'Hai chiều bức xạ cân bằng nên phần ròng bằng 0. Tổn thất ngoài bức xạ trong bài cũng tỉ lệ với chênh nhiệt độ. Vật vẫn phát và đồng thời hấp thụ đúng lượng đó.')
        };
      }
    }
  }
function exercise(lab,rows){
    const out=build(lab,rows);
    const positions=[,1,2,0,2,0,1,0,2,1,2,1,1,0,2];
    const next=positions[lab.id],{answers,correct}=out.check;
    [answers[next],answers[correct]]=[answers[correct],answers[next]];
    out.check.correct=next;
    return out;
  }
  function mount(node,lab,s,done,save,say){
    node.hidden=!done;
    if(!done){node.innerHTML='';return}
    const ex=exercise(lab,s.rows),q=ex.calc,check=ex.check;
    const a=s.exercise={
      draft:String(s.exercise?.draft??'').slice(0,32),
      checked:!!s.exercise?.checked,
      choice:[0,1,2].includes(s.exercise?.choice)?s.exercise.choice:null,
      open:!!s.exercise?.open
    };
    const result=f(q.value,q.d)+(q.unit?' '+q.unit:'');
    node.innerHTML=`<details id="caseCard" ${a.open?'open':''}>
      <summary>Vận dụng · ${esc(ex.title)} <span id="caseMeter"></span></summary>
      <p class="minor">Luyện thêm từ sổ hiện tại. Bài này không tính vào năm bước chính.</p>
      <p>${esc(ex.story)}</p>
      <form id="caseForm">
        <label class="qTitle" for="caseInput">${esc(q.label)}</label>
        <div class="readInput">
          <input type="text" id="caseInput" inputmode="decimal" autocomplete="off" maxlength="32" aria-describedby="caseRule" value="${esc(a.draft)}">
          <span>${esc(q.unit)}</span>
          <button class="primary" type="submit">Kiểm tra</button>
        </div>
        <p class="minor" id="caseRule">Nhập ít nhất ${q.d} chữ số sau dấu phẩy khi cần làm tròn. Giữ đủ chữ số ở bước trung gian.</p>
        <div id="caseReply"></div>
      </form>
      <details id="caseSteps">
        <summary>Lời giải từng bước</summary>
        <ol>${ex.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>
        <p><strong>${esc(q.label)} ≈ ${esc(result)}</strong></p>
      </details>
      <div class="quiz">
        <p><strong>Đổi giả thiết.</strong> ${esc(check.ask)}</p>
        ${check.answers.map((answer,i)=>`<button type="button" data-case="${i}">${String.fromCharCode(65+i)}. ${esc(answer)}</button>`).join('')}
        <div id="caseWhy"></div>
      </div>
    </details>`;
    const get=id=>node.querySelector('#'+id),input=get('caseInput');
    const buttons=Array.from(node.querySelectorAll('[data-case]'));
    function paint(){
      const good=a.checked&&ok(q,a.draft),pick=a.choice===check.correct;
      get('caseMeter').textContent=good&&pick?'✓ Đã khớp':good||pick?'1/2':'';
      input.setAttribute('aria-invalid',String(a.checked&&!good));
      const x=numeric(a.draft);
      const diff=!Number.isFinite(x)?'Nhập một số theo đơn vị của ô trả lời.':x>q.value?'Giá trị đang cao hơn kết quả.':'Giá trị đang thấp hơn kết quả.';
      get('caseReply').innerHTML=a.checked?`<div class="feedback ${good?'':'no'}">${good?'Khớp với sổ. '+esc(result)+'.':diff+' '+esc(q.hint)}</div>`:'';
      buttons.forEach((btn,i)=>{
        btn.setAttribute('aria-pressed',String(i===a.choice));
        btn.className=pick&&i===a.choice?'yes':'';
      });
      get('caseWhy').innerHTML=a.choice==null?'':`<div class="quizResponse ${pick?'':'no'}"><strong>${pick?'Đúng.':'Xem lại.'}</strong> ${esc(check.why)}</div>`;
    }
    input.oninput=()=>{a.draft=input.value;a.checked=false;paint();save()};
    get('caseForm').onsubmit=e=>{
      e.preventDefault();
      a.draft=input.value;a.checked=true;paint();save();
      say(get('caseReply').textContent);
      if(ok(q,a.draft))get('caseSteps').open=true;
      else input.focus({preventScroll:true});
    };
    buttons.forEach((button,i)=>button.onclick=()=>{
      a.choice=i;paint();save();say(get('caseWhy').textContent);
    });
    get('caseCard').ontoggle=e=>{
      if(!node.contains(e.target))return;
      if(a.open!==e.target.open){a.open=e.target.open;save()}
    };
    paint();
  }
  return {build:exercise,mount};
})();

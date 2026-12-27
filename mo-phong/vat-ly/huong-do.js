/* Gợi lượt đo từ mục tiêu chưa xong. Mỗi lượt vẫn dùng test, draw và điều kiện ghi gốc. */
'use strict';
VL.coach=(()=>{
  const {by,clamp,defaults,restrict,f}=VL;
  const finite=(x,k=0)=>Number.isFinite(x)?x:k;
  function bracket(rows){
    const gap=x=>by(rows,'A'+x).t-by(rows,'B'+x).t;
    const x=820+40*gap(820)/(gap(820)-gap(860));
    // Đề nghị phép đo kiểm ở vạch mm gần nhất. Không dùng x nội suy làm một số đã đo.
    const near=Math.round(x),a=by(rows,'A'+near),b=by(rows,'B'+near);
    return {x:near,axis:a&&!b?1:0,N:1,wide:0};
  }
  function configuration(lab,i,rows,c){
    let a={},search=false;
    switch(lab.id){
      case 1:a=[{},...Array.from({length:3},(_,pos)=>({item:1,pos})),{item:2,jaw:1},{item:3},{tool:1},{tool:1,load:1}][i];break;
      case 2:a=i<4?{x:i<2?820:860,axis:i%2}:bracket(rows);break;
      case 3:a={mass:i===1?1:0,h:i===2?600:500};break;
      case 4:a=i===4?{mode:1,ref:1}:{hot:[20,45,70,65][i],dial:i===3?1:0};break;
      case 5:a=[{},{size:1},{mode:1},{mode:1,size:1},{mode:1,wall:1}][i];break;
      case 6:a={pair:i,marks:c.marks};break;
      case 7:a={load:i===1||i===4?0:1,mode:[0,0,1,2,2][i],place:c.place===1?1:0};search=!!a.mode&&!a.place;break;
      case 8:
        if(i){a={tool:1,target:i-1,z:[12.28,16.22,18.72][i-1]};search=true}
        break;
      case 9:
        a=i<6?{L:Math.floor(i/2),x:i%2?315:160}:{kind:1,d:i-6,v:85};
        search=true;break;
      case 10:a={m:1+Math.floor(i/2),side:i%2,x:[-70,100,-145,185,-270,290][i]};search=true;break;
      case 11:a={m:i===3?1:0,F:[.14,.24,.34,.24][i]};break;
      case 12:
        a={freq:[300,800,480,390,640,500][i],wide:i===5?1:0};
        search=i>=2&&i<=4;break;
      case 13:
        a={voltage:Math.floor(i/2),I:[1.1,1.4,1.4,1.7,1.6,1.9][i]};
        search=true;break;
      case 14:a={T:[300,300,350,400,450,500,500][i],mode:i===0?1:i===6?2:0};break;
    }
    const start={...defaults(lab),...a};
    lab.controls.forEach(t=>start[t.key]=restrict(t,start[t.key]));
    return {start,search};
  }
  function goal(lab,c,rows,m){
    const goals=lab.goals(rows),i=goals.findIndex(g=>!g.done);
    if(i<0)return null;
    const info=goals[i],{start,search}=configuration(lab,i,rows,c);
    const staged=lab.test(start,rows);
    const fits=!m.issue&&(lab.goals([...rows,m.row])[i].done||lab.id===2&&i===4&&m.row.key===staged.row.key);
    const adjusted={...c};
    let tuning=false;
    switch(lab.id){
      case 7:tuning=search&&c.mode===start.mode&&c.load===start.load&&c.u===start.u;break;
      case 8:tuning=search&&c.tool===start.tool&&c.target===start.target&&(!c.wide||c.target!==1);break;
      case 9:tuning=m.row.key===staged.row.key;break;
      case 10:tuning=m.row.key===staged.row.key&&!c.grating&&c.L===400;break;
      case 12:tuning=search&&c.wide===start.wide&&(i===2||i===3&&c.freq<500||i===4&&c.freq>500);break;
      case 13:tuning=c.voltage===start.voltage;break;
    }
    const header=lab.id===2&&i===4?'Đo kiểm với trục '+(start.axis?'B':'A'):info.name;
    let hint=info.hint;
    if(lab.id===2&&i===4){
      const gap=x=>50*(by(rows,'A'+x).t-by(rows,'B'+x).t);
      hint='Hiệu TA − TB tại hai đầu là '+f(gap(820),1)+' và '+f(gap(860),1)+' ms. Nội suy vị trí hiệu bằng 0, rồi kiểm cả A và B. Chấp nhận khi hai tổng thời gian lệch nhiều nhất 0,02 s.';
    }
    return {i,header,hint,start,search,fits:!!fits,tuning:!!tuning,same:lab.controls.every(t=>adjusted[t.key]===start[t.key])};
  }
  // Mốc p dùng thời gian phát chuẩn hóa. Phần hiển thị giữ nguyên đơn vị vật lý của thí nghiệm.
  function checkpoints(lab,c,m){
    let out=[];
    switch(lab.id){
      case 1:out=c.tool?[[.18,'Đặt tải'],[.50,'Số còn dao động'],[1,'Đọc cân']]:[[0,'Chọn mỏ'],[.38,'Tiến tới mẫu'],[1,'Dò du xích']];break;
      case 2:out=[[0,'Biên đầu'],[.5/m.N,'Biên đối diện'],[1/m.N,'Đủ một nhịp'],[1,'Hết loạt']];break;
      case 3:out=[[.2,'Nhả dây'],[m.down/m.total,'Chạm đáy'],[1,'Đỉnh hồi lên']];break;
      case 4:out=[[0,'Hai đầu đo'],[.35,'Tín hiệu đổi'],[1,'Đọc điện áp']];break;
      case 5: {
        const at=z=>.18+.82*((z/m.v+m.tau)-6*m.tau)/(m.full-6*m.tau);
        out=c.mode?[[.03,'Tăng tốc'],[at(.04),'Qua A'],[at(.10),'Qua B'],[1,'Đủ hai đoạn']]:
          [[0,'Đặt bi'],[.48,'Ống quay dịch'],[1,'Đọc panme']];break;
      }
      case 6:out=m.osc?[[0,'Mốc đầu'],[.5/m.N,'Đang nạp'],[1/m.N,'Một chu kỳ'],[1,'Đếm hết']]:
        [[0,'Điện áp đầu'],[.5,'Tiếp tục nạp'],[1,'Xét ngưỡng']];break;
      case 7:out=!c.mode?[[0,'Phần tử'],[1,'Đọc Ω']]:c.mode===2?[[.125,'Đỉnh áp'],[.25,'Qua 0'],[.5,'Một chu kỳ'],[1,'Đọc hiệu dụng']]:[[0,'Nhánh đo'],[1,'Đọc tín hiệu DC']];break;
      case 8:out=c.tool?[[0,'Chọn dấu'],[.54,'Đường tia'],[1,'Đọc tọa độ']]:[[0,'Đặt bản kính'],[1,'Hai thang']];break;
      case 9:out=[[0,'Vật và kính'],[.5,'Tia tới'],[1,'Vệt trên màn']];break;
      case 10:out=[[0,'Chọn bậc'],[.5,'Dò vệt'],[1,'Đọc tọa độ']];break;
      case 11:out=[[m.A.start/m.end,'Vào cổng 1'],[(m.A.start+m.A.stop)/(2*m.end),'Giữa cổng 1'],[(m.B.start+m.B.stop)/(2*m.end),'Giữa cổng 2'],[1,'Cả hai số']];break;
      case 12:out=[[0,'Mốc dòng'],[.78,'Phần cảm, dung'],[1,'Vectơ tổng']];break;
      case 13:out=[[0,'Phát hạt'],[.5,'Đổi hướng'],[1,'So với vành']];break;
      case 14:out=[[0,'Vật và nền'],[.45,'Hai chiều'],[1,'Tách công suất']];break;
    }
    return out.map(([p,title])=>[clamp(finite(p),0,1),title]);
  }
  const notes=[
    '',
    'Thước kẹp có biên 0,02 mm và cân kỹ thuật 0,02 g. Độ lệch điểm không và kích thước ống là số luyện tập.',
    'Khoảng cách hai trục là 700 ± 1 mm. Biên thời gian tổng là 0,01 s. Vị trí hai khối và biên độ do mô hình đặt.',
    'Quả A có khối lượng 239,4 ± 0,1 g và quả B là 238,2 ± 0,1 g. Các biên cho đồng hồ, thước đứng và thước kẹp lấy theo bảng của bài 3. Trục 25,00 mm là giả định.',
    'Thang kim 15 mV, thang số 200 mV và các biên nhiệt kế lấy theo bảng bài 4. Độ dốc, phần chặn và mẫu kín dùng để luyện đọc.',
    'Hai khối lượng bi 1,04 g và 2,08 g, đường kính ống 34,82 mm cùng các biên đo lấy theo bảng bài 5. Thời gian được tính từ mô hình lực cản.',
    'Mức so sánh 90 V, điện trở chuẩn 1,00 MΩ và điện dung chuẩn 1,00 µF lấy theo bảng bài 6. Hai trang của tệp gọi khác nhau về loại đồng hồ đo điện. Bài này dùng các khoảng thời gian và xem mức nguồn là tham số chung.',
    'Bảng bài 7 yêu cầu đo điện trở bóng đèn và cuộn dây trước. Tần số 50 Hz, nhiệt độ phòng 30 °C và các thang đo cũng lấy từ bảng. Hai tải trên màn hình là giả định để phân biệt điện trở và tổng trở.',
    'Biên mỗi tọa độ kính hiển vi là 0,002 mm. Biên panme là 0,01 mm. Các tọa độ và chiết suất của bản kính là số luyện tập.',
    'Khoảng vật và màn dùng 45, 47, 49 cm. Phần điểm liên kết dùng 50, 55, 60 mm. Tiêu cự do mô hình đặt. Toàn bộ băng trên màn hình dùng mm.',
    'Bảng bài 10 cho biên thước 1 mm. Mật độ vạch, khoảng màn, độ dời gốc và bước sóng là giả định của mô hình.',
    'Bài 11 xét các xung từ cổng quang. Thời lượng chắn và thời điểm giữa xung là hai số khác nhau. Các giá trị lực, khối lượng và kích thước cờ chỉ dùng để luyện tính.',
    'Bài 12 xét mạch RLC nối tiếp lý tưởng. Các giá trị R, L, C và tần số trong bảng là dữ liệu giả định.',
    'Buổi 14 có hai phương án theo phân công của lớp. Phương án A ở đây chỉ dùng một đặc tuyến giả định để đọc ngưỡng và nội suy.',
    'Buổi 14 có hai phương án theo phân công của lớp. Phương án B ở đây dùng mô hình bức xạ với các thông số giả định.'
  ];
  const source=lab=>(lab.id<=10?'Bảng tham khảo “Given data for Lab 1 to Lab 10.pptx”, trang 1–2, bài '+lab.id+'. ':'')+notes[lab.id];
  function syllabus(lab){
    const page=lab.id<=5?5:lab.id<=12?6:7;
    return ['ĐH Bách khoa TP.HCM · Đề cương PH1007 năm 2022, trang '+page+' · Phạm vi bài học',
      'https://sim.hcmut.edu.vn/File/De-cuong-mon-hoc-2022/DAI-CUONG/DCMH.PH1007_General%20Physics%20Labs%202022-min.pdf#page='+page];
  }
  // Câu ngắn ngay cạnh hình. Người đọc vẫn có thể tự chọn điều kiện khác để so sánh.
  const prompts=[
    [],
    ['Khép mỏ thước. Số còn lại là độ lệch b cần trừ sau này.',
     'Đọc milimét nguyên rồi tìm vạch trùng. Ghi số thô.',
     'Giữ cùng ống, đổi phương đo và so vạch trùng.',
     'Đo thêm phương C để thấy độ tản của đường kính.',
     'Mỏ trong cho đường kính lỗ. Giữ số thô để trừ b một lần.',
     'Theo chiều dọc ống, đọc h bằng mỏ ngoài.',
     'Đọc khối lượng khay trước để tách riêng khối lượng ống.',
     'Ghi tổng khi cân đứng yên. Ta sẽ trừ khay ở phần tính.'],
    ['Đếm khi thanh trở về cùng biên. Ghi tổng thời gian 20 chu kỳ.',
     'Đổi trục treo, giữ vị trí quả trượt. Nhịp nào chậm hơn?',
     'Đổi vị trí quả trượt, lặp lại phép đo trên trục A.',
     'So dấu của chênh lệch thời gian tại hai vị trí.',
     'Đo cả hai trục gần giao điểm. Hai tổng cần lệch tối đa 0,02 s.'],
    ['Tách thời gian xuống đáy và độ cao hồi lên sau đó.',
     'Giữ độ cao, đổi quả nặng để kiểm tra ảnh hưởng khối lượng.',
     'Trở lại quả A. Tăng độ cao để đối chiếu lực cản.'],
    ['Hai đầu cùng nhiệt độ. Ghi lại số chỉ nền của đồng hồ.',
     'Điểm giữa giúp kiểm tra đường chuẩn có thẳng hay không.',
     'So với mốc đầu để tính độ dốc của đường chuẩn.',
     'Đọc thang kim. Biên của kim tính theo toàn thang.',
     'Chú ý nhiệt độ đầu tham chiếu đã đổi trước khi suy nhiệt độ mẫu.'],
    ['Đọc nửa milimét trên thân rồi cộng phần ở ống quay.',
     'Đo bi thứ hai để kiểm tra kết quả với một cỡ bi khác.',
     'So hai thời gian đi hết hai đoạn bằng nhau.',
     'Cùng chất lỏng, bi lớn đi nhanh hơn có làm độ nhớt đổi không?',
     'Giữ cùng bi nhỏ. So thời gian khi có thành ống ở gần.'],
    ['Đếm khoảng giữa các lần sáng. Hai dấu liên tiếp tạo một khoảng.',
     'Chỉ thay điện trở. So chu kỳ với cặp chuẩn.',
     'Chỉ thay điện dung. Lấy tổng thời gian chia số khoảng.',
     'So chu kỳ đo được với dự đoán từ ba lượt trước.'],
    ['Ghi điện trở cuộn dây để có mốc so với giá trị U/I.',
     'Ghi thêm điện trở bóng đèn rồi mới nhận số DC và AC.',
     'Đọc I và P của cuộn ở 3,00 V một chiều. Đối chiếu U/I với r.',
     'So vị trí hai đỉnh sóng và dòng hiệu dụng với lượt DC.',
     'Đối chiếu P với UI của bóng ở cùng điện áp hiệu dụng.'],
    ['Đo chiều dày h độc lập bằng panme.',
     'Lấy nét dấu trên cùng. Mốc này là gốc để tính độ sâu.',
     'Chọn ảnh đáy rõ nhất khi nhìn gần vuông góc qua kính.',
     'Bỏ kính trong mô hình. So dấu đáy thật với ảnh vừa đo.'],
    ['Tìm ảnh rõ phía gần vật. Ghi tọa độ kính.',
     'Giữ nguyên khoảng vật–màn. Tìm ảnh rõ thứ hai.',
     'Đổi khoảng vật–màn và tìm lại ảnh rõ phía gần vật.',
     'Ghép cặp hai tọa độ của cùng một khoảng vật–màn.',
     'Đo khoảng thứ ba để kiểm tra độ ổn định của tiêu cự.',
     'Tìm ảnh rõ phía gần màn. Lấy hiệu hai vị trí kính.',
     'Chùm tới đang hội tụ. Tìm ảnh thật qua kính phân kỳ.',
     'Dời điểm hội tụ ban đầu, theo dõi vị trí ảnh thật.',
     'Kiểm tra dấu tiêu cự với cặp vị trí cuối cùng.'],
    ['Dò vệt bên trái. Giữ nguyên dấu tọa độ khi ghi.',
     'Dò vệt đối xứng để loại độ dời của gốc.',
     'Tìm vệt bên trái ở bậc tiếp theo.',
     'Ghép với vệt cùng bậc ở bên phải.',
     'Góc đang lớn dần. Quan sát vị trí so với bậc trước.',
     'Đo vệt cuối để kiểm tra khi nào xấp xỉ góc nhỏ bị lệch.'],
    ['Ở mỗi cổng, đọc độ rộng xung τ và thời điểm giữa xung t.',
     'Tăng lực kéo. So thời lượng chắn ở hai cổng.',
     'Giữ nguyên xe. Thêm một điểm để tìm độ dốc a theo lực.',
     'So hai xe ở cùng 0,24 N để tách ảnh hưởng của khối lượng.'],
    ['Đọc dòng bên trái đỉnh và quan sát dấu của góc pha.',
     'Qua bên phải đỉnh. Góc pha đổi dấu thế nào?',
     'Tìm dòng lớn nhất khi hai điện áp phản kháng triệt tiêu.',
     'Tìm phía tần số thấp nơi dòng bằng dòng đỉnh chia √2.',
     'Dò cùng mức dòng ở phía tần số cao để tính băng thông.',
     'Đổi R rồi so chiều cao đỉnh và tần số tại đỉnh.'],
    ['Giữ U, tìm điểm sát phía trên ngưỡng dòng anốt 5 mA.',
     'Chọn điểm kề phía dưới ngưỡng để nội suy.',
     'Đổi U, tìm lại hai phía của ngưỡng. Đừng lẫn I với J.',
     'Ghép với điểm vừa đo ở cùng U.',
     'Kiểm tra ngưỡng ở mức điện áp cuối.',
     'Dùng hai điểm kề nhau quanh ngưỡng để hoàn tất ba cặp.'],
    ['Vật và nền cùng nhiệt độ. Vật còn phát bức xạ không?',
     'Đọc công suất ròng ở cùng nhiệt độ và so với lượt trước.',
     'Khi vật nóng hơn nền, so phần phát và phần hấp thụ.',
     'Giữ nguyên nhiệt độ nền. Ghi tiếp công suất ròng.',
     'Quan sát công suất tăng nhanh thế nào theo nhiệt độ tuyệt đối.',
     'Mốc cao nhất sẽ dùng để tính hệ số phát xạ.',
     'So công suất cấp với phần ròng ở cùng nhiệt độ.']
  ];
  const prompt=(lab,i)=>prompts[lab.id]?.[i]||'So số trên hình với đại lượng cần ghi.';
  return {configuration,goal,checkpoints,source,syllabus,prompt};
})();

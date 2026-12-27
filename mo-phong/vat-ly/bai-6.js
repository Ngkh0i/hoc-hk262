'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const names=['R₀ · C₀','Rₓ · C₀','R₀ · Cₓ','Rₓ · Cₓ'],Uoff=55,Uon=75;
  const period=r=>r.t/(r.marks-1);
  function voltage(m,z){
    if(!m.osc)return m.U-(m.U-Uoff)*Math.exp(-z*m.total/m.RC);
    const t=z*m.T;
    const down=m.T-m.up;
  if(down>0){
   if(t<down)return Uon-(Uon-Uoff)*t/down;
   return m.U-(m.U-Uoff)*Math.exp(-(t-down)/m.RC);
  }
    return m.U-(m.U-Uoff)*Math.exp(-t/m.RC);
  }
  function phase(m,p){
    if(!m.osc)return {v:voltage(m,p),flashes:0,on:false,phi:p};
    const k=m.N*p,phi=k-Math.floor(k);
    return {v:voltage(m,phi),flashes:1+Math.floor(k),on:m.T>m.up?phi*m.T+1e-12<m.T-m.up:phi<.095,phi};
  }
  add(6,{
    name:'Điện trở, điện dung và nhịp chớp néon',short:'Đèn néon',
    aim:'Có mười một dấu sáng trên dải thời gian. Giữa chúng là bao nhiêu chu kỳ, và làm thế nào để tách R khỏi tích RC?',
    kit:'Mô hình thời gian của đèn néon có ngưỡng sáng 75 V và ngưỡng tắt 55 V. Dữ kiện chuẩn R₀ = 1,00 MΩ và C₀ = 1,00 µF. Các giá trị chỉ là tham số của hoạt họa.',
    caution:'Bàn đo chỉ biểu diễn điện áp theo thời gian, không trình bày cách mắc hoặc thao tác mạch thật. Mô hình chuẩn bỏ qua thời gian phóng. Chế độ phóng chậm thêm đoạn giảm tuyến tính 0,20 s để thấy giới hạn của phép chia chu kỳ.',
    controls:[choice('pair','Cặp giá trị mô phỏng',names),choice('marks','Số mốc sáng',['6','11','16'],1),
      choice('source','Mức U mô hình',['90 V','75 V','100 V']),choice('slow','Thời gian phóng',['Bỏ qua','Thêm 0,20 s'])],
    pre:options('Vẫn giữ nguyên hai ngưỡng và U. Chỉ đo một chu kỳ có đủ suy đồng thời Rₓ và Cₓ không?', ['Đủ nếu biết U','Đủ nếu đếm nhiều chu kỳ hơn','Chỉ xác định được tích RₓCₓ'],2,'Một chu kỳ cho một phương trình. Cần thay từng đại lượng trong mô hình khi đại lượng kia đã biết.'),
    post:options('Vì sao thêm cùng 0,20 s vào mọi chu kỳ lại làm tỉ số thay đổi?', ['Vì phần cộng không triệt tiêu khi chia','Vì R₀ tự tăng','Vì 11 dấu sáng thành 11 chu kỳ'],0,'Nếu chu kỳ là KRC + τ, hai tổng cùng có τ vẫn không có chung thừa số KRC để rút gọn.'),
    goals:rows=>names.map((t,i)=>goal(i<3?'Đo '+t:'Kiểm tra bằng '+t,'Chọn '+t+', mức U 90 V và bỏ qua thời gian phóng. Chọn số mốc sáng, sau đó ghi thời gian từ mốc đầu đến mốc cuối.',by(rows,'P'+i))),
    columns:['Cặp','U (V)','Dấu sáng','Tổng t (s)'],
    test(c){
      const U=[90,75,100][c.source],osc=U>Uon,RC=(c.pair%2?1.8:1)*(c.pair>1?.68:1),N=[5,10,15][c.marks];
      const K=osc?Math.log((U-Uoff)/(U-Uon)):0,up=RC*K,T=up+(c.slow?.20:0),total=osc?T*N:4.5*RC,t=step(total,.01);
      return {U,osc,RC,K,N,up,T,total,t,duration:Math.max(3700,720*N),
        action:osc?'Đếm các mốc sáng':'Theo dõi mức giới hạn',tip:osc?'Mốc đầu ở t = 0. Từ '+(N+1)+' dấu sáng ta đếm được '+N+' khoảng. Bảng tham khảo gọi đồng hồ đo điện là loại số ở trang 1 và loại kim ở trang 2. Ở đây chỉ đọc thời gian, giữ cùng mức nguồn để so các chu kỳ.':'Hãy quan sát mức giới hạn của điện áp và so với ngưỡng sáng.',
        issue:!osc?'Ở U = 75 V, điện áp chỉ tiến gần ngưỡng sáng. Mô hình lý tưởng không có chu kỳ hữu hạn.':c.source?'Mức U đã thay đổi, nên hệ số logarit cũng thay đổi. Dùng cùng mức 90 V cho bộ so sánh.':c.slow?'Thời gian phóng không còn nhỏ. Tỉ số hai tổng không trực tiếp cho tỉ số linh kiện. Chọn Bỏ qua để trở về mô hình chuẩn.':'',
        row:{key:'P'+c.pair,marks:N+1,t,cells:[names[c.pair],U,N+1,f(t,2)]},
        read:[task('Số mốc sáng',N+1,'mốc',0,'Đếm cả mốc đầu tại t = 0.','Dải dấu lưu cả hai đầu đoạn đo.'),task('Tổng thời gian',t,'s',2,'Đọc đồng hồ cho tất cả các khoảng.','Độ phân giải 0,01 s trên thời gian tổng.') ]};
    },
    draw(c,rows,m,p,guide){
      const q=phase(m,p),G=graph(344,67,360,178,[0,2],[50,100],m.osc?'t / T':'Thời gian quy ước','Điện áp trên tụ (V)',[0,.5,1,1.5,2],[55,65,75,90,100],1,0);
      let s=left(23,32,'Néon · '+names[c.pair],moss,19);
      s+=rect(22,51,230,159,'#1a313e',ink,12)+ell(137,123,60,60,'#314951','#adcbd1',3);
      const glow=m.osc?(c.slow?Number(q.on):Math.exp(-10*q.phi)):0;
      if(glow>.003)s+=fade(.27*glow,circ(137,123,57,'#ffae55','none'))+fade(.6*glow,circ(137,123,43,'#ff8f3f','none'));
      s+=rect(117,95,9,57,q.on?'#fff1af':steel,cream,4,1)+rect(148,95,9,57,q.on?'#fff1af':steel,cream,4,1);
      if(glow>.003)s+=fade(glow,path('M126 124Q139 80 148 124Q139 167 126 124','#fff4c3',3,'#ffbc60'));
      s+=txt(137,197,q.on?(c.slow?'Đang phóng':'Vừa chớp'):'Đang tích điện','#fff4cc',17)+lcd(23,221,229,f(step(m.total*p,.01),2)+' s',q.flashes+' mốc sáng');
      s+=G.back;
      if(guide){
        [Uoff,Uon].forEach((a,i)=>s+=G.trace(()=>a,i?red:blue,0,2,2,1.6,'5 5'));
        s+=left(406,88,'Sáng 75 V',red,16)+right(680,88,'Tắt 55 V',blue,16);
      }
      if(m.osc){
        for(let i=0;i<2;i++){
          const trough=i+(m.T-m.up)/m.T;
          if(c.slow)s+=line(G.X(i),G.Y(Uon),G.X(trough),G.Y(Uoff),moss,2.7);
          s+=G.trace(u=>voltage(m,u-i),moss,trough,i+1,85,2.7);
          if(!c.slow)s+=line(G.X(i+1),G.Y(Uon),G.X(i+1),G.Y(Uoff),copper,2.5);
        }
        const nx=q.phi+(Math.floor(p*m.N)%2);
        s+=G.point(nx,q.v,red,1);
      }else s+=G.trace(u=>voltage(m,u/2),moss)+G.point(2*p,q.v,red,1);
      s+=panel(18,309,721,87)+left(37,338,'Dải thời gian',moss,17)+right(716,338,m.osc?'Chấm đầu tại t = 0':'Không có chu kỳ',muted,16)+line(45,370,713,370,muted,1.7);
      if(m.osc){
        s+=rep(m.N+1,i=>circ(45+i*668/m.N,370,8,i<q.flashes?gold:bg,i<q.flashes?copper:edge,2));
        s+=line(45+p*668,352,45+p*668,389,red,2.2);
      }
      return s;
    },
    watch:'Dấu sáng và khoảng',
    caption(c,rows,m,p){
      const q=phase(m,p);
      if(!m.osc)return 'Điện áp tiến gần 75 V. Trong mô hình nạp mũ này, ngưỡng chỉ đạt ở giới hạn thời gian vô hạn.';
      return 'Đã thấy '+q.flashes+' mốc sáng và '+(q.flashes-1)+' khoảng trọn. '+(c.slow?'Phần sườn đi xuống chiếm thời gian đáng kể.':'Đồ thị trên lặp lại hai chu kỳ chuẩn hóa. Nhánh đi xuống được lý tưởng hóa thành đường thẳng đứng.');
    },
    sketchIntro:'Vẽ chu kỳ chuẩn khi bỏ qua thời gian phóng. Bắt đầu ngay sau khi đèn tắt, qua nửa thời gian nạp tới ngưỡng sáng rồi trở về.',
    plan(rows){
      const T=period(by(rows,'P0')),mid=90-35*Math.exp(-T/2);
      return sketch.plan({name:'Một lần tích và phóng của cặp chuẩn',brief:'Dùng T = t/(số mốc − 1) của cặp R₀, C₀. Lúc nạp, điện áp là 90 − 35 exp(−t/1 s) theo volt. Dựng hai phía của thời điểm t = T.',
        xr:[0,1],yr:[50,80],xt:[0,.2,.4,.6,.8,1],yt:[50,55,60,65,70,75,80],xLabel:'t (s)',yLabel:'Điện áp (V)',dp:[3,2],delta:[.02,.75],
        targets:[['Ngay sau tắt',0,55],['Nửa thời gian nạp',T/2,mid],['Ngay trước phóng',T,75],['Ngay sau phóng',T,55]],
        model:q=>q.trace(t=>90-35*Math.exp(-t),moss,0,T,64,2.5,'4 5'),
        why:'Đường nạp cong vì tốc độ tăng điện áp giảm dần. Đường đứng ở t ≈ '+f(T,3)+' s là giới hạn bỏ qua thời gian phóng. Các đoạn bạn nối chỉ xấp xỉ nhánh nạp.'});
    },
    bridge:'Trong mô hình phóng rất nhanh, K là hệ số chỉ phụ thuộc mức nguồn và hai ngưỡng. Đổi số dấu sáng giữa các lượt vẫn so sánh được sau khi quy thời gian về một chu kỳ.',
    formulas:['T = t/(số dấu − 1)','K = ln[(U − U tắt)/(U − U sáng)]','T ≈ KRC','Rₓ/R₀ = Tₓ₀/T₀₀','Cₓ/C₀ = T₀ₓ/T₀₀'],
    errors:'Đồng hồ ±0,01 s trên tổng thời gian. R₀ và C₀ mỗi đại lượng ±1%. Dùng cùng mức nguồn và ngưỡng, coi K chung giữa các lượt. Tỉ số chỉ xét biên của linh kiện chuẩn và hai phép đo thời gian.',
    calc(rows){
      const [a,r,c,b]=[0,1,2,3].map(i=>by(rows,'P'+i)),T=period(a),R=period(r)/T,C=period(c)/T,pred=period(r)*period(c)/T,err=R*(.01+.01/r.t+.01/a.t);
      return {note:'Xét thời gian của từng khoảng trọn ở bốn cặp. Trong hệ đơn vị này, MΩ nhân µF cho giây.',tasks:[
        task('Chu kỳ cặp chuẩn',T,'s',4,'Đếm khoảng thay vì đếm mốc.','T₀₀ = '+f(a.t,2)+' / '+(a.marks-1)+'.'),
        task('Hệ số K lý tưởng',Math.log(35/15),'',4,'Lấy logarit tự nhiên của tỉ số hai phần điện áp còn thiếu.','ln[(90 − 55)/(90 − 75)] = ln(35/15).'),
        task('Điện trở Rₓ',R,'MΩ',4,'Chỉ thay R. So chu kỳ của cặp Rₓ,C₀ với cặp chuẩn.','Rₓ = 1,00 × '+f(period(r),5)+' / '+f(T,5)+' MΩ.'),
        task('Điện dung Cₓ',C,'µF',4,'Giữ R₀. Dùng đúng tổng thời gian và số khoảng của cặp R₀,Cₓ.','Cₓ = 1,00 × '+f(period(c),5)+' / '+f(T,5)+' µF.'),
        task('Dự đoán T của cặp Rₓ,Cₓ',pred,'s',4,'Chưa dùng số của lượt kiểm tra. Nhân hai chu kỳ thay riêng lẻ, chia chu kỳ chuẩn.','Tₓₓ ≈ Tₓ₀T₀ₓ/T₀₀. Hệ số K xuất hiện một lần sau khi rút gọn.'),
        task('Biên Rₓ',err,'MΩ',4,'Biên tương đối gồm 1% của R₀ và hai biên thời gian tương đối.','Nhân Rₓ với (0,01 + 0,01/'+f(r.t,2)+' + 0,01/'+f(a.t,2)+').')
      ],summary:'Rₓ ≈ '+f(R,3)+' MΩ và Cₓ ≈ '+f(C,3)+' µF.',check:'Chu kỳ cặp chưa biết đo trực tiếp '+f(period(b),4)+' s. Dự đoán độc lập từ ba lượt khác lệch '+f(Math.abs(pred-period(b))*1000,2)+' ms do làm tròn.'};
    },
    journal:'Phân biệt mốc và khoảng. Nêu rõ khi nào hệ số K có thể được rút gọn trong tỉ số hai chu kỳ.',
    refs:[refs.ne,book(2,'10-5-rc-circuits','Mạch RC')]
  });

})();


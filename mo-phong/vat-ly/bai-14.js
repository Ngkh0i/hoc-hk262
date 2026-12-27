'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const K=5.670374419e-8,A=.010,eps=.80,T0=300,Tlist=[300,350,400,450,500],types=['Ròng','Phát toàn phần','Công suất cấp'];
  const emitted=T=>eps*K*A*T**4,net=T=>emitted(T)-emitted(T0),other=T=>.025*(T-T0);
  const key=(T,mode)=>'P'+mode+'-'+T,measured=(rows,T,mode=0)=>by(rows,key(T,mode)).P;
  function wavelet(x,y,r,c){
    return path(`M${x-r} ${y}q${r/2} ${-r} ${r} 0t${r} 0`,c,2.1);
  }
  function picture(c,rows,m,p,guide){
    const G=graph(460,72,246,171,[300,500],[0,32],'T (K)','Công suất (W)',[300,350,400,450,500],[0,8,16,24,32]);
    let s=left(24,31,'Trao đổi trong khoang',moss,19)+panel(24,47,358,239,'#f2f6f6')+rect(37,59,332,214,'#eef3f7',muted,6,2.2);
    s+=rect(72,105,37,119,steel,ink,3)+rect(87,105,22,119,c.T===300?'#bb8851':c.T<410?'#d07d37':'#bc5127',ink,2)+rect(305,78,19,166,glass,blue,2);
    s+=left(52,87,'Vật '+c.T+' K',copper,16)+right(347,263,'Nền 300 K',blue,17);
    const outCount=clamp(Math.round(m.out*1.3),4,40),inCount=clamp(Math.round(m.inward*1.3),4,40);
    s+=rep(outCount,i=>wavelet(125+165*((i*.382+p)%1),121+(i%4)*12,5,copper));
    s+=rep(inCount,i=>wavelet(286-158*((i*.382+p)%1),199+(i%3)*10,5,blue));
    if(guide)s+=arrow(127,103,294,103,copper,2.7)+arrow(293,179,127,179,blue,2.7);
    s+=G.back;
    const color=[moss,copper,blue][c.mode];
    if(guide){
      s+=G.trace(net,moss,300,500,90,2.8)+G.trace(emitted,copper,300,500,90,2.8,'7 5');
      if(c.mode===2)s+=G.trace(t=>net(t)+other(t),blue,300,500,90,2.3,'2 4');
      s+=line(401,302,434,302,moss,2.8)+left(441,307,'Ròng',moss,16)+
        line(508,302,539,302,copper,2.8,'7 5')+left(546,307,'Phát',copper,16);
      if(c.mode===2)s+=line(612,302,643,302,blue,2.8,'2 4')+left(650,307,'Cấp',blue,16);
    }
    rows.filter(r=>r.mode===c.mode).forEach(r=>s+=G.point(r.T,r.P,blue));
    s+=G.guide(c.T,m.P,red)+G.point(c.T,m.P,red,1)+right(720,34,types[c.mode],color,18);
    s+=lcd(25,318,213,c.T+' K','Nhiệt độ vật')+lcd(252,318,229,f(m.P,3)+' W',types[c.mode]);
    s+=rect(496,318,239,67,cream,edge,7)+left(509,344,'Ngoài bức xạ',muted,16)+right(719,373,f(m.loss,3)+' W',ink,20);
    return s;
  }
  add(14,{
    name:'Bức xạ nhiệt và công suất ròng',short:'B · Bức xạ nhiệt',
    aim:'Khi vật và nền cùng nhiệt độ, một đồng hồ báo 0 W còn đồng hồ khác vẫn dương. Hãy xác định mỗi đồng hồ đang đo gì.',
    kit:'Phương án B của buổi 14. Vật xám diện tích 0,010 m² đặt trong khoang lớn đẳng nhiệt 300 K. Cảm biến ảo có ba chế độ đọc. Cho σ = 5,670374419 × 10⁻⁸ W/(m²·K⁴).',
    caution:'Vật ở trạng thái ổn định tại mỗi mức nhiệt. Hệ số phát xạ trong mô hình không đổi theo nhiệt độ. Công suất mất qua đường khác được đặt bằng 0,025(T − 300) W nếu T tính theo K. Sóng và màu chỉ tượng trưng cho chiều và độ lớn tương đối của trao đổi. Đây là dữ liệu tính trên máy.',
    controls:[range('T','Nhiệt độ tuyệt đối',300,500,10,300,'K'),choice('mode','Đồng hồ',types)],
    pre:options('Khi vật ở đúng 300 K như nền, cảm biến phát toàn phần có thể báo gì?', ['0 W vì mọi chuyển động đã dừng','Giá trị dương, dù trao đổi ròng bằng 0','Giá trị âm do nền nóng'],1,'Hai dòng năng lượng qua biên cân bằng. Mỗi chiều có thể vẫn lớn hơn 0.'),
    post:options('Lấy thẳng log công suất cấp theo log T để kiểm tra số mũ 4, điều gì có thể gây sai?', ['Phần nền và tổn thất ngoài bức xạ chưa được xử lý','Đơn vị W không đo được công suất','Công suất điện luôn bằng phát toàn phần'],0,'Ở trạng thái ổn định, công suất cấp bù cho bức xạ ròng và tổn thất khác. Luật T⁴ đơn thuần áp dụng cho phát toàn phần của vật xám có A và ε cố định.'),
    goals:rows=>[
      goal('Đo phát ở cân bằng','Tại 300 K chọn Phát toàn phần. Ghi số làm mốc năng lượng phát về sau.',by(rows,key(300,1))),
      ...Tlist.map(T=>goal('Đo ròng tại '+T+' K','Chọn Ròng và nhiệt độ '+T+' K. Quan sát hai chiều trao đổi giữa vật và nền.',by(rows,key(T,0)))),
      goal('Kiểm tra phần hao khác','Chọn Công suất cấp tại 500 K. So với công suất ròng đã ghi.',by(rows,key(500,2)))
    ],
    columns:['T vật (K)','Chế độ','Số chỉ (W)','Mất qua đường khác (W)'],
    test(c){
      const out=emitted(c.T),inward=emitted(T0),loss=other(c.T),P=step([net(c.T),out,net(c.T)+loss][c.mode],.001);
      return {out,inward,loss,P,action:'Quan sát hai chiều',duration:2600,
        tip:'Sóng cam đi từ vật tới nền. Sóng xanh biểu diễn phần nền truyền trở lại và được vật hấp thụ. Đổi chế độ đồng hồ để tách từng đại lượng.',
        row:{key:key(c.T,c.mode),T:c.T,mode:c.mode,P,cells:[c.T,types[c.mode],f(P,3),f(loss,3)]},
        read:[task('Công suất · '+types[c.mode].toLowerCase(),P,'W',3,'Ghi đúng ô giữa. Kiểm tra đồng hồ đang chọn chế độ nào.','Số đo riêng của chế độ '+types[c.mode].toLowerCase()+'.')]};
    },
    draw:picture,
    watch:'Sóng đi và về',
    caption(c,rows,m,p){
      if(p<.2)return 'Đọc nhiệt độ vật và khoang nền trước khi nhìn đồng hồ. Việc hai bên cùng nhiệt độ có làm từng dòng năng lượng biến mất không?';
      if(p<.8)return 'Theo dõi hai chiều trao đổi. Nét cam mô tả phần phát, nét xanh mô tả phần hấp thụ từ nền. Số nét chỉ có ý nghĩa minh họa, không dùng để tính công suất.';
      const msg=c.T===300?'Hai chiều bằng nhau. ':'Nhiệt độ vật cao hơn nền, phát đi lớn hơn hấp thụ. ';
      return msg+types[c.mode]+' có số chỉ '+f(m.P,3)+' W. '+(c.mode===2?'Công suất cấp còn bù tổn thất ngoài bức xạ.':'Thử đổi đồng hồ mà giữ nguyên nhiệt độ.');
    },
    sketchIntro:'Dựng đồ thị công suất ròng theo hiệu lũy thừa bậc bốn thay vì theo nhiệt độ trực tiếp.',
    plan(rows){
      const pts=Tlist.map(T=>[T+' K',(T**4-T0**4)/1e10,measured(rows,T)]);
      return sketch.plan({name:'Biến đường cong thành đường thẳng',brief:'Tính x = (T⁴ − 300⁴)/10¹⁰ cho năm nhiệt độ. Với từng x, đặt công suất ròng từ dòng tương ứng. Chỉ dùng các số đọc ở chế độ Ròng.',
        xr:[0,6],yr:[0,28],xt:[0,1,2,3,4,5,6],yt:[0,4,8,12,16,20,24,28],xLabel:'(T⁴ − T₀⁴) / 10¹⁰ K⁴',yLabel:'Công suất ròng (W)',dp:[3,2],delta:[.12,.5],mode:'dots',
        targets:pts,model:q=>q.trace(x=>eps*K*A*1e10*x,moss,0,6,2,2.3,'5 5'),
        why:'Khi ε và A cố định, công suất ròng tỉ lệ hiệu hai lũy thừa bậc bốn. Mốc cân bằng nằm tại gốc. Độ dốc theo trục x đã chia 10¹⁰ phải được quy đổi khi suy ε.'});
    },
    bridge:'Phát toàn phần theo T⁴. Để có công suất ròng, trừ phần vật hấp thụ từ nền. Ngược lại, muốn kiểm tra số mũ từ hai công suất ròng, cộng lại phần nền trước khi lấy tỉ số.',
    formulas:['P phát = εσAT⁴','P ròng = εσA(T⁴ − T₀⁴)','P cấp = P ròng + P khác','n = ln(P₂ phát/P₁ phát) / ln(T₂/T₁)'],
    errors:'Bài xét biên giới hạn giả định ±0,020 W cho cảm biến công suất và ±1 K cho mỗi nhiệt độ T, T₀. Giữ A và σ cố định. Không suy ε từ điểm T = T₀ vì cả tử và mẫu khi ấy bằng 0.',
    calc(rows){
      const P0=measured(rows,300,1),P=measured(rows,500),P1=measured(rows,350)+P0,P2=P+P0,S=measured(rows,500,2);
      const D=500**4-T0**4,e=P/(K*A*D),n=Math.log(P2/P1)/Math.log(500/350),de=e*(.020/P+4*(500**3+T0**3)/D);
      return {note:'Lấy T₀ = 300 K. Điểm 500 K dùng để suy ε và kiểm tra cân bằng năng lượng. Khi tìm số mũ, dùng 350 K và 500 K.',tasks:[
        task('Phát toàn phần ở 500 K',P2,'W',3,'Cộng lại phát ở cân bằng vào số ròng 500 K.',f(P,3)+' + '+f(P0,3)+' W. Từng số đọc trong sổ đã được làm tròn. Kết quả cộng có thể lệch 0,001 W so với số phát đọc trực tiếp.'),
        task('Tổn thất ngoài bức xạ ở 500 K',S-P,'W',3,'Lấy công suất cấp trừ công suất ròng.',f(S,3)+' − '+f(P,3)+' W.'),
        task('Hoành độ đã đổi thang ở 500 K',D/1e10,'',3,'Lấy hiệu hai lũy thừa rồi mới chia 10¹⁰.','500⁴ là 6,25 × 10¹⁰ K⁴ và 300⁴ là 0,81 × 10¹⁰ K⁴.'),
        task('Hệ số phát xạ',e,'',5,'Dùng P ròng chia cho σA(T⁴−T₀⁴).','Chia '+f(P,3)+' W cho '+f(K*A*D,5)+' W.'),
        task('Số mũ thực nghiệm n',n,'',4,'Dùng tỉ số hai công suất phát toàn phần.','ln('+f(P2,3)+' / '+f(P1,3)+') chia ln(500/350).'),
        task('Biên của hệ số phát xạ',de,'',5,'Δε/ε ≈ ΔP/P + 4(T³ΔT + T₀³ΔT₀)/(T⁴ − T₀⁴).','Tại 500 K, nhân ε với tổng của 0,020/'+f(P,3)+' và '+f(4*(500**3+T0**3)/D,7)+'.')
      ],summary:'Hệ số phát xạ xấp xỉ '+f(e,4)+' ± '+f(de,4)+'.',check:'Số mũ từ hai mức phát là '+f(n,4)+'. Vật ở 300 K phát '+f(P0,3)+' W và nhận lại từng ấy từ nền. Ở 500 K, hai số đã làm tròn trong sổ cho '+f(P,3)+' + '+f(P0,3)+' = '+f(P2,3)+' W. Đọc trực tiếp chế độ Phát toàn phần cho '+f(emitted(500),3)+' W vì mô hình chỉ làm tròn một lần ở cuối.'};
    },
    journal:'Hãy giải thích vì sao phải cộng lại phần nền khi tìm số mũ nhưng phải trừ tổn thất khác khi dùng công suất cấp.',
    refs:[refs.heat,book(3,'6-1-blackbody-radiation','Bức xạ vật đen')]
  });

})();


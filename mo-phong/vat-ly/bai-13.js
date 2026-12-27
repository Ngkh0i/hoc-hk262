'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const Es=[20,30,40],k=.002,R=.012,E=1.75882e11;
  const threshold=U=>Math.sqrt(2*U/E)/(k*R/2);
  const current=(U,I)=>10/(1+Math.exp((I-threshold(U))/.065));
  const pair=U=>{const low=Math.floor(threshold(U)*10)/10;return [low,step(low+.1,.1)]};
  const id=(U,I)=>'J'+U+'-'+Math.round(I*10);
  function infer(rows,U){
    const [a,b]=pair(U).map(i=>by(rows,id(U,i)));
    const I=a.I+(5-a.J)*(b.I-a.I)/(b.J-a.J),B=k*I,ratio=2*U/(B*R/2)**2;
    return {a,b,I,B,ratio};
  }
  function picture(c,rows,m,p,guide){
    const G=graph(409,70,308,183,[.8,2.4],[0,10.5],'Dòng cuộn I (A)','Dòng anốt J (mA)',[.8,1.2,1.6,2,2.4],[0,2.5,5,7.5,10],1,1);
    const x=170,y=166,a=116,r=a*m.r/R,end=r*2>=a?2*Math.asin(a/(2*r)):2*pi;
    const coord=t=>[x+r*Math.sin(t),y-r*(1-Math.cos(t))],theta=end*p,[u,v]=coord(theta);
    let out=left(20,29,'Quỹ đạo tương đương',moss,19)+circ(x,y,a+6,brass,ink,1.8)+circ(x,y,a,'#e8f3f2',ink,1.5);
    out+=rep(7,i=>rep(7,j=>{
      if((i-3)**2+(j-3)**2>12)return '';
      return circ(x+(i-3)*29,y+(j-3)*29,5,'none','#a5bfbe',1)+circ(x+(i-3)*29,y+(j-3)*29,1.4,'#749b9b','none');
    }));
    if(guide)out+=line(x,y,x,y-a,muted,1.6,'4 6')+line(x,y,x-a,y,muted,1.6,'4 6')+txt(x-59,y-10,'R',blue,17);
    out+=poly(seq(82,i=>coord(theta*i/81)),moss,3)+circ(x,y,5,ink,ink)+circ(u,v,6,red,bg,1.7);
    if(guide){
      out+=arrow(u,v,u+31*Math.cos(theta),v-31*Math.sin(theta),blue,2.4)+
        arrow(u,v,u-26*Math.sin(theta),v-26*Math.cos(theta),red,2.4);
      out+=txt(170,308,'B hướng ra khỏi trang',muted,16);
    }
    out+=G.back;
    if(guide)out+=G.trace(()=>5,copper,.8,2.4,2,1.7,'6 4');
    rows.filter(z=>z.U===m.U).forEach(z=>out+=G.point(z.I,z.J,blue));
    out+=G.guide(c.I,m.J,red)+G.point(c.I,m.J,red,1)+right(720,29,'U = '+m.U+' V',blue,18);
    return out+lcd(22,326,205,f(c.I,1)+' A','Dòng cuộn I')+
      lcd(244,326,218,f(m.J,2)+' mA','Dòng anốt J')+lcd(480,326,255,'2,00 mT/A','Hệ số k');
  }
  add(13,{
    name:'Điện tích riêng của electron',short:'A · Điện tích riêng',
    aim:'Dòng cuộn tăng trong khi dòng anốt giảm. Hãy tìm giá trị của dòng cuộn ở giữa đoạn chuyển tiếp rồi suy độ lớn |e|/m.',
    kit:'Phương án A của buổi 14. Hình học tương đương có điện cực ngoài bán kính R = 12,0 mm. Cho B = kI, k = 2,00 mT/A. Trong dữ liệu mô phỏng này, ngưỡng quy ước ứng với J = 5,00 mA.',
    caution:'Bài chỉ dùng đặc tuyến và hình học lý tưởng. Với catốt có bán kính bỏ qua, điều kiện tới hạn Hull cho |e|/m = 8U/(B²R²). Vòng tròn trên hình minh họa một electron đã nhận năng lượng |e|U rồi đi qua vùng chỉ có B. Đây là quỹ đạo tương đương trong phép suy công thức. Trong đèn thật, điện trường và từ trường cùng tác dụng. Dòng anốt của nhiều electron được xấp xỉ bằng một đường chuyển tiếp trơn.',
    controls:[choice('voltage','Nhóm đặc tuyến',['20 V','30 V','40 V']),range('I','Dòng cuộn mô hình',.8,2.4,.1,1.2,'A')],
    pre:options('Đại lượng nào cần đưa vào B = kI sau khi đọc ngưỡng?', ['Dòng anốt J ở giữa đoạn giảm','Dòng cuộn I ứng với mức J đã chọn','Tổng I + J'],1,'Đọc ngưỡng theo trục J rồi tìm hoành độ I. Hai dòng thuộc hai phần khác nhau của mô hình.'),
    post:options('Thay nhầm r hiệu dụng = R/2 bằng R trong 2U/(B²r²) làm kết quả thế nào?', ['Còn một phần tư','Tăng gấp hai','Giữ nguyên vì R và r cùng đơn vị'],0,'Bán kính tăng gấp hai làm mẫu bình phương tăng gấp bốn. Cần dùng đúng quy ước hình học của từng công thức.'),
    goals:rows=>Es.flatMap((U,j)=>pair(U).map((I,t)=>goal(U+' V · phía J '+(t?'nhỏ':'lớn')+' hơn 5 mA','Chọn '+U+' V. Trên trục I bước 0,1 A, tìm số sát ngưỡng nhất ở phía J '+(t?'dưới':'trên')+' 5 mA. Ghi cả hai dòng riêng.',by(rows,id(U,I))))),
    columns:['U (V)','I cuộn (A)','J anốt (mA)'],
    test(c){
      const U=Es[c.voltage],I=c.I,r=Math.sqrt(2*U/E)/(k*I),J=step(current(U,I),.01);
      const issue=pair(U).includes(I)?'':J>5?'J còn ở phía cao. Tăng I từng nấc tới sát mức 5 mA để lấy hai số kề nhau.':'J đã ở phía thấp. Giảm I từng nấc để tìm cặp gần 5 mA nhất.';
      return {U,r,J,action:'Theo dõi quỹ đạo',duration:2850,tip:'Mũi tên xanh lam là vận tốc, đỏ là lực từ trên electron. Dữ liệu của cả chùm nằm ở bên phải. Tìm hai mức kề nhau bao lấy đường J = 5 mA.',issue,
        row:{key:id(U,I),U,I,J,cells:[U,f(I,1),f(J,2)]},
        read:[task('Dòng cuộn I',I,'A',1,'Dòng cuộn nằm trên trục ngang, tính bằng A.','Đây là biến điều khiển mô hình B.'),
          task('Dòng anốt J',J,'mA',2,'Đọc giá trị trục đứng, đơn vị mA.','Dòng anốt được dùng làm chỉ báo chuyển tiếp.') ]};
    },
    draw:picture,
    watch:'Một quỹ đạo và cả chùm',
    caption(c,rows,m,p,guide=true){
      if(p<.25)return 'Xét quỹ đạo tương đương của một hạt sau khi đã có vận tốc đầu. Từ trường hướng ra khỏi trang. Hạt mang điện âm nên phía lệch ngược với điện tích dương.';
      if(p<1)return guide?'Mũi tên vận tốc tiếp tuyến với quỹ đạo. Mũi tên lực từ hướng vào tâm đường tròn. Hãy dự đoán hạt có chạm vành ngoài không.':'So đường kính quỹ đạo tương đương với bán kính vành ngoài. Hãy dự đoán hạt có chạm vành không.';
      return (2*m.r>=R?'Quỹ đạo tương đương chạm vành. ':'Quỹ đạo tương đương không tới vành. ')+'Ở I = '+f(c.I,1)+' A, dòng anốt mô hình J = '+f(m.J,2)+' mA. Dòng của cả chùm thay đổi liên tục gần ngưỡng.';
    },
    sketchIntro:'Dựng đồ thị I*² theo U để kiểm tra quy luật ngưỡng bằng ba nhóm số đọc.',
    plan(rows){
      const targets=Es.map(U=>[U+' V',U,infer(rows,U).I**2]);
      return sketch.plan({name:'Bình phương dòng tới hạn',brief:'Lấy cặp kề ở mỗi nhóm. Nội suy I* = I₁ + (I₂ − I₁)(5 − J₁)/(J₂ − J₁). Đặt ba điểm (U, I*²), với I* tính theo A.',
        xr:[0,45],yr:[0,3.6],xt:[0,10,20,30,40],yt:[0,.8,1.6,2.4,3.2],dp:[1,3],delta:[.85,.08],xLabel:'U (V)',yLabel:'I*² (A²)',targets,mode:'dots',
        model:q=>q.trace(U=>threshold(U)**2,moss,0,45,2,2.3,'6 5'),
        why:'Với cùng bán kính và k, I*² tỉ lệ U. Đường đứt là mô hình lý tưởng. Nội suy hai điểm trên đường cong chuyển tiếp chỉ cho vị trí xấp xỉ.'});
    },
    bridge:'Ghép hai dòng có cùng U nhưng nằm hai phía của J = 5 mA rồi nội suy dòng cuộn I*. Đổi k sang T/A trước khi tính B*. Đường tròn tương đương đi qua tâm điện cực. Ở ngưỡng, điểm xa tâm nhất vừa chạm vành, cách điểm đầu đúng một đường kính quỹ đạo. Do đó 2r = R.',
    formulas:['J* = 5,00 mA','B* = k I*','r hiệu dụng = R/2','|e|/m = 2U/(B*²r²)'],
    errors:'Phần tính biên dùng các giả định riêng với U ±0,1 V, I* nội suy ±0,02 A, k ±0,01 mT/A và R ±0,1 mm. Coi R/2 là quan hệ hình học chính xác trong mô hình. Mức J* chỉ là quy ước của bộ số liệu này.',
    calc(rows){
      const {a,b,I,B,ratio}=infer(rows,30),all=Es.map(U=>infer(rows,U).ratio/1e11),err=ratio*(.1/30+2*.02/I+2*.01/2+2*.1/12)/1e11;
      return {note:'Tính chi tiết ở U = 30 V, rồi so trung bình ba mức U. Ô |e|/m yêu cầu hệ số đứng trước 10¹¹.',tasks:[
        task('Dòng cuộn I* ở 30 V',I,'A',5,'Nội suy biến I từ mức J = 5 mA.',f(a.I,1)+' + 0,1 × (5 − '+f(a.J,2)+') / ('+f(b.J,2)+' − '+f(a.J,2)+').'),
        task('Từ trường B*',B*1000,'mT',5,'Dùng k = 2,00 mT/A.','2,00 × '+f(I,6)+' A theo hệ số đã cho.'),
        task('Bán kính tương đương',R*500,'mm',2,'Lấy nửa bán kính điện cực ngoài.','R = 12,0 mm. Suy ra r = 6,0 mm.'),
        task('Độ lớn |e|/m ở 30 V',ratio/1e11,'10¹¹ C/kg',5,'Dùng tesla và mét. Chia kết quả cho 10¹¹ khi điền ô.','2 × 30 / [('+f(B,9)+')² × 0,006²].'),
        task('Biên |e|/m ở 30 V',err,'10¹¹ C/kg',4,'Cộng các biên tương đối với hệ số 1 cho U và 2 cho k, I*, R.','Nhân hệ số |e|/m vừa điền với (0,1/30 + 2 × 0,02/'+f(I,5)+' + 2 × 0,01/2 + 2 × 0,1/12).'),
        task('Trung bình ba mức U',mean(all),'10¹¹ C/kg',4,'Nội suy từng nhóm rồi tính điện tích riêng trước khi lấy trung bình.','Ba hệ số lần lượt là '+all.map(x=>f(x,5)).join(' · ')+'.')
      ],summary:'Độ lớn |e|/m trung bình xấp xỉ '+f(mean(all),4)+' × 10¹¹ C/kg.',check:'Đường cong được dựng với tham số 1,75882 × 10¹¹ C/kg. Ở 30 V, ngưỡng của dòng cuộn là '+f(threshold(30),5)+' A. Giá trị nội suy '+f(I,5)+' A lệch khoảng '+f(Math.abs(I-threshold(30)),5)+' A do làm tròn và thay đoạn cong bằng đoạn thẳng qua hai mẫu.'};
    },
    journal:'Giải thích bằng hình học vì sao bán kính hiệu dụng chỉ bằng một nửa R. Phân biệt quỹ đạo minh họa và đặc tuyến của nhiều electron.',
    refs:[refs.em,refs.hull,book(2,'11-3-motion-of-a-charged-particle-in-a-magnetic-field','Hạt mang điện trong từ trường')]
  });

})();


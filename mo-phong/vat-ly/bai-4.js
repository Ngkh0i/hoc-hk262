'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const calibrations=[20,45,70],instruments=['Số','Kim'];
  function beaker(x,y,T,title,masked){
    const d=clamp((T-20)/60,0,1),liquid=d>.5?'#f5c391':'#b6dee4';
    return rect(x,y,120,116,glass,muted,11)+rect(x+5,y+26,110,84,liquid,'none',7)+
      ell(x+60,y+25,55,6,liquid,blue,1.2)+ell(x+60,y,61,8,'none',blue,2)+
      rep(7,i=>line(x+8,y+34+10*i,x+(i%2?15:24),y+34+10*i,muted,1.3))+
      rect(x+83,y-56,13,150,plate,ink,6)+rect(x+87,y+74-112*d,5,18+112*d,red,'none',2)+
      circ(x+89.5,y+90,8,red,ink,1.2)+rep(13,i=>line(x+94,y+74-9.32*i,x+(i%2?99:104),y+74-9.32*i,ink,1.1))+
      (masked?rect(x+80,y-58,25,161,steel,muted,6)+txt(x+93,y+30,'?',ink,20):'')+
      txt(x+60,y+148,title,moss,17)+txt(x+60,y+175,masked?'Chưa biết':f(T,1)+' °C',ink,18);
  }
  function meter(v,isDial,guide){
    if(!isDial)return lcd(72,41,196,f(v,1)+' mV','Thang 200 mV');
    let s=rect(30,17,290,104,plate,muted,8);
    s+=rep(31,i=>rot(-55+110*i/30,175,112,
      line(175,31,175,i%5?38:42,ink,i%5?1.3:2)));
    s+=rot(-55+110*v/15,175,112,line(175,112,175,31,red,2.5))+circ(175,112,6,steel,ink);
    s+=left(44,85,'0',muted,16)+right(303,85,'15',muted,16)+txt(175,87,'mV',ink,16);
    if(guide)s+=right(299,108,'0,5/vạch',blue,15);
    return s;
  }
  add(4,{
    name:'Hiệu chuẩn cặp nhiệt điện',short:'Cặp nhiệt điện',
    aim:'Hai đầu kim loại ở cùng nhiệt độ nhưng đồng hồ vẫn báo một số nhỏ. Hãy giữ lại phần lệch ấy để suy nhiệt độ một mẫu kín.',
    kit:'Hai đầu nối của cặp nhiệt điện và hai môi trường nhiệt trên hình. Đầu tham chiếu có nhiệt kế rượu, đầu đo có nhiệt kế số. Đồng hồ số và kim được mô phỏng theo hai quy ước ghi biên khác nhau.',
    caution:'Quan hệ điện áp theo chênh nhiệt chỉ giả định tuyến tính trong khoảng đang khảo sát. Biểu diễn điện áp có cả độ lệch cố định của hệ đọc. Diễn tiến đến cân bằng được nén thời gian. Màu chất lỏng là ký hiệu.',
    controls:[choice('mode','Đầu đo',['Mốc chuẩn','Mẫu kín']),range('hot','Mốc chuẩn',20,80,5,20,'°C',c=>!c.mode),
      choice('ref','Nhiệt độ tham chiếu',['20 °C','25 °C']),choice('dial','Đồng hồ',instruments)],
    pre:options('Tăng cùng 5 °C cho hai đầu nối có làm E thay đổi trong mô hình tuyến tính theo chênh nhiệt?', ['E tăng 5 mV','E không đổi','E về 0 mV'],1,'Chênh nhiệt ΔT giữ nguyên. Nếu độ nhạy và độ lệch nền cố định, E cũng giữ nguyên.'),
    post:options('Với mẫu kín, nếu lấy E chia trực tiếp cho độ dốc S rồi coi đó là nhiệt độ mẫu, sẽ bỏ sót gì?', ['Phần chặn và nhiệt độ tham chiếu','Chỉ đơn vị thời gian','Không bỏ sót gì khi S dương'],0,'Cần trừ b trước khi chia cho S rồi cộng nhiệt độ của đầu tham chiếu.'),
    goals:rows=>[
      ...calibrations.map(T=>goal('Mốc chuẩn '+T+' °C','Chọn Mốc chuẩn '+T+' °C, tham chiếu 20 °C và đồng hồ số. Đợi số chỉ dừng.',by(rows,'S'+T))),
      goal('Đọc thêm đồng hồ kim','Giữ tham chiếu 20 °C, đặt mốc 65 °C và chọn Kim. Mỗi vạch nhỏ ứng với 0,5 mV.',by(rows,'A65')),
      goal('Đo mẫu kín','Chọn Mẫu kín, đồng hồ số và đổi tham chiếu sang 25 °C.',by(rows,'X'))
    ],
    columns:['Đầu đo','Tham chiếu (°C)','Đồng hồ','E (mV)'],
    test(c){
      const T=c.mode?60:c.hot,R=20+5*c.ref,E=.04*(T-R)+.2,v=step(E,c.dial?.5:.1),key=c.mode?'X':(c.dial?'A':'S')+T;
      const issue=c.mode&&(!c.ref||c.dial)?'Mẫu cần đo bằng đồng hồ số ở tham chiếu 25 °C để kiểm tra cách đổi gốc.':
        !c.mode&&c.ref?'Loạt hiệu chuẩn dùng đầu tham chiếu 20 °C. Đổi lại giá trị này trước khi ghi.':
        c.dial&&T!==65?'Đang ở thang kim thưa. Hãy so hai quy ước biên tại mốc 65 °C, tham chiếu 20 °C.':'';
      return {T,R,E,v,action:'Theo dõi cân bằng',tip:'Hai dây có màu khác nhau tượng trưng hai vật liệu. So tín hiệu khi chênh nhiệt bằng 0 với giá trị ở các mốc khác.',issue,
        row:{key,T:c.mode?null:T,R,v,cells:[c.mode?'Mẫu kín':T+' °C',R,instruments[c.dial],f(v,1)]},
        read:[task('Điện áp E',v,'mV',1,c.dial?'Đếm khoảng từ 0 đến kim. Nhân số khoảng với 0,5 mV.':'Đọc cả phần thập phân. Chưa trừ phần chặn.',c.dial?'Kim nằm ở vạch thứ 4 sau số 0.':'Đồng hồ ở thang 200 mV, độ phân giải 0,1 mV.')]};
    },
    draw(c,rows,m,p,guide){
      const T=m.R+(m.T-m.R)*(1-Math.exp(-6*p))/(1-Math.exp(-6)),v=.04*(T-m.R)+.2;
      const a=graph(434,74,276,202,[0,60],[0,2.8],'ΔT (°C)','E (mV)',[0,15,30,45,60],[0,.7,1.4,2.1,2.8],0,1);
      let img=beaker(29,200,m.R,'Tham chiếu',false)+beaker(210,200,T,'Đầu đo',c.mode);
      img+=path('M73 267V126H134V104',blue,3.3)+path('M73 267Q166 310 254 267',copper,4)+path('M254 267V126H213V104',blue,3.3);
      img+=circ(73,267,7,brass,ink)+circ(254,267,7,brass,ink)+meter(step(v,.1),c.dial,guide);
      img+=panel(359,19,381,365)+a.back;
      const points=calibrations.map(z=>by(rows,'S'+z)).filter(Boolean);
      if(points.length===3){
        const {slope,b}=linear(points.map(r=>[r.T-r.R,r.v]));
        img+=a.trace(x=>b+slope*x,moss,0,50);
      }
      points.forEach(r=>img+=a.point(r.T-r.R,r.v,blue));
      if(c.mode)img+=line(a.X(0),a.Y(v),a.X(60),a.Y(v),red,1.8,'6 4');
      else if(T>=m.R){
        if(guide)img+=a.guide(T-m.R,v,copper);
        img+=a.point(T-m.R,v,copper,1);
      }
      return img+txt(549,350,c.mode?'Mẫu kín · tìm ΔT trên đường chuẩn':'Các điểm xanh đã ghi ở ba mốc',moss,17)+
        txt(549,373,c.mode?'Đường ngang là E của mẫu':'Hình vuông chỉ trạng thái hiện tại',muted,16);
    },
    watch:'Hai đầu nối',
    caption(c,rows,m,p){
      if(p<1)return 'Tín hiệu dần ổn định theo chênh lệch giữa hai đầu. Điện áp ở ΔT = 0 giúp nhận ra độ lệch của hệ đọc.';
      return (c.mode?'Giữ kín nhiệt độ đầu đo. Đầu tham chiếu là '+m.R+' °C. ':'Chênh nhiệt bằng '+(m.T-m.R)+' °C. ')+(c.dial?'Đầu kim nằm ở '+f(m.E/.5,1)+' khoảng tính từ 0.':'Đồng hồ số báo '+f(m.v,1)+' mV.');
    },
    sketchIntro:'Tự dựng đường E theo chênh nhiệt rồi chiếu tín hiệu của mẫu lên đường chuẩn.',
    plan(rows){
      const pts=calibrations.map(T=>by(rows,'S'+T)),{slope,b}=linear(pts.map(r=>[r.T-r.R,r.v])),v=by(rows,'X').v;
      return sketch.plan({name:'Tìm chênh nhiệt của mẫu kín',brief:'Đặt ba mốc (ΔT, E) và giao điểm giữa đường chuẩn với mức E của mẫu. Dùng ΔT cho hoành độ, chưa cộng nhiệt độ tham chiếu.',
        xr:[-5,60],yr:[0,2.6],xt:[0,10,20,30,40,50,60],yt:[0,.5,1,1.5,2,2.5],dp:[2,3],delta:[1.1,.055],xLabel:'ΔT (°C)',yLabel:'E (mV)',
        targets:[...pts.map(r=>['Mốc '+r.T+' °C',r.T-r.R,r.v]),['Giao với E mẫu',(v-b)/slope,v]],
        mode:'dots',under:q=>q.trace(()=>v,muted,-5,60,2,1.5,'6 6'),model:q=>q.trace(x=>slope*x+b,moss,0,50),
        why:'Ba mốc tạo đường có phần chặn '+f(b,1)+' mV. Hoành độ giao điểm đo chênh nhiệt. Muốn ra nhiệt độ mẫu phải cộng '+by(rows,'X').R+' °C.'});
    },
    bridge:'Dùng hai mốc xa nhau để tính độ dốc, lấy mốc giữa kiểm tra độ thẳng. Đường này đi qua giá trị lệch nền đo được khi hai đầu bằng nhiệt độ.',
    formulas:['E = S(T − T₀) + b','S = (E₂ − E₁)/(ΔT₂ − ΔT₁)','T mẫu = T₀ + (E mẫu − b)/S'],
    errors:'Nhiệt kế số ±0,3 °C, nhiệt kế rượu ±1,0 °C. Đồng hồ kim cấp 1,5% toàn thang 15 mV. Đồng hồ số ở thang 200 mV có biên 0,5% trị tuyệt đối số đọc cộng ba đơn vị của chữ số cuối, mỗi đơn vị 0,1 mV.',
    calc(rows){
      const [low,mid,high]=calibrations.map(T=>by(rows,'S'+T)),x=by(rows,'X'),a=by(rows,'A65');
      const S=(high.v-low.v)/(high.T-low.T),b=low.v,T=x.R+(x.v-b)/S,ea=.015*15,ed=.005*x.v+3*.1;
      return {note:'Suy S và b bằng số đọc của đồng hồ số tại 20 và 70 °C. Tính riêng biên của mỗi dụng cụ theo đúng nhãn.',tasks:[
        task('Độ dốc S',S,'mV/°C',4,'Lấy hiệu hai điện áp chia cho hiệu hai chênh nhiệt.','('+f(high.v,1)+' − '+f(low.v,1)+') / 50.'),
        task('Phần chặn b',b,'mV',2,'Dùng số tại ΔT = 0.','Hai đầu ban đầu cùng ở 20 °C. Khi ấy phần SΔT bằng 0.'),
        task('Nhiệt độ mẫu kín',T,'°C',2,'Đọc lại nhiệt độ tham chiếu ở dòng mẫu.','T = '+x.R+' + ('+f(x.v,1)+' − '+f(b,1)+') / '+f(S,3)+'.'),
        task('Biên điện áp kim ở mốc 65 °C',ea,'mV',3,'Dùng toàn thang của đồng hồ kim.','Kim chỉ '+f(a.v,1)+' mV nhưng cấp 1,5% áp dụng cho 15 mV.'),
        task('Biên điện áp số của mẫu kín',ed,'mV',3,'Tính phần theo số đọc rồi cộng phần theo số đếm.','0,005 × '+f(x.v,1)+' + 3 × 0,1.'),
        task('Biên ΔT tại một mốc chuẩn',1.3,'°C',1,'Hiệu số vẫn cộng hai biên tuyệt đối.','Cộng 0,3 của nhiệt kế số với 1,0 của nhiệt kế rượu.')
      ],summary:'Mẫu kín xấp xỉ '+f(T,1)+' °C theo đường chuẩn.',check:'Mốc 45 °C cho '+f(mid.v,1)+' mV so với '+f(S*25+b,1)+' mV trên đường chuẩn. Giữ S, b và nhiệt độ tham chiếu cố định, riêng số đo điện áp đóng góp ΔE/|S| = '+f(ed,3)+' / '+f(Math.abs(S),4)+' = '+f(ed/Math.abs(S),1)+' °C. Biên toàn phần còn phụ thuộc đầu tham chiếu và đường chuẩn.'};
    },
    journal:'Tại sao thay nhiệt độ tham chiếu mà vẫn dùng được đường E theo ΔT? Nêu giới hạn trước khi ngoại suy.',
    refs:[refs.tc]
  });

})();


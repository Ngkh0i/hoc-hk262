'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const axes=['A','B'],count=c=>c.N?20:5,L=700;
  function physics(x,pivot,wide=0){
    const den=pivot?3*640-(x-700):3*60+x,top=pivot?3*640**2+(x-700)**2:3*60**2+x**2;
    const r=rad(wide?16:3),T=2*pi*Math.sqrt(top/(den*1000*g))*(1+r*r/16+11*r**4/3072);
    return {T,a:(3*60+x)/4};
  }
  const pair=(rows,x)=>axes.map(a=>by(rows,a+x));
  const valid=(rows,x)=>{const [a,b]=pair(rows,x);return a&&b&&Math.abs(a.t-b.t)<=.0200001};
  const match=rows=>rows.find(r=>valid(rows,r.x))?.x;
  function D(rows,x){const [a,b]=pair(rows,x);return 50*(a.t-b.t)}
  function split(rows){
    const d1=D(rows,820),d2=D(rows,860);
    return {d1,d2,root:820+40*d1/(d1-d2)};
  }
  function pendulum(cx,ax,c,p,m,guided){
    const s=.256,cy=109,active=ax===c.axis;
    const Y=q=>cy+s*(ax?700-q:q),com=Y(m.a),pos=Y(c.x);
    const phase=active?p*m.N:0,theta=(active?(c.wide?16:3)*Math.cos(2*pi*phase):0);
    let bar=rect(cx-6,Y(ax?c.x+24:-20),12,s*(c.x+44),steel,ink,2);
    bar+=rect(cx-24,Y(60)-14,48,28,brass,copper,4)+line(cx-23,Y(60),cx+23,Y(60),copper,2)+
      rect(cx-19,pos-10,38,20,steel,blue,3)+rect(cx-15,pos-6,30,12,'url(#khia)',blue,2)+screw(cx,pos,4)+
      circ(cx,Y(0),6,cream,ink)+circ(cx,Y(700),6,cream,ink);
    if(guided)bar+=circ(cx,com,7,red,bg)+cross(cx,com,10,red)+txt(cx+21,com+5,'G',red,17)+
      txt(cx-(ax?34:19),Y(ax?0:700)+6,axes[1-ax],muted,16);
    return rect(cx-72,38,144,327,active?pale:'#f5f2ec','none',7)+line(cx,50,cx,350,edge,1.4,'6 6')+
      rot(theta,cx,cy,bar)+path(`M${cx-14} ${cy-13}h28l-14 14Z`,ink,1.7,ink)+circ(cx,cy,5,cream,ink,2)+txt(cx-47,cy+6,axes[ax],active?moss:muted,21)+
      txt(cx,388,active?'Đang chọn':'Đối chiếu',active?moss:muted,17);
  }
  add(2,{
    name:'Con lắc thuận nghịch Kater',short:'Con lắc Kater',
    aim:'Cùng một thanh treo lần lượt ở hai trục. Hãy tìm chỗ đặt quả trượt để hai nhịp trùng nhau rồi dùng khoảng cách giữa hai trục để đo g.',
    kit:'Mô hình dùng thanh nhẹ, hai trục A và B cách nhau 700 mm. Quả cố định ở cách A 60 mm, có khối lượng gấp ba quả trượt ở vị trí x tính từ A. Hai hình mô tả hai cách treo cùng một thanh.',
    controls:[range('x','Vị trí x từ A',760,900,1,820,'mm'),choice('axis','Trục treo',axes),choice('N','Số chu kỳ',['5','20'],1),choice('wide','Biên độ',['3°','16°'])],
    pre:options('Đo tổng thời gian của 20 chu kỳ thay vì 5 chu kỳ có ích gì?', ['Giảm phần biên đồng hồ trên mỗi chu kỳ','Làm gia tốc trọng trường tăng','Loại mọi ảnh hưởng của biên độ'],0,'Cùng biên thời gian tổng, chia cho N lớn hơn làm biên trên mỗi chu kỳ nhỏ đi.'),
    post:options('Nếu hai trục cách trọng tâm đúng bằng nhau thì hai chu kỳ bằng nhau có đủ để dùng chiều dài AB không?', ['Đủ với mọi phân bố khối lượng','Chưa đủ vì hai phương trình trở thành một','Chỉ cần đo thêm 100 chu kỳ'],1,'Với a = b, hai biểu thức chu kỳ trùng nhau do đối xứng khoảng cách. Không thể suy I qua trọng tâm bằng Mab chỉ từ đẳng thức ấy.'),
    goals(rows){
      return [
        ...[820,860].flatMap(x=>axes.map(ax=>goal('Trục '+ax+' tại '+x+' mm','Đặt x = '+x+' mm, chọn '+ax+', 20 chu kỳ và góc 3°. Đọc tổng thời gian.',by(rows,ax+x)))),
        goal('Kẹp vị trí hai nhịp trùng','Lấy Δ = (tA − tB)/20. Từ hai đầu trái dấu, ước lượng x* = 820 + 40Δ trái/(Δ trái − Δ phải). Đo cả A và B gần x* sao cho |tA − tB| ≤ 0,02 s.',match(rows))
      ];
    },
    columns:['x (mm)','Trục','N','Góc','Tổng t (s)'],
    test(c){
      const {T,a}=physics(c.x,c.axis,c.wide),N=count(c),t=step(T*N,.01);
      return {T,a,N,t,duration:N===20?7900:3800,action:'Đếm '+N+' chu kỳ',tip:'Mốc đầu ở biên là lúc bắt đầu đếm, khi đó chưa hết chu kỳ nào. Mỗi lần trở về cùng biên là một chu kỳ. Nếu tính cả mốc đầu, '+N+' chu kỳ có '+(N+1)+' mốc.',
        issue:c.wide?'Biên độ lớn làm chu kỳ tăng. Để dùng công thức góc nhỏ cho loạt này, hãy chọn 3°.':N!==20?'Năm chu kỳ cho phép quan sát thử. Loạt so sánh cố định 20 chu kỳ để giảm ảnh hưởng của biên đồng hồ.':'',
        row:{key:axes[c.axis]+c.x,x:c.x,t,pivot:c.axis,cells:[c.x,axes[c.axis],N,c.wide?'16°':'3°',f(t,2)]},
        read:[task('Tổng thời gian t',t,'s',2,'Ghi số đồng hồ, chưa chia cho 20.','Số chỉ cho toàn loạt là '+f(t,2)+' s.')]};
    },
    draw(c,rows,m,p,guided){
      const z=graph(443,182,276,138,[760,900],[1.57,1.78],'x (mm)','T (s)',[760,800,840,880],[1.58,1.64,1.70,1.76],0,2);
      let out=left(21,25,'Hai cách treo · AB = 700 mm',moss,18)+pendulum(92,0,c,p,m,guided)+pendulum(255,1,c,p,m,guided);
      out+=lcd(377,17,177,f(step(m.t*p,.01),2)+' s','Đồng hồ '+axes[c.axis])+lcd(565,17,167,Math.floor(m.N*p)+' / '+m.N,'Chu kỳ trọn');
      out+=left(380,113,'x = '+c.x+' mm',ink,18)+right(730,113,c.wide?'Góc 16°':'Góc 3° · hình ×2',blue,17);
      out+=z.back;
      if(guided){
        for(const x of [820,860]){
          if(!pair(rows,x).every(Boolean))continue;
          const dt=D(rows,x);
          out+=left(x===820?378:564,143,x+' · ΔT '+(dt>0?'+':'')+f(dt,1)+' ms',dt>0?copper:blue,16);
        }
        for(const a of [0,1]){
          const first=by(rows,axes[a]+'820'),second=by(rows,axes[a]+'860');
          if(first&&second)out+=line(z.X(820),z.Y(first.t/20),z.X(860),z.Y(second.t/20),a?copper:blue,2.2,'5 4');
        }
      }
      for(const r of rows)out+=z.point(r.x,r.t/20,r.pivot?copper:blue,r.pivot);
      if(p===1)out+=z.guide(c.x,m.t/m.N,red)+z.point(c.x,m.t/m.N,c.axis?copper:blue,c.axis);
      return out+spot(395,386,blue)+left(408,392,'A',blue,16)+spot(454,386,copper,1)+left(467,392,'B',copper,16)+right(728,392,guided?'G là trọng tâm':'Mỗi điểm biểu thị T = t/N',muted,16);
    },
    watch:'Mốc đếm',
    caption(c,rows,m,p){
      const other=by(rows,axes[1-c.axis]+c.x);
      if(p<1)return 'Một lần qua vị trí cân bằng chỉ là một phần của chu kỳ. Đếm lúc thanh trở về cùng biên. Dùng tốc độ 0,3× để theo dõi từng nhịp.';
      const t=f(m.t,2)+' s cho '+m.N+' chu kỳ quanh '+axes[c.axis]+'. ';
      if(!m.issue&&other){const delta=(m.t-other.t)*(c.axis?-1:1);return t+'Cùng x, tA − tB = '+f(delta,2)+' s. '+(Math.abs(delta)<=.02000001?'Đã gần giao điểm.':'So dấu với đầu kia của khoảng.')}
      return t+'Chấm trên đồ thị thể hiện chu kỳ đơn T = t/N.';
    },
    sketchIntro:'Đánh dấu hai chênh lệch chu kỳ và vị trí mà đường nội suy cắt trục 0.',
    plan(rows){
      const {d1,d2,root}=split(rows);
      return sketch.plan({name:'Giao điểm từ một hiệu có dấu',brief:'Tính ΔT = 1.000(tA − tB)/20 theo mili giây tại hai mốc. Đặt điểm trái, điểm phải và một điểm thứ ba đúng nơi đoạn nối cắt trục ΔT = 0.',
        xr:[810,870],yr:[-15,15],xt:[810,820,830,840,850,860,870],yt:[-15,-10,-5,0,5,10,15],xLabel:'Vị trí x (mm)',yLabel:'TA − TB (ms)',dp:[2,2],delta:[1.1,.65],
        targets:[['Tại x = 820 mm',820,d1],['Tại x = 860 mm',860,d2],['Giao trục',root,0]],
        under:q=>q.trace(()=>0,muted,810,870,3,1.7,'6 4'),
        paths:(q,pts,color,dash)=>pts[0]&&pts[1]?line(q.X(pts[0][0]),q.Y(pts[0][1]),q.X(pts[1][0]),q.Y(pts[1][1]),color,2.3,dash):'',
        why:'Đường nối là xấp xỉ thẳng giữa hai phép đo. Giao điểm ở '+f(root,2)+' mm chỉ dùng để chọn vị trí đo kiểm, vì đường chu kỳ thực có độ cong.'});
    },
    bridge:'Tại 820 và 860 mm, hiệu ΔT = T(A) − T(B) đổi dấu. Nội suy chỉ giúp chọn vị trí. Hãy đối chiếu hai số đo mới tại cùng một vạch mm. Trong mô hình này a = GA và b = GB khác nhau. Nếu hai chu kỳ đúng bằng nhau, định lý trục song song cho I qua G bằng Mab. Chiều dài tương đương khi đó là a + b = AB.',
    formulas:['T = t / N','T² = 4π² I trục / (Mga)','g ≈ 4π² L / T²'],
    errors:'Khoảng cách trục L = (700 ± 1) mm. Đồng hồ có biên ±0,01 s cho mỗi tổng thời gian. Tính biên thiết bị của g ở x kiểm tra, chưa gộp sai khác hai nhịp, biên độ hữu hạn và sai lệch do nội suy.',
    caution:'Bỏ qua ma sát và khối lượng thanh. Chu kỳ dùng quán tính thật của hai khối điểm và hiệu chỉnh biên độ đến bậc bốn theo radian. Hình dao động dùng dạng cosin. Xấp xỉ g chỉ dùng ở gần điểm thuận nghịch với biên độ nhỏ.',
    calc(rows){
      const {d1,d2,root}=split(rows),x=match(rows),[A,B]=pair(rows,x),T=(A.t+B.t)/40,G=4*pi*pi*.7/T**2,Gerr=G*(1/700+2*.01/20/T);
      return {note:'Dùng cặp kiểm tra đầu tiên trong sổ tại x = '+x+' mm với tA = '+f(A.t,2)+' s và tB = '+f(B.t,2)+' s. Lấy trung bình hai chu kỳ và dùng π của máy tính. ΔT trên đồ thị là hiệu có dấu giữa hai chu kỳ, còn biên thiết bị của T là một số không âm.',tasks:[
        task('ΔT tại x = 820 mm',d1,'ms',2,'Lấy tA trừ tB trước khi chia 20 rồi đổi giây sang mili giây.','Chênh thời gian tổng là '+f(d1/50,2)+' s. Nhân với 1.000/20.'),
        task('x* từ hai đầu khoảng',root,'mm',2,'Nội suy tuyến tính theo hiệu hai chu kỳ có dấu.','ΔT trái = '+f(d1,2)+' ms, phải = '+f(d2,2)+' ms. Từ 820 đi thêm 40Δ trái/(Δ trái − Δ phải).'),
        task('T chung ước lượng',T,'s',5,'Cộng hai tổng thời gian đo kiểm và chia tổng số chu kỳ.','Hai lần đo có 40 chu kỳ trong '+f(A.t+B.t,2)+' s.'),
        task('Gia tốc trọng trường',G,'m/s²',4,'Đổi 700 mm thành mét, dùng T chung.','4π² × 0,700 / '+f(T,5)+'².'),
        task('Biên thiết bị của g',Gerr,'m/s²',4,'Lấy Δg/g ≈ ΔL/L + 2ΔT thiết bị/T.','Biên T chung từ hai đồng hồ là (0,01 + 0,01)/40 = 0,00050 s. Cộng hai phần tương đối rồi nhân với g.')
      ],summary:'g theo mô hình góc nhỏ xấp xỉ ('+f(G,3)+' ± '+f(Gerr,3)+') m/s² với biên dụng cụ.',check:'Độ lệch hai nhịp ở lần kiểm tra là '+f(Math.abs(A.t-B.t)*50,2)+' ms. Đây là một dấu hiệu kiểm tra điều kiện thuận nghịch, cần báo riêng.'};
    },
    journal:'Hai đường chu kỳ có cần cắt nhau đúng ở x* nội suy không? Đưa một lý do phải đo kiểm lại.',
    refs:[refs.kat,book(1,'15-4-pendulums','Chu kỳ con lắc vật lý')]
  });

})();


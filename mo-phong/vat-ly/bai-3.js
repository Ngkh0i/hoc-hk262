'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const weights=[.2394,.2382],names=['A','B'],radius=.0125,F=.11,I=.00175;
  const source=(rows,key='A500')=>by(rows,key);
  const force=row=>row.mass*g*(row.h-row.up)/(row.h+row.up);
  const inertia=(mass,r,h1,h2,t)=>r**2*mass*(g*t*t*h2/(h1*(h1+h2))-1);
  const findI=r=>inertia(r.mass,radius,r.h*.001,r.up*.001,r.t);
  function wheel(a){
    const cx=157,cy=163;
    let out=circ(cx,cy,90,steel,ink,2.8)+circ(cx,cy,78,pale,muted)+circ(cx,cy,66,'none',edge,1.5);
    out+=rep(6,i=>rot(i*60,cx,cy,rect(cx-8,cy-78,16,67,plate,muted,4)+screw(cx,cy-82,4)));
    out+=circ(cx,cy,25,brass,copper,2)+circ(cx,cy,16,steel,ink)+screw(cx,cy,7)+line(cx,cy-28,cx,cy-78,red,4);
    return rot(a,cx,cy,out);
  }
  function current(m,p){
    const time=p*m.total,down=time<=m.down,dur=time-m.down;
    const x=down?m.h*(time/m.down)**2:m.h+m.up*(1-((m.ascend-dur)/m.ascend)**2);
    return {time,down,x,height:Math.abs(m.h-x)};
  }
  add(3,{
    name:'Mômen quán tính và ma sát ổ trục',short:'Quán tính quay',
    aim:'Quả nặng kéo bánh xe quay rồi được cuốn lên lại. Phần độ cao bị hụt cho biết lực cản, còn thời gian đi xuống giúp tách quán tính của bánh xe.',
    kit:'Bánh xe có đường kính trục quấn dây 25,00 mm. Hai quả A và B lần lượt có khối lượng 239,4 g và 238,2 g. Thước đứng lấy mốc 0 ở điểm thấp nhất.',
    caution:'Mô hình dây nhẹ không trượt, trục có mômen cản không đổi. Khi đổi chiều chuyển động của quả nặng, bỏ qua hao hụt tức thời. Bánh vẫn quay theo chiều cũ. Trên hình, hai nhánh dây lúc nhả và cuốn được quy về cùng một đường dẫn.',
    controls:[choice('mass','Quả nặng',names),range('h','Độ cao ban đầu h₁',300,650,10,500,'mm'),choice('clock','Dừng đồng hồ tại',['Điểm thấp nhất','Đỉnh hồi lên'])],
    pre:options('Lực cản sinh công âm trên phần đường nào?', ['Chỉ phần đi xuống','Tổng đường xuống và lên','Chỉ đoạn hụt độ cao'],1,'Ở cả hai chặng, bánh xe đều quay ngược chiều mômen cản. Đường chịu cản là h₁ + h₂.'),
    post:options('Nếu dùng tổng thời gian cả hai chặng thay cho thời gian rơi, I tính ra sẽ ra sao?', ['Nhỏ hơn vì chặng dài hơn','Giữ nguyên vì cùng h₁','Lớn hơn vì a tính quá nhỏ'],2,'a = 2h₁/t² áp dụng từ nghỉ tới đáy. Đưa thời gian lớn hơn vào đó làm a giảm và phần (mg − F)/a tăng.'),
    goals:rows=>[['A',500],['B',500],['A',600]].map(([w,h])=>goal('Quả '+w+' từ '+h+' mm','Đặt '+w+', h₁ = '+h+' mm và chọn dừng đồng hồ ở điểm thấp nhất. Theo dõi thêm chặng hồi lên để đọc h₂.',source(rows,w+h))),
    columns:['Quả','m (g)','h₁ (mm)','t xuống (s)','h₂ (mm)'],
    test(c){
      const mass=weights[c.mass],h=c.h,a=(mass*g-F)/(mass+I/radius**2),down=Math.sqrt(2*h/1000/a);
      const up=h*(mass*g-F)/(mass*g+F),ascend=down*up/h,total=down+ascend,t=step(c.clock?total:down,.001),H=step(up);
      return {mass,h,a,down,up,ascend,total,t,H,duration:4700,action:'Thả quả '+names[c.mass],tip:'Đọc h₂ từ gốc dưới. Con số thời gian phải thuộc đúng đoạn chuyển động nhanh dần.',
        issue:c.clock?'Đồng hồ đang tính cả đường đi lên. Hãy chọn dừng ở điểm thấp nhất để suy gia tốc khi đi xuống.':'',
        row:{key:names[c.mass]+h,mass,h,t,up:H,cells:[names[c.mass],f(mass*1000,1),h,f(t,3),H]},
        read:[task('Thời gian đến đáy',t,'s',3,'Đọc đồng hồ sau khi vật qua đáy.','Đồng hồ giữ số sau điểm đổi chiều.'),
          task('Chiều cao hồi lên h₂',H,'mm',0,'Dùng mũi chỉ đỏ ở hình phóng đại. Mỗi vạch cách 1 mm.','Gốc 0 đặt ở đáy. Chưa lấy hiệu hai độ cao ở bước này.')]};
    },
    draw(c,rows,m,p,guide){
      const z=current(m,p),Y=h=>345-.435*h,y=Y(z.height),y0=Y(m.h),y2=Y(m.H);
      let img=left(24,31,'Trục quấn dây',moss,19)+rect(137,156,35,152,steel,muted)+feet(69,304,177)+wheel(-z.x/1000/radius*180/pi)+
        left(47,365,'d trục = 25,00 mm',ink,17)+left(47,390,'r = d trục / 2',muted,16);
      img+=path('M182 163V41H302V'+n(y-12),copper,2.7)+circ(182,41,7,steel,ink)+circ(302,41,7,steel,ink);
      img+=rect(276,y-12,52,30,brass,copper,4)+txt(302,y+10,names[c.mass],ink,19)+line(328,y,358,y,red,3);
      img+=rect(359,52,57,297,sand,muted,2)+rep(66,i=>{
        const a=Y(i*10);
        return line(359,a,i%5?367:375,a,muted,1.25)+(i%10?'':left(378,a+5,i*10,ink,15));
      })+txt(389,378,'mm',ink,17);
      img+=line(254,345,359,345,ink,2)+line(416,345,428,345,ink,2)+line(263,y0,359,y0,blue,1.7,'5 4');
      if(guide)img+=sizeV(435,y0,345,'h₁',blue);
      if(!z.down)img+=line(256,y2,359,y2,red,1.6,'4 5');
      img+=lcd(492,19,233,f(step(c.clock?z.time:Math.min(z.time,m.down),.001),3)+' s',c.clock?'Tổng hai chặng':'Chặng xuống');
      img+=badge(492,101,233,p===1?'Đỉnh hồi lên':z.down?'Đang đi xuống':'Đang đi lên',p===1?red:moss);
      img+=panel(487,151,242,243)+txt(608,179,'Thước tại đỉnh hồi',blue,17);
      const k=Math.round(m.H/10)*10;
      if(p===1||(!z.down&&Math.abs(z.height-m.H)<10)){
        img+=rect(579,194,113,160,sand,muted,2)+rep(21,i=>{
          const a=k+10-i,j=204+7*i;
          return line(579,j,a%5?594:611,j,ink,1.6)+(a%5?'':left(620,j+5,a,ink,16));
        });
        const yp=274+(k-step(z.height))*7;
        if(yp>190&&yp<357)img+=arrow(519,yp,578,yp,red,3.2)+left(513,yp-11,'h₂',red,18);
      }else img+=txt(608,271,'Chờ vật hồi lên',muted,17);
      return img+txt(608,379,'Mỗi vạch là 1 mm',muted,16);
    },
    watch:'Hai mốc dừng',
    caption(c,rows,m,p){
      const z=current(m,p);
      if(p===1)return 'Đỉnh hồi lên ở '+m.H+' mm. '+(c.clock?'Đồng hồ đã ghi toàn hành trình.':'Đồng hồ chỉ giữ '+f(m.t,3)+' s của chặng xuống.');
      return z.down?'Thế năng giảm. Vật có động năng tịnh tiến và bánh xe có động năng quay. Dấu đỏ trên vành giúp theo dõi góc quay.':'Vật đi lên, bánh vẫn quay cùng chiều. Đợi đến khi vật dừng mới lấy số đọc h₂.';
    },
    sketchIntro:'Từ h₁ và h₂, dựng quan hệ năng lượng hao hụt theo tổng quãng đường.',
    plan(rows){
      const toPoint=r=>[(r.h+r.up)*.001,r.mass*g*(r.h-r.up)];
      const one=toPoint(source(rows)),two=toPoint(source(rows,'A600'));
      return sketch.plan({name:'Công cản và quãng đường',brief:'Đặt gốc, rồi hai mốc của quả A ứng với h₁ bằng 500 và 600 mm. Trục x là (h₁+h₂) theo mét. Trục y là mg(h₁−h₂) theo mJ. Dùng m theo kg và chênh cao theo mm để ra mJ.',
        xr:[0,1.3],yr:[0,150],xt:[0,.2,.4,.6,.8,1,1.2],yt:[0,30,60,90,120,150],xLabel:'Tổng đường đi (m)',yLabel:'Năng lượng hao hụt (mJ)',dp:[3,1],delta:[.023,3.6],
        targets:[['Gốc',0,0],['A · 500 mm',...one],['A · 600 mm',...two]],
        why:'Từng điểm với gốc tạo một độ dốc theo mJ/m, tức mN. Hai độ dốc gần bằng nhau phù hợp với giả thiết cản quy đổi gần như không đổi.'});
    },
    bridge:'Xét hai đầu toàn hành trình khi động năng bằng 0 để tìm phần thế năng đã mất. Sau đó tách chặng đi xuống từ nghỉ để tìm gia tốc, rồi suy quán tính quay.',
    formulas:['F = mg(h₁ − h₂)/(h₁ + h₂)','a = 2h₁/t²','I = r²[(mg − F)/a − m]','|M cản| = Fr'],
    errors:'m có biên ±0,1 g, hai độ cao mỗi số ±1 mm, đồng hồ ±0,001 s. Đường kính d của trục có biên ±0,02 mm nên r có biên ±0,01 mm. Giữ g cố định trong bước tính biên này.',
    calc(rows){
      const r=source(rows),a=.002*r.h/r.t**2,F1=force(r),I1=findI(r),q=radius*F1*1000;
      const budget=bound(inertia,[['m',r.mass,.0001],['r',radius,.00001],['h₁',r.h*.001,.001],['h₂',r.up*.001,.001],['t',r.t,.001]]);
      return {note:'Tính chi tiết cho quả A với h₁ = 500 mm. Dùng hai dòng còn lại để kiểm tra chéo.',
        boundStep:{title:'Vì sao chỉ tính một đóng góp của h₁?',budget,d:9,
          text:'Cùng h₁ được dùng để tìm lực cản F và gia tốc a. Giữ nó là một số đo gốc. Từ phương trình năng lượng, mg − F = 2mgh₂/(h₁ + h₂). Chia cho a = 2h₁/t² rồi thay vào biểu thức I.',
          eq:'I = mr²[gt²h₂ / (h₁(h₁ + h₂)) − 1]',
          link:'Dùng mét và giây. Mỗi lần xét một biên, cho số đo ấy thay đổi ở mọi chỗ nó xuất hiện. Với r = d/2, Δr bằng một nửa Δd.'},
        tasks:[
        task('Lực cản quy đổi',F1,'N',4,'Độ hụt chiều cao ở tử số. Tổng đường đi ở mẫu số.','Lấy 0,2394 × 9,810 × '+(r.h-r.up)+' / '+(r.h+r.up)+'.'),
        task('Mômen cản theo độ lớn',q,'mN·m',4,'Nhân lực với bán kính trục dây. 1 N·mm = 1 mN·m.','Dùng r = 12,50 mm và F = '+f(F1,6)+' N.'),
        task('Gia tốc đi xuống',a,'m/s²',5,'Thời gian chỉ thuộc chặng xuống.','Từ nghỉ, 2h₁ = 1,000 m. Chia cho '+f(r.t,3)+'² s².'),
        task('Mômen quán tính',I1,'kg·m²',7,'Trừ khối lượng của quả trước khi nhân r².','Dùng r = 0,01250 m. Tính 0,01250² × [(0,2394 × 9,810 − '+f(F1,6)+') / '+f(a,6)+' − 0,2394].'),
        task('Biên bậc nhất của I',budget.value,'kg·m²',8,'Thu gọn I = r²m[gt²h₂/(h₁(h₁+h₂)) − 1]. Cách này tính h₁ một lần dù h₁ có trong cả F và a.','Đóng góp theo kg·m². '+budgetText(budget,9)+'.')
      ],summary:'I ≈ ('+f(I1,7)+' ± '+f(budget.value,7)+') kg·m².',check:'B ở 500 mm cho '+f(findI(source(rows,'B500')),7)+' kg·m². A ở 600 mm cho '+f(findI(source(rows,'A600')),7)+' kg·m². Sai khác nhỏ có thể do làm tròn độ cao và thời gian.'};
    },
    journal:'Tách hai lập luận năng lượng và chuyển động. Kiểm tra tính ổn định của I khi đổi quả và đổi độ cao.',
    refs:[refs.fly,book(1,'10-7-newtons-second-law-for-rotation','Phương trình chuyển động quay')]
  });

})();


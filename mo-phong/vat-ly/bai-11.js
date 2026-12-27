'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const Ms=[.50,.75],Fres=.04,l=.04,v0=.30;
  const key=(mass,F)=>'g'+mass+'-'+Math.round(F*100);
  const values=r=>({v1:l/r.a1,v2:l/r.a2,a:l*(1/r.a2-1/r.a1)/(r.t2-r.t1)});
  const need=(rows,m,F)=>by(rows,key(m,F));
  function measure(acc,x){
    const time=y=>2*y/(v0+Math.sqrt(v0*v0+2*acc*y));
    const start=time(x-l/2),stop=time(x+l/2);
    return {start,stop,duration:step(stop-start,.0001),mid:step((start+stop)/2,.0001)};
  }
  function gate(x,y,blocked,label,guide){
    return rect(x-8,y-45,16,112,steel,muted)+rect(x-23,y-68,46,30,ink,ink)+
      line(x,y-35,x,y+18,blocked?red:sea,blocked?3:2,'3 5')+circ(x,y-52,6,blocked?gold:'#c5f6de',bg,1)+
      txt(x,y-80,label,blue,19)+(guide?txt(x,y+115,blocked?'Đang chắn':'Thông',blocked?red:moss,16):'');
  }
  add(11,{
    name:'Xe trượt đệm khí và định luật Newton',short:'Xe đệm khí',
    aim:'Một cờ chắn qua hai cổng. Cả hai đồng hồ đều có đơn vị thời gian nhưng chỉ một loại số dùng để tìm tốc độ.',
    kit:'Xe mang cờ dài 40,0 mm. Hai cổng đặt ở 0,250 và 0,750 m. Tốc độ ban đầu 0,30 m/s. Mỗi cổng lưu thời lượng bị chắn τ và thời điểm giữa khoảng chắn t tính từ lúc bắt đầu.',
    caution:'Trong mỗi lượt, độ lớn của từng lực được giữ không đổi theo thời gian. Lực cản ngược chiều chuyển động. Khi lực kéo thắng lực cản, xe nhanh dần. Khi hai lực cân bằng, xe đang chạy tiếp tục đi đều. Hãy dùng đồ thị a theo F để ước lượng lực cản chung cho các lượt. Các đồng hồ đều là mô phỏng.',
    controls:[choice('m','Tổng khối lượng',['0,50 kg','0,75 kg']),range('F','Lực kéo ngang',.04,.44,.05,.14,'N'),
      choice('time','Đọc thời điểm',['Giữa khoảng chắn','Bắt đầu chắn'])],
    pre:options('Từ chiều dài cờ ℓ và thời lượng chắn τ, tỉ số ℓ/τ cho đại lượng nào?', ['Gia tốc ngay đầu cổng','Tốc độ trung bình lúc cờ qua cổng','Thời điểm xe tới cổng'],1,'Với vận tốc tuyến tính theo thời gian, tốc độ trung bình trong khoảng bằng tốc độ tại trung điểm thời gian.'),
    post:options('Khi xét riêng xe, lực của xe tác dụng lên bộ kéo có nằm trong tổng lực lên xe không?', ['Có, vì hai lực bằng nhau','Có, để tổng lực bằng 0','Không, lực đó đặt lên một vật khác'],2,'Cặp lực theo định luật III tác dụng lên hai vật khác nhau. Chọn xe làm hệ thì chỉ cộng lực đặt lên xe.'),
    goals:rows=>[[0,.14],[0,.24],[0,.34],[1,.24]].map(([i,F])=>goal(f(Ms[i],2)+' kg · '+f(F,2)+' N','Chọn tổng khối lượng '+f(Ms[i],2)+' kg và lực kéo '+f(F,2)+' N. Để đồng hồ lấy trung điểm thời gian rồi ghi cả hai cổng.',need(rows,i,F))),
    columns:['M (kg)','F (N)','τ₁ (ms)','t₁ (s)','τ₂ (ms)','t₂ (s)'],
    test(c){
      const M=Ms[c.m],a=(c.F-Fres)/M,A=measure(a,.25),B=measure(a,.75),end=measure(a,.92).start;
      const t1=c.time?step(A.start,.0001):A.mid,t2=c.time?step(B.start,.0001):B.mid;
      return {M,a,A,B,t1,t2,end,action:'Cho xe qua hai cổng',duration:4900,
        issue:c.time?'Đang đọc thời điểm bắt đầu. Số ℓ/τ được gán cho trung điểm thời gian khi gia tốc không đổi. Chọn Giữa khoảng chắn.':'',
        tip:'Ô lớn cho thời lượng chắn τ theo mili giây. Dòng dưới là thời điểm t theo giây. Giảm dần lực kéo và so hai thời lượng chắn. Dấu hiệu nào cho biết xe đi đều?',
        row:{key:key(c.m,c.F),M,F:c.F,a1:A.duration,a2:B.duration,t1,t2,cells:[f(M,2),f(c.F,2),f(A.duration*1000,1),f(t1,4),f(B.duration*1000,1),f(t2,4)]},
        read:[task('Thời lượng chắn τ₁',A.duration*1000,'ms',1,'Đọc dòng lớn ở cổng 1.','Khoảng chắn ngắn hơn thời gian từ lúc bắt đầu đến cổng.'),
          task('Thời điểm t₁',t1,'s',4,'Dòng nhỏ ở cổng 1 tính bằng giây.','Thời điểm giữa khoảng chắn bằng trung bình lúc bắt đầu và kết thúc chắn.'),
          task('Thời lượng chắn τ₂',B.duration*1000,'ms',1,'Đọc dòng lớn ở cổng 2.','Khi xe nhanh lên, cờ cùng chiều dài che cổng ngắn hơn.'),
          task('Thời điểm t₂',t2,'s',4,'Dùng thời điểm của cùng cổng 2.','Đây là hoành độ dùng cho vận tốc thứ hai.')]};
    },
    draw(c,rows,m,p,guide){
      const t=p*m.end,z=v0*t+.5*m.a*t*t,X=x=>79+641*x,x=X(z),Y=123;
      let s=left(24,29,'Cờ chắn 40,0 mm',moss,18)+right(738,29,'M = '+f(m.M,2)+' kg',blue,17);
      s+=rect(31,182,697,26,steel,ink)+rep(35,i=>circ(40+i*19.8,195,2.5,muted,'none'))+feet(27,209,143)+feet(585,209,143);
      s+=gate(X(.25),Y,t>=m.A.start&&t<=m.A.stop,'Cổng 1',guide)+gate(X(.75),Y,t>=m.B.start&&t<=m.B.stop,'Cổng 2',guide);
      s+=rect(x-39,144,78,31,plate,ink,5)+screw(x-29,159,4)+screw(x+29,159,4)+rect(x-12.82,96,25.64,48,ink,blue,2);
      if(c.m)s+=rect(x-38,133,76,12,brass,copper,3);
      s+=rep(5,i=>line(x-31+i*15.5,176,x-31+i*15.5,181,sea,2));
      if(guide){
        const h=385,w=c.F*210;
        s+=arrow(h,42,h+w,42,moss,3.2)+arrow(h,42,h-Fres*210,42,red,3.2)+circ(h,42,3,ink,ink)+
          right(h-15,47,'Cản',red,16)+left(h+w+8,47,'Kéo',moss,16);
      }
      s+=line(80,255,681,255,edge,1.5)+rep(10,i=>line(X(i/10),251,X(i/10),261,muted,1.3));
      s+=rep(2,i=>{
        const q=i?m.B:m.A,finished=t>=q.stop,mid=i?m.t2:m.t1;
        const current=Math.max(0,t-q.start),elapsed=finished?q.duration:current;
        return lcd(i?504:30,295,225,t<q.start?'—':f(elapsed*1000,1)+' ms',finished?'t'+(i?'₂':'₁')+' = '+f(mid,4)+' s':'Cổng '+(i+1));
      });
      return s+lcd(276,295,207,f(t,4)+' s','Thời gian từ đầu')+txt(379,393,'Lực kéo '+f(c.F,2)+' N · mỗi vạch ngang cách nhau 0,10 m',muted,16);
    },
    watch:'Cờ đen và hai đồng hồ',
    caption(c,rows,m,p){
      const t=p*m.end;
      if(t<m.A.start)return m.a===0?'Hai lực ngang cân bằng. Xe giữ tốc độ ban đầu 0,30 m/s. Hãy kiểm tra bằng hai cổng.':'Lực kéo '+f(c.F,2)+' N thắng lực cản. Hợp lực cùng chiều vận tốc làm xe nhanh dần.';
      if(t<m.A.stop||t>=m.B.start&&t<m.B.stop)return 'Tâm cờ đang lướt qua cổng. Bộ đếm τ dừng khi mép sau vừa qua.';
      if(t<m.B.start)return 'Cổng 1 đã giữ thời lượng và thời điểm. Thời gian giữa hai cổng vẫn tiếp tục trôi.';
      return 'Hai thời lượng chắn là '+f(m.A.duration*1000,1)+' và '+f(m.B.duration*1000,1)+' ms. '+(m.a>0?'Cờ qua cổng 2 nhanh hơn.':'Hai thời lượng gần như giống nhau, phù hợp chuyển động đều.');
    },
    sketchIntro:'Tính gia tốc ở ba lực kéo rồi dựng đường a theo F. So vị trí điểm của xe nặng hơn.',
    plan(rows){
      const pts=[.14,.24,.34].map(F=>[F,values(need(rows,0,F)).a]),fit=linear(pts);
      return sketch.plan({name:'Gia tốc và lực kéo',brief:'Tính v = 0,040/τ với τ theo giây. Lấy hiệu hai vận tốc chia cho t₂ − t₁. Đặt lần lượt ba điểm của xe 0,50 kg và một điểm của xe 0,75 kg.',
        xr:[0,.4],yr:[-.1,.8],xt:[0,.1,.2,.3,.4],yt:[0,.2,.4,.6,.8],xLabel:'F kéo (N)',yLabel:'a (m/s²)',dp:[3,3],delta:[.008,.02],mode:'dots',
        targets:[...pts.map(([F,a])=>['Xe nhẹ · '+f(F,2)+' N',F,a]),['Xe nặng · 0,24 N',.24,values(need(rows,1,.24)).a]],
        under:q=>q.trace(()=>0,edge,0,.4,2,1.4,'5 4'),model:q=>q.trace(F=>fit.slope*F+fit.b,moss,0,.4),
        why:'Đường khớp chỉ dùng ba điểm xe nhẹ. Giao với trục F gần '+f(-fit.b/fit.slope,3)+' N cho lực cản còn lại. Xe nặng có gia tốc nhỏ hơn với cùng lực kéo.'});
    },
    bridge:'Tính vận tốc từ thời lượng chắn rồi gắn nó với thời điểm giữa khoảng chắn. Chỉ cộng các lực đặt lên xe. Lực xe kéo ngược bộ kéo đặt lên bộ kéo, vì vậy nó không triệt tiêu lực kéo trên xe. Khi giữ khối lượng cố định, đồ thị a theo lực kéo cho biết lực cản.',
    formulas:['vᵢ = ℓ / τᵢ','a = (v₂ − v₁)/(t₂ − t₁)','a = F kéo/M − F cản/M'],
    errors:'Ở mô hình này, chiều dài cờ 40,0 ± 0,1 mm. Mỗi thời lượng τ có biên ±0,1 ms. Xét riêng biên vận tốc ở cổng 1. Gốc thời gian không tham gia phép chia ℓ/τ.',
    calc(rows){
      const r=need(rows,0,.24),v=values(r),delta=v.v1*(.1/40+.0001/r.a1);
      const v0=values(need(rows,0,.14)).a,v1=values(need(rows,0,.34)).a,slope=(v1-v0)/.20,heavy=values(need(rows,1,.24)).a;
      return {note:'Dùng xe 0,50 kg tại F = 0,24 N để tính vận tốc. Lấy hai lực biên 0,14 N và 0,34 N để ước lượng độ dốc theo hai điểm.',tasks:[
        task('Tốc độ ở cổng 1',v.v1,'m/s',4,'Có thể chia trực tiếp 40,0 mm cho τ theo ms, vì mm/ms = m/s.','40,0 / '+f(1000*r.a1,1)+'.'),
        task('Tốc độ ở cổng 2',v.v2,'m/s',4,'Cùng chiều dài cờ, thời lượng đổi theo tốc độ.','40,0 / '+f(1000*r.a2,1)+'.'),
        task('Gia tốc lượt 0,24 N',v.a,'m/s²',4,'Trừ hai vận tốc và chia cho khoảng giữa hai thời điểm.','Δt = '+f(r.t2,4)+' − '+f(r.t1,4)+' = '+f(r.t2-r.t1,4)+' s.'),
        task('Biên tốc độ ở cổng 1',delta,'m/s',5,'Δv/v ≈ Δℓ/ℓ + Δτ/τ.','Nhân v₁ với (0,1/40,0 + 0,1/'+f(1000*r.a1,1)+').'),
        task('Khối lượng từ độ dốc',1/slope,'kg',4,'Độ dốc a theo F bằng 1/M.','M ≈ (0,34 − 0,14) / ('+f(v1,6)+' − '+f(v0,6)+').'),
        task('Lực cản từ hai điểm biên',.14-v0/slope,'N',4,'Dùng M vừa ước lượng, thay lại một trong hai điểm biên.','F cản ≈ 0,14 − M × '+f(v0,6)+'.')
      ],summary:'M suy từ hai lực biên xấp xỉ '+f(1/slope,3)+' kg. Lực cản ước lượng '+f(.14-v0/slope,4)+' N.',check:'Ở 0,24 N, xe 0,75 kg cho a ≈ '+f(heavy,4)+' m/s². Tỉ số gia tốc xe nhẹ/xe nặng là '+f(v.a/heavy,3)+', gần tỉ số khối lượng đảo.'};
    },
    journal:'Giải thích tại sao τ và t không thể đổi chỗ. Khi tăng khối lượng, đại lượng nào trên đồ thị a theo lực kéo thay đổi?',
    refs:[book(1,'5-3-newtons-second-law','Định luật II Newton'),book(1,'5-7-drawing-free-body-diagrams','Sơ đồ lực')]
  });

})();


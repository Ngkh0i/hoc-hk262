'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const names=['Bi nhỏ','Bi lớn'],masses=[1.04,2.08],ds=[6.32,7.96],D=34.82,rhol=1260,eta=8.2;
  const factor=x=>1-2.10444*x+2.08877*x**3-.94813*x**5;
  const density=(m,d)=>6*m/(pi*d**3);
  const visc=(m,d,t,l)=>(density(m,d)-rhol)*g*d*d*t/(18*l);
  const relation=(rows,i)=>by(rows,'d'+i).d*.001;
  function panme(c,m,p,guide){
    const v=step(m.d+1.2*(1-p),.01),k=Math.floor(v*2+1e-6),mark=Math.round(v*100)-k*50;
    let s=left(24,32,'Panme · bước vít 0,50 mm',moss,20);
    s+=path('M74 114V177C74 295 288 295 288 179V117','#31444b',34)+path('M74 114V177C74 295 288 295 288 179V117',sea,27);
    s+=rect(48,99,54,31,steel,ink)+rect(89,104,25,20,plate,muted,2);
    const len=m.d*13.5,slide=16.2*(1-p),r=114+len+slide;
    s+=circ(114+len/2,114,len/2,ball,ink,2)+rect(r,104,323+slide-r,20,steel,ink,1)+rect(260,90,58,48,plate,ink)+
      rect(310+slide,80,77,68,brass,ink,5)+rect(326+slide,80,61,68,'url(#khia)',copper,4);
    s+=txt(184,303,names[c.size]+' · '+f(m.mass,2)+' g',blue,18)+txt(184,331,p===1?'Hai mặt vừa chạm bi':'Trục vít tiến tới bi',muted,16);
    const edgeX=563+(v-m.d)*55;
    s+=panel(414,33,327,332)+txt(577,62,'Ống chuẩn và ống quay',blue,18);
    s+=rect(430,137,edgeX-424,103,plate,muted,4)+line(434,190,edgeX+7,190,ink,2.3);
    s+=rep(5,j=>{
      const a=k-4+j,x=edgeX-(v-.5*a)*55;
      if(x<435)return '';
      return line(x,190,x,a%2?218:163,ink,2)+(a%2?'':txt(x,155,a/2,ink,16));
    });
    s+=path(`M${edgeX} 105l47 -15h64v207h-64l-47 -20Z`,ink,1.8,steel);
    s+=rep(13,i=>{
      const v=(mark+6-i+50)%50,y=190+13*(i-6);
      return line(edgeX,y,edgeX+(v%5?24:44),y,i===6&&guide?red:ink,i===6?2.8:1.4)+
        (v%5?'':left(edgeX+51,y+6,v,ink,16));
    });
    if(guide)s+=arrow(491,257,edgeX-55*(v-Math.floor(v-.5)-.5),221,moss,2)+right(486,267,'0,5',moss,16)+
      arrow(edgeX+93,190,edgeX+59,190,red,2);
    s+=txt(577,328,'50 vạch mỗi vòng',moss,18)+txt(577,350,'d = 0,5k + 0,01m (mm)',muted,16);
    return s+badge(57,361,633,'Đọc vạch thân còn lộ, sau đó tìm vạch ống quay ngang đường chuẩn.',moss,pale,16);
  }
  function timeAt(m,p){
    return p<.18?6*m.tau*p/.18:6*m.tau+(m.full-6*m.tau)*(p-.18)/.82;
  }
  function falling(c,m,p,guide){
    const time=timeAt(m,p),frac=1-Math.exp(-time/m.tau),z=m.v*(time-m.tau*frac)*1000,y=53+z*1.32;
    const width=c.wall?46:120;
    let s=left(23,28,c.wall?'Ống · D = 34,82 mm':'Môi trường rộng',moss,17);
    s+=rect(127-width/2,37,width,304,glass,muted,7)+ell(127,39,width/2,5,glass,blue)+
      rect(130-width/2,48,width-6,280,'#dae4c6','none',4)+ell(127,48,width/2-3,4,'#d4e6be',moss);
    s+=rep(3,i=>{
      const k=40+i*60,a=53+k*1.32;
      return line(44,a,212,a,p===1?muted:blue,1.7,'4 4')+right(36,a+6,'ABC'[i],blue,18)+left(220,a+6,k+' mm',muted,16);
    });
    s+=circ(127,y,m.d*.66,ball,ink,1.4)+arrow(119-width/2,y+16,119-width/2,y+16+frac*28,blue,2.2);
    if(guide)s+=line(136,y,302,148,edge,1.2,'4 6');
    s+=panel(307,16,196,337,pale)+txt(405,44,'Lực tác dụng',moss,18);
    const R=m.gweight/Math.max(.01,m.gweight),weight=115*R,buoy=weight*m.lift/m.gweight,drag=(weight-buoy)*frac;
    s+=circ(405,166,32,ball,ink)+arrow(405,166,405,166+weight,red,3.8)+arrow(388,166,388,166-buoy,blue,3.6)+arrow(421,166,421,166-drag,moss,3.6);
    s+=left(420,284,'P',red,19)+right(377,152-buoy,'FA',blue,18)+left(431,163-drag,'Fc',moss,18);
    s+=txt(405,328,p<.18?'Giai đoạn đầu':'Gần như đều',muted,16);
    const showT=i=>f(step(clamp(time-(.04+i*.06)/m.v-m.tau,0,.06/m.v),.001),3)+' s';
    s+=lcd(526,41,207,showT(0),'A → B')+lcd(526,119,207,showT(1),'B → C');
    s+=left(530,224,'Vận tốc tức thời',moss,17)+rect(530,240,190,16,'#e1e8e7')+rect(530,240,190*frac,16,sea)+
      left(530,280,'0',muted,15)+right(718,280,'v giới hạn',muted,15)+txt(625,325,'ρ lỏng = 1.260 kg/m³',ink,17);
    return s+badge(26,363,708,p<.18?'Đã kéo dài 6 hằng số thời gian đầu tiên để thấy lực cản tăng.':'Tâm bi qua mỗi cặp mốc cách nhau 60 mm. Đồng hồ giữ số khi đã qua mốc cuối.',blue,lilac,16);
  }
  add(5,{
    name:'Độ nhớt từ chuyển động của viên bi',short:'Độ nhớt Stokes',
    aim:'Một viên bi vẫn rơi nhưng ba lực đã cân bằng. Hãy tìm tốc độ ấy, rồi xem vì sao đổi đường kính ống có thể làm độ nhớt tính được thay đổi.',
    kit:'Hai bi có khối lượng 1,04 g và 2,08 g. Đường kính ống 34,82 mm. Nhiệt độ mô hình cố định 30 °C. Chất lỏng giả định có khối lượng riêng 1.260 kg/m³. Môi trường rộng mô phỏng giới hạn thành ống ở xa.',
    caution:'Dùng mô hình Stokes cho bi cầu ở Reynolds nhỏ. Ống hữu hạn dùng xấp xỉ Faxén cho bi đi dọc trục và xa hai đầu. Trong giai đoạn đầu chỉ mô tả quán tính viên bi và lực cản tuyến tính, bỏ qua quán tính chất lỏng kéo theo.',
    controls:[choice('mode','Dụng cụ',['Panme','Cột chất lỏng']),choice('size','Viên bi',names),choice('wall','Miền rơi',['Rộng','Ống 34,82 mm'],0,c=>!!c.mode)],
    pre:options('Khi bi đã rơi đều, lực cản nhớt bằng gì?', ['Trọng lượng cộng lực đẩy','Toàn bộ trọng lượng','Trọng lượng trừ lực đẩy'],2,'Cả lực đẩy và lực cản đều hướng lên khi bi chìm. Tổng hai lực cân bằng trọng lượng.'),
    post:options('Lấy tốc độ trong ống hẹp thế vào công thức Stokes của miền vô hạn mà không hiệu chỉnh sẽ dẫn đến gì?', ['Độ nhớt biểu kiến cao hơn','Độ nhớt biểu kiến thấp hơn','Không đổi vì chất lỏng giống nhau'],0,'Thành ống hạ vận tốc giới hạn. Ở cùng bi, độ nhớt suy theo mô hình rộng tỉ lệ nghịch tốc độ.'),
    goals(rows){
      return [0,1].map(i=>goal('Đo đường kính '+names[i].toLowerCase(),'Chọn Panme và '+names[i]+'. Kiểm tra vạch nửa milimét trên thân trước khi đọc ống quay.',by(rows,'d'+i))).concat(
        [[0,0],[1,0],[0,1]].map(([i,w])=>goal(names[i]+(w?' trong ống':' ở miền rộng'),'Chọn Cột chất lỏng, '+names[i]+' và '+(w?'ống 34,82 mm':'Rộng')+'. Ghi thời gian riêng của hai đoạn.',by(rows,'v'+i+w))));
    },
    columns:['Bi','Tình huống','m (g)','d (mm)','tAB (s)','tBC (s)'],
    test(c){
      const d=ds[c.size],mass=masses[c.size],kg=mass*.001,dm=d*.001,vol=pi*dm**3/6,gweight=kg*g,lift=rhol*vol*g;
      const beta=c.wall?factor(d/D):1,tau=kg*beta/(3*pi*eta*dm),v=(gweight-lift)*tau/kg,full=.19/v+tau,t=step(.06/v,.001);
      const field=c.mode?[task('Thời gian A → B',t,'s',3,'Đồng hồ thứ nhất chỉ nhận lúc tâm bi vượt từ A sang B.','Đọc số ở cửa sổ A → B.'),
        task('Thời gian B → C',t,'s',3,'Đồng hồ thứ hai tự về 0 ở B.','Hai đoạn có cùng chiều dài. Hai số đọc trùng nhau đến 0,001 s.')]:
        [task('Đường kính bi',d,'mm',2,'Đọc thân đến 0,50 mm. Cộng số vạch quay × 0,01 mm.',f(Math.floor(2*d)/2,2)+' + '+Math.round((d*100)%50)+' × 0,01.')];
      return {d,mass,gweight,lift,tau,v,full,t,action:c.mode?'Theo dõi bi rơi':'Đưa panme đến bi',duration:c.mode?4900:1800,
        tip:c.mode?'So thời gian trên hai quãng bằng nhau. Cần kiểm tra thêm Reynolds và ảnh hưởng thành ống.':'Mỗi vòng vít dịch 0,50 mm. Dấu khắc dưới đường chuẩn cho biết nửa milimét đã đi qua.',
        row:{key:c.mode?'v'+c.size+c.wall:'d'+c.size,d:c.mode?null:d,mass,t:c.mode?t:null,cells:[names[c.size],c.mode?(c.wall?'Ống':'Rộng'):'Panme',f(mass,2),c.mode?'—':f(d,2),c.mode?f(t,3):'—',c.mode?f(t,3):'—']},read:field};
    },
    draw(c,rows,m,p,guide){return c.mode?falling(c,m,p,guide):panme(c,m,p,guide)},
    watch:'Mốc đối chiếu',
    caption(c,rows,m,p,guide){
      if(!c.mode)return p===1&&guide?'Thân lộ tới '+f(Math.floor(m.d*2)*.5,2)+' mm. Ống quay trùng vạch '+Math.round((m.d*100)%50)+'.':'Theo dõi mép trái của ống quay và vạch ngang trên thân panme.';
      return p===1?'Từng đoạn 60 mm hết '+f(m.t,3)+' s. Ở độ phân giải này không thấy chênh lệch giữa hai thời gian.':
        p<.18?'Chọn chiều xuống dương. Trọng lượng P không đổi, lực đẩy FA không đổi, lực cản Fc tăng theo vận tốc.':'Vận tốc đã ổn định khi đến A. Hãy phân biệt đồng hồ đo từng đoạn với thời gian từ lúc thả bi.';
    },
    sketchIntro:'Dùng khối lượng và kích thước của bi nhỏ để đặt ba vectơ lực khi bi đang chìm đều.',
    plan(rows){
      const m=.001*by(rows,'d0').mass,d=relation(rows,0),P=m*g*1000,B=rhol*pi*d**3*g*1000/6;
      return sketch.plan({name:'Cân bằng lực trên bi nhỏ',brief:'Chiều dương hướng lên. Trục ngang chỉ để tách ba mũi tên. Tính độ lớn theo mN. Đặt đầu mũi tên thẳng đứng từ mỗi gốc ghi trên hình.',
        xr:[-2,2],yr:[-12,12],xt:[-1,0,1],yt:[-12,-8,-4,0,4,8,12],xLabel:'Vị trí quy ước',yLabel:'Lực thẳng đứng (mN)',dp:[2,2],delta:[.09,.45],mode:'vectors',
        targets:[['Lực đẩy tại x = −1',-1,B,[-1,0]],['Trọng lượng tại x = 0',0,-P,[0,0]],['Lực cản tại x = 1',1,P-B,[1,0]]],
        under:q=>q.trace(()=>0,muted,-2,2,2,1.5,'6 4')+[-1,0,1].map(a=>circ(q.X(a),q.Y(0),5,ink,ink)).join(''),
        why:'P = '+f(P,2)+' mN hướng xuống. Lực đẩy '+f(B,2)+' mN và lực cản '+f(P-B,2)+' mN cùng hướng lên. Tổng đại số bằng 0.'});
    },
    bridge:'Tính khối lượng riêng của viên bi từ m và d. Trong miền rộng, thay v = ℓ/t vào cân bằng lực Stokes. Với ống hẹp, tỉ số β = v ống/v rộng làm rõ ảnh hưởng thành.',
    formulas:['ρ bi = 6m/(πd³)','v = ℓ/t','η rộng = (ρ bi − ρ lỏng)gd²/(18v)','Re = ρ lỏng vd/η'],
    errors:'Panme ±0,01 mm, khối lượng mỗi bi ±0,02 g, đường kính ống ±0,02 mm. Mỗi mốc thước ±1 mm, mỗi thời gian ±0,001 s. Bảng tham khảo tiếng Anh ghi nhiệt độ phòng (30 ± 1) °C. Phép tính biên ở đây giữ nhiệt độ tại 30 °C, giữ ρ lỏng và g cố định.',
    calc(rows){
      const d=relation(rows,0),m=by(rows,'d0').mass*.001,t=by(rows,'v00').t,t2=by(rows,'v01').t,rho=density(m,d),v=.06/t,E=visc(m,d,t,.06),Re=rhol*v*d/E;
      const apparent=visc(m,d,t2,.06),budget=bound(visc,[['m',m,.00002],['d',d,.00001],['t',t,.001],['ℓ',.06,.002]]);
      const corr=factor(d*1000/D),big=visc(.00208,relation(rows,1),by(rows,'v10').t,.06);
      return {note:'Dùng bi nhỏ trên đoạn AB. Kiểm tra bằng bi lớn ở miền rộng. Trong ống, β theo mô hình Faxén bằng 1 − 2,10444q + 2,08877q³ − 0,94813q⁵, với q = d/D.',
        boundStep:{title:'Gộp hai chỗ có đường kính d',budget,d:5,
          text:'Khối lượng riêng của bi đã chứa d³ ở mẫu. Khi nhân với d² trong công thức độ nhớt, phần của bi chỉ còn 1/d. Thay tiếp v = ℓ/t để thấy bốn số đo gốc.',
          eq:'η = gt[6m/(πd) − ρ lỏng d²] / (18ℓ)',
          link:'Mỗi mốc A và B có biên 1 mm nên biên của ℓ = AB là 2 mm. Tính biên cho miền rộng. Đường kính ống D chỉ tham gia hiệu chỉnh khi xét thành ống.'},
        tasks:[
        task('Khối lượng riêng bi nhỏ',rho,'kg/m³',1,'Đổi khối lượng sang kg và đường kính sang m.','6 × 0,00104 / (π × '+f(d,5)+'³).'),
        task('Vận tốc ở miền rộng',v,'m/s',6,'Chia 0,060 m cho thời gian AB.','0,060 / '+f(t,3)+' s.'),
        task('Độ nhớt ở miền rộng',E,'Pa·s',3,'Lấy hiệu hai khối lượng riêng rồi dùng công thức theo d².','Dùng ('+f(rho,2)+' − 1.260) × 9,810 × '+f(d,5)+'² / (18 × '+f(v,7)+').'),
        task('Reynolds ở miền rộng',Re,'',5,'Dùng khối lượng riêng chất lỏng và đường kính bi.','1.260 × '+f(v,7)+' × '+f(d,5)+' / '+f(E,5)+'.'),
        task('Độ nhớt biểu kiến trong ống',apparent,'Pa·s',3,'Thử cố ý dùng công thức miền rộng với thời gian AB trong ống.','Nhân độ nhớt vừa tìm với t ống/t rộng = '+f(t2,3)+' / '+f(t,3)+'.'),
        task('Biên của η ở miền rộng',budget.value,'Pa·s',3,'Rút gọn η = [6m/(πd) − ρ lỏng d²]gt/(18ℓ) trước khi truyền biên. Δℓ = 2 mm.','Các đóng góp theo Pa·s. '+budgetText(budget,5)+'.')
      ],summary:'Miền rộng cho η ≈ ('+f(E,2)+' ± '+f(budget.value,2)+') Pa·s.',check:'Bi lớn cho '+f(big,3)+' Pa·s. Với bi nhỏ, β ≈ '+f(corr,4)+'. Nhân η biểu kiến với β trả về '+f(apparent*corr,3)+' Pa·s. Re nhỏ chỉ là một trong các điều kiện để tin vào mô hình.'};
    },
    journal:'Dùng hai đoạn đo để biện luận về vận tốc, rồi dùng hai miền rơi để tách tác động của thành ống.',
    refs:[refs.visc,['USGS · Hiệu chỉnh sức cản do thành ống','https://pubs.usgs.gov/bul/1764/report.pdf#page=33']]
  });

})();


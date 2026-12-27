'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const loads=['Bóng đèn','Cuộn dây'],modes=['Đọc Ω','DC','AC'];
  const R=[60,30],X=40;
  // Hai điện trở phải có số đọc độc lập. Không lấy r ẩn trong dòng DC hoặc AC làm dữ kiện đầu.
  const ohms=[['10','cuộn dây (r)'],['00','bóng đèn (Rₚ)']];
  const missing=rows=>ohms.filter(([key])=>!(by(rows,key)?.r>0)).map(([,label])=>label);
  function ohmMessage(rows){
    const gap=missing(rows);
    return gap.length?'Còn thiếu số đo Ω của '+gap.join(' và ')+'. Hãy ghi đủ hai điện trở trước khi ghi DC hoặc AC.':'';
  }
  function pending(row,rows){
    return row.key[1]!=='0'&&missing(rows).length>0;
  }
  function symbol(x,y,c){
    if(!c.load)return circ(x,y,29,sand,copper,2)+line(x-19,y-19,x+19,y+19,copper,2)+line(x-19,y+19,x+19,y-19,copper,2);
    return move(x,y,rect(-14,-66,28,50,cream,ink,0,2.4)+txt(0,-35,'r',red,18)+line(0,-16,0,-6,ink,2.5)+
      rep(4,i=>path('M0 '+(-6+18*i)+'c33 -6 33 24 0 18',copper,3))+right(-13,37,'L',copper,18));
  }
  function diagram(c,rows,m,p,guided){
    const ac=c.mode===2,ohm=c.mode===0,valid=c.place===1;
    let s=left(25,31,loads[c.load]+' · '+modes[c.mode],moss,19);
    const t=m.angle*2*p,source=ohm?'Ω':ac?'∿':'DC';
    s+=path('M59 127V68H238V'+(c.load?94:131)+'M238 '+(c.load?226:189)+'V249H59V193',ink,2.8)+
      circ(59,160,33,plate,ink,2)+txt(59,169,source,blue,c.mode===1?21:28)+symbol(238,160,c);
    if(!ohm){
      s+=path('M238 68H331V249H238',muted,2.2);
      s+=circ(238,68,4,ink,ink)+circ(238,249,4,ink,ink);
      s+=circ(144,68,24,pale,moss,2.5)+txt(144,76,valid?'A':c.place?'V':'?',moss,21);
      s+=circ(331,160,24,lilac,blue,2.5)+txt(331,168,valid?'V':c.place?'A':'?',blue,21);
      if(valid&&guided){
        const h=ac?Math.sin(t-m.phi):1;
        const half=39.5*h;
        s+=arrow(142.5-half,112,142.5+half,112,moss,2.5);
        s+=txt(145,142,Math.abs(h)<.01?'i(t) ≈ 0':'i(t)',moss,17);
      }
    }else s+=txt(144,107,'Ôm kế',blue,17);
    s+=badge(29,278,326,ohm?'Chế độ đo điện trở':valid?'Dòng nhánh chính · áp hai đầu':'Hai vị trí đọc cần xác định');
    if(ohm){
      s+=panel(385,18,349,292)+txt(558,58,'Điện trở ở 30 °C',moss,20)+rect(443,87,230,157,plate,ink,11)+
        lcd(461,101,194,p<.88?'…':f(m.r,1)+' Ω','Thang 200 Ω')+circ(557,205,27,steel,muted)+line(557,205,557,185,red,4)+
        txt(558,279,'Số cuối cách nhau 0,1 Ω',muted,17);
      return s+badge(25,339,702,'Ghi riêng điện trở của cả hai phần tử để có mốc so sánh.',blue,lilac,17);
    }
    const G=graph(450,68,262,163,[0,2],[-1.2,1.2],ac?'t / T':'Thời gian','Dạng sóng chuẩn hóa',[0,.5,1,1.5,2],[-1,0,1],1);
    s+=G.back;
    if(valid){
      const u=x=>ac?Math.sin(m.angle*x):1,i=x=>ac?Math.sin(m.angle*x-m.phi):1;
      s+=G.trace(u,blue,0,2,112,3.7)+G.trace(i,moss,0,2,112,2.6,'6 5');
      s+=line(G.X(2*p),68,G.X(2*p),231,red,1.6)+G.point(2*p,u(2*p),blue)+G.point(2*p,i(2*p),moss,1);
    }else s+=txt(576,141,'Tín hiệu tạm khóa',muted,17);
    s+=line(435,298,467,298,blue,3)+left(476,304,'u',blue,19)+line(539,298,572,298,moss,2.6,'6 5')+left(582,304,'i',moss,19);
    const ok=valid&&p>=.75;
    return s+lcd(26,329,221,ok?f(m.U,2)+' V':'—',ac?'U hiệu dụng':'U một chiều')+
      lcd(268,329,222,ok?f(m.i,1)+' mA':'—',ac?'I hiệu dụng':'I một chiều')+
      lcd(512,329,221,ok?f(m.P,1)+' mW':'—','Công suất trung bình');
  }
  add(7,{
    name:'Từ điện trở một chiều đến tổng trở xoay chiều',short:'Mạch DC và AC',
    aim:'Giữ cùng số chỉ điện áp trên cuộn dây. Vì sao dòng xoay chiều hiệu dụng lại nhỏ hơn dòng một chiều?',
    kit:'Mạch ký hiệu trên máy, hai cửa sổ điện áp và dòng, một ôm kế và chỉ báo công suất lý tưởng. AC hình sin 50 Hz. Bóng được thay bằng mô hình điện trở giữ ở 30 °C để tạo đối chứng.',
    caution:'Đây là bài nhận diện đại lượng trên sơ đồ lý tưởng. Khi chọn sai ký hiệu, mô phỏng khóa hiển thị. Không dùng sơ đồ này để thao tác trên mạch thật. Mô hình bỏ qua tải của đồng hồ và sự nóng lên của dây tóc. Cuộn gồm r nối tiếp L.',
    controls:[choice('load','Phần tử',loads,1),choice('mode','Tình huống',modes),
      choice('place','Ký hiệu ở nhánh chính / hai đầu',['Chưa chọn','A / V','V / A'],0,c=>!!c.mode),
      range('u','Điện áp hiển thị',2.4,5.4,.3,3,'V',c=>!!c.mode)],
    pre:options('Ở chế độ AC hình sin, chỉ biết hai số hiệu dụng U và I thì biết trực tiếp điều gì?', ['Công suất thực mọi tải','Độ lớn tổng trở U/I','Dấu của góc lệch pha'],1,'Lấy điện áp hiệu dụng chia cho dòng hiệu dụng ta được độ lớn tổng trở. Muốn biết đại lượng nào trễ pha, cần thêm thông tin.'),
    post:options('Một cuộn được giả định chỉ có r nối tiếp L. Đọc được U/I nhỏ hơn r ngoài biên dụng cụ. Nên làm gì?', ['Đổi dấu L để căn thành số thực','Lấy trị tuyệt đối biểu thức dưới căn','Xem lại mô hình và quy ước số hiệu dụng'],2,'Z² = r² + (ωL)² luôn cho Z ≥ r. Không thể sửa một dữ kiện mâu thuẫn bằng đổi dấu L.'),
    goals(rows){
      const ready=!missing(rows).length;
      const hints=[
        'Đọc r của cuộn dây ở 30 °C. Ta sẽ so giá trị này với U/I khi dòng đã ổn định.',
        'Đọc Rₚ của bóng đèn. Mô hình giữ bóng ở 30 °C để so với cuộn dây.',
        'So U/I ở dòng một chiều với r. Chọn ký hiệu đo dòng trên nhánh và đo điện áp giữa hai nút của sơ đồ ảo.',
        'Giữ số chỉ điện áp 3,00 V. So độ lệch hai đỉnh sóng rồi đọc dòng hiệu dụng và công suất.',
        'Vẫn ở 3,00 V, đối chiếu bóng đèn với cuộn dây. Khi hai sóng cùng pha, P gần bằng UI.'
      ];
      return [[1,0],[0,0],[1,1],[1,2],[0,2]].map(([a,b],i)=>goal(loads[a]+' · '+modes[b],hints[i],b?ready&&by(rows,''+a+b):by(rows,''+a+b)?.r>0));
    },
    pending,
    bookNotice(rows){
      const text=ohmMessage(rows);
      return text+(text&&rows.some(r=>pending(r,rows))?' Sổ giữ các dòng DC và AC đã có. Các dòng này chỉ được tính khi đủ cả hai số đo Ω.':'');
    },
    columns:['Phần tử','Chế độ','r hoặc Rₚ (Ω)','U (V)','I (mA)','P (mW)'],
    test(c,rows=[]){
      const r=R[c.load],x=c.load&&c.mode===2?X:0,U=c.u,i=step(1000*U/Math.hypot(r,x),.1),phi=Math.atan2(x,r),P=step(U**2*r/(r*r+x*x)*1000,.1);
      const blocked=c.mode?ohmMessage(rows):'';
      const issue=!c.mode?'':blocked||(!c.place?'Chọn hai ký hiệu đo trên sơ đồ ảo để xem tín hiệu.':c.place===2?'Nhánh chính cần đọc dòng điện. Ký hiệu V dành cho hiệu điện thế giữa hai nút.':U!==3?'Để so hai phần tử ở cùng số chỉ điện áp, đưa mức hiển thị về 3,00 V.':'');
      return {r,U,i,phi,P,blocked,angle:2*pi,action:c.mode===2?'Xem hai chu kỳ':c.mode?'Xem trạng thái DC':'Đọc ôm kế',tip:c.mode?'Đồ thị chia từng tín hiệu cho biên độ riêng để so pha. Dùng các cửa sổ bên dưới để đọc độ lớn.':'Ôm kế cho mốc điện trở ở nhiệt độ quy ước. Lấy đủ hai mốc trước khi ghi dòng một chiều (DC) hoặc xoay chiều (AC).',issue,
        row:{key:''+c.load+c.mode,r,U,i,P,cells:[loads[c.load],modes[c.mode],c.mode?'—':f(r,1),c.mode?f(U,2):'—',c.mode?f(i,1):'—',c.mode?f(P,1):'—']},
        read:c.mode?[task('Dòng điện I',i,'mA',1,'Đọc ô giữa. Giữ đơn vị mA ở bước này.','Dùng trị số đồng hồ. Không nhân thêm √2.'),task('Công suất trung bình',P,'mW',1,'Ô cuối cùng là chỉ báo công suất.','Với cuộn trong AC cần phân biệt P và tích UI.')]:[task('Điện trở',r,'Ω',1,'Đọc số ở ôm kế.','Đây là phần thuần trở.')]};
    },
    draw:diagram,
    watch:'Đọc theo từng ô',
    caption(c,rows,m,p){
      if(!c.mode)return p<.88?'Quan sát ôm kế. Ta cần điện trở của cả cuộn dây và bóng đèn.':(c.load?'Cuộn dây có r = ':'Bóng đèn có Rₚ = ')+f(m.r,1)+' Ω.';
      if(c.place!==1)return 'Hai dấu hỏi hoặc ký hiệu đảo vị trí cho biết mô hình đang chờ chọn lại hai đại lượng đo.';
      return (c.mode===1?'Sau khi ổn định, U và I không đổi. ':m.phi?'Sóng dòng nét đứt trễ hơn sóng điện áp. ':'Hai sóng cùng pha nên chồng lên nhau khi chuẩn hóa. ')+(p>=.75?f(m.i,1)+' mA, công suất trung bình '+f(m.P,1)+' mW.':'Hai vệt có thang biên độ riêng.');
    },
    sketchIntro:'Dựng tam giác tổng trở có cạnh ngang r, cạnh đứng Xᴸ, cạnh huyền Z.',
    plan(rows){
      const r=by(rows,'10').r,ac=by(rows,'12'),Z=1000*ac.U/ac.i,XL=Math.sqrt(Z*Z-r*r);
      return sketch.plan({name:'Tam giác tổng trở của cuộn dây',brief:'Đặt gốc, rồi đầu đoạn điện trở r trên trục ngang. Dựng thẳng đứng đến điểm có khoảng cách từ gốc bằng Z = U/I. Hình tự khép cạnh huyền về gốc.',
        xr:[-5,55],yr:[-5,50],xt:[0,10,20,30,40,50],yt:[0,10,20,30,40,50],xLabel:'Điện trở (Ω)',yLabel:'Cảm kháng (Ω)',dp:[1,1],delta:[1.1,1.1],
        targets:[['Gốc',0,0],['Đầu cạnh r',r,0],['Đầu cạnh Xᴸ',r,XL]],mode:'triangle',equal:true,
        under:q=>q.trace(()=>0,muted,-5,55,2,1.3,'4 5')+line(q.X(0),q.Y(-5),q.X(0),q.Y(50),muted,1.3,'4 5'),
        why:'Trục ngang và trục đứng vuông góc. r = '+f(r,1)+' Ω, Xᴸ = '+f(XL,1)+' Ω. Hai trục dùng cùng tỉ lệ để thấy góc pha của tổng trở.'});
    },
    bridge:'Kiểm tra r bằng phép đo một chiều. Trong AC, Z ở đây chỉ độ lớn tổng trở. Hai thành phần vuông góc của tổng trở cho phép suy L. Với điện áp và dòng điện hình sin, tích hai số hiệu dụng UI là công suất biểu kiến. Chỉ phần dòng cùng pha với điện áp đóng góp vào công suất trung bình.',
    formulas:['Z = U/I','Xᴸ = √(Z² − r²)','L = Xᴸ/(2πf)','cos φ = P/(UI)'],
    errors:'Nhiệt độ tham chiếu (30 ± 1) °C. Mô hình giữ nhiệt độ ở 30 °C. AC ở 50 Hz ±1%. Ở thang 20 V, biên U bằng 1% số đọc cộng 5 × 0,01 V. Ở thang 200 mA, biên I bằng 1,8% số đọc cộng 3 × 0,1 mA. Với DC, các phần tương ứng là 0,5% cộng 3 × 0,01 V và 1,2% cộng 5 × 0,1 mA. Ôm kế thang 200 Ω có biên 1% số đọc cộng 3 × 0,1 Ω.',
    calc(rows){
      const r=by(rows,'10').r,Rp=by(rows,'00').r,ac=by(rows,'12'),dc=by(rows,'11'),lamp=by(rows,'02');
      const Z=1000*ac.U/ac.i,XL=Math.sqrt(Z*Z-r*r),L=1000*XL/(2*pi*50),pf=ac.P/(ac.U*ac.i),dU=.01*ac.U+.05,dI=.018*ac.i+.3;
      return {note:'Dùng các dòng của cuộn dây, sau đó so với bóng. Khi chia U tính theo V cho I tính theo mA, nhân thêm 1.000 để ra Ω.',tasks:[
        task('Điện trở suy từ DC',1000*dc.U/dc.i,'Ω',2,'Đổi dòng mA sang A.','Dùng '+f(dc.U,2)+' V chia '+f(.001*dc.i,4)+' A.'),
        task('Tổng trở cuộn trong AC',Z,'Ω',2,'Dùng U và I hiệu dụng của cùng cuộn.','Tỉ số '+f(ac.U,2)+' / '+f(.001*ac.i,4)+'.'),
        task('Tự cảm L',L,'mH',3,'Lấy căn của hiệu hai bình phương, chia 2πf rồi đổi H thành mH.','Xᴸ = '+f(XL,3)+' Ω. Nhân với 1.000/(2π × 50).'),
        task('Hệ số công suất',pf,'',3,'P tính bằng mW khi U tính bằng V và I tính bằng mA.','Tính '+f(ac.P,1)+' / ('+f(ac.U,2)+' × '+f(ac.i,1)+').'),
        task('Biên dòng AC',dI,'mA',3,'Đọc thông số thang AC 200 mA.','0,018 × '+f(ac.i,1)+' + 3 × 0,1.'),
        task('Biên Z của cuộn',Z*(dU/ac.U+dI/ac.i),'Ω',3,'Cộng hai biên tương đối rồi nhân Z.','ΔU = '+f(dU,3)+' V. ΔI = '+f(dI,3)+' mA. Tỉ số I và ΔI dùng cùng đơn vị.')
      ],summary:'Cuộn dây có r = '+f(r,1)+' Ω, tổng trở '+f(Z,1)+' Ω và L xấp xỉ '+f(L,2)+' mH.',check:'Ở bóng đèn mô hình, U/I = '+f(1000*lamp.U/lamp.i,1)+' Ω khớp số đo ban đầu Rₚ = '+f(Rp,1)+' Ω. Hệ số công suất của bóng là '+f(lamp.P/(lamp.U*lamp.i),2)+'. Của cuộn là '+f(pf,2)+', phù hợp r/Z.'};
    },
    journal:'Dùng cả tam giác tổng trở lẫn tỉ số P/(UI) để kiểm tra cuộn dây. Vì sao không nên coi mọi bóng thực là điện trở cố định?',
    refs:[book(2,'10-4-electrical-measuring-instruments','Dụng cụ đo'),book(2,'15-3-rlc-series-circuits-with-ac','Tổng trở xoay chiều')]
  });

})();


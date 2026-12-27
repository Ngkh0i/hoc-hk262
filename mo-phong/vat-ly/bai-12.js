'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const R0=20,f0=500,width=225,L=R0/(2*pi*width),C=1/((2*pi*f0)**2*L),U=2;
  const row=(rows,freq,wide=0)=>by(rows,'r'+wide+'f'+freq);
  function values(freq,R){
    const xl=2*pi*freq*L,xc=1/(2*pi*freq*C),X=xl-xc,phi=Math.atan2(X,R),Z=Math.hypot(R,X);
    return {xl,xc,X,phi,Z,i:1000*U/Z};
  }
  function picture(c,rows,m,p,guide){
    const q=graph(370,73,342,194,[200,900],[0,110],'Tần số (Hz)','I hiệu dụng (mA)',[200,350,500,650,800,900],[0,25,50,75,100]);
    let out=left(24,32,'Giản đồ điện áp',moss,19)+panel(22,47,278,238,pale)+q.back;
    const x=74,y=164,l=m.i/1000,scale=38,dx=scale*l*m.R,dy=scale*l*m.X;
    out+=line(x,67,x,263,edge,1.5,'5 4')+line(39,y,277,y,edge,1.5,'5 4');
    if(guide)out+=left(87,74,'Cảm',muted,16)+left(87,269,'Dung',muted,16)+right(279,y+23,'I',muted,16);
    const z=clamp(p*2,0,1),t=clamp(p*2-1,0,1);
    out+=arrow(x,y,x+dx*z,y,moss,4)+arrow(x+dx,y,x+dx,y-dy*t,copper,3.5);
    if(p>=.5)out+=arrow(x,y,x+dx,y-dy*t,blue,2.7,false,'6 4');
    out+=circ(x,y,4,ink,ink)+left(179,90,'Uᴿ',moss,16)+left(179,119,'Uᴸ − Uᶜ',copper,17)+left(179,148,'U tổng',blue,16);
    const peak=1000*U/m.R,dead=peak/Math.sqrt(2);
    if(guide)out+=q.trace(()=>dead,copper,200,900,2,1.8,'6 5')+q.trace(freq=>values(freq,m.R).i,moss)+
      line(26,303,64,303,copper,2.2,'6 5')+left(74,308,'Nửa công suất · '+f(dead,2)+' mA',copper,17);
    out+=rows.filter(z=>z.R===m.R).map(z=>q.point(z.freq,z.i,blue)).join('');
    out+=q.guide(c.freq,m.i,red)+q.point(c.freq,m.i,red,1);
    out+=left(376,31,'R = '+m.R+' Ω',blue,17)+right(712,31,'U = 2,00 V hiệu dụng',blue,17);
    return out+lcd(22,323,191,c.freq+' Hz','Tần số')+lcd(231,323,239,f(m.reading,2)+' mA','Dòng hiệu dụng')+
      lcd(488,323,245,f(m.phi*180/pi,1)+'°','Pha U so với I');
  }
  add(12,{
    name:'Đỉnh cộng hưởng của mạch RLC nối tiếp',short:'Cộng hưởng RLC',
    aim:'Muốn tìm bề rộng của đỉnh, cần đánh dấu ở nửa công suất. Trên đồ thị dòng, mức ấy nằm ở đâu?',
    kit:'Mô hình RLC nối tiếp, điện áp hiệu dụng 2,00 V. Có hai cấu hình điện trở tổng, cùng L và C. Con trỏ đỏ theo tần số. Nét đứt ngang là ngưỡng nửa công suất của cấu hình hiện tại.',
    caution:'Mạch chỉ là mô hình tín hiệu hình sin ở trạng thái xác lập. Tua hình cho thấy cách cộng các vectơ điện áp. Góc pha φ lấy điện áp toàn mạch so với dòng. Mọi thành phần tổn hao được gộp vào R.',
    controls:[range('freq','Tần số',200,900,1,300,'Hz'),choice('wide','Điện trở tổng',['20 Ω','40 Ω'])],
    pre:options('Muốn công suất trên cùng R còn một nửa, dòng hiệu dụng cần bằng bao nhiêu so với đỉnh?', ['1/2','1/√2','1/4'],1,'Công suất trên R tỉ lệ với I². Dòng bằng 1/√2 cho công suất bằng 1/2.'),
    post:options('Vì sao đỉnh dòng giữ nguyên tần số khi tăng R trong mô hình này?', ['Dòng điện không phụ thuộc R','R làm giảm cả L lẫn C','Điều kiện Xᴸ = Xᶜ chỉ chứa f, L và C'],2,'R làm thay đổi độ cao và bề rộng đỉnh. Ở nguồn áp cố định, vị trí cực đại dòng vẫn tại phần phản kháng tổng bằng 0.'),
    goals:rows=>[
      goal('Đo sườn trái','Đặt R = 20 Ω, tần số 300 Hz và ghi dòng hiệu dụng.',row(rows,300)),
      goal('Đo sườn phải','Đặt R = 20 Ω và tần số 800 Hz. So dấu góc pha với lần đầu.',row(rows,800)),
      goal('Tìm đỉnh dòng','Chọn R = 20 Ω. Tìm tần số cho φ = 0,0° và dòng lớn nhất. Dùng ± để đổi 1 Hz.',row(rows,500)),
      goal('Tìm điểm nửa công suất trái','Hạ tần số dưới đỉnh đến khi dòng gần I đỉnh/√2 nhất. Chú ý đường đứt ngang.',row(rows,400)),
      goal('Tìm điểm nửa công suất phải','Tăng tần số qua đỉnh đến lần gặp lại cùng mức dòng.',row(rows,625)),
      goal('Tăng R và kiểm tra đỉnh','Chọn 40 Ω, giữ tần số của đỉnh trước và đọc lại dòng.',row(rows,500,1))
    ],
    columns:['R (Ω)','f (Hz)','I (mA)','φ (°)'],
    test(c){
      const R=c.wide?40:20,m=values(c.freq,R),reading=step(m.i,.01);
      const allowed=c.wide?[500]:[300,800,500,400,625],pass=allowed.includes(c.freq);
      const issue=pass?'':c.wide?'Trong cấu hình 40 Ω, tìm lại điểm pha bằng 0.':
        'Dòng đang là '+f(reading,2)+' mA. Sổ ghi hai mốc 300 và 800 Hz, đỉnh 100,00 mA và hai lần chạm 70,71 mA. '+(c.freq<500?'Bạn đang ở sườn trái.':'Bạn đang ở sườn phải.');
      return {...m,R,reading,issue,action:'Cộng các điện áp',duration:2000,tip:'Chỉnh tần số để đưa con trỏ đến vị trí cần đo. Tắt Chú dẫn để ẩn đường toàn phần. Điểm đã ghi vẫn giữ nguyên.',
        row:{key:'r'+c.wide+'f'+c.freq,R,freq:c.freq,i:reading,cells:[R,c.freq,f(reading,2),f(m.phi*180/pi,1)]},
        read:[task('Tần số',c.freq,'Hz',0,'Đọc hoành độ theo Hz.','Số ở ô bên trái là f, chưa nhân 2π.'),task('Dòng hiệu dụng',reading,'mA',2,'Dùng số ô giữa, đọc tới 0,01 mA.','Cùng một mức dòng có thể gặp ở hai tần số.') ]};
    },
    draw:picture,
    watch:'Pha và đỉnh',
    caption(c,rows,m,p){
      if(p<.5)return 'Lấy trục ngang cùng pha với dòng điện. Mũi tên đầu tiên biểu diễn điện áp trên điện trở. Độ dài ở trạng thái cuối bằng IR theo tỉ lệ hình.';
      if(p<1)return 'Ghép phần phản kháng từ đầu mũi tên ngang. Hiệu Uᴸ − Uᶜ hướng lên khi dương, xuống khi âm và mất đi ở cộng hưởng. Nét đứt biểu diễn tổng vectơ.';
      return 'Ở '+c.freq+' Hz, I = '+f(m.reading,2)+' mA. '+(Math.abs(m.X)<1e-7?'Hai điện áp phản kháng bằng nhau về độ lớn và ngược pha.':m.X<0?'Dung kháng lớn hơn cảm kháng, điện áp toàn mạch trễ pha so với dòng.':'Cảm kháng lớn hơn dung kháng, điện áp toàn mạch sớm pha so với dòng.');
    },
    sketchIntro:'Chấm năm điểm dòng theo tần số và nhận ra hai điểm cùng nằm trên đường nửa công suất.',
    plan(rows){
      const fs=[300,400,500,625,800],peak=row(rows,500).i;
      return sketch.plan({name:'Đường dòng điện theo tần số',brief:'Chỉ dùng năm dòng của R = 20 Ω. Thứ tự đặt điểm theo tần số tăng dần, bất kể thứ tự đã đo.',
        xr:[200,900],yr:[0,110],xt:[200,300,400,500,600,700,800,900],yt:[0,20,40,60,80,100],dp:[1,2],delta:[12,2.2],xLabel:'f (Hz)',yLabel:'I (mA)',
        targets:fs.map(z=>['Mốc '+z+' Hz',z,row(rows,z).i]),
        under:q=>q.trace(()=>peak/Math.sqrt(2),copper,200,900,2,1.5,'4 6'),
        model:q=>q.trace(f=>values(f,R0).i,moss,200,900,140,2,'5 5'),
        why:'Đường cong trơn mô tả lý thuyết. Đường gấp khúc từ năm điểm chỉ gợi hình dạng. Hai hoành độ tại nửa công suất không đối xứng quanh đỉnh theo trục f tuyến tính.'});
    },
    bridge:'Công suất trên R là P = I²R với I hiệu dụng. Muốn P còn một nửa khi giữ R, dòng phải bằng I đỉnh/√2. Nếu dòng chỉ còn một nửa, P còn một phần tư. Hai giao điểm với đường ngang cho băng thông Δf. Khi Xᴸ − Xᶜ đi qua 0, tổng trở đạt cực tiểu là R.',
    formulas:['I = U / √[R² + (ωL − 1/(ωC))²]','f₀ = 1/(2π√(LC))','Δf = f₂ − f₁ = R/(2πL)','Q = f₀/Δf'],
    errors:'Coi ba tần số đọc có biên ±1 Hz mỗi số, đã chọn đúng ba mốc. Biên Q trong bài chỉ xét độ đọc tần số. Không tính sai lệch chọn ngưỡng do độ phân giải dòng và thay đổi nguồn.',
    calc(rows){
      const a=row(rows,400),b=row(rows,625),p=row(rows,500),w=b.freq-a.freq,R=2e3/p.i,Q=p.freq/w,L=R/(2*pi*w),C=1/((2*pi*p.freq)**2*L),err=Q*(1/p.freq+2/w);
      return {note:'Dùng cấu hình 20 Ω. Suy R từ dòng đỉnh để kiểm tra chéo. Sau khi có L theo H, suy C theo F rồi đổi ra µF.',tasks:[
        task('Dòng nửa công suất',p.i/Math.sqrt(2),'mA',2,'Chia dòng đỉnh cho √2.','Từ I²R = I đỉnh²R/2 suy ra I = '+f(p.i,2)+'/√2.'),
        task('Băng thông',w,'Hz',0,'Tần số cao trừ tần số thấp ở cùng mức nửa công suất.',b.freq+' − '+a.freq+'.'),
        task('Hệ số phẩm chất Q',Q,'',4,'Chia tần số đỉnh cho bề rộng vừa đo.',p.freq+' / '+w+'.'),
        task('Biên thiết bị của Q',err,'',4,'Biên băng thông là tổng biên của hai tần số.','ΔQ ≈ Q(1/'+p.freq+' + 2/'+w+').'),
        task('Tự cảm L',1000*L,'mH',3,'Tại đỉnh, R = U/I đỉnh. Sau đó L = R/(2πΔf).','R = '+f(R,2)+' Ω. Chia cho 2π × '+w+' rồi nhân 1.000.'),
        task('Điện dung C',1e6*C,'µF',3,'Dùng C = 1/[(2πf₀)² L].','L = '+f(L,7)+' H. Dùng f₀ = '+p.freq+' Hz rồi nhân số F với 10⁶.')
      ],summary:'Q ≈ '+f(Q,3)+' ± '+f(err,3)+' theo biên tần số.',check:'√(f₁f₂) = '+f(Math.sqrt(a.freq*b.freq),1)+' Hz. Đổi sang 40 Ω cho dòng tại đỉnh '+f(row(rows,500,1).i,2)+' mA, bằng một nửa trước đó.'};
    },
    journal:'So hai cách kiểm tra vị trí cộng hưởng từ góc pha và từ hai tần số nửa công suất. Suy tác động của tăng R.',
    refs:[book(2,'15-5-resonance-in-an-ac-circuit','Cộng hưởng trong mạch xoay chiều')]
  });

})();


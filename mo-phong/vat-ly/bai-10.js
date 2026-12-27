'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const wave=632.8,origin=15;
  const pair=(rows,m)=>[by(rows,'L'+m).x,by(rows,'R'+m).x];
  const half=(rows,m)=>{const [a,b]=pair(rows,m);return (b-a)/2};
  function fringe(N,L,m){
    const sine=m*wave*N/1e6;
    return Math.abs(sine)<1?origin+L*sine/Math.sqrt(1-sine**2):null;
  }
  function trace(c,rows,m,p,guide){
    const X=x=>380+x*.96,y=197,base=X(origin),marker=X(c.x);
    let s=left(27,31,'Cách tử phẳng',moss,19)+right(731,31,m.N+' vạch/mm',blue,17);
    s+=rect(base-37,45,74,19,steel,ink,2)+rep(13,i=>line(base-30+i*5,46,base-30+i*5,62,ink,1.4))+
      arrow(base,8,base,44,blue,2.3)+line(base,65,base,y,muted,1.6,'5 5');
    s+=rect(48,177,664,48,'#222f3b',ink,7);
    for(let j=-6;j<=6;j++){
      const value=fringe(m.N,c.L,j);
      if(value===null||Math.abs(value)>320)continue;
      const hot=j===m.signed,A=X(value);
      if(guide||hot)s+=line(base,65,lerp(base,A,p),lerp(65,y-14,p),hot?red:'#b87c5d',hot?2.8:1.4);
      if(hot&&guide)s+=txt(A,161,(j>0?'+':'')+j,red,19);
      const glow=1/(1+.22*Math.abs(j));
      s+=fade((.25+.75*p)*glow,rect(A-12,y-16,24,36,'#683c3f')+rect(A-6,y-16,12,36,'#c64036')+rect(A-2,y-16,4,36,'#ffdec3'));
    }
    s+=rect(58,231,644,51,sand,muted,2)+rep(65,i=>{
      const k=i*10-320,x=X(k);
      return line(x,232,x,i%5?240:251,ink,1.3)+(k%100?'':txt(x,272,k,ink,16));
    });
    s+=line(marker,174,marker,251,'#68efe4',2.3)+arrow(marker,292,marker,251,moss,2.2);
    if(guide)s+=left(34,80,'Tới vuông góc',blue,16)+right(724,82,'L = '+c.L+' mm',blue,16)+
      txt(base,164,'0',ink,16);
    s+=lcd(26,312,177,f(c.x,0)+' mm','Con trỏ thước');
    const x1=481;
    s+=panel(219,306,514,90)+left(233,331,'Vạch quanh con trỏ · mỗi vạch 1 mm',moss,16);
    s+=rep(21,i=>{
      const v=c.x-10+i,x=x1+(i-10)*22.2;
      if(Math.abs(v)>320)return '';
      return line(x,340,x,v%5?354:365,ink,1.5)+(v%5?'':txt(x,385,v,ink,15));
    });
    if(m.coord!=null&&Math.abs(m.coord-c.x)<=10.3){
      const spot=x1+(m.coord-c.x)*22.2;
      s+=line(spot,338,spot,365,red,3);
    }
    return s+arrow(x1,371,x1,342,moss,2.5);
  }
  add(10,{
    name:'Bước sóng từ các vạch cách tử',short:'Cách tử phẳng',
    aim:'Vạch sáng trung tâm lệch khỏi số 0 của thước. Hãy đọc hai phía của từng bậc để tìm bước sóng mà không cần sửa gốc thước.',
    kit:'Ảnh cách tử ảo, thước ngang từ −320 đến 320 mm và con trỏ di động. Chùm tới được mô hình hóa vuông góc với cách tử. Các khoảng trên thước và L có đơn vị mm.',
    caution:'Tất cả vạch sáng đều là hình dựng bằng tính toán. Hình quạt tia đã nén trục dọc, độ sáng chỉ để nhận diện bậc. Không dùng thước đo góc trực tiếp trên màn hình. Không có thao tác với nguồn sáng thật.',
    controls:[choice('grating','Mật độ vạch',['300/mm','600/mm']),range('L','Khoảng màn L',300,600,10,400,'mm'),
      range('m','Bậc |m|',1,6,1,1),choice('side','Phía cần đọc',['Trái','Phải']),range('x','Con trỏ thước',-320,320,1,-70,'mm')],
    adjust(c,key){if(key==='side')c.x=-c.x},
    pre:options('Vì sao nên đo một cặp vạch đối xứng?', ['Luôn thu được gấp đôi bước sóng','Hiệu hai tọa độ loại phần lệch gốc chung','Để bỏ qua mọi sai số của L'],1,'Nếu tọa độ là x₀ − x và x₀ + x thì lấy hiệu rồi chia đôi còn x.'),
    post:options('Một bậc không hiện trên màn. Điều nào có thể đúng?', ['Bậc đó có góc thực nhưng nằm ngoài màn hữu hạn','Chắc chắn |mλ/d| lớn hơn 1','Đổi gốc thước sẽ làm bậc hiện ra'],0,'Cần kiểm tra cả điều kiện có góc thực lẫn vị trí hình học của vệt trên vùng màn.'),
    goals:rows=>[1,2,3].flatMap(k=>[0,1].map(side=>goal('Đọc bậc '+(side?'+':'−')+k,'Giữ 300 vạch/mm, L = 400 mm. Chọn bậc '+k+' ở phía '+(side?'phải':'trái')+' rồi đưa con trỏ tới vệt đó. Mốc 0 của bậc ở lệch phải tâm thước.',by(rows,(side?'R':'L')+k)))),
    columns:['Bậc m','Mật độ (vạch/mm)','L (mm)','Tọa độ thước (mm)'],
    test(c){
      const N=c.grating?600:300,signed=c.side?c.m:-c.m,coord=fringe(N,c.L,signed),off=coord===null?0:Math.round(coord)-c.x;
      const issue=coord===null?'Bậc này đòi |sin θ| lớn hơn 1. Hãy giảm bậc hoặc chọn mật độ vạch nhỏ hơn.':
        Math.abs(coord)>320?'Bậc có góc thực nhưng vệt vượt khỏi màn đang dùng. So sánh khi giảm L hoặc giảm bậc.':
        c.L!==400||N!==300?'Đang khảo sát ngoài bộ số liệu chung. Đặt L = 400 mm và 300 vạch/mm khi ghi bảng.':
        off?'Con trỏ cách vệt đã chọn khoảng '+Math.abs(off)+' mm. Dịch sang '+(off>0?'phải.':'trái.'):
        c.m>3?'Chỉ ghi ba bậc đầu cho loạt này.':'';
      const label=(signed>0?'+':'')+signed,key=(c.side?'R':'L')+c.m;
      return {N,coord,signed,off,issue,action:'Đối chiếu vạch '+label,duration:1600,tip:'Vạch xanh là con trỏ. Vạch đỏ trong khung phóng đại là tâm vệt. Chọn milimét gần nhất và chú ý dấu âm phía trái.',
        row:{key,x:c.x,cells:[label,N,c.L,c.x]},read:[task('Tọa độ bậc '+label,c.x,'mm',0,'Đọc con trỏ có dấu. Chưa lấy trị tuyệt đối của tọa độ riêng.','Lấy số ở cửa sổ con trỏ khi trùng vệt sáng.') ]};
    },
    draw:trace,
    watch:'Khoảng cách hai vệt',
    caption(c,rows,m,p){
      if(m.coord===null)return 'Bậc yêu cầu vượt giới hạn của phương trình cực đại. Đếm từ bậc 0 theo từng phía.';
      if(Math.abs(m.coord)>320)return 'Tia ứng với bậc này tạo góc thực nhưng không cắt phần màn đang hiển thị.';
      if(p<.2)return 'Xác định bậc 0 theo tia truyền thẳng qua cách tử. Tâm này có trùng vạch 0 mm trên thước không?';
      if(p<.77)return 'Theo nhánh tia đang tô đậm về phía màn. Đếm từ tâm sáng đến vệt cần đọc và giữ dấu của tọa độ.';
      return (m.off?'Dịch con trỏ sang '+(m.off>0?'phải':'trái')+' để tới bậc đã chọn. ':'Con trỏ đang ở milimét gần tâm vệt nhất. ')+'Tọa độ hiện tại '+c.x+' mm. Nửa khoảng cách một cặp mới là độ lệch dùng để tính góc.';
    },
    sketchIntro:'Dựng ba mốc sin θ theo bậc. Sự thẳng hàng giúp kiểm tra hình học trước khi suy bước sóng.',
    plan(rows){
      const pts=[1,2,3].map(k=>{const x=half(rows,k);return [k,x/Math.hypot(400,x)]});
      const slope=pts.reduce((s,[m,y])=>s+m*y,0)/14;
      return sketch.plan({name:'Góc nhiễu xạ theo bậc',brief:'Với mỗi bậc k, lấy x bằng nửa khoảng cách hai vạch đối xứng. Đặt điểm (k, x/√(L² + x²)) và thêm gốc.',
        xr:[0,3.5],yr:[0,.7],xt:[0,1,2,3],yt:[0,.1,.2,.3,.4,.5,.6,.7],dp:[2,3],delta:[.07,.014],xLabel:'Bậc |m|',yLabel:'sin θ',mode:'dots',
        targets:[['Gốc',0,0],...pts.map(([m,t])=>['Bậc '+m,m,t])],model:q=>q.trace(m=>slope*m,moss,0,3.5,2,2.4,'6 4'),
        why:'Khi tới vuông góc, các mốc có độ dốc λ/d. Đường qua gốc khớp bình phương tối thiểu cho độ dốc '+f(slope,5)+'. Dùng x/L sẽ làm các bậc lớn lệch lên.'});
    },
    bridge:'Số vạch trên mỗi milimét cho chu kỳ d. Nửa khoảng cách cặp vạch cho x = L tan θ. Từ tam giác với cạnh huyền √(x² + L²), suy sin θ để áp dụng điều kiện cực đại.',
    formulas:['d = 1/N','x = |x₊ − x₋|/2','sin θ = x / √(x² + L²)','λ = d sin θ / |m|'],
    errors:'Mỗi tọa độ và khoảng L có biên ±1 mm. Coi mật độ vạch chính xác trong bài. Biên x là (1 + 1)/2 mm. Dùng cùng x trong cả tử và căn ở mẫu khi lấy đạo hàm.',
    calc(rows){
      const d=1e6/300,L=400,x=half(rows,3),sine=x/Math.hypot(x,L),waves=[1,2,3].map(m=>d*half(rows,m)/Math.hypot(L,half(rows,m))/m);
      const approx=d*x/(3*L),e=waves[2]*(1-sine*sine)*(1/x+1/L);
      return {note:'Tính kỹ ở bậc ba, rồi so cả ba bậc. Một milimét bằng 10⁶ nanomét.',tasks:[
        task('Chu kỳ d',d,'nm',2,'Lấy nghịch đảo số vạch trên mm rồi đổi ra nm.','10⁶ / 300 nm.'),
        task('Độ lệch x ở bậc 3',x,'mm',1,'Lấy hiệu hai tọa độ có dấu rồi chia hai.','Hai tọa độ là '+pair(rows,3).join(' và ')+' mm.'),
        task('sin θ tại bậc 3',sine,'',5,'Lấy cạnh đối chia cạnh huyền.','x = '+f(x,1)+' mm. Cạnh huyền là '+f(Math.hypot(x,L),3)+' mm.'),
        task('Bước sóng từ bậc 3',waves[2],'nm',2,'Chia d sin θ cho 3.','Tính '+f(d,4)+' × '+f(sine,6)+' / 3.'),
        task('Bước sóng trung bình',mean(waves),'nm',2,'Tính λ từng bậc rồi lấy trung bình.','Ba kết quả theo nm là '+waves.map(t=>f(t,3)).join(' · ')+'.'),
        task('Biên bước sóng bậc 3',e,'nm',3,'Δλ/λ ≈ [L²/(L²+x²)](Δx/x + ΔL/L).','Nhân λ₃ với (1 − sin² θ) × (1/'+f(x,1)+' + 1/400).')
      ],summary:'Ba bậc cho bước sóng trung bình '+f(mean(waves),2)+' nm.',check:'Ở bậc 3, dùng cạnh huyền cho '+f(waves[2],2)+' nm. Dùng L thay cạnh huyền tức thay sin θ bằng tan θ, cho '+f(approx,2)+' nm. Chênh '+f(approx-waves[2],1)+' nm, gấp khoảng '+f((approx-waves[2])/e,0)+' lần biên '+f(e,3)+' nm của chính bậc 3.'};
    },
    journal:'Phân biệt vệt vượt màn với bậc không có góc thực. Giải thích lợi ích của cặp tọa độ đối xứng.',
    refs:[book(3,'4-4-diffraction-gratings','Cách tử phẳng')]
  });

})();


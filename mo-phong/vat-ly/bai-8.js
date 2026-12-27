'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const labels=['Mặt trên','Ảnh đáy','Đáy bỏ kính'],z0=12.46,h=6.08,index=1.52;
  function rayRatio(wide){
    const slope=wide?Math.tan(rad(30)):.25,ray=wide?Math.tan(Math.asin(index*Math.sin(rad(30)))):index*slope;
    return {slope,ray,apparent:h*slope/ray};
  }
  function view(x,y,m,p,guide){
    const s=1-clamp(Math.abs(m.diff)/.19,0,1),blur=clamp(Math.abs(m.diff)*53,0,21)+5*(1-p);
    let result=circ(x,y,75,steel,ink,2.5)+circ(x,y,65,'#1b3343',ink,2)+circ(x,y,47,'none','#58727d',1.3);
    result+=rep(7,j=>{
      const q=blur*(j-3)/3;
      return fade(.11+.78*s/7,line(x-37,y+q,x+37,y+q,'#fff1bf',3)+line(x+q,y-37,x+q,y+37,'#fff1bf',3));
    });
    if(guide)result+=line(x-57,y,x-44,y,'#fff',1.7)+line(x+44,y,x+57,y,'#fff',1.7)+line(x,y-57,x,y-44,'#fff',1.7)+line(x,y+44,x,y+57,'#fff',1.7);
    return result;
  }
  function pane(c,m,p,guide){
    const x=219,y=175,H=150,src=y+H,F=y+H*m.apparent/h,L=87;
    const top=c.target===0,image=c.target===1,add=c.target!==2;
    let s=left(24,33,top?'Tia từ dấu trên mặt kính':image?'Tia từ đáy đi lên':'Đáy khi bỏ bản kính',moss,19);
    if(add)s+=rect(30,y,373,H,glass,blue,2)+line(30,y,403,y,blue,2.8);
    else s+=line(30,y,403,y,edge,1.4,'4 5');
    s+=line(30,src,403,src,ink,2.5)+rect(30,src+3,373,11,steel,muted,2)+line(x,66,x,src,muted,1.4,'6 5')+
      circ(x,src,5,top?muted:copper,ink)+cross(x,y,5,moss);
    for(const sign of [-1,1]){
      if(top){
        s+=arrow(x,y,x+sign*.52*L*p,y-L*p,copper,2.6);
        continue;
      }
      const a=x+sign*m.slope*H,b=a+sign*m.ray*L;
      const frac=clamp(p*2,0,1),away=clamp(p*2-1,0,1);
      s+=line(x,src,lerp(x,a,frac),lerp(src,y,frac),copper,2.8);
      if(p>.5)s+=arrow(a,y,lerp(a,b,away),lerp(y,y-L,away),copper,2.6);
      if(guide&&add)s+=line(a,y,x,F,red,2,'5 4');
    }
    if(guide&&image)s+=circ(x,F,5,bg,red,2)+left(x+32,F-12,'Ảnh',red,16);
    if(top)s+=circ(x,y,6,copper,ink,1.8)+cross(x,y,7,bg);
    if(guide)s+=left(44,y-14,'Mặt',blue,17)+left(44,src-10,'Đáy',ink,17);
    const focusY=y+H*(c.z-z0)/h;
    if(focusY>57&&focusY<361)s+=line(32,focusY,403,focusY,moss,1.8,'7 5')+arrow(421,focusY,404,focusY,moss,2.8);
    s+=badge(29,355,377,top?'Mốc đầu · dấu ở ngay mặt trên':!add?'Tia truyền thẳng':c.wide?'Tia nghiêng · Snell':'Gần trục · góc vẽ phóng đại',blue,lilac,16);
    s+=panel(438,15,303,380)+txt(590,44,'Ngắm '+labels[c.target].toLowerCase(),moss,19)+view(590,132,m,p,guide)+
      lcd(480,220,220,f(c.z,3)+' mm','Tọa độ z tăng khi đi sâu');
    const v=Math.abs(m.diff);
    const hint=v<.0021?'Giao điểm rõ nét':guide?(m.diff>0?'Giảm z':'Tăng z'):'Chưa rõ nét';
    s+=txt(590,321,hint,v<.0021?moss:copper,18)+rect(477,340,226,14,'#e2ded1')+
      rect(477,340,226*Math.exp(-13*v),14,sea)+txt(590,379,'Độ nét tương đối',muted,16);
    return s;
  }
  function micrometer(p,guided){
    const v=step(h+.35*(1-p),.01),x=493+(v-h)*110,k=Math.round(v*100)%50;
    let s=left(30,34,'Đo riêng chiều dày thật',moss,20);
    s+=path('M88 139V210C88 304 293 304 293 210V139',ink,33)+path('M88 139V210C88 304 293 304 293 210V139',sea,26);
    s+=rect(70,115,76,42,steel,ink)+rect(146,64,104,145,glass,blue,3)+
      path('M156 152l69 -72M158 191l77 -81','white',3)+rect(250+(1-p)*6,119,84-(1-p)*6,35,steel,ink)+rect(286,106,48,61,brass,copper)+
      sizeH(146,250,232,'h',blue)+txt(198,322,'Bản kính giữa hai mặt đo',ink,17);
    s+=panel(355,43,377,298)+left(372,76,'Panme · 0,01 mm mỗi vạch',blue,18)+
      rect(366,113,x-360,118,plate,edge)+line(366,184,x,184,ink)+
      rep(3,j=>{
        const a=484.2-55*j;
        return line(a,184,a,j===1?212:153,ink)+(j===1?'':txt(a,141,6-j/2,ink,16));
      })+rect(x,100,155,178,steel,muted)+rep(13,j=>{
        const a=(k+6-j+50)%50,Y=184+12*(j-6);
        return line(x,Y,x+(!a||a%5===0?57:35),Y,j===6&&guided?red:ink,2)+(a%5?'':left(x+66,Y+5,a,ink,16));
      })+txt(542,314,'Thân cộng phần ống quay',moss,17);
    return s+badge(38,353,681,'So với hiệu tọa độ đáy thật và mặt kính trên cùng trục z.',moss,pale,17);
  }
  add(8,{
    name:'Chiết suất của bản thủy tinh',short:'Chiết suất',
    aim:'Dấu ở đáy bản kính trông như được nâng lên. Hãy tìm ba vị trí rõ nét để phân biệt độ sâu thật, độ sâu biểu kiến và độ nâng ảnh.',
    kit:'Panme và kính hiển vi có trục z hướng xuống. Dấu ở mặt trên, dấu đáy qua kính và dấu đáy khi bỏ kính đều đọc theo cùng một gốc. Số đo kính hiển vi thay đổi theo bước 0,002 mm.',
    caution:'Bản kính có hai mặt song song, môi trường ngoài lấy chiết suất 1. Với góc nhỏ dùng xấp xỉ cận trục. Khi chuyển sang tia nghiêng, hoạt họa dùng định luật Snell cho góc tới trong kính 30°. Hình độ nét chỉ là chỉ báo định tính của mô phỏng.',
    controls:[choice('tool','Dụng cụ',['Panme','Kính hiển vi']),choice('target','Lấy nét tại',labels,0,c=>!!c.tool),
      range('z','Tọa độ z',11.8,19.2,.002,12.28,'mm',c=>!!c.tool),
      choice('wide','Tia quan sát',['Gần trục','Nghiêng 30°'],0,c=>!!c.tool&&c.target===1)],
    adjust(c,key){if(key==='target'||key==='wide')c.z=c.target===0?12.28:c.target===2?18.72:c.wide?15.67:16.22},
    pre:options('Với n kính lớn hơn n không khí, nhìn gần vuông góc từ phía trên thì ảnh đáy ở đâu?', ['Cao hơn đáy thật','Sâu hơn đáy thật','Ngay trên mặt kính'],0,'Tia ló lệch xa pháp tuyến. Đường kéo dài ngược gặp nhau ở độ sâu nhỏ hơn độ sâu thật.'),
    post:options('Nếu gốc z dời xuống thêm 2 mm nhưng mọi tọa độ cùng thay đổi, kết quả n sẽ thế nào?', ['Tăng','Không đổi','Giảm'],1,'h và h′ đều là các khoảng. Trừ hai tọa độ cùng gốc giúp loại hằng số dịch.'),
    goals(rows){
      return [goal('Đọc panme','Chọn Panme. Dùng số trên thân và ống quay để đo h.',by(rows,'h')),
        ...labels.map((a,i)=>goal('Lấy nét · '+a,'Chọn Kính hiển vi, '+a+(i===1?' và Gần trục':'')+'. Điều chỉnh z đến khi nét nhất rồi Chạy để xác nhận. Dùng ± để đổi 0,002 mm.',by(rows,'z'+i)))];
    },
    columns:['Mốc','Dụng cụ','Số đọc (mm)','Biên (mm)'],
    test(c){
      const slopes=rayRatio(c.wide&&c.target===1),app=c.target===2?h:slopes.apparent;
      const target=step(z0+(c.target===0?0:app),.002),diff=c.z-target,close=Math.abs(diff)<.0021;
      const issue=!c.tool?'':!close?'Ảnh vẫn mờ. '+(diff>0?'Giảm z':'Tăng z')+' khoảng '+f(Math.abs(diff),3)+' mm rồi kiểm tra độ nét.':c.target===1&&c.wide?'Tia nghiêng tạo độ sâu biểu kiến khác. Hãy chọn Gần trục trước khi ghi h′ cho công thức tỉ số.':'';
      const value=c.tool?c.z:h,name=c.tool?labels[c.target]:'h thật';
      return {...slopes,ray:c.target===2?slopes.slope:slopes.ray,apparent:app,diff,action:c.tool?'Kiểm tra nét':'Đo chiều dày',duration:1800,issue,
        tip:c.tool?'Mũi chỉ ở cạnh bản kính biểu diễn mặt phẳng lấy nét. Thanh dưới thị kính càng đầy, dấu cộng càng rõ.':'Nhìn vạch thân cuối cùng còn lộ, rồi đếm vạch ở ống quay.',
        row:{key:c.tool?'z'+c.target:'h',z:value,cells:[name,c.tool?'Kính hiển vi':'Panme',f(value,c.tool?3:2),c.tool?'±0,002':'±0,01']},
        read:[task(name,value,'mm',c.tool?3:2,c.tool?'Đọc nguyên tọa độ z, giữ cả ba số thập phân.':'Thân đã lộ 6 mm. Mỗi vạch ống quay là 0,01 mm.',c.tool?'Vị trí nét được ghi theo cùng một gốc z.':'6 + 8 × 0,01 = 6,08.')]};
    },
    draw(c,rows,m,p,guide){return c.tool?pane(c,m,p,guide):micrometer(p,guide)},
    watch:'Chiều sâu của dấu',
    caption(c,rows,m,p,guide=true){
      if(!c.tool)return p===1?'Thân cho 6,00 mm. Vạch thứ 8 trên ống quay trùng đường ngang.':'Mặt đo di động tiến đến mặt phải của bản kính.';
      const focus=Math.abs(m.diff)<.0021?(p<1?'Đang kiểm tra vị trí nét. ':'Dấu đã nét ở z = '+f(c.z,3)+' mm. '):m.diff>0?'Mặt phẳng ngắm quá sâu. ':'Mặt phẳng ngắm còn quá cao. ';
      const info=c.target===0?'Dấu ở mặt trên là mốc đầu. Tia từ dấu đi thẳng ra không khí.':c.target===2?'Bỏ bản kính trong mô hình giúp tìm vị trí đáy thật.':guide?'Đường đứt đi ngược tia ló cắt trục ở ảnh ảo. Tia thật đi từ đáy lên.':'Tia thật đi từ đáy lên và khúc xạ ở mặt trên. Bật Chú dẫn để xem ảnh ảo.';
      return focus+info;
    },
    sketchIntro:'Tự nối tia tới, tia ló và đường kéo dài để định vị ảnh ảo theo các mốc vừa đo.',
    plan(rows){
      const surface=by(rows,'z0').z,real=by(rows,'h').z,vis=by(rows,'z1').z-surface;
      const x=1.5*(1+2/vis);
      return sketch.plan({name:'Dựng tia ló và tìm giao điểm ảo',brief:'Lấy mặt trên làm y = 0, hướng lên dương. Đánh dấu đáy thật tại x = 0 rồi điểm ló (1,5 · 0). Tia ló đi qua (2,25 · 2) trong mô hình gần trục. Kéo dài tia này về x = 0 để đặt ảnh ảo.',
        xr:[-1,4],yr:[-7,3],xt:[0,1,2,3,4],yt:[-6,-4,-2,0,2],xLabel:'x (mm)',yLabel:'Cao độ y (mm)',equal:true,dp:[2,2],delta:[.14,.18],
        targets:[['Đáy thật trên trục',0,-real],['Điểm ló',1.5,0],['Điểm trên tia ló',x,2],['Ảnh ảo trên trục',0,-vis]],
        under:q=>rect(q.X(-1),q.Y(0),q.X(4)-q.X(-1),q.Y(-real)-q.Y(0),'#cbeaf066',blue,0,1)+line(q.X(0),q.Y(-7),q.X(0),q.Y(3),edge,1.5,'5 6'),
        paths:(q,pts,color,dash)=>[[0,1],[1,2],[1,3]].map(([i,j])=>pts[i]&&pts[j]?line(q.X(pts[i][0]),q.Y(pts[i][1]),q.X(pts[j][0]),q.Y(pts[j][1]),color,2.4,j===3?'4 5':dash):'').join(''),
        why:'Khoảng từ ảnh tới mặt trên là '+f(vis,3)+' mm. Khoảng giữa ảnh và đáy là độ nâng. Dùng khoảng thứ nhất trong mẫu số của n.'});
    },
    bridge:'Lấy h từ panme để tính n. Kính cho độ sâu biểu kiến h′ từ hai mốc mặt trên và ảnh đáy. Khoảng cách từ mặt trên đến đáy thật chỉ để kiểm tra chéo h. Biên của n vì thế dùng một số đọc panme và hai số đọc tọa độ.',
    formulas:['h′ = z ảnh − z mặt','δ = h − h′','n ≈ h/h′'],
    errors:'Panme ±0,01 mm, kính hiển vi ±0,002 mm ở mỗi tọa độ. Tính biên n từ h panme và hai tọa độ dùng cho h′. Trong ví dụ chỉ xét các biên dụng cụ đã ghi.',
    calc(rows){
      const H=by(rows,'h').z,[a,b,d]=[0,1,2].map(i=>by(rows,'z'+i).z),v=b-a,N=H/v,err=N*(.01/H+.004/v);
      return {note:'Dùng chiều dày h của panme ở bước tính n. Giữ chiều dương hướng xuống của trục z, khác chiều y ở bản vẽ tia.',tasks:[
        task('Chiều dày kiểm tra từ hai mốc thật',d-a,'mm',3,'Lấy z đáy bỏ kính trừ z mặt.',f(d,3)+' − '+f(a,3)+'.'),
        task('Độ sâu biểu kiến h′',v,'mm',3,'Lấy vị trí ảnh trừ tọa độ mặt trên.',f(b,3)+' − '+f(a,3)+'.'),
        task('Độ nâng ảnh',H-v,'mm',3,'So chiều dày panme và h′.',f(H,2)+' − '+f(v,3)+'.'),
        task('Chiết suất tương đối n',N,'',4,'Dấu được nhìn từ phía không khí. Dùng n ≈ h/h′.',f(H,2)+' / '+f(v,3)+'.'),
        task('Biên thiết bị của n',err,'',5,'Biên h′ bằng tổng hai biên tọa độ.','n × (0,01/'+f(H,2)+' + 0,004/'+f(v,3)+').')
      ],summary:'Chiết suất trong giới hạn cận trục xấp xỉ '+f(N,4)+' ± '+f(err,4)+'.',check:'Hai phép đo chiều dày chênh nhau '+f(Math.abs(H-d+a),3)+' mm. Với tia nghiêng 30°, đường kéo dài chỉ cho độ sâu '+f(rayRatio(true).apparent,3)+' mm. Khi ấy tỉ số h/h′ không còn cho đúng n.'};
    },
    journal:'Điều gì trên hình cho thấy dấu là ảnh ảo? So sánh điều kiện của phép đo cận trục và trường hợp tia nghiêng.',
    refs:[book(3,'1-3-refraction','Định luật khúc xạ'),book(3,'2-3-images-formed-by-refraction','Ảnh do khúc xạ')]
  });

})();


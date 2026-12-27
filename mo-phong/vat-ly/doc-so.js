/* Bàn đọc gần dùng lại đại lượng của từng mô hình. Không tự ghi hàng hay cộng điểm. */
'use strict';
VL.reader=(()=>{
  const {f,step,compact,seq,rep,esc,clamp,pi,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,bg,pale,lilac,sand,
    rect,line,path,txt,left,right,poly,circ,ell,cross,arrow,spot,group,rot,svg}=VL;
  const letters=['A','B','C','D','E'];
  // Phần phóng đại dùng màu mực của mô hình chính. Không lặp các id gradient trong SVG thứ hai.
  const cap=(x,y,t,c=blue)=>txt(x,y,t,c,20);
  const note=(x,y,t,c=muted)=>txt(x,y,t,c,17);
  const hit=(x,y,w,h)=>[x-w/2,y-h/2,w,h];
  const bin=(x,y,w,h)=>rect(x-w/2,y-h/2,w,h,'#f8f9f6',edge,7);
  function plate(title,hint,h=180){
    return {title,hint,h,draw:'',cells:[],initial:0};
  }
  function pick(s,box,label,values,explain=''){
    s.cells.push({box,label,values,explain});
  }
  const measure=(s,box,label,index,value,why='')=>pick(s,box,label,[[index,value]],why);
  function tune(s,box,label,key,value,why=''){
    s.cells.push({box,label,tune:[key,value],explain:why});
  }
  function memo(s,box,label,why){s.cells.push({box,label,explain:why})}
  function draw(s,hover=-1,marks=[]){
    const art=s.draw+s.cells.map(({box:[x,y,w,h],label},i)=>{
      const chosen=marks.includes(i),color=hover===i?copper:chosen?moss:'transparent';
      const visible=hover===i||chosen;
      return `<rect class="probePoint" data-grab="${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="transparent" stroke="${color}" stroke-width="${visible?3:1}" stroke-dasharray="${chosen?'none':'7 4'}"><title>${esc(label)}</title></rect>`;
    }).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${s.h}" font-family="Segoe UI,Arial,sans-serif" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rect(0,0,760,s.h,bg,'none',0)}${art}</svg>`;
  }
  function vernier(m,c){
    const s=plate('Tìm đúng cặp vạch','Đặt ngón tay lên cặp vạch trùng nhau dưới kính phóng đại. Dò sang hai bên để so độ lệch. Mỗi bước k thêm 0,02 mm vào phần nguyên.',189);
    const dx=49,origin=56,k=m.k;
    s.draw=left(25,29,'Thước chính',blue,19)+right(293,29,'mm',muted,17)+
      rect(24,41,278,49,'#e5efef',muted,2)+rect(24,90,278,39,'#faf0dc',muted,2)+line(24,90,302,90,ink);
    const lo=Math.max(0,m.whole-2),x=origin+(m.x-lo)*dx;
    s.draw+=rep(5,j=>{const u=origin+j*dx;
      return line(u,69,u,90,ink,2)+note(u,62,lo+j,ink);
    });
    s.draw+=rep(6,j=>{
      const u=x+j*.98*dx;
      return u>299?'':line(u,90,u,j?110:124,j?blue:moss,j?2:3);
    })+arrow(x,149,x,127,moss)+note(160,175,'Gốc 0 của du xích',moss);
    const begin=clamp(k-(1+m.whole%3),0,45);
    s.draw+=line(323,17,323,170,edge,1.3)+left(343,29,'Phóng đại độ lệch · k',blue,19);
    for(let j=0;j<5;j++){
      const v=begin+j,a=380+75*j,b=a+(k-v)*5.5;
      s.draw+=bin(a,104,68,120)+line(a,55,a,92,ink,3)+line(b,97,b,129,blue,3)+cap(b,154,v,blue);
      measure(s,hit(a,104,71,127),'Vạch k = '+v,0,step(m.whole+.02*v,.01),
        'Phần nguyên '+m.whole+' mm cộng '+v+' × 0,02 mm. Kiểm tra hai nét đen và xanh có cùng phương thẳng đứng không.');
    }
    return s;
  }
  function balance(m,c){
    const s=plate('Khi nào số chỉ dùng được?','Bốn hình ghi lại cùng chiếc cân. Chạm vào lần đọc ở trạng thái đã ổn định. Sổ cần khối lượng đang hiện, kể cả phần khay.',179);
    const times=[.1,.18,.45,1],q=p=>p<.76?step(m.x*(1-Math.exp(-7*p)*Math.cos(17*p)),.02):m.x;
    s.draw=left(24,25,c.load?'Khay và ống':'Chỉ có khay',blue,19)+right(734,25,'Theo chiều thời gian →',muted,17);
    times.forEach((p,i)=>{
      const x=103+184*i,v=q(p),t=f(v,2)+' g';
      s.draw+=rect(x-82,44,164,110,'#e5eaeb',muted,9)+rect(x-73,62,146,49,'#183e40',ink,4)+
        txt(x,95,t,'#e2ffeb',23)+circ(x-55,132,5,i===3?moss:copper,'none')+note(x+8,138,i===3?'Ổn định':'Dao động',ink);
      measure(s,hit(x,99,174,124),'Lần '+(i+1)+' · '+t,0,v,i===3?'Đèn ổn định đã bật. Khối lượng khay sẽ được trừ ở phần tính.':'Đèn còn báo dao động. Một số thoáng qua có thể lệch dù đã có đủ chữ số.');
    });
    return s;
  }
  function timer(m,c){
    const s=plate('Đếm nhịp trở về cùng biên','Mỗi chấm đánh dấu một lần thanh về biên ban đầu. Kéo đến dấu kết thúc loạt để giữ thời gian tổng. Biên bên kia chỉ cách nửa chu kỳ.',200);
    const n=m.N,X=j=>40+680*j/n,Y=j=>96-42*Math.cos(2*pi*j);
    s.draw=left(22,25,'Góc lệch theo số chu kỳ',blue,19)+right(734,25,'Trục '+(c.axis?'B':'A'),moss,18)+
      line(31,96,729,96,muted,1.4,'5 4')+poly(seq(n*24+1,i=>[X(i/24),Y(i/24)]),blue,2.3);
    for(let j=0;j<=n;j++){
      const x=X(j),value=step(m.T*j,.01),W=Math.min(58,659/n);
      s.draw+=line(x,62,x,144,edge,1,'3 5')+spot(x,54,moss,j===0?1:0)+
        (n===5||j%5===0?cap(x,171,j,ink):'');
      const label=j+' chu kỳ · '+f(value,2)+' s';
      measure(s,hit(x,107,W,135),label,0,value,j?'Khoảng từ mốc đầu đến đây gồm '+j+' chu kỳ. Đối chiếu số chu kỳ yêu cầu rồi mới ghi.':'Đồng hồ khởi động ở biên. Khi ấy số chu kỳ trọn vẫn bằng 0.');
    }
    return s;
  }
  function rotor(m){
    const s=plate('Tách hai chặng trên đồ thị độ cao','Chạm điểm thấp nhất để giữ thời gian rơi, rồi chọn mức hồi lên trên thước bên phải. Đỉnh thứ hai thấp hơn vì cơ năng đã hao hụt.',214);
    const X=t=>39+384*t/m.total,Y=h=>155-103*h/m.h;
    const height=t=>t<=m.down?m.h*(1-(t/m.down)**2):m.up*(1-((m.total-t)/m.ascend)**2);
    s.draw=left(25,25,'Độ cao theo thời gian',blue,19)+right(733,25,'Đỉnh hồi · mm',moss,19)+
      line(39,41,39,156,ink)+line(39,156,434,156,ink)+
      poly(seq(49,i=>{const t=m.down*i/48;return [X(t),Y(height(t))]}),blue,3)+
      poly(seq(49,i=>{const t=m.down+m.ascend*i/48;return [X(t),Y(height(t))]}),moss,3)+
      line(463,21,463,193,edge,1.2);
    [0,m.down,m.total].forEach((t,j)=>{
      const x=X(t),v=step(t,.001);
      s.draw+=spot(x,Y(height(t)),j===1?red:blue)+line(x,Y(height(t))+8,x,159,edge,1.2,'3 4')+
        txt(x+(j===0?14:0),186,f(v,3)+' s',ink,18);
      const a=j===0?64:x;
      measure(s,hit(a,120,73,159),['Lúc thả','Chạm đáy','Hết hồi'][j]+' · '+f(v,3)+' s',0,v,
        ['Đây là mốc bắt đầu.','Đồng hồ rơi dừng ở đây. Bánh xe vẫn đang quay.','Đây là thời gian của cả hai chặng. Công thức rơi nhanh dần chỉ dùng chặng xuống.'][j]);
    });
    const offset=m.H%3+1;
    for(let j=0;j<5;j++){
      const v=m.H+j-offset,y=181-j*33;
      s.draw+=line(502,y,532,y,ink,2)+txt(562,y+6,v,ink,18);
      if(j===offset)s.draw+=arrow(720,y,589,y,red,2.7);
      measure(s,hit(607,y,232,31),'h₂ = '+v+' mm',1,v,'Đọc vạch ngang đầu mũi tên, tính từ gốc dưới. Đó là độ cao h₂, chưa lấy h₁ trừ h₂.');
    }
    return s;
  }
  function thermal(m,c){
    const analog=!!c.dial,unit=analog?.5:.1;
    const s=plate(analog?'Một vạch kim bằng bao nhiêu?':'Đọc cả chữ số sau dấu phẩy',analog?
      'Thang 15 mV có 30 khoảng. Chọn đúng vạch ngang với kim trong phần phóng đại của sáu khoảng đầu.':
      'Vị trí màu đỏ biểu diễn tín hiệu khi màn hình đã đứng yên. Kéo tới nấc tương ứng. Giữ cả phần chặn trong số đọc này.',183);
    const first=analog?0:Math.max(0,Math.round(m.v*10)-2-(Math.round(m.v*10)%3));
    s.draw=left(25,25,analog?'Sáu khoảng đầu của thang kim':'Thang số · một bước 0,1 mV',blue,19)+
      right(730,25,'Đầu chuẩn '+f(m.R,0)+' °C',moss,18)+line(51,92,709,92,ink);
    const X=j=>72+103*j;
    for(let j=0;j<7;j++){
      const v=step((first+j)*unit,.1),x=X(j);
      s.draw+=line(x,92,x,115,ink,2.3)+cap(x,147,f(v,1),blue);
      measure(s,hit(x,106,95,117),f(v,1)+' mV',0,v,analog?
        j+' khoảng × 0,5 mV cho '+f(v,1)+' mV. Mức 15 mV dùng để tính biên toàn thang.':
        'Đầu tham chiếu ở '+m.R+' °C. Giữ nguyên số đọc và đơn vị mV. Phần chặn được tìm riêng từ các mốc chuẩn.');
    }
    s.draw+=arrow(X(m.v/unit-first),43,X(m.v/unit-first),88,red,3.7)+right(739,147,'mV',muted,18);
    return s;
  }
function micrometer(d,word){
    const k=Math.floor(2*d+1e-8),m=Math.round(d*100)-50*k;
    const s=plate('Lấy vạch thân rồi dò ống quay','Trên thân, vạch trên là milimét nguyên và vạch dưới là nửa milimét. Ở phần quay, chạm số ngang đường đỏ để ghép số đọc '+word+'.',215);
    s.draw=left(25,28,'Thân cố định · mm',blue,19)+right(736,28,'Vạch trên ống quay',blue,19)+
      rect(30,62,335,98,'#e7eded',muted,4)+line(32,111,363,111,ink,2.3)+
      path('M365 54L431 43V183L365 171Z',muted,1.7,'#c6d7d8')+
      rect(431,43,286,140,'#e9eeee',muted,4);
    const one=56;
    for(let j=0;j<6;j++){
      const a=k-j,x=365-(d-a*.5)*2*one;
      if(x<43)break;
      s.draw+=line(x,111,x,a%2?140:84,ink,2.4)+(a%2?'':cap(x,80,a/2,ink));
    }
    const centre=365-(d-.5*k)*2*one;
    s.draw+=arrow(centre,181,centre,146,moss)+note(165,193,'Mép ống quay ở bên phải',moss);
    for(let j=0;j<5;j++){
      const a=(m+2-j+50)%50,y=111+(j-2)*30;
      s.draw+=line(365,y,460+(a%5?0:34),y,ink,2.2)+(j===2?line(329,y,547,y,red,2.8):'')+cap(574,y+7,a,blue);
      if(j===2)s.draw+=arrow(680,y,603,y,red,3.1);
      measure(s,hit(581,y,250,28),'Ống quay · vạch '+a,0,step(k*.5+.01*a,.01),
        'Thân có '+k+' nửa milimét, tức '+f(k*.5,2)+' mm. Cộng thêm '+a+' × 0,01 mm từ phần quay.');
    }
    return s;
  }
  function fall(m){
    const s=plate('Bấm đúng đoạn đồng hồ đo','Đặt tay lên từng đoạn A → B và B → C. Đọc thời gian riêng từng đoạn rồi đối chiếu vận tốc. Hai đoạn có độ dài bằng nhau.',192);
    const X=j=>45+j*335;
    s.draw=left(22,26,'Tâm bi qua ba vạch',blue,19)+right(732,26,'Chiều rơi →',moss,18)+
      rect(30,50,700,55,'#e6ede0',edge,8)+line(47,78,712,78,muted,1.3,'4 5');
    for(let i=0;i<3;i++){
      const x=X(i);
      s.draw+=line(x,46,x,109,blue,2.2)+circ(x,78,9,blue,bg,2)+cap(x,134,letters[i],blue)+note(x,160,40+i*60+' mm');
    }
    for(let i=0;i<2;i++){
      const x=X(i)+167.5,v=m.t;
      s.draw+=arrow(x-123,78,x+123,78,moss,2.6,true)+note(x,64,'60 mm',moss)+cap(x,130,f(v,3)+' s',ink)+note(x,159,letters[i]+' → '+letters[i+1]);
      measure(s,hit(x,106,226,132),letters[i]+' → '+letters[i+1]+' · '+f(v,3)+' s',i,v,
        'Đồng hồ '+(i+1)+' đo đúng 0,060 m. Tốc độ trung bình theo số ghi là '+f(.06/v,5)+' m/s. Đầu đoạn bắt đầu khi tâm bi qua '+letters[i]+'.');
    }
    return s;
  }
  function flash(m){
    const s=plate('Chọn cửa sổ đếm chớp','Kéo từ đầu dải sang mốc sáng kết thúc loạt. Một lần chọn giữ cả số mốc lẫn thời gian. Đối chiếu số khoảng trọn trước khi tính chu kỳ.',175);
    const X=j=>40+680*j/m.N;
    s.draw=left(24,25,'Các lần đèn sáng',blue,19)+right(738,25,'Dấu đầu đặt ở 0 s',moss,18)+
      line(38,83,720,83,ink,2.3);
    for(let j=0;j<=m.N;j++){
      const x=X(j),v=step(m.T*j,.01);
      s.draw+=circ(x,83,11,sand,copper,2.1)+line(x,54,x,63,copper,2)+line(x-12,58,x-9,64,copper,2)+line(x+12,58,x+9,64,copper,2)+
        cap(x,123,j+1,j===0?copper:blue)+
        (j%5?'':note(x,150,f(v,2)+' s'));
      pick(s,hit(x,101,Math.min(68,662/m.N),112),(j+1)+' mốc · '+f(v,2)+' s',[[0,j+1],[1,v]],
        j?'Từ dấu đầu tới dấu '+(j+1)+' có '+j+' khoảng. Chia cho '+j+' được khoảng '+f(v/j,4)+' s mỗi nhịp.':'Dấu này khởi động đồng hồ. Cần ít nhất một khoảng thời gian để suy ra chu kỳ.');
    }
    return s;
  }
  function circuit(m,c){
    if(c.mode===0){
      const s=plate('Xác định đúng trị số thuần trở','So phần tử trên bàn với hai phần tử dưới đây. Chọn đúng bộ phận có số đọc ôm kế cần ghi. Hai số là dữ kiện của mô hình ở 30 °C.',177);
      for(const load of [0,1]){
        const x=load?553:207,r=VL.labs[7].test({...c,mode:0,load}).r;
        s.draw+=bin(x,88,321,144)+line(x-96,63,x-42,63,ink,2.5)+line(x+42,63,x+96,63,ink,2.5);
        if(load)s.draw+=rep(4,j=>path(`M${x-42+21*j} 63q10.5 -38 21 0`,copper,3.2));
        else s.draw+=line(x-42,63,x+42,63,ink)+circ(x,63,24,sand,copper,2)+line(x-16,47,x+16,79,copper,2.3)+line(x-16,79,x+16,47,copper,2.3);
        const label=load?'Cuộn dây':'Bóng đèn';
        s.draw+=cap(x,116,label,moss)+note(x,142,f(r,1)+' Ω',ink);
        measure(s,hit(x,88,330,153),label+' · '+f(r,1)+' Ω',0,r,load===c.load?'Ghi số ôm kế trước khi phân tích biểu đồ tín hiệu.':'Trên bàn đang là phần tử còn lại. Hai phần tử có điện trở khác nhau.');
      }
      return s;
    }
    const s=plate('Tách dòng điện và công suất','Chọn hai ô có đúng đại lượng cần ghi. Dòng và công suất có đơn vị riêng. Với cuộn dây trong AC, chú ý phần lệch pha.',191);
    const cols=[['Điện áp',f(m.U,2),'V'],['Dòng điện',f(m.i,1),'mA'],['Công suất',f(m.P,1),'mW']];
    s.draw=left(24,26,c.load?'Cuộn dây':'Bóng đèn',blue,19)+right(735,26,c.mode===2?'AC · U và I hiệu dụng':'DC · U và I một chiều',moss,18);
    cols.forEach(([tag,v,u],i)=>{
      const x=135+245*i;
      s.draw+=bin(x,105,222,125)+cap(x,74,tag,blue)+rect(x-94,87,188,58,'#183e40',ink,5)+txt(x,124,v+' '+u,'#e2ffeb',23);
      const box=hit(x,105,231,134),label=tag+' · '+v+' '+u;
      if(!i)memo(s,box,label,'Điện áp đã là thông số đặt cho phép so sánh. Hai trường còn cần ghi là dòng điện và công suất trung bình.');
      else measure(s,box,label,i-1,i===1?m.i:m.P,i===1?'Trong bảng đang dùng mA. Khi tính trở bằng Ω, đổi dòng sang A.':
        'P = UI cosφ trong AC hình sin. Tỷ số P/(UI) ở lượt này xấp xỉ '+f(m.P/(m.U*m.i),3)+'.');
    });
    return s;
  }
  // Thước tinh giữ nguyên nấc điều khiển gốc. Chỉ thay vị trí quan sát khi người học chọn một nấc.
  function precision(title,hint,key,unit,values,current,labels,drawPoint){
    const s=plate(title,hint,195),w=696/values.length;
    s.draw=left(25,26,labels[0],blue,19)+right(733,26,labels[1],moss,18);
    values.forEach((v,j)=>{
      const x=32+w*(j+.5),hot=Math.abs(v-current)<1e-9;
      s.draw+=rect(x-w/2+4,42,w-8,133,hot?pale:'#f6f8f6',hot?moss:edge,6,hot?2.4:1.1)+drawPoint(x,v,j,w,hot);
      const label=f(v,key==='z'?3:key==='I'?1:0);
      s.draw+=txt(x,155,label,hot?moss:ink,values.length<=7?19:17);
      tune(s,hit(x,108,w-2,139),label+' '+unit,key,v);
      if(hot)s.initial=j;
    });
    return s;
  }
  function windowAt(goal,count,inc,min,max,anchor){
    const start=clamp(anchor-inc*((count-1)/2),min,max-(count-1)*inc);
    const lo=clamp(Math.min(goal,Math.max(start,goal-(count-1)*inc)),min,max-(count-1)*inc);
    return seq(count,j=>step(lo+inc*j,inc));
  }
  function microscope(m,c){
    if(!c.tool)return micrometer(m.row.z,'bề dày');
    const z=step(c.z-m.diff,.002);
    if(m.issue){
      if(c.target===1&&c.wide)return null;
      const values=windowAt(z,7,.002,11.80,19.20,step(z,.01));
      return precision('So nét ở bảy vạch liền nhau','Dãy dưới phóng đại vùng gần điểm ngắm. Chọn dấu cộng sắc nhất để chỉnh kính ảo. Một nấc z cách 0,002 mm. Mô hình cho phép lệch một nấc so với tâm. Sau đó đọc tọa độ trên thước.', 'z','mm',values,c.z,['Thị kính · '+m.row.cells[0],'z · mm'],(x,v)=>{
        const d=Math.abs(v-z)/.002;
        return circ(x,89,34,'#203936',muted,1.5)+rep(7,h=>{const a=h-3;
          return group(cross(x+a*d*.85,89+a*d*.85,22,'#def6e7'),'',`opacity="${a?.11:1/(1+d*.7)}"`);
        });
      });
    }
    return readScale('Giữ cùng gốc tọa độ','Chạm nấc trùng tâm dấu chỉ. Giữ cả ba số sau dấu phẩy. Khi có hai vị trí, hiệu tọa độ mới cho khoảng sâu cần tính.',m.read[0],.002,3,0,'Tọa độ z · mm','Một bước 0,002 mm');
  }
  function readScale(title,hint,q,inc,d,i,main,unit){
    const s=plate(title,hint,173),pos=2+(Math.abs(Math.round(q.value/inc))%3);
    s.draw=left(22,27,main,blue,19)+right(736,27,unit,moss,18)+
      rect(21,49,718,100,'#eaf0ef',edge,6)+line(35,84,725,84,ink,1.9);
    for(let j=0;j<7;j++){
      const x=68+104*j,v=step(q.value+(j-pos)*inc,inc),a=f(v,d);
      s.draw+=line(x,84,x,106,ink,2)+cap(x,135,a,blue);
      if(j===pos)s.draw+=arrow(x,44,x,79,red,3.5);
      measure(s,hit(x,103,96,110),a+' '+q.unit,i,v,q.hint);
    }
    return s;
  }
  function lenses(m,c){
    if(!m.issue)return readScale(c.kind?'Khoảng từ kính tới màn':'Tọa độ kính trên băng','Chạm vạch đối diện mũi chỉ. Đọc theo đúng gốc của phép dựng đang chọn. Vị trí này chưa phải tiêu cự.',m.read[0],1,0,0,c.kind?'KB · mm':'Khoảng từ vật tới K · mm','Nấc chính 1 mm');
    const q=m.val-m.diff,values=windowAt(q,9,1,c.kind?64:110,c.kind?128:380,step(q,8));
    return precision('Dịch tới ảnh nét nhất','Mỗi khung biểu diễn một vị trí liên tiếp cách nhau 1 mm. Chọn đốm nhỏ nhất. Ở phép Bessel, dãy này chỉ xét một nửa băng mỗi lượt.',c.kind?'v':'x','mm',values,m.val,
      [c.kind?'Màn sau kính K':m.near?'Nửa gần vật':'Nửa gần màn',c.kind?'KB · mm':'Vị trí K · mm'],(x,v)=>{
        const r=3+Math.abs(v-q)*3.2;
        return rect(x-30,53,60,72,'#273f47',ink,4)+line(x-26,89,x+26,89,'#63888f',1.2,'3 4')+
          circ(x,89,r,gold,'none')+circ(x,89,Math.max(2,r*.55),'#fff3d0','none');
      });
  }
  function spectrum(m,c){
    if(!m.issue)return readScale('Dò tọa độ có dấu','Đọc tọa độ của riêng vạch này. Chỉ sau khi ghi cả hai phía mới lấy nửa hiệu để loại độ dời gốc.',m.read[0],1,0,0,m.signed<0?'Phía trái · mm':'Phía phải · mm','Vạch tâm lệch gốc thước');
    if(m.coord==null||Math.abs(m.coord)>320||m.N!==300||c.L!==400||c.m>3)return null;
    const goal=c.x+m.off,values=windowAt(goal,9,1,-320,320,step(goal,8));
    const s=precision('Đặt con trỏ ở tâm vệt','Trong dải phóng đại, chọn milimét gần nhất với tâm sáng. Giữ dấu âm nếu con trỏ ở bên trái gốc thước.', 'x','mm',values,c.x,['Bậc '+(m.signed>0?'+':'')+m.signed,'Tọa độ thước · mm'],(x,v)=>{
      const d=Math.abs(v-m.coord),n=5+24*Math.exp(-d*d/1.6);
      return rect(x-30,53,60,73,'#262d3d',ink,3)+rect(x-n/2,58,n,63,d<.5?'#ffb281':d<1.5?'#d85947':'#7d3d43','none',1);
    });
    return s;
  }
  function symbols(){
    const s=plate('Đọc một nhánh hay so hai nút?','Hai vị trí trên hình là ký hiệu trong mô phỏng. Chọn thứ tự của hai đại lượng, một trên nhánh chính và một giữa hai nút. Chỉ xét sơ đồ ảo.',171);
    [[1,'A','V'],[2,'V','A']].forEach(([place,a,b],j)=>{
      const x=192+j*376;
      s.draw+=bin(x,85,346,141)+line(x-145,61,x-46,61,ink,2.5)+
        circ(x-94,61,23,pale,moss,2.4)+txt(x-94,69,a,moss,23)+
        line(x+48,61,x+141,61,ink,2.3)+line(x+48,61,x+48,31,ink,2.2)+line(x+141,61,x+141,31,ink,2.2)+
        circ(x+48,31,4,ink,ink)+circ(x+141,31,4,ink,ink)+circ(x+93,61,23,lilac,blue,2.4)+txt(x+93,69,b,blue,23)+
        note(x-94,115,'Trên nhánh',ink)+note(x+93,115,'Giữa hai nút',ink);
      tune(s,hit(x,85,354,149),a+' trên nhánh · '+b+' qua hai nút','place',place);
    });
    return s;
  }
  function gates(m){
    const s=plate('Một xung có cả độ rộng và thời điểm','Ở mỗi cổng, chạm chiều rộng xung để lấy τ theo mili giây. Chọn tiếp vạch giữa để lấy t theo giây. Bề ngang hai xung dùng cùng một thang thời gian.',237);
    s.draw=left(22,24,'Tín hiệu khi cờ che tia',blue,19)+right(732,24,'Thời lượng và mốc giữa',moss,18);
    for(let j=0;j<2;j++){
      const info=j?m.B:m.A,mid=j?m.t2:m.t1,duration=info.duration*1000;
      const y=88+j*92,x=245,r=119*info.duration/Math.max(m.A.duration,m.B.duration);
      s.draw+=left(24,y+6,'Cổng '+(j+1),blue,19)+
        poly([[101,y+14],[x-r,y+14],[x-r,y-12],[x+r,y-12],[x+r,y+14],[387,y+14]],moss,2.6)+
        line(x,y-32,x,y+34,violet,2.3,'3 4')+arrow(x-r,y-24,x+r,y-24,copper,1.9,true)+
        bin(487,y,146,70)+bin(658,y,156,70)+note(487,y-6,'Độ rộng τ',copper)+note(658,y-6,'Mốc giữa t',violet)+
        cap(487,y+20,f(duration,1)+' ms',ink)+cap(658,y+20,f(mid,4)+' s',ink);
      const width='Cổng '+(j+1)+' · τ = '+f(duration,1)+' ms',time='Cổng '+(j+1)+' · t = '+f(mid,4)+' s';
      const wwhy='Độ rộng τ là thời gian mép sau đi tới tia kể từ lúc mép trước chạm tia. Đổi sang giây khi tính v = ℓ/τ.';
      const twhy='Mốc giữa nằm giữa thời điểm bắt đầu và kết thúc xung. Với gia tốc không đổi, v tại đây bằng ℓ/τ.';
      measure(s,hit(x,y-24,2*r+15,23),width,j*2,duration,wwhy);
      measure(s,hit(x,y+13,52,47),time,j*2+1,mid,twhy);
      measure(s,hit(487,y,152,78),width,j*2,duration,wwhy);
      measure(s,hit(658,y,164,78),time,j*2+1,mid,twhy);
    }
    return s;
  }
  function axes(title,hint,name,xlabel,ylabel,values,why,xt,yt,top){
    const s=plate(title,hint,183);
    const sx=v=>63+296*(v-xt[0])/(xt.at(-1)-xt[0]),sy=v=>131-88*v/top;
    const u=sx(values[0].value),v=sy(values[1].value);
    s.draw=left(24,25,name,blue,19)+line(63,43,63,131,ink,2.1)+line(63,131,359,131,ink,2.1)+
      xt.map(x=>line(sx(x),131,sx(x),137,moss,1.8)+note(sx(x),157,compact(x),moss)).join('')+
      yt.map(y=>line(57,sy(y),63,sy(y),blue,1.6)+right(51,sy(y)+5,compact(y),blue,17)).join('')+
      line(63,v,u,v,blue,2,'5 4')+line(u,v,u,131,moss,2,'5 4')+spot(u,v,red,1);
    for(let i=0;i<2;i++){
      const y=55+72*i,tag=i?ylabel:xlabel,v=values[i],q=f(v.value,v.d)+' '+v.unit;
      s.draw+=rect(390,y-31,344,62,i?lilac:pale,edge,6)+left(404,y+6,tag,i?blue:moss,18)+right(718,y+7,q,ink,21);
      measure(s,hit(563,y,352,66),tag+' · '+q,i,v.value,why[i]);
    }
    return s;
  }
  function frequency(m,c,next){
    if(!m.issue)return axes('Chuyển một điểm vào hai cột','Trên hình chính, đọc trục tần số trước rồi tới trục dòng. Chạm từng giá trị bên phải để đưa vào ô tương ứng. Đường đứt dóng theo hai trục của chính điểm đang đọc.',
      'I (mA) theo f (Hz)','x · Tần số','y · Dòng điện',m.read,[
        'Ghi f theo hertz. Khi cần tần số góc, nhân với 2π ở bước tính.',
        'Dòng là giá trị hiệu dụng. Khi công suất bằng nửa đỉnh, dòng còn 1/√2 lần dòng đỉnh ở cùng R.'
      ],[200,550,900],[0,50,100],110);
    const id=next?.i;
    const branch=c.wide||id===2?0:id===3?-1:id===4?1:c.freq<500?-1:1;
    const mid=branch<0?400:branch>0?625:500;
    const label=branch===0?'So pha điện áp với dòng':'So I với mức nửa công suất';
    const values=windowAt(mid,7,1,200,900,step(mid,5));
    return precision(label,branch===0?'Đọc độ lệch pha trên từng khung. Chọn tần số mà pha bằng 0. Chiều dài nét chỉ độ lớn của góc gần điểm đó.':
      'Chọn tần số mà I gần mức nửa công suất nhất. Tần số trên mỗi ô cách nhau 1 Hz. Vạch đứt là mức cần tìm.',
      'freq','Hz',values,c.freq,[branch===0?'Pha · độ':'I hiệu dụng · mA','Tần số · Hz'],(x,v)=>{
        const a=VL.labs[12].test({...c,freq:v}),value=branch===0?a.phi*180/pi:a.reading;
        const delta=branch===0?value:value-100/Math.sqrt(2);
        const y=107-clamp(delta*(branch===0?15:23),-17,17);
        return txt(x,73,f(value,branch===0?1:2)+(branch===0?'°':''),blue,18)+
          line(x-31,107,x+31,107,copper,2,'4 4')+line(x,107,x,y,blue,2.8)+spot(x,y,blue);
      });
  }
  function threshold(m,c,next){
    if(!m.issue)return axes('Đọc hai dòng theo đúng đơn vị','Dóng từ điểm trên đặc tuyến xuống trục I và sang trục J. Chạm lần lượt hai tọa độ trên bảng đọc. Mỗi lần chỉnh dòng cuộn, vị trí điểm đỏ thay đổi theo.',
      'J (mA) theo I (A)','x · Dòng cuộn','y · Dòng anốt',m.read,[
        'Dòng cuộn quyết định B qua B = kI. Dòng này đang tính bằng ampe.',
        'Dòng anốt là tín hiệu để tìm vị trí hai phía của 5 mA. Khi xác định I* bằng nội suy, giữ nhất quán đơn vị ở trục J.'
      ],[.8,1.6,2.4],[0,5,10],10.5);
    const I0=seq(17,i=>step(.8+i*.1,.1)).find(I=>VL.labs[13].test({...c,I}).J<5);
    const side=next?.i==null||next.start.voltage!==c.voltage?'hai phía của':next.i%2?'ngay dưới':'ngay trên';
    return precision('So hai phía của đường 5 mA','Hãy chọn dòng cuộn cho số J gần nhất '+side+' 5 mA. Nét đứt dùng chung một độ cao. Bảng chỉ mô tả tín hiệu trên mô hình.', 'I','A',
      windowAt(I0,7,.1,.8,2.4,step(I0,.2)),c.I,['Dòng anốt J · mA','Dòng cuộn I · A'],(x,I)=>{
        const a=VL.labs[13].test({...c,I});
        return txt(x,70,f(a.J,2),blue,18)+line(x-32,105,x+32,105,copper,2,'4 4')+spot(x,105-(a.J-5)*4.3,blue);
      });
  }
  function heat(m,c){
    const s=plate('Tách ba công suất trên cùng một thang','Đi theo nhãn đồng hồ đang chọn. Chạm đúng thanh mô tả phần phát, phần ròng hoặc công suất cấp. Độ dài các thanh dùng cùng tỉ lệ. Do mỗi số được làm tròn riêng, tổng hai số đọc có thể lệch 0,001 W so với số chỉ trực tiếp.',204);
    const rows=[['Phát toàn phần',m.out,1,copper,'Năng lượng vật phát ra trong một giây. Vật ở 300 K vẫn phát bức xạ.'],
      ['Trao đổi ròng',m.out-m.inward,0,moss,'Lấy phần phát trừ phần hấp thụ từ nền. Khi hai phía cân bằng, hiệu bằng 0.'],
      ['Công suất cấp',m.out-m.inward+m.loss,2,blue,'Khi nhiệt độ ổn định, phần cấp bù cả công suất bức xạ ròng và hao phí ngoài bức xạ.']];
    s.draw=left(23,26,'Vật '+c.T+' K · Nền 300 K',blue,19)+right(735,26,'Mỗi ô nhạt ứng với 5 W',moss,17);
    rows.forEach(([name,power,mode,col,why],j)=>{
      const y=63+j*51,v=step(power,.001);
      s.draw+=left(25,y+7,name,col,19)+rect(213,y-12,378,24,'#e4eaeb','none',2)+
        rep(5,i=>line(276+63*i,y-12,276+63*i,y+12,bg,2))+rect(213,y-12,12.6*v,24,col,'none',2)+right(731,y+7,f(v,3)+' W',ink,20);
      const box=hit(380,y,732,48),label=name+' · '+f(v,3)+' W';
      if(mode===c.mode)measure(s,box,label,0,v,why);
      else memo(s,box,label,why+' Xem lại nhãn ở đồng hồ giữa để chọn đại lượng đang được đo.');
    });
    return s;
  }
  function make(lab,c,m,next){
    if(m.issue&&![7,8,9,10,12,13].includes(lab.id))return null;
    switch(lab.id){
      case 1:return c.tool?balance(m,c):vernier(m,c);
      case 2:return timer(m,c);
      case 3:return rotor(m);
      case 4:return thermal(m,c);
      case 5:return c.mode?fall(m):micrometer(m.d,'đường kính');
      case 6:return flash(m);
      case 7:return c.mode&&c.place!==1?symbols():m.issue?null:circuit(m,c);
      case 8:return microscope(m,c);
      case 9:return lenses(m,c);
      case 10:return spectrum(m,c);
      case 11:return gates(m);
      case 12:return frequency(m,c,next);
      case 13:return threshold(m,c,next);
      case 14:return heat(m,c);
      default:return null;
    }
  }
  return {make,draw};
})();

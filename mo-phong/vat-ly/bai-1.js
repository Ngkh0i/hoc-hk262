'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const labels=['Khép mỏ','Đường kính ngoài D','Đường kính trong d','Chiều cao h'];
  const dims=[22.36,22.38,22.34],phases=['A','B','C'],b=.04;
  const modes=['Khay trống','Khay và ống'];
  const vol=(D,d,h)=>pi*h*(D*D-d*d)/4000;
  const masses=[18.2,step(18.2+2.7*vol(mean(dims),12.82,30.10),.02)];
  function tube(x,y,w,h){
    const r=w/2;
    return rect(x-r,y,w,h,steel,muted,2)+ell(x,y+h,r,11,steel,muted)+rect(x-r+1,y+1,w-2,h-1,steel,'none',0)+
      ell(x,y,r,12,plate,ink)+ell(x,y,r*.574,7,ink,muted)+path(`M${x-r*.56} ${y+1}Q${x} ${y+11} ${x+r*.56} ${y+1}`,edge,2);
  }
  function caliper(c,m,p,guided){
    const {x,whole,k}=m,delay=1-clamp(p/.72,0,1),isInner=c.jaw===1;
    let w=c.item===0?0:c.item===1?110:c.item===2?62:148;
    const a=102,r=a+(m.issue?Math.max(62,w+28):w+(isInner?-21:c.item===0?65:35)*delay);
    let top=left(26,30,labels[c.item]+(c.item===1?' · '+phases[c.pos]:''),moss,19);
    if(c.item===1)top+=tube(157,117,110,48);
    if(c.item===2)top+=circ(133,134,54,steel,ink)+circ(133,134,31,bg,ink);
    if(c.item===3)top+=rect(102,104,148,65,plate,ink,7)+ell(244,136,7,32,steel,muted)+ell(244,136,4,18,ink,'none');
    top+=rect(53,53,349,23,steel,ink,3)+rect(372,55,51,5,muted,'none',1)+
      rep(68,i=>line(60+i*4.9,55,60+i*4.9,55+(i%5?5:12),muted,1.2));
    if(isInner){
      top+=path(`M${a} 56h18v63l-18 15Z`,ink,1.5,steel)+path(`M${r} 56h-18v63l18 15Z`,ink,1.5,steel);
    }else{
      top+=path(`M${a} 54h-31v46l16 20v40l15 13Z`,ink,1.5,steel)+path(`M${r} 54h31v46l-16 20v40l-15 13Z`,ink,1.5,steel);
    }
    top+=rect(r-13,44,92,40,plate,ink,4)+rect(r+23,36,24,10,brass,ink,2)+screw(r+63,64)+screw(r+2,64);
    if(guided&&!m.issue){
      if(p<.72)top+=isInner?arrow(r+18,105,r+61,105,red,2.3):arrow(r+61,105,r+18,105,blue,2.3);
      if(isInner)top+=arrow(a+17,139,a,139,moss,2.5)+arrow(r-17,139,r,139,moss,2.5);
      else top+=line(a,121,a,161,red,3)+line(r,121,r,161,red,3);
    }
    top+=left(317,144,c.jaw?'Mỏ trong':'Mỏ ngoài',blue,18)+left(317,169,'Bước 0,02 mm',muted,16);
    if(m.issue)return top+panel(452,12,289,174,sand)+txt(596,68,'Cần đổi mỏ đo',red,21)+
      txt(596,111,c.item===2?'Đo lỗ bằng mỏ trong.':'Chọn lại mỏ ngoài.',ink,18)+
      panel(15,197,730,201,pale)+txt(380,254,'Chưa lấy số đọc',moss,20)+
      txt(380,301,'Khi đo ngoài, hai mặt mỏ tiến vào tới hai phía của mẫu.',ink,18)+
      txt(380,340,'Khi đo lỗ, hai mỏ mở ra cho tới khi vừa chạm hai thành trong.',ink,18);
    top+=panel(452,12,289,174,pale)+left(467,38,'Phóng đại độ lệch vạch',moss,18);
    const readingLabel=p>=.72?'Tìm cặp vạch thẳng hàng':'Đang đưa mỏ tới mẫu';
    if(p>=.72){
      const begin=clamp(k-1,0,48);
      top+=rep(3,j=>{
        const x0=508+j*85,v=begin+j,aligned=guided&&v===k,q=x0+(k-v)*10;
        return line(x0,55,x0,90,aligned?red:ink,2.8)+line(q,94,q,126,aligned?red:blue,2.8)+txt(q,148,v,blue,18)+
          (!aligned?'':rect(x0-13,48,26,85,'none',red,7,1.5));
      });
    }else top+=txt(597,104,'·   ·   ·',muted,28);
    top+=txt(596,174,readingLabel,muted,15);
    const raw=step(x+(isInner?-1:1)*delay*(c.item===0?10:5),.02),low=Math.floor(raw+1e-8),unit=12.65,X0=63+(raw-low)*unit;
    let lower=panel(15,197,730,201,'#f5f7f3')+left(30,223,'Thước chính · mm',blue,17)+right(727,223,'50 khoảng du xích = 49 mm',muted,16)+
      rect(29,231,702,61,plate,edge,3)+line(29,292,731,292,ink,1.75);
    lower+=rep(55,j=>{
      const a=low+j-2,u=63+(j-2)*unit;
      if(a<0)return '';
      return line(u,292,u,a%5?275:263,ink,1.6)+(a%5?'':txt(u,255,a,ink,17));
    });
    lower+=rect(X0-10,294,646,60,cream,edge,2)+rep(51,j=>{
      const u=X0+j*unit*.98,hot=guided&&j===k&&p>=.72;
      return line(u,294,u,j%5?313:322,hot?red:blue,hot?3:1.4)+
        (j%5?'':txt(u,344,j,blue,16))+(hot?line(u,275,u,291,red,3):'');
    });
    if(guided&&p>=.72)lower+=arrow(63,247,63,274,moss,2.1)+arrow(X0,369,X0,350,blue,2.1);
    return top+lower+left(30,384,'Du xích · k',blue,17)+right(727,384,'Số đọc = mm nguyên + k × 0,02 mm',moss,17);
  }
  const lab={
    name:'Khối lượng riêng của một ống trụ',short:'Dụng cụ đo',
    aim:'Ấn tượng đầu tiên là cân ống rồi chia cho thể tích. Nhưng phần rỗng ở giữa và chiếc khay cân sẽ làm kết quả lệch bao nhiêu?',
    kit:'Ống trụ rỗng xuyên suốt, cân kỹ thuật và thước kẹp có 50 khoảng du xích ứng với 49 mm thước chính. Kiểm tra khi khép mỏ, rồi đọc theo từng phương trên cùng ống.',
    caution:'Xem lỗ và thành ống cùng trục, đường kính trong d và chiều cao h không đổi. Mẫu có một sai khác nhỏ theo phương đo D. Coi độ lệch điểm không là một hằng số cộng chung. Bản vẽ mỏ đo ở trên chỉ minh họa, thước số ở dưới dùng để đọc.',
    watch:'Dấu cần tìm',
    controls:[
      choice('tool','Dụng cụ',['Thước kẹp','Cân kỹ thuật']),
      choice('item','Kích thước',['Điểm 0','D ngoài','d trong','h'],0,c=>!c.tool),
      choice('jaw','Mỏ đo',['Ngoài','Trong'],0,c=>!c.tool),
      choice('pos','Phương đo D',phases,0,c=>!c.tool&&c.item===1),
      choice('load','Đĩa cân',modes,0,c=>!!c.tool)
    ],
    pre:options('Nếu bỏ qua lỗ xuyên suốt, khối lượng riêng vật liệu tính được sẽ thế nào?', ['Cao hơn','Thấp hơn','Giữ nguyên'],1,'Vẫn dùng đúng khối lượng ống, nhưng thể tích khối trụ đặc lớn hơn thể tích phần có vật liệu.'),
    post:options('Mọi kích thước đều dùng cùng một số hiệu chỉnh b. Tính ảnh hưởng của b thế nào?', ['Nhân biên của b với ba trong mọi trường hợp','Chỉ trừ b cho D','Xét b là một biến chung của biểu thức thể tích'],2,'Hai đường kính vào hiệu bình phương. Thay đổi b tác động đồng thời lên D, d và h, với chiều tác động khác nhau.'),
    goals(rows){
      return [
        goal('Kiểm tra điểm 0','Chọn Thước kẹp, Điểm 0 và mỏ ngoài. Bấm Chạy rồi đọc số b khi hai mỏ khép.',by(rows,'b')),
        ...phases.map((t,i)=>goal('Đọc D theo phương '+t,'Chọn D ngoài, mỏ ngoài và phương '+t+'. Ghi số thô, chưa trừ b.',by(rows,'D'+i))),
        goal('Đo lỗ xuyên','Chọn d trong và mỏ trong. So vạch thước chính với số k trên du xích.',by(rows,'d')),
        goal('Đo chiều cao','Chọn h và mỏ ngoài. Trục ống giờ nằm ngang.',by(rows,'h')),
        goal('Cân khay','Đổi sang Cân kỹ thuật. Chọn Khay trống.',by(rows,'tare')),
        goal('Cân cả ống','Giữ cân trên bàn và chọn Khay và ống.',by(rows,'total'))
      ];
    },
    columns:['Đại lượng','Dụng cụ','Số thô','Đơn vị','Biên dụng cụ'],
    test(c){
      const scale=!!c.tool,key=scale?['tare','total'][c.load]:['b','D'+c.pos,'d','h'][c.item];
      const name=scale?modes[c.load]:labels[c.item]+(c.item===1?' · '+phases[c.pos]:'');
      const x=scale?masses[c.load]:step(b+[0,dims[c.pos],12.82,30.1][c.item],.02),whole=Math.floor(x+1e-8),k=Math.round((x-whole)*50);
      const issue=scale?'':(c.item===2)!==!!c.jaw?'Mỏ đã chọn không tiếp xúc đúng hai bề mặt. Đo lỗ bằng mỏ trong. Kiểm tra điểm không, đo đường kính ngoài và chiều cao bằng mỏ ngoài.':'';
      return {x,k,whole,action:scale?'Đọc cân':c.item===0?'Khép mỏ':'Đưa mỏ đến bề mặt',issue,
        tip:scale?'Chờ số chỉ đứng yên. Cả hai lần cân cùng dùng một gốc.':'Chỉ đọc thước ở khung dưới. Xác định số mm nguyên bên trái vạch 0 của du xích, sau đó tìm vạch trùng k.',
        row:{key,x,cells:[name,scale?'Cân':'Thước kẹp',f(x,2),scale?'g':'mm','±0,02']},
        read:[task(name+' · số thô',x,scale?'g':'mm',2,scale?'Giữ cả phần khối lượng khay ở bước ghi số.':'Kính lúp ở góc trên bên phải kéo giãn độ lệch các vạch lân cận. Cộng k × 0,02 vào số mm nguyên.',scale?'Đọc trực tiếp số khi cân đứng yên.':whole+' + '+k+' × 0,02 = '+f(x,2)+'.')]};
    },
    draw(c,rows,m,p,guided){
      if(!c.tool)return caliper(c,m,p,guided);
      const x=m.x*(1-Math.exp(-7*p)*Math.cos(17*p)),q=p<.76?step(x,.02):m.x;
      const y=166-11*Math.max(0,1-p*3);
      let s=left(28,35,'Cân kỹ thuật · g',moss,20)+rect(78,197,285,104,plate,muted,12)+feet(74,298,294)+
        rect(195,162,57,36,steel,ink)+rect(75,153,290,18,steel,ink,4)+ell(220,151,145,14,plate,ink)+
        (c.load?tube(220,y-101,123,73):'')+lcd(124,217,193,f(q,2)+' g',p<.76?'Đang ổn định':'Đã ổn định')+
        badge(86,349,271,modes[c.load]);
      s+=panel(408,24,330,361)+left(427,53,'Hai lần cân cùng khay',blue,18);
      const tare=by(rows,'tare')?.x,bag=by(rows,'total')?.x;
      [tare??(!c.load&&p>=.76?m.x:null),bag??(c.load&&p>=.76?m.x:null)].forEach((v,i)=>{
        const a=495+i*145;
        if(v){
          s+=rect(a-27,307-v*2.16,54,v*2.16,guided?gold:steel,copper,2);
          if(i&&tare&&guided)s+=rect(a-27,307-tare*2.16,54,tare*2.16,glass,blue,2)+line(449,307-tare*2.16,690,307-tare*2.16,blue,1.8,'5 5');
          s+=txt(a,294-v*2.16,f(v,2)+' g',ink,17);
        }else s+=txt(a,240,'Chưa ghi',muted,16);
        s+=txt(a,338,i?'Khay và ống':'Khay trống',ink,16);
      });
      return s+line(436,307,705,307,ink)+txt(573,368,'Hiệu hai số cho khối lượng ống',moss,17);
    },
    caption(c,rows,m,p,guide){
      if(m.issue)return 'Thử đổi mỏ đo. Hai mặt chuẩn phải chạm đúng hai phía của kích thước cần lấy.';
      if(c.tool)return p<.76?'Cân còn dao động. Số thoáng qua chưa đại diện cho khối lượng.':'Cân chỉ '+f(m.x,2)+' g. '+(c.load?'Ống và khay cùng góp vào số chỉ.':'Con số này sẽ được trừ đi khi tính khối lượng riêng.');
      return p<.72?(c.item===2?'Mỏ trong mở dần về hai phía của lỗ. Quan sát dấu 0 màu xanh lam trên du xích.':'Để ý dấu 0 màu xanh lam trên du xích khi mỏ tiến lại gần.'):(guide?'Thước chính cho '+m.whole+' mm nguyên. Vạch k = '+m.k+' thẳng hàng. ':'Tìm vạch trùng trong ô phóng đại. ')+(c.item===0?'Số đọc ở đây là b.':'Ghi đúng số thô, rồi trừ b ở phần tính.');
    },
    sketchIntro:'Đặt ba điểm đường kính đã hiệu chỉnh, sau đó so với đường trung bình.',
    plan(rows){
      const zero=by(rows,'b').x,vs=phases.map((a,i)=>by(rows,'D'+i).x-zero);
      return sketch.plan({name:'Ba phương của cùng một ống',brief:'Vẽ D đã trừ b. Xếp ba phương A, B, C lần lượt ở hoành độ 1, 2, 3. Mỗi số thô trong sổ còn chứa lệch điểm không.',
        xr:[.5,3.5],yr:[22.28,22.46],xt:[1,2,3],yt:[22.28,22.32,22.36,22.40,22.44],dp:[2,3],delta:[.065,.006],
        xLabel:'Phương đo',yLabel:'D đã chỉnh (mm)',targets:phases.map((a,i)=>['Phương '+a,i+1,vs[i]]),mode:'dots',
        model:q=>q.trace(()=>mean(vs),moss,.5,3.5,2,2,'7 5'),
        why:'Đường đứt ở '+f(mean(vs),2)+' mm là trung bình. Trừ cùng một b dịch cả cụm xuống một lượng như nhau nên độ tản của ba điểm vẫn giữ nguyên.'});
    },
    bridge:'Trừ lệch điểm không khỏi từng kích thước. Tính thể tích vật liệu bằng cách lấy khối trụ lớn bớt khối trụ nhỏ. Với kích thước tính bằng mm, chia thể tích mm³ cho 1.000 để ra cm³.',
    formulas:['D = D đọc − b','V = πh(D² − d²) / 4','ρ = (m cả − m khay) / V'],
    errors:'Cân và thước kẹp có biên lần lượt ±0,02 g và ±0,02 mm. Với D đo ba phương, bài dùng biên quy ước bằng 0,02 mm cộng độ lệch tuyệt đối trung bình. Lệch b có biên riêng ±0,02 mm.',
    calc(rows){
      const read=k=>by(rows,k).x,B=read('b'),outer=phases.map((a,i)=>read('D'+i)),D0=mean(outer),D=D0-B,d0=read('d'),d=d0-B,h0=read('h'),h=h0-B;
      const V=vol(D,d,h),m=read('total')-read('tare'),rho=m/V,A=mad(outer);
      const budget=bound((M,T,Y,Z,H,J)=>(M-T)/vol(Y-J,Z-J,H-J),[
        ['Cả',read('total'),.02],['Khay',read('tare'),.02],['D thô',D0,.02+A],['d thô',d0,.02],['h thô',h0,.02],['b',B,.02]
      ]);
      return {note:'Dùng trung bình của ba phương D. Lỗ đi suốt chiều cao h. Giữ số trung gian khi tính biên.',
        boundStep:{title:'Một lần khép mỏ, ba kích thước cùng được hiệu chỉnh',budget,d:6,
          text:'Trừ cùng b = '+f(B,2)+' mm, ta có D = '+f(D,2)+' mm, d = '+f(d,2)+' mm và h = '+f(h,2)+' mm. Tách D² − d² thành tích. Trong hiệu D − d, hai lần trừ b triệt tiêu. Trong tổng D + d chúng cộng lại.',
          eq:'V = πh(D − d)(D + d)/4',
          link:'Riêng b đóng góp ρ[1/h + 2/(D + d)]Δb ≈ '+f(budget.losses[5].value,6)+' g/cm³. Biên D thô gồm 0,02 mm của thước và độ lệch tuyệt đối trung bình của ba phương.'},
        tasks:[
        task('Khối lượng ống',m,'g',2,'Lấy tổng trừ khay.',f(read('total'),2)+' − '+f(read('tare'),2)+' = '+f(m,2)+' g.'),
        task('Đường kính ngoài trung bình đã chỉnh',D,'mm',2,'Tính trung bình D thô rồi trừ b.',f(D0,2)+' − '+f(B,2)+' = '+f(D,2)+' mm.'),
        task('Độ lệch tuyệt đối trung bình của D',A,'mm',4,'Cộng khoảng cách từng số đến trung bình rồi chia ba.','Ba khoảng cách là '+outer.map(x=>f(Math.abs(x-D0),2)).join(' · ')+' mm. Chia tổng cho ba.'),
        task('Thể tích vật liệu',V,'cm³',3,'Dùng hiệu hai bình phương và đổi mm³ thành cm³.','d = '+f(d,2)+' mm, h = '+f(h,2)+' mm. V = π × '+f(h,2)+' × ('+f(D,2)+'² − '+f(d,2)+'²) / 4.000.'),
        task('Khối lượng riêng',rho,'g/cm³',4,'Chia khối lượng ống cho thể tích vật liệu.',f(m,2)+' g chia '+f(V,5)+' cm³.'),
        task('Biên bậc nhất của ρ',budget.value,'g/cm³',4,'Thay ba kích thước bằng số thô trừ b. Dùng một biến chung b trong toàn biểu thức. Tỉ số đóng góp của b là [1/h + 2/(D+d)] Δb.','Các đóng góp theo g/cm³. '+budgetText(budget,6)+'.')
      ],summary:'Khối lượng riêng xấp xỉ ('+f(rho,3)+' ± '+f(budget.value,3)+') g/cm³.',check:'Dùng thể tích bao ngoài sẽ cho '+f(m/vol(D,0,h),3)+' g/cm³. Giá trị này thấp hơn vì cả lỗ rỗng cũng bị tính vào thể tích.'};
    },
    journal:'Nêu ρ có đơn vị. Nếu chuyển sang trụ đặc, phần nào trong tiết diện thay đổi? Đo thêm nhiều phương có loại được độ lệch b ở điểm không?',
    refs:[refs.cal,refs.ni]
  };
  add(1,lab);

})();


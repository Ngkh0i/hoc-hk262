'use strict';
(()=>{
  const {labs,add,esc,clamp,lerp,step,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph,sketch}=VL;

  const Ls=[450,470,490],ds=[50,55,60],f1=100,f2=-150,axis=163;
  const lens=(x,positive)=>move(x,axis,path(positive?'M0 -83Q28 0 0 83Q-28 0 0 -83Z':'M-16 -83Q6 0 -16 83H16Q-6 0 16 -83Z',blue,1.8,glass)+
    line(0,-88,0,88,blue,1.3,'4 6')+circ(0,0,3,blue,ink,1));
  const pair=(rows,L)=>[by(rows,'a'+L),by(rows,'b'+L)];
  const bessel=(L,x,y)=>(L*L-(x-y)**2)/(4*L);
  const focus=(x,y)=>x*y/(x+y);
  function geometry(c){
    const L=Ls[c.L],u=c.x,d=ds[c.d],v=1/(1/f2+1/d),l=Math.sqrt(L*(L-4*f1));
    const targets=[(L-l)/2,(L+l)/2],near=u<L/2,ref=c.kind?v:targets[near?0:1],val=c.kind?c.v:u;
    return {L,u,d,v,l,targets,near,ref,val,diff:val-Math.round(ref)};
  }
  function screen(x1,y1,m,p,c){
    const b=clamp(Math.abs(m.diff)*.54,0,19)+5*(1-p),alpha=clamp(1-b/23,.22,1);
    let s=panel(x1,y1,162,264)+txt(x1+81,y1+27,'Màn quan sát',moss,17)+rect(x1+14,y1+41,134,141,'#293a43',ink,6);
    if(c.kind){
      s+=circ(x1+81,y1+111,b+3,'#f0d391','#fff7c5',1);
    }else {
      const v=(m.L-m.u)/m.u;
      s+=rep(7,i=>{
        const j=x1+81+b*(i-3)/3;
        return fade(.06+alpha*.22,arrow(j,y1+84,j,y1+84+Math.min(80,31*v),'#fff1ba',4.3));
      });
    }
    const msg=m.diff?(m.diff>0?'Dịch sang trái':'Dịch sang phải'):'Nét nhất';
    s+=txt(x1+81,y1+209,msg,m.diff?copper:moss,16)+rect(x1+16,y1+226,130,15,'#deded5')+
      rect(x1+16,y1+226,130/(1+Math.abs(m.diff)*.11),15,sea);
    return s;
  }
  function rays(c,rows,m,p,guide){
    const positive=!c.kind,origin=27,S=positive?1:2.15,lensX=positive?origin+m.u:264,end=positive?origin+m.L:lensX+m.val*S;
    const main=positive?m.u:m.d;
    let s=left(22,28,positive?'Kính hội tụ · Bessel':'Kính phân kỳ · điểm liên kết',moss,19);
    s+=line(19,axis,552,axis,muted,1.6,'7 4')+rect(32,276,515,12,steel,ink)+rect(lensX-15,239,30,37,plate,muted)+
      rect(end-13,247,26,29,plate,muted)+rect(end-3,67,6,188,steel,ink,2);
    if(positive){
      s+=arrow(origin,axis,origin,axis-22,red,4)+left(20,117,'Vật',red,16);
      const yTop=axis-22,dx=end-lensX;
      const Ythrough=axis+22*dx/m.u,Yparallel=yTop+22*dx/f1;
      const a=Math.min(1,2*p),b=Math.max(0,2*p-1);
      s+=line(origin,yTop,lerp(origin,lensX,a),yTop,copper,2.8)+line(origin,yTop,lerp(origin,lensX,a),lerp(yTop,axis,a),moss,2.7);
      if(b>0)s+=line(lensX,yTop,lerp(lensX,end,b),lerp(yTop,Yparallel,b),copper,2.8)+line(lensX,axis,lerp(lensX,end,b),lerp(axis,Ythrough,b),moss,2.7);
      if(guide){
        [lensX-f1,lensX+f1].forEach((v,i)=>{if(v>origin+4&&v<end-18)s+=circ(v,axis,4,red,bg)+txt(v,axis+26,i?'F′':'F',red,16)});
        s+=sizeH(origin,end,355,'L = '+m.L+' mm',blue);
      }
      s+=txt(lensX,64,'K',blue,17)+txt(end,54,'Màn',ink,17);
    }else{
      const A=lensX+S*m.d,B=lensX+S*m.v,leftX=84;
      for(const sign of [-1,1]){
        const y=axis+sign*24,from=axis+sign*24*(A-leftX)/(A-lensX);
        const a=Math.min(1,2*p),b=Math.max(0,2*p-1);
        s+=line(leftX,from,lerp(leftX,lensX,a),lerp(from,y,a),moss,2.7);
        if(guide)s+=line(lensX,y,A,axis,blue,1.6,'5 5');
        if(b>0)s+=line(lensX,y,lerp(lensX,end,b),lerp(y,axis+(y-axis)*(B-end)/(B-lensX),b),copper,2.6);
      }
      s+=txt(lensX,65,'K',blue,17)+txt(end,55,'Màn',ink,17);
      if(guide)s+=circ(A,axis,5,bg,blue,2)+txt(A,axis-42,'A',blue,17)+
        sizeH(lensX,A,355,'d = '+m.d+' mm',blue)+left(33,253,'Tia tới hội tụ',moss,17);
      if(!m.diff)s+=circ(B,axis,5,red,bg,1.5)+txt(B+19,axis+31,'B',red,17);
    }
    s+=lens(lensX,positive)+screen(575,34,m,p,c);
    const zero=positive?origin:lensX,count=positive?51:13;
    s+=rep(count,i=>{
      const x=zero+10*i*S;
      return line(x,289,x,i%(positive?10:5)?295:302,ink,1.4)+(i%(positive?10:5)?'':txt(x,319,i*10,ink,15));
    });
    if(!positive)s+=left(31,302,'Tính từ K · mm',muted,16);
    return s+lcd(571,316,175,m.val+' mm',positive?'Vị trí kính x':'Vị trí màn v')+
      left(24,382,positive?'Đọc x từ vật đến tâm kính K.':'Đọc v từ K đến màn. Vật ảo A nằm sau K.',moss,17);
  }
  add(9,{
    name:'Tiêu cự hai loại thấu kính',short:'Thấu kính',
    aim:'Một màn đứng yên có thể cho hai vị trí kính cùng rõ nét. Sau đó, thử xem khi nào một kính phân kỳ vẫn cho ảnh thật.',
    kit:'Băng quang học mô phỏng có độ đọc 1 mm. Phần Bessel dùng ba khoảng vật–màn 45, 47 và 49 cm. Phần điểm liên kết lấy A cách kính phân kỳ 50, 55 và 60 mm theo hướng truyền ánh sáng.',
    caution:'Mô hình thấu kính mỏng và tia cận trục. Tọa độ x, v đọc tới milimét gần nhất. Độ mờ ở khung phải là chỉ báo định tính khoảng cách tới vị trí nét nhất. Tua hình biểu diễn quá trình dựng tia, không mô tả tốc độ ánh sáng.',
    controls:[choice('kind','Phương pháp',['Bessel','Điểm liên kết']),
      choice('L','Khoảng L',['450 mm','470 mm','490 mm'],0,c=>!c.kind),range('x','Vị trí kính x',110,380,1,165,'mm',c=>!c.kind),
      choice('d','Khoảng KA',['50 mm','55 mm','60 mm'],0,c=>!!c.kind),range('v','Vị trí màn v',64,128,1,83,'mm',c=>!!c.kind)],
    pre:options('Giữ vật và màn cố định. Vì sao có thể có hai vị trí kính hội tụ cùng cho ảnh rõ?', ['Hai vị trí có cùng độ phóng đại','Khoảng vật và ảnh có thể đổi vai trò khi L lớn hơn 4f','Tiêu cự thay đổi theo vị trí'],1,'Hai khoảng u, v có cùng tổng L và tích fL. Hoán vị u và v vẫn thỏa hai quan hệ.'),
    post:options('A là điểm chùm tia tới sẽ gặp nhau ở phía sau kính phân kỳ nếu bỏ kính. Dấu của u là gì?', ['u âm vì A là vật ảo của kính sau','u dương vì A nằm trên trục','u bằng 0 vì A không có thật'],0,'Vật ảo nằm theo chiều truyền sau kính. Ảnh thật cuối có v dương. Hai dấu trái nhau cho f âm khi v lớn hơn |u|.'),
    goals(rows){
      return Ls.flatMap(L=>[0,1].map(i=>goal('L = '+L+' mm · gần '+(i?'màn':'vật'),'Chọn Bessel và L = '+L+' mm. Đưa kính về nửa '+(i?'phải':'trái')+' băng rồi chỉnh theo mũi hướng dẫn tới khi ảnh nét.',pair(rows,L)[i]))).concat(ds.map(d=>goal('Vật ảo cách K '+d+' mm','Chọn Điểm liên kết và KA = '+d+' mm. Dịch màn tới vị trí v cho đốm nhỏ nhất.',by(rows,'v'+d))));
    },
    columns:['Phương pháp','L (mm)','KA (mm)','x (mm)','v (mm)'],
    test(c){
      const m=geometry(c),key=c.kind?'v'+m.d:(m.near?'a':'b')+m.L;
      const issue=m.diff?'Ảnh chưa trùng màn. Dịch '+(c.kind?'màn':'kính')+' sang '+(m.diff<0?'phải':'trái')+' khoảng '+Math.abs(m.diff)+' mm rồi kiểm tra lại.':'';
      return {...m,action:'Dựng đường truyền',duration:2050,issue,
        tip:c.kind?'Nét đứt xanh kéo dài tia tới về A. Sau kính, chùm tia hội tụ yếu hơn nên cần đặt màn xa hơn A.':'Nửa gần vật cho ảnh lớn hơn. Qua trung điểm băng, tìm nghiệm thứ hai ở phía gần màn.',
        row:{key,val:m.val,cells:[c.kind?'Liên kết':m.near?'Bessel gần vật':'Bessel gần màn',c.kind?'—':m.L,c.kind?m.d:'—',c.kind?'—':m.val,c.kind?m.val:'—']},
        read:[task(c.kind?'Vị trí màn từ kính K':'Vị trí kính K từ vật',m.val,'mm',0,'Đọc cửa sổ tọa độ phía dưới bên phải.',c.kind?'Vị trí B là v dương.':'Khoảng cách x là u đo từ vật.') ]};
    },
    draw:rays,
    watch:'Giao điểm',
    caption(c,rows,m,p){
      const msg=m.diff?(m.diff<0?'Dịch sang phải. ':'Dịch sang trái. '):'Đã đạt vị trí nét nhất ở '+m.val+' mm. ';
      if(p<.5)return msg+(c.kind?'Tia tới đang hội tụ về A.':'Chọn một tia qua tâm và một tia tới song song trục.');
      return msg+(c.kind?'Với chùm tới đang hội tụ, kính phân kỳ dời điểm gặp nhau ra xa.':'Độ lớn phóng đại ở vị trí nét xấp xỉ (L − x)/x. So hai nửa băng.');
    },
    sketchIntro:'Đặt các cặp liên hợp lên đồ thị (u, v) để thấy hai nghiệm nằm đối xứng qua đường u = v.',
    plan(rows){
      const L=Ls[0],[a,b]=pair(rows,L);
      return sketch.plan({name:'Hai nghiệm trên cùng một băng',brief:'Dùng hai dòng L = 450 mm. Mỗi mốc ghi u = x và v = L − x. Đặt thêm điểm chia đôi băng khi u = v để nhìn trục đối xứng.',
        xr:[100,350],yr:[100,350],xt:[100,150,200,250,300,350],yt:[100,150,200,250,300,350],xLabel:'u (mm)',yLabel:'v (mm)',dp:[1,1],delta:[5,5],equal:true,mode:'dots',
        targets:[['Kính gần vật',a.val,L-a.val],['Kính gần màn',b.val,L-b.val],['Điểm giữa, không phải nghiệm Bessel',L/2,L/2]],
        under:q=>q.trace(u=>u,edge,100,350,2,1.5,'4 5'),
        model:q=>q.trace(x=>L-x,moss,100,350,2,2,'6 4')+q.trace(x=>x*100/(x-100),copper,140,350),
        why:'Đường tổng u + v = 450 cắt đường thấu kính tại hai vị trí. Điểm giữa chỉ ứng với u = v. Ở L đang dùng, đặt kính đúng giữa làm ảnh mờ.'});
    },
    bridge:'Tính f hội tụ bằng hai nghiệm của thí nghiệm Bessel. Với kính phân kỳ, giữ dấu âm của u = −KA ngay từ đầu. Khi hai tia ló gặp nhau ở B phía sau kính, v dương.',
    formulas:['f hội tụ = (L² − ℓ²)/(4L)','ℓ = |x₂ − x₁|','1/f = 1/u + 1/v','u phân kỳ = −KA'],
    errors:'Bài xem L, x₁ và x₂ là các số đọc riêng, mỗi số có biên ±1 mm. Dùng biên ℓ bằng tổng biên của x₁ và x₂. Rút gọn f = L/4 − ℓ²/(4L) trước khi lấy đạo hàm theo L.',
    calc(rows){
      const fs=Ls.map(L=>bessel(L,...pair(rows,L).map(r=>r.val))),neg=ds.map(d=>focus(-d,by(rows,'v'+d).val)),[a,b]=pair(rows,450),ell=b.val-a.val;
      const boundF=(1+(ell/450)**2)/4+ell/450;
      return {note:'Tính chi tiết tại L = 450 mm và KA = 50 mm. Dùng thêm các khoảng khác để so tiêu cự trung bình.',tasks:[
        task('Khoảng dịch ℓ của kính',ell,'mm',0,'Hai vị trí cùng tính từ vật.','Lấy '+b.val+' − '+a.val+'.'),
        task('Tiêu cự Bessel tại 450 mm',fs[0],'mm',2,'Lấy hiệu bình phương L và ℓ rồi chia 4L.','(450² − '+ell+'²)/(4 × 450).'),
        task('Biên tiêu cự tại 450 mm',boundF,'mm',3,'|∂f/∂L| = [1 + (ℓ/L)²]/4, |∂f/∂ℓ| = ℓ/(2L).','Dùng ΔL = 1 mm, Δℓ = 2 mm. Cộng hai đóng góp tuyệt đối.'),
        task('Tiêu cự hội tụ trung bình',mean(fs),'mm',3,'Tính từng f rồi mới lấy trung bình.','Ba tiêu cự là '+fs.map(x=>f(x,4)).join(' · ')+' mm.'),
        task('Tiêu cự phân kỳ với KA = 50 mm',neg[0],'mm',2,'Dùng u âm và v dương. Điện thoại có thể nhập dấu trừ bằng bàn phím ký hiệu.','f = (−50) × '+by(rows,'v50').val+' / ('+by(rows,'v50').val+' − 50).'),
        task('Tiêu cự phân kỳ trung bình',mean(neg),'mm',3,'Giữ dấu từng phép đo.','Ba giá trị là '+neg.map(z=>f(z,4)).join(' · ')+' mm.')
      ],summary:'Tiêu cự trung bình hai kính xấp xỉ '+f(mean(fs),2)+' mm và '+f(mean(neg),2)+' mm.',check:'Cả ba khoảng L đều lớn hơn bốn lần tiêu cự hội tụ. Sự dao động của f phân kỳ rõ hơn do mẫu v − KA nhạy với từng milimét.'};
    },
    journal:'Vì sao hai vị trí rõ có độ lớn phóng đại nghịch đảo? Dùng hình để chỉ vật ảo của kính phân kỳ.',
    refs:[refs.lens,book(3,'2-4-thin-lenses','Thấu kính mỏng')]
  });

})();


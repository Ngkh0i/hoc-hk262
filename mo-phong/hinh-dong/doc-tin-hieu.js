'use strict';
(()=>{
const {bai,txt,dot,row,arr,line,path,poly,group,num,pal,band,range,tap,cap,delta,ease,map,mix,quiz,move,number,dash,dec,pct}=Ve;
const {ink,stone,mint,teal,brick,sun,sea,plum,sky,orange,milk}=pal;
const idx=['M','A','B','C','D','E'];
const ly=d=>106+d,gy=bp=>96*Math.log2(1000/bp),mb=d=>1000*2**(-d/96);
const Lx=j=>92+76*j;
const lanes=[
 [[0,.85],[96,.83],[192,.93],[288,.76]],
 [[96,.61]],
 [[96,.88],[192,.69]],
 [[48,.16],[152,.26,24],[193,.34,29],[239,.22,19]],
 [[132,.62],[146,.51]],
 [[96,1.33]]
];
function light(j,d,b){
 return lanes[j].reduce((s,[pos,h,sig=0])=>s+h*Math.exp(-((d-pos)**2)/(2*(b*b+sig*sig))),0)
}
function fig(j,d,b,g){return cap(light(j,d,b)*g)}
function renderGel(i,c,t,lab,cv){
 const g=cv.getContext('2d'),k=c.lane,jump=map(t,0,1),shown=i===0?map(t,.04,.7):1;
 const width=c.screen?8:3.6,amp=c.light/100;
 const key='lanes:'+width+'-'+c.light;
 if(cv._gel!==key){
 cv._gel=key;
 g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,840,520);
 g.fillStyle='#162136';g.beginPath();g.roundRect(49,61,457,379,12);g.fill();
 const stripe=g.createImageData(120,746),buf=stripe.data;
 for(let j=0;j<6;j++){
  let x=Lx(j);
  for(let py=0;py<746;py++){
   let d=py/2-41,offset=Math.sin(py*.11+j*70)*.35;
   const intensity=fig(j,d-offset,width,amp),neighbor=fig(j,d-offset-.5,width,amp)-intensity;
   for(let px=0;px<120;px++){
    let a=(px-60)/2,b=a*a/900,inside=cap((29-Math.abs(a))/6),m=cap(((intensity+neighbor*b)*.99+.02*(1+Math.sin(py*24.341+a*124.33+j*83)))*inside),adr=(py*120+px)*4;
    buf[adr]=22+(114+119*m)*m;buf[adr+1]=33+(140+82*m)*m;buf[adr+2]=54+201*m;buf[adr+3]=255
   }
  }
  g.putImageData(stripe,2*x-60,130)
 }
  g.globalAlpha=1;}
 let d=i===0?mix(0,c.bar,jump):c.bar,y=ly(d);
 let html=range(6,j=>group(band(Lx(j)-30,12,60,37,idx[j],k===j?teal:'#eae3d4',k===j?'white':ink,19),'',1,tap('lane',j)));
 if(lab)html+=range(4,j=>txt(44,ly(96*j)+6,1000/2**j,16,ink,650,'end'))+txt(44,83,'bp',15,stone,640,'end');
 if(shown<1)html+=group(row(128,62,378,377,10,'#162136'),'',1-shown);
 html+=row(Lx(k)-34,62,68,376,7,'#a0dfef12','#80f0c9',2.5);
 html+=row(561,61,251,379,8,'#ffffff','#cfc4b1',1.4);
 html+=txt(688,39,'Cường độ · '+idx[k],20,ink,710);
 const sx=v=>577+v*214;
 for(let j=0;j<=4;j++){
  let x=sx(j/4);
  html+=line(x,76,x,424,j===4?'#bc907c':'#e7e0d9',j===4?2:1,dash);
  if(j%2===0&&lab)html+=txt(x,462,j*25,15,stone,600)
 }
 let series=[];
 for(let z=-30;z<=318;z++){
  if(i===1&&z>mix(-30,318,map(t,.05,.95)))break;
  series.push([sx(fig(k,z,width,amp)),ly(z)])
 }
 html+=poly(series,teal,3);
 if(lab)html+=txt(686,490,'Thang hiển thị (%)',17,stone,600);
 html+=line(49,y,810,y,'#f1ab43',2.8,dash)+arr(531,y,502,y,'#c95630',3,10)+dot(538,y,8.5,'#aa511d',milk,2)+dot(sx(fig(k,d,width,amp)),y,6.5,'#b94323','white',2);
 if(lab)html+=band(53,455,196,39,'Vạch '+Math.round(d)+'  ·  ≈ '+Math.round(mb(d))+' bp',sky,sea,17)+band(263,455,242,39,'Tại vạch  ·  '+pct(fig(k,d,width,amp)),mint,teal,17);
 if(i===2){
  const u=map(t,.02,.43),v=map(t,.46,.95),x=Lx(3);
  for(const [a,b,r] of [[133,42,u],[225,153,v]]){
   if(lab)html+=group(row(x-31,a,62,b,7,'none','#fbd19b',2,dash),'',r);
   if(r>0&&r<1){
    const yy=a+b*r;
    html+=line(x-31,yy,x+31,yy,'#ffdd87',3);
    if(k===3)html+=line(x+32,yy,573,yy,'#e6a328',2,dash)+dot(sx(fig(k,yy-ly(0),width,amp)),yy,6,teal,'white',2)
   }
  }
 }
 if(i===3){
  html+=range(2,j=>{
   const d=132+j*14,yy=ly(d),x=Lx(4),f=map(t,.02+j*.44,.48+j*.44);
   const rx=k===4?sx(fig(k,d,width,amp)):x+30,xx=mix(x-31,rx,f);
   return group((lab?line(x-31,yy,x+29,yy,'#fbad42',2.4,dash):'')+
     (k===4&&xx>x+30?line(x+30,yy,xx,yy,brick,1.8,dash):'')+
     (f>0&&f<1||k===4?dot(xx,yy,5,'#d76723','white',1.6):''),'',map(f,0,.23))
  })
 }
 if(i===4){
  const f=map(t,.07,.84),z=ly(96);
  html+=line(sx(1),76,sx(1),76+348*f,brick,3.1);
  if(f>0&&f<1)html+=dot(sx(1),76+348*f,6,brick,'white',2);
  if(lab)html+=group(arr(745,133,790,127,brick,2)+txt(742,122,'Trần',15,brick,700,'end'),'',jump);
  if(k===1||k===5)html+=group(dot(sx(fig(k,96,width,amp)),z,11,'none',brick,2.25),'',map(t,.42,.79))
 }
 return {svg:html,canvas:true,look:'**Cột '+idx[k]+'.** '+(lab?'Vạch '+Math.round(d)+' tương ứng khoảng '+Math.round(mb(d))+' bp trên thang đã cho. ':'')+(fig(k,d,width,amp)>=.999?'Tín hiệu chạm trần hiển thị. Mọi giá trị cao hơn cũng bị vẽ thành 100%.':'Độ sáng tại một vạch chỉ cho biết mức hiển thị tại đó. Đọc cả hình dạng tín hiệu dọc cột.')+' '+(i===3?'Hai nét ngắn màu vàng biểu diễn hai vị trí giả định của dữ liệu gốc.':'Kéo vạch vàng dọc ảnh. Chạm chữ ở phía trên để đổi cột.')}
}
bai({id:'CH3469-2',code:'CH3469',k:2,n:2,sec:'2.3',related:[4],label:'Đọc một ảnh gel từ thang chuẩn đến kết luận',
 goal:'Tập đọc như đang cầm một thước kẻ. Chọn cột, kéo vạch ngang, tìm đỉnh trên đồ thị bên phải và viết một kết luận vừa đủ cho ảnh đã cho.',
 source:'Dữ liệu ảnh gel và đường cường độ được vẽ từ hàm toán học. Trong bài này, mỗi 96 đơn vị trên ảnh tương ứng với giảm một nửa độ dài ước lượng của đoạn DNA thẳng. Giữa các mốc, dùng {{L = 1.000 × 2^(−d/96)}}. Thang hiệu chuẩn chỉ dành cho hình giả lập này.',
 refs:[['YourGenome · Đọc dải so với thang kích thước','https://www.yourgenome.org/theme/what-is-gel-electrophoresis/'],['NHGRI · Genetics in the Laboratory · mẫu hình các dải','https://www.genome.gov/Pages/Education/Modules/GeneticsInTheLaboratory.pdf#page=29']],
 limit:'Đây là bài phân tích một ảnh sẵn có. Các thanh chỉ thay đổi cách hiển thị ảnh và đồ thị. Cùng độ dài biểu kiến vẫn có thể là các phân tử khác trình tự. Cường độ đã bão hòa không dùng để suy ra tỷ lệ lượng chất.',
 controls:[['lane','Cột đang đọc',['M · Thang','A','B','C','D','E'],1],['bar','Vạch trên ảnh',0,288,1,96],['screen','Chi tiết ảnh',['Rõ','Bị nhòe'],0],['light','Độ sáng hiển thị',50,200,10,100,'%']],
 steps:[
 {name:'Đặt gốc và dóng vạch',lead:'Cột M là thước đã biết. Từ trên xuống, bốn vạch cách đều lại ghi 1.000, 500, 250 và 125 cặp base. Đưa đường vàng qua dải dưới của cột B. Dóng sang trái, đừng đọc độ sáng thay cho độ dài.',draw:'Vẽ cột M, ghi độ dài vào từng mốc. Gióng hai đường ngang từ B tới M rồi che số để đọc lại.',check:move('Đặt vạch vàng qua tâm dải dưới của cột B, sai số cho phép 3 đơn vị ảnh.','bar',192,'Dải dưới nằm ngang với mốc 250 bp. Từ gốc đến đó có hai khoảng 96 đơn vị. 1.000 chia 2 rồi chia 2 lần nữa còn 250.',3)},
 {name:'Nối ảnh và đường tín hiệu',lead:'Chọn B và xem phát lại. Trục dọc của đồ thị vẫn là vị trí trên chính bức ảnh. Càng nhô sang phải càng sáng. Tại hai vùng sáng hẹp, đồ thị tạo hai đỉnh. Cột A có một dải ngang với đỉnh trên của B.',draw:'Đặt ảnh và đường cường độ dọc song song. Kẻ hai nét gióng, chú ý đỉnh cao nhất không biểu thị đoạn dài nhất.',check:quiz('Ở một độ cao, A và B đều có dải rõ. Điều mạnh nhất có thể viết là gì?','Có tín hiệu cùng cỡ biểu kiến trong giới hạn ảnh','Hai đoạn có cùng trình tự','Hai cột có tổng lượng DNA bằng nhau','So dải với thang giúp ước cỡ. Trình tự và tổng lượng là hai câu hỏi khác, ảnh này chưa giải quyết được.','Hai từ gồm cùng số chữ vẫn có thể khác từng chữ.','Cùng cao trên ảnh chỉ là cùng tọa độ dọc.')},
 {name:'Một dải mờ và một vùng loang',lead:'Chọn C, trả độ sáng về 100% và xem hai khung nét đứt. Dải hẹp ở vạch 48 nằm giữa 1.000 và 500 bp. Khung còn lại trải qua nhiều vị trí. Đừng ép toàn bộ vùng loang vào một độ dài.',draw:'Khoanh riêng đỉnh hẹp và vùng rộng. Ghi một khoảng cho vùng rộng, một con số xấp xỉ cho tâm đỉnh hẹp.',check:number('Theo thang log đã cho, ước lượng độ dài ở vạch 48 đến bp gần nhất.',707,'bp',1,'Đi nửa khoảng trên thang này là chia cho √2. Dùng 1.000/√2 ≈ 707 bp. Lấy trung bình cộng 750 bp sẽ bỏ qua cách hiệu chuẩn.')},
 {name:'Một đỉnh có thể che hai tín hiệu',lead:'Chọn D. Đổi lần lượt giữa Rõ và Bị nhòe. Hai dấu vàng ngắn là tâm của hai tín hiệu đã dùng để vẽ dữ liệu. Cùng dữ liệu ấy, khi ảnh nhòe, hố giữa hai đỉnh có thể biến mất.',draw:'Dựng hai đỉnh hẹp, sau đó vẽ một đường bao rộng. Khoanh chỗ mà kết luận về số đỉnh thay đổi.',check:quiz('Nếu chỉ còn phiên bản nhòe có một ụ, có thể chắc đã có đúng một loại phân tử không?','Chưa đủ, nhiều tín hiệu có thể chồng nhau','Chắc chắn chỉ một, vì đồ thị có đúng một cực đại','Chắc chắn là hai trong mọi ảnh cùng kiểu','Không thể suy ra duy nhất số thành phần từ đường bao. Ta biết ảnh giả lập D có hai vì đã được cho dữ liệu gốc.','Một cực đại trên ảnh là một đặc điểm quan sát được.','Ví dụ phản chứng đủ bác bỏ nhận định luôn là một, chưa lập quy tắc luôn là hai.')},
 {name:'Nhận ra trần của ảnh',lead:'So A và E tại vạch 96. Khi tăng độ sáng hiển thị lên 200%, cả hai đỉnh đều chạm cạnh phải. Hạ về 50% rồi so lại. Ghi trong sổ cột, độ dài ước lượng, dấu hiệu bão hòa và giới hạn suy luận.',draw:'Vẽ đường trần và hai đỉnh ban đầu. Tô phần bị cắt ở mỗi đỉnh. Phần tô cho thấy thông tin nào đã mất.',check:quiz('A và E đều hiện 100% ở vạch 96 trên ảnh sáng. Phép suy nào còn hợp lệ?','Cả hai đã đạt hoặc vượt trần hiển thị tại vạch này','Hai đỉnh gốc cao bằng nhau','Đoạn ở E chắc chắn dài gấp đôi A','Khi giá trị bị cắt ở trần, nhiều đầu vào cho cùng một đầu ra. Tọa độ vạch không đổi, còn tỷ lệ cường độ gốc không xác định được từ hai số 100%.','Thử hiển thị 50% trong mô hình để tìm phản ví dụ.','Chiều dài được ước lượng từ tọa độ so với M.') }
 ],
 sketch:{phase:1,values:{bar:96,lane:2,screen:0,light:100},connect:false,prompt:'Đặt mốc lần lượt vào hai dải B và đỉnh tương ứng trên đường cường độ, từ trên xuống.',pins:[['Tâm dải B phía trên',244,202,19],['Đỉnh trên ở đồ thị',765,202,19],['Tâm dải B phía dưới',244,298,19],['Đỉnh dưới ở đồ thị',725,298,19]],answer:'Ghép một dải với đỉnh cùng tọa độ dọc. Độ nhô ngang bên phải mô tả độ sáng tại đó.'},
 drag(p){if(p.y<58||p.y>439)return;return v=>({bar:v.y-106})},
 point({x,y}){if(y>60&&y<440)return {bar:y-106,...(x>=52&&x<=505?{lane:Math.round((x-92)/76)}:{})}},
 scene:renderGel
});
const ns='ACGT',tk=['#007054','#2454a0','#472c46','#bc3428'];
const maxX=j=>81+j*60;
const seq0='GCATAGTCGCTA';
const quality=[24,33,35,40,37,29,12,33,30,23,17,9];
function signal(h,px,review){
 let v=.029+.012*Math.cos(px*.12+h*.25)+.009*Math.cos(px*.18+h*2);
 for(let j=0;j<12;j++){
  if(ns[h]===seq0[j]){
   let factor=[.67,.78,.76,.92,.8,.87,review?.52:.84,.86,.76,.69,.56,.35][j];
   let width= j===11?17:j===10?15:10+(j*3)%4;
   v+=Math.exp(-.5*((px-maxX(j))/width)**2)*factor
  }
 }
 if(h===1&&review)v+=.48*Math.exp(-.5*((px-maxX(6)-3)/12)**2);
 if(h===3)v+=.29*Math.exp(-.5*((px-maxX(11)-5)/15)**2);
 return v
}
// Mười hai vị trí trừu tượng. Từng cột biểu diễn p, thanh ngang biểu diễn tổng đã cộng.
function expectedErrors(Q,c,t,lab){
 const pr=Q.map(v=>10**(-v/10)),clock=map(t,.02,.98)*12,k=Math.floor(clock),hover=Math.min(11,k);
 const j=k===12?c.site-1:hover,subtotal=pr.slice(0,k).reduce((a,b)=>a+b,0);
 let g=txt(37,37,'Lỗi kỳ vọng ở 12 vị trí',23,ink,730,'start')+txt(799,37,'Đã cộng '+k+' / 12',19,teal,700,'end');
 g+=row(32,55,772,216,11,'#fff','#cec6b5',1.25);
 if(lab){
  g+=txt(55,85,'Vị trí '+(j+1)+' · Q'+Q[j],20,sea,660,'start')+txt(788,85,'p ≈ '+dec(pr[j],5),20,brick,710,'end');
  g+=txt(398,85,'p = 10',19,stone,590,'end')+txt(400,77,'−Q / 10',14,stone,600,'start')
 }
 g+=line(50,199,789,199,stone,1.5);
 const axis=x=>48+740*x/.24;
 let s=0;
 for(let a=0;a<pr.length;a++){
  const x=maxX(a),v=pr[a],color=a===j?brick:tk[ns.indexOf(seq0[a])],p=a<k?1:a===k?ease(clock-k):0;
  const high=660*v;
  const bar=row(x-15,199-high,30,high,1,color)+(lab?txt(x,192-high,a+1,15,color,680):'');
  g+=group(row(x-28,92,56,111,0,'transparent')+bar,'',a<=k?1:.37,tap('site',a+1));
  if(p>0)g+=row(axis(s),215,axis(s+v*p)-axis(s),18,0,color);
  if(k===a&&p>0)g+=path('M'+x+' '+(198-high)+'Q'+x+' 213 '+axis(s+v*p)+' 215',color,1.5,'none',dash);
  s+=v
 }
 if(lab)g+=txt(50,257,'Góp từng p vào tổng',16,stone,570,'start')+txt(787,257,'Tổng sau '+k+' cột ≈ '+dec(subtotal,5),17,teal,700,'end');
 return g
}
function peaks(i,c,t,lab){
 if(i===3&&t<.98)c={...c,site:Math.min(12,1+Math.floor(12*map(t,.02,.98)))};
 let x=maxX(c.site-1),amp=k=>266-174*k;
 const Q=quality.map((q,index)=>index===6&&!c.mix?35:q),q=Q[c.site-1],split=q<c.minQ;
 const at=j=>Q[j]<c.minQ?'N':seq0[j],curves=[0,1,2,3].filter(h=>!c.show||h===c.show-1);
 const yQ=n=>425-n*2.7;
 let html=txt(30,36,'Dữ liệu tín hiệu',21,ink,710,'start');
 if(lab)html+=range(4,h=>group(line(367+84*h,30,398+84*h,30,tk[h],4)+txt(410+84*h,36,ns[h],18,tk[h],730),'',curves.includes(h)?1:.32,tap('show',c.show===h+1?0:h+1)))+txt(809,36,'5′ → 3′',19,stone,610,'end');
 html+=row(32,62,772,215,13,'white','#c7c3b7',1.4);
 html+=row(x-29,64,58,210,9,'#fcf0ce')+line(x,75,x,275,brick,1.4,dash);
 let xx=45+735*(i===0?map(t,.04,.91):1);
 for(let h of i===3?[]:curves){
  const points=[];
  for(let px=45;px<=xx;px+=2.2)points.push([trim2(px),trim2(amp(signal(h,px,c.mix)))]);
  html+=poly(points,tk[h],2.7);
  if(lab&&x<xx)html+=dot(x,amp(signal(h,x,c.mix)),5,tk[h],milk,1)
 }
 if(i===3)html=expectedErrors(Q,c,t,lab);
 html+=line(43,425,792,425,stone,1.7);
 html+=txt(19,327,'Q',16,stone,730);
 for(let j=0;j<12;j++){
  const cx=maxX(j),num=at(j),color=tk[ns.indexOf(seq0[j])],q=Q[j],op=i===0?map(t,j/14,(j+2)/14):i===1?map(t,j/16,(j+4)/16):1;
  let sy=yQ(q*(i===2?map(t,.02,.91):1));
  html+=group(row(cx-29,i===3?95:64,58,i===3?333:364,3,'transparent')+(i===3?'':group(row(cx-18,70,36,31,6,num==='N'?'#f1e4d1':color)+txt(cx,93,num,21,num==='N'?ink:'#fff',720),'',op))+txt(cx,298,j+1,16,ink,j===c.site-1?780:500)+row(cx-16,sy,32,425-sy,4,q<c.minQ?'#d78060':j===c.site-1?'#1d597d':'#4b9b89')+(lab?txt(cx,451,q,16,ink,670):''),'',1,tap('site',j+1))
 }
 if(i===3){
  const k=Math.floor(12*map(t,.02,.98)),index=k===12?c.site-1:k,xk=maxX(index);
  html+=group(row(xk-24,281,48,177,7,'none',brick,2.25)+line(xk,272,xk,280,brick,2.25),'',1,'pointer-events="none"')
 }
 if(i===4){
  // Đối chiếu hai cột. Thanh ngưỡng có thể đổi, các đỉnh và độ cao Q giữ nguyên.
  const cues=[[3,0,.42],[11,.42,.9]];
  for(const [a,start,end]of cues){
   const u=map(t,start,end),x0=maxX(a),col=a===3?teal:brick;
   html+=group(row(x0-26,64,52,391,7,'none',col,2.3,'stroke-dasharray="7 4"')+dot(x0-26,65+388*u,5,col,'white',1.4),'',t<start?0:.34+.66*u,'pointer-events="none"')
  }
 }
 let threshold=yQ(c.minQ);
 html+=line(44,threshold,795,threshold,brick,2,dash)+txt(817,threshold+6,c.minQ,16,brick,730);
 if(lab){
  let count=Q.filter(v=>v>=c.minQ).length;
  html+=band(41,466,220,40,'Vị trí '+c.site+'  ·  Q'+q,sky,sea,17)+band(276,466,255,40,(i===3?'Đủ ngưỡng ':'Gọi được ')+count+' / 12',mint,teal,17)+band(545,466,246,40,'p sai ≈ '+pct(10**(-q/10),q>=30?3:2),'#fbebd6',brick,17);
 }
 if(i===3){
  const k=Math.floor(map(t,.02,.98)*12),sum=Q.slice(0,k).reduce((a,b)=>a+10**(-b/10),0);
  return {svg:html,look:'**'+k+' / 12 vị trí đã cộng.** Tổng lỗi kỳ vọng đến đây xấp xỉ '+dec(sum,5)+'. Trên cùng một trục xác suất, Q càng cao thì cột đóng góp càng thấp. Tính cho cả 12 ký tự đề xuất ban đầu, kể cả vị trí hiển thị N. Tập số ở câu tự kiểm là một ví dụ khác.'}
 }
 return {svg:html,look:'**Vị trí '+c.site+'.** Phần mềm giả định đề xuất '+seq0[c.site-1]+' với Q'+q+'. Áp dụng ngưỡng Q'+c.minQ+' thì '+(split?'ghi N để giữ chỗ chưa chắc chắn.':'giữ lại chữ '+seq0[c.site-1]+'.')+(c.show?' Đang tách riêng nét '+ns[c.show-1]+'. Chữ và chỉ số vẫn dựa trên đủ bốn kênh.':' Chọn chữ bên trên để tách riêng một đường.')}
}
function trim2(x){return Math.round(x*10)/10}
bai({id:'CH3469-3',code:'CH3469',k:3,n:5,sec:'5.3',related:[2],label:'Vì sao đoạn đọc còn một chữ N?',
 goal:'Đối chiếu bốn nét màu với dãy chữ và điểm Q. Tự vẽ lại một đỉnh chồng, thay ngưỡng đọc rồi tính số lỗi kỳ vọng.',
 source:'Các đường dạng đỉnh, điểm Q và chữ đề xuất đều là dữ liệu giả lập. Quy ước màu riêng của bài. Q đã cho sẵn từ một mô hình gọi base giả định. Không tính Q từ chiều cao đỉnh. Quy tắc gán N khi dưới ngưỡng chỉ dùng cho ví dụ này.',
 refs:[['EMBL-EBI · Sanger sequencing chromatogram and raw sequence data representation, trang 14','https://www.ebi.ac.uk/drupal_legacy_assets/content.ebi.ac.uk/materials/2012/121128_faroe/faroe_version_mr.pdf#page=14'],['Illumina · Điểm chất lượng và xác suất gọi sai','https://support.illumina.com/content/dam/illumina-marketing/documents/products/technotes/technote_Q-Scores.pdf']],
 limit:'Bốn đường là tín hiệu minh họa, không phải bản ghi của mẫu thật. Tách màu chỉ thay đổi lớp nhìn. Xác suất là ước tính nếu điểm được hiệu chuẩn đúng. Không suy ra nguyên nhân của một đỉnh chồng từ hình đơn lẻ.',
 controls:[['site','Vị trí',1,12,1,7],['minQ','Ngưỡng giữ chữ',0,40,1,20],['mix','Hai bản dữ liệu',['Một đỉnh rõ ở vị trí 7','Hai đỉnh gần nhau ở vị trí 7'],1],['show','Xem kênh',['Cả bốn kênh','Chỉ A','Chỉ C','Chỉ G','Chỉ T'],0]],
 steps:[
 {name:'Tìm cách đọc nét',lead:'Trả thông số ban đầu rồi phát từ đầu. Chữ nằm trên đỉnh, còn số thứ tự ở dưới. Xem riêng từng kênh bằng cách chạm tên màu trên đầu hình. Ở một vị trí, điểm cao nhất trên một nét chưa nói được đầy đủ về độ tin cậy.',draw:'Vẽ trục ngang cho 4 vị trí đầu. Điền màu của đỉnh lớn nhất trước, sau đó khôi phục các chữ và chiều đọc.',check:quiz('Theo quy ước hình, bốn chữ đề xuất đầu tiên theo mũi tên là gì?','G C A T','C G T A','T A C G','Theo dõi lần lượt bốn đỉnh tím, lam, lục, đỏ. Đề yêu cầu đọc dãy đang hiển thị.','Đây là cách thay bằng chữ bổ sung tại từng chỗ.','Bạn đang đi từ phải sang trái.')},
 {name:'Một vị trí, hai tín hiệu',lead:'Ở vị trí 7, lần lượt chọn hai bản dữ liệu rồi so nét T với nét C. Chọn cả bốn kênh và giữ ngưỡng 20 để thấy lúc nào chữ đề xuất được giữ, lúc nào ô hiện N. Ở đây N có nghĩa là chưa chốt chữ.',draw:'Ở cùng một mốc hoành độ, đặt hai đỉnh gần nhau. Bên dưới ghi rõ ba tầng gồm tín hiệu, chữ đề xuất, chữ sau khi xét Q.',check:{require:{mix:1,minQ:20},...move('Chọn bản có hai đỉnh gần nhau, đặt ngưỡng 20 rồi **chọn vị trí có Q12** giữa hai vùng Q cao.','site',7,'Ở bản hai đỉnh, cột 7 có Q12, dưới ngưỡng 20. Cột này vẫn chiếm một vị trí trong dãy.')}},
 {name:'Đổi ngưỡng và kiểm tra tổn thất',lead:'Kéo đường ngưỡng bằng thanh điều chỉnh. Cột có Q bằng ngưỡng vẫn giữ chữ. Cột nằm dưới ngưỡng chuyển thành N, dù các đường màu phía trên chưa thay đổi.',draw:'Kẻ ngưỡng Q30 trên biểu đồ cột. Đánh dấu riêng cột đúng bằng ngưỡng và một cột ngay phía dưới.',check:(_,c)=>number('Với bản đang chọn, nếu đặt ngưỡng Q30, còn bao nhiêu chữ trong 12 vị trí?',quality.filter((q,j)=>q>=30||j===6&&!c.mix).length,'chữ',0,'Đếm các cột 2, 3, 4, 5, 8, 9'+(c.mix?'':', thêm cột 7 của bản một đỉnh')+'. Q30 bằng ngưỡng nên được tính.')},
 {name:'Cộng xác suất trước khi kết luận',duration:9000,lead:'Đổi Q thành xác suất gọi sai theo {{p = 10^(−Q/10)}}. Tăng 10 điểm Q làm p giảm 10 lần. Nhấn Chạy để theo dõi từng cột Q bên dưới đi cùng một cột xác suất ở trên. Khi dừng ở cuối pha, chọn cột để đọc p. Kỳ vọng có thể là một số thập phân.',draw:'Vẽ hai dãy chấm cho 1.000 lượt ở Q20 và 1.000 lượt ở Q30. Ghi riêng số lỗi kỳ vọng của từng dãy.',check:number('Một tập giả định khác có 100 chữ Q20 và 200 chữ Q30. Tổng số lỗi kỳ vọng là bao nhiêu?',1.2,'lỗi',.001,'Cộng 100 × 0,01 và 200 × 0,001 để được 1,2. Đó là trung bình dự kiến qua nhiều tập tương tự. Không thể khẳng định sẽ gặp đúng một lỗi.')},
 {name:'Phản biện lời gọi quá chắc',lead:'Nhấn Chạy để lần theo khung xanh ở vị trí 4 và khung nâu ở vị trí 12. Giả sử một bản in ghi đủ 12 chữ. Đối chiếu cột 12 với cột 4. Viết lại lời nhận xét sao cho nêu rõ điều đã thay đổi và độ tin cậy nào vẫn còn thấp.',draw:'Đặt cạnh nhau hai bản chép dãy, một bản có N, một bản giữ mọi chữ. Nối vị trí yếu giữa hai bản chép và ghi Q bên dưới.',check:quiz('Cùng tín hiệu ban đầu, bản không có chữ N có chắc chính xác hơn không?','Chưa chắc, có thể chỉ do hạ điều kiện giữ chữ','Có, vì không còn vị trí chưa gọi','Có, vì Q của mọi đỉnh đã cao hơn','Quy tắc giữ hay che chữ là một quyết định sau khi đã có điểm. Số chữ rõ trên bản in có thể tăng dù dữ liệu gốc y hệt.','Gọi một chữ còn nghi ngờ không bảo đảm gọi đúng.','Dời ngưỡng không thay đổi các Q đã cho.')}
 ],
 sketch:{phase:1,values:{site:7,minQ:20,mix:1,show:0},connect:false,prompt:'Đặt hai mốc trên đỉnh rõ ở hai bên, một mốc tại vùng chồng và một mốc ở đỉnh cột chất lượng tương ứng.',pins:[['Đỉnh vị trí 6',381,112,21],['Đỉnh vị trí 8',501,111,22],['Vùng chồng ở 7',441,175,22],['Đỉnh cột Q12',441,392.6,19]],answer:'Chất lượng của vị trí 7 đi cùng ô số 7, không chuyển sang ô số 8 dù hai màu chưa tách rõ.'},
 scene:peaks
});
const xC=j=>105+43*j,yC=d=>407-d*25;
const windows=[[0,4,8,12,0,4,8,12],[0,4,0,4,0,4,0,4],[0,0,2,4,7,8,11,12]];
function observe(j,p,n){
 return windows[p].slice(0,n).filter(x=>x<=j&&x+4>j).length
}
function countDepth(p,n){return Array.from({length:16},(_,j)=>observe(j,p,n))}
function cover(i,c,u,lab){
 const done=i===0?Math.floor(c.reads*map(u,0,1)):c.reads,a=countDepth(c.part,done),total=a.reduce((v,n)=>v+n,0),seen=a.filter(v=>v>=c.cut).length;
 const pos=c.base-1,bg=x=>x>=c.cut?teal:x>0?plum:brick;
 let g=txt(22,31,'Vị trí',16,stone,650,'start')+row(xC(pos)-21,6,42,433,8,'#f9e9be');
 g+=range(16,j=>group(row(xC(j)-20,8,40,28,5,j===pos?'#2f5d83':sky)+txt(xC(j),29,j+1,17,j===pos?'#fff':sea,650)+line(xC(j)-21,45,xC(j)-21,405,'#e2dacf',1,dash),'',1,tap('base',j+1)));
 g+=range(8,j=>{
  let a=windows[c.part][j],y=46+27*j;
  return txt(70,y+16,'R'+(j+1),15,j<done?stone:'#aea59e',590,'end')+group(row(xC(a)-18,y,165,21,6,j%2?'#b8dbd5':'#a7c8df')+range(4,l=>dot(xC(a+l),y+10.5,5.5,a+l===pos?brick:j%2?teal:sea,'white',1.1)),'',j<done?1:0)
 });
 g+=line(16,269,802,269,'#cdbfae',1)+line(84,407,780,407,stone,1.4)+txt(15,293,'Số lần',16,stone,670,'start');
 let thresh=yC(c.cut);
 if(i===4){
  // Tô vùng chưa được quan sát kể cả khi ngưỡng lớn hơn một.
  const width=map(u,0,.84)*16;
  let shade='';
  for(let j=0;j<16;j++){
   const f=cap(width-j);
   if(!f)continue;
   if(a[j]===0){
    let h=row(xC(j)-20,44,40,224,3,'#f7d9cb');
    for(let y=66;y<266;y+=23)h+=line(xC(j)-15,y,xC(j)+15,y-16,'#bf7755',1.25);
    shade+=group(h,'',f*.77)
   }else shade+=line(xC(j)-12,264,xC(j)+12,264,teal,4,'opacity="'+f+'"')
  }
  const xp=84+width*43;
  if(u<.95)shade+=line(xp,41,xp,407,sea,1.75);
  g+=group(shade,'',1,'pointer-events="none"')
 }
 g+=range(5,j=>txt(73,yC(j)+5,j,15,stone,600,'end')+line(83,yC(j),782,yC(j),'#e1dbcc',1,dash));
 g+=range(16,j=>{
  let h=(407-yC(a[j]))*(i===1?map(u,.025*j,.61+.025*j):1);
  return group((h>0?row(xC(j)-15,407-h,30,h,4,bg(a[j])):dot(xC(j),406,4,brick))+(lab?txt(xC(j),432,a[j],16,bg(a[j]),710):'')+row(xC(j)-21,40,42,400,0,'transparent'),'',1,tap('base',j+1))
 });
 if(i===2){
  let h=map(u,.05,1);
  g+=line(83,yC(total/16),83+699*h,yC(total/16),'#d59514',3)+dot(83+699*h,yC(total/16),5,'#9a5707');
 }else g+=line(82,thresh,782,thresh,orange,2,dash)+txt(808,thresh+5,'≥'+c.cut,16,brick,740);
 if(lab){
  let v=map(u,0,1),k=i===3?Math.floor(16*v):16,take=a.slice(0,k).filter(y=>y>=c.cut).length;
  g+=range(k,j=>a[j]>=c.cut?line(xC(j)-10,446,xC(j)+10,446,teal,4):'')+band(24,461,235,43,'Vị trí '+(pos+1)+' · sâu '+a[pos]+'×',sky,sea,17)+band(270,461,252,43,'Trung bình '+dec(total/16,2)+'×',i===2?'#f8dda1':'#ece5db',ink,17)+band(532,461,282,43,take+' / 16 đạt ngưỡng · '+pct(take/16,2),mint,teal,17)
 }
 return {svg:g,look:(i===4?'**Đọc từ trái sang phải.** Vùng gạch nâu chỉ vị trí có độ sâu bằng 0. Đã xét '+Math.floor(16*map(u,0,.84))+'/16 vị trí, gặp '+a.slice(0,Math.floor(16*map(u,0,.84))).filter(x=>x===0).length+' vị trí trống. ':'')+'**'+done+' đoạn, mỗi đoạn 4 ô.** '+total+' lượt phủ trên miền 16 vị trí. '+(i===2?'Vạch liền là độ sâu trung bình. ':i===3?'Gạch xanh bên dưới đánh dấu vị trí đạt ngưỡng đang được đếm. ':'Nét đứt ngang là ngưỡng xét độ phủ. ')+(a[pos]?'Vị trí '+(pos+1)+' có '+a[pos]+' đoạn đi qua.':'Vị trí '+(pos+1)+' chưa có đoạn nào đi qua. Bảng này vẫn giữ nó trong mẫu số.')}
}
bai({id:'CH3469-4',code:'CH3469',k:4,n:5,sec:'5.4',related:[9],label:'Hai bản đồ cùng sâu 2×, có phủ kín như nhau?',
 goal:'Xếp các đoạn đọc trừu tượng lên 16 vị trí. Tự dựng biểu đồ cột, tính trung bình rồi kiểm xem vùng trắng có bị con số trung bình che mất.',
 source:'Mỗi hàng R là một đoạn giả định dài bốn ô, đã biết vị trí. Mỗi ô được tính một lần trên mỗi hàng đi qua. Bề rộng tại ngưỡng d bằng tỷ lệ vị trí có độ sâu ít nhất d trên cả miền đã định.',
 refs:[['Sims và cộng sự · Sequencing depth and coverage · Nature Reviews Genetics, 2014','https://www.nature.com/articles/nrg3642'],['Illumina và IDT · Percent bases covered','https://www.illumina.com/content/dam/illumina-marketing/documents/products/other/illumina-idt-glossary-070-2017-019.pdf']],
 limit:'Bài toán đếm dùng các ô giả định. Mọi đoạn đã được đặt sẵn và có trọng số bằng nhau. Hình không mang thông tin về chữ cái, sai số căn chỉnh hay chất lượng từng đoạn.',
 controls:[['part','Phân bố',['A · Đều','B · Dồn nửa trái','C · Chồng lệch'],1],['reads','Số đoạn được tính',1,8,1,8],['base','Vị trí chọn',1,16,1,11],['cut','Ngưỡng độ sâu',1,4,1,2,'×']],
 steps:[
 {name:'Theo một vị trí từ trên xuống',lead:'Xem phát lại để lần lượt hiện từng hàng. Chọn một cột trên hàng số. Mỗi chấm ở cột đó đóng góp một lượt. Một hàng dài qua bốn ô nhưng chỉ được tính một lần ở một vị trí cụ thể.',draw:'Kẻ 16 cột rồi vẽ bốn hàng đầu. Thử đọc ngược từ hàng số 4 lên vị trí nó bắt đầu và kết thúc.',check:(_,c)=>number('Khi hiện đủ '+c.reads+' hàng đã chọn, độ sâu tại vị trí '+c.base+' bằng bao nhiêu?',observe(c.base-1,c.part,c.reads),'lần',0,'Giữ cố định cột '+c.base+' rồi đếm các hàng đi qua. Kết quả là '+observe(c.base-1,c.part,c.reads)+'. Một hàng trải rộng bốn ô vẫn chỉ đi qua cột này tối đa một lần.')},
 {name:'Dựng biểu đồ độ sâu',lead:'Chọn C với 8 đoạn. Dóng mỗi chồng chấm xuống một cột. Mỗi cột ở hàng dưới là tổng theo chiều dọc. Thử tắt chú thích, vẽ đường bao các cột rồi mở lại để đối chiếu.',draw:'Tô các cột có điểm cao, chấm thấp nhất và một cột chỉ vừa chạm ngưỡng. Hãy phân biệt tổng chiều cao với số cột đạt ngưỡng.',check:quiz('Một đoạn dài bốn ô đã đặt hoàn toàn trong miền đếm được thêm vào. Tổng độ sâu tăng mấy đơn vị?','4','1','Tùy vào có chồng đoạn cũ hay không','Có bốn vị trí được cộng một, dù các vị trí đó đã được phủ hay chưa.','Một là số hàng thêm.','Chồng lặp làm thay đổi số vị trí mới được phủ, tổng tăng vẫn là bốn.')},
 {name:'Cho hai hình cùng một trung bình',lead:'Chọn tám đoạn và chuyển qua lại A, B. Vạch vàng biểu diễn mức trung bình nếu phân đều mọi lượt trên 16 vị trí. Dù B để trống một nửa, tổng vẫn là 32.',draw:'Dựng hai hình thang bậc có cùng diện tích 32 ô. Trên cùng tỷ lệ, kẻ một đường trung bình cho cả hai.',check:number('Một hình khác có cùng 16 vị trí. Nếu độ sâu trung bình là 1,5×, đã có bao nhiêu đoạn dài bốn ô nằm trọn trong miền?',6,'đoạn',0,'Đảo từ 1,5 × 16 = 24 lượt phủ. Chia cho bốn lượt mỗi đoạn được sáu đoạn. Chưa suy ra phân bố.')},
 {name:'Đếm ô đạt ngưỡng',lead:'Với A và tám đoạn, nâng ngưỡng từ 2 lên 3. Không một chấm nào biến mất. Chỉ tiêu chí để vẽ gạch xanh đã đổi. Giờ so với B và xem trường hợp nào vượt ngưỡng 3 nhiều hơn.',draw:'Kẻ một vạch tại 3. Không cộng số chấm, chỉ đánh dấu cột đạt. Mẫu số vẫn phải chứa cả cột trắng.',check:(_,c)=>{let d=countDepth(c.part,c.reads),n=d.filter(x=>x>=c.cut).length;return number('Với cấu hình cuối pha và ngưỡng '+c.cut+'×, bề rộng bao phủ là bao nhiêu phần trăm?',n/16*100,'%',.02,'Có '+n+' trong 16 vị trí đạt hoặc vượt ngưỡng. Tỷ lệ là '+pct(n/16,2)+'. Chia cho số vị trí có chấm sẽ làm mất các ô trắng.')}},
 {name:'Kiểm tra kết luận ngược',duration:6100,lead:'Nhấn Chạy để quét từng cột và tìm vùng chưa có dữ liệu. Nếu chỉ biết độ sâu trung bình 2×, ta có thể bác nhận định mọi vị trí đều có dữ liệu bằng một hình duy nhất. Hãy chọn phân bố để nửa phải không có chấm. Viết vào sổ một chỉ số còn thiếu trước khi tin lời tóm tắt.',draw:'Đánh dấu vùng trắng và giải thích vì sao hai miền khác nhau có thể cho cùng tổng. Ghi ngưỡng khi nói tỷ lệ bao phủ.',check:{require:{reads:8},...move('Dùng tám đoạn. Chọn phân bố có trung bình 2× nhưng trống cả tám vị trí cuối.','part',1,'B dồn đủ 32 lượt vào tám ô đầu nên tám ô còn lại bằng 0. Nói trung bình 2× không bảo đảm mỗi ô có hai lượt.')}}],
 sketch:{phase:1,values:{part:1,reads:8,cut:2,base:10},connect:true,prompt:'Phác đường bao của trường hợp B bằng cách chọn đỉnh cột đầu, đỉnh cột cuối có dữ liệu và hai điểm trên đường 0.',pins:[['Đỉnh cột 1',105,307,18],['Đỉnh cột 8',406,307,18],['Mức 0 tại cột 9',449,407,18],['Mức 0 tại cột 16',750,407,18]],answer:'Hàng số 9 đến 16 không góp lượt nào vào tử số, vẫn góp tám vị trí vào mẫu số.'},scene:cover
});
})();

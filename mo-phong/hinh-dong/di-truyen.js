'use strict';
(()=>{
const {bai,txt,dot,row,arr,line,path,poly,group,num,pal,band,range,tap,cap,delta,map,mix,quiz,move,number,dash,dec,pct}=Ve;
const {ink,stone,mint,teal,brick,sun,sea,plum,sky,orange,milk}=pal;
const data=DNA_1BNA;
const chain=['#147d75','#b15939'],kind={C:'#424957',N:'#3264c9',O:'#c73227',P:'#df852a'},bases={A:'#0f796d',T:'#92552b',G:'#714889',C:'#275e98'};
const legend={C:'carbon',N:'nitơ',O:'oxy',P:'phospho'};
const basepair=(a,pos)=>a===pos||a===25-pos;
const idMark=(i)=> i<=12?i:25-i;
const trim=(x,n)=>Math.round(x*10**n)/10**n;
function drawDNA(canvas,i,c,u){
 const g=canvas.getContext('2d');
 g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,840,520);
 g.lineCap='round';g.lineJoin='round';
 const angle=(c.roll-(i===0?290:i===1?105:36)*(1-map(u,0,1)))*Math.PI/180;
 const a=c.tilt*Math.PI/180,sa=Math.sin(a),ca=Math.cos(a),cs=Math.cos(angle),ss=Math.sin(angle);
 const points=data.atoms.map(([p,n,x,y,z])=>{
  const xp=x*cs+z*ss,zp=z*cs-x*ss;
  return [190+xp*9.11,258+(y*ca-zp*sa)*9.11,y*sa+zp*ca]
 });
 const shapes=[],keep=p=>basepair(p,c.pair),how=c.style===0?(i<2?1:2):c.style,flat=how===1;
 const trace=i===1?Math.floor(map(u,.05,.96)*25):24;
 function wire(j,k,w,color,alpha=1,dotted=false){
  const [x,y,z]=points[j],[x1,y1,z1]=points[k];
  shapes.push([(z+z1)/2,0,x,y,x1,y1,w,color,alpha,dotted])
 }
 function ball(j,r,color,alpha=1){
  const [x,y,z]=points[j];
  shapes.push([z+.09,1,x,y,x,y,r,color,alpha,false])
 }
 if(how!==3){
  for(let k=0;k<24;k++){
   let id=data.backbone[k],color=chain[k>=12?1:0],p=k+1,active=keep(p);
   const a=k<trace?(i===1||flat?.92:.39):.13;
   if(k%12)wire(data.backbone[k-1],id,flat?12:7,color,a);
   if(flat||!active){
    wire(id,data.sugar[k],7,color,a);
    ball(id,active?8:6.5,color,a);
    ball(data.sugar[k],active?7:4.5,active?'#b17312':color,a)
   }
   if(p<=12&&(flat||!active)){
    let other=data.sugar[24-p];
    wire(data.sugar[k],other,active?10:5,active?'#f1ac31':'#747389',active?1:flat?.74:.32)
   }
  }
 }
 if(!flat){
  data.bonds.forEach(([j,k])=>{
   let p=data.atoms[j][0],r=data.atoms[k][0],act=keep(p)&&keep(r);
   if(act||how===3)wire(j,k,act?3.7:2.4,act?'#b79044':'#586473',act||i===0?1:.5)
  });
  data.atoms.forEach(([p,n],j)=>{
   let act=keep(p),col=kind[n[0]];
   if(act||how===3)ball(j,act?4.8:3.7,col,act||i===0?1:.56)
  });
  data.pairs[c.pair-1].forEach(([x,y],j)=>wire(x,y,2.6,'#775208',i===2?map(u,j*.22,.42+j*.22):1,true))
 }
 shapes.sort((a,b)=>a[0]-b[0]);
 for(let [z,ball,x,y,xe,ye,r,col,opacity,dot]of shapes){
  g.globalAlpha=opacity;
  if(ball){
   const rg=g.createRadialGradient(x-.28*r,y-.4*r,.02*r,x,y,1.12*r);
   rg.addColorStop(0,'#fffcf0');rg.addColorStop(.4,col);rg.addColorStop(.8,col);rg.addColorStop(1,'#172833');
   g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fillStyle=rg;g.fill();
  }else{
   if(dot)g.setLineDash([3,4]);
   g.beginPath();g.moveTo(x,y);g.lineTo(xe,ye);
   g.strokeStyle=col;g.lineWidth=r;g.stroke();
   if(dot)g.setLineDash([]);
   if(r>=7){
    g.globalAlpha=opacity*.28;g.beginPath();g.moveTo(x-1,y-1);g.lineTo(xe-1,ye-1);g.strokeStyle='#fff';g.lineWidth=r*.28;g.stroke()
   }
  }
 }
 g.globalAlpha=1;
 return {points,how}
}
function pairInset(pair,lab,i,t){
 // Plan de la paire dans le repère C1′...C1′, normale estimée par produit vectoriel.
 let j=pair-1,k=23-j,ab=[data.sugar[j],data.sugar[k]],basesOnly=([p,n])=>basepair(p,pair)&&(!n.includes("'")&&!['P','OP1','OP2'].includes(n)||n==="C1'");
 let ids=data.atoms.map((v,r)=>basesOnly(v)?r:-1).filter(v=>v>=0);
 const sub=(p,q)=>p.map((v,x)=>v-q[x]),dotp=(p,q)=>p.reduce((a,v,k)=>a+q[k]*v,0),norm=p=>p.map(v=>v/Math.hypot(...p));
 const pt=r=>data.atoms[r].slice(2);
 const A=pt(ab[0]),B=pt(ab[1]),axis=norm(sub(B,A)),u=sub(pt(ids.find(r=>data.atoms[r][1]==='C6')),A),dp=dotp(u,axis),yd=norm(u.map((v,h)=>v-axis[h]*dp));
 let xy=Object.fromEntries(ids.map(r=>{let z=sub(pt(r),A);return [r,[dotp(z,axis),dotp(z,yd)]]}));
 let box=dim=>{let a=ids.map(r=>xy[r][dim]);return [Math.min(...a),Math.max(...a)]};
 let [x0,x1]=box(0),[y0,y1]=box(1),mag=Math.min(194/(x1-x0),124/(y1-y0));
 let pos=id=>[697+mag*(xy[id][0]-(x0+x1)/2),163+mag*(xy[id][1]-(y0+y1)/2)];
 let svg='';
 for(const [a,b]of data.bonds)if(xy[a]&&xy[b])svg+=line(...pos(a),...pos(b),'#647179',3);
 let pairs=data.pairs[j];
 pairs.forEach(([a,b,z],h)=>{
  let [first,last]=data.atoms[a][0]===pair?[a,b]:[b,a];
  let l=pos(first),r=pos(last),done=i===2?map(t,h*.22,.42+h*.22):1;
  svg+=line(...l,mix(l[0],r[0],done),mix(l[1],r[1],done),'#9e6221',3,'stroke-dasharray="3 5"');
  if(lab)svg+=group(txt(589,315+h*28,data.atoms[first][1]+' ··· '+data.atoms[last][1],17,ink,600,'start')+txt(805,315+h*28,dec(z,2)+' Å',17,brick,710,'end'),'',done)
 });
 for(const id of ids){
  let [x,y]=pos(id),[p,n]=data.atoms[id];
  svg+=dot(x,y,n==="C1'"?7.5:6.5,n==="C1'"?chain[p>12?1:0]:kind[n[0]],'#fff9ef',1)
 }
 return svg
}
const lnY=i=>78+i*30;
bai({id:'CH3469-1',code:'CH3469',k:1,n:1,sec:'1.1',label:'Một cặp base nằm ở đâu trên xoắn kép?',
 goal:'Xoay đoạn DNA, chọn một hàng rồi tự nối hai đầu mạch. Từ mô hình thật của **12 cặp base**, tập chuyển giữa cấu trúc không gian và ký hiệu phẳng.',
 source:'Tọa độ nguyên tử lấy từ **PDB 1BNA**, Drew và cộng sự, 1981. Hình trái chiếu vuông góc sau một phép quay cứng. Mỗi mạch sơ lược đi qua C4′ của các đường, nối tới C1′. Cửa sổ nhỏ chiếu cặp base lên mặt phẳng gần đúng. Khoảng cách tính trong ba chiều từ hai nguyên tử nặng. 1 Å = 0,1 nm.',
 refs:[['RCSB PDB · 1BNA · B-DNA dodecamer','https://www.rcsb.org/structure/1BNA'],['PDB-101 · Mô hình giấy DNA','https://pdb101.rcsb.org/learn/paper-models/dna'],['wwPDB · Dữ liệu lưu trữ CC0','https://www.wwpdb.org/about/usage-policies']],
 limit:'Đây là một cấu trúc tinh thể cụ thể. Chuyển động quay chỉ đổi góc nhìn. Độ dài trên màn hình chịu tác động của phép chiếu. Nét chấm thể hiện các cặp nguyên tử tham gia liên kết hydro chuẩn. Đã lược nước, nguyên tử H và bậc liên kết.',
 duration:5500,controls:[['pair','Hàng trên mạch A',1,12,1,6],['roll','Xoay quanh trục',-180,180,1,12,'°'],['tilt','Nghiêng',-22,22,1,0,'°'],['style','Lớp cấu trúc',['Theo pha','Khung hai mạch','Phóng rõ một cặp','Tất cả nguyên tử'],0]],
 steps:[
 {name:'Nhìn từ hai phía',lead:'Hãy tưởng tượng cầm hai đầu một chiếc thang xoắn. Kéo ngang trên khối bên trái. Bậc đang chọn ở giữa có thể nhìn ngắn đi, dù khoảng cách thật vẫn giữ nguyên. Chọn hàng khác bên phải để kiểm chứng.',draw:'Chỉ vẽ hai đường xoắn. Đoạn nào đi ra phía trước? Ngắt nét mạch bị che, giữ màu của từng mạch khi chúng đổi bên.',check:quiz('Đổi góc nhìn làm khoảng cách giữa hai điểm trên màn hình ngắn đi. Điều gì đã đổi?','Khoảng cách giữa hai hình chiếu','Chiều dài liên kết hóa học','Thứ tự nucleotide','Khi một đoạn hướng gần song song với hướng nhìn, hai đầu chiếu gần nhau. Tọa độ được quay như một vật rắn.','Chưa có phép biến dạng nào.','Quay vật giữ nguyên thứ tự các điểm.')},
 {name:'Đi theo chiều 5′ đến 3′',lead:'Xem lại từ đầu pha. Mạch xanh đi từ trên xuống, mạch nâu đi ngược lại. Số ở hai phía là số thứ tự trong bản ghi 1BNA. Đọc cùng một hàng ngang trước khi thử viết cả hai mạch theo chiều 5′ → 3′.',draw:'Thay xoắn kép bằng hai nét song song, ghi bốn đầu 5′, 3′. Chọn một hàng ở giữa và đánh số theo cả hai mạch.',check:move('Đặt vạch tại hàng mà nucleotide số 17 của mạch B bắt cặp.','pair',8,'Nếu đếm từ trên, cột B đi từ 24 xuống 13. Do đó vị trí ghép với B17 là A8, vì 25 − 17 = 8.')},
 {name:'Phóng vào cạnh tiếp xúc',lead:'Chọn lớp Phóng rõ một cặp. Chấm N màu lam và O màu đỏ nằm ở hai phía của khoảng trống. Đổi từ hàng 5 sang hàng 4. Đếm các tiếp xúc chuẩn ở cạnh bắt cặp, rồi so khoảng cách in dưới hình.',draw:'Vẽ hai base bằng khối một vòng và hai vòng, đánh dấu cạnh quay vào trong. Dùng nét liền cho nối trong một base và nét chấm cho tiếp xúc giữa hai base.',check:(_,c)=>number('Ở hàng '+c.pair+', có bao nhiêu cặp N/O được nối qua khoảng trống trong mô hình chuẩn? ',data.pairs[c.pair-1].length,'cặp',0,'A với T có hai tiếp xúc chuẩn. G với C có ba. Chấm tròn là nguyên tử, một dãy nét chấm nối hai nguyên tử mới tương ứng với một tiếp xúc.')},
 {name:'Đọc một hình đã bỏ nhãn',lead:'Tắt Chú thích. Đặt một mốc ở đầu trên bên trái của thang rồi thử khôi phục bốn đầu. Sau đó bật nhãn, chọn lớp Tất cả nguyên tử. Mẫu này có 8 cặp G–C và 4 cặp A–T.',draw:'Vẽ một cặp A–T cạnh một cặp G–C, ghi khoảng cách là đại lượng đo và số liên kết hydro là đại lượng đếm. Chỉ ra một điều chưa thể dự báo.',check:quiz('Đếm được 32 tiếp xúc chuẩn trên 12 cặp. Dữ kiện này cho phép chốt điều gì?','Có 8 cặp G–C nếu chỉ gồm hai kiểu chuẩn','Đoạn có 32 nucleotide','Biết chính xác nhiệt độ tách mạch','Nếu cả 12 cặp đều A–T thì có 24 tiếp xúc. Mỗi cặp G–C tăng thêm một, do đó có 32 − 24 = 8 cặp G–C.','Số nucleotide là 2 × 12.','Tương tác xếp chồng và điều kiện môi trường cũng quan trọng.')}],
 sketch:{phase:1,values:{pair:6,style:1},connect:false,prompt:'Trên thang bên phải, đặt lần lượt bốn đầu theo chiều đọc của từng mạch, rồi đánh dấu tâm hai ô của hàng 6.',pins:[['5′ mạch A',428,48,20],['3′ mạch A',428,440,20],['5′ mạch B',518,440,20],['3′ mạch B',518,48,20],['A số 6',428,228,17],['T số 19',518,228,17]],answer:'Khi viết hai mạch đối diện trong một hình thang, cùng đầu trên sẽ có hai ký hiệu khác nhau.'},
 drag({x,y},c){if(x>376||y<39||y>480)return;let r=c.roll,v=c.tilt;return p=>({roll:((540+r+(p.x-x)*.8)%360)-180,tilt:v+(p.y-y)*.22})},
 scene(i,c,t,lab,canvas){
  const {points,how}=drawDNA(canvas,i,c,t),a=c.pair,b=25-a,aa=data.s[a-1],bb=data.s[b-1],links=data.pairs[a-1];
  let s=txt(20,29,'1BNA  ·  '+(how===1?'Khung C4′':how===2?'Cặp '+a:'486 nguyên tử'),19,ink,720,'start')+txt(361,29,'↔ Xoay',17,teal,650,'end');
  s+=line(373,14,373,502,'#cdc6b7',1.4)+line(570,14,570,502,'#cdc6b7',1.4);
  if(lab){
   let [x,y]=points[data.sugar[a-1]],[xe,ye]=points[data.sugar[b-1]];
   let yy=cap((y+ye)/2,69,450);
   s+=line((x+xe)/2,yy,326,yy,brick,1.6,dash)+num(344,yy,a,brick,14);
   s+=txt(427,21,'A',16,teal,700)+txt(518,21,'B',16,brick,700);
   [428,518].forEach((x,v)=>{
    s+=txt(x,51,v?'3′':'5′',20,chain[v],700)+txt(x,447,v?'5′':'3′',20,chain[v],700)
   })
  }
  s+=arr(400,62,400,422,teal,3)+arr(546,422,546,62,brick,3);
  s+=range(12,j=>{
   let active=j===a-1,y=lnY(j),ch=data.s[j],nt=data.s[23-j],q=data.pairs[j].length,op=i===1?map(t,j*.035,.16+j*.035):1,oq=i===1?map(t,.47+(11-j)*.031,.64+(11-j)*.031):1;
   let rowg=row(381,y-14,183,29,7,active?'#fae3a5':'transparent',active?'#b8802a':'none',1.4);
   rowg+=group(row(411,y-12,34,25,7,bases[ch])+txt(428,y+6,ch,17,'#fff',730)+(lab?txt(397,y+5,j+1,13,ink,650,'end'):''),'',.25+.75*op);
   rowg+=group(row(501,y-12,34,25,7,bases[nt])+txt(518,y+6,nt,17,'#fff',730)+(lab?txt(549,y+5,24-j,13,ink,650,'start'):''),'',.25+.75*oq);
   rowg+=range(q,h=>line(452,y-3*(q-1)+6*h,494,y-3*(q-1)+6*h,active?brick:stone,1.6,'stroke-dasharray="4 4"'));
   return group(rowg,'',1,tap('pair',j+1))
  });
  s+=band(385,465,175,37,lab?'Chọn một hàng':'Hàng '+a,ink,'#fff',17);
  s+=row(583,19,230,235,14,'#fffdf8','#d3c9b9',1.3)+txt(697,50,aa+'  ·  '+bb,25,ink,760)+pairInset(a,lab,i,t);
  if(lab)s+=txt(697,281,'Khoảng cách 3D',18,stone,630)+line(589,385,805,385,'#ccc3b5',1)+range(4,h=>{
   let sym=Object.keys(legend)[h],x=595+(h%2)*110,y=414+Math.floor(h/2)*30;
   return dot(x,y-5,7,kind[sym])+txt(x+12,y,sym+'  '+legend[sym],15,ink,590,'start')
  })+txt(697,486,'C1′ theo màu mạch',17,stone,610);
  if(lab)s+=txt(192,496,'5′ → 3′    '+(how===1?'A xanh · B nâu':'Cặp chọn nổi đậm'),17,stone,610);
  return {canvas:true,svg:s,look:'**Hàng '+a+'.** '+aa+' trên mạch A ở vị trí '+a+' đối diện '+bb+' trên mạch B ở vị trí '+b+'. '+(lab?links.length+' nét chấm nối hai phía. ':'')+'Thang đã duỗi thẳng để đọc vị trí. Hình nhỏ chỉ giữ base và carbon C1′ ở hai đầu.'}
 }
});
})();

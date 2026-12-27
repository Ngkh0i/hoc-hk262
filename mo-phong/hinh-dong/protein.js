'use strict';
(()=>{
const {bai,txt,dot,row,arr,line,path,poly,group,num,pal,band,range,tap,cap,delta,ease,map,mix,quiz,move,number,dash,dec,pct}=Ve;
const {ink,stone,mint,teal,brick,sun,sea,plum,sky,orange,milk}=pal;
const Hb=HB_4HHB;
const hbPal=['#207567','#2a5f99','#b3651c','#8a447f'],snd=['α₁','β₁','α₂','β₂'],names=['A','B','C','D'];
const axis=(az,el)=>{let ca=Math.cos(az),sa=Math.sin(az),ct=Math.cos(el),st=Math.sin(el);
 return ([x,y,z])=>[ca*x+sa*z,ct*y-st*(ca*z-sa*x),st*y+ct*(ca*z-sa*x)]
};
const sub=(a,b)=>a.map((v,k)=>v-b[k]),unit=a=>a.map(v=>v/Math.hypot(...a)),prod=(a,b)=>a.reduce((t,v,i)=>t+v*b[i],0),cross=(a,b)=>a.map((_,k)=>a[(k+1)%3]*b[(k+2)%3]-a[(k+2)%3]*b[(k+1)%3]);
function centre(ar){return ar.reduce(([x,y,z],p)=>[x+p[0]/ar.length,y+p[1]/ar.length,z+p[2]/ar.length],[0,0,0])}
const anchors=Hb.map(h=>centre(h.points));
function curve(a,i,t){
 const p=a[Math.max(0,i-1)],q=a[i],r=a[i+1],s=a[Math.min(a.length-1,i+2)];
 return q.map((v,j)=>.5*(2*v+t*(r[j]-p[j]+t*(2*p[j]-5*v+4*r[j]-s[j]+t*(3*v-3*r[j]+s[j]-p[j])))))
}
const traces=Hb.map((a,k)=>a.points.slice(1).map((p,j)=>({
 points:[a.points[j],curve(a.points,j,.25),curve(a.points,j,.5),curve(a.points,j,.75),p],
 helix:a.helix.findIndex(([b,e])=>j+1>=b&&j+2<=e)
})));
const rgbMemo={};
function shadeTables(hex){
 if(rgbMemo[hex])return rgbMemo[hex];
 let channels=[1,3,5].map(j=>parseInt(hex.slice(j,j+2),16)),values=new Uint32Array(256);
 for(let h=0;h<256;h++){
  let d=h/255,spec=74*Math.pow(d,21),l=.49+.74*d;
  let out=channels.map(x=>Math.round(Math.min(255,x*l+spec)));
  values[h]=(255<<24)|(out[2]<<16)|(out[1]<<8)|out[0]
 }
 return rgbMemo[hex]=values
}
function tubes(cv,g,edges,scale){
 // Orthographic projection of swept spheres. Depth and normal are independent of draw order.
 const x0=6,y0=36,s=2,w=462*s,h=441*s;
 if(!cv.hbBuf){
  const buf=g.createImageData(w,h),z=new Float32Array(w*h),pix=new Uint32Array(buf.data.buffer);
  cv.hbBuf={buf,z,pix}
 }
 const {buf,z,pix}=cv.hbBuf;
 z.fill(-9999);pix.fill(0);
 const sqrt=Math.sqrt,max=Math.max,min=Math.min,floor=Math.floor;
 for(let [base,A,B,diam,col,alpha,mode]of edges){
  B=B||A;
  const x=(A[0]-x0)*s,y=(A[1]-y0)*s,deep=A[2]*scale*s-(alpha<.5?1200:0);
  const dx=(B[0]-A[0])*s,dy=(B[1]-A[1])*s,dz=(B[2]-A[2])*scale*s;
  const d=dx*dx+dy*dy,len=d+dz*dz,inv=d>1e-7?1/d:0;
  const bump=d>1e-7?dz*inv*sqrt(d/len):0;
  const r=(mode===2?diam:diam*.5)*s,rr=r*r,ir=1/r;
  const highest=deep+(dz>0?dz:0)+r;
  const xl=max(0,floor(x+min(0,dx)-r)),xr=min(w-1,floor(x+max(0,dx)+r)+1);
  const yl=max(0,floor(y+min(0,dy)-r)),yr=min(h-1,floor(y+max(0,dy)+r)+1);
  let palette=shadeTables(col),opacity=Math.round(alpha*255)<<24;
  for(let py=yl;py<=yr;py++){
   let qy=py-y,ix=py*w+xl;
   for(let px=xl;px<=xr;px++,ix++){
    if(z[ix]>highest)continue;
    let qx=px-x;
    let p=(qx*dx+qy*dy)*inv;
    let nx=qx-dx*p,ny=qy-dy*p;
    let h2=rr-nx*nx-ny*ny;if(h2<0)continue;
    p+=sqrt(h2)*bump;p=p<0?0:p>1?1:p;
    nx=qx-p*dx;ny=qy-p*dy;
    h2=rr-nx*nx-ny*ny;
    if(h2<0)continue;
    let nz=sqrt(h2),depth=deep+p*dz+nz;
    if(depth<z[ix])continue;
    let sun=(-.407*nx-.561*ny+.721*nz)*ir;
    let tone=(49.5+198*sun+8*nz*ir)|0;tone=tone>255?255:tone<0?0:tone;
    pix[ix]=(palette[tone]&0xffffff)|opacity;z[ix]=depth
   }
  }
 }
 g.putImageData(buf,x0*s,y0*s)
}
function draw4(cv,i,c,t){
 const g=cv.getContext('2d');g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,840,520);
  const project=axis((c.spin-(1-map(t,0,1))*(i===0?40:i===2?280:50))*Math.PI/180,c.tilt*Math.PI/180);
 const selected=c.unit,k=selected,focusAt=c.range===0?[1,2,1,3][i]:c.range,focus=focusAt===1||focusAt===2;
 const cent=anchors[selected],p0=focus?cent:[0,0,0],radius=Math.max(...Hb[k].points.map(p=>Math.hypot(...sub(p,cent))));
 const scale=focus?204/radius:6.38;
 const xy=p=>{let [x,y,z]=project(sub(p,p0));return [233+x*scale,257+y*scale,z]};
 let all=[];
 let highlight=c.motif-1;
 for(let h=0;h<4;h++){
  if(focus&&h!==selected)continue;
  let shade=(h!==selected&&focusAt!==4),ghost=shade?.19:1;
  let visible=i===0?map(t,0,.93)*(Hb[h].points.length-1):999;
  if(focusAt!==5)traces[h].forEach(({points,helix},j)=>{
   let a=(helix===highlight&&h===selected&&focusAt===2),col=a?'#ce511b':hbPal[h],w=(a?2.1:helix<0?.86:1.53)*scale;
   let opacity=ghost*(focusAt===2&&h===selected&&!a?.25:1);
   if(j>visible)return;
   let P=points.map(xy);
   for(let v=0;v<4;v++){
    if(j+(v+.5)/4>visible)break;
    let A=P[v],B=P[v+1],z=(A[2]+B[2])/2;
    all.push([z,A,B,w,col,opacity,0])
   }
  });
  if(c.heme){
   const a=Hb[h],p=a.heme.map(xy);
   for(let [u,v]of a.bonds)all.push([(p[u][2]+p[v][2])/2,p[u],p[v],scale*.41,'#4c281d',h===k||focusAt>=4?.96:.6,1]);
   p.forEach((point,k)=>{
    const atom=a.atom[k];
    if(atom==='F')all.push([point[2]+.1,point,null,scale*1.02,'#ed9b19',1,2])
   })
  }
 }
 tubes(cv,g,all,scale);
 const ends=Hb[k].points;
 return {focusAt,project:xy,start:xy(ends[0]),end:xy(ends.at(-1)),metal:xy(Hb[k].heme[Hb[k].fe]),last:xy(ends[Math.round(map(t,0,.93)*(ends.length-1))])}
}
function hemePanel(a,d=0){
 const n=a.heme.filter((_,j)=>a.atom[j]==='N'),origin=centre(n);
 const axisX=unit(sub(n[0],n[2])),axisZ=unit(cross(axisX,sub(n[1],n[3]))),axisY=cross(axisZ,axisX);
 const xy=a.heme.map(p=>{let q=sub(p,origin);return [prod(q,axisX),prod(q,axisY)]});
 const norm=Math.max(...xy.map(([x,y])=>Math.max(Math.abs(x)/137,Math.abs(y)/83)));
 return xy.map(([x,y])=>[652+x/norm,341+y/norm])
}
const color={N:'#2b5495',O:'#c24e40',C:'#474a51',F:'#e89b18'};
function panel(a,g,lab,i,step){
 const xy=hemePanel(a);
 let s=row(492,225,323,241,12,'#fffcf5','#d5ccbb',1.8);
 if(!g)return s+txt(653,349,'Đã ẩn lớp heme',17,stone,620);
 for(const [u,v]of a.bonds){
  let near=u===a.fe||v===a.fe;
  s+=line(...xy[u],...xy[v],near?'#905123':'#69665f',near?2.8:2.5,near?dash:'')
 }
 for(let [k,[x,y]]of xy.entries()){
  const atom=a.atom[k];
  s+=dot(x,y,atom==='F'?8.7:atom==='N'?5:3.6,color[atom],milk,.65)
 }
 if(lab)s+=txt(653,248,'Heme · Phóng riêng',17,ink,650)+txt(653,451,'Fe vàng  ·  N lam  ·  O đỏ  ·  C xám',15,stone,610);
 return s
}
function hem(i,c,t,l,cv){
 const a=Hb[c.unit],b=draw4(cv,i,c,t),j=c.unit,hel=a.helix[c.motif-1],xy=hemePanel(a);
 let title=['','Một chuỗi','Đoạn xoắn','Trong phức','Bốn chuỗi','Các heme'][b.focusAt];
 let s=txt(22,30,'4HHB  ·  '+title,20,ink,710,'start')+txt(456,30,'↔ Xoay',16,teal,600,'end')+line(475,19,475,503,'#d1c6b7',1.4);
 if(l&&b.focusAt!==5){
  if(i===0)s+=dot(b.last[0],b.last[1],8,'#ffdc77',brick,2.7);
  if(b.focusAt===2&&hel[0]){
   const v=b.project(a.points[hel[0]-1]),w=b.project(a.points[hel[1]-1]);
   s+=dot(v[0],v[1],6,brick,'#fff',1.4)+dot(w[0],w[1],6,brick,'#fff',1.4);
  }
 }
 if(l&&c.heme&&i>=2){
  let [x,y]=b.metal;
  s+=dot(x,y,13,'none','#9d5b11',2.6,dash)+line(x+13,y,474,y,'#9d5b11',1.5,dash)
 }
 s+=txt(492,30,'Chọn chuỗi',18,ink,690,'start')+txt(812,30,a.points.length+' gốc',16,stone,650,'end');
 s+=range(4,k=>group(band(493+82*k,49,75,41,names[k]+' · '+snd[k],k===j?hbPal[k]:'#ebe6dc',k===j?'#fff':ink,17),'',1,tap('unit',k)));
 s+=row(493,113,320,21,5,'#d5cdc3');
 const xN=p=>493+320*(p-1)/a.points.length;
 for(let [r,[p,q]]of a.helix.entries()){
  let ac=r===c.motif-1,x=xN(p),w=xN(q+1)-x;
  s+=group(row(x,ac?108:113,Math.max(1,w-1),ac?31:21,Math.min(3,w*.4),ac?orange:hbPal[j],'white',.7),'',1,tap('motif',r+1))
 }
 if(l)s+=txt(493,157,'N · 1',15,stone,610,'start')+txt(813,157,a.points.length+' · C',15,stone,610,'end')+txt(652,190,'Đoạn '+c.motif+'   ·   '+hel[0]+' → '+hel[1],18,brick,730);
 s+=panel(a,c.heme,l,i,t);
 if(l)s+=txt(236,497,b.focusAt===5?'Chỉ hiện khung heme và sắt':'Mỗi màu mạch đánh dấu một chuỗi',17,stone,610)+txt(653,497,'α₂β₂  ·  4 nhóm heme',17,ink,720);
 return {canvas:true,svg:s,look:'**Chuỗi '+names[j]+' ('+snd[j]+').** '+a.points.length+' gốc amino acid. '+(i===1?'Đoạn được chọn từ số '+hel[0]+' đến '+hel[1]+' theo bản ghi HELIX. '+(hel[1]-hel[0]<3?'Đây là đoạn chú giải ngắn đặc biệt trong hồ sơ. Chọn đoạn 5 để nhìn rõ vòng xoắn.':'Đổi góc để nhìn thấy dạng xoắn. '):'')+'Khung phẳng bên phải giữ cùng một hướng nhìn vào vòng heme để so sánh, kể cả khi bạn quay khối.'}
}
bai({id:'CH3469-5',code:'CH3469',k:5,n:8,sec:'8.3',label:'Lần theo một chuỗi trong khối hemoglobin',
 goal:'Đọc bốn bậc cấu trúc từ cùng một bộ tọa độ. Đổi từ đường đi qua từng gốc amino acid sang cách bốn tiểu đơn vị sắp cạnh nhau.',
 source:'Từ **PDB 4HHB**, Fermi và cộng sự, 1984, hemoglobin người ở dạng deoxy. Đường cong nội suy đi qua 574 vị trí Cα. Đoạn tô đậm theo chú giải HELIX. Vòng heme được dựng từ 43 nguyên tử nặng mỗi nhóm và các nối nội nhóm trong CONECT. Chấm vàng là Fe.',
 refs:[['RCSB PDB · 4HHB, Fermi và cộng sự','https://www.rcsb.org/structure/4HHB'],['PDB-101 · Phân biệt hemoglobin người trưởng thành và bào thai','https://pdb101.rcsb.org/motm/257'],['OpenStax Biology 2e · 3.4 Proteins','https://openstax.org/books/biology-2e/pages/3-4-proteins'],['wwPDB · Điều kiện sử dụng dữ liệu','https://www.wwpdb.org/about/usage-policies']],
 limit:'Hình cố định của một cấu trúc deoxy. Nét chạy là hướng đọc, không biểu diễn quá trình gấp cuộn. Độ dày nét được chọn để dễ nhìn. Không hiển thị mạch bên, nước, liên kết heme với protein hoặc toàn bộ hình học phối trí của sắt.',
 controls:[['unit','Chuỗi',['A · α₁','B · β₁','C · α₂','D · β₂'],0],['motif','Đoạn HELIX',1,8,1,5],['spin','Xoay ngang',-180,180,1,18,'°'],['tilt','Nghiêng',-85,85,1,16,'°'],['range','Mức quan sát',['Theo pha','Một chuỗi','Nhấn đoạn xoắn','Nhấn chuỗi trong khối','Bốn chuỗi','Chỉ heme'],0],['heme','Nhóm heme',['Ẩn','Hiện'],1]],
 duration:5600,steps:[
 {name:'Đường đọc chạy từ N đến C',lead:'Phát lại để thấy chấm vàng lần theo chuỗi A. Dừng ở giữa, dự đoán đường sẽ rẽ về đâu rồi mới đi tiếp. Một chấm Cα đại diện cho một gốc amino acid. Theo thanh màu bên phải, đối chiếu số gốc của A với B.',draw:'Dùng một nét liền lần theo một chuỗi, đánh dấu chỗ nét đi phía sau. Trải lại nét thành một đường thẳng từ N đến C.',check:number('Có hai chuỗi α dài 141 gốc và hai chuỗi β dài 146 gốc. Tổng số gốc amino acid trong khối là bao nhiêu?',574,'gốc',0,'2 × (141 + 146) = 574. Các heme không phải là gốc amino acid và không cộng vào tổng này.')},
 {name:'Tìm xoắn cục bộ',lead:'Xem thanh ngang trên phải như một chỉ mục dọc chuỗi. Chọn đoạn 5 của A, rồi kéo ngang để nhìn dọc và nhìn bên. Màu cam là đoạn đang xét, các vòng lân cận cùng mạch được làm mờ.',draw:'Vẽ vài vòng của đoạn cam rồi kéo nét ra khỏi vòng. Đánh dấu điểm bắt đầu, kết thúc và so chiều dài đếm bằng số gốc với độ dài hình chiếu.',check:(_,c)=>{const [a,b]=Hb[c.unit].helix[c.motif-1];return number('Đoạn được chọn từ gốc '+a+' qua gốc '+b+'. Nếu đếm cả hai đầu, có bao nhiêu gốc?',b-a+1,'gốc',0,'Đếm cả hai đầu cho '+b+' − '+a+' + 1 = '+(b-a+1)+'. Đây là một vùng trên chuỗi, không phải cả tiểu đơn vị.')} },
 {name:'Quan sát nếp gấp của một chuỗi',lead:'Chọn một chuỗi bất kỳ. Xoay hình để xem vị trí nhóm heme giữa các đoạn gấp. Nhìn cạnh bên dễ thấy khung heme như một nét mỏng. Hình bên phải chiếu riêng vào mặt vòng để nhận ra nguyên tử Fe.',draw:'Phác đường bao một tiểu đơn vị. Đặt khung heme bên trong, thêm dấu chỉ vào đường protein và vào nhóm ngoại để tránh đếm hai thứ như hai chuỗi.',check:quiz('Nếp gấp toàn bộ chuỗi A, kể cả sự sắp xếp các đoạn xoắn trong không gian, thuộc bậc nào?','Bậc ba','Bậc hai','Bậc bốn','Đơn vị ta đang xét là một chuỗi đã gấp. Nhiều cấu trúc cục bộ trên cùng chuỗi vẫn tạo một cấu trúc bậc ba.','Bậc hai mô tả kiểu sắp xếp cục bộ.','Heme không phải tiểu đơn vị polypeptide thứ hai.')},
 {name:'Ráp bức tranh bậc bốn',lead:'Chọn Bốn chuỗi rồi lần lượt chọn A, B, C, D. Chuyển sang Chỉ heme và xoay nhẹ nếu hai nhóm chồng nhau. Trở về Theo pha. Dùng hai màu riêng cho hai loại chuỗi rồi vẽ lại khối.',draw:'Tự quy ước bốn ô cho α₁, β₁, α₂, β₂. Trên mỗi ô đánh dấu một heme. Gạch dưới điều không thể suy ra từ hình tĩnh về hoạt động của protein.',check:quiz('Hình 4HHB cho bốn nhóm heme. Phát biểu nào dùng đúng giới hạn của nó?','Có bốn nhóm heme, chưa thể đọc thành bốn O₂ đang gắn','Mỗi chấm Fe vàng chính là một O₂','Có bốn loại chuỗi khác nhau vì có bốn màu','Bản ghi là dạng deoxy. Số tâm có khả năng gắn và số phân tử đang gắn là hai đại lượng.','Chấm vàng biểu diễn sắt.','Hai cặp cùng loại được tô màu khác nhau để lần theo vị trí.')}],
 sketch:{phase:2,values:{unit:0,range:0,heme:1,motif:5},connect:false,prompt:'Đặt hai đầu trên thanh chỉ mục chuỗi A, vùng xoắn số 5 và vị trí Fe ở hình phóng riêng.',pins:[['Đầu N của A',493,123,15],['Đầu C của A',813,123,15],['Giữa đoạn 5',630,123,21],['Fe của heme A',...hemePanel(Hb[0])[Hb[0].fe],15]],answer:'Các đầu N và C thuộc đường polypeptide. Fe là nguyên tử của nhóm heme. Hai hình dùng hai tỷ lệ khác nhau.'},
 drag({x,y},c){if(x>470||y<40||y>475)return;let r=c.spin,h=c.tilt;return p=>({spin:((540+r+(p.x-x)*.72)%360)-180,tilt:h+(p.y-y)*.5})},scene:hem
});
})();

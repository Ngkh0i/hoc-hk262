/* Một phép thử mở sau mỗi trạm đã xong. Thay đổi hình ngay khi kéo, không cần chấm thêm. */
const KhaoSat=(()=>{
'use strict';
const {f,sign,integrate,ySignal,background}=BaiTram,{esc}=BanVe.api;
const {K,O,L,P,T,G,C,seq,url,dashed,renderBalls,localProjection,ink,teal,slate,rust,card,violet,grey,line}=VeTram.tools;
const make=(label,lo,hi,start,display,step=1)=>({label,lo,hi,start,display,step});
const choose=(label,names,start)=>({label,names,start,display:v=>names[v]});
const titles=['Khi nào hiệu hai số vẫn đúng?','Điều gì mất đi giữa hai khung ảnh?','Dời gốc thước có làm đổi Rf?','Cùng góc nhìn có cùng cấu hình?','Pha giàu ester hơn có luôn chứa nhiều ester hơn?','Một pic cho biết bao nhiêu về từng cấu tử?'];
const leads=[
 'Giữ nguyên hai số chỉ đã ghi. Thử thay độ lệch cộng rồi thay tỷ lệ của thang. Quan sát độ dài đoạn màu lục trong hàng dưới.',
 'So bản ghi đủ với bản chỉ giữ mỗi k khung một ảnh, tính từ khung 0. Theo dõi hai vạch đầu và cuối khoảng chảy khi bỏ bớt khung.',
 'Kéo để đổi số ghi ở mép dưới thước. Tấm bản mỏng đứng yên. Theo dõi hai đoạn đo tính từ xuất phát và tỷ số lấy trực tiếp từ tọa độ.',
 'Chọn một mẫu đối chiếu, rồi kéo để cả hai phân tử cùng đổi góc nhìn. Khung nhỏ luôn cho thấy mặt phẳng của nối đôi đang xét.',
 'Xem các hồ sơ giả định có cùng khối lượng riêng và tỷ phần ester của từng pha, cùng 100 mL tổng thể tích. Đổi thể tích X để tìm lúc thanh của Y dài hơn.',
 'Hai chất có thể hiện cùng một dạng pic trong mô hình này. Kéo để chia lại tín hiệu thuần cho hai thành phần. Quan sát cả đường bao và lượng α suy ra.'
];
const links=[
 'So với phép cân có bì ở bài 1. Hai số cân lệch cùng lượng cố định cũng cho hiệu không đổi. Nếu độ nhạy của cân sai thì cần xem lại chính hiệu đó.',
 'Liên hệ phép đọc buret ở bài 1. Ước lượng thêm chữ số chỉ có ý nghĩa nếu hình hoặc thang thực sự chứa thông tin ở mức đó.',
 'Đối chiếu với hiệu hai số đọc của bài 1. Vị trí số 0 tùy cách đặt thước, quãng đường giữa hai mốc thì giữ nguyên.',
 'Trở lại bài aspirin. Hai ảnh khác nhau của cùng phân tử cần được so theo liên kết và quan hệ không gian, không chỉ theo hướng nét vẽ.',
 'Liên hệ bài 2. Khi so lượng chất giữa hai pha phải biết cả độ giàu và lượng toàn pha. Mô hình này so các hồ sơ khác nhau, không mô tả cân bằng thay đổi trong một hệ thật.',
 'Liên hệ bản mỏng ở bài 3. Một vết hay một pic có thể nhận tín hiệu từ nhiều cấu tử. Muốn tách phần đóng góp, cần có thêm bằng chứng độc lập.'
];
function controls(d){
 return [
  [make('Lệch cộng b',-5,5,3,v=>sign(v/100,2)+' mL'),make('Sai khác tỷ lệ p',-5,5,0,v=>sign(v,0)+'%')],
  [make('Khoảng cách giữa hai ảnh giữ lại',1,5,2,v=>v+' khung')],
  [make('Số chỉ ở mép dưới',-(d.origin||12),12,5,v=>sign(v,0)+' mm')],
  [choose('Mẫu đối chiếu',['E,E','E,Z','Z,Z'],(d.b+1)%3),choose('Nối đôi đang so',['Cánh I','Cánh II'],d.b===1?0:1),make('Cùng góc nhìn',-180,180,0,v=>v+'°',5)],
  [make('Thể tích pha X',1,99,d.vx,v=>v+' mL')],
  [make('Phần tín hiệu do chất kia',5,95,25,v=>v+'%',5)]
 ][d.ch-1];
}
const spans=(a,b,y,c)=>L(a,y,b,y,c,6)+L(a,y-10,a,y+10,c,2.6)+L(b,y-10,b,y+10,c,2.6);
function scale(d,[bias,p]){
 const x0=d.initial/100,x1=d.finish/100,g=1+p/100,b=bias/100,a=(x0-b)/g,z=(x1-b)/g,corrected=z-a;
 const X=n=>63+n*65.5;
 let body=T(360,28,'Một số chỉ = (1 + p) × giá trị quy chiếu + b',20,ink,700);
 body+=K(26,52,668,225,card,line,13);
 const row=(label,left,right,y,color)=>T(46,y-37,label,18.5,color,680,'start')+T(671,y-37,'Hiệu  '+f(right-left,3)+' mL',19,color,670,'end')
   +L(63,y,653,y,line,2)+seq(10,j=>L(X(j),y-6,X(j),y+6,slate,1.2))
   +spans(X(left),X(right),y,color)+T(X(left),y+24,f(left,3),16,ink,610)+T(X(right),y+24,f(right,3),16,ink,610);
 body+=row('Số chỉ đang có',x0,x1,119,violet)+row('Sau hiệu chính',a,z,230,teal);
 body+=T(360,305,'Cùng thang từ 0 đến 9 mL  ·  Mỗi khoảng là 1 mL',17,grey,590);
 return {body,headline:'Hiệu sau hiệu chính '+f(corrected,3)+' mL',explanation:'Lấy hiệu hai phương trình đo, b bị trừ hết. Chia hiệu '+f(x1-x0,2)+' mL cho '+f(g,2)+' để được '+f(corrected,3)+' mL. Ba chữ số thập phân chỉ để nhìn rõ thay đổi trong mô hình.',numbers:[corrected]};
}
function cap(d,[k]){
 const first=j=>Math.ceil(j/k)*k,a=first(d.on),z=first(d.end),X=t=>66+t*19.4,read=t=>f((d.base+2*t)/10,1);
 let body=T(360,25,'Khung 0 tương ứng '+read(0)+' °C, mỗi khung cách 0,2 °C',19,ink,650);
 body+=K(25,48,670,239,card,line,14);
 const row=(name,y,t,l,r)=>{
  let ans=T(48,y-33,name,18,ink,690,'start')+T(672,y-33,'Rộng '+f(.2*(r-l),1)+' °C',18,teal,680,'end')
   +K(X(l),y-14,X(r)-X(l),28,'#aae0d1','none',4,0)+L(66,y,648,y,slate,1.6);
  ans+=seq(31,j=>j%t?L(X(j),y-3,X(j),y+3,line,1.5):C(X(j),y,j===l||j===r?6.4:4.3,j===l||j===r?rust:teal,card,1.3));
  return ans+T(X(l),y+27,read(l)+' °C',16.6,rust,700)+T(X(r),y+27,read(r)+' °C',16.6,rust,700);
 };
 body+=row('Đủ 31 khung',108,1,d.on,d.end)+row('Giữ khung 0, '+k+', '+2*k+', …',227,k,a,z);
 body+=T(360,307,'Chấm nâu đánh dấu ảnh đầu có lỏng và ảnh đầu hết rắn.',17,grey,570);
 return {body,headline:'Đọc được '+read(a)+' đến '+read(z)+' °C',explanation:'Mỗi dấu hiệu được nhận ra ở ảnh đầu có nó trong dãy giữ lại. Mốc có lỏng bị ghi muộn '+(a-d.on)+' khung, mốc hết rắn muộn '+(z-d.end)+' khung. Hai độ trễ có thể bù nhau hoặc làm thay đổi độ rộng.',numbers:[a,z]};
}
function tlc(d,[offset]){
 const {origin:o,spot:a,front:z}=d,x=v=>63+v*9.6;
 const trueRf=(a-o)/(z-o),wrongRf=(a+offset)/(z+offset);
 let body=T(360,25,'Cùng một làn M đặt cạnh thước ghi số khác',19,ink,700);
 body+=K(43,48,640,83,url('paper'),'#90956c',6,1.7)
  +L(x(o),82,x(o),124,slate,2.6)+O(x(a),91,15,10,url('pig'),violet,1)
  +L(x(z),82,x(z),124,slate,2.2,dashed)
  +T(x(o),67,'Gốc',16,slate,650,'middle')+T(x(a),67,'Tâm',16,slate,650)+T(x(z),67,'Mặt trước',16,slate,650)
  +L(x(0),139,x(62),139,slate,1.8)
  +seq(63,j=>L(x(j),140,x(j),j%5?146:152,slate,j%5?1.2:1.8)+(j%5?'':T(x(j),168,j+offset,15.7,ink,610)))
  +spans(x(o),x(a),202,teal)+T((x(o)+x(a))/2,225,(a-o)+' mm',17.6,teal,720)
  +spans(x(o),x(z),250,rust)+T((x(o)+x(z))/2,275,(z-o)+' mm',17.6,rust,720)
  +T(360,308,'Tọa độ (mm)  ·  Gốc '+(o+offset)+'   •   Tâm '+(a+offset)+'   •   Mặt trước '+(z+offset),17,grey,620);
 return {body,headline:'Rf = '+f(trueRf,2)+' ở mọi cách ghi số',explanation:'Tính từ xuất phát được '+(a-o)+' / '+(z-o)+' = '+f(trueRf,2)+'. Nếu lấy trực tiếp hai tọa độ, kết quả là '+(a+offset)+' / '+(z+offset)+' = '+f(wrongRf,3)+'. '+(o+offset===0?'Hai cách trùng nhau vì đã đặt số 0 ở xuất phát. Đổi vị trí số 0 để thấy khác biệt.':'Độ lệch cộng mất đi khi lấy hiệu trước.'),numbers:[trueRf,wrongRf]};
}
function stereo(d,[b,wing,yaw]){
 const a=KhungDBA.models[d.b],z=KhungDBA.models[b];
 const panel=(m,at,name)=>{
  const scene=renderBalls(m,wing+1,{yaw,pitch:0,mini:true});
  const label=m.stereo.split('').join(',');
  return K(at,10,337,303,card,line,12)
   +T(at+168.5,33,name+'  ·  '+label,18.4,ink,690)
   +G(scene,'translate('+(at+6)+' 44) scale(.45)')
   +L(at+18,160,at+319,160,line,1.4)+localProjection(m,wing===0,at+168.5,224,true);
 };
 const same=a.stereo===z.stereo,which=wing===0?'I':'II',left=a.stereo[wing],right=z.stereo[wing];
 const explain=same?'Hai công thức có cùng cấu hình ở cả hai nối đôi. Đổi góc nhìn không đổi cấu hình.':left===right?'Hai mẫu trùng cấu hình ở cánh đang xem. Hãy chuyển cánh để phát hiện chỗ khác nhau.':'Hai nhánh ưu tiên nằm khác phía ở hình E, cùng phía ở hình Z. Sự khác biệt này còn nguyên khi bạn quay cả hai mẫu.';
 return {body:panel(a,16,'Hồ sơ '+d.code)+panel(z,367,'Đối chiếu'),headline:'Cánh '+which+' · '+left+' và '+right,explanation:explain,numbers:[left===right?1:0,same?1:0]};
}
function mass(d,[vx]){
 const vy=100-vx,ax=d.dx*d.wx,ay=d.dy*d.wy,mx=ax*vx,my=ay*vy,where=100*ay/(ax+ay);
 const width=m=>m/Math.max(ax,ay)/100*495;
 let body=T(360,26,'Số gam ester trong từng pha',20,ink,690)+K(22,48,676,222,card,line,14);
 const row=(name,m,v,a,y,color)=>T(49,y-26,'Pha '+name+'   ·   '+v+' mL × '+f(a,5).replace(/0+$/,'')+' g/mL',18,ink,640,'start')
  +K(49,y,495,27,'#eae2d6','none',5,0)+K(49,y,width(m),27,color,'none',4,0)
  +T(670,y+13,f(m,2)+' g',18.7,color,690,'end');
 body+=row('X',mx,vx,ax,110,teal)+row('Y',my,vy,ay,213,violet)
  +T(360,302,'Khối lượng ester trên 1 mL pha = khối lượng riêng × tỷ phần ester',17.1,slate,580);
 const head=Math.abs(mx-my)<1e-9?'Hai lượng bằng nhau':(mx>my?'X':'Y')+' chứa nhiều gam ester hơn';
 return {body,headline:head,explanation:'Hai thanh bằng nhau khi Vₓ × ρₓ × wₓ = (100 − Vₓ) × ρᵧ × wᵧ. Với bộ này, mốc bằng nhau là Vₓ ≈ '+f(where,2)+' mL. Nếu Vₓ nhỏ hơn mốc, X vẫn có tỷ phần ester lớn hơn nhưng số gam lại ít hơn.',numbers:[mx,my,where]};
}
function shared(d,[value]){
 const a=d.left,b=d.right,net=integrate(d,a,b).net,fraction=value/100,assumed=net/d.k,real=assumed*(1-fraction);
 const X=n=>54+365*(n-a)/(b-a),Y=v=>267-v*5.9;
 const path=s=>Array.from({length:b-a+1},(_,j)=>{
  const x=j+a,v=background(d,x);
  return X(x)+' '+Y(v+s*(ySignal(d,x)-v));
 }).join('L');
 const ground='L'+X(b)+' '+Y(background(d,b))+'L'+X(a)+' '+Y(background(d,a))+'Z';
 let body=T(360,26,'Phần diện tích trên nền · Cùng một đường bao',19.4,ink,700)
  +K(29,46,422,244,card,line,12)+L(52,267,420,267,slate,1.6)
  +P('M'+path(1)+ground,'none',0,'#d8b3ea')
  +P('M'+path(1-fraction)+ground,'none',0,'#8cd5ce')
  +P('M'+path(1-fraction),teal,2)+P('M'+path(1),ink,3.1)+P('M'+path(0),rust,2,'none',dashed)
  +K(466,46,229,244,card,line,12)
  +T(580,78,'Tổng '+f(net,2),19,ink,700)
  +L(485,104,676,104,line,1.7)
  +K(490,124,18,18,'#8cd5ce',teal,4,1.2)+T(520,133,'α-terpineol',17.5,teal,650,'start')
  +T(580,166,f(net*(1-fraction),2),22,teal,720)
  +K(490,200,18,18,'#d8b3ea',violet,4,1.2)+T(520,209,'Chất khác',17.5,violet,650,'start')
  +T(580,246,f(net*fraction,2),22,violet,720)
  +T(360,307,'Thang đứng là tín hiệu. Ô bên phải ghi đơn vị diện tích thuần.',16.9,slate,590);
 return {body,headline:'Giả thuyết này cho '+f(real,2)+' mg α',explanation:'Nếu quy toàn bộ pic cho α thì suy ra '+f(assumed,2)+' mg. Với '+value+'% tín hiệu đến từ chất khác, lượng α giảm còn '+f(real,2)+' mg. Nhiều cách chia cùng khớp hình đã đo. Vùng màu chỉ minh họa một giả thuyết.',numbers:[assumed,real]};
}
function solve(d,values){
 const result=[scale,cap,tlc,stereo,mass,shared][d.ch-1](d,values);
 return {...result,svg:VeTram.frame(result.body,titles[d.ch-1],'ks',326)};
}
function panel(d){
 const options=controls(d);
 const rows=options.map((q,j)=>{
  const k='ks-'+j;
  if(q.names)return `<div class="ks-row"><span class="tiny" id="${k}-label">${q.label}</span><div class="tr-row" role="group" aria-labelledby="${k}-label">${q.names.map((label,index)=>`<button type="button" class="compact" data-ks="${j}" value="${index}" aria-pressed="${index===q.start}">${label}</button>`).join('')}</div></div>`;
  return `<div class="ks-row">
   <label for="${k}">${q.label}</label>
   <input type="range" data-ks="${j}" min="${q.lo}" max="${q.hi}" step="${q.step}" value="${q.start}" id="${k}">
   <output class="tiny" for="${k}" id="${k}-out"></output></div>`;
 }).join('');
 return `<section id="ks" class="tr-grid" aria-labelledby="ks-title">
  <article class="board"><header><p class="kicker">Đổi dữ kiện · Không tính điểm</p>
  <h2 id="ks-title" tabindex="-1">${titles[d.ch-1]}</h2><p>${leads[d.ch-1]}</p></header>
  <figure><div id="ks-visual"></div><figcaption>${links[d.ch-1]}</figcaption></figure></article>
  <aside class="guide" aria-label="Đối chiếu dữ kiện">
   ${rows}<div id="ks-report" role="status" aria-atomic="true"></div>
   <button type="button" data-ks-default class="textbutton">Về giả thiết đầu</button>
  </aside></section>`;
}
function bind(d){
 const root=document.getElementById('ks');if(!root)return;
 const options=controls(d),values=options.map(q=>q.start);
 const paint=()=>{
  const {svg,headline,explanation}=solve(d,values);
  root.querySelector('#ks-visual').innerHTML=svg;
  root.querySelector('#ks-report').innerHTML=`<h3>${esc(headline)}</h3><p>${esc(explanation)}</p>`;
  options.forEach((q,j)=>{
   const k='#ks-'+j;
   if(q.names)root.querySelectorAll('[data-ks="'+j+'"]').forEach(b=>b.setAttribute('aria-pressed',String(values[j]===Number(b.value))));
   else{
    const label=q.display(values[j]);
    root.querySelector(k).value=values[j];root.querySelector(k).setAttribute('aria-valuetext',label);
    root.querySelector(k+'-out').textContent=label;
   }
  });
 };
 const input=e=>{
  const v=e.target;
  if(v.hasAttribute('data-ks-default')){options.forEach((q,i)=>values[i]=q.start);paint();}
  else if(v.hasAttribute('data-ks')&&(v.tagName==='BUTTON')===(e.type==='click')){values[Number(v.dataset.ks)]=Number(v.value);paint();}
 };
 root.addEventListener('input',input);root.addEventListener('click',input);paint();
}
return {controls,solve,panel,bind};
})();

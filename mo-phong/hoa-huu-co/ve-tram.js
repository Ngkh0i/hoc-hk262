/* Các hình đo được dựng từ chính dữ liệu của tình huống. Hệ trục 720 × 460. */
const VeTram=(()=>{
'use strict';
const {f,sign,wave,ySignal,background,integrate}=BaiTram,esc=BanVe.api.esc;
const ink='#302b29',umber='#86512b',teal='#096a6a',sea='#158887',violet='#6b418e',rust='#a3431e',slate='#385466',grey='#635b54',paper='#fff9ef',card='#fffef9',line='#d8c2a9',blue='#175e86';
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const K=(x,y,w,h,fill=card,border=line,r=11,sw=1.5,ex='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+border+'" stroke-width="'+sw+'" '+ex+'/>';
const O=(x,y,rx,ry,fill=card,stroke=slate,w=1.5,ex='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" '+ex+'/>';
const C=(x,y,r,fill,stroke,w,ex='')=>O(x,y,r,r,fill,stroke,w,ex);
const P=(path,stroke=slate,w=2,fill='none',ex='')=>'<path d="'+path+'" stroke="'+stroke+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+w+'" fill="'+fill+'" '+ex+'/>';
const L=(x,y,X,Y,color=slate,w=2,ex='')=>P('M'+x+' '+y+'L'+X+' '+Y,color,w,'none',ex);
const T=(x,y,s,n=19,col=ink,bold=600,anchor='middle',extra='')=>'<text x="'+x+'" y="'+(y+n*.34)+'" text-anchor="'+anchor+'" font-size="'+n+'" fill="'+col+'" font-weight="'+bold+'" '+extra+'>'+esc(s)+'</text>';
const G=(html,tr='',ex='')=>'<g transform="'+tr+'" '+ex+'>'+html+'</g>';
const dashed='stroke-dasharray="6 5"',cl=x=>'class="'+x+'"',url=x=>'url(#tr-'+x+')',clip=x=>'clip-path="'+url(x)+'"';
const box=(x,y,w,s,n=16,color=teal)=>K(x,y,w,30,'#fffdf6',line,15,1.25)+T(x+w/2,y+14,s,n,color,680);
const made=(part,index,title)=>G('<title>'+esc(title)+'</title>'+part,'','data-xpick="'+index+'" class="tr-choice"');
const pin=(x,y,tx,ty,index,title,selected=false)=>{
 const offset=Math.min(.72,12/Math.max(1,Math.hypot(tx-x,ty-y)));
 return made(L(x+(tx-x)*offset,y+(ty-y)*offset,tx,ty,violet,1.8,dashed)+C(x,y,24,'#ffffff08','none',0)+C(tx,ty,24,'transparent','none',0)+C(tx,ty,16,selected?teal:card,selected?teal:violet,2.4,cl('tr-pinhole'))+T(tx,ty,index+1,19,selected?card:violet,760),index,title);
};
const gradients=[
 ['glass',['#a9c3cf','#f8ffff','#ffffff','#d9f5fb','#96b2bf'],[.45,.52,.10,.2,.50]],
 ['water',['#65b3c6','#b5e3ea','#9bd6df','#7bbdce','#529db6']],
 ['band',['#e9d8bd','#fbf1df','#e9d8bd']],
 ['metal',['#758087','#d9e7e7','#fafcfb','#acbbbf','#5b747e']],
 ['gold',['#df9b45','#ffdd9d','#ffd38c','#e7a34a']],
 ['paper',['#eff2d9','#f5f6e7','#edf2d8']],
 ['ice',['#7864aa','#e4d8f2','#c8b8e2','#9783c6']]
];
const radial=[
 ['C','#a1aebb','#455263','#1d2a38'],['O','#ffc0a6','#d75739','#782813'],['H','#ffffff','#f5eee0','#b99e86'],
 ['S','#c2ecee','#0c9396','#07515f'],['V','#dbb8f9','#8a58ae','#4b326a'],['pig','#271b55','#422467','#724087']
];
const defs=gradients.map(([k,cols,alpha])=>'<linearGradient id="tr-'+k+'">'+cols.map((v,i)=>'<stop offset="'+i/(cols.length-1)+'" stop-color="'+v+'" stop-opacity="'+(alpha?alpha[i]:1)+'"/>').join('')+'</linearGradient>').join('')+
radial.map(([k,a,b,c])=>'<radialGradient id="tr-'+k+'" cx="30%" cy="24%" r="76%"><stop offset="0" stop-color="'+a+'"/><stop offset=".41" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></radialGradient>').join('')+
'<pattern id="tr-mesh" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#e9decf" stroke-width=".85"/></pattern><pattern id="tr-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="7" height="7" fill="#c9e8df"/><path d="M0 0V7" stroke="#228c83" stroke-width="2"/></pattern>';
const clipRect=(id,x,y,w,h)=>'<defs><clipPath id="tr-'+id+'">'+K(x,y,w,h,'white','none',1,0)+'</clipPath></defs>';
const rulerH=(x,x2,y,label='',at=x2+11)=>L(x,y,x2,y,violet,2.8,dashed)+P('M'+x2+' '+y+'l14 -8v16z',violet,1.3,violet)+C(x,y,5.3,card,violet,2.5)+(label?T(at,y,label,18,violet,740,'start'):'');
const ico=(x,y,k,label,idx=0)=>C(x,y,7,k,k,1)+T(x+15,y,label,17,ink,610,'start');
function buret(d,i,s){
 const q=d.tasks[i],v=i<2?d.initial:i===2?s.value:d.finish;
 const lo=i<=1?d.tasks[1].lo:Math.round((d.finish-60)/10)*10;
 const by=n=>63+n*.222,zy=n=>79+(n-lo)*2.25;
 const water=by(v),at=zy(v),amount=(v-d.initial)/d.delta,fill=425-Math.min(41,amount*32);
 const knob=i===2&&!s.done,sh=knob&&s.spin;
 let main=T(126,27,'Buret · '+d.code,20,ink,710)+K(95,46,57,245,url('glass'),slate,5,2.5)+K(89,42,69,9,card,slate,3,2)
 +P('M100 '+(water-4)+' Q123.5 '+(water+4)+' 147 '+(water-4)+'V286H100Z',teal,1.8,url('water'))
 +L(104,55,104,282,'#fff',3,'opacity=".72"')
 +seq(101,j=>{const y=by(j*10);return L(98,y,j%10===0?127:j%5===0?119:111,y,slate,j%10===0?1.8:1.15)+(j%10===0?T(85,y,j/10,16.5,ink,640,'end'):'')})
 +T(60,41,'mL',15.5,slate,630)+P('M106 292L117 303V313H131V303L142 292',slate,2.3,url('glass'))
 +P('M116 327H132V350L126 364H122L116 350Z',slate,2.1,url('water'))
 +K(91,310,67,20,url('metal'),slate,6,2.3)
 +G(K(75,309,102,22,teal,slate,9,1.6)+C(124,320,14,'#e1efea',slate,2)+L(116,320,132,320,slate,3)+K(70,297,110,49,'transparent','none',6,0),'rotate('+(sh?18:0)+' 124 320)',knob?'class="tr-actuate" data-xdose="1"':'')
 +P('M70 376L78 383V420Q78 431 89 431H159Q170 431 170 420V383L177 376',slate,2.4,url('glass'))
 +(v>d.initial?K(82,fill,84,427-fill,url('water'),teal,4,1.1)+O(124,fill,42,4,'#c9edf4',teal,1.2):'')
 +O(124,376,53,4.5,'none',slate,1.75)+seq(4,j=>L(148,392+j*9,165,392+j*9,slate,1.35));
 if(sh)main+=G(P('M124 361 Q113 375 124 376 Q135 375 124 361Z',teal,1.2,'#6ebacb'),'','class="tr-drop"');
 const y1=by(lo),y2=by(lo+120);
 main+=K(89,y1,69,y2-y1,'#f8e4ae40',rust,3,2.2)
 +P('M159 '+y1+'L249 79M159 '+y2+'L249 349',rust,1.5,'none',dashed)
 +K(248,14,449,433,card,line,16,1.75)+T(472,42,'Thang phóng to · mL',21,ink,710)
 +clipRect('crop',288,76,388,278)
 +G(K(385,67,175,300,url('glass'),slate,2,2.6)
 +P('M391 '+(at-22)+'Q472.5 '+(at+22)+' 554 '+(at-22)+' V368H391Z',teal,3,url('water'))
 +L(404,72,404,367,'#faffff',5,'opacity=".7"'),' ',clip('crop'));
 if(i===2){
  const y=zy(d.finish);
  main+=K(370,y-5.5,232,11,'#6bc97972','#26783f',2,1.4)+P('M572 '+y+'h34',teal,2)+T(621,y,'Đích',17,teal,710,'start');
 }
 main+=seq(13,j=>{const n=lo+10*j,y=zy(n),major=n%100===0,labeled=n%20===0||major;
  return L(385,y,major?450:n%50===0?436:419,y,slate,major?3:1.8)+(labeled?T(367,y,f(n/100,1),18.5,ink,major?740:560,'end'):'')
 });
 if(i===1){
  const y=zy(s.value);
  main+=rulerH(380,571,y,f(s.value/100,2),598)+C(472.5,y,4.5,card,violet,2.2);
 }
 if(i>2&&i!==3||s.done&&i===3)main+=rulerH(380,571,at,f(v/100,2),598);
 let msg=i===0?'Đếm các khoảng nhỏ':i===1?'Gióng ngang qua đáy mặt khum':i===2?(v<lo?'Mặt nước còn ở trên khung':v>lo+120?'Mặt nước đã qua khung':'Quan sát dải đích màu lục'):i===3&&!s.done?'Ước lượng một chữ số sau vạch nhỏ':'Hai số chỉ cùng một thang';
 main+=L(271,373,674,373,line,1.7)+T(472,396,msg,18.3,teal,700);
 if(i>=4)main+=T(472,424,'Đầu '+f(d.initial/100,2)+' mL     •     Cuối '+f(d.finish/100,2)+' mL',18,ink,560);
 else if(i===2)main+=T(472,424,'Khóa ảo · nấc '+(s.fine?'nhỏ':'lớn')+'     •     Điểm đầu '+f(d.initial/100,2)+' mL',16.5,grey,560);
 else main+=T(472,424,'Thang tăng dần về phía khóa',16.5,grey,560);
 return main;
}
const grain=(x,y,z,deg)=>G(P('M-13 -5L-3 -13L12 -8L16 3L4 11L-12 8Z','#614988',1.5,url('ice'))+P('M-13 -5L2 -2L12 -8M2 -2L4 11M2 -2L-3 -13','#fbf4fc',1.4)+P('M-12 8L2 -2L4 11Z','none',0,'#8a6eb4a8'),'translate('+x+' '+y+') rotate('+deg+') scale('+z+')');
const grains=[[0,300,1.03,18],[-24,296,.91,-42],[24,295,.95,64],[-12,277,1.02,20],[15,274,.93,-16],[-31,258,.78,-4],[33,257,.70,27],[-5,252,1.10,-19],[18,238,.91,45],[-20,232,1.11,-56],[2,222,.87,37],[29,216,.84,-28],[-31,208,.84,-10],[4,199,.91,-42],[24,189,.72,62],[-19,186,.88,13]];
function capView(d,frame,x,name,accent){
 const compact=clamp(frame/Math.max(1,d.on-2),0,1),liquid=clamp((frame-d.on+1)/(d.end-d.on+1),0,1);
 const rem=frame<d.on?grains.length:Math.ceil(grains.length*(1-liquid));
 const solid=grains.slice(0,rem).map(([a,b,k,r],j)=>grain(x+a,b-(1-compact)*(300-b)*.22,k*(1-liquid*.43),r+compact*5)).join('');
 const y=315-93*liquid;
 const water=liquid===0?'':P('M'+(x-39)+' '+(y-7)+' Q'+x+' '+(y+7)+' '+(x+39)+' '+(y-7)+'V300 Q'+(x+37)+' 319 '+x+' 320Q'+(x-37)+' 319 '+(x-39)+' 300Z',teal,2,url('water'));
 const lens=K(x-94,65,188,275,accent?'#fffef9':'#faf5ed',accent?teal:line,14,accent?2.4:1.4)
 +seq(11,j=>L(x-79,85+j*23,x-66+(j%5===0?10:0),85+j*23,'#b2a390',1.35))
 +P('M'+(x-46)+' 78V298Q'+(x-46)+' 328 '+x+' 328Q'+(x+46)+' 328 '+(x+46)+' 298V78',slate,2.5,url('glass'))
 +water+solid+L(x-41,80,x-41,297,'#fff',3,'opacity=".88"');
 const droplet=frame>=d.on&&frame<d.end?G(O(x+29,305,10,8,'#78d4db',teal,2.2)+O(x+26,302,3,1.7,'#fff','none',0)):'';
 return T(x,26,name,18,accent?teal:grey,650)+T(x,49,f((d.base+frame*2)/10,1)+' °C',20,ink,740)+lens+droplet;
}
function capillary(d,i,s){
 const j=i===0?d.on-2:i<3?s.value:d.end,a=i===0?0:i>=3?d.on:Math.max(j-1,0),b=j;
 let h=capView(d,a,126,i===0?'Ban đầu':i>=3?'Bắt đầu':j===0?'Chưa có khung trước':'Liền trước',false)+capView(d,b,339,i>=3?'Kết thúc':'Đang đọc',true);
 if(i<3){
  h+=T(568,47,'Dấu hiệu nhận biết',20,ink,700)+K(465,73,230,252,card,line,12)
  +grain(505,111,1.34,-16)+T(537,104,'Còn hạt rắn',17.5,violet,710,'start')+T(537,128,'Có cạnh rõ',16,grey,510,'start')
  +L(487,152,675,152,line,1.4)
  +O(506,194,16,12,url('water'),teal,2)+O(501,189,4,2,'#fff','none',0)
  +T(537,180,'Giọt lỏng',17.5,teal,710,'start')+T(537,205,'Viền cong',16,grey,510,'start')
  +L(487,232,675,232,line,1.4)
  +T(580,262,'Ảnh mô phỏng',17.8,ink,680)+T(580,290,'Mỗi khung +0,2 °C',16.5,slate,540);
  const x=k=>64+k*19.7;
  h+=T(60,365,'Khung ảnh',16.5,grey,620,'start')+T(665,365,(j+1)+' / 31',17.5,teal,670,'end')
  +K(60,388,600,9,'#d6c4ad','none',4,0)+K(60,388,Math.max(6,x(j)-55),9,'#a1c9bf','none',4,0)
  +seq(31,k=>L(x(k),386,x(k),k%5?400:407,slate,k%5?1.3:2.1)+(k%5===0?T(x(k),426,f((d.base+k*2)/10,1),16.5,ink,580):''))
  +C(x(j),392,10,teal,card,2.4);
  if(i===2)h+=P('M'+x(d.on)+' 382l-7 -12h14z',violet,1,violet);
 }else{
  h+=T(574,47,'Cùng kênh đo',19,ink,700)+K(462,70,230,258,card,line,13)
   +T(577,103,'Chuẩn quy chiếu',18,teal,680)+T(577,139,f(d.standard/10,1)+' °C',24,ink,740)
   +L(481,174,673,174,line,1.5)+T(577,203,'Máy đọc chuẩn',18,teal,680)+T(577,241,f((d.standard+d.bias)/10,1)+' °C',24,ink,740)
   +T(577,293,i>3||s.done?'Lệch '+sign(d.bias/10)+' °C':'So hai số đo',18,umber,680);
  const a0=(d.base+2*d.on-d.bias)/10,b0=(d.base+2*d.end-d.bias)/10;
  h+=K(32,355,662,79,'#f6f1e9',line,11)
   +T(361,380,i>4||i===4&&s.done?'Khoảng sau hiệu chính':'Khoảng theo khung ghi',17,grey,570)
   +T(361,410,i>4||i===4&&s.done?f(a0,1)+' °C    —    '+f(b0,1)+' °C':f(a0+d.bias/10,1)+' °C    —    '+f(b0+d.bias/10,1)+' °C',22,teal,730);
 }
 return h;
}
function moleculeAsp(x,prod,i,s){
 const active=prod?i===1:i===0,show=prod?i===1&&s.done:i===1||s.done,center=[94,217],ring=Array.from({length:6},(_,j)=>{
  const phi=j*Math.PI/3;return [center[0]+57*Math.cos(phi),center[1]+57*Math.sin(phi)];
 });
 const shrink=([xx,yy])=>[center[0]+.815*(xx-center[0]),center[1]+.815*(yy-center[1])];
 let body=K(0,7,340,360,active?card:'#fcf6e9',active?teal:line,13,active?2.1:1.4)
 +T(170,32,prod?'Aspirin':'Acid salicylic',20,active?teal:ink,710)
 +P('M'+ring.map(pt=>pt.join(' ')).join('L')+'Z',ink,3.3)
 +[0,2,4].map(j=>L(...shrink(ring[j]),...shrink(ring[j+1]),ink,2.6)).join('')
 +L(122.5,167.6,151,119,ink,3.2)+T(159,110,'C',23,ink,650)
 +P('M148 104L128 79M155 99L136 75',ink,2.85)+T(124,65,'O',24,rust,680)
 +L(172,110,196,110,ink,3.2)+T(214,110,'O',24,rust,670)+T(233,110,'H',22,ink,620)
 +L(151,217,201,217,show?teal:ink,3.4)+T(216,217,'O',24,show?teal:rust,680);
 if(!prod)body+=L(216,238,216,257,show?teal:ink,3.3)+T(216,273,'H',23,ink,680);
 else body+=L(224,231,245,265,show?teal:ink,3.2)+T(251,277,'C',23,ink,640)+P('M240 286L219 315M247 290L226 320',ink,2.8)+T(216,331,'O',25,rust,680)+L(262,277,273,277,ink,3)+T(301,277,'CH₃',21,ink,630);
 if(active){
  const positions=prod?[[217,214,267,187],[215,330,157,335],[214,110,255,54]]:[[124,65,61,78],[214,110,255,54],[216,217,274,190]];
  body+=positions.map((a,k)=>pin(...a,k,'Điểm '+(k+1),s.done&&k===(prod?0:2))).join('');
 }
 if(i===1&&s.done)body+=G(P(prod?'M151 217H200M224 231L245 265':'M151 217H200',teal,5,'none','pathLength="1"')+C(216,217,20,'#8ed8d234',teal,1.6), '',cl('tr-sweep'));
 return G(body,'translate('+x+' 4)');
}
function plate(d,i,s){
 if(i<2)return moleculeAsp(13,false,i,s)+moleculeAsp(367,true,i,s)
 +K(13,387,694,56,card,line,10)+T(360,415,i===0?'Góc của vòng không ghi chữ là một nguyên tử carbon.':'Theo O màu lục từ vòng thơm sang phần chứa acetyl.',18,ink,620);
 const Y=n=>385-4.8*n,xf=Y(d.front),xo=Y(d.origin),current=i>4?d.spot:s.value;
 const marked=i>=4;
 let h=K(96,53,272,333,url('paper'),'#758157',3,1.9)+K(25,53,65,333,'#f4e9d4',line,4)
 +seq(66,j=>L(j%5===0?65:77,Y(j),89,Y(j),slate,j%5===0?2:1.2)+(j%5===0?T(55,Y(j),j,16.4,ink,610,'end'):''))
 +T(58,27,'mm',17,slate,660)
 +P('M101 '+xf+'q57 -2 105 0t103 0q28 -2 54 0',slate,2.3)
 +L(103,xo,361,xo,'#6d7563',1.8)
 +[138,224,309].map((x,k)=>{
 const items=[[d.s],[d.a],d.sample][k];
 return T(x,27,['S','A','M'][k],20,k===2?teal:ink,740)
  +L(x,xo-4,x,xo+4,ink,2.2)
  +L(x+4,xo,x-4,xo,ink,2.2)
  +items.map((p,j)=>G(O(x,Y(p),17,9.2,'#69539921','none',0)+O(x,Y(p),12.5,6.6,url('pig'),'#674d80',.8)+O(x-1,Y(p)-.6,6.8,4.2,'#291c49ad','none',0),'','opacity="'+(k===2?(j===0?.86:.66):.81)+'"')).join('');
 }).join('');
 if(marked)h+=O(309,Y(d.spot),25,17,'none',rust,2.4,dashed);
 if(i>2)h+=L(95,xo,366,xo,teal,1.4,dashed);
 if(i>3)h+=L(95,xf,366,xf,teal,1.4,dashed);
 h+=rulerH(88,367,Y(current))+K(404,52,291,335,card,line,14)
 +T(550,81,'Bản mỏng · '+d.code,21,ink,720)
 +[ ['S','Acid salicylic'],['A','Aspirin'],['M','Mẫu cần đọc'] ].map(([k,text],j)=>C(436,126+j*39,14,j===2?teal:'#ede6dd','none',0)+T(436,126+j*39,k,17,j===2?card:ink,720)+T(463,126+j*39,text,18,ink,580,'start')).join('')
 +L(422,238,677,238,line,1.4)
 +[ [2,'Xuất phát',d.origin],[3,'Mặt trước',d.front],[4,'Tâm vết',d.spot] ].map(([idx,name,v],j)=>{
  const live=idx===i&&!s.done;
  return T(428,265+j*39,name,17.5,live?violet:grey,live?710:570,'start')
  +T(669,265+j*39,live?current+' mm':i>=idx?v+' mm':'—',18.5,live?violet:i>=idx?teal:grey,680,'end');
 }).join('')
 +T(360,421,'Ba làn dùng chung một đường xuất phát và mặt trước dung môi.',17.6,slate,580);
 return h;
}
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
function turn([x,y,z],yaw,pitch){
 const a=yaw*Math.PI/180,b=pitch*Math.PI/180,w=x*Math.cos(a)+z*Math.sin(a),u=z*Math.cos(a)-x*Math.sin(a);
 return [w,y*Math.cos(b)-u*Math.sin(b),u*Math.cos(b)+y*Math.sin(b)];
}
function projection(model,yaw,pitch,short){
 const angle=({EE:0,EZ:-24,ZZ:-65})[model.stereo]*Math.PI/180;
 const ca=Math.cos(angle),sa=Math.sin(angle);
 const q=model.xyz.map(([x,y,z])=>turn([ca*x-sa*y,sa*x+ca*y,z],yaw,pitch)),X=q.map(a=>a[0]),Y=q.map(a=>a[1]);
 const mx=(Math.max(...X)+Math.min(...X))/2,my=(Math.max(...Y)+Math.min(...Y))/2,height=short?169:237;
 const scale=Math.min(47,570/(Math.max(...X)-Math.min(...X)),height/(Math.max(...Y)-Math.min(...Y)));
 return q.map(([x,y,z])=>[360+(x-mx)*scale,(short?133:179)+(y-my)*scale,z,scale]);
}
function renderBalls(model,i,s){
 const short=[1,2,3].includes(i),xyz=projection(model,s.yaw,s.pitch,short),k=xyz[0][3];
 const active=(i===1?[6,7]:i===2?[10,11]:[]);
 const radius=a=>k*({C:.282,O:.31,H:.18})[KhungDBA.atoms[a]];
 let items=[];
 for(const [a,b,n] of KhungDBA.edges){
  const [xa,ya,za]=xyz[a],[xb,yb,zb]=xyz[b],length=Math.hypot(xa-xb,ya-yb);
  const edge=active.includes(a)&&active.includes(b);
  const nx=length>1?(ya-yb)/length:0,ny=length>1?(xb-xa)/length:0;
  const w=Math.min(6,k*.146)*(n>1?.72:1)*(a>17||b>17?.68:1),shift=n>1?w*.82:0;
  const edgeColor=edge?teal:a===9||b===9?rust:slate;
  const makeSide=off=>{
   const reach=idx=>Math.sqrt(Math.max(0,radius(idx)**2-off**2))*.9;
   const la=reach(a),lb=reach(b);
   if(length<=la+lb)return '';
   const x=xa+nx*off+ny*la,y=ya+ny*off-nx*la,X=xb+nx*off-ny*lb,Y=yb+ny*off+nx*lb;
   return L(x,y,X,Y,edgeColor,w+1.35)+L(x-.45,y-.7,X-.45,Y-.7,edge?'#a1e8d7':'#dce4df',w*.39);
  };
  items.push({z:(za+zb)/2-.04,h:makeSide(shift)+(n===2?makeSide(-shift):'')});
 }
 xyz.forEach(([x,y,z],a)=>{
  const atom=KhungDBA.atoms[a],selected=active.includes(a),rr=radius(a);
  let h=C(x,y,rr,url(selected?'S':atom),atom==='H'?'#9b8a76':'#213b47',.82);
  if(selected)h+=C(x,y,rr+3,'none',teal,2.3);
  if(a===9)h+=T(x,y,'O',Math.min(15,rr*1.25),card,710);
  items.push({z:z+.06,h});
 });
 let h=items.sort((a,b)=>a.z-b.z).map(e=>e.h).join('');
 if(!s.mini)h+=T(21,21,'C₁₇H₁₄O',19,ink,700,'start')+T(698,21,'Góc nhìn  '+s.yaw+'°  /  '+s.pitch+'°',16.6,grey,580,'end');
 if(i===0){
  const points=[[3,86,63],[8,model.stereo==='EE'?287:360,49],[11,635,63]];
  h+=points.map(([atom,x,y],j)=>pin(xyz[atom][0],xyz[atom][1],x,y,j,'Carbon số '+(j+1),s.done&&j===1)).join('');
 }
 if(!short)h+=ico(104,372,'#3c4d5f','Carbon')+ico(267,372,'#c04d32','Oxygen')+C(440,372,7,'#f1e3d2','#8f7763',1.2)+T(455,372,'Hydrogen',17,ink,610,'start')+
 T(360,416,'Mỗi quả cầu là một nguyên tử. Kéo để xoay toàn phân tử.',18,slate,600);
 return h;
}
function localProjection(model,left,dx,y,labels){
 const ids=left?[5,6,7,8,23,24]:[8,10,11,12,25,26],basis=left?model.left:model.right;
 const coords=ids.map(id=>model.xyz[id]);
 const connect=(branch,center)=>Math.sign(dot(basis[1],sub(coords[branch],coords[center])))||1;
 const [a,b]=[connect(0,1),connect(3,2)],names=left?['Ph','C=O']:['O=C','Ph'];
 let body=L(-32,-4,32,-4,teal,3.5)+L(-32,4,32,4,teal,3.5)+T(-45,0,'C',22,teal,740)+T(45,0,'C',22,teal,740);
 for(let side of [0,1]){
  const sign=side===0?-1:1,where=side===0?a:b;
  for(let take of [true,false]){
   const q=take?where:-where,color=take?rust:slate;
   body+=L(sign*55,q*7,sign*90,q*35,color,take?3.3:2)+T(sign*108,q*42,take?names[side]:'H',19.5,color,take?710:590);
  }
 }
 body+=L(-139,0,-58,0,'#867666',1.45,dashed)+L(58,0,139,0,'#867666',1.45,dashed);
 if(labels)body+=T(0,59,'Cánh '+(left?'I':'II')+' · '+(a===b?'Z':'E'),16.5,teal,720);
 return G(body,'translate('+dx+' '+y+')');
}
function torsion(s){
 const value=s.value;
 let h=T(178,36,'Nhìn dọc liên kết đơn',21,ink,700)+T(527,36,'Độ lớn hình chiếu',21,ink,700);
 h+=C(180,215,140,card,line,1.8)+L(180,76,180,354,grey,1.4,dashed)+L(40,215,320,215,grey,1.4,dashed);
 const pair=(a,radius,w,soft)=>G(O(0,-radius,w,radius,'#8755b0','#563674',1.75,'opacity="'+soft+'"')+O(0,radius,w,radius,'#3aabae','#165e69',1.75,'opacity="'+soft+'"')+L(0,-130,0,130,soft===1?ink:slate,1.85,dashed),'translate(180 215) rotate('+a+')');
 h+=pair(0,60,32,.32)+pair(value,49,25,1)+C(180,215,12,url('C'),ink,1.2);
 const theta=value*Math.PI/180;
 h+=P('M180 174 A41 41 0 0 1 '+(180+41*Math.sin(theta))+' '+(215-41*Math.cos(theta)),rust,3)+T(180,385,'Góc xoắn  '+value+'°',21,teal,720);
 const X=a=>388+a*1.58,Y=a=>325-201*Math.abs(Math.cos(a*Math.PI/180));
 h+=K(358,68,336,330,card,line,13)
 +T(526,95,'|cos θ|',19,teal,710)+L(388,124,672,124,line,1.4,dashed)+L(388,225,672,225,line,1.4,dashed)
 +L(388,119,388,325,slate,2)+L(388,325,672,325,slate,2)
 +T(379,125,'1',15,slate,580,'end')+T(379,325,'0',15,slate,580,'end')
 +seq(5,j=>T(X(j*45),346,j*45+'°',15.5,slate,570))
 +P('M'+Array.from({length:181},(_,a)=>X(a)+' '+Y(a)).join('L'),teal,3.3)+L(X(value),Y(value),X(value),325,rust,2,dashed)+C(X(value),Y(value),6,rust,card,2)
 +T(525,375,'Giá trị  '+f(Math.abs(Math.cos(theta)),2),17.5,rust,700)
 +T(360,430,'Mô hình hình học của hai trục p, không dự đoán năng lượng thực.',17.3,slate,600);
 return h;
}
function structure(d,i,s){
 const model=KhungDBA.models[d.b];
 if(i===4)return torsion(s);
 let h=renderBalls(model,i,s);
 if(i===1||i===2){
  h+=K(15,250,690,194,card,line,12)+T(360,274,'Cánh '+(i===1?'I':'II')+' · Nhìn vuông góc với mặt phẳng nối đôi',19,teal,690)
  +localProjection(model,i===1,360,354,false)
  +T(360,426,'Ph là nhóm phenyl. Hai nhánh màu nâu bắt đầu bằng C.',16.7,grey,550);
 }
 if(i===3)h+=K(15,247,331,195,card,line,12)+K(374,247,331,195,card,line,12)+localProjection(model,true,181,343,true)+localProjection(model,false,540,343,true);
 return h;
}
function phases(d,i,s){
 const Y=t=>380-t*3.06,at=Y(d.lower),graded=i===1,tagged=i>2||i===2&&s.done,live=i===2&&!s.done;
 const near=d.b===1?['water','gold']:['gold','water'],top=near[0],bottom=near[1];
 const pct=n=>f(n*100,Number.isInteger(n*100)?0:1)+'%';
 let h=T(177,24,'Hồ sơ ảnh · '+d.code,20,ink,710)+T(42,53,'mL',16.5,slate,690);
 h+=K(77,49,201,343,url('glass'),slate,9,2.4)+K(68,43,219,12,card,slate,5,2)+K(65,390,225,10,url('metal'),slate,3,1.8)
 +K(85,74,185,at-74,url(top),'none',1,0)+K(85,at,185,380-at,url(bottom),'none',1,0)
 +L(85,74,270,74,slate,1.75)+L(85,380,270,380,slate,1.6)+L(85,at,270,at,slate,2)
 +L(255,61,255,382,card,4,'opacity=".57"')
 +seq(51,k=>L(82,Y(k*2),k%5?97:115,Y(k*2),slate,k%5?1.4:2.1)+(k%5?'':T(67,Y(k*2),k*2,16.8,ink,650,'end')));
 if(graded)h+=rulerH(77,282,Y(s.value));
 if(i===0||graded){
  h+=K(328,45,365,335,card,line,14)+T(510,80,'Phiếu khối lượng riêng',20,ink,710)
    +T(359,127,'Hồ sơ',16.6,grey,610,'start')+T(657,127,'Khối lượng riêng',16.6,grey,610,'end')
    +['X','Y'].map((name,k)=>C(380,163+52*k,17,k?violet:teal,'none',0)+T(380,163+k*52,name,19,card,690)+T(656,163+52*k,f(k?d.dy:d.dx,2)+' g/mL',19,ink,660,'end')).join('')
    +L(351,247,668,247,line,1.8)+T(510,270,'Tổng thể tích   100 mL',18,grey,580)
    +T(510,309,graded?'Đường gióng đang ở':'Chiều trọng lực',18,slate,580)
    +T(510,345,graded?s.value+' mL':'Từ trên xuống  ↓',21,graded?violet:teal,700);
 }else{
  const slot=(name,k)=>{
   const x=name==='X',v=x?d.vx:d.vy,density=x?d.dx:d.dy,fraction=x?d.wx:d.wy,m=x?d.mx:d.my,mE=x?d.ex:d.ey;
   const y=k===0?45:236,j=k===0?(74+at)/2:(380+at)/2,col=x?teal:violet;
   let line1=tagged?name+'  ·  '+v+' mL  ×  '+f(density,2)+' g/mL':(k===0?'Phần trên':'Phần dưới')+'  ·  '+v+' mL';
   let line2=tagged?'Ester chiếm '+pct(fraction)+' khối lượng':'Ghép hồ sơ X vào ô này';
   let line3='Cả pha  '+(i>4||i===4&&!x&&s.done||x&&(i>3||i===3&&s.done)?f(m,2)+' g':'?');
   let line4='Ester  '+(i>4||i===4&&s.done?f(mE,2)+' g':'?');
   const wire=P('M236 '+j+'H293L318 '+(y+40)+'H345',tagged?col:slate,2.4,'none',tagged&&i===2?'class="tr-match" pathLength="1"':dashed);
   const title=['Ô 1  ·  Phần trên','Ô 2  ·  Phần dưới'][k];
   let panel=wire+K(341,y,359,159,card,tagged?col:violet,12,1.8)
    +C(185,j,22,card,tagged?col:violet,2.1,cl('tr-pinhole'))+T(185,j,tagged?name:k+1,22,tagged?col:violet,740)
    +T(519,y+24,title,18,tagged?col:violet,700)
    +T(519,y+64,line1,18.3,ink,650)
    +T(519,y+99,line2,17.6,ink,560);
   if(tagged)panel+=L(360,y+118,682,y+118,line,1.2)+T(359,y+137,line3,16.8,slate,680,'start')+T(679,y+137,line4,16.8,slate,680,'end');
   else panel+=T(519,y+134,'Chạm số hoặc khung',16.3,violet,660);
   return live?made(panel,k,title):panel;
  };
  h+=slot(d.top,0)+slot(d.bottom,1);
 }
 h+=T(360,431,live?'Hồ sơ X    '+f(d.dx,2)+' g/mL       •       Hồ sơ Y    '+f(d.dy,2)+' g/mL':'Màu phân biệt hai vùng trên ảnh. Mỗi lớp đều có ester.',18,slate,600);
 return h;
}
function chrom(d,i,s){
 const zoom=i>=2,lo=zoom?d.peak.x-14:0,hi=zoom?d.peak.x+14:100;
 const X=t=>63+602*(t-lo)/(hi-lo),Y=v=>340-v*6.95,A=t=>X(t)+' '+Y(ySignal(d,t)),B=t=>X(t)+' '+Y(background(d,t));
 const series=(a,b)=>Array.from({length:b-a+1},(_,j)=>A(j+a)).join('L');
 const live=i===2||i===3,right=i===3?s.value:d.right;
 const peak=['I','II','III'][d.target],a=d.left,b=d.right;
 let h=T(27,27,zoom?'Pic '+peak+'   ·   Cửa sổ phóng to':'Tín hiệu detector   ·   Hồ sơ '+d.code,20,ink,710,'start')
   +L(473,27,507,27,teal,3.5)+T(517,27,'Tín hiệu',16.5,teal,650,'start')+L(591,27,625,27,rust,2.4,dashed)+T(634,27,'Nền',16.5,rust,690,'start');
 h+=K(63,60,602,280,card,line,0,1.3)
   +seq(5,j=>L(63,Y(j*10),665,Y(j*10),'#cfbeac',1.2,dashed)+T(49,Y(j*10),j*10,16,slate,550,'end'))
   +L(63,62,63,340,slate,1.9)+L(63,340,666,340,slate,1.9);
 if(i>=3){
  const xEnd=right;
  h+=P('M'+series(a,xEnd)+'L'+B(xEnd)+'L'+B(a)+'Z','none',0,url('hatch'));
 }
 h+=P('M'+series(lo,hi),teal,3.2)
   +P('M'+B(lo)+'L'+B(hi),rust,2.3,'none','stroke-dasharray="7 6"')
   +seq(hi-lo+1,j=>{
    const t=j+lo,major=zoom?j%4===0:j%10===0;
    return L(X(t),341,X(t),major?352:347,slate,major?2:1.2)+(major?T(X(t),368,zoom?f(t/10,1):t/10,16.2,ink,590):'');
   })+T(662,394,'Thời gian (phút)',16.2,grey,610,'end');
 if(!zoom){
  h+=d.peaks.map((p,j)=>{
   const x=X(p.x),y=Y(ySignal(d,p.x)),key=['I','II','III'][j],active=(s.done||i>0)&&j===d.target;
   let tag=L(x,y,x,340,violet,1.75,dashed)+C(x,y,5.2,violet,card,1.7)
    +K(x-43,y-42,86,30,active?teal:card,active?teal:violet,15,1.85,cl('tr-pinhole'))
    +T(x,y-27,'Pic '+key,16.7,active?card:violet,700)
    +K(X(p.x-p.w)-12,y-48,X(p.x+p.w)-X(p.x-p.w)+24,388-y,'transparent','none',6,0);
   return i===0?made(tag,j,'Pic '+key):tag;
  }).join('');
  h+=T(360,428,i===0?'Thời gian lưu chuẩn   '+f(d.peak.x/10,1)+' phút':'Đường gạch nâu biểu diễn nền của cùng lần ghi.',18.5,slate,640);
 }else{
  for(let v of [a,b]){
   const marked=i>3||i===3&&v===a;
   if(marked)h+=L(X(v),Y(background(d,v)),X(v),90,teal,2,dashed);
   h+=C(X(v),Y(background(d,v)),6.4,card,marked?teal:rust,2.6);
  }
  if(live)h+=L(X(s.value),66,X(s.value),340,violet,2.65,dashed)+C(X(s.value),Y(ySignal(d,s.value)),4.7,violet,card,1)
    +P('M'+X(s.value)+' 80l8 -15h-16z',violet,1,violet);
  let foot='';
  if(live)foot=(i===2?'Gióng chân trái   ':'Từ '+f(a/10,1)+' phút đến   ')+f(s.value/10,1)+' phút';
  else{
   const area=integrate(d,a,b);
   foot=i===4&&!s.done?'Diện tích tổng   '+f(area.gross,2)+'     •     Nền   '+f(area.base,2):'Diện tích thuần   '+f(area.net,2)+'     •     Cửa sổ   '+f(a/10,1)+' – '+f(b/10,1)+' phút';
  }
  h+=T(360,429,foot,18.5,live?violet:slate,650);
 }
 return h;
}
function description(d,i,s){
 const list=a=>a.map(v=>f(v/10,1)+' phút').join(', ');
 if(d.ch===1){
  const now=i<2?d.initial:i===2?s.value:d.finish,base=Math.floor(now/10)*10;
  const hint='Đáy nằm ở '+(now-base)+' phần mười khoảng từ '+f(base/100,1)+' tới '+f((base+10)/100,1)+' mL.';
  return 'Thang buret tăng từ trên xuống với mười khoảng bằng nhau giữa hai số nguyên. '+hint+
  (i===2?' Dải đích ở '+f(d.finish/100,2)+' mL. Mỗi lần mở ảo làm số chỉ tăng '+f(s.fine?.05:.5,2)+' mL.':'');
 }
 if(d.ch===2){
  const v=k=>f((d.base+k*2)/10,1)+' °C',material=k=>k<d.on?'chỉ thấy hạt rắn, không có đường cong của phần lỏng':k<d.end?'có vùng lỏng xanh và hạt rắn tím':'chỉ còn vùng lỏng';
  const j=i===0?d.on-2:i<3?s.value:d.end,a=i===0?0:i>=3?d.on:Math.max(j-1,0);
  return (i>=3?'Mốc đầu':'Khung bên trái')+' ở '+v(a)+', '+material(a)+'. '+(i>=3?'Mốc cuối':'Khung bên phải')+' ở '+v(j)+', '+material(j)+'.'+
   (i>=3?' Chuẩn ở '+f(d.standard/10,1)+' °C, máy hiển thị '+f((d.standard+d.bias)/10,1)+' °C.':'');
 }
 if(d.ch===3){
  if(i===0)return 'Acid salicylic có vòng thơm. O số 1 nối đôi với carbon của COOH, số 2 nối đơn với cùng carbon ấy rồi với H, số 3 nối trực tiếp vòng và H.';
  if(i===1)return 'Ở aspirin, O số 1 nối trực tiếp vòng với C của nhóm acetyl, số 2 nối đôi với C của nhóm này, số 3 thuộc nhóm COOH.';
  return 'Tọa độ tăng từ cạnh dưới. Ba dấu xuất phát ở '+d.origin+' mm, mặt trước ở '+d.front+' mm. Làn S có tâm vết ở '+d.s+' mm, A ở '+d.a+' mm và M ở '+d.sample.join(' và ')+' mm.'+(i>=4?' Khoanh vết M ở '+d.spot+' mm.':'');
 }
 if(d.ch===4){
  if(i===0)return 'Khung gồm hai vòng phenyl, hai C=C và một C=O. Số 1 chỉ C ở vòng, số 2 chỉ C nối với O và hai cánh, số 3 chỉ C của C=C gần vòng thứ hai.';
  if(i===1||i===2)return 'C=C nằm ngang. Nhánh phenyl và nhánh hướng carbonyl ở '+(d.conf[i-1]==='E'?'hai phía khác nhau':'cùng phía')+' so với đường đi qua hai carbon này. Mỗi đầu còn một H.';
  if(i===4)return 'Hai orbital p nhìn dọc trục liên kết đơn. Góc hiện tại '+s.value+'°. Độ lớn hình chiếu bằng '+f(Math.abs(Math.cos(s.value*Math.PI/180)),2)+'.';
  return 'Phân tử C₁₇H₁₄O có cánh I mang cấu hình '+d.conf[0]+', cánh II mang cấu hình '+d.conf[1]+'. Hướng nhìn '+s.yaw+'°, nghiêng '+s.pitch+'°. Các nguyên tử quay cùng nhau.';
 }
 if(d.ch===5)return 'Ống thẳng có vạch tăng từ dưới lên. Phần lỏng từ 0 tới 100 mL. Đường phân cách ở '+d.lower+' mL. X có khối lượng riêng '+f(d.dx,2)+' g/mL, Y có khối lượng riêng '+f(d.dy,2)+' g/mL. Ô 1 ở trên và ô 2 ở dưới.';
 const area=integrate(d,d.left,d.right);
 return 'Ba pic I, II và III lần lượt có đỉnh ở '+list(d.peaks.map(v=>v.x))+'. Nền là đường gạch dưới các pic.'+(i<2?'':' Hai chân pic đánh dấu bằng vòng nhỏ ở '+list([d.left,d.right])+'.')+(i<4?'':' Diện tích tổng '+f(area.gross,2)+', nền '+f(area.base,2)+' đơn vị.');
}
function draw(d,i,s,prefix='tram'){
 const txt=d.name+' · '+d.tasks[i].name,body=[buret,capillary,plate,structure,phases,chrom][d.ch-1](d,i,s);
 return frame(body,txt,prefix,460);
}
function frame(body,txt,prefix,height){
 return ('<svg viewBox="0 0 720 '+height+'" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif" role="img" aria-label="'+esc(txt)+'"><title>'+esc(txt)+'</title><defs>'+defs+'</defs>'+
  K(0,0,720,height,paper,'none',0,0)+K(0,0,720,height,url('mesh'),'none',0,0)+body+'</svg>').replaceAll('id="tr-','id="'+prefix+'-').replaceAll('#tr-','#'+prefix+'-');
}
function cursor(d,i,x,y){
 const q=d.tasks[i];
 if(q.kind!=='meter')return q.start||0;
 let v=0;
 switch(q.axis){
  case 'y':v=q.lo+(y-79)/2.25;break;
  case 'time':v=(x-64)/19.7;break;
  case 'tlc':v=(385-y)/4.8;break;
  case 'twist':v=x>=344?(x-388)/1.58:Math.atan2(Math.abs(x-180),215-y)*180/Math.PI;break;
  case 'phase':v=(380-y)/3.06;break;
  case 'peak':v=d.peak.x-14+(x-63)*28/602;break;
 }
 const step=q.increment||1;
 return clamp(Math.round(v/step)*step,q.lo,q.hi);
}
return {draw,cursor,description,projection,frame,tools:{K,O,L,P,T,G,C,seq,url,dashed,renderBalls,localProjection,ink,teal,slate,rust,card,violet,grey,line}};
})();

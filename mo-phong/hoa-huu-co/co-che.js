/* Các tâm theo dõi giữ tọa độ giữa các khung. Vị trí điểm và đường cong dùng chung cho hình và phép kiểm. */
const CoChe=(()=>{
'use strict';
const anchors=(ch,mode)=>ch===6?[
 mode==='attack'?[300,75,261,31]:[266,99,224,26],
 mode==='attack'?[336,51,344,101]:[430,136,462,181],
 [381,136,393,196],[298,118,276,172],[359,310,359,251]
 ]:[[ch===4?257:243,174,236,120],[376,190,326,241],[381,146,436,131],[376,102,317,75],
 ch===4?[132,102,83,74]:[466,190,487,247]];
const curve=(a,b,wide=false)=>{
 let [x,y]=a,[u,v]=b,dx=u-x,dy=v-y,d=Math.hypot(dx,dy)||1,sign=dx<0?-1:1;
 const dist=wide?70:Math.min(94,Math.max(44,d*.59));
 let mx=(x+u)/2+dy/d*dist*sign,my=(y+v)/2-dx/d*dist*sign;
 if(my<15||mx<12){mx=(x+u)/2-dy/d*dist*sign;my=(y+v)/2+dx/d*dist*sign;}
 const distance=Math.hypot(u-mx,v-my)||1;
 return `M${x} ${y}Q${mx} ${my} ${u+(mx-u)*12/distance} ${v+(my-v)*12/distance}`;
};
function closest(ch,mode,x,y,distance=40){
 let found=-1;
 anchors(ch,mode).forEach(([u,v,a,b],i)=>{
 const d=Math.min(Math.hypot(x-u,y-v),Math.hypot(x-a,y-b));
 if(d<distance){found=i;distance=d;}
 });
 return found;
}
function draw(v,s,g){
 const {ch,mode}=v;
 const {t,r,o,c,p,l,group,tr,seq,hit,mark,label,arrow,ink,teal,blue,red,amber,orange,muted,paper,slate,white,violet,sage,dashed,border}=g;
 const bond=(a,b,x,y,col=ink,w=3.6)=>l(a,b,x,y,col,w);
 const atom=(x,y,text,color=ink,n=25)=>t(x,y,text,n,color,660);
 const pair=(x,y)=>c(x,y-4,2.8,teal,teal,.3)+c(x,y+4,2.8,teal,teal,.3);
 const ring=(cx,cy,d,arom=true,col=ink)=>{
 const pts=Array.from({length:6},(_,i)=>[cx+d*Math.cos(i*Math.PI/3),cy+d*Math.sin(i*Math.PI/3)]);
 return p('M'+pts.map(a=>a.join(' ')).join('L')+'Z',col,3.8,'none')+(arom?seq(3,j=>{
 const a=pts[2*j],b=pts[2*j+1],back=d>50?.81:.75;return bond(cx+back*(a[0]-cx),cy+back*(a[1]-cy),cx+back*(b[0]-cx),cy+back*(b[1]-cy),col,2.7);
 }):'');
 };
 const dbl=(x,y,a,b,col=teal)=>{
 const dx=a-x,dy=b-y,d=Math.hypot(dx,dy),h=dy/d*5,k=-dx/d*5;
 return bond(x+h,y+k,a+h,b+k,col,3.6)+bond(x-h,y-k,a-h,b-k,col,3.6);
 };
 const sal=()=>ring(113,190,58)+bond(142,140,166,98)+t(151,82,'COOH',22,ink,650,'start')+bond(171,190,209,190);
 const eth=()=>atom(64,190,'H₃C',teal,23)+bond(91,190,116,190,teal)+atom(145,190,'CH₂',teal,23)+bond(174,190,209,190,teal);
 const acetone=()=>atom(55,190,'H₃C',teal,23)+bond(84,190,118,190,teal)+atom(132,190,'C',teal)
 +dbl(132,176,132,117,teal)+atom(132,102,'O',teal)+bond(147,190,194,190,teal)+atom(224,190,'CH₂',teal,23);
 const ethO=()=>atom(223,190,'O',teal,25)+(ch===5?atom(205,169,'18',teal,16):'');
 const carbonyl=(center,y,proton=false,color=amber)=>dbl(center,y-14,center,y-73,color)+atom(center,y-88,'O',color)
 +(proton?bond(center+16,y-88,center+40,y-88,color,2.6)+atom(center+55,y-88,'H',color,23)+atom(center+12,y-109,'+',color,20):'');
 const tag=(txt,y=344)=>t(340,y,txt,20,slate,630);
 const firstLeft=(activate,linked,proton)=>{
 if(ch===4)return acetone()+(activate?atom(216,157,'−',teal,20)+pair(257,174):'');
 return (ch===3?sal():eth())+ethO()+(proton?bond(223,205,223,242,teal)+atom(223,258,'H',teal,23):'')+(activate?pair(243,174):'')+(proton&&linked?atom(237,210,'+',teal,19):'');
 };
 const tail=(separate=false,added=false)=>{
 if(ch===4)return bond(390,190,490,190,amber)+ring(550,190,60,true,amber);
 const split=separate&&ch===3;
 return (separate?'':bond(391,190,453,190,amber))+atom(466,190,'O',amber)
 +(ch===3?bond(481,190,535,190,amber)+atom(550,190,'C',amber)+carbonyl(550,190,false)+bond(565,190,595,190,amber)+atom(624,190,'CH₃',amber,24):bond(481,190,506,190,amber)+atom(522,190,'H',amber,23))
 +(split||added?bond(466,203,466,247,amber)+atom(466,263,'H',amber,23):'')+(added&&!separate?atom(479,169,'+',amber,20):'')
 +(separate?atom(419,190,'+',muted,25):'');
 };
 const frames=(active,tetra,final)=>{
 const xe=ch===4?252:237;
 let a=firstLeft(active,tetra,ch!==4&&(active||tetra&&ch===3));
 a+=atom(376,190,'C',amber)+bond(376,204,376,251,amber)+atom(376,267,ch===4?'H':'CH₃',amber,23);
 if(tetra)a+=bond(376,176,376,116,amber)+atom(376,102,'O',amber)+bond(390,102,415,102,amber)+atom(431,102,'H',amber,22);
 else a+=carbonyl(376,190,active&&ch!==4);
 a+=tail(final,tetra&&ch===5||final&&ch===5);
 if(!active)a+=group(bond(xe,190,362,190,teal,5).replace('<path ','<path pathLength="1" '),'','class="trace-motion"');
 return a;
 };
 const aspirinSites=()=>sal()+ethO()+bond(223,205,223,243,teal)+atom(223,260,'H',teal,23)+arrow('M286 190H376',teal,3.1,true)
 +tr(340,19,sal()+ethO()+bond(238,190,299,190,teal,5)+atom(313,190,'C',amber)+carbonyl(313,190,false)+bond(313,204,313,248,amber)+atom(313,264,'CH₃',amber,23),.93)
 +t(148,343,'Salicylic acid',21,teal,680)+t(493,343,'Aspirin',21,slate,680)
 +hit(s,0,195,165,61,112)+hit(s,1,144,56,100,53)+hit(s,2,54,133,116,113);
 const esterSites=()=>atom(92,116,'CH₃',amber,24)+bond(121,116,170,116,amber)+atom(184,116,'C',amber)+carbonyl(184,116,false)
 +bond(198,116,237,116,amber)+atom(263,116,'OH',amber,24)+atom(335,115,'+',muted,28)
 +tr(350,-74,eth()+ethO()+bond(238,190,267,190,teal)+atom(284,190,'H',teal))
 +arrow('M340 142V183',teal,2.8,true)+atom(90,276,'CH₃',amber,24)+bond(120,276,172,276,amber)+atom(186,276,'C',amber)+carbonyl(186,276,false)
 +bond(200,276,258,276,teal,4.3)+atom(274,276,'O',teal)+bond(287,276,326,276,teal)+atom(357,276,'CH₂',teal,23)
 +bond(387,276,414,276,teal)+atom(442,276,'CH₃',teal,23)+atom(499,276,'+',muted,23)+atom(572,276,'H₂O',amber,23)
 +hit(s,0,245,247,57,58)+hit(s,1,158,165,57,50)+hit(s,2,524,247,98,58)
 +tag('Ethyl acetate và nước',352);
 const aldolSites=()=>tr(-2,0,atom(54,190,'H₃C',teal,23)+bond(82,190,120,190,teal)+atom(135,190,'C',teal)+carbonyl(135,190,false,teal)+bond(150,190,190,190,teal)+atom(222,190,'CH₃',teal,23))
 +atom(376,190,'C',amber)+carbonyl(376,190,false)+bond(376,204,376,252,amber)+atom(376,267,'H',amber,23)+tail()
 +t(142,318,'Acetone',21,teal,680)+t(488,318,'Benzaldehyde',21,amber,680)
 +hit(s,0,20,64,250,280)+hit(s,1,326,64,319,280);
 const aldolMono=()=>atom(74,181,'H₃C',teal)+bond(105,181,166,181,teal)+atom(180,181,'C',teal)+carbonyl(180,181,false,teal)+bond(192,189,266,229,teal)
 +dbl(266,229,349,184,amber)+bond(349,184,424,229,amber)+ring(484,229,60,true,amber)
 +t(271,268,'α',21,teal,680)+t(350,150,'β',21,amber,680)
 +hit(s,0,29,155,91,56)+hit(s,1,149,62,62,59)+hit(s,2,418,165,135,129)
 +tag('Dạng mono   ·   C₁₀H₁₀O');
 const bis=()=>atom(340,187,'C',teal)+carbonyl(340,187,false,teal)
 +seq(2,i=>{
 const x=n=>i?680-n:n;
 return bond(x(329),194,x(272),231)+dbl(x(272),231,x(199),187,teal)+bond(x(199),187,x(125),231)+ring(x(80),231,45)
 +p(`M${x(160)} 164 L${x(310)} 254`,teal,1.6,'none',dashed)
 +t(x(269),279,'α',21,teal,650)+t(x(196),150,'β',21,teal,650);
 })+t(340,329,'Dạng bis   ·   C₁₇H₁₄O',22,ink,680)+t(340,361,'Nét đứt kéo dài trục từng nối đôi',17,muted);
 const terpin=(stage,exo=false)=>{
 const attack=stage==='attack',pi=stage==='pi',product=stage==='product',oxygen=attack||stage==='sites';
 let a=p('M266 99 L330 136V210L266 247L202 210V136Z',ink,3.6);
 if(!product)a+=bond(266,99,215,61)+atom(188,51,'H₃C',ink,23);
 else a+=(exo?dbl(266,99,215,61,amber):bond(266,99,215,61))+atom(186,50,exo?'H₂C':'H₃C',ink,23);
 if(oxygen)a+=bond(266,99,323,60,amber)+atom(336,51,'O',amber)+t(349,51,attack?'H₂⁺':'H',23,amber,650,'start');
 if(pi)a+=atom(268,74,'+',amber,25);
 if(attack||pi)a+=bond(330,136,416,136,teal)+atom(430,136,'H',teal);
 if(product&&!exo)a+=bond(265,111,320,143,teal,4.6);
 a+=bond(266,247,266,310)+bond(266,310,211,310)+atom(180,310,'H₃C',ink,23)+bond(266,310,266,341)
 +atom(266,359,'CH₃',ink,23)+bond(266,310,343,310,teal)+atom(359,310,'O',teal)+atom(382,310,'H',teal,23);
 if(attack||pi)a+=t(195,92,'C₁',19,ink,650)+t(350,162,'C₂',19,ink,650);
 if(pi)a+=atom(569,131,'B',blue,25)+pair(552,130)+arrow('M551 125 Q495 76 445 126',blue,2.8)+t(553,181,'Base',19,blue,600)
 +t(542,269,'H₂O đã rời',18,amber,600);
 return a;
 };
 const traceLayer=()=>{
 const pts=anchors(ch,mode),sel=s.trace||[],correct=mode==='pi'?[2,3]:[0,1];
 const result=s.done||s.guide;
 const part=(a,b,color,ani=true)=>group(arrow(curve(pts[a],pts[b]),color,3.2).replace('<path ','<path pathLength="1" '),'',ani?'class="trace-motion"':'');
 let controls='';
 if(mode==='pi'&&ch!==6)controls+=part(0,1,blue,false);
 controls+=seq(5,i=>{
 const [x,y,bx,by]=pts[i],on=sel.includes(i),col=on?violet:slate;
 const dx=x-bx,dy=y-by,d=Math.hypot(dx,dy);
 const reach=ch===6?18:13,guide=l(bx+dx/d*17,by+dy/d*17,x-dx/d*reach,y-dy/d*reach,col,1.35,dashed);
 return `<g data-point="${i}" class="dotbutton">${guide}${c(x,y,17,on?'#7954911a':'transparent',col,on?3:1.6,dashed)}${c(bx,by,17,on?col:white,col,1.8)}${t(bx,by,i+1,18,on?white:col,700)}${c(x,y,19,'transparent','none',0)}<title>${g.esc(v.pts[i])}</title></g>`;
 });
 if(sel.length===2&&(!result||sel.join()!==correct.join()))controls+=part(sel[0],sel[1],violet);
 if(result)controls+=part(correct[0],correct[1],teal);
 if(ch===6)controls+=label(550,350,215,40,result?'Mẫu '+(correct[0]+1)+' → '+(correct[1]+1):'Chọn đầu và đích',teal,white,18);
 else controls+=tag(result?'Mũi tên chuẩn   '+(correct[0]+1)+' → '+(correct[1]+1):'Chọn điểm đầu rồi điểm đến của cặp electron');
 return controls;
 };
 let body='';
 if(mode==='sites'){
 if(ch===3)body=aspirinSites();
 if(ch===4)body=aldolSites();
 if(ch===5)body=esterSites();
 if(ch===6)body=terpin('sites')+t(428,199,'·',38,ink,670)+atom(523,199,'H₂O',blue,32)+t(518,248,'Nước kết tinh',19,blue,650);
 }else if(mode==='attack'||mode==='pi')body=(ch===6?terpin(mode):frames(true,false,false))+traceLayer();
 else if(mode==='tetra')body=frames(false,true,false)+tag(ch===3?'Trung gian tứ diện vừa hình thành':ch===4?'Sau khi alkoxide đã nhận proton':'Sau chuyển proton tới nhóm rời');
 else if(mode==='product'){
 if(ch===3)body=frames(false,false,true)+t(218,341,'Aspirin',21,teal,680)+t(525,341,'Acetic acid',21,amber,680);
 if(ch===4)body=bis();
 if(ch===5)body=frames(false,false,true)+t(232,338,'Ethyl acetate',21,teal,680)+t(517,338,'Nước',21,amber,680);
 if(ch===6)body=hit(s,0,24,18,306,352,tr(-36,8,terpin('product'),.8)+t(178,337,'C=C trong vòng',20,teal,650))
 +hit(s,1,350,18,306,352,tr(290,8,terpin('product',true),.8)+t(503,337,'C=C ngoài vòng',20,amber,650));
 }else if(mode==='mono')body=aldolMono();
 else if(mode==='side')body=sal()+ethO()+bond(223,205,223,243,teal)+atom(223,260,'H',teal,23)+arrow('M393 190H278',teal,3,true)
 +tr(340,19,sal()+ethO()+bond(238,190,299,190,red,4.8)+atom(313,190,'C',amber)+carbonyl(313,190,false)+bond(313,204,313,248,amber)+atom(313,264,'CH₃',amber,23),.93)
 +t(335,149,'Thủy phân',17,teal,650)+t(148,326,'Salicylic acid',21,teal,680)+t(493,326,'Aspirin',21,slate,680)
 +t(340,365,'Lược phần nước và acetic acid để theo dấu O phenol',17,muted);
 return body;
}
return {draw,anchors,curve,closest};
})();

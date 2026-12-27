/* Hình được dựng bằng hình học và dữ liệu, không phụ thuộc mạng hay ảnh chụp. */
const BanVe=(()=>{
'use strict';
const ink='#352f2b',muted='#665747',red='#963c27',amber='#a24c24',orange='#ce733b',teal='#12696a',blue='#235a88',gold='#95611e',slate='#375260',sage='#346747',violet='#784588',border='#d8c6b0',paper='#fff9ee',glass='url(#glass)',water='url(#water)',acid='url(#acid)',brass='url(#brass)',white='#fffdf7';
const f=Hoahoc.f;
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const attrs=(fill,line,w,ex)=>`fill="${fill}" stroke="${line}" stroke-width="${w}" ${ex}`;
const t=(x,y,s,n=19,c=ink,b=550,a='middle',ex='')=>`<text x="${x}" y="${y+n*.335}" font-size="${n}" fill="${c}" font-weight="${b}" text-anchor="${a}" ${ex}>${esc(s)}</text>`;
const r=(x,y,w,h,fill=white,line=border,radius=8,sw=1.6,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" ${attrs(fill,line,sw,ex)}/>`;
const o=(x,y,a,b,fill=white,line=slate,w=1.5,ex='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${attrs(fill,line,w,ex)}/>`;
const c=(x,y,a,fill=white,line=slate,w=1.5,ex='')=>o(x,y,a,a,fill,line,w,ex);
const p=(d,stroke=slate,w=2,fill='none',ex='')=>`<path d="${d}" ${attrs(fill,stroke,w,ex)}/>`;
const l=(x,y,a,b,col=slate,w=2,ex='')=>p(`M${x} ${y} L${a} ${b}`,col,w,'none',ex);
const group=(body,move='',ex='')=>`<g transform="${move}" ${ex}>${body}</g>`;
const tr=(x,y,body,scale=1)=>group(body,`translate(${x} ${y}) scale(${scale})`);
const dashed='stroke-dasharray="6 6"', faint='opacity=".48"';
const arrow=(d,color=teal,w=3,flow=false,dash=false)=>p(d,color,w,'none',`marker-end="url(#${color===amber?'pointA':color===blue?'pointB':color===violet?'pointV':'point'})" ${flow?'class="flow"':''} ${dash||flow?'stroke-dasharray="8 8"':''}`);
const mark=(x,y,s,col=teal,sz=17)=>c(x,y,sz+2,white,col,2)+t(x,y-1,s,sz,col,700);
const label=(x,y,w,h,s,col=teal,bg='#e5f4ed',n=18)=>r(x-w/2,y-h/2,w,h,bg,col,6,1.2)+t(x,y,s,n,col,650);
const base=(x=20,y=307,w=640)=>o(x+w/2,y+5,w*.485,8,'#856d5219','none')+r(x,y-6,w,8,'#dec5aa','#b69776',2,1.1)+l(x+4,y+6,x+w-4,y+6,'#b89575',1);
const lineGuide=(x,y,z,col=border)=>l(x,y,x,z,col,1.5,dashed);
const drop=(x,y,fill=teal,scale=1)=>tr(x,y,p('M0 -12 C-4 -4 -8 0 -8 5 A8 8 0 1 0 8 5 C8 0 4 -4 0 -12Z',fill,1.5,fill)+p('M-4 3Q-6 7 -2 9',white,1.8),scale);
const crystal=(x,y,s=1,yellow=false,a=0)=>group(p('M-11 0 L-5 -9 5 -8 11 0 3 10 -4 8Z',yellow?'#9a6618':'#4b6872',1.8,yellow?'#ffdc64':'#fffffe')+p('M-11 0L2 -2 5 -8 M2 -2L3 10 M2 -2L11 0',yellow?'#ca9635':'#85a8af',1.3),`translate(${x} ${y}) rotate(${a}) scale(${s})`);
const grains=(x,y,n,w=8,yellow=false,scale=1)=>seq(n,i=>crystal(x+((i%w)-(w-1)/2)*14*scale+(Math.floor(i/w)%2)*4*scale,y-Math.floor(i/w)*10*scale-(i%3)*2,scale*(.79+.05*(i%5)),yellow,(i*29)%80));
const dot=(x,y,s='X',color=teal,rad=14)=>c(x,y,rad,white,color,1.9)+t(x,y,s,rad+2,color,700);
const numBar=(x,y,w,val,fill)=>r(x,y,w,25,'#ebdfcf','#d1c2ae',4,1)+r(x,y,Math.max(0,w*Math.min(1,val)),25,fill,'none',4,0);
function hit(state,i,x,y,w,h,body='',type='pick'){
 if(state.noHit&&type==='pick')return body;
 const done=state.done&&type==='pick', wrong=state.wrong===i&&type==='pick', ok=done&&i===0;
 const edge=ok?sage:wrong?red:teal;
 const text=type==='pick'?state.labels?.[i]:'Điểm '+(i+1);
 return `<g data-${type}="${i}" class="hot${ok?' right':wrong?' wrong':''}">${body}${r(x,y,w,h,ok?'#27884913':wrong?'#b9332316':'transparent',edge,11,ok||wrong?3:1.8,'class="hitbox" '+(ok||wrong?'':'stroke-dasharray="5 5"'))}${text?'<title>'+esc(text)+'</title>':''}</g>`;
}
const gradients=`<defs>
 <linearGradient id="glass"><stop offset="0" stop-color="#99c0c5" stop-opacity=".53"/><stop offset=".16" stop-color="#efefef" stop-opacity=".44"/><stop offset=".29" stop-color="#ffffff" stop-opacity=".60"/><stop offset=".62" stop-color="#d5eaec" stop-opacity=".34"/><stop offset=".91" stop-color="#7eb3c4" stop-opacity=".49"/><stop offset="1" stop-color="#edf8f9" stop-opacity=".79"/></linearGradient>
 <linearGradient id="water" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#9dd9e2"/><stop offset="1" stop-color="#55a7b5"/></linearGradient>
 <linearGradient id="acid" x1=".1" y1="0" x2=".9" y2="1"><stop stop-color="#f9deb0"/><stop offset="1" stop-color="#dd9958"/></linearGradient>
 <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe4aa"/><stop offset="1" stop-color="#c7974a"/></linearGradient>
 <linearGradient id="metal"><stop stop-color="#c0bdad"/><stop offset=".2" stop-color="#fff8e9"/><stop offset=".62" stop-color="#e9dfcd"/><stop offset="1" stop-color="#b4af9d"/></linearGradient>
 <radialGradient id="bg"><stop stop-color="#fffef9"/><stop offset="1" stop-color="#fff6e9"/></radialGradient>
 <pattern id="mesh" width="17" height="17" patternUnits="userSpaceOnUse"><path d="M0 0H17 M0 0V17" stroke="#bcab98" stroke-width=".7" opacity=".17"/></pattern>
 ${[[teal,''],[amber,'A'],[blue,'B'],[violet,'V']].map(([color,key])=>`<marker id="point${key}" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto-start-reverse"><path d="M0 0L5 2.5L0 5L1 2.5Z" fill="${color}"/></marker>`).join('')}
 </defs>`;
const api={f,esc,seq,t,r,o,c,p,l,group,tr,arrow,mark,label,hit,drop,crystal,grains,dot,numBar,base,lineGuide,ink,muted,red,amber,orange,teal,blue,gold,slate,sage,violet,border,paper,glass,water,acid,brass,white,dashed,faint};
const views={};
const stage=(v,s)=>views[v.type]?views[v.type](v,s):v.type==='mechanism'?CoChe.draw(v,s,api):'';
function draw(step,state={},id='desk'){
 const s={...state,noHit:step.kind!=='pick'||!!step.v.passive,labels:step.choices?.map(x=>x.label)};
 const root=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 390" role="img" aria-label="${esc(step.title)}" font-family="Segoe UI, Arial, sans-serif" stroke-linecap="round" stroke-linejoin="round">
 <title>${esc(step.title)}</title><desc>${esc(step.v.cap)}</desc>${gradients}
 <rect width="680" height="390" fill="url(#bg)"/><rect width="680" height="390" fill="url(#mesh)"/>
 ${stage(step.v,s)}</svg>`;
 return root.replaceAll('url(#','url(#'+id+'-').replaceAll(' id="',' id="'+id+'-');
}
const abbr=i=>['I','II','III','IV'][i];
function bottle(ix,torn){
 const code=['E-12','M-38','T-27'][ix];
 return p('M-33 52 H33 V88 Q34 94 58 108 Q74 117 74 135 V285 Q74 300 60 300 H-60 Q-74 300 -74 285 V135 Q-74 117 -58 108 Q-34 94 -33 88Z',slate,2.8,glass)
 +p('M-70 148 Q0 160 70 148 V283 Q70 296 56 296 H-56 Q-70 296 -70 283Z',teal,1.6,water)+o(0,148,70,5,'#c1e7ec',teal,1.4)
 +p('M-56 138V272',white,6,'none','opacity=".66"')
 +r(-42,33,84,42,'url(#metal)',slate,6,2.3)+seq(10,i=>l(-34+i*7.5,38,-34+i*7.5,67,muted,1.2))
 +r(-37,74,74,11,'url(#metal)',slate,2)
 +r(-56,165,112,105,white,'#9f927f',3)+t(0,183,'MÃ MẪU',16,muted,650)
 +t(0,216,torn?'?–?':code,26,ink,700)+seq(22,j=>l(-42+j*4,241,-42+j*4,255,ink,j%3+1))
 +(torn?p('M-59 191 L-31 201 -15 194 -5 204 21 196 41 199 60 191 60 241 39 231 12 242 -14 234 -29 242 -59 235Z','#6d9da2',1.4,'#7abac9')+p('M-24 210 L-6 225 14 208 32 220',white,2):'');
}
views.bench=({missing},s)=>base()+seq(3,i=>{
 const value=missing===i?0:i===(missing+2)%3?1:2,x=119+i*221;
 return hit(s,value,x-95,14,190,355,tr(x,0,bottle(i,missing===i))+t(x,343,'Lọ '+abbr(i),24,ink,680));
});
views.ramp=()=>seq(4,i=>{
 const [key,head,line1,line2]=[['R','Nhận diện','Có nguồn nguy','nào ở đây?'],['A','Đánh giá','Ai có thể','bị ảnh hưởng?'],['M','Giảm thiểu','Kiểm soát nào','phù hợp?'],['P','Chuẩn bị','Khi có sự cố,','báo ai?']][i];
 const x=94+i*164;
 const colors=[amber,teal,blue,violet];
 return c(x,112,53,white,colors[i],3)+c(x,112,44,'#fcf2e4',border,1)+t(x,110,key,57,colors[i],750)+(i<3?arrow(`M${x+57} 112h46`,teal,2.7,true):'')
 +t(x,206,head,21,colors[i],670)+t(x,246,line1,18)+t(x,270,line2,18);
})+p('M586 303V323H94V303',teal,2,'none',dashed)+t(340,354,'Đánh giá lại mỗi khi thông tin thay đổi',19,teal,650);
views.sds=({sds,key},s)=>t(340,32,'PHIẾU AN TOÀN HÓA CHẤT',22,ink,700)+seq(16,i=>{
 const n=i+1,x=20+(i%4)*162,y=59+Math.floor(i/4)*79;
 return hit(s,n===key?0:n<key?n:n-1,x,y,154,69,r(x+2,y+2,150,65,white,'none')+t(x+77,y+18,''+n,19,teal,750)+t(x+77,y+46,sds[i],17,ink,600));
});
views.ld=()=>t(340,39,'Cùng loài và đường tiếp xúc?',24,ink,680)
 +seq(3,i=>{
 const y=109+i*85,ms=[140,410,90][i];
 return t(47,y,('PQR')[i],25,i===2?amber:teal,680)+t(86,y,i===2?'II · Da':'I · Uống',19,ink,550,'start')
 +numBar(195,y-12,347,ms/450,i===2?acid:water)+t(588,y,ms,24,ink,680)+(i===1?l(40,239,640,239,amber,2,dashed):'');
 })+t(340,353,'LD₅₀  ·  mg/kg trong bộ hồ sơ thử',20,muted,600);
const beaker=(level=90,fill=water,cracked=false)=>{
 const h=157-level;
 return p('M-81 0 L-68 12 V147 Q-68 160 -54 160 H54 Q68 160 68 147 V7 Q68 0 73 0Z',slate,2.7,glass)
 +p(`M-64 ${h} Q0 ${h+10} 64 ${h} V146 Q64 156 54 156 H-54 Q-64 156 -64 146 Z`,teal,1,fill)
 +o(0,h,64,4,'#fff6e2',slate,1.2,'opacity=".66"')
 +seq(6,i=>l(64,24+i*21,i%2?34:44,24+i*21,slate,2.2))
 +p('M-52 16V138',white,5,'none','opacity=".72"')
 +(cracked?p('M-9 0L3 26 -14 66 19 91 5 116 27 158 M-14 66 L-41 75 -52 116 M19 91 L37 68',red,3.5):'');
};
views.crack=()=>base(72,316,535)+tr(204,74,beaker(75,water,true),1.45)+c(198,171,58,'none',red,2.7,'class="pulse"')+p('M255 158L342 101H399',red,2)
 +t(414,100,'Vết nứt',24,red,700,'start')+t(415,150,'Thành cốc',21,ink,600,'start')+t(415,182,'không còn nguyên.',21,ink,550,'start')+t(340,353,'Ghi vị trí và báo cán bộ phụ trách',20,red,650);
views.glass=({deliver},s)=>{
 const flask=p('M-17 38H17V153 C17 193 68 197 68 243 C68 270 60 291 39 298 H-39 C-60 291 -68 270 -68 243 C-68 197 -17 193 -17 153Z',slate,2.8,glass)
 +p('M-13 112H13V156 C13 196 64 200 64 243 Q64 292 38 294 H-38 Q-64 292 -64 243 C-64 200 -13 196 -13 156Z',teal,1.3,water)+r(-22,31,44,12,'url(#metal)',slate,3)
 +l(-19,112,19,112,red,3)+p('M-31 209Q-61 237 -45 267',white,5)+t(0,236,'25 mL',20,ink,680)+t(0,266,'TC',23,ink,700);
 const pip=p('M-8 23H8V106Q28 116 28 135V205Q28 224 8 237V275L2 301H-2L-8 275V237Q-28 224 -28 205V135Q-28 116 -8 106Z',slate,2.8,glass)
 +p('M-5 83H5V107Q25 118 25 135V205Q25 223 5 235V272L0 292 -5 272V235Q-25 223 -25 205V135Q-25 118 -5 107Z',teal,1.3,water)
 +l(-13,83,13,83,red,3)+p('M-17 137V206',white,3.5)+t(0,170,'25 mL',17,ink,700,'middle','transform="rotate(-90 0 170)"')
 +label(58,85,50,32,'TD',teal,white,18);
 return base()+hit(s,deliver?1:0,25,9,188,361,tr(119,0,flask)+t(119,342,'Bình TC',22))
 +hit(s,deliver?0:1,246,9,188,361,tr(340,0,pip)+t(340,342,'Pipet TD',22))
 +hit(s,2,467,9,188,361,tr(561,140,beaker())+t(561,342,'Cốc',22));
};
views.cylinder=({v,reading},s)=>{
 const y=318-(v-10)*40,ye=y+(reading?0:(s.dial-6)*9);
 const glasswall=p('M102 30H277L260 45V334Q260 349 246 349H122Q108 349 108 334V39Z',slate,3,glass)
 +r(78,350,211,18,'url(#metal)',slate,5,2)
 +p(`M112 ${y-22} Q184 ${y+22} 256 ${y-22} V332 Q256 345 244 345 H124 Q112 345 112 332Z`,teal,2,water)
 +p(`M112 ${y-22} Q184 ${y+22} 256 ${y-22}`,teal,3.8)
 +l(185,y,464,ye,ye===y?teal:amber,2.7,dashed)+c(184,y,4,white,teal,2.5)
 +seq(34,i=>l(110,318-i*8,i%5?134:152,318-i*8,slate,i%5?1.4:2.3)+(i%5?'':t(85,318-i*8,10+i/5,19,ink,660,'end')))
 +t(77,25,'mL',17,muted,600);
 const eye=tr(515,ye,p('M-53 0 Q-18 -47 17 -26 Q39 -15 53 0 Q-2 59 -53 0Z',slate,2.7,white)
 +c(-15,0,21,'#7db5b5',slate,2.5)+c(-16,0,11,slate,slate)+c(-21,-5,4,white,'none')+p('M-52 -20Q-4 -64 46 -28',muted,4));
 return glasswall+eye+label(478,344,315,45,reading?'Đọc đáy mặt khum':ye===y?'Đã ngang tầm':ye<y?'Mắt đang cao':'Mắt đang thấp',ye===y?teal:amber,white,20)
 +t(463,36,'Vạch nhỏ 0,2 mL',20,muted,600);
};
function pan(tare,gross,state,sample,batch,n=4){
 const loaded=state!=='tare';
 const weight=loaded?gross:tare;
 return o(0,285,220,18,'#67503f1e','none')
 +r(-174,258,65,29,slate,ink,6)+r(109,258,65,29,slate,ink,6)
 +p('M-177 176H177L209 211V258Q209 270 197 270H-197Q-209 270 -209 258V211Z',slate,2.3,'url(#metal)')
 +r(-210,206,420,63,'#e3ded2',slate,8,2.3)
 +r(-126,214,230,46,'#d3edda',slate,5,2.2)
 +t(79,237,n===0?'– – –':n===1?'0,000 g':n===2?'…':f(weight,3)+' g',30,'#173f37',650,'end','font-family="Consolas,monospace"')+(n===2?p('M-114 242L-108 231L-102 242Z',amber,1.7,amber):c(-108,237,5,n===0?muted:teal,teal))
 +c(154,237,18,'#eee9de',slate,2)+t(154,237,'0',17,muted)
 +p('M-156 156Q-154 172 -141 178H141Q154 172 156 156Z',slate,2,'url(#metal)')
 +o(0,156,156,15,'#e9e6db',slate,2)+o(0,156,129,9,'#cdcbbe','#aaa698',1.3)
 +(n>=2?tr(0,15,loaded&&sample==='liquid'?beaker(77,water):beaker(1,glass),.86):'')
 +(loaded&&sample!=='liquid'?grains(-2,139,22,8,sample==='yellow',.83):'')
 +(n>=2?label(-1,79,70,38,'Bì '+batch,ink,white,18):'')
 +t(-159,237,'g',19,muted);
}
views.balance=({tare,gross,state,sample,batch})=>{
 const both=state==='compare';
 return tr(340,22,pan(tare,gross,state,sample,batch),1)
 +(both?t(340,348,`Bì ${batch}    ${f(tare,3)} g        ·        Cả bì    ${f(gross,3)} g`,24,teal,650):t(340,348,state==='tare'?'Ảnh 1   ·   Bì rỗng':'Ảnh 2   ·   Cả bì và mẫu',23,teal,650));
};
views.density=({v,m})=>t(340,40,'Cùng một mẫu, hai phép đo',23,ink,680)+tr(166,118,beaker(86),.8)
 +label(167,289,204,47,f(m,3)+' g',teal,white,24)+t(166,92,'Khối lượng m',20,teal,670)
 +tr(510,0,r(-28,103,56,141,glass,slate,4,2.3)+r(-24,139,48,103,water,teal,2,1)+seq(11,i=>l(-26,119+i*10,i%2?-10:-2,119+i*10,slate,1.8))+r(-55,242,110,11,'url(#metal)',slate,4))
 +label(510,289,204,47,f(v,1)+' mL',blue,white,24)+t(510,92,'Thể tích V',20,blue,670)
 +c(340,192,50,white,amber,2)+t(340,192,'m / V',24,amber,700)+arrow('M234 192H281',teal,2.6,true)+arrow('M471 192H399',blue,2.6,true)
 +t(340,351,'ρ = m / V     ·     g/mL',24,muted,650);
views.unc=({one})=>{
 const pane=(x,name)=>tr(x,0,t(0,47,name,21,teal,650)+r(-80,102,160,72,'#bde0da',teal,2,2)+l(-124,174,124,174,slate,2)+l(0,82,0,110,muted,1.4,dashed)+l(0,153,0,179,muted,1.4,dashed)+t(0,195,'0',17)+t(-80,195,'−r/2',17,ink,600)+t(80,195,'+r/2',17,ink,600)+t(0,134,'u = r/√12',19,teal,650));
 return pane(173,'Bì')+pane(507,'Cả bì')+arrow('M173 224Q173 252 275 269',teal,2.6,true)+arrow('M507 224Q507 252 405 269',teal,2.6,true)
 +r(111,279,458,67,white,amber,9,2.2)+t(340,312,one?'u²(m) = u²(cả bì) + u²(bì)':'u(m) = r/√6',24,amber,670)+t(340,369,'Chỉ xét hai sai lệch làm tròn độc lập',17,muted);
};
views.assay=({raw,w,max,name,done})=>{
 const width=528,good=Number.isFinite(w);
 return t(340,44,'Khối lượng mẫu',22,ink,670)
 +label(340,99,192,58,f(raw,3)+' g',ink,white,27)
 +arrow('M340 138V170',teal,3,true)+r(76,178,width,64,acid,gold,6,2)
 +(good?r(76,178,width*w,64,water,teal,6,2)+l(76+width*w,165,76+width*w,253,ink,2):'')
 +r(210,188,260,43,'#fffdf7ed','none',6)+t(340,210,good?'w = '+f(w*100,1)+' %':'Chưa biết hàm lượng',23,ink,700)
 +c(90,283,9,water,teal)+t(110,283,good?name:'Đích chưa rõ',19,teal,650,'start')
 +(good?c(411,283,9,acid,gold)+t(429,283,'Thành phần khác',18,gold,600,'start'):'')
 +t(340,344,done?'m đích = '+f(raw*w,4)+' g':max?'Trần theo giả thiết    '+f(max,3)+' g':'m chất tan = w × m dung dịch',22,ink,650);
};
function roundFlask(x,y,level='liquid',scale=1){
 return tr(x,y,p('M-15 -105H15V-51A54 54 0 1 1 -15 -51Z',slate,2.7,glass)
 +r(-19,-108,38,8,'url(#metal)',slate,3,1.4)
 +(level?p('M-50 7Q0 17 50 7A50.5 50.5 0 0 1 -50 7Z',teal,1.2,level==='gold'?acid:water)+o(0,7,50,4,'#eaf5ef',teal,1):'')
 +p('M-24 -38Q-48 -25 -44 -4',white,6),scale);
}
function jacket(x,y,len=156,angle=0){
 return group(r(-9,-8,18,len+16,glass,slate,4,2)+r(-26,8,52,len-16,glass,slate,12,2)
 +r(-21,18,42,len-36,'#a9dbe075',teal,8,1)+r(-7,5,14,len-10,white,slate,3,1.7)
 +p(`M-25 31l-17 -8v12l17 8M25 ${len-33}l17 6v12l-17 -7`,slate,2,glass)
 +l(-17,20,-17,len-24,white,3),`translate(${x} ${y}) rotate(${angle})`);
}
views.apparatus=({collect},s)=>{
 const one=roundFlask(172,264,'gold')+jacket(172,34,126)
 +arrow('M158 260 Q147 236 164 211 V56',amber,3,true)+arrow('M180 57V209Q181 241 193 259',teal,3)
 +group(drop(193,269,teal,.53),'','class="reflux"')+base(57,324,230)+t(172,350,'Hệ I',22,ink,660);
 const two=roundFlask(416,264,'gold',.94)+roundFlask(590,269,'liquid',.84)
 +p('M405 164V83H427V164M427 100L451 113 M427 121L450 133 M569 176 L589 186',slate,2.5,glass)
 +jacket(443,120,151,-65)
 +arrow('M402 265 Q388 231 416 206 V114L485 147',amber,3,true)+arrow('M492 151L590 196V256',teal,3)
 +group(drop(590,267,teal,.55),'','class="collect"')+base(363,324,282)+t(504,350,'Hệ II',22,ink,660);
 return hit(s,collect?1:0,25,14,294,358,one)+hit(s,collect?0:1,336,14,320,358,two)
 +t(502,47,'Hơi',18,amber,650)+arrow('M448 48H474',amber,2.2,false,true)
 +t(603,47,'Lỏng',18,teal,650)+arrow('M540 48H571',teal,2.2);
};
views.distill=({x,y})=>{
 const cell=(left,name,n,fill)=>t(left+125,57,name,22,ink,670)+r(left,123,250,79,acid,gold,6,2)+r(left,123,n*250,79,fill,teal,6,2)
 +t(left+n*125,162,'X',22,ink,700)+t(left+125+n*125,162,'Y',22,ink,700)+t(left+125,244,`X = ${f(n)}`,24,teal,650);
 return cell(36,'Pha lỏng',x,water)+cell(394,'Pha hơi',y,water)+arrow('M298 162 H384',teal,3,true)
 +t(340,312,'Cùng nhiệt độ cân bằng',22,muted,630)+t(340,354,'Phần mol X + phần mol Y = 1',19,muted);
};
views.steam=({xo,mw})=>t(340,40,'Đóng góp vào áp suất hơi chung',23,ink,670)
 +r(50,80,580,62,water,teal,7,2)+r(50,80,5.8*xo,62,acid,amber,7,2)
 +t(50+2.9*xo,111,'X',21,ink,700)+t(345,111,'Nước',21,ink,700)
 +arrow('M81 156 Q81 183 170 200',amber,2.4,true)+arrow('M446 154 Q446 184 500 200',teal,2.4,true)
 +label(184,235,276,54,xo+' phần × '+mw,amber,white,22)+label(494,235,276,54,(100-xo)+' phần × 18',teal,white,22)
 +t(340,318,'m(X) / m(H₂O) = n(X)M(X) / [n(H₂O)M(H₂O)]',21,ink,650)+t(340,352,'Khối lượng mol M tính theo g/mol',18,muted);
views.phase=({up},s)=>{
 const labels=[['Lớp trên',114,up?0:1],['Mặt phân cách',181,2],['Lớp dưới',248,up?1:0]];
 return p('M202 45H258V68 C322 79 350 145 305 211 L244 294 V317 H216 V294L155 211C110 145 138 79 202 68Z',slate,3,glass)
 +p('M146 132 Q230 141 314 132 Q321 153 314 181 H146 Q139 151 146 132Z',amber,1.5,acid)
 +p('M146 181 Q230 185 314 181 Q307 202 300 209L240 292H220L160 209 Q153 200 146 181Z',teal,1.4,water)
 +o(230,181,84,4,'#f8f3db',slate,2)+o(230,132,84,5,'#ffe9cf',amber,1.5)
 +p('M176 105Q141 138 167 188',white,6)+r(185,37,90,13,glass,slate,4,2)
 +p('M204 24H256L250 61H210Z',slate,2,'url(#metal)')+r(185,305,90,24,'url(#metal)',slate,5,2)+c(230,316,11,glass,slate,2)+p('M220 329L225 366H235L240 329Z',slate,2,glass)
 +seq(3,i=>{const [text,y,id]=labels[i],Y=[151,181,222][i];
 return p(`M${[304,311,283][i]} ${Y}L387 ${y}H421`,slate,1.6)+c([304,311,283][i],Y,4,slate)+hit(s,id,425,y-25,217,50,t(533,y,text,21,ink,650));})
 +hit(s,up?0:1,157,136,141,33)+hit(s,up?1:0,193,193,74,54)+hit(s,2,155,172,143,17)
 +t(528,324,s.done?'Đã xác nhận lớp':'Hệ đã phân lớp',19,teal,650);
};
views.partition=({org,water:aq,D,all},s)=>{
 const n=s.dial;
 const pane=(x,q,h,fill,col,name,vol)=>group(t(x,64,name,22,col,670)+t(x,98,vol+' mL',19,muted,600)
 +r(x-132,120,264,145,glass,slate,6,2)+r(x-128,267-h,256,h-6,fill,col,4,1)
 +seq(q,i=>dot(x-104+(i%6)*41,237-35*Math.floor(i/6),'X',col,13))
 +t(x,298,`${q} mmol  ·  ${f(q*1000/vol,0)} mmol/L`,19,col,680));
 return pane(162,n,82,acid,amber,'Hữu cơ',org)+pane(518,all-n,144,water,teal,'Nước',aq)
 +arrow('M307 171H373',teal,2.7,true)+arrow('M373 211H307',amber,2.7,true)
 +label(340,351,500,48,'D hiện tại   '+(all===n?'chưa xác định':f(n*aq/(org*(all-n))))+'     ·     D mục tiêu   '+D,teal,white,21);
};
views.twice=({D,all})=>{
 const pane=(x,idx,title,sub)=>t(x,68,title,22,ink,670)+r(x-83,100,166,159,glass,slate,8,2.2)
 +r(x-78,148,156,106,water,teal,4,1.1)+(idx?r(x-78,115,156,31,acid,amber,4,1.1)+t(x,131,'50 mL',17,ink,600):'')
 +t(x,195,sub,23,ink,700)+t(x,229,'200 mL nước',16,ink,600);
 return pane(126,0,'Ban đầu',all+' mmol')+pane(340,1,'Lần 1','12q')+pane(554,2,'Lần 2','12q²')
 +arrow('M213 195H252',teal,2.5,true)+arrow('M427 195H466',teal,2.5,true)
 +t(340,312,`q = 200 / (200 + ${D} × 50)`,24,teal,680)+t(340,348,'Mỗi lần giữ lại cùng tỷ lệ q trong nước',19,muted);
};
views.wash=(_,s)=>seq(3,i=>{
 const x=124+i*216;
 const pane=r(x-76,85,152,193,glass,slate,6,2)+r(x-70,96,140,i===2?173:85,acid,gold,3,1)
 +(i!==2?r(x-70,183,140,86,water,teal,3,1):'')
 +dot(x-39,125,'X',amber)+dot(x+32,142,'X',amber)
 +(i===0?dot(x-20,232,'X',amber)+arrow(`M${x+19} 232v-56`,amber,3,true):i===1?dot(x-28,158,'T',violet)+arrow(`M${x-28} 180v36`,violet,3,true)+dot(x+26,233,'T',violet):dot(x-21,230,'W',teal)+arrow(`M${x+3} 228h85`,teal,3,true)+dot(x,175,'W',teal));
 return hit(s,[1,2,0][i],x-98,28,196,327,pane+t(x,57,abbr(i),23,ink,700)+t(x,316,['Theo X','Theo T','Theo W'][i],20,ink,650));
});
views.ion=({frac,K})=>t(340,43,'Trong pha nước',23,teal,670)+r(60,79,560,176,'#ccedee',teal,11,2)
 +seq(8,i=>{const n=i<frac*8, x=131+(i%4)*140,y=125+Math.floor(i/4)*84;
 return o(x,y,43,30,white,n?amber:blue,2.2)+t(x,y,n?'HA':'A⁻',23,n?amber:blue,700);})
 +label(340,303,458,49,`K của dạng trung hòa = ${K}`,amber,white,22)
 +t(340,356,'Cả HA và A⁻ đều có mặt ở mẫu số của D',18,muted);
views.solubility=({mat,pure,good},s)=>{
 const dx=212/(pure+1);
 return t(115,27,'Khối lượng X',18,ink,650)+r(254,16,25,22,acid,gold,3)+t(292,27,'Ấm',17,ink,550,'start')+r(370,16,25,22,water,teal,3)+t(405,27,'Nguội',17,ink,550,'start')
 +l(505,27,535,27,red,2,dashed)+t(549,27,'X đầu',17,ink,550,'start')
 +seq(3,i=>{const [name,a,b]=mat[i], x=126+i*214;
 const bar=(j,val,fill,col)=>r(x+j,302-dx*val,55,dx*val,fill,col,4,1.6)+t(x+j+28,285-dx*val,f(val,1),19,ink,650);
 return hit(s,i===good?0:(i+3-good)%3,x-92,49,184,318,bar(-66,a,acid,gold)+bar(11,b,water,teal)+l(x-81,302-pure*dx,x+81,302-pure*dx,red,2.2,dashed)+l(x-78,304,x+78,304,slate,2)+t(x,338,name,24,ink,680));});
};
views.filter=({solid,sample},s)=>{
 const y=sample==='yellow';
 return r(81,352,269,14,'url(#metal)',slate,4,2)+r(105,21,14,334,'url(#metal)',slate,4,2)
 +r(85,120,156,13,'url(#metal)',slate,3,1.5)+r(97,111,29,30,slate,ink,5)+c(111,126,7,white,slate,2)
 +tr(278,190,beaker(77))
 +p('M159 41H397L294 158V231H279L269 220V158Z',slate,2.8,glass)
 +p('M176 48H380L278 152Z',muted,1.9,white)
 +p('M188 58H368L278 145Z',teal,1.2,'#a9dce0')
 +p('M224 94 H332 L278 145Z',muted,1.2,solid?(y?'#ffd04a':'#eee8dd'):'#8e8a85')
 +(solid?grains(278,119,15,5,y,.88):seq(11,i=>c(251+(i%5)*14,99+Math.floor(i/5)*10,5,muted,slate,1)))
 +seq(4,i=>c(240+i*24,72+i%2*9,5,teal,teal))
 +seq(solid?3:13,i=>c(234+i%6*17,292+Math.floor(i/6)*21,4.6,teal,teal))
 +group(drop(287,248,teal,.75),'','class="drip"')
 +p('M342 102H411L426 87',slate,1.7)+p('M344 299H411L426 284',slate,1.7)
 +hit(s,solid?0:1,428,42,220,91,t(538,71,'Trên màng',21,ink,650)+t(538,105,solid?'Tinh thể':'Cặn không tan',18,muted))
 +hit(s,solid?1:0,428,237,220,91,t(538,268,'Trong bình',21,ink,650)+t(538,302,solid?'Dịch mẹ':'Dịch lọc',18,muted))
 +hit(s,solid?0:1,216,87,120,56)+hit(s,solid?1:0,218,271,120,69);
};
views.crystals=({pure,sink,miss})=>{
 const pane=(x,i)=>tr(x,115,beaker(99)+seq(i?3:13,j=>c(-43+(j%5)*22,82+Math.floor(j/5)*25,5,teal,teal))
 +(i?grains(0,142,17,6,false,1.13):'')+(i&&miss?crystal(49,40,1.3):''));
 return t(175,54,'Dịch trong',22,teal,650)+t(510,54,'Sau kết tinh',22,teal,650)
 +pane(175,0)+pane(510,1)+arrow('M267 182H416',teal,3,true)
 +t(340,147,'Đổi trạng thái',17,muted)+base(47,282,586)
 +t(175,324,miss?'Chất tan':f(pure,1)+' g X',21,ink,650)
 +t(510,324,miss?'Kiểm tra phần bám':f(sink,1)+' g X còn tan',21,ink,650)
 +t(340,367,'Chấm tròn là chất tan, hạt có góc là tinh thể',18,muted);
};
views.capillary=({lo,hi,start,end,sample},s)=>{
 const T=lo+s.dial,remain=T<start?12:T>=end?0:Math.round(1+(end-1-T)*10/(end-start-1)),yellow=sample==='yellow';
 const visible=seq(remain,i=>crystal(411+(i%4)*32+(Math.floor(i/4)%2)*3,267-29*Math.floor(i/4),1.37,yellow,i*23));
 const cap=p('M374 94V270Q374 304 408 304H512Q546 304 546 270V94',slate,4,glass)
 +l(388,103,388,254,white,6)+l(532,103,532,254,white,6)
 +(T>=end?p('M381 213Q461 236 539 213V271Q539 296 511 296H409Q381 296 381 271Z',teal,2,water):T>=start?o(459,278-(T-start)*5,48+(T-start)*6,16+(T-start)*11,water,teal,1.9):'')
 +visible+(T>=start&&T<end?o(493,247,11,8,water,teal,2)+arrow('M492 171L493 232',teal,2.1)+t(460,148,'Giọt lỏng',18,teal,670):'');
 return t(153,41,'Bản ghi nhiệt độ',22,ink,680)+r(49,70,210,68,'#dceae0',slate,8,2.4)
 +t(154,103,T+' °C',31,ink,700,'middle','font-family="Consolas,monospace"')
 +p('M145 164V295Q151 308 162 295V164',slate,2.2,glass)+r(148,264,11,32,T>=end?water:yellow?acid:white,slate,2,1)
 +seq(Math.min(4,remain),i=>c(154,292-6*i,2.4,yellow?gold:slate,slate,.7))
 +c(154,280,25,'none',teal,2.5)+p('M168 260 L330 129 M173 297 L331 280',teal,1.6,'none',dashed)
 +c(460,199,145,white,slate,3)+cap
 +t(154,342,'Mao quản',19,muted,600)+t(460,367,'Vùng quan sát phóng đại',18,muted);
};
views.ledger=({pure,sink,raw})=>{
 let other=pure-sink-raw;
 return t(340,41,'Theo dấu một chất duy nhất',23,ink,650)+r(57,81,566,55,'#e9dac5',muted,6,2)
 +t(340,109,f(pure,3)+' g X ban đầu',21,ink,670)+seq(3,i=>{
 const x=132+i*207,a=[raw,sink,other][i],col=[teal,blue,amber][i];
 return arrow(`M${x} 151V204`,col===blue?blue:col,2.8,true)+r(x-96,215,192,106,white,col,8,1.7)
 +t(x,246,['Đã thu','Trong dịch mẹ','Chưa rõ'][i],19,col,650)
 +t(x,289,i===2?'?':f(a,3)+' g',24,ink,670);
 })+t(340,358,'Đầu vào = tổng các phần cùng cơ sở',18,muted);
};
views.range=({a,z,other,last})=>{
 const X=n=>120+(n-118)*85;
 return t(340,39,'Hai khoảng nóng chảy',23,ink,670)+seq(7,i=>{
 const x=X(118+i);return lineGuide(x,92,292)+t(x,315,118+i,18,ink);
 })+seq(2,i=>{const y=142+99*i,d=X(i?other:a),e=X(i?last:z),col=i?amber:teal;
 return t(59,y,abbr(i),23,col,700)+l(d,y,e,y,col,8)+c(d,y,10,white,col,3)+c(e,y,10,col,col,3);
 })+t(340,357,'Nhiệt độ  ·  °C',20,muted,650);
};
views.stoich=({a,ac,coef,name1,name2,prod,mono=0})=>{
 const line=(name,x,xx,num,col,row,mult,used)=>t(x,row,name,20,ink,650,'start')+t(x,row+31,used?`(${num} − ${used}) mmol ÷ ${mult}`:`${num} mmol ÷ ${mult}`,19,col,650,'start')
 +seq(num,i=>c(xx+(i%9)*25,row+Math.floor(i/9)*26,9,i<used?white:col,i<used?amber:col,2)+(i<used?l(xx+(i%9)*25-6,row+Math.floor(i/9)*26+6,xx+(i%9)*25+6,row+Math.floor(i/9)*26-6,amber,2.2):''));
 return t(340,39,mono?'Kiểm kê các khung còn lại':'Ghép theo hệ số',22,ink,680)
 +line(name1,39,246,a,teal,107,1,mono)+line(name2,39,246,ac,amber,230,coef,mono)
 +p('M474 120H496V257H474',slate,2.4)+arrow('M496 188H536',teal,2.9,true)
 +label(594,189,107,62,prod,teal,white,19)
 +t(340,334,mono?'Nét gạch đánh dấu '+mono+' mmol khung đã nằm trong mono.':'Một chấm đại diện cho 1 mmol khung.',18,muted,600);
};
views.tubes=({weak},s)=>{
 const names=['Mẫu trắng','Chuẩn dương','Mẫu đang xét'],detail=['Nền nhạt','Tím rõ',weak?'Tím nhẹ':'Ngang nền'];
 return base(49,281,582)+seq(3,i=>{
 const x=124+i*216,fill=['#efe1b2','#844694',weak?'#ceb0d4':'#efe1b2'][i];
 const tube=p('M-36 65V233 A36 36 0 0 0 36 233 V65Z',slate,2.5,glass)
 +p('M-32 143V233A32 32 0 0 0 32 233 V143Z',slate,1.2,fill)
 +o(0,143,32,4,fill,slate,1.2)+l(-22,83,-22,229,white,6,'opacity=".68"')
 +r(-44,57,88,10,'url(#metal)',slate,4,2);
 return hit(s,[1,0,2][i],x-97,17,194,352,tr(x,0,tube)+t(x,36,abbr(i),19,ink,650)+t(x,311,names[i],20,ink,660)+t(x,342,detail[i],18,i===1||weak&&i===2?violet:muted,600));
 });
};
views.ice=({n,fixed},s)=>{
 const x=fixed===undefined?s.dial:fixed,ratio=x===n?'không xác định':f((x/(n-x))**2);
 return t(340,41,`x = ${x} mmol      ·      Q = ${ratio}`,23,ink,680)
 +seq(4,i=>{const left=65+149*i,v=i<2?n-x:x,col=i<2?amber:teal;
 return r(left,90,100,183,white,border,5,1.6)+r(left+2,271-v*179/n,96,v*179/n,i<2?acid:water,col,3,v===0?0:1.4)
 +t(left+50,304,['Acid','Alcohol','Ester','Nước'][i],20,ink,670)+t(left+50,342,v+' mmol',20,col,670);})
 +t(339,177,'⇌',29,slate,700);
};
views.fractions=({rich,mix},s)=>base(47,282,586)+seq(3,i=>{
 const x=124+i*216;
 return hit(s,i===rich?0:(i+3-rich)%3,x-98,24,196,342,
 t(x,54,'Phân đoạn '+(i+1),19,ink,670)+tr(x,215,roundFlask(0,0,'liquid',1.06))
 +numBar(x-74,299,148,mix[i]/100,water)+t(x,345,mix[i]+' % ester',18,teal,650));
});
views.split=({n,x,amount})=>t(340,37,'Từ chuyển hóa đến phân lập',23,ink,680)
 +seq(3,i=>{const top=89+i*88,qty=[n,x,amount][i],barW=325*qty/n;
 return t(30,top+14,['Lượng đầu','Đã tạo','Đã thu'][i],20,ink,600,'start')+r(181,top,325,36,'#f0e2d0',border,4,1.6)
 +r(181,top,barW,36,[acid,water,'#61a5a5'][i],i===0?amber:teal,4,1.7)
 +t(528,top+18,(i===2?f(amount,3):qty)+' mmol',17,ink,650,'start');})
 +t(340,348,'Hiệu suất tổng = chuyển hóa × thu hồi',20,teal,650);
views.kinetics=({x})=>{
 const line=k=>p(seq(91,i=>(i?'L':'M')+(97+i*5.9)+' '+fDot(294-(1-Math.exp(-k*i/90))*192)),k===4?amber:teal,3.8,'none',k===4?dashed:'class="trace-motion"');
 function fDot(num){return num.toFixed(3)}
 return p('M97 65V294H640',slate,2.3)+l(97,102,640,102,muted,1.7,dashed)
 +t(82,102,x,20,ink,650,'end')+t(83,294,'0',18,ink,600,'end')
 +t(105,36,'Ester (mmol)',20,muted,650,'start')+t(636,75,'Giới hạn cân bằng',18,muted,600,'end')
 +line(10)+line(4)+t(515,261,'Thời gian giả định',18,muted,600)
 +l(73,344,132,344,teal,4)+t(149,344,'Nhanh hơn',18,teal,680,'start')
 +l(383,344,442,344,amber,4,dashed)+t(458,344,'Chậm hơn',18,amber,680,'start');
};
views.hydrate=({m0})=>t(340,36,'Một đơn vị terpin monohydrat',23,ink,680)
 +r(57,75,566,87,white,slate,10,2)
 +label(204,118,232,51,'C₁₀H₂₀O₂',teal,'#dcefe9',25)+t(357,117,'·',36,ink,700)
 +label(495,118,192,51,'H₂O',blue,'#e3edf8',25)
 +arrow('M200 170V222',teal,2.8,true)
 +arrow('M238 170L334 218',amber,2.8,true)+arrow('M495 170V222',blue,2.8,true)
 +label(149,260,176,51,'C₁₀H₁₈O',teal,white,24)
 +label(350,260,127,51,'H₂O',amber,white,22)
 +label(523,260,129,51,'H₂O',blue,white,22)
 +t(149,313,'Terpineol',19,teal,660)+t(350,313,'Sinh mới',19,amber,660)+t(523,313,'Có sẵn',19,blue,660)
 +t(340,358,'Theo khối lượng mol    190 = 154 + 18 + 18',19,muted,650);
views.gc=({tt,areas,times,show},s)=>{
 const X=t=>95+t*68,peak=(x,center,sig)=>Math.exp(-.5*((center-x)/sig)**2),height=76/Math.max(...areas);
 const curve=(y,ref)=>p(seq(481,i=>{
  const time=i/60,sig=.118;
  const h=ref?76*peak(time,tt,sig):areas.reduce((tot,a,j)=>tot+height*a*peak(time,times[j],sig),0);
  return (i?'L':'M')+X(time).toFixed(2)+' '+(y-h).toFixed(2);
 }),ref?amber:teal,3.2,'none','');
 const cursor=show?tt:s.dial/2;
 return t(29,48,'Chuẩn α',18,amber,680,'start')+t(29,186,'Mẫu',18,teal,680,'start')
 +seq(9,i=>lineGuide(X(i),30,291)+t(X(i),313,i,17,ink,580))
 +l(95,132,639,132,slate,1.5)+l(95,282,639,282,slate,1.5)
 +curve(132,true)+curve(282,false)
 +seq(3,i=>t(X(times[i]),257-areas[i]*height,abbr(i),18,teal,680))
 +l(X(cursor),17,X(cursor),292,violet,2.5,dashed)
 +p(`M${X(cursor)-9} 11 h18 l-9 12Z`,violet,1,violet)
 +label(340,355,420,43,'Thước đọc    '+f(cursor,1)+' phút',violet,white,20);
};
views.panel=({tare,batch,other},s)=>{
 const n=s.panel||0,available=n>=2,show=pan(tare,tare,'tare','white',batch,n);
 const key=(i,x,y,w,h,text,ok)=>`<g data-panel="${i}" class="hot"><title>${esc(text)}</title>${r(x,y,w,h,ok?'#c9e8db':white,teal,8,2.1,'class="hitbox"')}${t(x+w/2,y+h/2,text,18,ok?sage:ink,680)}</g>`;
 return tr(235,8,show,.95)+t(521,39,'Khay bì',21,ink,670)
 +key(2,474,66,165,61,'Bì '+batch,available)+key(4,474,138,165,61,'Bì '+other,false)
 +t(546,244,'Mã cần tìm',18,muted,580)+t(546,272,batch,22,teal,700)
 +key(1,27,307,166,53,'Mốc không',n>=1)+key(0,207,307,211,53,'So tín hiệu',n>=3)+key(3,432,307,210,53,n===4?'Đã lưu':'Lưu ảnh cân',n>=4);
};
views.apparatusZoom=({bath},s)=>{
 let main=base(38,338,600);
 if(bath){
 main+=r(57,134,372,192,'#b8e0e3',slate,11,2.5)+l(57,169,429,169,teal,2.7)
 +tr(236,250,roundFlask(0,0,'gold',1.17))
 +r(113,40,18,190,glass,slate,8,2)+l(122,87,122,226,red,4)+c(122,226,9,red,slate,1.4)
 +p('M128 226L148 254H395L445 281',slate,1.7,'none',dashed)
 +hit(s,2,255,35,167,76,t(338,73,'Không khí',18,ink,640))
 +hit(s,1,186,247,98,64)+hit(s,0,85,188,74,76)
 +hit(s,0,458,248,188,66,t(552,282,'Trong bể',19,ink,650))
 +hit(s,1,458,147,188,66,t(552,180,'Trong bình',19,ink,650));
 }else{
 main+=p('M189 40H272V89L368 291Q382 324 343 324H115Q76 324 90 291L189 89Z',slate,2.9,glass)
 +p('M173 139H288L364 293Q376 319 343 319H115Q81 319 95 293Z',teal,1.6,'#e6e4c0')
 +o(230,139,57,6,'#faedd5',slate,1.6)+r(178,32,105,14,'url(#metal)',slate,4)
 +group(r(177,298,108,15,white,muted,7,2),'','class="spin"')
 +arrow('M134 274Q123 231 171 209',teal,2.5,true)+arrow('M298 230 Q349 284 280 290',teal,2.5,true)
 +seq(4,i=>crystal(191+24*i,181+i%2*13,.65,true,i*10))
 +seq(14,i=>crystal(190+i%5*18,235+Math.floor(i/5)*21,.64,true,38*i))
 +hit(s,1,175,164,107,60)+hit(s,0,175,229,107,60)
 +p('M279 191H444 M279 258H444',slate,1.6,'none',dashed)
 +hit(s,1,451,154,187,65,t(545,186,'Vùng trên',19,ink,650))
 +hit(s,0,451,229,187,65,t(545,261,'Vùng dưới',19,ink,650))
 +hit(s,2,451,69,187,65,t(545,102,'Ngoài bình',19,ink,650));
 }
 return main+t(340,366,bath?'Vị trí của đầu đo':'Hai vùng có cùng diện tích',19,teal,650);
};

return {draw,api};
})();

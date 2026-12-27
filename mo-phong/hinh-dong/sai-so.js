'use strict';
(()=>{
const {bai,txt,dot,line,arr,row,path,poly,group,num,tap,band,range,cap,delta,ease,map,mix,pct,dec,quiz,number,move,dash}=Ve;
const {ink,stone,mint,teal,brick,sun,sea,plum,sky,milk}=Ve.pal;
const white='#fffefb',warm='#f4ecda',cream='#fbf6ec',wire='#cfc7b7',dim='#e8e1d4',dark='#154d4d',fog='#e9f4ec',ice='#f0f6fc',
      gold='#ffebba',tan='#905411',rose='#ffe6d9',pink='#fae3dd',lilac='#efe7f5',clay='#b3573e',steel='#778899';
const l=(x,y,v,s=18,c=ink,b=600)=>txt(x,y,v,s,c,b,'start');
const r=(x,y,v,s=18,c=ink,b=600)=>txt(x,y,v,s,c,b,'end');
const m=(x,y,v,s=18,c=ink,b=600)=>txt(x,y,v,s,c,b);
const h=(x0,x1,y,c=wire,w=1.2,o='')=>line(x0,y,x1,y,c,w,o);
const v=(x,y0,y1,c=wire,w=1.2,o='')=>line(x,y0,x,y1,c,w,o);
const box=(x,y,w,h,bg=white,col=wire,rad=12,t=1.4)=>row(x,y,w,h,rad,bg,col,t);
const title=(s,t)=>l(24,35,s,23,ink,730)+r(816,34,t,17,stone,560)+h(24,816,52);
const tag=(x,y,text,w,col=teal,bg=fog,s=17)=>row(x,y,w,32,8,bg)+m(x+w/2,y+22,text,s,col,700);
const at=(x,y,content,o=1)=>group(content,'translate('+x+' '+y+')',cap(o));
const fade=(f,content)=>group(content,'',cap(f));
const touch=(k,i,content)=>group(content,'',1,tap(k,i));
const choose=(x,y,w,label,k,i,chosen,colour=teal,s=17)=>touch(k,i,row(x,y,w,36,9,chosen?colour:white,chosen?colour:wire,1.6)+m(x+w/2,y+24,label,s,chosen?white:ink,chosen?720:590));
const polygon=(ps,bg,col=ink,w=1.8)=>path('M'+ps.map(z=>z.join(' ')).join('L')+'Z',col,w,bg);
const rectPoint=(x,y,c=sea,d=6)=>row(x-d,y-d,2*d,2*d,1,c,white,1.7);
const diamond=(x,y,c=brick,d=7)=>polygon([[x-d,y],[x,y-d],[x+d,y],[x,y+d]],c,white,1.9);
const mark=(x,y,c=teal,d=7)=>dot(x,y,d,c,white,2.2);
const glow=(x,y,d,c)=>dot(x,y,d,'none',c,2.4,dash);
const within=(p,x0,y0,x1,y1)=>p.x>=x0&&p.x<=x1&&p.y>=y0&&p.y<=y1;
const tick=(x,y,d=8,col=teal)=>path('M'+(x-d)+' '+y+'l'+d*.75+' '+d*.68+'l'+d*1.35+' '+(-d*1.5),col,3.1);
const cross=(x,y,d=6,col=brick)=>line(x-d,y-d,x+d,y+d,col,2.8)+line(x-d,y+d,x+d,y-d,col,2.8);
const segment=(x0,y0,x1,y1,f,c,w=3)=>line(x0,y0,mix(x0,x1,cap(f)),mix(y0,y1,cap(f)),c,w);
const strip=(x,y,w,value,label,col=teal,bg=fog)=>box(x,y,w,73,bg,'none',12)+l(x+14,y+24,label,16,stone,600)+l(x+14,y+55,value,23,col,730);
const fmt=(a,d=2)=>Math.abs(a)<1e-8?'0':Number(a.toFixed(d)).toLocaleString('vi-VN',{maximumFractionDigits:d}).replace('-','−');
const sign=(a,d=2)=>Math.abs(a)<1e-8?'0':(a>0?'+':'−')+fmt(Math.abs(a),d);
const seq=(n,f)=>Array.from({length:n},(_,j)=>f(j));
const add=a=>a.reduce((s,d)=>s+d,0);
const step=(name,lead,draw,check,duration=5300)=>({name,lead,draw,check,duration});
const calc=(q,a,u,why,nudge,tol=0)=>({...number(q,a,u,tol,why),nudge});
const set=(q,k,val,why,nudge,require={})=>({...move(q,k,val,why),nudge,require});
// PH1007. Board 1 and 2 use integer centigrams. The uncertainty panels use mg.
const refs=[
  [
    "NIST TN 1297 §3 · Đánh giá độ không đảm bảo chuẩn bằng thống kê",
    "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-3-type-evaluation-standard-uncertainty"
  ],
  [
    "NIST TN 1297 §4 · Đánh giá từ nguồn thông tin như chứng thư hiệu chuẩn",
    "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-4-type-b-evaluation-standard-uncertainty"
  ],
  [
    "NIST TN 1297 §5 · Hiệu chỉnh sai lệch và độ không đảm bảo chuẩn tổng hợp",
    "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty"
  ],
  [
    "NIST · Quy tắc truyền độ không đảm bảo và trường hợp không tương quan",
    "https://physics.nist.gov/cuu/Uncertainty/combination.html"
  ]
];
const rawErrors=[-3,1,-1,2,1];
const gstr=(z,d=2)=>dec(Math.abs(z)<.0000001?0:z,d).replace('-','−');
const act=['Giữ nguyên','Trừ b','Cộng b'];
const get=(c)=>{
 const b=Math.round(c.zero*100),raw=rawErrors.map(x=>1000+x+b),fix=[0,-b,b][c.edit],adjusted=raw.map(x=>x+fix);
 const mean=add(adjusted)/5,e=adjusted.map(x=>10*(x-mean)),sq=e.map(x=>x*x),s=Math.sqrt(add(sq)/4),n=c.count;
 return {b,raw,fix,adjusted,mean,e,sq,s,n,ua:s/Math.sqrt(n),ub:c.cal,uc:Math.hypot(s/Math.sqrt(n),c.cal)}
};
const ellipse=(x,y,u,w,bg,col=ink,t=1.8)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+w+'" fill="'+bg+'" stroke="'+col+'" stroke-width="'+t+'"/>';
const dialX=b=>186+48*b/2;
const choice=(c,y)=>range(3,j=>choose(365+150*j,y,142,act[j],'edit',j,c.edit===j,[stone,teal,brick][j]));
const mg=(a,d=2)=>fmt(a,d)+' mg';
const grams=(a)=>gstr(a/100)+' g';
const numb=(x,y,n,hi)=>touch('run',n,dot(x,y,14,hi?teal:white,hi?teal:wire,1.4)+m(x,y+5,n,16,hi?white:ink,700));
// The sample stays still while the display is read. A dash hides unmodelled transients.
function balance(c,t,lab){
 const {b,raw,fix,adjusted}=get(c),j=c.run-1,settle=map(t,.16,.55),read=t>=.65,empty=t<.46,shift=map(t,.65,1);
 let svg=title('Một vật, hai cột số','Cân điện tử  ·  độ chia 0,01 g');
 svg+=box(22,70,316,297,cream)+box(355,70,463,297);
 const x=180,y=217;
 const sink=settle*3;
 svg+=ellipse(x,y+112,116,10,'#b3a88650','none')+row(x-109,y+95,31,18,4,ink)+row(x+78,y+95,31,18,4,ink);
 svg+=polygon([[x-103,y-3],[x+103,y-3],[x+132,y+44],[x-132,y+44]],'#b7c7c7',dark,2)+row(x-132,y+39,264,63,9,'#91aeaf',dark,2);
 svg+=row(x-45,y-24+sink,90,31,6,'#839c9c',dark,1.6);
 svg+=path('M69 '+(y-32+sink)+'v11a111 17 0 0 0 222 0v-11Z',dark,2,'#adbfc1')+ellipse(x,y-32+sink,111,17,'#e0edee',dark,2);
 const blockY=y-37+sink-(1-settle)*58;
 svg+=fade(map(t,.12,.2),path('M142 '+(blockY-38)+'v38a38 9 0 0 0 76 0v-38Z',tan,2,'#e6b76a')+ellipse(x,blockY-38,38,9,'#ffdf93',tan,2)+path('M158 '+(blockY-31)+'v31','#ffe8ae',4)+m(x,blockY-10,'X',19,tan,760));
 svg+=row(64,y+49,166,43,6,dark,ink,1.5)+m(147,y+79,read?grams(raw[j]):empty?grams(b):'– – –',25,'#e4ffeb',710);
 svg+=dot(254,y+70,12,read?mint:sun,dark,1.5)+dot(286,y+70,10,sky,dark,1.5)+m(x,352,read?'Đã đặt vật · lần '+c.run:empty?'Chỉ thị khi trống':'Chờ ổn định',17,stone,650);
 if(lab)svg+=l(40,97,'Số đọc gốc',16,dark,680)+r(320,97,'b = '+grams(b),16,brick,680);
 svg+=m(406,98,'Lần',17,stone)+m(548,98,'Số thô (g)',18,sea,700)+m(732,98,'Số ghi (g)',18,teal,700);
 svg+=v(460,87,346)+v(633,87,346)+h(369,804,110);
 for(let k=-1;k<5;k++){
   let yy=134+(k+1)*39.9,selected=read?k===j:k===-1,rr=k===-1?b:raw[k];
   if(selected)svg+=row(368,yy-21,435,33,6,read?fog:gold);
   svg+=(k===-1?m(406,yy,'Trống',17,tan):numb(406,yy-6,k+1,selected))+m(548,yy,gstr(rr/100),19,sea,selected?750:560);
   const reveal=k===-1||k!==j||read;
   if(reveal)svg+=m(732,yy,gstr((rr+fix)/100),19,k===-1&&rr+fix!==0?brick:teal,selected?760:570);
   else svg+=m(732,yy,'…',21,stone);
   if(selected&&lab)svg+=arr(589,yy-6,590+69*(read?shift:.98),yy-6,tan,2.5,8);
   if(k>=0)svg+=touch('run',k+1,row(368,yy-22,435,36,4,'transparent'));
 }
 svg+=box(22,382,316,115)+m(180,409,'Mức 0 của cân  (g)',17,stone,650);
 svg+=h(90,282,439,steel,3)+range(5,z=>{
    const x=dialX(2*z-4);
    return v(x,433,446,stone,1.3)+m(x,470,z%2?'':gstr((2*z-4)/100),16,stone)
 });
 svg+=mark(dialX(b),439,brick,10)+glow(dialX(b),439,16,brick);
 svg+=choice(c,384)+box(355,432,463,65,b+fix===0?fog:rose,'none',10);
 svg+=l(374,459,'Khối lượng biểu kiến của khay trống',17,stone,600)+r(798,486,grams(b+fix),23,b+fix===0?teal:brick,730);
 if(lab)svg+=l(374,485,b===0?'b = 0':('Cộng vào cột thô  '+sign(fix/100)+' g'),17,ink,590);
 const look=read?'Cân ghi **'+grams(raw[j])+'** ở lần '+c.run+'. Sổ đang dùng “'+act[c.edit]+'”. Với khay trống, cột sau phép tính là **'+grams(b+fix)+'**. Hãy kiểm gốc trước khi xét các lần đo.':'Ghi số chỉ khi khay trống, kể cả dấu âm. Vật X được đưa lên cân sau đó. Màn hình tạm ẩn số trong lúc đổi tải. Kéo chấm ở thước dưới cân để đổi mức 0.';
 return {svg,look};
}
const axisX=z=>438+27*(z-1000);
const lineY=j=>120+42*j;
function shiftPlot(c,t,lab){
 const {b,raw,fix,adjusted,mean}=get(c),u=map(t,0,.84),j=c.run-1,p=map(t,.6,1);
 let svg=title('Năm lần trên cùng một trục','Mỗi vạch nhỏ ứng với 0,01 g');
 svg+=rectPoint(48,79,sea)+l(63,85,'Thô',17,sea)+mark(154,79,teal)+l(169,85,'Đã ghi',17,teal)
    +h(285,320,79,plum,2.3,dash)+l(330,85,'Trung bình đã ghi',17,plum)
    +r(812,85,'Dời '+sign(fix*10)+' mg',18,tan,720);
 svg+=box(98,97,672,212);
 for(let k=-12;k<=12;k++){
    const x=axisX(1000+k),major=k%4===0;
    svg+=v(x,major?99:302,major?319:314,major?wire:stone,1.1,major?dash:'');
    if(major)svg+=m(x,340,gstr(10+k/100),16,stone,620)
 }
 svg+=r(816,339,'g',17,stone);
 for(let k=0;k<5;k++){
   const y=lineY(k),x=axisX(raw[k]),z=axisX(adjusted[k]),f=map(t,k*.095,.58+k*.095),zNow=mix(x,z,f);
   if(k===j)svg+=row(99,y-19,670,38,6,ice);
   svg+=h(108,764,y,dim,1.2);
   svg+=numb(58,y,k+1,k===j)+rectPoint(x,y-7,sea,k===j?7.5:6);
   if(fix)svg+=segment(x,y-4,z,y+6,f,tan,2.7);
   svg+=mark(zNow,y+6,teal,k===j?8:6);
   if(lab&&f>.97)svg+=r(819,y+6,gstr(adjusted[k]/100),15,teal,680);
   if(k===j)svg+=glow(zNow,y+6,11+5*Math.sin(Math.PI*t),teal);
   svg+=touch('run',k+1,row(98,y-19,680,38,3,'transparent'));
 }
 const center=axisX(mean);
 svg+=fade(.16+.84*p,v(center,99,307,plum,2.5,'stroke-dasharray="5 5"'));
 svg+=h(114,762,309,stone,1.5)+h(22,818,357);
 svg+=strip(22,372,252,grams(raw[j]),'Lần '+c.run+' · thô',sea,sky)+strip(293,372,252,grams(adjusted[j]),'Lần '+c.run+' · đã ghi',teal,mint)+strip(564,372,254,grams(mean),'Tâm của cột đã ghi',plum,lilac);
 svg+=choice(c,460)+l(25,484,'Cùng mức b = '+grams(b),18,stone,620);
 return {svg,look:'Bấm từng dòng để đối chiếu. Tất cả các điểm dịch cùng một lượng **'+sign(fix*10)+' mg**. Khoảng từ thấp nhất tới cao nhất vẫn là **50 mg**. '+(u<1?'Vị trí đang chạy chỉ gợi hướng dịch. Các ô dưới cho số cuối pha.':'Thay b và đổi cách ghi. Hãy xem khoảng cách đến đường tâm có đổi không.')};
}
const barY=j=>143+j*50;
function spread(c,t,lab){
 const {adjusted,e,mean,sq,s}=get(c),j=c.run-1;
 const xs=x=>335+x*4.25,base=xs(0);
 let svg=title('Vì sao cộng độ lệch lại được 0?','Đổi 0,01 g thành 10 mg');
 svg+=box(22,70,796,309)+m(59,101,'Lần',17,stone)+m(139,101,'Sổ (g)',17,stone)+m(335,101,'Lệch tâm  e  (mg)',18,dark,680)+m(569,101,'|e|  (mg)',18,tan,680)+m(729,101,'e²  (mg²)',18,plum,680);
 svg+=h(34,806,112)+v(493,84,366)+v(646,84,366);
 for(let k=0;k<5;k++){
    const y=barY(k),f=map(t,.08*k,.52+.08*k),w=e[k],col=w<0?brick:teal;
    if(k===j)svg+=row(32,y-21,774,42,6,cream);
    svg+=numb(60,y,k+1,k===j)+m(139,y+7,gstr(adjusted[k]/100),19,ink,k===j?720:560);
    svg+=h(xs(-30),xs(30),y,wire,1.5,dash)+v(base,y-19,y+19,stone,1.4);
    const end=xs(w*f);
    svg+=row(Math.min(base,end),y-10,Math.abs(end-base),20,5,col)+mark(end,y,col,5.6);
    if(lab&&f>.79)svg+=m((base+end)/2,y+5,sign(w),15,white,700);
    svg+=fade(map(t,.2+.06*k,.53+.06*k),m(569,y+7,Math.abs(w),20,tan,710));
    svg+=fade(map(t,.43+.06*k,.75+.06*k),m(729,y+7,sq[k],20,plum,710));
    svg+=touch('run',k+1,row(34,y-22,772,44,3,'transparent'))
 }
 svg+=strip(22,391,226,grams(mean),'Trung bình của sổ',teal,fog);
 svg+=strip(260,391,260,add(e.map(Math.abs))+' mg','Tổng trị tuyệt đối',tan,gold);
 svg+=strip(532,391,286,fmt(add(sq))+' mg²','Tổng bình phương',plum,lilac);
 svg+=l(25,494,'Lần '+c.run+'   ·   '+gstr(adjusted[j]/100)+' − '+gstr(mean/100)+' = '+gstr(e[j]/1000)+' g',18,ink,650)+r(814,494,'s = √('+fmt(add(sq))+' / 4) = '+mg(s),18,dark,720);
 return {svg,look:'Hai vạch đỏ có tổng −40 mg. Ba vạch xanh có tổng +40 mg. Muốn giữ độ lớn, có thể lấy trị tuyệt đối từng lần hoặc bình phương rồi tính. Độ lệch chuẩn mẫu **s** chia tổng bình phương cho {{5 − 1}} trước khi lấy căn.'};
}
const nX=k=>87+73*(k/5-1),uY=y=>368-12.45*y;
const proj=n=>20/Math.sqrt(n),tot=(n,b)=>Math.hypot(proj(n),b);
function forecast(i,c,t,lab){
 const {s,n,ua,ub,uc}=get(c),final=i===5;
 let svg=title(final?'Đo thêm có đạt mục tiêu?':'Độ tản của số trung bình','Dự tính  ·  giữ s = '+mg(s));
 const xs=seq(8,k=>nX(5*k+5)),values=seq(8,k=>final?tot(5*k+5,ub):proj(5*k+5));
 const bar=final?ub:s,out=final?uc:ua;
 const col=final?plum:sea,base=final?brick:teal;
 svg+=box(22,70,603,358)+m(62,96,'mg',16,stone,700)
     +h(117,153,91,base,2.5,dash)+l(164,97,final?'u₀ chung':'s từng lần',16,base,700)
     +mark(309,91,col)+l(323,97,final?'u tổng hợp':'u do lặp',16,col,700);
 if(final)svg+=h(465,491,91,tan,2.4)+l(500,97,'Mục tiêu',16,tan,660);
 for(let a=0;a<=20;a+=5)svg+=h(74,604,uY(a),a?dim:stone,a?1.1:1.5)+r(64,uY(a)+6,a,16,stone);
 svg+=v(74,115,368,stone,1.5);
 if(final)svg+=fade(.72,row(75,uY(9.5),530,uY(0)-uY(9.5),0,fog))+h(75,605,uY(9.5),tan,2.4);
 svg+=h(75,605,uY(bar),base,2.6,dash);
 const x=nX(n),y=uY(out);
 svg+=v(x,y,368,col,1.8,'stroke-dasharray="4 4"');
 for(let k=0;k<8;k++){
   const xx=xs[k],yy=uY(values[k]),p=5*(k+1);
   svg+=v(xx,368,374,stone,1.4)+m(xx,392,p,17,p===n?col:stone,p===n?780:570);
   if(k>0)svg+=segment(xs[k-1],uY(values[k-1]),xx,yy,map(t,.085*(k-1),.085*k+.12),col,2.5);
   svg+=fade(.12+.88*map(t,.085*k,.085*k+.15),mark(xx,yy,col,p===n?8:5.8));
   if(lab&&[0,3,7].includes(k))svg+=m(xx+(k===0?12:k===7?-8:0),final&&Math.abs((yy-26)-uY(9.5))<11?uY(9.5)-10:yy-22,fmt(values[k],2),15,col,700);
 }
 svg+=glow(x,y,14+Math.sin(t*Math.PI)*6,col)+r(602,416,'n  ·  số lần độc lập',16,stone,620);
 svg+=strip(639,70,179,fmt(n)+' lần','Cỡ loạt dự tính',dark,fog)+strip(639,154,179,mg(ua),'Phần do lặp',sea,sky);
 svg+=final?strip(639,238,179,mg(ub),'Phần chung',brick,rose)+strip(639,322,179,mg(uc),'Tổng hợp',plum,lilac)
           :strip(639,238,179,mg(s),'Một lần đo',teal,mint)+strip(639,322,179,fmt(Math.sqrt(n),2),'Căn bậc hai n',tan,gold);
 svg+=touch('count',n===5?20:5,tag(639,401,n===5?'Thử 20 lần':'Về 5 lần',179,col,final?lilac:sky,16));
 if(final){
   const enough=uc<=9.5;
   svg+=box(22,446,796,54,enough?fog:rose,'none',11)+l(39,481,'Mục tiêu 9,5 mg',19,tan,710)+m(409,481,'u² = 400 / '+n+' + '+ub+'²',19,plum,680)+r(797,481,enough?'Đạt mục tiêu':'Còn vượt',19,enough?teal:brick,740);
 }else{
   svg+=box(22,446,796,54,ice,'none')+l(39,481,'u do lặp = s / √n',19,sea,690)+m(423,481,'20 / √'+n+' ≈ '+mg(ua),20,ink,700)+r(798,481,'s vẫn là 20 mg',18,teal,700)
 }
 const look=final?'Kéo dọc trục ngang để đổi n. Đường tím cho độ không đảm bảo chuẩn tổng hợp. **'+(ub>=9.5?'Riêng phần chung đã lớn hơn mục tiêu. Thêm phép lặp độc lập cũng không đủ.':'Phần chung giữ nguyên, nên đường chỉ tiến gần '+mg(ub)+' khi n tăng.')+'** Thanh trượt chỉ cho chọn n là bội của 5 từ 5 đến 40.':'Sổ có năm số đo. Các mốc dài hơn cho thấy điều có thể kỳ vọng nếu các phép đo mới độc lập và có cùng độ tản. **Tăng bốn lần n để giảm một nửa phần do lặp.** Sao chép một dòng bốn lần không tạo thêm thông tin.';
 return {svg,look};
}
function triangle(c,t,lab){
 const {ua,ub,uc,n}=get(c),x=112,y=392,X=x+25*ua,Y=y-25*ub;
 const q1=map(t,.02,.34),q2=map(t,.3,.64),q3=map(t,.63,.98);
 let svg=title('Một mức 0 dùng chung','Đơn vị mg  ·  thang hai cạnh như nhau');
 svg+=box(22,70,396,422)+box(433,70,385,422,cream);
 for(let k=0;k<=12;k+=2){
   const yy=y-25*k;
   svg+=h(98,384,yy,k?dim:stone,k?1:1.5,k?dash:'')+r(82,yy+5,k,16,stone);
   if(k<=10)svg+=v(x+k*25,86,y+6,k?dim:stone,k?1:1.5,k?dash:'')+m(x+25*k,420,k,16,stone);
 }
 svg+=m(42,97,'mg',15,stone,680)+m(386,420,'mg',15,stone,680);
 svg+=polygon([[x,y],[X,y],[X,Y]],'#e5e2f270','none',0)+h(x,X,y,sea,2,dash)+v(X,y,Y,brick,2,dash)+line(x,y,X,Y,plum,2,dash);
 svg+=segment(x,y,X,y,q1,sea,5)+segment(X,y,X,Y,q2,brick,5)+segment(x,y,X,Y,q3,plum,5);
 svg+=mark(x,y,sea,6.5)+fade(q1,rectPoint(X,y,brick,6))+fade(q2,diamond(X,Y,plum,8));
 svg+=fade(q2,path('M'+(X-16)+' '+y+'v-16h16',stone,1.6));
 if(lab)svg+=m((x+X)/2,y-14,'uₐ',18,sea,750)+l(X+10,(y+Y)/2+6,'u₀',18,brick,750)
            +r((x+X)/2-12,(y+Y)/2-5,'u',18,plum,750);
 svg+=m(220,451,'Hai nguồn không tương quan',17,ink,660)+m(220,476,'trong mô hình hiệu chỉnh x̄ − b',16,stone,570);
 svg+=l(453,102,'Sổ ước lượng',19,ink,720);
 svg+=l(453,137,'uₐ của '+n+' lần đo',17,sea,650)+r(795,137,mg(ua),20,sea,730)+l(453,163,'uₐ = 20 / √'+n+'   ·   chỉ do độ lặp',17,stone,540)+h(454,795,181);
 svg+=l(453,211,'u₀ của số b trừ chung',17,brick,640)+r(795,211,mg(ub),20,brick,730)+l(453,238,'u₀ lấy từ phiếu hiệu chuẩn',17,stone,550);
 svg+=range(5,k=>choose(452+71*k,254,62,(4+2*k)+'','cal',k*2+4,k*2+4===ub,brick,17));
 svg+=h(454,795,308)+l(453,338,'Độ không đảm bảo chuẩn',18,plum,700)+l(453,368,'u = √(uₐ² + u₀²)',20,plum,700)+l(453,399,'u² = 400 / '+n+' + '+ub*ub+'  (mg²)',19,ink,660);
 svg+=box(451,421,348,54,lilac,'none',9)+m(625,455,lab?'u ≈ '+mg(uc):'u = ?',21,plum,730);
 return {svg,look:'Lấy trung bình rồi trừ cùng một b, hệ số của b là **−1**. Bình phương hệ số này được 1, nên độ không đảm bảo chuẩn của nó vẫn đóng góp {{u₀²}}. Độ lệch đã sửa và độ không đảm bảo của phép sửa là hai đại lượng khác nhau.'};
}
function pinDrag(p,c,i){
 if(i===0&&within(p,72,418,303,457))return q=>({zero:(q.x-186)/2400});
 if((i===3||i===5)&&within(p,66,111,617,405))return q=>({count:5+(q.x-87)*5/73});
 return null
}
bai({
 id:'PH1007-1',code:'PH1007',n:1,k:1,sec:'1.3',label:'Cân năm lần, còn lệch bao nhiêu?',
 goal:'Tự sửa số chỉ khi khay trống, tìm độ tản của từng lần rồi ước lượng độ không đảm bảo của **số trung bình**. Một mức 0 dùng chung có thể giới hạn tác dụng của việc đo thêm.',
 limit:'Bộ số giả lập chỉ xét sai lệch cộng. Coi mẫu ổn định, các lần cân độc lập khi đã cố định hiệu chỉnh. Chỉ xét hai thành phần chuẩn không tương quan. Các loạt dài hơn năm là dự tính với cùng s. Mục tiêu 9,5 mg là điều kiện bài tập.',
 source:'Mục 1.1–1.4 của học phần và NIST TN 1297. Độ không đảm bảo của hiệu chỉnh lấy từ phiếu riêng nên được đánh giá theo cách loại B trong ví dụ này. Quy tắc cộng phương sai áp dụng cho trung bình đã trừ b. Số liệu và cân minh họa được dựng riêng.',
 refs,preview:[0,{zero:-.04,run:4,edit:1}],duration:5500,
 controls:[
  ['zero','Chỉ thị khay trống b',-.04,.04,.02,.04,'g'],['run','Lần đối chiếu trong sổ',1,5,1,3,''],
  ['edit','Cách lập cột số ghi',act,0],['count','Số lần độc lập dự tính n',5,40,5,5,'lần'],['cal','Độ không đảm bảo chuẩn của b',4,12,2,8,'mg']
 ],
 sketch:{phase:4,values:{zero:.04,edit:1,run:3,count:5,cal:8},pins:[
  ['Gốc hai thang, cả hai thành phần bằng 0',112,392,18],
  ['Dọc cạnh ngang tới uₐ = 20 / √5 mg',112+25*20/Math.sqrt(5),392,18],
  ['Dựng đứng lên thêm 8 mg tới đầu cạnh huyền',112+25*20/Math.sqrt(5),192,18]]},
 drag:pinDrag,point(p,c,i){const fn=pinDrag(p,c,i);return fn?fn(p):null},
 steps:[
 step('Thử khay trống','Trước khi đặt vật X, nhìn xem cân trống có chỉ đúng 0 không. Bật phát lại, chờ chỉ thị ổn định rồi ghi số vào cột thô. Tác động lên cột sau để thử cách sửa.','Vẽ cân trống và cân có vật. Ghi cùng một b dưới hai khay, khoanh số có thể kiểm trực tiếp bằng điều kiện khay trống.',
 set('Đặt b = −0,04 g. Chọn phép ghi giúp khay trống trở về đúng 0 g.','edit',1,'Trong mô hình cộng, r = x + b. Muốn tìm x, trừ b khỏi r. Với b âm, phép trừ này làm số đã ghi lớn hơn số thô 0,04 g.','Thử từng cách trên hàng Trống. Kết quả cần bằng 0 cả khi số ban đầu âm.',{zero:-.04})),
 step('Dịch cả loạt','Bấm từng dòng. Cột thô là số đọc từ cân. Cột đã ghi áp dụng cùng một phép sửa cho cả năm số. Thử chuyển qua cả ba cách rồi so độ rộng đám điểm.','Vẽ hai lớp dấu và đường tâm. Nối lần thấp nhất với tâm, ghi xem độ dài đó có đổi khi tất cả số đọc cùng dịch đi hay không.',
 set('Chọn “Trừ b”, rồi bấm lần có số đã sửa lớn nhất.','run',4,'Trừ b đưa dãy về 9,97  ·  10,01  ·  9,99  ·  10,02  ·  10,01 g. Cộng hoặc trừ cùng một số bảo toàn thứ tự nên lần 4 cũng lớn nhất ở cột thô.','Điểm phía phải nhất có số lớn nhất. Chọn số thứ tự của dòng đó.',{edit:1})),
 step('Đổi cách cộng','Dùng tâm đúng của cột đang ghi. Từ mỗi số trừ tâm, đổi sang mg. Đọc riêng cột độ lớn và cột bình phương để khỏi lấy nhầm mẫu số.','Đặt một trục 0 ở giữa. Dựng đủ năm đoạn có dấu, sau đó gập phần âm sang phải để tính trung bình các độ lớn.',
 calc('Độ lệch tuyệt đối trung bình quanh tâm của năm lần là bao nhiêu mg?',16,'mg','Lấy (30 + 10 + 10 + 20 + 10) / 5 = 16 mg. Còn độ lệch chuẩn mẫu bằng √(1.600 / 4) = 20 mg. Hai số này tóm tắt cùng một loạt.','Dùng cột |e|, chia cho 5. Việc chia cho 4 thuộc bước tính phương sai mẫu.')),
 step('Nếu cân thêm','Loạt đầu có s = 20 mg. Giả sử mức tản của từng lần vẫn như vậy. Hãy dự tính xem phần độ không đảm bảo do lặp thay đổi ra sao khi lấy trung bình nhiều lần độc lập.','Đặt n = 5 và n = 20 trên trục ngang. Vẽ s thành một đường ngang rồi chấm uₐ tại cả hai mốc.',
 quiz('Sao chép nguyên năm dòng bốn lần thành hai mươi dòng. Có thể báo uₐ đã giảm một nửa không?','Chưa, các bản sao phụ thuộc hoàn toàn','Có, chỉ cần bảng có đủ hai mươi dòng','Có, mỗi dòng sao vẫn giữ cùng đơn vị','Mẫu ban đầu cho uₐ ≈ 8,94 mg. Dự tính 4,47 mg ở n = 20 đòi có thêm 15 quan sát độc lập với độ tản tương đương.','Bốn dòng trùng do sao chép vẫn cùng chứa một kết quả đo.','Việc cùng đơn vị giúp thực hiện phép cộng. Nó không tạo sự độc lập.')),
 step('Nguồn chung còn lại','Khi đã trừ b, chỉ một ước lượng b được dùng cho cả loạt. Phiếu hiệu chuẩn cho độ không đảm bảo chuẩn u₀ của ước lượng ấy. Tắt chú thích, chọn hai thành phần rồi tự dựng cạnh huyền.','Lấy 1 mg bằng đúng một nửa ô lưới. Dựng cạnh ngang uₐ, cạnh đứng u₀ và nối hai đầu còn lại để biểu diễn u.',
 (i,c)=>calc('Với n = '+c.count+' và u₀ = '+mg(c.cal)+', độ không đảm bảo chuẩn tổng hợp của trung bình đã sửa bằng bao nhiêu? Làm tròn đến 0,01 mg.',get(c).uc,'mg','Chỉ phần do lặp chia cho √n. Tổng phương sai bằng 400 / '+c.count+' + '+c.cal+'² mg². Lấy căn được '+mg(get(c).uc)+'. Đây là độ không đảm bảo chuẩn, chưa nhân hệ số phủ.','Đừng chia u₀ cho √n. Bình phương riêng uₐ và u₀ rồi cộng, lấy căn ở cuối.',.005)),
 step('Giới hạn của đo thêm','Kéo thước ngang và tìm điểm đầu tiên nằm trong vùng đạt. Sau đó thử tăng độ không đảm bảo của mức 0 để xem còn đạt bằng cách tăng n được không.','Kẻ mức 9,5 mg và đường ngang ở u₀. Tô phần đạt rồi khoanh mốc n nhỏ nhất được phép trong phần đó.',
 set('Đặt u₀ = 8 mg. Chọn n nhỏ nhất trên thước để u không vượt 9,5 mg.','count',20,'Cần 400 / n + 64 ≤ 90,25 nên n ≥ 400 / 26,25 ≈ 15,24. Số nguyên nhỏ nhất là 16. Thước chỉ cho bội của 5 nên chọn 20, khi đó u ≈ 9,17 mg. Ở n = 15 vẫn còn 9,52 mg.','Xem cả điểm ngay bên trái. Mốc được chọn phải đạt và mốc trước chưa đạt.',{cal:8}))
 ],
 scene(i,c,t,lab){switch(i){case 0:return balance(c,t,lab);case 1:return shiftPlot(c,t,lab);case 2:return spread(c,t,lab);case 4:return triangle(c,t,lab);default:return forecast(i,c,t,lab)}}
});
})();

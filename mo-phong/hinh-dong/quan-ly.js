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
// IM1023. Each panel follows a different decision at the same fictional print shop.
const src=[
  [
    "Đại học Kinh tế Kỹ thuật Công nghiệp, Quản trị sản xuất (2019), chương 1–3 và 5–10",
    "https://f2m.uneti.edu.vn/uploads/page/10.quan-tri-san-xuat.pdf"
  ],
  [
    "eCampusOntario · Fundamentals of Operations Management §4.3 · Công suất và hiệu suất",
    "https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/open/download?type=pdf#page=121"
  ],
  [
    "OpenStax · Kế toán quản trị §7.3 · Lịch thu tiền và bảng ngân sách tiền mặt",
    "https://openstax.org/books/principles-managerial-accounting/pages/7-3-prepare-financial-budgets"
  ],
  [
    "OpenStax · Kế toán quản trị §3.2 · Số dư đảm phí và hòa vốn",
    "https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars"
  ],
  [
    "eCampusOntario · Fundamentals of Operations Management §3.7 · Trung bình trượt đơn và có trọng số",
    "https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/open/download?type=pdf#page=92"
  ],
  [
    "Hyndman và Athanasopoulos · Forecasting, Principles and Practice Ch. 5 · Đánh giá dự báo",
    "https://otexts.com/fpp3/toolbox.html"
  ],
  [
    "UT Rio Grande Valley · MANE 6319 · Từ tiếng nói khách hàng tới ma trận QFD",
    "https://qualityengineering.utrgv.edu/MANE6319_summer2025/qualityFunctionDeployment/"
  ],
  [
    "Michigan State University · QFD · Điểm quan hệ 9, 3 và 1",
    "https://www.egr.msu.edu/classes/ece480/goodman/s17/3A_MSU_QFD_08.pdf#page=15"
  ],
  [
    "University of Iowa · Bài toán cân bằng chuyền với ràng buộc thời gian và thứ tự",
    "https://user.engineering.uiowa.edu/~dbricker/working_papers/ALB1_Model.pdf"
  ],
  [
    "University of Texas at Austin · Inventory Theory · Phân biệt chấp nhận chờ với mất đơn",
    "https://utw11041.utweb.utexas.edu/ORMM/supplements/units/inventory/inventory.pdf"
  ],
  [
    "Columbia University · IEOR 4000 · Cỡ lô tối ưu và tốc độ sản xuất hữu hạn",
    "https://www.columbia.edu/~gmg2/4000/pdf/lect_02.pdf"
  ],
  [
    "University of Texas at Austin · MRP Formulas · Từ nhận theo kế hoạch về phát lệnh",
    "https://utw11041.utweb.utexas.edu/ORMM/omie/computation/unit/mrp_add/mrp_formulas.html"
  ],
  [
    "MIT OpenCourseWare · 2.854 · Tính nhu cầu vật tư nhiều cấp",
    "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf#page=23"
  ],
  [
    "UC Berkeley · RIOT · Quy tắc Johnson cho hai máy",
    "https://riot.ieor.berkeley.edu/Applications/Scheduling/algorithms.html"
  ],
  [
    "University of Kentucky · Scheduling · Trình tự công việc trên hai máy",
    "https://www.uky.edu/~dsianita/300/schedule.html"
  ]
];
const problem=(n,k,refs,body)=>bai({id:'IM1023-'+n,code:'IM1023',n,k:n,sec:n+'.'+k,duration:5400,refs:refs.map(j=>src[j]),...body});
const light=(x,y,w,label,value,c=dark)=>l(x,y,label,16,stone,570)+r(x+w,y,value,18,c,720);
const ribbon=(x,y,w,k,n,bg,col)=>row(x,y,w,12,5,bg)+row(x,y,w*cap(k/n),12,5,col);
const groupBox=(x,y,w,label,value,col=dark,bg=cream)=>box(x,y,w,59,bg,'none',10)+l(x+11,y+22,label,16,stone)+l(x+11,y+47,value,20,col,730);
const hit=(x,y,w,h)=>row(x,y,w,h,0,'transparent');
const atCursor=(drag)=>(p,c,i)=>{const fn=drag(p,c,i);return fn?fn(p):null};
const hinge=(x,y,w,text,active=true,c=teal)=>box(x,y,w,35,active?c:white,active?c:wire,9)+m(x+w/2,y+24,text,17,active?white:stone,640);
const book=(x,y,s=1,col=teal,label='',opened=false)=>{
 let art=row(-15,-18,30,36,3,white,ink,1.35)+h(-14,15,14,steel,1)+h(-14,15,16,wire,1)
   +row(-15,-20,30,33,3,col,ink,1.5)+v(-9,-19,12,'#ffffffc0',1.5);
 if(opened)art+=polygon([[-13,-20],[-31,-26],[-31,7],[-13,13]],white,ink,1.5);
 if(label)art+=m(3,1,label,14,white,700);else art+=row(-5,-13,15,8,1,white)+h(-4,7,-9,steel,1.3);
 return group(art,'translate('+x+' '+y+') scale('+s+')');
};
const coil=(x,y,a,d=12,c=dark)=>group(dot(0,0,d,white,c,2)+range(6,j=>line(0,0,d*.85*Math.cos(j*Math.PI/3),d*.85*Math.sin(j*Math.PI/3),c,1.7))+dot(0,0,.3*d,sun,c,1),'translate('+x+' '+y+') rotate('+a+')');
const printer=(x,y,p=0,bg=dark)=>at(x,y,
  row(-40,-50,80,43,3,white,ink,1.6)+h(-32,33,-40,wire,1.6)+h(-32,33,-32,wire,1.6)
  +row(-65,-21,130,64,9,bg,ink,2)+row(-54,-11,46,11,4,mint)
  +dot(51,-4,5,sun,white,1.2)+row(-47,10,94,28,5,ink)+coil(-30,23,p,10)+coil(30,23,p,10)
  +h(-18,18,17,steel,1.5)+h(-18,18,29,steel,1.5)+row(-55,42,110,9,3,steel));
const traverse=(ps,p)=>{
 const spans=ps.slice(1).map(([x,y],k)=>Math.hypot(x-ps[k][0],y-ps[k][1]));
 let q=cap(p)*add(spans);
 for(let j=0;j<spans.length;j++)if(q>spans[j])q-=spans[j];else return [mix(ps[j][0],ps[j+1][0],q/spans[j]),mix(ps[j][1],ps[j+1][1],q/spans[j])];
 return ps.at(-1)
};
const arrowTrack=(ps,p,c=teal,w=3)=>{
 const d='M'+ps.map(a=>a.join(' ')).join('L');
 return path(d,c,w,'none','pathLength="1" stroke-dasharray="'+cap(p)+' 1"')
};
const ext=(a)=>a.map((z,k)=>add(a.slice(0,k+1)));
// 1. Rows are completed half-hours. A moving copy is schematic, not one more unit in the ledger.
{
 const stops=(k,c)=>k>=3&&k<3+c.stop;
 const shop=c=>{
   const slots=8-c.stop,gross=slots*25,lost=slots*c.reject,good=gross-lost;
   return {slots,gross,lost,good,clock:4,staff:4*c.crew,eff:slots*30,take:good/240,performance:good/(slots*30)}
 };
 const people=(x,y,col,shift)=>at(x,y,dot(0,-18,9,gold,ink,1.7)+path('M-10 -22Q-3 -35 9 -22Z',ink,1.5,ink)+path('M-16 19Q-15 -7 0 -7Q15 -7 16 19Z',ink,1.5,col)+line(-10,5,-18,13+shift,ink,2.6)+line(10,5,18,13-shift,ink,2.6));
 const clock=(x,y,t)=>at(x,y,dot(0,0,26,white,dark,2.3)+range(12,k=>{
   const a=(k-3)*Math.PI/6;
   return line(20*Math.cos(a),20*Math.sin(a),23*Math.cos(a),23*Math.sin(a),stone,1.5)
 })+line(0,0,18*Math.sin(t*8*Math.PI),-18*Math.cos(t*8*Math.PI),teal,2.2)+line(0,0,13*Math.sin((t*4-4)*Math.PI/6),-13*Math.cos((t*4-4)*Math.PI/6),ink,3.4)+dot(0,0,3,sun,ink,1.4));
 const timeline=(c,u,lab)=>{
   const x=k=>39+95*k;
   let svg=box(22,315,796,109,white)+l(40,340,'8 ô nửa giờ',17,ink,720)+r(797,340,'Bấm số ô bảo trì để đổi lịch',16,stone,560);
   for(let k=0;k<8;k++){
     const paused=stops(k,c),xx=x(k),d=cap(u*8-k),now=d>0&&d<1;
     svg+=row(xx,350,91,37,5,paused?gold:ice,now?teal:wire,now?2.3:1)
         +row(xx+2,352,87*d,33,4,paused?'#efcf8e':'#b4dfcf')+m(xx+45.5,375,paused?'Bảo trì':lab?(25-c.reject)+' đạt':'In',17,paused?tan:dark,650);
     if(k%2===0)svg+=m(xx,413,(8+k/2)+' h',16,stone);
   }
   svg+=m(795,413,'12 h',16,stone)+v(39+756*u,346,354,ink,2.5)+v(39+756*u,382,391,ink,2.5)+diamond(39+756*u,345,ink,5.5);
   return svg
 };
 const factory=(c,u,i,lab)=>{
   const {reject}=c,run=8*u;
   const k=Math.min(Math.floor(run),7),off=stops(k,c),active=u<1&&!off,done=Math.floor(run);
   const batches=seq(done,k=>stops(k,c)?0:1).reduce((s,x)=>s+x,0);
   const out=batches*(25-reject),bad=batches*reject,spin=run-cap(run-3,0,c.stop);
   const pathGood=[[168,189],[314,189],[382,124],[477,124]],pathBad=[[168,189],[314,189],[382,251],[477,251]];
   let s=box(22,68,536,231,white)+box(570,68,248,231,cream);
   s+=l(42,97,'Máy in',17,ink,680)+m(307,97,'Kiểm trang',17,ink,680)+r(536,97,'Đủ trang',17,teal,700);
   if(lab)s+=r(445,285,'Loại khỏi đơn',17,brick,710);
   s+=poly(pathGood,teal,3)+poly(pathBad,brick,2.6,dash);
   s+=arr(431,124,479,124,teal,2.5,9)+arr(431,251,479,251,brick,2.5,9);
   s+=row(164,198,150,18,8,ice,steel,1.7)+range(5,k=>coil(181+k*29,207,spin*180,6.5,steel));
   s+=printer(103,180,spin*180,off?stone:dark);
   s+=row(476,138,58,8,3,mint,teal,1.8)+row(476,264,58,8,3,rose,brick,1.8);
   if(out)s+=book(504,123,.75,teal);
   if(bad)s+=book(504,249,.75,brick);
   s+=dot(314,189,34,ice,sea,2.8)+line(289,214,263,241,sea,8);
   s+=h(296,332,180,sea,2.5)+h(296,326,188,sea,2.5)+h(296,332,196,sea,2.5);
   if(active){
     const progress=run-k;
     for(let z=0;z<(reject?2:1);z++){
        const route=z?pathBad:pathGood;
        const p=reject?(z?delta(progress,.25,1):delta(progress,0,.78)):progress;
        if(p>0&&p<1){
          const [x,y]=traverse(route,p);
          s+=book(x,y,.84,z?brick:teal);
          if(p>.47)s+=z?cross(x+15,y-17,6):tick(x+15,y-17,8)
        }
     }
   }
   s+=tag(43,250,off?'Bảo trì':u===1?'Hết ca':'Đang chạy',126,off?tan:dark,off?gold:fog);
   const minute=Math.floor(u*240),h0=8+Math.floor(minute/60),min=('0'+minute%60).slice(-2);
   s+=clock(608,111,u)+l(646,119,h0+' giờ '+min,20,dark,700);
   s+=h(586,799,147)+light(587,178,212,'Ô in đã xong',batches)+light(587,211,212,'Cuốn đạt',out,teal)+light(587,244,212,'Bị loại',bad,brick)+h(586,799,258)+light(587,284,212,'Tổng đã xét',out+bad);
   return s
 };
 const staff=(c,u,lab)=>{
    let s=box(22,68,536,231,white)+box(570,68,248,231,cream);
    const hh=Math.floor(400*u)/100;
    s+=l(42,98,'Cùng làm từ 8 đến 12 giờ',18,ink,680)+r(534,98,'4 giờ mỗi người',16,stone);
    for(let k=0;k<4;k++){
      const yy=130+45*k,yes=k<c.crew,b=[teal,sea,plum,tan][k];
      s+=fade(yes?1:.22,group(people(0,0,b,4*Math.sin(Math.PI*(4*u+k))),'translate(66 '+(yy+3)+') scale(.85)')+row(102,yy-12,345,25,5,dim)+row(102,yy-12,yes?345*u:0,25,5,b));
      for(let j=1;j<4;j++)s+=v(102+345*j/4,yy-13,yy+15,white,1.6);
      s+=r(532,yy+6,yes?fmt(hh,2)+' h':'–',17,yes?b:stone,660)
    }
    s+=l(590,99,'Thời gian trôi qua',17,stone,570)+l(590,135,fmt(hh,2)+' giờ',24,ink,720);
    s+=h(589,796,158)+l(590,187,'Nhân với '+c.crew+' người',17,stone,570)+l(590,219,fmt(hh*c.crew,2)+' giờ công',23,dark,760);
    s+=range(3,j=>choose(588+71*j,241,63,(j+2)+'','crew',j+2,j+2===c.crew,teal,18));
    return s
 };
 function frame(i,c,t,lab){
   const a=shop(c),u=t;
   let svg=title(['Sổ nào giao được?','Bốn giờ trên đồng hồ','Tính lại sau bảo trì','Chọn mẫu số công suất','Chốt lời hứa với khách'][i],'Ca cố định  ·  8 giờ đến 12 giờ');
   svg+=(i===1?staff(c,u,lab):factory(c,u,i,lab))+timeline(c,u,lab);
   if(i===0)svg+=groupBox(22,437,278,'Cuối ca · đã in',a.gross+' cuốn',sea,sky)+groupBox(310,437,232,'Bị loại',a.lost+' cuốn',brick,rose)+groupBox(552,437,266,'Giao được',a.good+' cuốn',teal,mint);
   if(i===1)svg+=groupBox(22,437,238,'Cả ca · số đạt',a.good+' cuốn',teal,mint)+groupBox(270,437,265,'Bình quân theo đồng hồ',fmt(a.good/4)+' cuốn/giờ',sea,sky)+groupBox(545,437,273,'Theo lao động',fmt(a.good/a.staff)+' cuốn/giờ công',plum,lilac);
   if(i===2)svg+=groupBox(22,437,238,'Thiết kế đủ ca','240 cuốn',sea,sky)+groupBox(270,437,265,'Sau thời gian bảo trì',a.eff+' cuốn',tan,gold)+groupBox(545,437,273,'Thực tế đạt cuối ca',a.good+' cuốn',teal,mint);
   if(i===3)svg+=groupBox(22,437,238,'Cuối ca · số đạt',a.good+' cuốn',teal,mint)+groupBox(270,437,265,'Mức sử dụng',a.good+' / 240',sea,sky)+groupBox(545,437,273,'Hiệu suất',a.good+' / '+a.eff,tan,gold);
   if(i===4)svg+=groupBox(22,437,238,'Đơn hẹn 12 giờ','150 cuốn',plum,lilac)+groupBox(270,437,265,'Cuối ca · giao được',a.good+' cuốn',teal,mint)+groupBox(545,437,273,'So với yêu cầu',a.good>=150?'Dư '+(a.good-150)+' cuốn':'Thiếu '+(150-a.good)+' cuốn',a.good>=150?teal:brick,a.good>=150?fog:rose);
   svg+=range(3,j=>choose(240+j*46,309,40,String(j),'stop',j,c.stop===j,tan,16));
   const look=[
    'Từng ô in cho **25 cuốn**. Trong đó có '+c.reject+' cuốn bị loại. Máy và cuốn chạy trên đường chỉ minh họa hướng đi. Sổ bên phải chỉ cộng một lô khi hết nửa giờ, các ô dưới cho kết quả cuối ca.',
    'Trong thời gian bảo trì, nhân viên chuyển sang việc khác tại quầy và vẫn tính đủ giờ. Chia **'+a.good+' cuốn** cho 4 giờ để tính tốc độ quầy, chia cho **'+a.staff+' giờ công** để tính năng suất lao động.',
    'Mỗi ô có thể cho tối đa **30 cuốn đạt** theo thiết kế. Loại '+c.stop+' ô bảo trì khỏi tám ô được '+a.slots+' ô hoạt động. Sai hỏng và phần tốc độ chưa dùng đã nằm trong kết quả thực tế.',
    'Hai tỷ lệ dùng cùng số cuốn đạt cuối ca. '+(lab?'Mức sử dụng **'+pct(a.take,1)+'**, hiệu suất **'+pct(a.performance,1)+'**. ':'')+'Đổi số ô bảo trì mà giữ số loại mỗi ô. Tỷ lệ nào giữ nguyên?',
    'Đơn yêu cầu đủ 150 cuốn khi ca kết thúc. Một cuốn thiếu cũng làm đơn không đạt. Hãy tìm **số loại lớn nhất trên mỗi ô** còn đáp ứng rồi thử tăng thêm một.'
   ][i];
   return {svg,look}
 }
 problem(1,2,[0,1],{
   label:'Từ máy in đến đơn giao đủ',
   goal:'Theo một ca in sổ để tách **số đã in** khỏi **số có thể giao**. Dùng cùng số cuốn đạt nhưng đổi đơn vị ở mẫu số, rồi thử xem quầy có thể hứa giao đủ không.',
   limit:'Ca dài bốn giờ. Máy in 25 cuốn trong mỗi nửa giờ hoạt động. Công suất thiết kế là 30 cuốn đạt mỗi nửa giờ, bảo trì đã biết trước. Mọi nhân viên đều có mặt suốt ca. Số người thay đổi trong khoảng vẫn đủ vận hành máy. Không làm lại cuốn lỗi.',
   source:'Theo mục 1.1–1.3 của học phần. Các tỷ lệ công suất dựa trên định nghĩa của eCampusOntario, cách tính năng suất theo tài liệu Quản trị sản xuất của UNETI. Ca in, số cuốn và nhân lực là dữ liệu giả định.',
   preview:[0,{crew:3,stop:1,reject:2},.575],
   controls:[['stop','Số ô bảo trì',0,2,1,1,'ô'],['reject','Số cuốn loại mỗi ô in',0,5,1,2,'cuốn'],['crew','Nhân viên trọn ca',2,4,1,3,'người']],
   sketch:{phase:0,values:{stop:1,reject:2,crew:3},pins:[['Tâm hai bánh của cụm đẩy giấy',103,203,31],['Tâm kính kiểm tra trang',314,189,24],['Giữa cuốn sổ ở khay giao được',504,123,23]]},
   steps:[
    step('Tách hai dòng','Theo cuốn từ máy tới điểm kiểm tra rồi dừng ngay lúc nó rẽ nhánh. Mỗi nửa giờ đang chạy, máy in 25 cuốn. Quầy chỉ giao sổ đủ trang.','Vẽ một đường đi từ máy tới kính, chia hai nhánh đạt và loại. Viết một phép cộng bảo toàn số cuốn.',
      quiz('Để đánh giá khả năng giao hàng, cần dùng số nào ở đầu ra?','Số cuốn qua kiểm tra đủ trang','Tất cả số cuốn đã rời khỏi máy','Số lần máy hoàn tất một lô','Chỉ những cuốn đủ trang được giao. Toàn bộ số đã in bằng số đạt cộng số loại.','Cả những cuốn bị loại cũng đã ra khỏi máy.','Một lần kết thúc lô cho nhiều cuốn và có thể có lỗi.')),
    step('Cộng đúng giờ','Chuyển số nhân viên rồi xem các thanh thời gian chạy song song. Mỗi người làm đủ bốn giờ. Giả định tăng người trong khoảng này chưa làm máy in nhanh hơn.','Dựng mỗi người một thanh bốn giờ, gạch cùng một mốc kết thúc cho cả nhóm.',
      set('Đặt số người để ca dài 4 giờ sử dụng đủ 16 giờ công.','crew',4,'Mỗi người làm 4 giờ. Phải có 16 / 4 = 4 người. Thời gian đồng hồ của cả quầy vẫn chỉ là 4 giờ.','Đếm số thanh song song cần có khi mỗi thanh dài 4 giờ.')),
    step('Trừ lịch bảo trì','Công suất thiết kế tính đủ tám ô nửa giờ. Mỗi ô có thể ra 30 cuốn đạt. Trong mô hình này, chỉ thời gian bảo trì được trừ khi tính công suất hữu hiệu.','Tô hết tám ô theo thiết kế rồi gạch riêng ô không thể chạy vì bảo trì.',
      set('Điều chỉnh lịch sao cho công suất hữu hiệu còn 180 cuốn trong ca.','stop',2,'Cần 180 / 30 = 6 ô còn hoạt động. Có 8 ô nên phải dành 2 ô, tức một giờ, cho bảo trì.','Lấy 180 chia cho công suất thiết kế mỗi ô. Kết quả cho biết số ô chạy, hãy suy ra số ô nghỉ.')),
    step('Một tử, hai mẫu','Dùng số đạt cuối ca làm tử. Mẫu là công suất thiết kế khi tính mức sử dụng, hoặc công suất hữu hiệu khi tính hiệu suất. Tắt chú thích để tự tính.','Viết hai phân số có cùng tử. Nối từng mẫu số với số ô tương ứng trong lịch ca.',
      (i,c)=>calc('Với lịch và số lỗi đang chọn, hiệu suất cuối ca bằng bao nhiêu phần trăm? Làm tròn tới một chữ số thập phân.',100*shop(c).performance,'%','Chia '+shop(c).good+' cuốn đạt cho '+shop(c).eff+' cuốn hữu hiệu. Tỷ số cũng bằng '+(25-c.reject)+' / 30 vì từng ô hoạt động giống nhau. Kết quả '+pct(shop(c).performance,1)+'.','Hiệu suất so với công suất hữu hiệu. Hãy nhân tỷ số với 100 trước khi nhập.',.05001)),
    step('Tìm giới hạn lỗi','Khách cần nhận cả 150 cuốn lúc hết ca. Quầy dành nửa giờ bảo trì. Số bị loại ở từng ô in là cùng một số nguyên.','Ghi số đạt tối thiểu mỗi ô sau khi làm tròn lên. Vẽ hai lô ở hai phía giới hạn rồi thử cộng cho cả ca.',
      set('Đặt 1 ô bảo trì. Tìm số cuốn bị loại lớn nhất mỗi ô còn giao đủ 150 cuốn.','reject',3,'Có 7 ô in. Cần ít nhất 22 cuốn đạt mỗi ô vì 150 / 7 ≈ 21,43. Trong 25 cuốn, được loại tối đa 3. Lúc đó có 154 cuốn đạt. Loại 4 mỗi ô chỉ còn 147.','Nếu còn dư, tăng thử một đơn vị. Nếu đã thiếu, hãy giảm số lỗi mỗi ô.',{stop:1}))
   ],scene:frame
 })
}
// 2. The booking date of an invoice and its cash dates are evaluated separately.
{
 const qty=[20,40,30,0],cash=c=>{
   const rev=qty.map(q=>10*q),cost=qty.map(q=>q?60+6*q:0),immediate=rev.map(x=>x*c.now/100),due=rev.map((x,i)=>x-immediate[i]),held=[0,...due.slice(0,-1)];
   const paid=immediate.map((a,j)=>a+held[j]),delta=paid.map((a,j)=>a-cost[j]),profit=rev.map((a,j)=>a-cost[j]);
   const path=ext(delta),bal=path.map(a=>a+c.open),needed=Math.max(0,-Math.min(...path));
   return {rev,cost,immediate,due,held,paid,profit,bal,delta,path,needed};
 };
 const col=k=>241+161*k,ax=k=>79+127*k,ay=x=>224-x*.275;
 const invoice=(x,y,n,j)=>at(x,y,row(-60,-23,120,46,6,white,wire,1.5)+book(-43,0,.73,j<3?teal:steel)+r(45,7,j<3?n+' cuốn':'Chốt',17,ink,680));
 const token=(x,y,d,col)=>at(x,y,dot(0,0,12,white,col,1.8)+dot(0,0,9,gold,tan,1.2)+m(0,5,d,14,tan,780));
 function links(i,c,a,t,lab){
   const j=c.month-1;
   let svg=box(22,67,796,254,white)+l(40,101,'Bán hàng',18,ink,690)+l(40,184,'Doanh thu',17,stone);
   svg+=l(40,213,'Thu ngay',16,teal,620)+l(40,235,'Để kỳ sau',16,plum,620)+l(40,284,'Tiền vào',17,ink,700);
   svg+=h(121,156,207,teal,2.8)+h(121,156,229,plum,2.8,dash);
   svg+=range(4,k=>row(col(k)-74,74,148,237,9,k===j?cream:'none',k===j?wire:'none',1.4));
   for(let k=0;k<4;k++){
      const x=col(k),hi=j===k;
      svg+=choose(x-63,79,126,'Tháng '+(k+1),'month',k+1,hi,teal,17);
      svg+=fade(.32+.68*map(t,0,.26),invoice(x,144,qty[k],k));
      svg+=m(x,186,a.rev[k],17,stone,680);
      svg+=row(x-62,265,124,39,8,hi?mint:fog);
      svg+=m(x,291,lab?a.paid[k]:'?',20,dark,710);
      if(k===3)continue;
      const f=map(t,.12+k*.055,.77+k*.055),g=map(t,.22+k*.045,.88+k*.045);
      const y1=202,y2=252,next=col(k+1);
      svg+=arr(x,y1,x,y2,teal,2.3,8)+arr(x+27,y1,next-30,y2,plum,2.35,8,dash);
      if(lab){
        svg+=r(x-19,215,a.immediate[k],16,teal,690);
        svg+=m(x+95,207,a.due[k],16,plum,700)
      }
      if(a.immediate[k]&&f>0&&f<1)svg+=token(x,mix(y1,y2,f),'₫',teal);
      if(a.due[k]&&g>0&&g<1)svg+=token(mix(x+27,next-30,g),mix(y1,y2,g),'₫',plum);
   }
   return svg
 }
 const lineCash=(i,c,a,t,lab)=>{
   const q=[c.open,...a.bal],j=c.month;
   const start=cap(t*4,0,4),p=Math.min(Math.floor(start),3);
   let svg=box(22,67,796,254,white)+v(612,82,305);
   for(let d=-200;d<=400;d+=200){
      const y=ay(d);svg+=h(75,591,y,d===0?brick:dim,d===0?2:1,d===0?'':dash)+r(64,y+5,fmt(d),15,d?stone:brick,620)
   }
   for(let k=0;k<5;k++){
     const x=ax(k),y=ay(q[k]);
     svg+=v(x,83,309,k===j?teal:dim,k===j?1.8:1.2,dash);
     if(k)svg+=segment(ax(k-1),ay(q[k-1]),x,y,cap(start-k+1),sea,3.5);
     svg+=fade(k>0?.25+.75*cap(start-k+1):1,mark(x,y,q[k]<0?brick:sea,k===j?8:6));
     if(lab&&k===j)svg+=glow(x,y,14,teal);
     if(k)svg+=touch('month',k,hit(x-28,85,56,220))
   }
   const xx=mix(ax(p),ax(p+1),start-p),yy=mix(ay(q[p]),ay(q[p+1]),start-p);
   svg+=diamond(xx,yy,tan,7)+l(634,99,'Số dư dự tính',18,ink,700)+l(634,132,'Đầu kỳ',16,stone)+r(799,132,q[j-1],18,ink,670);
   svg+=l(634,164,'Thu',17,teal)+r(799,164,'+ '+a.paid[j-1],18,teal,700)+l(634,196,'Chi',17,brick)+r(799,196,'− '+a.cost[j-1],18,brick,700);
   svg+=h(631,798,209)+l(634,234,'Cuối kỳ',16,stone)+r(799,234,fmt(q[j]),19,q[j]<0?brick:dark,760);
   svg+=tag(632,256,q[j]<0?'Thiếu tiền':'Không âm',163,q[j]<0?brick:teal,q[j]<0?rose:fog);
   svg+=m(ax(0),346,'Đầu',17,stone)+range(4,k=>choose(ax(k+1)-52,322,104,'Tháng '+(k+1),'month',k+1,j===k+1,teal));
   svg+=r(810,346,'Chọn mốc cuối tháng',16,stone,590);
   return svg
 };
 const drag=(p,c,i)=>i>=2&&within(p,169,79,594,310)?q=>({month:(q.x-79)/127}):null;
 function scene(i,c,t,lab){
   const a=cash(c),j=c.month-1;
   let svg=title(['Một đơn có lãi','Tiền của tháng nào?','Dòng tiền và khoản thiếu','Tìm quỹ mở đầu','Khi mọi hóa đơn đã thu'][i],'Đơn vị tiền  ·  10 nghìn đồng');
   if(i<=1){
     svg+=links(i,c,a,t,lab);
     svg+=groupBox(22,332,246,'T'+c.month+' · doanh thu',a.rev[j],sea,sky)+groupBox(280,332,247,'Chi phí tháng',a.cost[j],brick,rose)+groupBox(539,332,279,'Lợi nhuận tháng',a.profit[j],teal,mint);
     svg+=groupBox(22,404,246,'Thu từ kỳ trước',a.held[j],plum,lilac)+groupBox(280,404,247,'Thu từ đơn mới',a.immediate[j],teal,mint)+groupBox(539,404,279,'Tiền chưa thu cuối kỳ',a.due[j],tan,gold);
     svg+=l(24,493,'Giá 10 · biến phí 6 mỗi cuốn',17,stone)+r(812,493,'Định phí 60 mỗi tháng bán hàng',17,stone);
   }else{
     svg+=lineCash(i,c,a,t,lab);
     svg+=box(22,370,796,63,cream,'none',10)+l(40,394,'Thu ngay',17,teal,660)+l(40,418,fmt(c.now)+'%',19,dark,740);
     svg+=range(5,k=>choose(175+88*k,383,80,k*25+'%','now',25*k,c.now===25*k,sea,16));
     svg+=r(797,394,'Quỹ đầu T1',17,stone)+r(797,418,c.open,19,ink,730);
     svg+=groupBox(22,444,246,'T'+c.month+' · lãi tháng',fmt(a.profit[j]),teal,mint)+groupBox(280,444,247,'Chênh thu chi T'+c.month,sign(a.delta[j]),sea,sky)
       +groupBox(539,444,279,i===4?'Đã thu đến hết T'+c.month:'Thấp nhất cuối tháng',i===4?fmt(add(a.paid.slice(0,c.month))):fmt(Math.min(...a.bal)),plum,lilac);
   }
   const look=[
      'Bán bao nhiêu làm bấy nhiêu. Mỗi cuốn góp **10 − 6 = 4** đơn vị để trang trải định phí. Trong tháng '+c.month+(j===3?', quầy chỉ nhận phần khách còn nợ, không bán thêm và không phát sinh phí.':', có '+qty[j]+' cuốn nên sau khi trừ 60 định phí, lãi **'+a.profit[j]+'** đơn vị.'),
      'Mũi tên thẳng mang phần thu ngay. Mũi tên đứt mang phần khách hẹn trả vào tháng sau. Tháng '+c.month+' nhận **'+a.held[j]+' + '+a.immediate[j]+' = '+a.paid[j]+'**. Phần để kỳ sau của chính tháng này là **'+a.due[j]+'**.',
      'Kéo ngang đồ thị để xem từng tháng. Đường nối dẫn mắt giữa các **mốc cuối tháng**. Số dư âm là khoản thiếu dự kiến khi chưa bổ sung nguồn. Lãi chỉ tính các đơn của tháng, còn thu có thể đến từ tháng trước.',
      'Tăng quỹ mở đầu thì cả đường dời lên cùng một lượng. Hãy đặt thử mức bằng 0 và nhìn đáy của bốn mốc. Cần bù đúng phần đáy vượt xuống dưới đường 0 để đủ tiền ở mọi mốc.',
      'Tổng doanh thu 900, chi phí 720, lợi nhuận 180. Khi đã thu đủ vào cuối T4, quỹ tăng đúng **180** so với ban đầu. Cùng kết thúc như vậy vẫn có thể có khoản thiếu giữa đường.'
   ][i];
   return {svg,look}
 }
 problem(2,2,[2,3],{
   label:'Có lãi mà vẫn thiếu tiền',
   goal:'Theo hóa đơn của ba đợt bán sổ qua bốn tháng. Biến một lịch bán thành lịch thu, tìm tháng thiếu tiền và tự chọn quỹ mở đầu tối thiểu.',
   limit:'Bài toán học tập có đơn vị tiền bằng 10 nghìn đồng. Bán và giao trong cùng tháng. Chi phí thanh toán ngay. Đầu kỳ không có nợ. Khách trả phần còn lại vào tháng kế. Chỉ xét số dư ở cuối tháng, bỏ qua lãi vay, thuế và chi phí tài trợ.',
   source:'Ví dụ tự dựng nối mục 2.2 với 6.3 và 7.2. OpenStax §3.2 giải thích số dư đảm phí, §7.3 phân tách lịch thu các khoản phải thu và lịch chi, sau đó mới lập ngân sách tiền mặt.',
   preview:[1,{month:2,now:50},.73],
   controls:[['month','Tháng cần soi',1,4,1,2,''],['now','Tỷ lệ khách trả ngay',0,100,25,50,'%'],['open','Quỹ đầu tháng 1',0,300,10,60,'đơn vị']],
   sketch:{phase:2,values:{month:3,now:50,open:60},pins:[
    ['Quỹ trước đợt bán đầu tiên',ax(0),ay(60),16],['Số dư cuối T1 sau khi chi',ax(1),ay(-20),16],
    ['Cuối tháng bán 40 cuốn',ax(2),ay(-20),16],['Còn phải thu tiền của T3',ax(3),ay(90),16],['Sau khi thu nốt vào T4',ax(4),ay(240),16]]},
   drag,point:atCursor(drag),
   steps:[
     step('Ghi nhận lúc giao','Một cuốn bán 10 đơn vị tiền. Chi phí tăng theo mỗi cuốn là 6. Quầy chịu thêm 60 mỗi tháng trong ba tháng bán. Tháng 4 chỉ chốt công nợ.','Vẽ một ô doanh thu, tách phần 6 biến phí và phần 4 còn lại. Ghi định phí ở ngoài khung đơn vị.',
      calc('Mỗi tháng bán hàng cần giao ít nhất bao nhiêu cuốn để lợi nhuận không âm?',15,'cuốn','Mỗi cuốn góp 4 đơn vị. Cần bù đủ định phí 60 nên 60 / 4 = 15 cuốn. Điều kiện có lãi khác điều kiện thu đủ tiền trong tháng.','Sau khi lấy giá trừ biến phí đơn vị mới biết một cuốn bù được bao nhiêu định phí.')),
     step('Dời phần hẹn trả','Bấm tháng 2 và lần theo hai mũi tên đi vào ô tiền. Số còn lại của tháng 1 và phần trả ngay của tháng 2 cùng được nhận vào một tháng.','Vẽ hai đường từ một hóa đơn. Đường thứ nhất xuống ngay trong cột, đường thứ hai qua tháng kế tiếp.',
      set('Chọn tháng 2 rồi điều chỉnh tỷ lệ trả ngay để tổng thu T2 là 350.','now',75,'Gọi p là tỷ lệ trả ngay. T2 thu 200(1 − p) của T1 và 400p từ T2. Do đó 200 + 200p = 350, suy ra p = 0,75.','Đừng chia 350 cho 400. Một phần tiền T2 đến từ T1 và chính phần đó cũng đổi theo p.',{month:2})),
     step('Giữ dấu âm','Bắt đầu từ quỹ trước T1. Sang mỗi tháng, cộng số tiền thật sự thu rồi trừ khoản đã chi. Đọc mỗi điểm trên đồ thị từ ba con số bên phải.','Tự chấm năm mốc từ đầu T1 tới cuối T4. Mốc âm cho biết mức cần bù ở tháng đó trong trường hợp chưa được tài trợ.',
      (i,c)=>calc('Theo các thông số hiện tại, số dư dự tính cuối T2 là bao nhiêu đơn vị tiền? Nhập cả dấu.',cash(c).bal[1],'đơn vị','Cuối T2 đã thu hết 200 của T1 và '+(400*c.now/100)+' từ doanh thu T2. Tổng chi 180 + 300 = 480. Cộng quỹ đầu '+c.open+' cho kết quả '+fmt(cash(c).bal[1])+'.','Đến cuối T2 chỉ còn phần hẹn trả của doanh thu T2. Chưa thu hết cả 600 nếu tỷ lệ ngay dưới 100%.')),
     step('Tìm quỹ tối thiểu','Đặt tỷ lệ trả ngay về một nửa. Giảm quỹ đầu đến khi một điểm vừa chạm mức 0. Kiểm cả bốn tháng, kể cả tháng không bán.','Vẽ hai đường với quỹ mở đầu khác nhau. Đánh dấu điểm thấp nhất và khoảng cần dời để vừa chạm 0.',
      set('Đặt tỷ lệ trả ngay 50%. Chọn quỹ ban đầu nhỏ nhất để không tháng nào có số dư âm.','open',80,'Nếu đầu T1 không có tiền, số dư lần lượt −80, −80, 30 và 180. Phải thêm tối thiểu 80 đơn vị, tương đương 800 nghìn đồng. Hai tháng đầu cùng vừa đủ.','Mỗi 10 đơn vị quỹ mở đầu nâng cả bốn mốc lên 10. Đừng chỉ kiểm riêng mốc cuối cùng.',{now:50})),
     step('Đổi lịch thu','So hai trường hợp thu hết lúc giao và thu hết vào tháng kế. Hãy nhìn cả đáy của đường lẫn điểm T4 trước khi kết luận.','Chồng hai đường cùng quỹ đầu. Khoanh mốc cuối và một tháng mà hai đường khác nhau.',
      quiz('Giữ giá, sản lượng, chi phí và quỹ đầu. Nếu khách thanh toán đủ theo đúng lịch thì thay tỷ lệ trả ngay ảnh hưởng đại lượng nào?','Số dư thấp nhất trong ba tháng bán','Tổng lợi nhuận của ba tháng bán','Số dư sau khi thu đủ vào cuối T4','Một phần tiền có thể đến muộn nên đáy dòng tiền đổi. Cuối T4 đã thu đủ 900 và chi 720 trong mọi lịch, quỹ đều tăng 180.','Giữ nguyên lượng giao, giá và chi phí thì số dư đảm phí và lợi nhuận không đổi.','Mọi hóa đơn từ T1 đến T3 đều đã thu hết trước khi chốt T4.'))
   ],scene
 })
}
// 3. Only observations strictly before a forecast date may enter its prediction.
{
 const weekX=k=>109+72*(k-1),valY=q=>277-1.33*(q-50);
 const obs=c=>[80,110,80,130,110,c.week6,140,100,160,170];
 const series=(c,p,w)=>{
   const d=obs(c),n=c.window,used=d.slice(p-1-n,p-1),weights=used.map((_,j)=>1+(j===n-1?w:0));
   const total=add(used.map((x,j)=>x*weights[j])),div=add(weights);
   const pred=total/div,real=d[p-1],error=real-pred;
   return {used,weights,total,div,pred,real,error}
 };
 const score=(c,w)=>{
   const hist=seq(6,k=>series(c,k+5,w)),e=hist.map(row=>row.error),missing=add(e.map(x=>Math.max(0,x))),extra=add(e.map(x=>Math.max(0,-x)));
   return {hist,mad:(missing+extra)/6,missing,extra,loss:missing*3+extra}
 };
 const drag=(p,c,i)=>within(p,364,91,796,329)?q=>({target:1+(q.x-109)/72}):null;
 const modes=['Trọng số đều','Tuần mới × 2'];
 const col=[sea,plum];
 function panel(i,c,t,lab,a){
   const k=c.target,left=k-c.window,w=c.weight,d=obs(c);
   const showAll=i>=4,blind=i<3;
   const reveal=!blind&&(showAll||t>.55);
   const u=map(t,.05,.7),drift=i===1&&left>1?1-u:0;
   const sel=weekX(k),fx=weekX(left)-29-72*drift;
   let svg=box(21,65,798,263,white);
   svg+=l(38,90,'Cuốn',16,stone,670)+mark(145,84,ink,5.7)+l(157,90,'Đã bán',16,ink);
   svg+=rectPoint(270,84,col[0])+l(282,90,'Đều',16,col[0])+diamond(350,84,col[1])+l(362,90,'Mới × 2',16,col[1]);
   svg+=r(799,90,showAll?'T'+k+'  ·  đã bán '+a.real+' cuốn':'Chốt sổ hết tuần '+(k-1),17,stone);
   if(!showAll){
     const boxW=(72*c.window-14)*(i===0?.25+.75*u:1);
     svg+=row(fx,96,boxW,185,7,w?lilac:sky,col[w],1.5);
     if(w)svg+=row(weekX(k-1)-26-72*drift,99,52,179,6,'#dac8e9');
     svg+=row(sel-31,96,803-sel+31,185,5,cream);
   }else svg+=row(sel-27,96,54,185,7,gold);
   for(let q of [50,100,150,180]){
      const y=valY(q);
      svg+=r(69,y+5,q,16,stone)+h(80,796,y,q===50?stone:wire,1.2,q===50?'':dash);
   }
   const lim=showAll?10:reveal?k:k-1;
   const pts=seq(lim,j=>[weekX(j+1),valY(d[j])]);
   svg+=poly(pts,stone,2.2)+pts.map(([x,y],j)=>mark(x,y,ink,6)).join('');
   if(!showAll&&lab)for(let j=0;j<lim;j++){
     if(j+1===k)continue;
     svg+=m(weekX(j+1),valY(d[j])-13,d[j],15,ink,670)
   }
   if(showAll){
      for(let z of [0,1]){
        const vals=score(c,z).hist.map(q=>q.pred);
        for(let j=0;j<6;j++){
           const x=weekX(j+5),y=valY(vals[j]),f=map(t,.1*j+.06*z,.32+.1*j+.06*z);
           if(j)svg+=segment(weekX(j+4),valY(vals[j-1]),x,y,f,col[z],2.3);
           svg+=fade(.25+.75*f,z?diamond(x,y,col[z],7):rectPoint(x,y,col[z],7))
        }
      }
   }
   if(!showAll){
     const end=valY(a.pred),p=map(t,.42,.87);
     svg+=v(sel,99,242,ink,1.4,dash)+segment(weekX(k-1),valY(d[k-2]),sel,end,p,col[w],2.5);
     svg+=fade(.3+.7*p,w?diamond(sel,end,col[w],9):rectPoint(sel,end,col[w],8));
     if(reveal)svg+=fade(map(t,.55,1),v(sel,end,valY(a.real),brick,3,dash)+mark(sel,valY(a.real),ink,6.5));
     if(lab)svg+=m(sel,261,reveal?'Mở sổ':'Dự báo',15,reveal?brick:col[w],710);
   }
   for(let j=1;j<=10;j++){
     const x=weekX(j);
     svg+=j<5?m(x,310,j,16,stone):choose(x-24,285,48,''+j,'target',j,j===k,teal,16);
   }
   svg+=l(38,310,'Tuần',16,stone);
   return svg
 }
 function compare(i,c,t,lab){
   const L=score(c,0),W=score(c,1),j=c.target-5;
   const val=i===4?'mad':'loss';
   let svg=box(21,339,798,164,white)+l(40,366,'Phương án',16,stone,680)+r(290,366,'Dự báo T'+c.target,16,stone)+r(434,366,'Sai số T'+c.target,16,stone)+r(590,366,'MAD',16,stone)+r(796,366,'Phí 6 tuần',16,stone);
   const k=i===4?552:743;
   svg+=row(k-(i===4?66:87),375,i===4?131:154,84,7,i===4?fog:gold);
   for(let z of [0,1]){
     const y=402+43*z,s=z?W:L,selected=c.weight===z;
     svg+=choose(37,y-25,154,z?'Mới × 2':'Đều','weight',z,selected,col[z],17);
     svg+=r(290,y,fmt(s.hist[j].pred),18,col[z],670)+r(434,y,sign(s.hist[j].error),18,ink,680)
      +r(590,y,lab||i!==4?fmt(s.mad):'?',18,dark,710)+r(796,y,lab||i!==5?fmt(s.loss):'?',18,tan,720);
   }
   const win=Math.abs(L[val]-W[val])<.00001?'Ngang nhau':L[val]<W[val]?'Đều thấp hơn':'Mới × 2 thấp hơn';
   svg+=h(39,799,464)+l(40,490,i===4?'MAD = tổng |sai số| / 6':'Phí = 3 × thiếu + 1 × dư',17,stone,620)+r(795,490,lab?win:'So hai giá trị ở cột tô nền',17,ink,680);
   return svg
 }
 function scene(i,c,t,lab){
   const k=c.target,n=c.window,w=c.weight,a=series(c,k,w);
   let svg=title(['Được dùng tuần nào?','Đẩy cửa sổ một tuần','Cho tuần mới nặng hơn','Mở sổ đúng lúc','Chấm cùng sáu tuần','Đổi giá của sai số'][i],'Mỗi lần dự báo một tuần tới');
   svg+=panel(i,c,t,lab,a);
   if(i<4){
     svg+=l(25,356,'Các tuần đưa vào phép tính',17,ink,700);
     const width=460/n;
     for(let j=0;j<n;j++){
       const x=24+width*j,col0=(w&&j===n-1)?plum:sea;
       svg+=box(x,368,width-8,71,col0===plum?lilac:sky,'none',9);
       svg+=m(x+width/2-4,392,'Tuần '+(k-n+j),16,stone)+fade(.25+.75*map(t,.08*j,.36+.08*j),m(x+width/2-4,424,a.used[j]+' × '+a.weights[j],19,col0,710))
     }
     svg+=box(489,343,329,95,cream,wire,10)+light(504,375,298,'Tổng sau nhân',a.total,ink)
       +h(505,801,391)+light(504,420,298,'Chia cho '+a.div,lab?fmt(a.pred)+' cuốn':'?',col[w]);
     svg+=range(2,z=>choose(24+179*z,455,169,modes[z],'weight',z,w===z,col[z]));
     svg+=r(808,480,i<3?'Ẩn từ tuần '+k+' trở đi':(t>.55?'Đã bán '+a.real+' cuốn ở T'+k:'Chưa mở sổ T'+k),17,ink,640)
   }else svg+=compare(i,c,t,lab);
   const e=score(c,w);
   const look=[
    'Tô khung từ tuần **'+(k-n)+' đến '+(k-1)+'**. Chỉ các tuần đã chốt được tham gia dự báo tuần '+k+'. Đồ thị che số bán tuần đích đến bước đối chiếu. Tham số T6 đặt dữ liệu giả định, chỉ tham gia tính khi tuần đích sau T6. Trục đứng bắt đầu ở 50 cuốn.',
    'Khi tiến từ dự báo T'+(k-1)+' sang T'+k+', '+(k-n>1?'bỏ T'+(k-n-1)+', thêm T'+(k-1)+'.':'đây là cửa sổ đầu tiên đủ '+n+' quan sát.')+' Đổi tuần bằng cách bấm số dưới hình hoặc kéo ngang. Thẻ dưới hình giữ các số sẽ dùng sau khi trượt.',
    'Cột cuối nhận trọng số **'+(w+1)+'**. Mẫu số là **tổng trọng số '+a.div+'**. Nếu chỉ nhân đôi số tuần mới ở tử mà vẫn chia cho '+n+', ta đã thay đổi thang dự báo.',
    'Quy ước {{e = đã bán − dự báo}}. '+(t>.55?'T'+k+' có sai số **'+sign(a.error)+'** cuốn. '+(a.error>0?'Con số dương báo dự báo thấp.':a.error<0?'Con số âm báo dự báo cao.':'Dự báo vừa đúng.'):'Đường dẫn tới dấu dự báo chỉ giúp theo dõi. Chờ mở sổ để biết dấu của sai số.'),
    'Hai mô hình dùng cùng '+n+' tuần quá khứ, cùng sáu tuần kiểm tra. Tính MAD với số chưa làm tròn. Mỗi tuần đánh giá dự báo một bước rồi bổ sung số thực vừa có vào lịch sử.',
    'Với “'+modes[w]+'”, sáu tuần có tổng thiếu **'+fmt(e.missing)+'** và dư **'+fmt(e.extra)+'** cuốn dự kiến. Mỗi cuốn thiếu tính phí 3, dư tính phí 1. Đổi số bán T6 và giữ các tham số còn lại để xem ưu tiên có đổi không.'
   ][i];
   return {svg,look}
 }
 problem(3,3,[0,4,5],{
   label:'Che tuần sau, trượt tuần trước',
   goal:'Tự dự báo số sổ bán từng tuần. Thử gấp đôi trọng số tuần vừa qua, sau đó đối chiếu cả **độ lệch trung bình tuyệt đối** và chi phí của từng lần dự báo sai.',
   limit:'Chuỗi 10 tuần giả định, coi số bán phản ánh đủ nhu cầu. Đánh giá từ tuần 5 đến 10, mỗi lần chỉ dự báo một bước. Giữ dự báo dạng số thực để so phương pháp. Phí dư hoặc thiếu tính riêng từng tuần, chưa chuyển tồn giữa tuần.',
   source:'Nối mục 3.3 với 3.5, 7.2. UNETI và eCampusOntario trình bày bình quân di động có trọng số. Hyndman và Athanasopoulos phân biệt dự báo ngoài mẫu và sai số tuyệt đối trung bình. Giá sai số 3 và 1 là giả định của tình huống.',
   preview:[3,{target:8,window:3,weight:1,week6:110},1],
   controls:[['target','Tuần đích',5,10,1,8,''],['window','Độ dài cửa sổ',2,4,1,3,'tuần'],['weight','Trọng số cho tuần mới nhất',modes,0],['week6','Thử số bán ở tuần 6',90,150,10,110,'cuốn']],
   sketch:{phase:3,values:{target:7,window:3,weight:0,week6:90},pins:[
     ['Số bán tại tuần 4',weekX(4),valY(130),16],['Số bán tại tuần 5',weekX(5),valY(110),16],['Số bán tại tuần 6',weekX(6),valY(90),16],['Dự báo tuần 7 từ ba tuần trước',weekX(7),valY(110),16],['Số thực khi mở sổ tuần 7',weekX(7),valY(140),16]]},
   drag,point:atCursor(drag),
   steps:[
    step('Chọn cửa sổ','Sắp in cho tuần tới. Khi chốt dự báo, quầy chỉ có số của các tuần đã kết thúc. Hãy thử tuần 7 và tìm đúng ba tuần được phép dùng gần nhất.','Vẽ một vạch ở cuối tuần 6 và tô đúng ba cột ngay phía trước vạch đó.',
     set('Chọn độ dài 3. Bấm tuần đích để khung chỉ gồm tuần 4, 5 và 6.','target',7,'Lấy 4, 5, 6 để dự báo tuần 7. Dùng tuần 7 trong chính dự báo của nó sẽ làm kết quả đánh giá lạc quan giả tạo.','Số trên nút là tuần cần đoán. Tuần cuối trong khung phải đứng ngay trước nó.',{window:3})),
    step('Trượt một bước','Dùng bình quân đều ba tuần. Khi đổi dự báo từ T7 sang T8, số bán T7 đã có. Cần loại thêm một số để không đổi chiều dài cửa sổ.','Vẽ hai khung T4–T6 và T5–T7. Tô hai số dùng chung rồi gạch số vừa bị đẩy ra.',
     quiz('Khi đổi đích từ T7 sang T8 với độ dài 3, phép cập nhật tổng nào đúng?','Bớt số T4 rồi cộng T7','Bớt số T5 rồi cộng T8','Giữ cả T4 rồi cộng T7','Tổng cũ dùng T4, T5, T6. Tổng mới cần T5, T6, T7 nên phần chung được giữ nguyên.','T8 vẫn chưa kết thúc khi lập dự báo.','Giữ nguyên ba số cũ và thêm T7 sẽ tăng độ dài lên bốn.')),
    step('Suy ngược một tuần','Cho tuần cuối trọng số gấp đôi. Trong ba tuần T4, T5 và T6, giả sử sổ T6 bị mờ. Chỉ còn dự báo T7 bằng 125. Thử xem số T6 phải là bao nhiêu.','Dựng bốn ô bằng nhau. Dành hai ô cho T6, mỗi tuần còn lại một ô. Viết 125 vào vị trí bình quân.',
     set('Đặt đích T7, độ dài 3, chọn “Tuần mới × 2”. Điều chỉnh T6 để dự báo bằng 125.','week6',130,'Tổng sau nhân phải bằng 4 × 125 = 500. T4 và T5 góp 130 + 110 = 240. Hai phần của T6 đóng góp 260 nên T6 là 130 cuốn.','Hệ số cuối bằng 2 nên tổng trọng số là 4. Đổi tổng mục tiêu về giá trị của một phần.',{target:7,window:3,weight:1})),
    step('Mở sổ và giữ dấu','Mở số bán thật sau khi đã tính dự báo. Một sai số dương và một sai số âm có thể triệt tiêu nếu lấy trung bình nguyên dấu.','Vẽ đoạn thẳng đứng đi từ dự báo tới số thật. Ghi dấu cộng nếu điểm thực ở trên dự báo, ghi 0 nếu hai điểm trùng nhau.',
     (i,c)=>{const a=series(c,c.target,c.weight);return calc('Ở tuần '+c.target+' đang chọn, sai số có dấu bằng bao nhiêu cuốn? Làm tròn tới 0,01.',a.error,'cuốn','Lấy số thực '+a.real+' trừ dự báo '+a.total+' / '+a.div+' khi chưa làm tròn. Kết quả '+sign(a.error)+' cuốn.','Đợi mở sổ, rồi lấy số thật trừ dự báo. Tắt chú thích nếu muốn tự kiểm lại.',.005)}),
    step('Chấm công bằng','Bây giờ mở cả sáu tuần T5–T10 để chấm. Mỗi điểm dự báo vẫn chỉ dùng dữ liệu quá khứ của riêng nó. Tắt chú thích để tự cộng độ lớn sai số.','Tạo hai cột sai số của cùng sáu tuần. Đổi âm thành dương trước khi cộng và chia đúng sáu.',
     (i,c)=>{const a=score(c,c.weight);return calc('MAD của “'+modes[c.weight]+'” từ T5 đến T10 bằng bao nhiêu cuốn? Dùng số chưa làm tròn rồi nhập tới 0,01.',a.mad,'cuốn','Tổng độ lớn của sáu sai số là '+fmt(a.missing+a.extra,4)+' cuốn. Chia 6 được MAD ≈ '+fmt(a.mad)+' cuốn.','Dùng đủ 6 tuần. Độ dài cửa sổ là số quan sát mỗi lần dự báo, khác với số tuần được chấm.',.005)}),
    step('Đổi giá sai số','Khôi phục thông số ban đầu. Có ba tuần trong mỗi cửa sổ và số bán T6 bằng 110. Xem điều gì xảy ra khi phí thiếu gấp ba phí dư.','Ghi hai dòng gồm tổng thiếu và tổng dư. Một lần cho hai hệ số bằng nhau, lần kia nhân ba cột thiếu rồi cộng.',
     quiz('Với độ dài 3 và T6 bán 110, phương án được ưu tiên thay đổi ra sao khi chuyển từ MAD sang phí thiếu 3 và dư 1?','Từ trọng số đều sang tuần mới × 2','Từ tuần mới × 2 sang trọng số đều','Trọng số đều tối ưu ở cả hai tiêu chí','MAD của cách đều là 21,67 và cách gấp đôi là 22,08. Phí tương ứng bằng 350 và 342,5. Cách thứ hai bị lệch nhiều hơn một chút nhưng giảm phần thiếu đắt tiền.','Kiểm hai giá trị MAD ở cùng cửa sổ 3. Với giá dư và thiếu bằng nhau, cách đều có lợi thế.','Tổng độ lớn chỉ phù hợp khi đơn giá hai phía như nhau. Hãy tách riêng thiếu và dư.'))
   ],scene
 })
}
// 4. The same design is viewed as a cross section, a matrix and an acceptance table.
{
 const needs=['Dễ mang','Gáy bền','Viết sát gáy'],dims=['Khối lượng','Độ bền gập','Góc mở'],units=['g','chu kỳ','°'];
 const prototypes=[[260,700,165],[295,1000,150],[280,900,168]],goals=['≤ 300 g','≥ 800 chu kỳ','≥ 160°'];
 const names=['Mẫu A','Mẫu B','Mẫu C'];
 const scores=c=>{
   const w=[c.rank,3,2],rel=[[9,1,0],[1,9,3],[0,[1,3,9][c.link],9]];
   const cols=seq(3,k=>add(w.map((a,j)=>a*rel[j][k]))),sum=add(cols);
   return {w,rel,cols,sum,pref:cols.map(v=>v/sum)}
 };
 const valid=[z=>z<=300,z=>z>=800,z=>z>=160];
 const col=k=>303+128*k,yy=k=>254+k*57;
 const colour=[sea,teal,plum],tints=[sky,mint,lilac];
 function binding(c,t,lab,i){
   const item=prototypes[c.model],theta=item[2],q=map(t,.035,.89);
   const a=(i===4?mix(94,theta,q):mix(42,theta,q))*Math.PI/360;
   const cx=242,cy=292;
   let svg=box(22,67,438,344,white)+box(472,67,346,344,cream);
   svg+=l(40,97,names[c.model]+' · mặt cắt',18,ink,690)+r(440,97,'200 trang',17,stone);
   svg+=v(cx,116,317,steel,1.3,dash);
   for(let z of [-1,1]){
     const start=[cx+z*4,cy],delta=[Math.sin(a)*z,-Math.cos(a)],norm=[Math.cos(a)*z,Math.sin(a)];
     const P=(u,d)=>[start[0]+delta[0]*u+norm[0]*d,start[1]+delta[1]*u+norm[1]*d];
     svg+=polygon([P(0,0),P(172,0),P(172,18),P(0,18)],'#fff4d9',tan,1.5);
     for(let j=1;j<=4;j++)svg+=line(...P(1,3.6*j),...P(172,3.6*j),'#d0b27b',1.4);
     svg+=line(...P(0,20),...P(180,20),dark,6.2);
     svg+=line(...P(5,-1),...P(169,-1),teal,2);
     if(lab&&i===4)svg+=line(...P(10,-4),...P(162,-4),coloursafe(c.model),2.5,dash)
   }
   const u=69,xa=u*Math.sin(a),ya=u*Math.cos(a);
   svg+=path('M'+(cx-xa)+' '+(cy-ya)+'A'+u+' '+u+' 0 0 1 '+(cx+xa)+' '+(cy-ya),plum,2.7);
   svg+=dot(cx,cy,9,plum,white,2)+path('M'+(cx-8)+' '+(cy+16)+'q8 11 16 0',dark,6.3);
   svg+=row(cx-27,182,54,29,7,white)+m(cx,204,fmt(360*a/Math.PI,0)+'°',21,plum,740);
   if(lab)svg+=v(cx,321,339,plum,1.8)+m(cx,359,'Gáy',17,plum,660)+m(cx,391,'Góc giữa hai mặt trang',17,stone,570);
   svg+=l(492,99,'Ba yêu cầu của quầy',18,ink,720);
   for(let k=0;k<3;k++){
     const y=133+87*k,ok=valid[k](item[k]);
     svg+=l(492,y,dims[k],17,colour[k],720)+r(794,y,goals[k],17,stone,590);
     svg+=row(491,y+12,305,42,8,ok?fog:rose);
     if(i===4){
        if(ok)svg+=tick(511,y+33,8);else svg+=cross(511,y+33,7);
        svg+=l(534,y+39,ok?'Đạt':'Chưa đạt',17,ok?teal:brick,680)
     }else svg+=l(506,y+39,needs[k],17,stone,620);
     svg+=r(783,y+39,item[k]+(k===2?'':' ')+units[k],18,ink,720)
   }
   svg+=h(24,815,424);
   svg+=range(3,j=>choose(24+146*j,446,132,names[j],'model',j,c.model===j,teal));
   svg+=r(809,461,'Các số trên phiếu là dữ liệu giả định',16,stone)+r(809,487,'Góc vẽ đổi dần tới số trên phiếu',16,stone);
   return svg
 }
 const coloursafe=z=>z===2?teal:brick;
 const signSymbol=(x,y,s,col)=>dot(x,y,13,white,col,1.6)+m(x,y+6,s,18,col,720);
 const tapCell=(k,content)=>touch('focus',k,content);
 function grid(i,c,t,lab){
    const a=scores(c),k=c.focus,x=col(k),w=a.w,p=a.rel,jump=map(t,.02,.86);
    let svg=box(21,66,594,438,white)+box(627,66,191,438,cream);
    const gx=col(1);
    svg+=polygon([[254,177],[gx,81],[608,177]],cream,wire,1.5);
    svg+=line(366,177,497,116,wire,1.6)+line(497,177,366,116,wire,1.6);
    
    svg+=fade(.32+.68*jump,signSymbol(365,155,'−',brick)+signSymbol(497,155,'−',brick)+signSymbol(431,115,'?',stone));
    svg+=l(37,96,'Tiếng nói khách',18,ink,720)+l(37,124,'1 yếu  ·  3 vừa',16,stone)+l(37,151,'9 mạnh  ·  0 trống',16,stone);
    svg+=l(39,202,'Nhu cầu',17,stone,620)+m(198,202,'Điểm',16,stone,620);
    svg+=row(x-58,177,116,280,10,tints[k],colour[k],1.6);
    svg+=range(3,j=>fade(map(t,.18*j,.42+.18*j),arr(220,yy(j),x-28,yy(j),tan,1.7,8,dash)));
    for(let z=0;z<3;z++){
      const xx=col(z),cc=colour[z];
      svg+=tapCell(z,m(xx,201,dims[z],16,z===k?cc:stone,690)+m(xx,222,['↓ g','↑ chu kỳ','↑ độ'][z],15,z===k?cc:stone,680)+hit(xx-56,178,112,48));
      for(let j=0;j<3;j++){
         const amount=p[j][z],y=yy(j);
         if(z===0){
           svg+=h(34,601,y+28,wire,1.1)+l(39,y+6,needs[j],17,ink,640);
           svg+=dot(198,y,16,j===0?gold:cream,j===0?tan:wire,1.5)+m(198,y+6,w[j],18,j===0?tan:ink,700);
         }
         
         let sym=amount===9?dot(xx,y,18,cc,white,1.5)+m(xx,y+6,9,18,white,730)
            :amount===3?row(xx-16,y-16,32,32,6,white,cc,2.2)+m(xx,y+6,3,18,cc,710)
            :amount===1?polygon([[xx-17,y],[xx,y-17],[xx+17,y],[xx,y+17]],white,cc,1.7)+m(xx,y+6,1,17,cc,650)
            :row(xx-18,y-12,36,24,4,z===k?tints[z]:white)+m(xx,y+6,'–',18,stone);
         svg+=tapCell(z,sym+hit(xx-36,y-22,72,44))
      }
      svg+=tapCell(z,m(xx,424,a.cols[z],19,cc,740)+m(xx,450,lab?pct(a.pref[z],1):'?',17,cc,670));
    }
    svg+=l(39,424,'Điểm kỹ thuật',17,ink,700)+l(39,450,'Trong tổng '+a.sum,16,stone);
    svg+=l(39,484,'Điểm dễ mang',16,stone)+range(5,j=>choose(173+87*j,460,75,''+(j+1),'rank',j+1,c.rank===j+1,tan,16));
    svg+=m(722,96,'Cột đang chọn',16,stone,590)+m(722,123,dims[k],19,colour[k],730);
    for(let j=0;j<3;j++){
      const y=160+42*j,f=map(t,.17*j,.43+.17*j);
      svg+=fade(.18+.82*f,l(642,y,w[j]+' × '+p[j][k],18,ink,640)+r(798,y,'= '+w[j]*p[j][k],18,colour[k],720))
    }
    svg+=h(644,800,260)+l(644,289,'Cộng',17,ink,650)+r(798,289,a.cols[k],21,colour[k],770);
    svg+=ribbon(644,307,156,a.cols[k]*jump,a.sum,dim,colour[k]);
    svg+=m(723,353,'Ô viết sát gáy',16,stone,630)+m(723,376,'và độ bền gập',16,stone,630);
    svg+=range(3,j=>choose(642+55*j,390,50,String([1,3,9][j]),'link',j,j===c.link,teal));
    svg+=glow(col(1),yy(2),23,teal)+m(723,461,'Dấu − trên mái',16,brick,660)+m(723,484,'cảnh báo xung đột',15,stone,610);
    return svg
 }
 function scene(i,c,t,lab){
    const a=scores(c),k=c.focus;
    let svg=title(['Mở cuốn mẫu','Ghép đúng hàng và cột','Từ ô đến điểm ưu tiên','Đổi một đánh giá','Kiểm từng điều kiện bắt buộc'][i],'QFD  ·  sổ học kỳ');
    svg+=i===0||i===4?binding(c,t,lab,i):grid(i,c,t,lab);
    const look=[
      'Lời “dễ mang” trở thành khối lượng đo bằng g khi mọi cuốn có cùng 200 trang. Tương tự, ghi số chu kỳ gập tới giới hạn theo cùng phép thử và đo góc mở theo cùng quy ước.',
      'Mỗi hàng trả lời khách cần gì, mỗi cột là một đặc tính đo được. Bấm tiêu đề hoặc ô để soi cả cột. Gạch ngang trong thân bảng có giá trị **0**. Trên mái, dấu trừ đánh dấu khả năng xung đột giữa hai mục tiêu liền kề. Dấu hỏi là chưa kết luận.',
      'Cột **'+dims[k]+'** được '+a.cols[k]+' trong tổng '+a.sum+' điểm. Đặc tính đó có đơn vị '+units[k]+', nhưng mức ưu tiên chỉ là tỷ trọng điểm. Không thay số điểm cho mục tiêu kỹ thuật.',
      'Mức liên hệ ở ô khoanh tròn là **'+[1,3,9][c.link]+'**. Thay nhận định ở đúng ô đó rồi xem điểm của từng cột. Tỷ trọng của các cột khác cũng đổi vì mẫu số chung đổi.',
      'Kiểm từng ngưỡng trên cùng một mẫu. Điểm QFD giúp chọn nơi dành công sức thiết kế. Điểm cao ở một cột không bù được việc mẫu bỏ lỡ một điều kiện bắt buộc.'
    ][i];
    return {svg,look}
 }
 problem(4,1,[6,7],{
   label:'Từ cuốn sổ đến ngôi nhà chất lượng',
   goal:'Biến “nhẹ mà bền” thành ba đặc tính có thể đo. Tự tính ưu tiên trong **ma trận QFD**, đổi trọng số và kiểm ba mẫu giả định.',
   limit:'Mô hình giả định ba nhu cầu, ba đặc tính và cùng số trang. Các mức 0, 1, 3, 9 là điểm quan hệ do nhóm giả định. Dấu trên mái chỉ gợi ý cần kiểm tra. Gáy sách được giản lược thành một khớp, hình minh họa không dự đoán độ bền vật liệu.',
   source:'Nối mục 4.1 và 4.2 với tài liệu QFD của UT Rio Grande Valley và Michigan State University. Mục tiêu khối lượng, độ bền gập và góc mở chỉ dùng cho bài này.',
   preview:[2,{focus:1,rank:4,link:1}],
   controls:[['rank','Mức quan trọng của dễ mang',1,5,1,4,'điểm'],['focus','Đặc tính cần soi',dims,1],['link','Liên hệ viết sát gáy với độ bền gập',['Yếu · 1','Vừa · 3','Mạnh · 9'],0],['model','Sổ đối chiếu',names,0]],
   sketch:{phase:2,values:{rank:4,focus:0,link:0,model:0},pins:[['Ô dễ mang với khối lượng',col(0),yy(0),21],['Ô gáy bền với khối lượng',col(0),yy(1),21],['Ô viết sát gáy với khối lượng',col(0),yy(2),21],['Tổng điểm của cột vừa dựng',col(0),424,18]]},
   steps:[
     step('Nhìn mẫu trước','Mở một cuốn và nhìn góc tạo bởi hai mặt trang. So với hai cuốn còn lại. Góc mở mới chỉ đại diện một phần cho nhu cầu viết sát gáy.','Dựng mặt cắt của hai trang gặp nhau ở gáy. Đánh dấu cung góc mở và viết riêng một đại lượng phải đo bằng cân.',
      quiz('Nội dung nào là đặc tính đo được, nằm ở đầu cột kỹ thuật?','Khối lượng của sổ 200 trang, tính bằng g','Mong muốn mang sổ đi học dễ dàng','Điểm 4 do khách xếp cho nhu cầu dễ mang','Khối lượng có đơn vị đo. Quy định số trang giúp so các cuốn cùng điều kiện. Nhu cầu và tầm quan trọng của nó nằm ở hàng.','Dễ mang là lời của người dùng. Cần thêm một đại lượng và cách kiểm tra.','Điểm quan trọng cho biết người dùng ưu tiên ra sao, không phải phép đo trên vật.')),
     step('Ghép nhu cầu','Tô một cột bằng cách bấm vào tên của nó. Đối chiếu từng hàng với đặc tính này. Số trong thân là mức liên hệ, còn cột điểm ở lề trái là ưu tiên của khách.','Vẽ ba hàng và ba cột. Đi từ hàng viết sát gáy sang phải tới ô liên hệ mạnh 9 với góc mở.',
      set('Chọn cột thể hiện trực tiếp độ mở của hai trang bằng số đo hình học.','focus',2,'Góc mở được xác định bằng độ. Khối lượng dùng g, độ bền gập dùng số chu kỳ theo phép thử đã chọn.','Nhìn lại cung vẽ tại gáy của mẫu và đơn vị ghi dưới tiêu đề cột.')),
     step('Tính điểm và tỷ trọng','Ở mỗi hàng, nhân mức quan trọng với điểm liên hệ của ô vừa chọn. Cộng dọc cột. Để chuẩn hóa, chia cho tổng của cả ba cột.','Vẽ lại một cột, ghi ba phép nhân ở lề, cộng lại và đặt tổng cả ba cột ở mẫu số.',
      (i,c)=>{const a=scores(c),k=c.focus;return calc('Cột '+dims[k].toLowerCase()+' chiếm bao nhiêu phần trăm tổng điểm? Làm tròn đến 0,1%.',a.pref[k]*100,'%','Ba tích là '+a.w.map((w,j)=>w*a.rel[j][k]).join(', ')+'. Tổng điểm cột là '+a.cols[k]+'. Chia cho '+a.sum+' rồi nhân 100 được '+pct(a.pref[k],1)+'.','Dùng tổng của ba điểm kỹ thuật trước khi làm tròn, không chia cho tổng điểm quan trọng ở lề trái.',.05001)}),
     step('Tìm điểm đổi thứ hạng','Nhóm chấm khác nhau về liên hệ giữa viết sát gáy và độ bền gập. Với đánh giá yếu, thay mức quan trọng của dễ mang từ thấp lên cao.','Gọi điểm dễ mang là w. Viết hai đường điểm kỹ thuật theo w, tìm giá trị nguyên đầu tiên làm khối lượng đứng trên độ bền.',
      set('Chọn liên hệ yếu 1. Tìm điểm dễ mang nhỏ nhất để khối lượng vượt điểm độ bền gập.','rank',4,'Khối lượng có 9w + 3. Độ bền gập có w + 27 + 2. Chênh lệch là 8w − 26, dương khi w lớn hơn 3,25. Điểm nguyên đầu tiên là 4.','Giảm một nấc nữa và kiểm xem khối lượng có còn đứng trên độ bền hay không.',{link:0})),
     step('Kiểm mẫu nào đạt','Quầy cần mẫu không quá 300 g, chịu được ít nhất 800 chu kỳ gập và mở ít nhất 160°. Tự kiểm từng dòng rồi đổi mẫu.','Vẽ ba cột A, B, C. Đánh dấu đạt hoặc trượt từng điều kiện, chỉ khoanh mẫu đủ cả ba dấu đạt.',
      set('Chọn mẫu đáp ứng đồng thời cả ba yêu cầu bắt buộc.','model',2,'A chỉ chịu 700 chu kỳ, B chỉ mở 150°. C nặng 280 g, chịu 900 chu kỳ và mở 168°, đạt cả ba. Còn cần thử với người dùng để đánh giá trải nghiệm thật.','Một giá trị tốt không bù được một dòng chưa đạt. Kiểm góc mở sau khi kiểm bền gập.'))
   ],scene
 })
}
// 5. The precedence graph and station layout share the same five operation IDs.
{
 const jobs=['A','B','C','D','E'],lengths=[4,4,1,4,1],names=['In ruột','In bìa','Ghép','Đóng gáy','Ghi mã'];
 const colors=[sea,teal,tan,plum,brick];
 const layouts=['AB / CDE','AC / B / DE','A / BC / DE','A / B / CDE'];
 const arcs=[[0,2],[1,2],[2,3],[2,4]],xx=[94,94,258,421,421],yy=[110,188,149,110,188];
 const barX=f=>129+50*f,barY=k=>295+50*k;
 const plan=c=>{
  const slots=layouts[c.layout].split(' / '),work=slots.map(a=>[...a].map(v=>jobs.indexOf(v)));
  const loads=work.map(ids=>add(ids.map(k=>lengths[k]))),long=Math.max(...loads);
  const order=slots.join(''),bad=arcs.map(([a,b])=>order.indexOf(jobs[a])>order.indexOf(jobs[b]));
  const n=loads.length,ct=420/c.demand,max=Math.floor(420/long),lower=Math.ceil(14*c.demand/420-1e-9);
  const ok=!bad.some(Boolean)&&c.demand<=max;
  return {work,loads,long,bad,n,ct,max,lower,ok}
 };
 const drag=(p,c,i)=>within(p,285,266,686,438)?q=>({demand:420/Math.max(3.5,(q.x-129)/50)}):null;
 const graph=(a,t,lab)=>{
   let svg=box(22,65,475,166,white);
   for(let j=0;j<4;j++){
      const [k,z]=arcs[j],s=xx[k]+56,x=xx[z]-59,y0=yy[k]+(k===2?(z===3?-8:8):0),y1=yy[z]+(z===2?(k===0?-8:8):0),bad=a.bad[j],cc=bad?brick:steel,f=map(t,.03+(j>1?.25:0),.5+(j>1?.29:0));
      svg+=arr(s,y0,x,y1,cc,2.5,9,bad?dash:'')+fade(1-map(f,.75,1),mark(mix(s,x,f),mix(y0,y1,f),bad?brick:teal,4.8));
      if(bad)svg+=cross((s+x)/2,(y0+y1)/2-20,7,brick)
   }
   for(let k=0;k<5;k++){
      const x=xx[k],y=yy[k],bad=a.bad.some((v,j)=>v&&arcs[j].includes(k));
      svg+=box(x-54,y-29,108,58,bad?rose:cream,bad?brick:wire,9,bad?2.3:1.4);
      svg+=m(x,y-5,names[k],16,ink,650)+m(x,y+18,jobs[k]+' · '+lengths[k]+'′',17,colors[k],750);
   }
   if(lab)svg+=m(258,215,'Mũi tên chỉ thứ tự bắt buộc',15,stone);
   return svg
 };
 function station(a,c,t,i,lab){
   let svg=box(22,242,796,200,white);
   const target=barX(a.ct),cursor=map(t,.15,.94);
   svg+=l(38,270,'Trạm',17,stone,620);
   for(let u=0;u<=10;u++){
      const x=barX(u);
      svg+=v(x,278,418,u?dim:steel,1.3,u?dash:'')+m(x,268,u,15,stone);
   }
   svg+=l(666,268,'phút',16,stone)+r(797,268,'Tải',16,ink,680);
   for(let j=0;j<3;j++){
     const y=barY(j);
     if(j>=a.n){svg+=r(794,y+6,'–',17,stone)+h(128,658,y,dim,1.3,dash)+m(73,y+6,'Trống',15,stone,500);continue}
     const load=a.loads[j],over=load>a.ct+1e-9;
     svg+=m(69,y+7,j+1,19,ink,700)+row(129,y-19,50*a.ct,38,5,ice);
     let start=0;
     for(let id of a.work[j]){
       const w=50*lengths[id]-3,x=barX(start),cc=colors[id];
       const f=cap((cursor*a.long-start)/lengths[id]);
       svg+=row(x+1,y-16,w,32,5,cream,cc,1.2)+row(x+1,y-16,w*f,32,5,cc);
       const half=lengths[id]>1?27:12;
       if(f>.5-half/w&&f<.5+half/w)svg+=row(x+1+w/2-half,y-11,half*2,22,4,f>.5?cc:cream);
       svg+=m(x+1+w/2,y+6,jobs[id]+(lab&&lengths[id]>1?'  ·  4':''),17,f>.5?white:cc,750);
       start+=lengths[id];
     }
     svg+=r(798,y+6,load+' phút',17,over?brick:dark,700);
     if(over)svg+=cross(704,y,6);else svg+=tick(704,y,7)
   }
   svg+=range(3,j=>{const y=barY(j);return (a.loads[j]>a.ct?v(target,y-23,y-12,ink,2.3)+v(target,y+12,y+24,ink,2.3):v(target,y-23,y+24,ink,2.3,dash))})+polygon([[target-8,277],[target+8,277],[target,285]],ink,ink,1.2);
   svg+=m(410,435,'Kéo vạch chu kỳ để đổi mục tiêu',15,stone,590);
   return svg
 }
 function scene(i,c,t,lab){
   const a=plan(c),target=fmt(a.ct,2),capacity=fmt(a.max),extra=a.n*a.ct-14;
   const status=a.bad.some(Boolean)?'C đứng trước B':a.ok?'Xếp được':'Quá tải';
   let svg=title(['Hai đường gặp ở C','Một chu kỳ dài bao lâu?','Cận dưới chưa phải đáp án','Kiểm trạm và kiểm thứ tự','Nhanh nhất được bao nhiêu?','So hai mẫu số hiệu suất'][i],'420 phút hữu ích  ·  '+c.demand+' cuốn');
   svg+=graph(a,t,lab)+box(510,65,308,166,cream)+l(526,94,'Đổi cách xếp',17,ink,680)+r(801,94,'/ ngăn trạm',15,stone);
   svg+=range(4,j=>choose(524+(j%2)*144,109+Math.floor(j/2)*55,136,layouts[j],'layout',j,c.layout===j,teal,16));
   svg+=station(a,c,t,i,lab);
   svg+=groupBox(22,451,230,'Chu kỳ mục tiêu',target+' phút',sea,sky);
   if(i<4)svg+=groupBox(261,451,268,'Cận dưới từ 14 phút',a.lower+' trạm',plum,lilac)+groupBox(538,451,280,'Phương án hiện tại',status,a.ok?teal:brick,a.ok?mint:rose);
   if(i===4)svg+=groupBox(261,451,268,'Tải lớn nhất',a.long+' phút',plum,lilac)+groupBox(538,451,280,'Tối đa lúc ổn định',a.bad.some(Boolean)?'Sửa thứ tự trước':capacity+' cuốn',a.ok?teal:brick,a.ok?mint:rose);
   if(i===5)svg+=groupBox(261,451,268,'Theo chu kỳ mục tiêu',a.ok?pct(14/(a.n*a.ct),1):status,a.ok?plum:brick,a.ok?lilac:rose)+groupBox(538,451,280,'Theo tải lớn nhất',a.bad.some(Boolean)?'Sửa thứ tự trước':pct(14/(a.n*a.long),1),teal,mint);
   const look=[
     'In ruột A và in bìa B phải xong mới ghép C. Đóng gáy D và ghi mã E đều cần C. Cùng một trạm vẫn phải làm theo thứ tự chữ viết. Dấu × trên sơ đồ chỉ quan hệ đang bị vi phạm.',
     'Lấy {{420 / '+c.demand+' ≈ '+target+' phút mỗi cuốn}}. Vạch đứng là chu kỳ mục tiêu. Các trạm cùng chạy một nhịp trên **các cuốn khác nhau**. Các thanh tô đến cuối nhịp dài nhất của cách xếp, kể cả khi nó quá chậm.',
     'Tổng 14 phút công cho một cuốn. Nếu chỉ chia tổng cho chu kỳ rồi làm tròn lên, được **'+a.lower+' trạm**. Vẫn phải xét A, B và D, mỗi việc dài 4 phút và không được chia nhỏ.',
     'Đọc cả hai phần. '+(a.bad.some(Boolean)?'C đang đứng trước B. Dù các thanh có vừa vạch, thứ tự này vẫn không thể thực hiện.':a.ok?'Tất cả trạm nằm trong giới hạn thời gian và giữ thứ tự bắt buộc.':'Các mũi tên đúng chiều nhưng có trạm vượt thời gian cho phép.')+' Nếu một việc đã dài hơn chu kỳ, tăng số trạm nối tiếp cũng chưa đủ.',
     'Khi thứ tự hợp lệ, tải lớn nhất khống chế nhịp nhanh nhất. '+(a.bad.some(Boolean)?'Phải chuyển B lên trước C rồi mới chia thời gian.':'Lấy phần nguyên của 420 / '+a.long+' được **'+capacity+' cuốn**. Giả sử chuyền đã chạy ổn định suốt 420 phút.'),
     a.ok?'Tổng nhàn theo mục tiêu bằng '+a.n+' × '+target+' − 14 ≈ **'+fmt(extra)+' phút-trạm**. Theo nhịp nhanh nhất, mẫu số là '+a.n+' × '+a.long+' phút-trạm. Tính từ chu kỳ chưa làm tròn.':'Cách xếp chưa thỏa cả thời gian và thứ tự. Không coi tỷ lệ tính trên một lịch không khả thi là hiệu suất đạt được.'
   ][i];
   return {svg,look}
 }
 problem(5,3,[0,8],{
   label:'Vì sao hai trạm chưa đủ?',
   goal:'Dựng sơ đồ trước sau của năm việc. Thử xếp trạm, kiểm tải từng trạm rồi tìm mức chạy ổn định. Tự chứng minh khi nào cận dưới không đạt được.',
   limit:'Mỗi trạm có một người. Mỗi việc không chia nhỏ, không lặp hay làm song song trên một trạm. Nhịp chung, đã chạy ổn định, không tính khởi động hoặc thời gian chuyển. Bốn cách xếp là các phương án để thử.',
   source:'Mục 5.3 và mô hình cân bằng chuyền của University of Iowa. Bài toán dùng thời gian và quan hệ tự đặt. Cận dưới từ tổng phút công cần được kiểm lại bằng cấu trúc các công việc.',
   preview:[3,{demand:60,layout:2},1],
   controls:[['demand','Mục tiêu trong 420 phút',40,120,4,60,'cuốn'],['layout','Cách phân trạm',layouts,0]],
   sketch:{phase:3,values:{demand:60,layout:2},connect:false,pins:[
     ['Tâm khối A trên thanh trạm 1',barX(2),barY(0),19],['Tâm khối B trên trạm 2',barX(2),barY(1),19],['Tâm việc C đứng ngay sau B',barX(4.5),barY(1),19],['Tâm việc E đứng ngay sau D',barX(4.5),barY(2),19]]},
   drag,point:atCursor(drag),
   steps:[
    step('Đọc cung trước sau','Hai việc in có thể làm theo một trong hai thứ tự. Cả hai phải xong trước khi ghép. Trạm có thể làm nhiều việc nếu còn kịp và không đảo quan hệ.','Vẽ A, B ở trái, C ở giữa, D, E ở phải. Nối bốn cung, rồi đánh dấu một cách xếp làm ngược cung.',
     set('Chọn cách xếp để riêng quan hệ B trước C bị vi phạm.','layout',1,'Trong AC / B / DE, trạm 1 đã ghép C khi bìa B chưa in. Những cung đi từ A và từ C tới hai việc cuối vẫn đúng.','Nhìn chữ C so với chữ B, kể cả khi chúng ở hai trạm khác nhau.')),
    step('Dựng chu kỳ','Đổi mục tiêu rồi nhìn vạch đứng. Một cuốn có thể nằm trên chuyền lâu hơn một chu kỳ. Nhịp là khoảng giữa hai lần ra hàng liên tiếp khi đã chạy đều.','Đặt vạch chung ở 420 chia cho nhu cầu. Vẽ thanh dài nhất trước khi điền các việc còn lại.',
     (i,c)=>calc('Với '+c.demand+' cuốn trong 420 phút hữu ích, chu kỳ cần đáp ứng bằng bao nhiêu phút mỗi cuốn? Làm tròn đến 0,01.',420/c.demand,'phút','Lấy 420 phút chia cho '+c.demand+' cuốn, được '+fmt(420/c.demand)+' phút mỗi cuốn. Tải từng trạm không được vượt ngưỡng này.','Chưa chia cho số trạm. Toàn tuyến phải ra đủ số cuốn trong cùng 420 phút.',.005)),
    step('Bác bỏ cận hai','Đặt 60 cuốn. Chu kỳ mục tiêu là 7 phút. Tổng 14 phút công cho phép hy vọng hai trạm. Hãy tách riêng ba việc dài 4 phút trước.','Vẽ hai ô dài 7. Thử xếp ba thanh dài 4 mà không cắt thanh nào, rồi dựng một cách xếp ba ô.',
     quiz('Để đạt 60 cuốn, số trạm ít nhất là bao nhiêu nếu có thể tự chọn cách ghép hợp lệ?','3 trạm','2 trạm','4 trạm','Ba việc 4 phút cần ba trạm khác nhau vì 4 + 4 vượt 7. Xếp A / BC / DE có tải 4, 5, 5 nên ba trạm là đủ.','Cận 14 / 7 chưa kể việc không chia được. Hai ô chỉ nhận được hai trong ba việc dài.','Ba ô nhận được cả năm việc khi ghép BC và DE đúng thứ tự.')),
    step('Xếp thử','Đẩy mục tiêu lên 84 cuốn. Phải so cả sơ đồ lẫn tải từng thanh. Đừng chấp nhận một phương án chỉ vì không thấy trạm quá tải.','Dựng tâm các việc trên thanh tải. Đối chiếu thứ tự B, C rồi thử đưa C xuống trạm cuối.',
     set('Đặt 84 cuốn và chọn cách xếp hợp lệ trong bốn phương án.','layout',2,'A / BC / DE có tải 4, 5 và 5, phù hợp với 420 / 84 = 5. AC / B / DE có tải tương tự nhưng đảo thứ tự B và C. Hai cách khác đều có trạm vượt 5.','Xem dấu × trong cả sơ đồ trước sau lẫn phần thanh tải.',{demand:84})),
    step('Tìm mức tối đa','Chọn A / B / CDE. Giữ nguyên cách xếp, kéo vạch chu kỳ sang trái để tăng sản lượng. Dừng khi vạch vừa khớp tải lớn nhất.','Đánh dấu điểm kết thúc của từng trạm và dựng một đường thẳng qua điểm xa nhất.',
     set('Đặt A / B / CDE. Tìm mục tiêu lớn nhất đạt được trên thước hiện tại.','demand',68,'Tải 4, 4, 6 cho nhịp nhanh nhất 6 phút, tương ứng 70 cuốn. Thước tăng từng 4 cuốn nên mốc cao nhất vẫn đạt là 68. Mốc kế tiếp 72 đòi chạy nhanh hơn 6 phút.','Sản lượng thật có thể nằm giữa hai mốc của thước. Tránh làm tròn lên quá khả năng.',{layout:3})),
    step('Đọc hiệu suất','Đưa về A / BC / DE và 60 cuốn. Tính phần thời gian bận nếu giữ nhịp theo đơn trước, sau đó nếu chạy nhanh nhất.','Viết cùng một tử 14, lần lượt dùng 3 × 7 và 3 × 5 làm mẫu. Khoanh thời gian nhàn đổi dù từng việc giữ nguyên.',
     calc('Với A / BC / DE và 60 cuốn, hiệu suất theo chu kỳ mục tiêu là bao nhiêu phần trăm? Làm tròn đến 0,1%.',100*14/21,'%','Chu kỳ mục tiêu bằng 420 / 60 = 7. Hiệu suất là 14 / (3 × 7) ≈ 66,7%. Nếu lấy tải lớn nhất 5 làm chu kỳ, hiệu suất là 14 / 15 ≈ 93,3%.','Dùng nhịp đáp ứng 60 cuốn, không lấy ngay thanh dài nhất làm mẫu.',.05001))
   ],scene
 })
}
// 6. Every curve keeps the same axes, including the extrapolated part of B.
{
 const x=q=>83+2.52*q,y=v=>378-.022*v;
 const cost=(v,q)=>v?1800+16*q:400+30*q;
 const unit=[30,16],fixed=[400,1800],cols=[sea,plum],methods=['Máy A','Máy B'];
 const result=c=>{
   const Q=c.qty,p=c.price,t=c.machine,h=c.capB;
   const sales=Q*p,tc=cost(t,Q),margin=sales-tc,be=fixed[t]/(p-unit[t]),target=(3000+fixed[t])/(p-unit[t]);
   const valid=t===0||Q<=h,best=Q>100&&Q<=h?'B':Q===100&&Q<=h?'Bằng nhau':'A';
   return {Q,p,t,h,sales,tc,margin,be,target,valid,best}
 };
 const drag=(p,c,i)=>within(p,72,99,598,406)?q=>({qty:(q.x-83)/2.52}):null;
 const plot=(i,c,t,lab)=>{
   const a=result(c),v0=a.Q>=80?0:200,move=map(t,0,.94),probe=mix(v0,a.Q,move),xq=x(probe),xend=x(a.h);
   let svg=box(21,66,583,350,white)+box(616,66,202,350,cream);
   svg+=l(38,91,'Nghìn đồng',16,stone,610);
   svg+=h(195,228,86,teal,3.3)+l(237,92,'Thu',16,teal,600)+h(317,349,86,sea,3.3)+l(358,92,'Chi A',16,sea,600)+h(447,479,86,plum,3.3)+l(488,92,'Chi B',16,plum,600);
   if(a.h<200)svg+=row(xend,106,x(200)-xend,272,0,rose);
   for(let v0=0;v0<=12000;v0+=2000){
      svg+=r(72,y(v0)+5,fmt(v0),15,stone)+h(83,587,y(v0),v0?dim:stone,v0?1:1.6,v0?dash:'')
   }
   for(let q=0;q<=200;q+=40){
      const xx=x(q);
      svg+=v(xx,108,378,q?dim:stone,q?1:1.6,q?dash:'')+m(xx,402,q,15,stone)
   }
   const linePlot=(j,costF,w)=>{
     const max=j===1?a.h:200,col0=j===1?plum:j===0?sea:teal,z=map(t,.04,.86);
     let g=line(x(0),y(costF(0)),x(max),y(costF(max)),col0,1.7);
     if(j===1&&a.h<200)g+=line(x(a.h),y(costF(a.h)),x(200),y(costF(200)),plum,2.1,dash);
     g+=segment(x(0),y(costF(0)),x(max),y(costF(max)),z,col0,w);
     return g
   };
   svg+=linePlot(-1,q=>q*a.p,3.1)+linePlot(0,q=>cost(0,q),a.t===0?4:2.6)+linePlot(1,q=>cost(1,q),a.t===1?4:2.6);
   svg+=v(xend,105,378,brick,1.9,'stroke-dasharray="5 5"');
   const reven=y(probe*a.p),spend=y(cost(a.t,probe));
   svg+=v(xq,106,378,ink,1.3,dash)+v(xq,reven,spend,reven<spend?teal:brick,4.8)+mark(xq,reven,teal,7)+rectPoint(xq,spend,cols[a.t],7);
   if(i===0){
     svg+=glow(x(0),y(fixed[a.t]),10,cols[a.t])+mark(x(0),y(fixed[a.t]),cols[a.t],5.5);
   }else if(i===1||i===4){
     svg+=glow(x(a.be),y(a.be*a.p),11,ink)+diamond(x(a.be),y(a.be*a.p),tan,6.7)
   }else if(i===2||i===3){
     svg+=glow(x(100),y(3400),13,tan)+diamond(x(100),y(3400),tan,6.7);
   }
   svg+=l(633,95,a.valid?'Kế hoạch cuối pha':'Giả định vượt tải',17,ink,690)+l(633,123,'Sản lượng',16,stone)+r(803,123,a.Q+' cuốn',17,ink,680);
   svg+=h(633,801,136)+light(633,164,168,'Thu',fmt(a.sales),teal)+light(633,192,168,'Chi '+(a.t?'B':'A'),fmt(a.tc),cols[a.t]);
   svg+=light(633,220,168,'Lãi',sign(a.margin),a.margin>=0?teal:brick);
   svg+=h(633,801,233)+l(633,259,'Giới hạn B',16,stone)+r(801,259,a.h+' cuốn',16,brick,680);
   svg+=tag(633,276,a.valid?'Trong giới hạn':'Vượt giới hạn',168,a.valid?teal:brick,a.valid?mint:rose,16);
   svg+=l(633,338,'Chi phí thấp hơn',16,stone,650)+r(801,367,lab?(a.best==='Bằng nhau'?a.best:'Máy '+a.best):'?',20,ink,730)+r(801,397,'trong các máy đủ sức',15,stone,580);
   return svg
 };
 function scene(i,c,t,lab){
   const a=result(c),v0=unit[a.t],F=fixed[a.t],be=Math.ceil(a.be),test=Math.ceil(a.target),max=a.t?a.h:200;
   let svg=title(['Chi phí khi chưa bán','Hòa vốn theo máy','Giao điểm của hai chi phí','Có rẻ mà không làm được?','Tính cho số nguyên','Kiểm mục tiêu lãi'][i],'Giá '+a.p+' nghìn đồng mỗi cuốn');
   svg+=plot(i,c,t,lab);
   svg+=range(2,j=>choose(24+110*j,450,101,methods[j],'machine',j,j===a.t,cols[j]));
   if(i===0)svg+=groupBox(253,437,268,'Định phí',fmt(F)+' nghìn',cols[a.t],a.t?lilac:sky)+groupBox(537,437,280,'Biến phí đơn vị',v0+' nghìn mỗi cuốn',tan,gold);
   if(i===1||i===4)svg+=groupBox(253,437,268,'Còn lại mỗi cuốn',(a.p-v0)+' nghìn',teal,fog)+groupBox(537,437,280,'Hòa vốn liên tục',lab?fmt(a.be)+' cuốn':'?',tan,gold);
   if(i===2||i===3)svg+=groupBox(253,437,268,'Chi A trừ chi B',sign(cost(0,a.Q)-cost(1,a.Q))+' nghìn',sea,sky)+groupBox(537,437,280,'B nhận cả đơn?',a.Q<=a.h?'Đủ công suất':'Thiếu '+(a.Q-a.h)+' cuốn',a.Q<=a.h?teal:brick,a.Q<=a.h?mint:rose);
   if(i===5)svg+=groupBox(253,437,268,'Lãi mục tiêu','3.000 nghìn',teal,mint)+groupBox(537,437,280,'Số cuốn cần bán',lab?test+(test>max?' · vượt tải':' · đủ tải'):'?',test>max?brick:teal,test>max?rose:mint);
   const look=[
    'Kéo dọc trục sản lượng. Nét đứng đo chênh thu và chi của máy đang chọn. Tại Q = 0, chi A là **400**, chi B là **1.800** nghìn đồng nếu đã chọn phương án. Bảng phải giữ số ở đích của vạch chạy.',
    'Hình thoi đánh dấu giao của thu và chi máy đang chọn. Mỗi cuốn còn '+(a.p-v0)+' nghìn để bù '+fmt(F)+' nghìn. '+(lab?'Mốc liên tục là **'+fmt(a.be)+' cuốn**.':'Tự chia trước khi bật chú thích.'),
    'Hình thoi chuyển sang nơi **chi A = chi B**. Tại đó có thể đã lãi. Đổi giá bán để thử. Giao điểm hai đường chi không dùng giá bán.',
    'Phần nền hồng nằm ngoài công suất B. Nét đứt chỉ kéo dài công thức để so, không cho phép nhận vượt tải. Mọi khoản ở bảng bên phải sẽ là giả định nếu máy đang chọn không thể làm trọn đơn.',
    'Dùng {{Q₀ = F / (p − v)}}. '+(lab?'Cuốn nguyên đầu tiên không lỗ là **'+be+'**. Tại '+(be-1)+' cuốn còn lỗ '+fmt(F-(be-1)*(a.p-v0))+' nghìn đồng.':'Tìm hai số nguyên nằm hai phía giao điểm.'),
    'Để lãi 3.000 nghìn, trước hết phải bù '+fmt(F)+' nghìn định phí. Sau đó mới kiểm tra số cuốn cần với giới hạn **'+max+' cuốn**. Mô hình yêu cầu chọn duy nhất một máy.'
   ][i];
   return {svg,look}
 }
 problem(6,3,[0,3],{
   label:'Ba đường và hai kiểu giao điểm',
   goal:'Kéo thước qua đồ thị thu chi. Phân biệt lúc **không còn lỗ** với lúc hai máy **tốn chi phí ngang nhau**, rồi kiểm giới hạn công suất trước khi chốt đơn.',
   limit:'Một kỳ và một loại sổ, sản xuất bằng lượng bán. Đơn vị tiền là nghìn đồng. A có định phí 400, biến phí 30 mỗi cuốn, công suất 200. B có định phí 1.800, biến phí 16 và công suất điều chỉnh được. Chỉ chọn một máy. Tất cả chi phí đều tuyến tính trong miền khả thi.',
   source:'Theo mục 6.2–6.4 và đồ thị hòa vốn trong UNETI, OpenStax §3.2. Thông số, giá và đơn hàng minh họa là giả định. Cách xếp lựa chọn chỉ xét chi phí khi cùng đủ khả năng giao.',
   preview:[3,{qty:145,machine:1,capB:120,price:50}],
   controls:[['qty','Sản lượng Q',0,200,1,130,'cuốn'],['machine','Đường chi cần đo',methods,1],['capB','Công suất máy B',80,200,20,160,'cuốn'],['price','Giá bán mỗi cuốn',40,60,5,50,'nghìn']],
   sketch:{phase:2,values:{qty:100,machine:0,price:50,capB:160},connect:false,pins:[
     ['Định phí B trên trục đứng',x(0),y(1800),14],['Giao điểm hai đường chi',x(100),y(3400),13],['Doanh thu khi bán 100 cuốn',x(100),y(5000),13],['Điểm cuối đường chi B hợp lệ',x(160),y(4360),15]]},
   drag,point:atCursor(drag),
   steps:[
    step('Đọc tung độ gốc','Tắt chú thích nếu muốn tự kiểm. Bấm Máy A hoặc Máy B rồi kéo vạch đứng về đầu trục. Cả hai có định phí, còn doanh thu đi qua gốc.','Chấm hai mức chi khi sản lượng bằng 0 rồi thêm chi phí cho 100 cuốn ở mỗi phương án.',
      set('Đặt máy B. Kéo tới lượng bán để chi của B đúng bằng định phí 1.800 nghìn.','qty',0,'Chi B = 1.800 + 16Q. Muốn số tiền chỉ gồm định phí, lượng Q phải bằng 0. Điều kiện là đã chọn máy B và chịu định phí.','Biến phí đơn vị dương. Tìm vị trí biến phí cả kỳ bằng 0.',{machine:1})),
    step('Bù đủ định phí','Chọn một máy và đổi giá bán. Kéo qua giao của đường thu với đường chi của chính máy ấy. Đọc số cuốn trên trục ngang.','Vẽ đường thu từ gốc, đường chi từ định phí. Tô giao của hai đường cùng một phương án.',
      (i,c)=>calc('Tính hòa vốn liên tục của '+methods[c.machine]+' ở giá hiện tại. Làm tròn đến 0,01 cuốn.',result(c).be,'cuốn','Mỗi cuốn đóng góp '+(c.price-unit[c.machine])+' nghìn. Lấy '+fmt(fixed[c.machine])+' chia cho số đó, được '+fmt(result(c).be)+' cuốn.','Dùng giá trừ biến phí đơn vị ở mẫu, chưa làm tròn lên số nguyên.',.005)),
    step('So hai máy','Cả hai cùng có thể làm đơn ở mức công suất B bằng 160 cuốn. Tìm vị trí hai công thức chi cho cùng số tiền. Đổi giá rồi nhìn xem nó có dịch không.','Dựng tam giác biểu diễn chênh lệch định phí và chênh lệch biến phí để tìm lượng giao nhau.',
      set('Đặt công suất B = 160. Kéo đến số cuốn làm chi A và chi B bằng nhau.','qty',100,'Định phí B cao hơn 1.400. Mỗi cuốn B lại ít hơn 14 nghìn biến phí. Cần 1.400 / 14 = 100 cuốn, khi ấy cùng chi 3.400 nghìn.','Chỉ so hai đường chi. Chênh chi A trừ chi B phải bằng 0.',{capB:160})),
    step('Thử ngoài miền','Chọn đơn 140 cuốn nhưng hạ giới hạn B xuống 120. Nét B vẫn được kéo dài vào vùng hồng để chỉ điều tính được trên giấy.','Gạch nét liền của B tại 120. Kẻ thước 140 và phân biệt điểm nằm trong miền với điểm ngoại suy.',
      set('Đặt đơn 140 cuốn, công suất B là 120. Chọn máy làm trọn đơn với chi phí thấp nhất trong các phương án khả thi.','machine',0,'B không thể nhận cả 140 cuốn. Trong hai phương án, chỉ A nhận đủ. Không được ghép máy hay thuê ngoài theo điều kiện đã cho.','Kiểm vùng công suất trước, rồi mới đọc chênh lệch chi phí.',{qty:140,capB:120})),
    step('Làm tròn đúng bên','Giao điểm có thể rơi giữa hai số cuốn nguyên. Kiểm một giá trị ở dưới và một ở trên trước khi trả lời.','Vẽ hai vạch nguyên kề mốc hòa vốn B. Đánh dấu số đầu tiên làm lợi nhuận không âm.',
      set('Đặt giá 50 và máy B. Chọn số cuốn nguyên ít nhất để không lỗ.','qty',53,'Q₀ = 1.800 / (50 − 16) ≈ 52,94. Bán 52 cuốn còn lỗ 32 nghìn, 53 cuốn vừa lãi 2 nghìn.','Muốn không lỗ thì lấy số nguyên nhỏ nhất không thấp hơn ngưỡng.',{price:50,machine:1})),
    step('Kiểm mục tiêu lãi','Xét riêng B ở giá 40, công suất 160. Quầy muốn lãi 3.000 nghìn đồng trong kỳ. Lập bất đẳng thức trước khi hỏi có đủ công suất hay không.','Đặt mức lãi bằng khoảng cách đứng giữa thu và chi. So sản lượng yêu cầu với điểm hết nét liền của B.',
      quiz('Máy B, giá 40 và công suất 160. Có thể lãi 3.000 nghìn ngay trong kỳ này không?','Không, cần bán ít nhất 200 cuốn','Có, bán 125 cuốn là đủ','Có, chỉ cần vượt 75 cuốn','Số cần bán là (1.800 + 3.000) / 24 = 200. Máy chỉ làm 160 nên lãi cao nhất là 160 × 24 − 1.800 = 2.040 nghìn.','125 × 24 chỉ tạo 3.000 nghìn đóng góp trước khi trừ định phí.','75 là mốc hòa vốn, từ đó còn phải tạo thêm khoản lãi mục tiêu.'))
   ],scene
 })
}
// 7. Ledger uses nonnegative on-hand units. Only unfilled waiting orders carry into next month.
{
 const demand=[60,120,60],policies=['Chờ giao','Rút đơn'];
 function ledger(c,mode=c.mode){
   let stock=c.opening,back=0,loss=0,given=0;
   return demand.map((d,j)=>{
      const supply=stock+c.make,need=back+d,issued=Math.min(need,supply);
      const wait=mode?0:need-issued,gone=mode?need-issued:0,end=supply-issued;
      loss+=gone;given+=issued;
      const record={stock,back,d,supply,need,issued,wait,gone,end,balance:end-wait,loss,given};
      stock=end;back=wait;return record
   })
 }
 const pos=(k,side)=>[50+35*(k%10)+424*side,142+46*Math.floor(k/10)];
 const chartX=k=>115+k*144,chartY=s=>206-1.12*s;
 const stripe=(x,y,w,c=stone)=>range(Math.floor(w/9),k=>line(x+9*k,y+9,x+9*k+9,y,c,1.3));
 const ticket=(x,y,active,prior,voided,marked)=>{
   let g=row(x-14,y-17,28,34,4,active?mint:voided?dim:prior?rose:white,active?teal:prior?brick:steel,1.5);
   g+=h(x-8,x+8,y-7,active?teal:prior?brick:stone,1.4);
   if(active)g+=tick(x,y+5,7);
   else if(voided)g+=cross(x,y+4,7,stone);
   else if(marked)g+=m(x,y+10,'!',17,brick,740);else g+=h(x-8,x+5,y+4,steel,1.3,dash);
   return g
 };
 function match(a,c,t,lab){
    const n=a.issued/10,topen=cap(t/.93),now=n*topen,j=Math.floor(now),f=now-j,final=topen>=1;
    let svg=box(22,66,373,216,white)+box(446,66,372,216,white);
    svg+=l(39,96,'Sẵn giao',19,teal,700)+r(380,96,a.stock+' + '+c.make+' = '+a.supply,18,ink,710);
    svg+=l(462,96,'Cần giao',19,plum,700)+r(802,96,a.back+' + '+a.d+' = '+a.need,18,ink,710);
    svg+=h(38,380,107)+h(461,802,107)+arr(408,166,435,166,dark,3.2,10);
    for(let k=0;k<20;k++){
      const [x,y]=pos(k,0),[u,z]=pos(k,1);
      if(k<a.supply/10)svg+=k<j||(!final&&k===j&&f>.04)?row(x-12,y-16,24,32,5,ice,wire,1.3,dash):book(x,y,.79,k<a.stock/10?sea:teal);
      if(k<a.need/10)svg+=ticket(u,z,k<j,k<a.back/10,final&&c.mode===1&&k>=j,final&&k>=j)
    }
    if(!final&&f>0&&j<n){
      const [x,y]=pos(j,0),[u,z]=pos(j,1);
      const route=[[x,y],[x,234],[u,234],[u,z]];
      const [xx,yy]=traverse(route,f);svg+=book(xx,yy,.86,j<a.stock/10?sea:teal)
    }
    if(lab)svg+=l(39,269,'Đầu kỳ + làm mới',16,stone)+r(379,269,a.stock?'Lam · có sẵn':'Lục · làm mới',16,sea)+l(462,269,'Nợ cũ + đơn mới',16,stone)+r(802,269,a.back?'Cam · nợ cũ':'Phiếu đặt',16,brick);
    svg+=l(24,314,'Mỗi sổ hoặc phiếu = 10 cuốn',17,stone,650)+r(815,314,'Đã giao trong pha  '+(10*j)+' / '+a.need,18,teal,720);
    return svg
 }
 const drag=(p,c,i)=>i>=3&&within(p,185,89,590,305)?q=>({month:(q.x-115)/144}):null;
 function compare(c,t,lab){
   const left=ledger(c,0),right=ledger(c,1),a=c.month-1;
   let svg=box(22,66,576,257,white)+box(608,66,210,257,cream);
   svg+=row(chartX(c.month)-55,86,110,208,7,'#fff5dd');
   for(let n=-60;n<=100;n+=20){
      const y=chartY(n);
      svg+=h(82,579,y,n===0?stone:dim,n===0?1.9:1,n===0?'':dash);
      if(n%40===0||n===-60||n===100)svg+=r(71,y+5,fmt(n),15,stone);
   }
   for(let z=0;z<2;z++){
      const lgr=z?right:left;
      for(let k=0;k<4;k++){
        const x=chartX(k)+(z?18:-18),value=k===0?c.opening:lgr[k-1].balance,d=map(t,k*.15,k*.15+.48),base=chartY(0),y=chartY(value*d),col=z?plum:value<0?brick:teal;
        svg+=row(x-12,Math.min(y,base),24,Math.abs(y-base),3,col);
        svg+=z?diamond(x,y,col,6.5):rectPoint(x,y,col,6);
        if(k===0)continue;
        if(lab&&d>.94)svg+=m(x,y+(value<0?21:-10),fmt(value),15,col,710)
      }
   }
   svg+=m(chartX(0),310,'Đầu',16,stone)+range(3,j=>touch('month',j+1,m(chartX(j+1),310,'T'+(j+1),16,ink,710)));
   svg+=l(625,95,'Số cuối tháng',17,ink,700);
   svg+=rectPoint(633,123,teal)+l(649,129,'Chờ giao',17,teal,690);
   svg+=light(625,156,175,'Tồn trừ nợ',fmt(left[a].balance),left[a].balance<0?brick:teal)+light(625,181,175,'Nợ còn',left[a].wait,brick);
   svg+=h(625,801,194)+diamond(633,214,plum)+l(649,220,'Rút đơn',17,plum,690)+light(625,248,175,'Tồn kho',right[a].end,plum)+light(625,276,175,'Mất lũy kế',right[a].loss,brick);
   if(lab)svg+=l(625,306,'Đơn vị cuốn',15,stone);
   return svg
 }
 function scene(i,c,t,lab){
   const hist=ledger(c),k=c.month-1,a=hist[k],wait=c.mode===0;
   let svg=title(['Đầu kỳ có bao nhiêu?','Theo khách đồng ý chờ','Nếu khách rút đơn','Đặt cạnh hai sổ','Giải ngược lượng cần làm','Kiểm bằng tổng ba tháng'][i],'Tháng '+c.month+' · '+policies[c.mode]);
   svg+=i<3?match(a,c,t,lab):compare(c,t,lab);
   svg+=range(3,j=>choose(22+j*118,338,108,'Tháng '+(j+1),'month',j+1,c.month===j+1,teal,16))+range(2,j=>choose(501+j*164,338,151,policies[j],'mode',j,c.mode===j,plum,16));
   svg+=h(22,818,386)+l(24,411,'Chốt T'+c.month+' theo cách “'+policies[c.mode]+'”',17,ink,680)+r(813,411,'Nhu cầu mới từng tháng   60  ·  120  ·  60',16,stone,600);
   svg+=groupBox(22,429,178,'Cấp trong T'+c.month,a.issued+' cuốn',teal,mint)+groupBox(212,429,185,'Còn trên kệ',a.end+' cuốn',sea,sky)+groupBox(410,429,187,'Còn nợ giao',a.wait+' cuốn',brick,rose)+groupBox(609,429,209,'Mất riêng tháng này',a.gone+' cuốn',plum,lilac);
   const look=[
     'Từ trái sang phải là **số sẵn giao** và **số cần giao**. Ghép một sổ cho một phiếu, mỗi ký hiệu bằng 10 cuốn. Sổ từ kỳ trước và phiếu nợ cũ được xử lý trước. Các ô dưới cho kết quả cuối tháng.',
     'Nếu khách chờ, phiếu chưa khớp đi sang tháng sau. '+(wait?'Số dư ròng T'+c.month+' là **'+a.end+' − '+a.wait+' = '+fmt(a.balance)+'**. Dấu âm biểu diễn số còn nợ.':'Bạn đang thử rút đơn. Đổi sang Chờ giao để thấy phiếu được giữ lại.'),
     'Nếu rút đơn, các phiếu chưa phục vụ bị gạch và ra khỏi sổ. '+(!wait?'Tháng '+c.month+' mất **'+a.gone+'**, lũy kế đến đây mất **'+a.loss+' cuốn**.':'Đổi sang Rút đơn để xem phần này không chuyển sang tháng sau.'),
     'Cột vuông là tồn trừ nợ khi khách chờ. Cột hình thoi là tồn vật lý khi khách rút đơn. Kệ trống có thể vừa đủ hoặc còn nợ. Đọc thêm dòng nợ giao của chính tháng đó.',
     'Nếu không được mất đơn hoặc để khách chờ, mọi tổng cung **tính tới từng tháng** đều phải đủ cho nhu cầu cũng tính đến đó. Một tổng cuối kỳ đủ có thể giấu lần thiếu giữa kỳ.',
     'Qua T'+c.month+', tổng đã giao '+a.given+' cộng tồn '+a.end+' bằng số đầu '+c.opening+' cộng sản lượng '+(c.month*c.make)+'. Tổng đã giao cộng nợ '+a.wait+' và mất '+a.loss+' bằng nhu cầu lũy kế '+add(demand.slice(0,c.month))+'.'
   ][i];
   return {svg,look}
 }
 problem(7,2,[0,9],{
   label:'Phiếu chờ có sang tháng sau?',
   goal:'Giao từng nhóm mười cuốn, đọc hai sổ có cùng nhu cầu. So tồn kệ, số còn nợ và lượng mất đơn rồi tìm mức sản xuất đều đủ cho mọi tháng.',
   limit:'Một sản phẩm, ba tháng. Toàn bộ sản lượng tháng dùng được trước khi chốt giao. Giao dần theo số cuốn và ưu tiên nợ cũ. Mọi khách đều chờ hoặc đều hủy phần chưa được giao. Không có nợ đầu T1, không thuê ngoài.',
   source:'Theo mục 7.2 và 7.4. Tài liệu UNETI bàn về cân đối sản xuất qua nhiều kỳ. University of Texas at Austin phân biệt khách chờ với mất đơn. Sổ và dữ liệu dùng nhóm mười cuốn để dễ đối chiếu.',
   preview:[1,{month:2,mode:0,opening:0,make:80},.55],
   controls:[['month','Tháng quan sát',1,3,1,2,''],['mode','Cách xử lý khi thiếu',policies,0],['opening','Có sẵn đầu T1',0,40,10,0,'cuốn'],['make','Làm đều mỗi tháng',60,100,10,80,'cuốn']],
   sketch:{phase:3,values:{month:3,mode:0,opening:0,make:80},connect:false,pins:[
    ['T1 · tồn trừ nợ nếu khách chờ',chartX(1)-18,chartY(20),13],['T2 · phần nợ ở sổ chờ',chartX(2)-18,chartY(-20),13],['T3 · cân bằng ở sổ chờ',chartX(3)-18,chartY(0),13],['T3 · tồn kệ nếu khách rút đơn',chartX(3)+18,chartY(20),13]]},
   drag,point:atCursor(drag),
   steps:[
    step('Ghép từng phiếu','Sổ tay dùng một hình cuốn cho 10 cuốn thật. Cùng một ký hiệu, màu lam là hàng tồn đầu kỳ, màu lục là hàng làm mới. Bấm từng tháng để lần ngược số đầu kỳ.','Vẽ thẻ đầu kỳ, thẻ đã làm, thẻ phải giao. Dùng mỗi cuốn một lần rồi đếm phần chưa ghép.',
     (i,c)=>calc('Trước khi cấp hàng trong T'+c.month+', có tổng cộng bao nhiêu cuốn sẵn giao?',ledger(c)[c.month-1].supply,'cuốn','Tồn vật lý đầu tháng là '+ledger(c)[c.month-1].stock+', làm thêm '+c.make+' cuốn. Cộng hai lượng này. Nợ cũ thuộc phía cần giao.','Dùng cả số còn trên kệ cuối tháng trước. Chưa trừ phần phải giao.')),
    step('Giữ phiếu còn nợ','Cho T1 bắt đầu với kệ trống. Mỗi tháng làm 80 cuốn. T1 dùng 60. Sang T2 khách cần 120. Hãy xem các phiếu chưa giao ở đâu sau khi kết thúc T2.','Chép hai phiếu có dấu chấm than ở T2 sang đầu sổ T3. Mỗi phiếu có giá trị mười cuốn.',
     set('Đặt tồn đầu 0, làm 80 và chọn Chờ giao. Tìm tháng duy nhất kết thúc còn nợ.','month',2,'T1 dư 20. T2 sẵn 20 + 80 = 100, còn thiếu 20. T3 có 80 để bù 20 cũ và giao đủ 60 mới.','Kiểm cả phần tồn từ tháng trước. Phiếu chờ phải theo sang tháng kế.',{opening:0,make:80,mode:0})),
    step('Gạch đơn đã rút','Giữ nguyên dữ kiện, thay cách xử lý sang rút đơn. Sang T3 khách đã hủy không quay lại. Đừng trừ phần này khỏi nguồn cung T3 lần nữa.','Gạch hai phiếu bị hủy ở T2 và so nhóm còn trên kệ T3 với cách xử lý khi khách chờ.',
     set('Đặt T3, tồn đầu T1 bằng 0 và làm 80. Chọn cách khiến tồn cuối T3 là 20 mà không nợ khách.','mode',1,'Khách rút phần 20 chưa được phục vụ ở T2. T3 chỉ có 60 yêu cầu mới nên làm 80 còn 20. Nếu khách vẫn chờ, 20 đó đã được dùng trả nợ.','Phải bỏ phiếu đã hủy khỏi sổ giao tháng sau.',{month:3,opening:0,make:80})),
    step('Phân biệt số 0','Có tháng hai sổ đều hết hàng trên kệ mà nghĩa vụ của quầy khác nhau. Kéo ngang để kiểm riêng từng mốc.','Dựng các cột T2, T3 cho cả hai sổ với tồn đầu 0, làm đều 80. Đánh dấu nghĩa của phần dưới 0.',
     quiz('Khi tồn vật lý cuối tháng bằng 0, cần thêm dòng nào để phân biệt giao vừa đủ với còn nợ, nếu mọi khách đều chờ?','Số cuốn chưa giao còn trên phiếu','Mức tồn tối đa của cả năm','Số cuốn chuẩn bị làm vào tháng sau','Một kệ đã trống có thể vừa được giao hết hoặc đã cạn trước khi giao đủ. Phải nhìn phần yêu cầu chưa khớp còn hiệu lực.','Sức chứa hay đỉnh tồn ở kỳ khác không cho biết nghĩa vụ tại mốc đang xét.','Kế hoạch kỳ sau có thể đổi mà không làm thay đổi số đã giao kỳ này.')),
    step('Suy từ tháng khó nhất','Tồn đầu T1 bằng 0. Muốn không ai phải chờ vào cuối từng tháng và không mất cuốn nào, mức làm đều cần bao nhiêu? Tách ba điều kiện lũy kế.','Vẽ ba đường giới hạn cho lượng làm đều bằng nhu cầu lũy kế chia số tháng đã trôi qua. Tô đường cao nhất.',
     set('Đặt tồn đầu T1 bằng 0. Chọn lượng làm đều thấp nhất để mọi tháng đều giao đúng hạn.','make',90,'Tới T1 cần ít nhất 60 mỗi tháng. Tới T2 cần 180 / 2 = 90. Tới T3 cần 240 / 3 = 80. Lấy mức cao nhất là 90. Chiến lược chờ hay hủy đều cho cùng kết quả khi không thiếu.','Chia 240 cho 3 chỉ đủ kiểm mốc cuối. Xét riêng T1 và T1 + T2.',{opening:0})),
    step('Đóng sổ bằng hai phép cộng','Cộng từ T1 đến tháng chọn. Một phép cộng kiểm số sổ thật, phép cộng kia kiểm số đã đặt. Phiếu còn nợ ở hai tháng không được tính là hai đơn mới.','Vẽ hai hình chữ nhật bằng tổng đã cấp. Với nguồn, thêm tồn còn lại. Với yêu cầu, thêm mất và còn nợ.',
     (i,c)=>calc('Từ T1 đến hết T'+c.month+', quầy đã thực giao tổng cộng bao nhiêu cuốn?',ledger(c)[c.month-1].given,'cuốn','Nguồn tích lũy '+(c.opening+c.make*c.month)+' trừ tồn cuối '+ledger(c)[c.month-1].end+' bằng lượng đã cấp. Kiểm lại bằng nhu cầu lũy kế trừ nợ cuối và lượng mất lũy kế.','Cần cộng tất cả các tháng tới mốc chọn. Phần mất đơn không nằm trong số giao.'))
   ],scene
 })
}
// 8. Finite replenishment and the limiting case of a single receipt. Uniform 300-day year.
{
 const speeds=[6,8,12,null],labels=['6 / ngày','8 / ngày','12 / ngày','Nhận một lần'];
 const x=d=>87+16.8*d,y=h=>316-1.66*h;
 const xp=z=>86+5.52*(z-30),yp=v=>315-.211*v;
 const setup=q=>21600/q,carry=(q,f)=>6*q*f,tc=(q,f)=>setup(q)+carry(q,f);
 function model(c){
   const p=speeds[c.rate],q=c.size,frac=p?1-4/p:1,top=q*frac,span=q/4,run=p?q/p:0,avg=top/2;
   const best=60/Math.sqrt(frac),lots=seq(19,k=>30+5*k),opt=lots.reduce((z,q)=>tc(q,frac)<tc(z,frac)?q:z);
   return {p,q,frac,top,span,run,avg,best,opt}
 }
 function point(a,day){
   const cycle=Math.floor(day/a.span+1e-9),u=Math.max(0,day-cycle*a.span);
   const rising=a.p&&u<a.run-1e-8,v=rising?(a.p-4)*u:a.q-4*u;
   return {cycle,u,rising,v:Math.min(a.top,Math.max(0,v))}
 }
 function waves(a,t,lab,c,i){
   const day=c.day*map(t,.01,.97),s=point(a,day);
   let svg=box(22,65,587,296,white)+box(622,65,196,296,cream);
   svg+=l(38,92,'Tồn (cuốn)',17,stone,650)+h(177,204,85,teal,3.2)+l(212,92,a.p?'Tích lũy':'Nhận lô',16,teal,660)+h(336,363,85,sea,3.2)+l(370,92,'Rút dần',16,sea,650);
   svg+=r(591,92,'Ngày',16,stone,630);
   for(let z=0;z<=120;z+=30)svg+=r(70,y(z)+5,z,16,stone)+h(87,591,y(z),z?dim:stone,z?1:1.6,z?dash:'');
   for(let d=0;d<=30;d+=5)svg+=v(x(d),112,316,d?dim:stone,d?1:1.6,d?dash:'')+m(x(d),341,d,16,stone);
   for(let j=0;j*a.span<30+1e-8;j++){
      const d=j*a.span;
      if(d>=30-1e-8&&a.p)break;
      const peak=d+a.run,end=d+a.span,high=Math.min(peak,30),last=Math.min(30,end);
      const val=peak>30?(30-d)*(a.p-4):a.top;
      const endY=end>30?(peak>30?val:a.q-4*(30-d)):0;
      const ps=[[x(d),y(0)],[x(high),y(val)],[x(last),y(endY)],[x(last),y(0)]];
      svg+=polygon(ps,i===3?'#daeadcd9':'#c7e5d45e','none',0);
      svg+=line(x(d),y(0),x(high),y(val),teal,3.2);
      if(peak<=30)svg+=line(x(high),y(val),x(last),y(endY),sea,3.2);
      if(peak<=30)svg+=diamond(x(high),y(val),teal,5.8);
   }
   if(lab||i===3)svg+=h(87,591,y(a.avg),plum,1.8,dash);
   if(i===3){
      const f=map(t,.07,.82);
      svg+=fade(f*.5,row(x(0),y(a.avg),x(a.span)-x(0),y(0)-y(a.avg),0,'#d4badc'));
      svg+=segment(x(0),y(a.avg),x(a.span),y(a.avg),f,plum,3.2)
   }
   const xx=x(day),yy=y(s.v);
   svg+=v(xx,103,316,tan,2.3,dash)+mark(xx,yy,tan,8)+glow(xx,yy,13+Math.sin(Math.PI*t)*3,tan);
   svg+=l(639,96,'Đang ở ngày',17,stone)+r(802,127,fmt(day),24,ink,730);
   svg+=h(639,802,144)+light(639,171,163,'Tồn lúc này',fmt(s.v),dark);
   const g=101*s.v/120;
   svg+=row(644,190,52,102,6,white,dark,1.8)+row(646,291-g,48,g,3,'#73b8ae');
   for(let z=0;z<=4;z++)svg+=h(645,655,291-z*25,stone,1.4);
   svg+=l(707,206,!a.p&&s.u<1e-8?'Nhập lô':'Vào/ngày',16,stone,600)+l(707,231,s.rising?'+'+a.p:!a.p&&s.u<1e-8?a.q+' cuốn':'0',17,teal,690);
   svg+=l(707,262,'Ra/ngày',16,stone)+l(707,287,'−4',18,sea,690);
   svg+=tag(636,312,s.rising?'Đang sản xuất':!a.p&&s.u<1e-8?'Vừa nhận lô':'Chỉ còn lấy ra',166,s.rising?teal:sea,s.rising?mint:sky,16);
   return svg
 }
 
 function curve(i,c,a,t,lab){
   const probe=mix(c.size<75?120:30,a.q,map(t,.02,.95)),f=a.frac;
   let svg=box(22,65,587,296,white)+box(622,65,196,296,cream);
   svg+=l(37,92,'Nghìn đồng/năm',16,stone,640)+h(202,223,86,sea,3)+l(231,92,'Mở lô',16,sea,670)+h(308,332,86,teal,3)+l(341,92,'Giữ',16,teal,680)+h(407,431,86,plum,3.4)+l(440,92,'Tổng',16,plum,670);
   svg+=r(590,92,'Q',17,stone);
   for(let d=0;d<=1000;d+=200)svg+=r(70,yp(d)+6,fmt(d),15,stone)+h(86,583,yp(d),d?dim:stone,d?1:1.5,d?dash:'');
   for(let q=30;q<=120;q+=15)svg+=v(xp(q),105,315,q===30?stone:dim,1.2,dash)+m(xp(q),340,q,16,stone);
   for(let cost of [setup,q=>carry(q,f),q=>tc(q,f)]){
     const raw=seq(91,j=>[xp(j+30),yp(cost(j+30))]);
     const linecol=cost===setup?sea:cost(60)===carry(60,f)?teal:plum;
     svg+=poly(raw,linecol,linecol===plum?3.5:2.5)
   }
   svg+=v(xp(probe),107,315,tan,2,dash);
   svg+=rectPoint(xp(probe),yp(setup(probe)),sea,7)+diamond(xp(probe),yp(carry(probe,f)),teal,7)+mark(xp(probe),yp(tc(probe,f)),plum,7.5);
   if(lab)svg+=glow(xp(a.best),yp(tc(a.best,f)),13,plum);
   svg+=l(638,96,'Khi dừng ở Q',17,ink,690)+r(798,132,a.q+' cuốn',23,dark,750);
   svg+=h(638,801,146)+light(637,177,166,'Mở lô',fmt(setup(a.q)),sea)+light(637,212,166,'Giữ',fmt(carry(a.q,f)),teal)+h(638,801,228);
   svg+=light(637,255,166,'Tổng',fmt(tc(a.q,f)),plum)+tag(636,282,lab?'Q* ≈ '+fmt(a.best):'Q* = ?',166,plum,lilac);
   svg+=m(718,340,'Mốc liên tục',15,stone);
   return svg
 }
 const drag=(p,c,i)=>within(p,79,106,601,347)?q=>i<4?{day:(q.x-87)/16.8}:{size:30+(q.x-86)/5.52}:null;
 function scene(i,c,t,lab){
   const a=model(c);
   let svg=title(['Có vào, có ra','Đánh dấu đỉnh','Suy ngược tốc độ','Chia diện tích cho thời gian','Hai khoản chi đổi ngược','Chọn cỡ lô thực hiện được'][i],'Dùng đều 4 cuốn/ngày');
   svg+=i<4?waves(a,t,lab,c,i):curve(i,c,a,t,lab);
   svg+=l(23,396,'Làm mỗi ngày',16,stone,640)+range(4,j=>choose(151+159*j,372,148,labels[j],'rate',j,c.rate===j,teal,16));
   if(i<4)svg+=groupBox(22,433,253,'Thời gian sản xuất',a.p?fmt(a.run)+' ngày':'Nhận trọn lô',teal,mint)
      +groupBox(288,433,252,'Cả chu kỳ',fmt(a.span)+' ngày',sea,sky)+groupBox(553,433,265,i<3?'Tồn cao nhất':'Tồn trung bình',lab?fmt(i<3?a.top:a.avg)+' cuốn':'?',plum,lilac);
   else svg+=groupBox(22,433,253,'Nhu cầu năm','1.200 cuốn',sea,sky)+groupBox(288,433,252,'Phí mỗi lần mở lô','18 nghìn',teal,mint)+groupBox(553,433,265,'Giữ một cuốn / năm','12 nghìn',plum,lilac);
   const look=[
     a.p?'Lúc máy chạy, mỗi ngày làm '+a.p+' cuốn, đồng thời lấy 4. Tồn chỉ tăng **'+(a.p-4)+' cuốn/ngày**. Khi máy ngừng, chỉ còn dòng ra 4. Kéo vạch để kiểm thay đổi.':'Nhận cả '+a.q+' cuốn cùng lúc. Vạch đúng lúc nhận được tính **sau khi nhập lô mới**. Các số chỉ dòng vào và ra tính theo ngày, riêng số nhận ghi tại mốc là lượng nhận một lần.',
     'Mốc hình thoi ứng với cuối đợt làm. '+(a.p?'Thời gian làm '+fmt(a.run)+' ngày. Trong thời gian này đã có '+fmt(4*a.run)+' cuốn được dùng.':'Khi nhận trọn lô, đỉnh ngay đầu chu kỳ bằng Q.')+' Đường tím nét đứt đánh dấu mức tồn trung bình.',
     'Lượng dùng trong lúc máy chạy là Q trừ tồn đỉnh. Chia phần đó cho 4 để tìm thời gian làm rồi suy p. Nếu nhận trọn lô, thời gian bổ sung được coi là 0.',
     'Đỉnh cao **'+fmt(a.top)+'**, đáy thời gian **'+fmt(a.span)+' ngày**. Miền hình chữ nhật màu tím cao bằng nửa đỉnh có diện tích bằng cả tam giác. Chỉ lấy một vòng trọn, không cộng vòng bị cắt bên phải.',
     'Kéo theo Q trên trục ngang. Phí mở lô là {{1.200 × 18 / Q}}, phí giữ là {{12 × Q × '+fmt(a.frac,4)+' / 2}} theo hệ số hiển thị đã làm tròn. Các phép tính dùng hệ số chính xác. Vòng tím chỉ cực tiểu liên tục.',
     'Tổng chi liên quan bằng phí mở lô cộng phí giữ. Kiểm hai bội của 5 kề Q* rồi chọn bên có tổng thấp hơn. Kéo trên hình để đổi cỡ lô, bấm tốc độ để đổi mô hình.'
   ][i];
   return {svg,look}
 }
 problem(8,3,[0,10],{
   label:'Kho tăng chậm hơn máy in',
   goal:'Dò đường tồn khi vừa làm vừa giao. Từ tam giác tồn, dựng lại đỉnh, mức bình quân và cỡ lô tối ưu. So với cách nhận một lần để biết khi nào được dùng Q/2.',
   limit:'Dùng mô hình dòng đều, chấp nhận phần lẻ của một cuốn trong phép tính mức tồn. Mỗi năm 300 ngày, nhu cầu 1.200 cuốn. Khi sản xuất, tốc độ làm lớn hơn tốc độ dùng. Không thiếu hàng, không dự trữ an toàn. Phí theo nghìn đồng. Cỡ lô cho chọn theo bội 5.',
   source:'Mục 8.2–8.3, UNETI phần mô hình lượng đặt hàng và bài IEOR 4000 của Columbia University. Đường tồn lấy từ phương trình cân bằng. Trục thời gian 30 ngày là cửa quan sát, không nhất thiết trùng một chu kỳ.',
   preview:[1,{size:80,rate:1,day:12},1],
   controls:[['size','Cỡ lô Q',30,120,5,80,'cuốn'],['rate','Tốc độ sản xuất hoặc cách nhập',labels,1],['day','Ngày soi trên đồ thị tồn',0,30,.5,8,'ngày']],
   sketch:{phase:1,values:{size:80,rate:1,day:10},pins:[
    ['Đáy đầu chu kỳ tại ngày 0',x(0),y(0),15],['Đỉnh khi làm xong 80 cuốn',x(10),y(40),15],['Đáy kế tiếp khi hết lô đầu',x(20),y(0),15],['Đỉnh cuối ngày 30',x(30),y(40),15]]},
   drag,point:atCursor(drag),
   steps:[
    step('Tách dòng vào ra','Thử tốc độ 8 rồi 12 cuốn mỗi ngày. Đổi sang nhận một lần. Quan sát cạnh đi lên của đồ thị và những gì thay đổi trên thước bên phải.','Vẽ hai mũi tên vào và ra kho, ghi cùng đơn vị mỗi ngày. Vẽ thêm một vạch đứng cho trường hợp nhận một lần.',
     quiz('Đang sản xuất 8 cuốn mỗi ngày và giao đều 4. Tốc độ tăng tồn trong đợt làm là bao nhiêu?','4 cuốn mỗi ngày','8 cuốn mỗi ngày','12 cuốn mỗi ngày','Trong một ngày có 8 vào đồng thời 4 ra. Phần còn lại chỉ tăng 4. Sau khi máy ngừng, độ dốc trở thành −4.','8 là dòng vào trước khi trừ nhu cầu đang diễn ra.','Cộng hai độ lớn chỉ đếm lượt đi qua kho, không cho mức tăng tồn.')),
    step('Chấm đỉnh đầu tiên','Giữ Q = 80 và tốc độ làm 8. Kéo vạch thẳng đến khi đường tồn bắt đầu đi xuống. Máy ngừng lúc đó, nhu cầu vẫn tiếp tục.','Chấm hai đáy, một đỉnh giữa. Trên cạnh lên ghi 8 − 4. Trên cạnh xuống ghi −4.',
     set('Chọn 80 cuốn và tốc độ 8 mỗi ngày. Kéo đến ngày có đỉnh đầu tiên.','day',10,'Máy cần 80 / 8 = 10 ngày. Đã giao 40 cuốn trong đợt đó nên tồn đỉnh là 40. Lô đầu vừa hết ở ngày 20.','Ngày có đỉnh là lúc kết thúc sản xuất, sớm hơn ngày dùng hết lô.',{size:80,rate:1})),
    step('Suy từ số còn lại','Đặt cỡ lô 90. Phiếu ghi ngày ngừng máy còn 60 cuốn, kho trống lúc bắt đầu. Thử khôi phục tốc độ máy.','Đánh dấu phần đã dùng trước khi dừng là 90 − 60. Từ tốc độ dùng suy thời gian đợt làm rồi ghi lại độ dốc lên.',
     set('Đặt Q = 90. Chọn cách bổ sung để tồn cao nhất bằng 60.','rate',2,'Đã dùng 30 cuốn trong đợt làm nên thời gian chạy là 30 / 4 = 7,5 ngày. Máy làm 90 / 7,5 = 12 cuốn mỗi ngày.','Tồn đỉnh nhỏ hơn cỡ lô nên có một khoảng vừa làm vừa dùng.',{size:90})),
    step('Tính mức bình quân','Mức tồn không cố định. Tính diện tích dưới đường tồn của một chu kỳ rồi chia chiều dài chu kỳ. So với một hình chữ nhật có diện tích bằng đúng tam giác.','Vẽ một hình chữ nhật có chiều ngang bằng đáy tam giác. Canh cạnh trên bằng nửa đỉnh và kiểm diện tích.',
     (i,c)=>{const a=model(c);return calc('Với cách nhập đang chọn và Q = '+a.q+', tồn trung bình một chu kỳ bằng bao nhiêu cuốn? Làm tròn tới 0,01.',a.avg,'cuốn','Diện tích tam giác bằng đáy nhân chiều cao chia 2. Chia cho thời gian đáy, còn '+fmt(a.top)+' / 2 ≈ '+fmt(a.avg)+' cuốn.','Chiều cao là tồn lớn nhất thực sự còn trong kho. Khi vừa làm vừa dùng, chiều cao nhỏ hơn Q.',.005)}),
    step('Cân bằng hai chi phí','Đổi sang trục cỡ lô. Cỡ lô lớn làm giảm số lần mở, song tăng phí giữ. Vòng tím đánh dấu cực tiểu nếu được chọn số liên tục.','Vẽ một đường giảm dạng nghịch đảo và một đường tăng dạng đường thẳng. Chấm nơi hai khoản bằng nhau rồi tìm cực tiểu của đường tổng.',
     (i,c)=>{const a=model(c);return calc('Tính Q* liên tục theo cách nhập đang chọn, làm tròn tới 0,01 cuốn.',a.best,'cuốn','Gọi f là tỷ lệ tồn đỉnh trên Q. Cân bằng 21.600 / Q = 6fQ nên Q* = 60 / √f. Với f = '+(a.p?'1 − 4 / '+a.p:'1')+', kết quả '+fmt(a.best)+' cuốn.','Dùng D = 1.200 cho chi phí năm, còn p và d cùng theo ngày trong tỷ số d/p.',.005)}),
    step('Chọn lô khả thi','Sản xuất 8, dùng 4 cuốn mỗi ngày. Quầy chỉ làm theo bó 5 cuốn. Kéo thước tới các cỡ gần cực tiểu liên tục rồi so tổng chi liên quan.','Đặt hai bội 5 kề Q* trên đồ thị và so độ cao của đường tím tại hai điểm.',
     set('Chọn tốc độ 8, điều chỉnh Q theo bội 5 để chi phí năm thấp nhất.','size',85,'Q* = 60√2 ≈ 84,85. Hai mốc kề là 80 và 85. Tổng chi ở 80 bằng 510 nghìn, ở 85 xấp xỉ 509,12 nghìn. Hàm giảm trước rồi tăng sau cực tiểu nên không cần thử xa hơn.','Lấy hai bội 5 kề giá trị lý thuyết. Đừng chọn ngay cỡ lô cho trường hợp nhận tức thời.',{rate:1}))
   ],scene
 })
}
// 9. Events are dated on discrete weeks, indexing the data by the week displayed on screen.
{
 const col=w=>231+(w-1)*87,rowY=r=>322+32*r;
 const week=k=>k>0?'T'+k:'Trước T1';
 function compute(c){
   const P=c.qty,A=P*2-2,B=P,pa=c.due-1,aa=pa-1,ba=pa-c.bTime;
   const gross=Array(8).fill(0),scheduled=Array(8).fill(0),receipt=Array(8).fill(0),rel=Array(8).fill(0),pab=Array(8).fill(0),net=Array(8).fill(0);
   gross[aa]+=3*A;gross[ba]+=B;scheduled[3]=4;pab[0]=c.start;
   for(let j=1;j<=7;j++){
     net[j]=Math.max(0,gross[j]-pab[j-1]-scheduled[j]);
     receipt[j]=net[j];
     if(receipt[j])rel[j-c.kTime]+=receipt[j];
     pab[j]=pab[j-1]+scheduled[j]+receipt[j]-gross[j]
   }
   return {P,A,B,pa,aa,ba,gross,scheduled,receipt,rel,pab,net,total:3*A+B}
 }
 const drag=(p,c,i)=>within(p,186,301,799,493)?q=>({wk:1+(q.x-231)/87}):null;
 const card=(x,y,w,label,bg,col,k,hot)=>touch('wk',k,box(x-w/2,y-17,w,34,bg,col,9,hot?2.9:1.6)+m(x,y+6,label,17,col,710));
 function tree(i,c,d,t,lab){
   let svg=box(22,65,371,184,white);
   const links=[
     [[135,90],[99,126],2,96,93,sea],
     [[281,90],[317,126],1,321,93,plum],
     [[99,172],[135,207],3,96,213,sea],
     [[317,172],[281,207],1,321,213,plum]
   ];
   links.forEach(([[x,y],[u,w],n,h0,v0,col0],j)=>{
     const shift=j%2===0?.02:.1,frac=map(t,(j<2?0:.4)+shift,(j<2?.4:.9)+shift);
     svg+=arr(x,y,u,w,col0,2.5,8)+fade(1-map(frac,.82,1),mark(mix(x,u,frac),mix(y,w,frac),col0,5));
     if(lab)svg+=m(h0,v0,'× '+n,16,col0,730)
   });
   svg+=card(208,90,143,'P  ·  '+d.P+' bộ',mint,teal,c.due,c.wk===c.due);
   svg+=card(108,149,145,'A  ·  làm '+d.A,sky,sea,d.aa,c.wk===d.aa);
   svg+=card(307,149,145,'B  ·  làm '+d.B,lilac,plum,d.ba,c.wk===d.ba);
   svg+=card(208,218,153,'K  ·  cần '+d.total,gold,tan,d.aa,c.wk===d.aa||c.wk===d.ba);
   return svg
 }
 function parents(i,c,d,t){
   let svg=box(403,65,415,184,cream)+l(420,92,'Mã',16,stone)+m(525,92,'Cần đủ',16,stone)+m(645,92,'Phát lệnh',16,stone)+m(758,92,'Làm mới',16,stone);
   const rows=[['P',c.due,d.pa,d.P,teal],['A',d.pa,d.aa,d.A,sea],['B',d.pa,d.ba,d.B,plum]];
   for(let [k,[id,due,rel,n,colour]] of rows.entries()){
     const y=119+34*k,p=map(t,.1+k*.14,.56+k*.14);
     if(rel===c.wk)svg+=row(413,y-21,393,29,7,white);
     svg+=m(434,y,id,17,colour,750)+touch('wk',due,m(525,y,week(due),17,ink,660)+hit(490,y-19,70,24));
     svg+=fade(.2+.8*p,touch('wk',rel,m(645,y,week(rel),17,colour,740)+hit(610,y-19,70,24)));
     svg+=m(758,y,n,17,colour,740);
   }
   svg+=h(419,801,203)+l(421,231,'Có sẵn 2 A',16,stone)+r(803,231,'Đầu T1 còn '+c.start+' tem K',16,tan,640);
   return svg
 }
 function sheet(i,c,d,t,lab){
   const rows=[['Cần gộp',d.gross,ink],['Đã hẹn về',d.scheduled,teal],['Thiếu ròng',d.net,tan],['Nhận mới',d.receipt,sea],['Tồn cuối',d.pab,ink],['Phát lệnh',d.rel,plum]];
   let svg=box(22,260,796,247,white)+l(39,287,'Tem K · tờ',17,ink,710);
   const active=col(c.wk);
   svg+=row(active-38,269,76,224,9,cream);
   for(let j=1;j<=7;j++){
      svg+=choose(col(j)-36,264,72,week(j),'wk',j,c.wk===j,teal,16)
   }
   const trace=i===0?0:i===1?0:i===2?0:i===3?2:i===4?5:4;
   svg+=row(30,rowY(trace)-21,775,29,5,trace===5?lilac:trace===2?gold:ice);
   for(let j=0;j<6;j++){
     const y=rowY(j),[name,values,cc]=rows[j];
     svg+=l(38,y+1,name,17,cc,690)+h(177,798,y+9,dim,1);
     for(let q=1;q<=7;q++){
       const x=col(q),amount=values[q],f=map(t,.04*q+j*.055,.35+.04*q+j*.055);
       if(amount>0&&(j===3||j===5))svg+=row(x-25,y-19,50,25,6,j===3?sky:lilac);
       svg+=fade(.32+.68*f,m(x,y,amount,17,amount?cc:steel,amount?720:520));
     }
   }
   if(i>=3){
      const choices=seq(7,j=>j+1).filter(w=>d.receipt[w]!==0);
      for(const [j,k]of choices.entries()){
        const start=[col(k)-25,rowY(3)-6],end=[col(k-c.kTime)+25,rowY(5)-6],mid=[start[0],rowY(3)+7+j*5],routeColor=j?plum:teal;
        const route=[start,mid,[end[0],mid[1]],end];
        const f=map(t,.2+j*.15,.78+j*.16);
        if(lab)svg+=poly(route,routeColor,1.55,'stroke-dasharray="4 4"')+arr(end[0],end[1]-11,end[0],end[1],routeColor,1.9,7);
        svg+=fade(1-map(f,.9,1),mark(...traverse(route,f),routeColor,4.7))
      }
   }else if(lab){
      const a=col(d.aa),b=col(d.ba);
      svg+=v(a-27,305,327,sea,2.6)+v(b+27,305,327,plum,2.6)
   }
   svg+=v(174,267,488,wire,1.4);
   return svg
 }
 function scene(i,c,t,lab){
   const d=compute(c),j=c.wk,r0=d.receipt[j];
   let svg=title(['Bốn mã trên một bộ quà','Đếm lùi từ hạn giao','Dùng chung một mã tem','Trừ lô đã hẹn đúng một lần','Khi nào phát lệnh?','Tìm tồn đầu vừa đủ'][i],'Làm đúng phần thiếu  ·  7 tuần');
   svg+=tree(i,c,d,t,lab)+parents(i,c,d,t)+sheet(i,c,d,t,lab);
   const look=[
     'Mỗi bộ P có **2 sổ A và 1 bìa B**. Một A dùng 3 tem K, một B dùng 1 tem K. Để giao '+d.P+' bộ, tận dụng 2 A rồi làm mới '+d.A+' A và '+d.B+' B. Mỗi tờ K tương ứng một tem. Bấm các mã để soi mốc trên bảng.',
     'Giao P ở '+week(c.due)+', bắt đầu làm P vào **'+week(d.pa)+'**. Đó là lúc cần đủ A và B. Mất một tuần để làm A nên phát A ở '+week(d.aa)+'. B cần '+c.bTime+' tuần, phát ở '+week(d.ba)+'.',
     'A tạo '+(3*d.A)+' tem ở '+week(d.aa)+', B tạo '+d.B+' tem ở '+week(d.ba)+'. '+(d.aa===d.ba?'Hai nhánh trùng tuần, ghi chung vào một ô rồi trừ nguồn một lần.':'Hai nhánh khác tuần nên giữ hai mốc. Chuyển phần tồn dư sang tuần kế.'),
     'Tuần '+j+' có tồn trước **'+d.pab[j-1]+'**, hẹn về '+d.scheduled[j]+', cần gộp '+d.gross[j]+'. Thiếu ròng là **'+d.net[j]+'**. Nhận mới đúng phần thiếu. Tồn cuối = tồn trước + hẹn + nhận mới − cần gộp.',
     r0?'Cần nhận **'+r0+' tem** vào T'+j+'. Đếm lùi '+c.kTime+' tuần, phát lệnh đúng số đó vào '+week(j-c.kTime)+'. Dòng Phát lệnh không làm tăng tồn ở tuần phát.':'Tuần '+j+' không cần nhận mới. Bấm tuần có ô xanh ở dòng Nhận mới. Theo đường đứt lùi về mốc phát. Dòng Phát lệnh tuần này có thể dành cho lần nhận sau.',
     'Gộp nhu cầu, trừ nguồn theo từng tuần rồi mới suy lệnh. Tồn đầu '+c.start+' cộng 4 đã hẹn và '+add(d.receipt)+' nhận mới bằng **'+d.total+' đã dùng + '+d.pab[7]+' tồn cuối**. Kiểm tổng xong vẫn cần kiểm ngày.'
   ][i];
   return {svg,look}
 }
 problem(9,3,[11,12],{
   label:'Đi từ bộ quà xuống từng tờ tem',
   goal:'Theo hai nhánh cùng cần tem K. Tự tính đúng số sổ phải làm, **tuần cần tem**, tuần nhận và tuần phải phát lệnh. Thử cho hai nhánh trùng lịch rồi tách lịch.',
   limit:'Mỗi cấp cần đủ linh kiện ngay lúc bắt đầu. Lô đến đầu tuần, nhu cầu phát sinh sau khi hàng đến. Không có tồn an toàn, phế phẩm hay giới hạn công suất. P, A có thời gian làm một tuần. Có sẵn hai A. K có lệnh cũ 4 tờ về đầu T3. Chỉ mở lô đúng phần thiếu.',
   source:'Mục 9.1–9.4 của học phần. Công thức lập bảng của University of Texas at Austin và ví dụ MRP đa cấp của MIT giúp phân biệt nhu cầu gộp, nhận đã hẹn, nhận đề nghị và lệnh phát. Cấu trúc bộ quà là ví dụ tự dựng.',
   preview:[4,{qty:8,due:6,bTime:2,kTime:2,start:2,wk:4}],
   controls:[['qty','Số bộ P cần giao',5,10,1,8,'bộ'],['due','Tuần giao P',6,7,1,6,''],['bTime','Thời gian làm B',1,2,1,2,'tuần'],['kTime','Thời gian chờ K',1,2,1,2,'tuần'],['start','Tồn K đầu T1',0,12,1,2,'tờ'],['wk','Tuần soi trên bảng K',1,7,1,3,'']],
   sketch:{phase:4,values:{qty:8,due:6,bTime:2,kTime:2,start:2,wk:4},connect:false,pins:[
    ['Ô nhu cầu của B trong bảng tem K',col(3),rowY(0)-6,13],['Ô nhận mới theo lượng còn thiếu của B',col(3),rowY(3)-6,13],['Ô phát lệnh K cho lần nhận từ nhánh B',col(1),rowY(5)-6,13],['Ô phát lệnh K cho phần đến từ nhánh A',col(2),rowY(5)-6,13]]},
   drag,point:atCursor(drag),
   steps:[
    step('Nhân sau khi trừ sẵn','Cây phía trên có một mã tem K dùng chung. Trong kho đã có 2 sổ hoàn chỉnh A. Những cuốn đó đã có tem. Đừng đặt lại phần tem đã nằm trong sổ có sẵn.','Vẽ P tách hai nhánh A và B rồi nối cả hai về K. Ghi số lượng trên từng cạnh và gạch số A đã có.',
      (i,c)=>calc('Theo số P đang chọn, bao nhiêu tem K cần để làm số A mới? Chỉ tính nhánh A.',3*compute(c).A,'tem','Cần '+(2*c.qty)+' A, có sẵn 2 nên làm '+compute(c).A+'. Mỗi A dùng 3 tem, tổng '+(3*compute(c).A)+'.','Trừ 2 A trước khi nhân 3. Chưa cộng nhánh B.')),
    step('Tìm tuần cần con','Hãy đọc từ ngày giao P. Khi P bắt đầu lắp, hai chi tiết A và B phải có sẵn. Muốn biết tuần cần K, phải lùi thêm thời gian để làm từng chi tiết.','Từ T6 lùi một tuần đến lúc P bắt đầu, sau đó lùi hai tuần trên nhánh B và một tuần ở A.',
      set('Chọn P giao T6, B làm hai tuần. Soi tuần mà nhánh B bắt đầu cần K.','wk',3,'P cần xong T6 nên bắt đầu ở T5. B phải có ở T5, mất hai tuần nên B cần K vào T3.','Hãy nhìn cột phát lệnh của B. Cột cần đủ B còn phải lùi hai tuần.',{due:6,bTime:2})),
    step('Gộp chung nhu cầu','Hai nhánh cùng tiêu thụ K, thời gian làm A là một tuần. Chỉnh thời gian B để hai nhu cầu đổ vào cùng ô của dòng Cần gộp.','Đưa hai mũi tên chạm đúng một cột. Cộng cả hai nhánh rồi mới lập một dòng cho tồn K.',
      set('Thay thời gian B để toàn bộ nhu cầu gộp K chỉ xuất hiện trong một tuần.','bTime',1,'A và B cần có vào cùng tuần. Cả hai đều mất một tuần để làm nên cùng phát lệnh vào một mốc. Hai lượng K cộng chung tại đó.','Hai chi tiết cùng hạn. Muốn cùng thời điểm bắt đầu thì thời gian làm phải bằng nhau.')),
    step('Giữ tên dòng','Màu xanh là lượng cần nhận thêm theo đề nghị mới. Có một lô cũ đã phát và hẹn T3. Cần giữ riêng hai loại để không đặt lại phần đã có.','Ở cột T3, ghi tồn tuần trước, số hẹn, nhu cầu, lượng nhận thêm. Gạch một lần lô cũ khi đã cộng vào nguồn.',
      quiz('Bốn tem đã có lệnh cũ hẹn về T3 nên đi vào đâu trong lần lập bảng hiện tại?','Đã hẹn về T3','Phát một lệnh mới ở T3','Cần gộp thêm 4 ở T3','Lô đang về là nguồn đã cam kết. Cộng một lần ở T3 trước khi xác định phần thiếu cần đề nghị nhận thêm.','Tạo lệnh mới cho cùng bốn tem sẽ đặt lặp.','Lô đến tăng nguồn cung, không tạo thêm nhu cầu.')),
    step('Lùi ngược lệnh nhận','Đặt nhánh B làm hai tuần và giao P ở T6. Với hai tem có sẵn đầu kỳ, tính phần thiếu của B trước rồi chuyển sang A.','Trên bảng tem, từ ô Nhận mới T3 lùi hai cột xuống Phát lệnh. Dựng tiếp cặp T4 và T2.',
      set('Đặt 8 bộ, giao T6, B và K cùng mất hai tuần, đầu kỳ có 2 tem. Soi tuần phát lệnh tem cho phần của B.','wk',1,'B yêu cầu 8 tem ở T3, đã có 2 và hẹn 4, còn thiếu 2. Lô nhận 2 vào T3 phải phát T1 vì chờ hai tuần. Lô còn lại 42 vào T4 phát ở T2.','Tìm tuần cần của B, trừ lô cũ và tồn, rồi lùi thêm thời gian chờ K.',{qty:8,due:6,bTime:2,kTime:2,start:2})),
    step('Suy ngược từ lệnh','Thử thay số tem đầu T1, giữ lô hẹn 4 ở T3. Hỏi phải có bao nhiêu tem để T3 không cần nhận mới mà vẫn cấp đủ cho B.','Gạch ô nhận mới T3 rồi đi ngược từ nhu cầu về lô hẹn và lượng phải có trước đó.',
      set('Với 8 bộ, giao T6 và B làm hai tuần, đặt tồn K đầu kỳ nhỏ nhất để T3 không phải nhận mới.','start',4,'B cần 8, đã hẹn 4. Chưa có lượt dùng K trước T3 nên tồn đầu 4 vừa đủ. Thời gian chờ K chỉ đổi mốc phát của lô còn lại.','Đừng cộng lượng cần cho A của T4 vào điều kiện chỉ xét T3.',{qty:8,due:6,bTime:2}))
   ],scene
 })
}
// 10. Exhaust all 24 same-order permutations. Transfer time uses an independent, unlimited channel.
{
 const jobs=['A','B','C','D'],P=[8,5,2,3],R=[4,1,6,7],colours=[sea,teal,plum,tan],tints=[sky,mint,lilac,gold];
 const perms=s=>s.length<2?[s]:[...s].flatMap(k=>perms(s.replace(k,'')).map(t=>k+t));
 const orders=perms('ABCD'),key=k=>jobs.indexOf(k),jon=orders.indexOf('CDAB'),totalBest=orders.indexOf('CBDA');
 const ordered=s=>[...s].join(' → '),names=orders.map(ordered);
 const tx=z=>110+21.5*z;
 function run(order,gap){
   let a=0,b=0;
   const seq=[...orders[order]].map(j=>{
      const id=key(j),start=a,previous=b;a+=P[id];
      const ready=a+gap,at=Math.max(ready,previous);b=at+R[id];
      return {name:j,id,start,end:a,previous,ready,at,done:b,idle:at-previous,wait:at-ready}
   });
   return {seq,last:b,sum:add(seq.map(r=>r.done)),idle:b-18}
 }
 const slot=k=>470+91*k,slotY=150;
 const rx=k=>67+80*k,ry=z=>150+62*z;
 function build(i,c,t,lab){
   const chosen=c.job,phase=i===1,select=(k,g)=>phase?g:touch('job',k,g);
   const data=[{id:1,m:1,pos:3},{id:2,m:0,pos:0},{id:3,m:0,pos:1},{id:0,m:1,pos:2}];
   const count=phase?4:1,seen=Math.min(count,Math.floor(t*count+.00000001));
   const j=Math.min(seen,count-1),task=phase?data[j]:{id:chosen,m:P[chosen]<R[chosen]?0:1,pos:P[chosen]<R[chosen]?0:3};
   const f=map(t*count-j,.11,.85);
   let svg=box(22,65,376,236,white)+box(410,65,408,236,white);
   svg+=l(41,94,'Giờ trên mỗi máy',17,stone,630)+r(378,94,phase?'Lượt '+(j+1)+' / 4':'Bấm cột để soi',16,stone);
   for(let k=0;k<4;k++){
     const a=rx(k),isDone=phase&&data.slice(0,seen).some(v=>v.id===k),pick=task.id===k;
     svg+=select(k,box(a-33,106,65,141,pick?tints[k]:cream,pick?colours[k]:wire,9,pick?2.4:1.4)+m(a,131,jobs[k],19,colours[k],740));
     for(let z=0;z<2;z++){
       const y=ry(z)+14;
       svg+=select(k,fade(isDone?.45:1,m(a,y+6,z===0?P[k]:R[k],19,colours[k],720)));
       if(pick&&z===task.m)svg+=glow(a,y,17,colours[k]);
     }
     if(isDone)svg+=line(a-28,242,a+28,137,colours[k],2.2)
   }
   svg+=m(365,171,'M1',16,stone,700)+m(365,233,'M2',16,stone,700)+h(35,378,195,wire,1.2,dash);
   if(lab)svg+=l(39,280,'M1 in trước, M2 gấp sau',17,ink,660);
   svg+=l(430,96,'Thứ tự dùng chung',18,ink,710)+r(799,96,phase?'Johnson':'Nếu chọn mã này',16,stone);
   for(let z=0;z<4;z++){
     const x=slot(z),have=phase?data.slice(0,seen).find(a=>a.pos===z):seen&&task.pos===z?task:null;
     svg+=row(x-35,121,70,58,10,have?tints[have.id]:cream,have?colours[have.id]:wire,1.7);
     svg+=m(x,204,z+1,16,stone,620);
     if(have)svg+=m(x,159,jobs[have.id],25,colours[have.id],750);
     if(z<3)svg+=arr(x+37,150,x+53,150,steel,1.8,6)
   }
   const x=rx(task.id),y=ry(task.m)+14;
   if(seen<count&&f>0){
     // Đưa sách ra giữa hai dòng trước khi đi ngang, đi trên các ô đã có mã.
     const step=(a,b)=>{const q=map(f,a,b);return q*q*(3-2*q)};
     const px=mix(x,404,step(0,.37))+(slot(task.pos)-404)*step(.50,.88);
     const py=195-78*step(.34,.55)+(slotY-117)*step(.86,1);
     const size=.75+.18*step(.88,1);
     svg+=line(x,y+(task.m?-18:18),x,195,colours[task.id],2.6);
     svg+=book(px,py,size,colours[task.id],jobs[task.id])
   }
   const dur=task.m?R[task.id]:P[task.id],act=task.m?'bên phải':'bên trái';
   svg+=m(614,245,jobs[task.id]+' · '+dur+' giờ trên M'+(task.m+1),19,colours[task.id],710);
   svg+=m(614,276,'Đặt ở ô trống ngoài cùng '+act,16,stone,620);
   if(i===0){
     svg+=box(22,314,796,94,cream)+l(40,342,'Chỉ đặt trước việc có thời gian nhỏ nhất bảng',19,ink,710)+l(40,378,'M1 nhỏ nhất  →  đưa lên đầu',17,sea,650)+r(798,378,'M2 nhỏ nhất  →  đẩy xuống cuối',17,plum,670);
     svg+=range(4,k=>choose(22+202*k,435,190,'Xét '+jobs[k],'job',k,c.job===k,colours[k]));
     svg+=m(420,501,'Dãy bên phải chỉ thử vị trí nếu chọn mã này ở lượt đầu.',16,stone,560)
   }else{
     svg+=range(4,k=>{
       const j=data[k],n=j.m?R[j.id]:P[j.id];
       return fade(k<seen?1:.38,groupBox(22+202*k,319,190,'Lượt '+(k+1)+'  ·  '+n+' giờ',jobs[j.id]+' vào ô '+(j.pos+1),colours[j.id],tints[j.id]))
     });
     svg+=l(24,417,'Lịch bạn chọn',17,stone)+r(811,417,names[c.order],20,ink,710);
     svg+=range(4,k=>{
       const o=[0,jon,totalBest,23][k];
       return choose(22+k*202,443,190,names[o],'order',o,c.order===o,teal,17)
     });
   }
   return svg
 }
 const drag=(p,c,i)=>[2,3,5].includes(i)&&within(p,104,108,805,341)?q=>({clock:(q.x-110)/21.5}):null;
 function boxJob(row,z,c,t,lab){
   const j=row.id,start=z?row.at:row.start,finish=z?row.done:row.end,x=tx(start),w=tx(finish)-x;
   const chosen=c.job===j,cy=z?272:150,fill=colours[j];
   const progress=cap((t-start)/(finish-start)),done=progress>=1,active=progress>0&&progress<1;
   let b=rowRect(x,cy,w,fill,tints[j],chosen);
   b+=rowFill(x,cy,w,fill,progress);
   b+=m(x+w/2,cy+5,row.name+(lab&&finish-start>=3?' · '+(finish-start):''),w<34?15:16,ink,710);
   if(done&&w>=82)b+=tick(x+w-12,cy,5,fill);
   if(active)b+=dot(x+w*progress,cy+17,4.3,fill,white,1.4);
   return touch('job',j,b)
 }
 const rowRect=(x,cy,w,col,bg,sel)=>row(x+1.1,cy-23,w-2.2,46,4,bg,col,sel?3:1.4);
 const rowFill=(x,cy,w,col,u)=>row(x+2,cy+14,(w-4)*u,6,2,col);
 function bars(i,c,t,lab,d,a){
   const h0=c.clock*t,tt=tx(h0),ink2=colours[a.id];
   let svg=box(22,66,796,277,white)+l(39,94,'Giờ',16,stone,680);
   for(let k=0;k<=32;k+=2){
      const x=tx(k);svg+=v(x,108,309,k%4?dim:wire,1.1,dash)+m(x,95,k,15,stone,620)
   }
   svg+=l(36,146,'M1',18,ink,730)+l(36,167,'In',16,stone)+l(36,268,'M2',18,ink,730)+l(36,289,'Gấp',16,stone);
   svg+=row(tx(0),249,tx(d.last)-tx(0),46,3,dim);
   for(const rec of d.seq)for(let z=0;z<2;z++)svg+=boxJob(rec,z,c,h0,lab);
   const x1=tx(a.end),x2=tx(a.ready),x3=tx(a.at);
   svg+=v(x1,174,192,ink2,2.5);
   if(c.transfer)svg+=line(x1,192,x2,213,ink2,2.8,dash);else svg+=v(x1,192,213,ink2,2.4);
   if(a.wait)svg+=h(x2,x3,213,brick,3.2);
   svg+=arr(x3,213,x3,244,ink2,2.6,8);
   if(a.wait)svg+=mark(x2,213,ink2,5.4);
   if(c.clock===0)svg+=glow(tx(0),113,7+5*Math.sin(Math.PI*t),tan);
   if(lab)svg+=l(38,222,'Đơn '+a.name,16,ink2,720);
   svg+=v(tt,105,122,ink,2.2)+v(tt,178,247,ink,1.8,dash)+v(tt,300,313,ink,2.1)+diamond(tt,113,tan,6.5);
   const rr=d.seq.find(j=>h0>=j.start&&h0<j.end),ss=d.seq.find(j=>h0>=j.at&&h0<j.done);
   svg+=l(40,330,'Giờ '+fmt(h0,1),17,tan,710)+m(282,330,'M1  ·  '+(rr?'in '+rr.name:'rảnh'),17,sea,680)+m(492,330,'M2  ·  '+(ss?'gấp '+ss.name:'rảnh'),17,plum,680)+r(796,330,'Xong lúc '+d.last+' h',17,ink,700);
   return svg
 }
 function complete(i,c,t,lab,d,a){
   let svg=bars(i,c,t,lab,d,a),col=colours[a.id];
   svg+=range(4,k=>choose(22+k*78,359,67,jobs[k],'job',k,c.job===k,colours[k],18));
   svg+=r(815,382,'Lịch  '+names[c.order]+'  ·  chuyển '+c.transfer+' giờ',17,stone,630);
   if(i===2)svg+=groupBox(22,413,251,'Đơn '+a.name+' tới M2',a.ready+' giờ',col,tints[a.id])+groupBox(284,413,254,'M2 rảnh từ',a.previous+' giờ',sea,sky)+groupBox(550,413,268,'Bắt đầu gấp',lab?a.at+' giờ':'?',teal,mint);
   if(i===3)svg+=groupBox(22,413,251,'Xong in '+a.name,a.end+' giờ',col,tints[a.id])+groupBox(284,413,254,'Bắt đầu gấp',a.at+' giờ',teal,mint)+groupBox(550,413,268,'Chờ sau vận chuyển',lab?a.wait+' giờ':'?',brick,rose);
   if(i===5)svg+=groupBox(22,413,251,'Tổng giờ gấp','18 giờ',teal,mint)+groupBox(284,413,254,'Tổng giờ M2 rảnh',d.idle+' giờ',tan,gold)+groupBox(550,413,268,'Tổng mốc xong',d.sum+' giờ',plum,lilac);
   svg+=l(24,502,'Vạch ngắn dưới mỗi ô cho biết phần đã làm.',16,stone,570)+r(812,502,'Bấm mã để xem đường chuyển.',16,stone,570);
   return svg
 }
 function ranking(c,t,lab){
   const all=orders.map((o,k)=>run(k,c.transfer));
   let svg=l(24,84,'Lịch',17,ink,710)+m(206,84,'Hết việc',17,sea,700)+m(341,84,'Tổng các mốc xong',17,plum,700)+r(816,84,'Bấm một ô để chọn lịch',16,stone,620);
   for(let j=0;j<24;j++){
     const x=22+200*(Math.floor(j/6)),y=99+54*(j%6),a=all[j],selected=c.order===j,f=map(t,j*.023,.41+j*.023);
     let g=box(x,y,195,48,selected?gold:white,selected?tan:wire,7,selected?2.5:1.2);
     g+=l(x+11,y+30,orders[j],17,ink,720)+m(x+102,y+23,a.last,17,sea,710)+m(x+158,y+23,a.sum,17,plum,710);
     g+=ribbon(x+76,y+30,50,f*a.last,32,ice,sea)+ribbon(x+133,y+30,50,f*a.sum,90,lilac,plum);
     svg+=touch('order',j,g)
   }
   svg+=h(22,818,430)+l(24,457,'Cùng lịch trên cả hai máy  ·  '+names[c.order],17,stone,650);
   if(lab)svg+=r(814,457,'Mỗi lần chuyển '+c.transfer+' h',16,stone);
   const a=all[c.order];
   svg+=l(24,493,'Xong cả nhóm sau '+a.last+' giờ',18,sea,730)+r(815,493,'Tổng mốc xong '+a.sum+' giờ',18,plum,720);
   return svg
 }
 function scene(i,c,t,lab){
   const d=run(c.order,c.transfer),a=d.seq.find(r=>r.id===c.job);
   let svg=title(['Chọn ô nhỏ nhất','Lấp dãy từ hai đầu','Khi nào gấp được?','Chờ máy hay đang chuyển?','Xét cả 24 lịch','Thử kéo dài chuyển đơn'][i],'Hai máy nối tiếp  ·  bốn đơn');
   svg+=i<2?build(i,c,t,lab):i===4?ranking(c,t,lab):complete(i,c,t,lab,d,a);
   const look=[
     'So cả **tám số** trong bảng. Nhỏ nhất ở máy 1 thì điền ô đầu còn trống. Nhỏ nhất ở máy 2 thì điền ô cuối còn trống. Ở đây vị trí bên phải chỉ minh họa điều sẽ làm nếu chọn cột bạn vừa bấm.',
     'Mỗi lần đã đặt một mã, gạch **cả hai số của mã đó**. Tua từng lượt để thấy ô trống thu hẹp từ hai phía. Hai máy dùng cùng một dãy.',
     'Đơn '+a.name+' tới máy gấp lúc **'+a.ready+'**, máy gấp xong việc trước lúc **'+a.previous+'**. Mốc bắt đầu là số lớn hơn. Bấm vào một trong hai khối của cùng mã để lần theo đường đi.',
     'Sau in, đơn '+a.name+' đi '+c.transfer+' giờ rồi chờ thêm '+a.wait+' giờ. Nét đứt biểu diễn thời gian chuyển, đoạn ngang đỏ là thời gian đơn đã đến mà máy chưa rảnh. Đoạn xám trên hàng M2 là lúc **máy** rảnh.',
     'Trong từng ô lịch, số xanh là giờ hoàn tất việc cuối. Số tím cộng bốn mốc xong trên M2. Cả bốn đơn đến lúc 0 nên chia tổng mốc xong cho 4 được thời gian lưu trung bình. Hai thanh dùng hai thang riêng.',
     'Giữ cùng thứ tự. Nếu mọi đơn mất thêm cùng một thời gian chuyển mà không tranh phương tiện, toàn bộ mốc M2 cùng dời. Giờ cuối tăng một lần thời gian chuyển, còn tổng bốn mốc tăng bốn lần.'
   ][i];
   return {svg,look}
 }
 problem(10,3,[0,13,14],{
   label:'Hai máy bận, đơn nào phải chờ?',
   goal:'Xếp bốn đơn qua máy in và máy gấp bằng quy tắc Johnson. Dựng biểu đồ Gantt, chọn từng đơn để theo dấu chờ và so **giờ xong cả nhóm** với **thời gian lưu trung bình**.',
   limit:'Mọi đơn có từ giờ 0, cùng đi M1 rồi M2 theo một thứ tự chung. Máy làm từng đơn không bị gián đoạn. Có chỗ đợi giữa hai máy. Johnson cơ bản bỏ qua thời gian chuyển. Bài mở rộng chỉ thêm cùng thời gian chuyển cho mọi đơn, có đủ phương tiện độc lập.',
   source:'Theo mục 10.1–10.3, tài liệu UNETI, UC Berkeley RIOT và University of Kentucky về điều độ. Các cặp giờ được đặt riêng cho bài. Bảng 24 lịch tính lại lần lượt từ điều kiện sẵn sàng của đơn và máy.',
   preview:[3,{order:jon,job:3,clock:8,transfer:0}],
   controls:[['order','Thứ tự chung trên hai máy',names,0],['job','Đơn đang theo dõi',jobs,2],['clock','Vạch giờ trên lịch',0,32,1,12,'giờ'],['transfer','Thời gian chuyển mỗi đơn',0,2,1,0,'giờ']],
   sketch:{phase:3,values:{order:jon,job:3,clock:8,transfer:0},pins:[
    ['Đầu khối in D',tx(2),150,15],['Cuối khối in D',tx(5),150,15],['Điểm D đã sẵn sàng để gấp',tx(5),213,15],['Hết chờ, M2 vừa rảnh',tx(8),213,15],['Bắt đầu khối gấp D',tx(8),272,15]]},
   drag,point:atCursor(drag),
   steps:[
    step('Tìm một số nhỏ nhất','Bảng cho thời gian từng đơn ở hai máy. Trước khi bấm chọn, tìm số nhỏ nhất còn có trong toàn bảng. Thử một đơn sai để xem vì sao phải kiểm cả tám ô.','Vẽ hai hàng và bốn cột. Khoanh số nhỏ nhất rồi kéo tên việc sang đầu hoặc cuối dãy tùy hàng chứa số đó.',
      set('Bấm chọn đơn phải được xét đầu tiên theo Johnson.','job',1,'Giá trị nhỏ nhất là 1 giờ, nằm ở bước gấp của B. B được xét đầu tiên nhưng được xếp vào vị trí cuối.','Đừng cộng thời gian hai máy theo từng cột. So từng ô của cả hai hàng.')),
    step('Lấp từ hai đầu','Tua chậm để quan sát thứ tự lấy các ô ra khỏi bảng. Ghi riêng thứ tự xét và thứ tự thực hiện. Tắt phần phát nếu muốn tự giải trước.','Vẽ bốn ô trống. Đặt B ở cuối, rồi tự điền ba mã còn lại. Viết cùng dãy ở hai hàng máy.',
      set('Chọn thứ tự chung đúng với bốn lượt Johnson đã dựng.','order',jon,'B có 1 ở M2 nên đặt cuối. C có 2 ở M1 nên đặt đầu. D có 3 ở M1 đi vào ô thứ hai. A còn ô thứ ba. Lịch thực hiện là C → D → A → B.','Lượt xét đầu tiên có thể đưa một mã xuống cuối lịch. Đừng chép nguyên chuỗi xét.')),
    step('Hai điều kiện sẵn','Đặt lịch C → D → A → B và chưa tính chuyển đơn. Sau khi in, D đã sẵn lúc 5 nhưng máy gấp còn bận. Hãy kéo vạch đến lúc D thực sự bắt đầu trên M2.','Đánh dấu lúc D in xong, lúc C gấp xong. Dựng đầu thanh gấp D vào mốc muộn hơn.',
      set('Chọn CDAB, theo D, đặt chuyển 0 và kéo vạch đến lúc M2 bắt đầu D.','clock',8,'C in xong ở 2 và gấp trong 6 giờ nên M2 bận tới 8. D in xong ở 5, phải chờ 3 giờ. Bắt đầu gấp D vào 8.','D sẵn sớm chưa làm M2 rảnh. Đọc điểm cuối thanh C trên M2.',{order:jon,job:3,transfer:0})),
    step('Đo riêng thời gian chờ','Chọn một đơn bất kỳ. Từ cuối in đến đầu gấp có thể gồm hai phần, vận chuyển và chờ. Dùng cùng mốc giờ ở cả hai hàng.','Tự nối hai khối của D rồi đánh dấu phần chuyển, phần chờ. Tô các khoảng M2 rảnh bằng một nét khác.',
      (i,c)=>{const a=run(c.order,c.transfer).seq.find(z=>z.id===c.job);return calc('Trong lịch '+orders[c.order]+', đơn '+a.name+' chờ bao nhiêu giờ sau khi đã tới máy gấp?',a.wait,'giờ','In xong ở '+a.end+', chuyển '+c.transfer+' giờ nên tới M2 ở '+a.ready+'. Bắt đầu gấp ở '+a.at+'. Chờ thêm '+a.at+' − '+a.ready+' = '+a.wait+' giờ.','Đừng tính thời gian vận chuyển là chờ máy. Nếu máy rảnh trước khi đơn đến thì thời gian đợi của đơn là 0.')}),
    step('Đổi hàm mục tiêu','So đủ 24 dãy. Mốc cuối sớm nhất cho biết lúc có thể đóng xưởng. Tổng mốc xong nhỏ hơn thường có lợi khi muốn các đơn ở lại xưởng ít giờ hơn.','Chép hai lịch có cột xanh nhỏ nhất và cột tím nhỏ nhất. Dựng bốn mốc hoàn tất máy 2 rồi cộng để kiểm từng lịch.',
      set('Đặt chuyển 0 và chọn lịch làm thời gian lưu trung bình nhỏ nhất.','order',totalBest,'CBDA có các mốc 8, 9, 17, 22. Tổng 56 nên trung bình 14 giờ. CDAB xong cả nhóm sớm hơn ở 20 nhưng tổng 62, trung bình 15,5 giờ. Hai mục tiêu chọn khác lịch.','Xét số tím trong từng ô. Chia cho cùng bốn đơn không thay thứ tự so sánh.',{transfer:0})),
    step('Thay điều kiện chuyển','Theo lại CDAB lúc chưa có thời gian chuyển. Sau đó thêm 2 giờ cho mỗi đơn. Mỗi đơn có phương tiện riêng nên không phải chờ vận chuyển.','Giữ máy in tại chỗ. Dịch cả hàng máy gấp sang phải 2 giờ. So mốc cuối mới với tổng bốn mốc mới.',
      calc('Ở lịch CDAB, nếu mỗi đơn chuyển 2 giờ độc lập thì cả nhóm hoàn tất lúc giờ thứ mấy?',22,'giờ','Chưa chuyển, M2 có thể bắt đầu sớm nhất ở 2 và cần 18 giờ làm việc. CDAB đạt cận 20. Thêm 2 giờ độc lập dời toàn bộ M2 sang phải 2 giờ, kết thúc ở 22. Tổng các mốc xong tăng 8 giờ.','Từng mốc sẵn ở M2 tăng cùng 2 giờ. Không cộng dồn bốn lần vào riêng mốc cuối.'))
   ],scene
 })
}
})();

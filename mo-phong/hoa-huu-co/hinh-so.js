/* Hình CH2111 tự dựng theo chức năng. Không thể hiện đủ chi tiết để lắp hay vận hành hệ thật. */
const HinhSoHH=(()=>{
'use strict';
const {esc}=BanVe.api;
const paper='#fffaf1',teal='#145c5b',ink='#203c48',amber='#91471c',glass='#edf8fa',water='#91d6d9',sample='#f5c87a',blue='#245e85',rose='#c04442';
const path=(d,stroke=ink,fill='none',w=3,more='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const line=(x1,y1,x2,y2,c=ink,w=3,more='')=>path(`M${x1} ${y1}L${x2} ${y2}`,c,'none',w,more);
const rect=(x,y,w,h,bg=paper,edge=ink,r=6,a=2.6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}" stroke="${edge}" rx="${r}" stroke-width="${a}"/>`;
const oval=(x,y,rx,ry,bg=paper,c=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${bg}" stroke="${c}" stroke-width="2.7"/>`;
const label=(x,y,t,n=21,c=ink,b=650)=>`<text x="${x}" y="${y}" font-size="${n}" fill="${c}" text-anchor="middle" font-weight="${b}">${esc(t)}</text>`;
const times=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
const group=(x,y,scale,b)=>`<g transform="translate(${x} ${y}) scale(${scale})">${b}</g>`;
const svg=(prefix,h,caption,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 ${h}" role="img" aria-label="${esc(caption)}" font-family="Segoe UI, Arial, sans-serif"><defs><marker id="${prefix}-pointer" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M1 1L7 4.5L1 8" fill="none" stroke="${teal}" stroke-width="1.7"/></marker></defs>${body}</svg>`;
const pin=(n,x,y,a,b)=>line(x,y,a,b,amber,2.5)+oval(a,b,4,4,amber,amber)+oval(x,y,18,18,amber,amber)+label(x,y+7,n,21,paper,700);
const pins=(...items)=>items.map(([x,y,a,b],i)=>pin(i+1,x,y,a,b)).join('');
const caption=(x,t)=>label(x,365,t,21,teal);
function flow(ch,profile,id){
 const {inputs,flow}=profile;
 const arrow=`marker-end="url(#${id}-pointer)"`;
 const total=inputs.length;
 const xs=total===3?[115,340,565]:total===2?[186,494]:[340];
 const width=total===3?102:129;
 let body=rect(0,0,680,456,paper,'none',0);
 body+=xs.map((x,i)=>oval(x,48,width,31,'#e6f3eb',teal)+label(x,55,inputs[i],21,teal)).join('');
 body+=xs.map(x=>path(`M${x} 80V97H340`,teal,'none',2.6)).join('');
 body+=line(340,97,340,118,teal,2.6,arrow);
 body+=rect(170,122,340,49,'#e4f3eb',teal,3)+label(340,154,flow[0],22,teal);
 body+=line(340,172,340,196,teal,2.6,arrow);
 body+=path('M205 200H475L495 216V236L475 252H205L185 236V216Z',blue,'#e4eff8',2.8)+label(340,233,flow[1],22,blue);
 body+=line(340,253,340,277,teal,2.6,arrow);
 body+=rect(170,281,340,49,'#e4f3eb',teal,3)+label(340,313,flow[2],22,teal);
 body+=line(340,331,340,354,teal,2.6,arrow);
 body+=path('M340 358L515 400L340 442L165 400Z',amber,'#ffe4bd',2.8)+label(340,407,flow[3],22,amber);
 body+=label(82,153,ch===1?'Đối chiếu':'Thao tác',19,teal)+label(87,233,'Trung gian',19,blue)+label(82,313,'Thao tác',19,teal)+label(82,407,'Kết quả',19,amber);
 return svg(id,456,inputs.join(' và ')+'. '+flow.join(' → '),body);
}
function column(){
 let s=rect(94,304,162,19,'#e4e3dc')+path('M121 63H220V298Q220 304 214 304H127Q121 304 121 298V63',ink,glass);
 s+=path('M124 164Q170 182 217 164V300H124Z','none',water,0)+path('M124 164Q170 182 217 164',teal);
 s+=times(22,i=>line(123,78+i*10,123+(i%5?17:33),78+i*10,ink,2));
 s+=line(81,173,267,173,blue,2,'stroke-dasharray="6 6"')+line(113,63,228,63);
 s+=rect(331,228,289,85,'#e3e4de',ink,10)+rect(360,184,231,36,'#efdecb',ink,8)+rect(352,220,248,9,'#baa38d',ink,3);
 s+=rect(383,249,168,42,'#d1eadf',teal,3)+label(470,278,'••,•••  g',25,teal);
 s+=oval(582,271,12,12,'#f8eed3',amber)+label(475,207,'Mã bì',18,ink);
 return s+pins([65,108,137,109],[278,137,176,172],[409,132,464,184],[575,101,521,253])+caption(170,'Ống đong')+caption(470,'Cân ảo');
}
function filter(){
 let s=path('M103 198H168V230L224 302Q230 317 212 317H66Q48 317 54 302L103 230Z',ink,glass);
 s+=path('M77 277H198L221 306Q224 314 211 314H66Q55 314 57 306Z','none',water,0);
 s+=path('M46 77H226L152 167V214H120V167Z',ink,glass)+path('M60 86L136 159L212 86',teal,'#f1e4c9',2.5);
 s+=times(15,j=>oval(114+12*(j%5),108+10*Math.floor(j/5),4,3,sample,amber));
 s+=path('M390 82V270Q390 319 441 319H536Q551 319 551 296V79',ink,glass);
 s+=path('M393 125H548V303Q548 316 536 316H441Q393 316 393 270Z','none',water,0);
 s+=path('M551 178H596Q616 178 617 204V277Q617 291 603 291H551M551 202H591V267H551',ink,water,2.5);
 s+=rect(457,26,18,254,paper,ink,8)+rect(463,109,6,160,rose,'none',3)+oval(466,272,6,7,rose,rose);
 s+=times(15,j=>line(457,47+j*8,463,47+j*8,ink,1.7));
 s+=rect(489,170,14,108,glass,ink,4)+rect(492,252,8,21,sample,'none',2);
 return s+pins([272,92,160,119],[274,246,188,252],[608,90,498,206],[372,44,467,70])+caption(143,'Phễu lọc')+caption(495,'Ảnh mao quản');
}
function flask(cold){
 let s=rect(120,301,443,26,'#bab9b0',ink,5);
 s+=path('M140 169V277Q140 301 164 301H515Q539 301 539 277V169',ink,glass);
 s+=path('M143 214H536V277Q536 298 515 298H164Q143 298 143 277Z','none',water,0);
 s+=path('M304 97H377V146L460 267Q470 289 444 291H238Q210 290 221 266L304 146Z',ink,glass);
 s+=path('M262 213H418L457 269Q465 287 441 288H239Q216 287 224 269Z','none',sample,0);
 s+=line(298,96,384,96)+times(4,j=>line(293-j*8,169+12*j,315-j*8,169+12*j,blue,2));
 if(cold){
  s+=rect(295,70,91,25,'#abb1ac',ink,6)+oval(341,72,11,4,paper,ink)+rect(307,268,66,13,paper,teal,6);
  s+=rect(292,216,43,43,'none',blue,2)+rect(351,216,43,43,'none',blue,2);
  s+=times(3,j=>oval(305+8*j,226+(j%2)*15,3,3,amber,amber))+times(9,j=>oval(359+12*(j%3),225+12*Math.floor(j/3),3,3,amber,amber));
  s+=pins([247,64,305,137],[95,218,163,242],[569,315,365,274],[520,126,377,230]);
 }else{
  s+=group(181,56,1,`<g transform="rotate(-7 6 105)">${rect(0,0,13,211,paper,ink,6)}${rect(4,81,5,128,rose,'none',2)}${oval(6,205,5,6,rose,rose)}</g>`);
  s+=line(368,42,321,269,'#7c9297',8);
  s+=pins([91,211,165,232],[110,115,199,258],[527,103,394,170],[552,271,394,247]);
 }
 return s+caption(340,cold?'Mẫu và hai ô quan sát':'Bể và bình chứa mẫu');
}
function bulb(x,y,r){
 return path(`M${x-10} ${y-r-26}V${y-r+2}A${r} ${r} 0 1 0 ${x+10} ${y-r+2}V${y-r-26}Z`,ink,glass)+path(`M${x-r+4} ${y+5}A${r-4} ${r-4} 0 0 0 ${x+r-4} ${y+5}Z`,'none',sample,0);
}
function phase(ch){
 const ester=ch===5;
 const x=ester?230:106;
 let s=bulb(x,264,45)+path(`M${x} 194V112L${x+213} 188V220`,ink,'none',8);
 s+=path(`M${x} 194V112L${x+213} 188V220`,glass,'none',3);
 s+=group(x+37,126,1,`<g transform="rotate(20)">${rect(0,-13,146,26,'#b5e0ed',ink,3)}${line(0,0,146,0,paper,7)}${line(0,-5,146,-5,teal,2)}${line(0,5,146,5,teal,2)}</g>`);
 s+=bulb(x+213,278,33);
 s+=times(3,j=>oval(x+213,222+j*10,2.6,3.4,teal,teal));
 const fx=ester?582:543;
 s+=group(fx,0,1,path('M-17 78H17V99Q83 133 15 233V249H-15V233Q-83 133 -17 99Z',ink,glass)+
  path('M-39 144H39Q40 184 12 231H-12Q-40 184 -39 144Z','none',water,0)+
  path('M-35 122H35L39 145H-39Z','none',sample,0)+line(-39,145,39,145,teal,3)+line(0,247,0,303,ink,7)+rect(-16,254,33,16,paper,ink,4));
 if(ester){
  s+=bulb(78,264,43)+rect(61,63,34,130,'#d5ecf0',ink,4)+times(4,j=>oval(78,80+j*31,10,15,paper,teal));
  s+=label(78,335,'I',19,ink)+label(335,335,'II',19,ink)+label(fx,335,'III',19,ink);
  s+=pins([131,70,79,121],[337,63,321,145],[504,234,452,273],[644,87,587,145]);
 }else{
  s+=path('M40 202Q30 181 44 166T43 130M66 202Q54 181 67 165T65 127',teal,'none',3,'stroke-dasharray="6 6"');
  s+=pins([42,265,96,263],[208,76,203,148],[379,227,323,274],[629,158,543,145]);
 }
 return s+caption(ester?324:205,ester?'Ba hình đọc riêng':'Ngưng tụ và thu')+(ester?'':caption(fx,'Mẫu hai pha'));
}
function gear(n,profile,id){
 const draw=[column,filter,()=>flask(false),()=>flask(true),()=>phase(5),()=>phase(6)][n-1];
 return svg(id,390,'Hình nhận diện. '+profile.apparatus,rect(0,0,680,390,paper,'none',0)+draw());
}
return {flow,gear};
})();

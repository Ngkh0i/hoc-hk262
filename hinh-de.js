'use strict';
// Nét vẽ và bảng truy cập dùng chung dữ liệu. Không tham chiếu đáp án.
function mkVisual([kind,title,rows]){
 if(kind==='net')kind='netso';
 const number=x=>x==null?'?':typeof x==='number'?x.toLocaleString('vi-VN',{maximumFractionDigits:6}):x;
 const e=x=>esc(String(number(x)));
 const col=['#066a67','#943619','#3652a3','#823484','#45480f','#694b47'];
 const figure=(graph,caption,tableOnly=false)=>'<figure class="mk-viz"><figcaption>'+esc(title)+'</figcaption>'+graph+(tableOnly?'':'<details class="mk-alt"><summary>Đọc hình bằng bảng</summary>'+caption+'</details>')+'</figure>';
 const tbl=arr=>'<div class="mk-gridbox" role="region" tabindex="0" aria-label="'+esc(title)+'"><table class="mk-data"><thead><tr>'+arr[0].map(k=>'<th scope="col">'+e(k)+'</th>').join('')+'</tr></thead><tbody>'+arr.slice(1).map(row=>'<tr>'+row.map((x,i)=>i?'<td>'+e(x)+'</td>':'<th scope="row">'+e(x)+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const text=(x,y,a,s=14,c='#183448',align='middle',w=600)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+c+'" text-anchor="'+align+'" font-weight="'+w+'">'+e(a)+'</text>';
 const line=(x,y,X,Y,stroke='#d2d9d9',width=1,z='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+stroke+'" stroke-width="'+width+'" '+z+'/>';
 const rect=(x,y,w,h,c,r=0,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'" '+extra+'/>';
 const dot=(x,y,r,c,ext='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+ext+'/>';
 const ui=typeof openVisual==='function'&&typeof document!=='undefined';
 const svg=(w,h,body,alt)=>(ui?'<button type="button" class="mk-pic" title="Phóng to hình" aria-label="Phóng to hình. '+esc(title+'. '+alt)+'" aria-haspopup="dialog" data-act="zoom">':'<div class="mk-pic">')+'<svg role="img" aria-label="'+esc(title+'. '+alt)+'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" style="width:'+w+'px" font-family="Arial, sans-serif">'+rect(0,0,w,h,'#fffefa',9)+body+'</svg>'+(ui?'</button>':'</div>');
 if(kind==='netve'){
  const [w,h,tab,parts]=rows;
  const body=parts.map(([tag,...a])=>{
    if(tag==='t')return text(...a);
    if(tag==='d')return dot(...a);
    if(tag==='r')return rect(...a);
    if(tag==='l')return line(...a);
    if(tag==='p'){
      const [data,fill,ink,thick,dash]=a;
      return '<path d="'+e(data)+'" fill="'+e(fill)+'" stroke="'+e(ink)+'" stroke-width="'+Number(thick)+'" stroke-linejoin="round" stroke-linecap="round"'+(dash?' stroke-dasharray="'+e(dash)+'"':'')+'/>';
    }
    if(tag==='o'){
      const [x,y,rx,ry,fill,ink,thick]=a;
      return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+e(fill)+'" stroke="'+e(ink)+'" stroke-width="'+thick+'"/>';
    }
    return ''
  }).join('');
  return figure(svg(w,h,body,tab.map(r=>r.join(', ')).join('. ')),tbl(tab));
 }
 if(kind==='tb'){
  const W=376,H=114*rows.length+54,base='#0b5374',rna='#b13b25',nuc='#664381',out='#246259';
  let body='',alt=[],table=[['Tế bào','Quanh DNA chính','RNA vẽ bằng cam','Ribosome']];
  const path=(p,c,w,bg='none')=>'<path d="'+p+'" stroke="'+c+'" stroke-linecap="round" stroke-linejoin="round" fill="'+bg+'" stroke-width="'+w+'"/>';
  const rib=(x,y)=>dot(x,y-3,5,'#2c7564','stroke="#fffefa" stroke-width="1"')+dot(x,y+3,3.4,'#184937','stroke="#fffefa" stroke-width=".6"');
  const circ=(x,y,a,b,c,r,fill)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" stroke="'+c+'" stroke-width="'+r+'" fill="'+fill+'"/>';
  rows.forEach(([name,typ],i)=>{
   const k=typ==='K',y=i*114+59;
   const detail=[name,k?'Không có màng nhân':'Có màng bao riêng',k?'Liền từ vùng DNA đến hạt':'Hai nét, trong và ngoài khoang',k?'Trên nét RNA gần DNA và trong bào tương':'Ngoài khoang bao DNA'];
   table.push(detail);alt.push(name+'. '+detail.slice(1).join(', '));
   body+=text(24,y+5,name,16,'#234454')+line(8,y+56,W-8,y+56,'#e1e6de');
   if(k)body+=rect(52,y-41,298,82,'#edf6f1',40,'stroke="#246259" stroke-width="2.3"')+rect(56,y-37,290,74,'none',37,'stroke="#559180" stroke-width="1.2"');
   else body+=circ(202,y,149,51,out,2.4,'#eef6f3')+circ(202,y,145,47,'#67978e',1.1,'none')+circ(151,y,54,35,nuc,2.4,'#f5eefb')+circ(151,y,50,31,nuc,1,'none');
   if(!k)for(let a of [.1,1.18,3.6,5.52]){
    const x=151+52*Math.cos(a),dy=y+33*Math.sin(a);
    body+=dot(x,dy,4,'#eef6f3')+dot(x,dy,2.7,'#dfc9f2','stroke="#684678" stroke-width="1.1"');
   }
   let wave=(off)=>Array.from({length:81},(_,j)=>{
    const a=(k?2:1.8)*Math.PI*j/80,dx=32*Math.cos(a)+7*Math.sin(5*a+off),dy=14*Math.sin(2*a)+6*Math.sin(5*a+off);
    return (j?'L':'M')+(151+dx).toFixed(1)+' '+(y+dy).toFixed(1)
   }).join(' ')+(k?' Z':'');
   body+=path(wave(i*.7),'#fffefa',4.2)+path(wave(i*.7),base,2.4);
   if(k)body+=path('M171 '+(y-7)+' q15 -15 35 0 t37 0 t41 0 t31 1',rna,2.7)+rib(218,y-1)+rib(256,y-13)+rib(297,y-2)+rib(119,y+24)+rib(268,y+21)+rib(85,y-15);
   else body+=path('M160 '+(y-6)+' q9 12 19 7 t14 1 M218 '+(y+7)+' q13 -13 28 0 t30 0 t34 0',rna,2.7)+rib(234,y+1)+rib(265,y+13)+rib(297,y+1)+rib(271,y-20)+rib(216,y-24)+rib(235,y+28);
  });
  const y=H-24;
  body+=path('M13 '+y+'q4 -7 8 0t8 0',base,2.4)+text(36,y+4,'DNA',12,base,'start')+line(82,y,101,y,rna,2.6)+text(106,y+4,'RNA',12,rna,'start')+rib(163,y)+text(174,y+4,'Ribosome',12,out,'start')+circ(256,y,9,6,nuc,1.8,'#f5eefb')+text(271,y+4,'Màng nhân',12,nuc,'start');
  return figure(svg(W,H,body,alt.join('. ')),tbl(table))
 }
 if(kind==='hoa'){
  const [head,...data]=rows,n=head.length-1,m=data.length,left=26+Math.max(...rows.map(r=>r[0].length))*7,sw=59,sh=61;
  const w=Math.max(318,left+sw*n+9),h=29+sh*m+38;
  const kinds={'Đ':['Đỏ','#db5263','#8f1734','#ffe59c'],'V':['Vàng','#ffcf56','#986004','#fffbef'],'T':['Trắng','#fffef8','#4d6982','#fed982'],'H':['Hồng','#f7b8d3','#9d4462','#fff1be'],'?':['Chưa rõ','#e3e8ea','#41566a','#efefef']};
  let body=text(left-7,20,head[0],12,col[0],'end');
  head.slice(1).forEach((p,j)=>body+=text(left+sw*(j+.5),20,p,13));
  const fl=(x,y,t)=>{
   const [name,fill,edge,disc]=kinds[t];
   let s='';
   if(t==='?')return dot(x,y,18,'#f5f6f6','stroke="#598290" stroke-dasharray="3 2"')+text(x,y+6,'?',17);
   for(let a=0;a<5;a++){
    s+='<g transform="rotate('+a*72+' '+x+' '+y+')"><path d="M'+x+' '+y+' c-5 -1 -13 -14 -7 -20 q3 -4 7 -1 q4 -3 7 1 c6 6 -2 19 -7 20 Z" fill="'+fill+'" stroke="'+edge+'" stroke-width="1.2"/><path d="M'+x+' '+(y-9)+' q -1 -3 -3 -6 M'+x+' '+(y-9)+' l3 -6" fill="none" stroke="'+edge+'" stroke-width=".8" opacity=".58"/></g>';
   }
   return s+dot(x,y,8.6,disc,'stroke="'+edge+'" stroke-width="1.1"')+text(x,y+4.2,t,12,'#332419')
  }
  data.forEach(([label,...r],j)=>{
   const y=27+sh*(j+.5);
   body+=rect(4,y-sh/2+1,w-8,sh-2,j%2?'#f4f4f0':'#eaf3ee',7)+text(left-7,y+4,label,13,'#1e3f4f','end');
   r.forEach((t,i)=>body+=fl(left+sw*(i+.5),y,t));
  });
  const cats=Object.keys(kinds).filter(t=>data.some(v=>v.slice(1).includes(t)));
  const fw=(w-10)/cats.length;
  cats.forEach((t,i)=>{body+=text(5+fw*(i+.5),h-12,t+' · '+kinds[t][0],12,kinds[t][2])});
  const table=[head,...data.map(([l,...r])=>[l,...r.map(t=>kinds[t][0])])];
  return figure(svg(w,h,body,table.map(r=>r.join(', ')).join('. ')),tbl(table))
 }
 if(kind==='cap'){
  const [head,...data]=rows,step=72,left=16+Math.max(...rows.map(r=>r[0].length))*9,w=left+step*(head.length-1)+6,h=32+data.length*56;
  let body=text(left-8,20,head[0],12,'#39515a','end');
  head.slice(1).forEach((v,i)=>body+=text(left+step*(i+.5),20,v,14));
  data.forEach(([name,...cells],j)=>{
   const y=29+(j+.5)*56;
   body+=rect(6,y-26,w-12,52,j%2?'#eef3f2':'#f4f1e8',6)+text(left-8,y+4,name,14,col[j%col.length],'end');
   cells.forEach((v,i)=>{
    const x=left+step*(i+.5),tone=['#224d73','#563987','#853416','#076052','#903561','#496327'][i%6];
    if(i>0)body+=line(x-step/2,y-19,x-step/2,y+19,'#a8baba',1);
    const words=v.split('/');
    if(words.length===1){body+=text(x,y+5,v,15);return}
    words.forEach((a,k)=>{
     const u=x+(k?13:-13);
     body+=rect(u-9,y-20,18,40,'#fffefa',9,'stroke="'+tone+'" stroke-width="1.1"')+line(u-8.5,y-13,u+8.5,y-13,tone,2)+text(u,y+6,a,15,tone);
    });
   })
  });
  return figure(svg(w,h,body,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
 }
 if(kind==='kham'){
  const [head,...data]=rows,step=53,h=38+data.length*52,left=Math.max(...rows.map(r=>r[0].length))*8+21,w=left+step*(head.length-1)+12;
  let body=text(left-10,20,head[0],12,'#284055','end');
  head.slice(1).forEach((t,i)=>body+=text(left+step*(i+.5),20,t,13,col[0]));
  const types=[...new Set(data.flatMap(r=>r.slice(1)).filter(t=>t!=='?'))];
  data.forEach(([name,...r],j)=>{
   const y=30+52*(j+.5);
   body+=text(left-10,y+4,name,13,'#324654','end');
   r.forEach((a,i)=>{
    const k=types.indexOf(a),x=left+(i+.5)*step,edge=k<0?'#7c8791':col[k%col.length],b=k<0?'#f2f5f5':['#dcefea','#f8dfce','#dadef2','#eedcf0','#e2e5cd','#efe1dd'][k%col.length],g=(i+2*j)%3;
    body+='<path d="M '+(x-24)+' '+(y-12)+' q '+(2+g)+' -14 14 -12 l 21 '+g+' q 13 -1 13 11 l '+g+' 24 q -3 13 -15 13 l -23 '+(-g)+' q -13 -3 -11 -13 Z" fill="'+b+'" stroke="'+edge+'" stroke-width="1.2"/>';
    const xx=x-1+g,yy=y-1+g;
    body+=dot(xx,yy,15,'#fffefa','stroke="'+edge+'" stroke-width="1.5"'+(k<0?' stroke-dasharray="2 3"':''))+text(xx,yy+4.5,a,a.length===3?12:14,edge);
   });
  });
  return figure(svg(w,h,body,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
 }
 if(kind==='lai'){
  const [head,...data]=rows,w=316,h=236,c0='#006863',c1='#853521',ink='#2d4556';
  let body=text(193,19,head[0],14,c0)+text(37,50,'Hàng',13,c1);
  for(let i=0;i<2;i++){
   const x=135+116*i,y=96+i*77;
   body+=rect(x-54,27,108,31,'#e0f1ec',6)+text(x,49,head[i+1],18,c0)+rect(8,y-32,57,64,'#fbece3',7)+text(36,y+7,data[i][0],18,c1);
  }
  data.forEach((r,i)=>r.slice(1).forEach((v,j)=>{
   const x=135+116*j,y=96+i*77;
   const bg=v==='?'?'#f7f6ee':'#edf1f7';
   body+=rect(x-54,y-34,108,69,bg,7,'stroke="#acbccc" stroke-width="1"'+(v==='?'?' stroke-dasharray="4 3"':''));
   body+=text(x-43,y-17,(i+1)+'·'+(j+1),11,'#536372','start');
   if(v==='?')body+=text(x,y+11,'?',23,ink);
   else body+=dot(x-17,y+5,15,'#fff6e8','stroke="'+c1+'" stroke-width="1.2"')+text(x-17,y+12,v[0],20,c1)+dot(x+17,y+5,15,'#fffefa','stroke="'+c0+'" stroke-width="1.2"')+text(x+17,y+12,v[1],20,c0);
  }));
  body+=text(157,226,'Đọc chữ từ hàng trước, từ cột sau',13,ink);
  return figure(svg(w,h,body,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
 }
 if(kind==='doi'){
  const [head,...data]=rows,max=Math.max(...data.map(([,x,y])=>Number(x)+Number(y))),left=16+Math.max(...rows.map(r=>r[0].length))*9;
  const w=Math.max(332,left+max*24+24,Math.max(head[1].length,head[2].length)*17+81),h=48+data.length*39,blue='#186d70',red='#963924';
  const point=(x,y,initial)=>{
   if(initial)return dot(x,y,8.2,blue)+dot(x,y,2.8,'#fffefa');
   return rect(x-8,y-8,16,16,red,3)+line(x-4,y,x+4,y,'#fffefa',2.2)+line(x,y-4,x,y+4,'#fffefa',2.2);
  }
  let body=point(17,18,true)+text(34,23,head[1],13,blue,'start')+point(w/2+11,18,false)+text(w/2+25,23,head[2],13,red,'start');
  data.forEach(([label,a,b],j)=>{
   const y=55+j*39;
   body+=rect(6,y-17,w-12,34,j%2?'#f7f3eb':'#edf2ef',7)+text(left-8,y+5,label,13,'#273946','end');
   for(let i=0;i<max;i++){
    const x=left+14+24*i;
    if(i<+a+(+b))body+=point(x,y,i<+a);
    else body+=line(x-4,y,x+4,y,'#b1b9b7',1.3);
   }
  });
  return figure(svg(w,h,body,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
 }
 if(kind==='bo'){
  const [head,...data]=rows,w=355,h=42+data.length*45;
  const tones={A:['#e2efe2','#185536'],U:['#f3e2ff','#61306d'],G:['#fbe8c3','#85510b'],C:['#dcebfa','#21477d'],'?':['#ebebea','#183448']};
  let body=text(66,20,head[0],12,'#344655','end')+text(145,20,head[1],13,'#254d6c')+text(294,20,head[2],13,'#354454');
  data.forEach(([id,trip,label],j)=>{
   const y=50+j*45,stop=label==='Dừng';
   body+=text(66,y+5,id,13,'#244155','end');
   for(let k=0;k<3;k++){
    const [bg,c]=tones[trip[k]],x=81+44*k;
    body+=rect(x,y-16,40,33,bg,6)+text(x+20,y+6,trip[k],17,c);
   }
   body+=line(218,y,235,y,'#5b7672',1.7)+'<path d="M 232 '+(y-4)+'l5 4 -5 4" fill="none" stroke="#5b7672" stroke-width="1.8"/>';
   body+=rect(246,y-16,96,33,stop?'#fce3db':'#edf1f0',stop?4:16)+text(294,y+5,label,14,stop?'#982e20':'#163747');
  });
  return figure(svg(w,h,body,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
 }
 if(kind==='hb'){
  // 4HHB · Fermi et al. 1984. Cα and Fe from the PDB archive projected onto the first two principal axes of the four chain centroids.
  const data=[[[[-75,-33,-180],[-111,-25,-181],[-131,-50,-201],[-157,-37,-221],[-184,-48,-199],[-164,-26,-171],[-171,3,-194],[-206,-3,-196],[-209,-6,-161],[-190,27,-152],[-209,46,-181],[-241,36,-167],[-235,41,-131],[-219,76,-137],[-247,85,-160],[-269,79,-128],[-247,102,-110],[-256,127,-136],[-258,163,-124],[-251,154,-85],[-214,147,-98],[-202,176,-77],[-220,173,-45],[-209,137,-44],[-172,149,-53],[-175,171,-24],[-188,144,1],[-161,120,-10],[-135,145,1],[-152,151,34],[-153,114,40],[-116,112,32],[-106,140,56],[-125,126,85],[-117,90,80],[-80,94,69],[-67,125,85],[-32,123,71],[-47,134,37],[-54,167,51],[-16,174,49],[-20,183,13],[-49,209,21],[-33,230,48],[-44,262,26],[-82,252,27],[-109,258,51],[-119,224,57],[-152,231,77],[-178,212,62],[-196,228,35],[-168,252,26],[-169,266,-6],[-132,256,-13],[-143,219,-6],[-173,223,-27],[-154,238,-55],[-127,212,-54],[-153,184,-54],[-167,197,-86],[-135,198,-102],[-127,163,-91],[-160,151,-105],[-157,167,-137],[-125,151,-142],[-139,118,-136],[-167,128,-159],[-141,134,-186],[-123,101,-181],[-158,81,-183],[-163,100,-218],[-130,89,-228],[-125,55,-211],[-108,41,-241],[-79,68,-239],[-77,82,-205],[-42,88,-210],[-45,113,-235],[-77,126,-218],[-61,131,-182],[-26,142,-195],[-30,178,-182],[-38,166,-147],[-13,139,-146],[15,165,-153],[-1,187,-126],[-1,160,-99],[34,146,-111],[51,180,-112],[34,202,-89],[11,189,-64],[32,157,-58],[7,138,-38],[22,105,-26],[5,77,-46],[-9,60,-16],[-35,87,-10],[-51,80,-45],[-66,47,-28],[-79,65,0],[-99,89,-20],[-110,61,-44],[-122,42,-13],[-144,73,-2],[-158,78,-36],[-169,42,-37],[-185,47,-4],[-203,78,-16],[-216,61,-47],[-228,32,-26],[-245,55,-2],[-264,73,-30],[-271,46,-58],[-287,17,-36],[-304,3,-70],[-273,4,-93],[-246,-6,-68],[-245,-43,-75],[-215,-65,-70],[-207,-64,-105],[-208,-27,-107],[-187,-23,-73],[-161,-43,-90],[-161,-23,-122],[-160,10,-105],[-132,-1,-82],[-113,-10,-113],[-121,22,-130],[-108,43,-100],[-77,22,-99],[-70,30,-135],[-77,67,-132],[-52,66,-102],[-26,49,-122],[-29,73,-151],[-26,102,-126],[6,88,-110],[20,79,-144],[45,107,-149],[57,107,-113],[93,93,-121]],[-60,161,-72]],[[[-86,8,199],[-97,40,213],[-129,58,202],[-148,83,219],[-178,79,238],[-197,95,211],[-177,71,183],[-186,41,202],[-220,49,206],[-227,56,170],[-210,20,160],[-233,3,185],[-263,20,173],[-261,12,136],[-250,-23,143],[-284,-28,162],[-299,-24,129],[-277,-49,110],[-290,-85,100],[-256,-102,107],[-262,-132,84],[-274,-111,53],[-246,-85,57],[-222,-113,63],[-231,-131,31],[-231,-98,11],[-197,-87,23],[-180,-122,18],[-194,-125,-15],[-185,-90,-27],[-150,-97,-13],[-147,-125,-36],[-162,-107,-66],[-143,-73,-64],[-109,-89,-54],[-110,-123,-71],[-77,-136,-58],[-94,-138,-24],[-110,-170,-41],[-78,-189,-34],[-89,-202,1],[-123,-212,-11],[-123,-236,-39],[-139,-264,-17],[-170,-241,-20],[-180,-250,-55],[-189,-227,-84],[-172,-192,-80],[-170,-183,-117],[-195,-156,-118],[-207,-127,-97],[-242,-143,-95],[-227,-177,-87],[-207,-162,-59],[-234,-143,-44],[-258,-171,-44],[-234,-198,-33],[-244,-213,1],[-210,-221,14],[-201,-185,7],[-230,-172,26],[-224,-196,56],[-188,-186,57],[-199,-150,58],[-220,-156,86],[-197,-171,106],[-170,-143,100],[-194,-116,106],[-207,-132,137],[-173,-132,152],[-168,-96,142],[-203,-89,160],[-189,-103,191],[-159,-83,188],[-178,-51,188],[-186,-58,223],[-148,-59,234],[-137,-28,214],[-113,-16,247],[-96,-54,243],[-96,-67,203],[-62,-81,205],[-72,-104,234],[-106,-109,219],[-89,-121,186],[-57,-137,198],[-65,-171,192],[-82,-165,159],[-50,-147,148],[-32,-177,155],[-54,-199,137],[-54,-179,107],[-16,-177,105],[-4,-211,115],[-31,-232,99],[-51,-213,76],[-23,-194,59],[-45,-162,53],[-21,-132,43],[-36,-104,67],[-40,-81,37],[-73,-99,32],[-85,-87,66],[-82,-51,54],[-97,-58,20],[-127,-73,39],[-130,-43,62],[-131,-19,33],[-158,-40,15],[-177,-42,49],[-177,-3,50],[-190,-2,12],[-217,-26,23],[-229,-6,53],[-230,25,31],[-251,7,5],[-274,-6,32],[-278,25,53],[-276,52,25],[-276,85,41],[-276,73,76],[-239,61,71],[-227,97,75],[-190,108,71],[-186,108,110],[-201,74,112],[-179,61,84],[-150,74,102],[-158,55,134],[-163,23,115],[-130,27,97],[-113,30,130],[-132,-4,140],[-124,-22,109],[-87,-12,111],[-86,-24,149],[-101,-57,140],[-76,-62,111],[-47,-54,132],[-59,-75,160],[-63,-105,136],[-29,-98,123],[-12,-93,159],[1,-131,163],[14,-134,128],[52,-149,128]],[-115,-162,88]],[[[76,41,-182],[113,32,-184],[136,59,-201],[164,49,-223],[186,59,-195],[167,36,-171],[173,6,-197],[207,12,-197],[210,13,-160],[191,-17,-156],[212,-37,-183],[240,-27,-168],[233,-36,-132],[217,-70,-140],[248,-75,-164],[271,-70,-135],[247,-98,-117],[255,-124,-140],[258,-155,-131],[251,-150,-92],[214,-141,-103],[201,-173,-86],[221,-169,-55],[208,-134,-53],[173,-144,-59],[174,-169,-29],[189,-143,-5],[161,-117,-16],[135,-144,-5],[152,-150,27],[154,-114,34],[115,-111,26],[105,-141,49],[125,-127,78],[115,-91,74],[79,-94,63],[68,-125,79],[32,-124,62],[48,-133,31],[54,-169,44],[16,-175,43],[20,-182,5],[47,-210,12],[34,-233,39],[47,-263,17],[82,-251,18],[109,-255,44],[120,-218,48],[152,-227,70],[182,-209,63],[198,-227,35],[167,-245,22],[169,-261,-13],[134,-254,-18],[141,-214,-13],[173,-218,-34],[154,-234,-61],[126,-209,-61],[151,-182,-61],[166,-194,-93],[134,-195,-109],[126,-158,-99],[160,-147,-110],[157,-162,-143],[123,-147,-150],[139,-112,-141],[168,-120,-165],[142,-127,-190],[124,-93,-183],[158,-74,-188],[162,-93,-223],[129,-80,-229],[125,-49,-216],[104,-34,-245],[78,-62,-246],[75,-74,-210],[40,-82,-212],[46,-108,-236],[75,-122,-224],[60,-126,-188],[24,-135,-200],[24,-170,-187],[37,-160,-153],[11,-132,-152],[-15,-160,-158],[1,-180,-132],[1,-156,-105],[-34,-142,-115],[-53,-176,-118],[-34,-200,-98],[-11,-186,-69],[-33,-155,-64],[-7,-136,-42],[-19,-104,-30],[-5,-74,-50],[9,-57,-18],[35,-85,-16],[51,-76,-48],[65,-44,-32],[79,-64,-4],[99,-87,-25],[110,-58,-49],[125,-39,-18],[143,-72,-7],[157,-75,-40],[170,-39,-39],[184,-46,-5],[203,-77,-19],[217,-58,-50],[228,-29,-27],[246,-55,-5],[264,-72,-35],[270,-42,-59],[290,-14,-34],[300,1,-69],[272,-1,-94],[244,8,-69],[246,45,-73],[216,68,-67],[206,69,-103],[210,30,-106],[188,27,-75],[160,48,-90],[159,29,-123],[160,-5,-106],[131,5,-84],[111,17,-115],[120,-14,-133],[109,-38,-104],[77,-17,-102],[69,-22,-139],[77,-60,-135],[53,-60,-106],[26,-42,-127],[29,-67,-155],[27,-98,-130],[-5,-83,-114],[-22,-70,-148],[-46,-100,-153],[-59,-103,-117],[-92,-88,-123]],[61,-158,-78]],[[[86,-18,198],[95,-54,202],[130,-64,198],[145,-99,208],[178,-91,225],[196,-110,199],[177,-82,173],[186,-53,199],[221,-62,197],[224,-68,161],[209,-30,158],[231,-14,185],[261,-32,171],[258,-19,137],[247,16,145],[281,22,165],[298,18,132],[274,45,112],[286,79,104],[255,98,110],[265,123,87],[276,107,60],[247,80,61],[221,107,69],[230,128,36],[231,97,17],[196,85,29],[179,118,24],[196,123,-10],[184,90,-22],[150,97,-11],[148,127,-31],[163,108,-62],[143,77,-61],[109,91,-51],[111,128,-65],[78,138,-54],[93,139,-19],[112,171,-30],[77,189,-26],[90,197,10],[124,210,1],[118,236,-24],[139,263,-3],[171,238,-8],[184,247,-39],[185,232,-76],[174,192,-68],[170,188,-105],[191,157,-111],[211,131,-92],[247,146,-86],[230,179,-80],[207,163,-50],[237,143,-36],[261,169,-35],[236,198,-23],[249,210,10],[214,218,24],[205,180,17],[235,169,36],[228,192,65],[193,181,69],[201,146,64],[223,148,95],[196,166,115],[171,137,109],[194,108,113],[206,124,145],[171,125,159],[167,88,146],[199,83,165],[183,93,195],[155,71,194],[176,41,193],[184,51,232],[150,46,237],[135,17,221],[109,6,240],[91,40,240],[94,54,207],[60,72,209],[69,93,241],[104,100,225],[92,113,191],[56,129,203],[70,165,200],[85,161,167],[53,140,157],[33,173,163],[56,193,145],[58,175,112],[17,175,114],[8,210,125],[38,231,112],[54,210,84],[24,193,69],[44,162,60],[24,130,49],[35,102,72],[38,80,42],[72,99,36],[84,84,71],[80,48,56],[98,57,23],[128,70,42],[128,40,64],[132,18,34],[157,39,18],[177,39,50],[177,0,48],[189,3,13],[218,26,24],[229,4,53],[230,-26,29],[251,-6,3],[274,7,30],[280,-26,51],[278,-52,23],[275,-88,35],[275,-78,70],[240,-65,68],[226,-100,68],[190,-111,65],[185,-111,102],[200,-78,108],[177,-65,80],[148,-79,98],[157,-62,129],[163,-28,112],[129,-32,95],[111,-35,128],[129,-4,140],[122,19,111],[86,7,109],[86,16,147],[99,49,142],[76,59,113],[47,47,133],[60,69,164],[63,100,141],[28,95,128],[12,91,162],[3,129,167],[-14,133,135],[-51,146,133]],[117,158,95]]];
  const x=p=>Math.round(234+p[0]*.48),y=p=>Math.round(147+p[1]*.48),m=(p,q)=>[0,1].map(i=>(p[i]+q[i])/2);
  const pal=['#207567','#2a5f99','#b3651c','#8a447f'];
  const leaders=[[77,226,110,221],[77,68,115,64],[391,68,357,71],[391,226,361,204]];
  let seg=[],s='',pins='',label='';
  data.forEach(([ps,fe],j)=>{
    let ink=pal[j];
    ps.forEach((p,i)=>{
      let a=i?m(p,ps[i-1]):p,b=i===ps.length-1?p:m(p,ps[i+1]);
      let d='M'+x(a)+' '+y(a)+'Q'+x(p)+' '+y(p)+' '+x(b)+' '+y(b);
      let v=(p[2]+250)/500;
      let path=(w,c)=>'<path d="'+d+'" stroke-linecap="round" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
      seg.push([p[2],path(6,'#fffefa').replace('round','butt')+path(4.8,ink)+'<g opacity="'+(.10+.42*(1-v)).toFixed(2)+'">'+path(2.7,'#fffefa')+'</g>']);
    });
    pins+=dot(x(fe),y(fe),6.8,'#ebaa25','stroke="#fff" stroke-width="2"')+dot(x(fe),y(fe),2.7,'#492814');
    const [u,v,tx,ty]=leaders[j],cx=u<200?39:429;
    label+=line(u,v,tx,ty,ink,1.6)+rect(cx-35,v-25,70,51,'#fffefa',8,'stroke="'+ink+'" stroke-width="1.4"')+text(cx,v-5,rows[j][0]+' · '+rows[j][1],16,ink)+text(cx,v+15,rows[j][2]+' gốc',13,'#152e44');
  });
  s=seg.sort((a,b)=>a[0]-b[0]).map(r=>r[1]).join('')+pins+label;
  s+=line(53,302,82,302,pal[0],4.3)+text(91,307,'Vết Cα của chuỗi',14,'#183448','start')+dot(257,302,6,'#ebaa25')+dot(257,302,2.6,'#492814')+text(271,307,'Fe của nhóm heme',14,'#183448','start');
  return figure(svg(468,322,s,rows.map(r=>r.join(' ')+' gốc, một Fe trong heme').join('. ')),tbl([['Chuỗi','Loại','Số gốc','Số Fe của heme'],...rows.map(r=>r.concat('1'))]));
 }
 if(kind==='chong'){
  const [hdr,...data]=rows,third=hdr.length===4,span=282,zero=74,right=zero+span+15,W=right+(third?83:0),H=70+data.length*55,inks=[col[0],col[1]];
  const max=Math.max(...data.map(row=>row[1]+row[2])),conv=v=>Math.round(v/max*span);
  const unitLabel=(s,v)=>{const unit=s.match(/^(.+?)\s+\(([^()]+)\)$/);return unit?unit[1]+' '+number(v)+' '+unit[2]:s+' '+number(v)};
  const block=(x,y,w,j)=>{let a=rect(x,y,w,22,inks[j],0);
   if(j===1)for(let k=x+10;k<=x+w;k+=10)a+=line(k-9,y+18,k-2,y+4,'#fffefa',1.4,'opacity=".6"');
   return a};
  let body=block(11,8,23,0)+text(41,24,hdr[1],14,inks[0],'start')+block(188,8,23,1)+text(218,24,hdr[2],14,inks[1],'start');
  body+=text(zero-9,51,hdr[0],13,col[4],'end');
  if(third)body+=line(right-5,36,right-5,H-12)+text(right+33,51,hdr[3],13,col[2]);
  data.forEach(([name,a,b,v],i)=>{
   const y=61+i*55,w=conv(a),w2=conv(a+b)-w;
   body+=text(zero-9,y+16,name,14,'#173242','end')+block(zero,y,w,0)+block(zero+w,y,w2,1);
   if(w>0&&w2>0)body+=line(zero+w,y,zero+w,y+22,'#fffefa',1.3);
   body+=text(zero+3,y+41,unitLabel(hdr[1],a),13,inks[0],'start')+text(zero+144,y+41,unitLabel(hdr[2],b),13,inks[1],'start');
   if(third)body+=text(right+33,y+17,v,16,col[2]);
   body+=line(8,y+48,W-5,y+48);
  });
  return figure(svg(W,H,body,data.map(r=>r[0]+'. '+r.slice(1).map((v,j)=>hdr[j+1]+' '+number(v)).join(', ')).join('. ')),tbl(rows));
 }
 if(kind==='la'){
  const n=4,box=118,h=94,W=n*box,H=56+Math.ceil(rows.length/n)*h;
  const leaf=(x,y,b)=>{
    let w=b?25:14,z='<g transform="translate('+x+' '+y+')" stroke-linejoin="round" stroke-linecap="round">';
    z+='<path d="M 0 -27 C '+(-w*.34)+' -20 '+(-w*1.22)+' -16 '+(-w)+' 4 Q '+(-w*.84)+' 19 0 21 Q '+(w*.84)+' 19 '+w+' 4 C '+(w*1.22)+' -16 '+(w*.34)+' -20 0 -27Z" fill="#d7ebe0" stroke="#1b6e5e" stroke-width="1.6"/>';
    z+=line(0,-23,0,28,'#216052',1.9);
    for(let i=0;i<3;i++){
     const r=w*[.5,.81,.73][i];
     for(let t of [1,-1])z+=line(0,-5+i*10,r*t,[-13,-4,7][i],'#3f806e',1.25)
    }
    return z+'</g>';
  };
  const flag=(x,y)=>line(x,y-11,x,y+10,'#803323',1.8)+'<path d="M'+x+' '+(y-10)+'h16l-5 6 5 5h-16Z" fill="#b94625" stroke="#803323" stroke-width="1"/>';
  const mark=(x,y)=>dot(x,y,7,'#2d4e9b')+dot(x,y,2.5,'#fffefa');
  let body=mark(14,18)+text(27,23,'Dấu tròn',14,col[2],'start')+flag(121,18)+text(148,23,'Có cờ',14,col[1],'start')+text(242,23,'T · thon   /   B · bản rộng',14,'#205f4c','start');
  let table=[['Thẻ','Dạng lá','Dấu tròn','Cờ']];
  rows.forEach(([id,shape,bit,f],i)=>{
    const x=4+i%n*box,y=39+Math.floor(i/n)*h;
    body+=rect(x,y,box-8,h-6,'#fbfaf4',7,'stroke="#cedad4" stroke-width="1.5"')+text(x+9,y+19,id,14,'#233b4e','start')+text(x+53,y+81,shape,13,'#205f4c')+leaf(x+53,y+36,shape==='B');
    if(bit==='1')body+=mark(x+15,y+58);
    if(f==='1')body+=flag(x+85,y+58);
    table.push([id,shape==='B'?'Bản rộng':'Thon',bit==='1'?'Có':'Không',f==='1'?'Có':'Không']);
  });
  return figure(svg(W,H,body,table.slice(1).map(([n,a,b,c])=>'Thẻ '+n+', '+a+', '+b+' dấu, '+c+' cờ').join('. ')),tbl(table));
 }
 if(kind==='kinh'){
  const W=433,H=rows.length*129+8;
  let s='',tab=[['Ảnh','Dài (px)','Rộng (px)','Vạch (px)','Vạch (µm)']];
  rows.forEach(([id,L,r,b,u],i)=>{
    const y=i*129+5,x=145,yc=y+59;
    s+=rect(7,y,419,122,'#eaf3ee',7,'stroke="#b6d4c7"')+text(20,y+20,id,17,'#193f39','start');
    const ellipse=(X,a,v,w,c,fill)=>'<ellipse cx="'+X+'" cy="'+yc+'" rx="'+a+'" ry="'+v+'" stroke-width="'+w+'" stroke="'+c+'" fill="'+fill+'"/>';
    s+=ellipse(x,L/2,r/2,1.7,'#19584a','#bed9cd')+ellipse(x,L/2-3,r/2-3,1,'#57917d','#d8eadc')+ellipse(x+L*.21,L*.096,r*.21,1.2,'#78548b','#c7b7d7');
    for(let a=0;a<11;a++){const phi=(a+.25)*Math.PI*2/11;s+=dot(x+L*.35*Math.cos(phi),yc+r*.31*Math.sin(phi),2.8,'#217b5d')}
    s+=line(x-L/2,yc,x+L/2,yc,'#174976',1.8)+line(x,yc-r/2,x,yc+r/2,'#913522',1.8,'stroke-dasharray="4 3"');
    s+=text(393,y+23,u+' µm',14,'#153340','end')+line(393-b,y+32,393,y+32,'#153340',4);
    s+=line(275,y+66,298,y+66,'#174976',2.6)+text(307,y+70,L+' px',14,'#174976','start');
    s+=line(275,y+92,298,y+92,'#913522',2.4,'stroke-dasharray="4 3"')+text(307,y+96,r+' px',14,'#913522','start');
    s+=text(145,y+114,'Vạch chuẩn dài '+b+' px',13,'#243748');
    tab.push([id,L,r,b,u]);
  });
  return figure(svg(W,H,s,tab.slice(1).map(([n,l,r,b,u])=>n+', dài '+l+', rộng '+r+' điểm ảnh, vạch '+b+' điểm ảnh ứng với '+u+' µm').join('. ')),tbl(tab));
 }
 if(kind==='bono'){
  const [h,r1,r2]=rows,boxes=[...r1.slice(1),...r2.slice(1)],full=boxes.every(v=>v!=='?'&&Number(v)<=40),W=422,R=144,y0=66,T=full?100:65,H=y0+T*2+10,L=W-2*R-10;
  let t=text(L+R,18,h[0].split('/')[1],15,col[2])+line(L,27,W-10,27,col[2],1.4)+text(L-12,51,h[0].split('/')[0],14,col[0],'end');
  h.slice(1).forEach((a,i)=>t+=text(L+R*(i+.5),51,a,14,col[2]));
  [r1,r2].forEach(([n,...data],i)=>{
   let y=y0+T*i;
   t+=text(L-12,y+T/2+4,n,14,col[0],'end')+line(L-6,y,L-6,y+T-3,col[0],1.6);
   data.forEach((v,j)=>{
    let x=L+j*R;
    t+=rect(x,y,R-4,T-4,v==='?'?'#f8eedb':i%2?'#f1f5fb':'#eff5f2',6,'stroke="'+(v==='?'?'#ad6631':'#b2c6ca')+'"');
    if(full){
     for(let k=0;k<Number(v);k++)t+=dot(x+12+(k%10)*12.8,y+12+Math.floor(k/10)*13,4.4,'#31536d');
    }
    t+=text(x+R/2-2,y+(full?T-14:T/2+6),v,full?19:22,v==='?'?'#9d4412':'#183448');
   });
  });
  return figure(svg(W,H,t,rows.map(r=>r.join(', ')).join('. ')+(full?' Mỗi chấm ứng với một trường hợp.':'')),tbl(rows));
 }
 if(kind==='doan'){
  const [head,...d]=rows,W=482,H=92+d.length*61,X=q=>86+q*3.6;
  let s=text(15,21,head[0],13,col[0],'start')+text(264,21,'Tỷ lệ và hai đầu khoảng (%)',14,'#203d4f');
  for(let j=0;j<=5;j++){
   s+=line(X(j*20),33,X(j*20),H-30,'#d2d9d9',1,'stroke-dasharray="3 3"')+text(X(j*20),H-8,j*20,13)
  }
  d.forEach(([label,a,b,c],i)=>{
   let y=55+61*i,k=col[i%col.length];
   s+=text(70,y+4,label,14,k,'end')+line(X(a),y,X(c),y,k,3)+line(X(a),y-9,X(a),y+9,k,2)+line(X(c),y-9,X(c),y+9,k,2);
   s+=dot(X(b),y,6.5,k,'stroke="#fff" stroke-width="1.4"')+text(X(b),y-13,b,14,k)+text((X(a)+X(c))/2,y+24,number(a)+' – '+number(c),13,k);
  });
  return figure(svg(W,H,s,d.map(r=>r[0]+' ước lượng '+number(r[2])+', từ '+number(r[1])+' đến '+number(r[3])+' phần trăm').join('. ')),tbl(rows));
 }
 if(kind==='dien'){
  let body='',table=[['Dòng','Bên cho','Chuỗi hô hấp','Bên nhận']],alt=[],w=418,h=rows.length*69+37;
  const arr=(x,y,b,c,d=false)=>line(x,y,b-3,y,c,1.8,d?'stroke-dasharray="4 3"':'')+'<path d="M'+(b-9)+' '+(y-5)+' l9 5 -9 5" fill="none" stroke="'+c+'" stroke-width="2"/>';
  rows.forEach(([label,donor,thru,to],i)=>{
   let y=i*69+41,k=thru==='có',u=thru==='?',c=u?'#61477b':col[0];
   table.push([label,donor,thru,to]);alt.push(label+'. '+donor+' cho electron. Chuỗi hô hấp '+thru+'. Đến '+to);
   body+=line(12,y+29,w-12,y+29,'#ece7de')+text(22,y+4,label,15)+rect(43,y-16,93,32,'#faefd9',15,'stroke="#956431"')+text(89,y+5,donor,13,'#633d21')+rect(287,y-16,123,32,'#e4f2f9',6,'stroke="#377b90"')+text(348,y+5,to,13,'#133757');
   if(k){
    body+=rect(164,y-12,96,24,'#f4efe2',3)+line(160,y-9,264,y-9,'#cdb873',1.5)+line(160,y+9,264,y+9,'#cdb873',1.5);
    for(let j=0;j<3;j++){let x=178+j*34;body+=rect(x-9,y-16,18,32,'#cff1e4',7,'stroke="#075e58" stroke-width="1.6"')+text(x,y+4,'e⁻',11,c)+arr(x-(j?24:41),y,x-11,c)}
    body+=arr(257,y,284,c)+text(212,y-22,'Chuỗi hô hấp',11,c);
   }else body+=arr(137,y,284,c,u)+text(212,y-10,u?'Chưa rõ':'Không qua chuỗi',12,c)+text(212,y+16,'e⁻',13,c);
  });
  body+=text(210,h-13,'Mũi tên chỉ đường đi của electron trong mô hình.',13,'#365872');
  return figure(svg(w,h,body,alt.join('. ')),tbl(table))
 }
 if(kind==='cacbon'){
  const mol=(v,j)=>{let [name,a,b]=v.split(':');return [name,a==='?'?'?':Number(a),b==='?'?'?':Number(b),col[j%col.length]]};
  const wd=114,w=38+wd*(rows[0].length-1),h=38+rows.length*80;
  let body='',tab=[['Hàng','Chất','Số phân tử','Số C mỗi phân tử']],alt=[];
  rows.forEach(([name,...cols],i)=>{
   let y=42+80*i;
   body+=text(19,y+6,name,15);
   cols.forEach((v,j)=>{
    let x=38+wd*(j+.5),[label,n,k,c]=mol(v,j);
    if(label==='–')return;
    const rank=({Glucose:2,Lactate:0,Pyruvate:0,Ethanol:1,"CO₂":2,Acetaldehyde:3,X:4,Y:4})[label]??j;
    c=col[rank];tab.push([name,label,n,k]);alt.push(name+' '+n+' '+label+' có '+k+' C mỗi phân tử');
    body+=rect(x-51,y-34,102,68,['#e3f5ef','#fbe9df','#edf0ff','#f8ebfc','#fbf1cf'][rank],7)+text(x,y-14,label,13,c);
    if(n==='?'||k==='?')body+=text(x,y+14,n+' × '+k+' C',15,c);
    else{
     const gap=Math.min(16,78/k),dy=Math.min(17,39/n);
     for(let p=0;p<n;p++){
      let z=y+11+(p-(n-1)/2)*dy,u=x-(k-1)*gap/2;
      for(let m=0;m<k;m++)body+=dot(u+m*gap,z,Math.min(6.4,dy*.42),c)+text(u+m*gap,z+2.8,'C',8,'white');
     }
    }
   });body+=line(8,y+39,w-8,y+39);
  });
  body+=text(w/2,h-9,'Mỗi chấm là 1 C. Mỗi dòng chấm là 1 phân tử.',12,'#244d62');
  return figure(svg(w,h,body,alt.join('. ')),tbl(tab))
 }
 if(kind==='long'){
  const [head,...data]=rows,W=396,H=22+data.length*111;
  let b='',alt=[];
  data.forEach(([name,a,v,z],i)=>{
   const y=10+i*111; b+=text(26,y+57,name,15);
   [a,v,z].forEach((q,j)=>{
    const x=50+34*j,w=335-41*j,top=y+j*30,h=104-37*j,c=col[j];
    b+=rect(x,top,w,h,['#ddf3ec','#fce8de','#e4ecff'][j],7,'stroke="'+c+'" stroke-width="1.4"')+text(x+16,top+20,head[1+j],14,c,'start')+text(x+w-15,top+20,q,15,c,'end');
   });alt.push(name+' · '+[a,v,z].map((e,j)=>head[1+j]+' '+e).join(', '));
  });
  return figure(svg(W,H,b,alt.join('. ')),tbl(rows))
 }
 if(kind==='dong'){
  const w=385,h=64*rows.length+42;
  let b=text(92,22,'Vào',13,col[0])+text(185,22,'Đầu',13)+text(232,22,'Cuối',13)+text(323,22,'Ra',13,col[1]);
  let info={'có':'Liên tiếp','không':'Không có','đợt':'Từng lúc','?':'Chưa rõ'};
  const field=(x,y,k,c)=>{
   let p=k==='?'||k==='không'?'#6b7278':c;
   const ar=(a,z)=>line(a,y,z-2,y,p,2.4)+'<path d="M'+(z-8)+' '+(y-5)+' l8 5 -8 5" stroke="'+p+'" stroke-width="2" fill="none"/>';
   let s=text(x,y+23,info[k],12,p);
   if(k==='?')return s+text(x,y+6,'?',19,p);
   if(k==='không')return s+line(x-44,y,x+44,y,'#9ea5a7',1,'stroke-dasharray="3 3"')+dot(x,y,9,'#fffefa','stroke="'+p+'" stroke-width="1.6"')+line(x-6,y+6,x+6,y-6,p,1.7);
   return s+(k==='có'?ar(x-52,x+52):ar(x-49,x-26)+ar(x-13,x+10)+ar(x+26,x+49));
  };
  const tb=[['Sơ đồ','Dòng vào','Đầu','Cuối','Dòng ra']];
  rows.forEach(([s,a,x,y,v],j)=>{
   let t=j*64+55;
   b+=text(19,t+6,s,15)+field(92,t,a,col[0])+field(323,t,v,col[1])+rect(150,t-20,115,42,'#edf3fa',10,'stroke="#37668b" stroke-width="1.6" stroke-dasharray="5 2"')+text(181,t+6,x,15,col[2])+text(235,t+6,y,15,col[2])+text(208,t+5,'›',20,'#596d7e')+line(9,t+36,w-9,t+36);
   tb.push([s,info[a],x,y,info[v]]);
  });
  return figure(svg(w,h,b,tb.slice(1).map(v=>v.join(' ')).join('. ')),tbl(tb));
 }
 if(kind==='chai'){
  const w=396,h=100*rows.length+12,tab=[['Kiện','Số chai','mL mỗi chai','g X trong 1 L']];
  let p='';
  rows.forEach(([r,n,m,x],i)=>{
   tab.push([r,n,m,x]);let y=8+100*i,c=col[i%4],fill=['#dcf1e8','#fce6cc','#dee9ff','#f4e1f2'][i%4];
   const path=(b)=>'<path d="'+b+'" fill="'+fill+'" stroke="'+c+'" stroke-width="1.7"/>';
   p+=rect(9,y,w-18,90,'#f9f7f2',6,'stroke="#e0d9ca"')+text(36,y+36,r,18,c)+text(37,y+61,'× '+n,15,c);
   p+=path('M 92 '+(y+19)+' h18 v7 q0 3 9 7 q6 4 6 14 v26 q0 9 -8 9 h-32 q-8 0 -8 -9 v-26 q0 -10 6 -14 q9 -4 9 -7 Z')+rect(89,y+8,24,11,c,2);
   for(let v=0;v<6;v++)p+=line(91+4*v,y+10,91+4*v,y+16,'#fffefa',.9);
   p+=rect(77,y+44,48,24,c,1)+text(101,y+61,'X',15,'#fffefa');
   p+=line(142,y+15,142,y+75,'#d7cfbf')+text(166,y+25,'Mỗi chai',12,'#5e5344','start')+text(166,y+52,m+' mL',17,c,'start')+text(166,y+72,'dung dịch',12,'#5e5344','start',400);
   p+=text(278,y+25,'Chất X',12,'#5e5344','start')+text(278,y+52,x+' g/L',17,c,'start')+line(260,y+16,260,y+74,'#d9d2c6')+text(278,y+72,'theo nhãn',12,'#5e5344','start',400);
  });
  return figure(svg(w,h,p,rows.map(([r,n,m,x])=>r+' có '+n+' chai, mỗi chai '+m+' mL, '+x+' g/L').join('. ')),tbl(tab))
 }
 if(kind==='nam'){
  const w=422,h=117*rows.length+36,tab=[['Ô','Dạng chính','Nhân được vẽ','Vách ngang']];
  const details={Y:['Tế bào bầu dục rời, có chồi nhỏ','Có màng bao','Không dùng tiêu chí này'],S:['Ống sợi có phân nhánh','Có màng bao','Có'],C:['Ống sợi có phân nhánh','Có màng bao','Không vẽ vách ngang'],B:['Nhiều tế bào hình que, vùng DNA','Không có màng nhân','Không dùng tiêu chí này']};
  const edge='#346558',wall='#ddf0e8',inner='#639980',nu='#674486',nd='#ddceed',dna='#204a79';
  const path=(d,c,l)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+l+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const ell=(x,y,a,b,f,s,l=1.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+l+'"/>';
  const nucleus=(x,y,a=8)=>dot(x,y,a,nd,'stroke="'+nu+'" stroke-width="1.8"')+dot(x,y,a-2.6,'none','stroke="'+nu+'" stroke-width=".8"')+dot(x+1.8,y-.6,1.6,nu);
  let b='';
  rows.forEach(([name,t],i)=>{
    const y=117*i+60;
    tab.push([name,...details[t]]);
    b+=text(26,y+4,name,16)+line(10,y+57,w-10,y+57,'#dfdacf')+'<g transform="translate(0 '+y+')">';
    if(t==='B'){
     for(let [x,k,r]of [[96,4,-28],[200,-18,4],[282,15,25],[365,-15,-29],[179,27,-10]]){
      b+='<g transform="translate('+x+' '+k+') rotate('+r+')">'+rect(-38,-15,76,30,'#e1f3eb',15,'stroke="'+edge+'" stroke-width="2"')+rect(-35,-12,70,24,'none',12,'stroke="'+inner+'" stroke-width="1"')+path('M-20 0 C-25 -12 -8 10 -3 4 S 6 -12 14 -5 S 8 9 3 5 S -10 -10 -16 -5 L-20 0',dna,1.65);
      for(let [u,v]of [[-24,6],[22,-6],[-27,-3],[11,8],[27,2]])b+=dot(u,v,1.4,edge);
      b+='</g>'
     }
    }else if(t==='Y'){
      for(let [x,k,r,bud] of [[101,8,18,true],[198,-6,-12,false],[276,8,-23,true],[367,-6,24,false]]){
       b+='<g transform="translate('+x+' '+k+') rotate('+r+')">';
       if(bud)b+=ell(20,-25,14,16,wall,edge,2)+ell(20,-25,11,13,'none',inner,.9);
       b+=ell(0,0,29,35,wall,edge,2.1)+ell(0,0,25.5,31.5,'none',inner,.9)+nucleus(-7,-4,9)+ell(9,11,10,12,'#f4f9ef',inner,1);
       if(bud)b+=path('M10 -28 L20 -20',wall,6)+path('M8 -29 l 15 12',edge,1.6);
       b+=path('M-15 25 q7 1 9 5',edge,1)+'<g fill="#517d6a"><circle cx="-18" cy="6" r="2"/><circle cx="4" cy="-15" r="1.8"/></g></g>'
      }
    }else{
     const d='M70 6 C136 0 169 8 224 7 S320 2 390 7 M148 4 Q165 -20 191 -31 L237 -40 M218 7 Q243 29 278 35 L322 38 M294 5 Q321 -21 356 -37';
     b+=path(d,edge,28)+path(d,wall,24)+path(d,'#f7ffed',18)+path(d,'#e1f1dd',16);
     for(let [x,k]of [[87,5],[138,4],[182,5],[229,8],[281,5],[310,4],[357,5],[195,-32],[226,-38],[267,32],[306,37],[342,-30]])b+=nucleus(x,k,6.2);
     if(t==='S')for(let [x,k,r] of [[111,4,0],[169,5,5],[204,6,1],[260,6,-2],[321,4,0],[377,6,3],[210,-35,-12],[283,36,5],[324,-18,-32]]){
      b+='<g transform="translate('+x+' '+k+') rotate('+r+')">'+line(0,-13,0,-2,edge,2.3)+line(0,2,0,13,edge,2.3)+'</g>'
     }
    }
    b+='</g>';
  });
  const ly=h-16;
  b+=line(11,ly,28,ly,edge,3)+text(36,ly+4,'Vách',12,edge,'start')+nucleus(102,ly,7.5)+text(114,ly+4,'Nhân có màng',12,nu,'start')+path('M216 '+ly+'q5 -12 10 0t10 0',dna,1.7)+text(243,ly+4,'DNA ở vùng nhân',12,dna,'start');
  return figure(svg(w,h,b,tab.slice(1).map(r=>r.join(', ')).join('. ')),tbl(tab))
 }
 if(kind==='dau'){
  const [headers,...rs]=rows,l=18+8*Math.max(...rows.map(r=>r[0].length)),sw=Math.max(54,8.7*Math.max(...headers.slice(1).map(s=>s.length))+12),w=l+sw*(headers.length-1)+8,h=rs.length*44+43;
  let b=text(l-14,21,headers[0],12,'#2f4858','end');
  const map={'+':['#e8f6f0','#016654','Đạt'],'−':['#fff0e8','#913610','Không đạt'],'?':['#f8f5eb','#58576d','Chưa rõ']};
  headers.slice(1).forEach((str,i)=>b+=text(l+(i+.5)*sw,21,str,13));
  rs.forEach(([id,...vals],i)=>{
   let y=52+i*44;b+=text(l-14,y+5,id,14,'#2f4858','end');
   vals.forEach((v,j)=>{
    let x=l+(j+.5)*sw,[bg,c]=map[v];
    b+=rect(x-sw/2+3,y-18,sw-6,36,bg,5,'stroke="'+c+'" stroke-width=".8" '+(v==='?'?'stroke-dasharray="4 3"':''));
    if(v==='+')b+=dot(x,y,12,c);
    if(v==='−')b+=rect(x-12,y-12,24,24,c,4);
    b+=text(x,y+6,v,18,v==='?'?c:'#fffefa')
   })
  });
  const data=[headers,...rs.map(([n,...v])=>[n,...v.map(p=>map[p][2])])];
  return figure(svg(w,h,b,data.map(r=>r.join(', ')).join('. ')),tbl(data))
 }
 if(kind==='ngay'){
  const left=Math.max(102,Math.max(...rows.map(r=>r[0].length))*8.8+19);
  const span=Math.max(235,Math.max(...rows.map(r=>r[1].length))*7.3+24);
  const H=47*rows.length+18,W=left+span+56,start=33,fin=start+47*(rows.length-1),x=left+12;
  let b=line(x,start-6,x,fin+16,'#607d85',1.8)+line(x,fin+16,x-5,fin+10,'#607d85',1.8)+line(x,fin+16,x+5,fin+10,'#607d85',1.8);
  let table=[['Mốc ghi trên đề','Việc hoặc quy định đang xét','Ký hiệu']];
  rows.forEach(([t,a,cat],j)=>{
   const y=start+47*j;
   let ref=cat==='M',unk=cat==='?',c=ref?'#8d360e':unk?'#5a5375':'#075e63';
   const box=ref?'#ffefd9':unk?'#f3f0f8':'#eef6f4';
   b+=text(x-18,y+4,t,13,c,'end')+rect(x+21,y-18,span+8,35,box,6,'stroke="'+(ref?'#d7986e':unk?'#a397ba':'#b9d3cf')+'"'+(unk?' stroke-dasharray="4 3"':''));
   if(ref)b+='<polygon points="'+x+','+(y-10)+' '+(x+10)+','+y+' '+x+','+(y+10)+' '+(x-10)+','+y+'" fill="'+c+'"/>'+line(x-5,y,x+5,y,'#fff',2.5);
   else if(unk)b+=dot(x,y,10,'#faf8ff','stroke="'+c+'" stroke-width="1.5" stroke-dasharray="3 1"')+text(x,y+5,'?',15,c);
   else b+=dot(x,y,8,c)+dot(x,y,3.5,'#fffefa');
   b+=text(x+30,y+4,a,13,'#193448','start');
   table.push([t,a,ref?'Mốc để so':unk?'Chưa rõ':'Sự kiện']);
  });
  return figure(svg(W,H,b,table.slice(1).map(r=>r.join(' · ')).join('. ')),tbl(table));
 }
 if(kind==='lien'){
  const u=(v,s)=>Math.max(92,Math.max(...rows.map(r=>r[v].length))*s+24);
  const left=u(0,8.2),right=u(2,8.2),mid=Math.max(128,u(1,7.5)+21),W=left+right+mid+20,H=56*rows.length+14;
  let b='';
  rows.forEach(([a,p,z],i)=>{
   const y=35+i*56,x1=10+left,x2=x1+mid,c='#385572';
   b+=rect(10,y-20,left,40,'#e7f4ee',10,'stroke="#469189"')+text(10+left/2,y+4,a,13,'#065e59');
   b+=rect(x2,y-20,right,40,'#f4edf8',5,'stroke="#a58eb3"')+text(x2+right/2,y+4,z,13,'#653378');
   b+=line(x1+5,y+8,x2-6,y+8,c,1.8,p.includes('?')?'stroke-dasharray="4 3"':'');
   b+='<path d="M'+(x2-12)+' '+(y+2)+'l7 6 -7 6" stroke="'+c+'" stroke-width="1.8" fill="none"/>';
   b+=text(x1+mid/2,y,p,13,c);
   if(i>0)b+=line(13,y-28,W-13,y-28,'#c9d2d7',1,'stroke-dasharray="3 3"');
  });
  return figure(svg(W,H,b,rows.map(r=>r.join(' → ')).join('. ')),tbl([['Từ','Quan hệ hoặc hành vi','Đến'],...rows]));
 }
 if(kind==='gia'){
  let map=new Map(),max=0,idx=0;
  let table=[['Người','Quan hệ','Với ai','Tình trạng ghi trong đề']];
  const name={G:'Để lại di sản',E:'Trước / cùng',T:'Mất trước',C:'Mất cùng lúc',S:'Mất sau',L:'Còn sống',R:'Từ chối',K:'Chưa sinh',D:'Đang xét',B:'Chưa rõ',H:'Hưởng trực tiếp',V:'Thế vị'};
  const colors={E:'#8b350e',T:'#8b350e',C:'#843e1c',S:'#995018',R:'#6b417b',K:'#664578',B:'#565777',G:'#295088'};
  for(let [id,parent,re,st]of rows){
   let root=map.get(parent),z={id,parent,re,st,depth:root?root.depth+1:0,ch:[]};
   table.push([id,re,parent,name[st]]);
   max=Math.max(max,z.depth);
   if(root)root.ch.push(z);
   map.set(id,z)
  }
  const cw=108,dx=159,H0=19;
  function place(r){
   r.ch.forEach(place);
   r.y=r.ch.length?(r.ch[0].y+r.ch.at(-1).y)/2:H0+32+66*idx++;
   r.x=9+dx*r.depth;
  }
  place(map.get(rows[0][0]));
  const W=18+dx*max+cw,H=H0+66*idx+27;
  let b='';
  for(let r of map.values()){
   if(!r.ch.length)continue;
   let a=r.x+cw,ax=a+11;
   b+=line(a,r.y,ax,r.y,'#4c6973',1.6)+line(ax,r.ch[0].y,ax,r.ch.at(-1).y,'#4c6973',1.6);
   for(let q of r.ch){
    const side=q.re!=='con';
    b+=line(ax,q.y,q.x,q.y,side?'#6d3f7c':'#4c6973',1.6,side?'stroke-dasharray="4 3"':'');
    b+=text((ax+q.x)/2,q.y-6,q.re,11,side?'#6d3f7c':'#345568');
   }
  }
  for(let r of map.values()){
   const c=colors[r.st]||'#0d6a63',bg=r.st==='G'?'#e6effb':('TCSE'.includes(r.st)?'#fff4e3':'RKB'.includes(r.st)?'#f5f1f9':'#e9f4ef');
   let x=r.x,y=r.y;
   b+=rect(x,y-25,cw,50,bg,8,'stroke="'+c+'" stroke-width="1.3"')+text(x+cw/2,y-3,r.id,14,c)+text(x+cw/2,y+15,name[r.st],12,c);
  }
  b+=text(W/2,H-7,'Quan hệ tính từ ô bên trái. Mốc là lúc người để lại di sản mất.',max===1?9:11,'#334856');
  return figure(svg(W,H,b,table.slice(1).map(r=>r.join(' ')).join('. ')),tbl(table));
 }
 if(kind==='luong'){
  let [head,...d]=rows,W=460,H=44+d.length*45;
  let left=Math.max(81,29+Math.max(...rows.map(r=>r[0].length))*7.6),end=362,barw=end-left;
  const keys=d.map(r=>Number(r[1])),hi=Math.max(...keys);
  let b=text(10,22,head[0],13,'#1c4054','start')+text(W-10,22,head[1],13,'#1c4054','end');
  b+=line(left,32,left,H-9,'#a6b5c2',1.1)+line(end,32,end,H-9,'#a6b5c2',1.1,'stroke-dasharray="4 3"');
  d.forEach(([n,v],j)=>{
   let y=55+45*j,w=Number(v)/hi*barw,c=col[[0,2,1,3,4,5][j%6]];
   b+=text(10,y+4,n,13,'#1b3b4c','start')+text(W-10,y+4,+v,15,c,'end');
   b+=rect(left,y-10,barw,20,'#f2f3ee',2)+rect(left,y-10,w,20,c,2);
   if(j%2===1)for(let k=left+10;k<=left+w;k+=10)b+=line(k-8,y+7,k-2,y-7,'#f8ffff',1.2,'opacity=".65"');
   b+=line(10,y+21,W-10,y+21);
  });
  return figure(svg(W,H,b,rows.map(r=>r.join(' · ')).join('. ')),tbl([head,...d.map(([n,v])=>[n,+v])]));
 }
 if(kind==='lich'){
  const [head,...d]=rows,m=head.length-1,left=28+Math.max(...rows.map(r=>r[0].length))*7.9,gw=51,gh=53,W=Math.max(left+m*gw+8,312);
  const keys=[...new Set(d.flatMap(r=>r.slice(1)))],cn=W>=420?3:2,cells=Math.ceil(keys.length/cn),H=50+gh*d.length+cells*29;
  const types={V:['Vắng tự ý','#fbebe2','#a03d19'],L:['Đi làm','#e2f3ed','#0d6957'],N:['Nghỉ theo lịch','#efefef','#4a5561'],P:['Vắng có lý do','#e7eafd','#554679'],C:['Chưa nêu','#f5f2ec','#5d5448'],B:['Ca bình thường','#e3eff8','#1d4f80'],T:['Làm thêm','#fdecd6','#904715'],Đ:['Điều trị','#f7e3ee','#73305e'],A:['Đã qua','#e1f3eb','#0f6859'],D:['Dự kiến','#faf2d5','#765010']};
  let b=text(left-10,22,head[0],12,col[0],'end');
  head.slice(1).forEach((t,j)=>b+=text(left+gw*(j+.5),22,t,12));
  const tile=(x,y,a,w)=>{
   const [txt,bg,c]=types[a];
   return rect(x-w/2,y-w/2,w,w,bg,5,'stroke="'+c+'" '+(('DPC'.includes(a))?'stroke-dasharray="3 2"':''))+text(x,y+w*.12,a,w>=38?17:13,c)
  };
  d.forEach(([name,...r],i)=>{
   const y=32+(i+.5)*gh;
   b+=text(left-10,y+4,name,13,col[0],'end');
   r.forEach((v,j)=>b+=tile(left+gw*(j+.5),y,v,43))
  });
  let y0=52+d.length*gh;
  keys.forEach((key,j)=>{
   const [n,bg,c]=types[key],x=17+(j%cn)*(W-10)/cn,y=y0+Math.floor(j/cn)*29;
   b+=tile(x,y,key,21)+text(x+16,y+4,n,12,c,'start')
  });
  const table=[head,...d.map(([n,...r])=>[n,...r.map(k=>types[k][0])])];
  return figure(svg(W,H,b,table.map(r=>r.join(' ')).join('. ')),tbl(table));
 }
 if(kind==='ghe'){
  const poll=title.includes('lấy ý kiến'),nmax=Math.max(...rows.map(r=>+r[1])),num=nmax>180?25:nmax>60?20:nmax>20?10:5,sp=Math.min(25,Math.floor(335/num)),W=494;
  let b='',y=9;
  for(let [name,n,a,v]of rows){
   const height=Math.max(111,Math.ceil(n/num)*sp+28),qty=[n,a,v];
   b+=rect(4,y,W-8,height-5,'#f5f5ed',9);
   const top=(height-Math.ceil(n/num)*sp)/2;
   for(let i=0;i<n;i++){
    const x=14+(i%num+.5)*sp,q=y+top+(Math.floor(i/num)+.5)*sp-2;
    if(v!=='?'&&i<v){
     b+=dot(x,q,sp*.36,'#00675d')+dot(x,q,sp*.135,'#fffefa');
    }else if(a!=='?'&&i<a){
     b+=rect(x-sp*.31,q-sp*.31,sp*.62,sp*.62,'#efd5a5',1,'stroke="#804405"');
    }else b+=dot(x,q,sp*.31,'none','stroke="#596978"');
   }
   b+=text(421,y+height/2-37,name,15,'#203b4d');
   ['Tổng',poll?'Đã hỏi':'Dự','Thuận'].forEach((str,j)=>{
    const z=y+height/2-10+j*22;
    b+=text(358,z,str,13,'#385063','start')+text(476,z,qty[j],15,col[[2,1,0][j]],'end')
   });
   y+=height;
  }
  b+=dot(17,y+12,6,'#00675d')+dot(17,y+12,2,'#fffefa')+text(28,y+16,'Tán thành',12,col[0],'start');
  b+=rect(126,y+7,10,10,'#efd5a5',1,'stroke="#804405"')+text(143,y+16,poll?(rows.every(r=>r[3]==='?')?'Đã hỏi':'Còn lại'):rows.every(r=>r[3]==='?')?'Có mặt':'Dự còn lại',12,col[1],'start');
  b+=dot(252,y+12,5,'none','stroke="#596978"')+text(265,y+16,rows.every(r=>r[2]==='?'&&r[3]==='?')?'Số thành viên':'Số còn lại trong tổng',12,'#415565','start');
  return figure(svg(W,y+32,b,rows.map(r=>r.join(' · ')).join('. ')),tbl([['Nhóm','Tổng số',poll?'Đã lấy ý kiến':'Có mặt','Tán thành'],...rows]));
 }
 if(kind==='khoang'){
  const [head,...d]=rows,W=512,H=d.length*68+62,start=120,hi=Math.max(...d.flatMap(r=>r.slice(1).filter(k=>k!=='–').map(Number))),step=357/hi;
  const xx=a=>start+Number(a)*step;
  const mark=(x,y)=>dot(x,y,6,'#fffefa','stroke="#226965" stroke-width="3"');
  let b=text(9,21,head[0],12,'#174c67','start')+line(119,16,146,16,'#137769',6)+text(155,20,head[1]+' – '+head[2],12,'#135957','start');
  let exists=d.some(r=>r[3]!=='–');
  if(exists)b+=dot(353,16,5.5,'#953007')+text(365,20,head[3],12,'#8a2c09','start');
  d.forEach(([label,a,z,v],j)=>{
   const y=60+j*68;
   const count=hi<=20?hi:10;
   b+=text(start-18,y+5,label,13,'#233b4b','end')+line(start,y,477,y,'#bec6cd',2);
   for(let k=0;k<=count;k++)b+=line(start+357*k/count,y-4,start+357*k/count,y+4,'#8c9ba3',1.4);
   if(a!=='–'&&z!=='–'){
    b+=line(xx(a),y,xx(z),y,'#137769',9)+mark(xx(a),y)+mark(xx(z),y);
    if((z-a)*step>=23)b+=text(xx(a),y-14,+a,14,col[0])+text(xx(z),y-14,+z,14,col[0]);
    else b+=text((xx(a)+xx(z))/2,y-14,number(+a)+'–'+number(+z),14,col[0]);
   }else if(z!=='–')b+=mark(xx(z),y)+text(xx(z),y-14,+z,14,col[0]);
   if(v!=='–')b+=line(xx(v),y,xx(v),y+11,'#953007',2)+dot(xx(v),y+11,5,'#953007')+text(xx(v),y+30,+v,14,'#953007');
  });
  b+=text(start,H-9,0,12)+text(477,H-9,hi,12)+text(298,H-9,'Đơn vị theo chú thích đề',12,'#455766');
  return figure(svg(W,H,b,rows.map(r=>r.join(' ')).join('. ')),tbl(rows));
 }
 if(kind==='nuoc'){
  const W=235*rows.length,H=278,table=[['Hình','Tâm','Đầu nước ở gần tâm hơn']];
  const ball=(x,y,r,t,c,bg,fg='#fff')=>dot(x,y,r,bg,'stroke="'+c+'" stroke-width="1.4"')+text(x,y+r*.34,t,r>9?13:10,fg);
  let b='';
  rows.forEach(([id,ion,near],i)=>{
   const x=117.5+i*235,y=143;
   b+=rect(i*235+4,4,227,241,'#eff6f7',7)+text(x,24,id,16,'#164052');
   b+=dot(x,y,36,'none','stroke="#688897" stroke-width="1.2" stroke-dasharray="3 3"');
   b+=ball(x,y,24,ion,'#143d69','#285789');
   for(let j=0;j<4;j++){
    const a=Math.PI*.5*j,ao=a+(near==='H'?Math.PI:0),u=x+Math.cos(a)*(near==='O'?57:78),v=y+Math.sin(a)*(near==='O'?57:78);
    for(let q of [-1,1]){
     const phi=ao+q*(104.5/2)*Math.PI/180,px=u+Math.cos(phi)*27,py=v+Math.sin(phi)*27;
     b+=line(u,v,px,py,'#415861',3)+ball(px,py,8,'H','#19768a','#fff','#124155');
    }
    b+=ball(u,v,12,'O','#8c2f1d','#b5472e');
   }
   table.push([id,ion,near==='H'?'H gần tâm hơn O':'O gần tâm hơn H']);
  });
  b+=text(W/2,H-11,'Nét liền chỉ liên kết O–H trong mỗi phân tử nước.',13,'#315263');
  return figure(svg(W,H,b,table.slice(1).map(r=>r.join(' ')).join('. ')),tbl(table));
 }
 if(kind==='amino'){
  const W=448,H=rows.length*179+15,table=[['Mã','Nhóm trái','Carbon giữa','Gắn trên','Nhánh dưới','Nhóm phải']];
  let b='';
  for(let [i,[id,side,am,acid]]of rows.entries()){
   const x=190,y=92+179*i;
   b+=rect(7,y-84,434,171,i%2?'#f0f5f5':'#f5f4ea',10)+text(25,y-51,id,16,'#314152','start');
   b+=line(x-55,y,x-15,y,'#2d4756',3)+line(x,y-18,x,y-42,'#2d4756',3)+line(x,y+15,x,y+42,'#2d4756',3)+line(x+15,y,x+78,y,'#2d4756',3);
   b+=line(x+90,y-16,x+90,y-40,'#2d4756',2.6)+line(x+98,y-16,x+98,y-40,'#2d4756',2.6)+line(x+109,y,x+145,y,'#2d4756',3);
   b+=text(x,y-48,'H',21,'#31485b')+text(x,y+7,'C',22,'#1c4361')+text(x+94,y+7,'C',22,'#1c4361')+text(x+94,y-48,'O',22,'#9e3e21');
   b+=text(x-63,y+7,am,21,'#145587','end')+text(x+153,y+7,acid,21,'#963c1c','start');
   b+=rect(x-52,y+43,104,33,'#fffdf9',6,'stroke="#007265" stroke-width="1.6" stroke-dasharray="4 3"')+text(x,y+67,side,21,'#006052');
   table.push([id,am,'C','H',side,acid==='OH'?'COOH':'COO⁻']);
  }
  return figure(svg(W,H,b,table.slice(1).map(r=>r.join(' · ')).join('. ')),tbl(table));
 }
 if(kind==='bao'){
  const W=384,H=99*rows.length+41,water='#176797',dry='#8a4b17',pay='#375036';
  const path=(d,st,col,width=1.4)=>'<path d="'+d+'" stroke="'+st+'" stroke-linecap="round" stroke-linejoin="round" fill="'+col+'" stroke-width="'+width+'"/>';
  let art='',tblrows=[['Mã','Tịnh (kg)','Tỷ lệ nước theo khối lượng tịnh','Giá bao (nghìn đồng)']];
  rows.forEach(([name,m,part,cost],i)=>{
   const y=8+i*99;
   art+=rect(5,y,374,92,i%2?'#f0f4f4':'#f8f4e9',11)+text(23,y+52,name,17);
   art+=path('M58 '+(y+19)+'l-7 -10 q13 -3 23 0 l-6 10 c8 7 20 25 17 53 q0 9 -6 10 h-35 q-6 -1 -6 -10 c-2 -26 11 -47 20 -53Z','#957b5e','#fff9e7');
   art+=path('M54 '+(y+18)+'h17 M54 '+(y+21)+'h17 l8 8','#997244','none',2);
   art+=text(62,y+53,m,15,dry)+text(62,y+70,'kg',12,dry);
   art+=text(101,y+25,'Nước',13,water,'start')+text(267,y+25,'Phần khô',13,dry,'end');
   for(let j=0;j<10;j++){
    const x=100+17*j,t=j<part;
    art+=rect(x,y+35,14,23,t?'#c4e8fd':'#ffe0ac',2,'stroke="'+(t?water:dry)+'"');
    if(t)art+=path('M'+(x+7)+' '+(y+39)+'q-9 14 0 14 q9 0 0 -14Z',water,water,0);
    else for(let u=0;u<2;u++)art+=line(x+3,y+44+8*u,x+11,y+41+8*u,dry,1.6);
   }
   art+=text(183,y+78,'1 ô = 10% khối lượng tịnh',12,'#44586b');
   art+=path('M281 '+(y+32)+'l11 -12 h77 v55 h-77 l-11 -12 Z',pay,'#fffefa',1.1)+dot(289,y+47,2,pay);
   art+=text(331,y+36,'Cả bao',12,pay)+text(331,y+53,cost,16,pay)+text(331,y+69,'nghìn đ',11,pay);
   tblrows.push([name,m,10*part+'%',cost]);
  });
  art+=text(W/2,H-12,'Giá ghi cho toàn bộ khối lượng tịnh của một bao.',13,pay);
  return figure(svg(W,H,art,tblrows.map(r=>r.join(', ')).join('. ')),tbl(tblrows))
 }
 if(kind==='bien'){
  const W=426,H=52+rows.length*48,pt=[55,162,272,372],lab=['Ngoài R','R ngoài S','Trong S','R ngoài S'],edges=['#6a5147','#8f4715','#046962','#8f4715'];
  let art=rect(98,7,W-104,H-13,'#fff5e1',12,'stroke="#a7641b" stroke-width="2.1"')+rect(217,12,106,H-24,'#e5f5f0',10,'stroke="#1e7268" stroke-width="2.1" stroke-dasharray="6 3"');
  lab.forEach((v,i)=>art+=text(pt[i]+(i?0:-6),34,v,13,edges[i]));
  rows.forEach(([m,p,q,n],i)=>{
   const y=67+48*i,x=pt[p],X=pt[q],s=Math.sign(X-x),col=edges[q],b=(X+x)/2;
   if(i)art+=line(7,y-24,W-12,y-24,'#bacdc8',.85);
   art+=text(16,y+5,m,15,'#2c4254')+dot(x,y,5,edges[p])+line(x,y,X-s*7,y,col,2.3);
   art+='<path d="M'+X+' '+y+'l'+(-s*13)+' -6v12z" fill="'+col+'"/>';
   art+=rect(b-18,y-13,36,26,'#fffefa',6,'stroke="'+col+'" stroke-width="1"')+text(b,y+5,n,15,col);
  });
  const grid=[['Mã','Từ','Đến','Lượng'],...rows.map(([m,p,q,n])=>[m,lab[p],lab[q],n])];
  return figure(svg(W,H,art,grid.map(r=>r.join(', ')).join('. ')),tbl(grid))
 }
 if(kind==='ho'){
  const W=392,H=178*Math.ceil(rows.length/2)+43;
  const linePath=(d,st,w=1.8,f='none',etc='')=>'<path d="'+d+'" stroke="'+st+'" stroke-width="'+w+'" fill="'+f+'" stroke-linejoin="round" stroke-linecap="round" '+etc+'/>';
  const names={K:'Trục và cánh cơ học',B:'Cột bọt đơn giản',N:'Hai vùng thuộc vòng nhờ khí',M:'Bị che phần giữa'},light={Q:'Ánh sáng có chức năng sinh học',D:'Ánh sáng để quan sát',X:'Chưa có dữ kiện ánh sáng'};
  let art='',grid=[['Mã','Ký hiệu thân','Chú thích ánh sáng']];
  const wtr='#197e85',edge='#26505a',aq='#e3f6f4';
  rows.forEach(([m,t,lg],i)=>{
   const x=6+i%2*192,y=7+Math.floor(i/2)*178;
   grid.push([m,names[t],light[lg]]);
   let b=rect(0,0,187,172,'#f2f1eb',11)+dot(21,21,14,'#28475e')+text(21,26,m,15,'#ffffff')+
   rect(51,12,87,126,'#f9fafa',21,'stroke="#345963" stroke-width="2"')+rect(55,16,79,118,aq,18);
   const marks={N:[[101,25],[64,35],[87,44],[63,53],[93,57],[90,70],[62,84],[98,91],[65,102],[77,118]],K:[[67,30],[115,25],[78,62],[119,64],[62,76],[116,117],[94,121],[71,108]],M:[[104,23],[82,127]]};
   const bubble=(u,v,d)=>dot(u,v,d,'#fbffff','stroke="#29868a" stroke-width="1.5"')+dot(u-1,v-1,1,'#62c5c8');
   const centres=marks[t]||[[74,31],[113,29],[81,46],[66,60],[108,50],[91,63],[70,82],[109,85],[84,94],[66,105],[93,116]];
   centres.forEach(([cx,cy],j)=>b+=bubble(cx,cy,j%3===0?4:3));
   if(t==='K'){
    b+=rect(87,7,15,12,'#673f77',4)+line(94.5,18,94.5,103,'#65347f',5);
    b+=linePath('M94 86L70 77Q64 82 66 92L94 99ZM95 86L121 93Q124 100 119 106L95 99Z','#56376c',2,'#bc9bd1');
    b+=linePath('M72 50C74 40 115 40 117 50Q116 55 108 56 M112 51L107 56L114 58','#793591',2.1);
   }else if(t==='N'){
    let d='M76 95V52C76 24 112 24 112 52V95C112 124 76 124 76 95Z';
    b+=linePath(d,'#fffefa',6)+linePath(d,col[0],2.7);
    b+=linePath('M69 74L76 62L83 74M105 77L112 89L119 77',col[0],2.8);
   }else if(t==='M'){
    b+=rect(45,32,98,88,'#ecedf2',4,'stroke="#736e8f" stroke-dasharray="5 3"')+text(94,83,'?',23,'#615477');
   }
   if(lg==='Q'){
    b+=dot(161,39,9,'#ffd356','stroke="#a66816" stroke-width="1.4"');
    for(let j=0;j<8;j++){const a=j*Math.PI/4;b+=line(161+12*Math.cos(a),39+12*Math.sin(a),161+16*Math.cos(a),39+16*Math.sin(a),'#a76b0a',2)}
    b+=linePath('M145 55L128 68M128 61V68H135M145 70L128 83M128 76V83H135','#a6690b',2);
   }else if(lg==='D')b+=linePath('M144 41 Q161 19 178 41 Q161 62 144 41Z',edge,1.6,'#fff')+dot(161,41,6,edge);
   else b+=text(161,47,'?',21,col[2]);
   b+=text(94,159,({Q:'Quang sinh học',D:'Đèn quan sát',X:'Ánh sáng chưa rõ'})[lg],14,lg==='Q'?'#875405':col[2]);
   art+='<g transform="translate('+x+' '+y+')">'+b+'</g>'
  });
  art+=text(196,H-12,'Vòng hai nhánh diễn tả chuyển động nhờ khí.',13,edge);
  return figure(svg(W,H,art,grid.map(r=>r.join(', ')).join('. ')),tbl(grid))
 }
 if(kind==='sochi'){
  const W=394,H=35+rows.length*87;
  let art=text(26,22,'Máy',13)+text(113,22,'Chỉ thị',13)+text(238,22,'Bước',13)+text(327,22,'Tham chiếu',13);
  rows.forEach(([m,v,s,r],i)=>{
   const y=30+i*87,vn=Number(v.replace(',','.')),sr=Number(s.replace(',','.')),dec=s.includes(',')?s.length-s.indexOf(',')-1:0;
   const fmt=t=>t.toFixed(dec).replace('.',',');
   art+=rect(5,y,383,80,i%2?'#e9eef0':'#f2f1e9',12)+text(23,y+45,m,16)+rect(44,y+10,140,37,'#123a3d',6)
    +'<text x="114" y="'+(y+36)+'" text-anchor="middle" font-weight="700" font-size="23" fill="#e5fff1" font-family="Consolas, monospace">'+e(v)+'</text>'+
     text(238,y+34,s,16,col[2])+text(327,y+34,r,17,col[1]);
   const yy=y+61;
   art+=line(58,yy,170,yy,'#12635f',1.4)+dot(114,yy,4,'#12635f');
   for(let j=-1;j<=1;j++){
    const x=114+j*56;
    art+=line(x,yy-6,x,yy+6,'#12635f',j===0?3:1.5);
    const a=219+j*58+57;
    art+=rect(a-27,yy-12,54,24,j?'#fffefa':'#115556',5)+text(a,yy+5,j?fmt(vn+j*sr):v,13,j?col[0]:'#ffffff')
   }
  });
  const tab=[['Máy','Chỉ thị','Bước','Tham chiếu'],...rows];
  return figure(svg(W,H,art,tab.map(r=>r.join(' ')).join('. ')),tbl(tab))
 }
 if(kind==='giu'){
  const W=402,H=136*(rows.length/2)+66;
  const path=(d,s,w,f='none',extra='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+extra+'/>';
  const cell=(x,y,r=1)=>'<g transform="translate('+x+' '+y+') scale('+r+')">'+
   rect(-17,-12,34,24,'#c4eff2',12,'stroke="#106976" stroke-width="2.1"')+rect(-14,-9,28,18,'none',8,'stroke="#308799" stroke-width=".9"')+
   path('M-10 -2C-6 -12 -1 9 4 -1S11 5 6 4S-4 -6 -6 1S-13 5 -10 -2Z','#3655a7',1.3)+dot(6,-5,1.4,'#1c5e62')+dot(-1,5,1.4,'#1c5e62')+'</g>';
  const enz=(x,y,r=1)=>'<g transform="translate('+x+' '+y+') scale('+r+')">'+
   path('M-8 -10 Q-6 -11 -4 -6 Q1 1 6 -8 Q8 -12 12 -6 C19 4 7 10 4 10 Q-1 16 -8 9 C-18 7 -15 -8 -8 -10Z','#84376a',1.7,'#f5cae4')+
   path('M-10 3Q-9 -3 -6 0T-2 4Q3 7 7 1','#a64a87',1.5)+'</g>';
  const bg='#dce3df',ink='#475e5a',bodyNames={T:'Tế bào',E:'Enzyme'},mode={F:'Nét chuyển động, không có hình giá mang',S:'Tại mặt trơn',G:'Trong lưới',K:'Trong khoang',A:'Mặt · nét chấm',C:'Mặt · nét liền'};
  let art='',grid=[['Ô','Đối tượng','Vị trí','Số ký hiệu']];
  rows.forEach(([n,obj,t,num],i)=>{
   const x=5+i%2*199,y=5+Math.floor(i/2)*136,sym=obj==='E'?enz:cell;
   grid.push([n,bodyNames[obj],mode[t],num]);
   let b=rect(0,0,193,130,'#f1f4f0',10)+rect(6,6,26,23,'#2d515f',7)+text(19,23,n,15,'#ffffff');
   let places=[[48,55],[96,53],[144,53],[49,98],[96,98],[143,98]],r=.94;
   if(t==='F'){
    places=Number(num)===3?[[52,68],[130,39],[126,101]]:[[53,48],[139,40],[77,109],[157,92]];
    for(let j=0;j<Number(num);j++){
     let [u,v]=places[j];
     b+=path('M'+(u-20)+' '+(v-1)+'q-11 -4 -17 1 M'+(u-23)+' '+(v+6)+'l-6 2',ink,1.4)
    }
   }else if(t==='G'){
    b+=rect(23,32,146,90,'#e8e7df',8,'stroke="#60797b" stroke-width="2"');
    for(let u of [24,72,120,168])b+=path('M'+u+' 33q-5 21 0 44t0 43','#83968d',4.2);
    for(let v of [34,77,120])b+=path('M24 '+v+'q24 5 48 0t48 0t48 0',ink,2.6);
   }else if(t==='K'){
    if(Number(num)===4)places=[[61,56],[131,56],[61,97],[131,97]];
    b+=rect(19,31,155,92,bg,25,'stroke="#495b59" stroke-width="2"')+rect(24,36,145,82,'#fffefa',20,'stroke="#536d68" stroke-width="1.5"');
   }else{
    const top=72;
    b+=rect(9,top,175,47,bg,8,'stroke="#4e6564" stroke-width="1.7"');
    for(let u=20;u<169;u+=15)b+=line(u,105,u+9,86,'#839a93',1.6);
    places=Array.from({length:Number(num)},(_,j)=>[12+169*(j+.5)/Number(num),t==='S'?60:47]);
    for(let [u,v]of places){
     if(t==='A')for(let m of [61,66,71])b+=dot(u,m,1.3,'#774969');
     if(t==='C')b+=line(u,59,u,73,'#6f3865',2.7);
    }
   }
   for(let j=0;j<Number(num);j++)b+=sym(...places[j],r);
   if(t==='A'||t==='C')b+=text(106,23,t==='C'?'Nét liền':'Nét chấm',13,'#74345c');
   art+='<g transform="translate('+x+' '+y+')">'+b+'</g>';
  });
  const y=H-35;
  art+=cell(28,y,.83)+text(49,y+5,'Tế bào',13,'#11535d','start')+enz(132,y,.9)+text(151,y+5,'Enzyme',13,'#833967','start')+
    rect(234,y-9,23,19,bg,5,'stroke="#4e6564"')+text(266,y+5,'Vật liệu giữ',13,ink,'start')+text(W/2,H-8,'Biểu tượng quy ước, không theo tỷ lệ kích thước.',12,ink);
  return figure(svg(W,H,art,grid.map(r=>r.join(', ')).join('. ')),tbl(grid))
 }
 if(kind==='mien'){
  const W=404,H=rows.length/2*158+44,step=26;
  const info={L:['#a5e3ef','#105474','Lỏng'],R:['#ffe1a6','#84450b','Rắn ẩm'],K:['#f4f5ee','#40554c','Khí'],'?':['#eee9f1','#573867','Chưa rõ']};
  const tile=(x,y,k,s=step,annot=true)=>{
   const [bg,fg]=info[k],Z=s*.05;
   let out=rect(x+Z,y+Z,s-2*Z,s-2*Z,bg,annot?2:5);
   if(k==='L')out+='<path d="M'+(x+3)+' '+(y+s-6)+'q3 -2 6 0t6 0t6 0" stroke="#3383a4" stroke-width="1.1" fill="none"/>';
   if(k==='R')out+=dot(x+5,y+6,1.4,'#bc8129')+dot(x+21,y+16,1.6,'#bc8129')+dot(x+7,y+21,1.4,'#bc8129');
   return out+text(x+s/2,y+s/2+4,k,13,fg);
  };
  let b='',tb=[['Hình','Hàng','Cột 1','Cột 2','Cột 3','Cột 4','Cột 5','Cột 6']];
  rows.forEach(([name,...gr],i)=>{
   const x=i%2*200+4,y=Math.floor(i/2)*158+6;
   b+=rect(x,y,195,152,'#f8f8f6',9,'stroke="#d3d9d6"')+rect(x+6,y+6,22,22,'#263f4c',6)+text(x+17,y+22,name,14,'white');
   for(let j=0;j<6;j++)b+=text(x+43+j*step,y+24,j+1,13);
   gr.forEach((str,j)=>{
    tb.push([name,j+1,...str]);
    b+=text(x+17,y+j*step+50,j+1,13);
    [...str].forEach((k,h)=>b+=tile(x+30+h*step,y+33+j*step,k))
   });
  });
  ['L','R','K','?'].forEach((k,h)=>{let x=[9,102,217,295][h];b+=tile(x,H-33,k,26,false)+text(x+32,H-15,info[k][2],14,info[k][1],'start')});
  return figure(svg(W,H,b,'L lỏng, R rắn ẩm, K khí. '+rows.map(([n,...r])=>n+'. '+r.map(z=>[...z].join(' ')).join(', ')).join('. ')),tbl(tb));
 }
 if(kind==='hoi'){
  const W=402,H=rows.length/2*175+46;
  let b='',grid=[['Ô','P (kPa)','P₀ (kPa)','Nước (g)','Khô (g)']];
  rows.forEach(([id,v,w,wet,dry],i)=>{
   const x=i%2*198+6,y=7+175*Math.floor(i/2),ph=+v/+w,c='#0b596a',k='#804c10';
   grid.push([id,+v,+w,+wet,+dry]);
   let el=rect(0,0,191,167,'#f3f6f3',10)+rect(6,6,25,23,'#293e48',6)+text(18.5,23,id,15,'#fff');
   const gauge=(cx,val,foot,fill)=>{
    let s=rect(cx-26,39,52,80,'white',8,'stroke="#90aaa7" stroke-width="1.7"')+rect(cx-22,115-fill*70,44,70*fill,'#b5e6ee',3);
    s+=line(cx-23,115-70*fill,cx+23,115-70*fill,c,2)+text(cx,27,foot,15)+text(cx,97,+val,16,c);
    return s
   };
   el+=gauge(59,v,'P',ph)+gauge(136,w,'P₀',1)+text(97,77,'/',21,c);
   el+=text(48,139,'Nước',13,c)+text(142,139,'Khô',13,k)+text(48,157,+wet+' g',15,c)+text(142,157,+dry+' g',15,k);
   b+='<g transform="translate('+x+' '+y+')">'+el+'</g>'
  });
  b+=text(W/2,H-16,'Áp suất hơi (kPa) · Mỗi ô lấy P₀ làm mốc',14);
  return figure(svg(W,H,b,grid.map(r=>r.join(' ')).join('. ')),tbl(grid))
 }
 if(kind==='biengioi'){
   const W=406,H=93+rows.length*82;
   const colors=['#246960','#864408','#5a4188'];
   let b='',tab=[['Mã','Tại cơ sở','Bao bì','Vận chuyển','Giao đủ']];
   b+=rect(7,6,393,44,'#eef2ef',8)+text(28,32,'Mã',14);
   ['Tại cơ sở','Bao bì','Vận chuyển'].forEach((s,i)=>b+=text(93+i*92,32,s,13,colors[i]));
   b+=text(363,32,'Giao đủ',13,'#133e61');
   const mx=Math.max(...rows.flatMap(r=>r.slice(1,4).map(Number)));
   rows.forEach(([id,a,bp,t,g],i)=>{
     tab.push([id,+a,+bp,+t,+g]);
     const y=53+i*82;
     b+=rect(7,y,393,76,i%2?'#f1f5f5':'#faf7f1',6)+text(28,y+44,id,16);
     [a,bp,t].forEach((v,j)=>{
      const x=93+j*92,c=colors[j],h=v*34/mx;
      b+=text(x,y+20,+v,14,c)+line(x-30,y+66,x+30,y+66,'#90a5a3')+rect(x-19,y+66-h,38,h,c,1.6);
      if(j<2)b+=text(x+46,y+46,'+',18,'#42564b')
     });
     b+=line(325,y+8,325,y+68,'#aab9b5',1,'stroke-dasharray="3 3"')+text(363,y+43,+g,17,'#0c4e69');
   });
   b+=text(184,H-13,'Ba khoản cùng đơn vị, tách biệt',13)+text(364,H-13,'Suất',13,'#133e61');
   return figure(svg(W,H,b,tab.map(r=>r.join(' ')).join('. ')),tbl(tab))
 }
 if(kind==='den'){
  const W=404,H=49+88*rows.length+42;
  let b=text(115,26,'Ngăn trái',14)+text(300,26,'Ngăn phải',14);
  const grid=[['Mốc','Trái sáng','Trái tắt','Phải sáng','Phải tắt']];
  function lamp(x,y,k){
   let on=k===k.toUpperCase(),sz=on?15.5:14.2;
   let s=on?dot(x,y,17.8,'#fbedb0')+dot(x,y,15.5,'#ffdf72','stroke="#854300" stroke-width="1.6"')+dot(x,y,12.5,'none','stroke="#d38421" stroke-width=".8"'):dot(x,y,sz,'#fffefa','stroke="#667579" stroke-width="1.6"');
   if(!on)s+=line(x-7,y+8,x+7,y+8,'#859296',1.5);
   return s+text(x,y+(on?5:4),k.toUpperCase(),14,on?'#623109':'#49595d');
  }
  rows.forEach(([n,l,r],i)=>{
   const y=39+i*88;
   let a=[n];
   b+=rect(4,y+27,25,26,'#294953',7)+text(16.5,y+45,n,14,'#fff');
   [l,r].forEach((c,k)=>{
    let x=33+184*k;
    b+=rect(x,y,181,80,k?'#f2f1ed':'#eaf2ee',9,'stroke="#ccd4d1"');
    const ids=c==='-'?[]:[...c];
    [true,false].forEach(on=>a.push(ids.filter(q=>(q===q.toUpperCase())===on).join(' ').toUpperCase()||'–'));
    ids.forEach((z,j)=>b+=lamp(x+24+(j%4)*44,y+21+38*Math.floor(j/4),z));
    if(!ids.length)b+=text(x+90,y+46,'Trống',14,'#526064');
   });
   grid.push(a)
  });
  b+=lamp(36,H-26,'X')+text(61,H-21,'Sáng · hai vòng',14,'#67471b','start')+lamp(225,H-26,'x')+text(248,H-21,'Tắt · gạch dưới',14,'#45575a','start');
  return figure(svg(W,H,b,grid.map(r=>r.join(' ')).join('. ')),tbl(grid))
 }
 if(kind==='nguong'){
  const [[lm,lx,lu],...items]=rows,lo=+lm,q=+lx,up=+lu;
  const W=424,H=122+items.length*38;
  const scale=Math.max(up,...items.map(r=>+r[1]));
  const end=Math.ceil(scale/8)*8;
  const X=v=>57+v*(W-86)/end;
  const shades=['#e4e8eb','#ffebc4','#cbe6de','#e9ddeb'],ink='#314859';
  let b='',tb=[['Mốc hoặc mã','Giá trị'],['P phát hiện',lo],['Q cận dưới',q],['U cận trên',up]];
  [[0,lo],[lo,q],[q,up],[up,end]].forEach(([left,right],i)=>b+=rect(X(left),64,X(right)-X(left),38*items.length+6,shades[i]));
  [lo,q,up].forEach((k,i)=>{
   b+=text(X(k),22,['P','Q','U'][i],14,ink)+text(X(k),42,k,14,ink)+line(X(k),47,X(k),70+items.length*38,'#37505d',1.3,'stroke-dasharray="3 2"')
  });
  items.forEach(([n,v,note],i)=>{
   const y=85+i*38,x=X(+v);
   b+=text(26,y+5,n,15)+line(X(0),y,X(end),y,'#91a9ab',1.1);
   let width=String(v).length*8+13,flip=x+width+11>W-4;
   let z=flip?x-9-width:x+9;
   b+=dot(x,y,5.6,'#642f24','stroke="#ffffff" stroke-width="1.4"')+rect(z,y-11,width,22,'#fffefa',5)+text(z+width/2,y+5,+v,14,'#683326');
   tb.push([n,+v])
  });
  const y=H-53;
  for(let i=0;i<=8;i++)b+=line(X(i*end/8),y,X(i*end/8),y+5,ink)+text(X(i*end/8),y+20,i*end/8,13,ink);
  b+=text(W/2,H-9,'P phát hiện · Q và U hai cận định lượng',14);
  return figure(svg(W,H,b,'P '+lo+', Q '+q+', U '+up+'. '+tb.map(r=>r.join(' ')).join('. ')),tbl(tb))
 }
 if(kind==='canmo'){
  const [head,...data]=rows;
  const W=426,H=104+data.length*43,lim=Math.ceil(Math.max(...data.map(r=>+r[2]))/6)*6,at=n=>90+302*n/lim;
  let b=text(240,19,head[1],14),a=[['Mã','Cận trái','Cận phải','Tính đầu trái','Tính đầu phải']];
  for(let k=0;k<=6;k++){
   let x=at(lim*k/6);b+=line(x,48,x,H-46,'#c8d4d6',1,'stroke-dasharray="3 4"')+text(x,40,lim*k/6,13);
  }
  data.forEach(([n,l,r,inc],i)=>{
   const y=65+i*43,c=col[i%4];
   b+=text(43,y+5,n,15,c)+line(at(l),y,at(r),y,c,4);
   for(let j=0;j<(l===r?1:2);j++){
    const x=at([l,r][j]);
    b+=dot(x,y,5.4,inc[j]==='1'?c:'#fffefa','stroke="'+c+'" stroke-width="2.5"');
    b+=text(x,y+21,[l,r][j],13,c)
   }
   a.push([n,l,r,...[...inc].map(x=>x==='1'?'Có':'Không')])
  })
  b+=line(10,H-36,416,H-36)+dot(48,H-17,5,'#1c444d')+text(61,H-12,'Có lấy đầu mút',13,'#1c444d','start')+dot(232,H-17,5,'#fffefa','stroke="#1c444d" stroke-width="2"')+text(246,H-12,'Loại đầu mút',13,'#1c444d','start');
  return figure(svg(W,H,b,a.map(r=>r.join(' ')).join('. ')),tbl(a))
 }
 if(kind==='duongma'){
  const [labels,...data]=rows,W=442,H=100+data.length*42;
  const shade=['#e2f0fb','#f7edcc','#e0f3e7'],x=j=>55+j*138,row=i=>65+i*42;
  const keys=[0,1,2].map(j=>[...new Set(data.map(r=>r[j]))]);
  const pos=(s,j)=>keys[j].length===1?(row(0)+row(data.length-1))/2:row((data.length-1)*keys[j].indexOf(s)/(keys[j].length-1));
  let b='',links=[new Set(),new Set()];
  for(let j=0;j<3;j++)b+=text(x(j),25,labels[j],14,col[j]);
  b+=text(407,25,labels[3],13)+line(10,35,W-10,35);
  for(const t of data)for(let j=0;j<2;j++){
   const k=t[j]+'/'+t[j+1];if(links[j].has(k))continue;links[j].add(k);
   let x1=x(j)+32,y1=pos(t[j],j),x2=x(j+1)-32,y2=pos(t[j+1],j+1);
   b+='<path d="M'+x1+' '+y1+' C'+(x1+37)+' '+y1+' '+(x2-37)+' '+y2+' '+(x2-8)+' '+y2+'" fill="none" stroke="'+col[j]+'" stroke-width="1.9"/><path d="M'+(x2-10)+' '+(y2-4)+'l9 4 -9 4 z" fill="'+col[j]+'"/>';
  }
  keys.forEach((ks,j)=>ks.forEach(k=>{
   const y=pos(k,j),z=x(j);
   b+=rect(z-32,y-14,64,28,shade[j],8,'stroke="'+col[j]+'" stroke-width="1.2"')+text(z,y+5,k,14,col[j]);
  }));
  data.forEach((r,i)=>{const y=row(i),bad=r[3]==='+',c=bad?'#a2381f':r[3]==='?'?'#70447e':'#165d4b';
   b+=line(365,y,387,y,c,1.5,'stroke-dasharray="3 3"')+dot(405,y,14,bad?'#ffe5dc':r[3]==='?'?'#ece4f4':'#e6f3ec','stroke="'+c+'"')+text(405,y+6,r[3],17,c)
  });
  b+=line(10,H-46,W-10,H-46)+text(W/2,H-25,'+ có dấu  ·  − không có dấu  ·  ? chưa có kết luận',13)+text(W/2,H-8,'Mũi tên chỉ quan hệ giữa các mã trong sổ',12,'#405567');
  return figure(svg(W,H,b,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
 }
 if(kind==='lopdoc'){
  const W=428,H=85+rows.length*88;
  let b=text(50,24,'Lô',14)+text(258,24,'Các phần và lượt đọc',14);
  const alt=[['Lô','Kết luận','Lượt đọc theo từng phần']];
  rows.forEach(([name,state,...x],i)=>{
   const y=78+i*88,c=state==='K'?'#962f14':'#13584e',g=state==='K'?'#ffeadc':'#e9f4e6';
   b+=rect(12,y-25,72,50,g,10,'stroke="'+c+'" stroke-width="1.5"')+text(48,y-3,name,15,c)+text(48,y+16,state,14,c);
   b+=line(84,y,99,y,c,1.5)+line(99,y,99,y-38,c,1.5);
   const end=x.filter(n=>+n>0).length;
   b+=line(99,y-38,139+73*(end-1),y-38,c,1.5);
   alt.push([name,state==='K'?'Không phù hợp':'Phù hợp',x.filter(n=>+n).join(' · ')]);
   x.forEach((num,j)=>{
    if(!+num)return;
    let xx=139+73*j;
    b+=line(xx,y-38,xx,y-29,c,1.5)+rect(xx-32,y-29,64,63,'#f2f5f9',7,'stroke="#91a4b1"')+text(xx,y-10,name+(j+1),13);
    for(let n=0;n<+num;n++)b+=dot(xx-18+(n%3)*18,y+5+Math.floor(n/3)*17,5.3,'#285875');
   })
  });
  b+=line(8,H-51,W-8,H-51)+dot(118,H-34,5.2,'#285875')+text(222,H-29,'Mỗi chấm là một lượt đọc',13)+text(214,H-9,'P phù hợp  ·  K không phù hợp',14);
  return figure(svg(W,H,b,alt.map(r=>r.join(', ')).join('. ')),tbl(alt));
 }
 if(kind==='toado'){
  const [head,...pts]=rows,W=422,H=315;
  const m1=Math.ceil(Math.max(...pts.map(r=>+r[1]))/6),m2=Math.ceil(Math.max(...pts.map(r=>+r[2]))/5);
  const X=v=>55+330*v/(6*m1),Y=v=>249-191*v/(5*m2);
  let b=text(24,24,head[2],14,col[0],'start')+text(220,303,head[1],14,col[1]);
  for(let i=0;i<=6;i++)b+=line(X(m1*i),Y(0),X(m1*i),Y(m2*5),i?'#cfdbd9':'#1f3b4a',i?1:1.8)+text(X(m1*i),273,i*m1,13);
  for(let j=0;j<=5;j++)b+=line(X(0),Y(m2*j),X(m1*6),Y(m2*j),j?'#cfdbd9':'#1f3b4a',j?1:1.8)+text(42,Y(m2*j)+4,j*m2,13,'#234151','end');
  for(const v of new Set(pts.map(r=>+r[2])))if(v%m2&&Math.min(v%m2,m2-v%m2)/m2>=.42)b+=text(42,Y(v)+4,v,12,'#234151','end');
  for(const v of new Set(pts.map(r=>+r[1])))if(v%m1&&Math.min(v%m1,m1-v%m1)/m1>=.4)b+=text(X(v),273,v,12,'#234151');
  pts.forEach(([k,a,d],i)=>{
   let x=X(+a),y=Y(+d),c=col[i%col.length];
   b+=line(X(0),y,x,y,c,1,'stroke-dasharray="3 4"')+line(x,Y(0),x,y,c,1,'stroke-dasharray="3 4"')
  });
  pts.forEach(([k,a,d],i)=>{
   let x=X(+a),y=Y(+d),c=col[i%col.length];
   b+=dot(x,y,13,c,'stroke="white" stroke-width="1.6"')+text(x,y+4.7,k,14,'#fff')
  });
  return figure(svg(W,H,b,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
 }
if(kind==='daikeo'){
  const W=424,H=40+rows.length*112,origin=117,scale=250/Math.max(...rows.flatMap(r=>r.slice(1).map(Number)));
  const labels=['Ban đầu','Khi kéo','Sau thả','Lúc đứt'],ink=['#335874','#a0492d','#086460','#7b3972'],bg=['#dbedfa','#ffe7cf','#d5f2e9','#f2e3f5'];
  const table=[['Mã',...labels.map(v=>v+' (cm)')]],alt=[];
  let b=text(10,19,'Chiều dài (cm)',13,col[0],'start')+text(W-10,19,'Đứt • mẫu thử riêng',12,ink[3],'end');
  rows.forEach(([n,...lengths],i)=>{
   const y=27+i*112,initial=origin+lengths[0]*scale;
   b+=rect(6,y,32,105,i%2?'#eee5da':'#e7eff0',7)+text(22,y+57,n,15,col[0])+line(origin,y+3,origin,y+102,'#29465b',2);
   lengths.forEach((a,k)=>{
    const h=y+14+k*25,cm=+a,end=origin+scale*cm;
    b+=text(46,h+4,labels[k],12,ink[k],'start');
    b+=rect(origin,h-6,end-origin,12,bg[k],4,'stroke="'+ink[k]+'" stroke-width="1.1"');
    for(let m=1;m<6;m++){
     let x=origin+(end-origin)*m/6;
     b+=line(x,h-3,x,h+3,ink[k],1.35);
    }
    if(k===3)b+='<path d="M'+(end-12)+','+(h-8)+' l-3 6 4 4 -4 6" fill="none" stroke="#fffefa" stroke-width="4" stroke-linejoin="round"/>';
    b+=text(end+12,h+4,cm,13,ink[k],'start')
   });
   b+=line(initial,y+4,initial,y+99,'#335874',1.15,'stroke-dasharray="3 2"');
   table.push([n,...lengths.map(Number)]);
   alt.push(n+' / '+lengths.map((v,j)=>labels[j]+' '+number(+v)+' cm').join(', '));
  });
  return figure(svg(W,H,b,alt.join('. ')),tbl(table))
 }
 if(kind==='khitui'){
  const W=428,H=54+rows.length*80,colors=['#17656d','#743c90','#a44418'];
  const table=[['Mã','Khoang khí','Hòa tan','Đã thoát']],alt=[];
  let b=text(104,20,'Khí trong khoang',12.5,colors[0])+text(230,20,'Hòa tan',12.5,colors[1])+text(363,20,'Đã thoát',12.5,colors[2]);
  rows.forEach(([n,...counts],i)=>{
   let y=64+i*80;
   b+=text(19,y+5,n,15)+rect(39,y-35,261,70,'#faebcb',15,'stroke="#9b6931" stroke-width="1.6"');
   b+='<path d="M 98 '+(y-30)+' q54 -3 63 21 t-12 32 q-48 13 -92 1 q-16 -13 -6 -38 q12 -17 47 -16Z" fill="#eef8ff" stroke="#75452d" stroke-width="2.2"/>';
   b+=line(309,y-35,309,y+35,'#b78160',1.4,'stroke-dasharray="3 3"')+rect(318,y-33,94,66,'#fff0e4',8);
   counts.map(Number).forEach((cnt,k)=>{
    for(let j=0;j<cnt;j++){
     let x=[104,230,365][k]+19*(j%4-1.5),v=y+(Math.floor(j/4)-1)*16;
     if(k===0)b+=dot(x,v,5.7,colors[k])+dot(x-1.5,v-1.5,1.6,'#bfeeff');
     if(k===1)b+=rect(x-5,v-5,10,10,colors[k],2)+line(x-3,v,x+3,v,'#fdedff',1.5);
     if(k===2)b+='<path d="M'+(x-5)+','+(v-6)+' l12 6 -12 6 Z" fill="'+colors[k]+'"/>'
    }
   });
   table.push([n,...counts.map(Number)]);alt.push(n+' / '+counts.map((v,j)=>table[0][j+1]+' '+v).join(', '));
  });
  b+=text(214,H-8,'Cùng đơn vị CO₂ cho tròn, vuông và tam giác',12,'#354a60');
  return figure(svg(W,H,b,alt.join('. ')),tbl(table))
 }
if(kind==='machbot'){
  const W=412,H=44+rows.length*99,blue='#256373',red='#a23e24',paper='#fff6e0',stroke='#895128';
  const bead=(x,y)=>dot(x,y,8.5,paper,'stroke="'+stroke+'" stroke-width="1.7"')+dot(x,y,2.3,stroke);
  const tab=[['Mã','Gốc trên mạch ngang','Gốc trên nhánh trái','Gốc trên nhánh phải']],alt=[];
  let b=bead(20,18)+text(38,22,'Gốc glucose',12.5,stroke,'start')+line(136,18,162,18,blue,3)+text(167,22,'α(1→4)',13,blue,'start');
  b+=line(242,18,270,18,red,4,'stroke-dasharray="5 2"')+text(277,22,'α(1→6)',13,red,'start');
  rows.forEach(([n,...v],i)=>{
   const [m,u,t]=v.map(Number),base=34+i*99,y=base+75;
   b+=rect(6,base,W-12,93,i%2?'#f5f0ea':'#edf6f4',8)+text(26,base+50,n,15);
   let x0=220-(m-1)*19;
   b+=line(x0,y,x0+38*(m-1),y,blue,3.5);
   [u,t].forEach((a,j)=>{
    const x=x0+38*(j===0?2:m-3),z=x+(j===0?-20:20);
    if(a>0)b+=line(x,y,z,y-30,red,4,'stroke-dasharray="5 2"');
    if(a>1)b+=line(z,y-30,z,y-58,blue,3.5)+bead(z,y-58);
    if(a>0)b+=bead(z,y-30);
   });
   for(let j=0;j<m;j++)b+=bead(x0+38*j,y);
   tab.push([n,m,u,t]);alt.push(n+' có '+m+' gốc ngang, nhánh trái và phải lần lượt có '+u+' và '+t+' gốc');
  });
  return figure(svg(W,H,b,alt.join('. ')),tbl(tab))
 }
 if(kind==='banhlop'){
  const W=412,H=37+rows.length/2*189,tab=[['Mốc','Nước ruột (g)','Nước vỏ (g)','Lực (N)','Ổ (g)']],alt=[];
  const fmt=v=>v==='?'?'?':number(Number(v.replace(',','.')));
  let b=text(11,19,'Lượng nước theo từng phần (g)',12.8,'#215a69','start')+text(W-10,19,'Hình quy ước',12,'#775061','end');
  rows.forEach(([n,r,c,f,m],i)=>{
   const x=8+204*(i%2),y=31+Math.floor(i/2)*189;
   const pt=(d,color,lineColor)=>'<path d="'+d+'" fill="'+color+'" stroke="'+lineColor+'" stroke-width="1.8"/>';
   b+=rect(x,y,192,181,'#fffcf5',9,'stroke="#d8c4ae" stroke-width="1"');
   b+=rect(x+6,y+6,50,25,'#34576b',6)+text(x+31,y+23,n,14,'#fff');
   b+=pt('M'+(x+28)+' '+(y+132)+' L'+(x+19)+' '+(y+72)+' C'+(x-7)+' '+(y+10)+' '+(x+199)+' '+(y+10)+' '+(x+173)+' '+(y+72)+' L'+(x+164)+' '+(y+132)+' Q'+(x+96)+' '+(y+141)+' '+(x+28)+' '+(y+132)+'Z','#9a4d1c','#7c3c1d');
   b+=pt('M'+(x+40)+' '+(y+118)+' L'+(x+33)+' '+(y+74)+' C'+x+' '+(y+43)+' '+(x+192)+' '+(y+43)+' '+(x+159)+' '+(y+74)+' L'+(x+152)+' '+(y+118)+' Q'+(x+96)+' '+(y+123)+' '+(x+40)+' '+(y+118)+'Z','#fceac0','#eac27c');
   [[50,80,6],[131,104,9],[94,67,4],[144,78,4],[71,110,6],[63,69,3]].forEach(([a,q,r])=>{b+=dot(x+a,y+q,r,'#dfbf84')});
   b+=text(x+99,y+44,'Vỏ  '+fmt(c),12.5,'#fff')+text(x+96,y+93,'Ruột  '+fmt(r),14,'#663124');
   b+=line(x+13,y+144,x+179,y+144,'#dccab8',1)+text(x+11,y+165,'Ổ '+fmt(m)+' g',12.5,'#36536a','start')+text(x+181,y+165,'Lực '+fmt(f)+' N',12.5,'#4c4b63','end');
   tab.push([n,...[r,c,f,m].map(fmt)]);alt.push(n+' gồm nước ruột '+fmt(r)+' g, nước vỏ '+fmt(c)+' g, lực '+fmt(f)+' N, khối lượng '+fmt(m)+' g');
  });
  return figure(svg(W,H,b,alt.join('. ')),tbl(tab))
 }
 if(kind==='banhlat'){
  const W=420,H=45+rows.length/2*179,tab=[['Mã','Hàng','Ô theo cột 1 tới 8']],alt=[];
  const paint={k:['#f5dfa7','#86642d','Đặc'],o:['#235c6d','#fff','Lỗ'],x:['#dbdddc','#737d80','Loại'], '?':['#fcdddc','#7c2e2e','Chưa rõ']};
  const cell=(x,y,k)=>{
   let a=rect(x,y,17.6,17.6,paint[k][0],1.6,'stroke="#8c8b79" stroke-width=".5"');
   if(k==='k')a+=dot(x+8.8,y+8.8,1.8,paint[k][1]);
   if(k==='o')a+=dot(x+8.8,y+8.8,3.9,'none','stroke="#fff" stroke-width="1.35"');
   if(k==='x')a+=line(x+3,y+15,x+15,y+3,paint[k][1],1.5);
   if(k==='?')a+=text(x+8.8,y+13.2,'?',13,paint[k][1]);
   return a
  };
  let b='';
  Object.keys(paint).forEach((k,i)=>{b+=cell(13+i*100,10,k)+text(39+i*100,24,paint[k][2],12.5,'#3a4c58','start')});
  rows.forEach(([name,...data],i)=>{
   const x=9+207*(i%2),y=39+179*Math.floor(i/2);
   b+=rect(x,y,195,172,i%2?'#edf5f6':'#fcf2e3',8)+text(x+21,y+23,name,15,col[0]);
   for(let j=0;j<8;j++)b+=text(x+47+j*18.8,y+24,j+1,11);
   data.forEach((r,k)=>{
    b+=text(x+22,y+44+18.8*k,String.fromCharCode(65+k),11);
    [...r].forEach((c,j)=>{b+=cell(x+38+j*18.8,y+31+18.8*k,c)});
    const legend=[...r].map(c=>paint[c][2]).join(' · ');
    tab.push([name,String.fromCharCode(65+k),legend]);alt.push(name+' '+String.fromCharCode(65+k)+' '+legend);
   });
   b+=text(x+97,y+161,'Vùng '+name+'  •  6 × 8 ô',12,'#476068')
  });
  return figure(svg(W,H,b,alt.join('. ')),tbl(tab))
 }
if(kind==='khoangcau'){
  const W=418,H=42+rows.length*118,scale=44/Math.max(...rows.map(r=>+r[1])),ink='#276176',cut='#95381d',cent='#47606a';
  const table=[['Mã','Bán kính R (mm)','Khoảng cách d (mm)']],alt=[];
  let b=text(105,20,'Nhìn cạnh',13,ink)+text(231,20,'Mặt cắt',13,cut)+text(354,20,'Thông số',13,'#173d45');
  rows.forEach(([n,s,h],i)=>{
   const R=Number(s),D=Number(h),y=88+i*118,r=R*scale,d=D*scale,c=Math.sqrt(r*r-d*d),x=105;
   b+=rect(6,y-55,W-12,110,i%2?'#f6f2e9':'#f1f8f8',8)+text(23,y+5,n,15);
   b+=dot(x,y,r,'#daedf1','stroke="'+ink+'" stroke-width="1.8"');
   b+=line(x-54,y-d,x+54,y-d,'#c77150',1.8,'stroke-dasharray="4 2"');
   b+=line(x-c,y-d,x+c,y-d,cut,3)+line(x,y,x+c,y-d,ink,1.6)+line(x,y-d,x,y,cent,1.7,'stroke-dasharray="3 2"');
   if(d>0)b+='<path d="M'+x+' '+(y-d+6)+' h6 v-6" fill="none" stroke="'+cent+'" stroke-width="1.2"/>';
   b+=dot(x,y,3.5,ink)+dot(x+c,y-d,3,cut)+dot(x-c,y-d,3,cut);
   b+=dot(231,y,c,'#ffe2ca','stroke="'+cut+'" stroke-width="1.8"')+dot(231,y,2.6,cut)+line(231,y,231+c,y,cut,1.8);
   if(c>=19)b+=text(231+c/2,y-4,'r',12,cut);
   b+=text(318,y-8,'R = '+R+' mm',13.5,ink,'start')+text(318,y+15,'d = '+D+' mm',13.5,cent,'start');
   table.push([n,R,D]);alt.push(n+' có R bằng '+R+' mm, d bằng '+D+' mm');
  });
  return figure(svg(W,H,b,alt.join('. ')),tbl(table))
 }
 if(kind==='khoican'){
  const W=424,H=86+rows.length*88,mx=Math.max(...rows.map(r=>+r[1]+ +r[2])),mv=Math.max(...rows.map(r=>+r[3])),s=248/mx,t=248/mv;
  let b=rect(15,15,14,14,'#056565',3)+text(34,27,'X (g)',13,col[0],'start')+rect(121,15,14,14,'#e9b769',3)+text(140,27,'Khô khác (g)',13,'#573513','start')+rect(296,15,14,14,'#b7d8ef',3)+text(315,27,'Thể tích (L)',13,'#173b58','start');
  let dt=[['Mã','X (g)','Khô khác (g)','Thể tích (L)']];
  rows.forEach(([nm,a,h,v],i)=>{
   const y=58+i*88,x=61;
   b+=line(12,y-15,W-12,y-15,'#dbe1dc')+text(30,y+24,nm,15);
   b+=rect(x,y-5,s*a,26,'#056565')+rect(x+s*a,y-5,h*s,26,'#e9b769');
   b+=rect(x,y+29,v*t,21,'#b7d8ef')+text(x+v*t+8,y+45,+v+' L',13,'#11354c','start');
   b+=text(x+s*(+a+ +h)+8,y+13,a+' + '+h+' g',13,'#213b45','start');
   dt.push([nm,+a,+h,+v])
  });
  b+=text(W/2,H-14,'Thanh trên dùng thang g · thanh dưới dùng thang L',13);
  return figure(svg(W,H,b,dt.map(r=>r.join(' ')).join('. ')),tbl(dt))
 }
 if(kind==='bontach'){
  const W=438,H=370,tc='#206887',warm='#994117',deep='#593d7b';
  const tb=[['Ô','Điều quan sát trong mô hình']];
  let b='';
  rows.forEach(([tag,mode],i)=>{
   const x=7+(i%2)*216,y=6+Math.floor(i/2)*182;
   b+=rect(x,y,208,175,'#f3f5f3',8,'stroke="#d5dbd9"')+rect(x+8,y+8,27,26,'#123a50',7)+text(x+21,y+26,tag,15,'white');
   const txt=(u,v,s,c='#203c4a',sz=12)=>text(x+u,y+v,s,sz,c),box=(u,v,w,h,c)=>rect(x+u,y+v,w,h,c,3);
   const arrow=(u,v,z)=>b+=line(x+u,y+v,x+u,y+z,'#344861',2)+line(x+u,y+z,x+u-4,y+z-7,'#344861',2)+line(x+u,y+z,x+u+4,y+z-7,'#344861',2);
   const pellet=(a,b,kind)=>kind?dot(a+x,b+y,5,tc):rect(x+a-4,y+b-4,8,8,warm,1);
   const cap=(u,h)=>b+=box(u,44,57,h,'#dcedef')+'<path d="M'+(u+x)+' '+(y+38)+'v'+(h+6)+'h57v-'+(h+6)+'" fill="none" stroke="#345068" stroke-width="2"/>';
   let label='',detail='';
   if(mode==='L'){
    label='Cùng trường lực';detail='Hạt đổi độ cao khác nhau trong cùng một lớp liên tục, không có vách lọc';
    b+=txt(118,25,'Hai thời điểm');
    cap(16,88);cap(131,88);arrow(102,67,111);
    for(let n=0;n<4;n++){
     b+=pellet(30+n%2*28,59+39*Math.floor(n/2),n%2)+pellet(145+n%2*28,(n%2?76:111)+13*Math.floor(n/2),n%2);
    }
    b+=txt(44,146,'Trước')+txt(159,146,'Sau');
   }else if(mode==='F'){
    label='Vách có lỗ';detail='Một số hạt ngừng ở vách có lỗ, các hạt khác có mặt ở phía bên kia';
    b+=txt(118,25,'Hai phía của vách')+box(24,41,160,99,'#e0eff1');
    for(let j=0;j<5;j++)b+=box(22+34*j,90,22,8,'#577382');
    for(let j=0;j<3;j++){
     b+=dot(x+50+j*50,y+78,10,tc)+pellet(49+j*34,114+j%2*12,false)+pellet(49+j*34,54,false);
    }
    arrow(153,103,135);
   }else if(mode==='P'){
    label='Hai lớp lỏng';detail='Cùng ký hiệu hạt hiện ở cả hai lớp lỏng, không có dòng chỉ định qua một vách';
    b+=txt(119,25,'Hai vùng cùng lúc')+box(24,40,158,47,'#f9e4b8')+box(24,87,158,53,'#d6ebf1')+line(x+24,y+87,x+182,y+87,'#47677b',1.6);
    for(let j=0;j<8;j++)b+=pellet(50+30*(j%4),55+19*Math.floor(j/4),true);
    b+=pellet(64,118,true)+pellet(118,107,true)+txt(167,65,'I')+txt(167,122,'II');
   }else{
    label='Hai vệt cùng gốc';detail='Hai vệt rời vị trí đầu một đoạn khác nhau trên lớp đứng yên khi vạch của pha di động đi lên';
    b+=txt(120,25,'Lớp đứng yên')+box(28,41,113,102,'#f2e7d9');
    b+=line(x+32,y+127,x+139,y+127,'#715d4d',1.8)+line(x+32,y+52,x+139,y+52,deep,2,'stroke-dasharray="4 2"')+txt(169,132,'Gốc')+txt(169,55,'Mép',deep);
    b+=rect(x+74,y+69,23,10,tc,5)+rect(x+74,y+94,23,10,warm,5)+dot(x+85,y+127,4,'#374155');
    b+=line(x+167,y+108,x+167,y+66,deep,2)+line(x+167,y+66,x+162,y+73,deep,2)+line(x+167,y+66,x+172,y+73,deep,2);
   }
   b+=txt(104,165,label,'#173447',13);
   tb.push([tag,detail]);
  });
  return figure(svg(W,H,b,tb.map(r=>r.join(' ')).join('. ')),tbl(tb))
 }
 if(kind==='sacdo'){
  const W=438,H=315;
  const X=t=>44+t*18,Y=s=>240-12*s;
  const alt=[['Đỉnh','Bắt đầu','Cực đại tại','Kết thúc','Độ cao']];
  let b=text(16,21,'Tín hiệu (đơn vị quy ước)',13,'#1a4856','start');
  for(let h=0;h<=16;h+=2)b+=line(X(0),Y(h),X(20),Y(h),h?'#d9dfde':'#324350',h?1:1.5)+text(X(0)-10,Y(h)+4,h,13,'#23404f','end');
  for(let t=0;t<=20;t++)b+=line(X(t),Y(0)+5,X(t),Y(0)-192,t%2?'#e6eaea':'#cdd5d5',1)+(t%2?'':text(X(t),Y(0)+22,t,13));
  b+=text(224,288,'Thời gian (đơn vị quy ước)',14)+text(224,307,'Dạng tam giác là quy ước của bài đọc đồ thị',12);
  rows.forEach(([n,l,m,r,u],i)=>{
   let c=col[i];
   b+='<path d="M'+X(l)+' '+Y(0)+' L'+X(m)+' '+Y(u)+' L'+X(r)+' '+Y(0)+'Z" fill="'+c+'" fill-opacity=".14" stroke="'+c+'" stroke-linejoin="round" stroke-width="2"/>';
   b+=line(X(m),Y(0),X(m),Y(u),c,1.2,'stroke-dasharray="5 4"')+text(X(m),Y(u)-9,n,14,c);
   alt.push([n,l,m,r,u]);
  });
  return figure(svg(W,H,b,alt.map(r=>r.join(' ')).join('. ')),tbl(alt))
 }
 if(kind==='lopmau'){
  const W=432,H=297;
  let b=text(216,22,'Chiều cao tỷ lệ với thể tích',14);
  const tb=[['Phiếu','Pha','Thể tích (L)','Số chấm']];
  rows.forEach(([n,a,p,bv,q],i)=>{
   const x=18+i*209,h=+a*19,y=58;
   b+=text(x+87,46,n,15,col[i])+rect(x,y,122,h,'#fce7bb')+rect(x,y+h,122,19*bv,'#d6eaf6');
   b+='<path d="M'+x+' '+(y-6)+'v196h122v-196" stroke="#3d5164" stroke-width="2.3" fill="none"/>'+line(x,y+h,x+122,y+h,'#835c2a',1.8);
   for(let [j,v,r,sy]of [[1,+a,+p,y],[2,+bv,+q,y+h]]){
    const nr=Math.ceil(r/5),cx=x+61;
    for(let k=0;k<r;k++){
     let row=Math.floor(k/5),len=Math.min(5,r-row*5);
     b+=dot(cx+20*(k%5-(len-1)/2),sy+(row+1)*v*19/(nr+1),5.3,'#385098','stroke="white" stroke-width="1.2"')
    }
    const my=sy+19*v/2,label=j===1?'I':'II';
    b+=text(x+153,my-3,label,14)+text(x+153,my+15,v+' L',14);
    tb.push([n,label,v,r]);
   }
  });
  b+=dot(105,H-21,5,'#385098')+text(226,H-16,'Mỗi chấm là 1 g chất màu X',14);
  return figure(svg(W,H,b,tb.map(r=>r.join(' ')).join('. ')),tbl(tb))
 }
 if(kind==='haiomau'){
  const W=429,H=103+rows.length*80;
  const colors=['#196962','#ac4a2b'],bg=['#dbf1eb','#ffe8d8'];
  const caps=[10,10],scale=rows[0][3];
  let b=text(102,25,'Hoạt tính (tổng số U)',13,colors[0])+text(319,25,'Protein (mg)',13,colors[1]);
  let a=[['Mã','Tổng U','Protein (mg)']];
  rows.forEach(([k,u,g,s],i)=>{
   const y=45+i*80;
   b+=line(10,y-11,418,y-11,'#cbdad5')+rect(189,y+6,42,38,'#ebeff6',9)+text(210,y+31,k,16,'#21435a');
   for(let j=0;j<2;j++){
    const value=+([u,g][j]),x=j?245:20;
    for(let m=0;m<10;m++)b+=rect(x+16*m,y,12,28,m<value?colors[j]:bg[j],3,m<value?'':'stroke="#bacbc5" stroke-dasharray="2 2"');
    b+=text(x+78,y+51,value*(j?1:+s)+(j?' mg':' U'),14,colors[j]);
   }
   a.push([k,+u*+s,+g]);
  });
  b+=line(12,H-54,416,H-54)+text(W/2,H-33,'Một ô đặc bên trái = '+scale+' U · bên phải = 1 mg',14)+text(W/2,H-12,'Ô rỗng chỉ để giữ cùng thang so sánh',13,'#3c5561');
  return figure(svg(W,H,b,a.map(r=>r.join(', ')).join('. ')),tbl(a));
 }
if(kind==='boncap'){
  const W=422,H=372,tab=[['Ô','Đặc điểm mô hình','Nét được chỉ']],alt=[];
  const desc={
   M:['Mặt cắt hạt dài có lớp vỏ và vùng dự trữ nhiều hạt nhỏ','Vùng dự trữ bên trong'],
   H:['Cụm hình nón, các lá bắc xếp chồng','Cụm tuyến nhỏ màu vàng ở gốc bên trong'],
   Y:['Hình bầu dục, có nhân và một chồi nhỏ','Chồi nối với thân tế bào'],
   W:['Một O nối với hai H, có ghi δ− và δ+','Đầu O mang điện tích âm một phần']
  };
  const path=(p,f,c,w=1.5)=>'<path d="'+p+'" fill="'+f+'" stroke="'+c+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+w+'"/>';
  const oval=(x,y,w,h,f,k,t=1.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'" stroke="'+k+'" stroke-width="'+t+'"/>';
  const pointer=(x,y,u,v)=>line(x,y,u,v,'#fffcf2',4)+line(x,y,u,v,'#223b50',1.8)+dot(x,y,3,'#223b50')+dot(u,v,3,'#fff9ed','stroke="#223b50" stroke-width="1.5"');
  let b='';
  rows.forEach(([name,type],i)=>{
   const x=5+i%2*209,y=5+Math.floor(i/2)*171,c='#1b4f58';
   b+='<g transform="translate('+x+' '+y+')">'+rect(0,0,202,164,['#f5f0e1','#eef5e2','#eaf5f2','#ecf2f8'][i],9)+rect(6,6,27,23,c,5)+text(19,22,name,14,'#fff');
   tab.push([name,...desc[type]]);alt.push(name+' '+desc[type].join(', '));
   if(type==='M'){
    b+=path('M98 10 C62 21 49 65 61 105 Q67 131 102 154 C152 126 154 39 98 10Z','#e6bd71','#815327',2);
    b+=path('M98 18 C69 31 58 66 70 103 Q79 122 101 143 C141 112 147 52 98 18Z','#f7e9ba','#bd8137');
    b+=path('M97 25 C75 37 65 68 76 99 Q81 109 94 119 C107 95 123 105 128 76 Q125 49 97 25Z','#fff6d7','#98632e',1.1);
    for(const [u,v,r]of [[95,41,5],[91,53,4],[104,50,5],[111,61,4],[97,65,6],[83,65,4],[89,78,6],[112,84,5],[86,92,3],[101,93,5],[96,105,3],[116,73,4],[103,79,4]]){
     b+=oval(u,v,r*1.12,r*.86,'#f0cd81','#b67936',.9)+dot(u-1,v,1,'#fffdf2');
    }
    b+=path('M101 139 Q88 122 107 110 Q125 93 124 108 Q121 128 101 139Z','#a5bf77','#567235',1.4)+path('M106 128 Q115 114 119 112','none','#5d7f32',1.3)+pointer(176,34,105,77);
   }else if(type==='H'){
    b+=path('M91 16 C126 40 133 106 91 152 C50 109 51 50 91 16Z','#8db16b','#416434',1.8);
    for(let h=0;h<4;h++){
     const z=39+h*25,w=[36,49,46,30][h];
     for(let side of [-1,1]){
      let x=91+side*w,ax=91+side*(w-9);
      b+=path('M91 '+(z-18)+' Q'+ax+' '+(z-18)+' '+x+' '+(z+20)+' Q'+ax+' '+(z+15)+' 91 '+(z+2)+' Z',h%2?'#a4c76c':'#b8d889','#416638',1.2);
      b+=line(91,z-11,ax,z+9,'#638a40',1.2)
     }
    }
    b+=path('M89 17 Q105 82 90 145','none','#356039',3.6);
    b+=path('M90 64 Q66 87 91 114 Q113 86 90 64Z','#f2df8b','#698440',1.4);
    for(const [u,v]of [[88,77],[97,84],[84,92],[92,99],[89,86],[96,92]])b+=dot(u,v,3.5,'#e7ae20','stroke="#906312" stroke-width=".9"');
    b+=pointer(175,40,99,86);
   }else if(type==='Y'){
    b+=oval(136,46,25,27,'#add7c9','#246256',2)+oval(136,46,20,21,'#eef9e9','#568569',.9);
    b+=oval(89,97,47,55,'#a6d6c3','#235c51',2.2)+oval(89,97,41,49,'#eff7dd','#638969',1.2);
    b+=oval(80,85,16,17,'#ddd9f4','#654b8f',1.5)+oval(80,85,13.3,14.2,'none','#817399',.8)+dot(85,89,4.9,'#776391');
    b+=oval(105,111,19,22,'#d6ebfa','#5f8898',1.1)+path('M67 108 q-13 11 8 17 q6 2 4 -4 q-9 -17 -12 -13Z','#ffcf83','#835c30');
    [[102,65],[119,82],[68,99],[63,73],[80,135],[110,72],[135,43],[143,49],[127,35],[57,92]].forEach(([u,v])=>{b+=dot(u,v,1.7,'#607356')});
    b+=pointer(177,17,149,42)
   }else{
    const phi=52.25*Math.PI/180;
    for(const s of [-1,1]){
     let u=101+s*60*Math.sin(phi),v=62+60*Math.cos(phi);
     b+=line(101,62,u,v,'#567489',7)+dot(u,v,17,'#fff','stroke="#2c6c85" stroke-width="1.6"')+text(u,v+5,'H',15,'#1e5971')+text(u,v+37,'δ+',14,'#235e7c');
    }
    b+=dot(101,62,28,'#b94c33','stroke="#893522" stroke-width="1.7"')+text(101,68,'O',19,'#fff')+text(101,27,'δ−',15,'#933821')+pointer(176,29,119,53)
   }
   b+='</g>'
  });
  b+=text(W/2,H-9,'Các ô được vẽ ở những tỷ lệ khác nhau.',12,'#3f5364');
  return figure(svg(W,H,b,alt.join('. ')),tbl(tab))
 }
 if(kind==='noiduong'){
  const W=416,H=42+78*rows.length,table=[['Mã','Gốc trái','Kiểu nối từ C1','Gốc phải']],alt=[];
  const shape=(x,y,lbl)=>{
   const ink=lbl==='Glc'?'#16655c':lbl==='Gal'?'#71407a':'#53606a',fill=lbl==='Glc'?'#d2eee1':lbl==='Gal'?'#fae8ff':'#f6f3eb';
   const p='M'+(x-40)+' '+y+' l18 -25 h44 l18 25 -18 25 h-44 Z';
   return '<path d="'+p+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="2"/>'+text(x,y+5,lbl,15,ink)
  };
  let b=text(97,21,'Gốc trái',13)+text(222,21,'Liên kết',13)+text(346,21,'Gốc phải',13);
  rows.forEach(([name,left,an,at,right],i)=>{
   let y=67+i*78,code=an+'(1→'+at+')';
   b+=rect(7,y-34,W-14,69,i%2?'#faefe6':'#eaf2f2',7)+text(26,y+5,name,15,col[0]);
   b+=shape(97,y,left)+shape(346,y,right)+line(137,y,306,y,'#22486a',2.4);
   b+=rect(188,y-14,68,28,'#fffefa',6,'stroke="#6084a7" stroke-width="1"')+text(222,y+5,code,14,'#22486a');
   table.push([name,left,code,right]);alt.push(name+' '+left+' '+code+' '+right)
  });
  return figure(svg(W,H,b,alt.join('. ')),tbl(table))
 }
if(kind==='nhanbia'){
  const W=414,H=46+Math.ceil(rows.length/2)*159,tab=[['Kiện','Số lon','Mỗi lon (mL)','ABV (%)']],alt=[];
  let b=text(207,20,'Nhãn mô phỏng • mức ghi tính cho mỗi lon',13,'#29465a');
  rows.forEach(([n,num,vol,abv],i)=>{
   const x=7+i%2*205,y=32+Math.floor(i/2)*159,ink=['#1d6060','#8b4122','#3a518b','#714271'][i%4],paper=['#e7f4ef','#fcebdd','#e7edf9','#f5e8f3'][i%4];
   b+=rect(x,y,194,150,paper,8,'stroke="'+ink+'" stroke-width="1"');
   b+=rect(x+13,y+13,46,28,ink,6)+text(x+36,y+33,n,16,'#fff');
   b+=text(x+36,y+83,'× '+num,20,ink)+text(x+36,y+104,'lon',13,ink);
   b+='<path d="M'+(x+85)+' '+(y+13)+' h81 l-1 6 q7 8 7 14 v85 q0 6 -6 13 l-1 6 h-79 l-1 -6 q-6 -5 -6 -13 v-85 q0 -10 7 -14 Z" fill="#fafdfb" stroke="'+ink+'" stroke-width="1.8"/>';
   b+=rect(x+82,y+9,87,6,'#d4dedb',2,'stroke="'+ink+'" stroke-width="1.2"')+rect(x+84,y+135,83,5,'#d4dedb',2,'stroke="'+ink+'" stroke-width="1.1"');
   b+=rect(x+79,y+39,93,55,ink,1)+text(x+125.5,y+61,'ABV',13,'#fff')+text(x+125.5,y+84,abv+'%',18,'#fff')+text(x+125.5,y+117,vol+' mL',14.5,ink);
   tab.push([n,num,vol,abv]);alt.push(n+' gồm '+num+' lon, mỗi lon '+vol+' mL, ABV '+abv+' phần trăm')
  });
  return figure(svg(W,H,b,alt.join('. ')),tbl(tab))
 }
if(kind==='tiaqua'){
  const W=425,H=54+112*rows.length,tab=[['Mã','Tới','Thẳng','Tán xạ']],alt=[];
  const main='#0a6460',other='#784194',incoming='#905017';
  let b=text(92,20,'Tới',13,incoming)+text(215,20,'Nhánh tán xạ',13,other)+text(354,20,'Thẳng',13,main);
  rows.forEach(([n,t,u,v],i)=>{
   const y=94+i*112;
   b+=rect(6,y-62,W-12,106,i%2?'#faf4ea':'#f1f6f6',9)+text(24,y+5,n,15,col[0]);
   b+=rect(153,y-29,118,58,'#e6f0f2',5,'stroke="#466779" stroke-width="1.7"')+rect(158,y-23,108,47,'#efd893',2);
   b+=rect(47,y-15,20,30,'#d29b5a',3,'stroke="'+incoming+'" stroke-width="1.3"')+rect(65,y-11,7,22,'#955217',2);
   b+=line(73,y,208,y,incoming,3)+'<path d="M202 '+(y-6)+' l10 6 -10 6" fill="'+incoming+'"/>';
   b+=line(215,y,375,y,main,3)+'<path d="M365 '+(y-6)+' l10 6 -10 6" fill="'+main+'"/>'+rect(376,y-15,9,30,main,2)+rect(386,y-10,14,20,'#98c0bc',2);
   b+=dot(212,y,4.4,other)+line(212,y-2,245,y-43,other,2.3)+'<path d="M236 '+(y-42)+' l10 -4 -2 11" fill="'+other+'"/>'+line(235,y-52,257,y-36,other,5);
   b+=text(110,y-11,t,14,incoming)+text(213,y-39,v,14,other)+text(323,y-11,u,14,main);
   tab.push([n,t,u,v]);alt.push(n+' tới '+t+', thẳng '+u+', tán xạ '+v);
  });
  b+=text(W/2,H-10,'Mũi tên tượng trưng cho hướng. Đọc số cạnh mỗi nhánh.',12,'#3d5362');
  return figure(svg(W,H,b,alt.join('. ')),tbl(tab))
 }
 if(kind==='daybot'){
  const W=427,H=73+rows.length*119,tab=[['Mã','Đáy đầu','Đỉnh đầu','Đáy sau','Đỉnh sau']],alt=[];
  const hi='#1b5e71',lo='#994218';
  let b=text(135,18,'Mốc đầu',14,hi)+text(325,18,'Mốc sau',14,hi);
  rows.forEach(([n,...fields],i)=>{
   const y=27+i*119;
   b+=rect(5,y,W-10,113,i%2?'#f8f0e3':'#edf4f7',7)+text(24,y+61,n,15);
   [0,1].forEach(j=>{
    const d=+fields[j*2],h=+fields[j*2+1],x=61+j*193,zero=y+102,top=zero-h*.9,bottom=zero-d*.9;
    b+=rect(x,zero-90,80,90,'#fdfdf8',3)+rect(x+1,bottom,78,zero-bottom,'#e2a44b',1)+rect(x+1,top,78,bottom-top,'#fff9df',1);
    for(let k=0;k<Math.floor((bottom-top)/6);k++)for(let u=0;u<8;u++){
     let r=1.4+((u*2+3*k)%5)*.24;
     b+=dot(x+6+9*u+(k%2)*3,top+3.5+k*6,r,'#fffdf7','stroke="#b89b5d" stroke-width=".65"')
    }
    for(let k=0;k<=(zero-bottom-10)/8;k++)b+=dot(x+10+(k*17)%58,zero-6-k*8,1.8,'#ffdf8c');
    b+='<path d="M'+x+' '+(zero-92)+' v90 q0 4 4 4 h72 q4 0 4 -4 v-90" stroke="#294d5b" stroke-width="1.8" fill="none"/>';
    for(let k=0;k<=100;k+=10)b+=line(x-5,zero-k*.9,x+4,zero-k*.9,'#4f6573',k%50?.8:1.5);
    b+=line(x+1,top,x+87,top,hi,1.7)+line(x+1,bottom,x+87,bottom,lo,1.7);
    b+=text(x+93,top-1,'Đỉnh '+h,12.5,hi,'start')+text(x+93,bottom+11,'Đáy '+d,12.5,lo,'start')+text(x-10,zero+3,0,11,'#375160','end');
   });
   tab.push([n,...fields.map(Number)]);alt.push(n+' đầu từ '+fields[0]+' đến '+fields[1]+', sau từ '+fields[2]+' đến '+fields[3]+' mm');
  });
  b+=text(W/2,H-16,'Số đo theo mm tính từ đáy cốc. Bóng nhỏ chỉ để minh họa.',12,'#375160');
  return figure(svg(W,H,b,alt.join('. ')),tbl(tab))
 }
 if(kind==='gel'){
  const w=76+Math.max(3,rows.length)*81,h=276,span=(w-64)/rows.length;
  const chart=[['Cột','Tọa độ tâm','Mức đậm']];
  let lines='',alt=[],y=v=>36+v*2;
  rows.forEach(([name,points],i)=>{
   const x=52+i*span;
   lines+=rect(x+3,28,span-6,216,i%2?'#edf1ef':'#f1f6f5',6)+text(x+span/2,19,name,14,col[i%col.length]);
   if(!points.length)chart.push([name,'—','—']);
   for(const [cy,v]of points)chart.push([name,cy,v]);
   alt.push(name+' · '+(points.map(([cy,v])=>number(cy)+' (mức '+v+')').join(', ')||'không có dải'))
  });
  for(let k=0;k<=100;k+=10)lines+=text(41,y(k)+4,k,13,'#445767','end',500)+line(48,y(k),w-12,y(k),'#bacbcb',.9,'stroke-dasharray="3 3"');
  rows.forEach(([name,points],i)=>{
   const x=52+i*span+span*.15;
   for(const [cy,v]of points){
    const color=['','#a6b9b7','#669c9b','#266c71','#15333f'][v];
    lines+=rect(x-1,y(cy)-4,span*.70+2,8,color,3,'opacity=".13"')+rect(x,y(cy)-2.3,span*.70,4.6,color,1.9);
   }
  });
  const len=44;
  lines+=text(14,264,'Mức đậm',12,'#334e5b','start');
  for(let k=1;k<=4;k++)lines+=rect(48+len*k,256,18,6,['','#a6b9b7','#669c9b','#266c71','#15333f'][k],2)+text(77+len*k,264,k,12);
  return figure(svg(w,h,lines,alt.join('. ')),tbl(chart))
 }
 if(kind==='net'||kind==='cot'||kind==='nhip'||kind==='netso'||kind==='dao'){
  const [labels,...values]=rows;
  const n=labels.length-1,m=values.length,graph=kind==='net'||kind==='netso'||kind==='dao';
  const step=Math.max(kind==='dao'?140:graph?52:Math.max(58,m*31+7),12+8*Math.max(...labels.slice(1).map(x=>x.length)));
  const keyWidth=35+Math.max(...values.map(r=>String(r[0]).length))*8;
  const withNum=kind==='netso'||kind==='dao',pad=withNum?16:0;
  const w=Math.max(320,n*step+78,keyWidth*Math.min(3,m)+12),keyRows=Math.ceil(m/3),top=(withNum?30:22)+keyRows*21,bot=top+(kind==='netso'&&m>=2?210:withNum?158:142),h=bot+35+pad;
  const a=values.flatMap(r=>r.slice(1)).filter(t=>t!=null),low=Math.min(0,...a),high=Math.max(0,...a);
  const target=(high-low||1)/4,base=10**Math.floor(Math.log10(target));
  let tick=base*([1,1.25,1.5,2,2.5,3,4,5,6,7.5,8,10].find(n=>n*base>=target-1e-12)||10);
  if(!graph&&a.every(Number.isInteger)&&high-low<=8&&high>low)tick=1;
  if(kind==='dao'&&a.every(Number.isInteger)){
   const gcd=(x,y)=>y===0?Math.abs(x):gcd(y,x%y),g=a.reduce(gcd,0);
   if(g>0&&(high-low)/g<=7)tick=g
  }
  const lo=Math.floor(low/tick+1e-9)*tick,hi=Math.ceil(high/tick-1e-9)*tick,delta=hi-lo||tick*4;
  const ig=Math.round(delta/tick);
  const dx=(w-70)/n,dy=(bot-top)/delta;
  const X=i=>57+dx*(i+.5),Y=v=>bot-(v-lo)*dy;
  let el='';
  for(let j=0;j<=ig;j++){
   const v=lo+j*tick,y=Y(v);
   el+=line(54,y,w-12,y,'#c6d3d2',1,'stroke-dasharray="3 3"')+text(48,y+4,+v.toFixed(6),12,'#405967','end',400)
  }
  el+=line(54,Y(0),w-12,Y(0),'#455b60',1.2);
  for(let i=0;i<n;i++)el+=text(X(i),bot+21+pad,labels[i+1],13);
  for(let k=0;k<m;k++){
   const [name,...pts]=values[k],c=col[k%col.length],lc=10+(k%3)*(w-12)/Math.min(3,m),ly=16+21*Math.floor(k/3);
   const dash=['','6 4','2 3','9 2 2 2'][k%4],fmt='stroke-dasharray="'+dash+'"';
   function block(x,y,b,h){
    let a=rect(x,y,b,h,c,2);
    if(h>7&&b>5){
     if(k%3===1)for(let v=y+4.5;v<y+h-2;v+=6)a+=line(x+2,v,x+b-2,v,'#fffbf3',1.25,'opacity=".74"');
     if(k%3===2)for(let u=x+4.5;u<x+b-2;u+=6)a+=line(u,y+2,u,y+h-2,'#fffbf3',1.25,'opacity=".74"');
    }
    return a;
   }
   el+=(graph?line(lc,ly-4,lc+18,ly-4,c,3,fmt):block(lc,ly-12,18,14))+text(lc+24,ly,name,13,c,'start');
   if(graph)el+=k%2?rect(lc+5,ly-8,8,8,c,.8):dot(lc+9,ly-4,4.5,c);
   pts.forEach((v,i)=>{
    const x=X(i),y=Y(v??0);
    if(graph){
     if(v==null){el+=text(x,y-8,'?',15,c);return}
     if(i>0&&pts[i-1]!=null){
      if(kind==='dao'){
       const x0=X(i-1),y0=Y(pts[i-1]),xm=(x0+x)/2;
       el+='<path d="M'+x0+' '+y0+' C '+xm+' '+y0+' '+xm+' '+y+' '+x+' '+y+'" fill="none" stroke="'+c+'" stroke-width="2.3" '+fmt+'/>';
      }else el+=line(X(i-1),Y(pts[i-1]),x,y,c,2.3,fmt);
     }
     el+=k%2?rect(x-4,y-4,8,8,c,1):dot(x,y,4.5,c,'stroke="#fffefa" stroke-width="1.1"');
    }else{
     const bw=Math.min(43,(dx-14)/m),x0=x-(bw*m)/2+bw*k;
     if(v!=null)el+=block(x0+1,Math.min(y,Y(0)),bw-2,Math.abs(y-Y(0)));
     el+=text(x0+bw/2,y+(v<0?14:-4),v,12,c)
    }
   })
  }
  if(graph&&values.length>1){
   for(let i=0;i<n;i++){
    const grouped=new Map();
    values.forEach((r,k)=>{
     const v=r[i+1];if(v==null)return;
     if(!grouped.has(v))grouped.set(v,[]);
     grouped.get(v).push(k);
    });
    for(const [val,list] of grouped){
     if(list.length<2)continue;
     list.forEach((k,j)=>{
      const rad=3+3*(list.length-j-1),x=X(i),y=Y(val);
      const c=col[k%col.length],outline='stroke="#fff" stroke-width=".95"';
      el+=k%2?rect(x-rad,y-rad,rad*2,rad*2,c,.9,outline):dot(x,y,rad+.5,c,outline);
     })
    }
   }
  }
  if(kind==='dao'||kind==='netso'){
    for(let i=0;i<n;i++){
      let samples=[...new Set(values.map(row=>row[i+1]))].filter(v=>v!=null);
      samples.sort((a,b)=>b-a);
      samples.forEach((v,j)=>{
        const y=Y(v),hasClose=j>0&&(y-Y(samples[j-1])<34||(kind==='netso'&&samples.length===2&&bot-y>=24));
        const canLower=j===samples.length-1||Y(samples[j+1])-y>34;
        const xoff=hasClose&&(!canLower||(bot-y<26&&i===0&&String(v).length<3))?(i===0?-10:dx/2-4):0,sz=kind==='netso'?12:14;
        let position=xoff?y+sz*.33:hasClose?y+sz+7:y-11;
        let clr=values.filter(r=>r[i+1]===v).length===1?col[values.findIndex(r=>r[i+1]===v)%col.length]:'#132d45';
        if(!xoff&&hasClose&&position>bot-5&&position<bot+sz+3){
           position=bot+sz+3;
           if(bot-y>7)el+=line(X(i),y+6,X(i),bot+2,clr,.85,'stroke-dasharray="2 2"')
         }
         el+=text(X(i)+xoff,position,v,sz,clr,xoff?'end':'middle').replace('<text ','<text paint-order="stroke" stroke="#fffefa" stroke-width="3" ');
      });
    }
  }
  return figure(svg(w,h,el,rows.map(r=>r.map(number).join(', ')).join('. ')),tbl(rows))
 }
 if(kind==='cuc'){
  const sw=rows.length>2?184:224,sh=33,w=sw*rows.length+8;
  const trees=rows.map(([name,tr])=>{
   let tags=tr.match(/[A-Za-z0-9]+|[(),]/g)||[],cnt=0;
   function parse(depth){
    const t=tags.shift();
    if(t!=='(')return {label:t,dp:depth,y:52+sh*cnt++,h:depth};
    const a=parse(depth+1);tags.shift();
    const b=parse(depth+1);tags.shift();
    return {dp:depth,a,b,y:(a.y+b.y)/2,h:Math.max(a.h,b.h)};
   }
   const rt=parse(0);return {name,rt,cnt};
  });
  const h=47+sh*Math.max(...trees.map(t=>t.cnt));
  let body='';
  trees.forEach(({name,rt},i)=>{
   const x0=i*sw+4,c=col[i],x1=x0+30,x2=x0+sw-46;
   body+=text(x0+sw/2,21,name,14,c)+line(x0+7,29,x0+sw-7,29,'#d3dfdc');
   if(i>0)body+=line(x0,34,x0,h-8,'#baced1',1.25,'stroke-dasharray="2 3"');
   function emit(node,prev){
    let x=node.label?x2:x1+(x2-x1)*node.dp/rt.h;
    body+=line(prev,node.y,x,node.y,c,2);
    if(node.label){
     body+=rect(x,node.y-12,38,24,'#ecf1f2',5)+text(x+19,node.y+5,node.label,14,c);
    }else{
     body+=line(x,node.a.y,x,node.b.y,c,2);
     emit(node.a,x);emit(node.b,x);
     body+=dot(x,node.y,3.2,c,'stroke="white" stroke-width=".8"');
    }
   }
   emit(rt,x0+10);
  });
  return figure(svg(w,h,body,rows.map(r=>r.join(' ')).join('. ')),tbl([['Cây','Nhóm trong ngoặc'],...rows]))
 }
 if(kind==='phu'){
  const [head,...data]=rows,sw=38,sh=27,left=Math.max(...rows.map(r=>r[0].length))*9+17;
  const w=left+(head.length-1)*sw+10,h=48+sh*data.length+83;
  const counts=head.slice(1).map((p,i)=>data.reduce((n,r)=>n+Number(r[i+1]),0));
  let body='';
  body+=text(left-10,17,'Độ sâu',12,col[0],'end');
  const max=Math.max(...counts,1);
  head.slice(1).forEach((p,k)=>{
   const x=left+sw*(k+.5),t=counts[k],height=t*56/max;
   body+=rect(x-sw/2+1,91,sw-2,h-102,k%2?'#f7f4ef':'#edf1f0',4);
   if(t)body+=rect(x-sw/2+5,82-height,sw-10,height,'#2f6873',3);
   body+=text(x,75-height,t,13,!t?'#9e3520':col[0])+text(x,106,p,13);
  });
  body+=line(left,83,w-11,83,'#6e8484')+text(left-10,106,head[0],12,'#203844','end');
  let alt=[head];
  data.forEach(([label,...r],j)=>{
   const y=127+sh*j,c=col[j%col.length];
   body+=text(left-10,y+4,label,13,c,'end');
   r.forEach((v,i)=>{
    const x=left+sw*(i+.5);
    if(v==='1')body+=rect(x-sw/2+(r[i-1]==='1'?0:2),y-7,sw-(r[i-1]==='1'?0:2)-(r[i+1]==='1'?0:2),14,c,2)+line(x,y-4,x,y+4,'#fff',1.45);
   });
   alt.push([label,...r]);
  });
  alt.splice(1,0,['Độ sâu',...counts]);
  return figure(svg(w,h,body,alt.map(r=>r.join(', ')).join('. ')),tbl(alt))
 }
 if(kind==='vet'){
  const sw=52,h=274,w=58+sw*rows.length;
  const ix=['A','C','G','T'],c=['#006452','#234fb5','#64422b','#a11e52'],ds=['','6 2','2 2','7 2 2 2'];
  const start=42,top=102,bottom=242,step=(bottom-top)/100;
  let body='';
  for(let k=0;k<4;k++){
   let x=10+k*(w-10)/4;
   body+=line(x,15,x+30,15,c[k],2.6,'stroke-dasharray="'+ds[k]+'"')+text(x+38,20,ix[k],15,c[k],'start');
  }
  body+=text(37,46,'Vị trí',12,'#314754','end')+text(37,72,'Gọi',12,'#314754','end');
  for(let t=0;t<=100;t+=25){
   const y=bottom-step*t;
   body+=line(start,y,w-16,y,'#becfce',1,'stroke-dasharray="3 3"')+text(36,y+4,t,12,'#32465c','end',500);
  }
  let dots='';
  rows.forEach(([p,...r],i)=>{
   const x=start+sw*(i+.5),base=r[4],k=ix.indexOf(base);
   body+=text(x,46,p,13)+rect(x-18,53,36,26,k<0?'#e3e5e7':['#d8eee4','#e0e9fa','#f8e7cd','#fbe1ec'][k],5)+text(x,72,base,16,k<0?'#253e50':c[k]);
   body+=line(x,83,x,bottom+3,'#c8d5d1',.8,'stroke-dasharray="2 4"')+text(x,262,p,12,'#395462');
   for(let k=0;k<4;k++)if(+r[k]>=25)dots+=dot(x+(k-1.5)*2,bottom-step*Number(r[k]),2.3,c[k],'stroke="white" stroke-width=".8"');
  });
  for(let k=0;k<4;k++){
   let d='';
   for(let i=0;i<=rows.length*sw;i+=1){
    let amp=0;
    for(let j=0;j<rows.length;j++)amp+=+rows[j][k+1]*Math.exp(-.5*((i-sw*(j+.5)-(k-1.5)*2)/(sw*.138))**2);
    d+=(i===0?'M':'L')+(start+i)+' '+(bottom-step*amp).toFixed(2);
   }
   body+='<path d="'+d+'" stroke="'+c[k]+'" fill="none" stroke-width="2.25" stroke-linejoin="round" stroke-dasharray="'+ds[k]+'"/>';
  }
  body+=dots;
  const data=[['Vị trí','A','C','G','T','Gọi'],...rows];
  return figure(svg(w,h,body,data.map(r=>r.join(' ')).join('. ')),tbl(data))
 }
 if(kind==='so'){
  const [head,...data]=rows,sw=Math.max(...rows.map(r=>Math.max(...r.slice(1).map(p=>p.length))*9+17),47),sh=37,left=Math.max(...rows.map(r=>r[0].length))*9+17;
  const w=left+(head.length-1)*sw+10,h=34+sh*data.length;
  let body='';
  const toNum=x=>+x.replace(',','.');
  const vals=data.flatMap(r=>r.slice(1)).filter(x=>x!=='?').map(toNum);
  const lo=Math.min(...vals,0),hi=Math.max(...vals,0)||1;
  body+=text(left-10,20,head[0],12,col[0],'end');
  head.slice(1).forEach((p,k)=>body+=text(left+sw*(k+.5),20,p,13));
  data.forEach(([label,...r],j)=>{
   const y=29+sh*(j+.5);
   body+=text(left-10,y+4,label,13,'#183448','end');
   r.forEach((v,i)=>{
    const x=left+sw*(i+.5),f=toNum(v),m=v==='?'?-1:Math.ceil(f/(f<0?lo:hi)*6);
    let c=m<0?'#ffffff':(f<0?['#f0f4f3','#ffe3cf','#ffc7a3','#efa67c','#a34c22','#782d10','#531902']:['#f0f4f3','#d9f0ee','#acd6d0','#7fc4bb','#29746d','#145257','#073637'])[m];
    body+=rect(x-sw/2+1,y-sh/2+1,sw-2,sh-2,c,4,m<0?'stroke="#657776" stroke-dasharray="3 2"':'')+text(x,y+5,v,15,m>3?'#ffffff':'#142c38');
   })
  });
  return figure(svg(w,h,body,rows.map(r=>r.join(', ')).join('. ')),tbl(rows))
 }
 if(kind==='mop'||kind==='cham'){
  const [head,...data]=rows,sw=60,sh=58,left=Math.max(...rows.map(r=>r[0].length))*9+17;
  const split=data.map(([name],j)=>j&&name.includes(' · ')&&data[j-1][0].split(' · ')[0]!==name.split(' · ')[0]?15:0);
  const w=left+(head.length-1)*sw+10,h=36+sh*data.length+split.reduce((a,b)=>a+b,0);
  let body='';
  const offsets=[[-12,-11],[13,12],[-15,7],[10,-13],[0,16],[17,-1],[-1,-17],[-16,-2]];
  body+=text(left-10,20,head[0],12,col[0],'end');
  head.slice(1).forEach((p,k)=>body+=text(left+sw*(k+.5),20,p,13));
  data.forEach(([label,...r],j)=>{
   const y=29+sh*(j+.5)+split.slice(0,j+1).reduce((a,b)=>a+b,0);
   if(split[j])body+=line(6,y-sh/2-8,w-7,y-sh/2-8,'#65818e',1.3,'stroke-dasharray="6 4"');
   const q=label.includes(' · ')?data.findIndex(r=>r[0].split(' · ')[1]===label.split(' · ')[1]):j;
   const tones=['#e4f0e7','#e1ecf6','#f9eee1'];
   body+=text(left-10,y+4,label,13,'#183448','end');
   r.forEach((v,i)=>{
    const x=left+sw*(i+.5),c=tones[q%3],dy=Math.sin(i+j*3)*2;
    if(kind==='cham'){
     body+=rect(x-28,y-26,56,52,c,7,'stroke="#91a4a1" stroke-width="1"');
     if(v==='?')body+=text(x,y+8,'?',21);
     else for(let k=0;k<Number(v);k++){
      const count=Math.min(3,Number(v)-3*Math.floor(k/3));
      body+=dot(x+(k%3-(count-1)/2)*14,y+(Math.floor(k/3)-(Math.ceil(Number(v)/3)-1)/2)*14,5.3,'#943619','stroke="#fff" stroke-width="1"');
     }
     return;
    }
    body+='<path d="M '+(x-29)+' '+(y-8)+' q 1 -20 13 -20 l 28 1 q 16 1 16 18 l -1 25 q -1 11 -14 11 l -27 0 q -15 -4 -15 -19Z" stroke="#7f9899" stroke-width="1.45" fill="'+c+'"/>';
    if(v==='?'){body+=text(x,y+8,'?',21);return}
    body+='<ellipse cx="'+(x+dy)+'" cy="'+(y+dy)+'" rx="7" ry="8.4" fill="#9bafbc" stroke="#617a8d" stroke-width="1"/>';
    for(let k=0;k<Number(v);k++)body+=dot(x+offsets[k][0],y+offsets[k][1],4.05,'#983011','stroke="#fff" stroke-width="1"');
   })
  });
  return figure(svg(w,h,body,rows.map(r=>r.join(', ')).join('. ')),tbl(rows))
 }
 if(kind==='mat'){
  const w=498,h=28+rows.reduce((a,r)=>a+(r[1]==='gấp'?173:98),0);
  let body='',y=0;
  for(const [key,state,hot] of rows){
   const fold=state==='gấp',color='#135364',active='#9d3a17';
   const xy=fold?[[25,99],[32,48],[74,48],[80,94],[48,145],[103,147],[137,103],[120,48],[168,48],[185,95],[162,145],[222,145]].map(([a,b])=>[125+a,y+b]):Array.from({length:12},(_,i)=>[40+i*38,y+61]);
   const red=hot.split(',').map(Number);
   body+=text(10,y+19,key+' · '+state,14,color,'start')+line(10,y+25,w-12,y+25,'#dce3e3');
   if(fold)body+='<path d="M146 '+(y+77)+' Q148 '+(y+31)+' 178 '+(y+31)+' H298 Q340 '+(y+31)+' 335 '+(y+89)+' L370 '+(y+132)+' Q390 '+(y+168)+' 335 '+(y+162)+' L169 '+(y+161)+' Q118 '+(y+154)+' 146 '+(y+77)+'" fill="#e5f1ee"/>';
   for(let i=1;i<xy.length;i++)body+=line(...xy[i-1],...xy[i],color,4);
   xy.forEach(([x,k],j)=>{
    let c=red.includes(j+1)?active:color;
    body+=(red.includes(j+1)?rect(x-16,k-16,32,32,c,6):dot(x,k,14.7,c))+text(x,k+5,j+1,14,'#fff');
   });
   y+=fold?173:98
  }
  body+=rect(14,h-22,15,15,'#9d3a17',3)+text(39,h-10,'Vị trí đang xét',13,'#84371c','start')+dot(235,h-15,7,'#135364')+text(250,h-10,'Vị trí khác trên chuỗi',13,'#135364','start');
  let attrs=rows.map(r=>[...r,r[1]==='gấp'?'2, 3, 8, 9 ở mép trên. Chuỗi vẫn nối theo thứ tự từ 1 đến 12.':'12 vị trí theo hàng, từ 1 đến 12.']);
  return figure(svg(w,h,body,attrs.map(r=>r[0]+' '+r[1]+', đánh dấu vị trí '+r[2]+'. '+r[3]).join(' ')),tbl([['Hình','Trạng thái','Vị trí đánh dấu','Sắp xếp'],...attrs]))
 }
 if(kind==='exon'){
  const [head,...data]=rows,n=head.length-1,step=78,left=Math.max(64,Math.max(...rows.map(r=>r[0].length))*9+10),w=left+step*n+12,h=40+data.length*43;
  let color=i=>['#1c546d','#59558d','#854220','#076a5e','#903561','#496327','#45305c'][(i-1)%7];
  let body=text(left-8,20,head[0],12,'#39515a','end');
  head.slice(1).forEach((v,i)=>body+=text(left+step*(i+.5),20,v,13,color(i+1)));
  data.forEach(([label,...row],j)=>{
   const y=50+j*43;
   body+=text(left-8,y+4,label,13,'#183448','end');
   let last=-1;
   for(let i=0;i<n;i++){
    const x=left+i*step,c=color(i+1);
    if(['-','–','—','·'].includes(row[i])){body+=text(x+step/2,y+(row.includes('Dừng')?4:18),'—',12,'#718083');continue}
    if(row[i]==='Dừng'){
     body+=rect(x+8,y-14,step-16,28,'#fee9df',4,'stroke="#953418" stroke-dasharray="4 2" stroke-width="1.1"')+text(x+step/2,y+5,'Dừng',13,'#812a1a');
     last=-1;continue;
    }
    if(last>=0)body+=line(left+(last+1)*step-5,y,x+5,y,'#43575e',2.25,last!==i-1?'stroke-dasharray="6 4"':'');
    body+=rect(x+4,y-14,step-8,28,c,5)+text(x+step/2,y+5,row[i],14,'#ffffff');
    last=i;
   }
  });
  return figure(svg(w,h,body,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
 }
 if(kind==='truc'){
  const [head,...data]=rows,hi=Math.max(...data.map(r=>+r[2])),lo=Math.min(1,...data.map(r=>+r[1]));
  const w=491,h=34+data.length*48,delta=420/(hi-lo+1);
  let body='';
  if(delta>=19){
   for(let u=lo;u<=hi;u++){
    const x=54+(u-lo)*delta;
    body+=rect(x,5,delta,h-30,(u-lo)%2?'#fffefa':'#f1f4f1')+text(x+delta/2,h-7,u,12);
    body+=line(x,h-29,x,h-21,'#647983',.75);
   }
   body+=line(54,h-25,474,h-25,'#38515e',1.3)+line(474,h-29,474,h-21,'#647983',.75);
   data.forEach(([name,left,right],i)=>{
    const y=32+i*48,c=col[i%col.length];
    body+=text(45,y+5,name,13,c,'end');
    for(let u=lo;u<=hi;u++){
     const x=54+(u-lo)*delta;
     body+=rect(x+1,y-9,delta-2,18,u>=+left&&u<=+right?c:'#dfe6e3',3);
    }
    const ax=54+(+left-lo+.5)*delta,bx=54+(+right-lo+.5)*delta;
    body+=text(ax,y-13,+left,12,c);
    if(+right!==+left)body+=text(bx,y-13,+right,12,c);
   });
   return figure(svg(w,h,body,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
  }
  data.forEach(([name,left,right],i)=>{
   const a=+left,b=+right,y=32+i*48,x=54+(a-lo)*delta,length=(b-a+1)*delta,c=col[i%col.length];
   body+=text(45,y+5,name,13,c,'end')+line(54,y,474,y,'#c7d4d3',2);
   body+=rect(x,y-8,length,16,c,3);
   body+=line(x,y-9,x,y+13,c,1.4)+line(x+length,y-9,x+length,y+13,c,1.4);
   if(length>47)body+=text(x+5,y-12,a,12,c,'middle')+text(x+length-5,y-12,b,12,c,'middle');
   else body+=text(Math.max(64,Math.min(459,x+length/2)),y-12,a===b?a:(a+'–'+b),12,c);
  });
  body+=line(54,h-25,474,h-25,'#38515e',1.5);
  const jump=[1,2,5,10,20,25,50,100,200,500,1000,2000,5000,10000,100000].find(v=>v>=(hi-lo)/9)||hi;
  const nums=Array.from({length:Math.ceil((hi-lo+1)/jump)},(_,i)=>Math.ceil(lo/jump)*jump+i*jump).filter(u=>u>lo&&u<hi&&(u-lo)*delta>32&&(hi-u)*delta>32);
  for(let u of [lo,...nums,hi]){
   const x=54+(u-lo+0.5)*delta;
   body+=line(x,h-29,x,h-20,'#38515e')+text(x,h-7,u,12);
  }
  return figure(svg(w,h,body,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
 }
 if(kind==='cay'||kind==='nhanh'){
  const heading=kind==='nhanh'?rows[0]:rows[0].map((_,i)=>i===0?'Gốc':i===rows[0].length-1?'Đầu nhánh':'Mốc '+i);
  if(kind==='nhanh')rows=rows.slice(1);
  const n=rows[0].length,margin=55,dx=n===2?186:n===3?128:115,w=margin*2+dx*(n-1),h=32+rows.length*43;
  const layers=Array.from({length:n},(_,i)=>{
   const m=new Map();
   for(const [j,r] of rows.entries()){
    const d=r[i];if(!m.has(d))m.set(d,{d,first:j,from:r[i-1]});
    m.get(d).last=j;
   }
   for(const z of m.values()){z.x=margin+i*dx;z.y=32+43*((z.first+z.last+1)/2)}
   return m
  });
  let edges='',nodes='';
  layers.forEach((m,i)=>{
   nodes+=text(margin+dx*i,18,heading[i],13,'#435966');
   for(const {d,x,y,from}of m.values()){
    if(i){
     const p=layers[i-1].get(from),xm=x-dx/2;
     edges+='<path d="M '+p.x+' '+p.y+' H '+xm+' V '+y+' H '+x+'" stroke="#667987" fill="none" stroke-width="1.8"/>';
    }
    const color=i===0?'#145456':i===n-1?'#933d2b':'#214e75';
    nodes+=rect(x-39,y-14,78,28,i===0?'#e2f0e9':i===n-1?'#fbebe6':'#e9f1f9',i===0?14:6,'stroke="'+color+'" stroke-width="1.35"')+text(x,y+5,d,14,color);
   }
  });
  return figure(svg(w,h,edges+nodes,rows.map(r=>r.join(' đến ')).join('. ')),tbl([heading,...rows]))
 }
 if(kind==='chu'){
  const [head,...data]=rows;
  const parts=data.flatMap(r=>r.slice(1));
  const cell=Math.max(23,10+11*Math.max(...parts.map(p=>p.length),...head.slice(1).map(p=>p.length)));
  const nameWidth=Math.max(...rows.map(r=>r[0].length))*9+18;
  const ref=rows.length>2&&['Mốc','Ref','Chuẩn'].includes(data[0][0]);
  const w=16+nameWidth+(head.length-1)*cell;
  let body=ref?line(8,69,w-12,69,'#708883',1.4,'stroke-dasharray="4 3"'):'';
  rows.forEach((r,i)=>{
   const y=26+i*30+(i>1&&ref?10:0);
   body+=text(nameWidth-8,y,r[0],13,'#24424a','end');
   for(let k=1;k<r.length;k++){
    const x=nameWidth+(k-1)*cell;
    const a=r[k],ix=i?'ACGTU'.indexOf(a):-1;
    if(i)body+=rect(x,y-19,cell-2,26,['–','-','—'].includes(a)?'#fffefa':ix<0?'#e8edef':['#dbede3','#dbeafa','#f9e7cd','#f8d5d1','#eedcef'][ix],4);
    body+=text(x+cell/2-1,y,a,i?16:12,ix<0?'#253e50':['#115634','#24418a','#723c09','#8b1e31','#702477'][ix]);
   }
  });
  return figure(svg(w,rows.length*30+12+(ref?10:0),body,rows.map(r=>r.join(' ')).join('. ')),tbl(rows))
 }
 return figure(tbl(rows),'',true)
}

const NH_SELF_ASSET={"CH2111-1.6-13":["netve","Ba cột dùng ba đại lượng khác nhau. Đơn vị ở mỗi cột giúp kiểm tra phép quy đổi.",[446,165,[["Đối tượng","Dữ kiện"],["Dung dịch","10,0 mL và 0,900 g/mL"],["Phần A","80,0% khối lượng"],["Chất A","M = 60,0 g/mol"]],[["r",9.5,15.5,139,75,"#e5edfc",8,"stroke=\"#225499\" stroke-width=\"1.25\""],["t",79,39,"Dung dịch",13,"#225499","middle",600],["t",79,60,"10,0 mL",17,"#183448","middle",600],["t",79,79,"ρ = 0,900 g/mL",13,"#225499","middle",500],["r",171.0,15.5,114,75,"#d9efea",8,"stroke=\"#006760\" stroke-width=\"1.25\""],["t",228,39,"Khối lượng",13,"#006760","middle",600],["t",228,60,"80,0% A",17,"#183448","middle",600],["t",228,79,"trong mẫu",13,"#006760","middle",500],["r",316.0,15.5,118,75,"#f0e5f7",8,"stroke=\"#65447e\" stroke-width=\"1.25\""],["t",375,39,"Chất A",13,"#65447e","middle",600],["t",375,60,"60,0 g/mol",17,"#183448","middle",600],["t",375,79,"M",13,"#65447e","middle",500],["l",152,53,164.85,53.0,"#183448",2,""],["p","M168 53 L161.0 49.43 L161.0 56.57 Z","#183448","#183448",1,""],["l",290,53,308.85,53.0,"#183448",2,""],["p","M312 53 L305.0 49.43 L305.0 56.57 Z","#183448","#183448",1,""],["l",79,93,79,110,"#4b6572",1.5,"stroke-dasharray=\"4 2\""],["t",79,133,"m dung dịch = ?",14,"#183448","middle",600],["l",228,93,228,110,"#4b6572",1.5,"stroke-dasharray=\"4 2\""],["t",228,133,"m của A = ?",14,"#183448","middle",600],["l",375,93,375,110,"#4b6572",1.5,"stroke-dasharray=\"4 2\""],["t",375,133,"n của A = ?",14,"#183448","middle",600]]]],"CH2111-4.5-13":["netve","Giữ nguyên thứ tự liên kết và xét từng nối đôi ngoài vòng. Kiểm tra lại khi đổi chiều đọc toàn phân tử.",[480,194,[["Mốc","Khung"],["Từ trái tới phải","Ph–CH=CH–C(=O)–CH=CH–Ph"],["Cánh trái","Chưa gán E hoặc Z"],["Cánh phải","Chưa gán E hoặc Z"]],[["t",71.75,110.78,"Ph",17,"#225499","start",600],["l",96.75,105.0,120.75,105.0,"#183448",2,""],["t",123.75,110.78,"CH",17,"#183448","start",600],["l",151.75,102.75,175.75,102.75,"#183448",2,""],["l",151.75,107.25,175.75,107.25,"#183448",2,""],["t",178.75,110.78,"CH",17,"#183448","start",600],["l",206.75,105.0,230.75,105.0,"#183448",2,""],["t",233.75,110.78,"C",17,"#006760","start",600],["l",249.25,105.0,273.25,105.0,"#183448",2,""],["t",276.25,110.78,"CH",17,"#183448","start",600],["l",304.25,102.75,328.25,102.75,"#183448",2,""],["l",304.25,107.25,328.25,107.25,"#183448",2,""],["t",331.25,110.78,"CH",17,"#183448","start",600],["l",359.25,105.0,383.25,105.0,"#183448",2,""],["t",386.25,110.78,"Ph",17,"#225499","start",600],["l",237.75,94.0,237.75,76.0,"#006760",2,""],["l",242.25,94.0,242.25,76.0,"#006760",2,""],["t",240.0,70.78,"O",17,"#006760","middle",600],["p","M118.25 78 L118.25 72 L209.25 72 L209.25 78","none","#006760",1.4,""],["t",163.75,56,"Cánh trái",14,"#006760","middle",600],["r",114.25,132.0,99,26,"#f0e5f7",6,"stroke=\"#65447e\" stroke-width=\"1.15\""],["t",163.75,149.62,"E hay Z?",14,"#65447e","middle",600],["p","M270.75 78 L270.75 72 L361.75 72 L361.75 78","none","#006760",1.4,""],["t",316.25,56,"Cánh phải",14,"#006760","middle",600],["r",266.75,132.0,99,26,"#f0e5f7",6,"stroke=\"#65447e\" stroke-width=\"1.15\""],["t",316.25,149.62,"E hay Z?",14,"#65447e","middle",600],["l",240,14,240,48,"#4b6572",1,"stroke-dasharray=\"4 4\""],["l",240,123,240,160,"#4b6572",1,"stroke-dasharray=\"4 4\""],["t",240.0,184,"Hai đầu đều mang Ph. Sơ đồ chưa gán cấu hình.",14,"#183448","middle",500]]]],"CH2111-5.5-13":["netve","Cùng một mẫu lỏng được mô tả bằng thể tích và bằng khối lượng. So sánh khối lượng ester thực với mức lý thuyết.",[464,191,[["Dữ kiện","Giá trị"],["Thể tích mẫu","8,0 mL"],["Khối lượng riêng","0,90 g/mL"],["Ester trong mẫu","88% khối lượng"],["Trần ester","8,80 g"]],[["r",13.0,40.0,142,56,"#e5edfc",8,"stroke=\"#225499\" stroke-width=\"1.25\""],["t",84,62,"Mẫu lỏng",13,"#225499","middle",600],["t",84,84,"8,0 mL",17,"#183448","middle",600],["r",320.5,40.0,131,56,"#d9efea",8,"stroke=\"#006760\" stroke-width=\"1.25\""],["t",386,62,"Khối lượng mẫu",13,"#006760","middle",600],["t",386,84,"? g",17,"#183448","middle",600],["l",159,68,310.85,68.0,"#4b6572",2,""],["p","M314 68 L307.0 64.43 L307.0 71.57 Z","#4b6572","#4b6572",1,""],["t",236,54,"0,90 g/mL",16,"#183448","middle",600],["l",386,99,386.0,122.85,"#006760",2,""],["p","M386 126 L389.57 119.0 L382.43 119.0 Z","#006760","#006760",1,""],["r",321.0,129.5,130,29,"#d9efea",6,"stroke=\"#006760\" stroke-width=\"1.15\""],["t",386,148.62,"88% ester",14,"#006760","middle",600],["r",17.0,129.5,184,29,"#f0e5f7",6,"stroke=\"#65447e\" stroke-width=\"1.15\""],["t",109,148.62,"Trần ester 8,80 g",14,"#65447e","middle",600],["l",208,144,310,144,"#4b6572",1.4,"stroke-dasharray=\"4 4\""]]]],"CH2111-6.4-13":["netve","Hai pic tam giác được vẽ với diện tích theo tỷ lệ đề cho. Con số cạnh đỉnh ghi diện tích đã trừ nền.",[453,225,[["Chất","Diện tích A","k (diện tích/mg)"],["1","80","2"],["2","20","1"]],[["l",36,152,419.85,152.0,"#183448",1.6,""],["p","M423 152 L416.0 148.43 L416.0 155.57 Z","#183448","#183448",1,""],["l",36,152,36.0,23.15,"#183448",1.6,""],["p","M36 20 L32.43 27.0 L39.57 27.0 Z","#183448","#183448",1,""],["t",50,21,"Tín hiệu",14,"#183448","start",600],["p","M115.0 152 L154 52 L193.0 152 Z","#d9efea","#006760",1.8,""],["t",154,41,"A = 80",14,"#006760","middle",600],["t",154,174,"k = 2",14,"#006760","middle",600],["t",154,196,"Chất 1",13,"#183448","middle",600],["p","M288.0 152 L318 119.5 L348.0 152 Z","#e5edfc","#225499",1.8,""],["t",318,108.5,"A = 20",14,"#225499","middle",600],["t",318,174,"k = 1",14,"#225499","middle",600],["t",318,196,"Chất 2",13,"#183448","middle",600],["t",391,174,"Thời gian",12,"#4b6572","middle",600],["t",226.5,216,"A là diện tích đã trừ nền. Đơn vị k là diện tích/mg.",14,"#183448","middle",500]]]],"CH3359-2.1-13":["netve","Chiều ngang là thời gian. Mũi tên chỉ lúc có dòng qua biên, đường xanh lam chỉ biến được theo dõi.",[421,178,[["Dữ kiện","Trong khoảng"],["Dòng vào","Liên tục"],["Dòng ra","Liên tục"],["Bên trong","Thay đổi"]],[["t",9,43,"Dòng vào",14,"#006760","start",600],["l",107,50,382,50,"#afc4c4",1.5,""],["l",114,38,372.85,38.0,"#006760",3,""],["p","M376 38 L369.0 34.43 L369.0 41.57 Z","#006760","#006760",1,""],["t",9,87,"Dòng ra",14,"#a13918","start",600],["l",107,94,382,94,"#afc4c4",1.5,""],["l",114,82,372.85,82.0,"#a13918",3,""],["p","M376 82 L369.0 78.43 L369.0 85.57 Z","#a13918","#a13918",1,""],["t",9,131,"Bên trong",14,"#225499","start",600],["l",107,138,382,138,"#afc4c4",1.5,""],["p","M115 136 L240 120 L375 108","none","#225499",2.6,""],["l",110,16,110,146,"#183448",1.2,"stroke-dasharray=\"4 3\""],["t",110,166,"Đầu",13,"#183448","middle",600],["l",381,16,381,146,"#183448",1.2,"stroke-dasharray=\"4 3\""],["t",381,166,"Cuối",13,"#183448","middle",600]]]],"CH3359-2.2-13":["netve","Đoạn thẳng ở thang log. Các mốc trên trục ngang cách đều.",[401,218,[["Mốc","log (số lượng)"],["1","a"],["2","a + d"],["3","a + 2d"],["4","a + 3d, với d dương"]],[["t",17,20,"log (số lượng)",14,"#225499","start",600],["l",55,33,55,171,"#183448",1.5,""],["l",55,171,377,171,"#183448",1.5,""],["l",82,145,82,171,"#006760",1,"stroke-dasharray=\"3 4\""],["d",82,145,5,"#006760","stroke=\"none\" stroke-width=\"1\""],["t",82,191,"1",13,"#183448","middle",600],["l",171,110,171,171,"#006760",1,"stroke-dasharray=\"3 4\""],["d",171,110,5,"#006760","stroke=\"none\" stroke-width=\"1\""],["t",171,191,"2",13,"#183448","middle",600],["l",260,75,260,171,"#006760",1,"stroke-dasharray=\"3 4\""],["d",260,75,5,"#006760","stroke=\"none\" stroke-width=\"1\""],["t",260,191,"3",13,"#183448","middle",600],["l",349,40,349,171,"#006760",1,"stroke-dasharray=\"3 4\""],["d",349,40,5,"#006760","stroke=\"none\" stroke-width=\"1\""],["t",349,191,"4",13,"#183448","middle",600],["l",82,145,349,40,"#006760",2.5,""],["t",324,208,"Thời gian",13,"#183448","middle",600]]]],"CH3359-6.1-13":["netve","Cả hai hình đều dùng cùng ký hiệu chấm xanh và một hạt tròn.",[333,162,[["Hình","Hình học","Danh tính chấm"],["1","Chấm trên bề mặt","?"],["2","Chấm trên bề mặt","?"]],[["d",84,73,43,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.5\""],["d",134.0,73.0,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",119.355,108.355,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",84.0,123.0,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",48.645,108.355,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",34.0,73.0,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",48.645,37.645,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",84.0,23.0,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",119.355,37.645,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["t",84,149,"Hình 1",13,"#183448","middle",600],["d",249,73,43,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.5\""],["d",299.0,73.0,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",284.355,108.355,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",249.0,123.0,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",213.645,108.355,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",199.0,73.0,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",213.645,37.645,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",249.0,23.0,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",284.355,37.645,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["t",249,149,"Hình 2",13,"#183448","middle",600]]]],"CH3359-10.3-13":["netve","Tổng hoạt tính và protein được ghi ở mỗi mốc.",[365,131,[["Mốc","Tổng (U)","Protein (mg)"],["Đầu",500,50],["Cuối",300,10]],[["r",10,9,84,36,"#244558",5,"stroke=\"none\" stroke-width=\"1\""],["t",52.0,31.5,"Mốc",13,"#fffefa","middle",600],["r",96,9,116,36,"#244558",5,"stroke=\"none\" stroke-width=\"1\""],["t",154.0,31.5,"Tổng (U)",13,"#fffefa","middle",600],["r",214,9,141,36,"#244558",5,"stroke=\"none\" stroke-width=\"1\""],["t",284.5,31.5,"Protein (mg)",13,"#fffefa","middle",600],["r",10,48,84,36,"#edf1f3",5,"stroke=\"none\" stroke-width=\"1\""],["t",52.0,70.5,"Đầu",14,"#183448","middle",600],["r",96,48,116,36,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",154.0,70.5,"500",14,"#225499","middle",600],["r",214,48,141,36,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",284.5,70.5,"50",14,"#006760","middle",600],["r",10,87,84,36,"#edf1f3",5,"stroke=\"none\" stroke-width=\"1\""],["t",52.0,109.5,"Cuối",14,"#183448","middle",600],["r",96,87,116,36,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",154.0,109.5,"300",14,"#225499","middle",600],["r",214,87,141,36,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",284.5,109.5,"10",14,"#006760","middle",600]]]],"CH3359-12.2-13":["netve","Nhãn cho toàn bộ phần đồ uống trong một bao bì.",[370,125,[["Dung tích","ABV"],["250 mL","4%"]],[["r",19,8,332,108,"#e5edfc",10,"stroke=\"#225499\" stroke-width=\"1.6\""],["t",185,34,"NHÃN MINH HỌA",14,"#225499","middle",600],["l",43,47,326,47,"#225499",1,""],["l",183,59,183,106,"#225499",1,""],["t",104,90,"250 mL",20,"#183448","middle",600],["t",268,89,"4% ABV",19,"#183448","middle",600]]]],"CH3359-12.3-13":["cot","Chiều cao ban đầu của hai mẫu bằng nhau. Biểu đồ cho tỷ lệ chiều cao còn lại ở cùng mốc sau.",[["Mẫu","A","B"],["Tỷ lệ còn (%)",60,40]]],"CH3399-1.2-13":["netve","Hai năm xuất hiện trong hai ngữ cảnh khác nhau. Ô sự kiện chỉ chứa thông tin được nêu ở từng nguồn.",[480,137,[["Nguồn","Mốc ghi","Thông tin đi kèm"],["WHO","31.12.2020","Danh sách sử dụng khẩn cấp"],["Slide","2021","Vaccine mRNA"]],[["t",69.5,22,"Nguồn",14,"#183448","middle",600],["t",215.25,22,"Mốc ghi",14,"#183448","middle",600],["t",385.75,22,"Thông tin đi kèm",14,"#183448","middle",600],["r",9,34,117,44,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["d",30,56.0,14,"#fffefa","stroke=\"#006760\" stroke-width=\"1.7\""],["o",30,56.0,6,14,"none","#006760",1.3],["l",16,56.0,44,56.0,"#006760",1.4,""],["o",30,56.0,14,6,"none","#006760",1.3],["t",87.5,60.62,"WHO",14,"#006760","middle",600],["r",130.0,34,166.5,44,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",213.25,60.62,"31.12.2020",14,"#183448","middle",600],["r",300.5,34,166.5,44,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",383.75,51.62,"Danh sách sử dụng",14,"#183448","middle",600],["t",383.75,69.62,"khẩn cấp",14,"#183448","middle",600],["r",9,82,117,43,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",16,91.5,28,20,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",21,116.5,39,116.5,"#225499",2,""],["l",30,111.5,30,115.5,"#225499",2,""],["l",22,98.5,38,98.5,"#225499",2,""],["l",22,104.5,31,104.5,"#225499",2,""],["t",87.5,108.12,"Slide",14,"#225499","middle",600],["r",130.0,82,166.5,43,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",213.25,108.12,"2021",14,"#183448","middle",600],["r",300.5,82,166.5,43,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",383.75,108.12,"Vaccine mRNA",14,"#183448","middle",600]]]],"CH3399-2.3-13":["netve","Mức gắn đích được đặt trên thang tương đối với mốc đầu bằng một. Đây là dữ liệu duy nhất trong báo cáo.",[464,174,[["Hàng","Mức gắn đích tương đối"],["Mốc đầu","1"],["Mốc sau","2"]],[["t",232.0,22,"Mức gắn đích tương đối",14,"#183448","middle",500],["t",12,58,"Mốc đầu",14,"#006760","start",600],["r",147,43,234,20,"#eff4f5",2,"stroke=\"none\" stroke-width=\"1\""],["r",147,43,117.0,20,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.4\""],["t",393,58,"1",14,"#006760","start",600],["t",12,102,"Mốc sau",14,"#225499","start",600],["r",147,87,234,20,"#eff4f5",2,"stroke=\"none\" stroke-width=\"1\""],["r",147,87,234.0,20,"#e5edfc",2,"stroke=\"#225499\" stroke-width=\"1.4\""],["t",393,102,"2",14,"#225499","start",600],["l",147,140,381,140,"#183448",1.4,""],["l",147.0,136,147.0,144,"#183448",1.3,""],["t",147.0,163,"0",13,"#183448","middle",600],["l",205.5,136,205.5,144,"#183448",1.3,""],["l",264.0,136,264.0,144,"#183448",1.3,""],["l",322.5,136,322.5,144,"#183448",1.3,""],["l",381.0,136,381.0,144,"#183448",1.3,""],["t",381.0,163,"2",13,"#183448","middle",600]]]],"CH3399-3.1-13":["netve","Cụm mô tả được chia thành các từ trên cùng tấm thẻ. Cần đặt tên cho hai trường đầu.",[470,165,[["Trường","Thẻ đọc tài liệu"],["Trường A","Protein"],["Trường B","Tái tổ hợp"],["Bối cảnh","Phòng viêm gan B"]],[["r",19,11,438,147,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",12,6,438,147,"#fffefa",6,"stroke=\"#225499\" stroke-width=\"1.5\""],["r",13,7,436,35,"#e5edfc",6,"stroke=\"none\" stroke-width=\"1\""],["r",29,10,20,27,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",34,16,45,16,"#225499",2,""],["l",34,22,45,22,"#225499",2,""],["d",46,32,5,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.7\""],["l",33,29,39,29,"#225499",2,""],["t",69,29,"Thẻ đọc tài liệu",15,"#225499","start",600],["t",31,65,"Trường A",14,"#006760","start",600],["t",169,65,"Protein",14,"#183448","start",600],["l",29,75,434,75,"#b5cbc9",1.3,"stroke-dasharray=\"3 3\""],["t",31,100,"Trường B",14,"#006760","start",600],["t",169,100,"Tái tổ hợp",14,"#183448","start",600],["l",29,110,434,110,"#b5cbc9",1.3,"stroke-dasharray=\"3 3\""],["t",31,135,"Bối cảnh",14,"#006760","start",600],["t",169,135,"Phòng viêm gan B",14,"#183448","start",600]]]],"CH3399-3.2-13":["netve","Bản trích giữ nguyên cột có thông tin chung. Cột cuối dành cho nội dung chưa được nêu trong bảng này.",[480,137,[["Tên","Không nhân lên","Chi tiết khác"],["IPV","Được đánh dấu","Không ghi"],["Vaccine protein","Được đánh dấu","Không ghi"]],[["t",81.5,22,"Tên",14,"#183448","middle",600],["t",233.25,22,"Không nhân lên",14,"#183448","middle",600],["t",391.75,22,"Chi tiết khác",14,"#183448","middle",600],["r",9,34,141,43,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["r",20,41.5,20,27,"#fffefa",2,"stroke=\"#006760\" stroke-width=\"1.7\""],["l",25,47.5,36,47.5,"#006760",2,""],["l",25,53.5,36,53.5,"#006760",2,""],["d",37,63.5,5,"#d9efea","stroke=\"#006760\" stroke-width=\"1.7\""],["l",24,60.5,30,60.5,"#006760",2,""],["t",99.5,60.12,"IPV",14,"#006760","middle",600],["r",154.0,34,154.5,43,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",231.25,60.12,"Được đánh dấu",14,"#183448","middle",600],["r",312.5,34,154.5,43,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",389.75,60.12,"Không ghi",14,"#183448","middle",600],["r",9,81,141,44,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",20,89.0,20,27,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",25,95.0,36,95.0,"#225499",2,""],["l",25,101.0,36,101.0,"#225499",2,""],["d",37,111.0,5,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.7\""],["l",24,108.0,30,108.0,"#225499",2,""],["t",99.5,98.62,"Vaccine",14,"#225499","middle",600],["t",99.5,116.62,"protein",14,"#225499","middle",600],["r",154.0,81,154.5,44,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",231.25,107.62,"Được đánh dấu",14,"#183448","middle",600],["r",312.5,81,154.5,44,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",389.75,107.62,"Không ghi",14,"#183448","middle",600]]]],"CH3399-4.4-13":["netve","Hai hệ quy chiếu được ghi riêng. Các ô chỉ chép lại con số trong tài liệu.",[478,180,[["Mục","Thông tin"],["Hệ chuẩn A","180 đơn vị A"],["Hệ chuẩn B","120 đơn vị B"]],[["t",239.0,23,"Hai báo cáo chỉ dấu",15,"#183448","middle",500],["r",8.0,36,223.0,103,"#d9efea",6,"stroke=\"none\" stroke-width=\"1\""],["r",109.5,46,20,27,"#fffefa",2,"stroke=\"#006760\" stroke-width=\"1.7\""],["l",114.5,52,125.5,52,"#006760",2,""],["l",114.5,58,125.5,58,"#006760",2,""],["d",126.5,68,5,"#d9efea","stroke=\"#006760\" stroke-width=\"1.7\""],["l",113.5,65,119.5,65,"#006760",2,""],["t",119.5,94,"Hệ chuẩn A",14,"#006760","middle",600],["t",119.5,121,"180 đơn vị A",16,"#183448","middle",600],["r",247.0,36,223.0,103,"#e5edfc",6,"stroke=\"none\" stroke-width=\"1\""],["r",348.5,46,20,27,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",353.5,52,364.5,52,"#225499",2,""],["l",353.5,58,364.5,58,"#225499",2,""],["d",365.5,68,5,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.7\""],["l",352.5,65,358.5,65,"#225499",2,""],["t",358.5,94,"Hệ chuẩn B",14,"#225499","middle",600],["t",358.5,121,"120 đơn vị B",16,"#183448","middle",600],["t",239.0,164,"Chưa có phép quy đổi giữa hai hệ.",14,"#183448","middle",500]]]],"CH3469-1.1-13":["netve","Cặp nhiễm sắc thể thường của một cây. Hai chữ số La Mã phân biệt hai bản được quan sát.",[426,153,[["Thanh","Vị trí tương ứng"],["Trên","Bản I"],["Dưới","Bản II"]],[["r",31,46,358,20,"#e5eeef",10,"stroke=\"#6895a0\" stroke-width=\"1.5\""],["o",116,56,8,9,"#c5d7de","none",1],["r",238,43,42,26,"#d9efea",6,"stroke=\"#006760\" stroke-width=\"2\""],["t",259,61,"I",15,"#006760","middle",600],["r",31,99,358,20,"#e5eeef",10,"stroke=\"#6895a0\" stroke-width=\"1.5\""],["o",116,109,8,9,"#c5d7de","none",1],["r",238,96,42,26,"#e5edfc",6,"stroke=\"#225499\" stroke-width=\"2\""],["t",259,114,"II",15,"#225499","middle",600],["t",259,21,"Cùng vị trí",14,"#65447e","middle",600],["p","M228 29 H290 V137 H228 Z","none","#65447e",1.5,"3 4"]]]],"CH3469-1.2-13":["netve","Dấu màu ở cùng vị trí biểu diễn cùng vùng DNA đang xét. Lượng RNA chỉ có thứ tự tương đối.",[452,164,[["Mô","DNA tại vùng khảo sát","RNA trung bình mỗi tế bào"],["X","Giống Y","Cao hơn Y"],["Y","Giống X","Thấp hơn X"]],[["t",16,71,"Mô X",15,"#183448","start",600],["r",90,57,115,19,"#d9efea",6,"stroke=\"#006760\" stroke-width=\"1.5\""],["r",140,57,16,19,"#006760",1,"stroke=\"none\" stroke-width=\"1\""],["r",258.0,48.5,152,35,"#d9efea",6,"stroke=\"#006760\" stroke-width=\"1.15\""],["t",334,70.62,"Cao hơn",14,"#006760","middle",600],["t",16,133,"Mô Y",15,"#183448","start",600],["r",90,119,115,19,"#d9efea",6,"stroke=\"#006760\" stroke-width=\"1.5\""],["r",140,119,16,19,"#006760",1,"stroke=\"none\" stroke-width=\"1\""],["r",258.0,110.5,152,35,"#e5edfc",6,"stroke=\"#225499\" stroke-width=\"1.15\""],["t",334,132.62,"Thấp hơn",14,"#225499","middle",600],["t",146,25,"Vùng DNA",14,"#183448","middle",600],["t",335,25,"RNA trung bình mỗi tế bào",14,"#183448","middle",600]]]],"CH3469-1.3-13":["netve","Hai hàng cùng tỷ lệ, mỗi hàng chỉ vẽ một phân tử đại diện.",[397,142,[["Bộ","Chiều dài một phân tử"],["A","1 kb"],["B","10 kb"]],[["r",14.0,22.5,40,29,"#d9efea",6,"stroke=\"#006760\" stroke-width=\"1.15\""],["t",34,41.62,"A",14,"#006760","middle",600],["r",70,25,24,24,"#d9efea",3,"stroke=\"#006760\" stroke-width=\"1\""],["t",106,41,"1 kb",13,"#006760","start",600],["r",14.0,92.5,40,29,"#fee9dd",6,"stroke=\"#a13918\" stroke-width=\"1.15\""],["t",34,111.62,"B",14,"#a13918","middle",600],["r",70,95,24,24,"#fee9dd",3,"stroke=\"#a13918\" stroke-width=\"1\""],["r",96,95,24,24,"#fee9dd",3,"stroke=\"#a13918\" stroke-width=\"1\""],["r",122,95,24,24,"#fee9dd",3,"stroke=\"#a13918\" stroke-width=\"1\""],["r",148,95,24,24,"#fee9dd",3,"stroke=\"#a13918\" stroke-width=\"1\""],["r",174,95,24,24,"#fee9dd",3,"stroke=\"#a13918\" stroke-width=\"1\""],["r",200,95,24,24,"#fee9dd",3,"stroke=\"#a13918\" stroke-width=\"1\""],["r",226,95,24,24,"#fee9dd",3,"stroke=\"#a13918\" stroke-width=\"1\""],["r",252,95,24,24,"#fee9dd",3,"stroke=\"#a13918\" stroke-width=\"1\""],["r",278,95,24,24,"#fee9dd",3,"stroke=\"#a13918\" stroke-width=\"1\""],["r",304,95,24,24,"#fee9dd",3,"stroke=\"#a13918\" stroke-width=\"1\""],["t",340,111,"10 kb",13,"#a13918","start",600]]]],"CH3469-1.4-13":["cot","Hai giá trị được ghi trong cùng báo cáo.",[["Bước sóng","260 nm","280 nm"],["Độ hấp thụ",0.36,0.2]]],"CH3469-2.2-13":["netve","Hai vị trí trong cùng một tài liệu. Chỉ ghi những gì có thể đọc được.",[454,165,[["Trường","Đối chiếu một thuật ngữ"],["Chữ viết tắt","RT"],["Giải thích chữ RT","Bỏ trống"],["Tóm tắt","Quan sát thời gian thực"]],[["r",19,11,422,147,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",12,6,422,147,"#fffefa",6,"stroke=\"#225499\" stroke-width=\"1.5\""],["r",13,7,420,35,"#e5edfc",6,"stroke=\"none\" stroke-width=\"1\""],["r",29,10,20,27,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",34,16,45,16,"#225499",2,""],["l",34,22,45,22,"#225499",2,""],["d",46,32,5,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.7\""],["l",33,29,39,29,"#225499",2,""],["t",69,29,"Đối chiếu một thuật ngữ",15,"#225499","start",600],["t",31,65,"Chữ viết tắt",14,"#006760","start",600],["t",169,65,"RT",14,"#183448","start",600],["l",29,75,418,75,"#b5cbc9",1.3,"stroke-dasharray=\"3 3\""],["t",31,100,"Giải thích chữ RT",14,"#006760","start",600],["t",169,100,"Bỏ trống",14,"#183448","start",600],["l",29,110,418,110,"#b5cbc9",1.3,"stroke-dasharray=\"3 3\""],["t",31,135,"Tóm tắt",14,"#006760","start",600],["t",169,135,"Quan sát thời gian thực",14,"#183448","start",600]]]],"CH3469-2.3-13":["netve","Hai dải màu xanh lục nằm trên cùng thang với hai mốc xanh lam.",[401,207,[["Làn","Nhãn","Vị trí trên hình"],["Ladder","1 000 bp",70],["Ladder","500 bp",151],["I","?",89],["II","?",120]],[["t",148,20,"Ladder",14,"#225499","middle",600],["t",226,20,"I",14,"#006760","middle",600],["t",304,20,"II",14,"#006760","middle",600],["r",114,28,68,161,"#e9eff3",5,"stroke=\"none\" stroke-width=\"1\""],["r",192,28,68,161,"#e6f0ed",5,"stroke=\"none\" stroke-width=\"1\""],["r",270,28,68,161,"#e6f0ed",5,"stroke=\"none\" stroke-width=\"1\""],["t",88,74,"1 000 bp",13,"#225499","end",600],["l",94,70,377,70,"#98acad",1,"stroke-dasharray=\"3 4\""],["r",124,67,48,6,"#225499",5,"stroke=\"none\" stroke-width=\"1\""],["t",88,155,"500 bp",13,"#225499","end",600],["l",94,151,377,151,"#98acad",1,"stroke-dasharray=\"3 4\""],["r",124,148,48,6,"#225499",5,"stroke=\"none\" stroke-width=\"1\""],["r",202,86,48,6,"#006760",5,"stroke=\"none\" stroke-width=\"1\""],["r",280,117,48,6,"#006760",5,"stroke=\"none\" stroke-width=\"1\""]]]],"IM1023-1.2-13":["netve","Hai tháng liền nhau có số giờ công khác nhau.",[446,144,[["Thời điểm","Sản phẩm","Giờ công"],["Tháng đầu",400,100],["Tháng sau",495,110]],[["t",14,25,"Thời điểm",14,"#617884","start",600],["t",197.25,25,"Sản phẩm",14,"#225499","middle",600],["t",353.75,25,"Giờ công",14,"#006760","middle",600],["l",10,35,436,35,"#c0cecf",1.5,""],["t",14,65,"Tháng đầu",14,"#183448","start",600],["r",122.0,43,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,65,"400",15,"#225499","middle",600],["r",278.5,43,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,65,"100",15,"#006760","middle",600],["t",14,113,"Tháng sau",14,"#183448","start",600],["r",122.0,91,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,113,"495",15,"#225499","middle",600],["r",278.5,91,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,113,"110",15,"#006760","middle",600]]]],"IM1023-2.1-13":["netve","Ba mốc quan sát dùng cùng đơn vị người.",[446,167,[["Sự kiện","Số lượng"],["Được mời","80 người"],["Đã dùng thử","40 người"],["Mua lại","10 người"]],[["t",13,40,"Được mời",14,"#183448","start",600],["r",154.0,22,186.0,26,"#d9efea",4,"stroke=\"#006760\" stroke-width=\"1.4\""],["t",431,40,"80 người",14,"#006760","end",600],["t",13,86,"Đã dùng thử",14,"#183448","start",600],["r",200.5,68,93.0,26,"#fee9dd",4,"stroke=\"#a13918\" stroke-width=\"1.4\""],["t",431,86,"40 người",14,"#a13918","end",600],["t",13,132,"Mua lại",14,"#183448","start",600],["r",235.375,114,23.25,26,"#e5edfc",4,"stroke=\"#225499\" stroke-width=\"1.4\""],["t",431,132,"10 người",14,"#225499","end",600]]]],"IM1023-2.2-13":["netve","Quầy còn đủ công suất cho 100 suất bán thêm.",[446,119,[["Mục","Nghìn đồng mỗi suất"],["Giá bán","35"],["Biến phí","28"]],[["t",12,21,"Nghìn đồng mỗi suất",14,"#617884","start",600],["t",12,51,"Giá bán",14,"#183448","start",600],["l",115,46,351,46,"#c0cecf",1,"stroke-dasharray=\"3 4\""],["r",115,37,236.0,18,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.5\""],["t",433,51,"35",14,"#006760","end",600],["t",12,87,"Biến phí",14,"#183448","start",600],["l",115,82,351,82,"#c0cecf",1,"stroke-dasharray=\"3 4\""],["r",115,73,188.8,18,"#f0e5f7",2,"stroke=\"#65447e\" stroke-width=\"1.5\""],["t",433,87,"28",14,"#65447e","end",600],["l",115,30,115,97,"#617884",1.25,""]]]],"IM1023-3.3-13":["netve","Bốn tuần bán sách đã chốt. Kỳ dự báo nằm sau bốn tuần này.",[446,185,[["Tuần","Số cuốn đã bán"],[1,80],[2,100],[3,120],[4,140],["Tiếp theo","?"]],[["t",14,23,"Số cuốn đã bán",14,"#617884","start",600],["l",29,141,432,141,"#617884",1.4,""],["l",29,35,29,141,"#617884",1.4,""],["t",17,146,"0",13,"#617884","middle",600],["p","M72.0 89.0 L150.25 76.0 L228.5 63.0 L306.75 50.0","none","#225499",2.3,""],["l",72.0,89.0,72.0,141,"#c0cecf",1.3,"stroke-dasharray=\"5 4\""],["d",72.0,89.0,4.8,"#e5edfc","stroke=\"#225499\" stroke-width=\"2\""],["t",72.0,77.0,"80",14,"#225499","middle",600],["t",72.0,166,"Tuần 1",13,"#183448","middle",600],["l",150.25,76.0,150.25,141,"#c0cecf",1.3,"stroke-dasharray=\"5 4\""],["d",150.25,76.0,4.8,"#e5edfc","stroke=\"#225499\" stroke-width=\"2\""],["t",150.25,64.0,"100",14,"#225499","middle",600],["t",150.25,166,"Tuần 2",13,"#183448","middle",600],["l",228.5,63.0,228.5,141,"#c0cecf",1.3,"stroke-dasharray=\"5 4\""],["d",228.5,63.0,4.8,"#e5edfc","stroke=\"#225499\" stroke-width=\"2\""],["t",228.5,51.0,"120",14,"#225499","middle",600],["t",228.5,166,"Tuần 3",13,"#183448","middle",600],["l",306.75,50.0,306.75,141,"#c0cecf",1.3,"stroke-dasharray=\"5 4\""],["d",306.75,50.0,4.8,"#e5edfc","stroke=\"#225499\" stroke-width=\"2\""],["t",306.75,38.0,"140",14,"#225499","middle",600],["t",306.75,166,"Tuần 4",13,"#183448","middle",600],["l",346.0,38,346.0,141,"#c0cecf",1.4,"stroke-dasharray=\"5 4\""],["t",385,95,"?",19,"#006760","middle",600],["t",385,166,"Tuần tới",13,"#006760","middle",600]]]],"IM1023-3.4-13":["netve","Số đầu vào của kỳ 3 và ô dự báo kỳ 4.",[444,166,[["Dữ kiện","Giá trị"],["Dự báo cũ",100],["Thực tế",120],["Hệ số α","0,25"],["Dự báo mới","?"]],[["r",11,8,131,62,"#d9efea",7,"stroke=\"#006760\" stroke-width=\"1.25\""],["t",76.5,34.0,"Dự báo cũ",13.5,"#006760","middle",600],["t",76.5,54.0,"100",13.5,"#183448","middle",600],["r",11,94,131,62,"#f0e5f7",7,"stroke=\"#65447e\" stroke-width=\"1.25\""],["t",76.5,120.0,"Thực tế",13.5,"#65447e","middle",600],["t",76.5,140.0,"120",13.5,"#183448","middle",600],["p","M142 39 L160 39 L160 82","none","#617884",1.6,""],["p","M142 125 L160 125 L160 82","none","#617884",1.6,""],["l",160,82,174.3,82.0,"#617884",1.6,""],["p","M177 82 L171.0 78.94 L171.0 85.06 Z","#617884","#617884",1,""],["r",178,51,93,62,"#e5edfc",7,"stroke=\"#225499\" stroke-width=\"1.25\""],["t",224.5,77.0,"Hệ số",13.5,"#225499","middle",600],["t",224.5,97.0,"α = 0,25",13.5,"#183448","middle",600],["l",271,82,290.3,82.0,"#617884",1.6,""],["p","M293 82 L287.0 78.94 L287.0 85.06 Z","#617884","#617884",1,""],["r",294,51,139,62,"#fef0c7",7,"stroke=\"#935b00\" stroke-width=\"1.25\""],["t",363.5,77.0,"Dự báo mới",13.5,"#935b00","middle",600],["t",363.5,97.0,"?",13.5,"#183448","middle",600]]]],"IM1023-3.5-13":["netve","Mỗi ô là độ lớn sai lệch của một lần dự báo.",[446,144,[["Mô hình","Kỳ thứ nhất","Kỳ thứ hai"],["A",0,10],["B",5,5]],[["t",14,25,"Mô hình",14,"#617884","start",600],["t",197.25,25,"Kỳ thứ nhất",14,"#225499","middle",600],["t",353.75,25,"Kỳ thứ hai",14,"#006760","middle",600],["l",10,35,436,35,"#c0cecf",1.5,""],["t",14,65,"A",14,"#183448","start",600],["r",122.0,43,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,65,"0",15,"#225499","middle",600],["r",278.5,43,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,65,"10",15,"#006760","middle",600],["t",14,113,"B",14,"#183448","start",600],["r",122.0,91,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,113,"5",15,"#225499","middle",600],["r",278.5,91,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,113,"5",15,"#006760","middle",600]]]],"IM1023-4.1-13":["netve","Hai nhu cầu đối chiếu với cùng đặc tính X.",[446,118,[["Nhu cầu","Trọng số","X"],["A",5,9],["B",3,1]],[["t",76.5,27,"Nhu cầu",13.5,"#617884","middle",600],["t",216.25,27,"Trọng số",13.5,"#617884","middle",600],["t",362.75,27,"X",13.5,"#617884","middle",600],["r",11,43,131,34,"#e5edfc",4,"stroke=\"none\" stroke-width=\"1\""],["t",76.5,64,"A",14,"#225499","middle",600],["r",144,43,144.5,34,"#eff4f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",216.25,64,"5",14,"#183448","middle",600],["r",290.5,43,144.5,34,"#eff4f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",362.75,64,"9",14,"#183448","middle",600],["r",11,80,131,34,"#d9efea",4,"stroke=\"none\" stroke-width=\"1\""],["t",76.5,101,"B",14,"#006760","middle",600],["r",144,80,144.5,34,"#fffefa",4,"stroke=\"none\" stroke-width=\"1\""],["t",216.25,101,"3",14,"#183448","middle",600],["r",290.5,80,144.5,34,"#fffefa",4,"stroke=\"none\" stroke-width=\"1\""],["t",362.75,101,"1",14,"#183448","middle",600],["l",10,38,436,38,"#c0cecf",1.1,""]]]],"IM1023-5.2-13":["netve","Hai đoạn có số chuyến trong ngày khác nhau. Không gộp lượt hai đoạn.",[448,119,[["Bước","Thông tin"],["Từ A tới B","50 lượt · 6 m"],["Từ B tới C","20 lượt · 10 m"]],[["r",12.0,26,198.5,68,"#e5edfc",7,"stroke=\"#225499\" stroke-width=\"1.25\""],["t",111.25,55.0,"Từ A tới B",13.5,"#225499","middle",600],["t",111.25,75.0,"50 lượt · 6 m",13.5,"#183448","middle",600],["l",214.5,60,229.8,60.0,"#617884",1.7,""],["p","M232.5 60 L226.5 56.94 L226.5 63.06 Z","#617884","#617884",1,""],["r",237.5,26,198.5,68,"#d9efea",7,"stroke=\"#006760\" stroke-width=\"1.25\""],["t",336.75,55.0,"Từ B tới C",13.5,"#006760","middle",600],["t",336.75,75.0,"20 lượt · 10 m",13.5,"#183448","middle",600]]]],"IM1023-5.3-13":["netve","Ba việc nguyên vẹn, chu kỳ tối đa 3 phút.",[446,155,[["Mục","Thời gian một việc (phút)"],["Việc A","2"],["Việc B","2"],["Việc C","2"]],[["t",12,21,"Thời gian một việc (phút)",14,"#617884","start",600],["t",12,51,"Việc A",14,"#183448","start",600],["l",115,46,351,46,"#c0cecf",1,"stroke-dasharray=\"3 4\""],["r",115,37,236.0,18,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.5\""],["t",433,51,"2",14,"#006760","end",600],["t",12,87,"Việc B",14,"#183448","start",600],["l",115,82,351,82,"#c0cecf",1,"stroke-dasharray=\"3 4\""],["r",115,73,236.0,18,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.5\""],["t",433,87,"2",14,"#006760","end",600],["t",12,123,"Việc C",14,"#183448","start",600],["l",115,118,351,118,"#c0cecf",1,"stroke-dasharray=\"3 4\""],["r",115,109,236.0,18,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.5\""],["t",433,123,"2",14,"#006760","end",600],["l",115,30,115,133,"#617884",1.25,""]]]],"IM1023-6.2-13":["netve","Chi phí và sản lượng trong cùng kỳ.",[446,155,[["Khoản","Số ghi","Đơn vị"],["F",20,"triệu"],["v",30,"nghìn / đơn vị"],["Q",800,"đơn vị"]],[["t",85.5,27,"Khoản",13.5,"#617884","middle",600],["t",218.0,27,"Số ghi",13.5,"#617884","middle",600],["t",355.5,27,"Đơn vị",13.5,"#617884","middle",600],["r",11,43,149,34,"#e5edfc",4,"stroke=\"none\" stroke-width=\"1\""],["t",85.5,64,"F",14,"#225499","middle",600],["r",162,43,112.0,34,"#eff4f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",218.0,64,"20",14,"#183448","middle",600],["r",276.0,43,159,34,"#eff4f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",355.5,64,"triệu",14,"#183448","middle",600],["r",11,80,149,34,"#d9efea",4,"stroke=\"none\" stroke-width=\"1\""],["t",85.5,101,"v",14,"#006760","middle",600],["r",162,80,112.0,34,"#fffefa",4,"stroke=\"none\" stroke-width=\"1\""],["t",218.0,101,"30",14,"#183448","middle",600],["r",276.0,80,159,34,"#fffefa",4,"stroke=\"none\" stroke-width=\"1\""],["t",355.5,101,"nghìn / đơn vị",14,"#183448","middle",600],["r",11,117,149,34,"#f0e5f7",4,"stroke=\"none\" stroke-width=\"1\""],["t",85.5,138,"Q",14,"#65447e","middle",600],["r",162,117,112.0,34,"#eff4f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",218.0,138,"800",14,"#183448","middle",600],["r",276.0,117,159,34,"#eff4f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",355.5,138,"đơn vị",14,"#183448","middle",600],["l",10,38,436,38,"#c0cecf",1.1,""]]]],"IM1023-6.3-13":["netve","Hai số tính cho cùng một đơn vị sản phẩm. Định phí dương.",[446,119,[["Mục","Nghìn đồng mỗi chiếc"],["Giá bán","30"],["Biến phí","32"]],[["t",12,21,"Nghìn đồng mỗi chiếc",14,"#617884","start",600],["t",12,51,"Giá bán",14,"#183448","start",600],["l",115,46,351,46,"#c0cecf",1,"stroke-dasharray=\"3 4\""],["r",115,37,221.25,18,"#e5edfc",2,"stroke=\"#225499\" stroke-width=\"1.5\""],["t",433,51,"30",14,"#225499","end",600],["t",12,87,"Biến phí",14,"#183448","start",600],["l",115,82,351,82,"#c0cecf",1,"stroke-dasharray=\"3 4\""],["r",115,73,236.0,18,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.5\""],["t",433,87,"32",14,"#006760","end",600],["l",115,30,115,97,"#617884",1.25,""]]]],"IM1023-6.4-13":["netve","So ở 1.400 chiếc. Dấu gạch là không có khoản riêng được nêu.",[446,144,[["Phương án","Khoản riêng","Mức / chiếc"],["Tự làm","30 triệu","35 nghìn"],["Mua","—","65 nghìn"]],[["t",14,25,"Phương án",14,"#617884","start",600],["t",197.25,25,"Khoản riêng",14,"#225499","middle",600],["t",353.75,25,"Mức / chiếc",14,"#006760","middle",600],["l",10,35,436,35,"#c0cecf",1.5,""],["t",14,65,"Tự làm",14,"#183448","start",600],["r",122.0,43,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,65,"30 triệu",15,"#225499","middle",600],["r",278.5,43,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,65,"35 nghìn",15,"#006760","middle",600],["t",14,113,"Mua",14,"#183448","start",600],["r",122.0,91,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,113,"—",15,"#225499","middle",600],["r",278.5,91,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,113,"65 nghìn",15,"#006760","middle",600]]]],"IM1023-7.1-13":["netve","Các mức thời gian cùng tính bằng giờ chuẩn.",[446,144,[["Loại","Số bình","Giờ / bình"],["Bình nhỏ",50,2],["Bình lớn",40,3]],[["t",14,25,"Loại",14,"#617884","start",600],["t",197.25,25,"Số bình",14,"#225499","middle",600],["t",353.75,25,"Giờ / bình",14,"#006760","middle",600],["l",10,35,436,35,"#c0cecf",1.5,""],["t",14,65,"Bình nhỏ",14,"#183448","start",600],["r",122.0,43,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,65,"50",15,"#225499","middle",600],["r",278.5,43,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,65,"2",15,"#006760","middle",600],["t",14,113,"Bình lớn",14,"#183448","start",600],["r",122.0,91,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,113,"40",15,"#225499","middle",600],["r",278.5,91,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,113,"3",15,"#006760","middle",600]]]],"IM1023-7.2-13":["netve","Tồn ban đầu bằng 0. Được phép chuyển nợ sang tháng kế tiếp.",[450,233,[["Tháng","Cung (bộ)","Cầu (bộ)"],[1,100,80],[2,100,140],[3,100,80]],[["t",13,23,"Tháng",14,"#617884","start",600],["t",438,23,"Đơn vị tính · bộ",13,"#617884","end",600],["l",10,32,440,32,"#c0cecf",1,""],["t",24,61,"1",16,"#183448","middle",600],["t",105,51,"Cung",13.5,"#225499","end",600],["l",120,46,365,46,"#c0cecf",1,"stroke-dasharray=\"5 4\""],["r",120,39,175.0,14,"#e5edfc",1,"stroke=\"#225499\" stroke-width=\"1.4\""],["t",432,51,"100",14,"#225499","end",600],["t",105,75,"Cầu",13.5,"#006760","end",600],["l",120,70,365,70,"#c0cecf",1,"stroke-dasharray=\"5 4\""],["r",120,63,140.0,14,"#d9efea",1,"stroke=\"#006760\" stroke-width=\"1.4\""],["t",432,75,"80",14,"#006760","end",600],["l",10,97,440,97,"#c0cecf",1,""],["t",24,126,"2",16,"#183448","middle",600],["t",105,116,"Cung",13.5,"#225499","end",600],["l",120,111,365,111,"#c0cecf",1,"stroke-dasharray=\"5 4\""],["r",120,104,175.0,14,"#e5edfc",1,"stroke=\"#225499\" stroke-width=\"1.4\""],["t",432,116,"100",14,"#225499","end",600],["t",105,140,"Cầu",13.5,"#006760","end",600],["l",120,135,365,135,"#c0cecf",1,"stroke-dasharray=\"5 4\""],["r",120,128,245.0,14,"#d9efea",1,"stroke=\"#006760\" stroke-width=\"1.4\""],["t",432,140,"140",14,"#006760","end",600],["l",10,162,440,162,"#c0cecf",1,""],["t",24,191,"3",16,"#183448","middle",600],["t",105,181,"Cung",13.5,"#225499","end",600],["l",120,176,365,176,"#c0cecf",1,"stroke-dasharray=\"5 4\""],["r",120,169,175.0,14,"#e5edfc",1,"stroke=\"#225499\" stroke-width=\"1.4\""],["t",432,181,"100",14,"#225499","end",600],["t",105,205,"Cầu",13.5,"#006760","end",600],["l",120,200,365,200,"#c0cecf",1,"stroke-dasharray=\"5 4\""],["r",120,193,140.0,14,"#d9efea",1,"stroke=\"#006760\" stroke-width=\"1.4\""],["t",432,205,"80",14,"#006760","end",600]]]],"IM1023-7.4-13":["netve","Không có nguồn ngoài sản lượng tự làm trong kỳ.",[442,147,[["Bản ghi","Số lượng (đơn vị)"],["Đầu kỳ",30],["Nhu cầu",400],["Cần cuối kỳ",50]],[["l",19,43,19,113,"#c0cecf",2,""],["t",46,20,"Bản ghi",14,"#617884","start",600],["t",364,20,"đơn vị",14,"#617884","middle",600],["d",19,43,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,48,"Đầu kỳ",14,"#183448","start",600],["l",300,43,282,43,"#c0cecf",1.7,""],["r",301,29,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,48,"30",15,"#006760","middle",600],["d",19,78,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,83,"Nhu cầu",14,"#183448","start",600],["l",300,78,282,78,"#c0cecf",1.7,""],["r",301,64,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,83,"400",15,"#006760","middle",600],["d",19,113,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,118,"Cần cuối kỳ",14,"#183448","start",600],["l",300,113,282,113,"#c0cecf",1.7,""],["r",301,99,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,118,"50",15,"#006760","middle",600]]]],"IM1023-8.1-13":["netve","Số dùng và giá mua tính cho cùng một năm.",[446,144,[["Mã","Chiếc / năm","Nghìn / chiếc"],["X","200","80"],["Y","2.000","10"]],[["t",14,25,"Mã",14,"#617884","start",600],["t",197.25,25,"Chiếc / năm",14,"#225499","middle",600],["t",353.75,25,"Nghìn / chiếc",14,"#006760","middle",600],["l",10,35,436,35,"#c0cecf",1.5,""],["t",14,65,"X",14,"#183448","start",600],["r",122.0,43,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,65,"200",15,"#225499","middle",600],["r",278.5,43,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,65,"80",15,"#006760","middle",600],["t",14,113,"Y",14,"#183448","start",600],["r",122.0,91,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,113,"2.000",15,"#225499","middle",600],["r",278.5,91,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,113,"10",15,"#006760","middle",600]]]],"IM1023-8.2-13":["netve","Giữ D = 2.400 và S = 50 ở cả hai lần tính.",[446,144,[["Kỳ tính","Phí giữ H","Nhu cầu D"],["Cũ",6,"2.400"],["Mới",24,"2.400"]],[["t",14,25,"Kỳ tính",14,"#617884","start",600],["t",197.25,25,"Phí giữ H",14,"#225499","middle",600],["t",353.75,25,"Nhu cầu D",14,"#006760","middle",600],["l",10,35,436,35,"#c0cecf",1.5,""],["t",14,65,"Cũ",14,"#183448","start",600],["r",122.0,43,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,65,"6",15,"#225499","middle",600],["r",278.5,43,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,65,"2.400",15,"#006760","middle",600],["t",14,113,"Mới",14,"#183448","start",600],["r",122.0,91,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,113,"24",15,"#225499","middle",600],["r",278.5,91,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,113,"2.400",15,"#006760","middle",600]]]],"IM1023-8.3-13":["netve","Lượng của cả lô và hai tốc độ trong một ngày.",[450,171,[["Lượng","Giá trị"],["Một lô (chiếc)",600],["Sản xuất","100 chiếc/ngày"],["Sử dụng","40 chiếc/ngày"],["Tồn đệm","0 chiếc"]],[["t",14,25,"Lô 600 chiếc",15,"#225499","start",600],["t",435,25,"Đệm 0 chiếc",14,"#65447e","end",600],["l",12,36,438,36,"#c0cecf",1.5,""],["r",10,56,123,64,"#e5edfc",7,"stroke=\"#225499\" stroke-width=\"1.25\""],["t",71.5,83.0,"Sản xuất",13.5,"#225499","middle",600],["t",71.5,103.0,"100 chiếc/ngày",13.5,"#183448","middle",600],["r",317,56,123,64,"#fee9dd",7,"stroke=\"#a13918\" stroke-width=\"1.25\""],["t",378.5,83.0,"Tiêu thụ",13.5,"#a13918","middle",600],["t",378.5,103.0,"40 chiếc/ngày",13.5,"#183448","middle",600],["r",167,56,116,64,"#d9efea",7,"stroke=\"#006760\" stroke-width=\"1.25\""],["t",225.0,83.0,"Kho",13.5,"#006760","middle",600],["t",225.0,103.0,"Trong đợt",13.5,"#183448","middle",600],["l",137,88,158.85,88.0,"#617884",1.6,""],["p","M162 88 L155.0 84.43 L155.0 91.57 Z","#617884","#617884",1,""],["l",287,88,308.85,88.0,"#617884",1.6,""],["p","M312 88 L305.0 84.43 L305.0 91.57 Z","#617884","#617884",1,""],["t",225,150,"Hai dòng cùng diễn ra khi máy đang chạy",13.5,"#617884","middle",600]]]],"IM1023-8.4-13":["netve","Dải dày chỉ miền được hưởng giá rẻ. Trục ngang là cỡ đơn.",[448,136,[["Điểm","Số lượng"],["Từ",500],["EOQ",420]],[["l",23,78,435.3,78.0,"#617884",1.6,""],["p","M438 78 L432.0 74.94 L432.0 81.06 Z","#617884","#617884",1,""],["l",380.0,66,432,66,"#006760",5,""],["d",380.0,66,5,"#006760","stroke=\"none\" stroke-width=\"1\""],["l",415,66,434.95,66.0,"#006760",2.8,""],["p","M439 66 L430.0 61.41 L430.0 70.59 Z","#006760","#006760",1,""],["l",64.0,39,64.0,91,"#225499",2,"stroke-dasharray=\"5 4\""],["t",64.0,27,"EOQ",13.5,"#225499","middle",600],["t",380.0,111,"500",15,"#183448","middle",600],["t",64.0,111,"420",15,"#183448","middle",600]]]],"IM1023-8.5-13":["netve","Ngưỡng đặt lại 80 chiếc. Chưa quyết định có phát thêm lệnh.",[442,147,[["Bản ghi","Số lượng (chiếc)"],["Đang có",60],["Đã đặt",50],["Nợ khách",0]],[["l",19,43,19,113,"#c0cecf",2,""],["t",46,20,"Bản ghi",14,"#617884","start",600],["t",364,20,"chiếc",14,"#617884","middle",600],["d",19,43,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,48,"Đang có",14,"#183448","start",600],["l",300,43,282,43,"#c0cecf",1.7,""],["r",301,29,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,48,"60",15,"#006760","middle",600],["d",19,78,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,83,"Đã đặt",14,"#183448","start",600],["l",300,78,282,78,"#c0cecf",1.7,""],["r",301,64,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,83,"50",15,"#006760","middle",600],["d",19,113,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,118,"Nợ khách",14,"#183448","start",600],["l",300,113,282,113,"#c0cecf",1.7,""],["r",301,99,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,118,"0",15,"#006760","middle",600]]]],"IM1023-9.2-13":["netve","Mức đệm yêu cầu tính ở cuối kỳ.",[442,182,[["Bản ghi","Số lượng (đơn vị)"],["Đầu kỳ",20],["Đơn cũ về kịp",30],["GR",95],["Tồn an toàn",10]],[["l",19,43,19,148,"#c0cecf",2,""],["t",46,20,"Bản ghi",14,"#617884","start",600],["t",364,20,"đơn vị",14,"#617884","middle",600],["d",19,43,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,48,"Đầu kỳ",14,"#183448","start",600],["l",300,43,282,43,"#c0cecf",1.7,""],["r",301,29,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,48,"20",15,"#006760","middle",600],["d",19,78,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,83,"Đơn cũ về kịp",14,"#183448","start",600],["l",300,78,282,78,"#c0cecf",1.7,""],["r",301,64,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,83,"30",15,"#006760","middle",600],["d",19,113,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,118,"GR",14,"#183448","start",600],["l",300,113,282,113,"#c0cecf",1.7,""],["r",301,99,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,118,"95",15,"#006760","middle",600],["d",19,148,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,153,"Tồn an toàn",14,"#183448","start",600],["l",300,148,282,148,"#c0cecf",1.7,""],["r",301,134,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,153,"10",15,"#006760","middle",600]]]],"IM1023-9.3-13":["netve","Lắp một bộ cần 3 chi tiết lúc bắt đầu. Thời gian lắp là 2 tuần.",[442,112,[["Bản ghi","Số lượng (bộ)"],["Đã có",10],["Cần ở tuần 8",60]],[["l",19,43,19,78,"#c0cecf",2,""],["t",46,20,"Bản ghi",14,"#617884","start",600],["t",364,20,"bộ",14,"#617884","middle",600],["d",19,43,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,48,"Đã có",14,"#183448","start",600],["l",300,43,282,43,"#c0cecf",1.7,""],["r",301,29,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,48,"10",15,"#006760","middle",600],["d",19,78,4.3,"#fffefa","stroke=\"#617884\" stroke-width=\"1.65\""],["t",45,83,"Cần ở tuần 8",14,"#183448","start",600],["l",300,78,282,78,"#c0cecf",1.7,""],["r",301,64,125,28,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",364,83,"60",15,"#006760","middle",600]]]],"IM1023-9.4-13":["netve","Kho chưa có hàng. Phí giữ một chiếc qua một tuần là 1 nghìn đồng.",[446,144,[["Tuần","Nhu cầu (chiếc)","Phí đặt (nghìn)"],["Tuần 1",30,50],["Tuần 2",20,50]],[["t",14,25,"Tuần",14,"#617884","start",600],["t",197.25,25,"Nhu cầu (chiếc)",14,"#225499","middle",600],["t",353.75,25,"Phí đặt (nghìn)",14,"#006760","middle",600],["l",10,35,436,35,"#c0cecf",1.5,""],["t",14,65,"Tuần 1",14,"#183448","start",600],["r",122.0,43,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,65,"30",15,"#225499","middle",600],["r",278.5,43,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,65,"50",15,"#006760","middle",600],["t",14,113,"Tuần 2",14,"#183448","start",600],["r",122.0,91,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,113,"20",15,"#225499","middle",600],["r",278.5,91,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,113,"50",15,"#006760","middle",600]]]],"IM1023-10.1-13":["netve","Ba đơn cùng tới ở mốc 0. Xét theo thứ tự từ trên xuống.",[446,155,[["Mục","Thời lượng xử lý (giờ)"],["A","2"],["B","4"],["C","3"]],[["t",12,21,"Thời lượng xử lý (giờ)",14,"#617884","start",600],["t",12,51,"A",14,"#183448","start",600],["l",115,46,351,46,"#c0cecf",1,"stroke-dasharray=\"3 4\""],["r",115,37,118.0,18,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.5\""],["t",433,51,"2",14,"#006760","end",600],["t",12,87,"B",14,"#183448","start",600],["l",115,82,351,82,"#c0cecf",1,"stroke-dasharray=\"3 4\""],["r",115,73,236.0,18,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.5\""],["t",433,87,"4",14,"#006760","end",600],["t",12,123,"C",14,"#183448","start",600],["l",115,118,351,118,"#c0cecf",1,"stroke-dasharray=\"3 4\""],["r",115,109,177.0,18,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.5\""],["t",433,123,"3",14,"#006760","end",600],["l",115,30,115,133,"#617884",1.25,""]]]],"IM1023-10.2-13":["netve","Mỗi hàng là một việc đã sẵn sàng.",[446,144,[["Việc","Thời lượng p","Mốc hẹn d"],["A",6,7],["B",2,12]],[["t",14,25,"Việc",14,"#617884","start",600],["t",197.25,25,"Thời lượng p",14,"#225499","middle",600],["t",353.75,25,"Mốc hẹn d",14,"#006760","middle",600],["l",10,35,436,35,"#c0cecf",1.5,""],["t",14,65,"A",14,"#183448","start",600],["r",122.0,43,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,65,"6",15,"#225499","middle",600],["r",278.5,43,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,65,"7",15,"#006760","middle",600],["t",14,113,"B",14,"#183448","start",600],["r",122.0,91,150.5,34,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["t",197.25,113,"2",15,"#225499","middle",600],["r",278.5,91,150.5,34,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["t",353.75,113,"12",15,"#006760","middle",600]]]],"IM1023-10.3-13":["netve","Mỗi dòng là một việc trước khi xếp lịch. Hai cột cùng thang đo.",[450,203,[["Việc","Máy 1 (đơn vị)","Máy 2 (đơn vị)"],["A",2,6],["B",5,4],["C",7,1]],[["t",112,23,"Máy 1 (đơn vị)",14,"#225499","middle",600],["t",338,23,"Máy 2 (đơn vị)",14,"#006760","middle",600],["l",12,33,438,33,"#c0cecf",1.5,""],["r",206,45,38,30,"#eff4f4",6,"stroke=\"#c0cecf\" stroke-width=\"1\""],["t",225,65,"A",14,"#183448","middle",600],["r",153.286,50,39.714,20,"#e5edfc",3,"stroke=\"#225499\" stroke-width=\"1.4\""],["t",145.286,65,"2",14,"#225499","end",600],["r",257,50,119.143,20,"#d9efea",3,"stroke=\"#006760\" stroke-width=\"1.4\""],["t",384.143,65,"6",14,"#006760","start",600],["r",206,92,38,30,"#eff4f4",6,"stroke=\"#c0cecf\" stroke-width=\"1\""],["t",225,112,"B",14,"#183448","middle",600],["r",93.714,97,99.286,20,"#e5edfc",3,"stroke=\"#225499\" stroke-width=\"1.4\""],["t",85.714,112,"5",14,"#225499","end",600],["r",257,97,79.429,20,"#d9efea",3,"stroke=\"#006760\" stroke-width=\"1.4\""],["t",344.429,112,"4",14,"#006760","start",600],["r",206,139,38,30,"#eff4f4",6,"stroke=\"#c0cecf\" stroke-width=\"1\""],["t",225,159,"C",14,"#183448","middle",600],["r",54.0,144,139.0,20,"#e5edfc",3,"stroke=\"#225499\" stroke-width=\"1.4\""],["t",46.0,159,"7",14,"#225499","end",600],["r",257,144,19.857,20,"#d9efea",3,"stroke=\"#006760\" stroke-width=\"1.4\""],["t",284.857,159,"1",14,"#006760","start",600]]]],"PH1007-2.1-13":["netve","Hai cửa sổ phóng to từ cùng một thước. Đọc số hiệu vạch ở hàng dưới và vị trí trên hàng trên.",[438,220,[["Cửa sổ","Dữ liệu"],["Thang chính","24 mm là mốc nguyên trước hoặc trùng vạch 0"],["Du xích","k = 17"],["Ghi thêm","Lệch điểm không +0,04 mm"]],[["t",12,19,"Thang chính (mm)",14,"#225499","start",600],["t",425,19,"Du xích 50 khoảng",13,"#006760","end",600],["r",20,33,186,109,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",20,87,186,55,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["l",20,87,206,87,"#183448",2,""],["l",59.5,59,59.5,86,"#225499",1.8,""],["t",59.5,53,"23",12,"#225499","middle",600],["l",103.0,59,103.0,86,"#225499",1.8,""],["t",103.0,53,"24",12,"#225499","middle",600],["l",146.5,59,146.5,86,"#225499",1.8,""],["t",146.5,53,"25",12,"#225499","middle",600],["l",190.0,59,190.0,86,"#225499",1.8,""],["t",190.0,53,"26",12,"#225499","middle",600],["l",117.79,88,117.79,115,"#006760",2,""],["t",117.79,132,"0",12,"#006760","middle",600],["l",160.42,88,160.42,115,"#006760",2,""],["t",160.42,132,"1",12,"#006760","middle",600],["t",113,164,"Quanh vạch 0",13,"#183448","middle",600],["r",232,33,186,109,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",232,87,186,55,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["l",232,87,418,87,"#183448",2,""],["l",270.0,59,270.0,86,"#225499",1.8,""],["t",270.0,53,"40",12,"#225499","middle",600],["l",315.0,59,315.0,86,"#225499",1.8,""],["t",315.0,53,"41",12,"#225499","middle",600],["l",360.0,59,360.0,86,"#225499",1.8,""],["t",360.0,53,"42",12,"#225499","middle",600],["l",405.0,59,405.0,86,"#225499",1.8,""],["t",405.0,53,"43",12,"#225499","middle",600],["l",270.9,88,270.9,115,"#006760",2,""],["t",270.9,132,"16",12,"#006760","middle",600],["l",315.0,88,315.0,115,"#006760",2,""],["t",315.0,132,"17",12,"#006760","middle",600],["l",359.1,88,359.1,115,"#006760",2,""],["t",359.1,132,"18",12,"#006760","middle",600],["l",403.2,88,403.2,115,"#006760",2,""],["t",403.2,132,"19",12,"#006760","middle",600],["t",325,164,"Vùng so vạch",13,"#183448","middle",600],["l",33,177,402,177,"#d2dedf",1.5,""],["t",219,199,"Lệch điểm không +0,04 mm",14,"#a13918","middle",600]]]],"PH1007-5.1-13":["netve","Trục ngang ghi chênh lệch nhiệt độ, không ghi nhiệt độ tuyệt đối.",[424,242,[["Dãy","ΔT (K)","E (mV)"],["E (mV)","0","0,1"],["E (mV)","20","1,1"],["E (mV)","50","2,6"]],[["t",12,18,"E (mV)",13,"#183448","start",600],["t",236,230,"ΔT (K)",13,"#183448","middle",600],["l",68,181.0,400,181.0,"#d8e1df",1.1,"stroke-dasharray=\"4 4\""],["t",60,185.0,"0,1",12,"#183448","end",600],["l",68,130.2,400,130.2,"#d8e1df",1.1,"stroke-dasharray=\"4 4\""],["t",60,134.2,"1,1",12,"#183448","end",600],["l",68,54.0,400,54.0,"#d8e1df",1.1,"stroke-dasharray=\"4 4\""],["t",60,58.0,"2,6",12,"#183448","end",600],["l",82.0,40,82.0,187,"#d8e1df",1.1,"stroke-dasharray=\"4 4\""],["t",82.0,202,"0",12,"#183448","middle",600],["l",202.8,40,202.8,187,"#d8e1df",1.1,"stroke-dasharray=\"4 4\""],["t",202.8,202,"20",12,"#183448","middle",600],["l",384.0,40,384.0,187,"#d8e1df",1.1,"stroke-dasharray=\"4 4\""],["t",384.0,202,"50",12,"#183448","middle",600],["l",68,187,399.85,187.0,"#183448",1.5,""],["p","M403 187 L396.0 183.43 L396.0 190.57 Z","#183448","#183448",1,""],["l",68,187,68.0,37.15,"#183448",1.5,""],["p","M68 34 L64.43 41.0 L71.57 41.0 Z","#183448","#183448",1,""],["p","M82.0 181.0 L202.8 130.2 L384.0 54.0","none","#006760",2.25,""],["d",82.0,181.0,4.5,"#006760","stroke=\"#fffefa\" stroke-width=\"0.7\""],["d",202.8,130.2,4.5,"#006760","stroke=\"#fffefa\" stroke-width=\"0.7\""],["d",384.0,54.0,4.5,"#006760","stroke=\"#fffefa\" stroke-width=\"0.7\""]]]],"PH1007-5.2-13":["netve","Ghi riêng chỉ thị, bước cuối và phần thông số của thiết bị.",[403,161,[["Chỉ thị","Bước (mV)","Thông số"],["60,0 mV","0,1","±(0,5% số đọc + 3 số đếm)"]],[["r",11,11,381,139,"#e4eced",12,"stroke=\"#225499\" stroke-width=\"1\""],["r",26,26,193,68,"#183448",6,"stroke=\"none\" stroke-width=\"1\""],["t",122,71,"60,0 mV",25,"#e0f5c3","middle",600],["t",303,48,"Bước cuối",13,"#225499","middle",600],["t",303,78,"0,1 mV",18,"#183448","middle",600],["t",199,131,"±(0,5% số đọc + 3 số đếm)",14,"#006760","middle",600]]]],"PH1007-6.1-13":["netve","Hình chỉ vẽ một số đại lượng đã cho. Hãy xét đủ các lực khi giải. Độ dài mũi tên không biểu diễn độ lớn.",[388,201,[["Chủ thể","Nhãn"],["Trọng lượng","30 mN"],["Lực nổi","12 mN"],["Chuyển động","Xuống"]],[["r",81,14,219,171,"#e5edfc",3,"stroke=\"none\" stroke-width=\"1\""],["p","M81 5 L81 185 L300 185 L300 5","none","#225499",2,""],["d",190,99,32,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",181,87,8,"#fffefa","stroke=\"none\" stroke-width=\"1\""],["l",190,67,190.0,27.05,"#006760",2.3,""],["p","M190 23 L185.41 32.0 L194.59 32.0 Z","#006760","#006760",1,""],["t",202,41,"12 mN",13,"#006760","start",600],["l",190,131,190.0,168.95,"#a13918",2.3,""],["p","M190 173 L194.59 164.0 L185.41 164.0 Z","#a13918","#a13918",1,""],["t",202,158,"30 mN",13,"#a13918","start",600],["l",39,51,39.0,139.85,"#225499",2.4,""],["p","M39 143 L42.57 136.0 L35.43 136.0 Z","#225499","#225499",1,""],["t",39,168,"Xuống",13,"#225499","middle",600]]]],"PH1007-10.1-13":["netve","Trục tăng từ trái qua phải. Nét đứng qua O chỉ vị trí kính mỏng, các khoảng không theo tỷ lệ.",[422,198,[["Vật","Ảnh dùng trong sơ đồ","Tiêu cự"],["30 cm","60 cm","Chưa cho"]],[["l",16,94,399.85,94.0,"#183448",1.5,""],["p","M403 94 L396.0 90.43 L396.0 97.57 Z","#183448","#183448",1,""],["l",207,42,207,146,"#225499",2.7,""],["l",45,94,45.0,56.05,"#006760",3,""],["p","M45 52 L40.41 61.0 L49.59 61.0 Z","#006760","#006760",1,""],["t",189,113,"O",13,"#225499","middle",600],["l",45,165,204.75,165.0,"#006760",1.15,""],["p","M207 165 L202.0 162.45 L202.0 167.55 Z","#006760","#006760",1,""],["l",207,165,47.25,165.0,"#006760",1.15,""],["p","M45 165 L50.0 167.55 L50.0 162.45 Z","#006760","#006760",1,""],["l",45,159,45,171,"#006760",1.5,""],["l",207,159,207,171,"#006760",1.5,""],["t",126.0,157,"30 cm",13,"#006760","middle",600],["l",363,38,363,144,"#65447e",1.5,"stroke-dasharray=\"3 4\""],["l",207,165,360.75,165.0,"#65447e",1.15,""],["p","M363 165 L358.0 162.45 L358.0 167.55 Z","#65447e","#65447e",1,""],["l",363,165,209.25,165.0,"#65447e",1.15,""],["p","M207 165 L212.0 167.55 L212.0 162.45 Z","#65447e","#65447e",1,""],["l",207,159,207,171,"#65447e",1.5,""],["l",363,159,363,171,"#65447e",1.5,""],["t",285.0,157,"60 cm",13,"#65447e","middle",600],["t",363,27,"Ảnh thật",13,"#65447e","middle",600]]]],"SP1007-2.6-12":["netve","Một người thực hiện hai hành vi",[474,111,[["Thời điểm","Thông tin"],["Trước","Không làm X vì có điều cấm"],["Sau","Chọn khiếu nại một quyết định"]],[["l",10,41,462.85,41.0,"#183448",1.8,""],["p","M466 41 L459.0 37.43 L459.0 44.57 Z","#183448","#183448",1,""],["t",121.5,22,"Trước",14,"#225499","middle",600],["d",121.5,41,7,"#e5edfc","stroke=\"#225499\" stroke-width=\"2\""],["r",10.0,55,223.0,49,"#e5edfc",6,"stroke=\"none\" stroke-width=\"1\""],["t",121.5,75.12,"Không làm X",14,"#225499","middle",600],["t",121.5,93.12,"vì có điều cấm",14,"#225499","middle",600],["t",352.5,22,"Sau",14,"#006760","middle",600],["d",352.5,41,7,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["r",241.0,55,223.0,49,"#d9efea",6,"stroke=\"none\" stroke-width=\"1\""],["t",352.5,75.12,"Chọn khiếu nại",14,"#006760","middle",600],["t",352.5,93.12,"một quyết định",14,"#006760","middle",600]]]],"SP1007-3.1-12":["netve","Hai việc của một cơ quan trong cùng ngày",[458,157,[["Nhánh","Dữ kiện"],["Chung","Cùng một cơ quan"],["Bên trái","Đối với A Ra quyết định xử phạt"],["Bên phải","Đối với B Ký hợp đồng thuê hội trường"]],[["r",8,7,442,45,"#e9eff1",7,"stroke=\"none\" stroke-width=\"1\""],["p","M20 23 L36 14 L52 23 Z","#fffefa","#183448",1.8,""],["r",24,26,4,12,"#fffefa",0,"stroke=\"#183448\" stroke-width=\"1.7\""],["r",34,26,4,12,"#fffefa",0,"stroke=\"#183448\" stroke-width=\"1.7\""],["r",44,26,4,12,"#fffefa",0,"stroke=\"#183448\" stroke-width=\"1.7\""],["l",21,41,51,41,"#183448",2.5,""],["t",247.0,33.95,"Cùng một cơ quan",15,"#183448","middle",600],["l",114.5,64,343.5,64,"#183448",1.7,""],["l",229.0,52,229.0,64,"#183448",1.7,""],["l",114.5,64,114.5,75.3,"#183448",1.7,""],["p","M114.5 78 L117.56 72.0 L111.44 72.0 Z","#183448","#183448",1,""],["r",8.0,80,213.0,69,"#e5edfc",7,"stroke=\"none\" stroke-width=\"1\""],["r",23.0,100,20,27,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",28.0,106,39.0,106,"#225499",2,""],["l",28.0,112,39.0,112,"#225499",2,""],["d",40.0,122,5,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.7\""],["l",27.0,119,33.0,119,"#225499",2,""],["t",133.5,100.62,"Đối với A",14,"#225499","middle",600],["t",133.5,118.62,"Ra quyết định",14,"#225499","middle",600],["t",133.5,136.62,"xử phạt",14,"#225499","middle",600],["l",343.5,64,343.5,75.3,"#183448",1.7,""],["p","M343.5 78 L346.56 72.0 L340.44 72.0 Z","#183448","#183448",1,""],["r",237.0,80,213.0,69,"#d9efea",7,"stroke=\"none\" stroke-width=\"1\""],["r",250.0,101,21,26,"#fffefa",2,"stroke=\"#006760\" stroke-width=\"1.7\""],["l",254.0,106,266.0,106,"#006760",2,""],["l",254.0,112,263.0,112,"#006760",2,""],["p","M258.0 122 L260.0 117 L273.0 104 L277.0 108 L264.0 121 Z","#d9efea","#006760",1.8,""],["t",362.5,100.62,"Đối với B",14,"#006760","middle",600],["t",362.5,118.62,"Ký hợp đồng",14,"#006760","middle",600],["t",362.5,136.62,"thuê hội trường",14,"#006760","middle",600]]]],"SP1007-3.6-12":["netve","Người bị thiệt hại có lỗi gây ra 25% tổng thiệt hại",[470,105,[["Khoản","Đoạn","Ghi chú"],["Phần gây ra","1","25%"],["Phần gây ra","2","Phần còn lại"]],[["t",235.0,22,"Tổng thiệt hại 20 triệu đồng",14,"#183448","middle",600],["t",9,63.62,"Phần gây ra",14,"#183448","start",600],["r",119,40,81.75,38,"#e5edfc",4,"stroke=\"#225499\" stroke-width=\"1.2\""],["t",160.375,63.62,"25%",14,"#225499","middle",600],["r",203.75,40,251.25,38,"#d9efea",4,"stroke=\"#006760\" stroke-width=\"1.2\""],["t",329.875,63.62,"Phần còn lại",14,"#006760","middle",600]]]],"SP1007-3.7-12":["netve","Đặt ba khoản vào đúng vị trí",[454,165,[["Trường","Phiếu kiểm kê di sản"],["Khối chung","1,2 tỷ đồng, phần người mất 50%"],["Tài sản riêng","200 triệu đồng"],["Nghĩa vụ","80 triệu đồng"]],[["r",19,11,422,147,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",12,6,422,147,"#fffefa",6,"stroke=\"#225499\" stroke-width=\"1.5\""],["r",13,7,420,35,"#e5edfc",6,"stroke=\"none\" stroke-width=\"1\""],["r",29,10,20,27,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",34,16,45,16,"#225499",2,""],["l",34,22,45,22,"#225499",2,""],["d",46,32,5,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.7\""],["l",33,29,39,29,"#225499",2,""],["t",69,29,"Phiếu kiểm kê di sản",15,"#225499","start",600],["t",31,65,"Khối chung",14,"#006760","start",600],["t",169,65,"1,2 tỷ đồng, phần người mất 50%",14,"#183448","start",600],["l",29,75,418,75,"#b5cbc9",1.3,"stroke-dasharray=\"3 3\""],["t",31,100,"Tài sản riêng",14,"#006760","start",600],["t",169,100,"200 triệu đồng",14,"#183448","start",600],["l",29,110,418,110,"#b5cbc9",1.3,"stroke-dasharray=\"3 3\""],["t",31,135,"Nghĩa vụ",14,"#006760","start",600],["t",169,135,"80 triệu đồng",14,"#183448","start",600]]]],"SP1007-3.8-12":["netve","Các thành viên trong gia đình ông X",[480,198,[["Vị trí","Dữ kiện"],["Người để lại di sản","Ông X • 900 triệu"],["Vợ hoặc chồng","Vợ ông X"],["Con","Con A còn sống"],["Con","Con B mất trước"],["Cháu của ông X qua B","Con thứ nhất của B"],["Cháu của ông X qua B","Con thứ hai của B"]],[["r",26.4,7.0,235.2,34,"#e9eff1",6,"stroke=\"#183448\" stroke-width=\"1.15\""],["t",144.0,28.62,"Ông X • 900 triệu",14,"#183448","middle",600],["l",261.6,24,312.0,24,"#183448",1.9,"stroke-dasharray=\"5 3\""],["r",307.2,7.0,134.4,34,"#f0e5f7",6,"stroke=\"#65447e\" stroke-width=\"1.15\""],["t",374.4,28.62,"Vợ ông X",14,"#65447e","middle",600],["l",144.0,41,144.0,56,"#183448",1.6,""],["l",125.0,56,355.0,56,"#183448",1.6,""],["l",125.0,56,125.0,68,"#183448",1.6,""],["r",14.0,68,222.0,46,"#d9efea",6,"stroke=\"#006760\" stroke-width=\"1\""],["t",125.0,86.62,"Con A",14,"#006760","middle",600],["t",125.0,104.62,"còn sống",14,"#006760","middle",600],["l",355.0,56,355.0,68,"#183448",1.6,""],["r",244.0,68,222.0,46,"#e5edfc",6,"stroke=\"#225499\" stroke-width=\"1\""],["t",355.0,86.62,"Con B",14,"#225499","middle",600],["t",355.0,104.62,"mất trước",14,"#225499","middle",600],["l",355.0,114,355.0,134,"#225499",1.6,""],["l",125.0,134,355.0,134,"#225499",1.6,""],["l",125.0,134,125.0,147,"#225499",1.6,""],["r",14.0,147,222.0,42,"#e5edfc",5,"stroke=\"#225499\" stroke-width=\"1.3\""],["t",125.0,172.62,"Con thứ nhất của B",14,"#225499","middle",600],["l",355.0,134,355.0,147,"#225499",1.6,""],["r",244.0,147,222.0,42,"#e5edfc",5,"stroke=\"#225499\" stroke-width=\"1.3\""],["t",355.0,172.62,"Con thứ hai của B",14,"#225499","middle",600]]]],"SP1007-3.9-12":["netve","Chỉ xét phần được bảo vệ của người vợ",[454,165,[["Trường","Di sản ròng 900 triệu đồng"],["Nếu theo luật","Đúng 3 suất"],["Theo di chúc","Vợ nhận 80 triệu đồng"],["Khoản khác","Không có"]],[["r",19,11,422,147,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",12,6,422,147,"#fffefa",6,"stroke=\"#225499\" stroke-width=\"1.5\""],["r",13,7,420,35,"#e5edfc",6,"stroke=\"none\" stroke-width=\"1\""],["r",29,10,20,27,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",34,16,45,16,"#225499",2,""],["l",34,22,45,22,"#225499",2,""],["d",46,32,5,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.7\""],["l",33,29,39,29,"#225499",2,""],["t",69,29,"Di sản ròng 900 triệu đồng",15,"#225499","start",600],["t",31,65,"Nếu theo luật",14,"#006760","start",600],["t",169,65,"Đúng 3 suất",14,"#183448","start",600],["l",29,75,418,75,"#b5cbc9",1.3,"stroke-dasharray=\"3 3\""],["t",31,100,"Theo di chúc",14,"#006760","start",600],["t",169,100,"Vợ nhận 80 triệu đồng",14,"#183448","start",600],["l",29,110,418,110,"#b5cbc9",1.3,"stroke-dasharray=\"3 3\""],["t",31,135,"Khoản khác",14,"#006760","start",600],["t",169,135,"Không có",14,"#183448","start",600]]]],"SP1007-4.1-12":["netve","Đối chiếu tên hợp đồng và việc đang làm",[458,157,[["Nhánh","Dữ kiện"],["Chung","Tên ghi trên hợp đồng • Dịch vụ"],["Bên trái","Làm việc được trả lương"],["Bên phải","Chịu điều hành và giám sát"]],[["r",8,7,442,45,"#e9eff1",7,"stroke=\"none\" stroke-width=\"1\""],["r",26,15,20,27,"#fffefa",2,"stroke=\"#183448\" stroke-width=\"1.7\""],["l",31,21,42,21,"#183448",2,""],["l",31,27,42,27,"#183448",2,""],["d",43,37,5,"#e9eff1","stroke=\"#183448\" stroke-width=\"1.7\""],["l",30,34,36,34,"#183448",2,""],["t",247.0,33.95,"Tên ghi trên hợp đồng • Dịch vụ",15,"#183448","middle",600],["l",114.5,64,343.5,64,"#183448",1.7,""],["l",229.0,52,229.0,64,"#183448",1.7,""],["l",114.5,64,114.5,75.3,"#183448",1.7,""],["p","M114.5 78 L117.56 72.0 L111.44 72.0 Z","#183448","#183448",1,""],["r",8.0,80,213.0,69,"#e5edfc",7,"stroke=\"none\" stroke-width=\"1\""],["o",27.0,117,8,4,"#fffefa","#225499",1.5],["o",27.0,112,8,4,"#fffefa","#225499",1.5],["o",27.0,107,8,4,"#fffefa","#225499",1.5],["o",39.0,122,8,4,"#fffefa","#225499",1.5],["o",39.0,117,8,4,"#fffefa","#225499",1.5],["t",133.5,109.62,"Làm việc",14,"#225499","middle",600],["t",133.5,127.62,"được trả lương",14,"#225499","middle",600],["l",343.5,64,343.5,75.3,"#183448",1.7,""],["p","M343.5 78 L346.56 72.0 L340.44 72.0 Z","#183448","#183448",1,""],["r",237.0,80,213.0,69,"#d9efea",7,"stroke=\"none\" stroke-width=\"1\""],["d",259.0,111,10,"#fffefa","stroke=\"#006760\" stroke-width=\"1.7\""],["l",266.0,118,275.0,127,"#006760",3.5,""],["l",253.0,110,265.0,110,"#006760",1.6,""],["l",253.0,114,259.0,114,"#006760",1.6,""],["t",362.5,109.62,"Chịu điều hành",14,"#006760","middle",600],["t",362.5,127.62,"và giám sát",14,"#006760","middle",600]]]],"SP1007-4.7-12":["netve","Công ty đã áp dụng hai biện pháp cùng lúc",[458,157,[["Nhánh","Dữ kiện"],["Chung","Cùng một hành vi vi phạm kỷ luật"],["Bên trái","Khiển trách"],["Bên phải","Kéo dài thời hạn nâng lương"]],[["r",8,7,442,45,"#e9eff1",7,"stroke=\"none\" stroke-width=\"1\""],["r",26,15,20,27,"#fffefa",2,"stroke=\"#183448\" stroke-width=\"1.7\""],["l",31,21,42,21,"#183448",2,""],["l",31,27,42,27,"#183448",2,""],["d",43,37,5,"#e9eff1","stroke=\"#183448\" stroke-width=\"1.7\""],["l",30,34,36,34,"#183448",2,""],["t",247.0,33.95,"Cùng một hành vi vi phạm kỷ luật",15,"#183448","middle",600],["l",114.5,64,343.5,64,"#183448",1.7,""],["l",229.0,52,229.0,64,"#183448",1.7,""],["l",114.5,64,114.5,75.3,"#183448",1.7,""],["p","M114.5 78 L117.56 72.0 L111.44 72.0 Z","#183448","#183448",1,""],["r",8.0,80,213.0,69,"#e5edfc",7,"stroke=\"none\" stroke-width=\"1\""],["o",33.0,114,14,10,"#fffefa","#225499",1.8],["d",26.0,114,1.2,"#225499","stroke=\"#225499\" stroke-width=\"1.7\""],["d",33.0,114,1.2,"#225499","stroke=\"#225499\" stroke-width=\"1.7\""],["d",40.0,114,1.2,"#225499","stroke=\"#225499\" stroke-width=\"1.7\""],["p","M24.0 122 L23.0 128 L30.0 124","#fffefa","#225499",1.8,""],["t",133.5,118.62,"Khiển trách",14,"#225499","middle",600],["l",343.5,64,343.5,75.3,"#183448",1.7,""],["p","M343.5 78 L346.56 72.0 L340.44 72.0 Z","#183448","#183448",1,""],["r",237.0,80,213.0,69,"#d9efea",7,"stroke=\"none\" stroke-width=\"1\""],["r",249.0,102,26,24,"#fffefa",2,"stroke=\"#006760\" stroke-width=\"1.7\""],["l",250.0,109,274.0,109,"#006760",2,""],["l",255.0,99,255.0,104,"#006760",2,""],["l",269.0,99,269.0,104,"#006760",2,""],["d",255.0,114,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["d",255.0,120,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["d",262.0,114,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["d",262.0,120,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["d",269.0,114,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["d",269.0,120,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["t",362.5,109.62,"Kéo dài thời hạn",14,"#006760","middle",600],["t",362.5,127.62,"nâng lương",14,"#006760","middle",600]]]],"SP1007-5.1-12":["netve","Hai tài liệu cần đối chiếu về án treo",[466,136,[["Tài liệu","Phiên bản","Vị trí"],["Bài giảng","BLHS 2015","Điều 65"],["Văn bản mới","BLHS 2026","Cần tra lại"]],[["t",81.5,22,"Tài liệu",14,"#183448","middle",600],["t",229.75,22,"Phiên bản",14,"#183448","middle",600],["t",381.25,22,"Vị trí",14,"#183448","middle",600],["r",9,34,141,43,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["p","M16 45.5 L24 43.5 L30 46.5 L30 67.5 L24 64.5 L16 66.5 Z","#fffefa","#006760",1.8,""],["p","M44 45.5 L36 43.5 L30 46.5 L30 67.5 L36 64.5 L44 66.5 Z","#fffefa","#006760",1.8,""],["t",99.5,60.12,"Bài giảng",14,"#006760","middle",600],["r",154.0,34,147.5,43,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",227.75,60.12,"BLHS 2015",14,"#183448","middle",600],["r",305.5,34,147.5,43,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",379.25,60.12,"Điều 65",14,"#183448","middle",600],["r",9,81,141,43,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",20,88.5,20,27,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",25,94.5,36,94.5,"#225499",2,""],["l",25,100.5,36,100.5,"#225499",2,""],["d",37,110.5,5,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.7\""],["l",24,107.5,30,107.5,"#225499",2,""],["t",99.5,107.12,"Văn bản mới",14,"#225499","middle",600],["r",154.0,81,147.5,43,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",227.75,107.12,"BLHS 2026",14,"#183448","middle",600],["r",305.5,81,147.5,43,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",379.25,107.12,"Cần tra lại",14,"#183448","middle",600]]]],"SP1007-5.3-12":["netve","Cùng không mong muốn hậu quả",[466,138,[["Người","Dự liệu","Thái độ"],["A","Thấy trước khả năng xảy ra","Có ý thức để mặc"],["B","Thấy trước khả năng xảy ra","Tin có thể ngăn được"]],[["t",71.0,22,"Người",14,"#183448","middle",600],["t",214.0,22,"Dự liệu",14,"#183448","middle",600],["t",376.0,22,"Thái độ",14,"#183448","middle",600],["r",9,34,120,44,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["o",30,62.0,7,5,"#fffefa","#006760",1.7],["d",30,52.0,4.8,"#fffefa","stroke=\"#006760\" stroke-width=\"1.7\""],["t",89.0,60.62,"A",14,"#006760","middle",600],["r",133.0,34,158.0,44,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",212.0,51.62,"Thấy trước",14,"#183448","middle",600],["t",212.0,69.62,"khả năng xảy ra",14,"#183448","middle",600],["r",295.0,34,158.0,44,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",374.0,51.62,"Có ý thức",14,"#183448","middle",600],["t",374.0,69.62,"để mặc",14,"#183448","middle",600],["r",9,82,120,44,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["o",30,110.0,7,5,"#fffefa","#225499",1.7],["d",30,100.0,4.8,"#fffefa","stroke=\"#225499\" stroke-width=\"1.7\""],["t",89.0,108.62,"B",14,"#225499","middle",600],["r",133.0,82,158.0,44,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",212.0,99.62,"Thấy trước",14,"#183448","middle",600],["t",212.0,117.62,"khả năng xảy ra",14,"#183448","middle",600],["r",295.0,82,158.0,44,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",374.0,99.62,"Tin có thể",14,"#183448","middle",600],["t",374.0,117.62,"ngăn được",14,"#183448","middle",600]]]],"SP1007-5.4-12":["netve","Mốc trong khung và bản án",[456,150,[["Loại mốc","Năm tù"],["Thấp nhất","3"],["Tòa tuyên","4"],["Cao nhất","10"]],[["t",228,22,"Khoản áp dụng từ 3 đến 10 năm tù",15,"#183448","middle",600],["l",28,72,28,84,"#183448",1.5,""],["t",28,102,"0",14,"#183448","middle",600],["l",68,72,68,84,"#183448",1.5,""],["t",68,102,"1",14,"#183448","middle",600],["l",108,72,108,84,"#183448",1.5,""],["t",108,102,"2",14,"#183448","middle",600],["l",148,72,148,84,"#183448",1.5,""],["t",148,102,"3",14,"#183448","middle",600],["l",188,72,188,84,"#183448",1.5,""],["t",188,102,"4",14,"#183448","middle",600],["l",228,72,228,84,"#183448",1.5,""],["t",228,102,"5",14,"#183448","middle",600],["l",268,72,268,84,"#183448",1.5,""],["t",268,102,"6",14,"#183448","middle",600],["l",308,72,308,84,"#183448",1.5,""],["t",308,102,"7",14,"#183448","middle",600],["l",348,72,348,84,"#183448",1.5,""],["t",348,102,"8",14,"#183448","middle",600],["l",388,72,388,84,"#183448",1.5,""],["t",388,102,"9",14,"#183448","middle",600],["l",428,72,428,84,"#183448",1.5,""],["t",428,102,"10",14,"#183448","middle",600],["l",28,72,428,72,"#183448",2,""],["l",148,72,428,72,"#006760",7,""],["d",148,72,5,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["d",428,72,5,"#d9efea","stroke=\"#006760\" stroke-width=\"2\""],["t",188,49,"Tòa tuyên 4 năm",14,"#225499","middle",600],["l",188,53,188.0,65.85,"#225499",2,""],["p","M188 69 L191.57 62.0 L184.43 62.0 Z","#225499","#225499",1,""],["t",228,133,"Năm tù",14,"#183448","middle",600]]]],"SP1007-5.7-12":["netve","Dữ liệu đều ghi theo ngày",[466,137,[["Hình phạt","Độ dài"],["Cải tạo không giam giữ","270 ngày"],["Tù có thời hạn","180 ngày"]],[["t",123.5,22,"Hình phạt",14,"#183448","middle",600],["t",347.5,22,"Độ dài",14,"#183448","middle",600],["r",9,34,225,44,"#d9efea",5,"stroke=\"none\" stroke-width=\"1\""],["r",17,44.0,26,24,"#fffefa",2,"stroke=\"#006760\" stroke-width=\"1.7\""],["l",18,51.0,42,51.0,"#006760",2,""],["l",23,41.0,23,46.0,"#006760",2,""],["l",37,41.0,37,46.0,"#006760",2,""],["d",23,56.0,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["d",23,62.0,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["d",30,56.0,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["d",30,62.0,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["d",37,56.0,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["d",37,62.0,1,"#006760","stroke=\"#006760\" stroke-width=\"1.7\""],["t",141.5,51.62,"Cải tạo không",14,"#006760","middle",600],["t",141.5,69.62,"giam giữ",14,"#006760","middle",600],["r",238.0,34,215.0,44,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",345.5,60.62,"270 ngày",14,"#183448","middle",600],["r",9,82,225,43,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",17,91.5,26,24,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",18,98.5,42,98.5,"#225499",2,""],["l",23,88.5,23,93.5,"#225499",2,""],["l",37,88.5,37,93.5,"#225499",2,""],["d",23,103.5,1,"#225499","stroke=\"#225499\" stroke-width=\"1.7\""],["d",23,109.5,1,"#225499","stroke=\"#225499\" stroke-width=\"1.7\""],["d",30,103.5,1,"#225499","stroke=\"#225499\" stroke-width=\"1.7\""],["d",30,109.5,1,"#225499","stroke=\"#225499\" stroke-width=\"1.7\""],["d",37,103.5,1,"#225499","stroke=\"#225499\" stroke-width=\"1.7\""],["d",37,109.5,1,"#225499","stroke=\"#225499\" stroke-width=\"1.7\""],["t",141.5,108.12,"Tù có thời hạn",14,"#225499","middle",600],["r",238.0,82,215.0,43,"#eef3f4",4,"stroke=\"none\" stroke-width=\"1\""],["t",345.5,108.12,"180 ngày",14,"#183448","middle",600]]]],"SP1007-5.8-12":["netve","Phạm vi thông tin có trong hồ sơ",[454,165,[["Trường","Hồ sơ khoản vay"],["Căn cứ","Hợp đồng vay hợp pháp"],["Đến hạn","Có số tiền đến hạn"],["Tình trạng","Thông báo chưa thanh toán"]],[["r",19,11,422,147,"#e5edfc",5,"stroke=\"none\" stroke-width=\"1\""],["r",12,6,422,147,"#fffefa",6,"stroke=\"#225499\" stroke-width=\"1.5\""],["r",13,7,420,35,"#e5edfc",6,"stroke=\"none\" stroke-width=\"1\""],["r",29,10,20,27,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",34,16,45,16,"#225499",2,""],["l",34,22,45,22,"#225499",2,""],["d",46,32,5,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.7\""],["l",33,29,39,29,"#225499",2,""],["t",69,29,"Hồ sơ khoản vay",15,"#225499","start",600],["t",31,65,"Căn cứ",14,"#006760","start",600],["t",169,65,"Hợp đồng vay hợp pháp",14,"#183448","start",600],["l",29,75,418,75,"#b5cbc9",1.3,"stroke-dasharray=\"3 3\""],["t",31,100,"Đến hạn",14,"#006760","start",600],["t",169,100,"Có số tiền đến hạn",14,"#183448","start",600],["l",29,110,418,110,"#b5cbc9",1.3,"stroke-dasharray=\"3 3\""],["t",31,135,"Tình trạng",14,"#006760","start",600],["t",169,135,"Thông báo chưa thanh toán",14,"#183448","start",600]]]],"SP1007-5.9-12":["netve","Theo dõi trạng thái pháp lý của một người",[476,118,[["Mốc","Dữ kiện"],["1","Khởi tố"],["2","Quyết định đưa ra xét xử"],["3","Chưa có bản án kết tội có hiệu lực"]],[["r",12.5,7,139.0,104,"#d9efea",8,"stroke=\"none\" stroke-width=\"1\""],["r",72.0,18,20,27,"#fffefa",2,"stroke=\"#006760\" stroke-width=\"1.7\""],["l",77.0,24,88.0,24,"#006760",2,""],["l",77.0,30,88.0,30,"#006760",2,""],["d",89.0,40,5,"#d9efea","stroke=\"#006760\" stroke-width=\"1.7\""],["l",76.0,37,82.0,37,"#006760",2,""],["t",82.0,82.62,"Khởi tố",14,"#006760","middle",600],["l",149.0,32,163.3,32.0,"#183448",1.7,""],["p","M166.0 32 L160.0 28.94 L160.0 35.06 Z","#183448","#183448",1,""],["r",168.5,7,139.0,104,"#e5edfc",8,"stroke=\"none\" stroke-width=\"1\""],["p","M222.0 26 L238.0 17 L254.0 26 Z","#fffefa","#225499",1.8,""],["r",226.0,29,4,12,"#fffefa",0,"stroke=\"#225499\" stroke-width=\"1.7\""],["r",236.0,29,4,12,"#fffefa",0,"stroke=\"#225499\" stroke-width=\"1.7\""],["r",246.0,29,4,12,"#fffefa",0,"stroke=\"#225499\" stroke-width=\"1.7\""],["l",223.0,44,253.0,44,"#225499",2.5,""],["t",238.0,73.62,"Quyết định",14,"#225499","middle",600],["t",238.0,91.62,"đưa ra xét xử",14,"#225499","middle",600],["l",305.0,32,319.3,32.0,"#183448",1.7,""],["p","M322.0 32 L316.0 28.94 L316.0 35.06 Z","#183448","#183448",1,""],["r",324.5,7,139.0,104,"#f0e5f7",8,"stroke=\"none\" stroke-width=\"1\""],["d",391.0,29,10,"#fffefa","stroke=\"#65447e\" stroke-width=\"1.7\""],["l",398.0,36,407.0,45,"#65447e",3.5,""],["l",385.0,28,397.0,28,"#65447e",1.6,""],["l",385.0,32,391.0,32,"#65447e",1.6,""],["t",394.0,73.62,"Chưa có bản án",14,"#65447e","middle",600],["t",394.0,91.62,"kết tội có hiệu lực",14,"#65447e","middle",600]]]],"SP1035-3.1-13":["netve","Hai cách dùng một cụm từ trong bài viết",[488,158,[["Dữ kiện chung","“Xã hội cộng sản chủ nghĩa”"],["Nhánh 1","Chỉ toàn bộ hình thái"],["Nhánh 2","Chỉ riêng giai đoạn cao"]],[["r",10,8,468,43,"#e8eff2",7,"stroke=\"#183448\" stroke-width=\"1\""],["t",244.0,34.6,"“Xã hội cộng sản chủ nghĩa”",15,"#183448","middle",600],["l",244.0,51,244.0,64,"#183448",1.6,""],["l",124.0,64,364.0,64,"#183448",1.6,""],["l",124.0,64,124.0,78,"#183448",1.6,""],["r",10.0,78,228.0,70,"#e5edfc",8,"stroke=\"#225499\" stroke-width=\"1.15\""],["r",118.0,90,20,25,"#e5edfc",2,"stroke=\"#225499\" stroke-width=\"1.55\""],["r",112.0,88,22,26,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.55\""],["l",117.0,93,126.0,93,"#225499",2,""],["l",117.0,99,130.0,99,"#225499",1.35,""],["l",117.0,104,130.0,104,"#225499",1.35,""],["l",117.0,109,126.0,109,"#225499",1.35,""],["t",124.0,140.43,"Chỉ toàn bộ hình thái",14.5,"#225499","middle",600],["l",364.0,64,364.0,78,"#183448",1.6,""],["r",250.0,78,228.0,70,"#d9efea",8,"stroke=\"#006760\" stroke-width=\"1.15\""],["r",352.0,88,24,26,"#fffefa",2,"stroke=\"#006760\" stroke-width=\"1.55\""],["l",357.0,93,366.0,93,"#006760",2,""],["l",357.0,99,370.0,99,"#006760",1.35,""],["l",357.0,104,370.0,104,"#006760",1.35,""],["l",357.0,109,366.0,109,"#006760",1.35,""],["d",372.0,110,5,"#d9efea","stroke=\"#006760\" stroke-width=\"1.3\""],["t",364.0,140.43,"Chỉ riêng giai đoạn cao",14.5,"#006760","middle",600]]]],"SP1035-3.3-13":["netve","Hai mặt được quan sát tại xưởng",[490,170,[["Thông tin","Một xưởng thuộc hợp tác xã"],["Quyền sở hữu","Thay đổi"],["Định kiến giới","Vẫn còn"]],[["t",245.0,29.1,"Một xưởng thuộc hợp tác xã",15,"#183448","middle",600],["r",10,46,470,52,"#e5edfc",7,"stroke=\"none\" stroke-width=\"1\""],["r",23,59,24,26,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.55\""],["l",28,64,37,64,"#225499",2,""],["l",28,70,41,70,"#225499",1.35,""],["l",28,75,41,75,"#225499",1.35,""],["l",28,80,37,80,"#225499",1.35,""],["d",43,81,5,"#e5edfc","stroke=\"#225499\" stroke-width=\"1.3\""],["t",61,76.93,"Quyền sở hữu",14.5,"#183448","start",600],["t",399,76.93,"Thay đổi",14.5,"#225499","middle",600],["r",10,105,470,52,"#d9efea",7,"stroke=\"none\" stroke-width=\"1\""],["r",20,119,30,20,"#fffefa",4,"stroke=\"#006760\" stroke-width=\"1.55\""],["p","M28 139 L29 145 L36 139 Z","#fffefa","#006760",1.65,""],["d",27,129,1.5,"#006760","stroke=\"#006760\" stroke-width=\"1.3\""],["d",35,129,1.5,"#006760","stroke=\"#006760\" stroke-width=\"1.3\""],["d",43,129,1.5,"#006760","stroke=\"#006760\" stroke-width=\"1.3\""],["t",61,135.93,"Định kiến giới",14.5,"#183448","start",600],["t",399,135.93,"Vẫn còn",14.5,"#006760","middle",600]]]],"SP1035-4.1-13":["netve","Thứ tự các khâu trong cuộc họp của lớp",[490,117,[["Thứ tự trong đề","Dữ kiện"],[1,"Mọi người được phát biểu"],[2,"Bỏ phiếu"],[3,"Gửi tài liệu"]],[["r",10.0,9,137.333,99,"#e5edfc",8,"stroke=\"#225499\" stroke-width=\"1\""],["r",63.667,22,30,20,"#fffefa",4,"stroke=\"#225499\" stroke-width=\"1.55\""],["p","M71.667 42 L72.667 48 L79.667 42 Z","#fffefa","#225499",1.65,""],["d",70.667,32,1.5,"#225499","stroke=\"#225499\" stroke-width=\"1.3\""],["d",78.667,32,1.5,"#225499","stroke=\"#225499\" stroke-width=\"1.3\""],["d",86.667,32,1.5,"#225499","stroke=\"#225499\" stroke-width=\"1.3\""],["t",78.667,77.68,"Mọi người được",14.5,"#225499","middle",600],["t",78.667,96.18,"phát biểu",14.5,"#225499","middle",600],["l",150.333,58.5,169.633,58.5,"#183448",1.65,""],["p","M172.333 58.5 L166.333 55.44 L166.333 61.56 Z","#183448","#183448",1,""],["r",176.333,9,137.333,99,"#d9efea",8,"stroke=\"#006760\" stroke-width=\"1\""],["r",232.0,32,26,15,"#d9efea",1,"stroke=\"#006760\" stroke-width=\"1.55\""],["l",237.0,37,253.0,37,"#006760",2.2,""],["p","M238.0 21 L252.0 21 L252.0 37 L238.0 37 Z","#fffefa","#006760",1.65,""],["l",241.0,26,249.0,26,"#006760",1.2,""],["l",241.0,30,248.0,30,"#006760",1.2,""],["t",245.0,86.93,"Bỏ phiếu",14.5,"#006760","middle",600],["l",316.667,58.5,335.967,58.5,"#183448",1.65,""],["p","M338.667 58.5 L332.667 55.44 L332.667 61.56 Z","#183448","#183448",1,""],["r",342.667,9,137.333,99,"#f0e5f7",8,"stroke=\"#65447e\" stroke-width=\"1\""],["r",396.333,24,30,21,"#fffefa",2,"stroke=\"#65447e\" stroke-width=\"1.55\""],["p","M397.333 25 L411.333 35 L425.333 25 Z","#f0e5f7","#65447e",1.65,""],["l",397.333,43,406.333,34,"#65447e",1.3,""],["l",425.333,43,416.333,34,"#65447e",1.3,""],["t",411.333,86.93,"Gửi tài liệu",14.5,"#65447e","middle",600]]]],"SP1035-4.4-13":["netve","Từ cuộc bầu cử đến ngân sách",[490,117,[["Thứ tự trong đề","Dữ kiện"],[1,"Cử tri trực tiếp bầu đại biểu"],[2,"Đại biểu biểu quyết ngân sách"]],[["r",10.0,9,220.5,99,"#e5edfc",8,"stroke=\"#225499\" stroke-width=\"1\""],["r",107.25,32,26,15,"#e5edfc",1,"stroke=\"#225499\" stroke-width=\"1.55\""],["l",112.25,37,128.25,37,"#225499",2.2,""],["p","M113.25 21 L127.25 21 L127.25 37 L113.25 37 Z","#fffefa","#225499",1.65,""],["l",116.25,26,124.25,26,"#225499",1.2,""],["l",116.25,30,123.25,30,"#225499",1.2,""],["t",120.25,77.68,"Cử tri trực tiếp",14.5,"#225499","middle",600],["t",120.25,96.18,"bầu đại biểu",14.5,"#225499","middle",600],["l",233.5,58.5,252.8,58.5,"#183448",1.65,""],["p","M255.5 58.5 L249.5 55.44 L249.5 61.56 Z","#183448","#183448",1,""],["r",259.5,9,220.5,99,"#d9efea",8,"stroke=\"#006760\" stroke-width=\"1\""],["o",360.75,34.5,5.25,3.75,"#d9efea","#006760",1.45],["d",360.75,27.0,3.6,"#fffefa","stroke=\"#006760\" stroke-width=\"1.3\""],["o",378.75,34.5,5.25,3.75,"#d9efea","#006760",1.45],["d",378.75,27.0,3.6,"#fffefa","stroke=\"#006760\" stroke-width=\"1.3\""],["o",369.75,42.7,6.65,4.75,"#d9efea","#006760",1.45],["d",369.75,33.2,4.56,"#fffefa","stroke=\"#006760\" stroke-width=\"1.3\""],["t",369.75,77.68,"Đại biểu biểu quyết",14.5,"#006760","middle",600],["t",369.75,96.18,"ngân sách",14.5,"#006760","middle",600]]]],"SP1035-5.1-13":["netve","Cách ghi mỗi người trong hai bảng",[488,177,[["Dữ kiện chung","Cùng một tập người được điều tra"],["Nhánh 1","Mỗi người ghi một lần theo nghề"],["Nhánh 2","Mỗi người ghi một lần theo tuổi"]],[["r",10,8,468,43,"#e8eff2",7,"stroke=\"#183448\" stroke-width=\"1\""],["t",244.0,34.6,"Cùng một tập người được điều tra",15,"#183448","middle",600],["l",244.0,51,244.0,64,"#183448",1.6,""],["l",124.0,64,364.0,64,"#183448",1.6,""],["l",124.0,64,124.0,78,"#183448",1.6,""],["r",10.0,78,228.0,89,"#e5edfc",8,"stroke=\"#225499\" stroke-width=\"1.15\""],["r",112.0,88,24,26,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.55\""],["l",116.0,94,132.0,94,"#225499",1.4,""],["l",116.0,100,132.0,100,"#225499",1.4,""],["l",116.0,106,132.0,106,"#225499",1.4,""],["l",124.0,91,124.0,110,"#225499",1.35,""],["t",124.0,140.68,"Mỗi người ghi một lần",14.5,"#225499","middle",600],["t",124.0,159.18,"theo nghề",14.5,"#225499","middle",600],["l",364.0,64,364.0,78,"#183448",1.6,""],["r",250.0,78,228.0,89,"#d9efea",8,"stroke=\"#006760\" stroke-width=\"1.15\""],["r",352.0,88,24,26,"#fffefa",2,"stroke=\"#006760\" stroke-width=\"1.55\""],["l",356.0,94,372.0,94,"#006760",1.4,""],["l",356.0,100,372.0,100,"#006760",1.4,""],["l",356.0,106,372.0,106,"#006760",1.4,""],["l",364.0,91,364.0,110,"#006760",1.35,""],["t",364.0,140.68,"Mỗi người ghi một lần",14.5,"#006760","middle",600],["t",364.0,159.18,"theo tuổi",14.5,"#006760","middle",600]]]],"SP1035-5.2-13":["netve","Lao động nông nghiệp và tổng lao động",[494,228,[["Mốc · Số người","Tổng lao động","Làm nông nghiệp"],["Ban đầu",100,60],["Sau đó",120,66]],[["t",247.0,21.93,"Số người",14.5,"#183448","middle",600],["r",14.0,36,19,14,"#e5edfc",2,"stroke=\"#225499\" stroke-width=\"1.55\""],["t",42.0,47.76,"Tổng lao động",14,"#225499","start",600],["r",256.0,36,19,14,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.55\""],["t",284.0,47.76,"Làm nông nghiệp",14,"#006760","start",600],["l",127,71,127,215,"#183448",1.65,""],["t",12,105.76,"Ban đầu",14,"#183448","start",600],["r",127,78.5,244.167,18,"#e5edfc",2,"stroke=\"#225499\" stroke-width=\"1.4\""],["t",381.167,92.26,"100",14,"#225499","start",600],["r",127,105.5,146.5,18,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.4\""],["t",283.5,119.26,"60",14,"#006760","start",600],["l",12,138,482,138,"#a6b6bb",1.2,"stroke-dasharray=\"4 4\""],["t",12,178.76,"Sau đó",14,"#183448","start",600],["r",127,151.5,293.0,18,"#e5edfc",2,"stroke=\"#225499\" stroke-width=\"1.4\""],["t",430.0,165.26,"120",14,"#225499","start",600],["r",127,178.5,161.15,18,"#d9efea",2,"stroke=\"#006760\" stroke-width=\"1.4\""],["t",298.15,192.26,"66",14,"#006760","start",600]]]],"SP1035-5.4-13":["netve","Diễn biến trong chuỗi liên kết",[490,117,[["Thứ tự trong đề","Dữ kiện"],[1,"Doanh thu của chuỗi tăng"],[2,"Nông hộ chịu toàn bộ tổn thất"],[3,"Nông hộ rút khỏi hợp đồng"]],[["r",10.0,9,137.333,99,"#e5edfc",8,"stroke=\"#225499\" stroke-width=\"1\""],["r",66.667,21,24,26,"#fffefa",2,"stroke=\"#225499\" stroke-width=\"1.55\""],["l",70.667,27,86.667,27,"#225499",1.4,""],["l",70.667,33,86.667,33,"#225499",1.4,""],["l",70.667,39,86.667,39,"#225499",1.4,""],["l",78.667,24,78.667,43,"#225499",1.35,""],["t",78.667,77.68,"Doanh thu",14.5,"#225499","middle",600],["t",78.667,96.18,"của chuỗi tăng",14.5,"#225499","middle",600],["l",150.333,58.5,169.633,58.5,"#183448",1.65,""],["p","M172.333 58.5 L166.333 55.44 L166.333 61.56 Z","#183448","#183448",1,""],["r",176.333,9,137.333,99,"#d9efea",8,"stroke=\"#006760\" stroke-width=\"1\""],["l",237.0,49,249.0,22,"#006760",2.4,""],["p","M248.0 24 L258.0 21 L255.0 24 L248.0 26 Z","#fffefa","#006760",1.15,""],["p","M248.0 24 L241.0 18 L242.0 24 L247.0 27 Z","#d9efea","#006760",1.15,""],["p","M246.0 29 L256.0 26 L253.0 29 L246.0 31 Z","#fffefa","#006760",1.15,""],["p","M246.0 29 L239.0 23 L240.0 29 L245.0 32 Z","#d9efea","#006760",1.15,""],["p","M244.0 34 L254.0 31 L251.0 34 L244.0 36 Z","#fffefa","#006760",1.15,""],["p","M244.0 34 L237.0 28 L238.0 34 L243.0 37 Z","#d9efea","#006760",1.15,""],["p","M242.0 39 L252.0 36 L249.0 39 L242.0 41 Z","#fffefa","#006760",1.15,""],["p","M242.0 39 L235.0 33 L236.0 39 L241.0 42 Z","#d9efea","#006760",1.15,""],["p","M238.0 47 L246.0 40 L257.0 39 L247.0 46 Z","#d9efea","#006760",1.65,""],["t",245.0,77.68,"Nông hộ chịu",14.5,"#006760","middle",600],["t",245.0,96.18,"toàn bộ tổn thất",14.5,"#006760","middle",600],["l",316.667,58.5,335.967,58.5,"#183448",1.65,""],["p","M338.667 58.5 L332.667 55.44 L332.667 61.56 Z","#183448","#183448",1,""],["r",342.667,9,137.333,99,"#f0e5f7",8,"stroke=\"#65447e\" stroke-width=\"1\""],["r",399.333,21,24,26,"#fffefa",2,"stroke=\"#65447e\" stroke-width=\"1.55\""],["l",404.333,26,413.333,26,"#65447e",2,""],["l",404.333,32,417.333,32,"#65447e",1.35,""],["l",404.333,37,417.333,37,"#65447e",1.35,""],["l",404.333,42,413.333,42,"#65447e",1.35,""],["d",419.333,43,5,"#f0e5f7","stroke=\"#65447e\" stroke-width=\"1.3\""],["t",411.333,77.68,"Nông hộ",14.5,"#65447e","middle",600],["t",411.333,96.18,"rút khỏi hợp đồng",14.5,"#65447e","middle",600]]]]};

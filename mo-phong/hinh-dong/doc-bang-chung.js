'use strict';
(()=>{
const {bai,txt,dot,row,arr,line,path,poly,group,num,pal,band,range,tap,cap,delta,ease,map,mix,quiz,move,number,dash,dec,pct}=Ve;
const {ink,stone,mint,teal,brick,sun,sea,plum,sky,orange,milk}=pal;
const tagCol=[teal,plum,sea],ext=[60,90,120],gpos=[170,357,602];
const boxE=(x,y,id,lab=true)=>row(x,y,ext[id]*1.55,39,6,tagCol[id])+txt(x+ext[id]*.775,y+26,'E'+(id+1)+(lab?' · '+ext[id]:''),17,'#fff',700);
const fromA=(j,lose)=>[233,326,lose?326:465.5][j],rL=v=>v?180:270;
function splice(i,c,t,lab){
 let v=i===0?map(t,.14,.86):1,u=i===1?map(t,.08,.82):1,w=i===2?map(t,0,1):1;
 const lose=c.form===1;
 const amount=[10,c.count,10,10-c.count];
 let g=txt(25,33,'Một vùng gene',19,ink,700,'start')+txt(810,33,'Độ dài exon theo nt',16,stone,620,'end');
 g+=line(169,78,788,78,'#69625e',5)+txt(152,84,'5′',17,stone,600,'end')+txt(801,84,'3′',17,stone,600,'start');
 g+=range(3,j=>boxE(gpos[j],58,j,lab));
 if(lab)g+=txt(309,71,'I₁',16,stone,600)+txt(550,71,'I₂',16,stone,600)+txt(26,84,'DNA',17,stone,670,'start');
 g+=group(line(169,143,788,143,stone,3,dash)+range(3,j=>boxE(gpos[j],123,j,lab))+txt(25,150,'RNA ban đầu',17,ink,630,'start'),'',v);
 g+=range(3,j=>{
  let skip=j===1&&lose,x=fromA(j,lose),dx=gpos[j]+ext[j]*.775,ex=x+ext[j]*.775;
  let h=skip?0:lab?1:.18;
  let lineTo=path('M'+dx+' 164 C'+dx+' 198 '+ex+' 191 '+ex+' 225',tagCol[j],1.9,'none',dash);
  return group(group(lineTo,'',h)+group(boxE(mix(gpos[j],x,map(u,.18,1)),mix(123,226,u),j,lab),'',map(u,.29,.52)*(skip?1-u:1)),'',v)
 });
 if(lab)g+=txt(26,249,'RNA đã nối',17,ink,640,'start')+band(669,228,143,36,rL(lose)+' nt',sky,sea,18);
 g+=line(25,292,814,292,'#cfc3b6',1.5);
 g+=txt(26,323,'Hồ sơ 10 bản RNA',19,ink,720,'start');
 g+=range(10,j=>{
  const x=31+(j%2)*135,y=343+30*Math.floor(j/2);
  const ids=j<c.count?[0,1,2]:[0,2];
  return group(ids.map((h,r)=>row(x+36*r,y,35,18,3,tagCol[h])).join(''),'',i===3?map(t,.045*j,.56+.045*j):1)
 });
 if(lab)g+=txt(298,367,'Dài  '+c.count,17,plum,670,'start')+txt(298,397,'Ngắn  '+(10-c.count),17,teal,670,'start');
 g+=line(414,315,414,497,'#cfc3b6',1.4)+txt(446,323,'Số bản có dấu hiệu',19,ink,710,'start');
 g+=range(4,j=>{
  const y=342+40*j,r=amount[j];
  return txt(515,y+18,['E1','E2','E3','E1–E3'][j],17,stone,640,'end')+row(533,y,232,24,5,'#eee7da')+row(533,y,23.2*r*w,24,5,tagCol[j]||brick)+(lab?txt(805,y+18,r,18,ink,680,'end'):'')
 });
 return {svg:g,look:'**Bản đang phóng lớn '+(lose?'bỏ E2':'giữ E2')+'.** Bảng dưới là hỗn hợp mười bản. Khi số bản dài đổi, dấu hiệu chung E1 và E3 vẫn có ở cả mười. E1–E3 ở hàng cuối chỉ mối nối trực tiếp giữa hai exon.'}
}
bai({id:'CH3469-6',code:'CH3469',k:6,n:3,sec:'3.4',related:[4,8],label:'Hai bản RNA từ cùng bản đồ exon',
 goal:'Từ một vùng có ba exon, theo hai bản RNA qua chỗ nối. Thử suy ngược tỷ lệ từng dạng chỉ từ dấu hiệu có trong hồ sơ.',
 source:'Giản đồ tự vẽ dựa trên khái niệm nối thay thế. Ví dụ chỉ xét hai dạng RNA. Các đoạn E1, E2, E3 dài 60, 90, 120 nucleotide. Intron vẽ lược, chiều dài bản RNA chỉ tính ba vùng minh họa, bỏ qua các phần khác.',
 refs:[['NHGRI · Alternative Splicing','https://www.genome.gov/genetics-glossary/Alternative-Splicing'],['OpenStax Biology 2e · 16.5 Điều hòa sau phiên mã','https://openstax.org/books/biology-2e/pages/16-5-eukaryotic-post-transcriptional-gene-regulation']],
 limit:'Hai dạng và số bản mang dấu hiệu đều đã biết theo giả thiết. Các con số đếm RNA được cho sẵn, không suy từ độ sáng dải. Mô hình không gán chức năng protein cho từng bản.',
 controls:[['form','Bản RNA phóng lớn',['Dài · E1, E2, E3','Ngắn · E1, E3'],1],['count','Số bản dài',0,10,1,4,'/ 10']],
 steps:[
 {name:'Xác định đoạn sẽ theo dõi',lead:'Đặt ngón tay lên khối tím ở dòng DNA. Khối đó cũng xuất hiện trong RNA ban đầu. Các khoảng nối mảnh là intron. Phía dưới lại có một bản RNA không còn khối tím. Chưa có gì trong hình cho thấy DNA mất đoạn.',draw:'Dựng ba exon theo thứ tự và đặt hai nét mảnh ở giữa. Ghi rõ dòng nào là DNA, dòng nào là RNA ban đầu.',check:quiz('Chỉ biết bản RNA ngắn không có E2. Có thể điền gì vào chú thích của hình?','Dạng RNA đó không giữ E2','Cả hai bản sao DNA đều mất E2','Mọi RNA từ vùng đó cùng thiếu E2','Các cách nối khác nhau có thể tạo RNA khác nhau dù cùng xuất phát từ một vùng gene.','Một sản phẩm sau xử lý không quyết định cấu trúc DNA.','Bảng mười bản có thể chứa cả hai dạng.')},
 {name:'Xem chỗ nối chuyển vị trí',lead:'Chuyển giữa hai bản rồi xem lại. Các khối trượt để lộ ra cặp nào kề nhau trong bản sau xử lý. Đoạn xanh lam đứng sát xanh lục ở bản ngắn. Đếm độ dài phần còn giữ.',draw:'Vẽ hai dòng ngang dưới nhau. Dòng trên có E1–E2–E3. Ở dòng dưới nối E1 trực tiếp E3. Khoanh ranh giới chỉ có ở bản ngắn.',check:(_,c)=>number('Bản đang phóng lớn dài bao nhiêu nucleotide nếu chỉ tính đoạn đã minh họa?',rL(c.form),'nt',0,c.form?'Cộng 60 với 120 cho bản ngắn. Phần bị loại không cộng vào độ dài RNA đã nối.':'Cộng 60, 90 và 120 cho bản dài, thu 270 nt.')},
 {name:'Giữ tổng và thay tỷ lệ',lead:'Chọn bốn bản dài trong tổng mười. So hai hàng E1, E3 với hàng E2 và hàng E1–E3. Giữ nguyên bản phóng lớn, thử đổi số bản dài. Bảng bên dưới thay đổi độc lập với lựa chọn xem một phân tử bên trên.',draw:'Vẽ bốn thanh ngang dài tương ứng số bản. Kẻ đường thẳng qua hai đầu mút không đổi khi dịch tỷ lệ.',check:move('Một hồ sơ giả định có đúng ba bản mang mối nối trực tiếp E1–E3. Đặt số bản dài phù hợp.','count',7,'Ba bản ngắn cộng bảy bản dài đủ mười. Chỉ bản ngắn có mối nối trực tiếp E1–E3.')},
 {name:'Đọc ngược khi chỉ thấy E1',lead:'Che hàng E2 và mối nối trực tiếp. Nếu chỉ còn hai số đếm tương ứng E1 và E3, hãy thử tìm hai phối hợp khác nhau cùng cho đúng hai số ấy.',draw:'Dựng một cặp ví dụ cực trị, một bên toàn bản dài, một bên toàn bản ngắn. Tô các cột có chiều dài giống hệt giữa hai ví dụ.',check:quiz('Hồ sơ chỉ còn E1 = 10, E3 = 10. Số bản dài có thể là bao nhiêu?','Mọi số nguyên từ 0 đến 10','Chỉ có thể là 10','Chỉ có thể là 5','E1 và E3 có cả ở hai dạng, nên mọi cách chia mười bản cho hai dạng đều phù hợp.','Đây là số bản mang E1.','Không có giả thiết phân đều.')}],
 sketch:{phase:1,values:{form:1,count:4},connect:false,prompt:'Trên dòng RNA đã nối, đánh dấu hai tâm exon còn lại và ranh giới mới giữa chúng.',pins:[['Tâm E1',279.5,246,18],['Tâm E3',419,246,18],['Ranh giới trực tiếp E1–E3',326,246,16]],answer:'Mối nối trực tiếp chứa thông tin khác với việc chỉ nhận ra E1 và E3 trong cùng một hồ sơ.'},scene:splice
});
const boxShade={pro:'#876299',rna:'#176c87',fx:'#995137'};
function layers(i,c,t,lab){
 const data=[[1,1],[c.ra,c.rb],[c.pa,c.pb],[c.fa,c.fb]],units=['DNA','RNA','Protein','Chức năng'],scales=['mốc','đv','đv','đv'],colors=[ink,boxShade.rna,boxShade.pro,boxShade.fx];
 const frac=c.weight/100,points=[...data].map(([a,b])=>a*frac+b*(1-frac));
 const pos=j=>207+164*j;
 let g=txt(22,33,'Hồ sơ',19,ink,700,'start');
 g+=range(4,j=>txt(pos(j)+57,33,units[j],19,colors[j],730));
 for(let h=0;h<3;h++){
  let y=79+132*h;
  g+=row(18,y-17,804,121,9,h===2?'#e8efe5':'#fffcf7','#d8cfbe',1.5);
  g+=txt(38,y+22,['Nhóm A','Nhóm B','Gộp'][h],21,ink,670,'start');
  if(lab)g+=txt(38,y+53,h===0?c.weight+'%':h===1?100-c.weight+'%':'100%',18,stone,560,'start');
  g+=range(4,j=>{
   let x=pos(j),a=h===2?points[j]:data[j][h],r=j===0?6:a;
   let p=i===0?map(t,j*.2,.28+j*.2):i===1&&h===2?map(t,j*.13,.38+j*.13):i===2&&j>1?map(t,.21*j,.48+.21*j):i===3&&h!==2?map(t,.1,.83):1;
   let n=group((j===0?band(x,y+13,116,39,'Chuẩn',ink,'#fff',16):row(x,y+13,116,39,5,'#efe7d9')+row(x,y+13,r/10*116*p,39,5,colors[j]))+(lab?txt(x+58,y+80,(j?dec(a,h===2?1:0):'1')+' '+scales[j],16,ink,640):''),'',p*.82+.18);
   if(j<3)n+=arr(x+125,y+32,x+151,y+32,stone,2,7,dash);
   return n
  })
 }
 g+=lab?band(28,465,785,38,'A × '+pct(frac)+'  +  B × '+pct(1-frac)+'    ·    trung bình theo đúng tỷ trọng',sky,sea,17):'';
 return {svg:g,look:'**Theo từng cột.** Khi gộp, RNA là '+dec(points[1],1)+', protein là '+dec(points[2],1)+', chỉ số chức năng là '+dec(points[3],1)+'. Các hàng dùng cùng thang trong mỗi cột. Mũi tên đặt thứ tự câu hỏi. Không có quy tắc đổi trực tiếp số RNA ra đơn vị chức năng.'}
}
bai({id:'CH3469-7',code:'CH3469',k:7,n:4,sec:'4.4',related:[8],label:'Cùng một mức trung bình, hai cách phân bố',
 goal:'Đọc bốn tầng dữ liệu của hai nhóm. Tự thay số trong bảng giả định để tạo ra hai hồ sơ có cùng số tổng hợp nhưng khác chức năng.',
 source:'Các số RNA, protein, chỉ số chức năng là ba thang quy ước của một hồ sơ giả định. Mỗi con số là giá trị trên một đơn vị quan sát. Dòng gộp là trung bình có trọng số với cùng mẫu số. Cột DNA đã chuẩn hóa bằng 1 trong mọi nhóm.',
 refs:[['OpenStax Biology 2e · 16.1 Điều hòa biểu hiện gene','https://openstax.org/books/biology-2e/pages/16-1-regulation-of-gene-expression'],['OpenStax Biology 2e · 16.6 Dịch mã và sau dịch mã','https://openstax.org/books/biology-2e/pages/16-6-eukaryotic-translational-and-post-translational-gene-regulation']],
 limit:'Các thanh thay số trong hồ sơ để kiểm tra phép suy luận. Chúng không mô tả thao tác tác động lên tế bào. Không suy ra cơ chế nhân quả từ ba cột quan sát cùng lúc.',
 controls:[['weight','Tỷ trọng nhóm A',0,100,10,50,'%'],['ra','RNA · A',0,10,1,8],['rb','RNA · B',0,10,1,2],['pa','Protein · A',0,10,1,5],['pb','Protein · B',0,10,1,5],['fa','Chức năng · A',0,10,1,3],['fb','Chức năng · B',0,10,1,7]],
 steps:[
 {name:'Xem từng tầng bằng chứng',lead:'Trả thông số ban đầu rồi xem từ trái qua. Hai nhóm cùng mốc DNA, khác RNA, lại cùng chỉ số protein nhưng khác chức năng. Dừng ở cột protein. Nếu che cột kế tiếp, có thể chốt hai nhóm hoạt động như nhau không?',draw:'Vẽ ba hàng và bốn cột. Nối từng cặp bằng nhau theo chiều dọc. Khoanh cặp khác nhau ở cột kế tiếp.',check:quiz('Chỉ số protein cùng bằng 5. Câu nào còn bỏ ngỏ?','Hai nhóm có chức năng như nhau không','Chỉ số protein nhóm A bằng bao nhiêu','Chỉ số protein B có lớn hơn A không','Giá trị protein chỉ giải quyết câu hỏi về chính thang đo đó. Đầu ra chức năng cần dữ liệu riêng.','Đã cho A bằng 5.','B và A cùng bằng 5.')},
 {name:'Tính dòng gộp',lead:'Số ghi ở mỗi dòng nhóm là giá trị trung bình của một đơn vị. Với tỷ trọng 50%, mỗi nhóm đóng góp một nửa vào giá trị chung. Khi đổi tỷ trọng, dòng gộp có thể đổi dù mỗi nhóm y hệt ban đầu.',draw:'Vẽ một thanh A và một thanh B cùng đơn vị. Chia mỗi thanh theo tỷ trọng trước khi chập hai phần đóng góp lại.',check:(_,c)=>number('Với tỷ trọng hiện tại, nếu chỉ xét RNA, trung bình gộp bằng bao nhiêu?',(c.ra*c.weight+c.rb*(100-c.weight))/100,'đv',.01,'Nhân '+c.ra+' với '+c.weight+'%, cộng '+c.rb+' nhân '+(100-c.weight)+'%. Tỷ trọng cộng lại phải bằng 100%.')},
 {name:'Dựng một phản ví dụ',lead:'Bắt đầu từ thông số ban đầu. Đặt A chiếm 80%. Giữ nguyên giá trị trong hai nhóm. Ta có một bảng mà RNA gộp tăng trong khi chức năng gộp đi theo chiều ngược lại. Hãy tự giải thích vì sao.',draw:'Ghi hai cột RNA và chức năng dưới hai cấu hình 50% và 80%. Dùng mũi tên chỉ sự thay đổi của từng cột.',check:number('Nếu A có chức năng 3, B có chức năng 7 và tỷ trọng A là 80%, dòng gộp là bao nhiêu?',3.8,'đv',.01,'0,8 × 3 + 0,2 × 7 = 3,8. Giá trị nghiêng về 3 vì A đông hơn. Không cần giả định nhóm nào đổi hoạt động.')},
 {name:'Tìm lại phần bị che',lead:'Giả sử người thuyết trình chỉ đưa dòng gộp. Ở tỷ trọng bằng nhau, cặp RNA 8 và 2 cho đúng cùng kết quả với 5 và 5. Thử thêm một cặp khác rồi ghi vào sổ thứ cần xem để phân biệt.',draw:'Vẽ ba dòng gộp giống nhau. Với mỗi dòng gộp, thêm hai hàng thành phần khác nhau có thể sinh ra nó.',check:quiz('Trung bình 5, hai nhóm có trọng số bằng nhau. Thông tin nào đủ để tính trung bình B?','Trung bình A trên chính thang ấy','Giá trị DNA của nhóm A','Tổng số cột trên báo cáo','Giải (A + B)/2 = 5 được B = 10 − A. Chỉ cần một giá trị thành phần trên cùng thang.','Chưa có quan hệ định lượng đổi DNA sang thang đang hỏi.','Số cột mô tả cách trình bày.')}],
 sketch:{phase:1,values:{weight:50,ra:8,rb:2,pa:5,pb:5,fa:3,fb:7},connect:true,prompt:'Đánh dấu đầu mút bên phải của ba thanh RNA lần lượt cho A, B và dòng gộp.',pins:[['RNA nhóm A',463.8,111,14],['RNA nhóm B',394.2,243,14],['RNA gộp',429,375,14]],answer:'Cùng một cột, đầu mút gộp ở giữa hai đầu mút nhóm khi tỷ trọng bằng nhau.'},scene:layers
});
const treeNames=[['A','B','C','D'],['A','C','B','D'],['B','C','A','D']],leafCol={A:teal,B:sea,C:plum,D:brick};
function treePanel(x,tree,mirror,i,c,t,lab,right){
 let order=treeNames[tree].slice(),anc=order.slice(0,2);
 if(mirror)[order[0],order[1]]=[order[1],order[0]];
 let focus=c.mark,sel=treeNames[focus].slice(0,2),pair=tree===focus;
 let k=pair?2:1;
 const ys=[126,210,294,378],xT=x+310,xb=x+222,xg=x+136,xr=x+60;
 const yb=168,yg=231,yr=304.5;
 let s=row(x+10,62,374,364,14,'#fffdfa','#d6c8b8',1.2);
 let m=i===0?map(t,0,.94):1,g=i===1?map(t,.05,.94):1;
 let tag=right?plum:teal;
 const stem=(x1,y1,x2,y2,o)=>line(x1,y1,x2,y2,o?tag:'#c3bfc0',o?4.4:3);
 s+=line(x+28,yr,xr,yr,ink,3)+stem(xr,yg,xr,378,false)+stem(xr,yg,xg,yg,false);
 s+=stem(xg,yb,xg,294,k===1)+stem(xg,yb,xb,yb,k===1);
 s+=stem(xb,126,xb,yb,sel.includes(order[0]))+stem(xb,yb,xb,210,sel.includes(order[1]));
 s+=range(4,j=>{
  let a=order[j],active=sel.includes(a),xj=[xb,xb,xg,xr][j],y=ys[j];
  let pass=i===3?map(t,.02+j*.095,.68+j*.095):m;
  let mark=active?leftOrRight(j,order,focus):false;
  return group(stem(xj,y,mix(xj,xT,y===378?m:pass),y,mark)+group(dot(xT,y,20,leafCol[a],active?'#d09723':'white',active?4:1.4)+txt(xT,y+7,a,20,'#fff',740),'',pass),'',1)
 });
 let cx=k===2?xb:xg,cy=k===2?yb:yg;
 for(let [j,[xx,yy]]of [[xr,yr],[xg,yg],[xb,yb]].entries()){
  let picked=k===j;
  s+=dot(xx,yy,picked?10:5,picked?'#edae3d':stone,'#fff',1.6)
 }
 if(i===1||i===2){
  s+=range(2,h=>{
   let j=order.indexOf(sel[h]),yy=ys[j],xx=j===2?xg:xb;
   let trail=[[xT-22,yy],[xx,yy],[xx,j===2?yg:yb]];
   if(k===1&&j<2)trail.push([xg,yb],[xg,yg]);
   const n=trail.length-1,m=Math.min(n-1,Math.floor(g*n)),u=map(g,m/n,(m+1)/n),start=trail[m],end=trail[m+1];
   return dot(mix(start[0],end[0],u),mix(start[1],end[1],u),6.5,sun,brick,1.8)
  })
 }
 if(lab)s+=txt(x+195,96,'Cặp cùng nhánh gần  ·  '+anc[0]+' và '+anc[1],17,ink,640)+band(x+22,449,349,42,pair?'Chỉ hai đầu cùng nút':'Nút chung còn chứa đầu thứ ba',pair?mint:'#f8e4cf',pair?teal:brick,17);
 return s
}
function leftOrRight(j,o,f){return j<3&&treeNames[f].slice(0,2).includes(o[j])}
function trees(i,c,t,lab){
 let l=txt(206,38,'Cây loài giả định',22,teal,730),r=txt(625,38,'Cây của một gene',22,plum,730);
 let s=l+r+treePanel(12,0,0,i,c,t,lab,false)+group(treePanel(430,c.gene,c.flip,i,c,t,lab,true),'',i===2?map(t,.01,.71):1);
 s+=txt(423,405,'↔',17,stone,600);
 return {svg:s,look:'**Theo dõi '+treeNames[c.mark].slice(0,2).join(' và ')+'.** Từ hai đầu được khoanh, lần về trái cho tới khi gặp nhau. '+(c.gene?'Cặp gần của cây gene khác cặp gần của cây loài. Hình một mình chưa tách được các nguyên nhân khác nhau.':'Hai cây trùng cách chia nhánh dù có thể đổi thứ tự đầu mút.')+' Mỗi chấm vàng lớn là nút chung gần nhất của cặp đang xét.'}
}
bai({id:'CH3469-8',code:'CH3469',k:8,n:6,sec:'6.1',label:'Hai cây khác nhau ở tên hay ở nhánh?',
 goal:'Lần ngược từ hai đầu mút tới nút chung. Đảo cách vẽ và thay giả thuyết để tách sự khác biệt về hình thức khỏi sự khác biệt về quan hệ.',
 source:'Hai cây có gốc, bốn đầu mút ký hiệu A–D. Tất cả do người soạn đặt ra để luyện cách đọc cấu trúc phân nhánh. Nút chung gần nhất được hiểu là tổ tiên chung gần nhất trong cây đang xét.',
 refs:[['OpenStax Biology 2e · 20.3 Perspectives on the Phylogenetic Tree','https://openstax.org/books/biology-2e/pages/20-3-perspectives-on-the-phylogenetic-tree'],['Jiao và cộng sự · Vì sao cây gene có thể khác cây loài','https://pmc.ncbi.nlm.nih.gov/articles/PMC8692950/']],
 limit:'Không dùng độ dài nhánh để đọc thời gian hoặc số biến đổi. Các cây là giả định, không đại diện cho sinh vật cụ thể. Khác cây có thể do nhiều nguyên nhân, gồm phân ly dòng chưa hoàn toàn và sai số suy cây.',
 controls:[['gene','Cặp cùng nhánh gần ở cây gene',['A và B','A và C','B và C'],1],['flip','Đổi cách vẽ nút trên',['Thứ tự ban đầu','Quay hai đầu quanh nút'],0],['mark','Cặp cần lần theo',['A và B','A và C','B và C'],0]],
 steps:[
 {name:'Tìm nút bằng mắt',lead:'Dùng cây loài bên trái. Từ A và B, đi về phía gốc ở bên trái đến nút đầu tiên chung cho hai đường. Hỏi thử nếu từ nút ấy đi xuôi, ta còn tới được đầu mút nào ngoài A và B?',draw:'Tự đặt A, B, C, D. Ghép cặp A và B trước, nhập C ở nút sau rồi nhập D. Lặp lại không nhìn mẫu.',check:quiz('Trên cây loài, cặp nào tạo một nhóm chỉ gồm chính hai đầu đó?','A và B','A và C','B và C','Nút chung gần nhất của A và B chỉ có hai đầu hậu duệ được vẽ. Nút chung của A với C hoặc B với C còn dẫn đến đầu thứ ba.','Lần từ C về gốc sẽ gặp cả nhánh A–B.','Việc B in sát C trên giấy chưa định nghĩa một nhánh.')},
 {name:'Quay nút, giữ quan hệ',lead:'Đặt cây gene có cặp A và B. Chuyển qua lại giữa hai cách vẽ. Màu và chữ có thể đổi thứ tự từ trên xuống, nhưng tập các đầu đi ra từ từng nút có đổi không?',draw:'Giữ nguyên ba nút, hoán đổi A và B. Khoanh lại nhóm A–B bằng nét đứt. Thử tự nhận ra cây đó sau khi lật giấy.',check:quiz('Đảo hai đầu cùng cha quanh một nút làm thay đổi điều nào?','Thứ tự trình bày hai tên','Tập đầu mút hậu duệ của nút','Số lần truyền ngang đã xảy ra','Đảo cách vẽ một nút vẫn giữ quan hệ phân nhánh. Chỉ trật tự trình bày thay đổi.','Mỗi đầu vẫn nối vào nút cũ.','Một phép đổi hình không mang dữ liệu về sự kiện di truyền.')},
 {name:'Đặt cùng một câu hỏi cho cả hai cây',lead:'Chọn A và C ở cây gene, rồi lần theo A và C ở cả hai hình. Nút chung của cặp này ở hình trái còn chứa B. Ở hình phải chỉ có A và C. Đây là khác biệt về quan hệ.',draw:'Vẽ hai cây có mặt đủ A–D. Khoanh nút chung của A và C ở cả hai bên. Ghi số đầu mút đi ra từ từng vùng khoanh.',check:{require:{gene:1},...move('Giữ cây gene có nhánh gần A–C. Chọn cặp nào chung một nhánh riêng ở cây gene nhưng không có nhánh riêng ở cây loài.','mark',1,'Nút gần nhất của A và C bên phải chỉ chứa hai đầu. Nút chung bên trái chứa thêm B.')}} ,
 {name:'Kiểm tra một lời giải thích',lead:'Thử đổi cặp gần của cây gene sang B và C. Một bạn nhìn sự bất đồng rồi quả quyết biết cả chiều chuyển của gene. Viết lại câu đó bằng hai vế, điều quan sát được và điều còn là giả thuyết.',draw:'Chỉ ghi dữ liệu hiện có vào hai cây. Viết các cách giải thích bên lề bằng dấu hỏi, không tự thêm mũi tên sự kiện vào cây.',check:quiz('Nếu hai cây thật sự bất đồng, nhận định nào có căn cứ từ hai hình này?','Lịch sử suy ra ở locus đang khác cách phân nhóm của cây loài','Xác định được bên cho, bên nhận và thời điểm truyền ngang','Cây loài phải sai vì chỉ có một gene được so','Một cây gene có thể khác cây loài. Xét phân ly dòng, cách chọn bản sao, độ chắc chắn của nhánh và các khả năng khác trước khi gán nguyên nhân.','Hai sơ đồ không chứa bằng chứng riêng cho chiều và thời điểm.','Một locus không có quyền mặc định thay thế cây loài.')}],
 sketch:{phase:2,values:{gene:1,flip:0,mark:1},connect:false,prompt:'Đánh dấu nút chung gần nhất của A–C ở hai cây, sau đó chạm vào đầu B ở mỗi cây để thấy B có nằm trong nhánh ấy hay không.',pins:[['Nút A–C ở cây loài',148,231,18],['Nút A–C ở cây gene',652,168,18],['B ở cây loài',322,210,21],['B ở cây gene',740,294,21]],answer:'A–C ở cây loài có B cùng nhóm. Cây gene trong hình chỉ cho A và C chung một nhánh riêng.'},scene:trees
});
const gx=j=>154+137*(j%2),gy=j=>173+133*Math.floor(j/2);
const gene=['AA','Aa','Aa','aa'];
function colour(typed,r){return r===3?'#fffbef':typed&&r?'#cba4d8':'#773999'}
function flower(x,y,r,color){
 let petals=range(5,j=>{let a=j*Math.PI*.4-Math.PI/2;return dot(x+r*.52*Math.cos(a),y+r*.52*Math.sin(a),r*.48,color,'#503c58',r*.07)});
 return petals+dot(x,y,r*.28,'#efad49','#7e522c',Math.max(.7,r*.06))
}
function drawSeed(j,rep){let x=Math.sin(j*18.317+rep*214.136+303.53)*27465.451;return Math.floor((x-Math.floor(x))*4)}
function peas(i,c,t,lab){
 let chosen=c.cell,y0=gy(chosen),x0=gx(chosen),part=[0,1,1,2][chosen],same=j=>c.dom===0?Number(chosen===3)===Number(j===3):gene[j]===gene[chosen];
 let n=[16,40,80,160][c.size],den=i===2?Math.floor(n*map(t,0,.98)):n;
 let a=Array.from({length:den},(_,j)=>drawSeed(j,c.rep)),k=a.filter(same).length,p=[0,1,2,3].filter(same).length/4;
 let s=txt(27,38,'Aa × Aa',24,ink,730,'start')+line(382,22,382,496,pal.line,1.5);
 s+=txt(324,40,'Bốn khả năng',17,stone,600,'end');
 s+=txt(gx(0),91,'A',28,teal,750)+txt(gx(1),91,'a',28,teal,750)+txt(52,gy(0)+8,'A',28,sea,750)+txt(52,gy(2)+8,'a',28,sea,750);
 s+=range(4,j=>{
  let x=gx(j),y=gy(j),yes=same(j);
  let g=row(x-64,y-62,128,123,13,yes?'#f9ebc6':'#eee8da',chosen===j?brick:yes?'#dba94c':'#b6ac9e',chosen===j?3.2:1.3);
  let h=i===0?map(t,j*.16,.46+j*.16):i===1&&yes?map(t,.04*j,.68+.04*j):1;
  g+=group(flower(x,y-12,32,colour(c.dom,j))+(lab?txt(x,y+41,gene[j],19,ink,710):''),'',h);
  return group(g,'',1,tap('cell',j))
 });
 if(i===0){
  let u=map(t,0,.96);
  s+=dot(x0,mix(99,y0-55,u),5,teal)+dot(mix(65,x0-55,u),y0,5,sea)
 }
 s+=txt(217,410,c.dom?'Trội không hoàn toàn':'Trội hoàn toàn',20,ink,720);
 if(lab)s+=band(34,435,315,48,'Cùng kiểu hình  ·  '+pct(p),mint,teal,18);
 s+=txt(405,38,'Một mẫu hữu hạn',21,ink,720,'start')+txt(814,38,den+' / '+n,18,stone,670,'end');
 s+=row(403,63,411,254,10,'#fffdf8','#d6c4af',1.3);
 let cols=n===16?8:n===40?10:16,rows=Math.ceil(n/cols),strx=390/cols,stry=237/rows;
 for(let [j,h]of a.entries()){
  let x=413+strx*((j%cols)+.5),y=71+stry*(Math.floor(j/cols)+.5);
  let scale=Math.min(strx,stry)*.38;
  if(same(h))s+=dot(x,y,scale*1.26,'#fbdda0');
  s+=flower(x,y,scale,colour(c.dom,h))
 }
 let observed=den?k/den:0;
 s+=txt(404,354,'Lý thuyết',17,stone,650,'start')+txt(404,403,'Quan sát',17,stone,650,'start');
 s+=range(2,h=>{
  let v=h?observed:p,y=333+h*49;
  return row(506,y,203,26,5,'#ebe3d7')+row(506,y,203*v*(i===3?map(t,.1*h,.8+.1*h):1),26,5,h?brick:teal)+(lab?txt(814,y+20,h?(den?pct(v,1):'—'):pct(v),17,h?brick:teal,670,'end'):'')
 });
 if(lab)s+=txt(608,456,'Cùng kiểu hình với ô '+(chosen+1),17,ink,600)+txt(608,488,k+' / '+den+' cá thể',18,brick,730);
 return {svg:s,look:'**Chọn ô '+(chosen+1)+' · '+gene[chosen]+'.** '+(c.dom?'Dị hợp có kiểu hình trung gian.':'Dị hợp và AA cùng kiểu hình trội.')+' '+(den?'Mẫu đang hiển thị có '+k+' trong '+den+' cá thể giống kiểu hình của ô đã chọn.':'Hãy chạy pha để xem các cá thể lần lượt xuất hiện.')}
}
bai({id:'CH3469-9',code:'CH3469',k:9,n:7,sec:'7.3',label:'Một bảng bốn ô và một vườn hoa nhỏ',
 goal:'Ghép bốn khả năng trong phép lai một locus. Giữ nguyên kiểu gene và chỉ đổi cách biểu hiện. Kiểm tra vì sao tỷ lệ thực đếm có thể lệch tỷ lệ lý thuyết.',
 source:'Bảng Punnett giả định hai bố mẹ dị hợp tạo giao tử A, a với xác suất bằng nhau, kết hợp độc lập và không có chênh lệch sống sót. Màu hoa và mẫu đếm là minh họa giả định. Mỗi số mẫu tạo một dãy giả ngẫu nhiên xác định để có thể quay lại so sánh.',
 refs:[['OpenStax Biology 2e · 12.2 Characteristics and Traits','https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits'],['OpenStax Biology 2e · 12.3 Laws of Inheritance','https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance']],
 limit:'Một locus giả định, kiểu hình phân biệt hoàn toàn theo quy tắc đang chọn. Đổi mẫu chỉ là cách minh họa dao động. Hình bông hoa là ký hiệu, không phải dữ liệu về một giống cụ thể.',
 controls:[['dom','Quy tắc biểu hiện',['Trội hoàn toàn','Trội không hoàn toàn'],0],['cell','Ô theo thứ tự hàng',['1 · AA','2 · Aa','3 · Aa','4 · aa'],0],['size','Số cá thể',['16','40','80','160'],1],['rep','Mẫu minh họa',1,12,1,3]],
 steps:[
 {name:'Mỗi ô là một cặp giao tử',lead:'Đọc chữ bên trái rồi đọc chữ ở đầu cột. Hai ô chéo ngoài đường chéo chính đều mang Aa. Chúng khác đường hình thành nhưng giống kiểu gene. Chọn từng ô để xem các hoa cùng kiểu hình được tô nền.',draw:'Kẻ hai hàng, hai cột. Ghi A và a ngoài khung rồi tự điền bốn ô. Khoanh hai ô dị hợp.',check:number('Nếu bốn ô đồng xác suất, tỷ lệ dị hợp dự kiến là bao nhiêu phần trăm?',50,'%',0,'Hai ô trong bốn mang một A và một a. Mỗi ô 1/4, nên dị hợp chiếm 2/4 = 50%.')},
 {name:'Gom ô theo màu hoa',lead:'Chọn ô Aa. Đổi giữa hai quy tắc trội. Người vẽ vẫn giữ bốn cặp chữ cũ, nhưng số màu có thể khác. Xem số ô có nền vàng để truy lại mẫu số.',draw:'Vẽ hai bảng giống hệt về chữ. Dùng màu khác nhau đánh dấu tỷ lệ 3 và 1 trong bảng đầu, tỷ lệ 1, 2, 1 trong bảng sau.',check:move('Chọn quy tắc cho phép tách riêng kiểu gene dị hợp bằng một màu trung gian.','dom',1,'Khi trội không hoàn toàn trong ví dụ này, Aa có màu riêng so với cả hai kiểu đồng hợp.')},
 {name:'Từ xác suất đến số đếm',lead:'Chọn cỡ mẫu rồi phát lại. Mỗi biểu tượng là một cá thể trong mẫu minh họa. Chọn ô aa và đổi số mẫu. So số hoa trắng thực sự xuất hiện với con số kỳ vọng. Tăng cỡ mẫu không bảo đảm mọi lần đều gần tỷ lệ lý thuyết hơn.',draw:'Đặt cạnh nhau cột kỳ vọng và cột quan sát. Chỉ ghi kết quả ở mẫu cụ thể dưới cột quan sát.',check:(_,c)=>number('Trong '+[16,40,80,160][c.size]+' cá thể, số hoa aa kỳ vọng là bao nhiêu?',[4,10,20,40][c.size],'cá thể',0,'Xác suất của aa là 1/4 ở cả hai quy tắc. Nhân với cỡ mẫu, không nhất thiết bằng số quan sát.')},
 {name:'Đảo chiều điều kiện',lead:'Chuyển về trội hoàn toàn, chọn AA rồi chỉ xét ba ô màu trội. Trong số đó có bao nhiêu ô dị hợp? Lúc này mẫu số đã hẹp hơn toàn bộ bảng.',draw:'Gạch ô aa. Trong ba ô còn lại, đánh dấu các ô Aa. Viết phân số mới ngay cạnh phân số 2/4 ban đầu.',check:quiz('Lấy ngẫu nhiên một cá thể có kiểu hình trội trong mô hình trội hoàn toàn. Xác suất nó dị hợp là bao nhiêu?','2/3','1/2','3/4','Điều kiện kiểu hình trội giữ lại AA, Aa và Aa. Hai trong ba khả năng là dị hợp.','Đây là xác suất dị hợp trước khi biết kiểu hình.','Đây là tỷ lệ có kiểu hình trội trong toàn bộ đời con.')}],
 sketch:{phase:1,values:{dom:0,cell:1,size:1,rep:3},connect:false,prompt:'Đặt hai mốc lên hai ô dị hợp theo hàng, rồi đánh dấu ô đồng hợp lặn.',pins:[['Aa ở hàng đầu',291,173,32],['Aa ở hàng sau',154,306,32],['aa',291,306,32]],answer:'Hai ô dị hợp được gộp khi tính kiểu gene, nhưng mỗi ô vẫn đóng góp xác suất 1/4.'},scene:peas
});
const mx=h=>209+155*(h%2),my=h=>168+127*Math.floor(h/2);
const categories=['TP','FP','FN','TN'],metric=['Độ nhạy','Độ đặc hiệu','Dự báo dương','Dự báo âm'],denom=[[0,2],[3,1],[0,1],[3,2]],capCol=[teal,brick,plum,sea];
function calc4(c){
 const n=c.prev*100,h=10000-n,tp=c.prev*c.sens,tn=(100-c.prev)*c.spec;
 return [tp,h-tn,n-tp,tn]
}
function grid(i,c,t,lab){
 let cells=calc4(c),r=c.mode,[a,b]=denom[r],up=cells[a],diff=cells[b],d=up+diff,ratio=up/d;
 let rows=[cells[0]+cells[1],cells[2]+cells[3]],cols=[cells[0]+cells[2],cells[1]+cells[3]];
 let s=txt(24,39,'10.000 hồ sơ',21,ink,720,'start')+txt(288,74,'Chuẩn tham chiếu',18,stone,650);
 s+=txt(209,101,'Có',19,ink,650)+txt(364,101,'Không',19,ink,650);
 s+=txt(18,92,'Phép đo',17,stone,610,'start')+txt(21,174,'Dương',18,ink,650,'start')+txt(21,301,'Âm',18,ink,650,'start');
 s+=range(4,j=>{
  let x=mx(j),y=my(j),chosen=j===a||j===b;
  let op=i===0?map(t,j*.17,.45+j*.17):i===1?(chosen?1:1-.56*map(t,.12,.84)):1;
  return group(row(x-72,y-57,144,112,12,chosen?j===a?'#d7eee3':'#f4dfcf':'#eeeae3',chosen?j===a?teal:brick:'#c5bdae',chosen?2.6:1.2)+(lab?txt(x,y-14,categories[j],17,capCol[j],700):'')+txt(x,y+22,cells[j],27,ink,730),'',op)
 });
 s+=range(2,j=>txt(467,174+j*127,rows[j],16,stone,640)+txt(mx(j),389,cols[j],16,stone,650));
 s+=line(502,22,502,490,pal.line,1.5)+txt(672,42,'Đang tính',16,stone,640)+txt(672,78,metric[r],22,ink,760);
 let alpha=i===2?map(t,.09,.83):1,p=ratio*alpha;
 let track=2*Math.PI*90;
 s+=dot(671,218,90,'none','#ebd7c7',28)+group(dot(671,218,90,'none',teal,28,'stroke-dasharray="'+p*track+' '+(1-p)*track+'"'),'rotate(-90 671 218)');
 s+=txt(671,211,'Tỷ lệ',16,stone,640)+txt(671,244,pct(p,1),28,teal,760);
 if(lab)s+=txt(671,361,categories[a]+' / ('+categories[a]+' + '+categories[b]+')',20,ink,680)+txt(671,396,up+' / '+d,21,brick,720);
 let k=i===3?map(t,0,1):1;
 s+=group(band(30,439,780,54,'Tử số  '+up+'     +     phần còn lại  '+diff+'     =     mẫu số  '+d,sky,sea,19),'',k);
 return {svg:s,look:'**'+metric[r]+'.** '+['Đi từ cột Có của chuẩn tham chiếu.','Đi từ cột Không của chuẩn tham chiếu.','Đi từ hàng cho kết quả dương.','Đi từ hàng cho kết quả âm.'][r]+' Lấy ô xanh chia tổng hai ô viền đậm. '+(lab?'Kết quả bằng '+pct(ratio,2)+'.':'Ghi công thức theo tên từng ô trước khi mở lại nhãn.')}
}
bai({id:'CH3469-10',code:'CH3469',k:10,n:9,sec:'9.3',label:'Đảo câu hỏi, xoay cả mẫu số',
 goal:'Chọn đúng hàng hay cột của bảng 2 × 2. Giữ độ nhạy và độ đặc hiệu rồi đổi tỷ lệ hiện có để thấy một kết quả dương mang nghĩa khác thế nào.',
 source:'10.000 hồ sơ hoàn toàn giả định có trạng thái theo chuẩn tham chiếu. Các tham số là số phần trăm nguyên để mọi ô đều nguyên. Giữ độ nhạy và độ đặc hiệu khi chuyển tỷ lệ hiện có là một giả thiết của bài.',
 refs:[['AHRQ · Bảng 2 × 2 và các chỉ số, NCBI Bookshelf','https://www.ncbi.nlm.nih.gov/sites/books/NBK98249/table/appendix.t1/']],
 limit:'Mô hình đếm trên hồ sơ giả định để học xác suất có điều kiện. Không dùng để diễn giải chẩn đoán cá nhân. Những yếu tố như chọn mẫu, phổ trường hợp và chuẩn tham chiếu có thể làm các chỉ số thay đổi.',
 controls:[['mode','Chỉ số',['Độ nhạy','Độ đặc hiệu','Giá trị dự báo dương','Giá trị dự báo âm'],2],['prev','Tỷ lệ hiện có',1,99,1,10,'%'],['sens','Độ nhạy',50,99,1,90,'%'],['spec','Độ đặc hiệu',50,99,1,95,'%']],
 steps:[
 {name:'Điền bốn ô từ hai cột',lead:'Với thông số ban đầu, trong 10.000 hồ sơ có 1.000 hồ sơ thuộc cột Có và 9.000 ở cột Không. Tính đúng trong từng cột rồi lấy phần còn lại. Đừng nhân độ nhạy với cả 10.000.',draw:'Che màn hình, ghi hai tổng cột trước. Điền TP và TN, dùng phép trừ cho hai ô còn lại. Kiểm xem tổng bốn ô có khép lại không.',check:(_,c)=>number('Nếu tỷ lệ hiện có là '+c.prev+'% và độ nhạy là '+c.sens+'%, có bao nhiêu hồ sơ dương thật trong 10.000?',calc4(c)[0],'hồ sơ',0,'Cột Có gồm '+c.prev*100+' hồ sơ. Nhân với '+c.sens+'% ra '+calc4(c)[0]+' dương thật. Độ đặc hiệu thuộc cột kia.')},
 {name:'Lọc đúng nhóm trước khi chia',lead:'Một câu hỏi bắt đầu bằng “trong số có tình trạng theo chuẩn”. Câu kia bắt đầu bằng “trong số có kết quả dương”. Nhìn hai ô có viền đậm đổi từ cột dọc sang hàng ngang khi chuyển chỉ số.',draw:'Giữ nguyên bốn số. Vẽ khung đứng cho độ nhạy, khung ngang cho dự báo dương. Tử số giống nhau, tô mẫu số bằng hai màu.',check:move('Giả sử bạn đã biết kết quả dương. Chọn chỉ số hỏi tỷ lệ thật sự có tình trạng theo chuẩn trong nhóm đó.','mode',2,'Đã biết kết quả dương nên lọc hàng dương trước. Khi đó mẫu số là TP + FP.')},
 {name:'Đổi tỷ lệ hiện có',lead:'Chọn dự báo dương. Giữ độ nhạy 90%, độ đặc hiệu 95%. So 10% với 1% hiện có. Đếm cả dương thật lẫn dương giả. Khi cột Không lớn lên, một tỷ lệ nhỏ của cột đó vẫn có thể tạo ra nhiều dương giả.',draw:'Vẽ hai thanh cho tổng số dương ở hai bối cảnh. Bên trong mỗi thanh chia phần thật và phần giả. Ghi mẫu số cạnh từng thanh.',check:number('Ở mức hiện có 1%, độ nhạy 90%, độ đặc hiệu 95%, dự báo dương là bao nhiêu phần trăm?',90/585*100,'%',.06,'Trong 100 hồ sơ Có, dương thật là 90. Trong 9.900 hồ sơ Không, dương giả là 495. Vậy 90/(90 + 495) xấp xỉ 15,38%.')},
 {name:'Suy ngược khi thiếu dữ kiện',lead:'Một bảng chỉ công bố độ nhạy và độ đặc hiệu. Đặt hai mức hiện có khác nhau để dựng hai ví dụ cho cùng hai chỉ số ấy. Chọn một đại lượng bổ sung đủ để tính dự báo dương trong mô hình.',draw:'Gạch hai tổng cột và chỉ giữ tỷ lệ đúng trong cột. Ghi lý do một tổng 10.000 chưa cho biết cách chia thành hai cột.',check:quiz('Biết N, độ nhạy và độ đặc hiệu, nhưng chưa biết tỷ lệ hiện có. Dữ kiện nào bổ sung đủ trong mô hình này?','Số hồ sơ Có theo chuẩn','Thứ tự sắp xếp các mã hồ sơ','Số chữ số sau dấu phẩy khi in kết quả','Số hồ sơ Có xác định tổng cột thứ nhất. Trừ khỏi N được tổng cột còn lại, từ đó khôi phục các ô.','Đảo thứ tự không thay đổi số đếm.','Cách in không cho thêm thông tin về thành phần quần thể.')}],
 sketch:{phase:1,values:{mode:2,prev:10,sens:90,spec:95},connect:false,prompt:'Đặt các mốc vào hai ô thuộc mẫu số dự báo dương, rồi tới ô thay thế dương giả khi chuyển sang độ nhạy.',pins:[['Dương thật',209,168,38],['Dương giả',364,168,38],['Âm giả',209,295,38]],answer:'Dương thật xuất hiện trong cả hai phân số. Độ nhạy dùng thêm âm giả ở mẫu, dự báo dương dùng thêm dương giả.'}, scene:grid
});
})();

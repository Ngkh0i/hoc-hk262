'use strict';
(()=>{
// Hình chỉ dùng sơ đồ khái niệm và hồ sơ giả định, không phải sơ đồ vận hành thiết bị.
const {bai,txt,dot,line,arr,row,path,poly,group,num,tap,band,range,cap,delta,ease,map,mix,pct,dec,quiz,number,move,dash}=Ve;
const {ink,stone,mint,teal,brick,sun,sea,plum,sky,milk}=Ve.pal;
const paper='#fffefa',cream='#fcf6ea',warm='#f6e5c4',wire='#d7ccb9',pale='#eee5d7',blue='#ecf4fc',fog='#e5f4ea',rose='#f7dfd3',lilac='#f0e8f5',ochre='#855016',glass='#d9eaea';
const refs={"4": ["OpenStax · Microbiology 8.4 · Lên men", "https://openstax.org/books/microbiology/pages/8-4-fermentation"], "6": ["Tổng quan về cố định · thuật ngữ và phân loại", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3830840/"], "11": ["The Chemistry of Breadmaking", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9238825/"], "12": ["University of Nebraska–Lincoln · Cấu trúc bột bánh", "https://food.unl.edu/sites/unl.edu.ianr.extension.food/files/resources/the-science-of-pizza-2023.pdf#page=7"], "13": ["Beer Molecules and Its Sensory and Biological Properties", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6515478/"], "14": ["Tổng quan phân tích đa biến và cảm quan bia", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9315802/"], "15": ["FDA · Hoạt độ nước trong thực phẩm", "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-technical-guides/water-activity-aw-foods"], "16": ["OECD · Nguyên tắc GLP", "https://www.oecd.org/en/topics/sub-issues/testing-of-chemicals/good-laboratory-practice-and-compliance-monitoring.html"], "17": ["WHO · Khái niệm GMP", "https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/gmp"], "18": ["OpenStax · Biology 2e §7.5 · Sơ đồ lactate và ethanol", "https://openstax.org/books/biology-2e/pages/7-5-metabolism-without-oxygen"], "20": ["OpenStax · Concepts of Biology §4.4 · Phân biệt lên men với hô hấp kỵ khí", "https://openstax.org/books/concepts-biology/pages/4-4-fermentation"], "21": ["OpenStax · Microbiology §3.4 · Thành tế bào, nhân và bào quan", "https://openstax.org/books/microbiology/pages/3-4-unique-characteristics-of-eukaryotic-cells"], "23": ["Lazic · Lặp giả và đơn vị quan sát độc lập", "https://pmc.ncbi.nlm.nih.gov/articles/pmid/20074371/"], "25": ["Kansas State University · Cơ sở ướt và cơ sở khô, chương 10", "https://entomology.k-state.edu/doc/finished-chapters/s156-ch-10-drying-and-handling-mar5.pdf#page=13"], "26": ["BIPM · VIM 4.15 · Độ phân giải hiển thị", "https://jcgm.bipm.org/vim/en/4.15.html"], "27": ["BIPM · VIM 2.15 · Độ chụm", "https://jcgm.bipm.org/vim/en/2.15.html"], "28": ["BIPM · VIM 4.23 · Thời gian đáp ứng", "https://jcgm.bipm.org/vim/en/4.23.html"], "29": ["IUPAC Gold Book · Chemisorption, hấp phụ hóa học", "https://goldbook.iupac.org/terms/view/C01048"], "30": ["IUPAC Gold Book · Adsorption, hấp phụ", "https://goldbook.iupac.org/terms/view/A00155"], "32": ["IUPAC Gold Book · Giới hạn phát hiện", "https://goldbook.iupac.org/terms/view/L03540"], "33": ["IUPAC Gold Book · Giới hạn định lượng", "https://goldbook.iupac.org/terms/view/08022"], "34": ["OECD · Phạm vi các nghiên cứu GLP", "https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0194"], "35": ["IUPAC · Hai pha trong sắc ký", "https://goldbook.iupac.org/terms/view/C01075"], "37": ["David Harvey · Analytical Chemistry · Sự khác biệt về tính chất vật lý và hóa học trong phân riêng", "https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_by_David_Harvey/Analytical_Chemistry_Volume_I_%28Harvey%29/07%3A_Obtaining_and_Preparing_Samples_for_Analysis/7.05%3A_General_Theory_of_Separation_Effiiciency"], "38": ["Yale National Initiative · Gluten và tính nhớt đàn hồi của bột mì", "https://teachers.yale.edu/curriculum/units/2026/5/1/3"], "40": ["Oregon State University · Hình thái hoa bia và tuyến lupulin", "https://extension.oregonstate.edu/catalog/pub/em9115?reference=catalog"], "42": ["OpenStax Microbiology · Tổng quan đường phân, năng lượng và chuyển hóa", "https://openstax.org/books/microbiology/pages/8-summary"], "43": ["OpenStax Microbiology 8.3 · Các chất nhận electron cuối trong hô hấp", "https://openstax.org/books/microbiology/pages/8-3-cellular-respiration"], "45": ["IUPAC Gold Book · Trạng thái ổn định trong quá trình liên tục", "https://goldbook.iupac.org/terms/view/S05961"], "47": ["OpenStax Biology · Carbon trong hợp chất sinh học", "https://openstax.org/books/biology/pages/2-3-carbon"], "48": ["FAO · Cách ghi đơn vị và chọn cơ sở trong bảng thành phần thực phẩm", "https://www.fao.org/4/y4705e/y4705e14.htm"], "49": ["OpenStax Microbiology 5.3 · Nấm men, nấm sợi và hình thái", "https://openstax.org/books/microbiology/pages/5-3-fungi"], "50": ["EFSA · Danh pháp và phạm vi xác nhận danh tính", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12583925/"], "51": ["BIPM · VIM 4.14 · Độ phân giải", "https://jcgm.bipm.org/vim/en/4.14.html"], "52": ["BIPM · VIM 4.20 · Độ lệch thiết bị", "https://jcgm.bipm.org/vim/en/4.20.html"], "53": ["IUPAC · Enzyme cố định và khái niệm giá mang", "https://goldbook.iupac.org/terms/view/I02976"], "54": ["Journal of Food Engineering · Đường đẳng nhiệt hấp phụ ẩm của bột tinh bột", "https://www.sciencedirect.com/science/article/pii/S026087740300133X"], "55": ["ASQ · Đảm bảo chất lượng và kiểm soát chất lượng", "https://asq.org/quality-resources/quality-assurance-vs-control"], "57": ["Đối chiếu bánh có và không có gluten · Khung, nước và cấu trúc", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8834121/"], "60": ["UMCES · Nghịch lý Simpson khi gộp nhóm có cơ cấu khác nhau", "https://ian.umces.edu/site/assets/files/10904/integrating-and-applying-science-a-handbook-for-effective-coastal-ecosystem-assessment.pdf#page=138"], "61": ["Food Research International · Phân tích 2D và 3D cấu trúc ruột bánh", "https://www.sciencedirect.com/science/article/pii/S0963996907000956"], "64": ["General Microbiology · Chất nhận electron trong hô hấp kỵ khí", "https://openlibrary-repo.ecampusontario.ca/jspui/bitstream/123456789/842/4/General-Microbiology-1597164249._print.pdf#page=125"], "68": ["OpenStax · Điện tích riêng phần và lớp nước bao quanh ion (Concepts of Biology, 2.2)", "https://openstax.org/books/concepts-biology/pages/2-2-water"], "69": ["OpenStax · Khung chung, nhánh bên glycine và alanine (Biology 2e, 3.4)", "https://openstax.org/books/biology-2e/pages/3-4-proteins"], "71": ["FAO · Giả thiết khi quy đổi nitơ thành protein (Food energy, 2.1)", "https://www.fao.org/4/y5022e/y5022e03.htm"], "72": ["PubChem · Công thức và cấu trúc glycine, CID 750", "https://pubchem.ncbi.nlm.nih.gov/compound/gly"], "87": ["11.1 · Gliadin và glutenin trong khung bột mì · Tổng quan", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5899726/"], "89": ["11.1, 11.3 · Hình học lỗ và cấu trúc xốp của ruột bánh", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6098858/"], "90": ["11.2 · Cấu trúc và vai trò của tinh bột lúa mì trong bánh · Tổng quan", "https://pubmed.ncbi.nlm.nih.gov/37010110/"], "93": ["11.2 · Các cơ chế tạo màu ở vỏ bánh · Maillard và caramel hóa", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3032915/"], "94": ["11.3 · Công thức thể tích riêng và cách diễn giải số liệu bánh", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11816893/"], "95": ["11.3 · Quy đổi thước ảnh và phân tích hạt · ImageJ", "https://imagej.net/ij/docs/menus/analyze"], "99": ["LibreTexts · Ý nghĩa định lượng của diện tích đỉnh sắc ký", "https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/02%3A_Chromatography/2.05%3A_Gas_Chromatography_%28GC%29/2.5D%3A_Quantitating_with_GC"], "100": ["Biology LibreTexts · Đơn vị của tổng hoạt tính và hoạt tính riêng", "https://bio.libretexts.org/Bookshelves/Biochemistry/Supplemental_Modules_%28Biochemistry%29/5._Lab_Notes_Part_1/5.6%3A_Introduction_to_Protein_Purification"], "103": ["12.2 · Cách ghi phần trăm cồn trên nhãn · TTB", "https://www.ttb.gov/regulated-commodities/beverage-alcohol/beer/labeling/malt-beverage-alcohol-content/"], "106": ["12.3 · Tổng quan hình thái và độ bền bọt trong đồ uống", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6963625/"], "107": ["12.3 · Độ đục và tán xạ · IUPAC Gold Book", "https://goldbook.iupac.org/terms/view/T06533"], "108": ["12.3 · Thang ưa thích và phân biệt cách đánh giá cảm quan", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8634475/"], "109": ["12.3 · Suy giảm cường độ truyền qua · IUPAC Gold Book", "https://goldbook.iupac.org/terms/view/A00513"], "200": ["NI · Tín hiệu tương tự và hiện tượng bỏ sót dao động khi lấy mẫu", "https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/acquiring-an-analog-signal--bandwidth--nyquist-sampling-theorem-.html"], "201": ["Kansas State University · Water Activity of Foods", "https://bookstore.ksre.k-state.edu/download/water-activity-of-foods_MF3674#page=1"], "202": ["Stanford Encyclopedia of Philosophy · Nghịch lý Simpson", "https://plato.stanford.edu/entries/paradox-simpson/"], "203": ["Florida State University · Đọc hình cắt qua vật thể ba chiều", "https://micro.magnet.fsu.edu/primer/digitalimaging/russ/stereology.html"], "204": ["Lazic · Vấn đề lặp giả trong đánh giá dữ liệu quan sát", "https://pubmed.ncbi.nlm.nih.gov/20074371/"], "205": ["Foods · Sự biến đổi của bọt trong đồ uống có gas", "https://pubmed.ncbi.nlm.nih.gov/31756920/"], "58": ["Tổng quan · Hình thức bên ngoài và kỳ vọng cảm quan khi quan sát bia", "https://pubmed.ncbi.nlm.nih.gov/31732080/"]};
const header=(n,s,nos,spec)=>bai({id:'CH3359-'+n,code:'CH3359',n,k:n,sec:n+'.'+s,refs:nos.map(k=>refs[k]),duration:5300,...spec});
const phase=(name,lead,draw,check,duration=5300)=>({name,lead,draw,check,duration});
const ask=(q,a,b,c,w,u,v)=>quiz(q,a,b,c,w,u,v);
const calc=(q,a,unit,why,nudge,tol=0)=>({...number(q,a,unit,tol,why),nudge});
const put=(q,k,v,why,nudge,require={})=>({...move(q,k,v,why),nudge,require});
const L=(x,y,v,s=18,col=ink,b=570)=>txt(x,y,v,s,col,b,'start');
const R=(x,y,v,s=18,col=ink,b=570)=>txt(x,y,v,s,col,b,'end');
const M=(x,y,v,s=18,col=ink,b=570)=>txt(x,y,v,s,col,b);
const box=(x,y,w,h,bg=paper,col=wire,r=12,t=1.4)=>row(x,y,w,h,r,bg,col,t);
const H=(x1,x2,y,w=1.4,col=wire,a='')=>line(x1,y,x2,y,col,w,a);
const V=(x,y1,y2,w=1.4,col=wire,a='')=>line(x,y1,x,y2,col,w,a);
const head=(name,sub)=>L(22,34,name,22,ink,720)+R(818,33,sub,17,stone,610)+H(22,818,51);
const halo=(x,y,r,col,w=2.5,a='')=>dot(x,y,r,'none',col,w,a);
const tdot=(x,y,r,col)=>dot(x,y,r,col,paper,2)+dot(x-r*.33,y-r*.34,r*.27,'#ffffff86');
const drop=(body,x,y,opacity=1)=>group(body,'translate('+x+' '+y+')',opacity);
const ghost=(body,alpha)=>group(body,'',cap(alpha));
const trace=(d,amt,col=teal,w=3)=>path(d,col,w,'none','pathLength="1" stroke-dasharray="'+cap(amt)+' 1"');
const hit=(key,val,body)=>group(body,'',1,tap(key,val));
const btn=(x,y,w,h,v,k,j,c,col=teal,sz=17)=>hit(k,j,row(x,y,w,h,9,c===j?col:paper,c===j?col:wire,1.6)+M(x+w/2,y+h/2+sz*.35,v,sz,c===j?paper:ink,c===j?710:560));
const piece=(x,y,w,v,col=teal,bg=fog,sz=17)=>row(x,y,w,34,8,bg)+M(x+w/2,y+23,v,sz,col,700);
const fmt=(v,k=2)=>v.toLocaleString('vi-VN',{maximumFractionDigits:k});
const sig=(v,k=2)=>(v>0?'+':'')+fmt(v,k).replace('-','−');
const ov=(x,y,rx,ry,bg=paper,col=wire,w=2,extra='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+bg+'" stroke="'+col+'" stroke-width="'+w+'" '+extra+'/>';
const polyFill=(points,bg,col='none',w=1.7,opts='')=>path('M'+points.map(p=>p.join(' ')).join('L')+'Z',col,w,bg,opts);
const inside=({x,y},x0,y0,x1,y1)=>x0<=x&&x<=x1&&y0<=y&&y<=y1;
const slide=(key,x0,x1,a,b,step=1)=>({x})=>({[key]:a+Math.round(cap((x-x0)/(x1-x0))*(b-a)/step)*step});
function rail(x,y,w,v,lo,hi,col,ticks=4){
 let p=x+w*(v-lo)/(hi-lo);
 return H(x,x+w,y,4,wire)+H(x,p,y,4,col)+range(ticks+1,j=>V(x+w*j/ticks,y-6,y+6,1.5,stone))+halo(p,y,14,col,1.5,dash)+dot(p,y,9,col,paper,1.5)
}
const hzero=(o,j)=>o===j?1:.32;
const tag=(x,y,a,k=teal)=>tdot(x,y-6,7,k)+L(x+13,y,a,16,stone);
const hint=(text,sub='')=>box(18,445,804,58,'#eff2e8','#d5dfcf')+(sub?L(34,469,text,17,teal,710)+L(34,492,sub,16):M(420,480,text,18,teal,670));
const alt=(x,y,v,n,k,c)=>btn(x,y,122,36,v,n,k,c);
const tri=(x,y,r,col)=>polyFill([[x,y-r],[x+r*.9,y+r*.65],[x-r*.9,y+r*.65]],col,paper,1.5);
const diamond=(x,y,r,col)=>polyFill([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],col,paper,1.5);
const lerp=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)];
const bounce=(a,b,u,h=0)=>{let v=lerp(a,b,u);v[1]-=4*h*u*(1-u);return v};
const miniText=(lab,x,y,s,c=stone)=>lab?M(x,y,s,16,c,600):'';
const circ=(x,y,r,c,lab='C')=>dot(x,y,r,c,paper,1.5)+M(x,y+Math.min(r*.41,6.3),lab,Math.min(r*1.1,17),paper,710);
const pi=Math.PI;

// 1 • Carbon và electron được ghi trên hai lớp tách rời.
function carb(i,c,t,lab){
 const alc=c.end===0,m=i===0?map(t,.06,.92):1,u=i===0?0:i===1?map(t,.08,.94):1;
 const stage=i===0?'Đường phân':i===1?'Sau pyruvate':i===2?'NADH trả electron':i===3?'Đọc hai sổ':'Dữ kiện nào còn thiếu?';
 let body=head(stage,'Một glucose · hai nhánh lý tưởng')+
 btn(20,65,174,38,'Ethanol','end',0,c.end,sea)+btn(202,65,174,38,'Lactate','end',1,c.end,teal)+
 L(415,90,'Theo một C',17,stone)+range(6,k=>btn(539+47*k,66,41,36,String(k+1),'mark',k,c.mark,brick));
 let a=box(18,119,202,192)+box(243,119,211,192)+box(478,119,344,192);
 a+=M(119,147,'Glucose',19,ink,700)+M(349,147,'2 pyruvate',19,ink,700)+M(650,147,alc?'2 ethanol + 2 CO₂':'2 lactate',19,ink,700);
 let carbon=(x,y,k,col,muted=false)=>{
  const b=c.mark===k&&!muted;
  return (b?halo(x,y,18,brick,2):'')+circ(x,y,13,muted?'#a9b5bb':b?brick:col,lab?String(k+1):'')
 };
 let p=[...Array(6).keys()].map(k=>[119+44*Math.cos(-pi/2+pi*k/3),211+44*Math.sin(-pi/2+pi*k/3)]),
 q=p.map((_,k)=>[301+48*(k%3),187+64*Math.floor(k/3)]),
 r=q.map((_,k)=>[alc?[549,597,743][k%3]:602+48*(k%3),187+64*Math.floor(k/3)]);
 a+=arr(219,220,241,220,stone,2.6,8)+arr(453,220,476,220,stone,2.6,8);
 // Các chấm là thẻ đếm, không phải thứ tự nguyên tử của glucose.
 for(let j=0;j<2;j++){
  let y=q[j*3][1];
  a+=H(301,397,y,3,pale);
  if(i>0)a+=H(r[j*3][0],r[j*3+(alc?1:2)][0],y,3,pale);
  if(alc&&i>0)a+=ghost(M(657,y+6,'+',23,stone)+M(708,y+5,'O',16,brick,650)+M(778,y+5,'O',16,brick,650)+H(716,726,y-2,1.6,brick)+H(716,726,y+2,1.6,brick)+H(760,770,y-2,1.6,brick)+H(760,770,y+2,1.6,brick),u)
 }
 for(let k=0;k<6;k++){
  a+=carbon(...p[k],k,plum);
  a+=ghost(carbon(...q[k],k,teal),m*.86);
  if(i>0)a+=ghost(carbon(...r[k],k,alc&&k%3===2?ochre:sea),u);
 }
 if(i<2)for(let k=0;k<6;k++){
  const t1=i?u:m;
  if(t1>0&&t1<1&&k===c.mark){let f=bounce(i?q[k]:p[k],i?r[k]:q[k],t1,k<3?-29:34);a+=halo(...f,14,brick,3)+tdot(...f,7,brick)}
 }
 if(lab)a+=miniText(true,119,294,'6 C ở đầu')+miniText(true,349,294,'2 × 3 C')+miniText(true,650,294,i===0?'Sản phẩm ở pha sau':alc?'2 × 2 C + 2 × 1 C':'2 × 3 C');
 body+=a+box(18,325,804,105,blue,'#ccdce9');
 const loop=i===0?m:i===1?1:i===2?1-map(t,.08,.9):1-map(t,.55,.97);
 let left=249,right=600,dz=i>=2;
 body+=L(36,355,'Sổ electron',17,sea,700)+L(36,385,'Mỗi thẻ mang',16,stone)+L(36,407,'một cặp e⁻',16,stone)+
 piece(189,358,120,'2 NAD⁺',teal,mint)+piece(540,358,120,'2 NADH',sea,sky)+
 arr(316,363,533,363,dz?wire:teal,2.6)+arr(533,393,316,393,dz?sea:wire,2.6)+
 M(425,341,'Nhận khi đường phân',15,dz?stone:teal)+M(425,421,'Trả sau đường phân',15,dz?sea:stone);
 for(let j=0;j<2;j++){
  let x=mix(333,491,loop)+j*27,y=dz?393:363;
  body+=circ(x,y,13,dz?sea:teal,'2e')
 }
 body+=V(676,342,414,1.5,'#c5d7e8')+M(748,355,'ATP ròng',16,stone)+M(748,382,'+2',23,teal,750)+M(748,409,'đường phân',16,stone);
 let focus=alc&&c.mark%3===2?'CO₂':alc?'ethanol':'lactate';
 let note=i===4?'Cả hai đường trong hình đều không cần O₂ làm chất nhận cuối.':i===0?'Lần theo sáu thẻ C. Mỗi nhóm mới phải chứa ba thẻ.':i===1?(alc?'Mỗi pyruvate mất một C ở dạng CO₂. Phần hai C đi qua acetaldehyde.':'Mỗi pyruvate nhận electron để tạo lactate. Ba carbon vẫn ở cùng nhóm.'):i===2?'Hai NADH nhường electron cho hai chất nhận hữu cơ, tái tạo hai NAD⁺.':'Trên sơ đồ đếm này, thẻ '+(c.mark+1)+' nằm ở '+focus+'.';
 body+=hint(note,'Số trên thẻ chỉ để đếm. Ba ô là ba mốc khác nhau, không cộng số C của cả ba ô.');
 return {svg:body,look:[
  '**Theo C trước.** Một vòng sáu thẻ giúp đếm số carbon của glucose. Hai nhóm ba thẻ cùng biểu diễn tổng sáu C. Phía dưới là một sổ khác, dùng để theo electron.',
  alc?'**Đếm hai ngăn sản phẩm.** Cứ một nhánh ba carbon thì có một nhóm hai carbon đi vào ethanol và một carbon đi vào CO₂. Đây là hai giai đoạn tách CO₂ rồi khử acetaldehyde.':'**Mỗi nhánh giữ ba carbon.** Pyruvate được khử thành lactate. Ở nhánh đồng hình lý tưởng này không tách CO₂ từ pyruvate.',
  '**Theo chiều mũi tên dưới.** NADH nhường một cặp electron rồi trở về NAD⁺. Trong nhánh đang chọn, chất nhận trực tiếp là '+(alc?'acetaldehyde.':'pyruvate.'),
  '**Đổi nhánh, giữ một glucose.** Còn '+(alc?'bốn':'sáu')+' carbon trong sản phẩm hữu cơ và '+(alc?'hai':'không có')+' carbon trong CO₂. Hai nhánh cho cùng số lượt tái tạo NAD⁺.',
  '**Thử phản ví dụ.** Hai nhánh này đều đưa electron về chất nhận hữu cơ. Một chuỗi hô hấp có thể dùng chất nhận khác O₂. Cần biết thêm đường đi của electron.'
 ][i]}
}
header(1,2,[18,4,43],{
 label:'Một glucose, hai cách đếm',related:[11,12],preview:[2,{mark:2}],
 goal:'Theo dõi từng thẻ carbon từ glucose đến sản phẩm, rồi giải thích vì sao tế bào cần tái tạo NAD⁺. Đổi giữa mô hình ethanol và lactate.',
 source:'Sơ đồ khái niệm vẽ mới từ hai con đường tiêu biểu trong OpenStax. Mỗi chấm có số là một đơn vị đếm carbon. Mỗi thẻ tròn nhỏ ở sổ electron là một cặp electron. Hình đã lược nước, proton và các phản ứng trung gian.',
 limit:'Số trên thẻ do bài tự đặt. Không suy ra vị trí carbon trong phân tử thật từ số thẻ. Mô hình chỉ so hai phương trình lý tưởng với đường phân cổ điển, không dự báo thành phần của một sản phẩm thực.',
 controls:[['end','Nhánh lý tưởng',['Ethanol','Lactate'],0],['mark','Mã thẻ được theo dõi',['1','2','3','4','5','6'],2]],
 steps:[
 phase('Theo sáu carbon','Bắt đầu bằng sáu đồng xu. Chia chúng thành hai nhóm bằng nhau. Trong hình, đồng xu là đơn vị đếm C, mỗi nhóm ba C là một pyruvate. Đường phân còn chuyển hai NAD⁺ thành hai NADH và tạo ròng hai ATP. Đừng lấy số ATP cộng với số C.','Vẽ ba khung. Khung đầu sáu chấm, giữa hai nhóm ba chấm. Đặt hai thẻ NADH ở một dòng riêng bên dưới.',(_,c)=>calc('Sau đường phân của một glucose, tổng số nguyên tử C ở cả hai pyruvate là bao nhiêu?',6,'C','Mỗi pyruvate có ba C. Hai phân tử có sáu C, bằng số C ở glucose.','Đếm một cột thời điểm, đừng cộng cả cột trước và cột sau.')),
 phase('Giữ một C hay tách thành khí','Chọn ethanol và tua chậm. Pyruvate ba carbon cho acetaldehyde hai carbon cùng một CO₂. Acetaldehyde nhận electron để thành ethanol. Chuyển sang lactate, lần này cả ba carbon của mỗi pyruvate đều ở lại sản phẩm hữu cơ.','Từ hai cụm ba chấm, vẽ riêng nhánh mất một C và nhánh giữ đủ ba C. Dùng nét chấm cho phần đi vào CO₂.',(_,c)=>calc('Với một glucose ở nhánh đang chọn, tổng số C đi vào sản phẩm hữu cơ cuối là bao nhiêu?',c.end?6:4,'C',c.end?'Hai lactate mỗi phân tử có ba carbon.':'Hai ethanol mỗi phân tử có hai carbon. Hai carbon khác nằm trong CO₂.','Đếm carbon của ethanol hoặc lactate, tách riêng carbon trong CO₂.')),
 phase('Khép vòng chất mang','Chỉ theo dòng màu lam. Từ NADH, cặp electron chuyển sang chất hữu cơ nhận electron. NAD⁺ được tái tạo để có thể tiếp tục tham gia đường phân. Hai ATP ròng đã được tạo ở đường phân, không phát sinh từ thao tác trả thẻ trong sơ đồ này.','Kẻ hai mũi tên ngược chiều giữa NAD⁺ và NADH. Trên mũi tên trở về, ghi tên chất nhận trực tiếp trong nhánh đang chọn.',(_,c)=>ask('Chất nào nhận electron trực tiếp từ NADH ở bước tạo sản phẩm hữu cơ cuối của nhánh đang chọn?',c.end?'Pyruvate':'Acetaldehyde',c.end?'Acetaldehyde':'Pyruvate','O₂',c.end?'Pyruvate nhận electron để tạo lactate và tái tạo NAD⁺.':'Sau khi pyruvate mất CO₂, acetaldehyde nhận electron để tạo ethanol.','Phân biệt chất ở đầu nhánh với chất thật sự nhận electron.','Trong hai mô hình này, chất nhận ở bước cuối là chất hữu cơ.')),
 phase('Suy ngược từ hai sổ','Một phiếu chỉ ghi tái tạo hai NAD⁺. Cả hai cách chia carbon đều tương thích. Bây giờ thêm điều kiện có bốn C trong sản phẩm hữu cơ cuối. Thử đổi lựa chọn trên hình và giải thích vì sao lúc này chỉ một nhánh phù hợp.','Vẽ hai dòng có cùng hai NAD⁺. Ghi số C hữu cơ khác nhau ở đầu mỗi dòng rồi khoanh dữ kiện có sức phân biệt.',put('Chọn nhánh có đúng bốn carbon trong tổng sản phẩm hữu cơ cuối của một glucose.','end',0,'Hai ethanol mang bốn C. Hai C khác ở hai phân tử CO₂. Chỉ số NAD⁺ tái tạo đứng riêng không phân biệt được hai nhánh.','Ở mỗi pyruvate, hãy tìm một thẻ đã ra khỏi nhóm hữu cơ.')),
 phase('Kiểm tra một câu khái quát','Từ hai mô hình, một người kết luận mọi chuyển hóa không dùng O₂ đều là lên men. Hãy thử dựng trường hợp hô hấp sử dụng chất nhận cuối khác O₂. Lúc này đặc điểm có ích là đường đi của electron qua chuỗi truyền, không phải riêng tên của khí.','Ở cạnh trang, thêm dòng thứ ba cho chuỗi truyền electron với chất nhận cuối khác O₂. Gạch chân phần đã thay đổi.',ask('Một hồ sơ chỉ nói O₂ không phải chất nhận cuối. Vì sao chưa xác định được đây là lên men?','Hô hấp kỵ khí cũng phù hợp dữ kiện này','Lên men tiêu biểu phải nhận electron bằng O₂','Hễ tạo ATP thì đều là hô hấp','Hô hấp kỵ khí dùng chuỗi truyền electron và chất nhận cuối khác O₂. Cần phân biệt với hai ví dụ lên men đang xem.','Hai nhánh vừa xem dùng chất hữu cơ ở bước tái oxy hóa NADH.','Đường phân vẫn có thể tạo ATP bằng phosphoryl hóa ở mức cơ chất.'))
 ],
 sketch:{phase:1,values:{end:0,mark:2},connect:true,prompt:'Ở nhánh ethanol, lần theo tâm nhóm pyruvate trên đến tâm cặp carbon hữu cơ và carbon của CO₂ trên cùng hàng.',pins:[['Tâm pyruvate trên',349,187,22],['Giữa hai C của ethanol phía trên',573,187,22],['C của CO₂ phía trên',743,187,17]],answer:'Điểm thứ hai và thứ ba là hai đích khác nhau. Đường nối chỉ giúp lần theo số C, không biểu diễn ethanol biến thành CO₂.'},scene:carb
});

// 2 • Kiểm kê các đơn vị vật chất trên một sổ đã cho.
const stock=(c,j)=>[12,12+2*j,12,12-j][c.mode];
const amt=c=>[[0,0],[3,1],[2,2],[1,2]][c.mode];
function ledger(i,c,t,lab){
 const [a,b]=amt(c),k=c.at,S=stock(c,k),prev=stock(c,k-1),p=map(t,.12,.86),x=j=>477+73*j,y=v=>385-v*9;
 let s=head(['Chọn đường biên','Theo một khoảng','Đặt số dư lên trục','Làm ngược từ số cuối','So hai bản ghi'][i],'Bảo toàn thẻ · không sinh thêm hoặc mất đi');
 s+=range(4,j=>btn(20+j*201,64,195,38,['A · hai cổng nghỉ','B · 3 vào, 1 ra','C · 2 vào, 2 ra','D · 1 vào, 2 ra'][j],'mode',j,c.mode,j===3?brick:teal,16));
 s+=box(18,117,391,310)+box(422,117,400,310);
 s+=M(213,147,'Từ mốc '+(k-1)+' đến mốc '+k,19,ink,700)+M(622,147,'Số thẻ trong kho',19,ink,700);
 s+=box(107,173,212,179,'#f2f6f1',teal,17,2.5);
 const pos=j=>[135+(j%5)*39,197+Math.floor(j/5)*40];
 let base=prev-b;
 for(let j=0;j<base;j++)s+=tdot(...pos(j),12,sea);
 const step=j=>[64,219+j*39],out=j=>[365,223+j*39];
 for(let j=0;j<b;j++)s+=tdot(...lerp(pos(prev-1-j),out(j),map(p,.05,.58)),12,brick);
 for(let j=0;j<a;j++)s+=tdot(...lerp(step(j),pos(base+j),map(p,.46,1)),12,teal);
 s+=M(62,189,'+'+a,19,teal,700)+M(365,189,'−'+b,19,brick,700);
 if(a)s+=arr(42,335,101,335,teal,3);else s+=H(44,84,335,2,stone,dash);
 if(b)s+=arr(325,335,384,335,brick,3);else s+=H(343,383,335,2,stone,dash);
 if(lab)s+=M(64,365,'Vào',17,teal)+M(365,365,'Ra',17,brick);
 s+=M(213,400,(i===3?'?':prev)+' + '+a+' − '+b+' = '+(p>=.995?S:'…'),21,ink,690);
 for(let j=0;j<=20;j+=4){
  s+=H(x(0),x(4),y(j),j?1:2,j===12?'#b1c2cf':j?pale:stone,j?'stroke-dasharray="4 4"':'')+R(464,y(j)+5,String(j),15,stone);
 }
 s+=V(477,193,385,1.6,stone);
 if(i===4&&c.mode!==0)s+=H(x(0),x(4),y(12),2.5,plum,dash);
 let r=(i===2||i===4)?4*t:k-1+p;
 const pts=Array.from({length:5},(_,j)=>[x(j),y(stock(c,j))]);
 const data=pts.filter((_,j)=>j<=r);
 if(r<4)data.push(lerp(pts[Math.floor(r)],pts[Math.floor(r)+1],r%1));
 s+=poly(data,teal,3.3)+V(x(k),189,385,1.7,brick,dash);
 for(let j=0;j<=4;j++){
  let [px,py]=pts[j];
  if(j<=r){
   s+=tdot(px,py,7,j===k?brick:teal);
   if(lab&&!(i===3&&j===k-1))s+=M(px,py-14,stock(c,j),16,teal,710)
  }
  s+=M(px,407,j,16,j===k?brick:stone,j===k?740:500);
 }
 s+=L(458,173,'Kéo đường dọc để đổi mốc',15,stone,510);
 let equal=c.mode===0||c.mode===2;
 const notes=[
 'Ranh giới xanh xác định phần phải đếm. Các thẻ ở bên ngoài không tính vào số dư.',
 'Số cuối trừ số đầu bằng '+sig(S-prev)+'. Đây là biến thiên ròng, dù số thẻ đi qua cổng là '+(a+b)+'.',
 'Mỗi khoảng dài như nhau. Hiệu hai số liên tiếp là '+sig(a-b)+' thẻ mỗi khoảng.',
 'Lùi một mốc bằng cách lấy số cuối trừ phần vào rồi cộng lại phần ra.',
 equal?'A và C đều có 12 thẻ ở mọi mốc. Riêng C vẫn có thẻ đi qua hai cổng.':'Đường tím là sổ A. So độ dốc của sổ đã chọn với sổ A.'
 ];
 s+=hint(notes[i],'Mốc 0 có 12 thẻ. Các đoạn nối chỉ dẫn mắt giữa hai lần ghi, không phải phép đo ở giữa.');
 return {svg:s,look:'**Bản '+('ABCD'[c.mode])+' · khoảng '+k+'.** Sổ ghi '+a+' thẻ đi vào và '+b+' thẻ đi ra. '+(i===3?'Biết số cuối là '+S+'. Đi ngược chiều của từng thay đổi.':'Tổng đã qua hai cổng là '+(a+b)+'. Mức thay đổi của số thẻ trong ranh giới là '+sig(a-b)+'.')+' '+(i===4?'Đường thẳng ngang cho biết số dư bằng nhau qua các mốc, chưa mô tả số lượt trao đổi.':'')}
}
header(2,1,[45],{
 label:'Hai cổng, một đường nằm ngang',preview:[4,{mode:1,at:3}],related:[4,10],
 goal:'Theo dõi đường biên của một kho thẻ. Nhìn từng thẻ đi qua cổng, đọc lại số dư rồi tìm hai sổ có đường tổng lượng giống hệt nhau.',
 source:'Mô hình đếm độc lập với hệ sinh học. Bốn sổ giả định dùng cùng số ban đầu và các khoảng bằng nhau. Phần số học lấy từ định luật bảo toàn. Đường ngang dùng để phân biệt biến thiên ròng và trao đổi.',
 limit:'Đây là sổ tổng lượng của một đại lượng được bảo toàn. Một đường nằm ngang riêng lẻ không cho phép nói mọi đại lượng đều ở trạng thái ổn định. Hoạt họa dịch thẻ lần lượt để dễ đếm, không xác định thời điểm thực của trao đổi.',
 controls:[['mode','Sổ đang xem',['A · nghỉ','B · tăng','C · qua lại','D · giảm'],2],['at','Mốc cuối của khoảng',1,4,1,3,'']],
 drag:(p,c,i)=>inside(p,481,172,801,418)?slide('at',550,769,1,4):null,
 steps:[
 phase('Khoanh phần cần kiểm kê','Có 12 thẻ ở mốc đầu. Một bạn đếm cả thẻ ở ngoài cổng vì vẫn nhìn thấy chúng trên giấy. Thử tua lại, quan sát đường xanh và nói rõ thẻ nào đang thuộc kho. Số dư là một ảnh chụp tại một mốc. Số đi qua một cổng lại cần cả một khoảng.','Vẽ khung kín, đánh dấu hai nơi mũi tên cắt biên. Ký hiệu S trong khung, I và O trên hai mũi tên.',ask('Đại lượng nào chỉ cần một ảnh chụp toàn kho ở một mốc để đếm?','Số thẻ trong biên của kho','Tổng thẻ đã đi vào từ đầu ngày','Tổng thẻ đã đi ra từ đầu ngày','Đếm thẻ đang nằm trong kho là đo một lượng hiện có.','Một ảnh cuối kỳ không ghi lịch sử đi vào.','Số ra có thể đã được bù lại bằng các thẻ đi vào.')),
 phase('Theo một thẻ qua cổng','Chọn C. Đếm số thẻ đỏ đi ra và xanh đi vào. Hai thao tác cho bốn lượt qua cổng nhưng kho vẫn có mười hai thẻ. Đổi sang B, kiểm tra phép tính bằng cách đếm mỗi hàng đủ năm.','Chép nguyên một dòng gồm số đầu, số vào, số ra và số cuối. Dùng hai ký hiệu khác nhau cho tổng qua cổng và phần tăng thêm.',(_,c)=>calc('Trong đúng một khoảng ở sổ đang chọn, tổng số lượt đi qua cả hai cổng là bao nhiêu?',amt(c)[0]+amt(c)[1],'lượt','Tổng số lượt cần cộng cả hai hướng. Khi tính biến thiên mới trừ phần đi ra.','Hãy chia trang thành hai cột đếm.')),
 phase('Nối những mốc cách đều','Đổi sổ rồi tua đường tổng lượng. Kéo vạch dọc qua ba khoảng liên tiếp. Khi đường tăng đều, mức tăng từng khoảng là hằng số, còn bản thân số thẻ thay đổi. Khi đường nằm ngang, hiệu hai số dư bằng không.','Vẽ trục bắt đầu từ 0. Đặt số 12 ở mốc 0 và ba điểm tiếp theo của sổ B. Tô phần tăng theo phương đứng.',(_,c)=>calc('So với mốc 0, đến hết mốc 4 số thẻ của sổ này thay đổi bao nhiêu? Ghi cả dấu nếu giảm.',stock(c,4)-12,'thẻ','Có bốn khoảng. Mỗi khoảng làm thay đổi số dư bằng lượng vào trừ lượng ra.','Đừng lấy số thẻ ở mốc 4 làm độ thay đổi.')),
 phase('Khôi phục một ô trống','Giả sử chỉ còn dòng của một khoảng và số cuối. Tạm che đường bên phải, dựng lại số đầu bằng cách đảo phép cộng và trừ. Đối chiếu với đồ thị. Nếu chỉ còn số cuối mà mất cả hai số qua cổng, nhiều số đầu đều có thể phù hợp.','Đọc biểu thức từ phải sang trái. Viết S đầu = S cuối − I + O, rồi thế số từ một khoảng tùy chọn.',(_,c)=>calc('Số thẻ trong kho ngay trước khoảng đang đánh dấu là bao nhiêu?',stock(c,c.at-1),'thẻ','Số cuối bằng số đầu cộng phần vào rồi trừ phần ra. Vì vậy, bỏ phần đã vào và bù lại phần đã ra.','Lùi một mốc trên trục, không lùi về ngày đầu.')),
 phase('Tìm đường trùng nhau','Lấy A làm đường tham chiếu. Tìm sổ có cổng hoạt động nhưng đường tổng lượng trùng với A. Dùng phản ví dụ này khi gặp phát biểu “đường ngang đồng nghĩa hệ không trao đổi”. Nếu phải xét nồng độ, còn cần biết thể tích ở mỗi mốc.','Vẽ hai kho với số dư bằng nhau tại mọi mốc. Một kho không có mũi tên, kho kia có hai mũi tên ngược hướng bằng nhau.',put('Đặt sổ có trao đổi qua cả hai cổng và số dư trùng với A ở mọi mốc.','mode',2,'Sổ C có hai thẻ vào và hai thẻ ra trong mỗi khoảng. Cả bốn hiệu liên tiếp đều bằng 0.','Chọn một sổ có tổng lượt dương nhưng hiệu bằng 0.'))
 ],
 sketch:{phase:2,values:{mode:1,at:3},connect:true,prompt:'Vẽ lại sổ B từ mốc 0 tới mốc 3, dùng đúng tọa độ tâm các điểm đo.',pins:[['Mốc 0 · 12 thẻ',477,277,16],['Mốc 1 · 14 thẻ',550,259,16],['Mốc 2 · 16 thẻ',623,241,16],['Mốc 3 · 18 thẻ',696,223,16]],answer:'Mỗi đoạn tiến một đơn vị theo phương ngang và hai thẻ theo phương đứng. Hệ vẫn biến thiên dù số thẻ vào và ra trong từng khoảng đều như nhau từ kỳ này sang kỳ khác.'},scene:ledger
});

// 3 • Nhìn hình thái trước rồi nhận ra quan hệ giữa các ảnh.
function yeastView(x,y,scale=1,angle=0,bud=true,alpha=1){
 let u=ov(0,0,54,65,'#dbb388','#885636',2.4)+ov(0,0,48,59,'#f9e5c7','#ba7650',1.4)+ov(0,0,44,55,'#faefd8',teal,2);
 u+=ov(10,12,24,30,'#c4e2e5','#609ca2',1.7)+ov(13,13,17,22,'#d7eceb','none')+
 ov(-14,-18,15,13,'#c7a5d3',plum,2)+dot(-15,-17,5,plum)+ov(-21,26,8,5,'#ecd195',ochre,1.4);
 for(let [a,b]of [[12,-35],[30,-21],[-27,5],[-8,40],[31,31],[-34,-13]])u+=dot(a,b,3,ochre);
 u+=path('M-39 -16 Q-32 -49 0 -50','#fffef4',4);
 if(bud)u+=group(ov(45,-50,29,32,'#dbb388','#885636',2.2)+ov(45,-50,23,26,'#fff3db',teal,1.6)+ov(50,-53,11,13,'#c4e2e5','#609ca2',1.5)+dot(36,-39,2.7,ochre)+path('M22 -39 Q28 -25 43 -20',brick,3.5),'',alpha);
 return group(u,'translate('+x+' '+y+') rotate('+angle+') scale('+scale+')')
}
function mold(x,y,scale=1,u=1){
 let a='';
 const paths=['M-122 4 Q-66 -10 -21 8 T110 5','M-14 11 Q17 -28 27 -80','M23 17 Q61 46 56 79'];
 for(let [w,col]of [[32,'#805439'],[27,'#e0bd8e'],[21,teal],[18,'#fbf1d7']]){
  for(let p of paths)a+=path(p,col,w,'none','pathLength="1" stroke-dasharray="'+Math.max(.05,u)+' 1"')
 }
 let sep='';
 for(let [x1,y1,d]of [[-72,-2,0],[-36,4,13],[34,17,0],[79,14,-11],[15,-42,28],[49,45,-28]]){
  sep+=group(line(0,-10,0,-2,teal,2.7)+line(0,2,0,10,teal,2.7),'translate('+x1+' '+y1+') rotate('+d+')')
 }
 for(let [x1,y1]of [[-96,0],[-55,1],[12,15],[55,17],[95,9],[22,-60],[56,64]])sep+=ov(x1,y1,5.4,3.6,'#c7a5d3',plum,1);
 return group(a+ghost(sep,map(u,.8,1)),'translate('+x+' '+y+') scale('+scale+')')
}
function provenance(i,c,t,lab){
 const j=c.sample,k=c.copies;
 let s=head(i<2?'Đọc đặc điểm nhìn thấy':'Một hồ sơ, nhiều khung ảnh','Tranh khái niệm · không cùng tỷ lệ');
 s+=btn(20,64,194,37,'A · Tế bào lẻ','sample',0,j)+btn(223,64,194,37,'B · Dạng sợi','sample',1,j)+btn(425,64,194,37,'C · Khung nhỏ','sample',2,j)+btn(628,64,192,37,'D · Thiếu mép','sample',3,j);
 if(i<2){
  s+=box(19,116,454,311)+box(486,116,335,311);
  const a=map(t,.1,.95);
  if(j===0||j===2){
   s+=yeastView(200,277,1.54,0,j===0,i===0?a:1);
   if(lab){
    s+=poly([[201,295],[303,295],[322,326]],sea,1.8)+L(327,333,'Không bào',17,sea);
    s+=poly([[178,249],[109,173],[84,173]],plum,1.8)+L(40,161,'Nhân',17,plum);
    s+=poly([[122,292],[76,355],[55,355]],ochre,1.8)+L(39,381,'Vách',17,ochre);
    if(j===0)s+=ghost(poly([[294,187],[334,162],[352,162]],brick,2)+L(358,168,'Chồi',17,brick),i===0?a:1)
   }
  }else{
   if(j===1)s+=mold(240,270,1.37,i===0?mix(.25,1,a):1);
   else s+=mold(240,270,1.37)+box(38,124,415,125,'#e8e6e0','#c7c2b7',2)+box(38,307,415,109,'#e8e6e0','#c7c2b7',2);
   if(lab&&j===1)s+=ghost(poly([[167,264],[112,214],[78,214]],brick,1.7)+L(50,200,'Sợi dài',17,brick)+poly([[245,265],[335,205],[380,205]],teal,2)+M(381,189,'Chỗ phân nhánh',16,teal)+poly([[348,289],[388,353]],ochre,1.7)+M(378,377,'Vách ngăn',16,ochre),i===0?a:1);
   if(j===3)s+=M(245,184,'Vùng ngoài khung',18,stone)+M(245,367,'Vùng ngoài khung',18,stone)
  }
  s+=L(508,149,'Phiếu quan sát '+('ABCD'[j]),20,ink,730)+H(506,799,167);
  let rows=[['Đường bao',['Dạng bầu dục','Dạng ống','Dạng bầu dục','Dạng ống'][j]],['Chồi bên',['Thấy rõ','Không thấy','Không thấy','Không thấy'][j]],['Nhánh dài',['Không thấy','Thấy rõ','Không thấy','Bị che'][j]],['Có mã loài?','Chưa có']];
  for(let z=0;z<rows.length;z++)s+=ghost(L(508,205+z*56,rows[z][0],16,stone)+R(799,205+z*56,rows[z][1],17,z===3?brick:teal,690)+(z<3?H(508,799,226+z*56,1,pale):''),i===1?map(t,z*.17,z*.17+.33):1);
  s+=hint('Chỉ ghi dấu hiệu nằm trong khung ảnh. Mỗi nhận xét cần gắn với một vị trí.','A và C là hai khung từ cùng một minh họa. B và D cũng chung một hình gốc.');
 }else{
  s+=box(19,118,802,235);
  let total=4+k,loc=j=>[70+j*100,273];
  for(let n=0;n<2;n++){
   let x=211+n*416;
   s+=piece(x-107,133,214,n?'Gốc II · sợi':'Gốc I · bầu dục',n?plum:teal,n?lilac:fog);
  }
  for(let n=0;n<total;n++){
   let g=n%2,z=n%4,[x,y]=loc(n),u=map(t,n*.06,n*.06+.5);
   s+=ghost(line(211+416*g,168,x,223,g?plum:teal,1.75,n>=4?dash:'')+box(x-45,225,90,91,j===z?warm:paper,j===z?ochre:wire,7)+
   (g?mold(x,y,.285):yeastView(x,y,.44,0,z===0))+(z===3?row(x-40,y-29,80,22,0,pale)+row(x-40,y+10,80,21,0,pale):'')+M(x,341,'ABCD'[z]+(n>=4?'′':''),17,g?plum:teal,710),u)
  }
  s+=M(138,393,'Bản in thêm',17,stone)+rail(231,386,250,k,0,4,teal,4)+M(521,393,k,20,teal,710)+piece(583,369,224,total+' ảnh · 2 gốc');
  s+=hint(i===2?'Nét đứt trỏ tới bản in thêm. Dấu phẩy trên tên ảnh không tạo thêm nguồn.':'Số ảnh mỗi nguồn chỉ là trọng số khi tính trung bình theo từng ảnh.','Mô hình cho hai hình gốc độc lập. Nguồn thật phải được kiểm qua mã và lịch sử.');
 }
 return {svg:s,look:i<2?['**A · chồi lồi khỏi thân.** Tìm đường bao vàng và cổ hẹp của phần nhô. Nhân vẽ tím và không bào vẽ xanh chỉ vị trí minh họa.','**B · các nhánh liên tục.** Xem chỗ sợi tách nhánh và đường ngăn ngang. Hình dáng này chưa cho tên loài.','**C · tế bào tách khỏi bối cảnh.** Không thấy chồi trong ô này không loại được khả năng có chồi ở chỗ khác trên ảnh gốc.','**D · bản cắt hẹp.** Những vùng tô xám nằm ngoài phần được giữ lại. Nhánh có thể ở vùng bị che.'][j]:'**Có '+(4+k)+' ảnh in và hai nguồn gốc.** Nhóm I có '+(2+Math.ceil(k/2))+' ảnh. Nhóm II có '+(2+Math.floor(k/2))+' ảnh. '+(k%2?'Hai nhóm không có cùng trọng số khi đếm trên từng ảnh.':'Hai gốc hiện cùng số ảnh. Các ảnh đi ra từ một gốc vẫn liên quan nhau.')}
}
header(3,1,[49,21,204],{
 label:'Một tế bào, một nhánh, mấy nguồn?',preview:[0,{sample:0}],related:[6,9],
 goal:'So sánh dạng nảy chồi và dạng sợi, thử che mép ảnh để phân biệt điều nhìn thấy với điều ta suy ra. Sau đó lần ngược từ bản in về hình gốc.',
 source:'Hai hình tự vẽ theo các đặc điểm hình thái chọn lọc của nấm trong OpenStax. Các ký hiệu A và C đến từ hai vùng của tranh I, B và D từ tranh II. Sổ ảnh là tình huống đếm giả định theo ý tưởng lặp giả của Lazic.',
 limit:'Hình cắt minh họa không cùng kích thước thật. Màu bộ phận chỉ để đọc hình, không phải màu quan sát. Hình thái đơn lẻ chưa cho tên loài hoặc tính năng và không xác nhận quan hệ nguồn gốc.',
 controls:[['sample','Khung cần đọc',['A · Chồi','B · Sợi','C · Một vùng khác của I','D · Cắt bớt B'],0],['copies','Bản in thêm ở hai pha cuối',0,4,1,3,'ảnh']],
 drag:(p,c,i)=>i>=2&&inside(p,213,358,505,418)?slide('copies',231,481,0,4):null,
 steps:[
 phase('Tách hình khỏi tên gọi','Quan sát A, từ vách ngoài đi dần tới lớp trong và nhân. Cổ thắt nối chồi với thân. Đổi sang B, nơi một nhánh vẫn nối liền sợi chính. Thay vì đặt tên loài, hãy mô tả đúng phần hình nhìn thấy.','Vẽ một đường bầu dục, thêm chồi nhỏ và vẽ đường ống có nhánh ở cạnh. Dùng hai mũi tên chỉ hai đặc điểm phân biệt.',put('Chọn khung cho thấy rõ một nhánh dài gắn với thân dạng ống.','sample',1,'Khung B có sợi phân nhánh và vách ngăn. Không kết luận rằng mọi loại sợi nấm đều có kiểu vách ấy.','Tìm một chỗ đường ống phân đôi. Chồi bầu dục của A không phải chỗ phân nhánh đó.')),
 phase('Mép ảnh quyết định điều được thấy','Mở D trước khi quay lại B. Tưởng tượng ảnh được cắt ở giữa và giữ một dải ngang. Chỗ không nhìn thấy phần nhánh là giới hạn của tư liệu. Nếu thay từ “không thấy” bằng “không có ở cả hình gốc”, kết luận đã đi quá xa.','Vẽ dải cửa sổ ngang đè lên B. Giữ lại phần bên trong và viết hai câu, một điều nhìn thấy và một điều còn bỏ ngỏ.',ask('Ở D, câu mô tả nào đi đúng với lượng thông tin còn lại?','Chưa đánh giá được toàn bộ phân nhánh của hình gốc','Vật thể ở D chắc chắn không phân nhánh ở nơi khác','Hai dải xám chứng minh sợi bị đứt ở cả hai đầu','Dải xám là phần ảnh không được đưa vào bản cắt. D chỉ mô tả phần còn nhìn thấy.','So với B, nhánh có thể nằm bên ngoài dải giữ lại.','Phần bị che là giới hạn của khung quan sát.')),
 phase('Lần từ ảnh về nguồn','Lần theo từng đường đi ngược tới mã gốc. Đổi số bản in thêm từ 0 lên 4. Một tài liệu có thể có rất nhiều hình minh họa mà lượng thông tin độc lập lại ít. Câu hỏi “bao nhiêu ảnh” và “bao nhiêu nguồn” dùng hai đơn vị khác nhau.','Vẽ hai nút ở hàng trên. Xếp các chữ A, B, C, D phía dưới. Nối từng chữ với nguồn, dùng nét đứt cho bản in.',(_,c)=>calc('Nếu lấy số bản in đang xem trừ số hình gốc độc lập, chênh bao nhiêu?',2+c.copies,'đơn vị','Có bốn khung ban đầu và các bản in thêm nhưng vẫn hai gốc. Lấy số in trừ hai.','Mỗi dòng nét đứt cũng kết thúc ở một bản in.')),
 phase('Tính lại với mẫu số thích hợp','Thử đặt ba bản in thêm. Giả sử câu hỏi là tỷ lệ hình gốc có minh họa tế bào bầu dục. Chọn một trong hai hình gốc tương đương 50%. Theo từng bản in lại có bốn trên bảy. Hãy nói rõ đang rút ngẫu nhiên một bản in hay một gốc.','Lập một phân số theo bản in và một phân số theo hình gốc. Bên dưới ghi điều kiện để hai số bằng nhau.',(_,c)=>calc('Nếu mỗi bản in có xác suất được chọn như nhau, phần trăm đến từ gốc I bằng bao nhiêu? Làm tròn đến 0,1%.',+(100*(2+Math.ceil(c.copies/2))/(4+c.copies)).toFixed(1),'%','Đếm A, C và bản in thêm của hai thẻ đó, chia cho tổng số bản in rồi nhân 100.','Chỉ dùng mẫu số hai khi chọn ngẫu nhiên theo gốc.',.051))
 ],
 sketch:{phase:0,values:{sample:0},connect:false,prompt:'Đặt ba mốc vào tâm nhân, tâm không bào và tâm chồi ở hình A.',pins:[['Nhân',178,249,20],['Không bào',215,295,26],['Chồi nhỏ',269,200,26]],answer:'Chồi là một phần nhô ra ngoài thân, không bào nằm trong đường bao của tế bào. Tranh dùng màu khác nhau để hai vùng này khó bị nhầm.'},scene:provenance
});

// 4 • Phân biệt phân tử, tỷ phần nguyên tố và tỷ phần khối lượng theo hai mẫu số.
const aaMass=j=>j?89:75;
function bases(i,c,t,lab){
 const a=c.amino,r=c.water,p=map(t,.06,.86),k=c.base,dm=100-r,tgt=dm*.3;
 let s=head(i<2?'Từ cấu trúc tới khối lượng':'Chọn đúng phần làm mẫu số',i<2?'H = 1  ·  C = 12  ·  N = 14  ·  O = 16':'Tập thẻ khối lượng · 100 g ban đầu');
 if(i<2){
  s+=btn(20,65,189,39,'Glycine','amino',0,a,teal)+btn(217,65,189,39,'Alanine','amino',1,a,plum);
  s+=R(810,91,'Dạng quy ước có H₂N và COOH',17,stone);
  s+=box(18,116,455,311)+box(487,116,335,311);
  let atoms=[['N',124,263,sea],['C',238,263,ink],['C',340,263,ink],['O',340,167,brick],['O',400,318,brick],['H',450,281,stone],['H',238,168,stone],['H',69,215,stone],['H',69,311,stone]];
  let edges=[[0,1],[1,2],[2,4],[4,5],[1,6],[0,7],[0,8]];
  for(let [m,n]of edges)s+=line(atoms[m][1],atoms[m][2],atoms[n][1],atoms[n][2],stone,3);
  s+=V(335,167,263,3,stone)+V(345,167,263,3,stone);
  for(let [k,x,y,col]of atoms)s+=circ(x,y,k==='H'?14:21,col,k);
  const col=a?plum:teal;
  let z=V(238,284,348,3,stone);
  if(a){
   for(let [x,y]of [[184,368],[238,400],[292,368]])z+=line(238,348,x,y,stone,2.7)+circ(x,y,14,stone,'H')
  }
  z+=circ(238,348,a?21:15,col,a?'C':'H');
  if(lab)z+=arr(319,336,268,346,col,2.2,8)+L(327,347,a?'R = CH₃':'R = H',17,col,700);
  s+=ghost(z,i===0?.12+.88*p:1);
  if(lab)s+=L(43,149,'Nhóm amino',16,sea)+poly([[99,158],[126,187],[125,230]],sea,1.6);
  s+=L(508,153,a?'Alanine · C₃H₇NO₂':'Glycine · C₂H₅NO₂',20,ink,730)+H(507,798,170);
  for(let [j,[el,v,f,co]]of [['C',2+a,12,ink],['H',5+2*a,1,stone],['N',1,14,sea],['O',2,16,brick]].entries()){
   const y=204+j*43;
   s+=circ(527,y-6,14,co,el)+L(555,y,v+' × '+f,18,ink)+row(629,y-21,Math.max(.1,v*f*3.3*(i===1?p:1)),21,5,co)+R(793,y,v*f,18,co,700)
  }
  s+=H(507,797,362)+L(510,399,'Một mol',17,stone)+R(793,399,aaMass(a)+' g',22,ink,730);
  s+=hint(i===0?'Nhóm được tô riêng ở nhánh R. So sánh hai phân tử bằng cách thay H bằng CH₃.':'Hai phân tử đều có một N, nhưng mẫu số của phần trăm N khác nhau.','Màu của nhánh R dùng để theo dõi phần thay đổi. Hình không biểu diễn trạng thái ion trong nước.');
 }else{
  s+=btn(19,66,184,37,'Theo khối ướt','base',0,k,sea)+btn(212,66,184,37,'Theo khối khô','base',1,k,teal);
  s+=L(428,91,'Nước',17,stone)+rail(515,84,206,r,10,70,sea,6)+R(815,91,r+' g',19,sea,710);
  s+=box(18,119,804,311);
  let groups=[[tgt,'X',teal],[dm-tgt,'Khô khác',ochre],[r,'Nước',sea]],xx=62;
  const drawbar=(yy,yb,ms,select,u)=>{
   let q=0,body='';
   for(let [j,[x,key,col]]of groups.entries()){
    let frac=x/ms;
    if(select&&j===2)continue;
    const len=710*mix(x/100,frac,u),w=xx+q;
    body+=row(w,yy,len,39,3,col,paper,1.5);
    let name=yb===0?fmt(x,1)+' g':fmt(frac*100,1)+'%';
    if(lab&&len>54)body+=M(w+len/2,yy+26,name,16,paper,690);
    q+=len;
   }
   if(yb)body+=H(xx,xx+q,yy+56,1.7,ink)+V(xx,yy+48,yy+63,2,ink)+V(xx+q,yy+48,yy+63,2,ink);
   return body;
  };
  s+=tag(69,153,'X · chất đích',teal)+tag(322,153,'Khô khác',ochre)+tag(593,153,'Nước',sea);
  s+=drawbar(172,0,100,false,1);
  const u=k?p:1;
  s+=L(62,246,'Giữ lại '+(k?'khối khô · '+dm:'toàn phần · 100')+' g làm mẫu số',18,k?teal:sea,710);
  s+=drawbar(266,1,k?dm:100,k,u);
  if(k)s+=poly([[xx+7.1*dm,215],[xx+7.1*dm,222],[xx+710*mix(dm/100,1,u),257]],stone,1.4,dash);
  s+=M(417,356,k?'Toàn bộ khối khô':'Toàn bộ hỗn hợp',17,stone)+M(417,400,fmt(tgt,1)+' g  /  '+(k?dm:100)+' g  =  '+fmt(k?30:tgt,1)+'%',22,k?teal:sea,740);
  s+=hint('Cùng một mẫu có '+fmt(tgt,1)+' g X. Chuyển mẫu số không tạo thêm X.','Kéo thanh nước để xem hồ sơ khác. Mỗi hồ sơ đều có 30 g X trên 100 g khô.');
 }
 return {svg:s,look:i<2?'**'+(a?'Alanine':'Glycine')+'** có '+(2+a)+' C, '+(5+2*a)+' H, 1 N và 2 O. '+(i===0?'Tại carbon trung tâm, R là '+(a?'CH₃.':'H.'):'Có 14 g N trong một mol. Để có phần trăm khối lượng, chia cho '+aaMass(a)+' g và nhân 100.'):'**Tử số là khối lượng X.** Có '+fmt(tgt,1)+' g X trong '+dm+' g khô. '+(k?'Trên khô, tỷ lệ giữ ở 30%.':'Trên ướt, mỗi 100 g mẫu chứa cả '+r+' g nước.')+' Đổi hồ sơ rồi so sánh lại.'}
}
header(4,3,[69,72,48,25,71],{
 label:'Cùng một nguyên tử N, hai mẫu số',preview:[0,{amino:1}],related:[7,10],
 goal:'Vẽ lại hai amino acid, đếm riêng nguyên tử và khối lượng. Chuyển cùng phép chia sang một hồ sơ nguyên liệu có cả phần khô và nước.',
 source:'Công thức quy ước để đối chiếu cấu tạo của amino acid. Dùng khối lượng mol làm tròn theo đề. Các khối lượng X ở phần sau là dữ liệu hư cấu để tập đọc bảng thành phần theo cơ sở ướt và khô.',
 limit:'Công thức phẳng không mô tả cấu hình lập thể, trạng thái acid–base hay cấu dạng thật. Chất X trong bảng không mặc định là N hoặc protein. Không coi phần trăm N là phần trăm protein.',
 controls:[['amino','Phân tử ở pha 1–2',['Glycine','Alanine'],1],['water','Nước trong mỗi 100 g mẫu ở pha 3–5',10,70,5,40,'g'],['base','Cơ sở của tỷ phần',['Ướt','Khô'],1]],
 drag:(p,c,i)=>i>1&&inside(p,498,60,740,108)?slide('water',515,721,10,70,5):null,
 steps:[
 phase('Tìm phần thay đổi','Hai phân tử có cùng nhóm amino, cùng nhóm carboxyl và một H trên carbon trung tâm. Nhánh còn lại là R. Đổi từ glycine sang alanine. Phần thêm vào không phải cả CH₃, vì một H của glycine phải rời chỗ trong phép so sánh công thức.','Vẽ carbon giữa và bốn liên kết đơn. Giữ ba nhánh chung, khoanh H ở nhánh còn lại của glycine rồi thay bằng CH₃ cho alanine.',ask('Khi lấy công thức của alanine trừ công thức của glycine theo từng nguyên tố, phần chênh là gì?','CH₂','CH₃','CH','Đổi H thành CH₃ làm tăng một C và hai H. Không có phản ứng hóa học nào được ngụ ý.','Đây là cả nhánh sau, chưa trừ H ở nhánh trước.','Chênh số H bằng bảy trừ năm.')),
 phase('So hai phần trăm N','Đếm trước khi chia. Mỗi công thức có đúng một N, nên mỗi mol đều đóng góp 14 g N theo quy ước này. Do khối lượng của một mol khác nhau, hai phần trăm N khác nhau. Thử ước lượng chất nào có tỷ lệ lớn hơn rồi mới tính.','Kẻ bốn hàng C, H, N, O. Trong mỗi hàng ghi số nguyên tử nhân với khối lượng mol tương ứng, sau đó cộng bốn hàng.',(_,c)=>calc('N chiếm bao nhiêu phần trăm khối lượng của amino acid đang chọn? Làm tròn đến 0,1%.',+(1400/aaMass(c.amino)).toFixed(1),'%','Lấy 14 g chia cho '+aaMass(c.amino)+' g rồi nhân 100. Số nguyên tử N không phải mẫu số của tỷ phần khối lượng.','Dòng N ghi số gam, chưa phải phần trăm.',.051)),
 phase('Xếp lại thước chia','Đổi bài toán sang một hỗn hợp 100 g chứa X, phần khô khác và nước. Trong từng hồ sơ, lượng X bằng 30% phần khô. Bấm đổi cơ sở. Cùng lượng X nhưng thanh khô được kéo dài cho vừa chiều rộng thước 100%.','Vẽ một thanh 100 g. Để riêng phần nước rồi vẽ dưới nó thanh mới chỉ chứa X và phần khô khác. Đánh dấu hai mẫu số.',(_,c)=>calc('Theo đúng cơ sở đang chọn, X chiếm bao nhiêu phần trăm?',c.base?30:(100-c.water)*.3,'%','Khối lượng X là 0,30 nhân với khối lượng khô. Chia cho toàn bộ mẫu nếu ghi theo ướt, hoặc cho phần khô nếu ghi theo khô.','Trước hết hãy trả lời 100% ứng với bao nhiêu g.',.01)),
 phase('Đi ngược từ nhãn','Một nhãn chỉ ghi 18 g X trong 100 g toàn mẫu, nhãn kia cho 30% trên khô. Ta cần tìm khối lượng khô sao cho 30% của nó là 18 g. Dùng thanh trượt để thử và nhẩm lại bằng phép chia.','Viết phương trình 0,30 × m khô = 18. Đi từ phần khô về phần nước, sau đó kiểm lại tổng 100 g.',put('Đặt cơ sở ướt rồi tìm số gam nước sao cho 100 g hỗn hợp có 18 g X.','water',40,'Khối khô bằng 18/0,30 = 60 g. Phần nước là 100 − 60 = 40 g.','Chọn theo khối ướt trước, rồi điều chỉnh lượng nước.',{base:0})),
 phase('Tránh đổi nhầm chất','Một cách ghi có thể đúng mẫu số nhưng sai tên chất. Nitơ có mặt trong amino acid, protein và nhiều cấu tử khác. Muốn chuyển tổng N thành hàm lượng protein ước tính còn phải nêu hệ số và cơ sở áp dụng.','Chia giấy thành hai cột. Cột một ghi X trên khô và X trên ướt. Cột hai ghi tổng N và protein. Đánh dấu cặp nào chỉ cần đổi mẫu số.',ask('Khi đã biết khối lượng ướt và khô của cùng mẫu, phép đổi nào chỉ cần đổi mẫu số?','Phần trăm X trên khô sang phần trăm X trên ướt','Phần trăm N thành phần trăm protein','Phần trăm N thành phần trăm alanine','Chỉ cặp đầu giữ nguyên lượng chất ở tử. Hai cặp kia đổi cả danh tính của chất muốn tính.','Cần thêm giả thiết về nguồn N và hệ số quy đổi.','N có thể thuộc nhiều phân tử khác nhau.'))
 ],
 sketch:{phase:0,values:{amino:1},connect:false,prompt:'Dựng ba mốc trên trục ngang và thêm carbon của nhánh R.',pins:[['N amino',124,263,18],['C trung tâm',238,263,19],['C carboxyl',340,263,18],['C của CH₃',238,348,18]],answer:'Carbon ở giữa nối với N, carbon của COOH, H và carbon nhánh. Carbon của carboxyl mang hai liên kết với một O và một liên kết với O của OH.'},scene:bases
});

// 5 • Số hiện trên màn hình, trễ hiển thị và các mốc lưu rời rạc.
const wave=n=>5+3*Math.sin(pi*n/2);
const sampleTimes=v=>Array.from({length:8/[1,2,4][v]+1},(_,j)=>[1,2,4][v]*j);
function recording(i,c,t,lab){
 let d=c.lag,b=c.bias,h=c.gap,X=x=>78+71*x,Y=y=>371-24*y;
 let s=head(['Dò đỉnh đầu tiên','Hai kênh không cùng giờ','Đổi độ lệch số chỉ','Các mốc được giữ lại','Dựng một phản ví dụ'][i],'Hồ sơ giả định · 1 mốc = 1 giây');
 s+=piece(19,66,126,'Lưu mỗi',stone,pale)+range(3,j=>btn(153+j*84,65,78,36,[1,2,4][j]+' s','gap',j,h,plum));
 s+=L(430,89,'Trễ',16,stone)+range(3,j=>btn(472+j*53,65,48,36,j+' s','lag',j,d,brick,16));
 s+=R(815,90,'Độ lệch số chỉ '+sig(b),16,stone,650);
 s+=box(18,114,804,315);
 const at=n=>wave(n-d)+b,p=map(t,.03,.98),show=i<3||c.ref,delay=i===1?p*d:d,amount=i===2?p*b:b;
 for(let n of [0,2,4,6,8,10])s+=H(78,788,Y(n),1,n===0?stone:wire,n===0?'':dash)+R(64,Y(n)+5,n,15,stone);
 for(let n=0;n<=10;n++)s+=V(X(n),Y(10),371,n===0?1.4:1,n===0?stone:pale)+M(X(n),392,n+'',15,stone);
 const samples=sampleTimes(h);
 const reference=Array.from({length:161},(_,j)=>[X(j/20),Y(wave(j/20))]);
 const observed=Array.from({length:161},(_,j)=>[X(j/20+delay),Y(wave(j/20)+amount)]);
 if(show){
  s+=poly(reference,sea,3);
  if(i!==0||b||d)s+=poly(observed,brick,2.8,dash);
 }else if(i===4&&h!==0)s+=H(X(d),X(8+d),Y(5+b),3,plum,dash);
 if(i===0){
  let u=8*p,v=wave(u);
  s+=V(X(u),Y(v),371,1.8,sea,dash)+tdot(X(u),Y(v),9,sea);
  if(lab)s+=M(X(1),Y(8)-17,'Đỉnh',16,sea,710)+M(X(3),Y(2)+28,'Đáy',16,sea,710)
 }
 if(i===1){
  let xi=X(1),xe=X(1+delay);
  s+=V(xi,Y(8),371,2.3,sea,dash)+V(xe,Y(8+amount),371,2.3,brick,dash)+tdot(xe,Y(8+amount),8,brick);
  if(xe>xi+13)s+=arr(xi,238,xe,238,ink,2.4,9);
 }
 if(i===2){
  for(let n of [1,3,5]){
   let q=X(n+d);const f=map(t,(n-1)*.12,.48+(n-1)*.12);
   s+=ghost(V(q,371,mix(371,Y(wave(n)),f),1.75,plum,dash),f)+dot(q,Y(wave(n)),5,paper,ink,2)+ghost(tdot(q,Y(wave(n)+amount),7,brick)+halo(q,Y(wave(n)+amount),16-6*f,brick,1.6),f);
   if(Math.abs(amount)>.55)s+=arr(q+15,Y(wave(n)),q+15,Y(wave(n)+amount),stone,1.8,6)
  }
 }
 if(i>=3){
  samples.forEach((n,j)=>{
   let mi=n+d,v=at(mi),u=map(p,j/samples.length,(j+.9)/samples.length);
   s+=ghost(V(X(mi),Y(v),371,1.7,plum,dash)+diamond(X(mi),Y(v),10,plum)+(lab?row(X(mi)-10,Y(v)-29,20,18,4,paper)+M(X(mi),Y(v)-15,fmt(v,1),16,plum,740):''),u)
  })
 }
 s+=tag(91,418,'Tham chiếu',sea)+tag(317,418,'Hiển thị',brick)+diamond(516,412,8,plum)+L(529,418,'Mốc lưu',16,stone)+R(788,418,'Giây',16,stone);
 s+=L(22,469,'Lệch số chỉ',16,stone)+rail(145,465,177,b,-1,1,brick,2)+ (i>=3?btn(356,447,222,37,c.ref?'Ẩn đường liên tục':'Hiện đường liên tục','ref',1-c.ref,1,teal,16):M(468,470,'Kéo gần đỉnh đầu',16,stone));
 s+=R(818,470,i<3?'Lưu ở pha 4 và 5':samples.length+' mốc được giữ',17,teal,670);
 s+=M(420,506,i<3?'Hai đường trùng nhau khi trễ và lệch cùng bằng 0.':'Mỗi điểm tím là một giá trị trong tệp, kể cả lúc đường liên tục bị che.',16,stone);
 let vals=samples.map(z=>Math.round(wave(z)+b));
 return {svg:s,look:i<3?'**Đỉnh tham chiếu ở giây 1, cao 8.** Với cài đặt đang chọn, kênh hiển thị đạt đỉnh ở giây '+(1+d)+' và cao '+(8+b)+'. Vị trí và độ cao thuộc hai trục khác nhau.':'**Các số giữ lại.** '+vals.join(' · ')+'. Khoảng biến thiên trên tệp là '+(Math.max(...vals)-Math.min(...vals))+'. '+(h===0?'Các mốc nguyên ở đây bắt trúng cả đỉnh lẫn đáy.':'Đường qua các điểm này còn có thể biến thiên giữa hai mốc.')}
}
header(5,3,[28,51,52,200],{
 label:'Khi tệp ghi bỏ lỡ đỉnh',related:[2,9],preview:[3,{lag:1,gap:1,bias:0,ref:1}],
 goal:'Kéo trục thời gian, thay độ lệch số chỉ và khoảng lưu trên một bộ tín hiệu dựng sẵn. Tìm hai đường có thể cho đúng cùng một tệp số.',
 source:'Ví dụ toán học dùng đường tham chiếu y = 5 + 3 sin(πt/2) trong 8 giây. Kênh hiển thị là bản sao dời ngang rồi dời dọc. Các mốc lưu cũng dời theo sự kiện hiển thị. Thuật ngữ đối chiếu từ VIM và bài về hiện tượng aliasing của NI.',
 limit:'Đây là phép dịch thuần túy để đọc đồ thị, không mô hình hóa hằng số thời gian hay quán tính của cảm biến thật. Đơn vị của tung độ là quy ước. Tập điểm riêng lẻ không cho biết mọi biến thiên giữa hai lần lưu.',
 controls:[['lag','Kênh hiển thị trễ',0,2,1,1,'giây'],['bias','Lệch số chỉ',-1,1,1,0,'đơn vị'],['gap','Lưu một điểm sau mỗi',['1 giây','2 giây','4 giây'],1],['ref','Đường ở pha 4–5',['Ẩn','Hiện'],1]],
 drag:(p,c,i)=>inside(p,125,440,342,484)?slide('bias',145,322,-1,1):inside(p,126,121,306,375)?slide('lag',149,291,0,2):null,
 steps:[
 phase('Định vị hai điểm đặc biệt','Đọc trục ngang trước, rồi mới đọc trục đứng. Phát đoạn phim và theo chấm trên đường lam. Lần đầu đi qua vạch cao nhất là giây 1, lần sau là giây 5. Khoảng cách giữa hai đỉnh liên tiếp là chu kỳ.','Đánh dấu hai đỉnh liên tiếp và một đáy xen giữa. Hạ đường dóng để ghi thời điểm từng điểm.',(_,c)=>calc('Hai đỉnh tham chiếu liên tiếp cách nhau bao nhiêu giây?',4,'giây','Lấy 5 − 1 = 4 giây. Biên độ là 3 đơn vị tung độ và không phải chu kỳ.','Lấy hiệu hai thời điểm cùng pha.')),
 phase('Đỉnh đến muộn trên bản ghi','Kéo gần đỉnh đầu tiên theo phương ngang hoặc dùng nút trễ. So vị trí của hai nét dọc. Chúng đánh dấu cùng một sự kiện ở hai kênh. Muốn khôi phục thời điểm tham chiếu, trừ độ trễ khỏi thời điểm hiển thị.','Từ đỉnh nét đứt, kẻ mũi tên về bên trái một đoạn bằng độ trễ. Ghi đơn vị giây.',(_,c)=>calc('Đỉnh thứ hai ở giây 5 trên đường tham chiếu. Kênh hiển thị ghi đỉnh đó ở giây nào?',5+c.lag,'giây','Kênh hiển thị đi sau đường tham chiếu '+c.lag+' giây. Cộng độ trễ khi đi từ tham chiếu sang bản hiển thị.','Đang đi theo chiều thuận.')),
 phase('Giữ thời điểm và đổi độ cao','Dùng thanh lệch số chỉ. Chấm rỗng là độ cao khi chưa cộng lệch tại cùng mốc đã dời. Hai đỉnh và hai đáy đều đổi theo một lượng như nhau. So hiệu đỉnh trừ đáy trước và sau khi cộng.','Vẽ đoạn thẳng đứng nối mỗi cặp điểm rỗng và đặc. Nêu một đại lượng đổi và một đại lượng giữ nguyên.',(_,c)=>calc('Hiệu giữa đỉnh và đáy của kênh hiển thị bằng bao nhiêu?',6,'đơn vị','Cả hai số đều cùng cộng phần lệch. Hiệu bằng (8 + b) − (2 + b) = 6.','Dùng cả đỉnh lẫn đáy. Biên độ chỉ bằng nửa khoảng biến thiên.')),
 phase('Giữ đúng năm mốc','Đặt lưu mỗi 2 giây rồi che hai đường. Nhìn năm hình thoi. Tệp rất đều dù đường lam đã có hai đỉnh và hai đáy. Đổi sang lưu cách 1 giây và nói phần thông tin nào vừa hiện lại.','Đặt một điểm tại mốc đầu và một điểm ở mỗi lần lưu tiếp theo. Dùng nét chấm cho những đoạn chỉ là phỏng đoán.',put('Đặt khoảng lưu để có đúng năm số bằng nhau trong 8 giây, tính cả mốc đầu và mốc cuối.','gap',1,'Năm mốc cách nhau hai giây tạo bốn khoảng. Với pha đầu đã cho, cả năm rơi vào mức giữa.','Năm mốc chia thành bốn khoảng, không phải năm.')),
 phase('Hai lịch sử, một tệp số','Đặt lưu mỗi 2 giây, tắt rồi bật đường. Khi không thấy đường, một nét ngang là cách giải thích có thể nghĩ tới. Mở lại, ta thấy đường dao động cũng đi qua các mốc ấy. Khi lấy mẫu thưa làm tín hiệu biến thiên trông như một tín hiệu khác, ta gặp hiện tượng aliasing.','Từ năm điểm bằng nhau, vẽ một đường ngang và một đường lượn sóng qua cùng các điểm. Ghi dưới hình điều chắc chắn về tệp và điều chưa biết về tín hiệu.',ask('Nếu chỉ nhận năm số bằng nhau cách nhau hai giây, nhận xét nào được tệp chứng minh?','Tại năm mốc lưu, các số hiển thị bằng nhau','Đường thật giữ nguyên giá trị suốt tám giây','Kênh hiển thị chắc chắn không có độ trễ','Có ít nhất hai đường khớp năm số, đường ngang và đường dao động trong ví dụ.','Giữa các mốc có thể tồn tại cực trị.','Dời thời gian của cả hồ sơ không làm các giá trị trùng nhau trở nên khác nhau.'))
 ],
 sketch:{phase:3,values:{lag:1,bias:0,gap:1,ref:1},connect:true,prompt:'Nối năm điểm được giữ trong tệp. Đặt theo thứ tự thời gian trên kênh trễ một giây.',pins:[1,3,5,7,9].map(z=>['Giây '+z,78+71*z,251,16]),answer:'Năm điểm tím nằm trên cùng đường ngang. Chúng chưa cho biết các đỉnh ở giây chẵn.'},scene:recording
});

// 6 • Đọc vị trí và ý nghĩa nét vẽ trên một mặt cắt.
function tokenX(x,y,k=1,n=0){
 const a=path('M-9 -22 Q8 -29 13 -17 L6 -7 Q1 0 12 4 L22 0 Q30 15 12 22 Q-7 31 -19 16 Q-35 1 -19 -12 Z',plum,2.4,'#dbc8e7')+
 path('M-16 -8 Q-10 -18 -3 -16 M-15 7 Q-7 18 4 15',paper,3.2)+dot(-8,0,4.5,plum);
 return group(a,'translate('+x+' '+y+') rotate('+n+') scale('+k+')')
}
const geomPoints=[[[96,261],[183,261],[270,261],[357,261]],[[137,217],[315,217],[137,337],[315,337]],[[166,226],[284,226],[166,329],[284,329]]];
function cutaway(i,c,t,lab){
 let ty=c.geom,level=c.key,co=c.bond,pts=geomPoints[ty],u=map(t,.04,.85);
 let s=head(i<2?'Vị trí trên mặt cắt':i===2?'Đọc ký hiệu liên kết':i===3?'Giấu và mở chú giải':'Số hình và chỉ số chức năng','Bốn ký hiệu X · tranh quy ước');
 s+=range(3,j=>btn(19+j*150,66,143,37,['Trên mặt','Trong mạng','Trong khoang'][j],'geom',j,ty,teal,16));
 s+=btn(481,66,165,37,'Nét đứt','bond',0,co,plum)+btn(653,66,168,37,'Nét liền','bond',1,co,plum);
 s+=box(18,117,415,311)+box(447,117,375,311);
 let pic='';
 if(ty===0){
  pic+=box(52,307,346,70,'#d8e6e2',teal,6,2)+range(13,j=>line(71+j*24,320,59+j*24,360,'#acc8c2',2.3));
  if(lab)pic+=M(225,405,'Mặt giá mang',17,teal,680);
  if(level>0)for(let [x,y]of pts)pic+=V(x,283,307,co?4:2.8,co?plum:brick,co?'':dash)+dot(x,307,4.5,teal);
 }else if(ty===1){
  for(let n=0;n<3;n++){
   let x=56+n*170,y=161+n*117;
   pic+=path('M'+x+' 133 q16 54 -1 109 t3 165',teal,9);
   pic+=path('M43 '+y+' q65 -9 141 -1 t218 2',teal,9)
  }
  for(let x of [56,226,396])for(let y of [161,278,395])pic+=dot(x,y,6,teal,paper,1.5);
 }else{
  pic+=ov(225,273,168,133,blue,teal,11)+ov(225,273,159,124,'none',paper,2)+ov(225,273,172,138,'none',stone,1,dash);
  for(let z=0;z<14;z++){let a=z*pi/7;pic+=dot(225+168*Math.cos(a),273+133*Math.sin(a),4,sky)}
 }
 for(let [j,[x,y]]of pts.entries()){
  const v=map(t,j*.12,.62+j*.12);
  pic+=ghost(tokenX(x,y,.94,[0,30,74,-26][j]),i===0?v:1);
  if(i===1&&c.pick===j)pic+=halo(x,y,35+10*(1-u),brick,2.5,dash);
 }
 if(ty===0){
  const p=pts[c.pick];
  if(i!==1)pic+=halo(...p,35,brick,2.3,dash);
  if(lab)pic+=M(224,158,'X ở phía trên đường biên',17,stone,610)+arr(p[0],184,p[0],220,brick,2,9);
 }
 s+=pic;
 
 if(i<4){
  let a=level===2,b=ty===0,F=b?(level===0?'Chưa thấy nét nối':co?'Nét nối liền':'Nét nối đứt'):'Không có nét nối';
  s+=L(467,150,'Mức thông tin',18,ink,710)+H(466,802,164);
  s+=range(3,j=>btn(463+j*116,178,110,36,['Hình','+ Nét','+ Nghĩa'][j],'key',j,level,sea,16));
  s+=ghost(L(467,250,'Vị trí',16,stone)+R(801,250,['Ở bề mặt','Giữa sợi lưới','Trong lõi'][ty],18,teal,710),i===1?.2+.8*u:1);
  s+=L(467,287,'Chi tiết',16,stone)+R(801,287,F,17,plum,650)+H(465,802,304);
  if(a&&b){
   s+=L(467,332,'Chú giải riêng của tranh',16,stone);
   s+=H(470,533,356,3,brick,dash)+L(542,362,'Tương tác yếu',17,brick,650)+H(470,533,392,4,plum)+L(542,398,'Liên kết cộng hóa trị',17,plum,650)
  }else s+=L(467,346,b?'Thiếu quy ước của tác giả.':'Chỉ mô tả hình học của hệ.',17,brick)+L(467,381,b?'Nét liền chưa tự mang nghĩa.':'Không gán loại liên kết từ vị trí.',17,stone);
 }else{
  s+=L(466,151,'Hai phiếu giả định',19,ink,700)+H(466,801,164);
  for(let n of [0,1]){
   let y=206+n*87;
   s+=L(469,y,'Phiếu '+('AB'[n]),17,ink)+R(798,y,'4 ký hiệu X',16,plum)+row(471,y+13,285,26,5,pale)+row(471,y+13,(n?113:226)*u,26,5,n?sea:teal)+R(802,y+33,n?'8 U':'16 U',16,ink,690)
  }
  s+=M(637,391,'U là chỉ số đã được báo cáo',16,stone)
 }
 if(i===2||i===3){
  const r=i===2?u:Math.abs(2*u-1);
  if(r<1){s+=ghost(box(447,222,375,206,cream,wire),.96*(1-r))+ghost(M(635,315,'Tạm che lời chú giải',17,stone,690),1-2*r)}
 }
 if(i===1)s+=L(22,474,'Theo ký hiệu',17,stone)+range(4,j=>btn(160+j*70,451,62,36,String(j+1),'pick',j,c.pick,brick))+R(816,475,'Thứ tự từ trái qua phải, trên xuống',16,stone);
 else s+=hint(i===4?'Đếm đối tượng trong tranh không thay cho đọc kết quả đo.':'Hình cho biết X nằm ở đâu. Chú giải mới cho biết ý nghĩa của nét nối.',ty===0?'Chỉ thay kiểu nét khi so hai tranh bề mặt. Hai hình có thể cùng vị trí nhưng khác ý nghĩa.':'Các nút kiểu nét chỉ liên quan tới hình bề mặt. Trở về “Trên mặt” để đối chiếu.');
 return {svg:s,look:i===4?'**Bốn ký hiệu ở cả hai phiếu.** Tổng chỉ số A là 16 U, B là 8 U. Sự khác nhau thuộc cột báo cáo, không thể đọc riêng từ hình thức sắp xếp.':['**Hình bề mặt.** '+(level<2?'Chưa có đủ chú giải để xác định nghĩa của nét nối.':co?'Bảng này quy ước nét liền là liên kết cộng hóa trị.':'Bảng này quy ước nét đứt là tương tác yếu. Thuật ngữ hấp phụ nói đến sự tập trung ở bề mặt và có nhiều cơ chế.'),'**Hình mạng.** Nhìn giữa các sợi xanh. Không suy từ một đường cắt phẳng rằng tất cả ô đều tách kín trong không gian.','**Hình khoang.** Vành ngoài bao lõi chứa các ký hiệu X. Cả bốn nằm trong miền lõi chung.'][ty]}
}
header(6,2,[53,30,29,6],{
 label:'Mặt, mạng hay khoang?',related:[3,10],preview:[2,{geom:0,key:2,bond:0}],
 goal:'Tách ba câu hỏi khi đọc hình. Đối tượng được vẽ ở đâu, tác giả quy ước nét nối ra sao và thông tin nào thật sự nói về chức năng?',
 source:'X là một ký hiệu thay cho đối tượng sinh học, hình không mô tả cấu trúc phân tử cụ thể. Thuật ngữ bề mặt và liên kết đối chiếu IUPAC. Tranh, quy ước nét và bảng U của hai phiếu được dựng cho bài học.',
 limit:'Không dùng một hình cắt để dự đoán chuyển động, khả năng đi qua vách hay hoạt tính thật. Nét đứt và nét liền chỉ có nghĩa trong chú giải này. Hấp phụ có thể bao gồm nhiều loại tương tác.',
 controls:[['geom','Hình học',['Mặt','Mạng','Khoang'],0],['key','Mức thông tin',['Chỉ hình','Thêm nét','Đủ chú giải'],2],['bond','Quy ước trên hình mặt',['Đứt','Liền'],0],['pick','Theo X số',['1','2','3','4'],1]],
 steps:[
 phase('Tìm đường bao trước','Đặt các chấm X sang một bên trong trí tưởng tượng. Vẽ đường xanh trước. Có hình chỉ có một mặt, có hình là mạng sợi, có hình có vành bao một lõi. Đặt bốn X trở lại mà không thêm thông tin hóa học.','Vẽ một mặt phẳng, một mạng ô và một khoang kín. Dùng cùng bốn ký hiệu X cho cả ba hình.',put('Đặt hình có lớp vỏ liên tục bao một lõi chung chứa cả bốn X.','geom',2,'Ở hình khoang, có thể lần một vòng theo đường viền bao quanh lõi mà không đi qua bên trong.','Quan sát vành xanh, đừng chỉ dựa vào số lượng X.')),
 phase('Lần theo từng vị trí','Chuyển sang hình mạng. Bấm lần lượt bốn vị trí. Một nét lưới nằm phía trên X trong ảnh không đồng nghĩa X đang liên kết hóa học với nét ấy. Đổi về mặt phẳng để thấy vị trí tương đối thay đổi.','Vẽ X thứ ba đối với hai sợi ngang và hai sợi dọc gần nhất. Ghi điều ảnh hai chiều chưa nói được về chiều sâu.',put('Chọn hình mạng rồi đánh dấu X dưới bên trái.','pick',2,'Đếm từ trái qua phải trên từng hàng, ô dưới trái là số 3.','Có hai cột và hai hàng. Kiểm tra cả loại hình.',{geom:1})),
 phase('Đọc chú giải rồi mới đặt tên','Quay về bề mặt. Chọn mức Hình, sau đó thêm nét và cuối cùng thêm nghĩa. Thay kiểu nét. Nếu chỉ thấy một đoạn liền, ta chưa biết tác giả dùng nó cho liên kết hóa học hay đơn giản để chỉ vị trí.','Ghi rõ nét đứt và nét liền theo bảng chú giải này. Phân biệt ký hiệu tương tác với đường mũi tên chỉ nhãn.',put('Trên mặt, mở đủ chú giải và chọn kiểu nét tác giả dùng cho liên kết cộng hóa trị.','bond',1,'Cặp nét liền và lời chú giải cùng xác định nghĩa trong tranh này. Hình học ở hai bản vẫn như nhau.','Chọn hình bề mặt, thêm nghĩa và kiểm tra hàng dưới trong chú giải.',{geom:0,key:2})),
 phase('Thử bỏ một lớp dữ kiện','Tự đặt cả hai tranh về mức chỉ còn hình. Phần lớn đường bao, vị trí và cách đếm giống nhau. Khi hai giả thuyết đều khớp, hãy nêu rõ thông tin phân biệt đã mất thay vì chọn theo màu yêu thích.','Cố ý xóa bảng chú giải. Ghi bên dưới một kết luận về hình học và một câu hỏi về tương tác chưa giải được.',ask('Hai sơ đồ cùng có bốn X nằm trên một mặt. Chúng khác kiểu nét nhưng thiếu chú giải. Điều nào còn xác nhận được?','Số X và vị trí tương đối giống nhau','Các tương tác chắc chắn cùng bản chất','Tranh nét đậm có tổng hoạt tính cao hơn','Dữ kiện vị trí được giữ, ý nghĩa hóa học của ký hiệu và chức năng chưa có bằng chứng.','Có thể có hai quy ước khác nhau.','Độ dày nét không phải một thang đo hoạt tính.')),
 phase('Thêm phiếu chức năng','Hai hồ sơ có bốn ký hiệu X và công bố tổng lần lượt 16 U và 8 U theo cùng một quy ước. Tính bình quân trên ký hiệu trong mô hình. Đây chỉ là cách chia số trên giấy, không phải phép đo trên từng phân tử.','Giữ một hình rồi đặt hai phiếu ở bên cạnh. Khoanh đơn vị U, chỉ rõ khi nào ta đã dùng thêm cột dữ liệu.',calc('Nếu chia đều trên bốn ký hiệu trong mỗi phiếu, bình quân A cao hơn B bao nhiêu U trên ký hiệu?',2,'U/ký hiệu','Tính 16/4 − 8/4 = 2. Thương số chỉ là bình quân trên thẻ.','Chia từng tổng cho cùng mẫu số trước khi lấy hiệu.'))
 ],
 sketch:{phase:1,values:{geom:1,pick:2},connect:false,prompt:'Đánh dấu bốn tâm của ký hiệu X trong mạng theo thứ tự đọc, trái qua phải và trên xuống.',pins:geomPoints[1].map(([x,y],n)=>['X số '+(n+1),x,y,23]),answer:'Tâm của X nằm trong phần trống của mắt lưới, không ở nút giao giữa hai nét xanh.'},scene:cutaway
});

// 7 • Hai đường đẳng nhiệt minh họa cho hai nền hư cấu.
const moistRows=[[4,7,10,18],[7,10,15,24]],aval=[.2,.4,.6,.8];
function moisture(i,c,t,lab){
 const a=c.a,b=c.b,x=j=>432+j*109,y=v=>381-8.3*v,p=map(t,.03,.91);
 let s=head(['Tách lượng nước và tỷ số','Kéo điểm trên đường','Đọc cùng hoành độ','Xoay chiều đọc','Kiểm tra vùng thiếu số'][i],'Cùng nhiệt độ · giá trị giả định');
 s+=range(2,k=>L(21+408*k,87,'Nền '+('AB'[k]),17,k?plum:teal,720)+range(4,j=>btn(101+408*k+76*j,62,68,37,dec(aval[j],1),k?'b':'a',j,k?b:a,k?plum:teal)));
 s+=box(18,112,327,316)+box(358,112,464,316);
 let jar=(r,j)=>{
  let X=42+155*r,col=r?plum:teal,w=moistRows[r][j],h=w*2.65;
  let body=M(X+60,142,'Nền '+('AB'[r]),18,col,680)+box(X,162,120,176,blue,'#aabcbe',14,2);
  body+=row(X+4,304-h,112,h+30,8,r?lilac:mint)+H(X+5,X+115,304-h,2.2,col);
  for(let z=0;z<16;z++)body+=ov(X+19+(z%5)*20,320-13*Math.floor(z/5),8,6,r?'#bca4cd':'#7bbeae',col,1.1);
  for(let z=0;z<j+1;z++){
   let px=X+24+Math.floor(z/2)*61+8*(z%2),py=190+39*(z%2)+Math.sin(6.28*t+z*2)*4;
   body+=dot(px,py,7,sea)+dot(px-6,py-5,3.5,paper,sea,1)+dot(px+6,py-5,3.5,paper,sea,1)
  }
  body+=row(X-4,151,128,16,6,'#71878c')+M(X+60,365,w+' g nước',17,col,690)+M(X+60,391,'100 g khô',16,stone)+M(X+60,415,'a_w = '+dec(aval[j],1),16,sea,680);
  return body;
 };
 s+=jar(0,a)+jar(1,b);
 s+=L(379,143,'g nước / 100 g khô',17,ink,680)+tag(629,142,'A',teal)+diamond(712,136,8,plum)+L(724,142,'B',16,stone);
 for(let v of [0,5,10,15,20,25])s+=H(407,794,y(v),1.2,v?wire:stone,v?dash:'')+R(399,y(v)+5,v,14,stone);
 s+=V(407,y(25),381,1.3,stone);
 for(let k=0;k<4;k++)s+=M(x(k),406,dec(aval[k],1),16,stone);
 s+=R(806,408,'a_w',15,stone);
 for(let k of [0,1]){
  let col=k?plum:teal,n=k?b:a,w=moistRows[k][n],xx=x(n),yy=y(w);
  s+=trace('M'+moistRows[k].map((v,j)=>x(j)+' '+y(v)).join('L'),i<2?p:1,col,3);
  for(let j=0;j<4;j++)s+=hit(k?'b':'a',j,(k?diamond(x(j),y(moistRows[k][j]),9,col):tdot(x(j),y(moistRows[k][j]),7,col)));
  if(i===2||i<2)s+=V(xx,381,mix(381,yy,p),1.8,col,dash);
  if(i>=3)s+=H(407,mix(407,xx,p),yy,1.9,col,dash);
  s+=halo(xx,yy,13,col,2.1);
  if(lab)s+=M(xx+(k?-21:21),yy+(k?-8:8),w,15,col,710);
 }
 let note=a===b?'Cùng hoạt độ. Hai lượng nước trên 100 g khô chênh '+Math.abs(moistRows[0][a]-moistRows[1][b])+' g.':moistRows[0][a]===moistRows[1][b]?'Cùng lượng nước trên khô. Hai hoạt độ chênh '+dec(Math.abs(aval[a]-aval[b]),1)+'.':'Điểm A và B đang khác cả hoạt độ lẫn hàm lượng nước trên khô.';
 s+=hint(note,'Đường nối chỉ dẫn mắt giữa các mốc. Hạt và biểu tượng hơi được phóng đại, không dùng để cân.');
 return {svg:s,look:'**Nền A.** '+moistRows[0][a]+' g nước trên 100 g khô, độ ẩm tương đối cân bằng '+(20+20*a)+'%. **Nền B.** '+moistRows[1][b]+' g nước trên 100 g khô, độ ẩm tương đối cân bằng '+(20+20*b)+'%. '+(i===4?'Chỉ có bốn điểm cho mỗi nền. Đường nối chưa xác định quy luật ngoài các mốc.':'Di chuyển điểm tròn hoặc hình thoi bằng các nút số trên hình.')}
}
header(7,2,[15,201,54],{
 label:'Cùng mười gam nước mà khác hoạt độ',related:[4,5],preview:[3,{a:2,b:1}],
 goal:'So hai bảng ẩm ở cùng nhiệt độ. Tìm một cặp có cùng lượng nước nhưng khác hoạt độ và một cặp có cùng hoạt độ nhưng khác lượng nước.',
 source:'Hoạt độ nước được diễn giải theo tỷ số áp suất hơi ở trạng thái cân bằng với nước tinh khiết tại cùng nhiệt độ, trong cách mô tả của học phần. Hai bộ số liệu hư cấu có bốn mốc, biểu tượng hơi chỉ để nhắc về pha khí.',
 limit:'Đường biểu diễn chỉ minh họa cách đọc. Không dùng để suy điều kiện bảo quản hay dự báo tăng trưởng. Không xem số biểu tượng hơi như số phân tử đo được. Trục đứng tính trên 100 g chất khô.',
 controls:[['a','Hoạt độ của A',['0,2','0,4','0,6','0,8'],2],['b','Hoạt độ của B',['0,2','0,4','0,6','0,8'],1]],
 drag:(p,c)=>inside(p,408,154,792,383)?slide(Math.hypot(p.x-432-109*c.a,p.y-(381-8.3*moistRows[0][c.a]))<=Math.hypot(p.x-432-109*c.b,p.y-(381-8.3*moistRows[1][c.b]))?'a':'b',432,759,0,3):null,
 steps:[
 phase('Một lượng và một tỷ số','Một cân trả lời câu hỏi có bao nhiêu gam nước. Còn hoạt độ nước a_w trong bài là tỷ số áp suất hơi nước cân bằng của mẫu so với nước tinh khiết cùng nhiệt độ. Hai thước này có thể đi cùng chiều trong một nền nhưng không thay thế lẫn nhau.','Vẽ hai lọ, đánh dấu phần vật liệu và khoảng hơi ở trên. Ghi g nước trên 100 g khô ở bên dưới, a_w cạnh pha hơi.',(_,c)=>calc('Ở cân bằng, độ ẩm tương đối của pha khí trên nền A trong mô hình bằng bao nhiêu phần trăm?',20*(1+c.a),'%','Ở cùng nhiệt độ và tại cân bằng, độ ẩm tương đối ở trên mẫu tính theo phần trăm bằng 100 lần a_w.','Dùng tỷ số không có đơn vị ở hàng cuối của lọ A.')),
 phase('Dò hai trục','Chọn A bằng 0,4. Từ vạch 0,4 trên trục ngang, đi thẳng lên chấm tròn rồi đọc về trục đứng. Kết quả cho 7 g nước trên 100 g khô. Nếu gắn ngay đơn vị phần trăm khối ướt, bạn đã thay mẫu số.','Vẽ đường dóng chữ L đến một chấm tròn rồi đến một hình thoi. Đặt tên và đơn vị của cả hai trục.',(_,c)=>calc('Với nền A đang chọn, tổng khối lượng mẫu gồm 100 g khô và lượng nước tương ứng là bao nhiêu?',100+moistRows[0][c.a],'g','Tổng khối lượng gồm phần khô cộng lượng nước. Số 100 ở mẫu số không bao gồm phần nước.','Đọc số gam từ tung độ chấm tròn đang được khoanh.')),
 phase('Giữ cùng hoạt độ','Cố định cùng hoành độ 0,6 ở cả hai nền. Dóng lên theo một đường thẳng đứng. Hai điểm cùng hoạt độ không trùng nhau. Độ chênh theo phương đứng cho biết hai mức hàm lượng nước khác nhau ứng với cùng tỷ số hơi.','Đặt chấm tròn và hình thoi cùng trên đường a_w = 0,6. Dùng ngoặc dọc biểu diễn khoảng cách giữa hai điểm.',put('Đặt cả hai hoạt độ bằng 0,6 để có chênh lệch 5 g nước trên 100 g khô.','b',2,'A có 10 g và B có 15 g. Hai mẫu cùng mẫu số 100 g khô nên lấy hiệu trực tiếp.','Chọn 0,6 trên cả hai hàng, rồi so 10 với 15.',{a:2})),
 phase('Đảo chiều theo khối lượng','Lần này đi từ trục đứng. Tìm đúng 10 g nước trên 100 g khô ở cả hai nền. Hai điểm của hai đường cùng chiều cao nhưng ở hai hoành độ khác nhau. Đây là phản ví dụ cho cách dùng lượng nước để suy ra một hoạt độ duy nhất cho mọi nền.','Từ tung độ 10, đi ngang qua hai đường. Hạ hai vạch riêng xuống trục a_w và ghi độ chênh.',put('Chọn cặp cho đúng 10 g nước trên 100 g khô ở cả A và B.','b',1,'Chọn A ở 0,6 và B ở 0,4. Cùng 10 g nước trên 100 g khô, hoạt độ khác nhau 0,2.','Lần theo đường ngang đi qua vạch 10.',{a:2})),
 phase('Nhận ra điểm chưa đo','Một bạn lấy thước nối hai mốc rồi báo giá trị chính xác tại 0,5. Đường thẳng là một giả định nội suy. Nếu chọn đường cong khác qua hai điểm, số ở giữa có thể thay đổi. Hãy phân biệt bài toán nội suy đã quy ước và phát biểu về vật liệu.','Giữa hai mốc, thử vẽ một đường thẳng và một đường hơi cong nhưng cùng đi qua hai đầu. Chỉ vị trí hai dự đoán khác nhau.',ask('Với A, nếu đề yêu cầu nội suy tuyến tính giữa 0,4 và 0,6, kết quả tại 0,5 mang ý nghĩa nào?','Ước tính 8,5 g nước trên 100 g khô theo đường thẳng','Một số đo trực tiếp bằng 8,5 g trên 100 g toàn mẫu','Bằng chứng A và B có chung đường đẳng nhiệt','0,5 là trung điểm nên lấy trung bình của 7 và 10. Điều kiện tuyến tính là một phần của lời giải.','Không có điểm đo tại 0,5 và mẫu số đang là phần khô.','Chỉ có thông tin của A tham gia phép tính này.'))
 ],
 sketch:{phase:3,values:{a:2,b:1},connect:true,prompt:'Từ mốc 0,4 đi lên điểm B có 10 g nước, sang điểm A cùng hàm lượng rồi hạ về trục.',pins:[['Hoành độ B',541,381,15],['B · 10 g',541,298,15],['A · 10 g',650,298,15],['Hoành độ A',650,381,15]],answer:'Đoạn ngang biểu diễn cùng tung độ, khoảng cách ở chân hai đường dóng biểu diễn chênh hoạt độ.'},scene:moisture
});

// 8 • Chuyển một tín hiệu hư cấu thành khoảng và giữ đúng miền của phát biểu.
const cat8=x=>x<2?0:x<5?1:2;
function notices(i,c,t,lab){
 let a=c.signal,b=cat8(a),p=map(t,.07,.87),x=v=>71+69*v,cols=[sea,ochre,teal],names=['ND','Có tín hiệu','Có số'];
 let body=head(['Một điểm màu, một lời báo','Đọc đúng hai dấu bằng','Có tín hiệu chưa chắc có số','Ghép các khoảng','Phần đã xem và phần còn trống'][i],'Đơn vị chỉ số · mô hình đọc phiếu');
 if(i<4){
  body+=box(18,69,804,231);
  let zones=[[0,2,blue],[2,5,warm],[5,10,fog]];
  zones.forEach(([lo,hi,bg],j)=>{
   let hiX=x(hi)+(j===2?1:0),loX=x(lo);
   body+=row(loX,142,hiX-loX,69,3,bg)+M((loX+hiX)/2,180,names[j],17,cols[j],b===j?760:530)
  });
  body+=H(71,761,219,2.4,ink)+range(11,j=>V(x(j),216,229,1.6,stone)+M(x(j),248,j,16,stone));
  body+=V(x(2),107,215,2,sea,dash)+V(x(5),107,215,2,teal,dash)+M(x(2),97,'D = 2',18,sea,700)+M(x(5),97,'Q = 5',18,teal,700);
  let pos=x(a*p);
  body+=path('M'+pos+' 151 l-13 -20 h26 Z',plum,1.6,plum)+halo(pos,121,13,plum,1.5,dash)+tdot(pos,121,8,plum);
  body+=M(410,282,'Kéo con trỏ tím trên thước hoặc bấm một mốc thử phía dưới.',16,stone);
  body+=range(6,j=>btn(21+134*j,313,126,38,fmt([0,1.5,2,4.5,5,8][j],1),'signal',[0,1.5,2,4.5,5,8][j],a,plum));
  if(i<3){
   body+=piece(20,376,215,'Giá trị mô hình '+fmt(a,1),plum,lilac,16)+arr(244,393,283,393,stone,2.6)+
   piece(294,376,211,'Phiếu  '+(b===2?fmt(a,1)+' đơn vị':names[b]),cols[b],zones[b][2],16)+arr(517,393,553,393,stone,2.6)+
   piece(566,376,253,['0 ≤ x < 2','2 ≤ x < 5','5 ≤ x ≤ 10'][b],cols[b],zones[b][2],17);
   body+=hint(['ND chỉ nói tín hiệu chưa đạt mức phân biệt với nền theo quy ước này.','Điểm đã đạt mức D, chưa đạt mức Q. Có dấu hiệu nhưng chưa ghi con số.','Theo quy ước đơn giản hóa, phiếu đã có thể ghi một giá trị.'][b],'Ký hiệu trên phiếu chỉ có ý nghĩa đối với phần được quan sát và thang đo này.');
  }else{
   body+=piece(20,371,166,'A · ND',sea,blue)+piece(197,371,232,'B · Có tín hiệu',ochre,warm)+piece(440,371,161,'C · 8 đơn vị')+piece(612,371,208,'Tổng A + B + C',ink,pale);
   body+=hint('Ba phiếu cố định bên trên nói về ba phần rời nhau có thể cộng được.','Dùng thước để thử từng giá trị hợp lệ. Biên dưới và biên trên không nhất thiết cùng được lấy.');
  }
 }else{
  body+=box(18,67,803,359);
  body+=M(204,106,'Bản ghi 12 ô',19,ink,700)+M(588,106,'Hai cách điền phần bị che',19,ink,700);
  const marks=(x0,y0,big,side)=>{
   let result='',sz=big?77:43;
   for(let j=0;j<12;j++){
    let x=x0+j%4*sz,y=y0+Math.floor(j/4)*sz,seen=j<c.seen,f=j===11&&side===1;
    let cell=box(x,y,sz-4,sz-4,seen?blue:side<0?pale:f?warm:paper,seen?'#b2cadf':wire,6);
    if(seen)cell+=M(x+sz/2-2,y+sz/2+4,'ND',big?19:14,sea,690);
    else if(side<0)cell+=M(x+sz/2-2,y+sz/2+6,'?',21,stone,710);
    else cell+=ghost(M(x+sz/2-2,y+sz/2+4,f?'3':'1',17,f?brick:stone,650),p);
    result+=cell;
   }
   return result
  };
  body+=marks(54,134,true,-1)+marks(398,149,false,0)+marks(611,149,false,1);
  body+=M(481,306,'Trường hợp I',16,stone)+M(696,306,'Trường hợp II',16,stone)+M(591,357,'Cả hai đều khớp phần đã đọc',17,teal,690);
  body+=M(206,399,c.seen+' ô đã đọc / 12 ô',18,sea,680)+L(24,473,'Số ô đã đọc',17,stone)+rail(156,466,231,c.seen,1,11,sea,5)+R(806,473,'Số ô còn chưa đọc là '+(12-c.seen),17,brick,650);
  body+=M(423,506,'Ô xám là chưa có dữ liệu, ô xanh là đã đọc và nhận ND.',16,stone)
 }
 return {svg:body,look:i<3?'**Đọc từ trái qua phải.** Tín hiệu '+fmt(a,1)+' nằm ở vùng '+names[b]+'. '+['Trong khoảng này cả 0 và 1,5 đều cho cùng nhãn.','Điểm đã đạt D nhưng chưa tới Q. Tên nhóm chưa cho số đo cụ thể.','Một giá trị ghi được vẫn thuộc một phần quan sát cụ thể.'][b]:i===3?'**Ba phiếu này cố định.** Dòng số ở trên chỉ dùng thử một giá trị. Muốn lập khoảng tổng phải cộng các cận, giữ nguyên quy ước đầu đóng, đầu mở.':'**Hai hồ sơ cùng được phép.** Ô cuối chưa xem có thể có giá trị dưới D hoặc trên D. Ký hiệu ND những ô khác chưa quyết định kết quả cho ô cuối.'}
}
header(8,3,[32,33],{
 label:'Từ một điểm đến một khoảng',related:[7,9],preview:[4,{seen:7}],
 goal:'Đọc hai ngưỡng của một tín hiệu giả định. So sánh phiếu chưa phát hiện với ô chưa xem và dựng hai lời giải cùng khớp dữ liệu đã có.',
 source:'Mô hình báo cáo minh họa sự khác nhau giữa giới hạn phát hiện và giới hạn định lượng theo IUPAC. Hai ngưỡng D = 2, Q = 5 cùng các quy tắc đầu mút do bài tập đặt ra. Tín hiệu là điểm màu trên thang giả định 0–10.',
 limit:'Quy tắc lý tưởng hóa, không có nhiễu hay sai số phân loại và chỉ xét giới hạn dưới của định lượng. Không diễn giải thành chuẩn chấp nhận mẫu, ngưỡng an toàn hoặc xác nhận tình trạng vi sinh của vật thật.',
 controls:[['signal','Chỉ số minh họa',0,10,.5,3.5,'đơn vị'],['seen','Số ô có kết quả ở pha 5',1,11,1,7,'ô']],
 drag:(p,c,i)=>i<4&&inside(p,52,96,782,255)?slide('signal',71,761,0,10,.5):i===4&&inside(p,135,441,410,497)?slide('seen',156,387,1,11):null,
 steps:[
 phase('Giải mã ND','Có hai tờ giấy. Một tờ ghi số 0, một tờ ghi ND. Trong bài này mọi giá trị không âm dưới 2 đều được ghi chung là ND. Kéo từ 0 đến 1,5. Quan sát điểm di chuyển nhưng cách báo vẫn giữ nguyên.','Vẽ trục 0 đến 10. Tô miền bắt đầu ở 0 và dừng ngay trước 2. Đặt hai chấm khác nhau trong miền.',put('Đặt điểm lớn nhất trên thanh có bước 0,5 mà phiếu vẫn báo ND.','signal',1.5,'1,5 là nấc cuối còn dưới 2. Tín hiệu trong mô hình có thể dương trong khi phiếu ghi ND.','Bài này chỉ xét các nấc có trên thanh.')),
 phase('Chú ý dấu bằng','Trỏ đúng vào D. Ở đây dấu bằng thuộc vùng đã nhận ra tín hiệu. Sang Q, dấu bằng thuộc vùng có số. Quy tắc đầu mút cần lấy từ chú giải của từng bài, không suy ra từ độ dày của vạch màu.','Dùng vòng tròn rỗng ở cuối khoảng không lấy, chấm đặc ở đầu khoảng có lấy. Đánh dấu 2 và 5 trên cùng một trục.',ask('Theo quy ước trong hình, phiếu tại đúng 2 được ghi thế nào?','Có tín hiệu, chưa ghi số','ND vì chỉ khi lớn hơn 2 mới có tín hiệu','Ghi số 2 vì đã tới giới hạn định lượng','Điều kiện vùng giữa là 2 ≤ x < 5. Dấu bằng thuộc vùng giữa ở đầu trái.','Đầu trái được lấy ở đây.','Giới hạn dưới cho phép ghi số trong bài là 5.')),
 phase('Khóa hai khái niệm','So hai mốc 4,5 và 5. Chỉ cách nhau nửa đơn vị nhưng tờ phiếu đổi loại. Khi học, hãy che thước và hỏi ngược “nếu chỉ còn nhãn giữa, số nhỏ nhất được phép là bao nhiêu?”. Câu trả lời phụ thuộc quy tắc nhóm.','Vẽ mũi tên từ 4,5 về nhãn giữa rồi từ 5 sang nhãn phải. Thêm số nhỏ nhất được ghi cụ thể ở nhãn phải.',put('Đặt đúng đầu trái của vùng được báo bằng con số.','signal',5,'Vùng có số bắt đầu từ Q = 5. D và Q phục vụ hai yêu cầu khác nhau.','Đọc vạch thứ hai, không dùng vạch D.')),
 phase('Cộng ba khoảng','Xét ba phần rời A, B và C có chỉ số cộng được. A báo ND, B chỉ báo có tín hiệu và C ghi 8. Xét các giá trị liên tục, kể cả giữa hai nấc thanh trượt. Tìm cận nhỏ nhất và cận trên của tổng bằng cách cộng ba cận tương ứng.','Viết ba dòng 0 ≤ A < 2, 2 ≤ B < 5 và C = 8. Cộng dọc. Để ý tổng có đạt được đầu trên hay không.',ask('Khoảng tổng nào chặt nhất nếu ba phần có thể nhận giá trị độc lập trong các miền đã cho?','10 ≤ tổng < 15','8 ≤ tổng < 13','10 < tổng ≤ 15','Cận dưới 0 + 2 + 8 = 10 đạt được. Tổng tiến sát 2 + 5 + 8 = 15 nhưng không thể chạm 15.','Phần B đã có tín hiệu nên phải từ 2 trở lên.','Đã đảo cách lấy hai đầu.')),
 phase('Hai bản đồ cùng phù hợp','Các ô xanh đều có phiếu ND. Ô xám chưa đọc. Kéo số lượng ô xanh tới 11, để một ô xám. Đặt 1 hoặc 3 vào ô cuối. Hai bản đồ cùng khớp 11 phiếu, nhưng khác nhau về việc có điểm đạt D ở đâu đó hay không.','Vẽ hai lưới giống nhau. Giữ mọi ô đã biết. Đổi một ô chưa xem để tạo hai câu trả lời khác nhau cho cùng một câu hỏi.',(_,c)=>calc('Trong lưới 12 ô, nhiều nhất bao nhiêu ô có thể có chỉ số từ 2 trở lên mà vẫn khớp tất cả phiếu ND đang thấy?',12-c.seen,'ô','Trong quy ước lý tưởng, các ô ND đều dưới 2. Các ô chưa đọc chưa bị ràng buộc nên có thể đồng thời đạt từ 2 trở lên.','Đếm ô xám. Không lấy số ô xanh làm số ô chưa biết.'))
 ],
 sketch:{phase:2,values:{signal:3.5},connect:true,prompt:'Đặt mốc đầu của mỗi miền trên chính thước ngang, theo thứ tự tăng dần.',pins:[['Bắt đầu ND · 0',71,219,15],['Đạt D · 2',209,219,15],['Đạt Q · 5',416,219,15]],answer:'Hai vùng kế nhau dùng chung một ranh giới nhưng điểm tại biên chỉ thuộc một vùng theo quy tắc của bài.'},scene:notices
});

// 9 • Tỷ lệ gộp đổi thứ tự, các tỷ lệ theo tầng giữ nguyên.
const score9=(g,n)=>50-g*10+.4*n;
function portfolio(i,c,t,lab){
 const w=i>=3?[c.same,c.same]:[c.A,c.B],tot=w.map((n,k)=>score9(k,n)),u=map(t,.07,.92);
 let s=head(['Hai nhóm ảnh','Kích thước của mỗi nhóm','Câu chuyện khi gộp','Giữ cùng cơ cấu','Từ con số tới quyết định'][i],'100 lượt mỗi người · bộ ảnh giả định');
 s+=L(22,88,i<3?'Số ảnh dễ ở A và B':'Tỷ trọng ảnh dễ chuẩn hóa',17,stone);
 if(i<3){
  s+=L(274,87,'A',17,teal,690)+rail(313,81,146,c.A,10,90,teal)+R(506,88,c.A,17,teal,710);
  s+=L(564,87,'B',17,plum,690)+rail(606,81,146,c.B,10,90,plum)+R(812,88,c.B,17,plum,710)
 }else s+=rail(316,82,360,c.same,10,90,sea,8)+R(802,89,c.same+'%',18,sea,710);
 for(let g=0;g<2;g++){
  let x=18+410*g,col=g?plum:teal,len=w[g],pass=[.9-.1*g,.5-.1*g];
  s+=box(x,114,392,315)+L(x+20,146,'Người '+('AB'[g]),20,col,730)+R(x+375,146,i<3?'Phiếu ảnh đã giao':'Cùng trọng số',16,stone);
  let width=344,left=x+24,cut=width*len/100;
  for(let z of [0,1]){
   let count=z?100-len:len,ok=Math.round(count*pass[z]),co=z?ochre:sea,xx=left+(z?cut:0),ww=z?width-cut:cut;
   const f=i===0?u:1;
   s+=row(xx,165,ww,114,1,z?warm:sky,paper,1.3)+row(xx,279-114*pass[z]*f,ww,Math.max(.1,114*pass[z]*f),1,co,paper,1.3);
   for(let j=1;j<count/10;j++)s+=V(xx+width*j/10,166,278,1,'#ffffff73');
   s+=M(xx+ww/2,266,lab?ok:'',16,paper,690);
   const yp=305+z*29;
   s+=dot(left+7,yp-6,7,co)+L(left+21,yp,z?'Ảnh khó':'Ảnh dễ',16,stone)+R(x+364,yp,ok+' / '+count+' = '+Math.round(100*pass[z])+'%',17,co,690)
  }
  if(i===1&&u<1){let now=left+width*u;s+=ghost(row(now,165,Math.max(.1,width*(1-u)),114,1,cream),.87)+V(now,161,280,2.4,brick,dash)}
  s+=H(x+24,x+366,352)+L(left,378,i<3?'Gộp thô':'Chuẩn hóa',17,stone);
  let value=tot[g],f=i>=2?u:1;
  s+=R(x+366,379,lab?value+'%':'?',20,col,740)+row(left,394,width,17,6,pale)+row(left,394,Math.max(.1,width*(value/100)*f),17,6,col)
 }
 const h=tot[0]-tot[1];
 s+=hint(i<2?'Màu đậm là phần đọc đúng. Độ rộng là số ảnh được giao, độ cao là tỷ lệ đúng.':h===0?'Tỷ lệ gộp bằng nhau dù A cao hơn trong từng nhóm.':(i===2?'Chênh số gộp A − B là ':'Chênh sau cùng trọng số A − B là ')+sig(h)+' điểm phần trăm.','Dấu hiệu màu luôn đi kèm nhãn số. Mỗi vạch dọc trong khối chia phần tương ứng mười ảnh.');
 return {svg:s,look:'**Từng nhóm.** A cao hơn B đúng 10 điểm phần trăm ở cả ảnh dễ lẫn ảnh khó. **Khi gộp.** '+(i<3?'A có '+lenWord(w[0])+' và B có '+lenWord(w[1])+'.':'Cả hai cùng tính với '+lenWord(w[0])+'.')+' Kết quả A '+tot[0]+'%, B '+tot[1]+'%. '+(h<0?'Thứ tự đã đảo do cơ cấu khác nhau.':h===0?'Hai con số tổng trùng nhau.':'Ở cơ cấu này, thứ tự chung và riêng cùng chiều.')}
}
function lenWord(x){return x+' ảnh dễ trên 100'}
header(9,3,[55,202],{
 label:'Vì sao giỏi hơn từng nhóm lại thấp hơn khi gộp?',related:[3,5],preview:[2],
 goal:'Đọc hai phiếu đánh giá ảnh. Thay đổi trọng số của bộ ảnh dễ và khó để quan sát sự đảo thứ tự. Giữ riêng kết luận về một phiếu và kết luận về cả hệ thống.',
 source:'Bảng giả lập để minh họa nghịch lý Simpson. Các tỷ lệ có điều kiện được giữ nguyên theo giả thiết. Chuẩn hóa trực tiếp dùng cùng tỷ trọng hai nhóm cho A và B. Phân biệt kiểm soát với đảm bảo chất lượng theo ASQ.',
 limit:'Dữ liệu chỉ dành cho bài toán so sánh tỷ lệ. Chuẩn hóa theo độ khó chưa chứng minh rằng năng lực cá nhân là nguyên nhân duy nhất. Hai nhóm ảnh không đại diện cho toàn bộ công việc ở ngoài bài.',
 controls:[['A','Ảnh dễ giao A · pha 1–3',10,90,10,20,'/ 100'],['B','Ảnh dễ giao B · pha 1–3',10,90,10,80,'/ 100'],['same','Tỷ trọng chung · pha 4–5',10,90,10,50,'%']],
 drag:(p,c,i)=>i<3?(inside(p,290,60,482,106)?slide('A',313,459,10,90,10):inside(p,581,60,770,106)?slide('B',606,752,10,90,10):null):inside(p,295,57,700,106)?slide('same',316,676,10,90,10):null,
 steps:[
 phase('Đọc chiều cao trước','Mỗi người được giao một trăm ảnh, gồm dễ và khó. Chỉ so hai phần xanh lam ở cùng nhóm dễ, rồi hai phần nâu ở nhóm khó. Độ cao của phần đậm cho tỷ lệ đọc đúng trong nhóm. Bề rộng biểu diễn số ảnh.','Vẽ hai cột cao bằng nhau cho hai nhóm của A. Tô đậm 90% chiều cao ở nhóm dễ và 50% ở nhóm khó. Đánh trục theo phần trăm.',calc('Trong riêng nhóm ảnh khó, A cao hơn B bao nhiêu điểm phần trăm?',10,'điểm phần trăm','A đúng 50% và B đúng 40%. Hiệu là 10 điểm phần trăm.','So cùng màu nâu, dùng phép trừ hai tỷ lệ.')),
 phase('Cho bề rộng một ý nghĩa','Giữ nguyên tỷ lệ trong từng nhóm, kéo số ảnh dễ của A từ 20 lên 80. Diện tích phần xanh đậm tăng lên. Mỗi nhóm đóng góp vào tử của phân số gộp bằng số ảnh được giao nhân tỷ lệ đúng trong nhóm.','Kẻ bảng hai hàng. Mỗi hàng ghi số ảnh, tỷ lệ đúng và số lượt đúng. Hãy kiểm tra hai mẫu số cộng lại đúng một trăm.',(_,c)=>calc('Theo số ảnh đang giao, A đọc đúng bao nhiêu ảnh khó?',(100-c.A)/2,'ảnh','Nhóm khó của A có '+(100-c.A)+' ảnh. A đúng một nửa số đó.','Thanh trên điều khiển số ảnh dễ. Lấy phần bù trước khi nhân.')),
 phase('Tạo ra sự đảo thứ tự','Chọn A có 20 ảnh dễ, B có 80. A làm đúng 18 ảnh dễ và 40 ảnh khó, đạt 58%. B làm đúng 64 ảnh dễ và 8 ảnh khó, đạt 72%. Người dẫn đầu ở từng nhóm lại có tỷ lệ gộp thấp hơn. Đổi từng thanh để kiểm tra điều kiện tạo ra kết quả đó.','Vẽ hai phân số gộp 58/100 và 72/100. Viết mỗi tử thành tổng hai số lượt đúng. Đặt dấu so sánh ở cả ba hàng.',put('Đặt số ảnh dễ của A là 20. Kéo B sao cho tỷ lệ gộp cao hơn A đúng 14 điểm phần trăm.','B',80,'Với A có 20 ảnh dễ, A đạt 58%. B cần 72%, tương ứng 80 ảnh dễ và 20 ảnh khó.','Chênh cần đạt là B trừ A. Hãy đưa A về 20 ảnh dễ.',{A:20})),
 phase('Gộp với trọng số chung','Dùng cùng một cơ cấu ảnh cho cả hai người. Lúc này bề rộng hai khối cùng màu khớp nhau. Khi tỷ trọng ảnh dễ tăng, cả hai tỷ lệ cùng tăng. Quan sát chênh lệch và thử giải thích vì sao nó không đổi ở bài này.','Viết trung bình có trọng số của A và B. Lấy hiệu hai dòng rồi rút hệ số 10 chung cho cả hai nhóm.',(_,c)=>calc('Khi tỷ trọng ảnh dễ dùng chung là '+c.same+'%, tỷ lệ chuẩn hóa của B là bao nhiêu phần trăm?',score9(1,c.same),'%','Tính 0,8 × '+c.same+' + 0,4 × '+(100-c.same)+' trên 100 ảnh. A hơn B cùng 10 điểm ở mỗi nhóm, nên cũng hơn 10 điểm sau chuẩn hóa.','Dùng 80% ở nhóm dễ và 40% ở nhóm khó.')),
 phase('Tách kiểm tra và đảm bảo','Một người kiểm tra lại điểm của một phiếu cụ thể. Một người khác xem toàn bộ quy tắc phân nhóm, cách giao ảnh và lưu phiên bản để có thể so sánh giữa các đợt. Cả hai việc đều quan trọng nhưng trả lời hai câu hỏi khác nhau.','Kẻ hai chân dung nhiệm vụ. Một bên có một phiếu và đáp án, bên kia có quy tắc áp dụng cho mọi phiếu. Viết mục đích từng bên.',ask('Việc nào thiên về đảm bảo chất lượng của cả hệ thống đánh giá?','Quy định và rà soát cách phân nhóm ảnh giữa các đợt','Cộng lại số đúng trên phiếu A hôm nay','Kiểm riêng kết quả của ảnh số 21','Đảm bảo chất lượng chú ý tới hệ thống tạo ra kết quả đáng tin. Kiểm tra từng kết quả cụ thể là ví dụ của kiểm soát chất lượng.','Cộng lại là kiểm tra một kết quả cụ thể.','Kiểm một ảnh có ích nhưng chưa nói tới hệ thống giao ảnh.'))
 ],
 sketch:{phase:2,values:{A:20,B:80},connect:false,prompt:'Đánh dấu đỉnh vạch chia hai nhóm của A và B, rồi đánh dấu cuối hai thanh gộp ở dưới.',pins:[['A · sau 20 ảnh dễ',110.8,165,18],['B · sau 80 ảnh dễ',727.2,165,18],['A · 58%',241.52,402.5,15],['B · 72%',699.68,402.5,15]],answer:'Phần xanh lam của B rộng hơn, nên số ảnh dễ có ảnh hưởng lớn hơn trong điểm gộp của B.'},scene:portfolio
});

// 10 • So tổng hoạt tính, khối lượng protein và hoạt tính riêng.
const records10=[[120,60],[90,15],[48,4]],names10=['Gốc','B','C'];
function ratioBoard(i,c,t,lab){
 let k=c.row,r=c.metric,[u,m]=records10[k],p=map(t,.05,.91);
 const cols=[teal,sea,plum],title=['Tổng hoạt tính','Tổng protein','Hoạt tính riêng'],unit=['U','mg','U/mg'];
 let s=head(['Tìm tử và mẫu','Đổi cột so sánh','Hai tỷ lệ trên cùng một hồ sơ','Giải ngược một ô trống','Gộp theo khối lượng'][i],'Các hồ sơ cố định · cùng quy ước đo');
 if(i===4){
  let n=c.count,Q=90+48*n,Mg=15+4*n;
  s+=L(26,91,'Số phần giống C',18,stone)+range(4,j=>btn(205+68*j,65,58,37,String(j+1),'count',j+1,n,plum));
  s+=R(813,90,'Một phần B + '+n+' phần C',18,ink,660);
  s+=box(18,118,803,314);
  let w=700/Mg;
  for(let j=0;j<=n;j++){
   let x=j?69+(15+4*(j-1))*w:69,ww=w*(j?4:15),col=j?plum:sea,h=(j?144:72)*p;
   s+=row(x,336-h,ww,Math.max(.1,h),3,col,paper,1.5);
   if(lab)s+=M(x+ww/2,316,j?'48 U':'90 U',16,paper,690);
   s+=M(x+ww/2,364,j?'4 mg':'15 mg',16,col,670)
  }
  s+=L(46,151,'Độ rộng ∝ mg protein',17,stone)+R(791,151,'Chiều cao ∝ U/mg',17,stone)+H(69,769,336,2,ink);
  s+=M(420,409,Q+' U  /  '+Mg+' mg  =  '+fmt(Q/Mg,2)+' U/mg',21,teal,710);
  s+=hint('Diện tích mỗi khối biểu diễn tổng U. Khối rộng hơn có trọng số lớn hơn.','Các phần rời, cùng quy ước và cộng được. Không lấy trung bình đơn giản của hai chiều cao.');
  return {svg:s,look:'**Sổ gộp.** Tổng bằng '+Q+' U và '+Mg+' mg protein. Chia hai tổng cho nhau được '+fmt(Q/Mg,2)+' U/mg. Giá trị phải ở giữa 6 và 12 vì mỗi phần có khối lượng dương.'}
 }
 s+=range(3,j=>btn(18+j*111,64,104,39,'Hồ sơ '+names10[j],'row',j,k,teal));
 s+=R(818,89,'Đọc cột',16,stone)+range(3,j=>btn(444+j*101,65,92,37,unit[j],'metric',j,r,cols[j]));
 s+=box(18,119,804,315)+L(35,154,'Hồ sơ',17,stone,690)+range(3,j=>M(244+220*j,154,title[j]+' · '+unit[j],16,cols[j],710))+H(35,795,173);
 for(let j=0;j<3;j++){
  const y=224+j*78,[q,d]=records10[j],vs=[q,d,q/d];
  if(k===j)s+=row(25,y-37,788,72,9,'#f4f2e7');
  s+=hit('row',j,piece(37,y-16,69,names10[j],k===j?paper:ink,k===j?teal:pale,16));
  for(let z=0;z<3;z++){
   let x=156+220*z,frac=vs[z]/[120,60,12][z],v=p*frac,hide=i===3&&j===k&&z===1;
   s+=hit('metric',z,box(x-9,y-29,194,61,paper,r===z?cols[z]:pale,7,r===z?1.9:1)+
   M(x+88,y-3,hide?'?':vs[z]+' '+unit[z],17,cols[z],700)+(hide?'':row(x,y+9,176,12,4,pale)+row(x,y+9,Math.max(.1,176*v),12,4,cols[z])))
  }
 }
 if(i===2)s+=hint('So với gốc'+' · '+fmt(u/120*100,1)+'% tổng U và '+fmt((u/m)/2,2)+' lần hoạt tính riêng.','Một tỷ lệ chia hai tổng U. Tỷ lệ kia chia hai giá trị U/mg.');
 else if(i===3)s+=hint('Ô bị che cùng hàng với '+u+' U và '+u/m+' U/mg. Hãy kiểm tra đơn vị khi chia.','Vạch dài nhất được xét riêng trong từng cột. Không so chiều dài khác cột.');
 else s+=hint('Trong cột '+unit[r]+', hồ sơ có giá trị cao nhất là '+names10[[0,0,2][r]]+'.','Thanh dài nhất trong mỗi cột được chuẩn hóa riêng. So các hàng trong cùng một cột.');
 return {svg:s,look:i===3?'**Ô protein bị che.** Lấy tổng hoạt tính chia cho hoạt tính riêng cùng hàng. Giữ đơn vị {{U ÷ (U/mg)}} trước khi rút gọn.':'**Hồ sơ '+names10[k]+'.** '+u+' U trên '+m+' mg protein cho '+(u/m)+' U/mg. '+(k?'Tổng U thấp hơn gốc nhưng hoạt tính trên mỗi mg protein cao hơn.':'Hồ sơ gốc dùng làm mốc cho cả hai tỷ lệ.')}
}
header(10,3,[100],{
 label:'Tổng giảm, tỷ số lại tăng',related:[2,4,9],preview:[2,{row:2,metric:2}],
 goal:'Phân biệt U, mg và U/mg bằng cách thay cột so sánh. Che một ô trong bảng rồi dùng phép chia ngược để tìm nó. Ghép thêm các phần và tự chọn mẫu số.',
 source:'Biểu đồ của ba phiếu số liệu hư cấu. U là đơn vị hoạt tính theo một quy ước thống nhất. Hoạt tính riêng lấy tổng hoạt tính của đích chia cho tổng khối lượng protein, đối chiếu cách định nghĩa của Biology LibreTexts.',
 limit:'Gốc là mốc tham chiếu chung ở pha 3. B và C được xem riêng, không cộng hai phần trăm so với gốc. Pha cuối là một bài toán khác về cộng các phần rời. Không suy độ tinh khiết tuyệt đối hay lựa chọn kỹ thuật từ bảng này.',
 controls:[['row','Hồ sơ đang đọc',['Gốc','B','C'],1],['metric','Cột được nhấn',['Tổng U','Khối lượng mg','Hoạt tính riêng U/mg'],2],['count','Số phần như C ở pha cuối',1,4,1,2,'phần']],
 steps:[
 phase('Gắn đơn vị với tên đại lượng','Tìm hồ sơ B. 90 U mô tả toàn bộ hoạt tính được tính trong hồ sơ ấy. 15 mg là tổng protein. Chia 90 cho 15, ta có 6 U trên mỗi mg protein. Có thể quay lại bằng cách lấy 6 nhân 15.','Dựng một hình chữ nhật có chiều rộng bằng số mg và chiều cao bằng U/mg. Ghi đơn vị của diện tích rồi so với tổng U.',(_,c)=>calc('Tính hoạt tính riêng trong hồ sơ '+names10[c.row]+'.',records10[c.row][0]/records10[c.row][1],'U/mg','Chia tổng U cho tổng mg protein ở cùng hàng. Dùng phép nhân để kiểm ngược.','Kiểm tra đơn vị của thương trước khi tính.')),
 phase('Đổi thước xếp hạng','Chọn ba cột lần lượt. Những vạch ngang được chuẩn hóa theo cực đại riêng của từng cột. Hồ sơ nhiều U nhất và hồ sơ nhiều U trên mỗi mg nhất có thể khác nhau. So theo cùng một cột để tránh nhầm độ dài với giá trị tuyệt đối.','Vẽ các mũi tên thứ hạng từ cao xuống thấp theo U và theo U/mg. Đánh dấu hồ sơ đổi từ đầu sang cuối.',put('Chọn cột hoạt tính riêng và hồ sơ đứng đầu cột này.','row',2,'Hồ sơ C có 48/4 = 12 U/mg. Gốc có tổng cao nhất 120 U nhưng chỉ 2 U/mg.','Chọn cột U/mg rồi tìm hàng có giá trị lớn nhất.',{metric:2})),
 phase('Lấy lại mốc gốc','Cùng dùng gốc làm mốc nhưng hai phép chia dùng hai đại lượng khác nhau. Với C, tổng còn 48/120 = 40%. Hoạt tính riêng bằng 12/2 = 6 lần gốc. Quy mô và tỷ số đang chuyển theo hai hướng khác nhau.','Viết hai phân số một trên một dưới. Gạch đơn vị U ở phép đầu và U/mg ở phép sau. Đổi một thương sang phần trăm, giữ thương kia ở dạng số lần.',(_,c)=>calc('Tổng U của hồ sơ '+names10[c.row]+' chiếm bao nhiêu phần trăm tổng U ở gốc?',100*records10[c.row][0]/120,'%','Lấy tổng U đang chọn chia cho 120 U rồi nhân 100. Không đưa khối lượng protein vào phép so này.','Dùng cột U, không dùng cột U/mg.')),
 phase('Suy ngược từ hai cột','Trên hồ sơ đang chọn, che số mg. Nếu đề bài cho tổng U và số U trên mỗi mg, hãy thử cả phép nhân lẫn phép chia ở dạng đơn vị. Chỉ một cách đưa kết quả về mg. Đổi hàng và kiểm lại.','Dùng ba ô tổng U, tổng mg và U/mg. Che lần lượt từng ô rồi viết phương trình khôi phục ô bị che.',(_,c)=>calc('Khối lượng protein tại ô bị che bằng bao nhiêu?',records10[c.row][1],'mg','U chia cho U/mg còn mg. Thay số cùng hàng để kiểm tra.','Tổng U bằng khối lượng nhân hoạt tính riêng.')),
 phase('Trọng số nằm ở chiều rộng','Đổi sang bài toán gộp một phần B với các phần khác có số liệu như C. Các phần này tách nhau và tổng U được phép cộng theo giả thiết. Tăng số phần C. Mỗi khối mới cao gấp đôi khối B nhưng hẹp hơn nhiều.','Ghép các hình chữ nhật sát cạnh. Tổng diện tích chia tổng chiều rộng cho chiều cao bình quân gia quyền. Kiểm tra nó có nằm giữa 6 và 12 hay không.',(_,c)=>calc('Tính U/mg của phần gộp với '+c.count+' phần C. Làm tròn đến hai chữ số sau dấu phẩy.',+((90+48*c.count)/(15+4*c.count)).toFixed(2),'U/mg','Phải cộng hoạt tính và khối lượng riêng từng cột trước khi chia. Hai khối lượng không bằng nhau nên không lấy trung bình số học của 6 và 12.','Mẫu số là 15 + 4 lần số phần C.',.0051))
 ],
 sketch:{phase:2,values:{row:2,metric:2},connect:true,prompt:'Nối ba giá trị của hồ sơ C, từ tổng hoạt tính sang khối lượng protein rồi tới hoạt tính riêng.',pins:[['48 U',244,374,23],['4 mg',464,374,23],['12 U/mg',684,374,23]],answer:'Ba số trên cùng hàng liên hệ bằng 48 = 4 × 12. Đọc nhầm cột sẽ để lại đơn vị không khớp.'},scene:ratioBoard
});

// 11 • Orthogonal projection of spheres, plane intersections and matched planar regions, in mm.
const pores=[
 [-6,0,0,5],[5,-3,-3,3],[8,3,2,3.5],[-1,-5,5,2],[-2,5,-5,2.5],[11,-5,0,1.4],[-11,-5,-4.5,1.8],[-11,5,4.5,1.9]
];
const radiusAt=(j,z)=>Math.sqrt(Math.max(0,pores[j][3]**2-(z-pores[j][2])**2));
const areaAt=z=>pores.reduce((a,_,j)=>a+pi*radiusAt(j,z)**2,0);
function bread(i,c,t,lab){
 const w=map(t,.01,.98),angle=((i===0?mix(-55,c.yaw,w):c.yaw))*pi/180,
  z=i===0?c.slice:i===1?mix(-7,c.slice,w):i===2?mix(0,c.slice,w):mix(7,c.slice,w),K=8.95,
  sa=Math.sin(angle),ca=Math.cos(angle),b=-.255,cb=Math.cos(b),sb=Math.sin(b);
 const proj=(x,y,z)=>[214+K*(ca*x+sa*z),257+K*(cb*y+sb*(ca*z-sa*x)),cb*(ca*z-sa*x)-sb*y];
 const corners=k=>[[-14,-9],[14,-9],[14,9],[-14,9]].map(([x,y])=>proj(x,y,k).slice(0,2));
 let triangle=i===2&&c.tri===1;
 let s=head(['Một khối và một lát','Dịch qua tâm lỗ lớn','Giải tam giác vuông','Đếm miền chứ không đếm khối','Đọc một lát có đủ?'][i],'Mô hình hình học · đơn vị mm');
 s+=L(20,86,'Mặt cắt z',17,stone)+rail(118,80,224,c.slice,-7,7,brick,7)+R(397,87,sig(c.slice),18,brick,710);
 s+=L(446,87,'Xoay khối',17,stone)+rail(551,80,177,c.yaw,-60,60,sea,4)+R(819,87,sig(c.yaw)+'°',18,sea,710);
 s+=box(18,109,394,316)+box(426,109,396,316)+M(215,136,triangle?'Mặt phẳng phụ qua tâm A':'Khối trong suốt · 28 × 18 × 16',16,stone,660)+M(624,136,'Lát nhìn thẳng · 28 × 18',16,stone,660);
 const f=corners(-8),front=corners(8);
 let model=polyFill(f,'#f0d5a259','#b58049',1.4,dash);
 for(let n=0;n<4;n++){
  let nx=(n+1)%4;
  model+=polyFill([f[n],f[nx],front[nx],front[n]],'#deb15a1b','#b77937',1.2);
 }
 const ordered=pores.map(([x,y,z,r],j)=>[...proj(x,y,z),r,j]).sort((p,q)=>p[2]-q[2]);
 const lens=([x,y,d,r,j])=>{
  const a=K*r,k=j?sea:teal;
  return dot(x,y,a,j?'#9bbce779':'#78c5aeb7',k,1.6)+ov(x,y,a,a*.46,'none',k,1,dash)+ov(x-.2*a,y-.36*a,a*.36,a*.22,'#ffffffba','none')
 };
 model+=ordered.map(lens).join('')+polyFill(corners(z),'#ef936d38',brick,2.2);
 for(let j=0;j<pores.length;j++){
  let [x,y]=pores[j],q=radiusAt(j,z);
  if(q>1e-5){
   let ring=Array.from({length:55},(_,n)=>proj(x+q*Math.cos(2*pi*n/55),y+q*Math.sin(2*pi*n/55),z).slice(0,2));
   model+=polyFill(ring,j?'#b5d8f1bd':'#bcf5deb8',j?sea:teal,2.3)
  }
 }
 if(triangle){
   let centerX=159,centerY=260,k=17,zz=centerY-z*k,r=radiusAt(0,z)*k;
   s+=dot(centerX,centerY,5*k,fog,teal,2.5)+H(39,275,zz,2,brick,dash)+V(centerX,167,349,1.5,wire,dash);
   if(Math.abs(z)<=5){
    s+=polyFill([[centerX,centerY],[centerX,zz],[centerX+r,zz]],'#6493c437')+V(centerX,centerY,zz,3,plum)+H(centerX,centerX+r,zz,3,brick)+line(centerX,centerY,centerX+r,zz,teal,3)+dot(centerX+r,zz,5.5,brick,paper,1);
    if(Math.abs(z)>1&&r>16)s+=poly([[centerX+12,zz],[centerX+12,zz+Math.sign(z)*12],[centerX,zz+Math.sign(z)*12]],ink,1.4);
    if(lab){
     if(Math.abs(z)>1)s+=R(centerX-10,(centerY+zz)/2+5,'h',17,plum,700);
     if(r>25)s+=M(centerX+r/2,zz+(z<0?22:-9),'r',17,brick,700)
    }
   }
   s+=dot(centerX,centerY,5,teal,paper,1)+L(278,226,'R = 5',17,teal,710)+L(278,261,'h = '+fmt(Math.abs(z),1),17,plum,710)+L(278,296,'r = '+fmt(r/k,2),17,brick,710);
   if(Math.abs(z)>5)s+=M(326,345,'Ngoài A',16,brick);
   s+=btn(73,372,276,39,'Xem lại khối 3D','tri',0,c.tri,teal,17)
 }else s+=model+polyFill(front,'none','#99632e',1.45)+(i===2?btn(69,382,292,35,'Dựng tam giác R, h, r','tri',1,c.tri,teal,16):M(216,408,'Kéo ngang để xoay góc nhìn',16,stone));
 const ox=624,oy=253,sf=11.4,X=x=>ox+x*sf,Y=y=>oy+y*sf;
 s+=row(X(-14),Y(-9),28*sf,18*sf,3,'#eed4a3','#a77147',1.4);
 for(let j=0;j<40;j++){
  let x=-13.3+26.5*((j*47%83)/83),y=-8+16*((j*23%43)/43);
  s+=line(X(x)-2,Y(y)+1,X(x)+2,Y(y)-1,'#c39858',.9)
 }
 const radii=pores.map((_,j)=>radiusAt(j,z));
 for(let [j,[x,y]]of pores.entries()){
  let r=radii[j];if(r<.0001)continue;
  s+=dot(X(x),Y(y),r*sf,j?blue:fog,j?sea:teal,2.3);
  if(j===0&&lab){
   s+=H(X(x-r),X(x+r),oy,2.2,teal)+dot(X(x),oy,3,teal);
   if(r>2.1)s+=M(X(x),oy-12,'A',17,teal,760)
  }
 }
 if(c.guide&&radii[0]<4.95)s+=halo(X(-6),Y(0),5*sf,'#805a36',1.7,dash);
 s+=btn(445,374,185,36,c.guide?'Ẩn vòng gốc A':'So vòng gốc A','guide',1-c.guide,c.guide,teal,16)+
 R(806,397,lab?'d = '+fmt(2*radii[0],2)+' mm':'Khoang A',17,teal,710);
 const seen=radii.filter(d=>d>.0001).length;
 let msg=i<2?'Khoang A có bán kính 5 mm. Mặt cắt hiện ở z = '+sig(z,1)+' mm.':i===2?(Math.abs(z)<=5?'A · r² = 5² − ('+fmt(Math.abs(z),2)+')². Đường kính lát tròn là 2r.':'A · mặt phẳng nằm ngoài quả cầu. Không có miền tròn.'):('Lát này có '+seen+' miền mở, chiếm '+(lab?fmt(areaAt(z)/5.04,1)+'%':'?')+' diện tích khung.');
 s+=hint(msg,c.guide?'Vòng đứt biểu diễn tiết diện lớn nhất của A. Nét này không cộng vào diện tích lỗ.':'Bật vòng gốc A để so với lát qua tâm. Mỗi ô bên phải là một ảnh nhìn thẳng.');
 return {svg:s,look:'**Khối có tám khoang cầu.** '+(i<3?'Dời hình cắt dọc theo z làm giao tuyến thay đổi. Xoay mô hình bên trái chỉ đổi góc nhìn. Khoang A có tâm ở z = 0.':'Ở z = '+sig(c.slice)+' mm, lát cắt gặp '+pores.filter((_,j)=>radiusAt(j,c.slice)>0).length+' khoang với diện tích dương. Tổng diện tích lỗ là '+fmt(areaAt(c.slice),2)+' mm² trên 504 mm².')}
}
header(11,3,[89,61,203],{
 label:'Xoay ruột bánh và kéo một lát cắt',related:[5,7,12],preview:[1,{slice:1,yaw:40,guide:0}],
 goal:'Xoay một khối ba chiều và kéo mặt phẳng xuyên qua tám khoang khí. So hình cắt qua tâm với hình cắt lệch tâm. Tự vẽ và ước lượng phần diện tích lỗ.',
 source:'Mô hình 3D tự dựng bằng phép chiếu trực giao. Khối 28 × 18 × 16 mm chứa tám quả cầu rời nhau. Với bán kính R và khoảng cách từ tâm đến mặt phẳng là h, bán kính lát tròn bằng căn của R² − h² khi h < R. Đếm diện tích dương, bỏ qua đúng điểm tiếp xúc.',
 limit:'Lỗ khí thật có thể méo và nối nhau. Tranh dùng tám quả cầu riêng để tách ảnh hưởng hình học. Tỷ phần diện tích một lát không xác định chính xác tỷ phần thể tích toàn ổ, lượng khí đã sinh ra hay nguồn gốc của lỗ.',
 controls:[['slice','Mặt cắt z',-7,7,1,3,'mm'],['yaw','Xoay khối trái',-60,60,5,35,'°'],['tri','Hình bên trái ở pha 3',['Khối trong suốt','Tam giác bán kính'],1],['guide','Vòng cực đại khoang A',['Ẩn','Hiện'],1]],
 drag:(p,c,i)=>inside(p,96,57,363,101)?slide('slice',118,342,-7,7):inside(p,530,54,748,102)?slide('yaw',551,728,-60,60,5):inside(p,20,142,408,397)&&!(i===2&&c.tri)?((y0)=>pt=>({yaw:cap(y0+Math.round((pt.x-p.x)/9)*5,-60,60)}))(c.yaw):null,
 steps:[
 phase('Tách góc nhìn khỏi vị trí cắt','Khối bên trái trong suốt để nhìn thấy tám khoang. Mặt phẳng cam cắt khối và cho ảnh bên phải. Giữ nguyên z rồi xoay khối. Mắt thấy hình chiếu thay đổi, nhưng các giao tuyến trên đúng lát đó không đổi.','Vẽ một hộp bằng hai hình chữ nhật lệch nhau. Chèn một hình thứ ba làm mặt phẳng cắt. Dựng bên cạnh một khung nhìn thẳng.',ask('Giữ z không đổi, chỉ xoay góc quan sát. Đại lượng nào giữ nguyên trên hình bên phải?','Diện tích từng miền cắt','Vị trí trên màn hình của mọi tâm ở khối trái','Bề rộng hình chiếu của toàn khối bên trái','Ảnh phải luôn vuông góc với cùng mặt cắt. Góc nhìn chỉ thay đổi phép chiếu khối trái.','Vị trí chiếu có thể thay đổi khi xoay.','Chiều sâu góp vào bề rộng nhìn thấy tùy góc quay.'),6500),
 phase('Đưa mặt phẳng qua tâm','Hãy bật vòng gốc A. Tại z = 0, mặt cắt qua tâm cho đường kính lớn nhất. Đi dần về một phía, vòng xanh thực sự nhỏ đi dù kích thước khoang khí vẫn giữ nguyên. Khi chỉ tiếp xúc, không còn vùng tròn có diện tích dương.','Vẽ ba đường thẳng song song cắt một đường tròn. So ba dây cung. Đánh dấu dây đi qua tâm.',put('Kéo z để khoang A hiện thành một hình tròn đường kính 10 mm.','slice',0,'Khoang A có bán kính 5 mm, đường kính lớn nhất là 10 mm và chỉ đạt khi mặt cắt qua tâm.','Xoay góc nhìn không thay đổi đường kính lát cắt.'),6900),
 phase('Tính đường kính khi lệch tâm','Chọn hình tam giác và đặt mặt phẳng cách tâm A ba milimét. Trong một mặt phẳng phụ đi qua tâm, khoảng lệch h và bán kính lát tròn r là hai cạnh góc vuông, còn R là cạnh huyền. Khi khoảng cách tới tâm ngoài 5 mm, mặt phẳng không gặp A.','Vẽ tam giác có cạnh huyền 5, một cạnh góc vuông 3 và cạnh kia 4. Nhân đôi cạnh 4 để có đường kính.',(_,c)=>calc('Ở z = '+sig(c.slice)+' mm, đường kính phần cắt của A bằng bao nhiêu mm? Làm tròn đến 0,01 mm, ghi 0 nếu không có vùng tròn.',+(2*radiusAt(0,c.slice)).toFixed(2),'mm','Lấy 2 × căn(25 − z²) khi độ lớn z nhỏ hơn 5. Ở ngoài hoặc đúng biên, không có giao vùng với diện tích dương.','Hãy lấy trị tuyệt đối của độ lệch trước khi so với bán kính.',.0051)),
 phase('Từ số lỗ tới diện tích','Xét khung 28 × 18 mm, có diện tích 504 mm². Mỗi miền tròn đóng góp πr². Hai lát có cùng số hình tròn vẫn có thể cho hai tổng diện tích khác nhau. Vòng tham chiếu nét đứt không phải một lỗ thật.','Vẽ hai khung bằng nhau. Cho mỗi khung hai lỗ nhưng dùng bán kính khác nhau. Tô riêng tổng diện tích lỗ.',(_,c)=>calc('Trên lát đã chọn, tổng diện tích hình tròn chiếm bao nhiêu phần trăm của 504 mm²? Làm tròn đến 0,1%.',+(areaAt(c.slice)/5.04).toFixed(1),'%','Dùng tổng '+fmt(areaAt(c.slice),3)+' mm² chia 504 mm² rồi nhân 100.','Khung ảnh có cả nền vật chất và lỗ. Không chia cho diện tích còn đặc.',.051)),
 phase('Hiểu giới hạn một lát','Một ảnh tròn nhỏ có thể là lát gần tâm của khoang nhỏ hoặc lát lệch tâm của khoang lớn. Nhìn riêng ảnh đó chưa khôi phục được bán kính thật. Cứ thay z rồi đối chiếu số vòng bên phải với tám khoang đã biết ở bên trái.','Dựng cùng một dây cung trong hai đường tròn khác bán kính. Viết câu kết luận về lát cắt, rồi ghi điều cần thêm để mô tả toàn khối.',ask('Một lát có ba hình tròn rời nhau. Kết luận nào đúng nếu chỉ xét hình ấy?','Lát đang xét có ba miền lỗ tách nhau','Khối có đúng ba khoang riêng biệt','Mọi lát khác cũng có đúng ba hình tròn','Phép đếm mô tả ảnh hiện tại. Những khoang nằm ngoài lát không xuất hiện ở đây.','Khoang có thể nằm ngoài lát hoặc nối với miền khác ở độ sâu khác.','Kéo z để kiểm tra một trường hợp khác.'))
 ],
 sketch:{phase:2,values:{slice:3,yaw:35,guide:1},connect:true,prompt:'Trên lát tại z = 3, nối mép trái của miền xanh A, tâm và mép phải. Không dùng vòng nét đứt.',pins:[['Mép trái',510,253,9],['Tâm hình cắt',555.6,253,13],['Mép phải',601.2,253,9]],answer:'Ở độ lệch 3 mm, bán kính lát là 4 mm. Đường kính đúng bằng 8 mm chứ chưa đạt 10 mm của khoang.'},scene:bread
});

// 12 • Cặp cốc minh họa và hai thước đo cảm quan.
const foamH=[[40,32,24,18,12],[25,23,19,17,15]];
const foamRatio=(j,h)=>100*foamH[j][h]/foamH[j][0];
function foam(i,c,t,lab){
 let tm=c.time,p=map(t,.03,.96),step=i<2?tm*p:tm,at=Math.floor(step),
  heights=foamH.map(a=>mix(a[at],a[Math.min(at+1,4)],step-at));
 let s=head(i===4?'Hai thang đánh giá riêng':i===2?'Đổi sang phần trăm còn lại':i===3?'Nhận ra thứ tự đảo chiều':'Đọc mép trên và mép dưới',i===4?'Điểm giả lập · từ 1 đến 9':'Năm ảnh cách đều · đơn vị mm');
 if(i<4){
  let ratio=c.mode===1;
  s+=L(23,90,'Mốc ảnh',17,stone)+range(5,j=>btn(118+j*54,65,49,37,j,'time',j,tm,teal));
  s+=btn(438,65,180,37,'Chiều cao','mode',0,c.mode,sea,16)+btn(630,65,189,37,'% so với đầu','mode',1,c.mode,plum,16);
  s+=box(18,119,385,315)+box(416,119,406,315);
  let px=j=>474+77*j,py=v=>371-v*(ratio?2.03:4.95);
  let glasscup=(cx,n,h)=>{
   let top=312-3.3*h,co=n?plum:teal,xf=cx+61;
   let v=box(cx-57,161,114,239,glass,'#8aa1a5',13,2)+box(cx-50,164,100,229,paper,paper,8)+
   row(cx-46,309,92,80,7,n?'#c18833':'#dba33f')+row(cx-46,top,92,312-top,4,'#f3e6c7','#d5bd93',1.3);
   for(let z=0;z<7;z++){
    let y=375-((z*17+26*t)%51);
    v+=halo(cx-31+((z*34)%68),y,2+z%3,'#ffebc1',1.2)
   }
   for(let j=0;j<11;j++)for(let k=0;k<7;k++){
    let y=304-j*11,d=3+((j*4+k*7)%10)*.27,xx=cx-38+12.6*k;
    if(y-d>=top+1)v+=dot(xx,y,d,'#fff6dd','#ccb084',1.1)+dot(xx-d*.25,y-d*.34,d*.31,paper)
   }
   v+=H(cx-46,cx+46,top,2,co)+H(cx-46,cx+46,312,2,co)+V(xf,top,312,2.2,co)+H(xf-6,xf+6,top,2,co)+H(xf-6,xf+6,312,2,co)+row(cx-44,172,6,208,3,'#ffffff62');
   v+=M(cx,148,'Cốc '+('AB'[n]),17,co,710)+M(cx,421,lab?fmt(h,1)+' mm':'',16,co,690);
   return v
  };
  s+=glasscup(114,0,heights[0])+glasscup(295,1,heights[1]);
  for(let val of ratio?[0,25,50,75,100]:[0,10,20,30,40])s+=H(474,784,py(val),1.5,val?pale:stone,val?dash:'')+R(466,py(val)+5,val,15,stone);
  s+=V(474,166,371,1.4,stone)+range(5,j=>M(px(j),393,j,15,stone))+M(627,420,'Mốc ảnh',16,stone);
  s+=dot(470,145,7,teal)+L(485,150,'Cốc A',16,teal,710)+diamond(577,145,8,plum)+L(589,150,'Cốc B',16,plum,710)+R(793,150,ratio?'%':'mm',17,stone,660);
  for(let j=0;j<2;j++){
   let a=foamH[j].map((h,k)=>[px(k),py(ratio?foamRatio(j,k):h)]),col=j?plum:teal;
   s+=trace('M'+a.map(r=>r.join(' ')).join('L'),i===2?p:1,col,2.8);
   for(let k=0;k<5;k++)s+=hit('time',k,j?diamond(...a[k],8,col):tdot(...a[k],7,col));
   let py0=py(ratio?100*heights[j]/foamH[j][0]:heights[j]);
   s+=halo(px(step),py0,j?14:11,col,2);
  }
  s+=hint('Mốc '+tm+' · A còn '+fmt(foamRatio(0,tm),1)+'% ban đầu. B còn '+fmt(foamRatio(1,tm),1)+'% ban đầu.',i===3?'Chỉ kết luận tại mốc đã ghi. Nét nối chưa phải phép đo chính xác thời điểm hai đường cắt nhau.':'Các vạch ngang đánh dấu hai mép bọt. So sánh theo mm và theo phần trăm từ cùng năm ảnh.');
 }else{
  s+=L(26,92,'Phiếu của',17,stone)+range(3,j=>btn(136+127*j,65,119,38,['An','Bình','Chi'][j],'person',j,c.person,plum));
  s+=R(813,91,'Cùng một cặp mẫu',17,stone);
  s+=box(20,124,800,309);
  let likes=[[4,8],[8,4],[6,6]][c.person];
  for(let n of [0,1]){
   let off=n*150;
   s+=L(45,159+off,n?'Mức ưa thích':'Cường độ vị đắng',18,ink,720)+R(792,159+off,n?'1 · rất không thích   →   9 · rất thích':'1 · rất yếu   →   9 · rất mạnh',16,stone);
   for(let j=0;j<2;j++){
    let y=199+off+44*j,col=j?plum:teal,v=n?likes[j]:[7,4][j];
    s+=L(49,y+6,'Cốc '+('AB'[j]),17,col,710)+H(182,768,y,3,wire);
    for(let k=1;k<=9;k++)s+=circ(182+(k-1)*73.25,y,15,k===v?col:'#77716b',k);
    s+=halo(182+(v-1)*73.25,y,20+3*(1-p),col,2)
   }
  }
  s+=H(38,798,274)+hint('Thay phiếu để xem cùng một cường độ vẫn có thể đi kèm các sở thích khác nhau.','Điểm của từng người là thứ bậc. Không đọc 8 điểm thành thích gấp đôi 4 điểm.');
 }
 return {svg:s,look:i===4?'**Cùng thứ tự về độ đắng.** Trên cả ba phiếu, A được đánh giá đắng hơn B. '+['An thích B hơn.','Bình thích A hơn.','Chi cho hai mẫu cùng điểm ưa thích.'][c.person]:'**Mốc '+tm+'.** A có '+foamH[0][tm]+' mm trên 40 mm ban đầu. B có '+foamH[1][tm]+' mm trên 25 mm ban đầu. '+(c.mode?'Mỗi cốc có mẫu số riêng.':'Vạch chỉ phần bọt nằm giữa hai ranh giới, không gồm chiều cao dịch.') }
}
header(12,3,[205,58,108],{
 label:'Cốc nào giữ được nhiều bọt hơn?',related:[9,11],preview:[2,{time:2,mode:1}],
 goal:'Tách chiều cao tuyệt đối và phần trăm còn lại bằng cùng một dãy ảnh. Đọc thêm ba phiếu cảm quan để không suy thẳng từ cường độ sang mức ưa thích.',
 source:'Hai chuỗi chiều cao bọt và ba phiếu hư cấu vẽ cho bài đọc số liệu. Tham khảo các đại lượng cảm quan và hình thái bọt trong bài tổng quan về đồ uống có khí. Mỗi mốc là một ảnh có sẵn. Nét nối dùng để minh họa.',
 limit:'Không có phép thử nếm. Số và thang đánh giá chỉ là giả định trên giấy. Hình hạt khí trang trí không biểu diễn kích cỡ hoặc cơ chế tạo bọt thực. Không suy thành phần hoặc mức cồn từ màu và bọt.',
 controls:[['time','Mốc ảnh',0,4,1,2,''],['mode','Trục đứng',['Chiều cao (mm)','Tỷ lệ so với đầu (%)'],0],['person','Phiếu ở pha cuối',['An','Bình','Chi'],0]],
 drag:(p,c,i)=>i<4&&inside(p,459,159,797,398)?slide('time',474,782,0,4):null,
 steps:[
 phase('Đọc hai mép của bọt','Đường trên là đỉnh lớp bọt. Đường dưới là nơi gặp khối dịch trong hình. Kéo dọc theo trục thời gian để so hai khoảng cách. Cốc A bắt đầu ở 40 mm, B ở 25 mm. Người chỉ đo từ đáy cốc sẽ cộng thêm cả phần dịch.','Vẽ hai thành cốc và một vạch ngang cho mỗi mép. Đặt đoạn ngoặc thẳng đứng từ mép dưới lên mép trên.',(_,c)=>calc('Tính hiệu chiều cao A trừ B ở mốc '+c.time+'. Ghi dấu âm nếu B cao hơn.',foamH[0][c.time]-foamH[1][c.time],'mm','Lấy '+foamH[0][c.time]+' trừ '+foamH[1][c.time]+'. Hai số đo cùng đơn vị và cùng một mốc.','Đọc hai chiều cao bọt ở dưới hai cốc.')),
 phase('Tìm bước đảo thứ tự','Để trục mm. Quan sát A còn cao hơn B ở mốc 3, còn ở mốc 4 thì ngược lại. Một đoạn nối gợi rằng có thể có lúc bằng nhau giữa hai ảnh. Ta chưa có ảnh nào ghi chính xác thời điểm đó.','Dựng hai chuỗi điểm. Khoanh mốc đầu tiên quan sát thấy B cao hơn A. Dùng nét mảnh cho đoạn nối suy đoán.',put('Đặt trục mm và chọn mốc đầu tiên trong năm ảnh mà B cao hơn A.','time',4,'Tại mốc 3, A = 18 mm và B = 17 mm. Tại mốc 4, A = 12 mm còn B = 15 mm.','Xem theo chiều cao thực, không chọn phần trăm.',{mode:0})),
 phase('Cho mỗi cốc một mốc gốc','Đặt cả hai mốc đầu bằng 100%. Mỗi giá trị sau chia cho chiều cao đầu của chính cốc đó. Ở mốc 2, A vẫn cao hơn B về mm, nhưng A đã mất tỷ lệ lớn hơn. Thử so kết luận từ hai biểu đồ.','Dưới mỗi cốc, viết phân số có chiều cao hiện tại ở trên và chiều cao ban đầu ở dưới. Dùng hai bút màu cho hai mẫu số.',(_,c)=>calc('Ở mốc '+c.time+', B còn bao nhiêu phần trăm chiều cao ban đầu?',foamRatio(1,c.time),'%','Tính '+foamH[1][c.time]+' chia 25 rồi nhân 100. Muốn tính phần đã giảm mới lấy 100% trừ đi tỷ lệ còn lại.','Mẫu số của B là 25 mm.')),
 phase('Chốt tiêu chí trước khi so','Trở lại mốc 2 với cả hai cách biểu diễn. A cao 24 mm, B cao 19 mm. Theo tỷ lệ còn lại, A có 60% còn B có 76%. Hai nhận định A cao hơn và B giữ được phần lớn hơn có thể cùng đúng nếu nêu rõ thước so sánh.','Vẽ hai cặp thanh cho mốc 2. Cặp đầu ghi mm, cặp sau ghi %. Đánh dấu vị trí đổi thứ hạng.',ask('Tại mốc 2, cách nào diễn giải đúng mức chênh giữa hai tỷ lệ còn lại?','B hơn A 16 điểm phần trăm','B hơn A 16 mm chiều cao bọt','A hơn B 5 điểm phần trăm','B còn 76%, A còn 60%. Hiệu là 16 điểm phần trăm. Về chiều cao, A đang hơn B 5 mm.','Đơn vị mm thuộc biểu đồ trước.','Số 5 là hiệu chiều cao bằng mm ở mốc 2.')),
 phase('Đổi góc nhìn sang người đánh giá','Chọn phiếu An và so hai dòng. Chuyển sang Bình rồi Chi. Ba phiếu có thể thống nhất về cường độ đắng nhưng một người thích vị này hơn, người khác ít thích hơn. Luôn đọc tên thang trước khi cộng điểm.','Kẻ hai trục 1–9. Trục trên cho cường độ, trục dưới cho ưa thích. Tô cùng màu cho hai điểm của mỗi cốc.',put('Tìm người chấm A đắng hơn B nhưng cho hai mẫu cùng điểm ưa thích.','person',2,'Chi ghi 7 và 4 cho cường độ, cùng 6 cho mức ưa thích. Hai câu hỏi đo hai thuộc tính khác nhau.','So hai dòng ở nửa dưới phiếu trước.'))
 ],
 sketch:{phase:2,values:{time:2,mode:1},connect:false,prompt:'Đặt vào giao điểm mốc đầu chung, rồi hai mốc 2 của A và B trên thang phần trăm.',pins:[['Mốc 0 · 100%',474,168,16],['A · mốc 2 · 60%',628,249.2,13],['B · mốc 2 · 76%',628,216.72,13]],answer:'Mọi chuỗi đều bắt đầu ở 100% khi chia cho chính số đầu. Chỉ điểm B ở mốc 2 nằm trên điểm A.'},scene:foam
});
})();

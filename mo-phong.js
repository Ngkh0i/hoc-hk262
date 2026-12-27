'use strict';
const LOP_MO_PHONG = {};
function danhSachMoPhong(c,dir,begin,a,loi,tip){
 LOP_MO_PHONG[c]={dir,loi,tip,items:a.map(([label,goal],i)=>({n:i+begin,k:i+1,label,goal,href:'mo-phong/'+dir+'/index.html#'+(i+1)}))};
}
danhSachMoPhong('PH1007','vat-ly',2,[
 ['Đo khối lượng riêng của ống rỗng','Dò vạch trùng trên du xích, đọc cân và dùng cả đường kính trong lẫn đường kính ngoài.'],
 ['Con lắc thuận nghịch Kater','Theo dõi chu kỳ ở hai chiều treo và tự đặt giao điểm trên đồ thị.'],
 ['Quán tính quay','Đọc hai độ cao, theo dõi góc quay của trục và phân biệt thế năng với công ma sát.'],
 ['Cặp nhiệt điện','Ghi nhiều cặp số, dựng đường hiệu chuẩn và kiểm tra chiều suy từ điện áp về nhiệt độ.'],
 ['Độ nhớt và định luật Stokes','Theo viên bi qua hai mốc và đối chiếu khoảng cách với thời gian ghi được.'],
 ['Nhịp chớp của đèn néon','Đếm các khoảng giữa những lần phát sáng và đối chiếu với đồ thị theo thời gian.'],
 ['Mạch điện một chiều và xoay chiều','Đọc đúng thang của dụng cụ và so sánh điện trở với tổng trở.'],
 ['Chiết suất bản thủy tinh','Điều chỉnh vị trí quan sát, phân biệt độ sâu thật với độ sâu biểu kiến.'],
 ['Tiêu cự thấu kính','Kéo các thành phần trên băng quang học, dựng tia và giải thích dấu của khoảng cách.'],
 ['Cách tử phẳng','Đọc hai phía của vân trung tâm, ghép các vạch cùng bậc và tính bước sóng.'],
 ['Xe trượt đệm khí','Quan sát chuyển động qua cổng đo, đối chiếu vận tốc và gia tốc với lực tác dụng.'],
 ['Cộng hưởng RLC','Tìm đỉnh trên đường đáp ứng và phân biệt độ cao với độ rộng của đỉnh.'],
 ['Phương án A · Điện tích riêng của electron','So bán kính quỹ đạo với các số chỉ, kiểm tra lũy thừa và đơn vị trước khi làm tròn.'],
 ['Phương án B · Bức xạ nhiệt','Lần theo số đọc đến nhiệt độ tuyệt đối và công suất bức xạ ròng.']
],'14 bài với dụng cụ ảo, dựng hình và báo cáo','Mở từ bài số 1 sau khi ôn sai số ở chương 1. Hai bài cuối là hai phương án. Chọn theo phân công của lớp. Mỗi sổ có số đo giả lập và có thể in riêng.');
danhSachMoPhong('CH2111','hoa-huu-co',1,[
 ['An toàn và phép đo','Đọc thông tin của mẫu, chọn dụng cụ, trừ bì và ghép kết quả cân với thể tích.'],
 ['Tách và tinh chế','Theo một cấu tử qua các phần thu được, đọc thước và giải thích phần hao hụt.'],
 ['Aspirin','Theo nguyên tử oxygen, vẽ mũi tên cặp electron và phân biệt khối lượng mẫu với khối lượng chất đích.'],
 ['Dibenzalacetone','Nhận diện cặp carbon, vẽ lại cơ chế và tính riêng phần sản phẩm ngưng tụ hai lần.'],
 ['Ethyl acetate','Đọc bảng cân bằng và phân biệt độ chuyển hóa với hiệu suất và tỷ lệ thu hồi.'],
 ['Terpineol','Phân biệt nguồn nước, theo nhánh đồng phân và đọc sắc ký đồ có hiệu chuẩn.']
],'6 bài · 123 bước có hướng dẫn, 42 bước tự làm và 3 bộ số liệu','Bắt đầu từ nhận diện nguy cơ. Mỗi bài có ba bộ số liệu A, B, C. Hoàn thành từng bài để sang trạm tự thao tác rồi thử thay đổi dữ kiện ngay trên hình. Mỗi trạm dùng lại sổ của bài.');
function sceneAnchor(c,x,label,cl=''){
 return '<a class="scene-go '+cl+'" href="'+esc(x.href)+'">'+esc(label)+'</a>'
}
function sceneMenuItem(c){
 const g=LOP_MO_PHONG[c];
 return g&&['mo-phong/'+c,'Mô phỏng · '+g.items.length+' bài','bio-paper']
}
function scenesLink(c,n,position){
 const g=LOP_MO_PHONG[c]; if(!g)return '';
 const found=g.items.filter(x=>x.n===n||x.related?.includes(n));
 if(!found.length)return position==='rail'?link('mo-phong/'+c,'Danh mục mô phỏng'):'';
 if(position==='rail')return found.map(x=>sceneAnchor(c,x,found.length>1?'Mô phỏng '+x.k:'Mở mô phỏng')).join('');
 if(position==='before')return '<div class="scene-ref noprint">'+found.map(x=>'<p><b>Mô phỏng</b> · '+sceneAnchor(c,x,x.label+' →')+'</p>').join('')+'</div>';
 return '<div class="scene-tail noprint">'+found.map(x=>'<p>'+esc(x.goal)+'</p>'+sceneAnchor(c,x,'Thử trên mô hình · '+x.label,'btn')).join('')+' '+link('mo-phong/'+c,'Xem danh mục','simple')+'</div>'
}
function sceneIndex(x){
 if(!x.pic)return '<div class="scene-index" aria-hidden="true">'+String(x.k).padStart(2,'0')+'</div>';
 return '<a class="scene-preview" href="'+esc(x.href)+'" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" width="840" height="520" src="'+esc(x.pic)+'" alt=""></a>'
}
function sectionScene(c,id){
 const g=LOP_MO_PHONG[c];if(!g)return '';
 if(c==='CH2111'||(c==='PH1007'&&parseInt(id)>1)){
  const x=g.items.find(u=>u.n===parseInt(id)&&!u.sec);
  if(!x)return '';
  return '<p class="nb-practice noprint"><a class="nb-lab" href="'+esc(x.href+'?tu='+id)+'">'+(c==='PH1007'?'Thử trên bàn đo':'Vào phòng thực hành')+' · Bài '+x.k+' →</a> <span>Trở về mục '+esc(id)+' sau khi thử.</span></p>'
 }
 return g.items.filter(x=>x.sec===id).map(x=>'<aside class="in-scene noprint">'+sceneIndex(x)+'<div><span class="scene-ch">Thử trên hình · Mục '+esc(id)+'</span>'+sceneAnchor(c,x,x.label+' →')+'<p>'+esc(x.goal)+'</p></div></aside>').join('')
}
function sceneShelf(c){
 let list=c&&LOP_MO_PHONG[c]?[c]:Object.keys(LOP_MO_PHONG).filter(k=>DATA[k]),count=list.reduce((s,k)=>s+LOP_MO_PHONG[k].items.length,0);
 const nav=c&&LOP_MO_PHONG[c]?crumb(c):link('mon','← Các môn học','crumb');
 let heading=hero(c&&LOP_MO_PHONG[c]?c+' · '+tname(c):'HK262 · Thực hành','Mô phỏng và tự vẽ',count+' bài. Thử dự đoán, đặt từng mốc, đối chiếu kết quả rồi giải thích chỗ lệch bằng lời của bạn.');
 let choices='<nav class="scene-tabs" aria-label="Chọn môn mô phỏng">'+[...Object.keys(LOP_MO_PHONG).filter(k=>DATA[k]),''].map(k=>'<a href="#mo-phong'+(k?'/'+k:'')+'"'+((c||'')===k?' aria-current="page"':'')+'>'+(k?esc(k):'Tất cả')+'</a>').join('')+'</nav>';
 display('<div class="scene-shelf">'+nav+heading+choices+list.map(k=>{
   const g=LOP_MO_PHONG[k];
   return '<section class="scene-subject"><header>'+subjectStamp(k)+'<h2>'+link(k,esc(tname(k)))+'</h2><p>'+esc(g.loi)+'</p></header><p>'+esc(g.tip)+'</p><ol class="scene-list">'+g.items.map(x=>'<li'+(x.pic?' class="illustrated"':'')+'>'+sceneIndex(x)+'<div>'+(x.pic?'<span class="scene-ch">Chương '+x.n+' · Mô hình '+x.k+'</span>':'')+'<h3>'+sceneAnchor(k,x,x.label)+'</h3><p>'+esc(x.goal)+'</p></div><div class="scene-choices">'+sceneAnchor(k,x,'Mở bài →')+link(k+'/'+x.n,'Đọc chương '+x.n)+'</div></li>').join('')+'</ol>'+mucPhieuTN(k)+'</section>'
 }).join('')+'<p class="mini">Xem nguồn và giới hạn trong từng bài để phân biệt dữ liệu giả lập với cấu trúc đã công bố. Trong phòng thí nghiệm, học theo hướng dẫn thực hành và quy định an toàn của lớp. Sổ mô phỏng lưu riêng trên trình duyệt. Hãy xuất hoặc in báo cáo cần giữ ngay trong mỗi bài.</p></div>','Mô phỏng')
}

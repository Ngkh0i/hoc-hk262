'use strict';
// Đọc sau noi-bai/loi.js. Dữ liệu minh họa của bộ đề tự luyện, không phải lịch hay giá thật.
const viDuQuanLy262=(()=>{
  const {art,fig,rect,rule,tip,txt,left,right,p,ref,fmt,ink,dim,green,wash,blue,fog,rust}=NOI_BAI;
  const section=(title,body,source)=>'<section class="noi-bai nb-ql"><h4>'+title+'</h4>'+body+'<p class="nb-source">'+source+'</p></section>';
  const source=(n,href,label)=>'Đề tự luyện '+n+' · '+ref(href,label);
  function control(key,label,choices,initial){
    const opts=choices.map((s,i)=>'<option value="'+i+'"'+(i===initial?' selected':'')+'>'+s+'</option>').join('');
    return '<label class="nb-control"><span>'+label+'</span><select data-ql="'+key+'">'+opts+'</select></label>'+
      '<div class="nb-view" aria-live="polite" aria-atomic="true">'+views[key](initial)+'</div>';
  }
  const tryIt=(title,text)=>'<details class="nb-check"><summary>'+title+'</summary><p>'+text+'</p></details>';
  function season(){
    const y=a=>176-a*.48;
    const bar=(x,a,c,name)=>rect(x-30,y(a),60,176-y(a),c,2)+txt(x,y(a)-8,a,c,21)+txt(x,200,name,ink,18);
    const chart=txt(117,26,'Ghi nhận (đơn)',green,20)+txt(344,26,'Khử mùa (đơn)',blue,20)+
      rule(20,176,445,176,dim)+left(4,181,0,dim,17)+
      bar(71,180,green,'Trước')+bar(163,210,green,'Sau')+bar(298,200,blue,'Trước')+bar(390,175,blue,'Sau')+
      txt(117,230,'Tăng 30 đơn',green,21)+txt(344,230,'Giảm 25 đơn',blue,21);
    return section('Số đơn tăng mà mức nền lại giảm?',
      p('Nếu số đơn bằng <strong>mức nền × hệ số mùa</strong>, hệ số 0,72 nghĩa là còn 72% mức nền, tức thấp hơn 28%. Biết nền 400 và hệ số 1,15, ta dự báo 400 × 1,15 = 460 đơn.')+
      fig(art(244,chart,'Cùng một thang đo. Số ghi nhận tăng từ 180 lên 210 đơn. Sau khi khử mùa, số đơn giảm từ 200 xuống 175.'))+
      p('Đi ngược từ số đã bán, <strong>chia cho hệ số mùa</strong>. Kỳ trước có 180 / 0,9 = 200 đơn. Kỳ sau có 210 / 1,2 = 175 đơn. Mùa thuận lợi hơn đã che mức giảm 25 đơn.')+
      p('Với mô hình cộng, hãy trừ phần mùa tính bằng đơn. Hai kỳ đã khử mùa vẫn có thể chịu nhiễu, nên chưa đủ để kết luận xu thế dài hạn.')+
      tryIt('Tự thử · Bán 240 đơn với hệ số 1,20 có hơn kỳ nền 200 đơn?', 'Ta được 240 / 1,20 = 200 đơn, vừa bằng kỳ nền. Nếu báo cáo ghi mùa vụ làm tăng cố định 20 đơn, phải tính 240 − 20 = 220 đơn. Hãy đọc đơn vị của phần mùa trước khi chọn phép tính.'),
      source('6.53, 24.44, 26.42','https://otexts.com/fpp3/decomposition.html','Hyndman và Athanasopoulos, mục 3.2'));
  }
  function bill(i){
    const x=[60,95,120][i],small=4500+12*x,large=5640,d=small-large;
    const row=(y,k,v,c,b)=>rect(5,y,450,38,b)+left(16,y+26,k,c,19)+right(440,y+26,fmt(v)+' nghìn',c,20);
    const chart=txt(230,24,'Chi phí kỳ vọng cho một sự kiện',ink,20)+
      row(37,'90 bộ · 4.500 + 12 × '+x,small,green,wash)+row(82,'120 bộ · 120 × 47',large,blue,fog);
    const why=d===0?'Hai đơn ngang chi phí.':(d<0?'Đặt 90 bộ':'Đặt 120 bộ')+' tiết kiệm '+fmt(Math.abs(d))+' nghìn đồng theo kỳ vọng.';
    return art(130,chart,'Đặt 90 bộ tốn bình quân '+fmt(small)+' nghìn đồng. Đặt 120 bộ tốn 5.640 nghìn đồng.')+
      p('<strong>'+why+'</strong>');
  }
  function event(){
    const head=txt(64,26,'Cầu',ink,18)+txt(168,26,'Xác suất',ink,18)+txt(282,26,'Đặt 90',green,18)+txt(394,26,'Đặt 120',blue,18);
    const row=(y,a,b,d)=>txt(64,y,a+' bộ')+txt(168,y,b)+txt(282,y,d,green,18)+txt(394,y,'Đủ',blue,18);
    return section('Phạt thiếu bao nhiêu thì đáng mua thêm?',
      p('Trước một sự kiện, chỉ được đặt một lần. Đơn 90 bộ giá 50 nghìn mỗi bộ. Đơn 120 bộ giá 47 nghìn mỗi bộ, áp dụng cho cả 120 bộ. Hàng dư không thu hồi được tiền.')+
      fig(art(116,head+rect(6,37,448,34,wash)+row(60,90,'0,6','Đủ')+row(100,120,'0,4','Thiếu 30'),
        'Nếu cần 90 bộ, cả hai đơn đều đủ. Nếu cần 120 bộ, đơn nhỏ thiếu 30. Xác suất tương ứng 0,6 và 0,4.'))+
      p('Đơn nhỏ thiếu bình quân 0,6 × 0 + 0,4 × 30 = 12 bộ. Mua thêm tốn 5.640 − 4.500 = 1.140 nghìn. Chia cho 12 bộ thiếu kỳ vọng được <strong>ngưỡng phạt 95 nghìn đồng mỗi bộ thiếu</strong>.')+
      control('phat','Phạt mỗi bộ thiếu',['60 nghìn đồng','95 nghìn đồng','120 nghìn đồng'],1)+
      p('Dưới ngưỡng, đơn nhỏ rẻ hơn. Trên ngưỡng, đơn lớn rẻ hơn. Kết luận chỉ xét tiền mua và phạt thiếu cho sự kiện này.')+
      tryIt('Nếu xác suất cần 120 bộ giảm còn 0,2, ngưỡng phạt thay đổi ra sao?', 'Xác suất cần 90 bộ lúc này là 0,8. Số thiếu bình quân còn 0,2 × 30 = 6 bộ. Phần tiền mua thêm vẫn là 1.140 nghìn đồng, nên ngưỡng mới là 1.140 / 6 = 190 nghìn đồng mỗi bộ thiếu. Nếu chắc chắn chỉ cần 90 bộ, mua thêm không tránh được khoản phạt nào.'),
      source('37.26','https://utw11041.utweb.utexas.edu/ORMM/supplements/units/inventory/inventory.pdf#page=19','UT Austin, Inventory Theory, trang 19'));
  }
  function buffer(){
    const batches=[['A',5,0],['B',8,3],['C',6,2],['D',10,1]];
    const chart=txt(230,26,'Ngang là giờ chờ, cao là số chiếc',ink,20)+
      batches.map(([name,n,h],i)=>{
        const x=60+113*i,w=h*31,b=n*9;
        return rule(x-49,138,x+49,138,dim,1.6)+
          (h?rect(x-w/2,138-b,w,b,green,0):rule(x,138-b,x,138,dim,1.6,'4 4'))+
          txt(x,163,name+' · '+n+' × '+h,ink,18)+txt(x,190,n*h,green,21);
      }).join('')+txt(230,220,'Tổng diện tích = 46 chiếc·giờ',green,21);
    return p('Mỗi lô cùng vào, cùng ra khỏi kho giữa hai máy. Lô B gồm 8 chiếc chờ 3 giờ nên góp 24 chiếc·giờ. Lô A chuyển ngay, bề rộng bằng 0.')+
      fig(art(234,chart,'Bốn lô góp lần lượt 5 nhân 0, 8 nhân 3, 6 nhân 2 và 10 nhân 1 chiếc giờ. Đây là các diện tích riêng, không phải lịch đến.'),'Mỗi hình tính riêng một lô. Chỉ cần biết thời lượng chờ, kể cả khi các lô chờ cùng lúc.')+
      p('Kho trống ở cả hai đầu ca. Chia 46 chiếc·giờ cho đủ 12 giờ, ta được bình quân <strong>3,83 chiếc chờ</strong>. Tính ngược, 46 / 29 ≈ 1,59 giờ chờ mỗi chiếc. Còn 29 / 12 ≈ 2,42 chiếc/giờ là tốc độ đi qua. Kiểm tra bằng số chưa làm tròn, (29 / 12) × (46 / 29) = 46 / 12. Đơn vị giờ triệt tiêu, chỉ còn chiếc.');
  }
  function plan(i){
    const [a,b,fee]=[[8,3,0],[5,3,70],[8,1,30]][i];
    const t=4+a,start=Math.max(4,t-b),join=start+b,end=join+5,late=Math.max(0,end-15);
    const x=k=>66+k*21.8;
    function block(j,k,y,name,c,bg){
      return rect(x(j),y,x(k)-x(j),33,bg,1,c,1.5)+txt((x(j)+x(k))/2,y+23,name,c,19);
    }
    const crowded=join-start===1;
    const ticks=[0,4,start,join,end].map(k=>{
      const dx=crowded?(k===start?-9:k===join?9:0):0;
      return (dx?rule(x(k)+dx,55,x(k),64,dim,1.4):rule(x(k),58,x(k),64,dim,1.4))+txt(x(k)+dx,51,k,ink,18)
    }).join('');
    const chart=txt(230,24,'Giờ tính từ lúc bắt đầu A',ink,20)+ticks+
      left(8,89,'M1',ink,19)+left(8,153,'M2',ink,19)+
      block(0,4,66,'A',green,wash)+block(start,join,66,'B',blue,fog)+block(4,t,130,'A',green,wash)+block(join,end,130,'B',blue,fog)+
      tip(x(join),101,x(join),128,rust,2.5)+rule(x(15),168,x(15),179,rust,2)+txt(x(15),200,'Hạn 15',rust,18);
    return art(210,chart,'Máy 1 xử lý B từ giờ '+start+' đến '+join+'. B chuyển ngay sang máy 2 rồi xong lúc '+end+'.')+
      p('Máy 2 rảnh lúc '+t+'. B cần '+b+' giờ trên máy 1 nên bắt đầu lúc '+t+' − '+b+' = '+start+'. Chuyển ngay, B xong lúc '+join+' + 5 = <strong>'+end+'</strong>. Phí và phạt là '+fee+' + '+late+' × 50 = <strong>'+(fee+late*50)+' nghìn đồng</strong>.');
  }
  function two(){
    return section('Một lô chiếm bao nhiêu chỗ chờ trong cả ca?',
      buffer()+'<h4>Nếu phải chuyển ngay, nên rút giờ ở đâu?</h4>'+
      p('Xét lịch khác, A trước B. A cần 4 giờ trên máy 1 (M1) rồi 8 giờ trên máy 2 (M2). B cần 3 rồi 5 giờ. Hạn của B là giờ 15, phạt 50 nghìn mỗi giờ trễ. Có thể rút 3 giờ của A trên M2 với phí 70 nghìn, hoặc rút 2 giờ của B trên M1 với phí 30 nghìn. Chọn tối đa một gói.')+
      p('Vạch giờ máy 2 rảnh trước rồi đếm lùi để B vừa xong máy 1. Khi <strong>bị chặn</strong>, máy 1 vẫn giữ B dù đã gia công xong. Khi <strong>phải chuyển ngay</strong>, cho B khởi động vừa kịp để tránh đoạn chờ ấy.')+
      control('lich','Thử một lịch',['Giữ nguyên','Rút A ở M2 · 3 giờ, phí 70 nghìn','Rút B ở M1 · 2 giờ, phí 30 nghìn'],0)+
      p('Rút A giải phóng máy 2 lúc 9, B xong lúc 14, tổng 70 nghìn. Rút B chỉ dời giờ bắt đầu của B tới 11, vẫn xong lúc 17, tổng 130 nghìn. Vậy <strong>chọn rút A</strong>.')+
      tryIt('Đổi hạn giao sang giờ 17. Có cần mua gói nào không?', 'Giữ nguyên thì B vừa kịp lúc 17, phí và phạt cùng bằng 0. Rút A giảm thời gian hoàn thành nhưng vẫn tốn 70 nghìn. Nếu chỉ xét tổng phí và phạt, giữ lịch cũ là tốt nhất.'),
      source('39.46, 39.58','https://www.mit.edu/course/other/urban_or_book/www/book/chapter4/4.4.html','MIT, mục 4.4')+' · '+
      ref('https://web-static.stern.nyu.edu/om/faculty/pinedo/book2/downloads/Nottingham/02_intro%20to%20sch.pdf#page=3','Nottingham, Automated Scheduling, trang 3'));
  }
  const views={phat:bill,lich:plan},examples={'3.2':season,'8.4':event,'10.3':two};
  function render(t){return typeof t?.id==='string'&&Object.hasOwn(examples,t.id)?examples[t.id]():''}
  function bind(root){
    for(const ctl of root.querySelectorAll('.nb-ql [data-ql]')){
      const frame=ctl.closest('.nb-ql').querySelector('.nb-view'),key=ctl.dataset.ql;
      if(!frame||!Object.hasOwn(views,key))continue;
      ctl.onchange=()=>{if(ctl.selectedIndex>=0)frame.innerHTML=views[key](ctl.selectedIndex)};
      if(!ctl.selectedOptions[0]?.defaultSelected)ctl.onchange();
    }
  }
  return {render,bind};
})();
function themQuanLy(t){return viDuQuanLy262.render(t)}
function noiQuanLy(root){viDuQuanLy262.bind(root)}


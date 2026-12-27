'use strict';
/* Số tuần là các khung có tiết TN trong lịch đã lưu, chủ đề là lộ trình tự ôn. */
const PHIEU_TN = {
 CH3469: {name:'Công nghệ gen',first:12,items:[
  ['1.4','Đọc độ hấp thụ qua bốn ô đo','Đọc hai mức tín hiệu, suy độ hấp thụ và giới hạn của tỷ số.',1],
  ['2.3','Vạch sáng nằm giữa hai mốc','Đặt đường dóng trên ảnh gel minh họa rồi ước lượng bằng khoảng.',2],
  ['5.3','Chữ để trống trên dãy đỉnh','Đọc tín hiệu chồng nhau và tính số ký tự sai kỳ vọng.',5],
  ['5.4','Đoạn trống dưới các lớp màu','So độ sâu trung bình với phần bản đồ được phủ.',6]
 ]},
 CH3359:{name:'Công nghệ lên men vi sinh vật',first:6,items:[
  ['4.3','Khối hạt trên hai cơ sở tính','Đối chiếu hai nhãn, chuyển phần nước giữa mẫu số ướt và khô.',4],
  ['5.3','Điểm cao nhất có trong bản ghi','Đặt hai bản ghi cạnh nhau để phát hiện điểm đã bị lược.',5],
  ['11.3','Đường viền trong lát bánh','Phân loại ô chắc chắn và ước lượng khoảng phần diện tích lỗ.',11],
  ['12.3','Từng cặp phiếu cảm quan','Giữ từng cặp phiếu khi đọc độ ưa thích và mức cảm nhận.',12]
 ]},
 CH3399:{name:'Công nghệ sản xuất vaccine',first:12,items:[
  ['2.4','Chọn đúng mốc trên đường đáp ứng','So mức đỉnh với phần tăng thêm từ đường nền.',1],
  ['6.4','Hai cột tên, một số hồ sơ','Theo các mã trùng qua hai cột và đếm số đối tượng riêng.',6],
  ['7.3','Ba loại giấy tờ trên một dòng thời gian','Đọc mã lô, phạm vi tài liệu và thời điểm ghi nhận.',7],
  ['8.2','Dòng nào thuộc tập phân tích?','Đối chiếu phạm vi đồng ý và bản ghi ghép cặp trong tình huống giả định.',8],
  ['8.4','Thông báo, biến cố hay người?','Gỡ các bản cập nhật khỏi phép đếm và tìm mẫu số còn thiếu.',8],
  ['9.2','Đi từ số ca tới chênh lệch nguy cơ','Đọc báo cáo so sánh hai nhóm và đổi từ giảm tuyệt đối sang tương đối.',9]
 ]}
};
function phieuCuaMon(c){
 const p=PHIEU_TN[c];
 return p?p.items.map(([sid,title,goal,k],i)=>({c,sid,title,goal,k,n:i+1,w:p.first+i,href:'mo-phong/doc-so/index.html#'+c+'-'+(i+1)})):[]
}
function phieuTrongTuan(c,w){
 const x=phieuCuaMon(c).find(x=>x.w===w);
 return x?'<a class="tn-week" href="'+x.href+'">Phiếu tự ôn '+x.n+' · '+x.title+' →</a>':''
}
function phieuTrongMuc(c,sid){
 const x=phieuCuaMon(c).find(x=>x.sid===sid);
 return x?'<p class="tn-inside noprint"><a href="'+x.href+'"><strong>Đọc số liệu</strong> · '+x.title+' →</a></p>':''
}
function mucPhieuTN(c){
 const xs=phieuCuaMon(c);
 if(!xs.length)return '';
 return '<section class="tn-menu"><h3>Sổ đọc số liệu · '+xs.length+' phiếu</h3><p>Mỗi tuần thực hành có một phiếu tự ôn với ba bộ dữ liệu giả định. Chủ đề dưới đây do sổ tay gợi ý. Xem phân công và thao tác thực tế trong hướng dẫn của lớp.</p><ol>'+xs.map(x=>'<li><a href="'+x.href+'"><small>Tuần '+x.w+'</small> '+x.title+' →</a></li>').join('')+'</ol></section>'
}

/* Điều khiển trực tiếp trên hình. Mỗi vùng tương ứng một điều khiển HTML chuẩn ở dưới. */
'use strict';
VL.direct=(()=>{
  function bind(lab,c){
    const list=[];
    function tap(key,label,rect,number){
      const ctl=lab.controls.find(a=>a.key===key);
      list.push({key,label,rect,axis:'tap',map:()=>number??((c[key]+1)%ctl.values.length)});
    }
    function slide(key,label,rect,axis,map){list.push({key,label,rect,axis,map})}
    switch(lab.id){
      case 1:
        if(c.tool)tap('load','Chạm đĩa cân để thêm hoặc nhấc ống',[54,38,319,155]);
        else {
          tap('item','Chạm thước ngang để đổi kích thước cần đo',[50,41,378,45]);
          tap('jaw','Chạm mỏ đo để đổi loại mỏ',[48,88,341,96]);
          if(c.item===1)tap('pos','Chạm tên đường kính ngoài để đổi phương đo',[21,5,270,35]);
        }
        break;
      case 2:
        tap('axis','Chạm hình trái để treo ở A',[17,38,149,323],0);
        tap('axis','Chạm hình phải để treo ở B',[180,38,149,323],1);
        slide('x','Kéo ngang trên đồ thị để dịch quả trượt',[443,181,276,166],'x',x=>760+(x-443)/276*140);
        tap('N','Chạm ô đếm để đổi số chu kỳ',[562,13,175,74]);
        break;
      case 3:
        tap('mass','Chạm bánh xe để đổi quả nặng',[63,69,188,189]);
        tap('clock','Chạm đồng hồ để đổi thời điểm dừng',[487,14,244,77]);
        slide('h','Kéo lên xuống trên thước đứng để đặt h₁',[269,49,183,306],'y',(x,y)=>(345-y)/.435);
        break;
      case 4:
        tap('dial','Chạm đồng hồ để đổi kiểu đọc',[28,18,289,104]);
        tap('ref','Chạm cốc bên trái để đổi mốc tham chiếu',[26,147,124,174]);
        tap('mode','Chạm nhãn dưới cốc bên phải để đổi mẫu',[198,326,145,62]);
        if(!c.mode)slide('hot','Kéo dọc nhiệt kế bên phải để đổi mốc chuẩn',[210,142,123,170],'y',(x,y)=>20+(274-y)*60/112);
        break;
      case 5:
        if(c.mode){
          tap('wall','Chạm cột chất lỏng để đổi miền rơi',[32,27,226,309]);
          tap('size','Chạm hình lực để đổi kích thước bi',[308,17,193,320]);
        }else tap('size','Chạm khung panme để đổi bi',[26,46,350,236]);
        tap('mode','Chạm dải chữ cuối hình để đổi giữa panme và cột chất lỏng',[52,358,650,43]);
        break;
      case 6:
        tap('pair','Chạm đèn để đổi cặp linh kiện mô phỏng',[26,54,218,148]);
        tap('marks','Chạm dải thời gian để đổi số mốc',[27,313,696,78]);
        tap('slow','Chạm đồ thị để so hai giả thiết về thời gian phóng',[321,59,390,215]);
        break;
      case 7:
        tap('load','Chạm phần tử để đổi tải',[191,91,87,139]);
        tap('mode','Chạm ký hiệu bên trái để đổi tình huống mô phỏng',[22,121,76,78]);
        if(c.mode)tap('place','Chạm đồng hồ nhánh chính để chọn lại hai ký hiệu',[115,39,59,58]);
        else tap('mode','Chạm ôm kế để xem thử DC. Cần đủ hai số đo Ω trước khi ghi DC hay AC',[432,82,251,169],1);
        break;
      case 8:
        if(c.tool){
          slide('z','Kéo dọc bản kính để lấy nét sơ bộ',[32,125,383,228],'y',(x,y)=>12.46+(y-175)*6.08/150);
          tap('target','Chạm thị kính để đổi dấu cần ngắm',[511,51,157,160]);
          if(c.target===1)tap('wide','Chạm nhãn dưới bản kính để so góc tia',[28,354,380,36]);
        }else tap('tool','Chạm bản kính để đổi sang kính hiển vi',[129,53,147,179],1);
        break;
      case 9:
        tap('kind','Chạm tên kính để đổi phương pháp',[19,2,292,41]);
        if(c.kind)tap('d','Chạm dưới thước để đổi khoảng KA',[229,322,219,43]);
        else tap('L','Chạm dưới thước để đổi khoảng vật và màn',[80,322,406,43]);
        if(c.kind)slide('v','Kéo ngang bên phải kính K để đặt màn',[390,70,157,237],'x',x=>(x-264)/2.15);
        else slide('x','Kéo trên băng để dịch thấu kính',[124,72,303,241],'x',x=>x-27);
        break;
      case 10:
        tap('grating','Chạm lưới cách tử để đổi mật độ vạch',[344,29,100,44]);
        tap('side','Chạm phía trái của chùm tia để đọc vạch âm',[58,85,332,82],0);
        tap('side','Chạm phía phải để đọc vạch dương',[398,85,307,82],1);
        slide('x','Kéo ngang trên dải vạch sáng hoặc thước để đặt con trỏ',[59,173,641,115],'x',x=>(x-380)/.96);
        break;
      case 11:
        slide('F','Kéo ngang mũi tên lực ở phía trên để chọn lực',[375,22,112,48],'x',x=>(x-385)/210);
        tap('m','Chạm đường trượt để đổi khối lượng xe',[25,107,704,107]);
        tap('time','Chạm ô của cổng thứ nhất để đổi quy ước thời điểm',[26,290,233,78]);
        break;
      case 12:
        slide('freq','Kéo ngang trên đồ thị để dò tần số',[365,60,356,224],'x',x=>200+(x-370)*700/342);
        tap('wide','Chạm giản đồ để đổi điện trở',[22,48,277,234]);
        break;
      case 13:
        slide('I','Kéo ngang trên đồ thị để chọn dòng cuộn',[401,65,323,214],'x',x=>.8+(x-409)*1.6/308);
        tap('voltage','Chạm vòng tròn để đổi nhóm U',[48,44,244,244]);
        break;
      case 14:
        slide('T','Kéo ngang trên đồ thị để chọn nhiệt độ',[454,64,259,209],'x',x=>300+(x-460)*200/246);
        tap('mode','Chạm đồng hồ giữa để chuyển chế độ đọc',[251,317,231,70]);
        break;
    }
    const label=list.map(a=>a.label+'.').join(' ');
    const layer=list.map(({label,rect,axis},i)=>`<rect class="touch ${axis}" data-dial="${i}" x="${rect[0]}" y="${rect[1]}" width="${rect[2]}" height="${rect[3]}" rx="8" fill="transparent" stroke="transparent"><title>${VL.esc(label)}</title></rect>`).join('');
    return {list,label,layer};
  }
  function mount(node,get,change){
    let pending=null;
    function move(e){
      if(!pending||e.pointerId!==pending.id)return;
      const box=node.querySelector('svg').getBoundingClientRect();
      if(!box.width)return;
      const x=(e.clientX-box.left)/box.width*760,y=(e.clientY-box.top)/box.height*410;
      change(pending.dial.key,pending.dial.map(x,y));
    }
    node.addEventListener('pointerdown',e=>{
      if(e.button!==0||pending||e.target.dataset.dial==null)return;
      const dial=get()?.list?.[+e.target.dataset.dial];
      if(!dial)return;
      pending={id:e.pointerId,dial,x:e.clientX,y:e.clientY};
      node.setPointerCapture?.(e.pointerId);
      if(dial.axis!=='tap')move(e);
    });
    node.addEventListener('pointermove',e=>{
      if(pending&&pending.dial.axis!=='tap')move(e);
    });
    node.addEventListener('pointerup',e=>{
      if(!pending||pending.id!==e.pointerId)return;
      if(pending.dial.axis!=='tap'||Math.hypot(e.clientX-pending.x,e.clientY-pending.y)<10)move(e);
      pending=null;
    });
    for(const name of ['pointercancel','lostpointercapture'])node.addEventListener(name,e=>{if(e.pointerId===pending?.id)pending=null});
  }
  return {bind,mount};
})();


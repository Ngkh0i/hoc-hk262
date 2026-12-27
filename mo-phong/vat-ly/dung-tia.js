/* Bài 9. Lượt dựng bổ sung dùng riêng dòng KA = 50 mm, không thay bài dựng Bessel đã lưu. */
'use strict';
VL.rays=(()=>{
  const {by,clamp,esc,f,ink,blue,muted,moss,copper,red,edge,glass,bg,txt,left,right,rect,circ,line,path,arrow}=VL;
  const a=50,X=u=>112+4*u,Y=126,half=40,names=['K','A','B'],min=-20,max=90;
  const sample=(lab,s)=>lab.id===9&&by(s.rows,'v50');
  const state=(s,v)=>{
    const R=s.ray9;
    if(R?.v===v&&Number.isInteger(R.n)&&R.n>=0&&R.n<=3)
      return {v,n:R.n,answer:R.n===3&&[1,2,3,4].includes(R.answer)?R.answer:0};
    return {v,n:0,answer:0};
  };
  const conclusion=v=>'Nếu tháo kính trong hình, hai tia tới sẽ gặp ở A. Với kính phân kỳ, A là vật ảo ở phía sau kính nên u = −'+a+' mm. Tia ló thật gặp nhau tại B trên màn nên v = +'+v+' mm. Chùm ló vẫn hội tụ nhưng yếu hơn, do đó KB lớn hơn KA.';
  function picture(r,cursor=null,wrong=false) {
    const {n,v}=r;
    const K=X(0),A=X(a),B=X(v);
    let s=rect(0,0,500,265,bg)+arrow(12,16,86,16,moss,2.5)+left(97,22,'Chiều truyền ánh sáng',moss,17);
    s+=line(6,Y,485,Y,muted,1.9,'7 5');
    s+=path('M95 39 Q125 126 95 213 H129 Q99 126 129 39 Z',blue,2,glass);
    // Tia tới thẳng hàng với phần kéo dài tới A, tia ló đi về điểm trên màn B.
    for(const sign of [-1,1]){
      const y=Y+sign*half,leftY=Y+sign*half*(A-9)/(A-K);
      s+=line(9,leftY,K,y,moss,3)+arrow(9,leftY,75,lerpLine(9,leftY,K,y,75),moss,3);
      if(n>1)s+=line(K,y,A,Y,blue,2.3,'7 5');
      if(n>2){
        s+=line(K,y,B,Y,copper,3);
        s+=arrow(K,y,K+.61*(B-K),Y+sign*half*.39,copper,3);
      }
      if(cursor!=null&&n>0&&n<3)
        s+=line(K,y,X(cursor),Y,wrong?red:n===1?blue:copper,2.4,n===1?'6 5':'');
    }
    for(let t=min;t<=max;t+=5){
      const big=t%10===0;
      s+=line(X(t),220,X(t),big?230:226,muted,big?1.7:1);
      if(big)s+=txt(X(t),250,t<0?'−'+(-t):t,ink,19);
    }
    s+=line(X(min),220,X(max),220,muted,1.7)+right(483,209,'mm',muted,16);
    [K,A,B].slice(0,n).forEach((x,i)=>{
      const color=[ink,blue,copper][i];
      s+=line(x,Y+11,x,217,color,1.4,'4 5')+circ(x,Y,5,color,bg,1.6)+txt(i?x:x-16,i?Y-25:Y-12,names[i],color,21);
    });
    if(cursor!=null&&n<3){
      const x=X(cursor),color=wrong?red:ink;
      s+=line(x,51,x,217,color,1.7,'4 5')+circ(x,Y,7,bg,color,2);
      const m=clamp(x,56,443);
      s+=rect(m-47,31,94,28,bg,color,4)+txt(m,51,(cursor<0?'−':'')+Math.abs(cursor)+' mm',color,18);
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trục quang học có thấu kính phân kỳ và '+n+' mốc đã đặt. Ánh sáng từ trái sang phải." viewBox="0 0 500 265" font-family="Segoe UI,Arial,sans-serif" stroke-linecap="round">'+s+'</svg>';
  }
  const lerpLine=(x1,y1,x2,y2,x)=>y1+(x-x1)*(y2-y1)/(x2-x1);
  function mount(root,lab,s,save,say){
    root.innerHTML='';
    const data=sample(lab,s);
    if(!data)return;
    const r=state(s,data.val),v=r.v,goals=[0,a,v];
    const title=['Đặt K ở quang tâm','Kéo dài tia tới để tìm A','Vẽ tia ló gặp nhau ở B','Giải thích dấu của u và v'];
    const help=[
      'Tìm giao điểm của kính và trục ngang. Mỗi vạch nhỏ dưới hình dài 5 mm.',
      'Nếu bỏ kính, hai tia tới sẽ hội tụ ở đâu? Kéo một tia tới về phía sau kính đến A. Dòng trong sổ cho KA = '+a+' mm.',
      'Từ hai điểm trên kính, vẽ tia ló về màn. Ở lượt KA = '+a+' mm, sổ ghi màn cách kính '+v+' mm.',
      'Phân biệt hướng của hai tia tới nếu bỏ kính với vị trí hai tia ló thực sự cắt nhau.'
    ];
    const notes=['Ánh sáng truyền từ trái sang phải.','K là mốc 0 của thước.','Các nét đứt là đường kéo dài của tia tới, giả sử không có kính.','Các nét liền màu cam là tia ló thật.'];
    const choices=['Chọn dấu của u và v','u = +'+a+' mm, v = +'+v+' mm','u = −'+a+' mm, v = +'+v+' mm','u = −'+a+' mm, v = −'+v+' mm','u = +'+a+' mm, v = −'+v+' mm'];
    root.innerHTML='<h3>Tự dựng tia qua kính phân kỳ</h3><p class="minor">Thực hành thêm với dòng KA = '+a+' mm. Lượt này được lưu riêng.</p>'+
      '<p id="rayTask"></p><div id="rayBoard" tabindex="0" role="slider" aria-describedby="rayTask rayHelp" aria-valuemin="'+min+'" aria-valuemax="'+max+'"></div>'+
      '<p class="minor" id="rayHelp">Kéo trên hình hoặc chạm thẳng vào vị trí cần đặt trên trục. Dùng phím ← → để chọn vạch, Enter để đặt.</p>'+
      '<label id="rayAsk">Dấu của hai khoảng cách<select id="rayAnswer">'+choices.map((t,i)=>'<option value="'+i+'">'+esc(t)+'</option>').join('')+'</select></label>'+
      '<div id="rayResult" role="status"></div><button type="button" class="quiet" id="rayUndo">Đặt lại mốc cuối</button>';
    const $=id=>root.querySelector('#'+id);
    const board=$('rayBoard'),answer=$('rayAnswer');
    if(!board?.getBoundingClientRect||!answer)return;
    let drag=null,cursor=0;
    function paint(x=null,bad=false){
      board.innerHTML=picture(r,x,bad);
      board.setAttribute('aria-valuenow',String(cursor));
      board.setAttribute('aria-valuetext',cursor+' mm');
    }
    function feedback(message='',bad=false){
      $('rayResult').className='notice'+(bad?' problem':'');
      $('rayResult').textContent=message||notes[r.n];
    }
    function explain(){
      if(!r.answer)feedback();
      else if(r.answer===2)feedback('Đúng. '+conclusion(v));
      else feedback((r.answer===3?'B là nơi tia ló thật gặp nhau trên màn. Khoảng cách ảnh thật mang dấu gì?':'A nằm ở phía tia ló. Tia đến kính đang hội tụ về A, vì vậy A đóng vai trò gì?')+' Hãy chọn lại.',true);
    }
    function draw(){
      $('rayTask').innerHTML='<strong>'+(r.n<3?String(r.n+1)+'/3 · ':'')+title[r.n]+'.</strong> '+esc(help[r.n]);
      $('rayHelp').hidden=r.n===3;
      $('rayAsk').hidden=r.n<3;
      $('rayUndo').hidden=r.n===0;
      answer.value=String(r.answer);
      board.tabIndex=r.n===3?-1:0;
      board.setAttribute('role',r.n===3?'group':'slider');
      board.setAttribute('aria-label',title[r.n]);
      board.setAttribute('aria-disabled',String(r.n===3));
      paint();explain();
    }
    function commit(){s.ray9={...r};save();draw()}
    function place(){
      if(r.n>=3)return;
      if(cursor!==goals[r.n]){
        paint(cursor,true);
        const hint=(cursor>goals[r.n]?'Dịch sang trái. ':'Dịch sang phải. ')+[
          'Quang tâm ở giữa kính.',
          'Kéo dài đúng hướng hai tia tới. Trên thước, KA bằng '+a+' mm.',
          'Kính phân kỳ làm điểm hội tụ lùi ra xa K hơn A. Đối chiếu v trong sổ.'
        ][r.n];
        feedback(hint,true);say(hint);return;
      }
      r.n++;commit();
      say(notes[r.n]+' '+title[r.n]);
      if(r.n===3)answer.focus({preventScroll:true});
    }
    function moveTo(e){
      const b=board.querySelector('svg').getBoundingClientRect();
      cursor=clamp(Math.round(((e.clientX-b.left)*500/b.width-112)/20)*5,min,max);
    }
    board.onpointerdown=e=>{
      if(r.n===3||drag!=null||e.button!==0)return;
      drag=e.pointerId;board.setPointerCapture?.(drag);moveTo(e);paint(cursor);
    };
    board.onpointermove=e=>{if(e.pointerId===drag){moveTo(e);paint(cursor)}};
    board.onpointerup=e=>{if(e.pointerId===drag){drag=null;moveTo(e);place()}};
    board.onlostpointercapture=board.onpointercancel=e=>{if(e.pointerId===drag){drag=null;paint()}};
    board.onkeydown=e=>{
      if(r.n===3)return;
      if(e.key==='Enter'||e.key===' '){e.preventDefault();place();return}
      const m={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5,Home:min-cursor,End:max-cursor};
      if(!Object.hasOwn(m,e.key))return;
      e.preventDefault();cursor=clamp(cursor+m[e.key],min,max);paint(cursor);
    };
    answer.onchange=()=>{r.answer=Number(answer.value);commit()};
    $('rayUndo').onclick=()=>{r.n=Math.max(0,r.n-1);r.answer=0;cursor=goals[r.n];commit();board.focus({preventScroll:true});paint(cursor)};
    draw();
  }
  function report(lab,s){
    const data=sample(lab,s);
    if(!data)return '';
    const r=state(s,data.val);
    if(r.n!==3)return '';
    return '<h2>Dựng tia qua kính phân kỳ</h2><div class="printRays">'+picture(r)+'</div><p>'+(r.answer===2?esc(conclusion(r.v)):'Ba mốc đã đặt đúng. Cần kiểm tra lại dấu của hai khoảng cách.')+'</p>';
  }
  return {mount,report,picture};
})();

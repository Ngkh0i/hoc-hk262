/* Nối hình và số gốc trong sổ với câu tính. Không tạo trạng thái hoàn thành mới. */
'use strict';
VL.steps=(()=>{
  const {f,by,esc,txt,left,right,rect,circ,line,path,ink,muted,moss,blue,edge,pale,copper,bg,red,arrow}=VL;
  function boundary(calc,i){
    const stage=calc.boundStep;
    if(!stage||i!==calc.tasks.length-1)return '';
    const {title,text,eq,link,budget,d}=stage;
    const unit=calc.tasks[i].unit;
    const steps=budget.losses.map(q=>{
      const fraction=100*q.value/budget.value;
      return '<li><span>'+esc(q.name)+'</span><span class="boundBar" aria-hidden="true"><i style="width:'+fraction.toFixed(4)+'%"></i></span><span>'+f(q.value,d)+'</span></li>';
    }).join('');
    return '<aside class="boundStep"><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p><p class="boundEq">'+esc(eq)+'</p><p>'+esc(link)+'</p>'+
      '<p class="minor">Cộng các đóng góp theo '+esc(unit)+'. Độ dài mỗi vạch cho biết tỉ phần trong biên tổng. Các số dưới đây đã làm tròn.</p><ul>'+steps+'</ul></aside>';
  }
  function panel(art,desc){
    return '<figure class="fromBook"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(desc)+'" viewBox="0 0 500 266" font-family="Segoe UI,Arial,sans-serif" stroke-linecap="round">'+rect(0,0,500,266,bg)+art+'</svg><figcaption>'+esc(desc)+'</figcaption></figure>';
  }
  function vessels(rows){
    const wide=by(rows,'v00').t,narrow=by(rows,'v01').t,d=by(rows,'d0').d;
    const y=65,k=126/60;
    let art='';
    for (const [x,w,elapsed,title] of [[126,170,wide,'Miền rộng'],[374,34.82*k,narrow,'Ống 34,82 mm']]){
      const b=y+126*wide/elapsed;
      art+=txt(x,27,title,moss,20)+rect(x-w/2,44,w,171,'#e1eff4')+
        path('M'+(x-w/2)+' 39V215h'+w+'V39',blue,2.8)+line(x-w/2,44,x+w/2,44,blue,1.5);
      art+=line(x,y,x,b,muted,1.6,'4 4')+circ(x,y,d*k/2,'none',muted,2)+circ(x,b,d*k/2,copper,ink,1)+
        arrow(x+19,y+5,x+19,b,moss,2.6)+txt(x,248,'t(AB) = '+f(elapsed,3)+' s',ink,20);
    }
    for(const [yy,t] of [[y,'A'],[y+126,'B']]){
      art+=line(35,yy,220,yy,blue,1.3,'5 5')+line(277,yy,447,yy,blue,1.3,'5 5')+txt(249,yy+7,t,blue,21);
    }
    art+=txt(249,y+70,'60 mm',ink,18);
    return panel(art,'Cùng bi nhỏ, cùng quãng AB. Sau '+f(wide,3)+' s tính từ A, bi ở miền rộng đã tới B. Bi trong ống mới đi được khoảng '+f(60*wide/narrow,1)+' mm nếu vận tốc đã ổn định. Vì sao cùng chất lỏng lại cho hai thời gian khác nhau?');
  }
  function triangle(rows){
    const L=400,x=(by(rows,'R3').x-by(rows,'L3').x)/2,H=Math.hypot(L,x);
    const ax=36,bx=288,ay=204,by0=ay-(bx-ax)*x/L;
    const angle=180*Math.atan(x/L)/Math.PI;
    let s=line(ax,ay,bx,ay,blue,3)+line(bx,ay,bx,by0,copper,3)+line(ax,ay,bx,by0,moss,3);
    s+=path('M'+(bx-14)+' '+ay+'v-14h14',muted,1.8)+circ(ax,ay,4,ink,ink)+circ(bx,by0,4,copper,copper);
    s+=path('M'+(ax+64)+' '+ay+' A64 64 0 0 0 '+(ax+64*L/H)+' '+(ay-64*x/H),red,2.4)+txt(ax+88,ay-19,'θ',red,22);
    s+=txt((ax+bx)/2,240,'L = '+L+' mm',blue,20)+left(307,by0+36,'x = '+f(x,0)+' mm',copper,20);
    s+='<g transform="translate('+((ax+bx)/2-9)+' '+((ay+by0)/2-15)+') rotate('+(-angle)+')">'+txt(0,0,'H ≈ '+f(H,1)+' mm',moss,20)+'</g>';
    s+=left(307,132,'sin θ = x / H',moss,21)+left(307,173,'tan θ = x / L',blue,21);
    return panel(s,'Cặp vạch bậc ba cho cùng cạnh đối x. Cạnh huyền H dài hơn cạnh kề L. Nếu chia x cho L khi cần tính sin θ, bước sóng suy ra sẽ lệch về phía nào?');
  }
  function figure(lab,rows){
    if(lab.id===5)return vessels(rows);
    if(lab.id===10)return triangle(rows);
    return '';
  }
  return {boundary,figure};
})();

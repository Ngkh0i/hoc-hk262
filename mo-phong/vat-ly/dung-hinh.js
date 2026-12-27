/* Bài dựng lại. Dữ liệu trục, tọa độ thật, sai lệch và nét mẫu cùng dựa trên sổ đo. */
'use strict';
VL.sketch = (() => {
  const {esc,clamp,step,fmt:f,compact,graph,rect,line,poly,txt,left,right,circ,cross,arrow,ink,blue,red,moss,muted,bg,pale,sand}=VL;
  function plan({name,brief,why,xr,yr,xt,yt,xLabel,yLabel,dp=[2,2],delta,targets,mode='poly',under=()=>'',model=()=>'',paths,home,equal=false}) {
    const W=equal?Math.min(632,271*(xr[1]-xr[0])/(yr[1]-yr[0])):632,X0=400-W/2;
    const g=graph(X0,51,W,271,xr,yr,xLabel,yLabel,xt,yt,...dp);
    const ranges=[xr,yr], increment=ranges.map(([l,r])=>(r-l)/1000);
    const tolerance=delta||ranges.map(([l,r])=>.022*(r-l));
    const start=home||ranges.map(([l,r])=>(l+r)/2);
    const color=moss;
    const axis=(k,v)=>compact(v,dp[k]);
    const coord=pt=>'('+axis(0,pt[0])+' · '+axis(1,pt[1])+')';
    const set=pt=>pt.map((q,k)=>clamp(q,...ranges[k]));
    const fromXY=(x,y)=>set([xr[0]+(x-X0)/W*(xr[1]-xr[0]),yr[0]+(322-y)/271*(yr[1]-yr[0])]);
    const positions=targets.map(t=>[t[1],t[2]]);
    const checks=marks=>positions.map(([x,y],i)=>{
      const a=marks[i];
      if(!a)return {ok:false,text:'Chưa đặt'};
      const dx=a[0]-x,dy=a[1]-y;
      const pass=Math.abs(dx)<=tolerance[0]+1e-10&&Math.abs(dy)<=tolerance[1]+1e-10;
      const delta=(z,k)=>(z>=.5*10**-dp[k]?'+':'')+f(z,dp[k]);
      const guide=[
        Math.abs(dx)>tolerance[0]?(dx>0?'sang trái':'sang phải'):'',
        Math.abs(dy)>tolerance[1]?(dy>0?'xuống':'lên'):''
      ].filter(Boolean).join(', ');
      return {ok:pass,text:'Δx = '+delta(dx,0)+' · Δy = '+delta(dy,1)+(guide?' · Dịch '+guide+'.':'')};
    });
    const correct=marks=>checks(marks).every(a=>a.ok);
    const draw=(d,printing=false)=>{
      const {X,Y}=g,{marks,selected,cursor}=d;
      const ref=d.reveal;
      const uv=u=>[X(u[0]),Y(u[1])];
      const connect=(pts,c,pattern='')=>{
        if(paths)return paths(g,pts,c,pattern);
        if(mode==='dots')return '';
        if(mode==='triangle'&&pts.every(Boolean))pts=[...pts,pts[0]];
        let z='';
        pts.forEach((p,i)=>{
          if(!p)return;
          const prev=mode==='vectors'?targets[i][3]:(i?pts[i-1]:null);
          if(!prev)return;
          if(mode==='vectors') z+=arrow(...uv(prev),...uv(p),c,2.6,false,pattern);
          else z+=line(...uv(prev),...uv(p),c,2.9,pattern);
        });
        return z;
      };
      let s=rect(0,0,760,414,'#fffdf8')+g.back+under(g);
      if(ref) s+=model(g)+connect(positions,color,'7 6');
      s+=connect(marks,blue);
      if(ref) positions.forEach((u,i)=>{
        if(marks[i]&&!checks(marks)[i].ok) s+=line(...uv(marks[i]),...uv(u),red,1.9,'3 4');
        s+=circ(...uv(u),10,'none',color,3);
      });
      marks.forEach((p,i)=>{
        if(!p)return;
        const [a,b]=uv(p);
        s+=(mode==='vectors'?'':rect(a-6,b-6,12,12,blue,bg,1.2,1.5))+txt(a+(a>684?-14:14),b+(b<75?22:-10),i+1,blue,16,'middle',700,'stroke="#fff" stroke-width="3" paint-order="stroke"');
      });
      if(!printing){
        const [a,b]=uv(cursor);
        s+=line(X0,b,a,b,red,1.5,'4 4')+line(a,322,a,b,red,1.5,'4 4')+cross(a,b,9,red)+circ(a,b,4,'none',red,1.4);
      }
      s+=rect(27,375,706,31,pale,'none',4)+rect(47,385,10,10,blue,'none',1)+left(65,396,'Nét của bạn',blue,16);
      s+=ref?circ(253,390,7,'none',moss,2.5)+left(268,396,'Mốc mẫu',moss,16):left(238,396,'Đặt đủ các mốc để đối chiếu',muted,16);
      if(!printing)s+=cross(572,390,7,red)+left(586,396,'Điểm '+(selected+1),red,16);
      if(!printing)marks.forEach((pt,i)=>{
        if(pt){
          const [a,b]=uv(pt);
          s+=`<circle data-marker="${i}" cx="${a}" cy="${b}" r="13" fill="transparent"><title>Mốc ${i+1}. Kéo để sửa vị trí.</title></circle>`;
        }
      });
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 414" font-family="Segoe UI,Arial,sans-serif" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="${esc(name)}">${s}</svg>`;
    };
    const fresh=()=>({marks:positions.map(()=>null),selected:0,cursor:[...start],reveal:false});
    return {X0,W,name,brief,why,xLabel,yLabel,targets,tolerance,dp,ranges,increment,start,positions,coord,set,fromXY,checks,correct,draw,fresh};
  }
  function mount(node,plan,d,changed,notify) {
    node.innerHTML=`<h3>${esc(plan.name)}</h3><p>${esc(plan.brief)}</p>
      <div id="sketchPane">
        <div id="sketchView">
          <div id="board" tabindex="0" role="group" aria-label="Mặt phẳng tọa độ. Bấm để đặt điểm, kéo mốc để sửa. Di chuyển bằng mũi tên hoặc dùng nút dưới hình. Enter để đặt."></div>
          <div id="sketchKeys">
            <button id="boardZoom" aria-label="Phóng to lưới" aria-pressed="false">Phóng to</button>
            <button data-pen="left" aria-label="Dịch trái">←</button>
            <button data-pen="right" aria-label="Dịch phải">→</button>
            <button data-pen="up" aria-label="Dịch lên">↑</button>
            <button data-pen="down" aria-label="Dịch xuống">↓</button>
            <label><input id="finePen" type="checkbox"> Tinh</label>
            <span id="sketchReadout"></span>
          </div>
        </div>
        <div id="sketchTools">
          <div id="targetKeys" class="points">${plan.targets.map(([name],i)=>`<button data-point="${i}" aria-label="${esc((i+1)+'. '+name)}">${i+1}</button>`).join('')}</div>
          <p id="nextMark"></p>
          <div class="actions">
            <button id="place" class="primary">Đặt điểm</button>
            <button id="clearPoint">Bỏ mốc</button>
            <button id="checkSketch">Đối chiếu</button>
          </div>
          <details id="byNumbers">
            <summary>Đặt bằng tọa độ</summary>
            <form id="plotForm">
              ${['x','y'].map((axis,i)=>`<label for="plot${i}">${axis} · ${esc(i?plan.yLabel:plan.xLabel)}</label>
                <div class="readInput">
                  <input id="plot${i}" autocomplete="off" maxlength="32" inputmode="decimal" placeholder="${plan.ranges[i].map(x=>compact(x,5)).join(' … ')}" type="text">
                  ${plan.ranges[i][0]<0?`<button type="button" data-sign="plot${i}" aria-label="Đổi dấu ${axis}">±</button>`:''}
                </div>`).join('')}
              <p class="minor" id="plotNotice"></p>
              <button class="primary" type="submit">Dùng cặp số này</button>
            </form>
          </details>
          <p class="minor">Chạm để đặt. Kéo mốc để sửa vị trí. Dùng mũi tên và Enter hoặc nhập tọa độ. Giữ Shift hoặc bật Tinh để dịch từng bước nhỏ.</p>
          <p class="minor">Độ lệch cho phép khi vẽ theo trục x và y là ±${compact(plan.tolerance[0],plan.dp[0]+1)} và ±${compact(plan.tolerance[1],plan.dp[1]+1)}. Đây là dung sai đặt nét.</p>
        </div>
      </div>
      <div id="compareSketch"></div>`;
    const el=id=>node.querySelector('#'+id),board=el('board'),keys=Array.from(el('targetKeys').querySelectorAll('button'));
    function refresh(shouldSave=true){
      board.innerHTML=plan.draw(d);
      el('sketchReadout').textContent='(x · y) = '+plan.coord(d.cursor);
      keys.forEach((k,i)=>{
        k.setAttribute('aria-pressed',String(i===d.selected));
        k.textContent=(i+1)+(d.marks[i]?' ✓':'');
      });
      el('nextMark').innerHTML='Mốc '+(d.selected+1)+' · <strong>'+esc(plan.targets[d.selected][0])+'</strong>'+(d.marks[d.selected]?'<br>Đã đặt '+plan.coord(d.marks[d.selected]):'');
      el('clearPoint').disabled=!d.marks[d.selected];
      for(const i of [0,1]){
        const input=el('plot'+i);
        input.setAttribute('aria-invalid','false');
        input.value=d.marks[d.selected]?compact(d.marks[d.selected][i],plan.dp[i]+3):'';
      }
      el('plotNotice').textContent='';
      el('checkSketch').disabled=!d.marks.every(Boolean);
      if(d.reveal) {
        const c=plan.checks(d.marks),pass=c.every(v=>v.ok);
        el('compareSketch').innerHTML=`<div class="worked ${pass?'':'problem'}"><strong>${pass?'Đã khớp các mốc.':'Nét xanh lam là hình bạn dựng. Vòng tròn xanh lục là mốc mẫu.'}</strong>
          <p>${esc(plan.why)}</p><p class="minor">Mỗi độ lệch bằng tọa độ bạn vẽ trừ tọa độ mẫu. Chọn lại số mốc để sửa trực tiếp.</p>
          <div class="tableScroll" tabindex="0"><table><thead><tr><th>Mốc</th><th>Bạn vẽ</th><th>Mẫu</th><th>Độ lệch</th></tr></thead>
          <tbody>${c.map((a,i)=>`<tr><th>${i+1}</th><td>${plan.coord(d.marks[i])}</td><td>${plan.coord(plan.positions[i])}</td><td class="${a.ok?'pass':'fail'}">${esc(a.text)}</td></tr>`).join('')}</tbody></table></div></div>`;
      } else el('compareSketch').innerHTML='';
      if(shouldSave) changed();
    }
    function focusIndex(i){d.selected=i;d.cursor=[...(d.marks[i]||plan.start)]}
    function place(pt){
      d.marks[d.selected]=plan.set(pt);
      const i=d.marks.findIndex(m=>!m);
      if(i>=0)focusIndex(i);
      refresh();
      notify(i<0?(d.reveal?(plan.correct(d.marks)?'Mọi mốc đều khớp.':'Đã sửa. Xem cột độ lệch.'):'Đã đặt đủ các mốc. Chọn Đối chiếu.'):'Tiếp tục với mốc '+(i+1)+'. '+plan.targets[i][0]);
    }
    const directions={left:[-1,0],right:[1,0],up:[0,1],down:[0,-1]};
    function shift(key,fine=false) {
      d.cursor=plan.set(d.cursor.map((q,i)=>q+directions[key][i]*plan.increment[i]*(fine||el('finePen').checked?1:10)));
      refresh();notify('Mốc '+(d.selected+1)+' '+plan.coord(d.cursor));
    }
    board.addEventListener('keydown',e=>{
      const k=e.key.replace('Arrow','').toLowerCase();
      if(Object.hasOwn(directions,k)){e.preventDefault();shift(k,e.shiftKey)}
      else if(k==='enter'||k===' '){e.preventDefault();place(d.cursor)}
    });
    const locate=(e,allowEdge=false)=>{
      const r=board.querySelector('svg').getBoundingClientRect();
      if(!r.width||!r.height)return null;
      const x=(e.clientX-r.left)/r.width*760,y=(e.clientY-r.top)/r.height*414;
      if(!allowEdge&&(x<plan.X0-18||x>plan.X0+plan.W+18||y<36||y>337))return null;
      return plan.fromXY(x,y);
    };
    let hand=null,skipClick=false;
    board.addEventListener('pointerdown',e=>{
      if(e.button!==0||hand)return;
      skipClick=false;
      const mark=e.target.closest?.('[data-marker]');
      if(!mark)return;
      const i=Number(mark.dataset.marker);
      if(!d.marks[i])return;
      board.setPointerCapture?.(e.pointerId);
      hand={id:e.pointerId,i,x:e.clientX,y:e.clientY,moved:false};
      skipClick=true;
    });
    board.addEventListener('pointermove',e=>{
      if(!hand||hand.id!==e.pointerId)return;
      hand.moved=hand.moved||Math.hypot(e.clientX-hand.x,e.clientY-hand.y)>2;
      if(!hand.moved)return;
      const pt=locate(e,true);
      if(!pt)return;
      const marks=d.marks.slice();
      marks[hand.i]=pt;
      board.innerHTML=plan.draw({...d,marks,selected:hand.i,cursor:pt});
      el('sketchReadout').textContent='(x · y) = '+plan.coord(pt);
    });
    board.addEventListener('pointerup',e=>{
      if(!hand||hand.id!==e.pointerId)return;
      const pt=hand.moved&&locate(e,true);
      focusIndex(hand.i);hand=null;
      if(pt){d.cursor=pt;place(pt)}
      else{refresh();notify('Đã chọn mốc '+(d.selected+1)+'. Kéo hoặc dùng mũi tên rồi nhấn Enter.')}
    });
    const cancelDrag=e=>{
      if(hand&&hand.id===e.pointerId){hand=null;refresh(false)}
    };
    board.addEventListener('pointercancel',cancelDrag);
    board.addEventListener('lostpointercapture',cancelDrag);
    board.addEventListener('click',e=>{
      if(skipClick){skipClick=false;return}
      const pt=locate(e);
      if(pt){d.cursor=pt;place(pt)}
    });
    el('plotForm').onsubmit=e=>{
      e.preventDefault();
      const vals=[0,1].map(i=>VL.numeric(el('plot'+i).value));
      const off=vals.findIndex((v,i)=>!Number.isFinite(v)||v<plan.ranges[i][0]||v>plan.ranges[i][1]);
      if(off>=0){
        const hint='Nhập tọa độ '+(off?'y':'x')+' trong khoảng '+plan.ranges[off].map(x=>compact(x,5)).join(' đến ')+'.';
        el('plotNotice').textContent=hint;
        const input=el('plot'+off);
        input.setAttribute('aria-invalid','true');input.focus();notify(hint);return;
      }
      d.cursor=vals;place(vals);
      if(d.marks.some(q=>!q))el('plot0').focus({preventScroll:true});
      else el('checkSketch').focus({preventScroll:true});
    };
    el('boardZoom').onclick=()=>{
      const big=board.classList.toggle('big');
      const btn=el('boardZoom');btn.textContent=big?'Thu gọn':'Phóng to';
      btn.setAttribute('aria-pressed',String(big));
      btn.setAttribute('aria-label',big?'Thu gọn lưới':'Phóng to lưới');
      if(big)board.scrollLeft=(board.scrollWidth-board.clientWidth)/2;
    };
    keys.forEach((k,i)=>k.onclick=()=>{focusIndex(i);refresh();notify(plan.targets[i][0])});
    el('sketchKeys').querySelectorAll('[data-pen]').forEach(b=>b.onclick=e=>shift(b.dataset.pen,e.shiftKey));
    el('place').onclick=()=>place(d.cursor);
    el('clearPoint').onclick=()=>{d.reveal=false;d.marks[d.selected]=null;refresh()};
    el('checkSketch').onclick=()=>{
      if(!d.marks.every(Boolean))return;
      d.reveal=true;
      const off=plan.checks(d.marks).findIndex(a=>!a.ok);
      if(off>=0)focusIndex(off);
      refresh();
      notify(off===-1?'Mọi mốc đều khớp.':'Xem lại mốc '+(off+1));
      el('compareSketch').scrollIntoView({block:'nearest'});
    };
    refresh(false);
  }
  return {plan,mount};
})();


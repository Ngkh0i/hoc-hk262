/* PH1007 | Bộ vẽ và phép đo. Không cần máy chủ hoặc thư viện bên ngoài. */
'use strict';
const VL = (() => {
  const labs = [];
  const add = (id, lab) => { labs[id] = {id, ...lab}; };
  const esc = val => String(val).replace(/[&<>"']/g, a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
  const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
  const lerp=(a,b,p)=>a+(b-a)*p;
  const step=(x,q=1)=>+(Math.round(x/q)*q).toFixed(9);
  const fmt=(v,d=2)=>Number.isFinite(v)?(Math.abs(v)<.5*10**(-d)?0:v).toFixed(d).replace('.',','):'—';
  const compact=(v,d=4)=>fmt(+Number(v).toFixed(d),d).replace(/(,\d*?)0+$/,'$1').replace(/,$/,'');
  const f=fmt;
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const rep=(n,fn)=>seq(n,fn).join('');
  const pi=Math.PI, g=9.810;
  const rad=deg=>deg*pi/180;
  const mean=vs=>vs.reduce((a,b)=>a+b,0)/vs.length;
  const mad=vs=>mean(vs.map(x=>Math.abs(x-mean(vs))));
  const stdMean=vs=>Math.sqrt(mean(vs.map(x=>(x-mean(vs))**2))/(vs.length-1));
  const linear=(pairs)=>{
    const x=mean(pairs.map(p=>p[0])),y=mean(pairs.map(p=>p[1]));
    const slope=pairs.reduce((s,[u,v])=>s+(u-x)*(v-y),0)/pairs.reduce((s,[u])=>s+(u-x)**2,0);
    return {slope,b:y-x*slope};
  };
  const numeric=str=>{
    const text=String(str).trim().replace('−','-').replace(',','.');
    return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)&&Number.isFinite(+text)?+text:NaN;
  };
  // Đối số dùng đơn vị ghi trong đề, mỗi biến chỉ xuất hiện một lần.
  function bound(fn,inputs) {
    const vals=inputs.map(a=>a[1]);
    const losses=inputs.map(([name,x,dx],i)=>{
      const h=Math.max(Math.abs(x)*1e-5,Math.abs(dx)*1e-4,1e-10),lo=vals.slice(),hi=vals.slice();
      lo[i]-=h;hi[i]+=h;
      return {name,value:Math.abs((fn(...hi)-fn(...lo))/(2*h))*dx};
    });
    return {value:losses.reduce((s,a)=>s+a.value,0),losses};
  }
  const budgetText=(b,d=4)=>b.losses.map(z=>z.name+' → '+compact(z.value,d)).join('  ·  ');
  const choice=(key,name,values,init=0,show)=>({key,name,values,init,show});
  const range=(key,name,min,max,inc,init,unit='',show)=>({key,name,min,max,inc,init,unit,show});
  const defaults=lab=>Object.fromEntries(lab.controls.map(c=>[c.key,c.init]));
  const restrict=(c,x)=>{
    if(!Number.isFinite(+x)) return c.init;
    if(c.values) return clamp(Math.round(+x),0,c.values.length-1);
    return +clamp(c.min+step(+x-c.min,c.inc),c.min,c.max).toFixed(9);
  };
  const task=(label,value,unit,d,hint,why='',tol=0)=>({label,value,unit,d,hint,why,tol});
  const ok=(q,str,strict=false)=>{
    const x=numeric(str);
    const eps=4*Number.EPSILON*Math.max(1,Math.abs(q.value),Math.abs(x));
  return Number.isFinite(x)&&Math.abs(q.value-x)<=Math.max(q.tol,strict?1e-8:.5*10**(-q.d))+eps;
  };
  const goal=(name,hint,done)=>({name,hint,done:!!done});
  const by=(rows,key)=>rows.find(z=>z.key===key);
  const last=rows=>rows[rows.length-1];
  const options=(ask,answers,correct,why)=>({ask,answers,correct,why});
  const refs={
    ni:['NIST · Ước lượng độ không đảm bảo loại A','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-3-type-evaluation-standard-uncertainty'],
    np:['NIST · Quy tắc truyền độ không đảm bảo','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty'],
    cal:['Southern Methodist University · Thước kẹp và du xích','https://www.physics.smu.edu/scalise/apparatus/caliper/'],
    kat:['CSB/SJU · Lập luận cho con lắc thuận nghịch','https://employees.csbsju.edu/cgearhart/courses/physics332/kater.pdf#page=2'],
    fly:['ĐH Lâm nghiệp · Thực hành Vật lý đại cương, hệ trụ quay','https://cdct.vnuf.edu.vn/documents/925011/0/BAI%20GIANG%20THUC%20HANH%20VAT%20LY%20DAI%20CUONG.pdf#page=54'],
    tc:['NIST · Cặp nhiệt điện và đầu tham chiếu','https://www.nist.gov/pml/sensor-science/thermodynamic-metrology/mercury-thermometer-alternatives/mercury-thermometer-5'],
    visc:['Physics · Mô hình nhớt kế bi rơi dùng trong giảng dạy','https://www.mdpi.com/2624-8174/8/3/65'],
    ne:['ĐH Minnesota · Dao động tích phóng','https://spademos.umn.edu/5F30.60'],
    lens:['Brooklyn College · Thấu kính, vật ảo và quy ước dấu','https://depthome.brooklyn.cuny.edu/physics/lab/phy2/newlabs/Lenses-ver-2a.pdf#page=4'],
    em:['ĐH Công nghệ Kỹ thuật TP.HCM · Mô phỏng manhêtrôn','https://ipt.hcmute.edu.vn/thi-nghiem/phong-thi-nghiem-vat-ly-ao/xac-dinh-dien-tich-rieng-electron-bang-phuong-phap-magnetron/'],
    hull:['Sathyabama · Điều kiện tới hạn Hull','https://sist.sathyabama.ac.in/sist_coursematerial/uploads/SEC1405.pdf#page=96'],
    heat:['Georgia State · Định luật Stefan–Boltzmann','https://hyperphysics.gsu.edu/hbase/thermo/stefan.html']
  };
  const book=(v,path,label)=>['OpenStax University Physics '+v+' · '+label,'https://openstax.org/books/university-physics-volume-'+v+'/pages/'+path];
  // Tất cả hình dùng cùng bộ ký hiệu. Hình in dùng nền giấy sáng như trang đọc chính.
  const ink='#293640', muted='#536470', edge='#9eacad', moss='#12665d', sea='#138679', blue='#255888', red='#ab3823',
    copper='#ad5c18', gold='#f5c36a', violet='#68498f', cream='#fffaf2', bg='#fffdf8', pale='#ebf4ef', lilac='#f0eef7', sand='#fff1d9';
  const steel='url(#thep)', brass='url(#dong)', glass='url(#kinh)', coil='url(#daydong)', ball='url(#bi)', plate='url(#men)';
  const n=x=>+x.toFixed(3);
  const defs=`<defs>
    <linearGradient id="thep"><stop stop-color="#7e929a"/><stop offset=".23" stop-color="#dde9ec"/><stop offset=".5" stop-color="#f6fbfa"/><stop offset=".83" stop-color="#bcc9cf"/><stop offset="1" stop-color="#6a818a"/></linearGradient>
    <linearGradient id="dong"><stop stop-color="#99521f"/><stop offset=".34" stop-color="#fac37a"/><stop offset=".52" stop-color="#fff4c6"/><stop offset=".88" stop-color="#dd9045"/><stop offset="1" stop-color="#954a1b"/></linearGradient>
    <linearGradient id="kinh"><stop stop-color="#acd6e2"/><stop offset=".18" stop-color="#e7f8fa"/><stop offset=".6" stop-color="#d0edee"/><stop offset="1" stop-color="#9cc8d5"/></linearGradient>
    <linearGradient id="daydong" x2="0" y2="100%"><stop stop-color="#964320"/><stop offset=".36" stop-color="#ffcf89"/><stop offset=".77" stop-color="#c05d2b"/><stop offset="1" stop-color="#653526"/></linearGradient>
    <linearGradient id="men" x2="0" y2="100%"><stop stop-color="#fbfdff"/><stop offset=".72" stop-color="#d7e8e8"/><stop offset="1" stop-color="#b5c7cf"/></linearGradient>
    <radialGradient id="bi" cx="34%" cy="23%" r="80%"><stop stop-color="white"/><stop offset=".4" stop-color="#acc1ca"/><stop offset="1" stop-color="#344f62"/></radialGradient>
    <pattern id="khia" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0L7 7M7 0L0 7" stroke="#754b31" stroke-width="0.8"/></pattern>
    <pattern id="luoi" width="19" height="19" patternUnits="userSpaceOnUse"><path d="M19 0H0V19" fill="none" stroke="#e3edef" stroke-width="1"/></pattern>
  </defs>`;
  const svg=(contents,desc,h=410)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" role="img" aria-label="${esc(desc)}" font-family="Segoe UI,Arial,sans-serif" stroke-linejoin="round" stroke-linecap="round"><title>${esc(desc)}</title>${defs}<rect width="760" height="${h}" fill="${bg}"/>${contents}</svg>`;
  const group=(s,t='',other='')=>`<g ${t?'transform="'+t+'"':''} ${other}>${s}</g>`;
  const move=(x,y,s)=>group(s,`translate(${n(x)} ${n(y)})`);
  const rot=(deg,x,y,s)=>group(s,`rotate(${n(deg)} ${n(x)} ${n(y)})`);
  const fade=(a,s)=>group(s,'',`opacity="${n(clamp(a,0,1))}"`);
  const txt=(x,y,s,color=ink,size=18,anchor='middle',weight=600,other='')=>`<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" ${other}>${esc(s)}</text>`;
  const left=(x,y,s,c=ink,z=18,w=600)=>txt(x,y,s,c,z,'start',w);
  const right=(x,y,s,c=ink,z=18,w=600)=>txt(x,y,s,c,z,'end',w);
  const line=(x,y,a,b,c=ink,w=2,dash='')=>`<path d="M${n(x)} ${n(y)}L${n(a)} ${n(b)}" fill="none" stroke="${c}" stroke-width="${w}" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
  const path=(d,c=ink,w=2,fill='none',other='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${other}/>`;
  const poly=(pts,c=ink,w=2,fill='none',other='')=>path('M'+pts.map(([x,y])=>n(x)+' '+n(y)).join('L'),c,w,fill,other);
  const rect=(x,y,w,h,fill='none',c='none',r=4,sw=1.7)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
  const circ=(x,y,r,fill=cream,c=ink,w=1.7)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
  const ell=(x,y,rx,ry,fill=cream,c=ink,w=1.7)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
  function arrow(x,y,a,b,c=moss,w=2.5,both=false,dash=''){
    const h=Math.hypot(a-x,b-y);
    if(h<.8) return '';
    const u=(a-x)/h,v=(b-y)/h,k=Math.min(h*(both?.34:.67),5+w*1.8);
    const head=(q,t,sign)=>poly([[q,t],[q-sign*k*u+.43*k*v,t-sign*k*v-.43*k*u],[q-sign*k*u-.43*k*v,t-sign*k*v+.43*k*u],[q,t]],c,1,c);
    return line(x,y,a,b,c,w,dash)+head(a,b,1)+(both?head(x,y,-1):'');
  }
  const panel=(x,y,w,h,fill=cream)=>rect(x,y,w,h,fill,'#d4d6d0',10,1.4);
  const badge=(x,y,w,s,c=moss,fill=pale,size=17)=>rect(x,y,w,32,fill,'none',5)+txt(x+w/2,y+22,s,c,size);
  const lcd=(x,y,w,s,label='',fill='#183e40')=>rect(x,y,w,label?67:45,fill,ink,7,2)+txt(x+w/2,y+30,s,'#e2ffeb',23,'middle',650,'font-family="Consolas,monospace"')+(label?txt(x+w/2,y+54,label,'#c5e6dc',16):'');
  const cross=(x,y,r=5,c=red)=>line(x-r,y,x+r,y,c)+line(x,y-r,x,y+r,c);
  const screw=(x,y,r=5)=>circ(x,y,r,steel,muted,1.3)+line(x-.58*r,y+.58*r,x+.58*r,y-.58*r,muted,1.4);
  const feet=(x,y,w)=>rect(x,y,w,15,ink,ink,4)+rect(x+8,y+15,36,6,muted)+rect(x+w-44,y+15,36,6,muted)+screw(x+17,y+7,4)+screw(x+w-17,y+7,4);
  const sizeH=(x,r,y,s,c=blue)=>line(x,y-8,x,y+8,c,1.5)+line(r,y-8,r,y+8,c,1.5)+arrow(x,y,r,y,c,1.7,true)+txt((x+r)/2,y-9,s,c,17);
  const sizeV=(x,y,b,s,c=blue,align=1)=>line(x-8,y,x+8,y,c,1.5)+line(x-8,b,x+8,b,c,1.5)+arrow(x,y,x,b,c,1.7,true)+txt(x+10*align,(y+b)/2+5,s,c,17,align===1?'start':'end');
  const spot=(x,y,c,shape=0)=>shape===1?rect(x-5,y-5,10,10,c,bg,1,1.5):shape===2?poly([[x,y-7],[x+7,y],[x,y+7],[x-7,y],[x,y-7]],bg,1.5,c):circ(x,y,5.5,c,bg,1.5);
  // Trục tọa độ chỉ dùng dữ liệu bên trong khung, các nhãn và đơn vị ở ngoài lề vẽ.
  function graph(x,y,w,h,xr,yr,xlabel,ylabel,xt,yt,dx=0,dy=0) {
    const X=t=>x+w*(t-xr[0])/(xr[1]-xr[0]),Y=u=>y+h*(1-(u-yr[0])/(yr[1]-yr[0]));
    let back=rect(x,y,w,h,'#fff',edge,0,1);
    for(const t of xt){const a=X(t);back+=line(a,y,a,y+h,'#dee5e4',1.2)+txt(a,y+h+23,compact(t,dx),muted,16)}
    for(const t of yt){const b=Y(t);back+=line(x,b,x+w,b,'#dee5e4',1.2)+right(x-8,b+4,compact(t,dy),muted,16)}
    back+=line(x,y,x,y+h,ink,1.8)+line(x,y+h,x+w,y+h,ink,1.8)+left(x,y-11,ylabel,blue,17)+right(x+w,y+h+46,xlabel,blue,17);
    const trace=(fn,c=moss,l=xr[0],r=xr[1],samples=120,width=3,dash='')=>{
      const points=seq(samples+1,i=>{const t=lerp(l,r,i/samples);return [X(t),Y(clamp(fn(t),...yr))]});
      return poly(points,c,width,'none',dash?'stroke-dasharray="'+dash+'"':'');
    };
    const point=(u,v,c=red,shape=0)=>spot(X(u),Y(v),c,shape);
    const guide=(u,v,c=red)=>line(X(u),y+h,X(u),Y(v),c,1.6,'4 4')+line(x,Y(v),X(u),Y(v),c,1.6,'4 4');
    return {back,X,Y,trace,point,guide};
  }
  return {labs,add,esc,clamp,lerp,step,fmt,f,compact,seq,rep,pi,g,rad,mean,mad,stdMean,linear,numeric,bound,budgetText,choice,range,defaults,restrict,task,ok,goal,by,last,options,refs,book,
    ink,muted,edge,moss,sea,blue,red,copper,gold,violet,cream,bg,pale,lilac,sand,steel,brass,glass,coil,ball,plate,n,svg,group,move,rot,fade,txt,left,right,line,path,poly,rect,circ,ell,arrow,panel,badge,lcd,cross,screw,feet,sizeH,sizeV,spot,graph};
})();


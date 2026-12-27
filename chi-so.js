'use strict';
// Dữ liệu gốc và nội dung người học gõ giữ nguyên. Chỉ đặt chỉ số dưới trong
// văn bản đã hiển thị, kể cả khi đổi câu hỏi, hình, pha động hoặc phóng to.
(()=>{
 const skip='script,style,noscript,template,select,option,textarea,input,pre,code,[contenteditable],title,desc,#note-pad,.my-note';
 const pat=/(?<![A-Za-z_])a_w(?![A-Za-z_])/g;
 function typeset(t){
  const p=t.parentElement;
  if(!p||!t.isConnected||!t.data.includes('a_w')||p.closest(skip))return;
  const isSvg=p.namespaceURI==='http://www.w3.org/2000/svg';
  if(isSvg&&!p.closest('text'))return;
  const parts=t.data.split(pat);
  if(parts.length<2)return;
  const f=document.createDocumentFragment();
  parts.forEach((s,j)=>{
   if(j){
    const el=isSvg?document.createElementNS(p.namespaceURI,'tspan'):document.createElement('sub');
    if(isSvg){el.setAttribute('baseline-shift','-0.25em');el.setAttribute('font-size','76%')}
    else el.style.lineHeight='0';
    el.classList.add('water-activity-w');el.style.pointerEvents='none';
    el.textContent='w'; f.append('a',el);
   }
   if(s)f.append(s);
  });
  t.replaceWith(f)
 }
 function scan(n){
  if(n.nodeType===3)return typeset(n);
  if(n.nodeType!==1||!n.isConnected||!n.textContent.includes('a_w'))return;
  let w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),nodes=[];
  while(w.nextNode())if(w.currentNode.data.includes('a_w'))nodes.push(w.currentNode);
  nodes.forEach(typeset)
 }
 const mo=new MutationObserver(list=>{
  for(const m of list)if(m.type==='characterData')typeset(m.target);else m.addedNodes.forEach(scan)
 });
 mo.observe(document.body,{subtree:true,childList:true,characterData:true});
 scan(document.getElementById('noi-dung'))
})();

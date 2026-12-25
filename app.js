/* ===== FATIMA'S VISUALS - COMPLETE JS ===== */
function show(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  let el=document.getElementById(id); if(el)el.classList.add('active');
  document.querySelectorAll('.navlinks button').forEach(b=>b.classList.remove('active'));
  window.scrollTo(0,0);
  if(id==='treeBST'&&!bstRoot)bulkBSTInsert();
  if(id==='treeAVL'&&!avlRoot)bulkAVLInsert();
  if(id==='graphTypes'&&!gNodes.length)sampleGraph();
  if(id==='graphTraversal'&&!g2Nodes.length)sampleGraph2();
  if(id==='hashing'&&!hashTable.length)hashSample();
  if(id==='sort')resetSort();
  if(id==='search')resetSearch();
}
function toggleTheme(){document.body.classList.toggle('light')}
function parseArr(id){return document.getElementById(id).value.split(',').map(x=>+x.trim()).filter(x=>!isNaN(x))}
function drawBars(id,arr,hl=[],done=[]){
  let box=document.getElementById(id); if(!box)return;
  let max=Math.max(...arr,1);
  box.innerHTML=arr.map((v,i)=>`<div class="bar ${done.includes(i)?'done':hl.includes(i)?'hl':''}" style="height:${Math.max(18,v/max*100)}%">${v}</div>`).join('');
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ===== ARRAYS ===== */
let arr=[10,20,30,40];
function renderArray(hl=-1){
  let type=document.getElementById('arrType').value,box=document.getElementById('arrBox');
  if(!arr.length){box.innerHTML='<span class="muted">Empty</span>';return}
  if(type==='2d'){
    box.innerHTML='<table>'+arr.map((v,i)=>i%2===0?`<tr><td>${arr[i]}</td><td>${arr[i+1]??''}</td></tr>`:'').join('')+'</table>';
  }else{
    box.innerHTML=arr.map((v,i)=>`<div class="arr-item ${i===hl?'hl':''}">${v}<small>[${i}]</small></div>`).join('');
  }
}
function arrInsert(){let v=+document.getElementById('arrVal').value,i=document.getElementById('arrIndex').value;
  if(isNaN(v))return; if(i==='')arr.push(v);else arr.splice(+i,0,v);renderArray();document.getElementById('arrMsg').innerText='✅ Inserted '+v}
function arrDelete(){let i=+document.getElementById('arrIndex').value;if(isNaN(i))i=arr.length-1;let v=arr.splice(i,1);renderArray();document.getElementById('arrMsg').innerText='🗑 Deleted '+v}
function arrSearch(){let v=+document.getElementById('arrVal').value,i=arr.indexOf(v);renderArray(i);document.getElementById('arrResult').innerText=i>=0?`✅ Found ${v} at index ${i}`:'❌ Not Found'}
function arrClear(){arr=[];renderArray()}
function arrBulkInsert(){arr=parseArr('arrBulk');renderArray();document.getElementById('arrMsg').innerText='✅ Sample Ready'}

/* ===== LISTS ===== */
let listArr=['Apple','Mango','Banana'];
function renderList(hl=-1){document.getElementById('listBox').innerHTML=listArr.length?listArr.map((v,i)=>`<div class="arr-item ${i===hl?'hl':''}">${v}<small>[${i}]</small></div>`).join(''):'<span class="muted">Empty</span>'}
function listInsert(){let v=document.getElementById('listVal').value.trim(),i=document.getElementById('listIndex').value;if(!v)return;if(i==='')listArr.push(v);else listArr.splice(+i,0,v);renderList()}
function listDelete(){let i=+document.getElementById('listIndex').value;if(isNaN(i))i=listArr.length-1;listArr.splice(i,1);renderList()}
function listSearch(){let v=document.getElementById('listVal').value.trim(),i=listArr.indexOf(v);renderList(i);document.getElementById('listResult').innerText=i>=0?`✅ Found at ${i}`:'❌ Not Found'}
function listClear(){listArr=[];renderList()}
function listBulkInsert(){listArr=document.getElementById('listBulk').value.split(',').map(x=>x.trim()).filter(Boolean);renderList()}

/* ===== LINKED LISTS - CIRCLE VISUAL ===== */
let llArr=[10,20,30,40];
function renderLL(){
  let t=document.getElementById('llType').value;
  document.getElementById('llTitle').innerText=t==='singly'?'Singly Linked List':t==='doubly'?'Doubly Linked List':t==='csingly'?'Circular Singly Linked List':'Circular Doubly Linked List';
  let box=document.getElementById('llBox');
  if(!llArr.length){box.innerHTML='<span class="muted">Empty - Sample dabao</span>';return}
  if(t==='csingly'||t==='cdoubly'){
    let cx=170,cy=170,R=125,svg=`<svg width="340" height="340" style="position:absolute;left:0;top:0">`;
    llArr.forEach((v,i)=>{let a1=i/llArr.length*Math.PI*2-Math.PI/2,a2=(i+1)%llArr.length/llArr.length*Math.PI*2-Math.PI/2;
      if(llArr.length>1)svg+=`<line x1="${cx+Math.cos(a1)*R}" y1="${cy+Math.sin(a1)*R}" x2="${cx+Math.cos(a2)*R}" y2="${cy+Math.sin(a2)*R}" stroke="#00D4FF" stroke-width="3"/>`});
    svg+='</svg>';
    box.innerHTML=`<div class="ll-circle-wrap">${svg}`+llArr.map((v,i)=>{let a=i/llArr.length*Math.PI*2-Math.PI/2;
      return `<div class="ll-circle-node" style="left:${cx+Math.cos(a)*R}px;top:${cy+Math.sin(a)*R}px">${v}<small>${i===0?'HEAD':i===llArr.length-1?'TAIL → HEAD':''}</small></div>`}).join('')+
      `<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;color:#FFD700;font-weight:800">↺ CIRCULAR<br><small>${t==='cdoubly'?'Prev ↔ Next':'Last → Head'}</small></div></div>`;
  }else{
    box.innerHTML=llArr.map((v,i)=>`<div class="arr-item">${v}<small>${i===0?'HEAD':''} ${i===llArr.length-1?'TAIL':''}</small></div>${i<llArr.length-1?'<span>'+(t==='doubly'?'↔':'→')+'</span>':''}`).join('')+' <span>→ NULL</span>';
  }
}
function llInsertHead(){let v=document.getElementById('llVal').value.trim();if(v){llArr.unshift(v);renderLL()}}
function llInsertTail(){let v=document.getElementById('llVal').value.trim();if(v){llArr.push(v);renderLL()}}
function llDelete(){let v=document.getElementById('llVal').value.trim(),i=llArr.indexOf(v);if(i>=0)llArr.splice(i,1);renderLL()}
function llSearch(){let v=document.getElementById('llVal').value.trim(),i=llArr.indexOf(v);document.getElementById('llResult').innerText=i>=0?`✅ Found at position ${i}`:'❌ Not Found'}
function llClear(){llArr=[];renderLL()}
function llBulkInsert(){llArr=document.getElementById('llBulk').value.split(',').map(x=>x.trim()).filter(Boolean);renderLL()}

/* ===== STACK - NEON ===== */
let stackArr=[10,20,30];
function renderStack(){
  document.getElementById('stackBox').innerHTML=stackArr.length?[...stackArr].reverse().map((v,i)=>`<div class="stack-item ${i===0?'top':''}">${v}${i===0?' ← TOP':''}</div>`).join(''):'<span class="muted">Empty Stack</span>';
}
function pushStack(){let v=document.getElementById('stackVal').value.trim();if(!v)return;
  if(document.getElementById('stackType').value==='array'&&stackArr.length>=+document.getElementById('stackCap').value){document.getElementById('stackMsg').innerText='❌ Overflow! Stack full hai';return}
  stackArr.push(v);renderStack();document.getElementById('stackMsg').innerText='✅ Pushed '+v}
function popStack(){if(!stackArr.length){document.getElementById('stackMsg').innerText='❌ Underflow! Stack empty hai';return}let v=stackArr.pop();renderStack();document.getElementById('stackResult').innerText='Popped: '+v}
function peekStack(){document.getElementById('stackResult').innerText=stackArr.length?'TOP: '+stackArr[stackArr.length-1]:'Empty'}
function clearStack(){stackArr=[];renderStack()}
function bulkStack(){stackArr=document.getElementById('stBulk').value.split(',').map(x=>x.trim()).filter(Boolean);renderStack()}

/* ===== QUEUE ===== */
let qArr=[{v:'Ali',p:1},{v:'Ahmed',p:2},{v:'Sara',p:3}];
function renderQueue(){
  let t=document.getElementById('qType').value;
  document.getElementById('queueBox').innerHTML=qArr.length?qArr.map((x,i)=>`<div class="q-item ${i===0?'front':''}">${x.v}<small>${i===0?'FRONT':i===qArr.length-1?'REAR':''} ${t==='priority'?'P:'+x.p:''}</small></div>`).join('')+(t==='circular'?' <span>↺ FRONT</span>':''):'<span class="muted">Empty</span>';
}
function enqueue(){let v=document.getElementById('qVal').value.trim();if(!v)return;qArr.push({v,p:+document.getElementById('qPriority').value||1});
  if(document.getElementById('qType').value==='priority')qArr.sort((a,b)=>a.p-b.p);renderQueue()}
function dequeue(){let x=qArr.shift();renderQueue();document.getElementById('queueResult').innerText=x?'Dequeued: '+x.v:'❌ Empty'}
function peekQueue(){document.getElementById('queueResult').innerText=qArr.length?'FRONT: '+qArr[0].v:'Empty'}
function clearQueue(){qArr=[];renderQueue()}
function bulkQ(){qArr=document.getElementById('qBulk').value.split(',').map((x,i)=>({v:x.trim(),p:i+1})).filter(x=>x.v);renderQueue()}

/* ===== TREES - TUMHARA PREVIOUS ===== */
function tNode(v){return{v,left:null,right:null,children:[],h:1}}
function height(n){return n?n.h:0}
function upd(n){if(n)n.h=1+Math.max(height(n.left),height(n.right));return n}
function bf(n){return n?height(n.left)-height(n.right):0}
function drawTreeBox(id,root,hl=null,path=[]){
  let box=document.getElementById(id);if(!box)return;
  if(!root){box.innerHTML='<div class="empty-tree">🌳 Empty Tree<br><span>Sample dabao ya value add karo</span></div>';return}
  let nodes=[],edges=[],i=0;
  (function walk(n,d){if(!n)return;walk(n.left,d+1);n._x=60+i++*72;n._y=45+d*78;nodes.push(n);walk(n.right,d+1)})(root,0);
  (function e(n){if(!n)return;if(n.left)edges.push([n,n.left]);if(n.right)edges.push([n,n.right]);e(n.left);e(n.right)})(root);
  let w=Math.max(560,i*72+60),h=height(root)*78+80;
  box.innerHTML=`<div class="tree-scroll"><svg width="${w}" height="${h}">`+
    edges.map(([a,b])=>`<line x1="${a._x}" y1="${a._y}" x2="${b._x}" y2="${b._y}" stroke="#00D4FF" stroke-width="3"/>`).join('')+
    nodes.map(n=>`<circle cx="${n._x}" cy="${n._y}" r="27" fill="${n.v===hl?'#FFD700':path.includes(n.v)?'#EC4899':'#7C3AED'}" stroke="#00D4FF" stroke-width="3"/><text x="${n._x}" y="${n._y+5}" text-anchor="middle" fill="${n.v===hl?'#000':'#fff'}" font-weight="800">${n.v}</text><text x="${n._x}" y="${n._y+44}" text-anchor="middle" fill="#00FF88" font-size="10">BF:${bf(n)} H:${n.h}</text>`).join('')+
    `</svg></div>`;
}
function travList(root,t){let r=[];
  if(t==='level'){let q=root?[root]:[];while(q.length){let n=q.shift();r.push(n.v);if(n.left)q.push(n.left);if(n.right)q.push(n.right)}return r}
  (function f(n){if(!n)return;if(t==='pre')r.push(n.v);f(n.left);if(t==='in')r.push(n.v);f(n.right);if(t==='post')r.push(n.v)})(root);return r}

/* General Tree */
let gtRoot=null;
function renderGeneral(){
  let box=document.getElementById('gtBox');
  if(!gtRoot){box.innerHTML='<div class="empty-tree">🌲 Empty<br><span>A → B,C,D sample dabao</span></div>';return}
  let lines=[];(function f(n,d){lines.push('&nbsp;'.repeat(d*6)+(d?'↳ ':'🌲 ')+'<b>'+n.v+'</b>');n.children.forEach(c=>f(c,d+1))})(gtRoot,0);
  box.innerHTML='<div class="info">'+lines.join('<br>')+'</div>';
}
function gtFind(n,v){if(!n)return null;if(n.v===v)return n;for(let c of n.children){let r=gtFind(c,v);if(r)return r}return null}
function addGeneral(){let p=document.getElementById('gtParent').value.trim(),kids=document.getElementById('gtBulk').value.split(',').map(x=>x.trim()).filter(Boolean);
  if(!p)return;if(!gtRoot)gtRoot=tNode(p);let parent=gtFind(gtRoot,p)||gtRoot;kids.forEach(k=>parent.children.push(tNode(k)));renderGeneral()}
function bulkGeneral(){addGeneral()}
function clearGeneral(){gtRoot=null;renderGeneral()}

/* Binary Tree */
let btRoot=null;
function btInsert(n,v){if(!n)return tNode(v);let q=[n];while(q.length){let c=q.shift();if(!c.left){c.left=tNode(v);break}if(!c.right){c.right=tNode(v);break}q.push(c.left,c.right)}return upd(n)}
function insertBinary(){let v=+document.getElementById('btVal').value;if(!isNaN(v)){btRoot=btInsert(btRoot,v);drawTreeBox('btBox',btRoot,v)}}
function searchBinary(){let v=+document.getElementById('btVal').value;document.getElementById('btResult').innerText=travList(btRoot,'level').includes(v)?'✅ Found '+v:'❌ Not Found'}
function clearBinary(){btRoot=null;drawTreeBox('btBox',null)}
function bulkBinaryTree(){btRoot=null;parseArr('btBulk').forEach(v=>btRoot=btInsert(btRoot,v));drawTreeBox('btBox',btRoot)}

/* BST */
let bstRoot=null;
function bstInsertNode(n,v){if(!n)return tNode(v);if(v<n.v)n.left=bstInsertNode(n.left,v);else if(v>n.v)n.right=bstInsertNode(n.right,v);return upd(n)}
function bstDeleteNode(n,v){if(!n)return null;if(v<n.v)n.left=bstDeleteNode(n.left,v);else if(v>n.v)n.right=bstDeleteNode(n.right,v);
  else{if(!n.left)return n.right;if(!n.right)return n.left;let s=n.right;while(s.left)s=s.left;n.v=s.v;n.right=bstDeleteNode(n.right,s.v)}return upd(n)}
function insertBST(){let v=+document.getElementById('bstVal').value;if(!isNaN(v)){bstRoot=bstInsertNode(bstRoot,v);drawTreeBox('bstBox',bstRoot,v)}}
function deleteBST(){bstRoot=bstDeleteNode(bstRoot,+document.getElementById('bstVal').value);drawTreeBox('bstBox',bstRoot)}
async function searchBST(){let v=+document.getElementById('bstVal').value,n=bstRoot,path=[];
  while(n){path.push(n.v);drawTreeBox('bstBox',bstRoot,n.v,path);await sleep(500);if(v===n.v)break;n=v<n.v?n.left:n.right}
  document.getElementById('bstResult').innerText=(n?'✅ Found ':'❌ Not Found ')+v+' | Path: '+path.join(' → ')}
function clearBST(){bstRoot=null;drawTreeBox('bstBox',null)}
function bulkBSTInsert(){bstRoot=null;parseArr('bstBulk').forEach(v=>bstRoot=bstInsertNode(bstRoot,v));drawTreeBox('bstBox',bstRoot)}
function bstTrav(t){document.getElementById('bstResult').innerText=t.toUpperCase()+': '+travList(bstRoot,t).join(' → ')}

/* AVL + LL RR LR RL */
let avlRoot=null,lastRot='None';
function rotR(y){let x=y.left,t=x.right;x.right=y;y.left=t;upd(y);upd(x);lastRot='Right Rotation';return x}
function rotL(x){let y=x.right,t=y.left;y.left=x;x.right=t;upd(x);upd(y);lastRot='Left Rotation';return y}
function avlIns(n,v){if(!n)return tNode(v);if(v<n.v)n.left=avlIns(n.left,v);else if(v>n.v)n.right=avlIns(n.right,v);else return n;upd(n);let b=bf(n);
  if(b>1&&v<n.left.v)return rotR(n);
  if(b<-1&&v>n.right.v)return rotL(n);
  if(b>1&&v>n.left.v){n.left=rotL(n.left);lastRot='LR: Left + Right Rotation';return rotR(n)}
  if(b<-1&&v<n.right.v){n.right=rotR(n.right);lastRot='RL: Right + Left Rotation';return rotL(n)}
  return n}
function avlDel(n,v){if(!n)return null;if(v<n.v)n.left=avlDel(n.left,v);else if(v>n.v)n.right=avlDel(n.right,v);
  else{if(!n.left)return n.right;if(!n.right)return n.left;let s=n.right;while(s.left)s=s.left;n.v=s.v;n.right=avlDel(n.right,s.v)}return upd(n)}
function renderAVL(hl=null){drawTreeBox('avlBox',avlRoot,hl);
  document.getElementById('avlBF').innerText=avlRoot?bf(avlRoot):'-';
  document.getElementById('avlRot').innerText=lastRot}
function insertAVL(){let v=+document.getElementById('avlVal').value;if(isNaN(v))return;lastRot='None';avlRoot=avlIns(avlRoot,v);renderAVL(v);
  document.getElementById('avlMsg').innerText='✅ Inserted '+v+' | '+lastRot}
function deleteAVL(){avlRoot=avlDel(avlRoot,+document.getElementById('avlVal').value);renderAVL()}
function searchAVL(){let v=+document.getElementById('avlVal').value;document.getElementById('avlResult').innerText=travList(avlRoot,'in').includes(v)?'✅ Found '+v:'❌ Not Found'}
function clearAVL(){avlRoot=null;lastRot='None';renderAVL()}
function bulkAVLInsert(){avlRoot=null;parseArr('avlBulk').forEach(v=>{lastRot='None';avlRoot=avlIns(avlRoot,v)});renderAVL()}
async function avlRotationDemo(type){
  let vals={LL:[30,20,10],RR:[10,20,30],LR:[30,10,20],RL:[10,30,20]}[type];
  avlRoot=null;lastRot='None';renderAVL();
  document.getElementById('avlSteps').innerHTML='<b>'+type+' Rotation:</b> '+vals.join(' → ')+'<br>Ek ek karke insert hoga...';
  for(let v of vals){await sleep(900);lastRot='None';avlRoot=avlIns(avlRoot,v);renderAVL(v);
    document.getElementById('avlMsg').innerText='Insert '+v+' | '+lastRot}
  document.getElementById('avlSteps').innerHTML='<b>'+type+' Complete ✅</b><br>Values: '+vals.join(', ')+'<br>Rotation: '+lastRot+'<br>Root ab <b>'+avlRoot.v+'</b> hai, BF='+bf(avlRoot)+'<br>Yaad rakho: LL=Right, RR=Left, LR=Left+Right, RL=Right+Left';
}

/* Traversal Tree */
let trRoot=null;
function insertTrav(){let v=+document.getElementById('trVal').value;if(!isNaN(v)){trRoot=bstInsertNode(trRoot,v);drawTreeBox('trBox',trRoot,v)}}
function clearTrav(){trRoot=null;drawTreeBox('trBox',null)}
function bulkTrav(){trRoot=null;parseArr('trBulk').forEach(v=>trRoot=bstInsertNode(trRoot,v));drawTreeBox('trBox',trRoot)}
async function travAll(t){if(!trRoot)bulkTrav();let order=travList(trRoot,t),done=[];
  for(let v of order){done.push(v);drawTreeBox('trBox',trRoot,v,done);document.getElementById('trResult').innerText=t.toUpperCase()+': '+done.join(' → ');await sleep(550)}}

/* Heap */
let heapArr=[];
function heapify(){let type=document.getElementById('heapType').value;
  for(let i=Math.floor(heapArr.length/2)-1;i>=0;i--){let n=i;
    while(true){let l=2*n+1,r=2*n+2,best=n;
      if(l<heapArr.length&&(type==='max'?heapArr[l]>heapArr[best]:heapArr[l]<heapArr[best]))best=l;
      if(r<heapArr.length&&(type==='max'?heapArr[r]>heapArr[best]:heapArr[r]<heapArr[best]))best=r;
      if(best===n)break;[heapArr[n],heapArr[best]]=[heapArr[best],heapArr[n]];n=best}}}
function renderHeap(){heapify();let root=null;
  if(heapArr.length){let nodes=heapArr.map(v=>tNode(v));nodes.forEach((n,i)=>{n.left=nodes[2*i+1]||null;n.right=nodes[2*i+2]||null});
    (function u(n){if(!n)return 0;n.h=1+Math.max(u(n.left),u(n.right));return n.h})(nodes[0]);root=nodes[0]}
  drawTreeBox('heapBox',root,heapArr[0]);
  document.getElementById('heapResult').innerText='Heap Array: '+heapArr.join(', ')}
function insertHeap(){let v=+document.getElementById('heapVal').value;if(!isNaN(v)){heapArr.push(v);renderHeap()}}
function extractHeap(){let v=heapArr.shift();renderHeap();document.getElementById('heapMsg').innerText='Extracted Root: '+v}
function clearHeap(){heapArr=[];renderHeap()}
function bulkHeap(){heapArr=parseArr('heapBulk');renderHeap()}

/* ===== GRAPHS - TUMHARA PREVIOUS ===== */
let gNodes=[],gEdges=[],gPos={},g2Nodes=[],g2Edges=[],g2Pos={},g2Type='undirected',graphHighlightNodes=[];
function placeNodes(nodes,pos){nodes.forEach((n,i)=>{if(!pos[n]){let a=i/Math.max(1,nodes.length)*Math.PI*2-Math.PI/2;pos[n]={x:280+Math.cos(a)*150,y:190+Math.sin(a)*130}}})}
function drawOneGraph(canvasId,nodes,edges,pos,type,hlNodes=[],hlEdges=[]){
  let c=document.getElementById(canvasId);if(!c)return;let x=c.getContext('2d');x.clearRect(0,0,560,380);
  edges.forEach(e=>{let a=pos[e.a],b=pos[e.b];if(!a||!b)return;
    x.strokeStyle=hlEdges.some(h=>(h.a===e.a&&h.b===e.b)||(h.a===e.b&&h.b===e.a))?'#00FF88':'#00D4FF';x.lineWidth=3;
    x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();
    if(type==='directed'){let ang=Math.atan2(b.y-a.y,b.x-a.x);x.fillStyle='#FFD700';x.beginPath();
      x.moveTo(b.x-Math.cos(ang)*30,b.y-Math.sin(ang)*30);
      x.lineTo(b.x-Math.cos(ang-.4)*48,b.y-Math.sin(ang-.4)*48);
      x.lineTo(b.x-Math.cos(ang+.4)*48,b.y-Math.sin(ang+.4)*48);x.fill()}
    x.fillStyle='#FFD700';x.font='bold 14px Inter';x.textAlign='center';x.fillText(e.w,(a.x+b.x)/2,(a.y+b.y)/2-6)});
  nodes.forEach(n=>{let p=pos[n];if(!p)return;x.fillStyle=hlNodes.includes(n)?'#FFD700':'#7C3AED';x.strokeStyle='#00D4FF';x.lineWidth=3;
    x.beginPath();x.arc(p.x,p.y,27,0,7);x.fill();x.stroke();
    x.fillStyle=hlNodes.includes(n)?'#000':'#fff';x.font='bold 17px Inter';x.textAlign='center';x.fillText(n,p.x,p.y+6)});
}
function drawGraph(canvasId,hlEdges=[]){
  if(canvasId==='graphCanvas'){placeNodes(gNodes,gPos);drawOneGraph(canvasId,gNodes,gEdges,gPos,document.getElementById('gType')?.value||'undirected',[],hlEdges)}
  else{placeNodes(g2Nodes,g2Pos);drawOneGraph(canvasId,g2Nodes,g2Edges,g2Pos,g2Type,graphHighlightNodes,hlEdges)}
}
function drawAllG2(hl=[]){['graphCanvasTrav','graphCanvasSP','graphCanvasMST'].forEach(id=>drawGraph(id,hl))}
function parseEdgeStr(s,nodes,edges){let m=s.trim().toUpperCase().match(/^([A-Z0-9]+)-([A-Z0-9]+)(?::(\d+))?$/);if(!m)return;
  [m[1],m[2]].forEach(n=>{if(!nodes.includes(n))nodes.push(n)});edges.push({a:m[1],b:m[2],w:+(m[3]||1)})}
function addGraphNode(v){v=(v||document.getElementById('gNode').value).trim().toUpperCase();if(v&&!gNodes.includes(v))gNodes.push(v);drawGraph('graphCanvas',[])}
function addGraphEdge(){parseEdgeStr(document.getElementById('gEdge').value,gNodes,gEdges);drawGraph('graphCanvas',[])}
function bulkGraphNodes(){document.getElementById('gBulkNodes').value.split(',').forEach(v=>addGraphNode(v))}
function bulkGraphEdges(){document.getElementById('gBulkEdges').value.split(',').forEach(s=>parseEdgeStr(s,gNodes,gEdges));drawGraph('graphCanvas',[])}
function clearGraph(){gNodes=[];gEdges=[];gPos={};drawGraph('graphCanvas',[])}
function sampleGraph(){clearGraph();['A','B','C','D','E'].forEach(v=>addGraphNode(v));
  'A-B:4,A-C:2,B-C:1,B-D:5,C-D:8,C-E:10,D-E:2'.split(',').forEach(s=>parseEdgeStr(s,gNodes,gEdges));
  placeNodes(gNodes,gPos);drawGraph('graphCanvas',[]);sampleGraph2()}
function clearGraph2(){g2Nodes=[];g2Edges=[];g2Pos={};graphHighlightNodes=[];drawAllG2()}
function sampleGraph2(){clearGraph2();g2Nodes=['A','B','C','D','E'];
  'A-B:4,A-C:2,B-C:1,B-D:5,C-D:8,C-E:10,D-E:2'.split(',').forEach(s=>parseEdgeStr(s,g2Nodes,g2Edges));
  placeNodes(g2Nodes,g2Pos);drawAllG2()}
function addEdge2(){parseEdgeStr(document.getElementById('gEdge2').value,g2Nodes,g2Edges);placeNodes(g2Nodes,g2Pos);drawAllG2()}
function adj2(){let a={};g2Nodes.forEach(n=>a[n]=[]);g2Edges.forEach(e=>{a[e.a].push({to:e.b,w:e.w});if(g2Type!=='directed')a[e.b].push({to:e.a,w:e.w})});return a}
async function animateG(order,label){graphHighlightNodes=[];
  for(let n of order){graphHighlightNodes.push(n);drawAllG2();
    let el=document.getElementById('gOrder2');if(el)el.innerText=label+': '+graphHighlightNodes.join(' → ');await sleep(600)}}
function runBFS2(){if(!g2Nodes.length)sampleGraph2();let s=document.getElementById('gStart2').value.toUpperCase(),a=adj2(),vis=new Set([s]),q=[s],o=[];
  while(q.length){let u=q.shift();o.push(u);(a[u]||[]).forEach(e=>{if(!vis.has(e.to)){vis.add(e.to);q.push(e.to)}})}animateG(o,'BFS (Queue) O(V+E)')}
function runDFS2(){if(!g2Nodes.length)sampleGraph2();let s=document.getElementById('gStart2').value.toUpperCase(),a=adj2(),vis=new Set(),o=[];
  (function d(u){vis.add(u);o.push(u);(a[u]||[]).forEach(e=>{if(!vis.has(e.to))d(e.to)})})(s);animateG(o,'DFS (Stack) O(V+E)')}
function runShortest(){if(!g2Nodes.length)sampleGraph2();let algo=document.getElementById('spAlgo').value,s=document.getElementById('spStart').value.toUpperCase(),a=adj2();
  if(algo==='floyd'){let n=g2Nodes.length,d=Array.from({length:n},()=>Array(n).fill(Infinity));g2Nodes.forEach((v,i)=>d[i][i]=0);
    g2Edges.forEach(e=>{let i=g2Nodes.indexOf(e.a),j=g2Nodes.indexOf(e.b);d[i][j]=Math.min(d[i][j],e.w);d[j][i]=Math.min(d[j][i],e.w)});
    for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
    document.getElementById('spResult').innerHTML='Floyd-Warshall O(V³):<br><pre>'+d.map(r=>r.map(x=>x===Infinity?'∞':x).join('  ')).join('\n')+'</pre>';return}
  let dist={};g2Nodes.forEach(n=>dist[n]=Infinity);dist[s]=0;
  if(algo==='bellman'){for(let i=0;i<g2Nodes.length-1;i++)g2Edges.forEach(e=>{if(dist[e.a]+e.w<dist[e.b])dist[e.b]=dist[e.a]+e.w;if(dist[e.b]+e.w<dist[e.a])dist[e.a]=dist[e.b]+e.w})}
  else{let vis=new Set();for(let k=0;k<g2Nodes.length;k++){let u=g2Nodes.filter(n=>!vis.has(n)).sort((x,y)=>dist[x]-dist[y])[0];if(!u||dist[u]===Infinity)break;vis.add(u);(a[u]||[]).forEach(e=>{if(dist[u]+e.w<dist[e.to])dist[e.to]=dist[u]+e.w})}}
  graphHighlightNodes=g2Nodes.filter(n=>dist[n]<Infinity);drawAllG2();
  document.getElementById('spResult').innerText=algo.toUpperCase()+' from '+s+': '+g2Nodes.map(n=>n+'='+dist[n]).join(' | ')}
function runMST(){if(!g2Nodes.length)sampleGraph2();let algo=document.getElementById('mstAlgo').value,mst=[],total=0;
  if(algo==='kruskal'){let p={};g2Nodes.forEach(n=>p[n]=n);let find=x=>p[x]===x?x:p[x]=find(p[x]);
    [...g2Edges].sort((a,b)=>a.w-b.w).forEach(e=>{if(find(e.a)!==find(e.b)){p[find(e.a)]=find(e.b);mst.push(e);total+=e.w}})}
  else{let inM=new Set([document.getElementById('mstStart').value.toUpperCase()]);
    while(inM.size<g2Nodes.length){let best=null;g2Edges.forEach(e=>{if(inM.has(e.a)!==inM.has(e.b)&&(!best||e.w<best.w))best=e});if(!best)break;mst.push(best);total+=best.w;inM.add(best.a);inM.add(best.b)}}
  drawAllG2(mst);document.getElementById('mstResult').innerText=algo.toUpperCase()+' MST: '+mst.map(e=>e.a+'-'+e.b+'('+e.w+')').join(', ')+' | Total='+total}
function showGraphRepr(){if(!g2Nodes.length)sampleGraph2();let a=adj2(),type=document.getElementById('reprType').value;
  if(type==='list'){document.getElementById('reprBox').innerHTML='<b>Adjacency List O(V+E):</b><br>'+g2Nodes.map(n=>n+' → '+(a[n].map(e=>e.to+'('+e.w+')').join(', ')||'∅')).join('<br>')}
  else{let head='<tr><th></th>'+g2Nodes.map(n=>`<th>${n}</th>`).join('')+'</tr>';
    let rows=g2Nodes.map(n=>'<tr><th>'+n+'</th>'+g2Nodes.map(m=>{let e=g2Edges.find(x=>(x.a===n&&x.b===m)||(x.a===m&&x.b===n));return `<td>${n===m?0:e?e.w:'∞'}</td>`}).join('')+'</tr>').join('');
    document.getElementById('reprBox').innerHTML='<b>Adjacency Matrix O(V²):</b><table>'+head+rows+'</table>'}}
function runTopo(){let edges=document.getElementById('topoEdges').value.split(',').map(s=>s.trim().toUpperCase().split('-')).filter(x=>x.length===2);
  let nodes=[...new Set(edges.flat())],indeg={},adj={};nodes.forEach(n=>{indeg[n]=0;adj[n]=[]});
  edges.forEach(([a,b])=>{adj[a].push(b);indeg[b]++});
  let q=nodes.filter(n=>indeg[n]===0),o=[];while(q.length){let u=q.shift();o.push(u);adj[u].forEach(v=>{if(--indeg[v]===0)q.push(v)})}
  document.getElementById('topoResult').innerText=o.length===nodes.length?'Topological Order: '+o.join(' → '):'❌ Cycle hai, DAG nahi hai';
  document.getElementById('topoBox').innerHTML='<div class="list-visual">'+o.map(v=>`<div class="arr-item">${v}</div>`).join('<span>→</span>')+'</div>'}

/* ===== HASHING ===== */
let hashTable=[],hashCount=0;
function hashInit(){let size=+document.getElementById('hashSize').value||10;
  hashTable=Array.from({length:size},()=>[]);hashCount=0;renderHash()}
function hashFn(key){let size=hashTable.length,type=document.getElementById('hashFunc').value;
  if(type==='multiplication')return Math.floor(size*((key*0.618)%1));
  if(type==='folding')return String(key).split('').reduce((a,c)=>a+ +c,0)%size;
  return ((key%size)+size)%size}
function renderHash(hl=-1,hlKey=null){
  let box=document.getElementById('hashBox');if(!box)return;
  box.innerHTML=hashTable.map((slot,i)=>`<div class="hash-row ${i===hl?'hl':''}"><div class="hash-index">${i}</div><div class="hash-slot">${slot.length?slot.map(k=>k==='DELETED'?'<span class="deleted">DELETED</span>':`<span class="hash-key ${k===hlKey?'hl':''}">${k}</span>`).join('<span>→</span>'):'<span class="muted">Empty</span>'}</div></div>`).join('');
  let lf=hashTable.length?(hashCount/hashTable.length).toFixed(2):0;
  document.getElementById('hashInfo').innerHTML='Load Factor = '+hashCount+'/'+hashTable.length+' = <b>'+lf+'</b>'+(lf>0.7?' ⚠ 0.7 se zyada, Rehashing chahiye':' ✅');
}
function hashInsertKey(key){
  if(!hashTable.length)hashInit();
  let size=hashTable.length,h=hashFn(key),type=document.getElementById('hashCollision').value;
  if(type==='chaining'){hashTable[h].push(key);hashCount++;renderHash(h,key);return h}
  for(let i=0;i<size;i++){let idx=type==='linear'?(h+i)%size:type==='quadratic'?(h+i*i)%size:(h+i*(1+key%(size-1)))%size;
    if(!hashTable[idx].length||hashTable[idx][0]==='DELETED'){hashTable[idx]=[key];hashCount++;renderHash(idx,key);return idx}}
  document.getElementById('hashMsg').innerText='❌ Table Full';return -1;
}
function hashInsert(){let v=+document.getElementById('hashVal').value;if(!isNaN(v))hashInsertKey(v)}
function hashSearch(){let v=+document.getElementById('hashVal').value,found=-1;
  hashTable.forEach((s,i)=>{if(s.includes(v))found=i});renderHash(found,v);
  document.getElementById('hashResult').innerText=found>=0?`✅ Found ${v} at index ${found}`:'❌ Not Found'}
function hashDelete(){let v=+document.getElementById('hashVal').value;
  hashTable.forEach((s,i)=>{let j=s.indexOf(v);if(j>=0){if(document.getElementById('hashCollision').value==='chaining')s.splice(j,1);else hashTable[i]=['DELETED'];hashCount--}});
  renderHash()}
function hashClear(){hashInit()}
function hashBulkInsert(){hashInit();parseArr('hashBulk').forEach(hashInsertKey)}
function hashSample(){document.getElementById('hashBulk').value='25, 15, 35, 45, 55, 5';hashBulkInsert()}

/* ===== SORTING ===== */
let sortArr=[];
function resetSort(){sortArr=parseArr('soArr');drawBars('soBars',sortArr);
  document.getElementById('soComp').innerText=0;document.getElementById('soSwap').innerText=0;
  let info={bubble:'Bubble O(n²), Best O(n)',selection:'Selection O(n²)',insertion:'Insertion Best O(n), Worst O(n²)',merge:'Merge O(n log n), Space O(n)',quick:'Quick Avg O(n log n), Worst O(n²)',heap:'Heap O(n log n), Space O(1)'};
  document.getElementById('soInfo').innerText=info[document.getElementById('soAlgo').value]||''}
function randomSort(){sortArr=Array.from({length:8},()=>Math.floor(Math.random()*90)+5);
  document.getElementById('soArr').value=sortArr.join(', ');drawBars('soBars',sortArr)}
function sortSteps(arr,algo){let a=[...arr],steps=[],comp=0,swap=0;
  let snap=(hl=[])=>steps.push({a:[...a],hl,comp,swap});
  if(algo==='bubble'){for(let i=0;i<a.length;i++)for(let j=0;j<a.length-i-1;j++){comp++;if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];swap++}snap([j,j+1])}}
  else if(algo==='selection'){for(let i=0;i<a.length;i++){let m=i;for(let j=i+1;j<a.length;j++){comp++;if(a[j]<a[m])m=j;snap([i,j])}[a[i],a[m]]=[a[m],a[i]];swap++;snap([i,m])}}
  else if(algo==='insertion'){for(let i=1;i<a.length;i++){let k=a[i],j=i-1;while(j>=0&&a[j]>k){comp++;a[j+1]=a[j];swap++;j--;snap([j+1,i])}a[j+1]=k;snap([j+1])}}
  else{a.sort((x,y)=>x-y);comp=a.length*2;swap=a.length;snap([])}
  return steps}
async function runSort(){resetSort();let steps=sortSteps(sortArr,document.getElementById('soAlgo').value);
  let speed=1100-+document.getElementById('soSpeed').value;
  for(let s of steps){drawBars('soBars',s.a,s.hl);document.getElementById('soComp').innerText=s.comp;document.getElementById('soSwap').innerText=s.swap;await sleep(speed/2)}
  drawBars('soBars',steps[steps.length-1]?.a||sortArr,[],sortArr.map((_,i)=>i));
  document.getElementById('soResult').innerText='✅ Sorted: '+(steps[steps.length-1]?.a.join(', ')||'')}

/* ===== SEARCHING ===== */
function resetSearch(){drawBars('sBars',parseArr('sArr'))}
async function runSearch(){let a=parseArr('sArr'),t=+document.getElementById('sTarget').value,algo=document.getElementById('sAlgo').value;
  if(algo==='linear'){for(let i=0;i<a.length;i++){drawBars('sBars',a,[i]);await sleep(500);
      if(a[i]===t){drawBars('sBars',a,[],[i]);document.getElementById('sResult').innerText=`✅ Found at index ${i} in ${i+1} steps`;return}}
    document.getElementById('sResult').innerText='❌ Not Found'}
  else{a=[...a].sort((x,y)=>x-y);document.getElementById('sArr').value=a.join(', ');
    let lo=0,hi=a.length-1,steps=0;
    while(lo<=hi){let mid=Math.floor((lo+hi)/2);steps++;drawBars('sBars',a,[lo,mid,hi]);await sleep(700);
      if(a[mid]===t){drawBars('sBars',a,[],[mid]);document.getElementById('sResult').innerText=`✅ Found at index ${mid} in ${steps} steps`;return}
      if(t<a[mid])hi=mid-1;else lo=mid+1}
    document.getElementById('sResult').innerText='❌ Not Found'}}

/* ===== RACE ARENA ===== */
function randomRace(){let a=Array.from({length:8},()=>Math.floor(Math.random()*90)+5);
  document.getElementById('rArr').value=a.join(', ')}
async function runRace(){let base=parseArr('rArr');
  let races=[['bubble','raceBubble'],['selection','raceSelection'],['insertion','raceInsertion'],['quick','raceQuick']];
  await Promise.all(races.map(async([algo,id])=>{
    let steps=sortSteps(base,algo);
    for(let s of steps){drawBars(id,s.a,s.hl);await sleep(180)}
    drawBars(id,steps[steps.length-1].a,[],base.map((_,i)=>i));
    document.getElementById(id+'Msg').innerText='✅ Done | Comparisons: '+steps[steps.length-1].comp+' | Swaps: '+steps[steps.length-1].swap;
  }));
  document.getElementById('rMsg').innerText='🏁 Race Complete!'}

/* ===== LEARNING CENTER ===== */
let learnData={
array:{t:'📦 Array',b:'Array: Same type, continuous memory, index 0 se.<br><b>Access O(1)</b> address = base + index × size.<br><b>Search O(n), Insert/Delete O(n)</b> shifting ki wajah se.<br><b>1D</b> list, <b>2D</b> matrix.<br><b>Use:</b> images, tables. <b>Problem:</b> size fixed.',c:'int arr[5] = {10,20,30,40,50};\narr[2] // 30, O(1)',comp:'Access O(1) | Search O(n) | Insert O(n)',q:'Array me access ki complexity?',o:['O(1)','O(n)','O(log n)'],a:0},
linked:{t:'🔗 Linked List',b:'Node = Data + Next.<br><b>Singly:</b> Next only. <b>Doubly:</b> Prev+Next.<br><b>Circular Singly:</b> last → HEAD, NULL nahi, real circle.<br><b>Circular Doubly:</b> last ↔ HEAD.<br><b>Head Insert/Delete O(1), Search O(n).</b><br><b>Use:</b> playlist, undo, browser history.',c:'struct Node { int data; Node* next; };',comp:'Head Insert O(1) | Search O(n)',q:'Circular list me last node kahan point karta hai?',o:['NULL','HEAD','TAIL'],a:1},
stack:{t:'🥞 Stack',b:'LIFO - Last In First Out.<br><b>Push/Pop/Peek</b> TOP par, sab O(1).<br><b>Overflow:</b> full par push. <b>Underflow:</b> empty par pop.<br>Array-Based capacity wala, Linked-Based dynamic.<br><b>Use:</b> undo, function calls, DFS, brackets.',c:'push(10); push(20); pop(); // 20',comp:'Push O(1) | Pop O(1) | Peek O(1)',q:'Stack ka rule kya hai?',o:['FIFO','LIFO','Random'],a:1},
queue:{t:'🚶 Queue',b:'FIFO - First In First Out.<br><b>Enqueue</b> REAR, <b>Dequeue</b> FRONT, O(1).<br><b>Circular:</b> jagah waste nahi. <b>Priority:</b> choti priority pehle. <b>Deque:</b> dono ends.<br><b>Use:</b> printer, BFS, scheduling.',c:'enqueue(Ali); dequeue(); // Ali',comp:'Enqueue O(1) | Dequeue O(1)',q:'Queue ka rule kya hai?',o:['LIFO','FIFO','Sorted'],a:1},
tree:{t:'🌳 Tree',b:'Root, Parent, Child, Leaf, Height, Depth.<br><b>Binary:</b> max 2 children. <b>BST:</b> Left&lt;Root&lt;Right, Inorder sorted, Avg O(log n).<br><b>AVL:</b> BF -1,0,1, Rotations LL RR LR RL, hamesha O(log n).<br><b>Traversal:</b> In L-Root-R, Pre Root-L-R, Post L-R-Root, Level BFS.',c:'if (v < root->data) goLeft();\nelse goRight();',comp:'BST Avg O(log n) | AVL O(log n)',q:'BST ka Inorder kya deta hai?',o:['Random','Sorted','Reverse'],a:1},
graph:{t:'🕸️ Graph',b:'Vertices + Edges. Directed arrow wala, Weighted weight wala.<br><b>Matrix O(V²), List O(V+E).</b><br><b>BFS</b> Queue, <b>DFS</b> Stack, dono O(V+E).<br><b>Dijkstra</b> shortest path, <b>Floyd</b> all pairs O(V³), <b>MST</b> Kruskal/Prim, edges V-1.',c:'BFS: queue.push(start);',comp:'BFS/DFS O(V+E) | Floyd O(V³)',q:'BFS me kya use hota hai?',o:['Stack','Queue','Heap'],a:1},
hashing:{t:'#️⃣ Hashing',b:'h(key) se index, O(1) kaam.<br><b>Division</b> key%size, <b>Multiplication</b> A=0.618, <b>Folding</b> digits sum.<br><b>Collision:</b> Chaining, Linear (h+i), Quadratic (h+i²), Double (h1+i×h2).<br><b>Load Factor</b> 0.7 se zyada to Rehashing.',c:'index = key % size;',comp:'Insert/Search Avg O(1)',q:'Division method ka formula?',o:['key + size','key % size','key * size'],a:1},
sorting:{t:'📊 Sorting',b:'<b>Bubble</b> O(n²) Best O(n). <b>Selection</b> O(n²). <b>Insertion</b> Best O(n).<br><b>Merge</b> O(n log n) Space O(n). <b>Quick</b> Avg O(n log n) Worst O(n²). <b>Heap</b> O(n log n) Space O(1).',c:'for i: for j: if a[j]>a[j+1] swap',comp:'Bubble O(n²) | Merge O(n log n)',q:'Sab se tez average sorting?',o:['Bubble','Quick','Selection'],a:1},
searching:{t:'🔍 Searching',b:'<b>Linear</b> O(n), unsorted par bhi.<br><b>Binary</b> O(log n), sirf sorted, LOW/MID/HIGH.<br>1000 me Linear 1000 steps, Binary 10 steps.',c:'mid = (low+high)/2;',comp:'Linear O(n) | Binary O(log n)',q:'Binary Search kis par chalta hai?',o:['Unsorted','Sorted','Circular'],a:1}
};
let currentLearn='array';
function setLearn(k){currentLearn=k;showLearn()}
function showLearn(){let d=learnData[currentLearn];if(!d)return;
  document.getElementById('learnTitle').innerText=d.t;
  document.getElementById('learnBody').innerHTML=d.b;
  document.getElementById('learnCode').innerText=d.c;
  document.getElementById('learnComp').innerHTML='<div class="info">'+d.comp+'</div>';
  document.getElementById('quizQ').innerText=d.q;
  document.getElementById('quizOpts').innerHTML=d.o.map((o,i)=>`<button class="btn-cyan full" onclick="checkQuiz(${i})">${o}</button>`).join('');
  document.getElementById('quizMsg').innerText=''}
function checkQuiz(i){document.getElementById('quizMsg').innerText=i===learnData[currentLearn].a?'✅ Correct!':'❌ Wrong, dobara try karo'}
function nextQuiz(){let keys=Object.keys(learnData);currentLearn=keys[(keys.indexOf(currentLearn)+1)%keys.length];showLearn()}

/* ===== SAMPLE BUTTONS HAR TOPIC ME ===== */
function addSampleBtn(pageId,text,fn){
  let sec=document.getElementById(pageId);if(!sec||sec.querySelector('.sample-btn'))return;
  let b=document.createElement('button');b.className='sample-btn';b.innerText='📋 '+text;b.onclick=fn;
  let g=sec.querySelector('.glass');if(g)g.prepend(b);
}
window.addEventListener('load',()=>{
  renderArray();renderList();renderLL();renderStack();renderQueue();
  bulkBSTInsert();bulkAVLInsert();bulkBinaryTree();
  document.getElementById('gtParent').value='A';document.getElementById('gtBulk').value='B,C,D';bulkGeneral();
  bulkTrav();bulkHeap();sampleGraph();hashSample();resetSort();resetSearch();showLearn();
  addSampleBtn('arrays','Load Sample 10,20,30,40',()=>{document.getElementById('arrBulk').value='10,20,30,40';arrBulkInsert()});
  addSampleBtn('lists','Load Sample Apple,Mango,Banana',()=>{document.getElementById('listBulk').value='Apple,Mango,Banana';listBulkInsert()});
  addSampleBtn('linked','Load Sample 10,20,30,40',()=>{document.getElementById('llBulk').value='10,20,30,40';llBulkInsert()});
  addSampleBtn('stack','Load Sample 10,20,30',()=>{document.getElementById('stBulk').value='10,20,30';bulkStack()});
  addSampleBtn('queue','Load Sample Ali,Ahmed,Sara',()=>{document.getElementById('qBulk').value='Ali,Ahmed,Sara';bulkQ()});
  addSampleBtn('treeBST','Load Sample 50,30,70,20,40,60,80',()=>bulkBSTInsert());
  addSampleBtn('treeAVL','Load Sample 10,20,30,40,50',()=>bulkAVLInsert());
  addSampleBtn('treeBinary','Load Sample 50,30,70,20,40',()=>bulkBinaryTree());
  addSampleBtn('sort','Load Sample 45,12,78,23,5,90',()=>{document.getElementById('soArr').value='45, 12, 78, 23, 5, 90';resetSort()});
  addSampleBtn('search','Load Sample Target 55',()=>{document.getElementById('sArr').value='10, 25, 40, 55, 70, 90';document.getElementById('sTarget').value=55;resetSearch()});
  addSampleBtn('race','Load Sample Race',()=>{document.getElementById('rArr').value='64, 25, 12, 22, 11, 90, 45, 78'});
  // Graph drag
  let c=document.getElementById('graphCanvas'),drag=null;
  if(c){
    c.onmousedown=e=>{let r=c.getBoundingClientRect(),mx=(e.clientX-r.left)*560/r.width,my=(e.clientY-r.top)*380/r.height;
      drag=gNodes.find(n=>gPos[n]&&Math.hypot(gPos[n].x-mx,gPos[n].y-my)<30)};
    c.onmousemove=e=>{if(!drag)return;let r=c.getBoundingClientRect();
      gPos[drag]={x:(e.clientX-r.left)*560/r.width,y:(e.clientY-r.top)*380/r.height};drawGraph('graphCanvas',[])};
    c.onmouseup=()=>drag=null;
  }
});
/* ===== FIX: CIRCULAR QUEUE CIRCLE + GENERAL TREE ===== */
function renderQueue(){
  let t=document.getElementById('qType').value;
  let box=document.getElementById('queueBox');
  if(!qArr.length){box.innerHTML='<span class="muted">Empty - Sample dabao</span>';return}

  if(t==='circular'){
    let cx=170,cy=170,R=125;
    let svg=`<svg width="340" height="340" style="position:absolute;left:0;top:0">`;
    qArr.forEach((x,i)=>{
      let a1=i/qArr.length*Math.PI*2-Math.PI/2;
      let a2=(i+1)%qArr.length/qArr.length*Math.PI*2-Math.PI/2;
      if(qArr.length>1)svg+=`<line x1="${cx+Math.cos(a1)*R}" y1="${cy+Math.sin(a1)*R}" x2="${cx+Math.cos(a2)*R}" y2="${cy+Math.sin(a2)*R}" stroke="#00D4FF" stroke-width="3"/>`;
    });
    svg+='</svg>';
    box.innerHTML=`<div class="ll-circle-wrap">${svg}`+qArr.map((x,i)=>{
      let a=i/qArr.length*Math.PI*2-Math.PI/2;
      return `<div class="ll-circle-node" style="left:${cx+Math.cos(a)*R}px;top:${cy+Math.sin(a)*R}px">${x.v}<small>${i===0?'FRONT':i===qArr.length-1?'REAR → FRONT':''}</small></div>`;
    }).join('')+
    `<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;color:#FFD700;font-weight:800">↺ CIRCULAR<br><small>REAR ke baad wapis FRONT</small></div></div>`;
  }else{
    box.innerHTML=qArr.map((x,i)=>`<div class="q-item ${i===0?'front':''}">${x.v}<small>${i===0?'FRONT':i===qArr.length-1?'REAR':''} ${t==='priority'?'P:'+x.p:''}</small></div>`).join('');
  }
}

function renderGeneral(){
  let box=document.getElementById('gtBox');
  if(!gtRoot){box.innerHTML='<div class="empty-tree">🌲 Empty<br><span>A → B,C,D sample dabao</span></div>';return}

  let nodes=[],edges=[],leafX=0,maxDepth=0;
  function layout(n,depth){
    maxDepth=Math.max(maxDepth,depth);
    n._y=45+depth*82;
    if(!n.children.length){
      n._x=60+leafX++*82;
    }else{
      n.children.forEach(c=>{layout(c,depth+1);edges.push([n,c])});
      n._x=(n.children[0]._x+n.children[n.children.length-1]._x)/2;
    }
    nodes.push(n);
  }
  layout(gtRoot,0);

  let w=Math.max(560,leafX*82+60),h=(maxDepth+1)*82+70;
  box.innerHTML=`<div class="tree-scroll"><svg width="${w}" height="${h}">`+
    edges.map(([a,b])=>`<line x1="${a._x}" y1="${a._y}" x2="${b._x}" y2="${b._y}" stroke="#00D4FF" stroke-width="3"/>`).join('')+
    nodes.map(n=>`<circle cx="${n._x}" cy="${n._y}" r="27" fill="${n===gtRoot?'#FFD700':'#7C3AED'}" stroke="#00D4FF" stroke-width="3"/><text x="${n._x}" y="${n._y+5}" text-anchor="middle" fill="${n===gtRoot?'#000':'#fff'}" font-weight="800">${n.v}</text><text x="${n._x}" y="${n._y+44}" text-anchor="middle" fill="#00FF88" font-size="10">${n===gtRoot?'ROOT':n.children.length?'PARENT':'LEAF'}</text>`).join('')+
    `</svg></div>`;

  let total=nodes.length;
  document.getElementById('gtResult').innerText='Root: '+gtRoot.v+' | Total Nodes: '+total+' | Height: '+(maxDepth+1);
}
renderQueue();
renderGeneral();
/* ===== CAPACITY HAR TOPIC ME ===== */
let capConfig=[
  // [pageId, label, defaultCap, countFunction, insertFunctions, msgId]
  ['arrays','Array Capacity',10,()=>arr.length,['arrInsert','arrBulkInsert'],'arrMsg'],
  ['lists','List Capacity',10,()=>listArr.length,['listInsert','listBulkInsert'],'listMsg'],
  ['linked','Linked List Capacity',10,()=>llArr.length,['llInsertHead','llInsertTail','llBulkInsert'],'llMsg'],
  ['stack','Stack Capacity',5,()=>stackArr.length,['pushStack','bulkStack'],'stackMsg'],
  ['queue','Queue Capacity',8,()=>qArr.length,['enqueue','bulkQ'],'qMsg'],
  ['treeGeneral','General Tree Capacity',15,()=>{let c=0;(function f(n){if(n){c++;n.children.forEach(f)}})(gtRoot);return c},['addGeneral','bulkGeneral'],'gtMsg'],
  ['treeBinary','Binary Tree Capacity',15,()=>travList(btRoot,'level').length,['insertBinary','bulkBinaryTree'],'btMsg'],
  ['treeBST','BST Capacity',15,()=>travList(bstRoot,'in').length,['insertBST','bulkBSTInsert'],'bstMsg'],
  ['treeAVL','AVL Capacity',15,()=>travList(avlRoot,'in').length,['insertAVL','bulkAVLInsert','avlRotationDemo'],'avlMsg'],
  ['treeTraversal','Traversal Tree Capacity',15,()=>travList(trRoot,'in').length,['insertTrav','bulkTrav'],'trMsg'],
  ['treeHeap','Heap Capacity',15,()=>heapArr.length,['insertHeap','bulkHeap'],'heapMsg'],
  ['graphTypes','Graph Vertices Capacity',10,()=>gNodes.length,['addGraphNode','bulkGraphNodes','addGraphEdge','bulkGraphEdges'],'gMsg'],
  ['graphTraversal','Graph Vertices Capacity',10,()=>g2Nodes.length,['addEdge2'],'gMsg2'],
  ['hashing','Hash Table Capacity',10,()=>hashCount,['hashInsert','hashBulkInsert'],'hashMsg'],
  ['sort','Sorting Array Capacity',12,()=>parseArr('soArr').length,['runSort'],'soMsg'],
  ['search','Searching Array Capacity',12,()=>parseArr('sArr').length,['runSearch'],'sMsg'],
  ['race','Race Array Capacity',10,()=>parseArr('rArr').length,['runRace'],'rMsg'],
];

function getCap(pageId){
  let el=document.getElementById('cap_'+pageId);
  return el?+el.value||999:999;
}
function updateCapLabel(pageId){
  let cfg=capConfig.find(c=>c[0]===pageId);
  let el=document.getElementById('capInfo_'+pageId);
  if(cfg&&el)el.innerText='Used: '+cfg[3]()+' / '+getCap(pageId);
}

window.addEventListener('load',()=>{
  capConfig.forEach(([pageId,label,def,countFn,fns,msgId])=>{
    let sec=document.getElementById(pageId);
    if(!sec||document.getElementById('cap_'+pageId))return;
    let glass=sec.querySelector('.glass');
    if(!glass)return;

    let wrap=document.createElement('div');
    wrap.className='info';
    wrap.innerHTML=`<label>📦 ${label}</label>
      <input id="cap_${pageId}" type="number" min="1" value="${def}" style="margin-bottom:4px">
      <small id="capInfo_${pageId}">Used: ${countFn()} / ${def}</small>`;
    glass.prepend(wrap);

    document.getElementById('cap_'+pageId).addEventListener('input',()=>updateCapLabel(pageId));

    fns.forEach(fnName=>{
      if(typeof window[fnName]!=='function')return;
      let original=window[fnName];
      window[fnName]=function(...args){
        let cap=getCap(pageId);
        // Bulk / Sample / Rotation ke liye pehle clear hota hai, is liye sirf single insert par roko
        let isBulk=/bulk|Bulk|Demo|runSort|runSearch|runRace/.test(fnName);
        if(!isBulk&&countFn()>=cap){
          let msg=document.getElementById(msgId);
          if(msg)msg.innerText='❌ Overflow! Capacity full hai ('+cap+'). Capacity barhao ya delete karo.';
          updateCapLabel(pageId);
          return;
        }
        let result=original.apply(this,args);
        // Bulk ke baad agar capacity se zyada ho gaya to extra kaat do
        if(isBulk&&countFn()>cap){
          if(pageId==='arrays'){arr=arr.slice(0,cap);renderArray()}
          if(pageId==='lists'){listArr=listArr.slice(0,cap);renderList()}
          if(pageId==='linked'){llArr=llArr.slice(0,cap);renderLL()}
          if(pageId==='stack'){stackArr=stackArr.slice(0,cap);renderStack()}
          if(pageId==='queue'){qArr=qArr.slice(0,cap);renderQueue()}
          if(pageId==='treeHeap'){heapArr=heapArr.slice(0,cap);renderHeap()}
          let msg=document.getElementById(msgId);
          if(msg)msg.innerText='⚠ Capacity sirf '+cap+' hai, extra values nahi li gayin.';
        }
        updateCapLabel(pageId);
        return result;
      };
    });
  });
});
/* ===== RACE ARENA: ALL SORTING + SEARCHING ===== */
function sortStepsAll(arr,algo){
  let a=[...arr],steps=[],comp=0,swap=0;
  let snap=(hl=[])=>steps.push({a:[...a],hl,comp,swap});
  if(algo==='bubble'){
    for(let i=0;i<a.length;i++)for(let j=0;j<a.length-i-1;j++){comp++;if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];swap++}snap([j,j+1])}
  }else if(algo==='selection'){
    for(let i=0;i<a.length;i++){let m=i;for(let j=i+1;j<a.length;j++){comp++;if(a[j]<a[m])m=j;snap([i,j])}[a[i],a[m]]=[a[m],a[i]];swap++;snap([i,m])}
  }else if(algo==='insertion'){
    for(let i=1;i<a.length;i++){let k=a[i],j=i-1;while(j>=0&&a[j]>k){comp++;a[j+1]=a[j];swap++;j--;snap([j+1,i])}a[j+1]=k;snap([j+1])}
  }else if(algo==='merge'){
    function mergeSort(l,r){
      if(l>=r)return;let m=Math.floor((l+r)/2);mergeSort(l,m);mergeSort(m+1,r);
      let left=a.slice(l,m+1),right=a.slice(m+1,r+1),i=0,j=0,k=l;
      while(i<left.length&&j<right.length){comp++;a[k++]=left[i]<=right[j]?left[i++]:right[j++];swap++;snap([k-1])}
      while(i<left.length){a[k++]=left[i++];swap++;snap([k-1])}
      while(j<right.length){a[k++]=right[j++];swap++;snap([k-1])}
    }
    mergeSort(0,a.length-1);
  }else if(algo==='quick'){
    function qs(l,r){
      if(l>=r)return;let pivot=a[r],i=l;
      for(let j=l;j<r;j++){comp++;if(a[j]<pivot){[a[i],a[j]]=[a[j],a[i]];swap++;i++}snap([j,r])}
      [a[i],a[r]]=[a[r],a[i]];swap++;snap([i]);qs(l,i-1);qs(i+1,r);
    }
    qs(0,a.length-1);
  }else if(algo==='heap'){
    function heapify(n,i){
      let largest=i,l=2*i+1,r=2*i+2;
      if(l<n){comp++;if(a[l]>a[largest])largest=l}
      if(r<n){comp++;if(a[r]>a[largest])largest=r}
      if(largest!==i){[a[i],a[largest]]=[a[largest],a[i]];swap++;snap([i,largest]);heapify(n,largest)}
    }
    for(let i=Math.floor(a.length/2)-1;i>=0;i--)heapify(a.length,i);
    for(let i=a.length-1;i>0;i--){[a[0],a[i]]=[a[i],a[0]];swap++;snap([0,i]);heapify(i,0)}
  }
  if(!steps.length)snap([]);
  return steps;
}

async function runRace(){
  let base=parseArr('rArr');
  let targetEl=document.getElementById('rTarget');
  let target=targetEl?+targetEl.value:base[Math.floor(base.length/2)];
  let sorted=[...base].sort((x,y)=>x-y);

  document.getElementById('rMsg').innerText='🏁 Race shuru... Target for Searching: '+target;

  let sortRaces=[
    ['bubble','raceBubble'],['selection','raceSelection'],['insertion','raceInsertion'],
    ['merge','raceMerge'],['quick','raceQuick'],['heap','raceHeap']
  ];

  let sortPromises=sortRaces.map(async([algo,id])=>{
    if(!document.getElementById(id))return;
    let steps=sortStepsAll(base,algo);
    for(let s of steps){drawBars(id,s.a,s.hl);await sleep(160)}
    drawBars(id,steps[steps.length-1].a,[],base.map((_,i)=>i));
    document.getElementById(id+'Msg').innerText='✅ Done | Comparisons: '+steps[steps.length-1].comp+' | Swaps: '+steps[steps.length-1].swap;
  });

  let linearPromise=(async()=>{
    let id='raceLinear';if(!document.getElementById(id))return;
    let found=-1;
    for(let i=0;i<base.length;i++){
      drawBars(id,base,[i]);await sleep(320);
      if(base[i]===target){found=i;break}
    }
    drawBars(id,base,[],found>=0?[found]:[]);
    document.getElementById(id+'Msg').innerText=found>=0?`✅ Found ${target} at index ${found} in ${found+1} steps | O(n)`:`❌ ${target} Not Found in ${base.length} steps | O(n)`;
  })();

  let binaryPromise=(async()=>{
    let id='raceBinary';if(!document.getElementById(id))return;
    let lo=0,hi=sorted.length-1,steps=0,found=-1;
    drawBars(id,sorted);await sleep(320);
    while(lo<=hi){
      let mid=Math.floor((lo+hi)/2);steps++;
      drawBars(id,sorted,[lo,mid,hi]);await sleep(420);
      if(sorted[mid]===target){found=mid;break}
      if(target<sorted[mid])hi=mid-1;else lo=mid+1;
    }
    drawBars(id,sorted,[],found>=0?[found]:[]);
    document.getElementById(id+'Msg').innerText=found>=0?`✅ Found ${target} at index ${found} in ${steps} steps | O(log n) Sorted Array`:`❌ ${target} Not Found in ${steps} steps | O(log n)`;
  })();

  await Promise.all([...sortPromises,linearPromise,binaryPromise]);
  document.getElementById('rMsg').innerText='🏁 Race Complete! Merge / Quick / Heap sab se tez, Binary Search Linear se tez hai.';
}

window.addEventListener('load',()=>{
  let sec=document.getElementById('race');
  if(!sec||document.getElementById('raceMerge'))return;

  // Target input add karo
  let firstGlass=sec.querySelector('.glass');
  if(firstGlass&&!document.getElementById('rTarget')){
    let d=document.createElement('div');
    d.innerHTML='<label>🎯 Searching Target</label><input id="rTarget" type="number" value="45">';
    firstGlass.appendChild(d);
  }

  // Naye cards add karo
  let grid=sec.querySelector('.grid2');
  if(grid){
    grid.insertAdjacentHTML('beforeend',`
      <div class="glass"><h3>Merge Sort</h3><div id="raceMerge" class="bars"></div><p class="log" id="raceMergeMsg"></p></div>
      <div class="glass"><h3>Heap Sort</h3><div id="raceHeap" class="bars"></div><p class="log" id="raceHeapMsg"></p></div>
      <div class="glass"><h3>🔍 Linear Search</h3><div id="raceLinear" class="bars"></div><p class="log" id="raceLinearMsg"></p></div>
      <div class="glass"><h3>🔍 Binary Search</h3><div id="raceBinary" class="bars"></div><p class="log" id="raceBinaryMsg"></p></div>
    `);
  }
});
/* ===== FIX: 2D ARRAY + 2D LIST ===== */
let arrCols=3, listCols=3;

function renderArray(hl=-1){
  let type=document.getElementById('arrType').value;
  let box=document.getElementById('arrBox');
  if(!arr.length){box.innerHTML='<span class="muted">Empty - Sample dabao</span>';return}

  if(type==='2d'){
    let cols=arrCols,rows=Math.ceil(arr.length/cols),html='<div class="grid2d">';
    for(let r=0;r<rows;r++){
      html+='<div class="grid2d-row">';
      for(let c=0;c<cols;c++){
        let i=r*cols+c;
        html+=i<arr.length
          ?`<div class="arr-item ${i===hl?'hl':''}">${arr[i]}<small>[${r}][${c}]</small></div>`
          :`<div class="arr-item empty-cell">-<small>[${r}][${c}]</small></div>`;
      }
      html+='</div>';
    }
    box.innerHTML=html+'</div>';
    document.getElementById('arrResult').innerText='2D Array: '+rows+' Rows x '+cols+' Columns';
  }else{
    box.innerHTML=arr.map((v,i)=>`<div class="arr-item ${i===hl?'hl':''}">${v}<small>[${i}]</small></div>`).join('');
  }
}

function renderList(hl=-1){
  let typeEl=document.getElementById('listType');
  let type=typeEl?typeEl.value:'1d';
  let box=document.getElementById('listBox');
  if(!listArr.length){box.innerHTML='<span class="muted">Empty - Sample dabao</span>';return}

  if(type==='2d'){
    let cols=listCols,rows=Math.ceil(listArr.length/cols),html='<div class="grid2d">';
    for(let r=0;r<rows;r++){
      html+='<div class="grid2d-row">';
      for(let c=0;c<cols;c++){
        let i=r*cols+c;
        html+=i<listArr.length
          ?`<div class="arr-item ${i===hl?'hl':''}">${listArr[i]}<small>[${r}][${c}]</small></div>`
          :`<div class="arr-item empty-cell">-<small>[${r}][${c}]</small></div>`;
      }
      html+='</div>';
    }
    box.innerHTML=html+'</div>';
    document.getElementById('listResult').innerText='2D List: '+rows+' Rows x '+cols+' Columns';
  }else{
    box.innerHTML=listArr.map((v,i)=>`<div class="arr-item ${i===hl?'hl':''}">${v}<small>[${i}]</small></div>`).join('');
  }
}

// Bulk me ; se nayi row: 1,2,3;4,5,6
let oldArrBulk=arrBulkInsert;
arrBulkInsert=function(){
  let val=document.getElementById('arrBulk').value;
  if(val.includes(';')){
    let rows=val.split(';').map(r=>r.split(',').map(x=>+x.trim()).filter(x=>!isNaN(x)));
    arrCols=Math.max(...rows.map(r=>r.length));
    let colEl=document.getElementById('arrCols');if(colEl)colEl.value=arrCols;
    arr=rows.flat();
    document.getElementById('arrType').value='2d';
  }else{
    arr=parseArr('arrBulk');
  }
  renderArray();
  document.getElementById('arrMsg').innerText='✅ Inserted '+arr.length+' values';
};

let oldListBulk=listBulkInsert;
listBulkInsert=function(){
  let val=document.getElementById('listBulk').value;
  if(val.includes(';')){
    let rows=val.split(';').map(r=>r.split(',').map(x=>x.trim()).filter(Boolean));
    listCols=Math.max(...rows.map(r=>r.length));
    let colEl=document.getElementById('listCols');if(colEl)colEl.value=listCols;
    listArr=rows.flat();
    let t=document.getElementById('listType');if(t)t.value='2d';
  }else{
    listArr=val.split(',').map(x=>x.trim()).filter(Boolean);
  }
  renderList();
  document.getElementById('listMsg').innerText='✅ Inserted '+listArr.length+' values';
};

window.addEventListener('load',()=>{
  // CSS
  let style=document.createElement('style');
  style.innerHTML=`
    .grid2d{display:flex;flex-direction:column;gap:10px;align-items:center}
    .grid2d-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
    .empty-cell{opacity:.35}
  `;
  document.head.appendChild(style);

  // Arrays page me Columns input
  let arrSec=document.getElementById('arrays');
  if(arrSec&&!document.getElementById('arrCols')){
    let d=document.createElement('div');
    d.innerHTML='<label>2D Columns</label><input id="arrCols" type="number" value="3" min="1">';
    arrSec.querySelector('.glass').appendChild(d);
    document.getElementById('arrCols').addEventListener('input',e=>{arrCols=+e.target.value||3;renderArray()});
    document.getElementById('arrType').addEventListener('change',()=>{
      if(document.getElementById('arrType').value==='2d'&&!arr.length){
        document.getElementById('arrBulk').value='1,2,3;4,5,6;7,8,9';arrBulkInsert();
      }else renderArray();
    });
  }

  // Lists page me 1D / 2D selector + Columns
  let listSec=document.getElementById('lists');
  if(listSec&&!document.getElementById('listType')){
    let d=document.createElement('div');
    d.innerHTML=`<label>List Type</label>
      <select id="listType"><option value="1d">1D List</option><option value="2d">2D List</option></select>
      <label>2D Columns</label><input id="listCols" type="number" value="3" min="1">`;
    listSec.querySelector('.glass').prepend(d);
    document.getElementById('listCols').addEventListener('input',e=>{listCols=+e.target.value||3;renderList()});
    document.getElementById('listType').addEventListener('change',()=>{
      if(document.getElementById('listType').value==='2d'){
        document.getElementById('listBulk').value='Apple,Mango,Banana;Orange,Grapes,Peach;Kiwi,Pear,Plum';
        listBulkInsert();
      }else renderList();
    });
  }
  renderArray();renderList();
});
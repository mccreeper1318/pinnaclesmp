function art(k){
 if(['grass','book','cup'].includes(k))return item(k)
 const ink='#101623',w='#f2fbff',b='#57e3f9',g='#ffc34c'
 let parts=''
 function rect(x,y,a,h,c){parts+='<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+h+'" fill="'+c+'"/>'}
 function path(d,c){parts+='<path d="'+d+'" fill="'+c+'"/>'}
 function box(x,y,a,h,c){rect(x,y,a,h,ink);rect(x+1,y+1,a-2,h-2,c)}
 function ring(x,y,r,c){for(let i=-r;i<=r;i++){let m=Math.round(Math.sqrt(r*r-i*i));rect(x-m,y+i,m*2+1,1,c)}}
 if(k==='chest'){
  path('M1 6 9 2 19 6V17L10 21 1 17Z',ink)
  path('M2 6 9 3 18 6 10 10Z',g)
  path('M2 7 10 11V20L2 16Z','#cf701f')
  path('M10 11 18 7V16L10 20Z','#9e521c')
  path('M2 7 10 11V13L2 9ZM3 12 9 15V18L3 15Z','#f7a02e')
  path('M1 9 10 13 19 9V10L10 14 1 10Z',ink)
  box(4,10,4,6,'#a5adbc');rect(5,11,1,3,w)
 }else if(k==='shield'){
  path('M1 4H5V3H8V2H13V3H16V4H20V12H19V15H17V17H15V19H13V20H8V19H6V17H4V15H2V12H1Z',ink)
  path('M2 5H6V4H9V3H12V4H15V5H19V12H18V14H16V16H14V18H12V19H9V18H7V16H5V14H3V12H2Z','#95b8d8')
  path('M2 5H6V4H9V3H11V18H9V17H7V15H5V13H3V11H2Z',w)
  path('M4 7H7V6H10V5H11V6H14V7H17V11H16V13H14V15H12V16H9V15H7V13H5V11H4Z','#1765a6')
  path('M4 7H7V6H10V5H11V16H9V15H7V13H5V11H4Z','#38c9ef')
  rect(6,8,2,2,'#a4fbff')
 }else if(k==='mic'){
  box(8,15,5,5,'#8b9caf');box(5,18,11,3,'#adbed1')
  box(6,1,9,13,'#16ad93');rect(7,3,2,8,'#66f5c3');rect(8,2,5,2,'#9effd4')
  for(let i=0;i<3;i++)rect(10,5+i*2,4,1,'#126865')
  path('M3 9H5V13H7V14H14V13H16V9H18V14H16V16H5V14H3Z','#d9e8f4')
 }else if(k==='graph'){
  for(const [x,y,c] of [[1,11,'#57c3ff'],[8,7,'#81de95'],[15,2,g]]){box(x,y,6,19-y,c);rect(x+1,y+1,1,17-y,w);rect(x+2,y+1,3,1,'#ffffff90');rect(x+4,y+2,1,16-y,'#0003')}
 }else if(k==='clock'||k==='eye'){
  let eye=k==='eye';ring(10,10,9,ink);ring(10,10,8,eye?'#29948b':'#c97b20');ring(10,10,7,eye?'#61dbc7':g);ring(10,10,5,ink)
  if(eye){ring(10,10,4,'#313682');ring(10,10,2,'#27133a');rect(7,7,3,3,w)}
  else{ring(10,10,4,'#2857a2');rect(9,6,2,6,w);rect(10,10,4,2,w);rect(5,4,3,2,'#fff5aa')}
 }else if(k==='map'||k==='paper'){
  box(2,3,17,15,'#edd49d');rect(3,4,14,12,'#fff0bd');box(1,2,18,4,'#ffe0a7');box(2,15,18,4,'#dfa461')
  if(k==='map'){path('M4 6H11V9H15V13H9V15H4Z','#85c569');path('M13 6H17V11H14V9H13ZM4 12H7V15H4Z','#69bfea');for(let i=0;i<5;i++){rect(9+i,9+i,1,1,'#cc4243');rect(9+i,13-i,1,1,'#cc4243')}}
  else{for(let i=0;i<3;i++)rect(5,7+i*3,10-i,1,'#97633c')}
 }else if(k==='discord'){
  return '<svg viewBox="0 0 24 24" class="item" aria-hidden="true"><path d="'+paths.discord+'" fill="#8290ff" fill-rule="evenodd"/></svg>'
 }else{
  let end=k==='end',head=k==='head'
  box(2,3,17,16,end?'#272035':head?'#70bd51':'#bac5ce')
  rect(3,4,13,12,end?'#1c1a25':head?'#93d465':'#eef1e5')
  for(let i of [4,12])rect(i,9,end?5:4,end?2:4,end?'#ec8aff':ink)
  if(end){rect(6,9,2,2,'#ac39ee');rect(13,9,2,2,'#ac39ee')}
  else if(head){rect(8,12,4,3,ink);rect(6,14,8,4,ink);rect(9,16,2,2,'#70bd51');rect(5,5,3,2,'#b1e991');rect(12,6,3,2,'#649e47')}
  else{rect(9,12,2,2,ink);for(let i=0;i<4;i++)rect(5+3*i,16,2,2,ink)}
 }
 return '<svg class="item" aria-hidden="true" viewBox="0 0 21 21" shape-rendering="crispEdges">'+parts+'</svg>'
}
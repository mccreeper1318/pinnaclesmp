function item(name){
 const svg=(view,body)=>'<svg viewBox="'+view+'" aria-hidden="true" class="item">'+body+'</svg>';
 if(name==='grass'){
  let seed=71;const rand=()=> (seed=(seed*16807)%2147483647)/2147483647;
  const surface=(transform,top,dark)=>{let s='<g transform="'+transform+'">';for(let x=0;x<12;x++){
    let height=2+Math.floor(rand()*3);
    for(let y=0;y<12;y++){
      let palette=top?['#7ac539','#88ce43','#a2da4d','#71b535','#99d543','#b7e15a']:y<height?(dark?['#426f1c','#568724','#39601b','#5e942b']:['#6ea32b','#639524','#7ab430','#7cc12d']):(dark?['#694535','#563626','#75503b','#805539','#4b332b','#99623b']:['#b67c50','#9d6744','#80573b','#c59065','#926042','#724d39']);
      s+='<rect width="1.04" height="1.04" x="'+x+'" y="'+y+'" fill="'+palette[Math.floor(rand()*palette.length)]+'"/>';
    }}return s+'</g>'};
  return svg('0 0 26 28',surface('matrix(1 .5 0 1.16 1 7)',false,false)+surface('matrix(1 -.5 0 1.16 13 13)',false,true)+surface('matrix(1 .5 -1 .5 13 1)',true));
 }
 const tiles={
 book:[
 '.........kkk......',
 '.......kkrrrkk....',
 '.....kkrrrorrrkk..',
 '...kkrrrroorrrdrk.',
 '.kkrrrroorrrdddwk.',
 'krrrroorrrdddwwek.',
 'kdrroorrdddwwwewk.',
 'kpddrrdddwweewwdk.',
 'kwppdddwwweewwdsk.',
 'kewwppkwweewddsbk.',
 'keeeewkwwwddsbkk..',
 'krppeekeddsbkk....',
 '.krrppkdsbkk......',
 '..kkrrkbkk........',
 '....kkk...........'],
 pick:[
 '.....kkkkkk......',
 '....ktwwwaakk..k.',
 '.....ktttaaakkkbk',
 '......kkkktakbbsk',
 '.........kkbbaak.',
 '.........kbskaak.',
 '........kbskktak.',
 '.......kbsk.kkwak',
 '......kbsk...kwak',
 '.....kbsk....kwak',
 '....kbsk.....ktak',
 '...kbsk......ktk.',
 '..kbsk........k..',
 '.kbsk............',
 'kbsk.............',
 '.kk..............'],
 cup:[
 '...kkkkkkkkkkk...',
 '..kgwwwwwwwwygk..',
 'kkkgyyyyyyyyggkkk',
 'kykgwywyyyygggkyk',
 'kgkgwwyyyyygggkgk',
 'kgkgwyyyyyygogkgk',
 '.kgkgyyyyyggokgk.',
 '..kgkgyyyggokgk..',
 '...kkkggggokkk...',
 '......kgook......',
 '.......kgk.......',
 '......kgygk......',
 '....kkkkkkkkk....',
 '...kbbbbbbbbbk...',
 '...kssoyyyossk...',
 '..ksssssssssssk..',
 '..kkkkkkkkkkkkk..']
 };
 const color={k:'#0c1620',y:'#ffda40',g:'#f3a31c',o:'#cd6e1d',w:'#fffbd5',t:'#15a7ae',a:'#2ce6e1',b:'#af703a',s:'#68442b',d:'#872434',p:'#ccb69b',e:'#d8bf97',r:'#e4473d'};
 if(name==='pick')Object.assign(color,{w:'#b2fffa',k:'#09242a',b:'#cb8e49'})
 if(name==='book')Object.assign(color,{o:'#ffbd48',b:'#822837',s:'#aa3432',r:'#df4e39'})
 return svg('0 0 17 17','<g shape-rendering="crispEdges">'+tiles[name].map((row,y)=>[...row].map((v,x)=>v==='.'?'':'<rect x="'+x+'" y="'+(y+(name==='book'?1:0))+'" width="1" height="1" fill="'+color[v]+'"/>').join('')).join('')+'</g>')
}

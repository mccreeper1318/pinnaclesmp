const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]

const page=document.body.dataset.page
document.querySelector('header').innerHTML=`<div class="wrap top">
<a class="brand" href="index.html"><img alt="" width="60" height="56" src="${brandIcon}-60.png" srcset="${brandIcon}-120.png 2x, ${brandIcon}-180.png 3x" decoding="sync" fetchpriority="high">Pinnacle SMP</a>
<nav id="nav" aria-label="Main">
<a href="index.html">Home</a>
<a href="about.html">About</a>
<a href="news.html">News</a>
<a href="members.html">Members</a>
<a href="gallery.html">Gallery</a>
<a href="help/">Help</a>
<div class="more"><button id="more" aria-controls="extra" aria-expanded="false">More <i data-icon="down"></i></button>
<div id="extra" hidden>
<a href="season12.html">Season 12</a><a href="rules.html">Server rules</a><a href="standings.html">Tournament standings</a><a href="links.html">Links &amp; voting</a><a href="join.html">Join &amp; contact</a>
</div></div></nav>
<div class="actions"><button class="square" id="theme"></button>
<a class="btn discord" href="https://discord.gg/97hdX25n7F" target="_blank" rel="noopener" aria-label="Open Pinnacle Discord"><i data-icon="discord"></i><span>Discord</span></a>
<button id="menu" class="square" aria-label="Navigation" aria-controls="nav" aria-expanded="false"><i data-icon="menu"></i></button></div>
</div>
`
document.querySelector('#site-footer').outerHTML=`<footer><div class="wrap foot"><div><a class="brand" href="index.html"><img alt="" width="60" height="56" src="${brandIcon}-60.png" srcset="${brandIcon}-120.png 2x, ${brandIcon}-180.png 3x" decoding="sync">Pinnacle SMP</a><div id="time"></div></div>
<div class="footnav"><a href="about.html">About</a><a href="rules.html">Server rules</a><a href="help/">Help</a><a href="links.html">Links &amp; voting</a><a href="join.html">Contact staff</a></div>
<div class="fine"><span>© 2012–${new Date().getFullYear()} Pinnacle SMP</span>
<span>Not affiliated with or endorsed by Mojang Studios or Microsoft.</span></div></div></footer>
<dialog id="modal"><button class="square close" aria-label="Close dialog"><i data-icon="close"></i></button><div id="box"></div></dialog><div id="toast" role="status"></div>
`
const paths={
 external:'M14 5h5v5m0-5-9 9M10 5H5v14h14v-5',
 people:'M12 20v-2c0-5-10-5-10 0v2m8-12a3 3 0 1 1-6 0 3 3 0 1 1 6 0m6-3a3 3 0 0 1 0 6m0 3q6 0 6 5v1',
 gallery:'M3 4h18v16H3zM3 17l6-6 4 4 3-3 5 5M16 8h.2',
 vote:'M5 11v10h14V11M2 11h20M9 6l3 3 6-6M9 15h6',
 speech:'M3 4h18v13H9l-6 4zM8 9h8m-8 4h5',
 heart:'M12 21 3 12C-1 5 7 0 12 7c5-7 13-2 9 5z',
 server:'M3 4h18v6H3zM3 14h18v6H3zM7 7h.1M7 17h.1',
 border:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 doc:'M6 2.5h8l5 5v14H5v-19zM14 3v5h5M9 12h6m-6 4h5',
 link:'m10 14 4-4m-5 1-2 2a4 4 0 0 0 5.6 5.6l3-3m-7-7 3-3A4 4 0 0 1 17 11l-2 2',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0',
 moon:'M21 14A9.2 9.2 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z',
 down:'m6 9 6 6 6-6',next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',
 copy:'M10 8h9q2 0 2 2v10q0 2-2 2h-9q-2 0-2-2V10q0-2 2-2Zm6-3V4q0-2-2-2H5Q3 2 3 4v10q0 2 2 2h.3',
 menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M5 19 19 5',search:'M17 17l4 4M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
 join:'M12.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM1.8 20v-1c0-6 13.4-6 13.4 0v1M18.5 7v7M15 10.5h7',
 check:'m4 12 5 5L20 6',
 clock:'M12 6v6l4 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 cal:'M3 6q0-2 2-2h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2zM3 9h18M8 2v4M16 2v4M8 13h1m3 0h1m3 0h1m-9 4h1m3 0h1',
 discord:'M20.3 4.7a19 19 0 0 0-4.8-1.5l-.7 1.5a17 17 0 0 0-5.6 0l-.7-1.5a19 19 0 0 0-4.8 1.5C.8 9 .1 13 .5 17a19 19 0 0 0 5.9 3l1.3-2.1-1.9-1 .5-.4a13.9 13.9 0 0 0 11.4 0l.5.4-1.9 1 1.3 2.1a19 19 0 0 0 5.9-3c.4-4-.3-8-3.2-12.3ZM8.2 14.9c-2.7 0-2.7-5 0-5s2.7 5 0 5Zm7.6 0c-2.7 0-2.7-5 0-5s2.7 5 0 5Z'
}
function icon(key){return '<svg viewBox="0 0 24 24" aria-hidden="true" class="ico" '+(key==='discord'?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"')+'><path d="'+paths[key]+'"/></svg>'}
$$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
function setTheme(t){
 document.documentElement.dataset.theme=t;const title='Switch to '+(t==='light'?'dark':'light')+' theme'
 $('#theme').innerHTML=icon(t==='light'?'moon':'sun');$('#theme').setAttribute('aria-label',title);$('#theme').title=title
 try{localStorage.setItem('ps-theme',t)}catch{}
}
setTheme(document.documentElement.dataset.theme||'dark')
$('#theme').onclick=()=>setTheme(document.documentElement.dataset.theme==='light'?'dark':'light')
function menus(more=false,mobile=false){
 $('#extra').hidden=!more;$('#more').setAttribute('aria-expanded',more)
 $('#menu').setAttribute('aria-expanded',mobile);$('#menu').innerHTML=icon(mobile?'close':'menu')
 $('#nav').classList.toggle('open',mobile)
}
$('#more').onclick=()=>menus($('#extra').hidden);$('#menu').onclick=e=>{e.stopPropagation();menus(false,!$('#nav').classList.contains('open'))}
document.addEventListener('click',e=>{if(!e.target.closest('nav,#menu')||e.target.closest('a'))menus()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menus()})
const modal=$('#modal')
modal.querySelector('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
function show(body,type=''){modal.className=type;$('#box').innerHTML=body;modal.showModal()}
function time(){$('#time').innerHTML=icon('clock')+'Server time · '+new Date().toLocaleTimeString('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit',timeZoneName:'short'})}
time();setInterval(time,15000)
const ip='pinnaclesmp.mcserv.fun'
let toastTimer
async function copyIP(){
 try{await navigator.clipboard.writeText(ip)}catch{
 const temp=document.createElement('textarea');temp.value=ip;document.body.append(temp);temp.select()
 let ok=false;try{ok=document.execCommand('copy')}catch{}temp.remove()
 if(!ok){show('<h2>Copy server address</h2><input aria-label="Server address" readonly value="'+ip+'">');$('#box input').select();return}
 }
 $('#toast').innerHTML=icon('check')+'Server address copied';$('#toast').classList.add('on')
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('on'),2400)
}

if($('#copy'))$('#copy').onclick=copyIP
const active=page.startsWith('news-')?'news':page.startsWith('gallery-')?'gallery':page
const current=document.querySelector('#nav a[href="'+(active==='help'?'help/':active+'.html')+'"]')
current?.setAttribute('aria-current','page')
$('#more').classList.toggle('current',!!$('#extra [aria-current]'))
document.querySelectorAll('[data-brand]').forEach(image=>image.src=brandLogo)
document.querySelectorAll('[data-item]').forEach(slot=>slot.outerHTML=item(slot.dataset.item))
if($('.slides')){
 let i=0
 $$('.slides button').forEach(b=>b.onclick=()=>{
 i=b.dataset.index!==undefined?+b.dataset.index:(3+i+Number(b.dataset.slide))%3
 $$('.art').forEach((el,j)=>el.classList.toggle('active',i===j))
 $$('.dots button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 })
}
document.querySelectorAll('details:target').forEach(section=>section.open=true)

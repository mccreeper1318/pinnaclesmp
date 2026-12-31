(() => {
const main = $("main")
const discord='https://discord.gg/97hdX25n7F'
const g=t=>'help/topics/'+t.id+'/'
const url=(t,a)=>g(t)+a.id+'/'
const title=t=>t.title.replaceAll('&','&amp;')
const search=`<form action="help/" role="search"><div class="search-field">${icon('search')}<input type="search" name="q" autocomplete="off" placeholder="Search topics, articles and commands" aria-label="Search Help"><kbd>/</kbd><button type="button" id="clear" aria-label="Clear search" hidden>${icon('close')}</button></div></form>`
const topic=topics.find(t=>t.id===document.body.dataset.topic)
const article=topic?.articles.find(a=>a.id===document.body.dataset.article)
const home=!topic
const params=new URLSearchParams(location.search)
let filter=params.get('view')||'all'
const filters={all:'All topics',general:'General',plugins:'Plugins',faqs:'FAQs'}
if(!Object.hasOwn(filters,filter))filter='all'
function crumbs(){return `<nav class="crumb" aria-label="Breadcrumb"><a href="help/">Help</a><i>/</i>${article?`<a href="${g(topic)}">${title(topic)}</a><i>/</i><span>${title(article)}</span>`:`<span>${title(topic)}</span>`}</nav>`}
function card(t){
 return `<a class="help-card panel" href="${g(t)}"><div class="help-art">${art(t.pic)}</div><div class="info"><h3>${title(t)}</h3><p>${t.desc}</p><span class="count">${t.articles.length} articles</span></div></a>`
}
function row(t,a,meta=''){
 return `<a class="line" href="${url(t,a)}">${icon('doc')}<div><strong>${title(a)}</strong>${meta?`<small>${meta}</small>`:''}</div></a>`
}
const support=`<section class="support panel"><div>${icon('discord')}</div><div><h3>Still need help?</h3><p>Ask the community or contact staff on Discord.</p></div><a class="soft" href="${discord}">Open Discord</a></section>`
const chips=()=>`<div class="help-tabs" role="group" aria-label="Browse by category">${Object.entries(filters).map(([id,label])=>`<button data-tab="${id}" aria-pressed="${id===filter}">${label}</button>`).join('')}</div>`
function hub(){
 main.innerHTML=`<section class="help-hero"><div class="wrap"><h1>Help</h1>${search}</div></section>
 <div class="wrap content"><div class="help-heading"><h2 id="results-title">Browse topics</h2>${chips()}</div><div id="results" aria-live="polite"></div>${support}</div>`
}
function sidebar(t){
 return `<aside><h2>More topics</h2><div class="panel related">${topics.filter(v=>v!==t&&!!v.version===!!t.version).slice(0,3).map(v=>`<a href="${g(v)}">${art(v.pic)}${title(v)}</a>`).join('')}<a class="viewall" href="help/">Browse all topics</a></div></aside>`
}
function topicPage(t){
 const group=staff=>`<section><h2>${staff?'Staff only':'Articles'}</h2><div class="panel rows">${t.articles.filter(a=>a.staff===staff).map(a=>row(t,a)).join('')}</div></section>`
 return `<div class="topicTitle"><div class="help-art">${art(t.pic)}</div><div><h1>${title(t)}</h1><p>${t.desc}</p></div></div>
 <div class="columns"><div>${group(false)}${t.articles.some(a=>a.staff)?group(true):''}
 ${t.version?`<p class="release">Version &nbsp;${t.release?`<a href="${t.release}">${t.version}</a>`:t.version}</p>`:''}</div>${sidebar(t)}</div>`
}
function reading(t,a){
 const list=staff=>t.articles.filter(v=>v.staff===staff).map(v=>`<a href="${url(t,v)}" ${v===a?'aria-current="page"':''}>${title(v)}</a>`).join('')
 return `<div class="reader"><aside class="index"><a class="indexTitle" href="${g(t)}">${art(t.pic)}${title(t)}</a>${list(false)}${t.articles.some(v=>v.staff)?'<h3>Staff only</h3>'+list(true):''}</aside>
 <article class="panel"><div class="byline"><a href="${g(t)}">${title(t)}</a>${a.staff?'<span>Staff only</span>':''}<button data-share>${icon('link')} Copy link</button></div><h1>${title(a)}</h1>
 <div class="help-prose">${a.body}</div>
 <div class="articleEnd"><a href="${g(t)}">All ${title(t)} articles</a>${t.version?`<small>${t.version}</small>`:''}</div></article></div>`
}
function detail(){
 let page=article||topic
 document.title=page.title+' | Help | Pinnacle SMP'
 main.innerHTML=`<div class="strip"><div class="wrap">${crumbs()}${search}</div></div>
 <div class="wrap content inner">${article?reading(topic,article):topicPage(topic)}${support}</div>`
}
home?hub():detail()
const input=$('main input')
const normalize=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\d]+/gu,' ').trim()
const synonyms={
 'how-do-i-protect-a-chest':'lock chest chests container storage protection lock sign /fs',
 'how-do-i-give-another-player-access':'share trust trusted untrust friends permissions /fs trust',
 'how-do-i-join-pinnacle-smp':'apply whitelist application ip address connect joining',
 'how-do-i-set-up-voice-chat':'mic microphone talk proximity audio sound mod',
 'what-should-i-do-if-my-build-is-griefed':'grief griefing griefed griefers damage report stolen',
 'when-do-my-stats-update':'profile pstats statistics refresh syncing',
 'how-do-i-create-a-mailbox':'send items mail mailbox',
 'is-there-a-live-world-map':'squaremap online offline disabled'
}
const searchData= !home ? [] : topics.flatMap(t=>t.articles.map(a=>{
 const d=document.createElement('div')
 d.innerHTML=a.body
 return {t,a,heading:normalize(a.title),subject:normalize(t.title),tags:normalize(synonyms[a.id]||''),text:normalize(d.textContent),codes:Array.from(d.querySelectorAll('code'),e=>e.textContent.toLowerCase())}
}))
function render(){
 const query=input.value.trim()
 const result=$('#results')
 const category=t=>filter==='all'||filter==='faqs'||(filter==='plugins')===!!t.version
 $('#results-title').textContent=query?'Search results':filter==='faqs'?'Frequently asked questions':'Browse topics'
 if(query){
  const allWords=normalize(query).split(' ').filter(Boolean)
  const useful=allWords.filter(w=>!['how','do','i','can','a','the','my','to','is','on','of','in','what','for'].includes(w))
  const words=useful.length?useful:allWords
  const matches=searchData.filter(v=>category(v.t)&&(filter!=='faqs'||v.a.faq)).map(v=>{
   const cmd=query.toLowerCase().replace(/\s+/g,' ')
   const exact=v.codes.some(code=>code===cmd||code.startsWith(cmd+' '))
   if(cmd.startsWith('/')&&!exact&&!v.codes.some(code=>code.includes(cmd)))return null
   let score=exact?15:0
   for(let w of words){
    if(v.heading.includes(w))score+=8
    else if(v.tags.includes(w))score+=6
    else if(v.subject.includes(w))score+=5
    else if(v.text.includes(w))score+=1
    else return null
   }
   return {...v,score}
  }).filter(v=>v&&v.score>0).sort((a,b)=>b.score-a.score)
  result.innerHTML=matches.length?`<div class="panel rows">${matches.map(v=>row(v.t,v.a,title(v.t)+(v.a.staff?' · Staff only':''))).join('')}</div>`:`<div class="panel empty"><h3>No matching articles</h3><p>Try a shorter search or browse all topics.</p><button class="soft" data-tab="all" data-reset>Browse all topics</button></div>`
 }else if(filter==='faqs'){
  result.innerHTML=topics.filter(t=>t.articles.some(a=>a.faq)).map(t=>`<section class="faq"><h3><a href="${g(t)}">${title(t)}</a></h3><div class="panel rows">${t.articles.filter(v=>v.faq).map(a=>row(t,a)).join('')}</div></section>`).join('')
 }else result.innerHTML='<div class="help-grid">'+topics.filter(category).map(card).join('')+'</div>'
}
function refresh(){
 const query=input.value.trim()
 $('#clear').hidden=!input.value
 $('kbd').hidden=!!input.value
 if(!home)return
 const dest=new URL(location.href)
 query?dest.searchParams.set('q',query):dest.searchParams.delete('q')
 filter==='all'?dest.searchParams.delete('view'):dest.searchParams.set('view',filter)
 history.replaceState(null,'',dest)
 document.querySelectorAll('.help-tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===filter))
 render()
}
if(home){input.value=params.get('q')||'';refresh()}
input.oninput=refresh
$('#clear').onclick=()=>{input.value='';refresh();input.focus()}
$('main form').onsubmit=e=>{if(home){e.preventDefault();refresh();$('#results a')?.focus()}}
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&document.activeElement!==input){e.preventDefault();input.focus()}
 if(e.key==='Escape' && document.activeElement===input){input.value='';refresh();input.blur()}
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.tab){
  filter=b.dataset.tab
  if(b.hasAttribute('data-reset'))input.value=''
  refresh()
  if(b.hasAttribute('data-reset'))input.focus()
 }
 if(b.hasAttribute('data-share')||b.dataset.copy){
  const value=b.dataset.copy||location.href
  try{await navigator.clipboard.writeText(value);$('#notice').textContent=b.dataset.copy?'Server address copied':'Article link copied'}
  catch{window.prompt('Copy this text',value);return}
  clearTimeout(window.hideNotice)
  window.hideNotice=setTimeout(()=>$('#notice').textContent='',2200)
 }
})

})()

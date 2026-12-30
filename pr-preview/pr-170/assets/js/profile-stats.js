// Keep one dialog mounted so closing a profile restores the filtered roster and focus.
const memberProfiles=(()=>{
 const el=s=>document.querySelector(s)
 const dialog=el('#player-modal'), body=el('#stat-body'), tabs=el('#stat-tabs')
 const prev=el('#profile-prev'), next=el('#profile-next')
 const sections=['Overview','Combat','Travel','Mining','Items','Community']
 const rankNames={'Founding Members':'Founding member','Legacy Members':'Legacy member','Full Members':'Full member','New Members':'New member','Admin':'Administrator'}
 const number=new Intl.NumberFormat('en-US')
 const count=v=>v==null||!Number.isFinite(+v)?'—':number.format(+v)
 const plain=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const lower=v=>String(v||'').toLowerCase()
 const aliases=m=>[...new Set([m.name,...(m.aliases||'').split(',')].filter(Boolean))]
 const saved=m=>Object.values(window.PinnacleEmbeddedStats||{}).find(row=>lower(row.player?.name)===lower(m.name))
 const date=v=>Date.parse(v?.player?.lastUpdated)||0
 let roster=[],active=null,record=null,section=0,request=null,lastPing,position=0
 const remembered=new Map()
 const drawings={
  sword:'M4 20l5-5m-4-3 7 7m-5-5L18 3h3v3L10 17M3 19l2 2',
  skull:'M8 21h8v-4a8 8 0 1 0-8 0v4ZM10.5 18v3m3-3v3M9 11a1 1 0 1 0 0 .1M16 11a1 1 0 1 0 0 .1',
  route:'M8 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M16 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M8 6h9a3 3 0 1 1 0 6H7a3 3 0 1 0 0 6h9',
  jump:'M12 17V3m-6 6 6-6 6 6M4 21h16',
  target:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0ZM16 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0ZM12 1v4M12 19v4M1 12h4M19 12h4',
  block:'M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2ZM2.5 7l9.5 5 9.5-5M12 12v10M7.5 4.5l9.5 5',
  craft:'M4 4h16v16H4zM4 9h16M4 15h16M9 4v16M15 4v16',
  pick:'M3 21l13-13m-9-5c8 0 14 6 14 14l-4-6-4-4-6-4Z',
  heart:'M12 21 3.5 12a5.6 5.6 0 0 1 8.5-7 5.6 5.6 0 0 1 8.5 7Z',
  fish:'M3 12c6-9 12-6 16 0-4 6-10 9-16 0Zm16 0 3-4v8l-3-4ZM8 11h.1',
  trade:'M4 7h16l-4-4M20 17H4l4 4'
 }
 const glyph=name=>name==='clock'?icon('clock'):'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="'+drawings[name]+'"/></svg>'
 const url=m=>'#members/'+encodeURIComponent(m.name)
 function route(){
  const match=/^#members\/([\w-]+)$/i.exec(location.hash)
  return match&&members.find(m=>aliases(m).some(n=>lower(n)===lower(match[1])))
 }
 function bindRoster(list){
  roster=list
  document.querySelectorAll('[data-member]').forEach(b=>{
   const m=members[+b.dataset.member]
   b.setAttribute('aria-label',m.name+' '+m.role)
   b.setAttribute('aria-haspopup','dialog')
   b.onclick=()=>{
    history.pushState({profile:true},'',url(m))
    open(m)
   }
  })
  updatePresence()
 }
 function presence(m){
  const data=lastPing
  if(!data)return ''
  const n=Number(data.playersOnline??data.players?.online)
  const list=data.onlinePlayers??data.players?.list??(Array.isArray(data.players)?data.players:[])
  const names=(Array.isArray(list)?list:Object.values(list||{})).map(p=>lower(typeof p==='string'?p:p?.name_clean||p?.name_raw||p?.name)).filter(Boolean)
  if(!data.online||n===0)return 'Offline'
  if(aliases(m).some(a=>names.includes(lower(a))))return 'Online'
  return n===names.length?'Offline':''
 }
 function updatePresence(){
  document.querySelectorAll('[data-member]').forEach(b=>b.classList.toggle('is-online',presence(members[b.dataset.member])==='Online'))
  if(!active)return
  const label=el('#player-presence'),state=presence(active)
  label.textContent=state
  label.dataset.state=state
  label.hidden=!state
 }
 function status(data){lastPing=data;updatePresence()}
 function sync(m){
  if(!m){dismiss();return}
  if(m.role==='Banned'&&el('#filter').value!=='Banned'){
   el('#filter').value='Banned'
   renderResults('members')
  }
  if(!roster.includes(m)){
   el('#search').value=''
   el('#filter').value=m.role==='Banned'?'Banned':''
   renderResults('members')
  }
  if(m!==active)open(m)
 }
 function dismiss(){
  request?.abort()
  if(dialog.open)dialog.close()
  if(active)document.title='Members | Pinnacle SMP'
  active=null
 }
 function leave(){
  const back=history.state?.profile===true
  dismiss()
  if(back)history.back()
  else history.replaceState(null,'','#members')
 }
 dialog.addEventListener('cancel',e=>{e.preventDefault();leave()})
 el('#close-profile').onclick=leave
 dialog.onclick=e=>{if(e.target===dialog)leave()}
 function step(offset){
  const member=roster[position+offset]
  if(!member)return
  history.replaceState(history.state,'',url(member))
  open(member)
  if(document.activeElement?.disabled||document.activeElement===document.body)el('#close-profile').focus()
 }
 prev.onclick=()=>step(-1)
 next.onclick=()=>step(1)
 function open(m){
  request?.abort()
  request=new AbortController()
  const token=request.signal
  active=m;section=0;position=roster.indexOf(m)
  record=remembered.get(lower(m.name))||saved(m)
  document.title=m.name+' | Pinnacle SMP'
  const nick=aliases(m).slice(1).join(' / ')
  el('.player-identity').innerHTML=`<div class="head-frame">${avatar(m)}</div>
   <div class="identity-text"><h2 id="player-title">${plain(m.name)}</h2>
   <div class="player-rank"><span>${plain(rankNames[m.role]||m.role)}</span><span id="player-presence" hidden></span></div>
   ${nick?'<p>Also known as '+plain(nick)+'</p>':''}</div>`
  updatePresence()
  prev.disabled=position<=0;next.disabled=position>=roster.length-1
  el('#player-position').textContent=(position+1)+' / '+roster.length
  tabs.innerHTML=sections.map((name,i)=>`<button id="stat-tab-${i}" role="tab" aria-controls="stat-body">${name}</button>`).join('')
  Array.from(tabs.children).forEach((b,i)=>b.onclick=()=>select(i))
  redraw(true)
  if(!dialog.open)dialog.showModal()
  tabs.scrollLeft=0
  refresh(m,token)
 }
 // Use published player names with exact file casing. Only replace saved data with matching, newer records.
 async function refresh(m,token){
  const key=lower(m.name)
  const source='assets/player-stats/'
  const published=m.statsName||record?.player?.name||m.name
  try{
   const signal=AbortSignal.any([token,AbortSignal.timeout(5500)])
   let filename='players/'+encodeURIComponent(published)+'.json'
   if(!record && !m.statsName){
    const index=await fetch(source+'index.json',{cache:'no-cache',signal})
    if(!index.ok)throw Error('Index unavailable')
    const row=(await index.json()).players.find(p=>lower(p.name)===key)
    if(!row||!/^players\/[\w-]+\.json$/.test(row.file))throw Error('No named record')
    filename=row.file
   }
   const res=await fetch(source+filename,{cache:'no-cache',signal})
   if(!res.ok)throw Error('No player file')
   const fresh=await res.json()
   if(token.aborted||lower(fresh.player?.name)!==key||!fresh.summary||!Array.isArray(fresh.cards))return
   if(!record||date(fresh)>date(record)){
    record=fresh
    remembered.set(key,fresh)
    redraw(false)
   }
  }catch{}finally{
   if(!token.aborted&&!record)redraw(false)
  }
 }
 function redraw(loading){
  const time=el('#stat-time')
  tabs.hidden=!record
  if(!record){
   body.removeAttribute('role');body.removeAttribute('aria-labelledby')
   const name=plain(active.name)
   body.innerHTML=`<div class="no-stats">${item('grass')}<h3>${loading?'Checking PinnacleStats…':'No published stats yet'}</h3>
   <p>${loading?'Looking for '+name+'’s player record.':'When PinnacleStats publishes a record for '+name+', their stats will appear here.'}</p></div>`
   time.textContent='PinnacleStats';return
  }
  const stamp=date(record)
  const datetime=stamp?new Date(stamp).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}):''
  time.innerHTML='<strong>PinnacleStats</strong><span>'+(stamp?'<span class="stamp-prefix">Updated </span><time datetime="'+new Date(stamp).toISOString()+'">'+plain(datetime)+'</time>':'Update time unavailable')+(stamp&&Date.now()-stamp>14*86400000?' · May be outdated':'')+'</span>'
  body.setAttribute('role','tabpanel')
  select(section)
 }
 tabs.onkeydown=e=>{
  const dest={ArrowRight:(section+1)%sections.length,ArrowLeft:(section+sections.length-1)%sections.length,Home:0,End:sections.length-1}[e.key]
  if(typeof dest!=='number')return
  e.preventDefault();tabs.children[dest].focus();select(dest)
 }
 function select(i){
  section=i
  Array.from(tabs.children).forEach((b,j)=>{b.tabIndex=i===j?0:-1;b.setAttribute('aria-selected',i===j)})
  body.setAttribute('aria-labelledby','stat-tab-'+i)
  const tab=tabs.children[i]
  if(tab.offsetLeft<tabs.scrollLeft||tab.offsetLeft+tab.offsetWidth>tabs.scrollLeft+tabs.clientWidth)tabs.scrollLeft=tab.offsetLeft-12
  const s=record.summary
  const travel=values('Travel'),life=values('Community Life')
  const fights=[['sword','Mob kills',count(s.mobKills)],['target','Player kills',count(s.playerKills)],['skull','Deaths',count(s.deaths)]]
  switch(i){
   case 0:
    body.innerHTML=metrics([['clock','Playtime',s.playtimeSeconds>0&&s.playtimeSeconds<60?count(s.playtimeSeconds)+'s':s.playtime],['route','Blocks traveled',count(s.distanceTraveledBlocks)],['jump','Jumps',count(s.jumps)],...fights])+highlights()
    break
   case 1: body.innerHTML=metrics(fights)+ranking('Top mobs killed',top('killed'));break
   case 2: body.innerHTML=ranking('Distance by travel method',travel.map(r=>({label:r.label,value:parseInt(String(r.value).replace(/,/g,''),10)})).filter(r=>Number.isFinite(r.value)).sort((a,b)=>b.value-a.value),' blocks');break
   case 3: body.innerHTML=ranking('Most mined blocks',top('mined'));break
   case 4: body.innerHTML='<div class="item-groups">'+[['used','Most used'],['crafted','Most crafted'],['broken','Most broken'],['pickedUp','Most picked up']].map(([key,title])=>ranking(title,top(key))).join('')+'</div>';break
   case 5: body.innerHTML='<h3>Community life</h3>'+metrics(life.map((r,j)=>[['heart','fish','trade'][j]||'block',r.label,r.value]));break
  }
  body.scrollTop=0
 }
 function values(name){return record.cards?.find(card=>card.title===name)?.stats||[]}
 function top(key){const rows=record.rawTop?.[key];return Array.isArray(rows)?rows.slice(0,5):[]}
 function metrics(items){
  return '<div class="metrics">'+items.map(([key,title,value])=>`<div class="metric shade-${key}"><span>${glyph(key)}${plain(title)}</span><strong>${plain(value)}</strong></div>`).join('')+'</div>'
 }
 function highlights(){
  const rows=record.highlights
  if(!Array.isArray(rows)||!rows.length)return ''
  const labels={'Most Mined Block':['block','Most mined block'],'Top Mob Killed':['sword','Top mob killed'],'Most Used Item':['pick','Most used item'],'Most Crafted Item':['craft','Most crafted item']}
  return '<h3>Highlights</h3><div class="highlights">'+rows.map(h=>{
   const [key,label]=Object.hasOwn(labels,h.label)?labels[h.label]:['block',h.label]
   return `<div class="highlight shade-${key}"><div class="hl-icon">${glyph(key)}</div><div><small>${plain(label)}</small><strong>${plain(h.value)}</strong></div><span>${h.amount==null?'':count(h.amount)}</span></div>`
  }).join('')+'</div>'
 }
 function ranking(title,rows,suffix=''){
  const high=Math.max(1,...rows.map(r=>Number(r.value)||0))
  return `<section class="stat-ranking"><h3>${title}</h3>${rows.length?rows.map(r=>`<div class="rank-line"><div><span>${plain(r.label)}</span><strong>${count(r.value)}${suffix}</strong></div><div class="rank-track"><div style="width:${Math.max(0,Math.min(100,(Number(r.value)||0)/high*100))}%"></div></div></div>`).join(''):'<p>No activity recorded in this category yet.</p>'}</section>`
 }
 return {bindRoster,route,status,sync,dismiss}
})()

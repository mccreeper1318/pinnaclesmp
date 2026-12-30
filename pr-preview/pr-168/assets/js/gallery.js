const galleryData=[
 {season:12,src:"v1791493133/2026-10-07_22.30.11_y4yo2l.png"},
 {season:12,src:"v1779823785/MC_may_mbh_1_nwqmfe.png"},
 {season:12,src:"v1779823782/atlas_may_mbh_1_b9rrm7.png"},
 {season:12,src:"v1779704250/spawnportal_uu837o.png"},
 {season:11,src:"v1777776796/2026-01-26_20.25.19_2_vzvcr1.png"}
]
const cloud="https://res.cloudinary.com/ds4p9jsuf/image/"
let gallerySession=0
async function showSeason(s){
 let run=++gallerySession
 const root=$('#photos'),status=$('#photoStatus'),archive=$('#archive')
 $$('[data-season]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.season==s))
 archive.href='gallery-season-'+s+'.html'
 let images=galleryData.filter(i=>i.season==s).map(i=>i.src)
 function paint(){
  root.innerHTML='';status.textContent=''
  images.forEach((path,i)=>{
   let b=document.createElement('button'),img=new Image()
   b.className='panel shot';img.alt='Season '+s+' screenshot '+(i+1);img.loading='lazy'
   img.onerror=()=>{b.remove();if(!root.children.length)status.textContent='Screenshots are unavailable here. Open the season archive to view this season.'}
   img.src=cloud+'upload/w_720,q_auto,f_auto/'+path
   b.append(img);b.onclick=()=>show('<img alt="Community screenshot" class="full" src="'+cloud+'upload/'+encodeURI(path)+'">','lightbox')
   root.append(b)
  })
 }
 paint()
 try{
 const res=await fetch(cloud+'list/Season%20'+s+'.json',{signal:AbortSignal.timeout(7000)})
 if(!res.ok)return
 const json=await res.json()
 if(run!==gallerySession||!json.resources?.length)return
 images=json.resources.filter(r=>/^[\w ./-]+$/.test(r.public_id)&&/^\w+$/.test(r.format)).map(r=>r.public_id+'.'+r.format)
 if(images.length)paint()
 }catch{}
}

$$('[data-season]').forEach(b=>b.onclick=()=>showSeason(b.dataset.season))
showSeason(12)

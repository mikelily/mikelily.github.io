/* 蒼月喵研究室 · 僅在正式站取得同意後載入。 */
;(() => {
  if (location.origin !== 'https://mikelily.github.io') return
  const id='G-60DR6J5YPE', key='lab.analytics.v1', $=s=>document.querySelector(s)
  const article=location.pathname.match(/^\/(sd|fm|tarot|reiki|moon)\.html$/)?.[1]
  if(!article && !['/','/index.html'].includes(location.pathname))return
  const route=()=>article || location.hash.slice(1).match(/^(home|learn|projects|channels|about|support|line|tools|guide(?:\/\d+)?)(?:\/|$)/)?.[1] || 'home'
  const excluded=()=>route()==='tools'
  // 工具庫使用獨立文件生命週期，避免先前載入的回放程式繼續運作。
  const outside=excluded()
  window.addEventListener('hashchange',()=>{if(outside!==excluded())location.reload()},true)
  if(outside)return
  let choice=''
  try{choice=localStorage.getItem(key)}catch{}
  const ui=document.createElement('section')
  ui.setAttribute('aria-label','網站分析偏好')
  ui.setAttribute('data-clarity-mask','true')
  ui.innerHTML='<style>#labPrivacy{position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:900;width:min(92vw,690px);max-height:45vh;overflow:auto;margin:0;background:#102438;color:#fff;padding:16px 20px;border:1px solid #8ab4bf;border-radius:12px;box-shadow:0 6px 32px #0003;font:15px/1.65 system-ui;box-sizing:border-box}#labPrivacy a{color:#9ee4de;text-decoration:underline}#labPrivacy button{font:inherit;color:white;border:1px solid #a3dad9;border-radius:7px;padding:5px 15px;margin:10px 12px 0 0;background:none;cursor:pointer}#labPrivacy button:hover{background:#21505d}#labPrefs{font:14px/1.6 system-ui;color:inherit;text-decoration:underline;cursor:pointer}</style><div id="labPrivacy">同意後，我們會使用 <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Analytics</a> 和 <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noreferrer">Microsoft Clarity</a> 的 Cookie，統計瀏覽、閱讀進度及連結點擊，並製作熱區圖與操作回放。拒絕不影響閱讀，可隨時在頁尾變更。<br><button type="button">拒絕分析</button><button type="button">同意分析</button></div>'
  document.body.append(ui)
  const panel=$('#labPrivacy'),prefs=document.createElement('button')
  prefs.id='labPrefs';prefs.textContent='分析偏好';prefs.type='button'
  $('footer .wrap,footer').append(prefs)
  prefs.onclick=()=>{panel.hidden=false;panel.querySelector('button').focus()}
  panel.hidden=['yes','no'].includes(choice)
  let started=false,last='',page={},marks=new Set(),searchTimer
  function mask(){
    document.querySelectorAll('input,textarea,#results,.qr').forEach(el=>el.setAttribute('data-clarity-mask','true'))
  }
  const gtag=function(){window.dataLayer.push(arguments)}
  function load(src){
    const s=document.createElement('script');s.async=true;s.src=src;document.head.append(s)
  }
  function send(name,data={}){
    if(!started||choice!=='yes'||excluded()||route()!==last)return
    gtag('event',name,{...page,...data})
    if(name!=='page_view')window.clarity('event',name)
  }
  function view(){
    if(!started||excluded()||route()===last)return
    mask()
    const prev=page.page_location
    last=route();marks.clear();clearTimeout(searchTimer)
    const title=article?document.title:($('main h1')?.textContent||'蒼月喵研究室')
    page={page_title:title,page_location:location.origin+(article?location.pathname:'/index.html?section='+last),content_group:last.split('/')[0]}
    gtag('set',page)
    // 首次載入交給 Google 代碼，只有文件內換頁另送 page_view。
    if(prev)send('page_view',{page_referrer:prev})
    window.clarity('set','section',last)
  }
  function start(){
    if(started||excluded()||choice!=='yes')return
    started=true;mask()
    window.dataLayer=window.dataLayer||[]
    window.gtag=gtag
    window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)}
    window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'})
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    view()
    gtag('js',new Date())
    gtag('config',id,{...page,allow_google_signals:false,allow_ad_personalization_signals:false})
    load('https://www.googletagmanager.com/gtag/js?id='+id)
    load('https://www.clarity.ms/tag/zw1nj6kzbl')
  }
  function choose(value){
    choice=value;panel.hidden=true
    try{localStorage.setItem(key,value)}catch{}
    if(value==='yes')start()
    else if(started){
      window['ga-disable-'+id]=true
      gtag('consent','update',{analytics_storage:'denied'})
      window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'})
      location.reload()
    }
  }
  panel.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>choose(i?'yes':'no'))
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null)location.reload()})
  window.addEventListener('hashchange',view)
  function interact(e){
    if(!started||e.target===prefs||excluded()||ui.contains(e.target)||e.button>1)return
    const el=e.target.closest('a,button,summary')
    if(!el)return
    const label=(el.querySelector('h3,b,.headline')?.textContent||el.querySelector('img')?.alt||el.textContent).trim().replace(/\s+/g,' ').slice(0,95)
    const note=el.closest('details')?.id
    if(el.matches('summary')){
      if(!el.parentElement.open)send('note_open',{content_id:article+'_'+note,item_name:label})
      return
    }
    if(el.matches('#toggle'))send('notes_toggle',{action:label})
    if(el.matches('#copy'))send('prompt_copy_click')
    if(el.matches('#print'))send('print_click')
    if(el.matches('#filter button,.tabs button'))send('filter_select',{item_name:label})
    if(!el.href||el.hash.startsWith('#tools'))return
    const url=new URL(el.href)
    if(!/^https?:$/.test(url.protocol))return
    const area=el.closest('section')?.querySelector('h2')?.textContent||el.closest('dialog,nav,footer')?.tagName||last
    const data={link_text:label,link_area:area.slice(0,90),content_id:note?article+'_'+note:last}
    if(url.origin!==location.origin){
      send('outbound_click',{...data,link_domain:url.hostname,link_url:(url.origin+url.pathname).slice(0,100),outbound:true})
    }else if(el.closest('.qr'))send('qr_open',data)
    else if(article&&/^#s\d+$/.test(url.hash))send('note_jump',{...data,content_id:article+'_'+url.hash.slice(1),link_area:el.closest('.wave,.toc,.paths,.lib')?.className||'note'})
    else if(!['#main','#top','#notes','#links'].includes(url.hash))send('internal_click',{...data,link_url:url.pathname+url.hash})
  }
  document.addEventListener('click',interact,true)
  document.addEventListener('auxclick',e=>{if(e.button===1)interact(e)},true)
  document.addEventListener('input',e=>{
    if(!started||excluded()||!e.target.matches('input[type=search]'))return
    clearTimeout(searchTimer)
    if(e.target.value.trim())searchTimer=setTimeout(()=>send('search_used',{search_scope:article||'site'}),900)
  })
  window.addEventListener('scroll',()=>{
    if(!started||excluded()||document.hidden)return
    const height=document.documentElement.scrollHeight
    if(height<=innerHeight)return
    for(const level of [50,90])if(!marks.has(level)&&(scrollY+innerHeight)*100/height>=level){
      marks.add(level);send('read_depth',{percent_scrolled:level})
    }
  },{passive:true})
  start()
})()

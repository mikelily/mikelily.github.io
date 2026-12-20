const $=s=>document.querySelector(s), main=$('main'), base=s=>'https://'+s+'.ncueaul.chatgpt.site',gh='https://github.com/mikelily/oneprompt-mv',penny=base('pennyaulaultalk'),edit=base('penny-edit-notes'),yt='https://www.youtube.com/@',apple='https://podcasts.apple.com/tw/podcast/id'
const out=(u,l)=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+l+' ↗</a>',ref=list=>'<div class="refs">'+list.map(([l,u])=>out(u,l)).join('')+'</div>'
const routes={home:'首頁',learn:'知識庫',projects:'作品分享',channels:'頻道與節目',about:'關於我們',support:'支持我們',line:'LINE 貼圖圖鑑',sd:'2026 SD AI 年會',fm:'2026 FUTUREMODE 未來祭',tools:'AI 工具庫',prompts:'指令庫',guide:'實作教學'}
const projects=[
['音樂與療癒','蒼月喵的 AI 作品集','從一首歌走進短片、角色和漫畫。','chang-yuan-miao-portfolio','cat'],
['音樂與療癒','Luna Tabby Tales 每日讀經詩歌','按日期或篇章找歌，也可以隨機抽一首。','luna-tabby-tales-worship'],
['音樂與療癒','晨光讀經小徑｜阿西西','穿過橄欖樹與小教堂，選個位置坐下聽歌。','luna-assisi-worship-trail'],
['漫畫與創作','蒼月夫妻・曼谷慢慢走','十七天的旅行，畫成八章六十九頁。','azuremoon-bangkok-manga','bangkok'],
['漫畫與創作','艾兒與里歐','從右往左翻，讀完二十章的彩色戀愛故事。','elle-leo-romance','elle'],
['漫畫與創作','停損王傳奇','一位老聽眾用七章漫畫寫給停損王的信。','slking-chronicle','slking'],
['漫畫與創作','蒼月夫妻・羊咩咩貼圖展','放大看兩套羊年造型，把想分享的表情收在一起。','azuremoon-lamb-gallery'],
['旅行與生活','曼谷慢慢玩','用繪本日記回看我們在泰國的十七天。','bangkok-little-diary','bangkok-diary'],
['旅行與生活','Penny 食旅口袋','按料理類型翻看 Penny 的美食清單。','penny-food-passport'],
['旅行與生活','週末放映室','台中電影院的場次比較與收藏，時間以影城公告為準。','taichung-weekend-cinema'],
['實驗與工具','整點競技場','每小時開一局的多人文字淘汰遊戲。','luna-hourly-arena'],
['實驗與工具','FUTUREMODE 三日議程','在四個平行舞台間找場次，規劃自己的聽講路線。','futuremode-agenda-2026'],
['實驗與工具','臺中政見試評','逐題比較政策選項，看看自己在意哪些議題。','taichung-policy-ballot-2026'],
['實驗與工具','開票觀測站','回顧 2026 年選舉資料的視覺化實驗。','taiwan-election-watch-2026']]
const guides=[
['用 Codex 剪 Podcast','先讓兩個人的時間對齊，再決定哪一句留下來。','podcast35',[
'把每位講者的音軌從同一起點匯出，保留原檔。請 Codex 先列出格式、片長與同步點，抽聽開頭和結尾，排除越錄越歪的情況。',
'第一次只縮短所有人同時安靜的區段。對全部音軌套用同一組剪點，保留短暫呼吸。若只有一人停下來聽，另一人的聲音仍需保留。',
'第二次對照逐字稿，標記重講、被打斷或離題的地方。每筆記下原始時間、刪除理由和接回來的字句，先不要覆寫成品。',
'把接點前後各約 20 秒做成剪前、剪後兩份試聽。檢查尾音、笑聲、對話節奏，再決定保留、調整或撤回。'],
'請列出所有音軌共同的靜音候選，先輸出剪輯決策表和三段同步試聽，保留原音軌與時間碼。',[['完整步驟與工具箱',edit+'/codex'],['聽實際剪接',edit]]],
['做一個找得到單集的 Podcast 網站','讓新聽眾一鍵開播，也讓老聽眾找得到曾聊過的那家店。','podcast-search',[
'準備節目名稱、一句話介紹、公開主持人稱呼、封面與平台連結。把整個節目和最新一集的網址分開測試。',
'有公開 RSS 就從它建立單集列表。也能先做試算表，每列放標題、日期、收聽網址、摘要、來賓與標籤。先拿三集測試。',
'首頁顯示最新一集，讓搜尋同時比對標題、摘要和標籤。缺少封面的單集沿用節目圖，沒有資料的排行先不顯示。',
'用手機搜尋一個只在摘要出現的地名，點進去確認是正確單集。再新增一列，測試首頁和搜尋結果會不會一起更新。'],
'請用這份單集清單做手機優先的節目頁，依日期排序，可搜尋摘要和來賓。找不到時提供清除條件，缺少的下載數不要推估。',[['資料表與完整提示詞',penny+'/guide'],['Penny 喵喵 Talk 實例',penny]]],
['OnePrompt MV｜從一句話到有字幕的 MV','先定一個物件、一個動作和結尾的轉折，再讓鏡頭跟著歌走。','year-end',[
'只有一句題目，就先寫出誰在什麼地方做了什麼。若已有歌曲，直接確認使用哪一版音檔，核對歌詞與長度。',
'為原創歌比較不同編曲，再用選定的 WAV 逐句對時。副歌重複出現也要分開記錄，避免把不同段落配到同一鏡。',
'把時間、歌詞、角色、景別和動作排成分鏡表。先統計重複角色與場景，定好造型、光線與代表鏡頭，再製作其餘片段。',
'先剪一小段看轉場與節拍。字幕、標題與影像分層保存，修改第七鏡或一個錯字時，就能只重做受影響的部分。'],
'請先把這首歌拆成分鏡表，逐列標示時間、畫面主體、動作與轉場。列出可共用的角色設定和預估生成量，先不要送出付費生成。',[['GitHub 製作筆記',gh],['跨年 MV 實例','https://youtu.be/drVlO2U15pE'],['逐鏡拆解',gh+'/blob/main/YEAR-END.md']]]]
labPrompts.push(...['edit','site'].map((id,i)=>({
 id,guide:i,title:guides[i][0],text:guides[i][4],note:'',
 description:['找出多軌共同的靜音，先做三段同步試聽，再決定要不要剪。','把單集清單做成手機版節目頁，讓聽眾用來賓名字或摘要關鍵字找節目。'][i]
})))
const channels=[
['Luna Tabby Tales','從每日讀經到原創詩歌，挑一首陪今天的你。',[['YouTube',yt+'LunaTabbyTales'],['每日詩歌網站',base('luna-tabby-tales-worship')]]],
['Luna Tabby Tarot｜塔羅練習中','用生活故事練習讀懂一張牌。Podcast 專屬網站籌備中。',[['YouTube',yt+'LunaTabbyTarot'],['Apple Podcasts',apple+'6846467031'],['節目序章','https://youtu.be/QAXvpxK97ng']]],
['Penny 喵喵 Talk','一位音樂老師和一位工程師聊旅行、餐桌與生活裡的小插曲。',[['節目網站',penny],['Apple Podcasts',apple+'1806911194'],['Spotify','https://open.spotify.com/show/2vXmChH9YtZSfxn71nIcQJ'],['SoundOn','https://player.soundon.fm/p/22e39fb7-d21b-47f0-806f-3ff54d113a5e']]],
['蒼月喵｜生活與遊戲','回到最早放遊戲和生活紀錄的地方。',[['YouTube @mikelily',yt+'mikelily']]]]
const intro=(title,lead='')=>'<h1>'+title+'</h1><p class="lead">'+lead+'</p>'
const start=(t,id,l)=>'<div class="sub"><h2>'+t+'</h2><a href="#'+id+'">'+l+' →</a></div>'
const pair=()=>'<div class="pair">'+['sd','fm'].map((k,i)=>'<a class="feature" href="'+k+'.html"><canvas aria-hidden="true"></canvas><small>'+(i?'09.04 — 09.06　｜　12 段':'12.19　｜　15 段')+'</small><h3>'+routes[k]+'</h3><b>'+(i?'從 x402 到 AI 影像':'從白模運鏡到八小節旋律')+'　→</b></a>').join('')+courseCards.map(([k,t,d,l,n])=>'<a class="feature '+k+'" href="'+k+'.html"><canvas aria-hidden="true"></canvas><small>'+d+'　｜　'+n+' 段</small><h3>'+t+'</h3><b>'+l+'　→</b></a>').join('')+'</div>'
const tile=(title,desc,img,url)=>'<a class="tile" href="'+url+'" '+(url.startsWith('http')?'target="_blank" rel="noreferrer"':'')+'><img alt="" loading="lazy" src="assets/'+img+'.jpg"><h3>'+title+'</h3><p>'+desc+'</p></a>'
const tutorials=()=>'<div class="grid">'+guides.map(([t,l,p],i)=>tile(t,l,p,'#guide/'+i)).join('')+'</div>'
const show=(t,d,u)=>'<a class="row" href="'+u+'" '+(u.startsWith('http')?'target="_blank" rel="noreferrer"':'')+'><span><b>'+t+'</b><p>'+d+'</p></span><span>'+(u.startsWith('http')?'↗':'→')+'</span></a>'
const bio=()=>'<div class="pair"><div class="bio"><div class="portrait" style="background-image:url(assets/mike.webp)"></div><div><h3>蒼月喵</h3><p>寫程式、剪節目，研究怎麼把一句靈感做成一支 MV。</p>'+out('https://www.instagram.com/ncueaul.ai.artist/','Instagram')+'</div></div><div class="bio"><div class="portrait" style="background-image:url(assets/penny.webp)"></div><div><h3>Penny</h3><p>音樂老師，也是麥克風另一端的說故事人。喜歡把旅行裡的美食和小事帶回節目。</p><!--pennyIG--></div></div></div>'
const home=()=>'<section class="hero"><canvas id="sky" aria-hidden="true"></canvas><div class="wrap"><h1>蒼月喵研究室</h1><p>月光下的工程師與音樂家。<br>我們把上課記下的靈感，做成影片、音樂和網站，在這裡分享每一步怎麼做。</p><div class="actions"><a class="cta" href="#learn">翻開知識庫　→</a><a href="#projects">探索作品 ↗</a></div><div class="moon"><canvas id="phase" aria-hidden="true"></canvas><span id="moontext"></span></div></div></section><div class="wrap"><section class="section">'+start('上課筆記','learn','知識庫')+pair()+'</section><section class="section">'+start('實作教學','guide','全部教學')+tutorials()+'</section><section class="section">'+start('研究室動態','projects','逛逛作品')+show('整理完成｜2026 SD AI 年會','15 段分享，附回聽時間與工具索引。','sd.html')+show('新歌｜播放次數：3','蒼月喵與 Penny 的聖誕狂想，前往 Suno 聽歌。','https://suno.com/song/48567239-4007-4a3e-a398-9e9bd15ccb46')+show('筆記歸檔｜FUTUREMODE 未來祭','三天、十二段錄音，依活動日回看。','fm.html')+'</section><section class="section">'+start('我們的頻道','channels','所有節目')+channels.slice(0,2).map(([t,l,r])=>show(t,l,r[0][1])).join('')+bio()+'</section></div>'
const tabs=(obj,current)=>'<div class="tabs">'+Object.entries(obj).map(([id,name])=>'<a class="'+(id===current?'active':'')+'" href="#'+id+'">'+name+'</a>').join('')+'</div>'
const lib=k=>tabs({learn:'上課筆記',guide:'實作教學',tools:'AI 工具庫',prompts:'指令庫'},['sd','fm'].includes(k)?'learn':k)
const noteID=i=>(i<15?'sd':'fm')+'.html#s'+String(i<15?i+1:i-14).padStart(2,'0')
// 保留原有工具編號，讓舊的場次與工具連結繼續有效。
const activeTools=links.flatMap((item,i)=>item?[[...item,i]]:[])
const toolNames=['全部','GitHub','講者與活動','音樂與影音','模型與開發','硬體與文件']
function toolGroup(i){return links[i][1].includes('github.com')?1:[0,1,3,11,20,26,31,35,44,51,54,55,56,57].includes(i)?2:[9,12,24,27,28,30,34,36,50,52,53].includes(i)?3:[14,15,16,17,18,29,39].includes(i)?5:4}
function filters(arr){return '<div class="tabs" id="filter">'+arr.map((s,i)=>'<button data-i="'+i+'" class="'+(!i?'active':'')+'">'+s+'</button>').join('')+'</div>'}
const toolTips={52:'從八小節開始寫和弦與旋律，準備 Suno 提示詞和 WAV 音檔。',53:'依心情、速度或拍號找旋律，試聽原曲、查看和弦圖譜，再改編自己的版本。'}
function toolsPage(){return lib('tools')+intro('AI 工具庫','包含講者作品與補充文件。點工具名稱前往官網，點人名回到介紹這項工具的段落。')+filters(toolNames)+activeTools.map(([l,u,i])=>'<div class="tool" data-cat="'+toolGroup(i)+'" id="t'+i+'">'+out(u,l)+(toolTips[i]?'<p>'+toolTips[i]+'</p>':'')+'<small>'+notes.map((n,j)=>n[6].includes(i)?'<a href="'+noteID(j)+'">'+n[1]+' →</a>':'').join('')+'</small></div>').join('')}
function guide(i){if(!guides[i])return lib('guide')+intro('實作教學')+'<div class="section">'+tutorials()+'</div>'
 const related=labPrompts.find(p=>p.guide===Number(i))
 const back=related?'　<a class="a" href="#prompts/'+related.id+'">到指令庫查看 →</a>':''
 const [t,d,img,steps,prompt,r]=guides[i];return lib('guide')+'<article>'+intro(t,d)+steps.map((s,i)=>'<p><time>0'+(i+1)+'</time>'+s+'</p>').join('')+'<aside><b>可以這樣交代給 AI</b><p>'+prompt+'</p><button class="a" id="copy">複製提示詞</button>'+back+'</aside>'+ref(r)+'</article>'}
function catalog(){const cats=['全部',...new Set(projects.map(x=>x[0]))];return intro('作品分享','我們做過的網站與小實驗，點選後會在新分頁開啟。')+filters(cats)+'<div class="grid">'+projects.map(([g,t,d,s,img])=>img?'<div data-cat="'+cats.indexOf(g)+'">'+tile(t,d,img,base(s))+'</div>':'').join('')+'</div>'+projects.map(([g,t,d,s,img])=>!img?'<div data-cat="'+cats.indexOf(g)+'">'+show(t,d,base(s))+'</div>':'').join('')}
const sticker=(x)=>'<a class="row line" href="'+x[1]+'" target="_blank" rel="noreferrer">'+(x[2]?'<img loading="lazy" alt="" src="'+x[2]+'">':'')+'<b>'+x[0]+'</b><span>LINE ↗</span></a>'
const support=()=>intro('支持我們','如果一篇筆記省下你的摸索時間，或有一首歌剛好陪你度過了一晚，歡迎把它分享給朋友。')+'<section class="section">'+start('把我們帶進聊天室','line','看 14 套貼圖')+stickers.slice(0,3).map(sticker).join('')+'</section><section class="section"><h2>請我們喝杯咖啡</h2><p>點圖片放大，以對應 App 掃碼。送出前請自行確認收款對象、幣別與金額。</p><div class="grid qr">'+[['OKX Pay','okx-pay'],['Binance Pay','binance-pay']].map(([t,f])=>'<div><h3>'+t+'</h3><a target="_blank" href="assets/'+f+'.jpg"><img loading="lazy" alt="'+t+' 收款碼" src="assets/'+f+'.jpg"></a></div>').join('')+'</div></section><section class="section qr"><h2>OKX Card 申請邀請</h2><p>我自己有在用 OKX Card。最方便的是，暫時用不到的 USDG 放在 OKX Pay 裡可以累積獎勵，要買東西時，我就用 Apple Pay 感應付款。</p><div class="cardperks"><p><strong>4% 年化獎勵</strong>一般用戶完成身分驗證、啟用 Pay，並在 X Layer 持有至少 1 USDG，前 10,000 USDG 適用 4% 年化獎勵率。獎勵率會變動，並非保證利息。</p><p><strong>2% 消費回饋</strong>一般用戶用 OKX Card 扣款 USDG，符合資格的消費可獲 2% 回饋，每月上限為等值 5 美元的 USDG。</p></div><p>用 Android 的朋友也可以試試 Google Pay。把符合資格的 OKX Card 加入 Google 錢包，開啟 NFC 並設為預設感應支付錢包，就能在支援感應付款的店家使用。</p><p class="muted">可用功能與獎勵依地區、卡片及帳戶資格而異，請以 App 顯示為準。穩定幣仍有價格波動風險。</p><p>這是辦卡推薦連結，不會匯款給我們。若使用邀請碼 20026284，我們可能獲得推薦獎勵。</p><img loading="lazy" src="assets/okx-card.jpg" alt="OKX Card 申請邀請碼">'+ref([['前往申請','https://okx.com/join/20026284'],['手機支付','https://www.okx.com/zh-hant/help/whats-okx-card'],['年化獎勵','https://www.okx.com/zh-hant/help/adjustment-to-usdg-rewards-apy-in-okx-pay'],['回饋條件','https://www.okx.com/zh-hant/help/okx-card-cashback-program-faq'],['官方費用說明','https://www.okx.com/zh-hant/help/what-fees-apply-when-im-using-my-okx-card']])+'</section>'+show('訂閱與分享','到 YouTube、Podcast 聽聽我們，也歡迎轉貼給朋友。','#channels')
const pages={prompts:promptLibrary,home,learn:()=>lib('learn')+intro('上課筆記','從 AI 年會與未來祭，到塔羅、靈氣和銀河紅月。選一堂課，跟著錄音波形找重點。')+'<div class="section">'+pair()+'</div>'+show('跟著做一次','剪 Podcast、架節目網站、製作 MV。','#guide')+show('找當天提過的工具','GitHub、講者網站與技術文件。','#tools'),tools:toolsPage,guide,projects:catalog,channels:()=>intro('頻道與節目')+channels.map(([t,d,r])=>'<section class="section"><h2>'+t+'</h2><p>'+d+'</p>'+ref(r)+'</section>').join(''),support,line:()=>'<a class="a" href="#support">← 支持我們</a>'+intro('LINE 貼圖圖鑑','點各套名稱前往 LINE STORE。')+ref([['羊咩咩貼圖展',base('azuremoon-lamb-gallery')],['創作者商店','https://store.line.me/stickershop/author/1080803/zh-Hant']])+stickers.map(sticker).join(''),about:()=>intro('月光下的工程師與音樂家','一個人習慣拆開流程，一個人習慣聽旋律。錄音鍵按下去，我們就從今天發生的小事聊起。')+bio()+show('一起聽 Penny 喵喵 Talk','從一趟旅行、一頓飯開始。',penny)+show('一起看我們做的東西','把聲音畫成故事，把旅程做成網站。','#projects')}
const dlg=$('dialog'),input=$('input')
const records=[...labPrompts.map(p=>[p.title,'#prompts/'+p.id,p.description+' '+p.note]),...courseIndex,...Object.entries(routes).map(([k,v])=>[v,['fm','sd'].includes(k)?k+'.html':'#'+k]),...notes.map((n,i)=>[n[1]+'｜'+n[2],noteID(i),n.join(' ')]),...activeTools.map(([l,u,i])=>[l,'#tools/t'+i,u]),...guides.map((g,i)=>[g[0],'#guide/'+i,g.join(' ')]),...projects.map(a=>[a[1],base(a[3]),a[2]]),...channels.map(a=>[a[0],'#channels',a[1]]),...stickers.map(a=>[a[0],a[1]])]
function results(){let terms=input.value.trim().toLowerCase().split(/\s+/);$('#results').innerHTML=records.filter(r=>terms.every(t=>r.join(' ').toLowerCase().includes(t))).map(([l,u])=>u.startsWith('http')?out(u,l):'<a href="'+u+'">'+l+'</a>').join('')||'<p>找不到符合的內容，試試「剪輯」或「Suno」。</p>'}
input.oninput=results;$('#find').onclick=()=>{input.value='';results();dlg.showModal();input.focus()}
function theme(v){document.body.classList.toggle('light',v);$('#theme').textContent=v?'☾':'☼';try{localStorage.labTheme=v?'light':'dark'}catch{}}
try{theme(localStorage.labTheme==='light')}catch{}
$('#theme').onclick=()=>theme(!document.body.classList.contains('light'))
const menu=$('#menu');menu.onclick=()=>menu.setAttribute('aria-expanded',$('nav').classList.toggle('show'))
function render(){
 let [k,arg]=location.hash.slice(1).split('/');if(k==='study'){location.replace(['tarot.html#s04','tarot.html','reiki.html','reiki.html#s04','moon.html'][arg]||'#learn');return}if(['sd','fm'].includes(k)){location.replace(arg&&/^\d+$/.test(arg)?noteID(Number(arg)):k+'.html');return}if(!Object.hasOwn(pages,k))k='home'
 document.title=(k==='home'?'蒼月喵研究室':routes[k])+' · Luna Taby Lab'
 $('nav').classList.remove('show');menu.setAttribute('aria-expanded','false')
 document.querySelectorAll('nav a').forEach(a=>{const current=a.hash==='#'+(['prompts','guide','sd','fm','tools'].includes(k)?'learn':k==='line'?'support':k);if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 main.innerHTML=k==='home'?home():'<div class="wrap page">'+pages[k](arg)+'</div>'
 if(k==='prompts')bindPrompts(arg)
 if($('#filter'))$('#filter').onclick=e=>{let b=e.target.closest('button');if(!b)return;document.querySelectorAll('#filter button').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('[data-cat]').forEach(x=>x.hidden=b.dataset.i!=='0'&&x.dataset.cat!==b.dataset.i)}
 if($('#copy'))$('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(guides[arg][4]);b.textContent='已複製'}catch{window.getSelection().selectAllChildren($('aside p'));b.textContent='已選取，請複製'}}
 draw();main.focus({preventScroll:true});window.scrollTo(0,0)
 if(arg&&/^(day[123]|t?\d+)$/.test(arg))document.getElementById(/^\d/.test(arg)?'n'+arg:arg)?.scrollIntoView()
}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(dlg.open)dlg.close();if(a.getAttribute('href')===location.hash){e.preventDefault();render()}})
let saved=[];window.onbeforeprint=()=>{saved=[...document.querySelectorAll('details:not([open])')];saved.forEach(d=>d.open=true)};window.onafterprint=()=>saved.forEach(d=>d.open=false)
window.onhashchange=render
function draw(){
 let seed=337,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function setup(c){let w=c.clientWidth,h=c.clientHeight,r=Math.min(2,devicePixelRatio);c.width=w*r;c.height=h*r;let g=c.getContext('2d');g.scale(r,r);return [g,w,h]}
 document.querySelectorAll('.feature canvas').forEach((c,j)=>{let [g,w,h]=setup(c);
 if(j>1){
  g.strokeStyle=['#e6bafa88','#8addca88','#ffb59999'][j-2];g.lineWidth=.9
  for(let i=0;i<32;i++){
   g.beginPath()
   if(j===2){g.save();g.translate(w*.86,h*1.23);g.rotate(-1+i*.048);g.roundRect(-w*.1,-h*.98,w*.2,h,8);g.restore()}
   if(j===3)g.ellipse(w*.85,h*.84,16+i*5,6+i*2.6,-.64,0,Math.PI*2)
   if(j===4)g.arc(w*.79+i*1.2,h*.55,h*(.23+i*.017),0,Math.PI*2)
   g.stroke()
  }
  return
 }
 for(let i=0;i<40;i++){g.beginPath();for(let x=0;x<w;x+=2){let y=j?h*1.36-i*3-100*Math.cos(x/w*5+i*.024)+35*Math.sin(x/w*7+i*.055):h*.9+i*2+Math.sin(x*.017+i*.066)*h*.29-75*Math.exp(-Math.pow((x/w-.94)*6,2));g.lineTo(x,y)}g.strokeStyle=j?'#9bafff88':'#82e2d8a0';g.lineWidth=.8;g.stroke()}})
 if(!$('#sky'))return
 let [g,w,h]=setup($('#sky')),mob=w<=700,x=mob?w*.55:w*.5+Math.min(w*.243,348),y=mob?h-148:h*.458,r=mob?93:Math.min(h*.317,w*.137)
 const glow=(rad,col)=>{let f=g.createRadialGradient(x,y,0,x,y,rad);f.addColorStop(0,col);f.addColorStop(1,'#0a172900');g.fillStyle=f;g.fillRect(0,0,w,h)}
 glow(r*3.6,'#30639c');glow(r*1.7,'#76bad5')
 for(let i=0;i<w*.35;i++){let X=rand()*w,Y=rand()*h;g.fillStyle='rgba(212,237,255,'+rand()*(mob&&Y<h-250||!mob&&X<w*.5?.28:.95)+')';g.beginPath();g.arc(X,Y,rand()*1.18,0,7);g.fill()}
 g.save();g.translate(x,y);g.scale(r/160,r/160)
 for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,214+i*54,190-i*37,-.51,0,7);g.strokeStyle='#b3e7ff55';g.lineWidth=.9;g.stroke()}
 for(let [a,b] of [[-187,-73],[189,34],[-238,175],[95,-187]]){g.fillStyle='#ffe8b7';g.beginPath();g.arc(a,b,3,0,7);g.fill()}
 g.beginPath();g.arc(0,0,160,0,7);let f=g.createLinearGradient(-110,-125,95,154);f.addColorStop(0,'#fff4d4');f.addColorStop(.5,'#d4ecf7');f.addColorStop(1,'#83b8d6');g.fillStyle=f;g.fill()
 g.save();g.clip()
 for(let i=0;i<4400;i++){let a=rand()*320-160,b=rand()*320-160;g.fillStyle='rgba(37,95,124,'+rand()*.049+')';g.beginPath();g.arc(a,b,i<90?rand()*31:rand()*2,0,7);g.fill()}
 const t=((Date.now()-Date.UTC(2000,0,6,18,14))/86400000/29.53059%1+1)%1
 g.fillStyle='rgba(16,47,78,.62)'
 g.beginPath()
 const sideMoon=t<.5?1:-1
 g.moveTo(-165*sideMoon,-160)
 for(let b=-160;b<=160;b++)g.lineTo(sideMoon*Math.sqrt(25600-b*b)*Math.cos(2*Math.PI*t),b)
 g.lineTo(-165*sideMoon,160);g.fill()
 g.restore()
 for(let i=0;i<3;i++){g.fillStyle=['#36526e','#203952','#11253e'][i];g.beginPath();for(let a=-1100;a<=1100;a+=4){let b=145+i*35-54*Math.cos(a*.019+i)*Math.sin(a*.006)-rand()*5-14*Math.cos(a*.042+i);g.lineTo(a,b)}g.lineTo(1100,600);g.lineTo(-1100,600);g.fill()}
 const ink='#071320'
 function shape(d,color,line,width=1.5){
   const path=new Path2D(d)
   if(color){g.fillStyle=color;g.fill(path)}
   if(line){g.strokeStyle=line;g.lineWidth=width;g.stroke(path)}
 }
 g.lineCap='round'
 shape('M-1250 520 L-400 230 Q0 49 400 230 L1250 520Z',ink)
 const catScale=mob?.76:.71
 g.translate(0,140*(1-catScale));g.scale(catScale,catScale)
 const tail='M32 132 C81 158 139 142 131 99 C128 78 104 82 109 98'
 shape(tail,null,'#89bad4',20);shape(tail,null,ink,18)
 const fur=g.createLinearGradient(0,-93,0,143)
 fur.addColorStop(0,'#183451');fur.addColorStop(.47,'#0a1c32');fur.addColorStop(1,ink)
 shape('M-63 144 Q-76 112 -48 79 L-51 82 Q-40 55 -34 47 Q-63 37 -75 14 L-69 15 L-79 1 L-72 4 Q-73 -14 -65 -30 Q-76 -72 -68 -104 Q-45 -95 -26 -65 Q0 -72 26 -65 Q45 -95 68 -104 Q76 -72 65 -30 Q73 -14 72 4 L79 1 L69 15 L75 14 Q63 37 34 47 Q40 55 51 82 L48 79 Q76 112 63 144',fur,'#b0def3',2)
 for(const side of [-1,1]){
  g.save();g.scale(side,1)
  shape('M41 -56 Q54 -78 63 -88 L60 -38 L55 -52 L54 -44Z M10 -64 L25 -62 L12 -34 L15 -49 L6 -37Z M69 -16 L49 -9 L69 -5Z M69 3 L47 6 L65 13Z','#325373')
  shape('M13 9 Q49 6 90 13 M21 15 Q60 17 85 31 M29 75 Q17 98 22 127 M6 133 Q16 122 31 131','#0000','#537992',1.3)
  const eye=side<0?'#42dfff':'#ffb437'
  g.shadowBlur=13;g.shadowColor=eye
  shape('M10 -18 Q25 -38 48 -30 Q46 -3 24 -6 Q15 -7 10 -18',eye)
  g.shadowBlur=0
  shape('M29 -30 Q40 -17 29 -7 Q18 -17 29 -30',ink)
  g.beginPath();g.arc(25,-24,2.6,0,7);g.fillStyle='#fff';g.fill()
  g.restore()
 }
 shape('M-5 2 Q0 0 5 2 L0 7Z','#9cb3c3')
 shape('M-31 46 Q0 61 31 46',null,'#789cb3',2)
 shape('M3 53 A12 12 0 1 0 12 70 A11 11 0 0 1 3 53','#ffdc99')
 g.restore()
 const [p]=setup($('#phase'))
 p.fillStyle='#45576c';p.beginPath();p.arc(13.5,13.5,13,0,7);p.fill();p.fillStyle='#fce7bb'
 for(let b=-13;b<=13;b++){let v=Math.sqrt(169-b*b),c=v*Math.cos(2*Math.PI*t);p.fillRect(13.5+(t<.5?c:-v),13+b,v-c,1)}
 $('#moontext').textContent='今夜約為'+['新月','眉月','上弦月','盈凸月','滿月','虧凸月','下弦月','殘月'][Math.round(t*8)%8]+'　'+Math.round((1-Math.cos(2*Math.PI*t))*50)+'% 亮面'
}
let timer;window.onresize=()=>{clearTimeout(timer);timer=setTimeout(draw,140)};render()


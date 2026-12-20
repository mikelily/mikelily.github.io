const labPrompts = [{
  id: 'suno',
  title: 'Suno 大量歌曲快速評審',
  description: '一次生成好幾版，先聽哪一首？讓 Codex 逐首試聽，比較咬字、人聲和副歌，排出前三名，標出值得回聽的秒數。',
  note: '順手幫你整理檔案｜每版的 Chrome 分頁錄音都會存成 WAV 分析副本，依歌名和版本整理在本機。正式發行請用官方音源。',
  text: `請幫我建立並實測一套可重複使用的「Suno 音樂試聽與選歌助手」。我會提供有權錄製與分析的歌曲連結、版本名稱和可用的歌詞。目標是讓我先聽最值得回聽的幾首。

一、先測試能不能真的聽
檢查本機檔案、瀏覽器操作和直接理解 WAV 音訊的能力。缺少音訊理解能力時，說明限制，仍可建立錄音工具，但不要假裝聽過。若需要外部服務處理音檔，先取得我的同意。

二、製作本機 Chrome 小工具
請直接用 HTML、JavaScript、getDisplayMedia 和 Web Audio API 實作，在 localhost 執行。由我選取 Suno 分頁、勾選分享分頁音訊並確認。只收指定分頁音訊，排除麥克風和系統音訊，不保存畫面，不讀帳號憑證或快取。先用合成音測試，再錄一小段歌確認能回聽。
顯示音量與時間，偵測出聲才開始錄，保留約 0.2 秒前音。支援 15、30、60 秒、自訂、全曲、手動停止、回放和重錄。提示長靜音、疑似削波和截斷。可在同一次分享內換歌分檔，結束時停止所有分享軌道。

三、批次錄音與歸檔
有操作權限時請控制播放器，逐一核對歌曲和版本，再播放、錄音、暫停。每版保存為至少 24 kHz、16 位元雙聲道 PCM WAV，放在「下載/Suno 試聽/歌名/版本_日期時間.wav」。若瀏覽器需要我授權資料夾，請提示我選取。無法直接寫入時，提供下載並說明哪些檔案尚未歸檔。不要覆蓋舊檔。
建立本機索引，記錄連結、版本、錄音範圍、檔名、評審結果和待辦。中斷後接續，複聽優先使用已有的有效錄音。

四、實聽與排名
直接聽每版音訊，長曲可分段重疊聽完。局部重唱可先比修改句與前後各 5～10 秒，註明只聽了哪一段。整首重製或換歌手需全曲聽完。相近版本可用音量拉近的副本隨機換序複聽，再揭曉版本。不可用歌詞、波形或 Suno Listen 文字報告代替實聽。
滿分 100 分，咬字與歌詞正確性 25、人聲與情緒 20、旋律與副歌記憶點 20、編曲與段落銜接 15、音訊品質 10、耐聽度 10。缺少原詞或聽不清楚時標記待確認，別硬給總分。先排除錄音本身造成的問題。
按歌名分組列出比較表、推薦前三名、試聽連結、優缺點和疑點起訖時間。說明第一名勝在哪一句，哪些地方值得我親自回聽。版本不足或都不適合可以從缺。最後附本機儲存位置與未完成項目。
只做試聽和推薦，不操作官方下載、付費生成、按讚或發布。錄音僅供分析，正式發行使用官方音源。請把工具和操作步驟留在本機供下次使用。`
}]

labPrompts.push({
  id: 'direct-shot-tension',
  version: '0.1',
  title: '鏡頭張力導演',
  description: '我們把網路上關於動畫透視、動作設計和聲音節奏的資料，整理成這個 Codex Skill。給它一張首幀、一段故事或現有分鏡，就能協助撰寫和調整可靈（Kling 4.5）的影片提示詞。',
  note: '已試寫提示詞，尚未用可靈 4.5 生成影片驗證。歡迎先參考使用。',
  text: `請擔任「鏡頭張力導演」，依據我提供的首幀、故事或原稿，幫我寫出適合可靈 Kling 4.5 的影片提示詞。只提供文字，不代為生成或上傳素材。

先看首幀已發生的動作，再決定下一拍。若沒有圖片，可從文字起稿。多張候選請分開判斷，說明是否要修圖或只需調整開場。不要讓已接觸的物件倒退重來。

保留我的角色、場景、片長、故事結局與聲音要求。依需要選擇下列方法：
1. 用同一畫面的近物細節、遠方特徵和固定參照物表達透視。交代目標在哪裡、彼此距離如何改變。
2. 找出支點、重心、發力方向與延遲反應。允許衣角或動作線暫時拉長，接觸與回穩時要認得角色、手勢與道具。
3. 一鏡先保留一個主動作。最重要的接觸才考慮短促改變畫法，說清楚什麼時候回到原本的畫風。安靜場景也能靠停頓建立張力。
4. 寫出哪些聲音消失、留下什麼，以及在哪個動作恢復。若指定完全靜音，就不要加心跳或音效。

請先給我可直接使用的完整提示詞，再用繁體中文簡述重要調整和驗收重點。需要時另列負面詞。若指定影片長度，檢查時間銜接。沒看過成片時，不要聲稱已實測效果。

我的故事、片長或原始提示詞如下：`
})

function tensionGuide(item) {
  const file = 'downloads/' + item.id + '-v' + item.version
  return `<div class="prompt-actions">
    <a class="cta" download href="${file}.zip">下載 Skill（ZIP）</a>
    <button class="a" aria-live="polite">複製通用提示詞</button>
    <a class="a" download href="${file}.txt">下載 TXT</a>
    <a class="a" href="https://github.com/mikelily/mooncat-skills" target="_blank" rel="noopener noreferrer">GitHub 原始檔 ↗</a>
  </div>
  <h3>第一拍怎麼接？</h3>
  <p>假設首幀裡，腳尖已經碰到水面。只寫「少女衝進水坑」，可能讓動作重來一次。試著從這一刻接下去。</p>
  <blockquote>腳尖壓下，水珠擦過低處的鏡頭。遠方的橋墩仍在原位，她的身影從水花後方衝出。鞋底離地後，才聽見水珠落回水面。</blockquote>
  <details><summary>用 Codex 安裝與試用</summary>
    <p>下載 ZIP 並解壓縮。先檢查內容，把整個 <code>direct-shot-tension</code> 資料夾放到家目錄下的 <code>.agents/skills/</code>。確認技能資料夾內直接看得到 <code>SKILL.md</code>。如果清單未更新，重新啟動 Codex。</p>
    <p>裝好後可以這樣說</p><pre>$direct-shot-tension 請比對首幀與原稿，保留故事結局，只調整開場 6 秒的動作與聲音。先不要生成影片。</pre>
    <p>只寫提示詞時，不需要其他技能。<a class="a" href="https://developers.openai.com/codex/skills/" target="_blank" rel="noopener noreferrer">Codex 安裝說明 ↗</a></p>
  </details>
  <details><summary>免安裝，查看通用提示詞</summary><p>把這段貼到 AI 對話，再附上你的故事或首幀。圖片分析需要支援看圖的工具。</p><pre data-prompt></pre></details>
  <p class="tip-link">免費使用。若它幫你省下了調整鏡頭的時間，歡迎<a class="a" href="#support">請我們喝杯咖啡 →</a></p>`
}

function selectedPrompt(id) {
  return labPrompts.find(p => p.id === id) || labPrompts[0]
}
function promptLibrary(id) {
  const item = selectedPrompt(id)
  const tension = item.id === 'direct-shot-tension'
  return lib('prompts') + `<h1 class="library-title">指令庫</h1>
  <div class="library">
    <div class="directory" role="navigation" aria-label="指令目錄">
      ${labPrompts.map((p,i)=>`<a href="#prompts/${p.id}" ${p===item?'aria-current="page"':''}><small>${String(i+1).padStart(2,'0')}</small>${p.title}</a>`).join('')}
    </div>
    <article>
      <small>${tension?'影片　/　Codex Skill　·　v'+item.version+'　·　待實測':item.guide==null?'音樂　/　完整流程':'Podcast　/　完整流程'}</small>
      <h2>${item.title}</h2><p>${item.description}</p>
      ${item.note?`<p class="file-note">${item.note}</p>`:''}
      ${tension ? tensionGuide(item) : item.guide==null ? `
      <div class="prompt-actions"><button class="cta" aria-live="polite">複製指令</button></div>
      <details><summary>查看完整指令</summary><pre data-prompt></pre></details>` : `
      <div class="pod-links"><a href="#guide/${item.guide}">實作教學 →</a>${out(item.guide?penny:edit+'/#edits','示範網站')}</div>
      <div class="pod-links">${podcastFiles(item.guide)}</div>
      ${podcastCopies(item.guide)}`}
    </article>
  </div>`
}
function bindPrompts(id) {
  if (selectedPrompt(id).guide!=null) return
  const pre = document.querySelector('.library [data-prompt]')
  if (!pre) return
  pre.textContent = selectedPrompt(id).text
  document.querySelector('.prompt-actions button').onclick = async function(){
    try {
      await navigator.clipboard.writeText(pre.textContent)
      this.textContent='已複製 ✓'
    } catch {
      pre.parentElement.open=true
      window.getSelection().selectAllChildren(pre)
      this.textContent='已選取，請手動複製'
    }
  }
}

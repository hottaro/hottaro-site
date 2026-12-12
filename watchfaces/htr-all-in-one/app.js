'use strict';
const config = window.HTR_CONFIG || {};
const siteLocales = window.HTR_LANGUAGES.locales;
const tr=(text,locale)=>window.HTR_I18N.t(text,locale);
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const zones={
 time:{number:'01 / TIME & CALENDAR',title:'大字时间，熟悉的日期。',description:'七段数字随久坐程度从下往上变红，提醒起身活动。简体中文显示城市·省份简称、农历与中国节假日；繁体中文日期如 11/3 二，日历行显示月相与周数。日文使用 11/3 火，其他语言的星期沿用英文，如 TUE 11/3。',tags:['大号七段时间','16 种设置语言','中文农历与假期','英日月相与周数'],bounds:[14,3,72,49]},
 heart:{number:'02 / HEART RATE',title:'把心率放回时间里。',description:'4 小时曲线按心率区间着色。最高、最低值与发生时刻自动避让曲线和数字。缺测时曲线断开，下方灰条标出缺测时段。心形左侧的箭头表示短期趋势，当前与静息心率同屏。',tags:['4 小时曲线','极值与时刻','短期趋势','静息心率'],bounds:[4,52,92,23]},
 body:{number:'03 / BODY STATUS',title:'身体状态，集中呈现。',description:'默认显示压力、呼吸频率、身体电量；可配置位置还可选择血氧、恢复时间、最大摄氧量。数据取决于机型与已有记录。',tags:['压力 / 呼吸','身体电量','血氧','恢复 / 最大摄氧量'],bounds:[81,34,15,18]},
 activity:{number:'04 / DAILY ACTIVITY',title:'今天的积累，看得见。',description:'步数可配连续绿色目标进度条。进度条也能改为电量或身体电量。运动数据可选卡路里、今日或本周距离、强度分钟、楼层与太阳能强度。',tags:['今日卡路里','步数与目标','本周距离','楼层 / 太阳能'],bounds:[9,17,82,16]},
 weather:{number:'05 / WEATHER',title:'出门前，一眼有数。',description:'同屏显示当前天气、高低温、体感和表温。可选湿度、UVI、露点、降雨概率和风速风向。气压后的箭头显示趋势。天气可使用 Garmin 缓存或在支持的机型上选择 OpenWeather。',tags:['当前与高低温','体感 / 表温','降雨概率','气压趋势'],bounds:[15,75,70,18]}
};
function selectZone(key){const z=zones[key]; $$('#explore [role=tab]').forEach(b=>{b.setAttribute('aria-selected',b.dataset.zone===key);b.tabIndex=b.dataset.zone===key?0:-1;});$('#zone-panel').setAttribute('aria-labelledby','zone-tab-'+key);$('#zone-panel').innerHTML=`<span class="zone-number">${z.number}</span><h3>${z.title}</h3><p>${z.description}</p><ul>${z.tags.map(t=>`<li>${t}</li>`).join('')}</ul>`;const [left,top,width,height]=z.bounds;const dial={left:45.8,top:2.6,width:46.2,height:92.4};Object.assign($('#region-highlight').style,{left:(dial.left+left*dial.width/100)+'%',top:(dial.top+top*dial.height/100)+'%',width:(width*dial.width/100)+'%',height:(height*dial.height/100)+'%'});}
$$('[data-zone]').forEach(b=>b.addEventListener('click',()=>selectZone(b.dataset.zone)));selectZone('time');
function normalize(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s·/—–-]/g,'');}
const guides={
 install:{title:'下载与安装',steps:[['确认手表完整型号','在 Connect IQ 商店的兼容设备列表核对你的手表完整型号。'],['打开 Connect IQ 商店','在手机上连接 Garmin 手表，通过本页的免费试用按钮打开 Connect IQ 商店页面。'],['安装并同步到设备','在对应表盘页面选择安装，并按提示完成同步；若有权限请求，请阅读说明后授权。'],['在手表上选用 HTR 表盘','进入设备的表盘选择界面，启用已安装的 HTR；具体按键操作以你的机型手册为准。']],note:'安装后可完整试用 5 天。也可以在 Connect IQ 中搜索 HTR All-in-One Watch Face。'},
 unlock:{title:'获取本机的永久解锁码',steps:[['记录本机的 8 位设备码','试用到期后，心率曲线区域显示到期提示及本机设备码；日文为「試用期間終了」和「デバイスコード」。提前购买也可查看，方法见下方提示。'],['通过微信联系并付款','添加微信 nsfuture98，提供手表完整型号和本机设备码，再按回复中的付款指引操作。'],['收到 8 位字母数字解锁码','确认付款后，由工作人员发放本机解锁码。请保留订单、设备码及解锁码。解锁码与手表绑定，勿把设备码当成解锁码填入。'],['填入手机设置，保存并同步','在 Garmin Connect 或 Connect IQ 的 HTR 表盘设置中找到「解锁码」，填入收到的代码并保存；手表同步后恢复全部功能。']],note:'提前查看设备码：在「解锁码」栏输入任意占位值并保存同步，表盘会提示「解锁码不正确」并显示设备码。获得正式解锁码后替换占位值并保存同步。'},
 settings:{title:'22 个位置，自由更换或留空',steps:[['进入手机端表盘设置','在 Garmin Connect 或 Connect IQ 中打开 HTR 表盘设置。手机端菜单支持 16 种语言。'],['选择需要修改的位置','顶部 3 格、上方 6 格、左右侧各 3 格、天气 5 格、底栏 2 格，共 22 个位置。大时钟、心率区、蓝牙 / 通知状态列固定。'],['选择数据，也可以设为空白','从适合格子宽度的数据中选择，也可设为空白。字号和单位自动适配，读不到的数据显示「--」。'],['顶部状态','顶部可选城市、天气更新时间或状态。状态显示勿扰、闹钟数和月相；勿扰和闹钟仅在启用时出现。'],['选择心率极值颜色','「最高/最低心率按区间着色」默认关闭，两个数值保持白色；开启后与所在曲线段一致，发生时间仍为白色。'],['按需打开秒数，保存同步','「显示秒数（唤醒时）」默认关闭，可按需要开启。最后保存设置，让更改同步至手表。']],note:'露点与 UVI 需要支持相应接口的机型。睡眠分数、HRV、AQI 是当前无数据的预留项。'}
};
const internationalPaymentSteps = [
  [
    "填写设备码并用 PayPal 付款",
    "打开 PayPal，选择金额，并在结账时输入手表设备码。额外支持自愿，各档授权一致。"
  ],
  [
    "通过邮件接收解锁码",
    "确认付款后，解锁码会发至结账时使用的邮箱。漏填设备码或未收到解锁码时，请使用付款区的帮助邮箱。"
  ]
];

function guideSteps(key) {
  const steps = guides[key].steps;
  if (key !== 'unlock' || window.HTR_I18N.language === 'cn') return steps;
  return [steps[0], ...internationalPaymentSteps, steps[3]];
}

let currentGuide = 'install';
function selectGuide(key){currentGuide=key;const g=guides[key];$$('[data-guide]').forEach(b=>{b.setAttribute('aria-selected',b.dataset.guide===key);b.tabIndex=b.dataset.guide===key?0:-1;});$('#guide-content').setAttribute('aria-labelledby','guide-tab-'+key);const note=key==='install'&&validLink(currentStoreUrl())?'安装后可完整试用 5 天。若暂时无法下载，请检查商店兼容列表与设备连接。':g.note;$('#guide-content').innerHTML=`<h3>${g.title}</h3><ol>${guideSteps(key).map(([title,text])=>`<li><div><strong>${title}</strong>${text}</div></li>`).join('')}</ol><p class="guide-note">${note}</p>`;}
$$('[data-guide]').forEach(b=>b.addEventListener('click',()=>selectGuide(b.dataset.guide)));selectGuide('install');
$$('[role=tablist]').forEach(list=>list.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(e.key))return;const tabs=[...list.querySelectorAll('[role=tab]')];const index=tabs.indexOf(document.activeElement);if(index<0)return;e.preventDefault();let next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+tabs.length)%tabs.length;tabs[next].click();tabs[next].focus();}));
let toastTimer;function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),4000);}
async function copyText(text){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);toast('已复制，可粘贴保存或分享');}else{throw new Error('unavailable');}}catch{const field=document.createElement('textarea');field.value=text;field.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(field);field.select();let copied=false;try{copied=document.execCommand('copy');}catch{}field.remove();toast(copied?'已复制，可粘贴保存或分享':'浏览器未允许复制，请选中链接或文字手动复制');}}
$('#copy-guide').addEventListener('click',()=>{const g=guides[currentGuide];copyText(`${tr('HTR 全能运动表盘')}｜${tr(g.title)}\n\n${guideSteps(currentGuide).map(([a,b],i)=>`${i+1}. ${tr(a)}\n${tr(b)}`).join('\n\n')}\n\n${$('#guide-content .guide-note').textContent}`);});
function validLink(value){try{const u=new URL(value);return u.protocol==='https:'||u.protocol==='http:';}catch{return false;}}
function currentStoreUrl(){
  const localized = config.storeUrls?.[window.HTR_I18N.language];
  return validLink(localized) ? localized : config.storeUrl;
}
function updateStoreLinks(){
  const url = currentStoreUrl();
  $$('[data-store-link]').forEach(link => {
    if (validLink(url)) {
      link.href = url;
      link.target = '_blank';
    } else {
      link.href = '#guide';
      link.removeAttribute('target');
    }
  });
}
updateStoreLinks();
function updatePurchaseLinks() {
  const locale = window.HTR_I18N.language;
  const payment = config.paypal;
  if (payment && validLink(payment.url)) {
    $$('[data-paypal-link]').forEach(link => { link.href = payment.url; });
    $$('[data-local-price="international"]').forEach(label => { label.textContent = payment.price; });
  }
  if (config.wechatPrice) {
    $$('[data-local-price="cn"]').forEach(label => { label.textContent = config.wechatPrice; });
  }
  $$('[data-purchase-wechat]').forEach(label => { label.textContent = config.contactWechat; });

  const email = config.contactEmail;
  const template = payment?.emailTemplates?.[locale] || payment?.emailTemplates?.en;
  if (!email || !template) return;
  $$('[data-unlock-email]').forEach(link => {
    link.href = 'mailto:' + email;
    link.textContent = email;
  });
  $$('[data-unlock-mailto]').forEach(link => {
    link.href = 'mailto:' + email + '?subject=' + encodeURIComponent(template.subject)
      + '&body=' + encodeURIComponent(template.body);
  });
}

function paragraph(text, className) {
  const element = document.createElement('p');
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

const dialog = $('#action-dialog');
function openStore() {
  const url = currentStoreUrl();
  if (validLink(url)) {
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  $('#dialog-eyebrow').textContent = 'FREE DOWNLOAD / 5-DAY TRIAL';
  $('#dialog-title').textContent = '商店入口准备中';
  $('#dialog-body').replaceChildren(
    paragraph('当前商店链接不可用。请在 Connect IQ 中搜索 HTR All-in-One Watch Face。'),
    paragraph('先核对兼容机型，再安装并完整试用 5 天。', 'dialog-tip')
  );
  dialog.showModal();
}
$$('[data-action="install"]').forEach(button => button.addEventListener('click', openStore));
updatePurchaseLinks();
$('.dialog-close').addEventListener('click',()=>dialog.close());$('#dialog-done').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
$('.menu-toggle').addEventListener('click',()=>{const expanded=$('.menu-toggle').getAttribute('aria-expanded')==='true';$('.menu-toggle').setAttribute('aria-expanded',String(!expanded));$('.menu-toggle').setAttribute('aria-label',expanded?'打开导航':'关闭导航');$('#navigation').classList.toggle('open',!expanded);});$$('#navigation a').forEach(a=>a.addEventListener('click',()=>{$('#navigation').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','打开导航');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#navigation').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');}});
fetch('assets/heart-chart.svg').then(r=>{if(!r.ok)throw Error();return r.text();}).then(svg=>{$('#heart-chart').innerHTML=svg;updateExtremeColors();}).catch(()=>{const img=new Image();img.src='assets/heart-chart.svg';img.alt='四小时心率曲线功能示意';img.style.width='100%';$('#heart-chart').append(img);});

// Informational metric catalog; actual watch settings stay in the phone app.
const metrics=[
 ['activity','步数及目标进度'],['activity','今日卡路里'],['activity','今日距离'],['activity','本周距离'],['activity','今日强度分钟'],['activity','本周强度分钟'],['activity','爬楼层数'],['activity','太阳能充电'],
 ['body','压力'],['body','呼吸频率'],['body','身体电量'],['body','血氧'],['body','恢复时间'],['body','最大摄氧量'],
 ['weather','海拔'],['weather','日出'],['weather','日落'],['weather','体感温度'],['weather','表温'],['weather','湿度'],['weather','紫外线 UVI'],['weather','露点'],['weather','降雨概率'],['weather','气压及趋势'],['weather','风速风向'],
 ['device','电量'],['device','电池剩余天数'],['device','通知数'],['device','闹钟数'],['device','月相'],['device','顶部状态'],['weather','天气更新时间'],['weather','下一个日出或日落'],['weather','明天天气']
];
let currentCategory='all';
function renderMetrics(){const q=normalize($('#metric-query').value);const filtered=metrics.filter(([category,name])=>(currentCategory==='all'||category===currentCategory)&&normalize(name+' '+tr(name,'en')+' '+tr(name,'ja')+' '+tr(name)).includes(q));const list=$('#metric-list');list.replaceChildren();if(!filtered.length){const p=document.createElement('p');p.className='metric-empty';p.textContent='未找到匹配项。试试切换类别或输入其他关键词。';list.append(p);return;}filtered.forEach(([category,name])=>{const span=document.createElement('span');span.className='metric-chip '+category;span.textContent=name;list.append(span);});}
$$('[data-category]').forEach(b=>b.addEventListener('click',()=>{currentCategory=b.dataset.category;$$('[data-category]').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));renderMetrics();}));$('#metric-query').addEventListener('input',renderMetrics);renderMetrics();
const photoDialog=$('#photo-dialog');let photoIndex=1;let photoOriginal=false;
function showPhoto(index,original=false){photoIndex=index===1?1:2;photoOriginal=original;$('#photo-full').src='assets/enduro-'+(original?'real':'corrected')+'-0'+photoIndex+'.webp';$('#photo-full').alt='Enduro 真机照片'+photoIndex+(original?'原图':'校正版');$('#photo-original').textContent=original?'查看校正版':'查看原图';$('#photo-original').setAttribute('aria-pressed',String(original));$('#photo-caption').textContent=photoIndex+' / 2 · '+(original?'原始真机照片':'真机照片 · 构图与光线修正')+' · 数据与配置为拍摄时状态。';}
$('#photo-original').addEventListener('click',()=>showPhoto(photoIndex,!photoOriginal));
$$('[data-photo]').forEach(b=>b.addEventListener('click',()=>{showPhoto(Number(b.dataset.photo));photoDialog.showModal();}));$('.photo-close').addEventListener('click',()=>photoDialog.close());$('#photo-prev').addEventListener('click',()=>showPhoto(photoIndex===1?2:1));$('#photo-next').addEventListener('click',()=>showPhoto(photoIndex===1?2:1));photoDialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showPhoto(photoIndex===1?2:1);}});photoDialog.addEventListener('click',e=>{if(e.target===photoDialog){const r=photoDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)photoDialog.close();}});

const displayDemos={
 cn:{image:'assets/simulator-zh-131.png',kind:'simulator',lang:'zh-CN',label:'1.3.1 模拟器 · 中文',alt:'1.3.1 中文模拟器截图：南昌·赣、25/10 日 26、农历和元旦倒计时',title:'中文系统，保留熟悉的日常。',description:'城市按「城市·省份简称」显示，公历使用日/月、星期单字与两位年；下方保留农历和中国法定节假日倒计时。',points:['截图城市：南昌·赣','日期：25/10 日 26；中文城市分隔圆点已修正','农历 / 中国节假日：覆盖 2026–2030 年']},
 en:{image:'assets/simulator-en-131.png',kind:'simulator',lang:'en',label:'1.3.1 模拟器 · 英文',alt:'1.3.1 英文模拟器截图：Denver、SUN 10/25、17%、2026 和 W45',title:'English. Your date, at a glance.',description:'The date uses an English weekday followed by month/day, as in SUN 10/25. The city appears without a province abbreviation. The calendar row shows moon illumination, the year and ISO week number.',points:['Date: SUN 10/25 · weekday + month/day','City: Denver','Calendar row: 17% · 2026 · W45; no Chinese holiday countdown']},
 ja:{image:'assets/simulator-ja-131.png',kind:'simulator',lang:'ja',label:'1.3.1 模拟器 · 日文',alt:'1.3.1 日文模拟器截图：東京、10/25 日、17%、2026 和 W45',title:'日本語。曜日も、いつもの表記で。',description:'日付は「月/日 曜日」の順に表示します。曜日は「月火水木金土日」の一文字表記。都市名は「東京」のように表示し、カレンダー欄には月相・年・ISO週番号を表示します。',points:['日付：10/25 日（月/日・曜日）','都市：東京','カレンダー欄：17%・2026・W45。中国の祝日カウントダウンは表示しません']},
 basic:{image:'assets/developer-basic-131.png',kind:'demo',lang:'zh-CN',label:'DEVELOPER DEMO / 到期示意图',alt:'开发工具绘制的中文试用结束基础版示意图，显示小锁与示例设备码，非模拟器截图',title:'试用后的显示示意',description:'试用到期后，心率区显示本机设备码。此图为较早版本的示意，当前免费与授权范围见购买授权区。',points:['免费保留日历、完整天气和支持机型的本周统计。','4 小时曲线和六项高级身体数据需解锁。','小锁跟随数据，不随位置；授权永久绑定这块手表']}
};
const localizedDescriptions={
  "cn": {
    "lang": "zh-CN",
    "eyebrow": "HTR / 产品介绍",
    "title": "所需信息，一目了然。",
    "intro": "22 个位置，自选常看的数据。抬腕就能看清 4 小时彩色心率曲线，以及身体状态、运动、天气和日历。",
    "features": [
      "大号七段数字随久坐程度从下往上变红，对应 0–5 级。看时间时就能知道该起身活动了。",
      "4 小时曲线按心率区间着色。最高、最低值与发生时刻自动避让曲线和数字。缺测时曲线断开，下方灰条标出缺测时段。心形左侧的箭头表示短期趋势，当前与静息心率同屏。",
      "22 个位置可按需选择数据或留空。进度条可显示步数目标、电量或身体电量。",
      "适配 82 款佳明圆形 MIP 与 AMOLED 手表。",
      "默认使用 Garmin 天气，支持机型也可选择 OpenWeather。",
      "暗色描边时钟下方一行显示日期、电量与心率。画面每分钟移位，减少静态像素长时间点亮。抬腕恢复完整表盘。"
    ],
    "trial": "免费下载，全功能试用 5 天。到期后日历、完整天气和支持机型的本周统计仍免费。",
    "feedback": "欢迎反馈新版的问题和建议。经确认有效的建议，将获赠本表盘授权码。",
    "link": "查看付款与授权"
  },
  "en": {
    "lang": "en",
    "eyebrow": "HTR / PRODUCT OVERVIEW",
    "title": "Everything you need. At a glance.",
    "intro": "Use 22 customisable slots to keep the stats you check most in view. See your past 4 hours of heart rate in a colour-coded graph, alongside body stats, activity, weather and your calendar.",
    "features": [
      "Large seven-segment digits fill red from the bottom up as inactivity rises from level 0 to 5. A glance at the time tells you when to get moving.",
      "The 4-hour graph is coloured by heart-rate zone. Labels show the high and low with their times, positioned clear of the graph and other numbers. Gaps and grey bars mark missing readings. Current and resting heart rate share the screen, with a short-term trend arrow beside the heart icon.",
      "Choose data or leave any of the 22 configurable positions blank. The progress bar can show your step goal, battery level or Body Battery.",
      "Supports 82 round Garmin watches with MIP or AMOLED screens.",
      "HTR uses Garmin weather by default. OpenWeather is optional on supported models.",
      "A dim outline clock sits above a single line with date, battery and heart rate. The layout shifts every minute to reduce static pixel exposure. Raise your wrist to restore the full face."
    ],
    "trial": "Download free and try all features for 5 days. The calendar, full weather and weekly totals on supported watches stay free.",
    "feedback": "We welcome feedback on this update. Suggestions confirmed to be useful will receive an unlock code.",
    "link": "See payment and licence details"
  },
  "ja": {
    "lang": "ja",
    "eyebrow": "HTR / ウォッチフェイスの紹介",
    "title": "必要な情報を、ひと目で。",
    "intro": "22か所に表示するデータを選べます。手首を上げれば、ゾーン別に色分けした4時間の心拍グラフ、体の状態、アクティビティ、天気、カレンダーをひと目で確認できます。",
    "features": [
      "座り続ける時間に応じて、大きな7セグメント数字が下から赤くなります。レベルは0〜5で、時刻を見るついでに体を動かす目安がわかります。",
      "4時間のグラフを心拍ゾーン別に色分けします。最高・最低値と時刻のラベルは曲線や数字と重ならない位置に表示。記録がない時間帯は曲線を途切れさせ、灰色のバーで示します。現在と安静時の心拍数を同時に表示し、ハート横の矢印で短期トレンドを示します。",
      "22か所でデータの表示や非表示を選べます。進捗バーには歩数目標、バッテリー残量、Body Batteryを表示できます。",
      "円形MIP・AMOLEDのGarminウォッチ82機種に対応します。",
      "標準ではGarminの天気を使用し、対応機種ではOpenWeatherも選べます。",
      "暗い輪郭の時計の下に、日付、バッテリー残量、心拍数を1行で表示します。表示位置を毎分ずらし、同じ画素の長時間点灯を抑えます。手首を上げると全画面表示に戻ります。"
    ],
    "trial": "ダウンロード無料。すべての機能を5日間お試しいただけます。試用後もカレンダー、詳しい天気、対応機種での週間集計は無料です。",
    "feedback": "今回のアップデートへのご意見をお待ちしています。有効と確認されたご提案には解除コードをお送りします。",
    "link": "お支払いとライセンスの詳細"
  }
};

function renderLocalizedDescription(key) {
  const item = key === 'basic' ? null : (localizedDescriptions[window.HTR_I18N.language] || window.HTR_LOCALE_COPY?.description);
  const element = $('#localized-description');
  element.hidden = !item;
  if (!item) return;

  element.lang = item.lang;
  element.innerHTML = `<span class="zone-number">${item.eyebrow}</span><h3>${item.title}</h3>
    <p>${item.intro}</p><ul>${item.features.map(feature => `<li>${feature}</li>`).join('')}</ul>
    <p class="localized-trial">${item.trial}</p>
    <p><a class="text-link" href="#payment-methods">${item.link}</a></p>
    <p class="localized-feedback">${item.feedback}</p>`;
}

function selectDisplayDemo(key){key=Object.hasOwn(displayDemos,key)?key:'en';const item=displayDemos[key];$$('[data-display]').forEach(b=>{const active=b.dataset.display===key;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});$('#display-panel').setAttribute('aria-labelledby','display-tab-'+key);$('#display-demo-image').src=item.image;$('#display-demo-image').alt=item.alt;$('#display-demo-image').width=item.kind==='simulator'?280:1120;$('#display-demo-image').height=item.kind==='simulator'?280:1120;$('#display-demo-image').classList.toggle('native-screenshot',item.kind==='simulator');$('#display-demo-copy').lang=document.documentElement.lang;$('#display-demo-copy').innerHTML=`<span class="zone-number">${item.label}</span><h3>${item.title}</h3><p>${item.description}</p><ul>${item.points.map(x=>`<li>${x}</li>`).join('')}</ul>`;renderLocalizedDescription(key);}
$$('[data-display]').forEach(b=>b.addEventListener('click',()=>selectDisplayDemo(b.dataset.display)));selectDisplayDemo(window.HTR_I18N.language);

const artDialog=$('#art-dialog');
function localizedPoster(){
  const code = siteLocales[window.HTR_I18N.language].poster;
  return 'assets/promotion/' + code + '-pub.png?v=website-22';
}
function updatePromotionalImages(){$$('[data-localized-poster]').forEach(img=>{img.src=localizedPoster();});}
updatePromotionalImages();
function updateShareLinks() {
  const language = window.HTR_I18N.language;
  const pageUrl = new URL(siteLocales[language].page, config.siteUrl || location.href);
  pageUrl.search = '';
  pageUrl.hash = '';
  $('#share-page-url').value = pageUrl.href;
  $('#share-store-url').value = currentStoreUrl();
  $('#share-poster').href = localizedPoster();
  $('#share-poster').download = siteLocales[language].poster + '-pub.png';
  $('link[rel="canonical"]').href = pageUrl.href;
  $('meta[property="og:url"]').content = pageUrl.href;
  $('meta[property="og:image"]').content = new URL(localizedPoster(), pageUrl).href;
}
$('#copy-share-page').addEventListener('click', () => copyText($('#share-page-url').value));
$('#copy-share-store').addEventListener('click', () => copyText($('#share-store-url').value));
updateShareLinks();
function selectArt(key){const poster=key==='poster';$('#art-full').parentElement.classList.toggle('wide-art', poster);$('#art-title').textContent=poster?'HTR 宣传图':'HTR 宣传表盘效果图';$('#art-full').src=poster?localizedPoster():'assets/htr-sample-v3.webp';$('#art-full').alt=poster?'HTR 宣传效果示意图':'HTR 宣传表盘效果示意图';$('#art-full').classList.remove('native-screenshot');$('#art-caption').textContent='宣传效果示意，非模拟器或真机截图；图中已开启极值区间着色，实际设置默认关闭，发生时间始终白色。';$$('[data-art-switch]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.artSwitch===key)));}
$$('[data-art]').forEach(b=>b.addEventListener('click',()=>{selectArt(b.dataset.art);artDialog.showModal();}));$$('[data-art-switch]').forEach(b=>b.addEventListener('click',()=>selectArt(b.dataset.artSwitch)));$('.art-close').addEventListener('click',()=>artDialog.close());artDialog.addEventListener('click',e=>{if(e.target===artDialog){const r=artDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)artDialog.close();}});

$('#copy-wechat')?.addEventListener('click',()=>copyText(config.contactWechat));

function updateExtremeColors(){const enabled=$('#extreme-colors').checked;
  $$('#heart-chart [data-extreme-backing]').forEach(element => { element.setAttribute('visibility', enabled ? 'visible' : 'hidden'); });
  $$('#heart-chart svg text').forEach(el=>{const text=el.textContent.trim();if(text==='124')el.setAttribute('fill',enabled?'#ef7782':'#ffffff');else if(text==='58')el.setAttribute('fill',enabled?'#73d8da':'#ffffff');else if(text==='16:44'||text==='18:10')el.setAttribute('fill','#ffffff');});}
$('#extreme-colors').addEventListener('change',updateExtremeColors);

// Release feedback uses the existing contact configuration.
$('#feedback-copy-wechat').addEventListener('click',()=>copyText(config.contactWechat));
$('#feedback-wechat-text').textContent=config.contactWechat;
if(config.contactEmail){const feedbackHref='mailto:'+config.contactEmail+'?subject='+encodeURIComponent('HTR 表盘反馈');$('#feedback-email-address').textContent=config.contactEmail;$('#feedback-email-address').href=feedbackHref;$('#feedback-email').href=feedbackHref;}


// Website language is independent of watch system language and does not reset settings.
document.addEventListener('htr:languagechange',()=>{
  updatePromotionalImages();
  updatePurchaseLinks();
  selectGuide(currentGuide);
  if(artDialog.open)selectArt(document.querySelector('[data-art-switch][aria-pressed=true]')?.dataset.artSwitch||'sample');
  renderMetrics();
  updateStoreLinks();
  updateShareLinks();
  selectDisplayDemo(window.HTR_I18N.language);
  const feedbackHref='mailto:'+config.contactEmail+'?subject='+encodeURIComponent(tr('HTR 表盘反馈'));
  if(config.contactEmail){$('#feedback-email-address').href=feedbackHref;$('#feedback-email').href=feedbackHref;}
  $('#navigation').classList.remove('open');
  $('.menu-toggle').setAttribute('aria-expanded','false');
  $('.menu-toggle').setAttribute('aria-label','打开导航');
});

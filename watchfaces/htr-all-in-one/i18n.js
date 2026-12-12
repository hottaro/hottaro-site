
/* Local translations only. No translation service, tracking or external assets. */
'use strict';
(() => {
const messages = {
  "HTR 全能运动表盘｜中英日三语首发": {
    "en": "HTR All-in-One Watch Face | Chinese, English & Japanese",
    "ja": "HTR All-in-One Watch Face｜中国語・英語・日本語"
  },
  "HTR 全能运动表盘 1.3.1，中英日三语同步首发。时间、心率、身体状态、运动与天气一屏呈现。功能与指标持续优化中，欢迎反馈问题与建议；有效建议经确认后赠送表盘授权码。": {
    "en": "HTR All-in-One Watch Face 1.3.1. Time, heart rate, body status, activity and weather in one screen. Available in Chinese, English and Japanese. First release; improvements and support for more watches are ongoing. Useful suggestions may receive an unlock code after review.",
    "ja": "HTR All-in-One Watch Face 1.3.1。時刻・心拍・体の状態・アクティビティ・天気をひとつの画面に。中国語・英語・日本語に対応。初回リリースのため、機能の改善と対応機種の拡大を進めています。有効と確認されたご提案には解除コードをお送りします。"
  },
  "首个发布版本，功能与指标持续优化。欢迎反馈问题和建议，有效建议经确认后赠送表盘授权码。": {
    "en": "First release. Improvements are ongoing. We welcome feedback; suggestions confirmed to be useful will receive an unlock code.",
    "ja": "初回リリースです。機能の改善を進めています。問題のご報告やご提案をお待ちしています。有効と確認されたご提案には解除コードをお送りします。"
  },
  "跳至正文": {
    "en": "Skip to content",
    "ja": "本文へスキップ"
  },
  "HTR 首页": {
    "en": "HTR home",
    "ja": "HTR ホーム"
  },
  "打开导航": {
    "en": "Open navigation",
    "ja": "メニューを開く"
  },
  "主导航": {
    "en": "Main navigation",
    "ja": "メインメニュー"
  },
  "功能亮点": {
    "en": "Features",
    "ja": "機能"
  },
  "兼容设备": {
    "en": "Compatibility",
    "ja": "対応機種"
  },
  "购买授权": {
    "en": "Get an unlock code",
    "ja": "購入・解除"
  },
  "使用指南": {
    "en": "User guide",
    "ja": "使い方"
  },
  "反馈建议": {
    "en": "Feedback",
    "ja": "ご意見"
  },
  "免费试用": {
    "en": "Free trial",
    "ja": "無料で試す"
  },
  "抬腕，": {
    "en": "At a glance. ",
    "ja": "手首に、"
  },
  "一眼": {
    "en": "See ",
    "ja": "毎日の"
  },
  "看全。": {
    "en": "it all.",
    "ja": "すべてを。"
  },
  "HTR 全能运动表盘": {
    "en": "HTR All-in-One Watch Face",
    "ja": "HTR オールインワン ウォッチフェイス"
  },
  "时间、身体状态、运动与天气，": {
    "en": "Time, body status, activity and weather.",
    "ja": "時刻も、体の状態も、運動も、天気も。"
  },
  "把你关心的数据，放在同一屏。": {
    "en": "Everything you care about, on one screen.",
    "ja": "知りたいデータを、ひとつの画面に。"
  },
  "22 个位置自由配置，近 30 项数据按需选择。": {
    "en": "22 configurable positions. About 30 data fields.",
    "ja": "22か所を自由に設定。約30種類のデータから選択。"
  },
  "探索表盘": {
    "en": "Explore the dial",
    "ja": "ウォッチフェイスを詳しく見る"
  },
  "免费下载 · 试用后基础功能继续免费 · 单表永久解锁": {
    "en": "Free download · Basic features stay free · Permanent unlock for one watch",
    "ja": "ダウンロード無料 · 試用後も基本機能は無料 · 1台ごとの永久解除"
  },
  "首个发布版本": {
    "en": "First release",
    "ja": "初回リリース"
  },
  "参与反馈": {
    "en": "Share feedback",
    "ja": "ご意見を送る"
  },
  "放大宣传表盘效果图": {
    "en": "Enlarge the promotional dial image",
    "ja": "ウォッチフェイスのイメージ画像を拡大"
  },
  "HTR 宣传效果图：大字时间、心率与气压趋势、身体数据和完整天气": {
    "en": "HTR promotional image showing large time digits, heart-rate and pressure trends, body data and weather",
    "ja": "大きな時刻、心拍・気圧トレンド、体の状態、天気を示すHTRのイメージ画像"
  },
  "宣传效果图 · 已开启极值区间着色": {
    "en": "Promotional image · Zone colours enabled for extremes",
    "ja": "イメージ画像 · 心拍の極値のゾーン色を有効化"
  },
  "小时": {
    "en": "hours",
    "ja": "時間"
  },
  "心率变化，一目了然": {
    "en": "Heart-rate changes at a glance",
    "ja": "心拍の変化をひと目で"
  },
  "天": {
    "en": "days",
    "ja": "日間"
  },
  "完整试用，再决定": {
    "en": "Try every feature, then decide",
    "ja": "全機能を試してから購入"
  },
  "个位置": {
    "en": "positions",
    "ja": "か所"
  },
  "先确认你的手表是否兼容": {
    "en": "Check your watch is compatible",
    "ja": "まず対応機種を確認"
  },
  "每一块空间，": {
    "en": "Every space. ",
    "ja": "どの場所にも、"
  },
  "都有它的用处。": {
    "en": "A purpose.",
    "ja": "役割がある。"
  },
  "点击下方分类，了解这一屏。": {
    "en": "Choose a category to explore this screen.",
    "ja": "カテゴリーを選んで表示を確認。"
  },
  "无须在多个页面间来回切换。": {
    "en": "No need to switch between multiple pages.",
    "ja": "いくつもの画面を切り替える必要はありません。"
  },
  "宣传表盘效果图导览：选择分类后高亮对应区域": {
    "en": "Promotional dial guide; selecting a category highlights its area",
    "ja": "カテゴリーを選ぶと該当エリアが強調されるウォッチフェイスガイドのイメージ画像"
  },
  "表盘数据区域": {
    "en": "Watch-face data areas",
    "ja": "ウォッチフェイスのデータエリア"
  },
  "时间与日历": {
    "en": "Time & calendar",
    "ja": "時刻・カレンダー"
  },
  "心率趋势": {
    "en": "Heart-rate trend",
    "ja": "心拍トレンド"
  },
  "身体状态": {
    "en": "Body status",
    "ja": "体の状態"
  },
  "运动数据": {
    "en": "Activity",
    "ja": "アクティビティ"
  },
  "完整天气": {
    "en": "Weather",
    "ja": "天気"
  },
  "部分指标取决于机型与可用数据；缺失时显示「--」。": {
    "en": "Availability depends on the watch and its data. Missing values appear as “--”.",
    "ja": "機種や記録の有無により利用できるデータが異なります。データがない場合は「--」を表示します。"
  },
  "不只看现在。": {
    "en": "More than this moment. ",
    "ja": "今の数値だけでなく、"
  },
  "也看过去四小时。": {
    "en": "The last four hours, too.",
    "ja": "直近4時間の変化も。"
  },
  "从一次抬腕，读到一段变化。": {
    "en": "Raise your wrist to see the bigger picture.",
    "ja": "手首を上げて、変化の流れを確認。"
  },
  "当前、静息、极值与趋势，各有位置。": {
    "en": "Current, resting, extremes and trends, together.",
    "ja": "現在・安静時・極値・トレンドを同時に。"
  },
  "静息": {
    "en": "Resting",
    "ja": "安静時"
  },
  "最高/最低心率按区间着色": {
    "en": "Colour highest/lowest heart rate by zone",
    "ja": "最高・最低心拍数をゾーン色で表示"
  },
  "演示开关 · 默认关": {
    "en": "Demo toggle · Off by default",
    "ja": "デモ用スイッチ · 初期設定はオフ"
  },
  "心率区间着色": {
    "en": "Heart-rate zone colours",
    "ja": "心拍ゾーンによる色分け"
  },
  "灰条标记无数据时段": {
    "en": "Grey bars mark missing data",
    "ja": "灰色のバーはデータのない時間帯"
  },
  "图表为功能示意，非实时记录": {
    "en": "Feature illustration, not live data",
    "ja": "機能の説明図です。実際の記録ではありません。"
  },
  "极值，有时间可查": {
    "en": "Extremes, with their times",
    "ja": "極値と、その時刻"
  },
  "趋势，有方向可读": {
    "en": "Trends, with a direction",
    "ja": "変化を矢印で把握"
  },
  "心形图标左侧的箭头，表示心率的短期变化方向。加粗的当前心率与静息心率独立呈现。": {
    "en": "The arrow to the left of the heart icon shows the short-term heart-rate trend. Bold current heart rate and resting heart rate are shown separately.",
    "ja": "ハートの左側の矢印は短期的な心拍トレンドを示します。太字の現在の心拍数と安静時心拍数をそれぞれ表示します。"
  },
  "缺测，如实留白": {
    "en": "Missing data stays visible",
    "ja": "データの欠測も、そのまま表示"
  },
  "没有心率记录的时段保留断线，下方灰条提示缺测，不把空白连成数据。": {
    "en": "The graph breaks where there are no heart-rate readings. Grey bars below mark those periods instead of connecting them as real data.",
    "ja": "心拍記録がない時間帯では曲線を途切れさせ、下部の灰色バーで欠測を示します。空白を実測データのようにつなぎません。"
  },
  "从训练，": {
    "en": "From training ",
    "ja": "トレーニングから、"
  },
  "到每天的生活。": {
    "en": "to everyday life.",
    "ja": "毎日の暮らしまで。"
  },
  "运动之外，也照顾你出门前的一眼、": {
    "en": "Beyond workouts, a quick look before heading out,",
    "ja": "外出前のひと目も、"
  },
  "办公时的一眼、安排周末的一眼。": {
    "en": "at your desk, or while planning the weekend.",
    "ja": "仕事中や週末の予定を立てるときも。"
  },
  "出门前，天气看完整": {
    "en": "The weather before you go",
    "ja": "外出前に天気を確認"
  },
  "当前天气、温度、高低温、体感与表温；还可选择湿度、紫外线、露点、降雨概率、气压、风速风向。": {
    "en": "Current weather, temperature, daily highs/lows, feels-like and watch temperature. Optional fields include humidity, UV, dew point, rain chance, pressure, wind speed and direction.",
    "ja": "現在の天気・気温・最高最低気温・体感温度・ウォッチ温度を表示。湿度、UV、露点、降水確率、気圧、風速・風向も選べます。"
  },
  "气压数值后方的箭头表示气压趋势 · 数据可自定义": {
    "en": "The arrow after pressure shows its trend · Configurable data",
    "ja": "気圧の後ろの矢印で傾向を表示 · データは変更可能"
  },
  "身体与运动，集中总览": {
    "en": "Body and activity, together",
    "ja": "体の状態と運動を一覧に"
  },
  "压力、呼吸频率、身体电量放在一起；步数与目标进度、本周距离、楼层和卡路里也触手可及。": {
    "en": "Stress, respiration and Body Battery together, with steps and goal progress, weekly distance, floors and calories close at hand.",
    "ja": "ストレス・呼吸数・Body Batteryをまとめて表示。歩数と目標の進捗、週間距離、上昇階数、カロリーもすぐに確認できます。"
  },
  "还可选血氧、恢复时间、最大摄氧量等数据": {
    "en": "Also choose SpO₂, recovery time, VO₂ max and more",
    "ja": "血中酸素、リカバリータイム、VO₂ maxなども選択可能"
  },
  "久坐提醒，融进时间数字": {
    "en": "A move reminder inside the clock",
    "ja": "時刻の数字で、動くきっかけを"
  },
  "秒数默认关闭 · 唤醒时可选显示": {
    "en": "Seconds off by default · Optional when awake",
    "ja": "秒表示は初期設定でオフ · 起動中に表示可能"
  },
  "22 个位置，": {
    "en": "22 positions. ",
    "ja": "22か所を、"
  },
  "按你的习惯来。": {
    "en": "Your way.",
    "ja": "あなたの好みに。"
  },
  "可配置位置分布": {
    "en": "Configurable positions",
    "ja": "設定できる位置"
  },
  "顶部城市 / 电量 / 日期": {
    "en": "Top: city / battery / date",
    "ja": "上部：都市・電池・日付"
  },
  "上方左、中、右各两格": {
    "en": "Upper section: two in each column",
    "ja": "上段：左右中央に各2か所"
  },
  "时间左侧 / 右侧各三行": {
    "en": "Three rows on either side of the time",
    "ja": "時刻の左右に各3行"
  },
  "天气行五格 / 底栏两格": {
    "en": "Five weather positions / two bottom positions",
    "ja": "天気行に5か所・最下段に2か所"
  },
  "大时钟、心率区、蓝牙 / 通知状态列固定。可配置位置中的数据也可选择留空。": {
    "en": "The main clock, heart-rate area and Bluetooth/notification column are fixed. Configurable fields may also be left blank.",
    "ja": "大きな時計・心拍エリア・Bluetooth／通知欄は固定です。設定できる位置は空白にもできます。"
  },
  "搜索可选数据": {
    "en": "Search data fields",
    "ja": "データ項目を検索"
  },
  "搜索数据，例如：血氧、露点": {
    "en": "Search fields, e.g. SpO₂, dew point",
    "ja": "項目を検索：血中酸素、露点など"
  },
  "筛选数据类别": {
    "en": "Filter data categories",
    "ja": "データカテゴリーを絞り込む"
  },
  "全部": {
    "en": "All",
    "ja": "すべて"
  },
  "运动": {
    "en": "Activity",
    "ja": "運動"
  },
  "身体": {
    "en": "Body",
    "ja": "体の状態"
  },
  "天气环境": {
    "en": "Weather",
    "ja": "天気・環境"
  },
  "设备": {
    "en": "Device",
    "ja": "デバイス"
  },
  "系统语言与试用展示": {
    "en": "Watch languages and trial preview",
    "ja": "ウォッチの言語と試用終了後の表示"
  },
  "中文": {
    "en": "Chinese",
    "ja": "中国語"
  },
  "日本語": {
    "en": "Japanese",
    "ja": "日本語"
  },
  "试用结束后": {
    "en": "After the trial",
    "ja": "試用終了後"
  },
  "1.3.1 中文系统模拟器截图，显示南昌·赣、农历与节假日": {
    "en": "Version 1.3.1 Chinese simulator screenshot with Nanchang, lunar calendar and holiday countdown",
    "ja": "1.3.1中国語シミュレーター画像。南昌、旧暦、祝日カウントダウンを表示"
  },
  "跟随手表系统语言的显示差异": {
    "en": "Display differences by watch system language",
    "ja": "ウォッチのシステム言語による表示の違い"
  },
  "系统语言": {
    "en": "System language",
    "ja": "システム言語"
  },
  "日期示例": {
    "en": "Date example",
    "ja": "日付の例"
  },
  "城市": {
    "en": "City",
    "ja": "都市"
  },
  "日历区域": {
    "en": "Calendar area",
    "ja": "カレンダー欄"
  },
  "25/10 日 26": {
    "en": "25/10 日 26",
    "ja": "25/10 日 26"
  },
  "日 / 月 · 星期单字 · 两位年": {
    "en": "Day/month · One-character weekday · Two-digit year",
    "ja": "日／月・曜日1文字・西暦下2桁"
  },
  "南昌·赣、上海·沪": {
    "en": "南昌·赣 / 上海·沪",
    "ja": "南昌·赣／上海·沪"
  },
  "农历与中国法定节假日倒计时": {
    "en": "Lunar date and Chinese public-holiday countdown",
    "ja": "旧暦と中国の法定祝日カウントダウン"
  },
  "英文星期 · 月 / 日；年份在日历行": {
    "en": "English weekday · Month/day; year in calendar row",
    "ja": "英語の曜日・月／日。年はカレンダー行に表示"
  },
  "只显示城市名，如 Denver": {
    "en": "City only, e.g. Denver",
    "ja": "都市名のみ。例：Denver"
  },
  "月相、年份与 ISO 周数，如 17% · 2026 · W45": {
    "en": "Moon illumination, year and ISO week, e.g. 17% · 2026 · W45",
    "ja": "月の輝面比・年・ISO週番号。例：17%・2026・W45"
  },
  "10/25 日": {
    "en": "10/25 日",
    "ja": "10/25 日"
  },
  "月 / 日 · 星期单字；年份在日历行": {
    "en": "Month/day · One-character weekday; year in calendar row",
    "ja": "月／日・曜日1文字。年はカレンダー行に表示"
  },
  "只显示城市名，如東京": {
    "en": "City only, e.g. 東京",
    "ja": "都市名のみ。例：東京"
  },
  "月相、年份与 ISO 周数，不显示中国节假日": {
    "en": "Moon phase, year and ISO week; no Chinese holiday countdown",
    "ja": "月相・年・ISO週番号。中国の祝日カウントダウンは表示しません"
  },
  "日文试用结束提示": {
    "en": "Japanese trial-ended message",
    "ja": "日本語の試用終了メッセージ"
  },
  "試用期間終了": {
    "en": "試用期間終了",
    "ja": "試用期間終了"
  },
  "到期后按系统语言显示提示和本机设备码，常用基础功能继续保留。": {
    "en": "Trial messages and the watch’s device code follow its system language. Basic features remain available.",
    "ja": "終了メッセージとデバイスコードはシステム言語に合わせて表示。基本機能は引き続き使えます。"
  },
  "真实手表，": {
    "en": "Real watches. ",
    "ja": "実際のウォッチ、"
  },
  "真实显示。": {
    "en": "Real displays.",
    "ja": "実際の表示。"
  },
  "以下为 Enduro 真机照片，已统一校正构图与光线。": {
    "en": "These Enduro photos have been adjusted for framing and lighting.",
    "ja": "Enduroの実機写真です。構図と明るさを調整しています。"
  },
  "可切换查看原图；图片反映拍摄时的数据与配置。": {
    "en": "Switch to the originals; data and settings reflect the moment photographed.",
    "ja": "原画像とも比較できます。表示データや設定は撮影時のものです。"
  },
  "放大真机照片一": {
    "en": "Enlarge watch photo one",
    "ja": "実機写真1を拡大"
  },
  "第一张 Enduro 真机照片校正版，显示心率上升趋势和气压趋势": {
    "en": "Adjusted Enduro photo one, showing a rising heart-rate trend and pressure trend",
    "ja": "心拍上昇トレンドと気圧トレンドを示すEnduro実機写真1の調整版"
  },
  "放大查看 / 对照原图 ↗": {
    "en": "Enlarge / Compare original ↗",
    "ja": "拡大・原画像と比較 ↗"
  },
  "当前心率与四小时曲线，同屏呈现。": {
    "en": "Current heart rate and the four-hour graph, together.",
    "ja": "現在の心拍数と4時間の曲線を同時に表示。"
  },
  "放大真机照片二": {
    "en": "Enlarge watch photo two",
    "ja": "実機写真2を拡大"
  },
  "第二张 Enduro 真机照片校正版，保留缺失读数及心率下降趋势": {
    "en": "Adjusted Enduro photo two, retaining missing readings and a falling heart-rate trend",
    "ja": "欠測値と心拍下降トレンドを残したEnduro実機写真2の調整版"
  },
  "不同心率区间与趋势，按实际记录显示。": {
    "en": "Heart-rate zones and trends, from actual records.",
    "ja": "実際の記録による心拍ゾーンとトレンド。"
  },
  "心形左侧：短期心率趋势": {
    "en": "Left of heart: short-term heart-rate trend",
    "ja": "ハートの左側：短期的な心拍トレンド"
  },
  "气压数值后：气压趋势": {
    "en": "After pressure: pressure trend",
    "ja": "気圧値の後ろ：気圧トレンド"
  },
  "照片经过构图与光线修正，原图保留供对照。其他机型的显示以实际运行为准。": {
    "en": "Framing and lighting were adjusted; originals remain available for comparison. Other models may display differently.",
    "ja": "構図と明るさを調整しています。比較用の原画像も残しています。他の機種では表示が異なる場合があります。"
  },
  "关闭实拍大图": {
    "en": "Close watch photo",
    "ja": "実機写真を閉じる"
  },
  "Enduro 真机照片": {
    "en": "Enduro watch photos",
    "ja": "Enduro 実機写真"
  },
  "查看原图": {
    "en": "View original",
    "ja": "原画像を見る"
  },
  "上一张实拍": {
    "en": "Previous watch photo",
    "ja": "前の実機写真"
  },
  "下一张实拍": {
    "en": "Next watch photo",
    "ja": "次の実機写真"
  },
  "第一张 Enduro 真机照片校正版": {
    "en": "Adjusted Enduro watch photo one",
    "ja": "Enduro実機写真1の調整版"
  },
  "1 / 2 · 真机照片校正版": {
    "en": "1 / 2 · Adjusted watch photo",
    "ja": "1 / 2 · 実機写真の調整版"
  },
  "先确认机型，": {
    "en": "Find your watch. ",
    "ja": "機種を確認して、"
  },
  "再开始试用。": {
    "en": "Then try it.",
    "ja": "試してみよう。"
  },
  "查找你的手表": {
    "en": "Find your watch",
    "ja": "ウォッチを検索"
  },
  "输入型号，例如 Enduro、7X、Descent": {
    "en": "Search a model: Enduro, 7X, Descent…",
    "ja": "機種名を入力：Enduro、7X、Descentなど"
  },
  "适配状态说明": {
    "en": "About compatibility",
    "ja": "対応状況について"
  },
  "Enduro 已有真机实拍，交接记录显示试用与授权流程已完成模拟器验证；其余设备的运行验证状态请以商店与后续逐机型记录为准。下载前请以商店最终兼容设备列表为准。": {
    "en": "Enduro has real-watch photos; handoff records report simulator validation of trial and unlock flows. For other devices, check the store and later per-model records. The final Connect IQ compatibility list takes precedence.",
    "ja": "Enduroは実機写真があり、引き継ぎ記録では試用・解除フローのシミュレーター検証が完了しています。他機種はストアと今後の機種別記録をご確認ください。最終的なConnect IQ対応機種一覧を優先してください。"
  },
  "查看各机型太阳能、UVI 与验证状态": {
    "en": "View solar, UVI and validation status",
    "ja": "ソーラー・UVI・検証状況を見る"
  },
  "设备数据能力与验证状态": {
    "en": "Device capabilities and validation status",
    "ja": "機種別のデータ対応と検証状況"
  },
  "设备组": {
    "en": "Device group",
    "ja": "機種グループ"
  },
  "太阳能格": {
    "en": "Solar field",
    "ja": "ソーラー欄"
  },
  "当前验证": {
    "en": "Validation",
    "ja": "検証状況"
  },
  "喜欢，再解锁。": {
    "en": "Love it? Unlock it.",
    "ja": "気に入ったら、解除。"
  },
  "基础功能仍然保留，不会停止读时。": {
    "en": "basic features stay free, including the time.",
    "ja": "時刻などの基本機能は無料で使えます。"
  },
  "基础版": {
    "en": "Basic",
    "ja": "基本版"
  },
  "试用到期后，继续免费": {
    "en": "Still free after the trial",
    "ja": "試用終了後も無料"
  },
  "时间、日期、城市、电量": {
    "en": "Time, date, city and battery",
    "ja": "時刻・日付・都市・電池"
  },
  "步数、卡路里": {
    "en": "Steps and calories",
    "ja": "歩数・カロリー"
  },
  "当前心率": {
    "en": "Current heart rate",
    "ja": "現在の心拍数"
  },
  "查看安装步骤": {
    "en": "View installation steps",
    "ja": "インストール手順を見る"
  },
  "完整版": {
    "en": "Full version",
    "ja": "完全版"
  },
  "单块手表，永久解锁": {
    "en": "Permanent unlock for one watch",
    "ja": "ウォッチ1台の永久解除"
  },
  "包含基础版功能": {
    "en": "Everything in Basic",
    "ja": "基本版の全機能"
  },
  "4 小时心率曲线、极值与发生时刻": {
    "en": "4-hour heart-rate graph, extremes and times",
    "ja": "4時間の心拍曲線・極値・発生時刻"
  },
  "农历、节假日与身体状态": {
    "en": "Lunar calendar, holidays and body status",
    "ja": "旧暦・祝日・体の状態"
  },
  "周统计与天气详情": {
    "en": "Weekly stats and detailed weather",
    "ja": "週間統計・詳しい天気"
  },
  "中国 ¥28 · 美国 US$4.99 · 日本 JP¥599": {
    "en": "China ¥28 · USA $4.99 · Japan ¥599",
    "ja": "中国 ¥28 · 米国 US$4.99 · 日本 JP¥599"
  },
  "授权绑定设备，换表需新的解锁码": {
    "en": "Unlock is bound to one watch; a new watch needs a new code",
    "ja": "解除は1台に紐づきます。別のウォッチには新しいコードが必要です。"
  },
  "也可自定义金额支持开发，支持为额外自愿选择，不影响授权功能。": {
    "en": "Optional extra support is welcome. Your chosen amount does not change purchased features.",
    "ja": "任意の金額で開発を追加支援できます。支援の有無や金額で購入済み機能は変わりません。"
  },
  "了解购买与授权": {
    "en": "Purchase & unlock details",
    "ja": "購入・解除の詳細"
  },
  "中国大陆用户": {
    "en": "Mainland China",
    "ja": "中国本土の方"
  },
  "微信": {
    "en": "WeChat",
    "ja": "WeChat"
  },
  "复制微信号 ↗": {
    "en": "Copy WeChat ID ↗",
    "ja": "WeChat IDをコピー ↗"
  },
  "其他地区 · Contact email / 連絡用メール": {
    "en": "Other regions · Contact email",
    "ja": "その他の地域 · 連絡用メール"
  },
  "索取付款指引 / Payment instructions ↗": {
    "en": "Request payment instructions ↗",
    "ja": "支払い方法をメールで確認 ↗"
  },
  "下载并完整试用": {
    "en": "Download and try every feature",
    "ja": "ダウンロードして全機能を試す"
  },
  "先确认显示与数据符合需求。": {
    "en": "Check the display and data work for you.",
    "ja": "表示とデータが用途に合うか確認。"
  },
  "记录 8 位设备码": {
    "en": "Record the 8-digit device code",
    "ja": "8桁のデバイスコードを控える"
  },
  "试用到期会显示，也可提前查看。": {
    "en": "Shown after the trial, or check it earlier.",
    "ja": "試用終了後に表示。事前確認も可能。"
  },
  "先联系，再按指引付款": {
    "en": "Contact first, then follow payment instructions",
    "ja": "先に連絡し、案内に沿って支払う"
  },
  "提供型号及设备码，确认付款后获取授权码。": {
    "en": "Send your model and device code; receive your unlock code after payment is confirmed.",
    "ja": "機種名とデバイスコードを送り、入金確認後に解除コードを受け取ります。"
  },
  "填入「解锁码」并保存": {
    "en": "Enter the unlock code and save",
    "ja": "解除コードを入力して保存"
  },
  "同步后解锁，永久绑定这块手表。": {
    "en": "Sync to unlock permanently for this watch.",
    "ja": "同期すると、このウォッチで永久に解除。"
  },
  "购买前，请先核对手表型号和本机设备码。中国大陆用户请添加微信 nsfuture98；其他地区用户请先发送邮件至 htr_watchface@icloud.com，并提供上述信息。我们将通过邮件提供 PayPal 付款指引，确认付款后发放授权码。上述邮箱为联系邮箱，PayPal 收款信息以邮件回复为准。请收到付款指引后再付款。": {
    "en": "Before purchasing, check your watch model and this watch’s device code. Mainland China: contact nsfuture98 on WeChat. Other regions: email htr_watchface@icloud.com with both details. We will reply with PayPal payment instructions and send your unlock code after payment is confirmed. This is our contact email; PayPal payment details will be provided in our reply. Please wait for those instructions before paying.",
    "ja": "ご購入前にウォッチの機種名と本機のデバイスコードをご確認ください。中国本土の方はWeChatのnsfuture98へ、その他の地域の方はhtr_watchface@icloud.comへ、機種名とコードをお知らせください。折り返しPayPalでのお支払い方法をご案内し、入金確認後に解除コードをお送りします。上記は連絡用メールアドレスです。PayPalのお支払い先は返信メールでご案内しますので、案内が届いてからお支払いください。"
  },
  "从安装到上手，": {
    "en": "From installation ",
    "ja": "インストールから、"
  },
  "一步一步来。": {
    "en": "to your first glance.",
    "ja": "使い始めるまで。"
  },
  "复制当前步骤": {
    "en": "Copy these steps",
    "ja": "手順をコピー"
  },
  "下载与安装": {
    "en": "Download & install",
    "ja": "ダウンロード・インストール"
  },
  "购买与解锁": {
    "en": "Purchase & unlock",
    "ja": "購入・解除"
  },
  "自定义数据": {
    "en": "Customize your data",
    "ja": "データのカスタマイズ"
  },
  "Garmin 官方设置帮助 ↗": {
    "en": "Garmin’s official settings help ↗",
    "ja": "Garmin公式の設定ヘルプ ↗"
  },
  "一起，把表盘": {
    "en": "Together, ",
    "ja": "一緒に、"
  },
  "做得更好。": {
    "en": "make it better.",
    "ja": "もっと使いやすく。"
  },
  "欢迎反馈使用中遇到的问题，也欢迎提出改进建议。": {
    "en": "Tell us about issues, or share an idea for improvement.",
    "ja": "使用中の問題や改善のアイデアをお寄せください。"
  },
  "有效建议 · 授权码致谢": {
    "en": "Useful suggestions · An unlock code as thanks",
    "ja": "有効なご提案に、解除コードでお礼"
  },
  "你的建议，会帮助下一次更新。": {
    "en": "Your idea can shape the next update.",
    "ja": "あなたの提案を、次の改善に。"
  },
  "经确认有效的建议，我们将赠送本表盘授权码，感谢你参与完善 HTR。": {
    "en": "Suggestions confirmed to be useful will receive a watch-face unlock code as a thank-you for helping improve HTR.",
    "ja": "HTRの改善に役立つと確認されたご提案には、お礼として本ウォッチフェイスの解除コードをお送りします。"
  },
  "反馈时可附上手表型号、表盘版本、问题现象和截图，方便我们核查。": {
    "en": "Include your watch model, watch-face version, what happened and screenshots to help us investigate.",
    "ja": "機種名・ウォッチフェイスバージョン・症状・スクリーンショットを添えると確認しやすくなります。"
  },
  "微信反馈": {
    "en": "WeChat feedback",
    "ja": "WeChatで連絡"
  },
  "复制微信号": {
    "en": "Copy WeChat ID",
    "ja": "WeChat IDをコピー"
  },
  "English / 日本語": {
    "en": "Other regions",
    "ja": "その他の地域"
  },
  "邮件反馈": {
    "en": "Email feedback",
    "ja": "メールで連絡"
  },
  "写邮件反馈": {
    "en": "Send feedback by email",
    "ja": "メールで意見を送る"
  },
  "你可能还想知道。": {
    "en": "Good to know.",
    "ja": "よくある質問。"
  },
  "如何反馈问题和建议？有奖励吗？": {
    "en": "How can I give feedback? Are there rewards?",
    "ja": "問題の報告や提案はどこへ送ればよいですか？"
  },
  "首个发布版本的功能与指标持续优化中，更多机型也在适配。欢迎反馈显示、数据或使用过程中的问题，以及改进建议。经确认有效的建议，我们将赠送本表盘授权码。中国大陆用户可添加微信 nsfuture98，其他地区用户可发邮件至 htr_watchface@icloud.com；建议附上手表型号、表盘版本、现象和截图。": {
    "en": "We are improving this first release and adding support for more watches. We welcome display, data and usability reports, as well as ideas. Suggestions confirmed to be useful will receive an unlock code. Mainland China: WeChat nsfuture98. Other regions: htr_watchface@icloud.com. Include your watch model, version, what happened and screenshots.",
    "ja": "初回版の機能改善と対応機種の拡大を進めています。表示・データ・操作の問題や改善案をお寄せください。有効と確認されたご提案には解除コードをお送りします。中国本土の方はWeChatのnsfuture98へ、その他の地域の方はhtr_watchface@icloud.comへ。機種名・バージョン・症状・画像を添えてください。"
  },
  "最高、最低心率为什么有时是白色，有时是彩色？": {
    "en": "Why are highest/lowest heart-rate values sometimes white and sometimes coloured?",
    "ja": "最高・最低心拍数が白色とカラーで表示されるのはなぜですか？"
  },
  "设置项「最高/最低心率按区间着色」默认关闭，此时两个极值数值均为白色；开启后，数值颜色与该点所在曲线段一致。例如最高值 124 为红色、最低值 58 为青色时，对应发生时间仍保持白色。可在手机端表盘设置中更改。": {
    "en": "“Colour highest/lowest heart rate by zone” is off by default, so both values are white. When enabled, each value matches the colour of its graph segment. For example, 124 may be red and 58 cyan; their times remain white. Change this in the phone settings.",
    "ja": "「最高・最低心拍数をゾーン色で表示」は初期設定でオフのため、数値は白色です。有効にすると該当する曲線の色と一致します。例として124が赤、58がシアンでも、時刻は白色のままです。スマートフォン設定で変更できます。"
  },
  "授权价格与自定义金额支持有什么区别？": {
    "en": "What is the difference between an unlock and optional support?",
    "ja": "解除料金と追加支援はどう違いますか？"
  },
  "把数据换个位置，小锁会消失吗？": {
    "en": "Does moving a field remove its lock?",
    "ja": "データの位置を変えるとロックは外れますか？"
  },
  "不会。试用结束后的解锁限制跟随数据项目，而不是固定位置。将付费数据换到别处仍需解锁；基础数据会按其免费范围正常显示。": {
    "en": "No. After the trial, the restriction follows the data field, not its position. Moving a paid field still requires an unlock; basic fields remain available within their free scope.",
    "ja": "いいえ。試用後の制限は位置ではなくデータ項目に適用されます。有料項目を別の場所に移しても解除が必要です。基本項目は無料の範囲で引き続き表示できます。"
  },
  "怎样在试用期内提前查看设备码？": {
    "en": "How can I view the device code during the trial?",
    "ja": "試用中にデバイスコードを確認できますか？"
  },
  "在手机表盘设置的「解锁码」栏输入任意占位值并保存同步，表盘会提示「解锁码不正确」并显示本机设备码。记录设备码后提供给授权方；获得正式解锁码后，替换占位值并保存同步。试用到期后则会自动显示设备码，无须这一步。": {
    "en": "In phone settings, enter any placeholder in “Unlock code”, save and sync. The face shows an incorrect-code message and this watch’s device code. Send that code to the seller; replace the placeholder with the real unlock code when received, then save and sync. After the trial, the device code is shown automatically.",
    "ja": "スマートフォン設定の「解除コード」に任意の仮の値を入力して保存・同期します。コードが正しくない旨と本機のデバイスコードが表示されます。そのコードを販売者へ送り、正式な解除コードを受け取ったら仮の値を置き換えて保存・同期してください。試用終了後はデバイスコードが自動表示されます。"
  },
  "输入了解锁码，为什么仍有小锁？": {
    "en": "Why is a lock still shown after entering an unlock code?",
    "ja": "解除コードを入力してもロックが残るのはなぜですか？"
  },
  "确认进入的是这块手表的 HTR 表盘设置，解锁码已保存并同步。若显示「解锁码不正确」，请核对发送的 8 位设备码是否来自本机，输入的是否为收到的解锁码。仍无法解锁时，联系原购买渠道核对。": {
    "en": "Confirm you opened the HTR settings for this watch and saved and synced the code. If an incorrect-code message appears, check that the 8-digit device code you supplied belongs to this watch, and that you entered the unlock code you received. If it still fails, contact the original seller.",
    "ja": "このウォッチのHTR設定を開き、解除コードを保存・同期したか確認してください。コードが正しくない旨が表示される場合、送った8桁のデバイスコードが本機のものか、入力した値が受け取った解除コードかをご確認ください。解決しない場合は購入先へご連絡ください。"
  },
  "22 个位置都能选择任意数据吗？": {
    "en": "Can any field go in any of the 22 positions?",
    "ja": "22か所のどこにでも好きなデータを配置できますか？"
  },
  "能打开秒数吗？": {
    "en": "Can I show seconds?",
    "ja": "秒表示はできますか？"
  },
  "可以。在手机设置中打开「显示秒数（唤醒时）」。此项默认关闭，开启后在唤醒时显示，并非承诺秒数全天持续显示。": {
    "en": "Yes. Enable “Show seconds (when awake)” in the phone settings. It is off by default. Seconds appear when the watch is awake; this does not promise continuous all-day seconds.",
    "ja": "はい。スマートフォン設定で「秒を表示（起動中）」を有効にしてください。初期設定はオフです。起動中に表示するもので、終日常時表示を保証する機能ではありません。"
  },
  "试用结束后，还能继续使用吗？": {
    "en": "Can I keep using HTR after the trial?",
    "ja": "試用終了後も使えますか？"
  },
  "可以。时间、日期、城市、电量、步数、卡路里、当前心率、当前天气与底栏等基础功能继续免费。四小时心率曲线、农历与节假日、身体状态、周统计、天气详情等需购买解锁码。": {
    "en": "Yes. Basic features including time, date, city, battery, steps, calories, current heart rate, current weather and bottom bar remain free. The four-hour graph, lunar calendar/holidays, body status, weekly statistics and detailed weather need an unlock code.",
    "ja": "はい。時刻・日付・都市・電池・歩数・カロリー・現在の心拍数・現在の天気・最下段などの基本機能は無料です。4時間の心拍曲線、旧暦・祝日、体の状態、週間統計、詳しい天気などは解除コードが必要です。"
  },
  "换表或卸载重装，授权会怎样？": {
    "en": "What happens if I change watches or reinstall?",
    "ja": "買い替えや再インストール時、解除はどうなりますか？"
  },
  "解锁码绑定单块手表，换表需要新的解锁码，补发政策以购买渠道说明为准。同一手表卸载重装后解锁仍有效。建议保留订单、设备码及解锁码，便于核对。": {
    "en": "An unlock code is bound to one watch. A different watch needs a new code; replacement terms depend on the seller. Reinstalling on the same watch retains its unlock eligibility. Keep your order, device code and unlock code for reference.",
    "ja": "解除コードはウォッチ1台に紐づきます。別のウォッチには新しいコードが必要で、再発行条件は購入先の案内に従います。同じウォッチでの再インストールでも解除は有効です。注文情報・デバイスコード・解除コードを保管してください。"
  },
  "为什么有些数据是「--」？": {
    "en": "Why do some fields show “--”?",
    "ja": "「--」と表示されるのはなぜですか？"
  },
  "心率曲线的灰条、箭头分别表示什么？": {
    "en": "What do the grey bars and trend arrows mean?",
    "ja": "灰色バーや矢印は何を表していますか？"
  },
  "曲线断开的时段表示没有有效心率数据，底边灰条标记这一时间段；心形图标左侧的箭头表示短期心率趋势；气压数值后方的箭头表示气压趋势。它们分别对应两个指标。": {
    "en": "Graph gaps mean there are no valid heart-rate readings; grey bars along the bottom mark those periods. The arrow left of the heart shows the short-term heart-rate trend. The arrow after pressure shows the pressure trend; these represent different measurements.",
    "ja": "曲線の途切れは有効な心拍記録がない時間帯で、下部の灰色バーで示します。ハート左側の矢印は短期的な心拍トレンド、気圧値の後ろの矢印は気圧トレンドを表します。"
  },
  "天气没有更新，应该怎么做？": {
    "en": "Why is the weather not updating?",
    "ja": "天気が更新されない場合は？"
  },
  "表温与体感温度，为什么不同？": {
    "en": "Why do watch temperature and feels-like temperature differ?",
    "ja": "ウォッチ温度と体感温度はどう違いますか？"
  },
  "表温来自手表温度相关数据；体感来自天气数据，表示不同含义，不能互相替代。缺失时显示「--」。天气温度用于了解环境，表温不作为人体体温使用。": {
    "en": "Watch temperature comes from watch temperature data; feels-like comes from weather data. They mean different things and are not interchangeable. Missing data shows “--”. Weather temperature describes the environment; watch temperature is not a body-temperature reading.",
    "ja": "ウォッチ温度は本体の温度関連データ、体感温度は天気データです。意味が異なるため代用はできません。欠測時は「--」です。気温は環境の目安で、ウォッチ温度は人体の体温ではありません。"
  },
  "是否联网、注册账户或持续开启 GPS？": {
    "en": "Does it use the internet, another account or GPS?",
    "ja": "通信・別アカウント・GPSは必要ですか？"
  },
  "更新频率与续航表现如何？": {
    "en": "How often does HTR refresh?",
    "ja": "更新頻度と電池持ちは？"
  },
  "农历与法定节假日支持到哪年？": {
    "en": "Which years do the lunar calendar and holidays cover?",
    "ja": "旧暦と中国の祝日は何年まで対応していますか？"
  },
  "当前覆盖 2026–2030 年，范围外显示「--」，后续版本将延长覆盖。2027 年起按法定日期倒计时，不包含每年公布的调休安排；请另行核对实际放假通知。": {
    "en": "Coverage is currently 2026–2030. Outside that range, “--” is shown; future versions will extend coverage. From 2027, countdowns use statutory dates, without annual adjusted work/holiday schedules. Check official holiday notices separately.",
    "ja": "現在は2026～2030年に対応し、範囲外は「--」です。今後延長予定です。2027年以降のカウントダウンは法定日付に基づき、毎年の振替出勤・休日調整は含みません。実際の休暇は公式通知をご確認ください。"
  },
  "让每次抬腕，": {
    "en": "Every glance. ",
    "ja": "手首を見るたびに、"
  },
  "都更有信息。": {
    "en": "A little more insight.",
    "ja": "もっと、わかる。"
  },
  "开始免费试用": {
    "en": "Start a free trial",
    "ja": "無料で試す"
  },
  "真实图": {
    "en": "Real photos",
    "ja": "実機写真"
  },
  "设备支持": {
    "en": "Device support",
    "ja": "対応機種"
  },
  "联系与授权": {
    "en": "Contact & unlock",
    "ja": "連絡・解除"
  },
  "HTR 为独立表盘项目；Garmin 及相关型号名称属于各自权利人。本页为第三方产品说明，非 Garmin 官方网站。": {
    "en": "HTR is an independent watch-face project. Garmin and model names belong to their respective owners. This is a third-party product site, not an official Garmin website.",
    "ja": "HTRは独立したウォッチフェイスプロジェクトです。Garminと各機種名は各権利者に帰属します。本サイトは第三者の製品紹介で、Garmin公式サイトではありません。"
  },
  "关闭窗口": {
    "en": "Close dialog",
    "ja": "閉じる"
  },
  "知道了": {
    "en": "Got it",
    "ja": "確認しました"
  },
  "关闭宣传样图": {
    "en": "Close promotional image",
    "ja": "イメージ画像を閉じる"
  },
  "HTR 宣传表盘效果图": {
    "en": "HTR promotional dial image",
    "ja": "HTR ウォッチフェイスのイメージ画像"
  },
  "表盘效果图": {
    "en": "Dial image",
    "ja": "ウォッチフェイスイメージ"
  },
  "宣传图": {
    "en": "Launch poster",
    "ja": "紹介ポスター"
  },
  "宣传效果示意，非模拟器或真机截图；图中已开启极值区间着色。实际设置默认关闭，发生时间始终白色。": {
    "en": "Promotional illustration, not a simulator or watch capture. Extreme-value zone colours are enabled in this image; the actual default is off. Times always stay white.",
    "ja": "宣伝用のイメージで、シミュレーター・実機画像ではありません。画像では心拍極値のゾーン色を有効にしていますが、実際の初期設定はオフです。時刻は常に白色です。"
  },
  "大号七段时间": {
    "en": "Large seven-segment time",
    "ja": "大きな7セグメント時刻"
  },
  "中文农历与假期": {
    "en": "Chinese lunar calendar & holidays",
    "ja": "中国の旧暦・祝日"
  },
  "英日月相与周数": {
    "en": "Moon phase & week in English/Japanese",
    "ja": "英語・日本語は月相と週番号"
  },
  "把心率放回时间里。": {
    "en": "Heart rate, in context.",
    "ja": "心拍を、時間の流れで。"
  },
  "4 小时曲线": {
    "en": "4-hour graph",
    "ja": "4時間の曲線"
  },
  "极值与时刻": {
    "en": "Extremes & times",
    "ja": "極値と時刻"
  },
  "短期趋势": {
    "en": "Short-term trend",
    "ja": "短期トレンド"
  },
  "静息心率": {
    "en": "Resting heart rate",
    "ja": "安静時心拍数"
  },
  "身体状态，集中呈现。": {
    "en": "Your body, at a glance.",
    "ja": "体の状態を、ひと目で。"
  },
  "默认显示压力、呼吸频率、身体电量；可配置位置还可选择血氧、恢复时间、最大摄氧量。数据取决于机型与已有记录。": {
    "en": "The default shows stress, respiration and Body Battery. Configurable positions can also show SpO₂, recovery time and VO₂ max. Availability depends on the watch and its records.",
    "ja": "初期設定はストレス・呼吸数・Body Battery。設定可能な位置では血中酸素・リカバリータイム・VO₂ maxも選択できます。機種と記録の有無に依存します。"
  },
  "压力 / 呼吸": {
    "en": "Stress / respiration",
    "ja": "ストレス／呼吸数"
  },
  "身体电量": {
    "en": "Body Battery",
    "ja": "Body Battery"
  },
  "血氧": {
    "en": "SpO₂",
    "ja": "血中酸素"
  },
  "恢复 / 最大摄氧量": {
    "en": "Recovery / VO₂ max",
    "ja": "リカバリー／VO₂ max"
  },
  "今天的积累，看得见。": {
    "en": "See your daily progress.",
    "ja": "今日の積み重ねを見える形に。"
  },
  "今日卡路里": {
    "en": "Today’s calories",
    "ja": "今日のカロリー"
  },
  "步数与目标": {
    "en": "Steps & goal",
    "ja": "歩数と目標"
  },
  "本周距离": {
    "en": "Weekly distance",
    "ja": "週間距離"
  },
  "楼层 / 太阳能": {
    "en": "Floors / solar",
    "ja": "上昇階数／ソーラー"
  },
  "出门前，一眼有数。": {
    "en": "A quick check before heading out.",
    "ja": "出かける前に、ひと目で確認。"
  },
  "当前与高低温": {
    "en": "Current & high/low temperatures",
    "ja": "現在・最高・最低気温"
  },
  "体感 / 表温": {
    "en": "Feels-like / watch temperature",
    "ja": "体感／ウォッチ温度"
  },
  "降雨概率": {
    "en": "Rain chance",
    "ja": "降水確率"
  },
  "气压趋势": {
    "en": "Pressure trend",
    "ja": "気圧トレンド"
  },
  "Enduro（第一代）": {
    "en": "Enduro (first generation)",
    "ja": "Enduro（初代）"
  },
  "有": {
    "en": "Yes",
    "ja": "あり"
  },
  "无数据": {
    "en": "No data",
    "ja": "データなし"
  },
  "默认/自定义布局与授权流程模拟器记录；早期版真机实拍": {
    "en": "Simulator records for default/custom layouts and unlock flow; early-version real-watch photos",
    "ja": "初期・カスタム配置と解除フローのシミュレーター記録、旧版の実機写真あり"
  },
  "有真机记录": {
    "en": "Real-watch records",
    "ja": "実機記録あり"
  },
  "仅编译": {
    "en": "Compile-tested only",
    "ja": "コンパイルのみ"
  },
  "Enduro 4（1.3.1 首发适配组，运行状态待确认）": {
    "en": "Enduro 4 (1.3.1 candidate; runtime validation pending)",
    "ja": "Enduro 4（1.3.1の対応候補・動作検証待ち）"
  },
  "有（待运行验证）": {
    "en": "Yes (runtime validation pending)",
    "ja": "あり（動作検証待ち）"
  },
  "仅编译，待运行验证": {
    "en": "Compile-tested; runtime validation pending",
    "ja": "コンパイル済み・動作検証待ち"
  },
  "fēnix 6X 系列": {
    "en": "fēnix 6X series",
    "ja": "fēnix 6X シリーズ"
  },
  "仅 Solar 款": {
    "en": "Solar models only",
    "ja": "Solarモデルのみ"
  },
  "fēnix 7X 系列": {
    "en": "fēnix 7X series",
    "ja": "fēnix 7X シリーズ"
  },
  "fēnix 7X Pro（无 Wi-Fi）": {
    "en": "fēnix 7X Pro (no Wi-Fi)",
    "ja": "fēnix 7X Pro（Wi-Fiなし）"
  },
  "fēnix 7X Pro Solar（无 Wi-Fi）": {
    "en": "fēnix 7X Pro Solar (no Wi-Fi)",
    "ja": "fēnix 7X Pro Solar（Wi-Fiなし）"
  },
  "Descent Mk2 系列": {
    "en": "Descent Mk2 series",
    "ja": "Descent Mk2 シリーズ"
  },
  "无，显示 --": {
    "en": "No; shows --",
    "ja": "なし・--を表示"
  },
  "确认手表完整型号": {
    "en": "Confirm the full watch model",
    "ja": "正式な機種名を確認"
  },
  "打开 Connect IQ 商店": {
    "en": "Open the Connect IQ store",
    "ja": "Connect IQストアを開く"
  },
  "安装并同步到设备": {
    "en": "Install and sync to the watch",
    "ja": "インストールして同期"
  },
  "在对应表盘页面选择安装，并按提示完成同步；若有权限请求，请阅读说明后授权。": {
    "en": "Choose Install on the product page and follow the sync instructions. Review any permission requests before allowing them.",
    "ja": "製品ページでインストールを選び、案内に従って同期します。権限の確認が出た場合は内容をご確認ください。"
  },
  "在手表上选用 HTR 表盘": {
    "en": "Select the HTR face on your watch",
    "ja": "ウォッチでHTRを選ぶ"
  },
  "进入设备的表盘选择界面，启用已安装的 HTR；具体按键操作以你的机型手册为准。": {
    "en": "Open the watch-face selection screen and select HTR. Button operations depend on your watch manual.",
    "ja": "ウォッチのウォッチフェイス選択画面でHTRを選んでください。具体的な操作は機種のマニュアルに従ってください。"
  },
  "获取本机的永久解锁码": {
    "en": "Get a permanent unlock for this watch",
    "ja": "このウォッチの永久解除コードを取得"
  },
  "记录本机的 8 位设备码": {
    "en": "Record this watch’s 8-digit device code",
    "ja": "本機の8桁のデバイスコードを控える"
  },
  "试用到期后，心率曲线区域显示到期提示及本机设备码；日文为「試用期間終了」和「デバイスコード」。提前购买也可查看，方法见下方提示。": {
    "en": "After the trial, the graph area shows the expiry message and this watch’s device code. Japanese shows 試用期間終了 and デバイスコード. You can also view the code earlier; see the note below.",
    "ja": "試用終了後、心拍曲線エリアに終了メッセージと本機のデバイスコードを表示します。日本語は「試用期間終了」「デバイスコード」です。事前確認の方法は下の補足をご覧ください。"
  },
  "收到 8 位字母数字解锁码": {
    "en": "Receive an 8-character unlock code",
    "ja": "8文字の英数字の解除コードを受け取る"
  },
  "确认付款后，由工作人员发放本机解锁码。请保留订单、设备码及解锁码。解锁码与手表绑定，勿把设备码当成解锁码填入。": {
    "en": "After payment is confirmed, staff provide the unlock code for this watch. Keep the order, device code and unlock code. The unlock is device-bound; do not enter your device code as an unlock code.",
    "ja": "入金確認後、担当者が本機用の解除コードを発行します。注文情報・デバイスコード・解除コードを保管してください。解除は本機に紐づきます。デバイスコードを解除コード欄に入力しないでください。"
  },
  "填入手机设置，保存并同步": {
    "en": "Enter in phone settings, save and sync",
    "ja": "スマートフォン設定に入力し保存・同期"
  },
  "在 Garmin Connect 或 Connect IQ 的 HTR 表盘设置中找到「解锁码」，填入收到的代码并保存；手表同步后恢复全部功能。": {
    "en": "Find “Unlock code” in the HTR settings in Garmin Connect or Connect IQ. Enter the code you received, save and sync to restore every feature.",
    "ja": "Garmin ConnectまたはConnect IQのHTR設定で「解除コード」を探し、受け取ったコードを入力して保存します。同期後に全機能が使えるようになります。"
  },
  "提前查看设备码：在「解锁码」栏输入任意占位值并保存同步，表盘会提示「解锁码不正确」并显示设备码。获得正式解锁码后替换占位值并保存同步。": {
    "en": "To view the device code early: enter any placeholder in “Unlock code”, save and sync. The face shows an incorrect-code message and the device code. Replace the placeholder with the real unlock code when received, then save and sync.",
    "ja": "事前確認：解除コード欄に任意の仮の値を入力し、保存・同期します。コードが正しくない旨とデバイスコードが表示されます。正式な解除コードを受け取ったら仮の値を置き換え、保存・同期してください。"
  },
  "22 个位置，自由更换或留空": {
    "en": "22 positions: change a field or leave it blank",
    "ja": "22か所を変更・非表示に"
  },
  "进入手机端表盘设置": {
    "en": "Open the face settings on your phone",
    "ja": "スマートフォンでウォッチフェイス設定を開く"
  },
  "选择需要修改的位置": {
    "en": "Choose the position to change",
    "ja": "変更したい位置を選ぶ"
  },
  "顶部 3 格、上方 6 格、左右侧各 3 格、天气 5 格、底栏 2 格，共 22 个位置。大时钟、心率区、蓝牙 / 通知状态列固定。": {
    "en": "3 top positions, 6 upper positions, 3 on each side, 5 weather positions and 2 bottom positions: 22 total. The large clock, heart-rate area and Bluetooth/notification column are fixed.",
    "ja": "最上部3、上段6、左右各3、天気行5、最下段2の合計22か所です。大きな時計・心拍エリア・Bluetooth／通知欄は固定です。"
  },
  "选择数据，也可以设为空白": {
    "en": "Select a field or leave it blank",
    "ja": "項目を選ぶ、または非表示に"
  },
  "选择心率极值颜色": {
    "en": "Choose heart-rate extreme colours",
    "ja": "心拍極値の色を選ぶ"
  },
  "「最高/最低心率按区间着色」默认关闭，两个数值保持白色；开启后与所在曲线段一致，发生时间仍为白色。": {
    "en": "“Colour highest/lowest heart rate by zone” is off by default and both values are white. Enable it to match the graph segment colours. Times remain white.",
    "ja": "「最高・最低心拍数をゾーン色で表示」は初期設定でオフです。有効にすると数値が曲線と同じ色になります。時刻は白色のままです。"
  },
  "按需打开秒数，保存同步": {
    "en": "Optionally enable seconds, then save and sync",
    "ja": "必要なら秒表示を有効にして保存・同期"
  },
  "「显示秒数（唤醒时）」默认关闭，可按需要开启。最后保存设置，让更改同步至手表。": {
    "en": "“Show seconds (when awake)” is off by default. Enable it if needed, then save and sync the changes to your watch.",
    "ja": "「秒を表示（起動中）」は初期設定でオフです。必要に応じて有効にし、最後に保存してウォッチに同期してください。"
  },
  "露点与 UVI 需要支持相应接口的机型。睡眠分数、HRV、AQI 是当前无数据的预留项。": {
    "en": "Dew point and UVI need a watch with supported interfaces. Sleep score, HRV and AQI are placeholders without data in this version.",
    "ja": "露点とUVIには対応インターフェースが必要です。睡眠スコア・HRV・AQIは本版ではデータのない予約項目です。"
  },
  "已复制，可粘贴保存或分享": {
    "en": "Copied. Paste to save or share.",
    "ja": "コピーしました。貼り付けて保存・共有できます。"
  },
  "浏览器未允许复制，请直接选中步骤文字复制": {
    "en": "Copy was blocked by your browser. Please select and copy the steps manually.",
    "ja": "ブラウザーがコピーを許可しませんでした。手順を選択してコピーしてください。"
  },
  "商店入口准备中": {
    "en": "Store link coming soon",
    "ja": "ストアリンクは準備中"
  },
  "正在准备发布，正式下载链接将在上架后更新。当前按钮不代表已经上架，也不会发起购买。": {
    "en": "is preparing for release. The official download link will be added once available. This button does not mean the product is already listed and does not start a purchase.",
    "ja": "は公開準備中です。公開後に正式なダウンロードリンクを追加します。このボタンは公開済みであることを示すものではなく、購入も開始しません。"
  },
  "购买与授权": {
    "en": "Purchase & unlock",
    "ja": "購入・解除"
  },
  "售价待公布": {
    "en": "Price to be announced",
    "ja": "価格は後日ご案内"
  },
  "正式购买渠道待公布。请先确认机型并完成试用，再购买本机授权。": {
    "en": "The official purchase channel will be announced. Check your model and try the face before purchasing an unlock for this watch.",
    "ja": "正式な購入先は後日ご案内します。機種を確認して試用してから、本機用の解除をご購入ください。"
  },
  "中国大陆用户 · 微信：": {
    "en": "Mainland China · WeChat: ",
    "ja": "中国本土 · WeChat："
  },
  "复制": {
    "en": "Copy",
    "ja": "コピー"
  },
  "Contact email / 連絡用メール：": {
    "en": "Contact email: ",
    "ja": "連絡用メール："
  },
  "自定义金额支持 ↗": {
    "en": "Optional support ↗",
    "ja": "任意の追加支援 ↗"
  },
  "关闭导航": {
    "en": "Close navigation",
    "ja": "メニューを閉じる"
  },
  "四小时心率曲线功能示意": {
    "en": "Four-hour heart-rate feature illustration",
    "ja": "4時間の心拍曲線の説明図"
  },
  "步数及目标进度": {
    "en": "Steps & goal progress",
    "ja": "歩数・目標進捗"
  },
  "今日距离": {
    "en": "Daily distance",
    "ja": "今日の距離"
  },
  "今日强度分钟": {
    "en": "Daily intensity minutes",
    "ja": "今日の運動強度分数"
  },
  "本周强度分钟": {
    "en": "Weekly intensity minutes",
    "ja": "週間の運動強度分数"
  },
  "爬楼层数": {
    "en": "Floors climbed",
    "ja": "上昇階数"
  },
  "太阳能充电": {
    "en": "Solar charging",
    "ja": "ソーラー充電"
  },
  "压力": {
    "en": "Stress",
    "ja": "ストレス"
  },
  "呼吸频率": {
    "en": "Respiration rate",
    "ja": "呼吸数"
  },
  "恢复时间": {
    "en": "Recovery time",
    "ja": "リカバリータイム"
  },
  "最大摄氧量": {
    "en": "VO₂ max",
    "ja": "VO₂ max"
  },
  "海拔": {
    "en": "Altitude",
    "ja": "高度"
  },
  "日出": {
    "en": "Sunrise",
    "ja": "日の出"
  },
  "日落": {
    "en": "Sunset",
    "ja": "日の入り"
  },
  "体感温度": {
    "en": "Feels-like temperature",
    "ja": "体感温度"
  },
  "表温": {
    "en": "Watch temperature",
    "ja": "ウォッチ温度"
  },
  "湿度": {
    "en": "Humidity",
    "ja": "湿度"
  },
  "紫外线 UVI": {
    "en": "UV index",
    "ja": "UV指数"
  },
  "露点": {
    "en": "Dew point",
    "ja": "露点"
  },
  "气压及趋势": {
    "en": "Pressure & trend",
    "ja": "気圧・傾向"
  },
  "风速风向": {
    "en": "Wind speed & direction",
    "ja": "風速・風向"
  },
  "电量": {
    "en": "Battery level",
    "ja": "バッテリー残量"
  },
  "电池剩余天数": {
    "en": "Battery days remaining",
    "ja": "バッテリー残り日数"
  },
  "通知数": {
    "en": "Notifications",
    "ja": "通知数"
  },
  "闹钟数": {
    "en": "Alarms",
    "ja": "アラーム数"
  },
  "未找到匹配项。试试切换类别或输入其他关键词。": {
    "en": "No matching fields. Try another category or search term.",
    "ja": "一致する項目がありません。カテゴリーや検索語を変えてください。"
  },
  "原图": {
    "en": "Original",
    "ja": "原画像"
  },
  "校正版": {
    "en": "Adjusted",
    "ja": "調整版"
  },
  "查看校正版": {
    "en": "View adjusted photo",
    "ja": "調整版を見る"
  },
  "原始真机照片": {
    "en": "Original watch photo",
    "ja": "元の実機写真"
  },
  "真机照片 · 构图与光线修正": {
    "en": "Watch photo · Framing and lighting adjusted",
    "ja": "実機写真 · 構図・明るさを調整"
  },
  "· 数据与配置为拍摄时状态。": {
    "en": " · Data and settings reflect the moment photographed.",
    "ja": " · データと設定は撮影時のものです。"
  },
  "1.3.1 中文模拟器截图：南昌·赣、25/10 日 26、农历和元旦倒计时": {
    "en": "1.3.1 Chinese simulator screenshot: Nanchang, 25/10 日 26, lunar date and New Year countdown",
    "ja": "1.3.1中国語シミュレーター：南昌、25/10 日 26、旧暦、元日カウントダウン"
  },
  "中文系统，保留熟悉的日常。": {
    "en": "Chinese, with familiar daily details.",
    "ja": "中国語で、使い慣れた日常を。"
  },
  "城市按「城市·省份简称」显示，公历使用日/月、星期单字与两位年；下方保留农历和中国法定节假日倒计时。": {
    "en": "The city includes a province abbreviation. The date uses day/month, one weekday character and a two-digit year. The row below keeps the lunar date and Chinese public-holiday countdown.",
    "ja": "都市には省の略称を付けます。日付は日／月・曜日1文字・西暦下2桁。下の行には旧暦と中国の祝日カウントダウンを表示します。"
  },
  "截图城市：南昌·赣": {
    "en": "City shown: 南昌·赣",
    "ja": "画像の都市：南昌·赣"
  },
  "日期：25/10 日 26；中文城市分隔圆点已修正": {
    "en": "Date: 25/10 日 26; the Chinese city separator has been corrected",
    "ja": "日付：25/10 日 26。中国語都市名の区切り点は修正済み"
  },
  "农历 / 中国节假日：覆盖 2026–2030 年": {
    "en": "Lunar date / Chinese holidays: 2026–2030",
    "ja": "旧暦・中国の祝日：2026～2030年"
  },
  "1.3.1 英文模拟器截图：Denver、SUN 10/25、17%、2026 和 W45": {
    "en": "1.3.1 English simulator screenshot: Denver, SUN 10/25, 17%, 2026 and W45",
    "ja": "1.3.1英語シミュレーター：Denver、SUN 10/25、17%、2026、W45"
  },
  "1.3.1 日文模拟器截图：東京、10/25 日、17%、2026 和 W45": {
    "en": "1.3.1 Japanese simulator screenshot: Tokyo, 10/25 日, 17%, 2026 and W45",
    "ja": "1.3.1日本語シミュレーター：東京、10/25 日、17%、2026、W45"
  },
  "日本語。曜日も、いつもの表記で。": {
    "en": "Japanese, with familiar weekdays.",
    "ja": "日本語。曜日も、いつもの表記で。",
    "cn": "日文系统，星期也用熟悉的表达。"
  },
  "日付は「月/日 曜日」の順に表示します。曜日は「月火水木金土日」の一文字表記。都市名は「東京」のように表示し、カレンダー欄には月相・年・ISO週番号を表示します。": {
    "en": "Dates use month/day followed by one Japanese weekday character, 月火水木金土日. The city appears as 東京, for example. The calendar row shows moon phase, year and ISO week.",
    "ja": "日付は「月/日 曜日」の順に表示します。曜日は「月火水木金土日」の一文字表記。都市名は「東京」のように表示し、カレンダー欄には月相・年・ISO週番号を表示します。",
    "cn": "日期依次显示月/日和星期单字，星期使用「月火水木金土日」。城市只显示名称，如東京。日历行显示月相、年份和 ISO 周数。"
  },
  "日付：10/25 日（月/日・曜日）": {
    "en": "Date: 10/25 日 (month/day · weekday)",
    "ja": "日付：10/25 日（月/日・曜日）",
    "cn": "日期：10/25 日（月/日 · 星期）"
  },
  "都市：東京": {
    "en": "City: 東京",
    "ja": "都市：東京",
    "cn": "城市：東京"
  },
  "カレンダー欄：17%・2026・W45。中国の祝日カウントダウンは表示しません": {
    "en": "Calendar row: 17% · 2026 · W45. No Chinese holiday countdown.",
    "ja": "カレンダー欄：17%・2026・W45。中国の祝日カウントダウンは表示しません",
    "cn": "日历行：17% · 2026 · W45；不显示中国节假日倒计时。"
  },
  "DEVELOPER DEMO / 到期示意图": {
    "en": "DEVELOPER DEMO / TRIAL ENDED",
    "ja": "開発説明図／試用終了後"
  },
  "开发工具绘制的中文试用结束基础版示意图，显示小锁与示例设备码，非模拟器截图": {
    "en": "Developer illustration of the Chinese basic version after trial, with locks and a sample device code; not a simulator capture",
    "ja": "ロックとサンプルデバイスコードを示す試用終了後の中国語基本版の開発説明図。シミュレーター画像ではありません"
  },
  "小锁跟随数据，不随位置；授权永久绑定这块手表": {
    "en": "Locks follow data, not positions; an unlock is permanently bound to one watch",
    "ja": "ロックは位置ではなくデータに適用。解除はウォッチ1台に永久に紐づきます"
  },
  "HTR 宣传表盘效果示意图": {
    "en": "HTR promotional dial illustration",
    "ja": "HTR ウォッチフェイスの宣伝イメージ"
  },
  "宣传效果示意，非模拟器或真机截图；图中已开启极值区间着色，实际设置默认关闭，发生时间始终白色。": {
    "en": "Promotional illustration, not a simulator or real-watch capture. Extreme-value zone colours are on in this image; off by default in the actual face. Times always remain white.",
    "ja": "宣伝用のイメージで、シミュレーター・実機画像ではありません。画像では極値のゾーン色を有効にしていますが、実際の初期設定はオフです。時刻は常に白色です。"
  },
  "网站语言": {
    "en": "Website language",
    "ja": "ウェブサイトの言語"
  },
  "Japanese, with familiar weekdays.": {
    "en": "Japanese, with familiar weekdays.",
    "ja": "日本語。曜日も、いつもの表記で。",
    "cn": "日文系统，星期也用熟悉的表达。"
  },
  "English. Your date, at a glance.": {
    "en": "English. Your date, at a glance.",
    "ja": "英語で、日付をひと目で。",
    "cn": "英文系统，日期一目了然。"
  },
  "The date uses an English weekday followed by month/day, as in SUN 10/25. The city appears without a province abbreviation. The calendar row shows moon illumination, the year and ISO week number.": {
    "en": "The date uses an English weekday followed by month/day, as in SUN 10/25. The city appears without a province abbreviation. The calendar row shows moon illumination, the year and ISO week number.",
    "ja": "英語の曜日の後に月／日を表示します。例：SUN 10/25。都市名には省の略称を付けず、カレンダー行には月の輝面比・年・ISO週番号を表示します。",
    "cn": "英文日期为星期加月/日，如 SUN 10/25。城市不带省份简称，日历行显示月相亮度、年份和 ISO 周数。"
  },
  "Date: SUN 10/25 · weekday + month/day": {
    "en": "Date: SUN 10/25 · weekday + month/day",
    "ja": "日付：SUN 10/25 · 曜日＋月／日",
    "cn": "日期：SUN 10/25 · 星期＋月/日"
  },
  "City: Denver": {
    "en": "City: Denver",
    "ja": "都市：Denver",
    "cn": "城市：Denver"
  },
  "Calendar row: 17% · 2026 · W45; no Chinese holiday countdown": {
    "en": "Calendar row: 17% · 2026 · W45; no Chinese holiday countdown",
    "ja": "カレンダー行：17%・2026・W45。中国の祝日カウントダウンなし",
    "cn": "日历行：17% · 2026 · W45；不显示中国节假日倒计时"
  },
  "四小时心率示意图：最高124，最低58，灰条标记缺测": {
    "en": "Four-hour heart-rate illustration: high 124, low 58; grey bars mark missing data",
    "ja": "4時間の心拍説明図：最高124・最低58。灰色バーは欠測時間帯"
  },
  "ONE FACE.": {
    "en": "ONE FACE.",
    "ja": "ひとつのウォッチフェイス。"
  },
  "YOUR WHOLE DAY.": {
    "en": "YOUR WHOLE DAY.",
    "ja": "一日のすべてを。"
  },
  "01 / EXPLORE THE DIAL": {
    "en": "01 / EXPLORE THE DIAL",
    "ja": "01 / ウォッチフェイスを詳しく見る"
  },
  "02 / HEART RATE, WITH CONTEXT": {
    "en": "02 / HEART RATE, WITH CONTEXT",
    "ja": "02 / 心拍を時間の流れで"
  },
  "03 / MADE FOR EVERY DAY": {
    "en": "03 / MADE FOR EVERY DAY",
    "ja": "03 / 毎日のために"
  },
  "YOUR DATA / YOUR LAYOUT": {
    "en": "YOUR DATA / YOUR LAYOUT",
    "ja": "好みのデータを、好みの配置に"
  },
  "REAL WATCH / REAL DISPLAY": {
    "en": "REAL WATCH / REAL DISPLAY",
    "ja": "実際のウォッチと表示"
  },
  "04 / FIND YOUR WATCH": {
    "en": "04 / FIND YOUR WATCH",
    "ja": "04 / 対応機種を確認"
  },
  "05 / TRY FIRST. UNLOCK LATER.": {
    "en": "05 / TRY FIRST. UNLOCK LATER.",
    "ja": "05 / 試してから、解除"
  },
  "EVERYDAY ESSENTIALS": {
    "en": "EVERYDAY ESSENTIALS",
    "ja": "毎日の基本機能"
  },
  "THE FULL PICTURE": {
    "en": "THE FULL PICTURE",
    "ja": "すべての情報を"
  },
  "06 / GET STARTED": {
    "en": "06 / GET STARTED",
    "ja": "06 / 使い始める"
  },
  "07 / GOOD TO KNOW": {
    "en": "07 / GOOD TO KNOW",
    "ja": "07 / よくある質問"
  },
  "GET STARTED": {
    "en": "GET STARTED",
    "ja": "使い始める"
  },
  "ONE WATCH / PERMANENT UNLOCK": {
    "en": "ONE WATCH / PERMANENT UNLOCK",
    "ja": "ウォッチ1台 / 永久解除"
  },
  "01 / TIME & CALENDAR": {
    "en": "01 / TIME & CALENDAR",
    "ja": "01 / 時刻・カレンダー"
  },
  "02 / HEART RATE": {
    "en": "02 / HEART RATE",
    "ja": "02 / 心拍"
  },
  "03 / BODY STATUS": {
    "en": "03 / BODY STATUS",
    "ja": "03 / 体の状態"
  },
  "04 / DAILY ACTIVITY": {
    "en": "04 / DAILY ACTIVITY",
    "ja": "04 / 毎日のアクティビティ"
  },
  "05 / WEATHER": {
    "en": "05 / WEATHER",
    "ja": "05 / 天気"
  },
  "一屏尽览。": {
    "en": "Your day, at a glance.",
    "ja": "すべてを、ひと目で。"
  },
  "HTR 全能运动表盘｜4 小时心率 · MIP 与 AMOLED": {
    "en": "HTR All-in-One Watch Face | 4-Hour Heart Rate, MIP & AMOLED",
    "ja": "HTR オールインワン ウォッチフェイス｜4時間の心拍・MIP / AMOLED"
  },
  "MIP + AMOLED": {
    "en": "MIP + AMOLED",
    "ja": "MIP + AMOLED"
  },
  "抬腕同屏看时间、身体状态、运动、4 小时心率曲线、完整天气和日历。所有信息固定显示，无需翻页或等轮播。": {
    "en": "Raise your wrist to see the time, body status, activity, a 4-hour heart-rate graph, detailed weather and your calendar on one screen. Everything stays in place for a quick glance.",
    "ja": "手首を上げると、時刻、体の状態、アクティビティ、4時間の心拍グラフ、詳しい天気、カレンダーを同じ画面で確認できます。表示位置は固定で、ページ送りや表示の切り替えを待つ必要はありません。"
  },
  "久坐提醒 · 4 小时心率 · 完整天气": {
    "en": "Move reminders · 4-hour heart rate · Detailed weather",
    "ja": "活動リマインダー · 4時間の心拍 · 詳しい天気"
  },
  "本次更新说明": {
    "en": "About this update",
    "ja": "今回のアップデートについて"
  },
  "本次更新": {
    "en": "NEW IN THIS UPDATE",
    "ja": "今回のアップデート"
  },
  "查看适配规格": {
    "en": "See supported displays",
    "ja": "対応ディスプレイを見る"
  },
  "查看宣传图 ↗": {
    "en": "View promotional image ↗",
    "ja": "紹介ポスターを見る ↗"
  },
  "HTR 宣传图": {
    "en": "HTR promotional poster",
    "ja": "HTR 紹介ポスター"
  },
  "HTR 宣传效果示意图": {
    "en": "HTR promotional illustration",
    "ja": "HTR 紹介イメージ"
  },
  "款机型": {
    "en": "watch models",
    "ja": "機種"
  },
  "MIP 与 AMOLED 原生适配": {
    "en": "Native MIP and AMOLED layouts",
    "ja": "MIPとAMOLEDにネイティブ対応"
  },
  "38 种数据可选或留空": {
    "en": "Choose from 38 fields or leave blank",
    "ja": "38種類から選択・非表示"
  },
  "4 小时曲线按心率区间着色。最高、最低值与发生时刻自动避让曲线和数字。缺测时曲线断开，下方灰条标出缺测时段。心形左侧的箭头表示短期趋势，当前与静息心率同屏。": {
    "en": "The 4-hour graph is coloured by heart-rate zone. Labels show the high and low with their times, positioned clear of the graph and other numbers. Gaps and grey bars mark missing readings. Current and resting heart rate share the screen, with a short-term trend arrow beside the heart icon.",
    "ja": "4時間のグラフを心拍ゾーン別に色分けします。最高・最低値と時刻のラベルは曲線や数字と重ならない位置に表示。記録がない時間帯は曲線を途切れさせ、灰色のバーで示します。現在と安静時の心拍数を同時に表示し、ハート横の矢印で短期トレンドを示します。"
  },
  "最高、最低心率与发生时刻自动避让曲线和其他数字。数值默认白色，也可按曲线区间着色，时间始终为白色。": {
    "en": "Labels for the high, low and their times are placed clear of the line and other numbers. Values are white by default and can use the graph’s zone colours. Times stay white.",
    "ja": "最高・最低心拍数と時刻は、曲線やほかの数字と重ならない位置に表示します。数値は初期設定で白色で、ゾーン色にも変更できます。時刻は白色のままです。"
  },
  "大号七段数字随久坐程度从下往上变红，对应 0–5 级。看时间时就能知道该起身活动了。": {
    "en": "Large seven-segment digits fill red from the bottom up as inactivity rises from level 0 to 5. A glance at the time tells you when to get moving.",
    "ja": "座り続ける時間に応じて、大きな7セグメント数字が下から赤くなります。レベルは0〜5で、時刻を見るついでに体を動かす目安がわかります。"
  },
  "步数可配连续绿色目标进度条。进度条也能改为电量或身体电量。运动数据可选卡路里、今日或本周距离、强度分钟、楼层与太阳能强度。": {
    "en": "Use the continuous green bar for step-goal progress, battery level or Body Battery. Activity fields include calories, daily or weekly distance and intensity minutes, floors climbed and solar intensity.",
    "ja": "緑の連続バーには歩数目標の進捗、バッテリー残量、Body Batteryを表示できます。消費カロリー、今日・今週の距離や運動強度分、上昇階数、ソーラー強度も選択できます。"
  },
  "AMOLED / 常亮与省电": {
    "en": "AMOLED / ALWAYS-ON & POWER",
    "ja": "AMOLED / 常時表示と省電力"
  },
  "息屏看要点，抬腕看全。": {
    "en": "Essentials at rest. The full view at a glance.",
    "ja": "常時表示は必要な情報だけ。手首を上げれば全画面に。"
  },
  "适用设备开启 AMOLED 常亮后，休眠画面只保留时间、日期、电量和心率。": {
    "en": "On compatible AMOLED watches with always-on display enabled, the resting view keeps the time, date, battery and heart rate visible.",
    "ja": "対応するAMOLEDウォッチで常時表示をオンにすると、スリープ中も時刻、日付、バッテリー残量、心拍数を確認できます。"
  },
  "简洁的常亮画面": {
    "en": "A minimal always-on view",
    "ja": "シンプルな常時表示"
  },
  "暗色描边时钟下方一行显示日期、电量与心率。画面每分钟移位，减少静态像素长时间点亮。抬腕恢复完整表盘。": {
    "en": "A dim outline clock sits above a single line with date, battery and heart rate. The layout shifts every minute to reduce static pixel exposure. Raise your wrist to restore the full face.",
    "ja": "暗い輪郭の時計の下に、日付、バッテリー残量、心拍数を1行で表示します。表示位置を毎分ずらし、同じ画素の長時間点灯を抑えます。手首を上げると全画面表示に戻ります。"
  },
  "按需刷新，减少重复绘制": {
    "en": "Updates only where needed",
    "ja": "必要な部分だけを更新"
  },
  "避免在同一分钟重复绘制整屏，只更新有变化的区域。读取最近 4 小时的心率历史，周统计每天读取一次。休眠时按数据类型降低刷新频率。": {
    "en": "The face avoids redundant full-screen redraws within the same minute and updates changed regions. It reads the latest four hours of heart-rate history and reads weekly history once a day. Data refreshes less often in low-power mode.",
    "ja": "同じ分内の画面全体の再描画を抑え、変化した部分を更新します。心拍履歴は直近4時間を読み取り、週間集計の履歴取得は1日1回です。スリープ中はデータごとに更新間隔を延ばします。"
  },
  "在手表本机读取数据与天气缓存，无需表盘主动联网或启动 GPS。": {
    "en": "The face reads watch data and cached weather locally without starting GPS or making its own internet requests.",
    "ja": "ウォッチ内のデータと天気キャッシュを読み取ります。ウォッチフェイスからの通信やGPSの起動は不要です。"
  },
  "22 个位置从 38 种数据中按需选择。": {
    "en": "Choose from 38 data fields across 22 configurable positions.",
    "ja": "22か所に38種類のデータを割り当てられます。"
  },
  "字号与单位随格子宽度适配，也可以留空。": {
    "en": "Text size and units adapt to the available space. You can also leave positions blank.",
    "ja": "表示幅に合わせて文字サイズと単位を調整します。使わない箇所は空欄にできます。"
  },
  "进度条可显示步数目标、电量或身体电量。": {
    "en": "The progress bar can show your step goal, battery level or Body Battery.",
    "ja": "進捗バーには歩数目標、バッテリー残量、Body Batteryを表示できます。"
  },
  "常用数据示例": {
    "en": "Popular data fields",
    "ja": "よく使うデータの例"
  },
  "完整选项可在手机端表盘设置中查看。实际可选项取决于格子宽度，读数取决于机型与已有数据。无可用读数时显示「--」。睡眠分数、HRV、AQI 为暂无数据的预留项。": {
    "en": "See the phone’s watch face settings for all options. Available fields depend on slot width, and readings depend on the watch and its data. Unavailable readings show “--”. Sleep score, HRV and AQI are reserved fields without data.",
    "ja": "全項目はスマートフォンのウォッチフェイス設定で確認できます。選べる項目は表示幅に、数値は機種と記録に応じて変わります。データが取得できない場合は「--」と表示します。睡眠スコア、HRV、AQIは今後のための予約項目です。"
  },
  "9 种屏幕规格原生适配，覆盖圆形 MIP 与 AMOLED。": {
    "en": "Native layouts for nine resolutions across round MIP and AMOLED displays.",
    "ja": "円形MIPとAMOLEDの計9種類の解像度にネイティブ対応します。"
  },
  "圆形 MIP": {
    "en": "Round MIP",
    "ja": "円形MIP"
  },
  "280×280 MIP 使用逐像素调校的点阵布局。": {
    "en": "The 280×280 MIP layout is tuned pixel by pixel.",
    "ja": "280×280のMIP画面は、ドット単位でレイアウトを調整しています。"
  },
  "AMOLED 屏幕": {
    "en": "AMOLED displays",
    "ja": "AMOLEDディスプレイ"
  },
  "按分辨率生成平滑字体与高清彩色图标，支持息屏常亮。": {
    "en": "Resolution-specific smooth fonts and high-resolution colour icons, with an always-on mode.",
    "ja": "解像度ごとに滑らかなフォントと高精細カラーアイコンを用意し、常時表示にも対応します。"
  },
  "适配分辨率": {
    "en": "Supported resolutions",
    "ja": "対応解像度"
  },
  "请在 Connect IQ 的兼容设备列表核对完整型号。太阳能、血氧、UVI 等数据取决于机型及已有记录。": {
    "en": "Check your exact model in the Connect IQ compatible-device list. Solar intensity, Pulse Ox, UVI and other readings depend on your watch and its available data.",
    "ja": "詳しい機種名はConnect IQの対応機種一覧で確認してください。ソーラー強度、血中酸素、UV指数などの表示は、機種や記録の有無によって異なります。"
  },
  "在 Connect IQ 核对机型": {
    "en": "Check your model in Connect IQ",
    "ja": "Connect IQで対応機種を確認"
  },
  "在 Connect IQ 商店的兼容设备列表核对你的手表完整型号。": {
    "en": "Check the exact name of your watch in the compatible-device list on Connect IQ.",
    "ja": "Connect IQストアの対応機種一覧で、ウォッチの正式な機種名を確認します。"
  },
  "在手机上连接 Garmin 手表，通过本页的免费试用按钮打开 Connect IQ 商店页面。": {
    "en": "Connect your Garmin watch to your phone, then use the free trial button on this page to open the Connect IQ listing.",
    "ja": "スマートフォンにGarminウォッチを接続し、このページの無料試用ボタンからConnect IQストアの製品ページを開きます。"
  },
  "从 38 种数据中选择适合格子宽度的项目，也可设为空白。字号和单位自动适配，读不到的数据显示「--」。": {
    "en": "Pick from 38 fields that fit the slot or leave it blank. Text size and units adapt to the space. Unavailable readings show “--”.",
    "ja": "38種類のデータから表示幅に合う項目を選ぶか、空欄にします。文字サイズと単位は自動で調整され、取得できない値は「--」と表示されます。"
  },
  "22 个位置可换数据或留空，可选项随格子宽度变化。字号和单位自动适配。进度条可选步数、电量或身体电量，大时钟、心率区与蓝牙和通知状态列保持固定位置。": {
    "en": "Each of the 22 positions can display a field or stay blank. Choices, text size and units adapt to the slot width. The progress bar can show steps, battery or Body Battery. The main clock, heart-rate area, Bluetooth and notification column have fixed positions.",
    "ja": "22か所の表示データは変更でき、空欄にもできます。表示幅に応じて項目、文字サイズ、単位を調整します。進捗バーには歩数、バッテリー残量、Body Batteryを選べます。時計、心拍欄、Bluetoothと通知欄の位置は固定です。"
  },
  "「--」表示当前没有可用读数，例如设备缺少对应传感器、权限或记录。睡眠分数、HRV、AQI 是预留项，目前没有数据来源。": {
    "en": "“--” means a reading is unavailable. This can happen when the watch lacks the required sensor, permission or record. Sleep score, HRV and AQI are reserved fields without a data source.",
    "ja": "「--」は値を取得できない場合の表示です。必要なセンサー、権限、記録がない場合などが該当します。睡眠スコア、HRV、AQIは予約項目で、現在はデータの取得元がありません。"
  },
  "休眠时，心率曲线约每 10 分钟刷新一次，天气与气压约每 30 分钟刷新一次，单项传感器读数约每 3 分钟刷新一次。抬腕恢复完整显示。实际续航随设备和设置变化。": {
    "en": "In sleep mode, the heart-rate graph refreshes about every 10 minutes, weather and pressure every 30 minutes, and individual sensor readings every 3 minutes. Raising your wrist restores the full view. Battery life varies by watch and settings.",
    "ja": "スリープ中の更新間隔は、心拍グラフが約10分、天気と気圧が約30分、個別のセンサー値が約3分です。手首を上げると全画面表示に戻ります。実際のバッテリー持ちは機種や設定によって異なります。"
  },
  "解锁码绑定单块手表，由手表离线校验。授权无需注册第三方账户。": {
    "en": "The unlock code is bound to one watch and checked offline on the device. Licensing requires no third-party account.",
    "ja": "解除コードはウォッチ1台に紐づき、端末上でオフライン検証されます。ライセンス認証に外部アカウントの登録は不要です。"
  },
  "授权仅限这块手表，解锁码在手表上离线校验。": {
    "en": "The code is bound to this watch and verified offline on the device.",
    "ja": "解除コードはこのウォッチに紐づき、端末上でオフライン検証されます。"
  },
  "BETTER WITH YOUR FEEDBACK": {
    "en": "BETTER WITH YOUR FEEDBACK",
    "ja": "ご意見とともに改善"
  },
  "欢迎分享新版在你手表上的显示、数据和使用体验。": {
    "en": "Tell us how the new version looks and works on your watch.",
    "ja": "新しいバージョンの表示やデータ、使い心地についてお聞かせください。"
  },
  "欢迎反馈新版的问题和建议。经确认有效的建议，将获赠本表盘授权码。": {
    "en": "We welcome feedback on this update. Suggestions confirmed to be useful will receive an unlock code.",
    "ja": "今回のアップデートへのご意見をお待ちしています。有効と確認されたご提案には解除コードをお送りします。"
  },
  "欢迎反馈新版的问题与建议。经确认有效的建议，将获赠本表盘授权码。请添加微信 nsfuture98，并附上手表型号、表盘版本、问题现象和截图。": {
    "en": "We welcome feedback on this update. Suggestions confirmed to be useful will receive an unlock code. Email htr_watchface@icloud.com with your watch model, watch face version, what happened and screenshots.",
    "ja": "今回のアップデートへのご意見をお待ちしています。有効と確認されたご提案には解除コードをお送りします。機種名、バージョン、状況、画像を添えてhtr_watchface@icloud.comへご連絡ください。"
  },
  "HTR 表盘反馈": {
    "en": "HTR watch face feedback",
    "ja": "HTR ウォッチフェイスへのご意見"
  },
  "当前商店链接不可用。请在 Connect IQ 中搜索 HTR All-in-One Watch Face。": {
    "en": "The store link is unavailable. Search for HTR All-in-One Watch Face in Connect IQ.",
    "ja": "ストアへのリンクを利用できません。Connect IQで「HTR All-in-One Watch Face」と検索してください。"
  },
  "1.3.1 模拟器 · 中文": {
    "en": "1.3.1 simulator · Chinese",
    "ja": "1.3.1シミュレーター · 中国語"
  },
  "1.3.1 模拟器 · 英文": {
    "en": "1.3.1 simulator · English",
    "ja": "1.3.1シミュレーター · 英語"
  },
  "1.3.1 模拟器 · 日文": {
    "en": "1.3.1 simulator · Japanese",
    "ja": "1.3.1シミュレーター · 日本語"
  },
  "分享 HTR": {
    "en": "Share HTR",
    "ja": "HTRをシェア"
  },
  "复制当前语言的介绍页或商店链接，分享给持有兼容手表的朋友。": {
    "en": "Copy the current language's product page or store link to share with someone who has a compatible watch.",
    "ja": "現在の言語の紹介ページやストアリンクをコピーして、対応ウォッチをお使いの方にシェアできます。"
  },
  "当前语言介绍页": {
    "en": "Product page in this language",
    "ja": "現在の言語の紹介ページ"
  },
  "Connect IQ 商店页": {
    "en": "Connect IQ store listing",
    "ja": "Connect IQストアページ"
  },
  "复制介绍页链接": {
    "en": "Copy product page link",
    "ja": "紹介ページのリンクをコピー"
  },
  "复制商店链接": {
    "en": "Copy store link",
    "ja": "ストアリンクをコピー"
  },
  "下载当前语言宣传图 ↗": {
    "en": "Download the promotional image in this language ↗",
    "ja": "現在の言語の紹介画像をダウンロード ↗"
  },
  "宣传图为功能效果示意，实际显示以兼容手表为准。": {
    "en": "The promotional image illustrates the features. The display varies by compatible watch.",
    "ja": "紹介画像は機能のイメージです。実際の表示は対応ウォッチによって異なります。"
  },
  "浏览器未允许复制，请选中链接或文字手动复制": {
    "en": "Copying was blocked. Select the link or text and copy it manually.",
    "ja": "コピーが許可されませんでした。リンクやテキストを選択して手動でコピーしてください。"
  },
  "语言支持": {
    "en": "Languages",
    "ja": "対応言語"
  },
  "大字时间，熟悉的日期。": {
    "en": "Big time. A familiar date.",
    "ja": "大きな時刻と、見慣れた日付。"
  },
  "16 种设置语言": {
    "en": "Settings in 16 languages",
    "ja": "設定は16言語"
  },
  "16 种设置语言，按习惯显示日期": {
    "en": "16 settings languages. Familiar date formats.",
    "ja": "16言語の設定と、言語に合った日付表示"
  },
  "简体中文显示城市·省份简称、农历与中国节假日；繁体中文日期如 11/3 二，日历行显示月相与周数。日文使用 11/3 火，其他语言的星期沿用英文，如 TUE 11/3。": {
    "en": "Simplified Chinese shows the city/province, lunar date and Chinese holidays. Traditional Chinese uses dates such as 11/3 二, with moon phase and week number. Japanese uses 11/3 火. Other languages keep English weekdays, such as TUE 11/3.",
    "ja": "簡体字中国語では都市・省略称、旧暦、中国の祝日を表示。繁体字中国語の日付は11/3 二で、月相と週番号を表示します。日本語は11/3 火、その他の言語の曜日はTUE 11/3のように英語表記です。"
  },
  "七段数字随久坐程度从下往上变红，提醒起身活动。简体中文显示城市·省份简称、农历与中国节假日；繁体中文日期如 11/3 二，日历行显示月相与周数。日文使用 11/3 火，其他语言的星期沿用英文，如 TUE 11/3。": {
    "en": "The seven-segment digits turn red from the bottom up as you sit longer. Simplified Chinese shows the city/province, lunar date and Chinese holidays. Traditional Chinese uses dates such as 11/3 二, with moon phase and week number. Japanese uses 11/3 火. Other languages keep English weekdays, such as TUE 11/3.",
    "ja": "座り続ける時間に応じて、7セグメント数字が下から赤くなります。簡体字中国語では都市・省略称、旧暦、中国の祝日を表示。繁体字中国語の日付は11/3 二で、月相と週番号を表示します。日本語は11/3 火、その他の言語の曜日はTUE 11/3のように英語表記です。"
  },
  "16 种设置语言 · 简体中文日历覆盖 2026–2030 年": {
    "en": "Settings in 16 languages · Simplified Chinese calendar: 2026–2030",
    "ja": "設定は16言語 · 簡体字中国語のカレンダーは2026～2030年に対応"
  },
  "16 SETTINGS LANGUAGES / ONE WATCH FACE": {
    "en": "16 SETTINGS LANGUAGES / ONE WATCH FACE",
    "ja": "16言語の設定 / ひとつのウォッチフェイス"
  },
  "手机端设置，": {
    "en": "Phone settings. ",
    "ja": "スマートフォンの設定、"
  },
  "支持 16 种语言。": {
    "en": "16 languages.",
    "ja": "16言語に対応。"
  },
  "手机端设置支持简繁中文、英、日、韩、德、法、西、意、葡、荷、波、瑞、土、俄、泰共 16 种语言。": {
    "en": "Phone settings support Simplified and Traditional Chinese, English, Japanese, Korean, German, French, Spanish, Italian, Portuguese, Dutch, Polish, Swedish, Turkish, Russian and Thai.",
    "ja": "設定メニューは簡体字・繁体字中国語、英語、日本語、韓国語、ドイツ語、フランス語、スペイン語、イタリア語、ポルトガル語、オランダ語、ポーランド語、スウェーデン語、トルコ語、ロシア語、タイ語の16言語に対応。"
  },
  "日期格式随手表语言变化；多数语言的星期仍显示英文。下方保留早期三语截图作为布局示例。": {
    "en": "Date formats follow the watch language; most languages still use English weekday names. The earlier three-language screenshots below illustrate the layout.",
    "ja": "日付形式はウォッチの言語に応じて変わります。多くの言語では曜日が英語表記です。以下は以前の3言語版の配置例です。"
  },
  "在 Garmin Connect 或 Connect IQ 中打开 HTR 表盘设置。手机端菜单支持 16 种语言。": {
    "en": "Open the HTR watch-face settings in Garmin Connect or Connect IQ. Phone settings are available in 16 languages.",
    "ja": "Garmin ConnectまたはConnect IQでHTRの設定を開きます。スマートフォンの設定メニューは16言語に対応しています。"
  },
  "16 种语言是否代表所有表盘文字都已翻译？": {
    "en": "Are all on-watch texts translated into 16 languages?",
    "ja": "ウォッチ上のすべての文字が16言語に翻訳されていますか？"
  },
  "16 种语言指手机端设置菜单。简体中文显示城市·省份简称、农历与中国节假日；繁体中文日期如 11/3 二，日历行显示月相与周数。日文使用 11/3 火，其他语言的星期沿用英文，如 TUE 11/3。本介绍页提供中文、英文、日文三种网站语言。": {
    "en": "The 16-language support refers to phone settings. Simplified Chinese shows the city/province, lunar date and Chinese holidays. Traditional Chinese uses dates such as 11/3 二, with moon phase and week number. Japanese uses 11/3 火. Other languages keep English weekdays, such as TUE 11/3. This product website is available in Chinese, English and Japanese.",
    "ja": "16言語対応はスマートフォンの設定メニューを指します。簡体字中国語では都市・省略称、旧暦、中国の祝日を表示。繁体字中国語の日付は11/3 二で、月相と週番号を表示します。日本語は11/3 火、その他の言語の曜日はTUE 11/3のように英語表記です。この紹介サイトは中国語・英語・日本語でご覧いただけます。"
  },
  "全能运动表盘 · 16 种设置语言": {
    "en": "All-in-one watch face · Settings in 16 languages",
    "ja": "オールインワン ウォッチフェイス · 設定は16言語"
  },
  "步数、卡路里及今日运动数据": {
    "en": "Steps, calories and today’s activity",
    "ja": "歩数・カロリー・今日の運動データ"
  },
  "当前天气、降雨概率与气压": {
    "en": "Current weather, rain chance and pressure",
    "ja": "現在の天気・降水確率・気圧"
  },
  "时间、日期、城市、电量、步数、卡路里、今日距离与强度分钟、楼层、太阳能、海拔、日出日落、当前心率、当前天气、降雨概率、气压、通知与闹钟等继续免费。4 小时心率曲线、日历行、身体状态、周统计与详细天气需解锁，具体以当前商店说明为准。": {
    "en": "Time, date, city, battery, steps, calories, today’s distance and intensity minutes, floors, solar intensity, altitude, sunrise/sunset, current heart rate, current weather, rain chance, pressure, notifications and alarms stay free. The 4-hour graph, calendar row, body metrics, weekly totals and detailed weather require an unlock. See the current store description for the full list.",
    "ja": "時刻・日付・都市・電池・歩数・カロリー・今日の距離と週間運動量（当日分）・階数・ソーラー強度・高度・日の出／日の入り・現在の心拍数と天気・降水確率・気圧・通知・アラームなどは無料です。4時間グラフ、カレンダー行、身体指標、週間合計、詳しい天気は解除が必要です。詳細は現行のストア説明をご確認ください。"
  },
  "繁体中文": {
    "en": "Traditional Chinese",
    "ja": "繁体字中国語"
  },
  "其他设置语言": {
    "en": "Other settings languages",
    "ja": "その他の設定言語"
  },
  "只显示城市名": {
    "en": "City name only",
    "ja": "都市名のみ"
  },
  "月相与周数；不显示中国法定节假日": {
    "en": "Moon phase and week; no Chinese public holidays",
    "ja": "月相・週番号。中国の法定祝日は表示しません"
  },
  "月相、年份与 ISO 周数；星期沿用英文": {
    "en": "Moon phase, year and ISO week; English weekdays",
    "ja": "月相・年・ISO週番号。曜日は英語表記"
  },
  "常亮精简画面 · 实际续航因设备和设置而异": {
    "en": "Minimal always-on view · Battery life varies by device and settings",
    "ja": "常時表示を簡素化 · 電池持ちは機種と設定によって異なります"
  },
  "开始 5 天全功能试用": {
    "en": "Start your 5-day full trial",
    "ja": "5日間すべての機能を試す"
  },
  "免费下载 · 日历和完整天气到期后仍免费 · 单表永久解锁": {
    "en": "Free download · Calendar and full weather stay free · Lifetime licence for one watch",
    "ja": "ダウンロード無料 · 試用後もカレンダーと詳しい天気は無料 · ウォッチ1台の永久ライセンス"
  },
  "手机设置支持 16 种语言": {
    "en": "Phone settings in 16 languages",
    "ja": "設定メニューは16言語に対応"
  },
  "适配 82 款 GARMIN 手表": {
    "en": "FOR 82 GARMIN WATCH MODELS",
    "ja": "GARMINウォッチ82機種に対応"
  },
  "覆盖 82 款佳明手表": {
    "en": "Supports 82 Garmin watch models",
    "ja": "Garminウォッチ82機種に対応"
  },
  "82 款机型适配 · 22 个自定义位置 · 5 天全功能试用": {
    "en": "82 watch models · 22 customizable positions · 5-day full trial",
    "ja": "82機種に対応 · 22か所を設定可能 · 5日間の全機能試用"
  },
  "先确认兼容机型，再免费试用全部功能 5 天。": {
    "en": "Check your watch model, then try all features free for 5 days.",
    "ja": "対応機種を確認してから、すべての機能を5日間無料でお試しください。"
  },
  "默认读取手表已有数据和天气缓存。选择 OpenWeather 后，天气经手机联网更新。": {
    "en": "By default HTR uses data and cached weather already on your watch. If you select OpenWeather, weather updates use your phone’s internet connection.",
    "ja": "標準ではウォッチ内のデータと天気キャッシュを使用します。OpenWeatherを選ぶと、スマートフォンの通信で天気を更新します。"
  },
  "只更新变化的区域。休眠时，心率曲线约每 10 分钟刷新，天气约每 30 分钟刷新。": {
    "en": "HTR redraws the parts that change. While the watch is asleep, the heart-rate graph refreshes about every 10 minutes and weather about every 30 minutes.",
    "ja": "変化した部分を更新します。省電力時は心拍グラフを約10分、天気を約30分ごとに更新します。"
  },
  "到期后显示本机设备码。日历、完整天气和可用的周统计继续免费。": {
    "en": "The device code appears when the trial ends. The calendar, full weather and available weekly totals stay free.",
    "ja": "試用終了時に本機のデバイスコードを表示します。カレンダー、詳しい天気、対応機種での週間集計は引き続き無料です。"
  },
  "以下截图来自 1.3.1 版 280×280 MIP 模拟器。到期画面为旧版示意，当前免费与授权范围以购买授权区为准。": {
    "en": "These 280×280 MIP simulator screenshots are from version 1.3.1. The trial-ended illustration is also from an earlier version. See the licence section for current trial terms.",
    "ja": "画像は1.3.1版の280×280 MIPシミュレーターによるものです。試用終了画面も以前のイメージです。現在の無料・有料機能はライセンス欄をご確認ください。"
  },
  "时间、身体状态、运动、4 小时心率曲线、天气与日历同屏。HTR 适配 82 款 Garmin 手表，支持 5 天全功能试用和可选的 OpenWeather 天气。": {
    "en": "Time, body stats, activity, a 4-hour heart-rate graph, weather and calendar on one screen. HTR supports 82 Garmin watches, a 5-day full trial and optional OpenWeather.",
    "ja": "時刻、体の状態、アクティビティ、4時間の心拍グラフ、天気とカレンダーを1画面に。Garminウォッチ82機種に対応し、5日間の全機能試用とOpenWeatherの選択が可能です。"
  },
  "天气来源可选": {
    "en": "Choose your weather source",
    "ja": "天気情報の提供元を選択"
  },
  "默认使用 Garmin 天气缓存。也可选择 OpenWeather，填入自行申请的 API Key，由手机联网更新天气，约每 30 分钟刷新一次。无效 Key 会在温度处显示 KEY ERR。": {
    "en": "HTR uses cached Garmin weather by default. You can choose OpenWeather and enter your own API key to update weather via your phone about every 30 minutes. An invalid key shows KEY ERR in place of the temperature.",
    "ja": "標準ではGarminの天気キャッシュを使用します。設定でOpenWeatherを選び、ご自身のAPIキーを入力すると、スマートフォン経由で約30分ごとに更新します。無効なキーの場合、気温欄にKEY ERRが表示されます。"
  },
  "顶部可显示城市或天气更新时间。OpenWeather 不支持 Enduro、fēnix 6 系列与 Descent MK2。启用时需允许所需后台和联网权限。": {
    "en": "The top row can show the city or the last weather update. OpenWeather is unavailable on Enduro, the fēnix 6 series and Descent MK2. Allow the required background and internet permissions when prompted.",
    "ja": "画面上部には都市名または天気の更新時刻を表示できます。Enduro、fēnix 6シリーズ、Descent MK2はOpenWeatherに非対応です。利用時は必要なバックグラウンド動作と通信の権限を許可してください。"
  },
  "新增 vívoactive 4、vívoactive 4S、Legacy Hero First Avenger 和 Legacy Saga Rey。": {
    "en": "Newly supported models include vívoactive 4, vívoactive 4S, Legacy Hero First Avenger and Legacy Saga Rey.",
    "ja": "vívoactive 4、vívoactive 4S、Legacy Hero First Avenger、Legacy Saga Reyに対応しました。"
  },
  "Enduro、fēnix 6 和 fēnix 6 Pro 的本周距离和本周强度分钟会显示当天数据。": {
    "en": "On Enduro, fēnix 6 and fēnix 6 Pro, the weekly distance and intensity-minute fields show today’s values.",
    "ja": "Enduro、fēnix 6、fēnix 6 Proでは、週間距離と週間強度運動時間の欄に当日の値を表示します。"
  },
  "紫外线与露点需要较新机型。太阳能强度仅在太阳能机型上可用。": {
    "en": "UV index and dew point require a newer watch. Solar intensity is available on Solar models.",
    "ja": "UV指数と露点は対応する新しい機種で利用できます。ソーラー強度はソーラーモデルのみです。"
  },
  "商店版 2.2.0": {
    "en": "Store version 2.2.0",
    "ja": "ストア配信版 2.2.0"
  },
  "全功能试用延长到 5 天。日历、完整天气和周统计到期后继续免费。新增可选的 OpenWeather，并扩展至 82 款兼容机型。": {
    "en": "The full trial is now 5 days. Calendar, full weather and weekly totals stay free after the trial on supported devices. Version 2.2.0 adds optional OpenWeather and expands support to 82 watches.",
    "ja": "全機能のお試しは5日間になりました。試用後もカレンダー、詳しい天気、対応機種での週間集計を無料で使えます。OpenWeatherの選択を追加し、82機種に対応しました。"
  },
  "2.2.1 更新说明": {
    "en": "What’s coming in 2.2.1",
    "ja": "2.2.1の更新内容"
  },
  "抬腕亮屏立即显示当前时刻，其他数据按原有省电规则刷新。降低 fēnix 6 / 6 Pro 等设备的内存占用。上线时间以 Connect IQ 商店为准。": {
    "en": "The correct time appears as soon as the screen wakes. Other data follows the existing power-saving schedule. This update also reduces memory use on fēnix 6 / 6 Pro and similar watches. Check Connect IQ for release availability.",
    "ja": "画面が点灯するとすぐに現在時刻を表示し、ほかのデータは従来の省電力ルールで更新します。fēnix 6 / 6 Proなどでメモリ使用量も削減しました。配信状況はConnect IQでご確認ください。"
  },
  "5 天全功能试用": {
    "en": "Try every feature for 5 days",
    "ja": "全機能を5日間試す"
  },
  "免费下载。5 天后，日历、完整天气和大部分功能继续免费。": {
    "en": "Download free. After 5 days, the calendar, full weather and most features stay free.",
    "ja": "ダウンロード無料。5日後もカレンダー、詳しい天気をはじめ、ほとんどの機能を無料で使えます。"
  },
  "试用后继续免费": {
    "en": "Free after the trial",
    "ja": "試用後も無料"
  },
  "时间、日历、城市、电量和当前心率": {
    "en": "Time, calendar, city, battery and current heart rate",
    "ja": "時刻、カレンダー、都市、バッテリー、現在の心拍数"
  },
  "农历与节假日，或月相与周数": {
    "en": "Lunar calendar and holidays, or moon phase and week number",
    "ja": "旧暦・祝日、または月相・週番号"
  },
  "完整天气、步数、卡路里与支持机型的本周统计": {
    "en": "Full weather, steps, calories and weekly totals on supported watches",
    "ja": "詳しい天気、歩数、消費カロリー、対応機種での週間集計"
  },
  "单表永久授权": {
    "en": "Lifetime licence for one watch",
    "ja": "ウォッチ1台の永久ライセンス"
  },
  "最近 4 小时心率曲线、极值和发生时刻": {
    "en": "4-hour heart-rate graph with high and low readings and times",
    "ja": "4時間の心拍グラフ、最高・最低値とその時刻"
  },
  "压力、呼吸、身体电量和血氧": {
    "en": "Stress, respiration, Body Battery and Pulse Ox",
    "ja": "ストレス、呼吸数、Body Battery、パルスオキシメーター"
  },
  "恢复时间和最大摄氧量（VO₂ max）": {
    "en": "Recovery time and VO₂ max",
    "ja": "リカバリータイムとVO₂ max"
  },
  "一次购买，解锁码由手表离线校验。": {
    "en": "One-time purchase. Your watch verifies the unlock code offline.",
    "ja": "買い切りです。解除コードはウォッチ上でオフライン認証します。"
  },
  "付款与领取解锁码": {
    "en": "Pay and get your unlock code",
    "ja": "お支払いと解除コードの受け取り"
  },
  "查看付款方式": {
    "en": "See how to pay",
    "ja": "お支払い方法を見る"
  },
  "国际付款": {
    "en": "International checkout",
    "ja": "PayPalでのお支払い"
  },
  "前往 PayPal 付款": {
    "en": "Pay with PayPal",
    "ja": "PayPalで支払う"
  },
  "付款页以美元结算，单表授权 US$4.99。": {
    "en": "PayPal checkout charges US$4.99 for one watch.",
    "ja": "日本向け案内価格は599円です。この決済リンクは米ドル建て（US$4.99）です。円換算額はPayPalの支払い画面でご確認ください。"
  },
  "支持的支付方式视所在地区及结账页面显示而定。": {
    "en": "Available payment methods depend on your region and what PayPal shows at checkout.",
    "ja": "利用できるお支払い方法は地域やPayPalの決済画面によって異なります。"
  },
  "借记卡和信用卡标志": {
    "en": "Debit and credit card logos",
    "ja": "デビットカードとクレジットカードのロゴ"
  },
  "付款处理由": {
    "en": "Payments processed by",
    "ja": "決済サービス提供"
  },
  "用手机扫码付款": {
    "en": "Scan to open PayPal checkout",
    "ja": "スマートフォンで読み取って支払う"
  },
  "HTR 永久授权的 PayPal 付款二维码": {
    "en": "PayPal checkout QR code for the HTR lifetime licence",
    "ja": "HTR永久ライセンスのお支払い用PayPal QRコード"
  },
  "付款后发邮件领取解锁码": {
    "en": "Email to request your unlock code",
    "ja": "支払い後、メールで解除コードを申請"
  },
  "如希望额外支持开发，可通过原购买渠道联系。额外支持为自愿选择。": {
    "en": "If you wish to support development with an extra contribution, contact HTR. Contributions are optional.",
    "ja": "追加で開発を支援したい場合は、HTRへご連絡ください。追加支援は任意です。"
  },
  "下载试用并核对机型": {
    "en": "Try HTR on your watch",
    "ja": "試用して対応機種を確認"
  },
  "安装后可完整试用 5 天。": {
    "en": "Try all features for 5 days after installation.",
    "ja": "インストール後、すべての機能を5日間お試しいただけます。"
  },
  "记下本机设备码": {
    "en": "Find your device code",
    "ja": "デバイスコードを控える"
  },
  "到期后会显示。也可在使用指南中查看提前获取的方法。": {
    "en": "The code appears when the trial ends. The guide explains how to find it earlier.",
    "ja": "試用終了後に表示されます。事前に確認する方法は使い方ガイドをご覧ください。"
  },
  "完成付款": {
    "en": "Complete payment",
    "ja": "PayPalで支払う"
  },
  "通过 PayPal 链接或二维码结账，保留交易号。": {
    "en": "Use the PayPal button or QR code and keep your transaction ID.",
    "ja": "PayPalボタンまたはQRコードで支払い、取引IDを控えます。"
  },
  "邮件领取并同步解锁码": {
    "en": "Get your code by email and sync",
    "ja": "メールで解除コードを受け取り同期"
  },
  "邮件发送交易号、完整手表型号和设备码。确认付款后人工发码。在 Garmin Connect 或 Connect IQ 的表盘设置中输入、保存并同步。": {
    "en": "Email your PayPal transaction ID, full watch model and device code. We’ll email your unlock code after confirming payment. Enter it in the HTR settings in Garmin Connect or Connect IQ, then save and sync.",
    "ja": "PayPal取引ID、ウォッチの正式な機種名、デバイスコードをメールでお送りください。入金確認後に解除コードを返信します。Garmin ConnectまたはConnect IQのHTR設定に入力し、保存して同期してください。"
  },
  "如何付款并领取解锁码？": {
    "en": "How do I pay and get my unlock code?",
    "ja": "支払い後に解除コードを受け取るには？"
  },
  "中国大陆用户请添加微信 nsfuture98，提供完整手表型号和本机设备码，按回复指引付款。确认付款后发送解锁码；填入手机表盘设置并同步。": {
    "en": "Pay via PayPal, then email your PayPal transaction ID, full watch model and device code to htr_watchface@icloud.com. After we verify payment, enter the unlock code we email you in the HTR settings, save and sync.",
    "ja": "PayPalでお支払い後、PayPal取引ID、機種名、デバイスコードをhtr_watchface@icloud.comへお送りください。入金確認後の返信で届く解除コードをHTR設定に入力し、保存して同期します。"
  },
  "可以。5 天后，日历、完整天气与支持机型的本周统计等仍免费。需解锁的项目为 4 小时心率曲线、压力、呼吸、身体电量、血氧、恢复时间和最大摄氧量。": {
    "en": "Yes. After 5 days, the calendar, full weather and weekly totals on supported watches stay free. The licence unlocks the 4-hour heart-rate graph, stress, respiration, Body Battery, Pulse Ox, recovery time and VO₂ max.",
    "ja": "はい。5日後もカレンダー、詳しい天気、対応機種での週間集計などは無料です。解除が必要なのは4時間の心拍グラフ、ストレス、呼吸数、Body Battery、パルスオキシメーター、リカバリータイム、VO₂ maxです。"
  },
  "使用 Garmin 天气时，先确认手表与 Garmin Connect 已连接并同步。使用 OpenWeather 时，检查手机联网和 API Key；温度处显示 KEY ERR 表示 Key 无效。": {
    "en": "For Garmin weather, check that the watch is connected to and syncing with Garmin Connect. For OpenWeather, check the phone’s internet connection and your API key. KEY ERR in place of the temperature indicates an invalid key.",
    "ja": "Garminの天気を使用する場合はGarmin Connectに接続し、同期してください。OpenWeatherではスマートフォンの通信とAPIキーをご確認ください。気温欄のKEY ERRは無効なキーを示します。"
  },
  "表盘需要联网或开启 GPS 吗？": {
    "en": "Does the watch face need internet or GPS?",
    "ja": "通信やGPSは必要ですか？"
  },
  "默认读取手表上的记录和 Garmin 天气缓存。选择 OpenWeather 后，天气经手机联网更新，需要自备 API Key。表盘不会主动启动 GPS。解锁码由手表离线校验。": {
    "en": "By default HTR reads data and cached Garmin weather on the watch. OpenWeather is optional and uses your phone’s connection and your own API key. HTR never starts GPS and verifies unlock codes offline.",
    "ja": "標準ではウォッチ内の記録とGarminの天気キャッシュを使います。OpenWeatherを選ぶ場合はご自身のAPIキーとスマートフォンの通信が必要です。ウォッチフェイスがGPSを起動することはありません。解除コードはオフラインで認証されます。"
  },
  "休眠时，心率曲线约每 10 分钟刷新，天气约每 30 分钟刷新。抬腕恢复完整显示。实际续航因设备和设置而异。": {
    "en": "While the watch is asleep, the heart-rate graph refreshes about every 10 minutes and weather about every 30 minutes. Raising your wrist brings back the full display. Battery life varies by device and settings.",
    "ja": "省電力時の更新は、心拍グラフが約10分、天気が約30分ごとです。手首を上げると全画面表示に戻ります。電池持ちは機種と設定によって異なります。"
  },
  "免费下载 · 5 天全功能试用": {
    "en": "Free download · 5-day full trial",
    "ja": "無料ダウンロード · 5日間の全機能試用"
  },
  "同屏显示当前天气、高低温、体感和表温。可选湿度、UVI、露点、降雨概率和风速风向。气压后的箭头显示趋势。天气可使用 Garmin 缓存或在支持的机型上选择 OpenWeather。": {
    "en": "See current conditions, high and low temperatures, feels-like temperature and watch temperature together. Add humidity, UV index, dew point, rain chance or wind. The arrow after pressure shows its trend. Use cached Garmin weather or choose OpenWeather on a supported watch.",
    "ja": "現在の天気、最高・最低気温、体感温度、ウォッチ温度を同時に表示します。湿度、UV指数、露点、降水確率、風速・風向も選べます。気圧値の後ろの矢印は傾向を示します。対応機種ではGarminの天気とOpenWeatherを選べます。"
  },
  "安装后可完整试用 5 天。也可以在 Connect IQ 中搜索 HTR All-in-One Watch Face。": {
    "en": "Try all features for 5 days after installation. You can also search for HTR All-in-One Watch Face in Connect IQ.",
    "ja": "インストール後は全機能を5日間試用できます。Connect IQで「HTR All-in-One Watch Face」と検索することもできます。"
  },
  "安装后可完整试用 5 天。若暂时无法下载，请检查商店兼容列表与设备连接。": {
    "en": "Try all features for 5 days after installation. If you can’t download it, check the store compatibility list and your watch connection.",
    "ja": "インストール後は全機能を5日間試用できます。ダウンロードできない場合は、ストアの対応機種と端末の接続をご確認ください。"
  },
  "FREE DOWNLOAD / 5-DAY TRIAL": {
    "en": "FREE DOWNLOAD / 5-DAY TRIAL",
    "ja": "無料ダウンロード / 5日間のお試し"
  },
  "先核对兼容机型，再安装并完整试用 5 天。": {
    "en": "Check that your watch is supported, then install HTR and try all features for 5 days.",
    "ja": "対応機種を確認してインストールし、全機能を5日間お試しください。"
  },
  "通过微信联系并付款": {
    "en": "Contact us on WeChat to pay",
    "ja": "WeChatで連絡して支払う"
  },
  "添加微信 nsfuture98，提供手表完整型号和本机设备码，再按回复中的付款指引操作。": {
    "en": "Contact us on WeChat at nsfuture98 with your full watch model and device code, then follow the instructions in our reply.",
    "ja": "WeChatのnsfuture98へウォッチの正式な機種名とデバイスコードを送り、返信の案内に沿ってお支払いください。"
  },
  "试用后的显示示意": {
    "en": "Display after the trial",
    "ja": "試用終了後の表示イメージ"
  },
  "试用到期后，心率区显示本机设备码。此图为较早版本的示意，当前免费与授权范围见购买授权区。": {
    "en": "The heart-rate area shows the device code after the trial ends. This is an older illustration. See the licence section for current free and paid features.",
    "ja": "試用後は心拍欄にデバイスコードが表示されます。画像は以前のバージョンのイメージです。現在の無料・有料機能はライセンス欄をご確認ください。"
  },
  "免费保留日历、完整天气和支持机型的本周统计。": {
    "en": "Calendar, full weather and weekly totals on supported models stay free.",
    "ja": "カレンダー、詳しい天気、対応機種での週間集計は引き続き無料です。"
  },
  "4 小时曲线和六项高级身体数据需解锁。": {
    "en": "The 4-hour graph and six advanced body metrics require an unlock.",
    "ja": "4時間の心拍グラフと6種類の体のデータには解除が必要です。"
  },
  "填写设备码并用 PayPal 付款": {
    "en": "Enter your device code and pay",
    "ja": "デバイスコードを入力してお支払い"
  },
  "打开 PayPal，选择金额，并在结账时输入手表设备码。额外支持自愿，各档授权一致。": {
    "en": "Open PayPal with the button or QR code, select an amount, and enter your watch’s device code at checkout.",
    "ja": "ボタンまたはQRコードからPayPalを開き、金額を選び、決済画面でウォッチのデバイスコードを入力します。"
  },
  "通过邮件接收解锁码": {
    "en": "Receive your unlock code by email",
    "ja": "解除コードをメールで受け取る"
  },
  "确认付款后，解锁码会发至结账时使用的邮箱。漏填设备码或未收到解锁码时，请使用付款区的帮助邮箱。": {
    "en": "After confirming payment, we send the unlock code to the email used at checkout. If the device code was omitted or the unlock code hasn’t arrived, use the payment help contact.",
    "ja": "入金確認後、決済時のメールアドレスに解除コードをお送りします。デバイスコードの入力忘れや解除コードが届かない場合は、お支払い欄の連絡先をご利用ください。"
  },
  "月相": {
    "en": "Moon phase",
    "ja": "月相"
  },
  "下一个日出或日落": {
    "en": "Next sunrise or sunset",
    "ja": "次の日の出・日の入り"
  },
  "明天天气": {
    "en": "Tomorrow’s weather",
    "ja": "明日の天気"
  },
  "顶部状态": {
    "en": "Top-line status",
    "ja": "上段ステータス"
  },
  "天气更新时间": {
    "en": "Weather update time",
    "ja": "天気の更新時刻"
  },
  "从适合格子宽度的数据中选择，也可设为空白。字号和单位自动适配，读不到的数据显示「--」。": {
    "en": "Choose a field that fits the position, or leave it blank. Text and units adapt to the space. Unavailable readings appear as “--”.",
    "ja": "位置の幅に合うデータを選択するか、空欄にできます。文字サイズと単位は自動調整され、データがない場合は「--」を表示します。"
  },
  "顶部可选城市、天气更新时间或状态。状态显示勿扰、闹钟数和月相；勿扰和闹钟仅在启用时出现。": {
    "en": "Choose city, weather update time or Status for the top line. Status shows moon phase, plus Do Not Disturb and alarm count when enabled.",
    "ja": "上段は都市、天気の更新時刻、ステータスから選べます。ステータスには月相が表示され、おやすみモードやアラームは有効なときに表示されます。"
  }
};
const { locales, matchLocale } = window.HTR_LANGUAGES;
const extra = window.HTR_LOCALE_COPY;
const pageLanguage = document.documentElement.dataset.language;
let language = Object.hasOwn(locales, pageLanguage) ? pageLanguage : 'en';
function t(value, locale=language){
  const raw=String(value??''), source=raw.trim(), item=messages[source];
  const localCopy = extra?.language === locale ? extra.messages : null;
  let result=localCopy?.[source]??item?.[locale]??source;
  if(!item && result===source){
    let m;
    if(source.startsWith('中国大陆用户 · 微信：'))result=t('中国大陆用户 · 微信：',locale)+source.slice('中国大陆用户 · 微信：'.length);
    else if(source.startsWith('Contact email / 連絡用メール：'))result=t('Contact email / 連絡用メール：',locale)+source.slice('Contact email / 連絡用メール：'.length);
    else if((m=source.match(/^Enduro 真机照片([12])(原图|校正版)$/)))result=locale==='cn'?source:`Enduro ${locale==='en'?'watch photo':locale==='ja'?'実機写真':t('Watch photo',locale)} ${m[1]} · ${t(m[2],locale)}`;
    else if((m=source.match(/^([12]) \/ 2 · (原始真机照片|真机照片 · 构图与光线修正) · 数据与配置为拍摄时状态。$/)))result=`${m[1]} / 2 · ${t(m[2],locale)}${t(' · 数据与配置为拍摄时状态。',locale)}`;
  }
  // Keep leading/trailing whitespace and deliberate spacing in translated headings.
  const start=raw.match(/^\s*/)[0],end=raw.match(/\s*$/)[0];
  return start+result+end;
}
const textSources=new WeakMap(),attributeSources=new WeakMap();
const skip='script,style,textarea,[data-no-i18n]';
function translateText(node){
  if(!node.parentElement||node.parentElement.closest(skip)||!node.nodeValue.trim())return;
  const previous=textSources.get(node);
  const source=previous&&node.nodeValue===previous.output?previous.source:node.nodeValue;
  const output=t(source);
  textSources.set(node,{source,output});
  if(node.nodeValue!==output)node.nodeValue=output;
}
function translateAttributes(el){
  if(el.closest?.(skip))return;
  let stored=attributeSources.get(el);if(!stored){stored={};attributeSources.set(el,stored);}
  for(const key of ['aria-label','alt','placeholder','title','content']){
    if(!el.hasAttribute(key))continue;
    if(key==='content'&&el.tagName!=='META')continue;
    const current=el.getAttribute(key), previous=stored[key];
    const source=previous&&current===previous.output?previous.source:current,output=t(source);
    stored[key]={source,output};if(current!==output)el.setAttribute(key,output);
  }
}
function apply(root=document){
  if(root.nodeType===Node.TEXT_NODE){translateText(root);return;}
  if(root.nodeType===Node.ELEMENT_NODE){if(root.closest?.(skip))return;translateAttributes(root);}
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
  while((node=walker.nextNode()))translateText(node);
  root.querySelectorAll?.('[aria-label],[alt],[placeholder],[title],meta[content]').forEach(translateAttributes);
}
function setLanguage(value,{persist=true,updateUrl=true}={}){
  const next=matchLocale(value);if(!next)return;
  language=next;document.documentElement.lang=locales[next].lang;
  document.documentElement.dataset.language=next;
  const picker=document.getElementById('site-language');
  if(picker)picker.value=next;
  if(persist)try{localStorage.setItem('htr.website.language',next);}catch{}
  if(updateUrl)try{const url=new URL(location.href);url.searchParams.set('lang',next==='cn'?'zh':next);history.replaceState(null,'',url);}catch{}
  apply(document);
  document.dispatchEvent(new CustomEvent('htr:languagechange',{detail:{language:next}}));
  apply(document);
}
window.HTR_I18N={get language(){return language;},t,apply,setLanguage};
document.documentElement.lang=locales[language].lang;document.documentElement.dataset.language=language;
document.addEventListener('DOMContentLoaded',()=>{
  setLanguage(language,{persist:false,updateUrl:false});
  // Dynamic panels, toasts and dialogs use the same reversible source catalogue.
  // Own writes are ignored by the source/output comparison; no observer loop.
  const observer=new MutationObserver(records=>{
    for(const record of records){
      if(record.type==='characterData')translateText(record.target);
      else if(record.type==='attributes')translateAttributes(record.target);
      else record.addedNodes.forEach(node=>apply(node));
    }
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','alt','placeholder','title']});
});
})();

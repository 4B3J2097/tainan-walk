/* ============================================================
   慢步府城 Tainan Walk｜網站資料檔
   ------------------------------------------------------------
   之後想新增景點，只要在 PLACES 陣列裡複製一筆照著改即可。
   category 分類代碼：
     food        飲食記憶
     architecture 建築地景與文化符碼
     nature      自然風光
     stay        住宿推薦
   budgetLevel 預算等級：0 免費 / 1 $200 以下 / 2 $200–500 / 3 $500 以上
   img 可填 images/xxx.jpg；若沒有照片，填 null，卡片會顯示花磚漸層圖案。
   ============================================================ */

const PLACES = [
  {
    id: 1,
    name: "赤崁樓",
    category: "architecture",
    categoryLabel: "建築地景",
    district: "中西區",
    budgetLevel: 0,
    budgetLabel: "免費參觀",
    tags: ["古蹟", "歷史", "必訪"],
    lat: 22.9993, lng: 120.2028,
    img: "images/chihkan-day.jpg",
    hours: "09:00–21:30",
    transport: "公車 2、7、11、88 路至「赤崁樓」站，步行約 2 分鐘",
    updated: "2026-12-20",
    desc: "荷蘭時期的普羅民遮城遺跡，如今是台南的心臟。紅磚、海神廟與蓬萊殿在夕陽下交織，是認識府城四百年歷史的第一站。",
    audio: "歡迎來到赤崁樓。這裡是台南的心臟，四百年前荷蘭人築起普羅民遮城，如今只剩下紅磚與石碑，靜靜訴說著歷史。慢慢走，摸一摸斑駁的磚牆，你會聽見府城最初的聲音。"
  },
  {
    id: 2,
    name: "安平老街",
    category: "architecture",
    categoryLabel: "建築地景",
    district: "安平區",
    budgetLevel: 1,
    budgetLabel: "$200 以下",
    tags: ["老街", "小吃", "伴手禮"],
    lat: 23.0010, lng: 120.1590,
    img: "images/anping-old-street.jpg",
    hours: "10:00–21:00（店家各異）",
    transport: "公車 2、19 路至「安平老街」站；或騎 Uyoubike 沿運河慢行",
    updated: "2026-12-20",
    desc: "台灣第一條老街，劍獅、蝦餅與蜜餞的香氣交錯。巷子窄窄的，轉個彎就遇見老屋與小店，是安平最有生活感的散步路線。",
    audio: "來到安平老街，空氣裡有蝦餅和蜜餞的香味。巷子窄窄的，牆上有劍獅守護。慢慢逛，邊走邊吃，這就是安平的日常。"
  },
  {
    id: 3,
    name: "神農街",
    category: "architecture",
    categoryLabel: "建築地景",
    district: "中西區",
    budgetLevel: 0,
    budgetLabel: "免費散步",
    tags: ["老屋", "夜景", "文創"],
    lat: 22.9952, lng: 120.2015,
    img: "images/shennong-street.jpg",
    hours: "全天開放，夜晚燈籠最美",
    transport: "步行至海安路，沿金華路三段進入；假日人潮多，建議傍晚前往",
    updated: "2026-12-20",
    desc: "清代老街屋與金紙店交錯，入夜後紅燈籠亮起，整條街像時光隧道。老屋咖啡、選物店與小酒吧，藏著台南新舊交融的日常。",
    audio: "神農街到了。白天是安靜的老屋，晚上燈籠亮起來，整條街像回到清朝。找間老屋咖啡坐下來，看著巷子裡的人來人往。"
  },
  {
    id: 4,
    name: "國華街小吃",
    category: "food",
    categoryLabel: "飲食記憶",
    district: "中西區",
    budgetLevel: 1,
    budgetLabel: "$200 以下",
    tags: ["小吃", "早餐", "經典傳統味"],
    lat: 22.9925, lng: 120.2035,
    img: "images/anping-street.jpg",
    hours: "08:00–22:00（店家各異）",
    transport: "步行約 5 分鐘從赤崁樓南下；建議停放機車後以步行逛街",
    updated: "2026-12-20",
    desc: "台南人的日常餐桌：牛肉湯、鱔魚意麵、碗粿、春捲一字排開。從早餐吃到宵夜，一條街就能吃遍台南味。",
    audio: "國華街是台南人的餐桌。早上有牛肉湯的熱氣，中午有鱔魚意麵的香氣。跟著在地人排隊，吃就對了。"
  },
  {
    id: 5,
    name: "漁光島",
    category: "nature",
    categoryLabel: "自然風光",
    district: "安平區",
    budgetLevel: 0,
    budgetLabel: "免費",
    tags: ["夕陽", "海邊", "野餐"],
    lat: 22.9986, lng: 120.1539,
    img: "images/yuguang-island.jpg",
    hours: "全天開放，建議 16:30 前抵達看夕陽",
    transport: "公車 19 路至「漁光島」站；島上步行與騎自行車最愜意",
    updated: "2026-12-20",
    desc: "運河出海口的沙洲，夕陽灑在海面與防風林之間。帶杯飲料坐在沙灘上，看漁船歸港，是台南最慢的黃昏。",
    audio: "漁光島的夕陽，是台南最慢的黃昏。坐下來，看海風吹動防風林，聽漁船慢慢歸港。這裡的時間，是按海浪的速度在走。"
  },
  {
    id: 6,
    name: "四草綠色隧道",
    category: "nature",
    categoryLabel: "自然風光",
    district: "安平區",
    budgetLevel: 2,
    budgetLabel: "$200–500",
    tags: ["生態", "搭船", "親子"],
    lat: 23.0328, lng: 120.1488,
    img: "images/sicao-tunnel.jpg",
    hours: "08:30–17:30（船班依潮汐調整）",
    transport: "公車 7、17 路至「四草」站；建議先線上確認船班",
    updated: "2026-12-20",
    desc: "紅樹林夾道、水鳥成群，搭竹筏穿梭在綠色隧道中。台灣亞馬遜的稱號名副其實，記得帶相機與防蚊液。",
    audio: "歡迎來到四草綠色隧道。兩旁是高大的紅樹林，水面上倒映著綠影。搭著竹筏慢慢走，連鳥叫聲都變得好清楚。"
  },
  {
    id: 7,
    name: "林百貨",
    category: "architecture",
    categoryLabel: "建築地景",
    district: "中西區",
    budgetLevel: 2,
    budgetLabel: "$200–500",
    tags: ["文創", "老建築", "選物"],
    lat: 22.9903, lng: 120.2039,
    img: "images/hayashi-store.jpg",
    hours: "11:00–21:00（週一公休）",
    transport: "公車 2、11 路至「林百貨」站；位於忠義路二段轉角",
    updated: "2026-12-20",
    desc: "1932 年的現代主義百貨建築，修復後成為文創選物空間。電梯、磁磚與立面細節，都值得細細端詳。",
    audio: "林百貨是台南最有故事的老建築。一九三二年，這裡是南台灣最時尚的百貨公司。走進去，連電梯都保留著當年的樣子。"
  },
  {
    id: 8,
    name: "奇美博物館",
    category: "architecture",
    categoryLabel: "建築地景",
    district: "南區",
    budgetLevel: 2,
    budgetLabel: "$200–500",
    tags: ["博物館", "親子", "雨天備案"],
    lat: 22.9349, lng: 120.2220,
    img: "images/chimei-museum.jpg",
    hours: "09:30–17:30（週三公休）",
    transport: "台鐵保安站下車步行約 10 分鐘；或搭公車至「奇美博物館」站",
    updated: "2026-12-20",
    desc: "白色希臘神殿建築與廣大園區，典藏西洋藝術、兵器與樂器。戶外草坪寬闊，是親子與雨天備案的首選。",
    audio: "奇美博物館到了。白色的神殿建築坐落在綠地上，裡面有西洋名畫、古老的樂器和兵器。雨天來這裡，剛剛好。"
  },
  {
    id: 9,
    name: "台南孔廟",
    category: "architecture",
    categoryLabel: "建築地景",
    district: "中西區",
    budgetLevel: 0,
    budgetLabel: "免費參觀",
    tags: ["古蹟", "文化", "散步"],
    lat: 22.9905, lng: 120.2049,
    img: "images/confucius-temple.jpg",
    hours: "08:30–17:30（週一公休）",
    transport: "公車 2、11 路至「孔廟」站；與林百貨、美術館可順路串聯",
    updated: "2026-12-20",
    desc: "全台最早的孔廟，紅牆圍起一方清淨。大成殿、泮池與古榕，適合在熱鬧市中心留一段安靜的散步時間。",
    audio: "台南孔廟是全台灣最早的孔廟。紅色的牆圍起一方安靜，榕樹在頭頂慢慢搖。走進來，城市的聲音就變小了。"
  },
  {
    id: 10,
    name: "藍晒圖文創園區",
    category: "architecture",
    categoryLabel: "建築地景",
    district: "中西區",
    budgetLevel: 0,
    budgetLabel: "免費入園",
    tags: ["文創", "拍照", "市集"],
    lat: 22.9870, lng: 120.1990,
    img: "images/blueprint-park.jpg",
    hours: "10:00–20:00（店家各異）",
    transport: "步行約 8 分鐘自海安路藝術造街前往；假日有市集",
    updated: "2026-12-20",
    desc: "舊司法宿舍群改建的文創園區，藍晒圖牆面是台南最知名的拍照背景。選物店、咖啡與手作市集，適合午後慢逛。",
    audio: "藍晒圖文創園區到了。藍色的線條畫在白牆上，怎麼拍都好看。進來逛逛小店，喝杯咖啡，時間就慢下來了。"
  },
  {
    id: 11,
    name: "台南市美術館 2 館",
    category: "architecture",
    categoryLabel: "建築地景",
    district: "中西區",
    budgetLevel: 1,
    budgetLabel: "$200 以下",
    tags: ["美術館", "雨天備案", "建築"],
    lat: 22.9897, lng: 120.2075,
    img: "images/art-museum.jpg",
    hours: "09:00–18:00（週一公休，週六至 21:00）",
    transport: "公車至「美術館 2 館」站；與孔廟相距步行 3 分鐘",
    updated: "2026-12-20",
    desc: "五角形斜屋頂的白色建築群，本身就是一件作品。展覽與庭院同樣精彩，雨天來訪最能感受光影的變化。",
    audio: "台南市美術館二館的屋頂很有特色，像打開的扇子。雨天來這裡，光影落在白色的牆面上，美得像一幅畫。"
  },
  {
    id: 12,
    name: "清晨牛肉湯",
    category: "food",
    categoryLabel: "飲食記憶",
    district: "中西區",
    budgetLevel: 1,
    budgetLabel: "$200 以下",
    tags: ["早餐", "經典傳統味", "必吃"],
    lat: 22.9970, lng: 120.2050,
    img: "images/beef-soup.jpg",
    hours: "約 05:00–13:00（售完為止）",
    transport: "建議騎機車或搭計程車前往；熱門店家常需排隊",
    updated: "2026-12-20",
    desc: "台南人的早餐儀式：溫體牛片涮入滾燙高湯，配肉燥飯。清晨五點的熱氣，是府城一天最有煙火氣的畫面。",
    audio: "台南的早餐，是從一碗牛肉湯開始的。清晨五點，溫體牛肉片下鍋，熱氣和香氣一起升起來。這就是府城的早晨。"
  },
  {
    id: 13,
    name: "花園夜市",
    category: "food",
    categoryLabel: "飲食記憶",
    district: "北區",
    budgetLevel: 1,
    budgetLabel: "$200 以下",
    tags: ["夜市", "宵夜", "熱鬧"],
    lat: 23.0245, lng: 120.2193,
    img: "images/garden-night-market.jpg",
    hours: "週四、六、日 17:00–23:30 左右",
    transport: "公車至「花園夜市」站；開車請停周邊停車場",
    updated: "2026-12-20",
    desc: "全台最具人氣的夜市之一，二師兄魯味、脆皮雞蛋糕與各式小吃雲集。週末人潮滿滿，建議搭公車或騎車前往。",
    audio: "花園夜市到了。人潮、燈光、小吃的香味全部一起來。慢慢逛，看到排隊的攤位，跟著排就對了。"
  },
  {
    id: 14,
    name: "大東夜市",
    category: "food",
    categoryLabel: "飲食記憶",
    district: "東區",
    budgetLevel: 1,
    budgetLabel: "$200 以下",
    tags: ["夜市", "在地", "宵夜"],
    lat: 22.9808, lng: 120.2247,
    img: "images/night-market.jpg",
    hours: "週一、二、五 17:00–23:00 左右",
    transport: "公車至「大東夜市」站；距台南火車站約 10 分鐘車程",
    updated: "2026-12-20",
    desc: "東區人的夜市食堂，節奏比花園夜市悠閒一些。炸雞、烤玉米、豆乳雞與冰品，是在地人下班後的慰藉。",
    audio: "大東夜市是在地人的食堂。節奏慢一點，人情味多一點。來一支烤玉米，再來一杯冰品， perfect 的夜晚。"
  },
  {
    id: 15,
    name: "安平老屋民宿（示範）",
    category: "stay",
    categoryLabel: "住宿推薦",
    district: "安平區",
    budgetLevel: 3,
    budgetLabel: "$500 以上",
    tags: ["老屋", "民宿", "安靜"],
    lat: 23.0005, lng: 120.1610,
    img: "images/anping-stay.jpg",
    hours: "入住 15:00 後／退房 11:00 前",
    transport: "安平老街步行 3 分鐘；建議先電話確認房況",
    updated: "2026-12-20",
    desc: "老屋改建的民宿，保留花磚與木窗，夜裡安靜、清晨有鳥叫。適合把安平當作兩日遊的起點。（示範資料，上線前請更換為合作商家）",
    audio: "安平老屋民宿，住進老房子裡睡一晚。花磚、木窗和安靜的巷子，讓旅行慢下來。"
  },
  {
    id: 16,
    name: "神農街文青旅店（示範）",
    category: "stay",
    categoryLabel: "住宿推薦",
    district: "中西區",
    budgetLevel: 3,
    budgetLabel: "$500 以上",
    tags: ["旅店", "文青", "交通方便"],
    lat: 22.9930, lng: 120.2000,
    img: "images/shennong-hotel.jpg",
    hours: "入住 15:00 後／退房 11:00 前",
    transport: "海安路旁，步行至國華街、神農街皆在 5 分鐘內",
    updated: "2026-12-20",
    desc: "住在老街區的中心，出門就是美食與燈籠巷。適合無車族旅客，步行就能串聯中西區所有景點。（示範資料，上線前請更換為合作商家）",
    audio: "住在神農街旁邊，出門就是美食和燈籠巷。無車族來台南，住這裡最方便。"
  }
];

/* 主題路線：可在頁面分頁切換 */
const ITINERARIES = {
  "一日遊": {
    title: "一日遊｜府城經典慢步",
    time: "約 6–8 小時 · 步行＋公車",
    stops: [
      { name: "清晨牛肉湯", note: "用一碗熱湯開啟台南早晨" },
      { name: "赤崁樓", note: "認識四百年歷史的第一站" },
      { name: "國華街小吃", note: "午餐邊走邊吃在地味" },
      { name: "林百貨 ＋ 孔廟", note: "老建築與清淨庭院" },
      { name: "神農街", note: "傍晚燈籠亮起時最美" }
    ]
  },
  "二日遊": {
    title: "二日遊｜安平水岸慢活",
    time: "兩天一夜 · 搭配住宿",
    stops: [
      { name: "Day 1：赤崁樓 → 國華街 → 神農街", note: "住進中西區老屋民宿" },
      { name: "Day 2：安平老街 → 漁光島夕陽", note: "老街小吃配海邊黃昏" },
      { name: "加碼：四草綠色隧道", note: "第二天清晨先搭船避開人潮" }
    ]
  },
  "雨天備案": {
    title: "雨天備案｜室內不掃興",
    time: "全程室內 · 親子友善",
    stops: [
      { name: "奇美博物館", note: "展廳寬敞，戶外園區雨停也能逛" },
      { name: "台南市美術館 2 館", note: "看展兼看建築光影" },
      { name: "林百貨", note: "選物＋咖啡，逛一整個下午" },
      { name: "老宅咖啡廳", note: "雨天躲進老屋喝杯咖啡" }
    ]
  },
  "無車族": {
    title: "無車族｜公車步行攻略",
    time: "台南火車站出發 · 全程大眾運輸",
    stops: [
      { name: "台南火車站 → 孔廟／美術館", note: "公車 2、11 路直達" },
      { name: "步行串聯赤崁樓、國華街", note: "景點集中，步行最省時" },
      { name: "公車前往安平老街", note: "2、19 路，注意末班車時間" },
      { name: "騎 Uyoubike 運河段", note: "漁光島段適合自行車" }
    ]
  }
};

/* 旅人工具箱 FAQ */
const TIPS = [
  {
    q: "第一次來台南，住哪一區最方便？",
    a: "建議住中西區：赤崁樓、國華街、神農街、孔廟都在步行範圍內，搭公車去安平也方便。無車族旅客優先選台南火車站或中西區住宿。"
  },
  {
    q: "台南景點之間怎麼移動？",
    a: "中西區景點集中，以步行為主；安平區建議搭公車 2、19 路或騎 Uyoubike 沿運河前進。奇美博物館可搭台鐵至保安站下車步行約 10 分鐘。"
  },
  {
    q: "怎麼使用臺語語音導覽？",
    a: "在景點卡片按「聽導覽」即可播放。語音由瀏覽器內建功能發聲，不需另外安裝；建議使用 Chrome／Edge 並開啟聲音。"
  },
  {
    q: "店家營業時間會變動嗎？",
    a: "會的。本站每張資訊卡都標註「資料更新日期」，出發前建議再點「在 Google 地圖查看」確認即時營業狀態，避免撲空。"
  }
];

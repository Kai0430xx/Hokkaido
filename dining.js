// 旅遊手帳參考（部分店家與餐點）
// https://github.com/huntkao/hokkaido2026
// https://github.com/mintkrokus/Hokkaido-Trip
// https://github.com/orangetree1003-coder/hoddaido-planner2
// Keep IDs stable across menu changes so existing votes stay attached.
const diningGuide = {
  札幌: [
    ["garaku", "餐廳", "スープカレー GARAKU 札幌本店", "燉豬肉湯咖哩，先選辣度，再用白飯沾著湯吃。", "狸小路", "商店街東段周邊"],
    ["hangan", "甜點", "六花亭 神宮茶屋店", "判官餅趁熱吃，烤過的蕎麥麻糬裡包著紅豆餡。", "北海道神宮", "境內"],
    ["chaya", "甜點", "神宮茶屋", "現烤福餅配熱茶，參拜後再來，清晨可能還沒開。", "北海道神宮", "境內"],
    ["tanuki", "小吃", "みよしの 狸小路店", "煎餃沾咖哩，想吃飽就點餃子咖哩飯。", "狸小路", "商店街內"],
    ["daruma", "餐廳", "成吉思汗 だるま 本店", "薄野的炭火烤羊肉，六人同行先確認能否同桌。"],
    ["donguri", "小吃", "どんぐり 大通店", "竹輪麵包裡藏著鮪魚沙拉，適合當隔天的車上早餐。"],
    ["edw", "甜點", "ESPRESSO D WORKS ココノススキノ店", "瓶裝布丁有牛奶、焙茶和咖啡口味，適合三人各挑一款交換試吃。"],
    ["sushidon", "餐廳", "札幌海鮮丼専門店 すしどんぶり", "想吃鮭魚卵和海膽又不想早起逛市場，可以把海鮮丼留到晚餐。", "狸小路", "5 丁目"],
    ["sato", "甜點", "パフェ、珈琲、酒、佐藤 本店", "鹽焦糖的微苦配上開心果冰淇淋，當作晚餐後的收尾。", "狸小路", "大通方向"],
    ["jackson", "餐廳", "ジャクソンビル moyuk SAPPORO 店", "北海道牛肉漢堡加上二世谷起司，配一份帶皮薯條。", "狸小路", "3 丁目"],
    ["toritatsu", "餐廳", "室蘭やきとり 鳥辰 狸小路店", "室蘭風燒鳥用豬肉和洋蔥串烤，搭點黃芥末更解膩。", "狸小路", "5 丁目"],
    ["lungo", "餐廳", "カキ小屋 ルンゴカーニバル 狸小路", "幾個人合點一罐蒸牡蠣，開蓋後趁熱分著吃。", "狸小路", "4 丁目周邊"],
    ["suage", "餐廳", "スープカレー Suage+ 本店", "串起來的炸蔬菜吸飽咖哩湯，搭配帶皮雞腿很有飽足感。", "狸小路", "薄野方向"],
    ["hanamaru", "餐廳", "回転寿司 根室花まる JRタワーステラプレイス店", "當日白板先找北海道貝類，喜歡厚切口感可留意干貝握壽司。"],
    ["saimi", "餐廳", "麺屋 彩未", "先喝一口味噌湯，再把叉燒上的薑泥拌開，比較前後的香氣。"],
    ["mori", "甜點", "森彦 本店", "在圓山巷弄的木屋裡慢慢喝深焙咖啡，配一塊蛋糕。", "北海道神宮", "圓山公園站方向"],
    ["pal", "甜點", "夜パフェ専門店 パフェテリア・パル", "用一杯季節水果芭菲結束夜遊，從頂層裝飾一路挖到杯底果凍。"],
    ["kino", "甜點", "きのとや BAKE ポールタウン店", "烤起司塔外殼酥脆，內餡還溫熱時最適合現吃。", "狸小路", "地下街"],
    ["thebutter", "甜點", "THE BUTTER", "到赤れんがテラス一樓挑選奶油甜點。"],
    ["zen", "餐廳", "牛肉涮涮鍋・壽喜燒專門店 禪", "喜歡清爽湯底可以選牛肉涮涮鍋，想吃甜鹹醬汁就選壽喜燒。"],
    ["kaniza", "餐廳", "KANIZA 札幌", "螃蟹吃到飽，訂位前先確認方案包含的蟹種和用餐時間。"],
    ["aoki", "餐廳", "炸豬排 檍 札幌薄野店", "炸豬排趁熱吃，先蘸一點鹽，再試試豬排醬。"],
    ["razan", "餐廳", "RAZAN 炭火和牛燒肉 薄野店", "炭火烤和牛，幾個人可以分著試不同部位。"],
  ],
  旭川: [
    ["farm", "餐廳", "旭山動物園 正門食堂", "園內休息時吃碗熱拉麵，冬季先看當日開放的餐飲區。", "旭山動物園", "園內"],
    ["santouka", "餐廳", "らーめん山頭火 旭川本店", "鹽味拉麵配一顆小梅子，適合有停旭川站的人。"],
    ["june", "甜點", "壺屋 き花の杜", "杏仁薄脆夾白巧克力，買一盒き花分著吃。"],
    ["aoba", "餐廳", "旭川らぅめん青葉 本店", "想試旭川經典口味就點醬油拉麵，細捲麵吸附魚介香氣。"],
    ["daikoku", "餐廳", "成吉思汗 大黒屋 旭川五丁目店", "厚切羊肉在圓頂鐵鍋上煎香，蔬菜放在鍋邊吸肉汁。"],
  ],
  美瑛: [
    ["pond", "甜點", "白金青い池 売店", "找找青池藍色系甜點。冬季可能休業，別等到點燈才買。", "白金青池", "停車場旁"],
    ["junpei", "餐廳", "洋食とんかつ じゅんぺい", "美瑛市區的炸蝦丼，酥脆麵衣吸飽甜鹹醬汁。"],
    ["senka", "小吃", "美瑛選果 本店", "選果工房的馬鈴薯可樂餅，冬季先查工房是否開放。"],
    ["terre", "甜點", "フェルム ラ・テール 美瑛 本店", "丘陵間的甜點店，挑一個奶油夾心餅乾配熱飲。"],
  ],
  富良野: [
    ["clock", "甜點", "珈琲 森の時計", "雪林裡喝手沖咖啡，搭一份巧克力蛋糕。", "精靈露台", "新富良野王子飯店園區"],
    ["yuiga", "餐廳", "唯我独尊", "市區的自製香腸咖哩，喜歡濃郁香料味可以試試。"],
    ["delice", "甜點", "菓子工房 フラノデリス", "玻璃瓶裝富良野牛奶布丁，冷藏甜點適合當場吃。"],
    ["furanoya", "餐廳", "カレーのふらのや", "湯咖哩和濃稠日式咖哩都能點，適合口味不同的旅伴。"],
  ],
  登別: [
    ["jigoku", "餐廳", "味の大王 登別温泉店", "地獄拉麵可選辣度，怕辣就從低辣開始。", "地獄谷", "往溫泉街極樂通"],
    ["enma", "餐廳", "温泉市場 登別温泉", "看看當日海鮮，也可找登別名物閻魔炒麵。", "地獄谷", "往溫泉街極樂通"],
    ["pudding", "甜點", "道産子ぷりん", "溫泉街散步時來一瓶北海道牛奶布丁。", "地獄谷", "溫泉街方向"],
    ["astra", "餐廳", "PIZZERIA ASTRA", "想換個口味可以分一張窯烤披薩，從番茄和莫札瑞拉起司的瑪格麗特開始。", "地獄谷", "溫泉街方向"],
    ["enmaken", "餐廳", "ラーメン 閻魔軒 登別温泉", "走完地獄谷來碗熱拉麵，喜歡辣味可詢問閻魔系列。", "地獄谷", "溫泉街方向"],
  ],
  洞爺湖: [
    ["boyotei", "餐廳", "レストラン望羊蹄", "老洋食屋的漢堡排，湖畔散步前先去看候位。", "洞爺湖溫泉街", "街內"],
    ["waka", "小吃", "わかさいも本舗 洞爺湖本店", "找現炸的いもてん，薄衣裡是白豆餡與昆布絲。", "洞爺湖溫泉街", "湖畔"],
    ["ippei", "餐廳", "やきとり一平 洞爺湖店", "室蘭式豬肉串搭洋蔥，適合在湖畔散步後當晚餐。", "洞爺湖溫泉街", "街內"],
  ],
  小樽: [
    ["kama", "小吃", "かま栄 工場直売店", "招牌パンロール用薄麵包包住魚漿再炸，趁熱分食。", "小樽運河", "沿港往堺町方向"],
    ["letao", "甜點", "小樽洋菓子舗ルタオ 本店", "堺町通的雙層乳酪蛋糕，從童話十字路口開始逛。"],
    ["kita", "甜點", "北菓楼 小樽本館", "挑一顆夢不思議泡芙，外層酥脆、內餡滑順。"],
    ["takinami", "餐廳", "三角市場 滝波食堂", "小樽站旁的自選海鮮丼，鮭魚卵和干貝很搭。"],
    ["naruto", "餐廳", "若鶏時代 なると 本店", "半隻炸雞從雞翅吃到腿肉，薄脆鹽味外皮很下飯。"],
    ["masazushi", "餐廳", "おたる政寿司 本店", "挑一套當季握壽司，想多試一樣可以加點花枝細切。"],
    ["yamanaka", "甜點", "山中牧場 小樽店", "原味牛奶霜淇淋口味清爽，適合在運河和堺町之間歇腳。", "小樽運河", "色內方向"],
    ["takeda", "餐廳", "三角市場 味処たけだ", "從早上就能點海鮮丼和烤魚定食，方便不吃生食的旅伴一起吃。"],
  ],
  新千歲機場: [
    ["ebi", "餐廳", "えびそば一幻 新千歳空港店", "蝦味噌拉麵，回程要把候位時間算進去。", "新千歲機場", "國內線 3F"],
    ["corn", "小吃", "美瑛選果 新千歳空港店", "剝開玉米麵包就是滿滿玉米粒，先看下一批出爐時間。", "新千歲機場", "國內線 2F"],
    ["caramel", "甜點", "キャラメルキッチン 新千歳空港", "焦糖奶糖或焦糖餅乾，適合帶回家慢慢吃。", "新千歲機場", "國內線 2F"],
    ["lavi", "餐廳", "スープカレー lavi 新千歳空港店", "回程還想吃一碗湯咖哩，可以選雞腿搭彩色蔬菜。", "新千歲機場", "國內線"],
  ],
  函館: [
    ["lucky", "小吃", "ラッキーピエロ ベイエリア本店", "金森倉庫附近的中華炸雞漢堡，甜鹹醬汁配生菜。"],
    ["uni", "餐廳", "うに むらかみ 函館本店", "朝市一帶吃海膽丼，先確認當天供應和時價。"],
    ["snaffles", "甜點", "函館洋菓子スナッフルス 金森洋物館店", "一口大小的起司歐姆蕾，口感像輕柔的舒芙蕾。"],
    ["hasegawa", "小吃", "ハセガワストア ベイエリア店", "現烤豬肉串鋪在海苔飯上，點一份函館名物やきとり弁当。"],
    ["shinano", "餐廳", "はこだて塩らーめん しなの", "車站前一碗清澈的鹽味拉麵，搭配煎餃就是一餐。"],
  ],
  帶廣: [
    ["pork", "餐廳", "元祖豚丼のぱんちょう", "帶廣站前的炭烤豬肉丼，焦香醬汁很下飯。"],
    ["butter", "甜點", "六花亭 帯広本店", "試試現填奶油餡的サクサクパイ，趁酥皮還脆時吃。"],
    ["manju", "小吃", "高橋まんじゅう屋", "剛出爐的大判燒有甜紅豆和鹹起司，兩人各點一個分著吃。"],
    ["toteppo", "甜點", "十勝トテッポ工房", "迷你起司蛋糕用十勝乳製品做出濃郁奶香，適合配無糖茶。"],
  ],
  千歲市區: [
    ["bird", "甜點", "The Bird Watching Cafe", "隔著大窗看林鳥，點杯熱咖啡慢慢等牠們靠近。"],
  ],
};

// Google Maps snapshots keyed by stable shop ID. Only include verified branches.
const googleRatings = new Map([
  ["garaku", [4.3, 5492]], // https://wanderlog.com/place/details/121153/soup-curry-garaku-sapporo-main-restaurant
  ["hangan", [4.6, 922]], // https://wanderlog.com/place/details/482804/rokkatei-jingu-chaya
  ["tanuki", [3.6, 331]], // https://wanderlog.com/place/details/3605792/miyoshino-tanukikoji
  ["daruma", [4.0, 3284]], // https://wanderlog.com/place/details/378297/jingisukan-daruma-main-shop
  ["donguri", [4.4, 2200]], // https://wanderlog.com/place/details/482999/donguri-odori
  ["santouka", [4.1, 3324]], // https://wanderlog.com/place/details/1696975/ramen-santōka-asahikawa-main-shop
  ["june", [4.1, 974]], // https://wanderlog.com/place/details/118687/tsuboya-kibana-no-mori
  ["pond", [3.9, 212]], // https://wanderlog.com/place/details/6938515/blue-pond-cafe-and-gifts
  ["junpei", [4.3, 4143]], // https://wanderlog.com/place/details/2678650/cafe-junpei
  ["clock", [4.4, 1053]], // https://wanderlog.com/place/details/3037827/morinotokei
  ["yuiga", [4.1, 3016]], // https://wanderlog.com/place/details/24834/yuiga-doxon
  ["delice", [4.3, 1598]], // https://wanderlog.com/place/details/2518670/furano-délíce
  ["jigoku", [3.9, 483]], // https://wanderlog.com/place/details/24622/daiou-curry-ramen-noboribetsu-onsen-shop
  ["enma", [3.9, 1131]], // https://wanderlog.com/place/details/2677761/onsen-ichiba
  ["pudding", [4.3, 599]], // https://wanderlog.com/place/details/5844354/dosanko-pudding-soup-curry--pudding-shop
  ["boyotei", [4.3, 1899]], // https://wanderlog.com/place/details/482665/boyotei-restaurant
  ["kama", [4.2, 7706]], // https://wanderlog.com/place/details/2668778/kamaei-factory-outlet
  ["letao", [4.3, 3991]], // https://wanderlog.com/place/details/24868/letao-main-store
  ["kita", [4.3, 1894]], // https://wanderlog.com/place/details/121159/kitakaro-otaru-main-shop
  ["takinami", [4.2, 3207]], // https://wanderlog.com/place/details/2668850/takinami-donburi-restaurant--donburi-of-otaru-north
  ["ebi", [3.9, 3582]], // https://wanderlog.com/place/details/2672003/hokkaido-ramenichigen-ebisoba-new-chitose-airport-branch
  ["caramel", [4.4, 45]], // https://wanderlog.com/place/details/3008765/glico-caramel-kitchen
  ["lucky", [4.3, 4819]], // https://wanderlog.com/place/details/442625/lucky-pierrot-bay-area-main-shop
  ["uni", [4.3, 2315]], // https://wanderlog.com/place/details/431535/uni-murakami-hakodate-main-store
  ["snaffles", [4.2, 930]], // https://wanderlog.com/place/details/2668473/pastry-snaffles
  ["pork", [4.1, 3220]], // https://wanderlog.com/place/details/2672860/butadon-panchō
  ["butter", [4.4, 3466]], // https://wanderlog.com/place/details/437379/rokkatei-main-shop-obihiro
  ["suage", [4.2, 6117]], // https://wanderlog.com/place/details/24692/suage-soup-curry
  ["hanamaru", [4.2, 4039]], // https://wanderlog.com/place/details/24689/nemuro-hanamaru-at-sapporo-station
  ["saimi", [4.2, 4601]], // https://wanderlog.com/place/details/27256/menya-saimi
  ["mori", [4.4, 1761]], // https://wanderlog.com/place/details/1608209/morihico-coffee
  ["pal", [4.5, 2478]], // https://wanderlog.com/place/details/2287592/parfaiteria-pal
  ["kino", [4.6, 1275]], // https://wanderlog.com/place/details/431558/kinotoya-bake-pole-town
  ["aoba", [4.2, 2448]], // https://wanderlog.com/place/details/1535048/asahikawa-ramen-aoba-honten
  ["daikoku", [4.4, 4354]], // https://wanderlog.com/place/details/2625881/mutton-bbq-daikokuya-main-store
  ["terre", [4.1, 983]], // https://wanderlog.com/place/details/1839200/ferme-la-terre-biei
  ["furanoya", [4.3, 1661]], // https://wanderlog.com/place/details/2677093/furanoya
  ["astra", [4.7, 1117]], // https://wanderlog.com/place/details/2677757/pizzeria-astra
  ["enmaken", [4.4, 307]], // https://wanderlog.com/place/details/7345500/enmaken-ramen
  ["ippei", [3.8, 242]], // https://wanderlog.com/place/details/2988542/muroran-yakitori-ippei-toyako-store
  ["naruto", [4.1, 6974]], // https://wanderlog.com/place/details/24840/naruto-main-shop
  ["masazushi", [4.2, 2965]], // https://wanderlog.com/place/details/373059/otaru-masazushi-main-hokkaido
  ["yamanaka", [4.3, 599]], // https://wanderlog.com/place/details/449794/yamanaka-dairy-farm-otaru-shop
  ["takeda", [4.1, 2448]], // https://wanderlog.com/place/details/1644937/ajidokoro-takedakaisen
  ["lavi", [3.5, 1278]], // https://wanderlog.com/place/details/2672028/soup-curry-lavi
  ["hasegawa", [4.1, 827]], // https://wanderlog.com/place/details/482945/hasegawa-store-bay-area-shop
  ["shinano", [4.1, 1216]], // https://wanderlog.com/place/details/3052633/hakodate-shio-ramen-shinano
  ["manju", [4.0, 1726]], // https://wanderlog.com/place/details/3009029/takahashi-manjuya
  ["toteppo", [4.1, 1044]], // https://wanderlog.com/place/details/273210/tokachi-toteppo-factory
  ["bird", [4.4, 584]], // https://wanderlog.com/place/details/3383559/the-bird-watching-cafe
]);

let diningArea = "全部地區", diningFilter = "全部";

let showDiningPlan = false;

function chooseDiningDay(id) {
  const shop = Object.values(diningGuide).flat().find(row => row[0] === id);
  popup(`<h2>哪一天去吃？</h2><p>${esc(shop[2])}</p>
    <div class="mealDays">${dayNames.map((label, i) =>
      button("scheduleMeal", label, i)).join("")}</div>`, "mealPicker");
  modal.dataset.shop = id;
}

function scheduleMeal(id, expected, next) {
  return change(trip => {
    trip.diningDays ??= {};
    // Preserve a newer choice made by another traveler during the transaction.
    if (trip.diningDays[id] !== expected) return;
    if (next === undefined) delete trip.diningDays[id];
    else trip.diningDays[id] = next;
  });
}

function voteDining(id) {
  const traveler = me;
  return change((trip) => {
    trip.diningVotes ??= {};
    const votes = trip.diningVotes[id] ??= [];
    if (votes.includes(traveler)) {
      trip.diningVotes[id] = votes.filter((n) => n !== traveler);
    } else votes.push(traveler);
  });
}

// Hours in Japan time from Wanderlog and the linked Sapporo guide.
// Budget ranges are planning estimates for one person, in yen.
const shopMaps = {
  thebutter: "https://maps.app.goo.gl/LANf9FcWA5cgV3YaA?g_st=il",
  zen: "https://maps.app.goo.gl/q4JdQ8pj3bjrd3bA7?g_st=il",
  kaniza: "https://maps.app.goo.gl/Rp8MdJZa9q33VajM9?g_st=il",
  aoki: "https://maps.app.goo.gl/49fix66jLtLrjDJx6?g_st=il",
  razan: "https://maps.app.goo.gl/LsVDgDffLiLHvJny8?g_st=il",
};

const shopInfo = {
  thebutter: [null, null, "中央區北2條西4丁目1 赤れんがテラス 1F"],
  zen: [null, null, "中央區南2條西1丁目7-8 山口中央ビル B1"],
  kaniza: [null, null, "中央區南4條西2丁目10-1 南4西2ビル 9F"],
  aoki: [null, null, "中央區南3條西2丁目7-1"],
  razan: [null, null, "中央區南5條西6丁目18，沿電車通。"],
  garaku: ["11:30–15:00、17:00–20:30", "1,500–2,500", "午晚餐中間休息，先確認候位再去逛街。"],
  hangan: ["09:00–16:00", "200–500", "清晨參拜後，等茶屋開門再買判官餅。"],
  chaya: [null, "300–800", "境內有兩間茶屋，想吃福餅請認明神宮茶屋。"],
  tanuki: ["11:00–21:00", "500–1,000", "逛街途中吃點心可單點餃子，正餐選套餐。"],
  daruma: ["17:00–翌日 05:00", "3,000–5,000", "六人可能需要分座，追加肉盤與酒水另抓預算。"],
  donguri: ["10:00–21:00", "300–800", "想帶上遊覽車，前一天採買並確認保存方式。"],
  farm: [null, "800–1,500", "餐飲區配合動物園冬季開園時間，入園後先看告示。"],
  santouka: ["11:00–21:30，週四休", "1,000–1,600", "在旭川站附近，從動物園過來要另留車程。"],
  june: ["09:30–18:00", "500–1,500", "單片點心和伴手禮盒的預算分開算。"],
  pond: ["09:00–17:00（冬季另確認）", "400–800", "可能因積雪休業，夜間點燈前先準備熱飲。"],
  junpei: ["11:00–15:00", "1,500–2,500", "只排午餐時段，從美瑛市區前往青池要另留車程。"],
  senka: [null, "300–1,000", "選果工房與本店賣場的冬季營業日可能不同。"],
  clock: ["12:00–20:00", "1,000–2,000", "雪林步道可能結冰，回程預留步行時間。"],
  yuiga: ["週二至五 11:00–15:00、17:00–20:00，週六 11:00–20:00，週日、一休", "1,500–2,500", "平日午後有休息時間，晚餐再從精靈露台回市區。"],
  delice: ["10:00–17:00，週二休", "500–1,500", "牛奶布丁需冷藏，長途移動前先問保冷時限。"],
  jigoku: ["11:30–15:00", "1,000–1,800", "地獄谷走完若接近下午三點，先確認是否還接單。"],
  enma: ["11:30–20:00", "1,500–4,000", "海鮮依當日供應，點蟹類前先確認時價。"],
  pudding: ["11:00–20:00", "400–900", "此預算以布丁為主，若吃湯咖哩另計。"],
  boyotei: ["11:00–14:30、17:00–19:30，週三休", "1,500–3,000", "中午抵達洞爺湖可先候位，再安排湖畔散步。"],
  waka: [null, "300–1,000", "現炸點心可能比賣場提早收攤，先問最後一批。"],
  kama: ["09:00–18:00", "300–800", "炸魚漿點心適合現吃，外帶先看保存期限。"],
  letao: ["09:00–18:00", "1,000–2,000", "以蛋糕配飲料估算，內用最後點餐可能較早。"],
  kita: ["10:00–18:00", "300–800", "想買泡芙建議先繞過來，禮盒費用另計。"],
  takinami: ["07:00–17:30", "2,000–4,500", "出小樽站可先吃早餐，選海膽前先看時價。"],
  ebi: ["09:00–21:00", "1,000–1,600", "國際線旅客記得預留從國內線走回去和安檢的時間。"],
  corn: [null, "1,000–2,000", "以買一盒估算，可六人分食。到機場先看出爐時刻。"],
  caramel: ["08:00–20:00", "1,000–2,000", "以一盒估算，送禮前看一下保存期限。"],
  lucky: ["10:00–21:00", "600–1,500", "金森倉庫散步後可順路外帶，飲料薯條另計。"],
  uni: ["08:30–15:00，週三休", "4,000–9,000", "海膽依季節與份量浮動，點餐前先確認價格。"],
  snaffles: ["09:30–19:00", "300–1,500", "選冷藏起司蛋糕當伴手禮，記得詢問保冷包。"],
  pork: ["11:00–19:00，週一休", "1,200–2,000", "依想吃的肉片份量選尺寸，趕車記得留候位時間。"],
  butter: ["10:00–18:00", "300–1,000", "以單點甜品估算，喫茶室與賣場可能不同時收店。"],
  edw: ["08:00–17:00", "500–1,200", "薄野站直通 COCONO 1F，傍晚後換餐酒館營業。"],
  sushidon: ["11:30–22:30，最後點餐 22:00", "2,000–5,000", "從狸小路側進入唐草飯店一樓，點海膽前先問時價。"],
  sato: ["13:00–24:00，週五、六及假日前至翌日 01:00，不定休", "1,500–3,000", "認明南 1 條西 2 丁目的新址，下午去也能吃夜芭菲。"],
  jackson: ["11:00–22:00，依商場公告", "1,500–2,500", "從地下街通往 moyuk B2，不必冒雪找店。"],
  toritatsu: ["17:00–23:30，最後點餐 23:00", "2,000–4,000", "找 NKC 大樓一樓。想吃雞肉記得先確認串燒品項。"],
  lungo: ["約 17:00–24:00，出發前確認分店時間", "2,500–5,000", "同品牌有多間分店，訂位時先確認集合地址和六人座位。"],
  suage: ["週一、四 11:30–20:30，週二、三、五 11:30–21:00，週末 11:00–21:00", "1,500–2,500", "薄野都志松大樓二樓，可各自選辣度。"],
  hanamaru: ["11:00–22:00", "2,000–4,000", "札幌站 Stellar Place 六樓，先看取號狀況再決定逛多久。"],
  saimi: ["週二至日 11:00–15:15，週五、六另開 17:00–19:30，週一休", "1,000–1,600", "在美園站一帶，適合願意為拉麵專程搭地鐵的人。"],
  mori: ["09:00–19:00", "900–1,800", "位於圓山公園站南側，小店六人可能要分桌。"],
  pal: ["18:00–24:00，週五、六至翌日 02:00", "1,800–3,000", "薄野南 4 西 2 大樓六樓，含酒精的口味先問清楚。"],
  kino: ["10:00–21:00", "300–800", "在地下街 Pole Town，趕時間可買單顆外帶。"],
  aoba: ["09:30–14:00、15:00–17:00，週三休", "900–1,500", "旭川市區四條通，下午兩點有一小時休息。"],
  daikoku: ["17:00–23:30", "3,000–5,000", "在旭川市中心，動物園後若直接往美瑛就不順路。"],
  terre: ["10:00–17:00", "500–1,500", "位於大村一帶，冬天先確認道路及內用區開放時間。"],
  furanoya: ["11:30–20:00", "1,200–2,200", "在彌生町，從精靈露台前往需另計車程。"],
  astra: ["11:00–15:00、17:00–20:00，週二、三休", "1,500–3,000", "溫泉街午晚餐間休息，六人用餐可先問能否併桌。"],
  enmaken: ["11:00–15:00", "1,000–1,800", "午餐時段限定，若還要去大湯沼可先吃再散步。"],
  ippei: ["17:00–22:00，週二休", "2,000–4,000", "傍晚才開，午餐行程不適用，留宿溫泉街再安排。"],
  naruto: ["11:00–21:00", "1,000–2,000", "小樽站往稻穗方向，想留胃口吃甜點可分食單點炸雞。"],
  masazushi: ["11:00–15:00、17:00–21:00，週三休", "3,500–8,000", "訂位請選花園的本店，與運河旁的分店不同。"],
  yamanaka: ["11:00–17:00，週一休", "350–700", "色內一丁目，雪天先確認當日是否營業。"],
  takeda: ["07:00–16:00", "1,500–4,000", "和滝波食堂同在三角市場，先比較兩家的候位時間。"],
  lavi: ["10:30–20:30", "1,500–2,500", "國內線用餐後還要走到國際線，登機前要留時間。"],
  hasegawa: ["07:00–22:00", "600–1,200", "金森倉庫旁，現烤便當需等候，想逛港邊可先點餐。"],
  shinano: ["11:30–13:45、17:00–22:15，週日休", "900–1,600", "從函館站出發很方便，午餐時段較短。"],
  manju: ["09:00–18:00，週二、三休", "200–600", "起司餡剛出爐很燙，先掰開稍微放涼。"],
  toteppo: ["10:00–18:00，週一休", "500–1,500", "咖啡區可能較早停止接單，冷藏蛋糕外帶先確認保冷。"],
  bird: ["10:00–16:00，週二、三休", "700–1,800", "在蘭越 90-26，與機場有段距離。賞鳥時請放低音量。"],
};

const reelGuide = "https://github.com/L49527/sapporo-travel-map/blob/26cf06a6502e79636ae723deb4cb4bd76e43d1c5/README.md?plain=1#L678";
const instagramPicks = {
  edw: ["@fourshark_foodie", "https://www.instagram.com/reel/DgpqGz5S0sC/"],
  sushidon: ["@yyvesl", "https://www.instagram.com/reel/DhK2pCiTn2G/"],
  sato: ["推薦整理", reelGuide],
  jackson: ["推薦整理", reelGuide],
  toritatsu: ["推薦整理", reelGuide],
  lungo: ["推薦整理", reelGuide],
};

const flippedShops = new Set();
function flipShop(btn) {
  const id = btn.dataset.id;
  const back = !flippedShops.has(id);
  if (back) flippedShops.add(id);
  else flippedShops.delete(id);
  btn.setAttribute("aria-pressed", back);
  btn.querySelector(".shopFront").setAttribute("aria-hidden", back);
  btn.querySelector(".shopBack").setAttribute("aria-hidden", !back);
}

function dining() {
  const planned = showDiningPlan;
  let total = 0;
  const groups = new Map();
  for (const [area, shops] of Object.entries(diningGuide)) {
    if (!planned && diningArea !== "全部地區" && diningArea !== area) continue;
    shops.forEach(([id, type, shop, dish, spot, location]) => {
      const assigned = data.diningDays?.[id];
      if (planned && assigned === undefined) return "";
      const selected = assigned !== undefined;
      const voters = names.filter(n => data.diningVotes?.[id]?.includes(n));
      const mine = voters.includes(me);
      const d = spot ? data.itinerary.findIndex(day =>
        day.items.some(item => item.title.includes(spot))) : -1;
      const ig = instagramPicks[id];
      if (!planned && diningFilter !== "全部" && diningFilter !== type &&
          !(diningFilter === "行程附近" && d >= 0) &&
          !(diningFilter === "IG 推薦" && ig) &&
          !(diningFilter === "我想吃" && mine) &&
          !(diningFilter === "有人想吃" && voters.length)) return "";
      total++;
      const [stars, count] = googleRatings.get(id) ?? [];
      const reviews = count?.toLocaleString("en-US");
      const query = encodeURIComponent("北海道 " + (area === "千歲市區" ? "千歳市蘭越" : area) + " " + shop);
      const mapUrl = shopMaps[id] ?? `https://www.google.com/maps/search/?api=1&query=${query}`;
      const [hours, budget, tip] = shopInfo[id];
      const back = flippedShops.has(id);
      const group = planned ? assigned : area;
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(`<article class="shopCard">
        <div class="shopHeader"><small>${planned ? area + "・" : ""}${type}</small>
          <a class="shopRating" target="_blank" rel="noopener noreferrer" href="${mapUrl}" aria-label="${shop} Google Maps 評分${stars ? stars.toFixed(1) + ' 星，' + reviews + ' 則評論' : '待確認'}">
            <span aria-hidden="true">★</span> ${stars ? stars.toFixed(1) + " (" + reviews + ")" : "查看評分"}
          </a>
          <button class="mealAdd" data-act="mealAdd" data-id="${id}" aria-pressed="${selected}"
            aria-label="${esc(shop)}，${selected ? '取消 ' + dayNames[assigned] : '加入行程'}">＋${selected ? ` Day ${assigned + 1}` : ""}</button>
        </div>
        ${ig ? `<a class="igSource" href="${ig[1]}" target="_blank" rel="noopener noreferrer">IG ・ ${ig[0]} ↗</a>` : ""}
        <h3 lang="ja">${shop}</h3>
        <button class="shopFlip" data-act="flipShop" data-id="${id}" aria-pressed="${back}">
          <span class="shopFront" aria-hidden="${back}">
            ${d >= 0 ? `<mark>Day ${d+1} ・ ${spot}｜${location}</mark>` : ""}
            <span>${dish}</span>
            <small>${voters.join("、") || "還沒有人選這家"}</small>
            <b>↻ 翻看營業時間與預算</b>
          </span>
          <span class="shopBack" aria-hidden="${!back}">
            <span><strong>營業時間</strong> ${hours || "待確認，請點下方地圖"}</span>
            <span><strong>每人預估</strong> ${budget ? "¥" + budget : "待確認"}</span>
            <small>${tip}</small>
            <b>↻ 回到推薦餐點</b>
          </span>
        </button>
        <div class="tools">
          <a target="_blank" rel="noopener noreferrer" href="${mapUrl}">${icon("pin")} 地圖</a>
          <button data-act="dineVote" data-id="${id}" aria-pressed="${mine}">${mine ? "♥" : "♡"} 想吃 ・ ${voters.length}</button>
        </div>
      </article>`);
    });
  }
  const keys = [...groups.keys()];
  if (planned) keys.sort((a, b) => a - b);
  const sections = keys.map(key =>
    `<section class="eateries"><h3>${planned ? dayNames[key] : key}</h3>
      <div class="grid">${groups.get(key).join("")}</div></section>`
  ).join("");
  const filters = ["全部", "行程附近", "IG 推薦", "餐廳", "小吃", "甜點", "我想吃", "有人想吃"];
  return `${title("dining", "美食選擇")}
    <div class="diningHead"><select aria-label="美食地區" id="diningArea" ${planned ? "disabled" : ""}>${options(["全部地區", ...Object.keys(diningGuide)], planned ? "全部地區" : diningArea)}</select>
    <strong aria-live="polite">${total} 家</strong>
    <button class="mealView" data-act="mealView" aria-pressed="${planned}">已選擇行程</button></div>
    ${planned ? `<div class="mealSchedule">${button("mealView", "返回美食")}</div>` : `
    <div class="categories">${filters.map(f => button("dineFilter", f, f, diningFilter === f ? "selected" : "")).join("")}</div>
    <small>黃色標籤對應手帳裡的景點。Google 評分取自 Wanderlog，營業時間參考 Wanderlog 與旅遊清單（日本時間）。預算為日圓估算。冬季營業日與餐點可能調整，出發前請查地圖確認。</small>`}
    ${sections || (planned ? "<p>還沒選餐廳，返回美食按「＋」加入行程。</p>" : "<p>這個地區沒有符合的店家，試試其他篩選條件。</p>")}`;
}

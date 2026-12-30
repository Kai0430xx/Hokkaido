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
  ],
  旭川: [
    ["farm", "餐廳", "旭山動物園 正門食堂", "園內休息時吃碗熱拉麵，冬季先看當日開放的餐飲區。", "旭山動物園", "園內"],
    ["santouka", "餐廳", "らーめん山頭火 旭川本店", "鹽味拉麵配一顆小梅子，適合有停旭川站的人。"],
    ["june", "甜點", "壺屋 き花の杜", "杏仁薄脆夾白巧克力，買一盒き花分著吃。"],
  ],
  美瑛: [
    ["pond", "甜點", "白金青い池 売店", "找找青池藍色系甜點。冬季可能休業，別等到點燈才買。", "白金青池", "停車場旁"],
    ["junpei", "餐廳", "洋食とんかつ じゅんぺい", "美瑛市區的炸蝦丼，酥脆麵衣吸飽甜鹹醬汁。"],
    ["senka", "小吃", "美瑛選果 本店", "選果工房的馬鈴薯可樂餅，冬季先查工房是否開放。"],
  ],
  富良野: [
    ["clock", "甜點", "珈琲 森の時計", "雪林裡喝手沖咖啡，搭一份巧克力蛋糕。", "精靈露台", "新富良野王子飯店園區"],
    ["yuiga", "餐廳", "唯我独尊", "市區的自製香腸咖哩，喜歡濃郁香料味可以試試。"],
    ["delice", "甜點", "菓子工房 フラノデリス", "玻璃瓶裝富良野牛奶布丁，冷藏甜點適合當場吃。"],
  ],
  登別: [
    ["jigoku", "餐廳", "味の大王 登別温泉店", "地獄拉麵可選辣度，怕辣就從低辣開始。", "地獄谷", "往溫泉街極樂通"],
    ["enma", "餐廳", "温泉市場 登別温泉", "看看當日海鮮，也可找登別名物閻魔炒麵。", "地獄谷", "往溫泉街極樂通"],
    ["pudding", "甜點", "道産子ぷりん", "溫泉街散步時來一瓶北海道牛奶布丁。", "地獄谷", "溫泉街方向"],
  ],
  洞爺湖: [
    ["boyotei", "餐廳", "レストラン望羊蹄", "老洋食屋的漢堡排，湖畔散步前先去看候位。", "洞爺湖溫泉街", "街內"],
    ["waka", "小吃", "わかさいも本舗 洞爺湖本店", "找現炸的いもてん，薄衣裡是白豆餡與昆布絲。", "洞爺湖溫泉街", "湖畔"],
    ["okada", "甜點", "岡田屋 洞爺湖", "白色紅豆湯以牛奶和白花豆熬成，適合雪天暖手。", "洞爺湖溫泉街", "街內"],
  ],
  小樽: [
    ["canal", "餐廳", "小樽運河食堂", "逛完倉庫群再來挑拉麵或海鮮，先看當天開放櫃位。", "小樽運河", "淺草橋旁"],
    ["kama", "小吃", "かま栄 工場直売店", "招牌パンロール用薄麵包包住魚漿再炸，趁熱分食。", "小樽運河", "沿港往堺町方向"],
    ["letao", "甜點", "小樽洋菓子舗ルタオ 本店", "堺町通的雙層乳酪蛋糕，從童話十字路口開始逛。"],
    ["kita", "甜點", "北菓楼 小樽本館", "挑一顆夢不思議泡芙，外層酥脆、內餡滑順。"],
    ["takinami", "餐廳", "三角市場 滝波食堂", "小樽站旁的自選海鮮丼，鮭魚卵和干貝很搭。"],
  ],
  新千歲機場: [
    ["ebi", "餐廳", "えびそば一幻 新千歳空港店", "蝦味噌拉麵，回程要把候位時間算進去。", "新千歲機場", "國內線 3F"],
    ["corn", "小吃", "美瑛選果 新千歳空港店", "剝開玉米麵包就是滿滿玉米粒，先看下一批出爐時間。", "新千歲機場", "國內線 2F"],
    ["caramel", "甜點", "キャラメルキッチン 新千歳空港", "焦糖奶糖或焦糖餅乾，適合帶回家慢慢吃。", "新千歲機場", "國內線 2F"],
  ],
  函館: [
    ["lucky", "小吃", "ラッキーピエロ ベイエリア本店", "金森倉庫附近的中華炸雞漢堡，甜鹹醬汁配生菜。"],
    ["uni", "餐廳", "うに むらかみ 函館本店", "朝市一帶吃海膽丼，先確認當天供應和時價。"],
    ["snaffles", "甜點", "函館洋菓子スナッフルス 金森洋物館店", "一口大小的起司歐姆蕾，口感像輕柔的舒芙蕾。"],
  ],
  帶廣: [
    ["pork", "餐廳", "元祖豚丼のぱんちょう", "帶廣站前的炭烤豬肉丼，焦香醬汁很下飯。"],
    ["butter", "甜點", "六花亭 帯広本店", "試試現填奶油餡的サクサクパイ，趁酥皮還脆時吃。"],
  ],
};

let diningArea = "全部地區", diningFilter = "全部";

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

function dining() {
  let total = 0;
  const sections = Object.entries(diningGuide).map(([area, shops]) => {
    if (diningArea !== "全部地區" && diningArea !== area) return "";
    const cards = shops.map(([id, type, shop, dish, spot, location]) => {
      const voters = names.filter(n => data.diningVotes?.[id]?.includes(n));
      const mine = voters.includes(me);
      const d = spot ? data.itinerary.findIndex(day =>
        day.items.some(item => item.title.includes(spot))) : -1;
      if (diningFilter !== "全部" && diningFilter !== type &&
          !(diningFilter === "行程附近" && d >= 0) &&
          !(diningFilter === "我想吃" && mine) &&
          !(diningFilter === "有人想吃" && voters.length)) return "";
      total++;
      const query = encodeURIComponent("北海道 " + area + " " + shop);
      return `<article>
        <div class="shopHeader"><small>${type}</small>
          <a class="shopRating" data-query="${query}" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${query}">☆ 查 Google 評分</a>
        </div>
        ${d >= 0 ? `<mark>Day ${d+1} ・ ${spot}｜${location}</mark>` : ""}
        <h3 lang="ja">${shop}</h3><p>${dish}</p>
        <small>${voters.join("、") || "還沒有人選這家"}</small>
        <div class="tools">
          <a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${query}">${icon("pin")} 地圖</a>
          <button data-act="dineVote" data-id="${id}" aria-pressed="${mine}">${mine ? "♥" : "♡"} 想吃 ・ ${voters.length}</button>
        </div>
      </article>`;
    }).join("");
    return cards ? `<section class="eateries"><h3>${area}</h3><div class="grid">${cards}</div></section>` : "";
  }).join("");
  const filters = ["全部", "行程附近", "餐廳", "小吃", "甜點", "我想吃", "有人想吃"];
  return `${title("dining", "美食選擇")}
    <div class="diningHead"><select aria-label="美食地區" id="diningArea">${options(["全部地區", ...Object.keys(diningGuide)], diningArea)}</select>
    <strong aria-live="polite">${total} 家</strong></div>
    <div class="categories">${filters.map(f => button("dineFilter", f, f, diningFilter === f ? "selected" : "")).join("")}</div>
    <small>黃色標籤對應手帳裡的景點。冬季營業日與餐點可能調整，出發前請查地圖確認。</small>
    ${sections || "<p>這個地區沒有符合的店家，試試其他篩選條件。</p>"}`;
}

// Optional browser key on the shared snowTrips document. Restrict it to
// https://kai0430xx.github.io/* and Maps JavaScript API + Places API (New).
let placesLibrary, ratingObserver;
const ratingRequests = new Map();

function loadPlaces(key) {
  return placesLibrary ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    window.initDiningMaps = () => resolve(google.maps.importLibrary("places"));
    script.onerror = reject;
    script.src = "https://maps.googleapis.com/maps/api/js?loading=async&callback=initDiningMaps&language=ja&region=JP&key=" + encodeURIComponent(key);
    document.head.append(script);
  });
}

async function fetchRating(key, query) {
  const { Place } = await loadPlaces(key);
  const { places } = await Place.searchByText({
    textQuery: decodeURIComponent(query),
    fields: ["rating", "googleMapsURI", "formattedAddress", "displayName"],
    maxResultCount: 1,
    language: "ja",
    region: "jp",
  });
  const place = places[0];
  if (!place?.formattedAddress?.includes("北海道") || !place.googleMapsURI ||
      !(place.rating >= 1 && place.rating <= 5)) return null;
  return place;
}

function observeRatings(active) {
  ratingObserver?.disconnect();
  const key = data.mapsBrowserKey;
  if (!active || typeof key !== "string" || !key.trim() || !window.IntersectionObserver) return;
  ratingObserver = new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !target.isConnected) continue;
      observer.unobserve(target);
      const query = target.dataset.query;
      // Share lookups across vote updates and filters for this page load only.
      if (!ratingRequests.has(query)) {
        ratingRequests.set(query, fetchRating(key, query).catch(() => null));
      }
      ratingRequests.get(query).then(place => {
        if (!target.isConnected || !place) return;
        target.href = place.googleMapsURI;
        target.title = place.displayName;
        target.textContent = "★ " + place.rating.toFixed(1) + " · Google Maps";
        target.classList.add("rated");
      });
    }
  });
  document.querySelectorAll(".shopRating").forEach(link => ratingObserver.observe(link));
}

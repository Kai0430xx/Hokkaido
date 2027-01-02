// Firebase 網頁設定可公開。啟用匿名驗證，從網站複製專屬規則到 Firebase 控制台。
const firebaseConfig = {
  apiKey: "AIzaSyB5BC9NDqFcoAPwol6kVDL7bd0nQawfSGM",
  authDomain: "hokkaido-aefbd.firebaseapp.com",
  projectId: "hokkaido-aefbd",
  storageBucket: "hokkaido-aefbd.firebasestorage.app",
  messagingSenderId: "793248541988",
  appId: "1:793248541988:web:54171c798bfd96480e97b1",
};
const $ = (s) => document.querySelector(s);
const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const names = ["Yong", "Sandy", "Kai", "Wuwu", "Loga", "Angela"];
const colors = [
  "#c5e6ff",
  "#ffd3df",
  "#ffe398",
  "#bde9df",
  "#e4d6ff",
  "#ffd1aa",
];
const ink = "#1D3557";
const paths = {
  dining: "M3 3V9Q3 12 7 12T11 9V3M7 3V21M20 21V3Q15 5 15 14H20",
  book: "M12 5Q7 2 2 4V20Q7 18 12 21Q17 18 22 20V4Q17 2 12 5V21",
  bowl: "M2 12H22Q21 20 12 20T2 12M8 21H16M7 9C4 6 10 6 7 3M13 9C10 6 16 6 13 3M19 9L22 4",
  gift: "M3 11V21H21V11M2 7H22V11H2ZM12 7V21M12 7C0 8 6 -4 12 7C18 -4 24 8 12 7",
  bag: "M5 21Q3 21 3 18V11Q3 5 9 5H15Q21 5 21 11V18Q21 21 19 21ZM9 5V3H15V5M7 21V14H17V21M10 9H14",
  help: "M3 4H21V18H11L5 22V18H3ZM12 7V15M8 11H16",
  pin: "M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10",
  edit: "M4 16L17 3L21 7L8 20L3 21ZM14 6L18 10",
  del: "M3 6H21M9 6V3H15V6M5 6L7 21H17L19 6M10 10V17M14 10V17",
  up: "M12 21V3M5 10L12 3L19 10",
  down: "M12 3V21M5 14L12 21L19 14",
  cal: "M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21M8 15H10M14 15H16",
  mountain: "M1 20L10 4L15 13L18 8L23 20ZM6 11L9 13L11 10L14 12",
};
const icon = (k) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
// Loga ・ 北海道長尾山雀（シマエナガ）
function shimaEnaga() {
  return `<svg viewBox="0 0 64 64" class="pet" aria-hidden="true">
    <g stroke="#243953" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
      <path fill="#364963" d="M40 38L59 5Q63 3 62 9L50 44Z"/>
      <path stroke="#fff" d="M49 35L59 12"/>
      <path d="M20 54L17 59M20 54L22 59M34 54L32 59M34 54L37 59"/>
      <path fill="white" d="M4 36C4 20 13 10 27 10S50 20 51 37C53 50 42 56 28 56S3 51 4 36Z"/>
      <path fill="#dcecf6" stroke="none" d="M6 40Q16 55 40 48L45 49C34 59 8 55 6 40"/>
      <path fill="#364963" d="M48 28Q56 35 52 48Q42 46 40 39Q39 32 48 28Z"/>
      <path stroke="#e9b598" stroke-width="4" d="M43 38Q42 34 48 32"/>
      <path stroke="white" stroke-width="1.6" d="M46 40L50 43"/>
    </g>
    <g transform="rotate(-6 24 30)">
      <g fill="#ffc2c1"><ellipse cx="11" cy="36" rx="4" ry="2.6"/><ellipse cx="36" cy="36" rx="4" ry="2.6"/></g>
      <g fill="#19283b"><circle cx="14" cy="29" r="3.1"/><circle cx="33" cy="29" r="3.1"/>
        <path d="M20 32Q23.5 29 27 32L23.5 35Z"/></g>
      <g fill="white"><circle cx="13" cy="28" r="1"/><circle cx="32" cy="28" r="1"/></g>
    </g>
  </svg>`;
}
function animal(i) {
  if (names[i] === "Loga") return shimaEnaga();
  const ears = [
    '<circle cx="17" cy="21" r="9"/><circle cx="47" cy="21" r="9"/>',
    '<circle cx="18" cy="20" r="7"/><circle cx="46" cy="20" r="7"/>',
    "",
    "",
    "",
    '<path d="M11 34L10 8L30 22M53 34L54 8L34 22"/>',
  ][i];
  return `<svg viewBox="0 0 64 64" class="pet" aria-hidden="true"><g stroke="#243953" stroke-linejoin="round" stroke-width="2.2" fill="${["#fffefa", "#ffedcf", "#344f69", "#ebf6fa", "#fffafa", "#f7a154"][i]}">${ears}<path d="M9 40C9 8 55 8 55 40C55 62 9 62 9 40Z"/><g stroke="none">${[1, 2, 5].includes(i) ? '<path fill="white" d="M11 40Q14 21 32 33Q50 21 53 40C53 60 11 60 11 40"/>' : ""}<g fill="#ffa39e"><ellipse cx="18" cy="43" rx="4" ry="2.5"/><ellipse cx="46" cy="43" rx="4" ry="2.5"/></g><g fill="#172d43"><g class="eyes"><ellipse cx="23" cy="37" rx="2.2" ry="3"/><ellipse cx="41" cy="37" rx="2.2" ry="3"/></g>${i === 2 ? '<path fill="#ffb703" d="M26 41L32 37L38 41L32 45Z"/>' : '<ellipse cx="32" cy="41" rx="3.3" ry="2.3"/><path stroke="#243953" stroke-width="1.6" fill="none" d="M27 45Q30 48 32 42Q34 48 37 45"/>'}</g></g>${i === 3 ? '<path d="M17 44L6 42M17 47L6 49M47 44L58 42M47 47L58 49"/>' : ""}</g></svg>`;
}
// Snowfield illustration
function landscape() {
  const grove = Array.from(
    { length: 29 },
    (_, i) =>
      `<use href="#fir" transform="translate(${i * 39} ${166 + 20 * Math.sin(i)}) scale(${0.32 + ((i * 7) % 11) / 20})"/>`,
  ).join("");
  return `<svg class="scene" viewBox="0 0 1100 260" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#92cbef"/><stop offset="1" stop-color="#e8f6ff"/></linearGradient>
 <g id="fir"><path fill="#437d89" d="M0 -100L-22 -52H-14L-32 -21H-21L-40 0H40L21 -21H32L14 -52H22Z"/><path fill="#fff" d="M0 -102L-21 -56L-4 -65L0 -59L20 -55ZM-12 -53L-30 -25L-4 -38L22 -28L12 -50L0 -44Z"/></g>
 <g id="house" stroke="#49667b" stroke-width="3" stroke-linejoin="round"><path fill="#df8761" d="M0 0V-50L40 -91L80 -50V0Z"/><path fill="#bc644c" d="M80 0V-50H141V0Z"/><path fill="white" d="M-10 -47L38 -101H105L153 -47H77L39 -85L-6 -39Z"/><path fill="#ffd76c" d="M15 -37H34V-17H15ZM99 -37H120V-16H99Z"/><path fill="#714c43" d="M48 0V-36H67V0"/></g></defs>
 <path fill="url(#sky)" d="M0 0H1100V260H0Z"/><circle class="sun" cx="915" cy="66" r="36" fill="#ffe49b"/>
 <g class="moon"><path fill="#fff1b3" d="M941 14A31 31 0 1 0 978 54A34 34 0 0 1 941 14Z"/><path fill="none" stroke="#9efede" stroke-width="13" opacity=".28" d="M430 37Q536 115 689 24T924 32"/></g>
 <path class="cloud" fill="white" opacity=".78" d="M480 74Q496 54 523 60Q558 13 595 61Q629 53 653 74ZM965 40Q983 15 1007 27Q1035 -14 1074 29L1140 40Z"/>
 <path fill="#87b9db" d="M0 145L212 62L385 145L535 98L598 121L742 32L808 80L832 68L961 138L1100 75V260H0Z"/>
 <path fill="#fff" d="M598 121L742 32L808 80L832 68L904 107L838 88L821 105L756 66L778 110L728 76L691 111L700 81Z"/>
 <path fill="#639bb9" d="M742 32L808 80L832 68L961 138L818 125L772 90L811 103Z"/>
 ${grove}<path fill="#e0f2fc" d="M0 152Q225 117 556 172T1100 130V260H0Z"/>
 <use href="#house" transform="translate(627 187) scale(.72)"/><use href="#house" transform="translate(544 190) scale(.48)"/>
 <use href="#fir" transform="translate(1050 198) scale(1.6)"/><use href="#fir" transform="translate(992 204)"/>
 <path fill="#fff" d="M0 176Q260 215 520 191T913 197Q1023 214 1100 170V260H0Z"/>
 <path d="M0 238Q260 273 602 218T1100 232" fill="none" stroke="#e3f3ff" stroke-width="20"/>
 <g class="day-art"></g><g class="welcome-pair"><ellipse fill="#c6e5f6" cx="859" cy="231" rx="125" ry="11"/>
 <g stroke="#243953" stroke-width="4" fill="#fffefa"><ellipse cx="875" cy="187" rx="50" ry="47"/><ellipse cx="847" cy="222" rx="20" ry="14"/><ellipse cx="903" cy="222" rx="20" ry="14"/><path fill="#ff7773" d="M837 148Q883 158 916 146Q933 170 886 172L904 207L879 212L866 172Q824 171 837 148Z"/></g>
 <g class="paw" fill="#fffefa">
 <path stroke="#243953" stroke-width="4" d="M909 172Q920 166 926 144C932 121 963 131 956 155Q948 187 919 193"/>
 <g fill="#ffaaa5"><ellipse cx="940" cy="155" rx="8" ry="7"/><circle cx="934" cy="144" r="2.8"/><circle cx="942" cy="141" r="2.8"/><circle cx="950" cy="145" r="2.8"/></g></g>
 <g class="bear-head"><g transform="translate(789 18) scale(2.7)">${animal(0).replace('class="pet"', 'width="64" height="64"')}</g>
 </g>
 <ellipse class="footprint" cx="775" cy="234" rx="32" ry="5" fill="#90bedc"/>
 <g class="penguin"><ellipse cx="775" cy="200" rx="30" ry="34" fill="#344f69"/><ellipse cx="775" cy="206" rx="21" ry="24" fill="white"/>
 <g transform="translate(728 113) scale(1.46)">${animal(2).replace('class="pet"', 'width="64" height="64"')}</g>
 <path stroke="#ffb703" stroke-width="9" stroke-linecap="round" d="M755 192Q775 199 795 192M756 232H766M784 232H794"/></g>
 </g><g class="flurries">${Array.from({ length: 85 }, (_, i) => `<circle fill="white" cx="${(i * 137) % 1100}" cy="${(i * i * 29) % 185}" r="${1 + (i % 3)}"/>`).join("")}</g></svg>`;
}
const days = [
  "桃園機場出發|探索雪白的世界",
  "札幌市區出發,旭山動物園,美瑛聖誕樹,富良野精靈露台,白鬚瀑布,白金青池|看青池點燈,返回札幌市區,吃宵夜",
  "札幌市區出發,登別地獄谷|參觀、散步,大湯沼|欣賞火山地熱景觀,洞爺湖溫泉街|午餐、湖畔散步、拍照、自由活動,藻岩山夜景,返回札幌市區,吃宵夜",
  "吃早餐,前往車站搭 JR,小樽運河,吉伊卡哇專賣店,回飯店,吃宵夜",
  "吃早餐,北海道神宮|討論是否 5:00 出門,另一家神社|可自行編輯名稱,狸小路商店街大採購,回飯店,吃宵夜",
  "快樂回家|前往新千歲機場",
];
const seed = {
  itinerary: days.map((s, d) => ({
    items: s.split(",").map((v, j) => {
      const [title, note = ""] = v.split("|");
      return { title, note, id: d + "-" + j };
    }),
  })),
  supperOptions:
    "札幌味噌拉麵,北海道湯咖哩,成吉思汗烤肉,居酒屋串燒,海鮮丼/帝王蟹,連鎖牛丼/松屋,超商炸雞配限定啤酒,迴轉壽司".split(
      ",",
    ),
  wishlist: [
    "吉伊卡哇北海道限定吊飾",
    "六花亭蘭姆葡萄奶油夾心",
    "北菓樓夢不思議泡芙",
  ].map((title, i) => ({
    title,
    id: "w" + i,
    owner: names[i],
    qty: 1,
    note: i ? "狸小路" : "小樽",
  })),
  hotel: {},
  result: null,
};
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key, v) => {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    toast("裝置無法儲存，請勿關閉頁面");
  }
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
// Only a fragment in the shared link carries the room ID. Never commit a real ID.
const validRoom = (value) =>
  typeof value === "string" && /^[a-f0-9]{48}$/.test(value);
const invitation = new URLSearchParams(location.hash.slice(1)).get("room");
const rememberedRoom = read("snowRoom", null);
const roomId = validRoom(invitation)
  ? invitation
  : validRoom(rememberedRoom)
    ? rememberedRoom
    : null;
if (roomId) write("snowRoom", roomId);
const roomKey = (key) => (roomId ? key + ":" + roomId : key);
function inviteUrl(id) {
  const url = new URL(location.href);
  url.search = "?v=19";
  url.hash = "room=" + id;
  return url.href;
}
async function copyValue(value, trigger) {
  try {
    await navigator.clipboard.writeText(value);
    trigger.textContent = "已複製";
  } catch {
    const field = trigger.parentElement.querySelector("textarea");
    field.hidden = false;
    field.select();
  }
}
async function showInvite() {
  let id = roomId || read("plannedRoom", null);
  if (!validRoom(id)) {
    id = Array.from(crypto.getRandomValues(new Uint8Array(24)), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("");
    write("plannedRoom", id);
  }
  const link = inviteUrl(id);
  const setup = !online;
  popup(`<h2>${setup ? "設定六人同步" : "邀請旅伴"}</h2>
 <p>拿到連結的人都能選任一名字、查看住宿資訊、編輯手帳。只分享給旅伴。</p>
 ${
   setup
     ? `<p>已有邀請連結？直接開啟那條連結即可。以下僅需由 Firebase 專案管理者設定一次。</p>
 <p>1. 在 <a href="https://console.firebase.google.com/project/hokkaido-aefbd/authentication/providers" target="_blank" rel="noopener noreferrer">Authentication</a> 啟用「匿名」。</p>
 <p>2. 在 <a href="https://console.firebase.google.com/project/hokkaido-aefbd/firestore/rules" target="_blank" rel="noopener noreferrer">Firestore 規則</a> 貼上專屬規則並發布。範本只授權這本新手帳，若同一資料庫還有其他功能，請先合併規則。</p>
 <div><button class="primary" id="rulesCopy" disabled>載入規則中…</button><textarea readonly hidden aria-label="專屬規則"></textarea></div>
 <p>3. 備份邀請連結，再進入手帳。新手帳從預設行程開始，舊資料不會自動搬移。</p>`
     : ""
 }
 <div><button id="linkCopy" class="primary">複製邀請連結</button><textarea readonly hidden aria-label="邀請連結"></textarea></div>
 ${setup ? '<button id="enterRoom">進入這本手帳 →</button>' : ""}`);
  const copy = $("#linkCopy");
  copy.nextElementSibling.value = link;
  copy.onclick = () => copyValue(link, copy);
  if (!setup) return;
  $("#enterRoom").onclick = () => {
    history.replaceState(null, "", link);
    location.reload();
  };
  const rules = $("#rulesCopy");
  try {
    const res = await fetch("firestore.rules?v=19");
    const template = await res.text();
    if (!res.ok || !template.includes("ROOM_ID_HERE")) throw Error();
    const content = template.replaceAll("ROOM_ID_HERE", id);
    rules.nextElementSibling.value = content;
    rules.textContent = "複製專屬規則";
    rules.disabled = false;
    rules.onclick = () => copyValue(content, rules);
  } catch {
    rules.textContent = "無法取得規則，請重新整理";
  }
}

// Keep existing stop IDs and stamps intact. Run once so later deletions stick.
function addShiroiPark(trip) {
  const items = trip.itinerary?.[4]?.items;
  if (!items || trip.shiroiParkAdded) return false;
  if (!items.some(x => /白色戀人|白い恋人|Shiroi Koibito/i.test(x.title))) {
    const index = items.findLastIndex(x => /神社|神宮/.test(x.title) || x.id === "4-2");
    if (index < 0) return false;
    items.splice(index + 1, 0, {
      id: "4-shiroi",
      title: "白色戀人公園",
      note: "白い恋人パーク",
      description: "逛逛歐式庭園，看看白色戀人餅乾的製作過程，再挑些巧克力伴手禮。",
    });
  }
  trip.shiroiParkAdded = true;
  return true;
}

let me = read(roomKey("traveler"), null),
  data = read(
    roomKey("snow27-local"),
    read(roomKey("snow27"), structuredClone(seed)),
  ),
  tab = 0,
  day = 0,
  temp = -5,
  statusFilter = "",
  ownerFilter = "",
  spinning = false;
if (!names.includes(me)) me = null;
let remote = null,
  stopListen,
  timer,
  online = false;
const modal = $("#modal"),
  page = $("#page");
function toast(s) {
  const el = $("#toast");
  el.textContent = s;
  clearTimeout(timer);
  timer = setTimeout(() => (el.textContent = ""), 3200);
}
function local(reason = "尚未連線") {
  online = false;
  remote = null;
  stopListen?.();
  $("#mode").innerHTML = roomId
    ? `單機模式（${esc(reason)}）<button data-act="retry">重試</button><button data-act="invite">同步設定</button>`
    : '單機模式 <button data-act="invite">設定六人同步</button>';
}
function accept(v) {
  data = v;
  write(roomKey("snow27"), data);
  if (!spinning) render();
}
// Leave headroom below Firestore's 1 MiB document limit.
const fits = (v) => new Blob([JSON.stringify(v)]).size < 880000;
async function change(update) {
  if (remote) {
    try {
      await remote(update);
      return;
    } catch (err) {
      if (err.message === "capacity") return toast("手帳已滿，請先刪減照片");
      local();
      toast("同步中斷，已切換為單機儲存");
    }
  }
  const next = structuredClone(data);
  update(next);
  if (!fits(next)) return toast("手帳已滿，請先刪減照片");
  data = next;
  write(roomKey("snow27-local"), data);
  accept(data);
}
let connecting = false;
async function connect() {
  if (!roomId || !me || online || connecting) return;
  connecting = true;
  $("#mode").textContent = "正在連接六人手帳…";
  try {
    const base = "https://www.gstatic.com/firebasejs/10.14.1/firebase-";
    const [sdk, auth, db] = await Promise.all(
      ["app", "auth", "firestore"].map((k) => import(base + k + ".js")),
    );
    const app = sdk.initializeApp(firebaseConfig),
      account = auth.getAuth(app);
    await account.authStateReady();
    if (!account.currentUser?.isAnonymous) await auth.signInAnonymously(account);
    const ref = db.doc(db.getFirestore(app), "snowTrips", roomId);
    const run = (update) =>
      db.runTransaction(ref.firestore, async (tx) => {
        const snap = await tx.get(ref),
          v = snap.exists() ? snap.data() : structuredClone(seed);
        const addedPark = addShiroiPark(v);
        update?.(v);
        if (!fits(v)) throw Error("capacity");
        if (addedPark || update || !snap.exists()) tx.set(ref, v);
      });
    await run();
    if (!navigator.onLine) return local();
    stopListen = db.onSnapshot(
      ref,
      { includeMetadataChanges: true },
      (snap) => {
        if (snap.metadata.fromCache) {
          if (online) local();
          return;
        }
        if (!snap.exists()) return local();
        online = true;
        remote = run;
        $("#mode").innerHTML =
          '● 六人即時同步 <button data-act="invite">邀請旅伴</button>';
        accept(snap.data());
      },
      () => local("請確認專屬規則"),
    );
  } catch (err) {
    local(
      err.code === "permission-denied"
        ? "請確認連結與專屬規則"
        : err.code?.startsWith("auth/")
          ? "請確認已啟用匿名驗證"
          : "連線失敗",
    );
  } finally {
    connecting = false;
  }
}
window.addEventListener("offline", () => local());
window.addEventListener("online", connect);
window.addEventListener("hashchange", () => {
  if (location.hash.startsWith("#room=")) location.reload();
});
function identity() {
  popup(
    `<div class="welcome">${landscape()}</div><div class="center"><small>HOKKAIDO ・ 2027</small><h2>請問你是哪一位旅伴？</h2>
 <div class="people">${names.map((n, i) => `<button data-act="choose" data-id="${i}" style="--pet:${colors[i]}">${animal(i)}${n}</button>`).join("")}</div><p>選擇你的專屬頭像，隨時都能切換</p></div>`,
    "picker",
  );
}
function member() {
  $("#member").innerHTML = me
    ? `${animal(names.indexOf(me))}${me} ﹀`
    : "選擇旅伴";
}
function popup(html, cls = "") {
  modal.className = cls;
  modal.innerHTML =
    (me
      ? '<button class="close" aria-label="關閉" data-act="close">×</button>'
      : "") + html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
modal.oncancel = (e) => {
  if (!me) e.preventDefault();
};
const options = (arr, v) =>
  arr.map((n) => `<option ${v === n ? "selected" : ""}>${n}</option>`).join("");
const button = (act, label, id = "", cls = "") =>
  `<button class="${cls}" data-act="${act}" data-id="${esc(id)}">${label}</button>`;
const title = (key, label, extra = "") =>
  `<div class="row"><h2>${icon(key)} ${label}</h2>${extra}</div>`;
const date = (d) => `1/${10 + d}（${"日一二三四五"[d]}）`;
const dayNames = days.map((_, i) => "Day " + (i + 1) + " ・ " + date(i));
// Itinerary and shared forms
// Each number selects a tile from the 3 × 7 winter travel photo sheet.
const stops = new Map([
  [
    "桃園機場出發",
    [
      0,
      "六個人的雪國旅行，從桃園機場開始。飛機越過雲層時，試著從舷窗拍下今天的第一張照片。",
      "登機前確認航廈和登機門，把手套、圍巾放在隨身包裡。",
    ],
  ],
  [
    "札幌市區出發",
    [
      1,
      "大通公園像一條長長的綠帶，從札幌電視塔向西延伸。冬天積雪後，市中心也能看見一整片雪白。",
      "出發前確認集合出口，雪天車程多留一點緩衝。",
    ],
  ],
  [
    "旭山動物園",
    [
      2,
      "旭山動物園以展現動物的自然行為聞名。可以走進企鵝館的水下隧道，看企鵝像飛鳥一樣從頭頂掠過。",
      "冬季企鵝散步視積雪和動物狀況安排，抵達後先看當天公告。",
    ],
  ],
  [
    "美瑛聖誕樹",
    [
      3,
      "一棵形似聖誕樹的雲杉，孤零零立在起伏的農田裡。冬天的雪把田埂藏了起來，只留下樹影和丘陵的曲線。",
      "農田是私人土地，請在允許停留的位置拍照，別走進雪地。",
    ],
  ],
  [
    "富良野精靈露台",
    [
      4,
      "森林裡的木棧道串起一間間小木屋，裡頭有木作、玻璃等手工藝品。傍晚暖燈亮起時，雪地會映出淡淡的金色。",
      "木棧道可能結冰，放慢腳步，進店前先確認能否拍照。",
    ],
  ],
  [
    "白鬚瀑布",
    [
      5,
      "地下水從岩壁的縫隙間湧出，分成一縷縷白絲落入美瑛川。從藍河橋往下看，可以一起拍到冰柱和藍綠色河水。",
      "橋上風大，拍照時握緊手機，注意腳下結冰。",
    ],
  ],
  [
    "白金青池",
    [
      6,
      "水中的微粒散射光線，讓青池呈現獨特的藍色。隆冬池面常結冰覆雪，夜間燈光映在枯木和雪面上，景色又完全不同。",
      "點燈時間依季節調整，出發前查詢美瑛町公告。",
    ],
  ],
  [
    "返回札幌市區",
    [
      7,
      "夜裡的札幌，招牌的光映在積雪和路面上。回程可以從車窗留意薄野一帶的霓虹，挑一家暖呼呼的店。",
      "下車前確認手機、相機和手套都帶齊。",
    ],
  ],
  [
    "吃宵夜",
    [
      8,
      "札幌的冬夜很適合一碗熱騰騰的味噌拉麵。想換個口味，也可以找間居酒屋，六個人分著吃幾道烤物。",
      "還沒決定？到宵夜轉盤抽一個，再確認店家的最後點餐時間。",
    ],
  ],
  [
    "登別地獄谷",
    [
      9,
      "地獄谷是火山活動留下的地形，黃褐色岩壁間冒著白煙，空氣裡帶著硫磺味。這裡也是登別溫泉的重要源頭。",
      "沿開放的觀景步道走，冬季部分路段可能封閉。",
    ],
  ],
  [
    "大湯沼",
    [
      10,
      "火山活動形成的熱水沼，灰色水面升起陣陣蒸氣，冷天尤其明顯。周圍的白雪和熱氣形成強烈對比。",
      "冬季通往大湯沼的道路與步道可能封閉，先查公告，封閉時改留在地獄谷。",
    ],
  ],
  [
    "洞爺湖溫泉街",
    [
      11,
      "洞爺湖是火山活動形成的洞爺破火山口湖。沿著溫泉街的湖畔散步，能望見湖心的中島群，晴天還有機會看到羊蹄山。",
      "午餐後挑一段平坦湖岸散步，找個能拍到中島的角度合照。",
    ],
  ],
  [
    "藻岩山夜景",
    [
      12,
      "藻岩山位在札幌市區西南側。從山頂俯瞰，棋盤般的街道連成一片燈海，天色剛暗時還能看見遠山輪廓。",
      "強風可能影響纜車運行，出發前確認營運狀態和末班時間。",
    ],
  ],
  [
    "吃早餐",
    [
      13,
      "在雪地走一整天前，先用熱湯、白飯和烤魚暖暖胃。也可以試試北海道鮮奶或當地麵包。",
      "吃完確認今天的集合時間，記得帶行動電源。",
    ],
  ],
  [
    "前往車站搭 JR",
    [
      14,
      "札幌往小樽的列車沿途會經過海岸線。接近朝里時，窗外的雪地與日本海幾乎連成一片。",
      "從札幌往小樽，面向行進方向的右邊靠海。雪天先確認列車運行狀況。",
    ],
  ],
  [
    "小樽運河",
    [
      15,
      "運河邊的石造倉庫記錄了小樽港過去的繁華。黃昏煤氣燈亮起，暖色倒影和藍色雪景交織在水面上。",
      "從淺草橋往運河方向拍，能把倉庫、河道和路燈一起收進畫面。",
    ],
  ],
  [
    "吉伊卡哇專賣店",
    [
      16,
      "小樽採購時間！從吊飾、玩偶到文具，先找找有沒有北海道限定設計，再對照旅伴的許願清單。",
      "限定品供貨依現場為準，出發前先確認分店地址與營業時間。",
    ],
  ],
  [
    "回飯店",
    [
      17,
      "結束一整天的雪地散步，回房間暖暖身，把今天的戰利品和照片整理好。",
      "擦乾鞋底、晾好手套，替手機和相機充電。",
    ],
  ],
  [
    "北海道神宮",
    [
      18,
      "神宮坐落在札幌圓山的森林裡。從鳥居沿著參道走向神門，兩旁的大樹在雪後格外安靜。",
      "冬季開門時間較晚，決定是否清晨出發前，先查當日開門時間。",
    ],
  ],
  [
    "另一家神社",
    [
      19,
      "這一站留給大家一起選。可以從住宿地點或下一站附近找一座神社，看看不同的鳥居和御守。",
      "決定後點鉛筆，換上神社名稱、照片與介紹。",
    ],
  ],
  [
    "狸小路商店街大採購",
    [
      20,
      "札幌市中心的拱廊商店街，從藥妝、零食到餐廳都找得到。長長的屋頂在雪天也能遮風避雪。",
      "集合時說清楚是幾丁目，買到伴手禮就到許願池打勾。",
    ],
  ],
  [
    "快樂回家",
    [
      0,
      "北海道旅程的最後一站是新千歲機場。國內線航廈有不少甜點和伴手禮商店，時間充裕再去逛逛。",
      "雪天交通容易延誤，先確認班機與報到時間，預留前往國際線的時間。",
    ],
  ],
]);
const flippedStops = new Set();
function postcard({ id, title, time, note, author, photo, description }, i) {
  const [tile, story, tip] = stops.get(title) || [];
  const custom =
    typeof photo === "string" && photo.startsWith("data:image/jpeg;base64,");
  const image = custom
    ? `<img src="${esc(photo)}" alt="">`
    : /白色戀人公園|白い恋人パーク|Shiroi Koibito Park/i.test(title)
      ? `<img src="shiroi-park.webp" alt="白色戀人公園冬季示意圖"><span class="credit">AI 示意圖</span>`
    : tile !== undefined
      ? `<span class="tile" style="background-position:${(tile % 3) * 50}% ${(Math.floor(tile / 3) * 100) / 6}%"></span><span class="credit">AI 示意圖</span>`
      : `<span class="blank">${icon("mountain")} 編輯加入照片</span>`;
  const back = flippedStops.has(id);
  return `<div class="perspective"><button class="print" data-act="flip" data-id="${esc(id)}" aria-pressed="${back}">
 <span class="side front" aria-hidden="${back}">
 <span class="shot">${image}<span class="stamp">${String(i + 1).padStart(2, "0")}${time ? " ・ " + esc(time) : ""}</span></span>
 <span class="caption"><strong>${esc(title)}</strong></span>
 ${note ? "<mark>" + esc(note) + "</mark>" : ""}</span>
 <span class="side reverse" aria-hidden="${!back}"><small>DAY 0${day + 1}　/　旅途筆記</small>
 <strong>${esc(title)}</strong>
 <span>${esc(description || story || note || "點下方鉛筆，寫下這一站的介紹吧。")}</span>
 ${!description && tip ? `<span class="hint">✦ ${esc(tip)}</span>` : ""}
 <small>${author ? esc(author) + " 編輯　" : ""}↻ 看照片</small></span>
 </button>${checkButton(id, i)}</div>`;
}

function schedule() {
  return `<div class="tabs">${days.map((_, i) => button("day", `Day ${i + 1}<span>${date(i)}</span>`, i, day === i ? "active" : "")).join("")}</div>
 ${title("cal", "第" + "一二三四五六"[day] + "天行程", button("passport", "集章護照", "", "album-link") + button("add", "＋ 新增", "", "primary"))}
 <div class="timeline">${
   data.itinerary[day].items
     .map((item, i, a) => {
       const { id, title } = item;
       return `<article class="stop">${postcard(item, i)}
 <div class="tools"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(title)}+北海道">${icon("pin")} 導航</a>
 ${["up", "down", "edit", "del"].map((k, j) => `<button aria-label="${["上移", "下移", "編輯", "刪除"][j]}" data-act="${k}" data-id="${esc(id)}" ${(!j && !i) || (j === 1 && i === a.length - 1) ? "disabled" : ""}>${icon(k)}</button>`).join("")}</div></article>`;
     })
     .join("") || "<p>今天還沒有行程，來安排第一站吧！</p>"
 }</div>`;
}
const field = (label, key, val = "", type = "text", optional = false) =>
  `<label>${label}<input type="${type}" name="${key}" value="${esc(val)}" ${optional ? "" : "required"} ${type === "number" ? 'min="1" max="999"' : 'maxlength="160"'}></label>`;

// Keep small JPEG previews in the trip document. Re-encoding strips EXIF metadata.
async function thumbnail(file) {
  const img = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    for (const edge of [520, 400, 320, 240, 160]) {
      const scale = Math.min(1, edge / Math.max(img.width, img.height));
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const url = canvas.toDataURL("image/jpeg", 0.72);
      if (url.startsWith("data:image/jpeg;base64,") && url.length <= 28000)
        return url;
    }
    throw Error("image too large");
  } finally {
    img.close();
  }
}
const picture = (src) =>
  src?.startsWith("data:image/jpeg;base64,")
    ? `<img class="photo" alt="商品照片" src="${esc(src)}">`
    : "";
function editor(type, id) {
  const gift = data.wishlist.find((x) => x.id === id) || {};

  const d = day,
    item = data.itinerary[d].items.find((x) => x.id === id) || {},
    hotel = data.hotel;
  const wish = type === "wish",
    stay = type === "hotel";
  let photo = (wish ? gift : item).photo || "";
  const photoField = `<label>${wish ? "商品" : "景點"}照片（選填，自動壓縮）<input id="photo" type="file" accept="image/*"></label><div id="preview">${picture(photo)}</div><button id="clearPhoto" type="button" ${photo ? "" : "hidden"}>移除照片</button>`;
  popup(`<h2>${wish ? (id ? "編輯願望" : "新增許願") : stay ? "住宿飯店" : id ? "編輯行程" : "新增行程"}</h2>
 <form id="editor">${
   stay
     ? field("飯店名稱", "name", hotel.name) +
       field("日文地址", "address", hotel.address) +
       field("電話", "phone", hotel.phone, "tel")
     : wish
       ? field("商品名稱", "title", gift.title) +
         `<label>許願人<select name="owner">${options(names, gift.owner || me)}</select></label>` +
         field("預計購買地點 / 備註", "note", gift.note, "text", true) +
         field("數量", "qty", gift.qty || 1, "number") +
         photoField
       : `<p>${dayNames[d]} ・ ${me}</p>` +
         field("地點名稱", "title", item.title) +
         field("時間（選填）", "time", item.time, "time", true) +
         field("備註", "note", item.note, "text", true) +
         `<label>背面介紹（留空使用預設介紹）<textarea name="description" rows="4" maxlength="500" placeholder="${esc(stops.get(item.title)?.[1] || "寫下景點特色、推薦玩法…")}">${esc(item.description)}</textarea></label>` +
         photoField
 }
 <button class="primary">儲存</button></form>`);
  if (!stay) {
    const picker = $("#photo"),
      preview = $("#preview"),
      clear = $("#clearPhoto"),
      save = $("#editor .primary");
    clear.onclick = () => {
      photo = "";
      picker.value = "";
      preview.innerHTML = "";
      clear.hidden = true;
    };
    picker.onchange = async () => {
      const file = picker.files[0];
      if (!file) return;
      save.disabled = picker.disabled = clear.disabled = true;
      preview.textContent = "照片處理中…";
      try {
        photo = await thumbnail(file);
        preview.innerHTML = picture(photo);
        clear.hidden = false;
      } catch {
        picker.value = "";
        preview.innerHTML = picture(photo) + "無法讀取，請改用 JPG 或 PNG。";
      } finally {
        save.disabled = picker.disabled = clear.disabled = false;
      }
    };
  }
  $("#editor").onsubmit = (e) => {
    e.preventDefault();
    const obj = Object.fromEntries(new FormData(e.target));
    for (const input of e.target.querySelectorAll("input[required]"))
      if (!input.value.trim()) return input.focus();
    const key = id || uid(),
      author = me;
    if (!wish && !stay) {
      obj.description = obj.description.trim();
      obj.photo = photo;
      const trial = structuredClone(data),
        list = trial.itinerary[d].items;
      const current = list.find((x) => x.id === id);
      if (current) Object.assign(current, obj);
      else list.push({ ...obj, id: key, author });
      if (!fits(trial)) {
        $("#preview").textContent = "手帳容量不足，請先移除照片。";
        return;
      }
    }
    if (wish) {
      obj.photo = photo;
      if (
        !fits({
          ...data,
          wishlist: [...data.wishlist.filter((x) => x.id !== id), obj],
        })
      ) {
        $("#preview").textContent = "手帳容量不足，請先移除照片或刪減願望。";
        return;
      }
    }
    modal.close();
    change((v) => {
      if (stay) v.hotel = obj;
      else if (wish) {
        if (id) {
          const target = v.wishlist.find((x) => x.id === id);
          if (target) Object.assign(target, obj);
        } else v.wishlist.push({ ...obj, id: key });
      } else {
        const a = v.itinerary[d].items,
          entry = { ...obj, id: key, author };
        if (!id) a.push(entry);
        else {
          const i = a.findIndex((x) => x.id === id);
          if (i >= 0) a[i] = entry;
        }
      }
    });
  };
}
function wishlist() {
  return (
    title(
      "gift",
      "伴手禮許願池",
      button("wish", "＋ 新增許願", "", "primary"),
    ) +
    `<div class="filters"><select aria-label="購買狀態" id="statusFilter">${options(["全部", "未買到", "已買到"], statusFilter)}</select><select aria-label="許願人" id="ownerFilter">${options(["所有旅伴", ...names], ownerFilter)}</select></div>
 <div class="grid">${
   data.wishlist
     .filter(
       (x) =>
         (!names.includes(ownerFilter) || x.owner === ownerFilter) &&
         (!["未買到", "已買到"].includes(statusFilter) ||
           !!x.buyer === (statusFilter === "已買到")),
     )
     .map(
       (x) => `
 <article>${picture(x.photo)}<small>${animal(names.indexOf(x.owner))} ${esc(x.owner)} ・ × ${esc(x.qty)}</small><h3>${esc(x.title)}</h3><p>${esc(x.note)}</p>
 <label><input type="checkbox" data-buy="${esc(x.id)}" ${x.buyer ? "checked" : ""}>${x.buyer ? "✓ 已由 " + esc(x.buyer) + " 購得" : "已買到"}</label><div class="row">${button("wish", "編輯", x.id)}${button("deleteWish", "刪除", x.id)}</div></article>`,
     )
     .join("") || "<p>沒有符合條件的願望</p>"
 }</div>`
  );
}
// Supper wheel
function supper() {
  const a = data.supperOptions,
    r = data.result;
  return (
    title("bowl", "札幌宵夜命運轉盤") +
    `<div class="grid"><article class="center">
 <div class="wheel"><div class="rim"><canvas width="800" height="800"></canvas></div><i></i></div>
 ${button("spin", a.length ? "開始轉動" : "請先新增選項", "", "primary")}
 ${r ? button("result", "上次抽中 ・ " + esc(r.food), "", "last") : ""}</article>
 <article><h3>今晚想吃什麼？</h3><form id="food"><input aria-label="宵夜選項" placeholder="輸入宵夜選項" required maxlength="30"><button>新增</button></form>
 ${a.map((s, i) => `<div class="row option"><span><b style="background:${colors[i % 6]}"></b>${esc(s)}</span>${button("remove", "×", s)}</div>`).join("")}</article></div>`
  );
}
let wheelAngle = 0;
function drawWheel() {
  const winner = data.supperOptions.indexOf(data.result?.food);
  wheelAngle =
    winner < 0 ? 0 : (360 - (winner * 360) / data.supperOptions.length) % 360;
  $("canvas").style.transform = "rotate(" + wheelAngle + "deg)";
  const ctx = $("canvas").getContext("2d"),
    a = data.supperOptions,
    arc = (2 * Math.PI) / a.length;
  ctx.translate(400, 400);
  a.forEach((s, i) => {
    ctx.save();
    ctx.rotate(arc * i - Math.PI / 2);
    ctx.fillStyle = colors[i % 6];
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 398, -arc / 2, arc / 2);
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.font = "bold " + Math.min(31, 1000 / a.length) + "px sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(s, 348, 0, 270);
    ctx.restore();
  });
  a.forEach((_, i) => {
    // A brass peg at each slice boundary passes under the pointer.
    ctx.save();
    ctx.rotate(arc * (i + 0.5) - Math.PI / 2);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(380, 0, 9, 0, Math.PI * 2);
    ctx.fillStyle = "#ffcc53";
    ctx.strokeStyle = ink;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.arc(0, 0, 57, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "white";
  ctx.font = "64px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("❄", 0, 22);
}
function result(r) {
  const now = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  const d = days.findIndex((_, i) => now === "2027-01-" + (10 + i));
  popup(`<div class="confetti" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="left:${i * 5.5}%;background:${colors[i % 6]};animation-delay:${((i * 7) % 13) * 35}ms"></i>`).join("")}</div><div class="center">🎉 ${esc(r.by)} 抽中了<h2>${esc(r.food)}</h2><select aria-label="加入哪一天" id="target">${options(dayNames, dayNames[d < 0 ? day : d])}</select>
 <button class="primary" id="append">一鍵加入今日行程</button></div>`);
  $("#append").onclick = () => {
    const n = $("#target").selectedIndex,
      id = uid(),
      author = me;
    modal.close();
    change((v) =>
      v.itinerary[n].items.push({ title: r.food, note: "宵夜", author, id }),
    );
    day = n;
    switchTab(0);
  };
}
async function spin() {
  const a = data.supperOptions;
  if (spinning || !a.length) return;
  spinning = true;
  const i = Math.floor(Math.random() * a.length),
    r = { food: a[i], by: me };
  page.inert = true;
  const wheel = $("canvas"),
    pin = $(".wheel i"),
    step = 360 / a.length;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Keep the user-triggered spin visible even when decorative motion is off.
  const start = wheelAngle;
  const travel = (reduced ? 360 : 1080) + ((720 - i * step - start) % 360);
  const duration = reduced ? 4800 : 7600;
  const spinButton = $('[data-act="spin"]');
  spinButton.textContent = "轉動中…";
  // Integrate a short acceleration followed by steady friction.
  const ramp = 0.16;
  let last = Math.round(start / step);
  await new Promise((resolve) => {
    let begin;
    function frame(now) {
      begin ??= now;
      const t = Math.min(1, (now - begin) / duration);
      const progress =
        t < ramp ? (t * t) / ramp : 1 - (1 - t) ** 2 / (1 - ramp);
      wheelAngle = start + travel * progress;
      wheel.style.transform = "rotate(" + wheelAngle + "deg)";
      const slot = Math.round(wheelAngle / step);
      if (slot !== last && !reduced) {
        pin.animate?.(
          [
            { transform: "rotate(0deg)" },
            { transform: "rotate(-27deg)" },
            { transform: "rotate(6deg)" },
            { transform: "rotate(0deg)" },
          ],
          { duration: 145 },
        );
        last = slot;
      }
      const current = a[((-slot % a.length) + a.length) % a.length];
      if (spinButton.textContent !== current) spinButton.textContent = current;
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  });
  wheelAngle %= 360;
  await new Promise((done) => setTimeout(done, 500));
  spinButton.textContent = "開始轉動";
  spinning = false;
  page.inert = false;
  change((v) => (v.result = r));
  if (tab === 2 && !modal.open) result(r);
}
// Personal checklist and clothing layers
const packs = {
  證件票券: ["護照", "機票與住宿憑證", "日圓與信用卡", "JR 車票"],
  保暖衣物: ["發熱衣", "毛衣與厚羽絨外套", "毛帽與圍巾", "羊毛襪"],
  雪地裝備: ["防滑雪靴", "冰爪鞋套", "觸控手套", "暖暖包"],
  電子與藥品: ["充電器與行動電源", "相機與備用電池", "網卡", "個人常備藥"],
};
const packItems = () => read("items:" + me, structuredClone(packs));
function packing() {
  const checked = read("pack" + me, []);
  return (
    title("bag", "零下生存穿搭模擬器") +
    `<article><div id="outfit"></div><input aria-label="氣溫" type="range" min="-15" max="22" value="${temp}" id="temp"><div class="row"><small>−15°C 青池夜間</small><small>+22°C 札幌室內</small></div></article>
 ${title("bag", (me || "個人") + " 的打包清單")}<div class="grid">${Object.entries(
   packItems(),
 )
   .map(
     ([k, list]) =>
       `<article><h3>${k}</h3>${list.map((s) => `<div class="row packLine"><label><input type="checkbox" data-pack="${esc(s)}" ${checked.includes(s) ? "checked" : ""}>${esc(s)}</label><button data-act="removePack" data-id="${esc(s)}" aria-label="移除${esc(s)}">×</button></div>`).join("")}<form class="row packForm" data-group="${k}"><input aria-label="新增${k}" maxlength="40" placeholder="新增物品" required><button>＋ 新增</button></form></article>`,
   )
   .join("")}</div>`
  );
}
function outfit() {
  const t = temp,
    coat = t < 8,
    hat = t <= 2,
    ice = t <= -8;
  $("#outfit").innerHTML =
    `<svg viewBox="0 0 180 255" aria-hidden="true"><ellipse fill="#ddecf7" cx="90" cy="238" rx="68" ry="10"/>
 <g stroke="#263b55" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
 <path fill="#53688b" d="M58 158H122L119 224H96L90 181L84 224H61Z"/>
 <path fill="#91624a" d="M84 209V236H48Q43 220 61 220V209ZM96 209V236H132Q137 220 119 220V209Z"/>
 ${ice ? '<path stroke="#f4a529" stroke-width="6" d="M48 235H84M97 235H133M62 222V237M118 222V237"/>' : ""}
 <g fill="${hat ? "#da6064" : "#ffdabd"}"><circle cx="35" cy="160" r="12"/><circle cx="145" cy="160" r="12"/></g>
 <path fill="${coat ? "#ffbc48" : t < 17 ? "#8cb8df" : "#fff4de"}" d="M55 99Q37 104 23 145L47 154L57 134L52 177Q90 186 128 177L123 134L133 154L157 145Q144 99 121 99Z"/>
 ${coat ? '<path stroke="#cd8239" fill="none" d="M58 131H122M56 150H124M55 166H125M90 106V178"/>' : ""}
 <circle fill="#623e35" cx="90" cy="66" r="49"/><path fill="#ffdabd" d="M47 69Q72 71 85 46Q99 68 133 68C140 122 40 122 47 69Z"/>
 <path d="M72 77V81M108 77V81M85 91Q90 96 95 91" fill="none"/><path stroke="#ff9993" stroke-width="6" d="M60 87H66M114 87H120"/>
 ${hat ? '<g fill="#ef7977"><circle cx="90" cy="14" r="12"/><path d="M39 56Q43 18 90 18T141 56Z"/><rect x="35" y="46" width="110" height="16" rx="7"/><path d="M113 110L128 145L110 151L99 115"/><rect x="47" y="103" width="86" height="18" rx="9"/></g>' : ""}</g></svg>
 <div><strong>${t > 0 ? "+" : ""}${t}°C</strong><h3>${t >= 17 ? "室內輕薄上衣" : "發熱衣＋毛衣" + (coat ? "＋厚羽絨外套" : "") + (hat ? "＋毛帽、圍巾、觸控手套" : "") + (ice ? "＋冰爪鞋套" : "")}</h3>
 <p>${hat ? "腳底用足部專用暖暖包，後腰、腹部隔衣貼，避免低溫燙傷。" : "進暖氣房記得減衣，取下暖暖包。"}</p><p>低溫下相機和手機容易掉電，備用電池放內袋保暖。</p></div>`;
}
// Japanese conversation cards
const phrases = [
  ["我們有 6 個人", "6名です", "Rokumei desu"],
  ["請問廁所在哪裡？", "トイレはどこですか？", "Toire wa doko desu ka?"],
  [
    "可以幫我們 6 個人拍張合照嗎？",
    "6人で写真を撮っていただけますか？",
    "Rokunin de shashin o totte itadakemasu ka?",
  ],
  [
    "這附近有推薦的拉麵或居酒屋嗎？",
    "この近くに美味しいラーメン屋か居酒屋はありますか？",
    "Kono chikaku ni oishii rāmen-ya ka izakaya wa arimasu ka?",
  ],
  ["請問可以退稅嗎？", "免税はできますか？", "Menzei wa dekimasu ka?"],
  [
    "請給我熱水 / 去冰",
    "お湯をください / 氷なしでお願いします",
    "Oyu o kudasai / Kōri nashi de onegaishimasu",
  ],
  [
    "請載我們到這個地址",
    "この住所までお願いします",
    "Kono jūsho made onegaishimasu",
  ],
  [
    "請問往札幌的月台在哪裡？",
    "札幌方面のホームはどこですか？",
    "Sapporo hōmen no hōmu wa doko desu ka?",
    "交通",
  ],
  [
    "這班車到小樽嗎？",
    "この電車は小樽に行きますか？",
    "Kono densha wa Otaru ni ikimasu ka?",
    "交通",
  ],
  [
    "我想買六張指定席車票",
    "指定席を6枚お願いします。",
    "Shiteiseki o rokumai onegai shimasu.",
    "交通",
  ],
  ["末班車幾點？", "終電は何時ですか？", "Shūden wa nanji desu ka?", "交通"],
  [
    "因為大雪停駛了嗎？",
    "大雪で運休していますか？",
    "Ōyuki de unkyū shite imasu ka?",
    "交通",
  ],
  [
    "有替代交通方式嗎？",
    "ほかの交通手段はありますか？",
    "Hoka no kōtsū shudan wa arimasu ka?",
    "交通",
  ],
  [
    "請幫我們叫兩台計程車",
    "タクシーを2台呼んでください。",
    "Takushī o nidai yonde kudasai.",
    "交通",
  ],
  [
    "要去哪裡搭新千歲機場巴士？",
    "新千歳空港行きのバス乗り場はどこですか？",
    "Shin-Chitose Kūkō yuki no basu noriba wa doko desu ka?",
    "交通",
  ],
  [
    "需要等多久？",
    "どのくらい待ちますか？",
    "Dono kurai machimasu ka?",
    "用餐",
  ],
  [
    "有中文菜單嗎？",
    "中国語のメニューはありますか？",
    "Chūgokugo no menyū wa arimasu ka?",
    "用餐",
  ],
  ["請給我一份這個", "これを一つください。", "Kore o hitotsu kudasai.", "用餐"],
  [
    "我對蝦蟹過敏",
    "エビとカニにアレルギーがあります。",
    "Ebi to kani ni arerugī ga arimasu.",
    "用餐",
  ],
  [
    "請不要加生食",
    "生ものは入れないでください。",
    "Namamono wa irenaide kudasai.",
    "用餐",
  ],
  [
    "可以分開結帳嗎？",
    "別々に払えますか？",
    "Betsubetsu ni haraemasu ka?",
    "用餐",
  ],
  [
    "照片裡的商品有貨嗎？",
    "写真の商品は在庫がありますか？",
    "Shashin no shōhin wa zaiko ga arimasu ka?",
    "購物",
  ],
  [
    "有北海道限定款嗎？",
    "北海道限定の商品はありますか？",
    "Hokkaidō gentei no shōhin wa arimasu ka?",
    "購物",
  ],
  ["可以刷卡嗎？", "カードは使えますか？", "Kādo wa tsukaemasu ka?", "購物"],
  [
    "可以試穿嗎？",
    "試着してもいいですか？",
    "Shichaku shite mo ii desu ka?",
    "購物",
  ],
  [
    "賞味期限到哪一天？",
    "賞味期限はいつまでですか？",
    "Shōmi kigen wa itsu made desu ka?",
    "購物",
  ],
  [
    "我要辦理入住",
    "チェックインをお願いします。",
    "Chekku in o onegai shimasu.",
    "住宿",
  ],
  [
    "可以寄放行李嗎？",
    "荷物を預かっていただけますか？",
    "Nimotsu o azukatte itadakemasu ka?",
    "住宿",
  ],
  [
    "溫泉開放到幾點？",
    "温泉は何時までですか？",
    "Onsen wa nanji made desu ka?",
    "住宿",
  ],
  [
    "房間暖氣沒作用",
    "部屋の暖房が効きません。",
    "Heya no danbō ga kikimasen.",
    "住宿",
  ],
  [
    "可以把行李寄到機場嗎？",
    "空港まで荷物を送れますか？",
    "Kūkō made nimotsu o okuremasu ka?",
    "住宿",
  ],
  [
    "哪裡可以買防滑鞋套？",
    "靴用の滑り止めはどこで買えますか？",
    "Kutsu yō no suberidome wa doko de kaemasu ka?",
    "雪地",
  ],
  [
    "這條路封閉了嗎？",
    "この道は通行止めですか？",
    "Kono michi wa tsūkōdome desu ka?",
    "雪地",
  ],
  [
    "青池點燈幾點開始？",
    "青い池のライトアップは何時からですか？",
    "Aoi Ike no raito appu wa nanji kara desu ka?",
    "雪地",
  ],
  [
    "附近有可以取暖的地方嗎？",
    "近くに暖まれる場所はありますか？",
    "Chikaku ni atatamareru basho wa arimasu ka?",
    "雪地",
  ],
  [
    "請叫救護車！",
    "救急車を呼んでください！",
    "Kyūkyūsha o yonde kudasai!",
    "急難",
  ],
  [
    "請幫我報警！",
    "警察を呼んでください！",
    "Keisatsu o yonde kudasai!",
    "急難",
  ],
  [
    "我滑倒受傷了",
    "滑ってけがをしました。",
    "Subette kega o shimashita.",
    "急難",
  ],
  [
    "我把護照弄丟了",
    "パスポートをなくしました。",
    "Pasupōto o nakushimashita.",
    "急難",
  ],
  [
    "最近的醫院在哪裡？",
    "一番近い病院はどこですか？",
    "Ichiban chikai byōin wa doko desu ka?",
    "急難",
  ],
  [
    "可以請中文口譯協助嗎？",
    "中国語の通訳をお願いできますか？",
    "Chūgokugo no tsūyaku o onegai dekimasu ka?",
    "急難",
  ],
];
let category = "全部";
const categories = [
  "全部",
  "常用",
  "急難",
  "交通",
  "用餐",
  "購物",
  "住宿",
  "雪地",
];
function help() {
  const h = data.hotel;
  return (
    title("help", "緊急聯絡") +
    `<div class="phones"><a href="tel:110">報警 110</a><a href="tel:119">救護車 119</a><a href="tel:+818010097179">駐日代表處 080-1009-7179</a></div>
 <p>急難救助電話請於出發前至 <a href="https://www.roc-taiwan.org/jp/" target="_blank" rel="noopener">駐日代表處官網</a> 再確認。</p>
 <article>${title("pin", "住宿飯店", button("hotel", "編輯"))}${h.name ? `<h3>${esc(h.name)}</h3><p>${esc(h.address)} ・ ${esc(h.phone)}</p>${button("copy", "複製飯店資訊")}` : "尚未填寫住宿資訊"}</article>
 ${title("help", "日文指路卡")}<div class="categories">${categories.map((c) => button("category", c, c, c === category ? "selected" : "")).join("")}</div><div class="grid">${phrases.map(([cn, jp, rom, group = "常用"], i) => (category !== "全部" && category !== group ? "" : button("phrase", `${cn}<h3 lang="ja">${jp}</h3><small>${rom}</small>`, i, "phrase"))).join("")}</div>`
  );
}
// Small animated scenes above each section.
const scenes = [
  "",
  '<path class="steam" d="M88 41q-8 -6 0 -13t0 -13M102 44q-8 -6 0 -13t0 -13M116 41q-8 -6 0 -13t0 -13" stroke="#7299bc" fill="none"/><ellipse cx="102" cy="54" rx="35" ry="8" fill="#ffcd67"/><path fill="#ff8f83" d="M67 54Q102 64 137 54Q132 82 102 82T67 54"/><path d="M110 52l26 -29M114 53l27 -22"/>',
  '<g class="cart"><path fill="#fff" d="M63 22h10l12 42h44l11 -32H76"/><path fill="#ff91a6" d="M87 47h42v16H87zM85 40h46v8H85z"/><path d="M108 63V40C81 17 82 46 108 40C133 18 134 46 108 40" fill="#ffcf63"/><circle cx="90" cy="73" r="6" fill="#6182a0"/><circle cx="125" cy="73" r="6" fill="#6182a0"/></g>',
  '<g class="scarf"><path d="M49 60Q90 79 114 44L139 57Q97 97 49 74Z" fill="#fc8d92"/><path d="M114 44l8 -9m0 14l9 -9m0 13l9 -8"/></g><text x="107" y="33" fill="#5998ce" stroke="none" font-size="30">❄</text>',
  '<g class="hello"><path fill="white" d="M85 10h51q9 0 9 10v26q0 9 -9 9H96L76 67l5 -13q-6 -3 -6 -9V20q0 -10 10 -10Z"/><text x="79" y="41" font-size="20" stroke="none" fill="#1d3557">どうぞ</text></g>',
  '<path fill="#fff0c9" d="M70 41L116 14L144 41V70H70Z"/><path fill="#ff9bae" d="M70 41H144V51H70Z"/><path fill="white" d="M70 59H144V66H70Z"/><circle fill="#ff697e" cx="108" cy="24" r="11"/><path d="M109 14q3-10 14-8" fill="none"/>',
];
function vignette(i) {
  if (!i) return "";
  const face = animal([0, 2, 5, 4, 3, 1][i]).replace(
    'class="pet"',
    'x="0" y="6" width="80" height="80"',
  );
  return `<svg aria-hidden="true" class="vignette scene${i}" viewBox="0 0 155 90"><ellipse cx="73" cy="79" rx="68" ry="6" fill="#afd8f0" opacity=".5"/><g class="friend">${face}</g><g stroke="#1d3557" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${scenes[i]}</g></svg>`;
}

// Japan has no daylight saving time.
function applyTheme() {
  const hour = (new Date().getUTCHours() + 9) % 24,
    mode = $("#theme").value;
  document.documentElement.classList.toggle(
    "night",
    mode === "夜晚" || (mode === "自動" && (hour >= 18 || hour < 6)),
  );
}
const cities = {
  札幌: [43.062, 141.354],
  旭川: [43.77, 142.365],
  美瑛: [43.59, 142.47],
  富良野: [43.34, 142.38],
  登別: [42.41, 141.11],
  洞爺湖: [42.56, 140.82],
  小樽: [43.19, 140.99],
  千歲: [42.82, 141.65],
};
function condition(code) {
  if (code === 0) return "☀️ 晴朗";
  if (code <= 3) return "☁️ 多雲";
  if (code <= 48) return "🌫️ 霧";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return "❄️ 降雪";
  if (code >= 95) return "⛈️ 雷雨";
  return "🌧️ 降雨";
}
let weatherRequest;
async function weather() {
  const city = $("#city").value,
    [latitude, longitude] = cities[city],
    key = "weather:" + city;
  weatherRequest?.abort();
  const request = (weatherRequest = new AbortController());
  const timer = setTimeout(() => request.abort(), 10000);
  const show = (v, label) =>
    ($("#conditions").textContent = v
      ? `${condition(v.weather_code)} ${v.temperature_2m}°C ｜體感 ${v.apparent_temperature}°C ・ ${v.time.replace("T", " ").slice(5)} 日本時間${label}`
      : label);
  const previous = read(key, null);
  show(previous, " 更新中…");
  try {
    const params = new URLSearchParams({
      latitude,
      longitude,
      current: "temperature_2m,apparent_temperature,weather_code",
      timezone: "Asia/Tokyo",
    });
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?" + params,
      { signal: request.signal },
    );
    if (!res.ok) throw Error();
    const { current: v } = await res.json();
    if (
      !v ||
      ![v.temperature_2m, v.apparent_temperature, v.weather_code].every(
        Number.isFinite,
      ) ||
      typeof v.time !== "string"
    )
      throw Error();
    if (request === weatherRequest) {
      write(key, v);
      show(v, "");
    }
  } catch {
    if (request === weatherRequest)
      show(previous, previous ? "（上次資料）" : "暫時無法更新天氣，請重試");
  } finally {
    clearTimeout(timer);
  }
}
function initTools() {
  $("#theme").innerHTML = options(
    ["自動", "白天", "夜晚"],
    read("theme", "自動"),
  );
  $("#theme").onchange = (e) => {
    write("theme", e.target.value);
    applyTheme();
  };
  applyTheme();
  setInterval(applyTheme, 60000);
  $("#city").innerHTML = options(Object.keys(cities), read("city", "札幌"));
  $("#city").onchange = (e) => {
    write("city", e.target.value);
    weather();
  };
  $("#refresh").onclick = weather;
  weather();
  setInterval(weather, 900000);
  window.addEventListener("online", weather);
}

// Navigation and delegated controls
const views = [schedule, dining, supper, wishlist, packing, help];
function render() {
  const draft = $("#food input")?.value,
    focus = document.activeElement === $("#food input");
  page.innerHTML = views[tab]();
  if (tab)
    page
      .querySelector(".row h2")
      .insertAdjacentHTML("beforeend", vignette(tab === 1 ? 5 : tab - 1));
  if (tab === 0) {
    drawDay();
    const tabs = $(".tabs"),
      active = $(".active");
    tabs.scrollLeft =
      active.offsetLeft - (tabs.clientWidth - active.clientWidth) / 2;
  }
  if (tab === 2) {
    drawWheel();
    if (draft) $("#food input").value = draft;
    if (focus) $("#food input").focus();
  }
  if (tab === 4) outfit();
}
function switchTab(i) {
  tab = i;
  $("nav").innerHTML = [
    "行程手帳",
    "美食選擇",
    "宵夜轉盤",
    "許願池",
    "穿搭打包",
    "救命日文",
  ]
    .map((s, j) =>
      button(
        "tab",
        icon(["book", "dining", "bowl", "gift", "bag", "help"][j]) + s,
        j,
        j === tab ? "current" : "",
      ),
    )
    .join("");
  $("#hero").hidden = tab !== 0;
  $(".forecast").hidden = tab !== 0;
  render();
  window.scrollTo(0, 0);
}
document.onclick = async (e) => {
  const btn = e.target.closest("[data-act]") ||
    (!e.target.closest("a, button") && e.target.closest(".shopCard")?.querySelector(".shopFlip"));
  if (!btn) return;
  const { act, id } = btn.dataset,
    d = day;
  switch (act) {
    case "identity":
      identity();
      break;
    case "choose":
      me = names[+id];
      write(roomKey("traveler"), me);
      member();
      modal.close();
      if (!spinning) render();
      connect();
      break;
    case "close":
      modal.close();
      break;
    case "retry":
      connect();
      break;
    case "invite":
      showInvite();
      break;
    case "mealView":
      showDiningPlan = !showDiningPlan;
      render();
      break;
    case "mealAdd": {
      const assigned = data.diningDays?.[id];
      if (assigned === undefined) chooseDiningDay(id);
      else await scheduleMeal(id, assigned, undefined);
      break;
    }
    case "scheduleMeal":
      modal.close();
      await scheduleMeal(modal.dataset.shop, undefined, +id);
      break;
    case "dineFilter":
      diningFilter = id;
      render();
      break;
    case "flipShop":
      flipShop(btn);
      break;
    case "dineVote":
      await voteDining(id);
      break;
    case "tab":
      if (!spinning) switchTab(+id);
      break;
    case "checkin":
      checkIn(id, btn);
      break;
    case "passport":
      passport(me);
      break;
    case "viewStamps":
      passport(id);
      break;
    case "visitStop": {
      const d = data.itinerary.findIndex((group) =>
        group.items.some((x) => x.id === id),
      );
      if (d < 0) return toast("行程已變更");
      modal.close();
      day = d;
      flippedStops.delete(id);
      render();
      Array.from(document.querySelectorAll(".print"))
        .find((el) => el.dataset.id === id)
        ?.scrollIntoView({ block: "center" });
      break;
    }
    case "flip": {
      const reverse = !flippedStops.has(id);
      if (reverse) flippedStops.add(id);
      else flippedStops.delete(id);
      btn.setAttribute("aria-pressed", reverse);
      btn.querySelector(".front").setAttribute("aria-hidden", reverse);
      btn.querySelector(".reverse").setAttribute("aria-hidden", !reverse);
      break;
    }
    case "day": {
      const scrolled = page.getBoundingClientRect().top < 0;
      day = +id;
      render();
      if (scrolled) page.scrollIntoView({ block: "start" });
      break;
    }
    case "deleteWish":
      if (confirm("確定刪除這個願望和照片？"))
        change((v) => (v.wishlist = v.wishlist.filter((x) => x.id !== id)));
      break;
    case "removePack": {
      const items = packItems();
      if (!confirm("從你的清單移除「" + id + "」？")) break;
      for (const group in items)
        items[group] = items[group].filter((s) => s !== id);
      write("items:" + me, items);
      write(
        "pack" + me,
        read("pack" + me, []).filter((s) => s !== id),
      );
      render();
      break;
    }
    case "wish":
    case "hotel":
    case "add":
    case "edit":
      editor(act, id);
      break;
    case "del":
    case "up":
    case "down":
      if (
        act === "del" &&
        !confirm("確定刪除這個行程及所有旅伴在這一站的郵戳？")
      )
        return;
      change((v) => {
        const a = v.itinerary[d].items,
          i = a.findIndex((x) => x.id === id),
          j = i + (act === "up" ? -1 : 1);
        if (i < 0) return;
        if (act === "del") {
          a.splice(i, 1);
          for (const n of names) if (v.visits?.[n]) delete v.visits[n][id];
        } else if (a[j]) [a[i], a[j]] = [a[j], a[i]];
      });
      break;
    case "spin":
      spin();
      break;
    case "result":
      result(data.result);
      break;
    case "remove":
      change(
        (v) => (v.supperOptions = v.supperOptions.filter((s) => s !== id)),
      );
      break;
    case "category":
      category = id;
      render();
      $(".categories").scrollIntoView({ block: "start" });
      break;
    case "phrase": {
      const [cn, jp, rom] = phrases[id];
      popup(
        `<div>${cn}<h1 lang="ja">${jp}</h1>${id === "6" ? "<h2>" + esc(data.hotel.address) + "</h2>" : ""}${rom}</div>`,
        "full",
      );
      break;
    }
    case "copy": {
      const { name, address, phone } = data.hotel,
        s = [name, address, phone].join("\n");
      try {
        await navigator.clipboard.writeText(s);
        toast("已複製飯店資訊");
      } catch {
        popup("<h2>長按複製</h2><pre>" + esc(s) + "</pre>");
      }
    }
  }
};
page.onsubmit = (e) => {
  e.preventDefault();
  if (e.target.matches(".packForm")) {
    const items = packItems(),
      s = e.target.querySelector("input").value.trim();
    if (!s || Object.values(items).flat().includes(s))
      return toast("請輸入尚未加入的物品");
    items[e.target.dataset.group].push(s);
    write("items:" + me, items);
    render();
    return;
  }
  const input = $("#food input"),
    s = input.value.trim();
  if (!s || data.supperOptions.includes(s)) return toast("請輸入新的選項");
  input.value = "";
  change((v) => {
    if (!v.supperOptions.includes(s)) v.supperOptions.push(s);
  });
};
page.oninput = (e) => {
  if (e.target.id === "temp") {
    temp = +e.target.value;
    outfit();
  }
};
page.onchange = (e) => {
  const { id, value, dataset, checked } = e.target;
  if (id === "diningArea") {
    diningArea = value;
    render();
  }
  if (id === "statusFilter") {
    statusFilter = value;
    render();
  }
  if (id === "ownerFilter") {
    ownerFilter = value;
    render();
  }
  if (dataset.buy) {
    const buyer = checked ? me : "";
    change((v) => {
      const x = v.wishlist.find((w) => w.id === dataset.buy);
      if (x) x.buyer = buyer;
    });
  }
  if (dataset.pack)
    write(
      "pack" + me,
      Array.from(
        document.querySelectorAll("[data-pack]:checked"),
        (x) => x.dataset.pack,
      ),
    );
};
$("#brand").innerHTML = icon("mountain") + " 雪國手帳";
$("#hero").innerHTML =
  landscape() +
  `<div class="sparkles" aria-hidden="true"><b>✦</b><b>✦</b><b>✦</b></div><div class="intro"><small>✦ &nbsp; H O K K A I D O &nbsp; • &nbsp; 2027</small><h1>北海道<span class="break"></span>六人雪國手帳</h1><span>${icon("cal")} 2027.01.10 — 01.15</span></div>`;
// Keep the welcome illustration still. The itinerary scene can be paused independently.
const sceneControl = document.createElement("button");
sceneControl.className = "scene-control";
$("#hero").append(sceneControl);
function setSceneMotion(play) {
  $("#hero").classList.toggle("still", !play);
  sceneControl.setAttribute(
    "aria-label",
    play ? "暫停雪景動畫" : "播放雪景動畫",
  );
  sceneControl.innerHTML = play ? "Ⅱ" : "▶";
}
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
setSceneMotion(!motionPreference.matches);
motionPreference.addEventListener("change", (e) => setSceneMotion(!e.matches));
sceneControl.onclick = () =>
  setSceneMotion($("#hero").classList.contains("still"));
$("#snow").innerHTML = Array.from(
  { length: 42 },
  () =>
    `<i style="left:${Math.random() * 100}%;animation-duration:${7 + Math.random() * 12}s;animation-delay:-${Math.random() * 20}s"></i>`,
).join("");
const narrow = matchMedia("(max-width: 520px)");
function cropHero() {
  $("#hero svg").setAttribute(
    "viewBox",
    narrow.matches ? "486 0 508 260" : "0 0 1100 260",
  );
}
narrow.addEventListener("change", cropHero);
cropHero();
if (addShiroiPark(data) && read(roomKey("snow27-local"), null)) {
  write(roomKey("snow27-local"), data);
}
write(roomKey("snow27"), data);
local();
member();
initTools();
switchTab(0);
if (!me) identity();
connect();

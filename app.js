// Firebase 控制台 → 專案設定 → 網頁應用程式，將設定物件貼入下方。
// 開啟 Google 登入，加入 Pages 網域，Firestore 規則只授權六位 UID 讀寫 trips/hokkaido_2027。
// 動物頭像僅用來署名，不能取代帳號驗證。
const firebaseConfig = {/* TODO: 貼上你的 Firebase Config */};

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
function animal(i) {
  const ears = [
    '<circle cx="17" cy="21" r="9"/><circle cx="47" cy="21" r="9"/>',
    '<circle cx="18" cy="20" r="7"/><circle cx="46" cy="20" r="7"/>',
    "",
    "",
    '<ellipse cx="23" cy="19" rx="6" ry="16"/><ellipse cx="41" cy="19" rx="6" ry="16"/>',
    '<path d="M11 34L10 8L30 22M53 34L54 8L34 22"/>',
  ][i];
  return `<svg viewBox="0 0 64 64" class="pet" aria-hidden="true"><g stroke="#243953" stroke-linejoin="round" stroke-width="2.2" fill="${["#fffefa", "#ffedcf", "#344f69", "#ebf6fa", "#fffafa", "#f7a154"][i]}">${ears}<path d="M9 40C9 8 55 8 55 40C55 62 9 62 9 40Z"/><g stroke="none">${[1, 2, 5].includes(i) ? '<path fill="white" d="M11 40Q14 21 32 33Q50 21 53 40C53 60 11 60 11 40"/>' : ""}<g fill="#ffa39e"><ellipse cx="18" cy="43" rx="4" ry="2.5"/><ellipse cx="46" cy="43" rx="4" ry="2.5"/></g><g fill="#172d43"><ellipse cx="23" cy="37" rx="2.2" ry="3"/><ellipse cx="41" cy="37" rx="2.2" ry="3"/>${i === 2 ? '<path fill="#ffb703" d="M26 41L32 37L38 41L32 45Z"/>' : '<ellipse cx="32" cy="41" rx="3.3" ry="2.3"/><path stroke="#243953" stroke-width="1.6" fill="none" d="M27 45Q30 48 32 42Q34 48 37 45"/>'}</g></g>${i === 3 ? '<path d="M17 44L6 42M17 47L6 49M47 44L58 42M47 47L58 49"/>' : ""}</g></svg>`;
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
 <path fill="url(#sky)" d="M0 0H1100V260H0Z"/><circle cx="915" cy="66" r="36" fill="#ffe49b"/>
 <path fill="white" opacity=".78" d="M480 74Q496 54 523 60Q558 13 595 61Q629 53 653 74ZM965 40Q983 15 1007 27Q1035 -14 1074 29L1100 40Z"/>
 <path fill="#87b9db" d="M0 145L212 62L385 145L535 98L598 121L742 32L808 80L832 68L961 138L1100 75V260H0Z"/>
 <path fill="#fff" d="M598 121L742 32L808 80L832 68L904 107L838 88L821 105L756 66L778 110L728 76L691 111L700 81Z"/>
 <path fill="#639bb9" d="M742 32L808 80L832 68L961 138L818 125L772 90L811 103Z"/>
 ${grove}<path fill="#e0f2fc" d="M0 152Q225 117 556 172T1100 130V260H0Z"/>
 <use href="#house" transform="translate(627 187) scale(.72)"/><use href="#house" transform="translate(544 190) scale(.48)"/>
 <use href="#fir" transform="translate(1050 198) scale(1.6)"/><use href="#fir" transform="translate(992 204)"/>
 <path fill="#fff" d="M0 176Q260 215 520 191T913 197Q1023 214 1100 170V260H0Z"/>
 <path d="M0 238Q260 273 602 218T1100 232" fill="none" stroke="#e3f3ff" stroke-width="20"/>
 <ellipse fill="#c6e5f6" cx="859" cy="231" rx="125" ry="11"/>
 <g stroke="#243953" stroke-width="4" fill="#fffefa"><ellipse cx="875" cy="187" rx="50" ry="47"/><ellipse cx="847" cy="222" rx="20" ry="14"/><ellipse cx="903" cy="222" rx="20" ry="14"/><path fill="#ff7773" d="M837 148Q883 158 916 146Q933 170 886 172L904 207L879 212L866 172Q824 171 837 148Z"/></g>
 <g transform="translate(789 18) scale(2.7)">${animal(0).replace('class="pet"', 'width="64" height="64"')}</g>
 <ellipse cx="775" cy="200" rx="30" ry="34" fill="#344f69"/><ellipse cx="775" cy="206" rx="21" ry="24" fill="white"/>
 <g transform="translate(728 113) scale(1.46)">${animal(2).replace('class="pet"', 'width="64" height="64"')}</g>
 <path stroke="#ffb703" stroke-width="9" stroke-linecap="round" d="M755 192Q775 199 795 192M756 232H766M784 232H794"/>
 ${Array.from({ length: 85 }, (_, i) => `<circle fill="white" cx="${(i * 137) % 1100}" cy="${(i * i * 29) % 185}" r="${1 + (i % 3)}"/>`).join("")}</svg>`;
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
let me = read("traveler", null),
  data = read("snow27-local", read("snow27", structuredClone(seed))),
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
  login,
  online = false;
const modal = $("#modal"),
  page = $("#page");
function toast(s) {
  const el = $("#toast");
  el.textContent = s;
  clearTimeout(timer);
  timer = setTimeout(() => (el.textContent = ""), 3200);
}
function local() {
  online = false;
  remote = null;
  stopListen?.();
  $("#mode").innerHTML =
    (login
      ? "單機預覽模式（本機變更不會上傳）"
      : "單機預覽模式（填入 Firebase 即可六人同步）") +
    (login ? ' <button data-act="login">登入同步</button>' : "");
}
function accept(v) {
  data = v;
  write("snow27", data);
  if (!spinning) render();
}
async function change(update) {
  if (remote) {
    try {
      await remote(update);
      return;
    } catch {
      local();
      toast("同步中斷，已切換為單機儲存");
    }
  }
  update(data);
  write("snow27-local", data);
  accept(data);
}
async function connect() {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) return;
  try {
    const base = "https://www.gstatic.com/firebasejs/10.14.1/firebase-";
    const [sdk, auth, db] = await Promise.all(
      ["app", "auth", "firestore"].map((k) => import(base + k + ".js")),
    );
    const app = sdk.initializeApp(firebaseConfig),
      account = auth.getAuth(app);
    const ref = db.doc(db.getFirestore(app), "trips", "hokkaido_2027");
    let revision = 0;
    login = () =>
      account.currentUser
        ? subscribe(account.currentUser)
        : auth
            .signInWithPopup(account, new auth.GoogleAuthProvider())
            .catch(() => toast("登入失敗，請確認授權網域"));
    async function subscribe(user) {
      const current = ++revision;
      local();
      if (!user) {
        const draft = read("snow27-local", null);
        if (draft) accept(draft);
        return;
      }

      const run = (update) =>
        db.runTransaction(ref.firestore, async (tx) => {
          const snap = await tx.get(ref),
            v = snap.exists() ? snap.data() : structuredClone(seed);
          update?.(v);
          if (update || !snap.exists()) tx.set(ref, v);
        });
      try {
        await run();
        if (current !== revision) return;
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
              '● 六人即時同步 <button data-act="logout">登出</button>';
            accept(snap.data());
          },
          local,
        );
      } catch {
        if (current === revision) {
          local();
          toast("請確認網路與 Firestore 權限");
        }
      }
    }
    auth.onAuthStateChanged(account, subscribe);
    window.addEventListener("offline", () => {
      revision++;
      local();
    });
    window.logoutTrip = () => auth.signOut(account);
  } catch {
    local();
  }
}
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
function schedule() {
  return `<div class="tabs">${days.map((_, i) => button("day", `Day ${i + 1}<span>${date(i)}</span>`, i, day === i ? "active" : "")).join("")}</div>
 ${title("cal", "第" + "一二三四五六"[day] + "天行程", button("add", "＋ 新增行程", "", "primary"))}
 <div class="timeline">${
   data.itinerary[day].items
     .map(
       ({ id, title, time, note, author }, i, a) => `
 <article class="stop"><b class="number">${i + 1}</b><div class="details">${time ? "<small>" + esc(time) + "</small>" : ""}<h3>${esc(title)}</h3>
 ${note ? "<mark>" + esc(note) + "</mark>" : ""}${author ? "<p>" + esc(author) + " 編輯</p>" : ""}</div>
 <div class="tools"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(title)}+北海道">${icon("pin")} 導航</a>
 ${["up", "down", "edit", "del"].map((k, j) => `<button aria-label="${["上移", "下移", "編輯", "刪除"][j]}" data-act="${k}" data-id="${esc(id)}" ${(!j && !i) || (j === 1 && i === a.length - 1) ? "disabled" : ""}>${icon(k)}</button>`).join("")}</div></article>`,
     )
     .join("") || "<p>今天還沒有行程，來安排第一站吧！</p>"
 }</div>`;
}
const field = (label, key, val = "", type = "text", optional = false) =>
  `<label>${label}<input type="${type}" name="${key}" value="${esc(val)}" ${optional ? "" : "required"} ${type === "number" ? 'min="1" max="999"' : 'maxlength="160"'}></label>`;
function editor(type, id) {
  const d = day,
    item = data.itinerary[d].items.find((x) => x.id === id) || {},
    hotel = data.hotel;
  const wish = type === "wish",
    stay = type === "hotel";
  popup(`<h2>${wish ? "新增許願" : stay ? "住宿飯店" : id ? "編輯行程" : "新增行程"}</h2>
 <form id="editor">${
   stay
     ? field("飯店名稱", "name", hotel.name) +
       field("日文地址", "address", hotel.address) +
       field("電話", "phone", hotel.phone, "tel")
     : wish
       ? field("商品名稱", "title") +
         `<label>許願人<select name="owner">${options(names, me)}</select></label>` +
         field("預計購買地點 / 備註", "note", "", "text", true) +
         field("數量", "qty", 1, "number")
       : `<p>${dayNames[d]} ・ ${me}</p>` +
         field("地點名稱", "title", item.title) +
         field("時間（選填）", "time", item.time, "time", true) +
         field("備註", "note", item.note, "text", true)
 }
 <button class="primary">儲存</button></form>`);
  $("#editor").onsubmit = (e) => {
    e.preventDefault();
    const obj = Object.fromEntries(new FormData(e.target));
    for (const input of e.target.querySelectorAll("input[required]"))
      if (!input.value.trim()) return input.focus();
    const key = id || uid(),
      author = me;
    modal.close();
    change((v) => {
      if (stay) v.hotel = obj;
      else if (wish) v.wishlist.push({ ...obj, id: key });
      else {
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
 <article><small>${animal(names.indexOf(x.owner))} ${esc(x.owner)} ・ × ${esc(x.qty)}</small><h3>${esc(x.title)}</h3><p>${esc(x.note)}</p>
 <label><input type="checkbox" data-buy="${esc(x.id)}" ${x.buyer ? "checked" : ""}>${x.buyer ? "✓ 已由 " + esc(x.buyer) + " 購得" : "已買到"}</label></article>`,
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
 <div class="wheel"><canvas width="800" height="800"></canvas><i></i></div>
 ${button("spin", a.length ? "開始轉動" : "請先新增選項", "", "primary")}
 ${r ? button("result", "上次抽中 ・ " + esc(r.food), "", "last") : ""}</article>
 <article><h3>今晚想吃什麼？</h3><form id="food"><input aria-label="宵夜選項" placeholder="輸入宵夜選項" required maxlength="30"><button>新增</button></form>
 ${a.map((s, i) => `<div class="row option"><span><b style="background:${colors[i % 6]}"></b>${esc(s)}</span>${button("remove", "×", s)}</div>`).join("")}</article></div>`
  );
}
function drawWheel() {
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
    ctx.fillText(s, 375, 0, 290);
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
  popup(`<div class="center">🎉 ${esc(r.by)} 抽中了<h2>${esc(r.food)}</h2><select aria-label="加入哪一天" id="target">${options(dayNames, dayNames[d < 0 ? day : d])}</select>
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
  $(".wheel").classList.add("turn");
  page.inert = true;
  await $("canvas").animate(
    [
      { transform: "rotate(0deg)" },
      { transform: "rotate(" + (1800 - (i * 360) / a.length) + "deg)" },
    ],
    {
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 50
        : 3800,
      easing: "cubic-bezier(.16,.64,.12,1)",
      fill: "forwards",
    },
  ).finished;
  spinning = false;
  page.inert = false;
  change((v) => (v.result = r));
  if (tab === 1 && !modal.open) result(r);
}
// Personal checklist and clothing layers
const packs = {
  證件票券: ["護照", "機票與住宿憑證", "日圓與信用卡", "JR 車票"],
  保暖衣物: ["發熱衣", "毛衣與厚羽絨外套", "毛帽與圍巾", "羊毛襪"],
  雪地裝備: ["防滑雪靴", "冰爪鞋套", "觸控手套", "暖暖包"],
  電子與藥品: ["充電器與行動電源", "相機與備用電池", "網卡", "個人常備藥"],
};
function packing() {
  const checked = read("pack" + me, []);
  return (
    title("bag", "零下生存穿搭模擬器") +
    `<article><div id="outfit"></div><input aria-label="氣溫" type="range" min="-15" max="22" value="${temp}" id="temp"><div class="row"><small>−15°C 青池夜間</small><small>+22°C 札幌室內</small></div></article>
 ${title("bag", (me || "個人") + " 的打包清單")}<div class="grid">${Object.entries(
   packs,
 )
   .map(
     ([k, list]) =>
       `<article><h3>${k}</h3>${list.map((s) => `<label><input type="checkbox" data-pack="${s}" ${checked.includes(s) ? "checked" : ""}>${s}</label>`).join("")}</article>`,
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
];
function help() {
  const h = data.hotel;
  return (
    title("help", "緊急聯絡") +
    `<div class="phones"><a href="tel:110">報警 110</a><a href="tel:119">救護車 119</a><a href="tel:+818010097179">駐日代表處 080-1009-7179</a></div>
 <p>急難救助電話請於出發前至 <a href="https://www.roc-taiwan.org/jp/" target="_blank" rel="noopener">駐日代表處官網</a> 再確認。</p>
 <article>${title("pin", "住宿飯店", button("hotel", "編輯"))}${h.name ? `<h3>${esc(h.name)}</h3><p>${esc(h.address)} ・ ${esc(h.phone)}</p>${button("copy", "複製飯店資訊")}` : "尚未填寫住宿資訊"}</article>
 ${title("help", "日文指路卡")}<div class="grid">${phrases.map(([cn, jp, rom], i) => button("phrase", `${cn}<h3 lang="ja">${jp}</h3><small>${rom}</small>`, i, "phrase")).join("")}</div>`
  );
}
// Navigation and delegated controls
const views = [schedule, supper, wishlist, packing, help];
function render() {
  const draft = $("#food input")?.value,
    focus = document.activeElement === $("#food input");
  page.innerHTML = views[tab]();
  if (tab === 0) {
    const tabs = $(".tabs"),
      active = $(".active");
    tabs.scrollLeft =
      active.offsetLeft - (tabs.clientWidth - active.clientWidth) / 2;
  }
  if (tab === 1) {
    drawWheel();
    if (draft) $("#food input").value = draft;
    if (focus) $("#food input").focus();
  }
  if (tab === 3) outfit();
}
function switchTab(i) {
  tab = i;
  $("nav").innerHTML = [
    "行程手帳",
    "宵夜轉盤",
    "許願池",
    "穿搭打包",
    "救命日文",
  ]
    .map((s, j) =>
      button(
        "tab",
        icon(["book", "bowl", "gift", "bag", "help"][j]) + s,
        j,
        j === tab ? "current" : "",
      ),
    )
    .join("");
  $("#hero").hidden = tab !== 0;
  render();
  window.scrollTo(0, 0);
}
document.onclick = async (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const { act, id } = btn.dataset,
    d = day;
  switch (act) {
    case "identity":
      identity();
      break;
    case "choose":
      me = names[+id];
      write("traveler", me);
      member();
      modal.close();
      if (!spinning) render();
      break;
    case "close":
      modal.close();
      break;
    case "login":
      login();
      break;
    case "logout":
      window.logoutTrip();
      break;
    case "tab":
      if (!spinning) switchTab(+id);
      break;
    case "day":
      day = +id;
      render();
      break;
    case "wish":
    case "hotel":
    case "add":
    case "edit":
      editor(act, id);
      break;
    case "del":
    case "up":
    case "down":
      if (act === "del" && !confirm("確定刪除這個行程？")) return;
      change((v) => {
        const a = v.itinerary[d].items,
          i = a.findIndex((x) => x.id === id),
          j = i + (act === "up" ? -1 : 1);
        if (i < 0) return;
        if (act === "del") a.splice(i, 1);
        else if (a[j]) [a[i], a[j]] = [a[j], a[i]];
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
  `<div class="intro"><small>✦ &nbsp; H O K K A I D O &nbsp; • &nbsp; 2027</small><h1>北海道<span class="break"></span>六人雪國手帳</h1><span>${icon("cal")} 2027.01.10 — 01.15</span></div>`;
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
write("snow27", data);
local();
member();
switchTab(0);
if (!me) identity();
connect();

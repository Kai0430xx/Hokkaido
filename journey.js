// The foreground of each landscape uses the same viewBox as the snow scene.
const dayTitles = [
  "飛往北海道",
  "旭山與青池",
  "登別溫泉",
  "小樽運河",
  "神宮參拜",
  "滿載而歸",
];
const stampIcons = [
  "M2 14L11 10V4Q12 0 13 4V10L22 14V16L13 14V19L16 21V22L12 21L8 22V21L11 19V14L2 16Z",
  "M12 2V22M3 7L21 17M3 17L21 7M9 4L12 7L15 4M9 20L12 17L15 20M3 11L7 9L6 5M18 19L17 15L21 13M6 19L7 15L3 13M21 11L17 9L18 5",
  "M4 13C-4 24 28 24 20 13M6 16Q12 19 18 16M7 11C3 7 10 7 7 3M12 11C8 7 15 7 12 2M17 11C13 7 20 7 17 3",
  "M12 2V4L5 9H19L12 4M6 9L8 17H16L18 9M12 9V17M12 17V22M8 22H16",
  "M2 3Q12 6 22 3L21 6H3ZM4 10H20M7 6L6 21M17 6L18 21M12 6V10M4 21H8M16 21H20",
  "M3 7H21V20H3ZM9 7V4H15V7M7 7V20M17 7V20M6 20V22M18 20V22",
];
const repeatSVG = (n, draw) =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");
function dayArt(d) {
  switch (d) {
    case 0:
      return `<g class="flight"><path d="M490 135Q600 166 845 100" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="16 9"/>
 <g transform="translate(847 104) rotate(-14)" stroke="#243953" stroke-linejoin="round" stroke-width="4">
 <path d="M-20 0L-69 -59L-45 -59L39 0" fill="#badbfa"/>
 <path fill="#fffdf6" d="M-111 -49L-86 -49L-58 -17H67Q106 -15 113 6Q110 21 55 21H-66L-104 5Z"/>
 <path fill="#f66e6b" d="M-108 -46H-88L-63 -19H-102Z"/>
 <path fill="#314d6b" d="M69 -14L84 1L108 0Q98 -12 69 -14Z"/>
 ${repeatSVG(7, (i) => `<circle cx="${-56 + i * 17}" cy="-1" r="4" fill="#6dacce" stroke-width="2"/>`)}
 <path d="M-10 12L-68 66H-39L47 12Z" fill="#e6f3ff"/><path fill="#ffbf4d" d="M-44 46H-10Q-4 54 -10 62H-44Z"/></g></g>
 <path fill="#fff" d="M729 215Q744 190 762 197Q783 144 832 187Q867 177 882 215Z"/>`;
    case 1:
      return `<path fill="#428ace" d="M490 226Q510 182 662 185T822 217L697 238H490Z"/><g class="spark-water" stroke="#cbfaff" stroke-width="4"><path d="M539 208h58m18 -8h39m-17 18h70"/></g>`;
    case 2:
      return `<path fill="#609ec5" d="M576 160Q722 146 991 161L1021 204H654Z"/><path fill="#48748c" d="M758 158Q780 149 794 150Q818 107 844 130Q871 99 900 145L938 158Z"/>
 <g class="spark-water" stroke="#fff" stroke-width="3"><path d="M680 173h54m148 -9h61m-208 16h42m115 5h64"/></g>
 <ellipse cx="844" cy="210" rx="140" ry="32" fill="#9ee0dc" stroke="#4386a0" stroke-width="5"/>
 <g stroke="#22425c" stroke-width="3" fill="#8796a7">${repeatSVG(8, (i) => `<ellipse cx="${724 + 35 * i}" cy="${219 + Math.sin((Math.PI * i) / 7) * 18}" rx="21" ry="13"/>`)}</g>
 <g transform="translate(777 123) scale(1.53)">${animal(3).replace('class="pet"', 'width="64" height="64"')}</g>
 <path d="M805 161l4 -16h37l4 16Z" fill="white" stroke="#386084" stroke-width="2"/>
 ${repeatSVG(3, (i) => `<path class="mist" style="animation-delay:-${i * 1.3}s" d="M${i === 0 ? 760 : 861 + i * 25} 199q-22 -24 0 -53t0 -48" fill="none" stroke="white" stroke-linecap="round" stroke-width="13"/>`)}`;
    case 3:
      return `<path fill="#6096bf" d="M507 203L1060 184L938 260H606Z"/>
 ${repeatSVG(3, (i) => `<use href="#house" transform="translate(${693 + i * 99} 163) scale(.71)"/>`)}
 <path stroke="#40526a" stroke-width="9" d="M485 188H1100"/><g class="rail">
 <g transform="translate(738 125)" stroke="#233951" stroke-width="3">
 ${repeatSVG(2, (j) => `<g transform="translate(${j * 120} 0)"><rect width="119" height="54" rx="10" fill="#fff"/><path stroke="#4b9e83" stroke-width="9" d="M2 37H117"/>${repeatSVG(4, (i) => `<rect x="${7 + i * 27}" y="8" width="21" height="19" fill="#ffdc86" rx="4"/>`)}<circle cx="22" cy="56" r="6"/><circle cx="96" cy="56" r="6"/></g>`)}</g></g>
 <g class="spark-water" stroke="#ffe38f" stroke-width="4"><path d="M620 222h80m36 -15h49m-4 34h99m-49 -17h45"/></g>
 <path d="M927 232V103M902 103H952L927 78Z" fill="#233951" stroke="#233951" stroke-width="7"/>
 <path fill="#ffdb7e" stroke="#233951" stroke-width="5" d="M907 103H948L940 139H916ZM927 103V139"/>`;
    case 4:
      return `<use href="#house" transform="translate(796 215) scale(.72)"/>
 <g stroke="#772f2e" stroke-width="4" fill="#e76044"><path d="M768 228L779 58H799L791 228ZM912 228L905 58H925L935 228Z"/>
 <path d="M743 89H960V104H743ZM712 35Q852 64 988 35L975 63Q851 83 726 63Z"/>
 <path stroke="#233951" stroke-width="12" d="M710 35Q852 63 990 35"/><path stroke="white" stroke-width="8" d="M711 26Q852 54 988 26"/>
 <rect x="836" y="60" width="29" height="45" fill="#264462" stroke="#ffce70"/>
 </g><g class="charm"><path d="M910 103V143" stroke="#ffe0a1" stroke-width="5"/><path stroke="#9f3449" stroke-width="3" fill="#ff899a" d="M884 151L897 139H924L937 151V211H884Z"/><text x="910" y="192" font-size="37" fill="#fff" text-anchor="middle">福</text></g>`;
    case 5:
      return `<g class="homeward">
 <path d="M715 78Q798 13 879 51" stroke="white" stroke-width="4" stroke-dasharray="7 8" fill="none"/>
 <path transform="translate(885 33) rotate(111) scale(2.1)" d="${stampIcons[0]}" fill="#fff" stroke="#284968" stroke-width="1.3" stroke-linejoin="round"/></g>
 <ellipse cx="842" cy="219" rx="127" ry="14" fill="#cde6f6"/>
 <use href="#fir" transform="translate(920 207) scale(1.3)"/>
 <use href="#house" transform="translate(753 215) scale(1.06)"/>
 <path d="M839 127V98H854V140" fill="#b85c4a" stroke="#49667b" stroke-width="3"/>
 <rect x="834" y="93" width="25" height="10" rx="5" fill="white"/>
 ${repeatSVG(3, i => `<circle class="woodsmoke" cx="846" cy="92" r="7" fill="white" style="animation-delay:-${i}s"/>`)}
 <use href="#fir" transform="translate(748 224) scale(.86)"/>
 <use href="#fir" transform="translate(945 227) scale(.7)"/>
 <path d="M737 232Q796 210 842 224T947 229" fill="white"/>`;
  }
}
function drawDay() {
  const hero = $("#hero");
  if (hero.dataset.day === String(day)) return;
  hero.dataset.day = day;
  hero.querySelector(".day-art").innerHTML = dayArt(day);
  hero.querySelector(".intro small").textContent =
    "DAY 0" + (day + 1) + " ・ " + dayTitles[day];
}

function progress(name) {
  const all = data.itinerary.flatMap((d) => d.items);
  return (
    all.filter((item) => data.visits?.[name]?.[item.id]).length +
    " / " +
    all.length
  );
}
const sealColors = [
  "#c63f42",
  "#195c9f",
  "#9c4426",
  "#196d6a",
  "#b63457",
  "#765193",
];
function seal(d, n, when) {
  return `<svg class="seal" viewBox="0 0 120 120" aria-label="已打卡 ${esc(when)}" style="color:${sealColors[d]}">
 <g fill="none" stroke="currentColor"><circle cx="60" cy="60" r="56" stroke-width="4"/><circle cx="60" cy="60" r="49" stroke-width="2" stroke-dasharray="2 3"/>
 <path d="${stampIcons[d]}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(42 32) scale(1.5)"/>
 <path d="M19 67H101M22 85H98" stroke-width="2"/></g>
 <g text-anchor="middle" fill="currentColor" font-family="sans-serif" font-weight="900"><text x="60" y="31" font-size="11" letter-spacing="1">北海道</text><text x="60" y="81" font-size="13">${esc(when)}</text><text x="60" y="100" font-size="10">DAY ${d + 1} · ${String(n + 1).padStart(2, "0")}</text></g></svg>`;
}
function checkButton(id, i) {
  const when = data.visits?.[me]?.[id];
  return `<button class="checkin${when ? " inked" : ""}" data-act="checkin" data-id="${esc(id)}" aria-label="${when ? "取消打卡" : "打卡"}" aria-pressed="${!!when}">${when ? seal(day, i, when) : "打卡"}</button>`;
}
async function checkIn(id, btn) {
  const name = me,
    d = day,
    remove = !!data.visits?.[name]?.[id];
  if (!name || btn.disabled || (remove && !confirm("取消這一站的打卡？")))
    return;
  btn.disabled = true;
  const when = new Date(Date.now() + 9 * 3600000)
    .toISOString()
    .slice(0, 10)
    .replaceAll("-", ".");
  await change((v) => {
    if (!v.itinerary[d].items.some((x) => x.id === id)) return;
    const visits = ((v.visits ??= {})[name] ??= {});
    if (remove) delete visits[id];
    else visits[id] = when;
  });
  btn.disabled = false;
  if (!remove && me === name && day === d) {
    const target = Array.from(document.querySelectorAll(".checkin")).find(
      (el) => el.dataset.id === id,
    );
    target?.classList.add("just-stamped");
    if (!motionPreference.matches) navigator.vibrate?.(35);
  }
}
function passport(name) {
  popup(
    `<small>HOKKAIDO　/　2027</small><h2>北海道集章護照</h2>
 <div class="travelers">${names.map((person, i) => button("viewStamps", animal(i) + person, person, name === person ? "selected" : "")).join("")}</div>
 <h3>${name}　${progress(name)} 站</h3>
 <p>日期依日本時間記錄。點景點回到拍立得，再點郵戳可取消自己的打卡。</p>
 ${data.itinerary
   .map(
     ({ items }, d) =>
       `<h3>Day ${d + 1} · ${dayTitles[d]}</h3><div class="album">${
         items
           .map(({ id, title }, i) => {
             const when = data.visits?.[name]?.[id];
             return button(
               "visitStop",
               (when
                 ? seal(d, i, when)
                 : '<span class="emptySeal">未打卡</span>') + esc(title),
               id,
             );
           })
           .join("") || "尚無行程"
       }</div>`,
   )
   .join("")}`,
    "passport",
  );
}

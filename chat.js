// Deferred before app.js. Initialization starts only after the trip and identity exist.
const chatTime = new Intl.DateTimeFormat("zh-TW", {
  timeZone: "Asia/Tokyo",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const batchSize = 30;
const faces = ["❤️", "👍", "😂", "😮", "😢", "🎉"];
let channel = null,
  visibleCount = batchSize,
  chatRows = [],
  hasOlder = false;

function disconnectChat() {
  channel?.stop?.();
  channel = null;
  chatRows = [];
  visibleCount = batchSize;
}
function connectChat(db, ref, owner) {
  disconnectChat();
  channel = {
    db,
    owner,
    collection: db.collection(ref, "messages"),
    state: "loading",
    rows: [],
  };
  listenChat(channel);
}
function listenChat(room) {
  const { db, collection } = room;
  room.stop?.();
  room.loading = true;
  // Expand the live window so reactions and recalls on older visible messages stay current.
  const q = db.query(
    collection,
    db.orderBy("created", "desc"),
    db.limit(visibleCount + 1),
  );
  room.stop = db.onSnapshot(
    q,
    { includeMetadataChanges: true },
    (snap) => {
      if (
        room !== channel ||
        snap.metadata.fromCache ||
        snap.metadata.hasPendingWrites
      )
        return;
      room.rows = snap.docs
        .map((doc) => {
          const m = doc.data();
          return { ...m, id: doc.id, time: m.created.toMillis() };
        })
        .reverse();
      room.loading = false;
      room.state = "live";
      refreshChat();
    },
    (err) => {
      if (room !== channel) return;
      room.loading = false;
      room.state = err.code === "permission-denied" ? "legacy" : "error";
      refreshChat();
    },
  );
}
function mode() {
  return channel?.state || "local";
}
function ownerId() {
  return channel?.owner || me;
}
function historyRows() {
  if (!channel) return read(localChatKey, []);
  const old = (data.messages || []).map((m) => ({
    ...m,
    id: "old-" + m.id,
    legacy: true,
  }));
  return [...old, ...channel.rows];
}
function mine(m) {
  return (
    !m.legacy &&
    (channel ? m.owner === ownerId() && m.sender === me : m.sender === me)
  );
}
function updateUnread() {
  const nav = $('nav [data-id="5"]');
  if (!nav || !me) return;
  const key =
    roomKey("lastSeen:") + (channel ? "cloud:" : "local:") + ownerId();
  const latest = historyRows()
    .slice()
    .reverse()
    .find((m) => !m.removed && !mine(m));
  const log = $("#thread");
  const atEnd = log && log.scrollHeight - log.scrollTop - log.clientHeight < 48;
  const unread = latest && latest.id !== read(key, "");
  if (unread && atEnd && !document.hidden) write(key, latest.id);
  nav.classList.toggle("unread", !!unread && (!atEnd || document.hidden));
  nav.setAttribute(
    "aria-label",
    nav.classList.contains("unread") ? "聊天室，有未讀訊息" : "聊天室",
  );
  if (log) $("#jump").hidden = !unread || atEnd;
}
function chat() {
  return (
    title("chat", "雪國聊天室") +
    `<article class="chat">
 <p id="chatState" role="status"></p>
 <div id="thread" role="log" aria-label="聊天訊息" tabindex="0"></div>
 <button id="jump" hidden>↓ 新訊息</button>
 <div id="replyBar"></div><div id="attachment"></div>
 <form id="compose"><button id="attach" type="button" aria-label="附加照片">＋</button>
 <input id="messageText" maxlength="1000" aria-label="訊息" placeholder="和旅伴聊聊…" autocomplete="off">
 <button class="primary">送出</button></form>
 <input id="chatFile" hidden type="file" accept="image/*"></article>`
  );
}
function excerpt(m) {
  if (!m) return "較早的訊息，請向上載入";
  if (m.removed) return "訊息已收回";
  return m.sender + " ・ " + (m.text?.slice(0, 42) || "照片");
}
function messageHTML(m, index) {
  const i = names.indexOf(m.sender);
  if (
    i < 0 ||
    !Number.isFinite(m.time) ||
    !Number.isFinite(new Date(m.time).getTime())
  )
    return "";
  const counts = Object.values(m.reactions || {});
  const badges = faces
    .filter((f) => counts.includes(f))
    .map((f) => f + counts.filter((v) => v === f).length)
    .join(" ");
  const quote = m.reply
    ? `<div class="quote">↪ ${esc(excerpt(index.get(m.reply)))}</div>`
    : "";
  const img = m.photo?.startsWith("data:image/jpeg;base64,")
    ? `<button class="photoLink" data-chat="photo"><img src="${esc(m.photo)}" alt="查看照片"></button>`
    : "";
  return `<div class="message ${mine(m) ? "mine" : ""}" data-mid="${esc(m.id)}"><span style="background:${colors[i]}">${animal(i)}</span><div>
 <small>${m.sender} ・ ${chatTime.format(m.time)}${m.legacy ? " ・ 舊版" : ""}</small>
 ${
   m.removed
     ? "<p>已收回一則訊息</p>"
     : `<div class="bubble">${quote}${img}${esc(m.text)}</div>
 ${mode() === "live" || mode() === "local" ? `<div class="actions"><button data-chat="reply">回覆</button>${m.legacy ? "" : `<button data-chat="react" aria-label="表情反應">${badges || "☺"}</button>${mine(m) ? '<button data-chat="recall">收回</button>' : ""}`}</div>` : ""}`
 }
 </div></div>`;
}
function refreshChat() {
  const rows = historyRows();
  hasOlder = rows.length > visibleCount;
  chatRows = rows.slice(-visibleCount);
  const thread = $("#thread");
  if (!thread) {
    updateUnread();
    return;
  }
  const form = $("#compose");
  const scope = mode() + ":" + ownerId();
  if (form.dataset.scope !== scope) {
    // A local draft must never be sent to the group on sign-in.
    if (form.dataset.scope) {
      form.reset();
      form.reply = "";
      form.photo = "";
      form.busy = false;
      $("#attachment").replaceChildren();
      $("#replyBar").replaceChildren();
    }
    form.dataset.scope = scope;
    thread.replaceChildren();
  }
  const status = {
    local: "單機模式，只有這台裝置看得到，不會同步。",
    live: "六人同步中 ・ 向上滑載入歷史訊息",
    loading: "正在連接聊天室…",
    legacy: "舊版文字同步（最多 100 則）。請更新 Firestore 規則並重新整理。",
    error: "聊天室連線失敗，請重新整理後再試。",
  };
  $("#chatState").textContent = status[mode()] + " ・ 日本時間";
  $("#attach").hidden = !["live", "local"].includes(mode());
  form.querySelector(".primary").textContent = channel ? "送出" : "存本機";
  setComposerState(form);
  const bottom =
    thread.scrollHeight - thread.scrollTop - thread.clientHeight < 48;
  const first = Array.from(thread.querySelectorAll(".message")).find(
    (el) =>
      el.getBoundingClientRect().bottom > thread.getBoundingClientRect().top,
  );
  const top = first?.getBoundingClientRect().top;
  const index = new Map(chatRows.map((m) => [m.id, m]));
  thread.innerHTML =
    (hasOlder ? '<button data-chat="older">↑ 載入更早訊息</button>' : "") +
    (chatRows.map((m) => messageHTML(m, index)).join("") ||
      '<p class="center">還沒有訊息，來討論第一餐吧！</p>');
  if (bottom) thread.scrollTop = thread.scrollHeight;
  else if (first) {
    const anchor = Array.from(thread.querySelectorAll(".message")).find(
      (el) => el.dataset.mid === first.dataset.mid,
    );
    if (anchor) thread.scrollTop += anchor.getBoundingClientRect().top - top;
  }
  if (form.reply) showReply(form, index.get(form.reply));
  updateUnread();
}
function setComposerState(form) {
  for (const control of form.elements)
    control.disabled = !!form.busy || ["loading", "error"].includes(mode());
}
function loadOlder() {
  if (!hasOlder || channel?.loading) return;
  visibleCount += batchSize;
  if (mode() === "live" && channel.rows.length >= visibleCount - batchSize)
    listenChat(channel);
  else refreshChat();
}
function showReply(form, m) {
  form.reply = m?.id || "";
  const bar = $("#replyBar");
  bar.innerHTML = m
    ? `<span>回覆 ${esc(excerpt(m))}</span><button type="button" aria-label="取消回覆">×</button>`
    : "";
  if (m) bar.querySelector("button").onclick = () => showReply(form, null);
}
function mountChat() {
  const form = $("#compose"),
    log = $("#thread"),
    file = $("#chatFile");
  refreshChat();
  log.onscroll = () => {
    if (log.scrollTop <= 2) loadOlder();
    updateUnread();
  };
  $("#jump").onclick = () => {
    log.scrollTop = log.scrollHeight;
    updateUnread();
  };
  $("#attach").onclick = () => file.click();
  file.onchange = async () => {
    const image = file.files[0];
    file.value = "";
    if (!image) return;
    const scope = form.dataset.scope;
    form.busy = true;
    setComposerState(form);
    try {
      const photo = await thumbnail(image);
      if (!form.isConnected || scope !== form.dataset.scope) return;
      form.photo = photo;
      $("#attachment").innerHTML =
        `<img alt="待傳照片" src="${photo}"><button aria-label="取消照片">×</button>`;
      $("#attachment button").onclick = () => {
        form.photo = "";
        $("#attachment").replaceChildren();
      };
    } catch {
      toast("無法讀取照片，請選 JPG 或 PNG");
    } finally {
      form.busy = false;
      setComposerState(form);
    }
  };
  log.onclick = (e) => {
    const action = e.target.closest("[data-chat]")?.dataset.chat;
    if (action === "older") return loadOlder();
    const m = chatRows.find(
      (row) => row.id === e.target.closest(".message")?.dataset.mid,
    );
    if (!m || !action) return;
    if (action === "reply") {
      showReply(form, m);
      $("#messageText").focus();
    }
    if (action === "photo")
      popup(`<img class="chatZoom" src="${esc(m.photo)}" alt="聊天照片">`);
    if (action === "recall" && mine(m) && confirm("確定收回這則訊息？"))
      editMessage(m);
    if (action === "react") {
      const scope = form.dataset.scope;
      popup(
        '<h2>表情反應</h2><p>再選一次相同的表情即可取消</p><div class="reactions">' +
          faces
            .map(
              (f) =>
                `<button aria-pressed="${m.reactions?.[ownerId()] === f}">${f}</button>`,
            )
            .join("") +
          "</div>",
      );
      modal.querySelectorAll(".reactions button").forEach(
        (b) =>
          (b.onclick = () => {
            modal.close();
            if (form.dataset.scope === scope) editMessage(m, b.textContent);
          }),
      );
    }
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    sendMessage(form);
  };
}
async function editMessage(m, face) {
  const owner = ownerId();
  function patch(row) {
    if (row.removed || (!face && !mine(row))) throw Error();
    if (!face)
      return { removed: true, photo: "", text: "", reply: "", reactions: {} };
    const reactions = { ...row.reactions };
    if (reactions[owner] === face) delete reactions[owner];
    else reactions[owner] = face;
    return { reactions };
  }
  try {
    if (mode() === "live") {
      const { db, collection } = channel,
        ref = db.doc(collection, m.id);
      await db.runTransaction(ref.firestore, async (tx) => {
        const snap = await tx.get(ref);
        tx.update(ref, patch(snap.data()));
      });
    } else if (!channel) {
      const rows = historyRows(),
        row = rows.find((r) => r.id === m.id);
      Object.assign(row, patch(row));
      localStorage.setItem(localChatKey, JSON.stringify(rows));
      refreshChat();
    }
  } catch {
    toast("操作失敗，請確認連線和權限");
  }
}
async function sendMessage(form) {
  const input = form.querySelector("#messageText"),
    text = input.value.trim(),
    scope = form.dataset.scope;
  if (!me || form.busy || (!text && !form.photo)) return;
  const msg = {
    sender: me,
    text,
    photo: form.photo || "",
    reply: form.reply || "",
    reactions: {},
    removed: false,
  };
  form.busy = true;
  setComposerState(form);
  try {
    if (mode() === "live") {
      const { db, collection, owner } = channel;
      await db.addDoc(collection, {
        ...msg,
        owner,
        created: db.serverTimestamp(),
      });
    } else if (mode() === "legacy" && remote) {
      const row = { sender: me, text, id: uid(), time: Date.now() };
      await remote((v) => {
        if ((v.messages || []).length >= 100) throw Error("full");
        (v.messages ??= []).push(row);
      });
    } else if (!channel) {
      const rows = historyRows();
      rows.push({ ...msg, id: uid(), time: Date.now() });
      localStorage.setItem(localChatKey, JSON.stringify(rows));
      refreshChat();
    } else throw Error();
    if (form.isConnected && scope === form.dataset.scope) {
      input.value = "";
      form.photo = "";
      showReply(form, null);
      $("#attachment").replaceChildren();
      $("#thread").scrollTop = $("#thread").scrollHeight;
    }
  } catch (e) {
    toast(
      e.message === "full"
        ? "舊版已滿，請更新 Firestore 規則"
        : "訊息未送出，請檢查連線、權限或儲存空間",
    );
  } finally {
    form.busy = false;
    setComposerState(form);
    if (form.isConnected && scope === form.dataset.scope) input.focus();
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.readyState === "complete") updateUnread();
});
window.addEventListener("storage", (e) => {
  if (e.key === localChatKey && !channel) refreshChat();
});

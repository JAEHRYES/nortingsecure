if (localStorage.getItem("nb_session") !== "verified") {
  window.location.href = "index.html";
}

const clientName = document.getElementById("clientName");
const chatMessages = document.getElementById("chatMessages");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const logoutBtn = document.getElementById("logoutBtn");

const currentUser = localStorage.getItem("nb_client") || "Private User";

clientName.textContent = currentUser;

const STORAGE_KEY = "northbridge_secure_chat";

function getMessages() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveMessages(messages) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
}

function renderMessages() {

  const messages = getMessages();

  chatMessages.innerHTML = "";

  messages.forEach(msg => {

    const div = document.createElement("div");

    div.className = "message";

    div.innerHTML = `
      <div class="message-header">
        <div class="message-user">${msg.user}</div>
        <div class="message-time">${msg.time}</div>
      </div>

      <div class="message-content">
        ${msg.content}
      </div>
    `;

    chatMessages.appendChild(div);
  });

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener("click", () => {

  const text = messageInput.value.trim();

  if (!text) return;

  const messages = getMessages();

  const now = new Date();

  messages.push({
    user: currentUser,
    content: text,
    time: now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    })
  });

  saveMessages(messages);

  messageInput.value = "";

  renderMessages();
});

logoutBtn.addEventListener("click", () => {

  localStorage.removeItem("nb_session");
  localStorage.removeItem("nb_client");

  window.location.href = "index.html";
});

renderMessages();

setInterval(renderMessages, 1000);
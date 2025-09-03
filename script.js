let ws;
const loginScreen = document.getElementById("login-screen");
const chatScreen = document.getElementById("chat-screen");
const chatBox = document.getElementById("chat-box");
const input = document.getElementById("input");
const connectBtn = document.getElementById("connect-btn");

connectBtn.addEventListener("click", () => {
  const wsUrl = document.getElementById("ws-url").value;
  const nick = document.getElementById("nickname").value;
  const channel = document.getElementById("channel").value;

  ws = new WebSocket(wsUrl);

  ws.onopen = () => {
    showMessage(`*** Connected to ${wsUrl}`);
    ws.send(`NICK ${nick}`);
    ws.send(`USER ${nick} 0 * :Web IRC Client`);
    if (channel.startsWith("#")) {
      ws.send(`JOIN ${channel}`);
    }
    loginScreen.classList.add("hidden");
    chatScreen.classList.remove("hidden");
    input.focus();
  };

  ws.onmessage = (event) => {
    showMessage(event.data);
  };

  ws.onclose = () => {
    showMessage("*** Disconnected");
  };
});

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const text = input.value.trim();
    if (text) {
      ws.send(text);
      input.value = "";
    }
  }
});

function showMessage(msg) {
  chatBox.innerHTML += `<div>${escapeHTML(msg)}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;
}

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
}

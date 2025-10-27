const socket = io("http://localhost:5000");

const chatBox = document.getElementById("chat-box");
const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");
const typingIndicator = document.getElementById("typing-indicator");
const userInfo = document.getElementById("user-info");

// Get user data from localStorage
const user = JSON.parse(localStorage.getItem("chatUser"));

if (!user) {
  window.location.href = "index.html";
}

// Display username
userInfo.textContent = `👋 Logged in as ${user.username} (${user.email})`;

// Load chat history
async function loadMessages() {
  const res = await fetch("http://localhost:5000/messages");
  const messages = await res.json();
  messages.forEach(addMessage);
}
loadMessages();

// Send message
sendBtn.addEventListener("click", () => {
  const message = messageInput.value.trim();
  if (!message) return;

  socket.emit("chatMessage", { username: user.username, message });
  messageInput.value = "";
  socket.emit("stopTyping");
});

// Typing events
messageInput.addEventListener("input", () => {
  if (messageInput.value) {
    socket.emit("typing", user.username);
  } else {
    socket.emit("stopTyping");
  }
});

socket.on("showTyping", (username) => {
  typingIndicator.textContent = `${username} is typing...`;
});

socket.on("hideTyping", () => {
  typingIndicator.textContent = "";
});

// Receive message
socket.on("chatMessage", (data) => addMessage(data));

function addMessage(data) {
  const msg = document.createElement("div");
  msg.className = "mb-2 p-2 bg-blue-100 rounded";
  msg.innerHTML = `<strong>${data.username}:</strong> ${data.message}`;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

import React, { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("chatMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });
  }, []);

  const sendMessage = () => {
    if (message && username) {
      socket.emit("chatMessage", { username, message });
      setMessage("");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>💬 Real-Time Chat</h2>
      <input
        placeholder="Enter your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={sendMessage} style={{ marginLeft: "10px" }}>
        Send
      </button>

      <div style={{ marginTop: "20px" }}>
        {messages.map((msg, i) => (
          <p key={i}>
            <strong>{msg.username}:</strong> {msg.message}
          </p>
        ))}
      </div>
    </div>
  );
}

export default App;

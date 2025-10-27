import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

function Chat({ user }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // Load old messages
  useEffect(() => {
    axios.get("http://localhost:5000/messages").then((res) => {
      setMessages(res.data);
    });
  }, []);

  // Listen for new messages
  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });
    return () => socket.off("receiveMessage");
  }, []);

  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      socket.emit("sendMessage", {
        username: user.username,
        email: user.email,
        message,
      });
      setMessage("");
    }
  };

  return (
    <div className="flex flex-col w-full max-w-2xl mx-auto bg-gray-800 rounded-2xl p-4 shadow-xl">
      <h2 className="text-xl font-bold mb-3 text-center">
        Welcome, {user.username}! 👋
      </h2>
      <div className="flex-1 overflow-y-auto border border-gray-700 rounded-lg p-2 mb-3 h-96">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`my-2 p-2 rounded ${
              msg.username === user.username
                ? "bg-blue-600 ml-auto w-fit"
                : "bg-gray-700"
            }`}
          >
            <p className="text-sm">
              <strong>{msg.username}</strong>: {msg.message}
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 p-2 rounded bg-gray-700 text-white"
        />
        <button
          type="submit"
          className="bg-blue-600 px-4 py-2 rounded font-semibold hover:bg-blue-700"
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default Chat;

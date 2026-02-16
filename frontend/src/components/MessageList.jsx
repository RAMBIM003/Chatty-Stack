import React, { useEffect, useRef } from "react";
import "../styles/message.css";

function MessageList({ messages }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="message-list">
      {messages.map((msg, idx) => (
        <div 
          key={idx} 
          className={`message ${msg.sent ? "sent" : "received"} ${msg.sender === "AI_Bot" ? "bot" : ""}`}
        >
          {msg.text}
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}

export default MessageList;












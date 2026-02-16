import React, { useState, useEffect } from "react";
import Sidebar from "./sidebar"; 
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import "../styles/chat.css";

function ChatContainer() {
  const [messages, setMessages] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/rooms")
      .then(res => res.json())
      .then(data => {
        setRooms(data);
        if (data.length > 0) setActiveRoom(data[0]);
      });
  }, []);

  useEffect(() => {
    if (activeRoom) {
      fetch(`http://127.0.0.1:5000/messages/${activeRoom.id}`)
        .then(res => res.json())
        .then(data => {
          setMessages(data.map(m => ({ ...m, sent: m.sender === "me" })));
        });
    }
  }, [activeRoom]);

  const handleSend = async (newMsg) => {
    if (!activeRoom) return;

    const userPayload = { room_id: activeRoom.id, sender: "me", text: newMsg.text };
    setMessages(prev => [...prev, { ...userPayload, sent: true }]);

    try {
      // 1. Save User Message
      await fetch("http://127.0.0.1:5000/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userPayload)
      });

      // 2. Get AI Reply
      const aiRes = await fetch("http://127.0.0.1:5000/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: newMsg.text })
      });
      const aiData = await aiRes.json();

      if (aiData.reply) {
        const botPayload = { room_id: activeRoom.id, sender: "AI_Bot", text: aiData.reply };
        
        // 3. Save AI Message so it stays on refresh
        await fetch("http://127.0.0.1:5000/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(botPayload)
        });

        setMessages(prev => [...prev, { ...botPayload, sent: false }]);
      }
    } catch (err) {
      console.error("Connection failed", err);
    }
  };

  return (
    <div className="app">
      <Sidebar rooms={rooms} activeRoom={activeRoom} setActiveRoom={setActiveRoom} />
      <div className="chat-container">
        <ChatHeader title={activeRoom?.name || "Select Room"} />
        <MessageList messages={messages} />
        <MessageInput onSend={handleSend} />
      </div>
    </div>
  );
}

export default ChatContainer;
import React from "react";
import "../styles/sidebar.css";

function Sidebar({ rooms, activeRoom, setActiveRoom }) {
  return (
    <div className="sidebar">
      <h2 className="logo">Chatty</h2>
      <ul className="room-list">
        {rooms.length > 0 ? (
          rooms.map((room) => (
            <li
              key={room.id}
              className={`sidebar-item ${activeRoom?.id === room.id ? "active" : ""}`}
              onClick={() => setActiveRoom(room)}
            >
              # {room.name}
            </li>
          ))
        ) : (
          <li className="sidebar-item">Loading rooms...</li>
        )}
      </ul>
    </div>
  );
}

export default Sidebar;






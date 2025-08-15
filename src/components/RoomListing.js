import React from "react";
import "./RoomListing.css";

export default function RoomListing({ rooms }) {
  return (
    <div className="room-listing">
      <h2>Room List</h2>
      {rooms.length === 0 ? (
        <p>No rooms available.</p>
      ) : (
        <ul>
          {rooms.map((room, index) => (
            <li key={index}>
              {room.number} - {room.type} - ₹{room.price} - {room.available ? "Available" : "Booked"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import React from "react";
import "./BookingList.css";

export default function BookingList({ bookings }) {
  return (
    <div className="booking-list">
      <h2>Booking List</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <ul>
          {bookings.map((b, index) => (
            <li key={index}>
              {b.guest} booked Room {b.roomNumber} - Status: {b.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

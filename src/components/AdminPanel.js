import React from "react";
import "./AdminPanel.css";

export default function AdminPanel({ bookings, approveBooking, rejectBooking }) {
  return (
    <div className="admin-panel">
      <h2>Admin Panel - Manage Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings to manage.</p>
      ) : (
        <ul>
          {bookings.map((b, index) => (
            <li key={index}>
              <div>
                <strong>{b.guest}</strong> ({b.email})  
                booked Room {b.roomNumber}  
                <br />
                Check-in: {b.checkIn} | Check-out: {b.checkOut}  
                <br />
                Status: <span className={`status ${b.status.toLowerCase()}`}>{b.status}</span>
              </div>
              {b.status === "Pending" && (
                <div className="actions">
                  <button className="approve" onClick={() => approveBooking(index)}>Approve</button>
                  <button className="reject" onClick={() => rejectBooking(index)}>Reject</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

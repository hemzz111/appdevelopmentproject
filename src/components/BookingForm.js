import React, { useState } from "react";
import "./BookingForm.css";

export default function BookingForm({ rooms, addBooking }) {
  const availableRooms = rooms.filter((r) => r.available);

  const [form, setForm] = useState({
    guest: "",
    email: "",
    roomNumber: "",
    checkIn: "",
    checkOut: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate date range
    if (new Date(form.checkOut) <= new Date(form.checkIn)) {
      alert("Check-out date must be after check-in date");
      return;
    }

    addBooking(form);
    setForm({ guest: "", email: "", roomNumber: "", checkIn: "", checkOut: "" });
  };

  return (
    <div className="booking-form">
      <h2>Book a Room</h2>
      {availableRooms.length === 0 ? (
        <p>No available rooms for booking.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            name="guest"
            placeholder="Guest Name"
            value={form.guest}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Guest Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <label>Check-in Date</label>
          <input
            type="date"
            name="checkIn"
            value={form.checkIn}
            onChange={handleChange}
            required
          />
          <label>Check-out Date</label>
          <input
            type="date"
            name="checkOut"
            value={form.checkOut}
            onChange={handleChange}
            required
          />
          <select
            name="roomNumber"
            value={form.roomNumber}
            onChange={handleChange}
            required
          >
            <option value="">Select Room</option>
            {availableRooms.map((room, index) => (
              <option key={index} value={room.number}>
                {room.number} - {room.type}
              </option>
            ))}
          </select>
          <button type="submit">Book</button>
        </form>
      )}
    </div>
  );
}

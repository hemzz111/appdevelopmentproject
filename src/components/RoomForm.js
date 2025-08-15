import React, { useState } from "react";
import "./RoomForm.css";

export default function RoomForm({ addRoom }) {
  const [form, setForm] = useState({ number: "", type: "", price: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addRoom(form);
    setForm({ number: "", type: "", price: "" });
  };

  return (
    <div className="room-form">
      <h2>Create Room</h2>
      <form onSubmit={handleSubmit}>
        <input name="number" placeholder="Room Number" value={form.number} onChange={handleChange} required />
        <input name="type" placeholder="Room Type" value={form.type} onChange={handleChange} required />
        <input name="price" type="number" placeholder="Price per night" value={form.price} onChange={handleChange} required />
        <button type="submit">Add Room</button>
      </form>
    </div>
  );
}

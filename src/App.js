import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import RoomForm from "./components/RoomForm";
import RoomListing from "./components/RoomListing";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";
import AdminPanel from "./components/AdminPanel";

function Home() {
  return (
    <div className="page-container">
      <h1>Welcome to Hotel Booking System</h1>
      <p>Book your stay with comfort and ease.</p>
    </div>
  );
}

function Rooms({ rooms, addRoom }) {
  return (
    <div className="page-container">
      <RoomForm addRoom={addRoom} />
      <RoomListing rooms={rooms} />
    </div>
  );
}

function Booking({ rooms, addBooking, bookings }) {
  return (
    <div className="page-container">
      <BookingForm rooms={rooms} addBooking={addBooking} />
      <BookingList bookings={bookings} />
    </div>
  );
}

function Contact() {
  return (
    <div className="page-container">
      <h1>Contact Us</h1>
      <p>Email: support@hotelbooking.com</p>
      <p>Phone: +91 98765 43210</p>
      <p>Address: 123 Beach Road, Chennai, India</p>
    </div>
  );
}

export default function App() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);

  // Add room
  const addRoom = (room) => {
    setRooms([...rooms, { ...room, available: true }]);
  };

  // Add booking (Pending status by default)
  const addBooking = (booking) => {
    setBookings([...bookings, { ...booking, status: "Pending" }]);
  };

  // Approve booking
  const approveBooking = (index) => {
    const updatedBookings = [...bookings];
    updatedBookings[index].status = "Approved";
    setBookings(updatedBookings);

    // Mark room unavailable
    const updatedRooms = rooms.map((room) =>
      room.number === updatedBookings[index].roomNumber
        ? { ...room, available: false }
        : room
    );
    setRooms(updatedRooms);
  };

  // Reject booking
  const rejectBooking = (index) => {
    const updatedBookings = [...bookings];
    updatedBookings[index].status = "Rejected";
    setBookings(updatedBookings);
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms rooms={rooms} addRoom={addRoom} />} />
        <Route
          path="/booking"
          element={<Booking rooms={rooms} addBooking={addBooking} bookings={bookings} />}
        />
        <Route
          path="/admin"
          element={
            <AdminPanel
              bookings={bookings}
              approveBooking={approveBooking}
              rejectBooking={rejectBooking}
            />
          }
        />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

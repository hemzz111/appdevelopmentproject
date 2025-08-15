import React from "react";
import "./Home.css";
import RoomListing from "./RoomListing";

export default function Home() {
  return (
    <div className="home-page">
      <h2>Welcome to Our Hotel</h2>
      <p>Find your perfect room and book in just a few clicks.</p>
      
      <RoomListing />
    </div>
  );
}

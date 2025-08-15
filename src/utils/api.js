// export const getBookings=()=>Promise.resolve({data:[]});
// export const updateBookingStatus=()=>Promise.resolve();
// export const createBooking=()=>Promise.resolve();
// export const getRooms=()=>Promise.resolve({data:[]});


// import axios from "axios";

// const API_BASE='https://8080-cdbfdefbdbfcdbbbeadbeddfbafff.premiumproject.examly.io';

// export const getBookings=()=>{
//     return axios.get(`${API_BASE}/api/bookings`);
// };

// export const updateBookingStatus=(bookingId,status)=>{
//     return axios.put(`${API_BASE}/api/bookings/${bookingId}`,{status});
// };

// export const createBooking=(booking)=>{
//     return axios.post(`${API_BASE}/api/bookings`,booking);
// };

// export const getRooms=()=>{
//     return axios.get(`${API_BASE}/api/rooms`);
// };



import axios from "axios";

// Change this to your actual backend URL
const API_BASE = "http://localhost:8080";

// Get all rooms
export async function getRooms() {
    const res = await axios.get(`${API_BASE}/rooms`);
    return res.data;
}

// Create a new booking
export async function createBooking(bookingData) {
    const res = await axios.post(`${API_BASE}/bookings`, bookingData);
    return res.data;
}

// Get all bookings
export async function getBookings() {
    const res = await axios.get(`${API_BASE}/bookings`);
    return res.data;
}

// Update booking status
export async function updateBookingStatus(bookingId, status) {
    const res = await axios.put(`${API_BASE}/bookings/${bookingId}`, { status });
    return res.data;
}

// ✅ Create a new room (added function)
export async function createRoom(roomData) {
    const res = await axios.post(`${API_BASE}/rooms`, roomData);
    return res.data;
}


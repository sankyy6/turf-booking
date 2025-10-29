import React, { useState, useEffect } from 'react';
import API from '../api/api';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await API.get('/bookings');
        setBookings(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">My Bookings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">Booking ID: {booking.id}</h2>
              <p className="text-gray-600 mb-2">Turf ID: {booking.turf_id}</p>
              <p className="text-gray-600 mb-2">Date: {booking.date}</p>
              <p className="text-gray-600 mb-2">Time Slot: {booking.time_slot}</p>
              <p className="text-lg font-bold">Amount: ₹{booking.amount}</p>
              <p className="text-lg font-bold">Payment Status: {booking.payment_status}</p>
              <p className="text-lg font-bold">Booking Status: {booking.booking_status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookings;

import React, { useState, useEffect } from 'react';
import API from '../api/api';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [turfs, setTurfs] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersResponse = await API.get('/admin/users');
        setUsers(usersResponse.data);
        const turfsResponse = await API.get('/admin/turfs');
        setTurfs(turfsResponse.data);
        const bookingsResponse = await API.get('/admin/bookings');
        setBookings(bookingsResponse.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  const handleDeleteUser = async (userId) => {
    try {
      await API.delete(`/admin/users/${userId}`);
      setUsers(users.filter((user) => user.id !== userId));
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteTurf = async (turfId) => {
    try {
      await API.delete(`/admin/turfs/${turfId}`);
      setTurfs(turfs.filter((turf) => turf.id !== turfId));
    } catch (error) {
      console.error(error);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    try {
      await API.put(`/admin/bookings/${bookingId}/cancel`);
      setBookings(
        bookings.map((booking) =>
          booking.id === bookingId ? { ...booking, booking_status: 'canceled' } : booking
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Admin Dashboard</h1>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Users</h2>
        {users.map((user) => (
          <div key={user.id} className="bg-white p-4 rounded-lg shadow-md mb-4 flex justify-between items-center">
            <div>
              <p className="font-semibold">{user.name}</p>
              <p>{user.email}</p>
              <p>Role: {user.role}</p>
            </div>
            <button
              onClick={() => handleDeleteUser(user.id)}
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Turfs</h2>
        {turfs.map((turf) => (
          <div key={turf.id} className="bg-white p-4 rounded-lg shadow-md mb-4 flex justify-between items-center">
            <div>
              <p className="font-semibold">{turf.name}</p>
              <p>{turf.location}</p>
            </div>
            <button
              onClick={() => handleDeleteTurf(turf.id)}
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
      <div>
        <h2 className="text-2xl font-semibold mb-4">Bookings</h2>
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-white p-4 rounded-lg shadow-md mb-4 flex justify-between items-center">
            <div>
              <p>Booking ID: {booking.id}</p>
              <p>User ID: {booking.user_id}</p>
              <p>Turf ID: {booking.turf_id}</p>
              <p>Status: {booking.booking_status}</p>
            </div>
            {booking.booking_status !== 'canceled' && (
              <button
                onClick={() => handleCancelBooking(booking.id)}
                className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded"
              >
                Cancel
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;

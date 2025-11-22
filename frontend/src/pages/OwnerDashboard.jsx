import React, { useState, useEffect } from 'react';
import API from '../api/api';

const OwnerDashboard = () => {
  const [turfs, setTurfs] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    price_per_hour: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const turfsResponse = await API.get('/turfs');
        setTurfs(turfsResponse.data.filter((turf) => turf.owner_id === getUserId())); // This is a placeholder, you need to get the user ID from the token

        const bookingsResponse = await API.get('/bookings');
        setBookings(bookingsResponse.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  const getUserId = () => {
    // In a real app, you would decode the JWT token to get the user ID
    return 1;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/turfs', formData);
      // Refresh turfs
      const turfsResponse = await API.get('/turfs');
      setTurfs(turfsResponse.data.filter((turf) => turf.owner_id === getUserId()));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Owner Dashboard</h1>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Add a New Turf</h2>
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-md">
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              Name
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="name"
              type="text"
              placeholder="Turf Name"
              name="name"
              onChange={handleChange}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="location">
              Location
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="location"
              type="text"
              placeholder="Location"
              name="location"
              onChange={handleChange}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="price_per_hour">
              Price per Hour
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="price_per_hour"
              type="number"
              placeholder="Price per Hour"
              name="price_per_hour"
              onChange={handleChange}
            />
          </div>
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Add Turf
          </button>
        </form>
      </div>
      <div>
        <h2 className="text-2xl font-semibold mb-4">My Turfs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {turfs.map((turf) => (
            <div key={turf.id} className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-xl font-semibold">{turf.name}</h3>
              <p>{turf.location}</p>
              <p>₹{turf.price_per_hour}/hour</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Bookings for My Turfs</h2>
        {bookings
          .filter((booking) => turfs.some((turf) => turf.id === booking.turf_id))
          .map((booking) => (
            <div key={booking.id} className="bg-white rounded-lg shadow-md p-4 mb-4">
              <p>Booking ID: {booking.id}</p>
              <p>Date: {booking.date}</p>
              <p>Time: {booking.time_slot}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default OwnerDashboard;

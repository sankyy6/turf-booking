import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/api';

const Home = () => {
  const [turfs, setTurfs] = useState([]);

  useEffect(() => {
    const fetchTurfs = async () => {
      try {
        const response = await API.get('/turfs');
        setTurfs(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchTurfs();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Featured Turfs</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {turfs.map((turf) => (
          <div key={turf.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <Link to={`/turf/${turf.id}`}>
              <img
                className="w-full h-48 object-cover"
                src={turf.images && turf.images.length > 0 ? turf.images[0] : 'https://via.placeholder.com/300'}
                alt={turf.name}
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{turf.name}</h2>
                <p className="text-gray-600 mb-2">{turf.location}</p>
                <p className="text-lg font-bold text-green-600">₹{turf.price_per_hour}/hour</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

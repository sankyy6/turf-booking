import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import API from '../api/api';

const TurfDetails = () => {
  const [turf, setTurf] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTurf = async () => {
      try {
        const response = await API.get(`/turfs/${id}`);
        setTurf(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchTurf();
  }, [id]);

  const handleBooking = async () => {
    try {
      const response = await API.post('/bookings', {
        turf_id: id,
        date: selectedDate,
        time_slot: selectedTime,
      });

      const { order, booking } = response.data;

      const options = {
        key: 'YOUR_RAZORPAY_KEY_ID', // Replace with your Razorpay Key ID
        amount: order.amount,
        currency: order.currency,
        name: 'Turf Booking',
        description: `Booking for ${turf.name}`,
        order_id: order.id,
        handler: async (response) => {
          await API.post('/bookings/verify', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          navigate('/bookings');
        },
        prefill: {
          name: 'Your Name',
          email: 'your.email@example.com',
          contact: '9999999999',
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (error) {
      console.error(error);
    }
  };

  if (!turf) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <img
          className="w-full h-96 object-cover"
          src={turf.images && turf.images.length > 0 ? turf.images[0] : 'https://via.placeholder.com/800x400'}
          alt={turf.name}
        />
        <div className="p-8">
          <h1 className="text-4xl font-bold mb-4">{turf.name}</h1>
          <p className="text-gray-600 mb-4">{turf.location}</p>
          <p className="text-lg mb-4">{turf.description}</p>
          <div className="flex justify-between items-center">
            <p className="text-2xl font-bold text-green-600">₹{turf.price_per_hour}/hour</p>
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
              &#8203;
            </span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900">Book a Slot</h3>
                <div className="mt-2">
                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Select Date</label>
                    <DatePicker selected={selectedDate} onChange={(date) => setSelectedDate(date)} />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Select Time Slot</label>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    >
                      <option value="">Select a time slot</option>
                      <option value="10:00-11:00">10:00 AM - 11:00 AM</option>
                      <option value="11:00-12:00">11:00 AM - 12:00 PM</option>
                      <option value="12:00-13:00">12:00 PM - 01:00 PM</option>
                      <option value="13:00-14:00">01:00 PM - 02:00 PM</option>
                      <option value="14:00-15:00">02:00 PM - 03:00 PM</option>
                      <option value="15:00-16:00">03:00 PM - 04:00 PM</option>
                      <option value="16:00-17:00">04:00 PM - 05:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  onClick={handleBooking}
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-500 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Confirm Booking
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TurfDetails;

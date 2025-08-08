import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios
      .get('/api/events/')
      .then((res) => setEvents(res.data.results || res.data))
      .catch((err) => console.error('Error fetching events:', err));
  }, []);

  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-primary text-center mb-8"
        >
          Our Events
        </motion.h2>
        {events.length === 0 ? (
          <p className="text-center text-gray-600">No events available at the moment.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={item.image || 'https://via.placeholder.com/200'}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm mb-2">{item.date} | {item.publisher}</p>
                  <p className="text-gray-700 text-sm">{item.description.slice(0, 150)}...</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Events;

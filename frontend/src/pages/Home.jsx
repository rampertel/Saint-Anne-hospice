import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import axios from 'axios';

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

function Home() {
  const [news, setNews] = useState([]);
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    axios.get('/api/news/?limit=2').then((res) => setNews(res.data.results || res.data));
    axios.get('/api/events/?limit=2').then((res) => setEvents(res.data.results || res.data));
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/subscribers/', formData);
      alert('Thank you for subscribing! Check your email for a welcome message.');
      setFormData({ name: '', email: '' });
    } catch (error) {
      alert('Subscription failed. Please try again.');
    }
  };

  return (
    <div className="bg-gray-50">
      {/* Section 02: Hero Slider */}
      <Slider {...sliderSettings} className="relative">
        <div className="hero-slide bg-[url('/assets/hero-bg.jpg')] bg-cover bg-center h-[70vh] flex items-center justify-center text-white text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Saint Anna Hospice</h1>
            <p className="text-xl md:text-2xl">Palliative care is a human right</p>
          </motion.div>
        </div>
        <div className="hero-slide bg-[url('/assets/hero-bg.jpg')] bg-cover bg-center h-[70vh] flex items-center justify-center text-white text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Our Community</h1>
            <p className="text-xl md:text-2xl">Join us in making a difference</p>
          </motion.div>
        </div>
      </Slider>

      {/* Section 03: Recent News */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary text-center mb-8">Recent News</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white shadow-lg rounded-lg overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary">{item.title}</h3>
                  <p className="text-gray-500 text-sm mb-2">{item.date_published} | {item.publisher}</p>
                  <p className="text-gray-700">{item.description.slice(0, 100)}...</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link to="/news" className="bg-accent text-primary px-6 py-3 rounded-full hover:bg-yellow-500 transition">
              View All News
            </Link>
          </div>
        </div>
      </section>

      {/* Section 04: About Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary text-center mb-8">About Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <video controls className="w-full rounded-lg shadow-md">
                <source src="/assets/ngo-video.mp4" type="video/mp4" />
              </video>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <h3 className="text-2xl font-semibold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-700 mb-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat odit quasi vero, minus, ad corporis reiciendis ratione aperiam sapiente excepturi eos nobis! Debitis dolorum ipsa cupiditate expedita consequatur. Voluptatum, dolor quo. Voluptate voluptatibus suscipit provident. Sequi animi saepe rem id nisi atque sapiente esse! Labore eum atque tenetur doloribus cupiditate ad, modi deserunt sit molestiae praesentium eveniet vel doloremque vitae nam porro recusandae. Molestias modi possimus sequi quibusdam, aperiam in blanditiis, sint suscipit illum ullam hic voluptatum similique, eveniet iusto.
              </p>
              <Link to="/about" className="bg-accent text-primary px-6 py-3 rounded-full hover:bg-yellow-500 transition">
                Read More
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 05: Our Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary text-center mb-8">Our Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white shadow-lg rounded-lg overflow-hidden"
              >
                <img
                  src={item.image || 'https://via.placeholder.com/200'}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary">{item.title}</h3>
                  <p className="text-gray-500 text-sm mb-2">{item.date} | {item.publisher}</p>
                  <p className="text-gray-700">{item.description.slice(0, 100)}...</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link to="/events" className="bg-accent text-primary px-6 py-3 rounded-full hover:bg-yellow-500 transition">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Section 06: Our Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary text-center mb-8">Our Team</h2>
          <Slider {...sliderSettings}>
            {[...Array(6)].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-4"
              >
                <div className="bg-white shadow-lg rounded-lg overflow-hidden max-w-xs mx-auto">
                  <img
                    src={`/assets/team${index + 1}.jpg` || 'https://via.placeholder.com/200'}
                    alt="Team member"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-primary">Name {index + 1}</h3>
                    <p className="text-gray-500 text-sm">Position {index + 1}</p>
                    <p className="text-gray-700 text-sm mt-2">Short description about team member {index + 1}.</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </Slider>
        </div>
      </section>

      {/* Section 07: Newsletter */}
      <section className="py-16 bg-[url('/assets/newsletter-bg.jpg')] bg-cover bg-center text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Subscribe to Our Newsletter</h2>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 rounded-md text-gray-900"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="px-4 py-2 rounded-md text-gray-900"
              required
            />
            <button type="submit" className="bg-accent text-primary px-6 py-2 rounded-md hover:bg-yellow-500 transition">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Home;


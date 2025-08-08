import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

function News() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    axios.get('/api/news/').then((res) => setNews(res.data.results || res.data));
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-primary text-center mb-8">All News</h2>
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
                <p className="text-gray-700">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default News;
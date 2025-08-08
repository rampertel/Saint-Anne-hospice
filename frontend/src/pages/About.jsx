import { motion } from 'framer-motion';

function About() {
  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-primary text-center mb-8"
        >
          About Saint Anna Hospice
        </motion.h2>
        <div className="space-y-12">
          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
          >
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-700">
                At Saint Anna Hospice, we are dedicated to providing compassionate palliative care and community support to those in need. Our mission is to ensure that every individual receives dignified care, regardless of their circumstances, fostering hope and comfort.
              </p>
            </div>
            <img
              src="/assets/about-mission.jpg"
              alt="Mission"
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
          </motion.div>

          {/* History Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
          >
            <img
              src="/assets/about-history.jpg"
              alt="History"
              className="w-full h-64 object-cover rounded-lg shadow-md order-last md:order-first"
            />
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-4">Our History</h3>
              <p className="text-gray-700">
                Founded in 2005, Saint Anna Hospice began as a small community initiative to support terminally ill patients. Over the years, we have grown into a trusted organization, serving thousands with care, compassion, and community-driven programs.
              </p>
            </div>
          </motion.div>

          {/* Vision Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold text-primary mb-4 text-center">Our Vision</h3>
            <p className="text-gray-700 text-center max-w-3xl mx-auto">
              We envision a world where palliative care is accessible to all, and communities come together to support one another in times of need. Saint Anna Hospice strives to lead by example, promoting empathy and care globally.
            </p>
          </motion.div>
        </div>
        <div className="text-center mt-12">
          <a
            href="/contact"
            className="bg-accent text-primary px-6 py-3 rounded-full hover:bg-yellow-500 transition"
          >
            Get Involved
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;

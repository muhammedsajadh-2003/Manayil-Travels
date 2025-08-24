// src/components/Contact.tsx
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  const cardHoverVariants = {
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Get in Touch
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            We're here to assist you with all your travel needs. Reach out through any of these channels.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Address Card */}
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center"
            variants={itemVariants}
            whileHover="hover"
            variants={cardHoverVariants}
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4 text-blue-600">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Visit Us</h3>
            <p className="text-gray-600">
              123 Travel Street<br />
              Business District<br />
              Dubai, UAE
            </p>
          </motion.div>

          {/* Phone Card */}
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center"
            variants={itemVariants}
            whileHover="hover"
            variants={cardHoverVariants}
          >
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4 text-green-600">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Call Us</h3>
            <p className="text-gray-600 mb-2">
              +971 4 123 4567
            </p>
            <p className="text-gray-600">
              +971 50 123 4567
            </p>
          </motion.div>

          {/* Email Card */}
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center"
            variants={itemVariants}
            whileHover="hover"
            variants={cardHoverVariants}
          >
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-4 text-purple-600">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Email Us</h3>
            <p className="text-gray-600 mb-2">
              info@manayiltravels.com
            </p>
            <p className="text-gray-600">
              support@manayiltravels.com
            </p>
          </motion.div>

          {/* Hours Card */}
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center"
            variants={itemVariants}
            whileHover="hover"
            variants={cardHoverVariants}
          >
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-4 text-orange-600">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Opening Hours</h3>
            <p className="text-gray-600 mb-2">
              Mon-Fri: 9AM - 6PM
            </p>
            <p className="text-gray-600">
              Sat: 10AM - 4PM
            </p>
          </motion.div>
        </motion.div>

        {/* Map Section */}
<motion.div 
  className="max-w-6xl mx-auto mt-16 rounded-2xl overflow-hidden shadow-xl"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
>
  <div className="w-full h-[450px]">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.2354204655476!2d76.61145667510067!3d9.042277291019575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0605c339b409f7%3A0x5ce981213cae4312!2sMANAYIL%20TRAVELS!5e0!3m2!1sen!2sin!4v1756017429773!5m2!1sen!2sin"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</motion.div>


        {/* Social Media */}
        {/* <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Follow Us</h3>
          <div className="flex justify-center space-x-6">
            {[
              { name: 'Facebook', color: 'blue' },
              { name: 'Twitter', color: 'sky' },
              { name: 'Instagram', color: 'pink' },
              { name: 'LinkedIn', color: 'blue' },
            ].map((social, index) => (
              <motion.a
                key={index}
                href="#"
                className={`w-12 h-12 rounded-full bg-${social.color}-100 flex items-center justify-center text-${social.color}-600`}
                whileHover={{ 
                  scale: 1.1,
                  backgroundColor: `var(--${social.color}-100)`
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="font-semibold">{social.name[0]}</span>
              </motion.a>
            ))}
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default Contact;
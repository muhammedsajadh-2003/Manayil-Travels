// src/pages/services/TourPackages.tsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import tourImage from "@/assets/tour-packages.jpg"; // 📸 Add this image

export default function TourPackages() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-green-100 via-white to-green-50 py-16 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl font-extrabold text-green-700 mb-4">Explore the World with Our Custom Tour Packages</h1>
          <p className="text-xl text-gray-700">
            Discover unforgettable destinations with tailor-made experiences just for you.
          </p>
        </motion.div>
      </section>

      <section className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto py-16 px-6 md:px-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-semibold mb-4 text-green-800">What's Included</h2>
          <ul className="list-disc list-inside text-gray-800 space-y-2">
            <li>All-inclusive domestic and international travel plans</li>
            <li>Custom itineraries based on your preferences</li>
            <li>Hotel & resort bookings with discounts</li>
            <li>Transportation and airport pickup services</li>
            <li>24/7 travel assistance and insurance support</li>
          </ul>
          {/* <Button className="mt-6">Book Your Dream Tour</Button> */}
        </motion.div>

        <motion.img
          src={tourImage}
          alt="Tour Package"
          className="rounded-xl shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        />
      </section>

      <section className="bg-green-50 py-12 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8"
        >
          <h3 className="text-2xl font-bold text-green-700 mb-4">Why Choose Manayil Travels?</h3>
          <p className="text-gray-700 mb-2">
            We understand that every traveler is unique. That’s why our expert planners design tours that align with your goals, dreams, and comfort.
          </p>
          <p className="text-gray-700">
            Whether it’s a family vacation, solo adventure, honeymoon, or spiritual trip — we ensure a seamless and luxurious journey from start to finish.
          </p>
        </motion.div>
      </section>
    </div>
  );
}

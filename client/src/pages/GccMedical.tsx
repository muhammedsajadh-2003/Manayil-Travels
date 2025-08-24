// src/pages/services/GccMedical.tsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import medicalImg from "@/assets/gcc-medical.jpg"; // 🖼️ Add this image

export default function GccMedical() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-white py-20 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl font-extrabold text-blue-800 mb-4">
            Hassle-Free GCC Medical Appointments
          </h1>
          <p className="text-xl text-gray-700">
            Your gateway to secure medical clearance for GCC countries.
          </p>
        </motion.div>
      </section>

      {/* Main Info Section */}
      <section className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto py-16 px-6 md:px-20 items-center">
        <motion.img
          src={medicalImg}
          alt="GCC Medical"
          className="rounded-xl shadow-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        />

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-semibold mb-4 text-blue-800">What We Offer</h2>
          <ul className="list-disc list-inside text-gray-800 space-y-2">
            <li>Fast & Verified Appointment Booking</li>
            <li>Support for GAMCA / WAFID Process</li>
            <li>Real-time Appointment Status Tracking</li>
            <li>Pre-Checkup Guidance & Document Support</li>
            <li>All GCC Countries Supported (UAE, Saudi, Oman...)</li>
          </ul>
          {/* <Button className="mt-6">Book Appointment Now</Button> */}
        </motion.div>
      </section>

      {/* Highlights Section */}
      <section className="bg-blue-50 py-12 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-blue-700 mb-4">Why Choose Manayil Travels?</h3>
          <p className="text-gray-700 mb-2">
            We simplify your GCC medical journey with a completely transparent and streamlined process — saving you time, confusion, and stress.
          </p>
          <p className="text-gray-700">
            From appointment booking to test day support, we ensure you're fully prepared for every step of the process.
          </p>
        </motion.div>
      </section>
    </div>
  );
}

// src/pages/services/HajjUmra.tsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import hajjImg from "@/assets/hajj-umra.jpg"; // 🕋 Add this image
import { CheckCircle } from "lucide-react";

export default function HajjUmra() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-100 to-white py-20 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
            Hajj & Umra Packages
          </h1>
          <p className="text-lg text-gray-600">
            Experience the spiritual journey of a lifetime with complete guidance, comfort, and care.
          </p>
        </motion.div>
      </section>

      {/* Image and Description */}
      <section className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto py-16 px-6 md:px-20 items-center">
        <motion.img
          src={hajjImg}
          alt="Hajj and Umra"
          className="rounded-xl shadow-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        />

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">Premium Pilgrimage Experience</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <CheckCircle className="text-green-600 mt-1" />
              VIP Hajj & Umra Packages with luxury accommodation
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="text-green-600 mt-1" />
              Air ticketing, visa processing, and transport
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="text-green-600 mt-1" />
              Guided groups led by experienced scholars
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="text-green-600 mt-1" />
              Spiritual seminars before departure
            </li>
          </ul>
          {/* <Button className="mt-6">Explore Packages</Button> */}
        </motion.div>
      </section>

      {/* Testimonials or Highlight Section */}
      <section className="bg-gradient-to-r from-white to-amber-50 py-12 px-6 md:px-20">
        <motion.div
          className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-gray-700 mb-4">
            Why Travel with Manayil for Hajj & Umra?
          </h3>
          <p className="text-gray-700 mb-3">
            We understand the importance of this sacred journey. That's why we go beyond logistics — ensuring every moment is peaceful, focused, and spiritually fulfilling.
          </p>
          <p className="text-gray-700">
            Our packages are designed for individuals, families, and groups with 24/7 support during your stay in Makkah and Madinah.
          </p>
        </motion.div>
      </section>
    </div>
  );
}

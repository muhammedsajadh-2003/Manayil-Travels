// src/pages/services/PassportServices.tsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import passportImg from "@/assets/passport-services.jpg"; // Add this image

export default function PassportServices() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-r from-purple-100 via-white to-purple-50 py-16 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-purple-800 mb-4">
            Passport Services
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Fast-track passport renewal, new applications, document verification, and expert guidance.
          </p>
        </motion.div>
      </section>

      <section className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto py-16 px-6 md:px-20 items-center">
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-semibold mb-4 text-purple-700">Services We Offer</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>New passport applications for adults and minors</li>
            <li>Passport renewals with express service options</li>
            <li>Name or address corrections</li>
            <li>Lost or damaged passport replacements</li>
            <li>Police clearance and document notarization</li>
          </ul>
          {/* <Button className="mt-6">Apply Now</Button> */}
        </motion.div>

        <motion.img
          src={passportImg}
          alt="Passport Services"
          className="rounded-xl shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />
      </section>

      <section className="max-w-5xl mx-auto px-6 md:px-20 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="bg-purple-50 border-l-4 border-purple-400 p-6 rounded-lg shadow"
        >
          <h3 className="text-2xl font-bold mb-2 text-purple-800">Why Choose Us?</h3>
          <p className="text-gray-700">
            At Manayil Travels, we understand the importance of timely passport services. Our experienced team ensures smooth processing, accurate documentation, and prompt customer support every step of the way.
          </p>
        </motion.div>
      </section>
    </div>
  );
}

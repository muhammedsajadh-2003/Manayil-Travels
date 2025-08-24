// import { Link } from "react-router-dom";
// import { Facebook, Twitter, Instagram, Linkedin, Stethoscope } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="bg-muted mt-auto text-muted-foreground">
//       <div className="container mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {/* Brand Section */}
//           <div className="space-y-4">
//             <div className="flex items-center space-x-2">
//               <Stethoscope className="h-6 w-6 text-blue-900 text-primary" />
//               <span className="text-blue-900 text-2xl font-bold text-primary">MediConnect</span>
//             </div>
//             <p className="text-sm">
//               Connecting healthcare professionals and patients for better medical solutions.
//             </p>
//             <div className="flex space-x-4">
//               {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
//                 <a
//                   key={index}
//                   href={"#"}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="hover:text-primary"
//                   aria-label={Icon.name}
//                 >
//                   <Icon size={24} />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Links Section */}
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Services</h3>
//             <ul className="space-y-2">
//               {["Doctor Consultations", "Medical Records Management", "Pharmacy Services", "Health Monitoring"].map(
//                 (service) => (
//                   <li key={service}>
//                     <Link to={`/${service.replace(/\s+/g, "-").toLowerCase()}`} className="hover:text-primary">
//                       {service}
//                     </Link>
//                   </li>
//                 )
//               )}
//             </ul>
//           </div>
//         </div>

//         {/* Footer Bottom Section */}
//         <div className="mt-12 pt-8 border-t border-muted-foreground/20 text-center text-sm">
//           <p>&copy; {new Date().getFullYear()} MediConnect. All rights reserved.</p>
//           <div className="mt-2 space-x-4">
//             {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((policy) => (
//               <Link key={policy} to={`/${policy.replace(/\s+/g, "-").toLowerCase()}`} className="hover:text-primary">
//                 {policy}
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


// src/components/Footer.tsx
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-xl mr-3">M</div>
              <span className="text-2xl font-bold">Manayil Travels</span>
            </div>
            <p className="text-gray-300 mb-6">
              Your trusted partner for all travel and visa services. We make your travel dreams a reality with professionalism and care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-blue-700 h-10 w-10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <span>f</span>
              </a>
              <a href="#" className="bg-blue-700 h-10 w-10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <span>t</span>
              </a>
              <a href="#" className="bg-blue-700 h-10 w-10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <span>in</span>
              </a>
              <a href="#" className="bg-blue-700 h-10 w-10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <span>ig</span>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Visa Stamping</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Passport Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tour Packages</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vehicle Insurance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Health Insurance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">GCC Medical Appointments</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hajj & Umra Packages</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#packages" className="hover:text-white transition-colors">Tour Packages</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Info</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start">
                <span className="mr-3">📍</span>
                <span>123 Travel Street, Business District, Dubai, UAE</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">📞</span>
                <span>+971 4 123 4567<br />+971 50 123 4567</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✉️</span>
                <span>info@manayiltravels.com<br />support@manayiltravels.com</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">🕒</span>
                <span>Sunday - Thursday: 9AM - 6PM<br />Friday: 10AM - 2PM<br />Saturday: Closed</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Manayil Travels and Online Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
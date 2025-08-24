// import { Route, Routes } from "react-router-dom";

// import { UserProvider } from "./context/userContext";
// import LoginPage from "./pages/LoginPage"
// import SignUpPage from "./pages/SignUpPage";

// import AppointmentPage from "./pages/Appointment";
// import Register from "./pages/SignUpPage";
// import Login from "./pages/LoginPage";
// import { Home } from "./pages/Home";
// import MainPage from "./pages/MainPage";
// import DoctorsPage from "./pages/DoctorsPage";
// import AppointmentsPage from "./pages/AppointmentsPage";
// import AdminDashboard from "./pages/AdminDashboard";
// import AllAppointments from "./pages/AllAppoinments";


// const App = () => {
//   return (
//     <UserProvider>
//       <Routes>
//         <Route path="/" element={<Home/>} />
//         <Route path="/sign-in" element={<Login/>} />
//         <Route path="/sign-up" element={<Register/>} />
//         <Route path="/main" element={<MainPage/>} />
//         <Route path="/appointment" element={<AppointmentPage />} />
//         <Route path="/all-departments"  element={<DoctorsPage/>}/>
//         <Route path="/appointments" element={<AppointmentsPage/>} />
//         <Route path="/dashboard" element={<AdminDashboard/>} />
//         <Route path="/all-appoinments" element={<AllAppointments/>} />

//       </Routes>
//     </UserProvider>
//   );
// };

// export default App;

// src/App.tsx
// import React, { useEffect, useRef } from 'react';
// import Navbar from './components/Navbar';
// import Hero from './components/Hero';
// import Services from './components/Services';
// import TourPackages from './components/TourPackages';

// import Stats from './components/Stats';
// import Contact from './components/Contact';
// import Footer from './components/Footer';

// function App() {
//   useEffect(() => {
//     // Add scroll reveal effect
//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add('animate-fadeInUp');
//           entry.target.classList.remove('opacity-0');
//         }
//       });
//     }, { threshold: 0.1 });
    
//     const animatedElements = document.querySelectorAll('.animate-on-scroll');
//     animatedElements.forEach((el) => observer.observe(el));
    
//     return () => {
//       animatedElements.forEach((el) => observer.unobserve(el));
//     };
//   }, []);

//   return (
//     <div className="font-sans bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-800">
//       <Navbar />
//       <Hero />
//       <Services />
//       <TourPackages />
//       <Stats />
//       <Contact />
//       <Footer />
//     </div>
//   );
// }

// export default App;

// src/App.tsx
// src/App.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import VisaStamping from './pages/VisaStamping';
import PassportServices from './pages/PassportServices';
import VisitingVisa from './pages/VisitingVisa';
import TourPackages from './pages/TourPackages';
import VehicleInsurance from './pages/VehicleInsurance';
import HealthInsurance from './pages/HealthInsurance';
import GCCMedical from './pages/GccMedical';
import HajjUmra from './pages/HajjUmra';
import TravelInsurance from './pages/TravelInsurance';
import MiscellaneousInsurance from './pages/MiscellaneousInsurance';
import RuralInsurance from './pages/RuralInsurance';

function App() {
  return (
    <div className="font-sans bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-800">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/visa-stamping" element={<VisaStamping />} />
        <Route path="/passport-services" element={<PassportServices />} />
        <Route path="/visiting-visa" element={<VisitingVisa />} />
        <Route path="/tour-packages" element={<TourPackages />} />
        <Route path="/vehicle-insurance" element={<VehicleInsurance />} />
        <Route path="/health-insurance" element={<HealthInsurance />} />
        <Route path="/gcc-medical" element={<GCCMedical />} />
        <Route path="/hajj-umra" element={<HajjUmra />} />
        <Route path="/travel-insurance" element={<TravelInsurance />} />
        <Route path="/miscellaneous" element={<MiscellaneousInsurance />} />
        <Route path="/rural" element={<RuralInsurance />} />
      </Routes>
    </div>
  );
}

export default App;

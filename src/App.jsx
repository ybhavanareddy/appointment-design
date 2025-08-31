import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import SearchFilters from "./components/SearchFilters/SearchFilters";
import DoctorCard from "./components/DoctorCard/DoctorCard";
import DoctorProfile from "./pages/DoctorProfile";
import "./App.css";

const doctors = [
  {
    id: 1,
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Dr. Prerna Narang",
    rating: 4.5,
    specialization: "Male-Female Infertility",
    experience: 7,
    languages: ["English", "Hindi", "Marathi"],
    videoPrice: 800,
    chatPrice: "Free",
    about:
      "I specialize in infertility treatments. Dedicated to helping couples achieve their dreams.",
    specialties: ["Infertility", "Reproductive Health", "Wellness"],
    fee: 800,
  },
  {
    id: 2,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Dr. Rohan Mehta",
    rating: 4.8,
    specialization: "Cardiologist",
    experience: 10,
    languages: ["English", "Hindi"],
    videoPrice: 1200,
    chatPrice: "Free",
    about:
      "Cardiologist with over 10 years of experience treating patients with heart-related conditions.",
    specialties: ["Heart Care", "Cholesterol", "Blood Pressure"],
    fee: 1200,
  },
  {
    id: 3,
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Dr. Ananya Sharma",
    rating: 4.6,
    specialization: "Dermatologist",
    experience: 5,
    languages: ["English", "Telugu", "Hindi"],
    videoPrice: 700,
    chatPrice: "Free",
    about:
      "Dermatologist with expertise in skin care and cosmetic dermatology.",
    specialties: ["Skin Care", "Acne", "Cosmetic Treatments"],
    fee: 700,
  },
];

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        {/* Doctor List Page */}
        <Route
          path="/"
          element={
            <>
              <SearchFilters />
              <div className="doctor-list">
                {doctors.map((doc) => (
                  <DoctorCard key={doc.id} {...doc} />
                ))}
              </div>
            </>
          }
        />

        {/* Doctor Profile Page */}
        <Route path="/doctor/:id" element={<DoctorProfile doctors={doctors} />} />
      </Routes>
    </div>
  );
}

export default App;

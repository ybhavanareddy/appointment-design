import React from "react";
import { FaStar, FaGraduationCap, FaNotesMedical, FaLanguage } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./DoctorCard.css";

const DoctorCard = ({ id, image, name, rating, specialization, experience, languages, videoPrice, chatPrice }) => {
  const navigate = useNavigate();

  return (
    <div className="doctor-card">
      <div className="doctor-image-container">
        <img src={image} alt={name} className="doctor-image" />
        <div className="doctor-rating">
          <span>{rating}</span>
          <FaStar className="star-icon" />
        </div>
      </div>

      <h2 className="doctor-name">{name}</h2>
      <div className="doctor-info">
        <p className="info-item"><FaNotesMedical /> {specialization}</p>
        <p className="info-item"><FaGraduationCap /> {experience} years of Experience</p>
        <p className="info-item"><FaLanguage /> Speaks: {languages.join(", ")}</p>
      </div>

      <div className="consultation-options">
        <button className="consultation-btn">
          Video Consultation <br /> ₹{videoPrice}
        </button>
        <button className="consultation-btn">
          Chat Consultation <br /> {chatPrice}
        </button>
      </div>

      <div className="doctor-actions">
        <button className="profile-btn" onClick={() => navigate(`/doctor/${id}`)}>
          View Profile
        </button>
        <button className="book-btn">Book a consultation</button>
      </div>
    </div>
  );
};

export default DoctorCard;

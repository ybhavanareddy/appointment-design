import React, { useState } from "react";
import "./DoctorProfile.css";

export default function DoctorProfile() {
  const doctor = {
    name: "Dr. Bruce Willis",
    title: "Gynecologist",
    followers: 850,
    following: 18000,
    posts: 250,
    fee: 699,
    languages: ["English", "Hindi", "Telugu"],
    about:
      "Hello I am Dr. Bruce Willis a Gynaecologist in Sanjivni Hospital Surat. Love to work with all my hospital staff and senior doctors. Completed my graduation in Gynaecologist Medicine.",
    specialties: ["Women’s Health", "Skin Care", "Hair Care"],
    concerns: [
      "Skin Treatment",
      "Pregnancy",
      "Period Doubts",
      "Endometriosis",
      "Pelvic Pain",
      "Ovarian Cysts",
    ],
    experience: [
      { place: "Midtown Medical Clinic", role: "Senior Doctor", years: "2016 - Present" },
      { place: "Midtown Medical Clinic", role: "Senior Doctor", years: "2010 - 2015" },
    ],
    reviews: [
      {
        name: "Alicent Hightower",
        date: "20 January 2023",
        text: "Might be bit early to confirm but yes I can see noticeable difference in my hairfall, will write again after using it for longer periods",
      },
    ],
  };

  const [sessionType, setSessionType] = useState("video");
  const [selectedDate, setSelectedDate] = useState("Mon, 10 Oct");
  const [selectedTime, setSelectedTime] = useState("10:00 AM");

  const dates = ["Mon, 10 Oct", "Tue, 11 Oct", "Wed, 12 Oct"];
  const morningSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:15 AM"];
  const eveningSlots = ["04:00 PM", "04:15 PM", "04:30 PM", "04:45 PM", "05:15 PM"];

  const handleBooking = () => {
    alert(`Booked ${sessionType} appointment on ${selectedDate} at ${selectedTime}`);
  };

  return (
    <div className="profile-container">
      {/* Top Section */}
      <div className="profile-header">
        <img
          src="https://randomuser.me/api/portraits/women/65.jpg"
          alt="doctor"
          className="doctor-img"
        />
        <div className="doctor-info">
          <h2>{doctor.name} <span className="verify">✔</span></h2>
          <p>{doctor.title}</p>
          <div className="stats">
            <span>Followers {doctor.followers}</span>
            <span>Following {doctor.following}</span>
            <span>Posts {doctor.posts}</span>
          </div>
        </div>
        <button className="appointment-btn">Book an Appointment</button>
      </div>

      <div className="profile-body">
        {/* Left Section */}
        <div className="profile-left">
          <div className="box">
            <h3>A Little About Me</h3>
            <p>{doctor.about}</p>
            <div className="languages">
              {doctor.languages.map((lang) => (
                <span key={lang}>{lang}</span>
              ))}
            </div>
          </div>

          <div className="box">
            <h3>I Specialize In</h3>
            <div className="tags">
              {doctor.specialties.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>

          <div className="box">
            <h3>The Concerns I Treat</h3>
            <div className="tags">
              {doctor.concerns.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>

          <div className="box">
            <h3>My Work Experience</h3>
            <p><strong>I HAVE BEEN IN PRACTICE FOR: 7+ YEARS</strong></p>
            <ul>
              {doctor.experience.map((exp, i) => (
                <li key={i}>
                  <strong>{exp.place}</strong> ({exp.years}) <br />
                  <span>{exp.role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="box">
            <h3>Featured Reviews ({doctor.reviews.length})</h3>
            {doctor.reviews.map((r, i) => (
              <div key={i} className="review">
                <p><strong>{r.name}</strong> - {r.date}</p>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section (Booking Panel) */}
        <div className="profile-right">
          <div className="booking-box">
            <h3>Appointment Fee</h3>
            <p className="fee">₹{doctor.fee}</p>

            <h4>Select your mode of session</h4>
            <div className="session-types">
              <button
                className={sessionType === "in-clinic" ? "active" : ""}
                onClick={() => setSessionType("in-clinic")}
              >
                In Clinic (45 Min)
              </button>
              <button
                className={sessionType === "video" ? "active" : ""}
                onClick={() => setSessionType("video")}
              >
                Video (45 Min)
              </button>
              <button
                className={sessionType === "chat" ? "active" : ""}
                onClick={() => setSessionType("chat")}
              >
                Chat (10 Min)
              </button>
            </div>

            <h4>Pick a time slot</h4>
            <div className="dates">
              {dates.map((d) => (
                <button
                  key={d}
                  className={selectedDate === d ? "active" : ""}
                  onClick={() => setSelectedDate(d)}
                >
                  {d}
                </button>
              ))}
            </div>

            <h5>Morning</h5>
            <div className="slots">
              {morningSlots.map((time) => (
                <button
                  key={time}
                  className={selectedTime === time ? "active" : ""}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>

            <h5>Evening</h5>
            <div className="slots">
              {eveningSlots.map((time) => (
                <button
                  key={time}
                  className={selectedTime === time ? "active" : ""}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>

            <button className="confirm-btn" onClick={handleBooking}>
              Make An Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

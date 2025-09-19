import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getDoctorsBySpecialty } from "../ruleEngine/doctors";
import "./DoctorPage.css";

export default function DoctorPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { specialty } = location.state || {};

  const doctors = getDoctorsBySpecialty(specialty);

  return (
    <div className="doctor-page">
      <div className="doctor-page-container">
        <h2>{specialty} Doctors</h2>
        {doctors.map((doc) => (
          <div key={doc.id} className="doctor-card">
            <div className="doctor-info">
              <h3>{doc.name}</h3>
              <p><strong>Specialty:</strong> {doc.specialty}</p>
              <p><strong>Fee:</strong> ₹{doc.fee}</p>
              <p><strong>Rating:</strong> ⭐ {doc.rating}</p>
              <p>
                <strong>Hospital:</strong>{" "}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(doc.clinic + " " + doc.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {doc.clinic}, {doc.location}
                </a>
              </p>
            </div>

            <button
              className="profile-btn"
              onClick={() =>
                navigate("/doctor/" + doc.id, { state: { doctor: doc } })
              }
            >
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

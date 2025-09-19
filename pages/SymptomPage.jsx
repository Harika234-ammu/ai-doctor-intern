// SymptomPage.jsx (updated)
import React, { useState } from "react";
import "./SymptomPage.css";
import {  mapSymptomsToSpecialtiesWeighted } from "../ruleEngine/SymptomToSpeciality";
import { useNavigate } from "react-router-dom";


const bodyParts = {
  Head: [
    "Headache",
    "Dizziness",
    "Blurred vision",
    "Migraine",
    "Loss of balance",
    "Confusion",
    "Fainting",
    "Memory loss"
  ],
  Nose: [
    "Runny nose",
    "Nasal congestion",
    "Sneezing",
    "Nosebleed",
    "Loss of smell",
    "Post-nasal drip"
  ],
  Ear: [
    "Ear pain",
    "Hearing loss",
    "Ringing in ear",
    "Ear discharge",
    "Dizziness",
    "Fullness in ear"
  ],
  Eye: [
    "Redness",
    "Itching",
    "Blurred vision",
    "Eye pain",
    "Double vision",
    "Dry eyes",
    "Watery eyes"
  ],
  Mouth: [
    "Mouth ulcers",
    "Tooth pain",
    "Bleeding gums",
    "Bad breath",
    "Dry mouth",
    "Swollen gums",
    "Difficulty chewing"
  ],
  Throat: [
    "Sore throat",
    "Difficulty swallowing",
    "Hoarseness",
    "Throat swelling",
    "Dry throat"
  ],
  Chest: [
    "Cough",
    "Shortness of breath",
    "Chest pain",
    "Palpitations",
    "Wheezing",
    "Tightness in chest"
  ],
  Lungs: [
    "Persistent cough",
    "Difficulty breathing",
    "Wheezing",
    "Coughing blood",
    "Chest tightness",
    "Rapid breathing"
  ],
  Heart: [
    "Chest pain",
    "Palpitations",
    "Shortness of breath",
    "Swelling in legs",
    "Fatigue",
    "Fainting"
  ],
  Stomach: [
    "Abdominal pain",
    "Nausea",
    "Vomiting",
    "Diarrhea",
    "Constipation",
    "Bloating",
    "Heartburn"
  ],
  Back: [
    "Pain",
    "Stiffness",
    "Muscle spasm",
    "Numbness",
    "Burning sensation"
  ],
  Arm: [
    "Pain",
    "Numbness",
    "Tingling",
    "Weakness",
    "Swelling"
  ],
  Leg: [
    "Pain",
    "Swelling",
    "Numbness",
    "Weakness",
    "Cramps",
    "Tingling"
  ],
  Skin: [
    "Rash",
    "Itching",
    "Redness",
    "Dry skin",
    "Swelling",
    "Bruising"
  ],
  General: [
    "Fever",
    "Fatigue",
    "Weight loss",
    "Loss of appetite",
    "Night sweats"
  ]
};

export default function SymptomPage() {
  const [selectedBodyPart, setSelectedBodyPart] = useState("");
  // selectedSymptoms: keys are compositeKey = `${bodyPart}__${symptom}`
  // value: { symptom, bodyPart, severity, duration }
  const [selectedSymptoms, setSelectedSymptoms] = useState({});
  const [suggestedSpecialties, setSuggestedSpecialties] = useState([]);
  const navigate = useNavigate();

  const getKey = (bodyPart, symptom) => `${bodyPart}__${symptom}`;

  const handleSymptomChange = (symptom) => {
    if (!selectedBodyPart) return; // guard (shouldn't happen in UI)
    const key = getKey(selectedBodyPart, symptom);

    setSelectedSymptoms((prev) => {
      if (prev[key]) {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      } else {
        return {
          ...prev,
          [key]: { symptom, bodyPart: selectedBodyPart, severity: "Mild", duration: "" }
        };
      }
    });
  };

  const handleDetailChange = (key, field, value) => {
    setSelectedSymptoms((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: value }
    }));
  };

  const handleSubmit = () => {
    // Use weighted rule engine that considers severity & duration
    const specialties = mapSymptomsToSpecialtiesWeighted(selectedSymptoms);
    setSuggestedSpecialties(specialties);
    console.log("Selected symptoms (with body part):", selectedSymptoms);
    console.log("Suggested specialties:", specialties);
  };
    const handleFindDoctors = () => {
    if (suggestedSpecialties.length > 0) {
      const topSpecialty = suggestedSpecialties[0].specialty; 
      navigate("/doctors", { state: { specialty: topSpecialty } });
    }
  };



  return (
    <div className="symptom-page">
      <h2>Guided Symptom Checker</h2>

      <div className="select-box">
        <label>Choose a body part:</label>
        <select
          value={selectedBodyPart}
          onChange={(e) => setSelectedBodyPart(e.target.value)}
        >
          <option value="">-- Select --</option>
          {Object.keys(bodyParts).map((part) => (
            <option key={part} value={part}>
              {part}
            </option>
          ))}
        </select>
      </div>

      {selectedBodyPart && (
        <div>
          <h3>Symptoms for {selectedBodyPart}</h3>
          {bodyParts[selectedBodyPart].map((symptom) => {
            const key = getKey(selectedBodyPart, symptom);
            return (
              <div key={key} className="symptom-card">
                <label>
                  <input
                    type="checkbox"
                    checked={!!selectedSymptoms[key]}
                    onChange={() => handleSymptomChange(symptom)}
                  />{" "}
                  {symptom}
                </label>

                {selectedSymptoms[key] && (
                  <div className="extra-fields">
                    <label>
                      Severity:{" "}
                      <select
                        value={selectedSymptoms[key].severity}
                        onChange={(e) => handleDetailChange(key, "severity", e.target.value)}
                      >
                        <option value="Mild">Mild</option>
                        <option value="Moderate">Moderate</option>
                        <option value="Severe">Severe</option>
                      </select>
                    </label>

                    <label>
                      Duration (days):{" "}
                      <input
                        type="number"
                        min="0"
                        value={selectedSymptoms[key].duration}
                        onChange={(e) => handleDetailChange(key, "duration", e.target.value)}
                      />
                    </label>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {Object.keys(selectedSymptoms).length > 0 && (
        <button className="submit-btn" onClick={handleSubmit}>
          Submit
        </button>
      )}

              {suggestedSpecialties.length > 0 && (
        <div className="recommended" style={{ marginTop: 18, padding: "15px", border: "1px solid #ccc", borderRadius: "8px", background: "#f9f9f9" }}>
          <h3>Suggested Specialties</h3>
          <ul>
            {suggestedSpecialties.map((s) => (
              <li key={s.specialty}>
                {s.specialty} {typeof s.score !== "undefined" ? `— score ${s.score}` : null}
              </li>
            ))}
          </ul>

          <div style={{ textAlign: "center", marginTop: "12px" }}>
            <button 
              className="find-doctors-btn" 
              onClick={handleFindDoctors}
              style={{ padding: "8px 16px", borderRadius: "6px", background: "#007bff", color: "#fff", border: "none", cursor: "pointer" }}
            >
              Find Doctors
            </button>
          </div>
        </div>
      )}

    </div>


  );
}

import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { getDoctorById } from "../ruleEngine/doctors";
import "./DoctorDetailPage.css";

export default function DoctorDetailPage() {
  const { id } = useParams();
  const doctor = getDoctorById(Number(id));
  const [reviews, setReviews] = useState(doctor?.reviews || []);
  const [newReview, setNewReview] = useState({ user: "", comment: "", rating: 5 });

  if (!doctor) {
    return <h2>Doctor not found</h2>;
  }

  const handleAddReview = () => {
    if (!newReview.user || !newReview.comment) return;
    setReviews([newReview, ...reviews]);
    setNewReview({ user: "", comment: "", rating: 5 });
  };

  return (
    <div className="doctor-detail-page">
      <h2>{doctor.name}</h2>
      <p><strong>Qualifications:</strong> {doctor.qualifications}</p>
      <p><strong>Specialty:</strong> {doctor.specialty}</p>
      <p><strong>Experience:</strong> {doctor.experience}</p>
      <p><strong>Rating:</strong> ⭐ {doctor.rating}</p>
      <p><strong>Bio:</strong> {doctor.bio}</p>
      <p><strong>Timings:</strong> {doctor.timings}</p>
      <p><strong>Contact:</strong> {doctor.contact}</p>

      <h3>Patient Stories</h3>
      <div className="reviews">
        {reviews.map((review, index) => (
          <div key={index} className="review-card">
            <p><strong>{review.user}</strong> ⭐ {review.rating}</p>
            <p>{review.comment}</p>
          </div>
        ))}
      </div>

      <h3>Add Your Review</h3>
      <div className="add-review">
        <input
          type="text"
          placeholder="Your Name"
          value={newReview.user}
          onChange={(e) => setNewReview({ ...newReview, user: e.target.value })}
        />
        <textarea
          placeholder="Your Review"
          value={newReview.comment}
          onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
        />
        <label>
          Rating:
          <select
            value={newReview.rating}
            onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
          >
            <option value={5}>⭐⭐⭐⭐⭐</option>
            <option value={4}>⭐⭐⭐⭐</option>
            <option value={3}>⭐⭐⭐</option>
            <option value={2}>⭐⭐</option>
            <option value={1}>⭐</option>
          </select>
        </label>
        <button onClick={handleAddReview}>Submit Review</button>
      </div>
    </div>
  );
}

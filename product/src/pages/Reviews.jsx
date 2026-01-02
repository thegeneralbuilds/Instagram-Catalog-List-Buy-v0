import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Reviews.css";

const initialReviews = [
  {
    id: 1,
    name: "Sarah",
    rating: 5,
    text: "Amazing quality! The dress I bought fits perfectly and the vintage touch is incredible.",
    date: "2025-12-25",
  },
  {
    id: 2,
    name: "John",
    rating: 5,
    text: "Great service and fast delivery. The jacket is exactly as described!",
    date: "2025-12-20",
  },
  {
    id: 3,
    name: "Priya",
    rating: 4,
    text: "Love the collection! A bit pricey but totally worth it for vintage pieces.",
    date: "2025-12-15",
  },
];

function Reviews() {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState({ name: "", rating: 5, text: "" });
  const [showForm, setShowForm] = useState(false);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (newReview.name && newReview.text) {
      setReviews([
        {
          id: reviews.length + 1,
          ...newReview,
          date: new Date().toISOString().split('T')[0],
        },
        ...reviews,
      ]);
      setNewReview({ name: "", rating: 5, text: "" });
      setShowForm(false);
    }
  };

  const averageRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <div className="reviews-page">
      <button className="back-btn" onClick={() => navigate("/")}>← Back</button>
      
      <header className="reviews-header">
        <h1>Customer Reviews</h1>
        <div className="rating-summary">
          <span className="avg-rating">⭐ {averageRating}</span>
          <p>Based on {reviews.length} reviews</p>
        </div>
      </header>

      <section className="reviews-container">
        <button 
          className="add-review-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close" : "✍️ Leave a Review"}
        </button>

        {showForm && (
          <form className="review-form" onSubmit={handleSubmitReview}>
            <input
              type="text"
              placeholder="Your name"
              value={newReview.name}
              onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
              required
            />
            <div className="rating-input">
              <label>Rating:</label>
              <select
                value={newReview.rating}
                onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
              >
                <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                <option value={4}>⭐⭐⭐⭐ Good</option>
                <option value={3}>⭐⭐⭐ Average</option>
                <option value={2}>⭐⭐ Poor</option>
                <option value={1}>⭐ Terrible</option>
              </select>
            </div>
            <textarea
              placeholder="Share your experience..."
              value={newReview.text}
              onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
              required
              rows="4"
            />
            <button type="submit" className="submit-btn">Post Review</button>
          </form>
        )}

        <div className="reviews-list">
          {reviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <h3>{review.name}</h3>
                <span className="review-rating">
                  {"⭐".repeat(review.rating)}
                </span>
              </div>
              <p className="review-date">{new Date(review.date).toLocaleDateString()}</p>
              <p className="review-text">{review.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Reviews;

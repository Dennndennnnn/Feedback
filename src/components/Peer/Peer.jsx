import React from "react";
import "./Peer.css";
import { useNavigate } from "react-router-dom";

const PeerFeedback = () => {
  const navigate = useNavigate();

  return (
    <div className="peer-container">
      {/* Header */}
      <div className="peer-header">
        <button className="back-btn" onClick={() => navigate("/home")}>←</button>
        <h2 className="peer-title">Peer Feedback</h2>
        <button className="search-btn">🔍</button>
      </div>

      <hr className="divider" />

      {/* Feedback Section */}
      <div className="peer-section">
        <h3 className="peer-subtitle">📩 All Feedback</h3>

        {/* Feedback 1 */}
        <div className="feedback-card">
          <p className="feedback-title">Mission: Space Chemistry Lab</p>
          <p className="feedback-author">Jordan Smith</p>
          <p className="feedback-text">
            “Great hypothesis! Try adding more data in your analysis for stronger results.”
          </p>

          <div className="feedback-bottom">
            <div className="feedback-rating">⭐⭐⭐⭐☆</div>
            <div className="feedback-date">Nov 4, 2025</div>
          </div>

          <div className="feedback-helpful">
            <span className="feedback-helpful-text">Was this review helpful?</span>
            <div className="feedback-helpful-options">
              <button>Yes</button>
              <button>No</button>
            </div>
          </div>
        </div>

        {/* Feedback 2 */}
        <div className="feedback-card">
          <p className="feedback-title">Zoe’s Essay</p>
          <p className="feedback-author">Lucas Fernandez</p>
          <p className="feedback-text">
            “Nice comparison of plant and animal cells! You could expand the part about
            cellular adaptation in microgravity.”
          </p>

          <div className="feedback-bottom">
            <div className="feedback-rating">⭐⭐⭐☆☆</div>
            <div className="feedback-date">Nov 2, 2025</div>
          </div>

          <div className="feedback-helpful">
            <span className="feedback-helpful-text">Was this review helpful?</span>
            <div className="feedback-helpful-options">
              <button>Yes</button>
              <button>No</button>
            </div>
          </div>
        </div>

        {/* Feedback 3 */}
        <div className="feedback-card">
          <p className="feedback-title">Science Exploration Report</p>
          <p className="feedback-author">Mia Johnson</p>
          <p className="feedback-text">
            “Excellent teamwork and clear data visualization! Try summarizing key results
            in your conclusion.”
          </p>

          <div className="feedback-bottom">
            <div className="feedback-rating">⭐⭐⭐⭐⭐</div>
            <div className="feedback-date">Nov 1, 2025</div>
          </div>

          <div className="feedback-helpful">
            <span className="feedback-helpful-text">Was this review helpful?</span>
            <div className="feedback-helpful-options">
              <button>Yes</button>
              <button>No</button>
            </div>
          </div>
        </div>

        {/* See All Label/Button */}
        <button className="see-all-btn">See All →</button>
      </div>
    </div>
  );
};

export default PeerFeedback;

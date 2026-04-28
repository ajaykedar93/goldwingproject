import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Visit = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    age: "",
    location: "",
    reference: "",
    visitTime: "",
  });

  const [successData, setSuccessData] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const now = new Date();

    const bookingDate = now.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const bookingTime = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const bookingData = {
      ...formData,
      bookingDate,
      bookingTime,
      status: "Pending",
      ticketPrice: "₹2500 Per Person",
      localDiscount: "Available for Local Person",
    };

    setSuccessData(bookingData);
  };

  const goToBookingStatus = () => {
    navigate("/booking-status", {
      state: successData,
    });
  };

  return (
    <>
      <style>{`
        .visit-page {
          min-height: 100vh;
          background:
            radial-gradient(circle at top left, rgba(255, 213, 0, 0.28), transparent 30%),
            radial-gradient(circle at bottom right, rgba(255, 149, 0, 0.22), transparent 32%),
            linear-gradient(135deg, #fffdf3 0%, #fff8df 45%, #ffffff 100%);
          padding: 70px 0;
          color: #1f2937;
        }

        .visit-top {
          text-align: center;
          margin-bottom: 42px;
        }

        .visit-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fff3bf;
          color: #8a5a00;
          border: 1px solid #ffd43b;
          padding: 10px 20px;
          border-radius: 999px;
          font-size: 0.9rem;
          font-weight: 800;
          margin-bottom: 18px;
          box-shadow: 0 8px 22px rgba(255, 193, 7, 0.18);
        }

        .visit-title {
          font-size: 3rem;
          font-weight: 900;
          margin-bottom: 14px;
          color: #111827;
          line-height: 1.15;
        }

        .visit-title span {
          background: linear-gradient(90deg, #f59e0b, #eab308);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .visit-subtitle {
          max-width: 780px;
          margin: 0 auto;
          color: #5b6472;
          font-size: 1.05rem;
          line-height: 1.8;
        }

        .visit-card {
          background: rgba(255,255,255,0.88);
          border: 1px solid rgba(234, 179, 8, 0.22);
          border-radius: 32px;
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.12);
          overflow: hidden;
          backdrop-filter: blur(14px);
        }

        .visit-left {
          height: 100%;
          padding: 38px;
          background:
            linear-gradient(160deg, #fff7cc 0%, #ffffff 55%, #fff3bf 100%);
          border-right: 1px solid rgba(234, 179, 8, 0.24);
        }

        .visit-right {
          height: 100%;
          padding: 38px;
          background: #ffffff;
        }

        .visit-section-title {
          font-size: 1.65rem;
          font-weight: 900;
          color: #111827;
          margin-bottom: 16px;
        }

        .visit-section-title span {
          color: #d97706;
        }

        .visit-text {
          color: #5b6472;
          line-height: 1.8;
          margin-bottom: 20px;
        }

        .visit-price-box,
        .visit-note-box {
          background: #ffffff;
          border: 1px solid rgba(234, 179, 8, 0.28);
          border-radius: 24px;
          padding: 24px;
          margin-bottom: 18px;
          box-shadow: 0 14px 34px rgba(234, 179, 8, 0.10);
          transition: 0.3s ease;
        }

        .visit-price-box:hover,
        .visit-note-box:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 42px rgba(234, 179, 8, 0.16);
        }

        .visit-price-tag {
          display: inline-block;
          background: linear-gradient(90deg, #f59e0b, #facc15);
          color: #111827;
          font-weight: 900;
          padding: 8px 15px;
          border-radius: 999px;
          font-size: 0.85rem;
          margin-bottom: 16px;
        }

        .visit-price {
          font-size: 2.6rem;
          font-weight: 950;
          color: #d97706;
          line-height: 1.1;
        }

        .visit-price-small {
          color: #6b7280;
          margin-top: 4px;
          font-weight: 600;
        }

        .visit-local-discount {
          margin-top: 14px;
          color: #4b5563;
          line-height: 1.7;
        }

        .visit-local-discount strong,
        .visit-note-box strong {
          color: #b45309;
        }

        .visit-icon-line {
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }

        .visit-icon-circle {
          width: 42px;
          height: 42px;
          min-width: 42px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f59e0b, #facc15);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #111827;
          font-size: 1.2rem;
          box-shadow: 0 8px 18px rgba(245, 158, 11, 0.24);
        }

        .form-label {
          color: #374151;
          font-weight: 800;
          margin-bottom: 8px;
          font-size: 0.92rem;
        }

        .visit-input,
        .visit-select {
          width: 100%;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          color: #111827;
          padding: 14px 16px;
          outline: none;
          transition: 0.3s ease;
          font-weight: 500;
        }

        .visit-input::placeholder {
          color: #9ca3af;
        }

        .visit-input:focus,
        .visit-select:focus {
          background: #ffffff;
          border-color: #f59e0b;
          box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.12);
        }

        .visit-btn {
          width: 100%;
          margin-top: 18px;
          background: linear-gradient(90deg, #111827, #d97706);
          border: none;
          color: #ffffff;
          font-weight: 900;
          padding: 15px 22px;
          border-radius: 999px;
          font-size: 1rem;
          transition: 0.3s ease;
          box-shadow: 0 14px 30px rgba(217, 119, 6, 0.28);
        }

        .visit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 18px 38px rgba(217, 119, 6, 0.38);
        }

        .visit-success-box {
          margin-top: 24px;
          background: linear-gradient(135deg, #ecfdf5, #ffffff);
          border: 1px solid rgba(34, 197, 94, 0.30);
          border-radius: 22px;
          padding: 22px;
          box-shadow: 0 12px 28px rgba(34, 197, 94, 0.10);
        }

        .visit-success-title {
          font-size: 1.25rem;
          font-weight: 900;
          color: #15803d;
          margin-bottom: 10px;
        }

        .visit-success-text {
          color: #4b5563;
          line-height: 1.8;
          margin-bottom: 16px;
        }

        .visit-success-text strong {
          color: #b45309;
        }

        .visit-status-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: linear-gradient(90deg, #16a34a, #22c55e);
          color: #ffffff;
          border: none;
          text-decoration: none;
          padding: 12px 24px;
          border-radius: 999px;
          font-weight: 900;
          transition: 0.3s ease;
          box-shadow: 0 12px 24px rgba(34,197,94,0.24);
        }

        .visit-status-btn:hover {
          color: #ffffff;
          transform: translateY(-2px);
        }

        @media (max-width: 991.98px) {
          .visit-title {
            font-size: 2.3rem;
          }

          .visit-left {
            border-right: none;
            border-bottom: 1px solid rgba(234, 179, 8, 0.24);
          }
        }

        @media (max-width: 767.98px) {
          .visit-page {
            padding: 50px 0;
          }

          .visit-title {
            font-size: 1.9rem;
          }

          .visit-left,
          .visit-right {
            padding: 24px 18px;
          }

          .visit-price {
            font-size: 2.1rem;
          }
        }
      `}</style>

      <div className="visit-page">
        <div className="container">
          <div className="visit-top">
            <div className="visit-badge">
              <i className="bi bi-ticket-perforated-fill"></i>
              Visit Ticket Booking
            </div>

            <h1 className="visit-title">
              Book Your <span>Adventure Visit</span>
            </h1>

            <p className="visit-subtitle">
              Fill all details correctly. After booking, your status will remain
              pending until company contact and payment confirmation.
            </p>
          </div>

          <div className="visit-card">
            <div className="row g-0">
              <div className="col-lg-5">
                <div className="visit-left">
                  <h2 className="visit-section-title">
                    Ticket <span>Details</span>
                  </h2>

                  <div className="visit-price-box">
                    <div className="visit-price-tag">Current Offer</div>
                    <div className="visit-price">₹2500</div>
                    <div className="visit-price-small">Per Person</div>

                    <div className="visit-local-discount">
                      <strong>Local Person Additional Discount</strong> is
                      available. Final local discount will be confirmed by the
                      company team.
                    </div>
                  </div>

                  <div className="visit-note-box">
                    <div className="visit-icon-line">
                      <div className="visit-icon-circle">
                        <i className="bi bi-person-vcard-fill"></i>
                      </div>
                      <p className="visit-text mb-0">
                        <strong>Aadhar Card is mandatory</strong> at visit time.
                        Please carry original or valid proof while coming.
                      </p>
                    </div>
                  </div>

                  <div className="visit-note-box">
                    <div className="visit-icon-line">
                      <div className="visit-icon-circle">
                        <i className="bi bi-check-circle-fill"></i>
                      </div>
                      <p className="visit-text mb-0">
                        <strong>Booking Process:</strong> Fill form, submit
                        booking, wait for company contact, complete payment, then
                        ticket will be confirmed.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <div className="visit-right">
                  <h2 className="visit-section-title">
                    Booking <span>Form</span>
                  </h2>

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label">Full Name</label>
                        <input
                          type="text"
                          name="fullName"
                          className="visit-input"
                          placeholder="Enter full name"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">Mobile Number</label>
                        <input
                          type="tel"
                          name="mobile"
                          className="visit-input"
                          placeholder="Enter mobile number"
                          value={formData.mobile}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">
                          Email <small>(Optional)</small>
                        </label>
                        <input
                          type="email"
                          name="email"
                          className="visit-input"
                          placeholder="Enter email"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">Age</label>
                        <input
                          type="number"
                          name="age"
                          className="visit-input"
                          placeholder="Enter age"
                          value={formData.age}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">Location</label>
                        <input
                          type="text"
                          name="location"
                          className="visit-input"
                          placeholder="Enter your location"
                          value={formData.location}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">Reference</label>
                        <select
                          name="reference"
                          className="visit-select"
                          value={formData.reference}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select reference</option>
                          <option value="Hoarding">Hoarding</option>
                          <option value="Facebook">Facebook</option>
                          <option value="Instagram">Instagram</option>
                          <option value="Other Person Refer">
                            Other Person Refer
                          </option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div className="col-12">
                        <label className="form-label">Preferred Visit Time</label>
                        <input
                          type="text"
                          name="visitTime"
                          className="visit-input"
                          placeholder="Example: 5 PM to 7 PM"
                          value={formData.visitTime}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-12">
                        <button type="submit" className="visit-btn">
                          <i className="bi bi-check2-circle me-2"></i>
                          Book Now
                        </button>
                      </div>
                    </div>
                  </form>

                  {successData && (
                    <div className="visit-success-box">
                      <div className="visit-success-title">
                        Booking Submitted Successfully
                      </div>

                      <div className="visit-success-text">
                        Your booking form has been submitted successfully.
                        Current status is <strong>Pending</strong>. Company will
                        contact you for confirmation and payment details.
                      </div>

                      <button
                        type="button"
                        className="visit-status-btn"
                        onClick={goToBookingStatus}
                      >
                        Booking Status
                        <i className="bi bi-arrow-right-circle-fill"></i>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Visit;
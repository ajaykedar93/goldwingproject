import React from "react";
import { useLocation, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const BookingStatus = () => {
  const { state } = useLocation();

  if (!state) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #090909 0%, #141414 45%, #0f0f0f 100%)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "30px",
        }}
      >
        <div
          style={{
            maxWidth: "650px",
            width: "100%",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,215,0,0.14)",
            borderRadius: "24px",
            padding: "30px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontWeight: "800", marginBottom: "12px" }}>
            No Booking Data Found
          </h2>
          <p style={{ color: "rgba(255,255,255,0.74)", marginBottom: "18px" }}>
            Please fill the booking form first.
          </p>
          <Link
            to="/visit"
            style={{
              display: "inline-block",
              background: "#ffd700",
              color: "#000",
              textDecoration: "none",
              padding: "12px 22px",
              borderRadius: "999px",
              fontWeight: "800",
            }}
          >
            Go to Visit Page
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        .booking-page {
          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(255,215,0,0.10), transparent 28%),
            linear-gradient(135deg, #090909 0%, #141414 45%, #0f0f0f 100%);
          color: #fff;
          padding: 80px 0;
        }

        .booking-wrapper {
          max-width: 900px;
          margin: 0 auto;
        }

        .booking-card {
          background: linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,215,0,0.04));
          border: 1px solid rgba(255,215,0,0.14);
          border-radius: 28px;
          padding: 34px;
          box-shadow: 0 14px 34px rgba(0,0,0,0.22);
        }

        .booking-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 215, 0, 0.12);
          color: #ffd700;
          border: 1px solid rgba(255, 215, 0, 0.22);
          padding: 10px 18px;
          border-radius: 999px;
          font-size: 0.9rem;
          font-weight: 700;
          margin-bottom: 18px;
        }

        .booking-title {
          font-size: 2.4rem;
          font-weight: 900;
          margin-bottom: 12px;
        }

        .booking-title span {
          color: #ffd700;
        }

        .booking-subtitle {
          color: rgba(255,255,255,0.76);
          line-height: 1.8;
          margin-bottom: 26px;
        }

        .booking-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .booking-item {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 18px;
          padding: 16px;
        }

        .booking-label {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.60);
          margin-bottom: 6px;
        }

        .booking-value {
          font-weight: 700;
          color: #fff;
          word-break: break-word;
        }

        .booking-status {
          display: inline-block;
          background: rgba(255, 193, 7, 0.16);
          color: #ffd700;
          border: 1px solid rgba(255,215,0,0.20);
          padding: 8px 14px;
          border-radius: 999px;
          font-weight: 800;
        }

        .booking-note {
          margin-top: 22px;
          background: rgba(255,255,255,0.04);
          border-left: 4px solid #ffd700;
          padding: 16px 18px;
          border-radius: 14px;
          color: rgba(255,255,255,0.84);
          line-height: 1.8;
        }

        .booking-note strong {
          color: #ffd700;
        }

        .booking-actions {
          margin-top: 24px;
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .booking-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffd700;
          color: #000;
          text-decoration: none;
          padding: 12px 22px;
          border-radius: 999px;
          font-weight: 800;
        }

        .booking-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.05);
          color: #fff;
          text-decoration: none;
          padding: 12px 22px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.10);
          font-weight: 700;
        }

        @media (max-width: 767.98px) {
          .booking-page {
            padding: 60px 0;
          }

          .booking-card {
            padding: 24px 18px;
          }

          .booking-title {
            font-size: 1.9rem;
          }

          .booking-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="booking-page">
        <div className="container">
          <div className="booking-wrapper">
            <div className="booking-card">
              <div className="booking-badge">
                <i className="bi bi-clock-history"></i>
                Booking Status
              </div>

              <h1 className="booking-title">
                Your Booking <span>Status</span>
              </h1>

              <p className="booking-subtitle">
                Here are your submitted booking details. Your current ticket
                status is pending until company contact and payment confirmation.
              </p>

              <div className="booking-grid">
                <div className="booking-item">
                  <div className="booking-label">Full Name</div>
                  <div className="booking-value">{state.fullName}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Mobile Number</div>
                  <div className="booking-value">{state.mobile}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Email</div>
                  <div className="booking-value">{state.email || "Not Provided"}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Age</div>
                  <div className="booking-value">{state.age}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Location</div>
                  <div className="booking-value">{state.location}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Reference</div>
                  <div className="booking-value">{state.reference}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Preferred Visit Time</div>
                  <div className="booking-value">{state.visitTime}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Ticket Price</div>
                  <div className="booking-value">{state.ticketPrice}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Local Discount</div>
                  <div className="booking-value">{state.localDiscount}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Booking Date</div>
                  <div className="booking-value">{state.bookingDate}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Booking Time</div>
                  <div className="booking-value">{state.bookingTime}</div>
                </div>

                <div className="booking-item">
                  <div className="booking-label">Status</div>
                  <div className="booking-value">
                    <span className="booking-status">{state.status}</span>
                  </div>
                </div>
              </div>

              <div className="booking-note">
                <strong>Important:</strong> Please carry your Aadhar Card at visit
                time. Company will contact you for payment confirmation. After
                payment confirmation, your ticket will be successfully booked.
              </div>

              <div className="booking-actions">
                <Link to="/visit" className="booking-btn">
                  <i className="bi bi-arrow-left-circle-fill"></i>
                  Back to Visit Page
                </Link>

                <a href="tel:9165659595" className="booking-btn-outline">
                  <i className="bi bi-telephone-fill"></i>
                  Contact Company
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingStatus;
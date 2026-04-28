import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import logo from "../../assets/goldwings_logo.png";

const Footer = () => {
  return (
    <>
      <style>{`
        .gw-footer {
          position: relative;
          background: linear-gradient(135deg, #090909 0%, #141414 45%, #0f0f0f 100%);
          color: #ffffff;
          padding: 28px 0 18px;
          border-top: 1px solid rgba(255, 215, 0, 0.16);
          overflow: hidden;
        }

        .gw-footer::before {
          content: "";
          position: absolute;
          top: -80px;
          left: -80px;
          width: 180px;
          height: 180px;
          background: rgba(255, 215, 0, 0.04);
          filter: blur(35px);
          border-radius: 50%;
        }

        .gw-footer::after {
          content: "";
          position: absolute;
          bottom: -90px;
          right: -90px;
          width: 200px;
          height: 200px;
          background: rgba(255, 215, 0, 0.03);
          filter: blur(40px);
          border-radius: 50%;
        }

        .gw-footer-content {
          position: relative;
          z-index: 2;
        }

        .gw-footer-brand {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .gw-footer-logo {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid #ffd700;
          background: #111;
          flex-shrink: 0;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
        }

        .gw-footer-logo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .gw-footer-title {
          margin: 0;
          font-size: 1.3rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.1;
        }

        .gw-footer-title span {
          color: #ffd700;
        }

        .gw-footer-subtitle {
          margin: 3px 0 0;
          color: rgba(255,255,255,0.68);
          font-size: 0.72rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: 500;
        }

        .gw-footer-text {
          color: rgba(255,255,255,0.72);
          font-size: 0.94rem;
          line-height: 1.7;
          margin: 12px 0 0;
          max-width: 420px;
        }

        .gw-social-wrap {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          flex-wrap: wrap;
        }

        .gw-social-icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(255, 215, 0, 0.22);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          text-decoration: none;
          background: rgba(255,255,255,0.04);
          transition: all 0.3s ease;
          font-size: 1rem;
        }

        .gw-social-icon:hover {
          background: #ffd700;
          color: #000000;
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(255, 215, 0, 0.20);
        }

        .gw-footer-divider {
          border-top: 1px solid rgba(255,255,255,0.08);
          margin-top: 18px;
          padding-top: 14px;
        }

        .gw-copyright {
          color: rgba(255,255,255,0.58);
          font-size: 0.9rem;
          margin: 0;
        }

        .gw-bottom-links {
          display: flex;
          justify-content: flex-end;
          gap: 18px;
          flex-wrap: wrap;
        }

        .gw-bottom-links a {
          color: rgba(255,255,255,0.60);
          text-decoration: none;
          font-size: 0.9rem;
          transition: 0.3s ease;
        }

        .gw-bottom-links a:hover {
          color: #ffd700;
        }

        @media (max-width: 767.98px) {
          .gw-footer {
            padding: 24px 0 16px;
          }

          .gw-footer-brand {
            align-items: flex-start;
          }

          .gw-footer-logo {
            width: 50px;
            height: 50px;
          }

          .gw-footer-title {
            font-size: 1.1rem;
          }

          .gw-footer-subtitle {
            font-size: 0.66rem;
            letter-spacing: 1.6px;
          }

          .gw-footer-text {
            font-size: 0.88rem;
            max-width: 100%;
          }

          .gw-social-wrap {
            justify-content: flex-start;
            margin-top: 14px;
          }

          .gw-bottom-links {
            justify-content: flex-start;
            margin-top: 10px;
            gap: 12px;
          }

          .gw-copyright {
            font-size: 0.84rem;
          }
        }
      `}</style>

      <footer className="gw-footer">
        <div className="container gw-footer-content">
          <div className="row align-items-center g-4">
            <div className="col-lg-7 col-md-7">
              <div className="gw-footer-brand">
                <div className="gw-footer-logo">
                  <img src={logo} alt="GoldWings Adventure Logo" />
                </div>

                <div>
                  <h2 className="gw-footer-title">
                    <span>GoldWings</span> Adventure
                  </h2>
                  <p className="gw-footer-subtitle">Sport Club</p>
                </div>
              </div>

              <p className="gw-footer-text">
                Premium indoor sports, adventure activities, and exciting fun
                experiences for families, youth, and groups.
              </p>
            </div>

            <div className="col-lg-5 col-md-5">
              <div className="gw-social-wrap">
                <a href="#" className="gw-social-icon" aria-label="Instagram">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="#" className="gw-social-icon" aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#" className="gw-social-icon" aria-label="YouTube">
                  <i className="bi bi-youtube"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="gw-footer-divider">
            <div className="row align-items-center">
              <div className="col-md-6">
                <p className="gw-copyright">
                  © 2026 GoldWings Adventure Sport Club. All rights reserved.
                </p>
              </div>

              <div className="col-md-6">
                <div className="gw-bottom-links">
                  <a href="#">Privacy Policy</a>
                  <a href="#">Terms & Conditions</a>
                  <a href="#">Support</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
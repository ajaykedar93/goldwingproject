import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import logo from "../../assets/goldwings_logo.png";

const Navbar = () => {
  return (
    <>
      <style>{`
        .gw-navbar-wrapper {
          width: 100%;
          background:
            linear-gradient(135deg, #090909 0%, #171717 45%, #111111 100%);
          border-bottom: 1px solid rgba(255, 215, 0, 0.22);
          position: sticky;
          top: 0;
          z-index: 999;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.28);
        }

        .gw-navbar {
          min-height: 118px;
          padding-top: 14px;
          padding-bottom: 14px;
        }

        .gw-brand {
          display: flex;
          align-items: center;
          gap: 16px;
          text-decoration: none;
          min-width: 0;
        }

        .gw-logo-box {
          width: 78px;
          height: 78px;
          border-radius: 50%;
          overflow: hidden;
          border: 2.5px solid #ffd700;
          box-shadow:
            0 0 0 4px rgba(255, 215, 0, 0.08),
            0 8px 20px rgba(0, 0, 0, 0.25);
          background: #111;
          flex-shrink: 0;
        }

        .gw-logo-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .gw-text-box {
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 0;
        }

        .gw-title {
          margin: 0;
          font-size: 2.2rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.05;
          letter-spacing: 0.4px;
          white-space: nowrap;
        }

        .gold-text {
          color: #ffd700;
          text-shadow: 0 0 12px rgba(255, 215, 0, 0.14);
        }

        .gw-subtitle {
          margin: 4px 0 0;
          font-size: 0.9rem;
          color: #d1d1d1;
          letter-spacing: 3px;
          text-transform: uppercase;
          font-weight: 500;
          white-space: nowrap;
        }

        .gw-nav-link {
          color: #ffffff !important;
          margin: 0 6px;
          padding: 10px 16px !important;
          border-radius: 999px;
          font-weight: 600;
          transition: all 0.3s ease;
          position: relative;
          text-decoration: none;
        }

        .gw-nav-link:hover,
        .gw-nav-link:focus {
          color: #000000 !important;
          background: #ffd700;
          font-weight: 700;
          box-shadow: 0 8px 18px rgba(255, 215, 0, 0.28);
        }

        .gw-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          background: #ffd700;
          border: none;
          color: #000000;
          padding: 12px 22px;
          border-radius: 999px;
          font-weight: 800;
          font-size: 0.98rem;
          transition: all 0.3s ease;
          box-shadow: 0 8px 18px rgba(255, 215, 0, 0.22);
        }

        .gw-btn:hover,
        .gw-btn:focus {
          background: #ffd700;
          color: #000000;
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(255, 215, 0, 0.34);
        }

        .navbar-toggler {
          border: 1px solid rgba(255, 215, 0, 0.35) !important;
          padding: 8px 10px;
          border-radius: 12px;
          background: rgba(255,255,255,0.95) !important;
          box-shadow: none !important;
        }

        .navbar-toggler:focus {
          box-shadow: 0 0 0 3px rgba(255, 215, 0, 0.18) !important;
        }

        .navbar-toggler-icon {
          width: 1.2em;
          height: 1.2em;
        }

        @media (max-width: 991.98px) {
          .gw-navbar {
            min-height: 104px;
            padding-top: 12px;
            padding-bottom: 12px;
          }

          .gw-logo-box {
            width: 68px;
            height: 68px;
          }

          .gw-title {
            font-size: 1.7rem;
            white-space: normal;
          }

          .gw-subtitle {
            font-size: 0.78rem;
            letter-spacing: 2.2px;
            white-space: normal;
          }

          .navbar-collapse {
            margin-top: 14px;
            padding-top: 14px;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
          }

          .gw-nav-link {
            margin: 4px 0;
            display: inline-block;
            width: 100%;
            text-align: left;
          }

          .gw-btn {
            margin-top: 10px;
            width: 100%;
          }
        }

        @media (max-width: 575.98px) {
          .gw-navbar {
            min-height: 96px;
          }

          .gw-brand {
            gap: 12px;
            max-width: calc(100% - 60px);
          }

          .gw-logo-box {
            width: 60px;
            height: 60px;
          }

          .gw-title {
            font-size: 1.25rem;
            line-height: 1.15;
            white-space: normal;
          }

          .gw-subtitle {
            font-size: 0.65rem;
            letter-spacing: 1.7px;
          }
        }
      `}</style>

      <nav className="navbar navbar-expand-lg gw-navbar-wrapper">
        <div className="container-fluid px-3 px-md-4 px-lg-4 gw-navbar">
          <Link className="gw-brand" to="/">
            <div className="gw-logo-box">
              <img src={logo} alt="GoldWings Adventure Logo" />
            </div>

            <div className="gw-text-box">
              <h1 className="gw-title">
                <span className="gold-text">GoldWings</span> Adventure
              </h1>
              <p className="gw-subtitle">Sport Club</p>
            </div>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbar"
            aria-controls="navbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="navbar">
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item">
                <Link className="nav-link gw-nav-link" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <a className="nav-link gw-nav-link" href="/about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link gw-nav-link" href="/gallery">
                  Gallery
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link gw-nav-link" href="/contact">
                  Contact
                </a>
              </li>
              <li className="nav-item ms-lg-2">
                <Link to="/visit" className="gw-btn">
                  Visit Now
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
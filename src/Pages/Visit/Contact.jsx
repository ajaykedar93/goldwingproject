import React from "react";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  const phone = "9128289595";
  const email = "goldwingofficial@gmail.com";

  return (
    <>
      {/* Internal CSS */}
      <style>{`
        .contact-hero {
          background: linear-gradient(135deg, #000000, #1a1a1a, #d4af37);
          color: white;
          padding: 80px 20px;
          text-align: center;
        }

        .contact-hero h1 {
          font-size: 3rem;
          font-weight: 700;
        }

        .contact-card {
          border-radius: 20px;
          padding: 25px;
          background: white;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          transition: 0.3s;
        }

        .contact-card:hover {
          transform: translateY(-5px);
        }

        .icon-box {
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          color: white;
          font-size: 24px;
        }

        .whatsapp { background: #25D366; }
        .phone { background: #d4af37; }
        .email { background: #007bff; }
        .address { background: #ff7a00; }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          border-radius: 12px;
          margin-bottom: 15px;
          transition: 0.3s;
          text-decoration: none;
          color: black;
        }

        .contact-item:hover {
          background: #f5f5f5;
        }

        .form-control {
          border-radius: 10px;
          padding: 12px;
        }

        .btn-custom {
          background: linear-gradient(to right, #000, #d4af37);
          color: white;
          border-radius: 12px;
          padding: 12px;
          font-weight: 600;
        }

        .btn-custom:hover {
          opacity: 0.9;
        }

        .floating-btn {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: #25D366;
          color: white;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 28px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.3);
          z-index: 1000;
        }
      `}</style>

      {/* Hero */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We are here to help you anytime</p>
      </div>

      {/* Main */}
      <div className="container my-5">
        <div className="row g-4">
          
          {/* Left */}
          <div className="col-lg-6">
            <div className="contact-card">
              <h3 className="mb-3">Get in Touch</h3>

              <a
                href={`https://wa.me/91${phone}`}
                target="_blank"
                className="contact-item"
              >
                <div className="icon-box whatsapp">
                  <FaWhatsapp />
                </div>
                <div>
                  <strong>WhatsApp</strong>
                  <div>+91 {phone}</div>
                </div>
              </a>

              <a href={`tel:+91${phone}`} className="contact-item">
                <div className="icon-box phone">
                  <FaPhoneAlt />
                </div>
                <div>
                  <strong>Call Us</strong>
                  <div>+91 {phone}</div>
                </div>
              </a>

              <a href={`mailto:${email}`} className="contact-item">
                <div className="icon-box email">
                  <FaEnvelope />
                </div>
                <div>
                  <strong>Email</strong>
                  <div>{email}</div>
                </div>
              </a>

              <div className="contact-item">
                <div className="icon-box address">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <strong>Address</strong>
                  <div>
                    Sai Pandhari Nagar, Pimpalvadi, Shirdi <br />
                    Near Bharat Petrol Pump
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="col-lg-6">
            <div className="contact-card">
              <h3 className="mb-3">Send Message</h3>

              <form>
                <input
                  className="form-control mb-3"
                  placeholder="Your Name"
                />
                <input
                  className="form-control mb-3"
                  placeholder="Mobile Number"
                />
                <input
                  className="form-control mb-3"
                  placeholder="Email"
                />
                <textarea
                  className="form-control mb-3"
                  rows="4"
                  placeholder="Message"
                ></textarea>

                <button className="btn btn-custom w-100">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="contact-card mt-5">
          <h4 className="mb-3">Our Location</h4>
          <iframe
            src="https://www.google.com/maps?q=Shirdi&output=embed"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: "10px" }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/91${phone}`}
        target="_blank"
        className="floating-btn"
      >
        <FaWhatsapp />
      </a>
    </>
  );
};

export default Contact;
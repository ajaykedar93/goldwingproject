import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Gallery = () => {
  const galleryItems = [
    {
      type: "photo",
      title: "Paramotor Flying",
      text: "Feel the sky with GoldWings adventure experience.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    },
    {
      type: "photo",
      title: "Adventure Moments",
      text: "Enjoy unforgettable moments with friends and family.",
      image:
        "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80",
    },
    {
      type: "video",
      title: "Flying Experience",
      text: "Watch visitors enjoying their adventure journey.",
      image:
        "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=900&q=80",
    },
    {
      type: "photo",
      title: "Outdoor Fun",
      text: "Perfect place for group activities and happy memories.",
      image:
        "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
    },
    {
      type: "video",
      title: "Coming Soon Games",
      text: "More adventure games and sports activities launching soon.",
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
    },
    {
      type: "photo",
      title: "Happy Visitors",
      text: "Capture your best memories at GoldWings Adventure Sport Club.",
      image:
        "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <>
      <style>{`
        .gallery-page {
          min-height: 100vh;
          background:
            radial-gradient(circle at top left, rgba(255, 214, 10, 0.25), transparent 30%),
            radial-gradient(circle at bottom right, rgba(255, 145, 0, 0.18), transparent 32%),
            linear-gradient(135deg, #fffdf5 0%, #fff7d6 45%, #ffffff 100%);
          color: #111827;
          overflow: hidden;
        }

        .gallery-hero {
          position: relative;
          padding: 90px 0 75px;
          background: linear-gradient(135deg, #070707 0%, #1f1f1f 55%, #b8860b 100%);
          color: #fff;
          text-align: center;
        }

        .gallery-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 20% 25%, rgba(255, 215, 0, 0.28), transparent 28%),
            radial-gradient(circle at 85% 30%, rgba(255, 255, 255, 0.14), transparent 24%);
        }

        .gallery-hero-content {
          position: relative;
          z-index: 2;
        }

        .gallery-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: 999px;
          background: rgba(255, 215, 0, 0.14);
          border: 1px solid rgba(255, 215, 0, 0.35);
          color: #ffd700;
          font-weight: 900;
          margin-bottom: 18px;
          letter-spacing: 0.5px;
        }

        .gallery-title {
          font-size: 3.4rem;
          font-weight: 950;
          line-height: 1.1;
          margin-bottom: 18px;
        }

        .gallery-title span {
          color: #ffd700;
        }

        .gallery-subtitle {
          max-width: 820px;
          margin: auto;
          font-size: 1.08rem;
          color: rgba(255,255,255,0.82);
          line-height: 1.8;
        }

        .gallery-section {
          padding: 70px 0;
        }

        .gallery-top-card {
          margin-top: -38px;
          position: relative;
          z-index: 5;
          background: rgba(255,255,255,0.95);
          border: 1px solid rgba(234, 179, 8, 0.25);
          border-radius: 30px;
          padding: 28px;
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.14);
        }

        .gallery-stat {
          text-align: center;
          padding: 12px;
        }

        .gallery-stat h3 {
          font-size: 2rem;
          font-weight: 950;
          color: #d97706;
          margin-bottom: 4px;
        }

        .gallery-stat p {
          color: #5b6472;
          margin: 0;
          font-weight: 700;
        }

        .section-small {
          color: #b45309;
          font-weight: 950;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 10px;
        }

        .section-title {
          font-size: 2.25rem;
          font-weight: 950;
          color: #111827;
          margin-bottom: 14px;
        }

        .section-title span {
          color: #d97706;
        }

        .section-text {
          color: #5b6472;
          line-height: 1.8;
          font-size: 1rem;
        }

        .gallery-card {
          position: relative;
          border-radius: 28px;
          overflow: hidden;
          min-height: 340px;
          background: #fff;
          border: 1px solid rgba(234, 179, 8, 0.22);
          box-shadow: 0 18px 42px rgba(15, 23, 42, 0.12);
          transition: 0.35s ease;
        }

        .gallery-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 70px rgba(15, 23, 42, 0.18);
        }

        .gallery-card img {
          width: 100%;
          height: 340px;
          object-fit: cover;
          transition: 0.5s ease;
        }

        .gallery-card:hover img {
          transform: scale(1.08);
        }

        .gallery-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.86), rgba(0,0,0,0.15), transparent);
          display: flex;
          align-items: flex-end;
          padding: 24px;
        }

        .gallery-content {
          color: #fff;
        }

        .gallery-type {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: rgba(255, 215, 0, 0.92);
          color: #111827;
          padding: 7px 13px;
          border-radius: 999px;
          font-size: 0.82rem;
          font-weight: 950;
          margin-bottom: 12px;
        }

        .gallery-content h4 {
          font-size: 1.35rem;
          font-weight: 950;
          margin-bottom: 8px;
        }

        .gallery-content p {
          color: rgba(255,255,255,0.86);
          line-height: 1.6;
          margin: 0;
        }

        .play-circle {
          position: absolute;
          top: 22px;
          right: 22px;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: rgba(255, 215, 0, 0.95);
          color: #111827;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.6rem;
          box-shadow: 0 14px 30px rgba(255, 215, 0, 0.35);
        }

        .experience-card {
          background: #fff;
          border-radius: 28px;
          padding: 30px;
          height: 100%;
          border: 1px solid rgba(234, 179, 8, 0.26);
          box-shadow: 0 18px 42px rgba(234, 179, 8, 0.11);
          transition: 0.3s ease;
        }

        .experience-card:hover {
          transform: translateY(-6px);
        }

        .experience-icon {
          width: 66px;
          height: 66px;
          border-radius: 22px;
          background: linear-gradient(135deg, #111827, #d97706);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.9rem;
          margin-bottom: 18px;
        }

        .experience-card h4 {
          font-weight: 950;
          color: #111827;
          margin-bottom: 10px;
        }

        .experience-card p {
          color: #5b6472;
          line-height: 1.7;
          margin: 0;
        }

        .gallery-cta {
          background: linear-gradient(135deg, #111827, #d97706);
          border-radius: 34px;
          padding: 45px 30px;
          text-align: center;
          color: #fff;
          box-shadow: 0 26px 65px rgba(217, 119, 6, 0.25);
        }

        .gallery-cta h2 {
          font-weight: 950;
          margin-bottom: 12px;
        }

        .gallery-cta p {
          max-width: 720px;
          margin: 0 auto 24px;
          color: rgba(255,255,255,0.84);
          line-height: 1.8;
        }

        .gallery-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #ffd700;
          color: #111827;
          text-decoration: none;
          padding: 14px 28px;
          border-radius: 999px;
          font-weight: 950;
          transition: 0.3s ease;
          box-shadow: 0 14px 32px rgba(255,215,0,0.25);
        }

        .gallery-btn:hover {
          color: #111827;
          transform: translateY(-3px);
        }

        @media (max-width: 991px) {
          .gallery-title {
            font-size: 2.45rem;
          }

          .section-title {
            font-size: 1.9rem;
          }
        }

        @media (max-width: 767px) {
          .gallery-hero {
            padding: 65px 0 55px;
          }

          .gallery-title {
            font-size: 2rem;
          }

          .gallery-section {
            padding: 50px 0;
          }

          .gallery-card,
          .gallery-card img {
            min-height: 290px;
            height: 290px;
          }
        }
      `}</style>

      <div className="gallery-page">
        <section className="gallery-hero">
          <div className="container gallery-hero-content">
            <div className="gallery-badge">
              <i className="bi bi-images"></i>
              GoldWings Gallery
            </div>

            <h1 className="gallery-title">
              Enjoy Every <span>Adventure Moment</span>
            </h1>

            <p className="gallery-subtitle">
              Explore photos, videos, happy visitor moments, paramotor flying
              experiences, and the exciting atmosphere of GoldWings Adventure
              Sport Club.
            </p>
          </div>
        </section>

        <div className="container">
          <div className="gallery-top-card">
            <div className="row g-3">
              <div className="col-md-4">
                <div className="gallery-stat">
                  <h3>Photos</h3>
                  <p>Adventure Memories</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="gallery-stat">
                  <h3>Videos</h3>
                  <p>Flying Experience</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="gallery-stat">
                  <h3>Moments</h3>
                  <p>Visitor Happiness</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="gallery-section">
          <div className="container">
            <div className="text-center mb-5">
              <div className="section-small">Photo & Video Gallery</div>
              <h2 className="section-title">
                Real Adventure <span>Experience</span>
              </h2>
              <p className="section-text mx-auto" style={{ maxWidth: "760px" }}>
                A beautiful collection of adventure activities, user experience
                moments, flying memories, outdoor fun, and upcoming games.
              </p>
            </div>

            <div className="row g-4">
              {galleryItems.map((item, index) => (
                <div className="col-md-6 col-lg-4" key={index}>
                  <div className="gallery-card">
                    <img src={item.image} alt={item.title} />

                    {item.type === "video" && (
                      <div className="play-circle">
                        <i className="bi bi-play-fill"></i>
                      </div>
                    )}

                    <div className="gallery-overlay">
                      <div className="gallery-content">
                        <div className="gallery-type">
                          <i
                            className={
                              item.type === "video"
                                ? "bi bi-camera-video-fill"
                                : "bi bi-image-fill"
                            }
                          ></i>
                          {item.type === "video" ? "Video" : "Photo"}
                        </div>

                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gallery-section pt-0">
          <div className="container">
            <div className="text-center mb-5">
              <div className="section-small">User Experience</div>
              <h2 className="section-title">
                What Visitors <span>Enjoy Here</span>
              </h2>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="experience-card">
                  <div className="experience-icon">
                    <i className="bi bi-airplane-engines-fill"></i>
                  </div>
                  <h4>Sky Adventure</h4>
                  <p>
                    Enjoy paramotor flying and feel the excitement of open-air
                    adventure with amazing views.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="experience-card">
                  <div className="experience-icon">
                    <i className="bi bi-emoji-smile-fill"></i>
                  </div>
                  <h4>Happy Moments</h4>
                  <p>
                    Create joyful memories with your friends, family, college
                    group, or travel partners.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="experience-card">
                  <div className="experience-icon">
                    <i className="bi bi-stars"></i>
                  </div>
                  <h4>More Fun Soon</h4>
                  <p>
                    More adventure games and sports activities are coming soon
                    to make your visit more exciting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="gallery-section pt-0">
          <div className="container">
            <div className="gallery-cta">
              <h2>Make Your Own Adventure Memory</h2>
              <p>
                Visit GoldWings Adventure Sport Club and enjoy paramotor flying,
                outdoor fun, and unforgettable experience moments.
              </p>

              <a href="/visit" className="gallery-btn">
                Book Your Visit
                <i className="bi bi-arrow-right-circle-fill"></i>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Gallery;
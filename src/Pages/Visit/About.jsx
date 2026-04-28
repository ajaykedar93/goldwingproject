import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const About = () => {
  return (
    <>
      <style>{`
        .about-page {
          min-height: 100vh;
          background:
            radial-gradient(circle at top left, rgba(255, 214, 10, 0.25), transparent 28%),
            radial-gradient(circle at bottom right, rgba(255, 145, 0, 0.18), transparent 30%),
            linear-gradient(135deg, #fffdf5 0%, #fff7d6 45%, #ffffff 100%);
          color: #111827;
          overflow: hidden;
        }

        .about-hero {
          position: relative;
          padding: 90px 0 70px;
          background: linear-gradient(135deg, #080808 0%, #1c1c1c 55%, #b8860b 100%);
          color: #fff;
        }

        .about-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 15% 20%, rgba(255, 215, 0, 0.25), transparent 28%),
            radial-gradient(circle at 85% 30%, rgba(255, 255, 255, 0.12), transparent 24%);
        }

        .about-hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
        }

        .about-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: 999px;
          background: rgba(255, 215, 0, 0.14);
          border: 1px solid rgba(255, 215, 0, 0.35);
          color: #ffd700;
          font-weight: 800;
          margin-bottom: 18px;
          letter-spacing: 0.5px;
        }

        .about-title {
          font-size: 3.4rem;
          font-weight: 950;
          line-height: 1.1;
          margin-bottom: 18px;
        }

        .about-title span {
          color: #ffd700;
        }

        .about-subtitle {
          max-width: 820px;
          margin: auto;
          font-size: 1.08rem;
          color: rgba(255,255,255,0.82);
          line-height: 1.8;
        }

        .about-section {
          padding: 70px 0;
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid rgba(234, 179, 8, 0.24);
          border-radius: 30px;
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.12);
          padding: 35px;
          height: 100%;
          transition: 0.3s ease;
        }

        .glass-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 30px 70px rgba(15, 23, 42, 0.16);
        }

        .section-small {
          color: #b45309;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 10px;
        }

        .section-title {
          font-size: 2.2rem;
          font-weight: 950;
          color: #111827;
          margin-bottom: 16px;
        }

        .section-title span {
          color: #d97706;
        }

        .section-text {
          color: #5b6472;
          line-height: 1.9;
          font-size: 1rem;
        }

        .feature-box {
          background: #fff;
          border: 1px solid rgba(234, 179, 8, 0.25);
          border-radius: 24px;
          padding: 26px;
          height: 100%;
          box-shadow: 0 14px 35px rgba(234, 179, 8, 0.10);
          transition: 0.3s ease;
        }

        .feature-box:hover {
          transform: translateY(-7px);
          border-color: #f59e0b;
        }

        .feature-icon {
          width: 62px;
          height: 62px;
          border-radius: 20px;
          background: linear-gradient(135deg, #f59e0b, #facc15);
          color: #111827;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.75rem;
          margin-bottom: 18px;
          box-shadow: 0 12px 28px rgba(245, 158, 11, 0.25);
        }

        .feature-box h4 {
          font-weight: 900;
          margin-bottom: 10px;
          color: #111827;
        }

        .feature-box p {
          color: #5b6472;
          line-height: 1.7;
          margin: 0;
        }

        .highlight-card {
          background: linear-gradient(135deg, #111827, #2b2118);
          border-radius: 30px;
          padding: 35px;
          color: #fff;
          height: 100%;
          box-shadow: 0 24px 60px rgba(0,0,0,0.22);
        }

        .highlight-card h3 {
          font-weight: 950;
          margin-bottom: 16px;
        }

        .highlight-card h3 span {
          color: #ffd700;
        }

        .highlight-list {
          list-style: none;
          padding: 0;
          margin: 20px 0 0;
        }

        .highlight-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 14px;
          color: rgba(255,255,255,0.84);
          line-height: 1.6;
        }

        .highlight-list i {
          color: #ffd700;
          font-size: 1.1rem;
          margin-top: 3px;
        }

        .stats-strip {
          margin-top: -35px;
          position: relative;
          z-index: 5;
        }

        .stat-card {
          background: #fff;
          border-radius: 24px;
          padding: 24px;
          text-align: center;
          border: 1px solid rgba(234, 179, 8, 0.25);
          box-shadow: 0 18px 42px rgba(15, 23, 42, 0.12);
          height: 100%;
        }

        .stat-card h3 {
          color: #d97706;
          font-weight: 950;
          font-size: 2rem;
          margin-bottom: 4px;
        }

        .stat-card p {
          margin: 0;
          color: #5b6472;
          font-weight: 700;
        }

        .coming-card {
          background: linear-gradient(135deg, #fff7cc, #ffffff);
          border: 1px solid rgba(234, 179, 8, 0.30);
          border-radius: 28px;
          padding: 30px;
          text-align: center;
          height: 100%;
          box-shadow: 0 18px 42px rgba(234, 179, 8, 0.12);
          transition: 0.3s ease;
        }

        .coming-card:hover {
          transform: translateY(-6px);
        }

        .coming-icon {
          width: 70px;
          height: 70px;
          margin: 0 auto 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #111827, #d97706);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
        }

        .coming-card h4 {
          font-weight: 950;
          color: #111827;
          margin-bottom: 10px;
        }

        .coming-card p {
          color: #5b6472;
          line-height: 1.7;
          margin: 0;
        }

        .about-cta {
          background: linear-gradient(135deg, #111827, #d97706);
          border-radius: 34px;
          padding: 45px 30px;
          text-align: center;
          color: #fff;
          box-shadow: 0 26px 65px rgba(217, 119, 6, 0.25);
        }

        .about-cta h2 {
          font-weight: 950;
          margin-bottom: 12px;
        }

        .about-cta p {
          max-width: 700px;
          margin: 0 auto 24px;
          color: rgba(255,255,255,0.84);
          line-height: 1.8;
        }

        .about-btn {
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

        .about-btn:hover {
          color: #111827;
          transform: translateY(-3px);
        }

        @media (max-width: 991px) {
          .about-title {
            font-size: 2.5rem;
          }

          .section-title {
            font-size: 1.85rem;
          }
        }

        @media (max-width: 767px) {
          .about-hero {
            padding: 65px 0 55px;
          }

          .about-title {
            font-size: 2rem;
          }

          .about-section {
            padding: 50px 0;
          }

          .glass-card,
          .highlight-card {
            padding: 24px;
          }
        }
      `}</style>

      <div className="about-page">
        <section className="about-hero">
          <div className="container about-hero-content">
            <div className="about-badge">
              <i className="bi bi-stars"></i>
              GoldWings Adventure Sport Club
            </div>

            <h1 className="about-title">
              Feel the Sky, <span>Live the Adventure</span>
            </h1>

            <p className="about-subtitle">
              GoldWings Adventure Sport Club is created for people who love
              thrill, nature, sports, and unforgettable outdoor experiences.
              Our main attraction is paramotor flying, with more exciting games
              and adventure activities coming soon.
            </p>
          </div>
        </section>

        <div className="container stats-strip">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="stat-card">
                <h3>01</h3>
                <p>Premium Adventure Club</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="stat-card">
                <h3>2500₹</h3>
                <p>Visit Ticket Per Person</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="stat-card">
                <h3>Soon</h3>
                <p>More Adventure Games</p>
              </div>
            </div>
          </div>
        </div>

        <section className="about-section">
          <div className="container">
            <div className="row g-4 align-items-center">
              <div className="col-lg-7">
                <div className="glass-card">
                  <div className="section-small">About Our Club</div>
                  <h2 className="section-title">
                    Adventure with <span>Safety, Fun & Memories</span>
                  </h2>

                  <p className="section-text">
                    GoldWings Adventure Sport Club is a destination for people
                    who want to experience something different from normal daily
                    life. We focus on outdoor adventure, sports energy, and
                    memorable experiences for visitors, families, friends, and
                    travel lovers.
                  </p>

                  <p className="section-text mb-0">
                    Our goal is to give every visitor a premium adventure feel
                    with a professional environment, proper guidance, and a
                    smooth visit booking experience.
                  </p>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="highlight-card">
                  <h3>
                    Why Choose <span>GoldWings?</span>
                  </h3>

                  <ul className="highlight-list">
                    <li>
                      <i className="bi bi-check-circle-fill"></i>
                      Professional adventure environment for visitors.
                    </li>
                    <li>
                      <i className="bi bi-check-circle-fill"></i>
                      Paramotor flying experience for thrill lovers.
                    </li>
                    <li>
                      <i className="bi bi-check-circle-fill"></i>
                      Easy visit booking and booking status process.
                    </li>
                    <li>
                      <i className="bi bi-check-circle-fill"></i>
                      More outdoor sports and games launching soon.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="row g-4 mt-4">
              <div className="col-md-4">
                <div className="feature-box">
                  <div className="feature-icon">
                    <i className="bi bi-airplane-engines-fill"></i>
                  </div>
                  <h4>Paramotor Flying</h4>
                  <p>
                    Feel the freedom of the sky with an exciting paramotor
                    flying experience designed for adventure lovers.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="feature-box">
                  <div className="feature-icon">
                    <i className="bi bi-shield-check"></i>
                  </div>
                  <h4>Guided Experience</h4>
                  <p>
                    Visitors get proper support, instructions, and guidance so
                    the overall experience feels safe and comfortable.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="feature-box">
                  <div className="feature-icon">
                    <i className="bi bi-camera-fill"></i>
                  </div>
                  <h4>Memorable Moments</h4>
                  <p>
                    Perfect place to enjoy with friends and family, capture
                    memories, and experience something unique.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section pt-0">
          <div className="container">
            <div className="text-center mb-5">
              <div className="section-small">Coming Soon</div>
              <h2 className="section-title">
                More <span>Adventure Games</span> Are Coming
              </h2>
              <p className="section-text mx-auto" style={{ maxWidth: "760px" }}>
                GoldWings is continuously working to add more sports and
                adventure activities. Soon visitors will enjoy more thrilling
                games in one place.
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="coming-card">
                  <div className="coming-icon">
                    <i className="bi bi-bicycle"></i>
                  </div>
                  <h4>Outdoor Sports</h4>
                  <p>
                    Fun outdoor activities and sports games for groups, friends,
                    families, and adventure lovers.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="coming-card">
                  <div className="coming-icon">
                    <i className="bi bi-joystick"></i>
                  </div>
                  <h4>Adventure Games</h4>
                  <p>
                    New thrilling games will be added soon to make every visit
                    more exciting and energetic.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="coming-card">
                  <div className="coming-icon">
                    <i className="bi bi-people-fill"></i>
                  </div>
                  <h4>Group Activities</h4>
                  <p>
                    Perfect experience for college groups, friends, family trips,
                    and weekend adventure plans.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section pt-0">
          <div className="container">
            <div className="about-cta">
              <h2>Ready for Your Next Adventure?</h2>
              <p>
                Book your visit now and experience the energy of GoldWings
                Adventure Sport Club. Paramotor flying is waiting for you.
              </p>

              <a href="/visit" className="about-btn">
                Book Visit Now
                <i className="bi bi-arrow-right-circle-fill"></i>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
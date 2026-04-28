import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import heroImg from "../../assets/para2.jpeg";
import promoterImg from "../../assets/para1.jpeg";

const Home = () => {
  return (
    <>
      <style>{`
        .gw-home {
          background: #fffdf3;
          color: #111827;
          overflow: hidden;
        }

        .gw-section {
          padding: 80px 0;
          position: relative;
        }

        .gw-section-title {
          font-size: 2.5rem;
          font-weight: 950;
          color: #111827;
          margin-bottom: 14px;
          line-height: 1.2;
        }

        .gw-section-title span {
          color: #d97706;
        }

        .gw-section-text {
          color: #5b6472;
          font-size: 1rem;
          line-height: 1.9;
        }

        /* HERO DARK IMAGE SAME */
        .gw-hero {
          min-height: 95vh;
          display: flex;
          align-items: center;
          background:
            linear-gradient(rgba(0,0,0,0.62), rgba(0,0,0,0.70)),
            url(${heroImg}) center/cover no-repeat;
          position: relative;
          color: #fff;
        }

        .gw-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top right, rgba(255,215,0,0.18), transparent 28%);
        }

        .gw-hero-content {
          position: relative;
          z-index: 2;
        }

        .gw-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          background: rgba(255, 215, 0, 0.12);
          border: 1px solid rgba(255, 215, 0, 0.25);
          color: #ffd700;
          border-radius: 999px;
          font-weight: 800;
          font-size: 0.9rem;
          margin-bottom: 20px;
          box-shadow: 0 10px 28px rgba(255,215,0,0.15);
        }

        .gw-hero-title {
          font-size: 4.2rem;
          line-height: 1.08;
          font-weight: 950;
          margin-bottom: 18px;
          max-width: 850px;
        }

        .gw-hero-title span {
          color: #ffd700;
        }

        .gw-hero-tagline {
          font-size: 1.15rem;
          color: #ffd700;
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: 0.5px;
        }

        .gw-hero-text {
          max-width: 760px;
          font-size: 1.08rem;
          line-height: 1.9;
          color: rgba(255,255,255,0.86);
          margin-bottom: 28px;
        }

        .gw-hero-btns {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .gw-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #ffd700;
          color: #000;
          text-decoration: none;
          padding: 14px 26px;
          border-radius: 999px;
          font-weight: 900;
          box-shadow: 0 12px 26px rgba(255, 215, 0, 0.28);
          transition: 0.3s ease;
        }

        .gw-btn-primary:hover {
          color: #000;
          transform: translateY(-3px);
          box-shadow: 0 16px 34px rgba(255, 215, 0, 0.40);
        }

        .gw-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border: 1px solid rgba(255,255,255,0.28);
          color: #fff;
          text-decoration: none;
          padding: 14px 26px;
          border-radius: 999px;
          font-weight: 800;
          transition: 0.3s ease;
          background: rgba(255,255,255,0.06);
          backdrop-filter: blur(8px);
        }

        .gw-btn-outline:hover {
          background: #ffd700;
          color: #000;
          border-color: #ffd700;
        }

        .gw-stats-card {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255, 215, 0, 0.18);
          backdrop-filter: blur(10px);
          border-radius: 24px;
          padding: 28px 22px;
          height: 100%;
          text-align: center;
          box-shadow: 0 16px 36px rgba(0,0,0,0.22);
        }

        .gw-stats-number {
          font-size: 2.1rem;
          font-weight: 950;
          color: #ffd700;
          margin-bottom: 8px;
        }

        .gw-stats-label {
          color: rgba(255,255,255,0.78);
          font-weight: 700;
        }

        /* BRIGHT SECTIONS */
        .gw-bright-bg {
          background:
            radial-gradient(circle at top left, rgba(255, 214, 10, 0.22), transparent 28%),
            radial-gradient(circle at bottom right, rgba(255, 145, 0, 0.16), transparent 30%),
            linear-gradient(135deg, #fffdf3 0%, #fff8d9 45%, #ffffff 100%);
        }

        .gw-promoter-card {
          background: rgba(255,255,255,0.95);
          border: 1px solid rgba(234, 179, 8, 0.26);
          border-radius: 32px;
          overflow: hidden;
          box-shadow: 0 24px 65px rgba(15, 23, 42, 0.14);
          transition: 0.3s ease;
        }

        .gw-promoter-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 30px 80px rgba(15, 23, 42, 0.18);
        }

        .gw-promoter-img {
          width: 100%;
          height: 100%;
          min-height: 430px;
          object-fit: cover;
          display: block;
        }

        .gw-promoter-content {
          padding: 42px;
          background:
            radial-gradient(circle at top right, rgba(250, 204, 21, 0.16), transparent 30%),
            #ffffff;
        }

        .gw-promoter-tag {
          display: inline-flex;
          align-items: center;
          padding: 9px 16px;
          border-radius: 999px;
          background: #fff3bf;
          color: #8a5a00;
          font-weight: 900;
          margin-bottom: 16px;
          border: 1px solid #ffd43b;
        }

        .gw-promoter-name {
          font-size: 2.2rem;
          font-weight: 950;
          color: #111827;
          margin-bottom: 10px;
        }

        .gw-promoter-role {
          color: #d97706;
          font-weight: 900;
          margin-bottom: 18px;
        }

        .gw-feature-card {
          background: #ffffff;
          border: 1px solid rgba(234, 179, 8, 0.26);
          border-radius: 28px;
          padding: 30px 24px;
          height: 100%;
          box-shadow: 0 18px 45px rgba(234, 179, 8, 0.12);
          transition: 0.3s ease;
          text-align: center;
        }

        .gw-feature-card:hover {
          transform: translateY(-8px);
          border-color: #f59e0b;
          box-shadow: 0 28px 65px rgba(234, 179, 8, 0.18);
        }

        .gw-feature-icon {
          width: 76px;
          height: 76px;
          margin: 0 auto 20px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #111827, #d97706);
          color: #fff;
          font-size: 2rem;
          box-shadow: 0 16px 34px rgba(217, 119, 6, 0.24);
        }

        .gw-feature-title {
          font-size: 1.35rem;
          font-weight: 950;
          margin-bottom: 12px;
          color: #111827;
        }

        .gw-feature-text {
          color: #5b6472;
          line-height: 1.8;
          margin-bottom: 18px;
        }

        .gw-price-section {
          background: linear-gradient(135deg, #ffffff 0%, #fff7cc 50%, #ffffff 100%);
        }

        .gw-price-card {
          background: #ffffff;
          border: 1px solid rgba(234, 179, 8, 0.30);
          border-radius: 32px;
          padding: 40px 34px;
          box-shadow: 0 24px 65px rgba(15, 23, 42, 0.14);
          position: relative;
          overflow: hidden;
        }

        .gw-price-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top right, rgba(250, 204, 21, 0.18), transparent 34%);
          pointer-events: none;
        }

        .gw-discount-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: linear-gradient(90deg, #f59e0b, #facc15);
          color: #111827;
          font-weight: 950;
          font-size: 0.92rem;
          padding: 10px 16px;
          border-radius: 999px;
          box-shadow: 0 10px 22px rgba(245,158,11,0.25);
          z-index: 2;
        }

        .gw-price-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 15px;
          border-radius: 999px;
          background: #fff3bf;
          color: #8a5a00;
          border: 1px solid #ffd43b;
          font-weight: 900;
          margin-bottom: 16px;
          position: relative;
          z-index: 2;
        }

        .gw-old-price {
          color: #9ca3af;
          font-size: 1.25rem;
          text-decoration: line-through;
          margin-bottom: 6px;
          font-weight: 800;
          position: relative;
          z-index: 2;
        }

        .gw-new-price {
          font-size: 3.2rem;
          font-weight: 950;
          color: #d97706;
          line-height: 1.1;
          position: relative;
          z-index: 2;
        }

        .gw-price-small {
          color: #6b7280;
          font-size: 1rem;
          margin-top: 6px;
          margin-bottom: 18px;
          font-weight: 700;
          position: relative;
          z-index: 2;
        }

        .gw-price-list {
          list-style: none;
          padding: 0;
          margin: 24px 0;
        }

        .gw-price-list li {
          color: #4b5563;
          margin-bottom: 12px;
          display: flex;
          align-items: flex-start;
          gap: 10px;
          line-height: 1.8;
          font-weight: 600;
        }

        .gw-price-list i {
          color: #d97706;
          margin-top: 4px;
        }

        .gw-coming-box {
          background: rgba(255,255,255,0.95);
          border: 1px solid rgba(234, 179, 8, 0.28);
          border-radius: 32px;
          padding: 42px;
          box-shadow: 0 24px 65px rgba(15, 23, 42, 0.12);
        }

        .gw-coming-list {
          list-style: none;
          padding: 0;
          margin: 24px 0 0;
        }

        .gw-coming-list li {
          color: #4b5563;
          margin-bottom: 14px;
          display: flex;
          align-items: flex-start;
          gap: 10px;
          line-height: 1.7;
          font-weight: 600;
        }

        .gw-coming-list i {
          color: #d97706;
          margin-top: 4px;
        }

        .gw-cta-box {
          background: linear-gradient(135deg, #111827, #d97706);
          border-radius: 32px;
          padding: 42px 32px;
          text-align: center;
          color: #fff;
          box-shadow: 0 24px 65px rgba(217, 119, 6, 0.26);
        }

        .gw-cta-title {
          font-size: 2.1rem;
          font-weight: 950;
          margin-bottom: 14px;
        }

        .gw-cta-title span {
          color: #ffd700;
        }

        .gw-cta-text {
          max-width: 760px;
          margin: 0 auto 24px;
          color: rgba(255,255,255,0.86);
          line-height: 1.9;
        }

        .gw-highlight-line {
          color: #b45309;
          font-weight: 900;
          font-size: 1.05rem;
          margin-bottom: 10px;
        }

        .gw-dark-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(90deg, #111827, #d97706);
          color: #fff;
          text-decoration: none;
          padding: 14px 26px;
          border-radius: 999px;
          font-weight: 900;
          box-shadow: 0 14px 30px rgba(217,119,6,0.26);
          transition: 0.3s ease;
        }

        .gw-dark-btn:hover {
          color: #fff;
          transform: translateY(-3px);
        }

        .gw-light-outline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border: 1px solid rgba(17,24,39,0.18);
          color: #111827;
          text-decoration: none;
          padding: 14px 26px;
          border-radius: 999px;
          font-weight: 900;
          background: #fff;
          transition: 0.3s ease;
        }

        .gw-light-outline:hover {
          background: #ffd700;
          color: #111827;
          border-color: #ffd700;
        }

        @media (max-width: 991.98px) {
          .gw-hero {
            min-height: auto;
            padding: 90px 0;
          }

          .gw-hero-title {
            font-size: 2.9rem;
          }

          .gw-section {
            padding: 65px 0;
          }

          .gw-promoter-content,
          .gw-price-card {
            padding: 28px;
          }
        }

        @media (max-width: 767.98px) {
          .gw-hero-title {
            font-size: 2.15rem;
          }

          .gw-hero-text,
          .gw-section-text,
          .gw-feature-text,
          .gw-cta-text {
            font-size: 0.96rem;
          }

          .gw-section-title,
          .gw-promoter-name,
          .gw-cta-title {
            font-size: 1.75rem;
          }

          .gw-promoter-img {
            min-height: 270px;
          }

          .gw-coming-box,
          .gw-cta-box,
          .gw-price-card {
            padding: 24px 18px;
          }

          .gw-new-price {
            font-size: 2.5rem;
          }

          .gw-discount-badge {
            position: static;
            display: inline-block;
            margin-bottom: 16px;
          }
        }
      `}</style>

      <div className="gw-home">
        <section className="gw-hero">
          <div className="container gw-hero-content">
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <div className="gw-badge">
                  <i className="bi bi-stars"></i>
                  Premium Adventure Sports Experience
                </div>

                <div className="gw-hero-tagline">
                  Fly High • Feel the Energy • Create Unforgettable Moments
                </div>

                <h1 className="gw-hero-title">
                  Welcome to <span>GoldWings Adventure</span> Sport Club
                </h1>

                <p className="gw-hero-text">
                  Step into a premium adventure destination where excitement,
                  fun, and thrill come together. Enjoy paramotor flying,
                  energetic activities, family entertainment, and a professional
                  atmosphere designed to impress every visitor.
                </p>

                <div className="gw-hero-btns">
                  <a href="/visit" className="gw-btn-primary">
                    Book Tickets
                    <i className="bi bi-ticket-perforated-fill"></i>
                  </a>

                  <a href="/contact" className="gw-btn-outline">
                    Visit Now
                    <i className="bi bi-arrow-right-circle-fill"></i>
                  </a>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="row g-3">
                  <div className="col-6 col-lg-12">
                    <div className="gw-stats-card">
                      <div className="gw-stats-number">Paramotor</div>
                      <div className="gw-stats-label">Flying Experience</div>
                    </div>
                  </div>

                  <div className="col-6 col-lg-12">
                    <div className="gw-stats-card">
                      <div className="gw-stats-number">500+</div>
                      <div className="gw-stats-label">Happy Visitors</div>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="gw-stats-card">
                      <div className="gw-stats-number">Live Offer</div>
                      <div className="gw-stats-label">
                        Premium Ticket Discount Available Now
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="gw-bright-bg">
          <section className="gw-section">
            <div className="container">
              <div className="gw-promoter-card">
                <div className="row g-0 align-items-center">
                  <div className="col-lg-5">
                    <img
                      src={promoterImg}
                      alt="GoldWings Adventure"
                      className="gw-promoter-img"
                    />
                  </div>

                  <div className="col-lg-7">
                    <div className="gw-promoter-content">
                      <div className="gw-promoter-tag">
                        <i className="bi bi-award-fill me-2"></i>
                        Professional Adventure Club
                      </div>

                      <h2 className="gw-promoter-name">
                        GoldWings Adventure Management
                      </h2>

                      <div className="gw-promoter-role">
                        Premium Paramotor Flying & Adventure Experience
                      </div>

                      <p className="gw-section-text">
                        GoldWings Adventure Sport Club is created to deliver a
                        premium outdoor adventure experience with strong focus on
                        thrill, safety, family attraction, and unforgettable fun.
                        Our place is designed for kids, youth, friends, families,
                        and travel lovers who want something different and
                        exciting.
                      </p>

                      <p className="gw-section-text mt-3">
                        Our main attraction is paramotor flying, where visitors
                        can enjoy a unique sky adventure experience. More
                        adventure games and outdoor activities are also coming
                        soon to make GoldWings a complete fun destination.
                      </p>

                      <div className="mt-4 d-flex flex-wrap gap-3">
                        <a href="/contact" className="gw-dark-btn">
                          Contact Us
                          <i className="bi bi-telephone-fill"></i>
                        </a>

                        <a href="/visit" className="gw-light-outline">
                          Get Special Offer
                          <i className="bi bi-gift-fill"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="gw-section pt-0">
            <div className="container">
              <div className="text-center mb-5">
                <h2 className="gw-section-title">
                  Why Visitors <span>Love GoldWings</span>
                </h2>
                <p
                  className="gw-section-text mx-auto"
                  style={{ maxWidth: "760px" }}
                >
                  Thrilling paramotor flying, beautiful outdoor memories,
                  professional guidance, and a premium adventure experience for
                  every visitor.
                </p>
              </div>

              <div className="row g-4">
                <div className="col-lg-4 col-md-6">
                  <div className="gw-feature-card">
                    <div className="gw-feature-icon">
                      <i className="bi bi-airplane-engines-fill"></i>
                    </div>
                    <h3 className="gw-feature-title">Paramotor Flying</h3>
                    <p className="gw-feature-text">
                      Feel the freedom of the sky with a thrilling paramotor
                      flying experience made for adventure lovers.
                    </p>
                    <a href="/visit" className="gw-dark-btn">
                      Book Now
                      <i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                </div>

                <div className="col-lg-4 col-md-6">
                  <div className="gw-feature-card">
                    <div className="gw-feature-icon">
                      <i className="bi bi-people-fill"></i>
                    </div>
                    <h3 className="gw-feature-title">Family & Group Fun</h3>
                    <p className="gw-feature-text">
                      Perfect for families, friends, group visits, birthdays,
                      weekend plans, and unforgettable adventure memories.
                    </p>
                    <a href="/contact" className="gw-dark-btn">
                      Visit Now
                      <i className="bi bi-geo-alt-fill"></i>
                    </a>
                  </div>
                </div>

                <div className="col-lg-4 col-md-6">
                  <div className="gw-feature-card">
                    <div className="gw-feature-icon">
                      <i className="bi bi-lightning-charge-fill"></i>
                    </div>
                    <h3 className="gw-feature-title">More Games Soon</h3>
                    <p className="gw-feature-text">
                      New outdoor sports and adventure activities are coming soon
                      to make your visit more exciting and energetic.
                    </p>
                    <a href="/visit" className="gw-dark-btn">
                      Grab Offer
                      <i className="bi bi-stars"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="gw-section gw-price-section" id="tickets">
            <div className="container">
              <div className="row align-items-center g-4">
                <div className="col-lg-6">
                  <h2 className="gw-section-title">
                    Special Ticket <span>Discount Offer</span>
                  </h2>

                  <div className="gw-highlight-line">
                    Limited Time Deal for Premium Visitors
                  </div>

                  <p className="gw-section-text">
                    This is the perfect time to visit GoldWings Adventure Sport
                    Club. Grab the live discount offer and enjoy a premium
                    adventure experience, paramotor flying attraction, and
                    unforgettable entertainment at a special price.
                  </p>

                  <ul className="gw-price-list">
                    <li>
                      <i className="bi bi-check-circle-fill"></i>
                      Premium adventure visit experience
                    </li>
                    <li>
                      <i className="bi bi-check-circle-fill"></i>
                      Paramotor flying attraction
                    </li>
                    <li>
                      <i className="bi bi-check-circle-fill"></i>
                      Perfect for family, youth, and group fun
                    </li>
                    <li>
                      <i className="bi bi-check-circle-fill"></i>
                      Local person additional discount available
                    </li>
                  </ul>
                </div>

                <div className="col-lg-6">
                  <div className="gw-price-card">
                    <div className="gw-discount-badge">Live Offer</div>

                    <div className="gw-price-tag">
                      <i className="bi bi-ticket-perforated-fill"></i>
                      Premium Entry Pass
                    </div>

                    <div className="gw-old-price">₹3000</div>
                    <div className="gw-new-price">₹2500</div>
                    <div className="gw-price-small">Per Person</div>

                    <p className="gw-section-text mb-4">
                      Book your visit now and enjoy a premium adventure
                      experience with a discounted entry offer available for a
                      limited time.
                    </p>

                    <div className="d-flex flex-wrap gap-3 position-relative">
                      <a href="/visit" className="gw-dark-btn">
                        Book Tickets Now
                        <i className="bi bi-ticket-fill"></i>
                      </a>

                      <a href="/contact" className="gw-light-outline">
                        Enquire Now
                        <i className="bi bi-envelope-fill"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="gw-section">
            <div className="container">
              <div className="gw-coming-box">
                <div className="row align-items-center g-4">
                  <div className="col-lg-7">
                    <h2 className="gw-section-title mb-3">
                      More Adventure Games <span>Coming Soon</span>
                    </h2>

                    <div className="gw-highlight-line">
                      Bigger Fun • Better Experience • More Attraction
                    </div>

                    <p className="gw-section-text">
                      GoldWings Adventure is growing with more exciting outdoor
                      games, activity zones, and user-friendly experiences. Stay
                      ready for new launches that will make your visit even more
                      thrilling, attractive, and memorable.
                    </p>

                    <ul className="gw-coming-list">
                      <li>
                        <i className="bi bi-check-circle-fill"></i>
                        New challenge games for youth and group entertainment
                      </li>
                      <li>
                        <i className="bi bi-check-circle-fill"></i>
                        More attraction zones for family fun
                      </li>
                      <li>
                        <i className="bi bi-check-circle-fill"></i>
                        Premium experiences with better adventure engagement
                      </li>
                      <li>
                        <i className="bi bi-check-circle-fill"></i>
                        Upcoming packages and exciting visitor offers
                      </li>
                    </ul>
                  </div>

                  <div className="col-lg-5">
                    <div className="gw-cta-box">
                      <h3 className="gw-cta-title">
                        Ready to <span>Visit Now?</span>
                      </h3>

                      <p className="gw-cta-text">
                        Do not miss the excitement. Visit GoldWings Adventure
                        Sport Club today and experience premium fun, outdoor
                        thrill, and unforgettable entertainment.
                      </p>

                      <div className="d-flex flex-wrap justify-content-center gap-3">
                        <a href="/visit" className="gw-btn-primary">
                          Book Visit
                          <i className="bi bi-arrow-right-circle-fill"></i>
                        </a>

                        <a href="/contact" className="gw-btn-outline">
                          Contact Us
                          <i className="bi bi-telephone-fill"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Home;
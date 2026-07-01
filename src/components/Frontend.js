import React, { useState } from 'react';
import './Frontend.css';

export default function Frontend() {
  const [activeTestimonial, setActiveTestimonial] = useState(1);

  // Fallback image variables - user can place actual images in public/images/ folder
  const images = {
    hero: "images/hero-beanbags.png",
    solutions: "images/solutions-armchair.png",
    agency: "images/agency-desk.png"
  };

  const testimonials = [
    {
      id: 0,
      name: "Johnathan Hunt",
      role: "Executive CEO",
      text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      stars: 5,
      avatarInitials: "JH"
    },
    {
      id: 1,
      name: "Mashley Juan",
      role: "Marketing Director",
      text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      stars: 5,
      avatarInitials: "MJ"
    },
    {
      id: 2,
      name: "Yuan Aeli",
      role: "Brand Strategist",
      text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      stars: 5,
      avatarInitials: "YA"
    }
  ];

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="brandbuzz-landing">
      {/* 1. HEADER / NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top py-3 px-4 px-md-5">
        <div className="container-fluid px-0">
          <a className="navbar-brand d-flex align-items-center" href="#home" id="brand-logo-link">
            <span className="logo-icon-wrapper me-2">
              <i className="bi bi-hexagon-fill logo-icon"></i>
            </span>
            <span className="logo-text">BrandBuzz</span>
          </a>

          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#brandbuzzNav"
            aria-controls="brandbuzzNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
            id="nav-toggler"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="brandbuzzNav">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-4 mt-3 mt-lg-0">
              <li className="nav-item">
                <a className="nav-link active fw-medium" aria-current="page" href="#home" id="nav-home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-medium" href="#about" id="nav-about">About us</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-medium" href="#services" id="nav-services">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-medium" href="#contact" id="nav-contact">Contact us</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-medium" href="#blog" id="nav-blog">Blog</a>
              </li>
            </ul>
            <div className="d-flex mt-2 mt-lg-0">
              <button className="btn btn-signup fw-semibold px-4 py-2" type="button" id="btn-signup">Sign Up</button>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="hero-section py-5 px-4 px-md-5" id="home">
        <div className="container-fluid px-0">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6 text-start">
              <div className="hero-content-wrapper">
                <h1 className="hero-title mb-4">
                  We create <span className="text-highlight">solutions</span> for <span className="text-highlight">your business</span>
                </h1>
                <p className="hero-description mb-4">
                  Our team keeps a keen eye on emerging trends and technologies to ensure your marketing campaigns remain cutting-edge.
                </p>
                <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-3">
                  <button className="btn btn-primary-custom px-5 py-3 fw-bold shadow-sm" id="hero-cta-btn">
                    Get Started
                  </button>
                  <a href="#about" className="explore-link d-flex align-items-center gap-2 py-2 text-decoration-none" id="explore-more-link">
                    <span className="explore-arrow-circle d-flex align-items-center justify-content-center">
                      <i className="bi bi-chevron-down"></i>
                    </span>
                    <span className="explore-text fw-semibold">Explore more</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              {/* IMAGE SLOT: HERO IMAGE */}
              <div className="image-space-wrapper hero-image-space p-3 shadow-lg">
                <div className="image-placeholder-inner">
                  <img
                    src={images.hero}
                    alt="Two characters sitting on beanbags talking and using laptop"
                    className="img-fluid responsive-custom-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="fallback-placeholder-box d-none flex-column align-items-center justify-content-center text-center p-4">
                    <i className="bi bi-image placeholder-icon mb-3"></i>
                    <h5 className="fw-bold mb-1">Hero Image Area</h5>
                    <p className="size-xs text-muted mb-0">Place "hero-beanbags.png" inside your public/images/ folder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="services-section py-5 px-4 px-md-5 text-center" id="services">
        <div className="container-fluid px-0">
          <div className="section-header max-width-600 mx-auto mb-5">
            <h2 className="section-title mb-3">
              We Provide The Best <span className="text-highlight">Services</span>
            </h2>
            <p className="section-subtitle">
              Let us unlock the full potential of your business with our data-driven strategies.
            </p>
          </div>

          <div className="row g-4 mt-2 justify-content-center">
            {/* Card 1: SEO / SEM */}
            <div className="col-sm-6 col-lg-3">
              <div className="service-card p-4 h-100 text-start border-0 shadow-sm transition-all card-yellow">
                <div className="service-icon-wrapper yellow-bg mb-4 d-flex align-items-center justify-content-center">
                  <i className="bi bi-search service-icon"></i>
                </div>
                <h3 className="service-card-title mb-3">Seo/Sem</h3>
                <p className="service-card-text mb-4">
                  Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                </p>
                <a href="#services" className="service-readmore fw-semibold text-decoration-none">
                  Read More <i className="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>

            {/* Card 2: Marketing */}
            <div className="col-sm-6 col-lg-3">
              <div className="service-card p-4 h-100 text-start border-0 shadow-sm transition-all card-green">
                <div className="service-icon-wrapper green-bg mb-4 d-flex align-items-center justify-content-center">
                  <i className="bi bi-megaphone service-icon"></i>
                </div>
                <h3 className="service-card-title mb-3">Marketing</h3>
                <p className="service-card-text mb-4">
                  Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                </p>
                <a href="#services" className="service-readmore fw-semibold text-decoration-none">
                  Read More <i className="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>

            {/* Card 3: Viral Campaign */}
            <div className="col-sm-6 col-lg-3">
              <div className="service-card p-4 h-100 text-start border-0 shadow-sm transition-all card-purple">
                <div className="service-icon-wrapper purple-bg mb-4 d-flex align-items-center justify-content-center">
                  <i className="bi bi-rocket-takeoff service-icon"></i>
                </div>
                <h3 className="service-card-title mb-3">Viral Campaign</h3>
                <p className="service-card-text mb-4">
                  Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                </p>
                <a href="#services" className="service-readmore fw-semibold text-decoration-none">
                  Read More <i className="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>

            {/* Card 4: Others */}
            <div className="col-sm-6 col-lg-3">
              <div className="service-card p-4 h-100 text-start border-0 shadow-sm transition-all card-orange">
                <div className="service-icon-wrapper orange-bg mb-4 d-flex align-items-center justify-content-center">
                  <i className="bi bi-grid-fill service-icon"></i>
                </div>
                <h3 className="service-card-title mb-3">Others</h3>
                <p className="service-card-text mb-4">
                  Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                </p>
                <a href="#services" className="service-readmore fw-semibold text-decoration-none">
                  Read More <i className="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIMPLE SOLUTIONS SECTION (Peach Background) */}
      <section className="simple-solutions-section py-5 px-4 px-md-5 bg-light-peach" id="about">
        <div className="container-fluid px-0 py-3">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6 order-2 order-lg-1">
              {/* IMAGE SLOT: SOLUTIONS IMAGE */}
              <div className="image-space-wrapper solutions-image-space p-3 shadow-lg">
                <div className="image-placeholder-inner">
                  <img
                    src={images.solutions}
                    alt="Character sitting in a big orange armchair holding a tablet"
                    className="img-fluid responsive-custom-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="fallback-placeholder-box d-none flex-column align-items-center justify-content-center text-center p-4">
                    <i className="bi bi-image placeholder-icon mb-3"></i>
                    <h5 className="fw-bold mb-1">Armchair Character Image Area</h5>
                    <p className="size-xs text-muted mb-0">Place "solutions-armchair.png" inside your public/images/ folder</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6 text-start order-1 order-lg-2">
              <div className="solutions-content-wrapper ps-lg-4">
                <h2 className="section-title mb-3">
                  Simple <span className="text-highlight">Solutions!</span>
                </h2>
                <p className="section-subtitle mb-4">
                  We understand that no two businesses are alike. That's why we take the time to understand.
                </p>

                {/* Steps List */}
                <div className="steps-wrapper d-flex flex-column gap-3 mb-4">
                  {/* Step 1 */}
                  <div className="step-item d-flex align-items-start gap-3">
                    <div className="step-number d-flex align-items-center justify-content-center fw-bold">1</div>
                    <div className="step-content">
                      <h4 className="step-title mb-1 fw-semibold">Contact us</h4>
                      <p className="step-description mb-0">Contact us to boost your brand visibility.</p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="step-item d-flex align-items-start gap-3">
                    <div className="step-number d-flex align-items-center justify-content-center fw-bold">2</div>
                    <div className="step-content">
                      <h4 className="step-title mb-1 fw-semibold">Consult</h4>
                      <p className="step-description mb-0">Always available to answer your questions.</p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="step-item d-flex align-items-start gap-3">
                    <div className="step-number d-flex align-items-center justify-content-center fw-bold">3</div>
                    <div className="step-content">
                      <h4 className="step-title mb-1 fw-semibold">Place order</h4>
                      <p className="step-description mb-0">Buy our package today to proceed.</p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="step-item d-flex align-items-start gap-3">
                    <div className="step-number d-flex align-items-center justify-content-center fw-bold">4</div>
                    <div className="step-content">
                      <h4 className="step-title mb-1 fw-semibold">Payment</h4>
                      <p className="step-description mb-0">We receive payments in all types of banking.</p>
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <button className="btn btn-primary-custom px-4 py-2-5 fw-semibold shadow-sm" id="solutions-start-btn">
                    Get Started
                  </button>
                  <button className="btn btn-outline-custom px-4 py-2-5 fw-semibold" id="solutions-readmore-btn">
                    Read more
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR AGENCY SECTION */}
      <section className="agency-section py-5 px-4 px-md-5" id="blog">
        <div className="container-fluid px-0 py-3">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6 text-start">
              <div className="agency-content-wrapper pe-lg-4">
                <h2 className="section-title mb-3">
                  Our <span className="text-highlight">Agency</span>
                </h2>
                <p className="agency-description mb-4">
                  We believe in the power of data. Our analytics-driven approach allows us to make informed decisions and optimize your marketing efforts for maximum ROI. Let's turn your data into actionable insights. Tailored Solutions for Your Business.
                </p>
                <button className="btn btn-primary-custom px-5 py-3 fw-bold shadow-sm" id="agency-readmore-btn">
                  Read more
                </button>
              </div>
            </div>

            <div className="col-lg-6">
              {/* IMAGE SLOT: AGENCY IMAGE */}
              <div className="image-space-wrapper agency-image-space p-3 shadow-lg">
                <div className="image-placeholder-inner">
                  <img
                    src={images.agency}
                    alt="Desk working on laptop with charts behind"
                    className="img-fluid responsive-custom-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="fallback-placeholder-box d-none flex-column align-items-center justify-content-center text-center p-4">
                    <i className="bi bi-image placeholder-icon mb-3"></i>
                    <h5 className="fw-bold mb-1">Agency Desk Image Area</h5>
                    <p className="size-xs text-muted mb-0">Place "agency-desk.png" inside your public/images/ folder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT CLIENTS SAY! SECTION (Testimonial Slider) */}
      <section className="testimonials-section py-5 px-4 px-md-5 bg-light-peach-alt">
        <div className="container-fluid px-0">
          <div className="section-header max-width-600 mx-auto mb-5 text-center">
            <h2 className="section-title mb-3">
              What <span className="text-highlight">Clients</span> Say!
            </h2>
            <p className="section-subtitle">
              See How Our Digital Marketing Agency Helped Clients Achieve Their Goals
            </p>
          </div>

          <div className="testimonial-slider-container position-relative px-4">
            <div className="row justify-content-center align-items-center g-4">
              {/* Testimonial Cards Layout (Responsive active display toggled by buttons) */}
              {testimonials.map((t) => {
                const isActive = t.id === activeTestimonial;
                return (
                  <div
                    key={t.id}
                    className={`col-12 col-md-4 testimonial-card-col transition-all ${isActive ? 'active-slide' : 'inactive-slide'}`}
                  >
                    <div className={`testimonial-card p-4 shadow-sm bg-white border-0 transition-all text-start h-100 ${isActive ? 'active-card shadow' : ''}`}>
                      <div className="stars-wrapper mb-3 text-warning">
                        {[...Array(t.stars)].map((_, i) => (
                          <i key={i} className="bi bi-star-fill me-1"></i>
                        ))}
                      </div>
                      <p className="testimonial-text mb-4 text-muted">
                        "{t.text}"
                      </p>
                      <div className="client-profile d-flex align-items-center mt-auto">
                        {/* If there's an image, place here - otherwise fallback to initials */}
                        <div className="client-avatar-initials d-flex align-items-center justify-content-center fw-bold me-3">
                          {t.avatarInitials}
                        </div>
                        <div className="client-info">
                          <h4 className="client-name mb-0 fw-semibold">{t.name}</h4>
                          <span className="client-role text-muted">{t.role}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Slider Controls */}
            <div className="slider-controls-wrapper d-flex justify-content-center gap-3 mt-5">
              <button
                className="btn btn-control-prev d-flex align-items-center justify-content-center"
                onClick={handlePrevTestimonial}
                aria-label="Previous Testimonial"
                id="testimonial-prev-btn"
              >
                <i className="bi bi-arrow-left"></i>
              </button>
              <button
                className="btn btn-control-next d-flex align-items-center justify-content-center"
                onClick={handleNextTestimonial}
                aria-label="Next Testimonial"
                id="testimonial-next-btn"
              >
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER SECTION */}
      <section className="cta-section py-5 px-4 px-md-5" id="contact">
        <div className="container-fluid px-0">
          <div className="cta-banner p-4 p-md-5 text-start shadow-sm d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-4">
            <div>
              <h2 className="cta-title mb-2 text-white fw-bold">Ready to get started?</h2>
              <p className="cta-subtitle mb-0 text-white-50">Join us today and take your marketing to the next level.</p>
            </div>
            <button className="btn btn-light-custom px-5 py-3 fw-bold" id="cta-contact-btn">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="footer-section py-5 px-4 px-md-5 bg-light-peach">
        <div className="container-fluid px-0">
          <div className="row gy-4 mb-5 text-start">
            <div className="col-12 col-lg-3">
              <a className="navbar-brand d-flex align-items-center mb-3" href="#home" id="footer-logo-link">
                <span className="logo-icon-wrapper me-2">
                  <i className="bi bi-hexagon-fill logo-icon"></i>
                </span>
                <span className="logo-text">BrandBuzz</span>
              </a>
              <p className="footer-brand-text mb-4 text-muted">
                Unlocking the full digital marketing potential of growing brands.
              </p>
              <div className="social-links d-flex gap-3">
                <a href="#facebook" className="social-link-item d-flex align-items-center justify-content-center" aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#instagram" className="social-link-item d-flex align-items-center justify-content-center" aria-label="Instagram">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="#twitter" className="social-link-item d-flex align-items-center justify-content-center" aria-label="Twitter">
                  <i className="bi bi-twitter-x"></i>
                </a>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-lg-3 offset-lg-1">
              <h5 className="footer-column-title mb-4 fw-bold text-dark">Company</h5>
              <ul className="footer-links list-unstyled d-flex flex-column gap-2">
                <li><a href="#about" className="footer-link-item text-decoration-none">About</a></li>
                <li><a href="#contact" className="footer-link-item text-decoration-none">Contact</a></li>
                <li><a href="#careers" className="footer-link-item text-decoration-none">Careers</a></li>
                <li><a href="#team" className="footer-link-item text-decoration-none">Team</a></li>
              </ul>
            </div>

            <div className="col-6 col-sm-4 col-lg-2">
              <h5 className="footer-column-title mb-4 fw-bold text-dark">Designs</h5>
              <ul className="footer-links list-unstyled d-flex flex-column gap-2">
                <li><a href="#designs" className="footer-link-item text-decoration-none">Design contests</a></li>
                <li><a href="#projects" className="footer-link-item text-decoration-none">1-to-1 Projects</a></li>
                <li><a href="#designers" className="footer-link-item text-decoration-none">Find a designer</a></li>
                <li><a href="#inspiration" className="footer-link-item text-decoration-none">Discover inspiration</a></li>
                <li><a href="#pricing" className="footer-link-item text-decoration-none">Pricing</a></li>
              </ul>
            </div>

            <div className="col-6 col-sm-4 col-lg-3">
              <h5 className="footer-column-title mb-4 fw-bold text-dark">Resources</h5>
              <ul className="footer-links list-unstyled d-flex flex-column gap-2">
                <li><a href="#become" className="footer-link-item text-decoration-none">Become a designer</a></li>
                <li><a href="#blog" className="footer-link-item text-decoration-none">Blog</a></li>
                <li><a href="#borders" className="footer-link-item text-decoration-none">Design without borders</a></li>
                <li><a href="#affiliates" className="footer-link-item text-decoration-none">Affiliates</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom-bar border-top pt-4 text-center text-muted">
            <p className="mb-0">All Rights reserved &copy; 2023 BrandBuzz</p>
          </div>
        </div>

        {/* 9. DECORATIVE CURVED ORANGE BOTTOM BAR INSIDE FOOTER */}
        <div className="footer-bottom-curve" id="footer-curved-bar"></div>
      </footer>
    </div>
  );
}

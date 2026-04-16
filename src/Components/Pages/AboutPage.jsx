import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import AOS from "aos";
import "aos/dist/aos.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// Image imports
import aboutPortrait16 from "../../assets/img/about/about-portrait-16.webp";
import aboutPortrait4 from "../../assets/img/about/about-portrait-4.webp";
import aboutPortrait1 from "../../assets/img/about/about-portrait-1.webp";
import personM7 from "../../assets/img/person/person-m-7.webp";
import personF8 from "../../assets/img/person/person-f-8.webp";
import personM9 from "../../assets/img/person/person-m-9.webp";
import personF10 from "../../assets/img/person/person-f-10.webp";
import { Col, Container, Row } from "react-bootstrap";

const AboutPage = () => {
  useEffect(() => {
    document.title = "About FashionStore | Premium Clothing & Fashion Brand";
    AOS.init({
      duration: 800,
      once: true,
    });
    return () => { document.title = "FashionStore"; }
  }, []);

  return (
    <div id="about">
    
  <section className="about-section">
      <Container>
        <Row className="align-items-center">

          {/* LEFT IMAGE */}
          <Col lg={6}>
            <div className="about-image-wrapper">

              <div className="main-image">
                <img
                  src="https://images.pexels.com/photos/2933243/pexels-photo-2933243.jpeg"
                  alt="farmer"
                />
              </div>

              {/* SMALL IMAGE */}
              <div className="small-image">
                <img
                  src="https://images.pexels.com/photos/3534925/pexels-photo-3534925.jpeg"
                  alt="fisher"
                />
              </div>

              {/* GREEN BADGE */}
              <div className="impact-badge">
                <h3>15+</h3>
                <p>Years of Impact</p>
              </div>

            </div>
          </Col>

          {/* RIGHT CONTENT */}
          <Col lg={6}>
            <div className="about-content">

              <span className="tag">WHO WE ARE</span>

              <h2>
                Building Bridges Between Producers & Markets
              </h2>

              <p className="desc">
                AgroLink is a registered NGO dedicated to transforming the agricultural
                and fisheries ecosystem through direct market linkages. We work in
                14 states across India.
              </p>

              <p className="desc">
                By eliminating intermediary chains, we help producers earn more income
                while providing consumers with fresh produce at fair prices.
              </p>

              <div className="features">
                <div>✔ Fair & transparent pricing</div>
                <div>✔ Direct buyer-seller connections</div>
                <div>✔ Cold chain & logistics</div>
                <div>✔ Digital training</div>
                <div>✔ Women-led development</div>
                <div>✔ Sustainable fishing</div>
              </div>

              <div className="buttons">
                <button className="btn-primary">Our Programs</button>
                <button className="btn-outline">Success Stories</button>
              </div>

            </div>
          </Col>

        </Row>
      </Container>
    </section>
    </div>
  );
};

export default AboutPage;
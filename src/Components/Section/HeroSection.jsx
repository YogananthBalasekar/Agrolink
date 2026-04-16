import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import AOS from "aos";
import "aos/dist/aos.css";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";

import product1 from "../../assets/img/product/product-1.webp";
import product2 from "../../assets/img/product/product-2.webp";
import product3 from "../../assets/img/product/product-3.webp";
import product4 from "../../assets/img/product/product-4.webp";
import product8 from "../../assets/img/product/product-8.webp";
import product9 from "../../assets/img/product/product-9.webp";
import { Helmet } from "react-helmet-async";
import { Col, Container, Row } from "react-bootstrap";

const HeroSection = () => {
  const [newCollectionProducts, setNewCollectionProducts] = useState([]);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });

  }, []);

  // Map API image keys to imported images
  const imageMap = {
    productImg: product1,
    productImg1: product2,
    productImg2: product3,
    productImg3: product4,
  };

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          "https://run.mocky.io/v3/9146b2c6-6745-41b2-a8ae-72a782f5a331"
        );
        const data = await res.json();

        // Map API src strings to actual imported images
        const mappedProducts = data.newCollectionProducts.map((product) => ({
          ...product,
          src: imageMap[product.src] || product.src,
        }));

        setNewCollectionProducts(mappedProducts);
        setFeatures(data.features);
      } catch (error) {
        console.error("Failed to fetch hero section data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Countdown timer effect
  const countdownRef = useRef(null);

  useEffect(() => {
    if (countdownRef.current) {
      const countdownDate = new Date("2025-06-15").getTime();

      const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (distance < 0) {
          clearInterval(countdownInterval);
          return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (countdownRef.current) {
          const countdownElements = countdownRef.current.children;
          countdownElements[0].querySelector(".count-days").textContent = days;
          countdownElements[1].querySelector(".count-hours").textContent =
            hours;
          countdownElements[2].querySelector(".count-minutes").textContent =
            minutes;
          countdownElements[3].querySelector(".count-seconds").textContent =
            seconds;
        }
      };

      updateCountdown();
      const countdownInterval = setInterval(updateCountdown, 1000);

      return () => clearInterval(countdownInterval);
    }
  }, []);

  if (loading) {
    return (
      <section id="product-list" className="product-list section">
        <div id="preloader"></div>
      </section>
    );
  }

  return (
    <div id="home">

      <main className="main " >


        <section className="hero-section">
          <img
            src="https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="hero"
            className="hero-bg"
          />

          <div className="hero-overlay"></div>

          <Container className="mt-5">
            <Row className="justify-content-center ">
              <Col lg={7}>
                <div className="hero-content">

                  <span className="hero-badge">
                    <span className="dot"></span>
                    Empowering Farmers & Fishers Since 2008
                  </span>

                  <h1 className="hero-title">
                    From Field & <span className="green">Sea</span> to Your{" "}
                    <span className="teal">Table</span>
                  </h1>

                  <p className="hero-desc">
                    AgroLink connects farmers and fisheries directly to markets —
                    eliminating middlemen, ensuring fair prices, and building
                    sustainable livelihoods for rural communities across India.
                  </p>

                  <div className="hero-buttons">
                    <a href="#" className="btn-primary">
                      How It Works →
                    </a>
                    <a href="#" className="btn-secondary">
                      Our Mission
                    </a>
                  </div>

                  <div className="hero-stats">
                    <div>
                      <h3>12,000+</h3>
                      <p>Farmers Registered</p>
                    </div>
                    <div>
                      <h3>3,200+</h3>
                      <p>Fisher Families</p>
                    </div>
                    <div>
                      <h3>₹48 Cr+</h3>
                      <p>Income Generated</p>
                    </div>

                  </div>
                  <div className="text-center scroll-indicator">
                    <span className="scroll-text">Scroll</span>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="scroll-arrow"
                    >
                      <path d="m6 9 6 6 6-6"></path>
                    </svg>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>


      </main>
    </div>


  );
};

export default HeroSection;

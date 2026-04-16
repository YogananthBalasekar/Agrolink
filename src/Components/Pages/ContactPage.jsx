import { useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
const ContactPage = () => {
  const SERVICE_ID = "service_8vu4ybp";
  const TEMPLATE_ID = "template_igh2v2h";
  const PUBLIC_KEY = "mEbxfuSkFIxmkonwm";

  const formRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    loading: false,
    error: false,
    success: false,
    errorMessage: "",
  });

  const contactInfo = {
    address: "123 Oxford Street, London, W1D 1AB",
    phone: "+44 20 7946 0958",
    email: "info@london.example.com",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.540423056379!2d-0.141890684229904!3d51.51541997963446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761ad554c335c1%3A0xda2164b934c67c1a!2sOxford%20St%2C%20London%2C%20UK!5e0!3m2!1sen!2sus!4v1676961268712!5m2!1sen!2sus",
  };

  useEffect(() => {
    document.title = "Contact Us | FashionStore";
    AOS.init({
      duration: 800,
      once: true,
    });
    return () => {
      document.title = "FashionStore";
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      setFormStatus({
        loading: false,
        error: true,
        success: false,
        errorMessage: "Please fill in all fields.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({
        loading: false,
        error: true,
        success: false,
        errorMessage: "Please enter a valid email address.",
      });
      return;
    }

    setFormStatus({
      loading: true,
      error: false,
      success: false,
      errorMessage: "",
    });

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then((response) => {
        if (response.status === 200 && response.text === "OK") {
          setFormStatus({
            loading: false,
            error: false,
            success: true,
            errorMessage: "",
          });

          setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
          });

          setTimeout(() => {
            setFormStatus((prev) => ({ ...prev, success: false }));
          }, 5000);
        } else {
          throw new Error(
            `Unexpected response: ${response.status} - ${response.text}`
          );
        }
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setFormStatus({
          loading: false,
          error: true,
          success: false,
          errorMessage: "Failed to send message. Please try again later.",
        });
      });
  };

  return (
    <div id="contact">

      <main className="main">


        <section className="contact-section">
          <Container>

            {/* HEADER */}
            <div className="contact-header">
              <span>GET IN TOUCH</span>
              <h2>Join the AgroLink Network</h2>
              <p>
                Whether you're a farmer, fisher, buyer, or supporter — we'd love to connect.
              </p>
            </div>

            <Row>
              {/* LEFT SIDE */}
              <Col lg={5}>
                <div className="contact-info">

                  <div className="info-card">
                    <div className="icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone w-5 h-5 text-green-600"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div>
                    <div>
                      <h5>TOLL FREE HELPLINE</h5>
                      <h4>1800-103-7623</h4>
                      <p>Mon–Sat, 8am–8pm</p>
                    </div>
                  </div>

                  <div className="info-card">
                    <div className="icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone w-5 h-5 text-green-600"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div>
                    <div>
                      <h5>EMAIL US</h5>
                      <h4>connect@agrolink.org</h4>
                      <p>We reply within 24 hours</p>
                    </div>
                  </div>

                  <div className="info-card">
                    <div className="icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin w-5 h-5 text-green-600"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg></div>
                    <div>
                      <h5>HEAD OFFICE</h5>
                      <h4>New Delhi, India</h4>
                      <p>Field offices in 14 states</p>
                    </div>
                  </div>

                  <img
                    src="https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=600"
                    className="contact-img"
                    alt=""
                  />
                </div>
              </Col>

              {/* RIGHT SIDE */}
              <Col lg={7}>
                <div className="contact-form">

                  <Row>
                    <Col md={6}>
                      <div className="form-group">
                        <label className="mb-2 text-black">Full Name *</label>
                        <input type="text" placeholder="Your full name" />
                      </div>
                    </Col>

                    <Col md={6}>
                      <div className="form-group">
                        <label className="mb-2 text-black">Email Address *</label>
                        <input type="email" placeholder="you@example.com" />
                      </div>
                    </Col>

                    <Col md={6}>
                      <div className="form-group">
                        <label className="mb-2 text-black">Phone Number</label>
                        <input type="text" placeholder="+91 XXXXX XXXXX" />
                      </div>
                    </Col>

                    <Col md={6}>
                      <div className="form-group">
                        <label className="mb-2 text-black">I am a *</label>
                        <select>
                          <option>Select your role</option>
                          <option>Farmer</option>
                          <option>Buyer</option>
                          <option>Supporter</option>
                        </select>
                      </div>
                    </Col>

                    <Col md={12}>
                      <div className="form-group">
                        <label className="mb-2 text-black">State / Region</label>
                        <input type="text" placeholder="e.g. Tamil Nadu, Kerala..." />
                      </div>
                    </Col>

                    <Col md={12}>
                      <div className="form-group">
                        <label className="mb-2 text-black">Message *</label>
                        <textarea rows="5" placeholder="Tell us about your situation..."></textarea>
                      </div>
                    </Col>

                    <Col md={12}>
                      <button className="send-btn"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send w-4 h-4"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg> Send Message</button>
                    </Col>
                  </Row>

                </div>
              </Col>
            </Row>

          </Container>
        </section>
      </main>
    </div>
  );
};

export default ContactPage;

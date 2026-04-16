import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import imageMap from "./imageMap";
import { Container, Row, Col } from "react-bootstrap";
const BestSellers = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });



  }, []);
  const data = [
    {
      icon: "🌾",
      title: "Farm-to-Market Program",
      desc: "Direct connections between smallholder farmers and institutional buyers — supermarkets, hotels, and government procurement — with price discovery tools and contract farming support.",
      tags: ["Crop Produce", "Fair Pricing", "Contract Farming"],
      color: "green",
    },
    {
      icon: "🐟",
      title: "Coastal Fisheries Linkage",
      desc: "Empowering fisher cooperatives with real-time market access, cold chain connections, and direct sales channels to restaurants, processors, and urban consumers.",
      tags: ["Marine Fisheries", "Inland Fisheries", "Aquaculture"],
      color: "teal",
    },
    {
      icon: "🚚",
      title: "Logistics & Cold Chain",
      desc: "Shared cold storage facilities, aggregation centers, and last-mile transport infrastructure to reduce post-harvest losses and maintain product quality.",
      tags: ["Cold Storage", "Aggregation", "Last-Mile Delivery"],
      color: "orange",
    },
    {
      icon: "📊",
      title: "Digital Market Platform",
      desc: "A mobile-first digital platform enabling producers to list produce, track orders, access real-time pricing data, and receive payments directly to their bank accounts.",
      tags: ["Mobile App", "Price Discovery", "Digital Payments"],
      color: "blue",
    },
    {
      icon: "📖",
      title: "Capacity Building",
      desc: "Training programs on sustainable farming practices, food safety standards, post-harvest handling, and business skills to improve produce quality and market readiness.",
      tags: ["Training", "Food Safety", "Best Practices"],
      color: "pink",
    },
    {
      icon: "🤝",
      title: "Cooperative Development",
      desc: "Formation and strengthening of Farmer Producer Organizations (FPOs) and fisher cooperatives to improve collective bargaining power and shared resource access.",
      tags: ["FPOs", "Cooperatives", "Women-Led Groups"],
      color: "orange2",
    },
  ];
  return (
        <section className="programs-section">
      <Container>

        {/* HEADER */}
        <div className="programs-header">
          <span>WHAT WE DO</span>
          <h2>Programs & Initiatives</h2>
          <p>
            Our integrated approach addresses every barrier that keeps farmers
            and fishers from accessing fair markets.
          </p>
        </div>

        {/* CARDS */}
        <Row>
          {data.map((item, i) => (
            <Col lg={4} md={6} key={i} className="mt-3">
              <div className={`program-card ${item.color}`}>

                <div className="icon-box">{item.icon}</div>

                <h3>{item.title}</h3>
                <p>{item.desc}</p>

                <div className="tags">
                  {item.tags.map((tag, idx) => (
                    <span key={idx}>{tag}</span>
                  ))}
                </div>

              </div>
            </Col>
          ))}
        </Row>

      </Container>
    </section>
  );
};

export default BestSellers;

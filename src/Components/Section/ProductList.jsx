import React, { useEffect, useState } from "react";
import AOS from "aos";
import Isotope from "isotope-layout";
import "aos/dist/aos.css";
import { Container, Row, Col } from "react-bootstrap";
import product1 from "../../assets/img/product/product-1.webp";
import product1Variant from "../../assets/img/product/product-1-variant.webp";
import product2 from "../../assets/img/product/product-2.webp";
import product2Variant from "../../assets/img/product/product-2-variant.webp";
import product3 from "../../assets/img/product/product-3.webp";
import product3Variant from "../../assets/img/product/product-3-variant.webp";
import product4 from "../../assets/img/product/product-4.webp";
import product4Variant from "../../assets/img/product/product-4-variant.webp";
import product5 from "../../assets/img/product/product-5.webp";
import product5Variant from "../../assets/img/product/product-5-variant.webp";
import product6 from "../../assets/img/product/product-6.webp";
import product6Variant from "../../assets/img/product/product-6-variant.webp";
import product7 from "../../assets/img/product/product-7.webp";
import product7Variant from "../../assets/img/product/product-7-variant.webp";
import product8 from "../../assets/img/product/product-8.webp";
import product8Variant from "../../assets/img/product/product-8-variant.webp";
import { Link } from "react-router-dom";



const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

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
      icon: "👥",
      value: "12,000+",
      title: "Farmers Enrolled",
      desc: "Smallholder farmers with direct market access",
      color: "green",
    },
    {
      icon: "📈",
      value: "40%",
      title: "Income Increase",
      desc: "Average rise in producer income after joining",
      color: "teal",
    },
    {
      icon: "📍",
      value: "14",
      title: "States Covered",
      desc: "Across coastal and inland agricultural zones",
      color: "orange",
    },
    {
      icon: "🛍️",
      value: "850+",
      title: "Market Partners",
      desc: "Retailers, hotels, and institutional buyers",
      color: "blue",
    },
  ];
 

  return (
   <section className="impact-section" id="programs">
      <Container>

        {/* HEADER */}
        <div className="impact-header">
          <span>OUR IMPACT</span>
          <h2>Numbers That Tell the Story</h2>
          <p>
            Every number represents a family whose livelihood improved
            through direct market access and fair trade.
          </p>
        </div>

        {/* CARDS */}
        <Row>
          {data.map((item, i) => (
            <Col lg={3} md={6} key={i}>
              <div className="impact-card">

                <div className={`icon-box ${item.color}`}>
                  {item.icon}
                </div>

                <h3 className={`value ${item.color}`}>
                  {item.value}
                </h3>

                <h4>{item.title}</h4>
                <p>{item.desc}</p>

              </div>
            </Col>
          ))}
        </Row>

      </Container>
    </section>
  );
};

export default ProductList;

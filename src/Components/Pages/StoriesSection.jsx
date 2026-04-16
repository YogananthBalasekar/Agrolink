import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const StoriesSection = () => {
  const data = [
    {
      img: "https://images.pexels.com/photos/2382895/pexels-photo-2382895.jpeg",
      tag: "Farmer",
      text: "Before AgroLink, I had to sell my tomatoes at ₹4/kg to a middleman. Now I get ₹18/kg directly from supermarkets in Hyderabad. My children are going to school now.",
      name: "Ravi Kumar",
      role: "Paddy & Vegetable Farmer",
      location: "Nellore, Andhra Pradesh",
      stat: "₹2.4 L/yr increase",
      year: "Member since 2019",
      color: "green",
    },
    {
      img: "https://images.pexels.com/photos/3812867/pexels-photo-3812867.jpeg",
      tag: "Fisheries",
      text: "Our women's cooperative now supplies directly to three hotel chains in Bhubaneswar. We have a cold room, a weighing machine, and dignity in our work.",
      name: "Meena Devi",
      role: "Fish Cooperative Leader",
      location: "Puri, Odisha",
      stat: "38 women empowered",
      year: "Member since 2020",
      color: "teal",
    },
    {
      img: "https://images.pexels.com/photos/2995439/pexels-photo-2995439.jpeg",
      tag: "Farmer",
      text: "The digital platform helped me know the market price before harvest. I planned my crop accordingly and made the best returns in 10 years.",
      name: "Suresh Patil",
      role: "Soybean & Pulse Farmer",
      location: "Latur, Maharashtra",
      stat: "₹1.8 L/yr increase",
      year: "Member since 2018",
      color: "green",
    },
  ];

  return (
    <section className="stories-section"id="stories">
      <Container>

        {/* HEADER */}
        <div className="stories-header">
          <span>SUCCESS STORIES</span>
          <h2>Voices from the Field & Shore</h2>
          <p>
            Real stories from the producers whose lives transformed through direct market access.
          </p>
        </div>

        {/* CARDS */}
        <Row>
          {data.map((item, i) => (
            <Col lg={4} key={i}>
              <div className="story-card">

                {/* IMAGE */}
                <div className="story-img">
                  <img src={item.img} alt="" />
                  <div className="overlay"></div>
                  <span className={`badge ${item.color}`}>
                    {item.tag}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="story-content">

                  <div className="quote">❝❝</div>

                  <p className="text">"{item.text}"</p>

                  <div className="divider"></div>

                  <h4>{item.name}</h4>
                  <span className="role">{item.role}</span>

                  <div className="location">📍 {item.location}</div>

                  <div className="bottom">
                    <span className="stat">{item.stat}</span>
                    <span className="year">{item.year}</span>
                  </div>

                </div>

              </div>
            </Col>
          ))}
        </Row>

        {/* BUTTON */}
        <div className="stories-btn">
          <button>Share Your Story</button>
        </div>

      </Container>
    </section>
  );
};

export default StoriesSection;
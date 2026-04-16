import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const newsData = [
  {
    category: "Partnership",
    categoryClass: "badge-blue",
    date: "March 12, 2024",
    title: "AgroLink Signs MoU with National Cooperative Exports Limited",
    desc: "A landmark agreement opens export channels for 3,000 registered farmers to access international markets for spices, pulses, and processed marine products.",
    img: "https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg",
  },
  {
    category: "Impact Report",
    categoryClass: "badge-green",
    date: "February 5, 2024",
    title: "Annual Report 2023: ₹48 Crore in Producer Income Facilitated",
    desc: "Our 2023 annual report documents record impact — with 12,000 active producers, 850 buyer partnerships, and the launch of our cold chain network in 6 new districts.",
    img: "https://images.pexels.com/photos/942560/pexels-photo-942560.jpeg",
  },
  {
    category: "Program Launch",
    categoryClass: "badge-orange",
    date: "January 18, 2024",
    title: "Digital AgroLink App Now Available in 8 Regional Languages",
    desc: "Breaking language barriers, the updated mobile platform now supports Tamil, Telugu, Odia, Gujarati, and four more languages.",
    img: "https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg",
  },
];

const NewsSection = () => {
  return (
    <section className="news-section" id="news">
      <Container>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-3">
          <div>
            <span className="section-subtitle">LATEST UPDATES</span>
            <h2 className="section-title">News & Announcements</h2>
          </div>
          <a href="#" className="view-all">
            View All News →
          </a>
        </div>

        <Row>
          {newsData.map((item, index) => (
            <Col md={4} key={index} className="mb-2">
              <Card className="news-card">
                <div className="image-wrapper">
                  <Card.Img variant="top" src={item.img} />
                  <span className={`badge ${item.categoryClass}`}>
                    {item.category}
                  </span>
                </div>

                <Card.Body>
                  <p className="date">{item.date}</p>
                  <Card.Title>{item.title}</Card.Title>
                  <Card.Text>{item.desc}</Card.Text>

                  <div className="read-more">
                    Read More →
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default NewsSection;
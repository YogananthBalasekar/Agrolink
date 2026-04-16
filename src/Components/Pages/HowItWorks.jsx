import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { UserPlusIcon, PackageIcon, CheckIcon, RupeeIcon } from "./icons";
const HowItWorks = () => {
    const steps = [
        {
            icon: <UserPlusIcon />,
            title: "Register & Onboard",
            desc: "Farmers and fishers register through our mobile app or field agents. We verify land/fishing rights and create a digital producer profile with produce catalogue.",
            color: "green",
            step: 1,
        },
        {
         icon: <PackageIcon />,
            title: "List Your Produce",
            desc: "Producers list available harvest with quantity, quality grade, and preferred delivery window. Our team assists with quality grading and certification if needed.",
            color: "teal",
            step: 2,
        },
        {
           icon: <CheckIcon />,
            title: "Get Matched to Buyers",
            desc: "Our platform matches produce listings to vetted buyers — retail chains, restaurants, exporters, or government agencies — at transparent, pre-negotiated prices.",
            color: "orange",
            step: 3,
        },
        {
          icon: <RupeeIcon />,
            title: "Deliver & Get Paid",
            desc: "Logistics partners collect produce from farm gates or landing centers. Payment is transferred directly to the producer's bank account within 48 hours of delivery.",
            color: "blue",
            step: 4,
        },
    ];

    return (
        <section className="how-section" id="how-it-works">
            <Container>

                <div className="how-header">
                    <span>THE PROCESS</span>
                    <h2>How Direct Linkage Works</h2>
                    <p>
                        From registration to payment in four straightforward steps —
                        designed for rural producers.
                    </p>
                </div>

                <div className="steps-wrapper">

                    <div className="line"></div>

                    <Row>
                        {steps.map((item, i) => (
                            <Col lg={3} md={6} key={i}>
                                <div className="step-card">

                                    <div className={`icon-box ${item.color}`}>
                                        {item.icon}
                                        <span className="step-number">{item.step}</span>
                                    </div>

                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>

                                </div>
                            </Col>
                        ))}
                    </Row>
                </div>

                <div className="cta-box">
                    <div>
                        <h3 className="text-white">Ready to Join the Network?</h3>
                        <p>
                            Registration is free. Our field officers will assist you
                            through the entire onboarding process.
                        </p>
                    </div>

                    <button className="cta-btn">Register Now</button>
                </div>

            </Container>
        </section>
    );
};

export default HowItWorks;
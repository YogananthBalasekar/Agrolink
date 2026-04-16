import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import productImg from '../../assets/img/product/product-1.webp';
import productImg1 from '../../assets/img/product/product-2.webp';
import productImg2 from '../../assets/img/product/product-f-1.webp';
import productImg3 from '../../assets/img/product/product-m-1.webp';
const PromoCards = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);
   const data = [
    { letter: "M", title: "Ministry of Agriculture", type: "Government" },
    { letter: "N", title: "NABARD", type: "Finance" },
    { letter: "F", title: "FAO India", type: "UN Agency" },
    { letter: "N", title: "NFDB", type: "Government" },
    { letter: "T", title: "Tata Trusts", type: "Philanthropy" },
    { letter: "I", title: "ITC E-Choupal", type: "Corporate" },
    { letter: "S", title: "SFAC", type: "Government" },
    { letter: "F", title: "Ford Foundation", type: "Philanthropy" },
  ];
  return (
    <section className="promo-section">
      <div className="container">
        <p className="promo-title">
          TRUSTED BY LEADING INSTITUTIONS
        </p>

        <div className="promo-grid">
          {data.map((item, index) => (
            <div key={index} className="promo-card">
              
              <div className="promo-icon">
                <span>{item.letter}</span>
              </div>

              <h4>{item.title}</h4>
              <p>{item.type}</p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoCards;

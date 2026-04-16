import React, { useEffect, useState } from "react";
import WomenDress1 from '../../assets/img/product/product-f-11.webp';
import WomenDress2 from '../../assets/img/product/product-f-18.webp';
import WomenDress3 from '../../assets/img/product/product-f-13.webp';
import MenDress1 from '../../assets/img/product/product-m-11.webp';
import MenDress2 from '../../assets/img/product/product-m-12.webp';
import MenDress3 from '../../assets/img/product/product-m-19.webp';
import productImg from '../../assets/img/product/product-1.webp';
import productImg1 from '../../assets/img/product/product-2.webp';
import productImg2 from '../../assets/img/product/product-3.webp';

const imageMap = {
  MenDress1,
  MenDress2,
  MenDress3,
  WomenDress1,
  WomenDress2,
  WomenDress3,
  productImg,
  productImg1,
  productImg2,
};

const Category = () => {
  const [activeTab, setActiveTab] = useState("women");
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    fetch("https://run.mocky.io/v3/d7d59398-c9be-4059-8a18-370e6e87f551")
      .then(res => res.json())
      .then(data => setCategoryData(data))
      .catch(err => console.error("Failed to fetch categories:", err));
  }, []);

  const renderTabContent = (tabKey) => {
    const category = categoryData.find(cat => cat.category === tabKey);
    if (!category) return null;

    return (
      <div className="tab-pane fade show active">
        <div className="row g-4">
          {category.items.map((item, index) => (
            <div
              key={item.id}
              className="col-12 col-md-4"
              data-aos="fade-up"
              data-aos-delay={200 + index * 100}
            >
              <div className="category-card">
                <img
                  src={imageMap[item.img]}
                  alt={item.alt}
                  className="img-fluid"
                  loading="lazy"
                />
                <a href="#" className="category-link">
                  {item.label} <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section id="category-cards" className="category-cards section light-background">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="category-tabs">
          <ul className="nav justify-content-center" role="tablist">
            {["men", "women", "accessories"].map((tab) => (
              <li className="nav-item" role="presentation" key={tab}>
                <button
                  className={`nav-link ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  SHOP {tab.toUpperCase()}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="tab-content mt-4">
          {renderTabContent(activeTab)}
        </div>
      </div>
    </section>
  );
};

export default Category;

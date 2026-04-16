import React from "react";
import HeroSection from "../Section/HeroSection";
import PromoCards from "../Section/PromoCards";
import BestSellers from "../Section/BestSellers";
import ProductList from "../Section/ProductList";
import Catagory from "../Section/Catagory";
import ContactPage from "../Pages/ContactPage";
import AboutPage from "../Pages/AboutPage";
import HowItWorks from "../Pages/HowItWorks";
import StoriesSection from "../Pages/StoriesSection";
import NewsSection from "../Pages/NewsSection";
const Main = () => {
  return (
    <div>

      <HeroSection />

      <PromoCards />

      <AboutPage />

      <ProductList />

      <BestSellers />

      <HowItWorks />

      <StoriesSection />
      <NewsSection />
      <ContactPage />

    </div>
  );
};

export default Main;

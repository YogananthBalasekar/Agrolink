import React, { useState, useEffect, useRef } from "react";

const Header = () => {
  const [mobileNavActive, setMobileNavActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navRef = useRef(null);
  const toggleRef = useRef(null);

  // ✅ SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ MOBILE TOGGLE
  const toggleMobileNav = () => {
    setMobileNavActive((prev) => !prev);
  };

  // ✅ CLOSE ON CLICK LINK
  const handleNavLinkClick = () => {
    setMobileNavActive(false);
  };

  // ✅ CLICK OUTSIDE CLOSE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileNavActive &&
        navRef.current &&
        !navRef.current.contains(event.target) &&
        toggleRef.current &&
        !toggleRef.current.contains(event.target)
      ) {
        setMobileNavActive(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [mobileNavActive]);

  return (
    <header
      id="header"
      className={`p-2 header fixed-top ${isScrolled ? "scrolled" : ""} ${
        mobileNavActive ? "mobile-nav-active" : ""
      }`}
    >
      <div className="container d-flex justify-content-between align-items-center">
        <div className="logo-wrapper">
          <div className="logo-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-leaf w-5 h-5 text-white"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>
          </div>

          {/* TEXT */}
          <div className="logo-text">
            <span className="title">AgroLink</span>
            <span className="sub mt-1">NGO</span>
          </div>
        </div>
       <nav id="navmenu" className="navmenu">
          <ul>
            <li><a href="#home" className="active">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#programs">Programs</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="#stories">Stories</a></li>
            <li><a href="#news">News</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#contact" className="btn rounded-pill bg-success p-2">Get Involved</a></li>
          </ul>

          <i
            className="mobile-nav-toggle d-xl-none bi bi-list me-0"
            ref={toggleRef}
            onClick={toggleMobileNav}
          ></i>
        </nav>
              </div>
    </header>
  );
};

export default Header;
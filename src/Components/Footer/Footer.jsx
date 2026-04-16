import React from 'react';

const socialLinks = [
  { href: 'javascript:void(0)', label: 'Facebook', icon: 'bi-facebook' },
  { href: 'javascript:void(0)', label: 'Instagram', icon: 'bi-instagram' },
  { href: 'javascript:void(0)', label: 'Twitter', icon: 'bi-twitter-x' },
  { href: 'javascript:void(0)', label: 'YouTube', icon: 'bi-youtube' },
];

const programsLinks = [
  { href: "#", label: "Farm-to-Market" },
  { href: "#", label: "Fisheries Linkage" },
  { href: "#", label: "Cold Chain" },
  { href: "#", label: "Digital Platform" },
  { href: "#", label: "Cooperative Development" },
];

const involvedLinks = [
  { href: "#", label: "Register as Farmer" },
  { href: "#", label: "Register as Fisher" },
  { href: "#", label: "Become a Buyer" },
  { href: "#", label: "Volunteer" },
  { href: "#", label: "Donate" },
];

const resourceLinks = [
  { href: "#", label: "Annual Reports" },
  { href: "#", label: "Field Guides" },
  { href: "#", label: "Market Prices" },
  { href: "#", label: "Training Videos" },
  { href: "#", label: "Press Kit" },
];

const organizationLinks = [
  { href: "#", label: "About Us" },
  { href: "#", label: "Our Team" },
  { href: "#", label: "Governance" },
  { href: "#", label: "Partners" },
  { href: "#", label: "Careers" },
];

const Footer = () => (
  <>
    <footer id="footer" className="footer light-background">
      {/* Main Section */}
      <div className="footer-main">
        <div className="container">
          <div className="row gy-4">
            {/* About */}
            <div className="col-lg-4 col-md-6">
              <div className="footer-widget footer-about">
                <div className="logo-wrapper">

                  {/* ICON */}
                  <div className="logo-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-leaf w-5 h-5 text-white"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>
                  </div>

                  {/* TEXT */}
                  <div className="logo-text">
                    <span className="title">AgroLink</span>
                    <span className="sub text-start mt-1">NGO</span>
                  </div>

                </div>
                <p className='text-start mt-2'>
                  Empowering 15,000+ farming and fishing families across India through direct market linkages, fair pricing, and digital inclusion.
                </p>

                <div className="social-links mt-4">

                  <div className="social-icons">
                    {socialLinks.map(({ href, label, icon }) => (
                      <a key={label} href={href} aria-label={label}>
                        <i className={`bi ${icon}`}></i>
                      </a>
                    ))}
                  </div>
                </div>
               <div>
                   <span className=''>
                  Registered under Societies Act 1860<br/>12A & 80G Tax Exemption Certified<br/>

                  FCRA Registered: 047290183
                </span>
                </div>
              </div>
            
            </div>

            {/* Shop Links */}
            <div className="col-lg-2 col-md-6 col-sm-6">
              <div className="footer-widget">
                <h4 className=''>Programs</h4>
                <ul className="footer-links  p-0">
                  {programsLinks.map(({ href, label }) => (
                    <li key={label}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Support Links */}
            <div className="col-lg-2 col-md-6 col-sm-6">
              <div className="footer-widget">
                <h4>Support</h4>
                <ul className="footer-links p-0">
                  {involvedLinks.map(({ href, label }) => (
                    <li key={label}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
     <div className="col-lg-2 col-md-6 col-sm-6">
              <div className="footer-widget">
                <h4>Resources</h4>
                <ul className="footer-links p-0">
                  {resourceLinks.map(({ href, label }) => (
                    <li key={label}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
                 <div className="col-lg-2 col-md-6 col-sm-6">
              <div className="footer-widget">
                <h4>Organization</h4>
                <ul className="footer-links p-0">
                  {organizationLinks.map(({ href, label }) => (
                    <li key={label}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
         
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <div className="container">
          <div className="row gy-3 align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="copyright">
                <span>
                  ©  AgroLink NGO. All rights reserved.
                </span>
              </div>

            </div>

            <div className="col-lg-6 col-md-12">
              <div className="d-flex flex-wrap justify-content-lg-end justify-content-center align-items-center gap-4">
                <div className="payment-methods">
                
                </div>

                <div className="legal-links">
                  <a href="tos.html">Terms</a>
                  <a href="privacy.html">Privacy</a>
                  <a href="tos.html">Cookies</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </>
);

export default Footer;

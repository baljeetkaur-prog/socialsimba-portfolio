"use client";

import React from "react";
import Image from "next/image";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn
} from "react-icons/fa";

import "./Footer.css";

export default function Footer() {
    const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT ABOUT */}
        <div className="footer-about">

          <Image
            src="/images/white_logo.png"
            alt="Social Simba"
            width={160}
            height={70}
          />

        <p>
    Social Simba is your digital growth partner. We combine creativity, technology, and data-driven strategies to craft solutions that not only look great but deliver real results.
  </p>

        </div>


        {/* QUICK LINKS */}

 <div className="footer-links">
      <h3>Quick Links</h3>

      <ul>
        <li>
          <button onClick={() => scrollToSection("home")}>
            <FaArrowRight /> Home
          </button>
        </li>
        <li>
          <button onClick={() => scrollToSection("about")}>
            <FaArrowRight /> About Us
          </button>
        </li>
        <li>
          <button onClick={() => scrollToSection("main-services")}>
            <FaArrowRight /> Services
          </button>
        </li>
        <li>
          <button onClick={() => scrollToSection("our-work")}>
            <FaArrowRight /> Portfolio
          </button>
        </li>
        <li>
          <button onClick={() => scrollToSection("contact-section")}>
            <FaArrowRight /> Contact
          </button>
        </li>
      </ul>
    </div>


        {/* SERVICES */}
<div className="footer-links">
  <h3>Our Services</h3>

  <ul>
    <li><FaArrowRight /> Website Development</li>
    <li><FaArrowRight /> Digital Marketing</li>
    <li><FaArrowRight /> SEO Optimization & Google Ads</li>
    <li><FaArrowRight /> Video Production</li>
  </ul>
</div>


        {/* CONTACT */}

      <div className="footer-contact">
  <h3>Contact Us</h3>

  <div className="contact-item">
    <FaPhoneAlt /> <span>Call / WhatsApp: +91-80546-00022, +91-98884-75605</span>
  </div>

  <div className="contact-item">
    <FaEnvelope /> <span>Email: socialsimbatech@gmail.com, info@socialsimba.com</span>
  </div>

  <div className="contact-item">
    <FaMapMarkerAlt /> <span>
      2nd Floor, Binny's Complex, Near Big 7, Guru Hargobind Nagar, Phagwara, Punjab - 144401
    </span>
  </div>

  {/* Social Icons */}
  <div className="footer-social">
    <a href="https://www.facebook.com/SocialSimba.tech" target="_blank"><FaFacebookF /></a>
    <a href="https://www.instagram.com/socialsimba.tech/" target="_blank"><FaInstagram /></a>
    <a href="https://x.com/Social_simba_" target="_blank"><FaTwitter /></a>
    <a href="https://www.youtube.com/@socialsimbatech" target="_blank"><FaYoutube /></a>
    <a href="https://www.linkedin.com/company/social-simba/posts/?feedView=all" target="_blank"><FaLinkedinIn /></a>
  </div>
</div>

      </div>

      {/* BOTTOM */}

<div className="footer-bottom">
  © {new Date().getFullYear()}{" "}
  <a
    href="https://socialsimba.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="footer-brand"
  >
    Social Simba
  </a>
  . All Rights Reserved. Designed & Powered by Social Simba.
</div>

    </footer>
  );
}
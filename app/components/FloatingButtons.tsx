"use client";

import React, { useState, useEffect } from "react";
import { FaArrowUp, FaWhatsapp } from "react-icons/fa";
import "./FloatingButtons.css";

const FloatingButtons: React.FC = () => {
  const [showScroll, setShowScroll] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const whatsappNumber = "+918054600022";
  const whatsappMessage = encodeURIComponent(
    "Hi, I want to enquire about your services at Social Simba."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="floating-buttons">
      {/* WhatsApp button with ringing animation */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn whatsapp-btn"
        aria-label="Chat on WhatsApp"
      >
        <span className="ring-ring ring1"></span>
        <span className="ring-ring ring2"></span>
        <FaWhatsapp />
      </a>

      {/* Scroll-to-top button appears after scroll */}
      {showScroll && (
        <div
          className="floating-btn scroll-vertical-btn"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
        <span className="vertical-text">
  <span className="scroll-text">Back To Top</span>
  <FaArrowUp className="arrow-icon" />
</span>
        </div>
      )}
    </div>
  );
};

export default FloatingButtons;
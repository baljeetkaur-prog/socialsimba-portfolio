"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import "./Navbar.css";
import { FaPaperPlane } from "react-icons/fa";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScrollToContact = () => {
    const section = document.getElementById("contact-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className={`navbar-custom ${scrolled ? "scrolled" : ""}`}>
      <div className="container-custom">

        {/* Logo */}
        <Link href="#" onClick={scrollToTop}>
          <Image
            src="/images/white_logo.png"
            alt="Social Simba Logo"
            width={160}
            height={70}
          />
        </Link>

        {/* Button */}
        <div className="navbar-btn">
        <button onClick={handleScrollToContact} className="btn-gradient">
  Let's Talk <FaPaperPlane className="btn-icon" />
</button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
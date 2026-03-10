"use client";

import { useEffect, useRef } from "react";
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter, FaLinkedinIn, FaLongArrowAltDown } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Carousel.css";
import { gsap } from "gsap";

const Carousel = () => {
  const portfolioRef = useRef<HTMLHeadingElement>(null);
  const brandRef = useRef<HTMLSpanElement>(null);
  const serviceRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const services = ["Web Development", "Digital Marketing", "SEO", "Video Production"];

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;
    if (!isDesktop) return;
    if (!portfolioRef.current || !brandRef.current) return;

    const timeline = gsap.timeline();

    // Portfolio animation
    timeline.from(portfolioRef.current, {
      x: -500,
      opacity: 0,
      duration: 5,
      ease: "power2.out",
    });

    // Brand animation
    timeline.from(brandRef.current, {
      x: 500,
      opacity: 0,
      duration: 5,
      ease: "power2.out",
      onComplete: () => {
        if (brandRef.current) brandRef.current.style.transform = "translateX(-50%)";
      },
    }, "-=4.8");

    // Animate services one word at a time
    serviceRefs.current.forEach((serviceEl, index) => {
      if (!serviceEl) return;
      const words = serviceEl.textContent?.split(" ") || [];
      serviceEl.innerHTML = "";

      const spans: HTMLElement[] = [];
      words.forEach((word, i) => {
        const span = document.createElement("span");
        span.textContent = word;
        span.style.display = "inline-block";
        span.style.marginRight = "10px"; // optional spacing
        serviceEl.appendChild(span);
        spans.push(span);
      });

      gsap.from(spans, {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2,
        delay: 0.5 + index * 0.3, // slight delay between services
      });
    });
  }, []);

  return (
    <section className="carousel-section position-relative d-flex align-items-center justify-content-center">

      {/* Background images */}
      <div className="carousel-left-bg d-none d-md-block"></div>
      <div className="carousel-right-bg d-none d-md-block"></div>

      <div className="container text-center position-relative">
        <div className="carousel-center-text">
          <h1 ref={portfolioRef} className="portfolio-title display-1">PORTFOLIO</h1>
          <span ref={brandRef} className="portfolio-brand">Social Simba</span>
        </div>

<div className="services-rectangle d-flex flex-nowrap justify-content-center align-items-center">
  {services.map((service, i) => (
    <div key={i} className="d-flex align-items-center">
      <a
        href="#"
        className="service-item"
        ref={(el) => {
          serviceRefs.current[i] = el;
        }}
        onClick={(e) => {
          e.preventDefault();
          // Scroll to specific section
          const targetId = service === "Web Development" ? "our-work" : service.toLowerCase().replace(/\s+/g, "-");
          const section = document.getElementById(targetId);
          if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }}
      >
        {service}
      </a>
      {i < services.length - 1 && <span className="separator ms-2 me-2">|</span>}
    </div>
  ))}
</div>

        <div className="carousel-footer-url position-absolute end-0 bottom-0 pe-3 pb-3">
          <a href="https://socialsimba.com/" target="_blank" rel="noopener noreferrer">
            www.socialsimba.com
          </a>
        </div>
      </div>

      <div className="carouselfollow flex-column align-items-center position-absolute start-0 top-80 translate-middle-y ms-3">
        <div className="vertical-text d-flex flex-column align-items-center mb-2">
          <span>Follow Us</span>
          <FaLongArrowAltDown className="arrow-down" />
        </div>
        <div className="social-icons d-flex flex-column gap-2">
          <a href="https://www.facebook.com/SocialSimba.tech" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
          <a href="https://www.instagram.com/socialsimba.tech/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="https://www.youtube.com/@socialsimbatech" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
          <a href="https://x.com/Social_simba_" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
          <a href="https://www.linkedin.com/company/social-simba/posts/?feedView=all" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
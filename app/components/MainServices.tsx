"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import "./MainServices.css";

const whatsappNumber = "+918054600022";

const services = [
  {
    icon: "/images/web_development.png",
    title: "Web Development",
    description:
      "Crafting fast, modern, and responsive websites that showcase your brand and engage your audience using technologies like Next.js, React, WordPress, and Shopify.",
  },
  {
    icon: "/images/digital_marketing.png",
    title: "Digital Marketing",
    description:
      "Strategic digital marketing solutions including social media marketing, campaign management, and audience targeting to help your business grow online.",
  },
  {
    icon: "/images/seo.png",
    title: "SEO Optimization & Google Ads",
    description:
      "Improve your search rankings and drive targeted traffic through advanced SEO strategies and high-performing Google Ads campaigns.",
  },
{
  icon: "/images/video_editing.png",
  title: "Video Production",
  description:
    "End-to-end video production including professional editing, motion graphics, and optimization for YouTube, advertisements, reels, and promotional content.",
},
];
gsap.registerPlugin(ScrollTrigger);

const MainServices = () => {
  const topHeadingRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const handleWhatsAppClick = (serviceTitle: string) => {
    const message = encodeURIComponent(
      `Hi, I want to enquire about your ${serviceTitle} services at Social Simba.`
    );
    const link = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(link, "_blank");
  };

  useEffect(() => {
    // Animate top heading when scrolled into view
    if (topHeadingRef.current) {
      const nodes = Array.from(topHeadingRef.current.childNodes);
      topHeadingRef.current.innerHTML = "";

      const spans: HTMLElement[] = [];

      nodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE && node.textContent) {
          const words = node.textContent.split(/(\s+)/);
          words.forEach((word) => {
            if (word.trim() === "") {
              topHeadingRef.current?.appendChild(document.createTextNode(word));
            } else {
              const span = document.createElement("span");
              span.textContent = word;
              span.style.display = "inline-block";
              topHeadingRef.current?.appendChild(span);
              spans.push(span);
            }
          });
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as HTMLElement;
          el.style.display = "inline-block";
          topHeadingRef.current?.appendChild(el);
          spans.push(el);
        }
      });
gsap.from(spans, {
  x: 50,          // right-to-left
  opacity: 0,
  duration: 1.5,  // slower
  ease: "power3.out",
  stagger: 0.2,   // slightly longer between words
  scrollTrigger: {
    trigger: topHeadingRef.current,
    start: "top 80%",
  },
});
    }

    // Animate each card when section scrolls into view
    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      const title = card.querySelector("h3");
      const desc = card.querySelector("p");

  if (title && desc) {
  const titleNodes = Array.from(title.childNodes);
  title.innerHTML = "";

  const titleSpans: HTMLElement[] = [];

  titleNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE && node.textContent) {
      const words = node.textContent.split(/(\s+)/);
      words.forEach((word) => {
        if (word.trim() === "") {
          title.appendChild(document.createTextNode(word));
        } else {
          const span = document.createElement("span");
          span.textContent = word;
          span.style.display = "inline-block";
          title.appendChild(span);
          titleSpans.push(span);
        }
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      el.style.display = "inline-block";
      title.appendChild(el);
      titleSpans.push(el);
    }
  });

  // Use a GSAP timeline for title + description
 // Use a GSAP timeline for title + description
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: card,
    start: "top 85%",
    toggleActions: "play none none none",
  },
});

// Animate title words
tl.from(titleSpans, {
  x: 50,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out",
  stagger: 0.15,
});

// Animate description at the same time as last title word
tl.from(
  desc,
  {
    x: 50,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out",
  },
  "-=0.8" // start slightly before title animation ends
);
}
    });
  }, []);

  return (
    <section className="services-section" id="main-services">
      <div className="services-container">
        <h2 className="services-heading" ref={topHeadingRef}>
          Our Expertise <br />
          <span className="gradient-text">Showcased in Every Project</span>
        </h2>

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              className="service-card"
              key={index}
              ref={(el) => { cardRefs.current[index] = el; }}
            >
              <div className="service-card-top">
                <div className="service-icon">
                  <Image src={service.icon} alt={service.title} width={55} height={55} />
                </div>

                <button
                  className="enquire-btn"
                  onClick={() => handleWhatsAppClick(service.title)}
                >
                  <FaWhatsapp />
                </button>
              </div>

              <h3 className="servicemain-title">{service.title}</h3>
              <p className="servicemain-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainServices;
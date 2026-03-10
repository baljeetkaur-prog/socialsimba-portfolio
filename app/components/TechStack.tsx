"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import "./TechStack.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const techStack = [
  { name: "Next.js", icon: "/images/next.png" },
  { name: "React", icon: "/images/react.png" },
  { name: "Shopify", icon: "/images/shopifynew.png" },
  { name: "Webflow", icon: "/images/webflow.png" },
  { name: "WooCommerce", icon: "/images/woo.png" },
  { name: "WordPress", icon: "/images/wordpress.png" },
  { name: "MongoDB", icon: "/images/mongo.png" },
  { name: "MySQL", icon: "/images/mysql.png" },
  { name: "Laravel", icon: "/images/laravel.png" },
  { name: "Node.js", icon: "/images/nodejs.png" },
];

const TechStack = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gradientRef = useRef<HTMLSpanElement>(null);
  const techCardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Animate heading words individually (excluding gradient span)
if (headingRef.current && gradientRef.current) {
  const nodes = Array.from(headingRef.current.childNodes).filter(
    (node) => node !== gradientRef.current
  );
  headingRef.current.innerHTML = "";

  const spans: HTMLElement[] = [];

  nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE && node.textContent) {
      const words = node.textContent.split(/(\s+)/);
      words.forEach((word) => {
        if (word.trim() === "") {
          headingRef.current?.appendChild(document.createTextNode(word));
        } else {
          const span = document.createElement("span");
          span.textContent = word;
          span.style.display = "inline-block";
          headingRef.current?.appendChild(span);
          spans.push(span);
        }
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      el.style.display = "inline-block";
      headingRef.current?.appendChild(el);
      spans.push(el);
    }
  });

  // Append gradient span back at the end
  headingRef.current.appendChild(gradientRef.current);
  gradientRef.current.style.display = "inline-block";

  // Combine heading words + gradient span into one array for animation
  const allSpans = [...spans, gradientRef.current];

  gsap.from(allSpans, {
    x: 50,         // start 50px to the right
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    stagger: 0.2,  // words and gradient animate in sequence
    scrollTrigger: {
      trigger: headingRef.current,
      start: "top 80%",
    },
  });
}

    // Animate tech cards
    techCardsRef.current.forEach((card, index) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
          delay: index * 0.1,
        }
      );
    });
  }, []);

  return (
    <section className="tech-section">
      <div className="tech-left-bg"></div>
      <div className="tech-circle tech-circle1"></div>
      <div className="tech-circle tech-circle2"></div>
      <div className="tech-circle tech-circle3"></div>

      <div className="tech-container">
        <h2 className="tech-heading" ref={headingRef}>
          Cutting-Edge Technologies
          <br />
          <span className="gradient-text" ref={gradientRef}>
            That Power Exceptional Websites
          </span>
        </h2>

        <div className="tech-box">
          {techStack.map((tech, index) => (
            <div
              className="tech-card"
              key={index}
              ref={(el) => {
                if (el) techCardsRef.current[index] = el;
              }}
            >
              <Image src={tech.icon} alt={tech.name} width={50} height={50} />
              <p>{tech.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="tech-marquee">
        <div className="tech-marquee-track">
          <span>
            High-Performance Websites • SEO That Gets Results • Digital Marketing That Converts •{" "}
          </span>
          <span>
            High-Performance Websites • SEO That Gets Results • Digital Marketing That Converts •{" "}
          </span>
          <span>
            High-Performance Websites • SEO That Gets Results • Digital Marketing That Converts •{" "}
          </span>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
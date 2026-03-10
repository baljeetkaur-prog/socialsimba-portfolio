"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { FaCheckCircle, FaDollarSign, FaRocket, FaHeadset, FaRupeeSign } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import "./WhyChooseUs.css";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    icon: <FaCheckCircle />,
    title: "Guaranteed Results",
    desc: "We deliver measurable outcomes that drive growth, engagement, and success for your business online."
  },
  {
    icon: <FaRupeeSign />,
    title: "Cost-Effective Solutions",
    desc: "Premium digital services designed to maximize impact while staying budget-friendly."
  },
  {
    icon: <FaRocket />,
    title: "Rapid Execution",
    desc: "Fast, efficient project delivery using modern technologies without compromising quality."
  },
  {
    icon: <FaHeadset />,
    title: "Expert Support",
    desc: "Dedicated team available to guide, assist, and ensure a smooth digital experience."
  }
];

export default function WhyChooseUs() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reasonRefs = useRef<HTMLDivElement[]>([]);
  const iconRefs = useRef<HTMLDivElement[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate heading (words + gradient)
    if (headingRef.current) {
      const nodes = Array.from(headingRef.current.childNodes);
      headingRef.current.innerHTML = "";
      const spans: HTMLElement[] = [];

      nodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE && node.textContent) {
          node.textContent.split(/(\s+)/).forEach((word) => {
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

      gsap.from(spans, {
        x: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
        },
      });
    }

    // Animate left image
    if (imageRef.current) {
      gsap.from(imageRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 90%",
        },
      });
    }

    // Animate reason cards
    reasonRefs.current.forEach((card, index) => {
      if (!card) return;

      // Fade-in card container
      gsap.from(card, {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
        },
      });

      // Animate icon
      const icon = iconRefs.current[index];
      if (icon) {
        gsap.from(icon, {
          opacity: 0,
          scale: 0.5,
          duration: 1,
          ease: "back.out(1.7)",
          delay: 0.2,
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        });
      }

      // Animate card title word by word
      const titleEl = card.querySelector("h4");
      if (titleEl) {
        const titleNodes = Array.from(titleEl.childNodes);
        titleEl.innerHTML = "";
        const titleSpans: HTMLElement[] = [];

        titleNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE && node.textContent) {
            node.textContent.split(/(\s+)/).forEach((word) => {
              if (word.trim() === "") {
                titleEl.appendChild(document.createTextNode(word));
              } else {
                const span = document.createElement("span");
                span.textContent = word;
                span.style.display = "inline-block";
                titleEl.appendChild(span);
                titleSpans.push(span);
              }
            });
          }
        });

        gsap.from(titleSpans, {
          x: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        });
      }

      // Animate description as a whole
      const descEl = card.querySelector("p");
      if (descEl) {
        gsap.from(descEl, {
          x: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        });
      }
    });
  }, []);

  return (
    <section className="why-section">
      <div className="why-container">
        {/* Left image */}
        <div className="why-image" ref={imageRef}>
          <Image src="/images/whychoose.png" alt="Why Choose Us" width={500} height={500} />
        </div>

        {/* Right content */}
        <div className="why-content">
          <h2 className="services-heading" ref={headingRef}>
            Why Businesses <br />
            <span className="gradient-text">Choose Social Simba</span>
          </h2>

          <div className="why-grid">
            {reasons.map((item, index) => (
              <div
                className="why-item"
                key={index}
                ref={(el) => { reasonRefs.current[index] = el!; }}
              >
                <div
                  className="why-icon"
                  ref={(el) => { iconRefs.current[index] = el!; }}
                >
                  {item.icon}
                </div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
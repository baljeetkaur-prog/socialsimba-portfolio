"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPaperPlane, FaImages } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import "./AboutSection.css";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gradientRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate heading words individually
    if (headingRef.current) {
      const nodes = Array.from(headingRef.current.childNodes);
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

      gsap.from(spans, {
        x: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
        },
      });
    }

    // Animate gradient text
    if (gradientRef.current) {
      gsap.from(gradientRef.current, {
        x: 50,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gradientRef.current,
          start: "top 85%",
        },
      });
    }

    // Animate description
    if (descRef.current) {
      gsap.from(descRef.current, {
        x: 50,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: descRef.current,
          start: "top 85%",
        },
      });
    }

    // Animate buttons
    if (buttonsRef.current) {
      gsap.from(buttonsRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: buttonsRef.current,
          start: "top 85%",
        },
      });
    }

    // Animate image fade-in and scale
    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 85%",
          },
        }
      );
    }
  }, []);

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* LEFT CONTENT */}
        <div className="about-text">
          <span className="gradient-text-about" ref={gradientRef}>
            About Social Simba
          </span>

          <h2 ref={headingRef}>
            Driving Business Growth Through Smart Digital Solutions
          </h2>

          <p ref={descRef}>
            At Social Simba, we craft high-performing websites, implement data-driven SEO strategies, and design compelling digital marketing campaigns. Our goal is to empower businesses to increase online visibility, engage more customers, and achieve lasting growth in the digital world.
          </p>

          <div className="about-buttons" ref={buttonsRef}>
            <Link href="#contact-section" className="btn-primary">
              Contact Us
              <FaPaperPlane style={{ marginLeft: "0.5rem" }} />
            </Link>

            <Link href="#our-work" className="btn-outline">
              See Our Work
              <FaImages style={{ marginLeft: "0.5rem" }} />
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="about-image" ref={imageRef} style={{ opacity: 0 }}>
          <Image
            src="/images/about_img.jpg"
            alt="About Social Simba"
            width={520}
            height={420}
          />

          {/* Overlay badge */}
          <div className="google-badge">
            <Image
              src="/images/googleverified.png"
              alt="Google Verified"
              width={120}
              height={60}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
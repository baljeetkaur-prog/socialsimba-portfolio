"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import "./OurWork.css";
import { FiExternalLink } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
  name: "Royal Ride",
  image: "/images/royalride.png",
    live: "https://www.royalride.at/",
  desc: "Modern car rental and chauffeur booking website built with Next.js, showcasing luxury transport services, airport transfers, and private rides with an easy booking form, service pages, and responsive design for a smooth user experience.",
  tech: ["Next.js", "Responsive Design", "Booking Form", "Service Showcase", "SEO Friendly"]
}, 
{
  name: "Parhar Hospital",
  image: "/images/parharhospital.png",
   live: "https://parharhospitalphagwara.com/",
  desc: "Hospital website built using the MERN stack to showcase medical services and patient care information. It includes a dynamic appointment form with database integration and highlights key departments like orthopedic treatments and robotic surgery.",
  tech: ["MongoDB", "Express.js", "React", "Node.js", "Responsive Design", "Appointment Form", "Database Integration", "SEO Friendly"],
  badges: [
    "MERN Stack",
    "Responsive Design",
    "Healthcare Services",
    "Orthopedic Focus",
    "Dynamic Appointment Form",
    "Database Integration",
    "Service Overview",
    "Patient Engagement",
    "SEO Friendly",
    "Clean Navigation"
  ]
},
{
  
  name: "AJ Timber",
  image: "/images/ajtimber.png",
   live: "https://ajtimberltd.com/",
  desc: "Wholesale timber supplier website showcasing premium Meranti, Kapur and European hardwood products, with gallery, testimonials, and easy contact options.",
  tech: ["WordPress", "SEO", "Responsive Design", "User‑Friendly Navigation", "Product Showcase"],
  badges: ["Responsive", "SEO Optimized", "Mobile Friendly", "Product Gallery", "Testimonials", "Contact Form", "Clean Navigation"]
}, 
{
  name: "Akash Infra",
  image: "/images/akashinfra.png",
    live: "https://www.akashinfra.in/",
  desc: "Full‑stack MERN real estate website with custom CMS and admin panel, featuring property listings, services showcase, contact automation and cloud asset management.",
  tech: [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "Custom CMS",
    "Admin Dashboard",
    "Cloudinary",
    "Formspree",
    "Responsive Design"
  ],
  badges: [
    "MERN Stack",
    "Custom CMS",
    "Admin Dashboard",
    "Responsive",
    "Dynamic Portfolio",
    "Contact Form (Formspree)",
    "Cloudinary Image Management",
    "SEO Friendly"
  ]
}, 
 {
  name: "Prime Shoes",
  image: "/images/primeshoes.png",
    live: "https://primeshoesfrontend-3pdl.onrender.com/",
  desc: "Full-stack footwear E-Commerce platform built using the MERN stack, featuring secure Razorpay payment integration, product catalog, cart and checkout system, and complete order management including returns and exchanges.",
  tech: ["MongoDB", "Express.js", "React", "Node.js", "Razorpay Integration", "E-commerce"]
}, 
{
  name: "Pinniwala",
  image: "/images/pinniwala.png",
    live: "https://www.pinniwala.com/",
  desc: "Premium traditional sweets E-Commerce website built on WordPress using WooCommerce, featuring product catalog, secure checkout, responsive design, and a clean UI for a smooth online shopping experience.",
  tech: ["WordPress", "WooCommerce", "Responsive Design", "E-commerce", "SEO Friendly"]
}, 
{
  name: "Platinum Builders",
  image: "/images/platinum.png",
    live: "https://platinumskinlaser.com/",
  desc: "Premium clinic website built on WordPress to showcase skin laser treatments, skincare services, and doctor information. Features responsive design, service pages, appointment booking forms, testimonials, gallery, and SEO-optimized structure for better online visibility.",
  tech: ["WordPress", "Responsive Design", "Service Showcase", "Appointment Form", "SEO Friendly"]
}, 
{
  name: "Dr Rajan Eye Care Hospital",
  image: "/images/drrajan.png",
    live: "https://drrajaneyecare.com/",
  desc: "Healthcare website for an eye care hospital offering eye treatment information, services overview, and appointment booking capabilities.",
  tech: ["WordPress", "Responsive Design", "Appointment Booking", "SEO Friendly"],
  badges: [
    "WordPress Built",
    "Responsive",
    "Eye Care Services",
    "Appointment Form",
    "Service Information",
    "Doctor Profiles",
    "Contact Info",
    "SEO Friendly"
  ]
}, 
{
  name: "Chicago Bikes",
  image: "/images/chicagobikes.png",
    live: "https://chicagobikes.in/",
  desc: "Online bicycle shop and product showcase offering a wide range of cycles and accessories with clean shop layout and product categories.",
  tech: ["WordPress", "WooCommerce", "Responsive Design", "E‑commerce"],
  badges: [
    "WordPress Built",
    "WooCommerce Shop",
    "Responsive",
    "E‑commerce Store",
    "Product Catalog",
    "SEO Friendly",
    "Category Filters",
    "Contact Info"
  ]
}, 
{
  name: "That Burrito Place",
  image: "/images/wowindianfood.png",
    live: "https://wowindianfood.ca/",
  desc: "Restaurant website built on WordPress for an Indian fusion burrito brand, featuring menu showcase, online ordering integration, location details, and responsive design for a smooth customer experience.",
  tech: ["WordPress", "Responsive Design", "Menu Showcase", "Online Ordering", "SEO Friendly"]
}, 
{
  name: "Landscaping Services",
  image: "/images/landscaping.png",
   live: "https://landscapingmasters.co.nz/",
  desc: "Landscaping business website built on WordPress to showcase outdoor services like garden design, fencing, decking, paving, and other landscape enhancements.",
  tech: ["WordPress", "Responsive Design", "Service Showcase", "SEO Friendly", "Contact Form"],
  badges: [
    "WordPress Built",
    "Responsive Design",
    "Landscaping Services",
    "Service Showcase",
    "Testimonials",
    "Contact Form",
    "SEO Friendly",
    "Project Gallery"
  ]
},   
{
  name: "Graphics Monk",
  image: "/images/graphicsmonk.png",
    live: "https://socialsimba.com/grahicxmonk",
  desc: "Digital marketing website built on WordPress to showcase services, client projects, and marketing expertise with a responsive and user-friendly design.",
  tech: ["WordPress", "Responsive Design", "Service Showcase", "SEO Friendly"],
  badges: [
    "WordPress Built",
    "Responsive",
    "Digital Marketing Services",
    "Service Showcase",
    "Case Studies",
    "Contact Form",
    "SEO Friendly",
    "Clean Navigation"
  ]
}, 

];

const OurWork = () => {
  const [visible, setVisible] = useState(6);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gradientRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);
  const cardTitleRefs = useRef<HTMLHeadingElement[]>([]);
  const cardDescRefs = useRef<HTMLParagraphElement[]>([]);

  const loadMore = () => {
    setVisible((prev) => prev + 3);
  };

useEffect(() => {
  const animateCards = () => {
    // Animate project cards & inner text separately
    projects.slice(0, visible).forEach((_, index) => {
      const card = cardRefs.current[index];
      const titleEl = cardTitleRefs.current[index];
      const descEl = cardDescRefs.current[index];

      if (card) {
        gsap.from(card, {
          opacity: 0,
          scale: 0.95,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        });
      }

      if (titleEl) {
        const nodes = Array.from(titleEl.childNodes);
        titleEl.innerHTML = "";
        const titleSpans: HTMLElement[] = [];

        nodes.forEach((node) => {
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
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        });
      }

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

    // Refresh ScrollTrigger to recalc page height
    ScrollTrigger.refresh();
  };

  animateCards();
}, [visible]); // run again whenever more projects are loaded

  return (
    <section className="work-section" id="our-work">
      <div className="work-container">
        <h2 className="services-heading" ref={headingRef}>
          Social Simba in Action <br />
          <span className="gradient-text" ref={gradientRef}>
            Our Digital Creations
          </span>
        </h2>

        <div className="work-grid">
          {projects.slice(0, visible).map((project, index) => (
         <div
  className="work-card"
  key={index}
  ref={(el) => {
    cardRefs.current[index] = el!;
  }}
>
              <div className="card-image">
                <Image src={project.image} alt={project.name} width={400} height={300} />
              </div>

              <div className="card-content">
            <h3
  ref={(el) => {
    cardTitleRefs.current[index] = el!;
  }}
>
  {project.name}
</h3>

<p
  ref={(el) => {
    cardDescRefs.current[index] = el!;
  }}
>
  {project.desc}
</p>

                <div className="tech-badges">
                  {project.tech.map((t, i) => (
                    <span key={i}>{t}</span>
                  ))}
                </div>
              </div>

              <div className="card-footer">
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  View Live <FiExternalLink style={{ marginLeft: "1px" }} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="load-more-wrap">
          {visible < projects.length ? (
            <button onClick={loadMore} className="load-btn">
              Load More
            </button>
          ) : (
            <button
              className="load-btn"
              onClick={() => {
                const contactSection = document.getElementById("contact-section");
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              And Many More…
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default OurWork;
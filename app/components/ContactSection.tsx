"use client";

import React, { useRef, useEffect, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import toast from "react-hot-toast"; 
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import "./ContactSection.css";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const getInTouchRef = useRef<HTMLHeadingElement>(null);
  const followUsRef = useRef<HTMLHeadingElement>(null);
  const descriptionRefs = useRef<HTMLParagraphElement[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const token = recaptchaRef.current?.getValue();
    if (!token) {
      toast.error("Please verify that you are not a robot.");
      return;
    }

    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mvzwzzyy", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (response.ok) {
        toast.success("Form submitted successfully!");
        form.reset();
        recaptchaRef.current?.reset();
        setCaptchaVerified(false);
      } else {
        toast.error("There was a problem submitting the form. Please try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper: Animate heading word by word
  const animateHeading = (el: HTMLElement | null) => {
    if (!el) return;
    const nodes = Array.from(el.childNodes);
    el.innerHTML = "";
    const spans: HTMLElement[] = [];

    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE && node.textContent) {
        node.textContent.split(/(\s+)/).forEach((word) => {
          if (word.trim() === "") {
            el.appendChild(document.createTextNode(word));
          } else {
            const span = document.createElement("span");
            span.textContent = word;
            span.style.display = "inline-block";
            el.appendChild(span);
            spans.push(span);
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as HTMLElement;
        element.style.display = "inline-block";
        el.appendChild(element);
        spans.push(element);
      }
    });

    gsap.from(spans, {
      x: 50,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.15,
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  };

  useEffect(() => {
    // Animate main heading
    animateHeading(headingRef.current);

    // Animate subheadings
    animateHeading(getInTouchRef.current);
    animateHeading(followUsRef.current);

    // Animate descriptions (paragraphs) sliding from right
    descriptionRefs.current.forEach((p) => {
      if (p) {
        gsap.from(p, {
          x: 50,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: p, start: "top 90%" },
        });
      }
    });

    // Animate left image
    if (imageRef.current) {
      gsap.from(imageRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: { trigger: imageRef.current, start: "top 90%" },
      });
    }
  }, []);

  return (
    <section className="contact-section" id="contact-section">
      <div className="contact-container">
        <h2 className="services-heading" ref={headingRef} style={{ marginBottom: "5px" }}>
          Let’s Talk <br />
          <span className="gradient-text">About Your Project</span>
        </h2>

        <p className="contact-subtitle" ref={(el) => { if(el) descriptionRefs.current[0] = el; }}>
          Have an idea or a project in mind? Share it with us, and our team of digital experts will help you turn it into reality with innovative solutions and measurable results.
        </p>

        <div className="contact-grid">
          {/* LEFT SIDE */}
          <div className="contact-left">
            <h3 ref={getInTouchRef}>Get in Touch</h3>
            <p ref={(el) => { if(el) descriptionRefs.current[1] = el; }}>
              We love connecting with businesses and entrepreneurs! Whether it’s a new project, collaboration, or just a question about our services, we’re here to help. Let’s build something great together.
            </p>

            <div className="contact-info">
              <div className="contact-box">
                <FaEnvelope className="contact-icon" />
                <div>
                  <h4>Drop Us a Mail</h4>
                  <span>socialsimbatech@gmail.com</span>
                </div>
              </div>

              <div className="contact-box">
                <FaPhoneAlt className="contact-icon" />
                <div>
                  <h4>Call or WhatsApp</h4>
                  <span>+91-80546-00022</span>
                  <br />
                  <span>+91-98884-75605</span>
                </div>
              </div>

              <div className="contact-box">
                <FaMapMarkerAlt className="contact-icon" />
                <div>
                  <h4>Visit Us</h4>
                  <span>
                    2nd Floor, Binny's Complex, Besides Big 7, Near Novelty
                    Sweets, Guru Hargobind Nagar, Phagwara, Punjab - 144401
                  </span>
                </div>
              </div>
            </div>

            <div className="follow-us">
              <h4 ref={followUsRef} className="follow-heading">Follow Us</h4>
              <div className="social-icons">
                <a href="https://www.facebook.com/SocialSimba.tech" target="_blank"><FaFacebookF /></a>
                <a href="https://www.instagram.com/socialsimba.tech/" target="_blank"><FaInstagram /></a>
                <a href="https://x.com/Social_simba_" target="_blank"><FaTwitter /></a>
                <a href="https://www.youtube.com/@socialsimbatech" target="_blank"><FaYoutube /></a>
                <a href="https://www.linkedin.com/company/social-simba/posts/?feedView=all" target="_blank"><FaLinkedinIn /></a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="contact-form" ref={imageRef}>
            <h3>Send Us a Message</h3>
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="tel" name="phone" placeholder="Phone Number" required />
              <input type="email" name="email" placeholder="Email Address" required />
              <select name="service" required>
                <option value="">Select Service Type</option>
                <option>Web Designing</option>
                <option>UI/UX Designing</option>
                <option>Digital Marketing</option>
                <option>SEO</option>
                <option>Website Development</option>
                <option>Mobile App Development</option>
                <option>Social Media Marketing</option>
                <option>Video Editing</option>
                <option>Graphic Designing</option>
              </select>
              <textarea name="message" rows={4} placeholder="Tell us about your project"></textarea>

              <div className="recaptcha-container">
                <ReCAPTCHA
                  sitekey="6LdUW4QsAAAAADMT_T5TkxLlbuiWSsCfe5BC06nl"
                  ref={recaptchaRef}
                  onChange={() => setCaptchaVerified(true)}
                />
              </div>

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Let’s Connect"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
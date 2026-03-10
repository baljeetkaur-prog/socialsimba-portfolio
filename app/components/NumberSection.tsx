"use client";

import React, { useEffect, useRef, useState } from "react";
import "./NumberSection.css";

const NumberSection = () => {
  const stats = [
    { number: 1356, label: "Happy Clients" },
    { number: 1089, label: "Completed Projects" },
    { number: 70, label: "Websites Developed" },
    { number: 55, label: "Digital Marketing Campaigns" },
    { number: 67, label: "Videos Produced" },
  ];
  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;

          stats.forEach((item, index) => {
            let start = 0;
            const end = item.number;
            const duration = 2000;
            const incrementTime = 20;
            const step = end / (duration / incrementTime);

            const counter = setInterval(() => {
              start += step;

              setCounts((prev) => {
                const newCounts = [...prev];
                newCounts[index] = Math.floor(start);
                return newCounts;
              });

              if (start >= end) {
                clearInterval(counter);
                setCounts((prev) => {
                  const newCounts = [...prev];
                  newCounts[index] = end;
                  return newCounts;
                });
              }
            }, incrementTime);
          });
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="number-section" ref={sectionRef}>
      <div className="number-container">
        {stats.map((item, index) => (
          <div className="number-item" key={index}>
            <h2>
              {counts[index]}+
              {item.label === "Customer Support" && "+"}
            </h2>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NumberSection;
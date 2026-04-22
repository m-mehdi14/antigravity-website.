"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Stats.module.css";

const useInView = (options) => {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect(); // only animate once
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [options]);

  return [ref, inView];
};

const easeOutExpo = (t) => {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
};

const AnimatedCounter = ({ end, duration = 2000, suffix = "", decimals = 0 }) => {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let startTime = null;
    const endValue = parseFloat(end);

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const currentVal = easeOutExpo(progress) * endValue;
      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(endValue);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export default function Stats() {
  const stats = [
    { value: "200", suffix: "+", label: "Edge Locations", decimals: 0 },
    { value: "0.3", suffix: "ms", label: "Avg Cold Start", decimals: 1 },
    { value: "99.99", suffix: "%", label: "Uptime SLA", decimals: 2 },
    { value: "50", suffix: "K+", label: "Developers Shipped", decimals: 0 }
  ];

  return (
    <section className={styles.statsSection}>
      <div className={styles.glowTop}></div>
      <div className={`container ${styles.container}`}>
        {stats.map((stat, i) => (
          <div key={i} className={styles.statItem}>
            <div className={styles.statValue}>
              <AnimatedCounter end={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
            </div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
      <div className={styles.glowBottom}></div>
    </section>
  );
}

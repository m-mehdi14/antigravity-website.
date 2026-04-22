"use client";

import { useState } from "react";
import styles from "./Pricing.module.css";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className={styles.pricingSection}>
      <div className="container">
        <div className={`animate-on-scroll ${styles.header}`}>
          <span className={styles.eyebrow}>PRICING</span>
          <h2 className={styles.heading}>Fair, transparent, and scalable.</h2>
          <p className={styles.subtext}>
            Start for free, upgrade when you need to. No hidden limits.
          </p>
        </div>

        <div className={`animate-on-scroll ${styles.toggleWrapper}`}>
          <span className={`${styles.toggleLabel} ${!isAnnual ? styles.activeLabel : ""}`}>Monthly</span>
          <button 
            className={styles.toggleBtn} 
            onClick={() => setIsAnnual(!isAnnual)}
            aria-label="Toggle pricing period"
          >
            <div className={`${styles.toggleThumb} ${isAnnual ? styles.thumbAnnual : ""}`}></div>
          </button>
          <span className={`${styles.toggleLabel} ${isAnnual ? styles.activeLabel : ""}`}>
            Annual
            <span className={styles.saveBadge}>Save 30%</span>
          </span>
        </div>

        <div className={styles.grid}>
          {/* Free Tier */}
          <div className={`animate-on-scroll ${styles.card}`}>
            <h3 className={styles.planName}>Free</h3>
            <div className={styles.priceContainer}>
              <span className={styles.currency}>$</span>
              <span className={styles.price}>0</span>
              <span className={styles.period}>/month</span>
            </div>
            <p className={styles.planDesc}>Perfect for side projects and learning.</p>
            <button className={styles.btnSecondary}>Start Free</button>
            <ul className={styles.featuresList}>
              <li><span className={styles.check}>✓</span> 100K requests/mo</li>
              <li><span className={styles.check}>✓</span> 1 project</li>
              <li><span className={styles.check}>✓</span> Community support</li>
              <li><span className={styles.check}>✓</span> Edge deploy (3 regions)</li>
            </ul>
          </div>

          {/* Pro Tier (Featured) */}
          <div className={`animate-on-scroll ${styles.card} ${styles.featuredCard}`}>
            <div className={styles.popularBadge}>Most Popular</div>
            <h3 className={styles.planName}>Pro</h3>
            <div className={styles.priceContainer}>
              <span className={styles.currency}>$</span>
              <span className={styles.price}>{isAnnual ? "19" : "29"}</span>
              <span className={styles.period}>/month</span>
            </div>
            <p className={styles.planDesc}>For production apps that need scale.</p>
            <button className={styles.btnPrimary}>Start Pro Trial</button>
            <ul className={styles.featuresList}>
              <li><span className={styles.check}>✓</span> Everything in Free</li>
              <li><span className={styles.check}>✓</span> Unlimited requests</li>
              <li><span className={styles.check}>✓</span> 10 projects</li>
              <li><span className={styles.check}>✓</span> Priority support</li>
              <li><span className={styles.check}>✓</span> All 200 edge regions</li>
              <li><span className={styles.check}>✓</span> Analytics dashboard</li>
            </ul>
          </div>

          {/* Enterprise Tier */}
          <div className={`animate-on-scroll ${styles.card}`}>
            <h3 className={styles.planName}>Enterprise</h3>
            <div className={styles.priceContainer}>
              <span className={styles.priceCustom}>Custom</span>
            </div>
            <p className={styles.planDesc}>For large teams with advanced needs.</p>
            <button className={styles.btnSecondary}>Contact Sales</button>
            <ul className={styles.featuresList}>
              <li><span className={styles.check}>✓</span> Everything in Pro</li>
              <li><span className={styles.check}>✓</span> SLA guarantee</li>
              <li><span className={styles.check}>✓</span> SSO/SAML</li>
              <li><span className={styles.check}>✓</span> Dedicated infra</li>
              <li><span className={styles.check}>✓</span> Compliance exports</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

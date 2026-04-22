import styles from "./CTABanner.module.css";

export default function CTABanner() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.animatedBackground}></div>
      <div className={styles.particlesContainer}>
        {/* Simple pure CSS particles generated via nth-child in CSS */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className={styles.particle}></div>
        ))}
      </div>
      <div className={`container animate-on-scroll ${styles.content}`}>
        <h2 className={styles.heading}>Ready to become weightless?</h2>
        <p className={styles.subtext}>
          Join 50,000+ developers already building with Antigravity.
        </p>
        <div className={styles.buttons}>
          <button className={styles.btnPrimary}>Get Started Free</button>
          <button className={styles.btnSecondary}>Talk to Us</button>
        </div>
      </div>
    </section>
  );
}

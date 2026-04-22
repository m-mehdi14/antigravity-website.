import styles from "./SocialProof.module.css";

export default function SocialProof() {
  const partners = [
    "Acme Corp", "Stealth AI", "Orbit Labs", "NeuralStack", 
    "Pulsar Dev", "Zephyr Cloud", "Axiom Systems"
  ];

  return (
    <section className={styles.socialProof}>
      <div className={styles.tickerContainer}>
        <div className={styles.tickerTrack}>
          {/* First set of logos */}
          <div className={styles.tickerContent}>
            {partners.map((partner, i) => (
              <div key={`p1-${i}`} className={styles.tickerItem}>
                <span className={styles.partnerName}>{partner}</span>
                <span className={styles.divider}>✦</span>
              </div>
            ))}
          </div>
          {/* Duplicated set for infinite seamless scroll */}
          <div className={styles.tickerContent}>
            {partners.map((partner, i) => (
              <div key={`p2-${i}`} className={styles.tickerItem}>
                <span className={styles.partnerName}>{partner}</span>
                <span className={styles.divider}>✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

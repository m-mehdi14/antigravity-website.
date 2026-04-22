import styles from "./Features.module.css";

export default function Features() {
  const features = [
    {
      id: 1,
      icon: "⚡",
      title: "Warp Engine",
      description: "Sub-millisecond cold starts. Your functions wake up before users even notice they were asleep.",
      tag: "Performance"
    },
    {
      id: 2,
      icon: "🔮",
      title: "Predictive Prefetch",
      description: "Antigravity reads your request patterns and preloads responses before the client asks.",
      tag: "Intelligence"
    },
    {
      id: 3,
      icon: "🌍",
      title: "Edge-First Runtime",
      description: "Deploy to 200+ edge nodes worldwide with a single command. Latency becomes a relic.",
      tag: "Infrastructure"
    },
    {
      id: 4,
      icon: "🔒",
      title: "Zero-Config Security",
      description: "mTLS, encrypted secrets, and rate limiting baked in by default. No YAML. No regrets.",
      tag: "Security"
    },
    {
      id: 5,
      icon: "🧩",
      title: "Plugin Ecosystem",
      description: "Extend anything. 500+ first and third-party plugins ready to drop into your project.",
      tag: "Extensibility"
    },
    {
      id: 6,
      icon: "📊",
      title: "Live Observability",
      description: "Real-time traces, flame graphs, and anomaly detection built into every deployment.",
      tag: "Monitoring"
    }
  ];

  return (
    <section id="features" className={styles.featuresSection}>
      <div className="container">
        <div className={`animate-on-scroll ${styles.header}`}>
          <span className={styles.eyebrow}>FEATURES</span>
          <h2 className={styles.heading}>Everything you need. Nothing you don't.</h2>
          <p className={styles.subtext}>
            We stripped away the boilerplate so you can focus on building what matters.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feature, i) => (
            <div 
              key={feature.id} 
              className={`animate-on-scroll ${styles.card}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className={styles.cardInner}>
                <div className={styles.iconContainer}>{feature.icon}</div>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDescription}>{feature.description}</p>
                <span className={styles.cardTag}>{feature.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

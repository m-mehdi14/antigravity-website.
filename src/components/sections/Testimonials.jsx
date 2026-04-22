import styles from "./Testimonials.module.css";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "Antigravity cut our p99 latency by 80%. It's not a framework — it's a superpower.",
      author: "Maya Chen",
      role: "CTO at Pulsar Dev",
      avatarGradient: "linear-gradient(135deg, #FF2D78, #6C63FF)"
    },
    {
      id: 2,
      quote: "We deprecated our entire infra layer. Antigravity just handles it. I didn't think that was possible.",
      author: "Ravi Okonkwo",
      role: "Lead Engineer at Orbit Labs",
      avatarGradient: "linear-gradient(135deg, #00F5FF, #6C63FF)"
    },
    {
      id: 3,
      quote: "Shipped our MVP in 3 days. The DX is unlike anything I've used before.",
      author: "Sofia Larsson",
      role: "Founder at NeuralStack",
      avatarGradient: "linear-gradient(135deg, #FFBD2E, #FF5F56)"
    }
  ];

  return (
    <section className={styles.testimonialsSection}>
      <div className="container">
        <div className={styles.grid}>
          {testimonials.map((testimonial, i) => (
            <div 
              key={testimonial.id} 
              className={`animate-on-scroll ${styles.card}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className={styles.stars}>
                {"★★★★★".split("").map((star, j) => (
                  <span key={j} className={styles.star}>{star}</span>
                ))}
              </div>
              <p className={styles.quote}>"{testimonial.quote}"</p>
              <div className={styles.authorRow}>
                <div 
                  className={styles.avatar} 
                  style={{ background: testimonial.avatarGradient }}
                ></div>
                <div className={styles.authorInfo}>
                  <h4 className={styles.authorName}>{testimonial.author}</h4>
                  <p className={styles.authorRole}>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

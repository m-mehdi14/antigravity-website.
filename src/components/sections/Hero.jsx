"use client";

import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className={styles.heroSection}>
      {/* Background Elements */}
      <div className={styles.background}>
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
        <div className={styles.noiseOverlay} />
        <div className={styles.dotGrid} />
      </div>

      <div className={styles.container}>
        {/* Left Column - Text */}
        <div className={styles.textColumn}>
          <div className={`${styles.badge} ${mounted ? styles.animateBadge : ""}`}>
            <span className={styles.pulseDot}></span>
            ✦ Now in Public Beta
          </div>

          <h1 className={`${styles.headline} ${mounted ? styles.animateHeadline : ""}`}>
            <div className={styles.line1}>
              {["Build", "Without"].map((word, i) => (
                <span key={i} className={styles.word} style={{ animationDelay: `${450 + i * 80}ms` }}>
                  {word}&nbsp;
                </span>
              ))}
            </div>
            <div className={styles.line2}>
              <span className={`${styles.word} ${styles.gradientWord}`} style={{ animationDelay: `${450 + 2 * 80}ms` }}>
                Limits.
              </span>
            </div>
          </h1>

          <p className={`${styles.subheading} ${mounted ? styles.animateSubheading : ""}`}>
            Antigravity is the zero-compromise framework for teams who ship fast, 
            think bold, and refuse to be held back by infrastructure.
          </p>

          <div className={`${styles.ctaGroup} ${mounted ? styles.animateCta : ""}`}>
            <div className={styles.buttons}>
              <button className={styles.primaryBtn}>
                <span className={styles.shimmer}></span>
                Start Building Free
              </button>
              <button className={styles.secondaryBtn}>
                View the Docs <span className={styles.arrow}>→</span>
              </button>
            </div>
            <div className={styles.guarantee}>
              <span className={styles.check}>✓</span> No credit card required &nbsp;·&nbsp;
              <span className={styles.check}>✓</span> Free forever plan
            </div>
          </div>
        </div>

        {/* Right Column - Visual */}
        <div className={`${styles.visualColumn} ${mounted ? styles.animateVisual : ""}`}>
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.dots}>
                <span className={styles.dotRed}></span>
                <span className={styles.dotYellow}></span>
                <span className={styles.dotGreen}></span>
              </div>
              <div className={styles.filename}>app.ag</div>
            </div>
            <div className={styles.editorBody}>
              <pre>
                <code>
                  <span className={styles.keyword}>import</span> {"{"} launch {"}"} <span className={styles.keyword}>from</span> <span className={styles.string}>'antigravity'</span>
                  <br /><br />
                  <span className={styles.keyword}>const</span> app = launch({"{"}
                  <br />
                  &nbsp;&nbsp;engine: <span className={styles.string}>'warp'</span>,
                  <br />
                  &nbsp;&nbsp;target: <span className={styles.string}>'edge'</span>,
                  <br />
                  &nbsp;&nbsp;latency: <span className={styles.number}>0</span>
                  <br />
                  {"}"})
                  <br /><br />
                  app.route(<span className={styles.string}>'/hello'</span>, () =&gt; ({"{"}
                  <br />
                  &nbsp;&nbsp;message: <span className={styles.string}>'You are now weightless.'</span>
                  <br />
                  {"}"}))<span className={styles.typingCursor}>|</span>
                </code>
              </pre>
            </div>
          </div>
          
          <div className={styles.statPills}>
            <div className={styles.statPill}>⚡ 0.3ms cold start</div>
            <div className={styles.statPill}>🌍 Edge-native</div>
            <div className={styles.statPill}>🔒 Zero config SSL</div>
          </div>
        </div>
      </div>

      <div className={`${styles.scrollIndicator} ${mounted ? styles.animateScrollIndicator : ""}`}>
        <span className={styles.scrollText}>Scroll to explore</span>
        <svg className={styles.chevron} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </section>
  );
}

import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  const footerLinks = [
    {
      title: "Product",
      links: ["Features", "Integrations", "Pricing", "Changelog", "Docs"]
    },
    {
      title: "Developers",
      links: ["API Reference", "Open Source", "GitHub", "Discord", "Status"]
    },
    {
      title: "Company",
      links: ["About", "Blog", "Careers", "Contact", "Partners"]
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"]
    }
  ];

  return (
    <footer className={styles.footerSection}>
      <div className="container">
        <div className={`animate-on-scroll ${styles.grid}`}>
          
          <div className={styles.brandColumn}>
            <div className={styles.logo}>
              <span className={styles.logoMark}>AG</span>
              <span className={styles.logoText}>Antigravity</span>
            </div>
            <p className={styles.tagline}>The last framework you'll need.</p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialIcon} aria-label="GitHub">GH</a>
              <a href="#" className={styles.socialIcon} aria-label="Twitter">TW</a>
              <a href="#" className={styles.socialIcon} aria-label="Discord">DC</a>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn">IN</a>
            </div>
          </div>

          {footerLinks.map((column, i) => (
            <div key={i} className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>{column.title}</h4>
              <ul className={styles.linkList}>
                {column.links.map((link, j) => (
                  <li key={j}>
                    <Link href="#" className={styles.footerLink}>{link}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
        </div>

        <div className={`animate-on-scroll ${styles.bottomBar}`}>
          <div className={styles.copyright}>
            © 2026 Antigravity, Inc. All rights reserved.
          </div>
          <a href="#" className={styles.statusLink}>
            <span className={styles.statusDot}></span>
            All systems operational
          </a>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Benchmark", href: "#benchmark" },
    { name: "Docs", href: "#docs" },
    { name: "Pricing", href: "#pricing" },
    { name: "Changelog", href: "#changelog" },
  ];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>AG</span>
          <span className={styles.logoText}>Antigravity</span>
        </div>

        <div className={styles.desktopNav}>
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className={styles.navLink}>
              {link.name}
            </Link>
          ))}
        </div>

        <div className={styles.ctaGroup}>
          <button className={styles.ctaButton}>Get Early Access</button>
        </div>

        <button 
          className={`${styles.mobileToggle} ${mobileOpen ? styles.open : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </button>
      </div>

      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ""}`}>
        {navLinks.map((link, index) => (
          <Link 
            key={link.name} 
            href={link.href} 
            className={styles.mobileNavLink}
            style={{ transitionDelay: mobileOpen ? `${index * 60}ms` : "0ms" }}
            onClick={() => setMobileOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        <button className={styles.mobileCtaButton}>Get Early Access</button>
      </div>
    </nav>
  );
}

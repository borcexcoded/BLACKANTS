"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const values = [
  {
    number: "01",
    title: "Empowering entrepreneurs",
    copy: "Vehicles, training, and ongoing support that help local operators build dependable businesses.",
    image: "/model-entrepreneurs.jpg",
    alt: "An entrepreneur working with confidence",
  },
  {
    number: "02",
    title: "Cleaner communities",
    copy: "Reliable, efficient collection services that make neighborhoods healthier and more liveable.",
    image: "/model-communities.jpg",
    alt: "A clean modern urban community",
  },
  {
    number: "03",
    title: "Smarter operations",
    copy: "Simple digital tools for routing, tracking, payments, and better day-to-day decisions.",
    image: "/model-partnerships.jpg",
    alt: "A digital team coordinating work around a table",
  },
  {
    number: "04",
    title: "Stronger partnerships",
    copy: "A shared platform for municipalities, private partners, and communities to create lasting impact.",
    image: "/model-operations.jpg",
    alt: "A team collaborating during a planning session",
  },
];

const impact = [
  ["10,000+", "Jobs for waste entrepreneurs"],
  ["500,000+", "Households served by 2028"],
  ["1,000+", "Collection vehicles"],
  ["50,000+", "Tons managed annually"],
];

const voices = [
  {
    quote:
      "BlackAnts is transforming the way we think about waste. They are professional, reliable, and committed to keeping our city clean.",
    name: "Hon. K. Mensah",
    role: "Municipal Chief Executive",
  },
  {
    quote:
      "The vehicles and support from BlackAnts have increased my income and helped me serve more communities efficiently.",
    name: "Abu Adams",
    role: "Waste Entrepreneur, Asokwa",
  },
  {
    quote:
      "They create real environmental and social impact while building a sustainable, scalable business.",
    name: "Ama Serwaa",
    role: "CSR Manager, Accra",
  },
];

function AntMark() {
  return (
    <svg className="ant-mark" viewBox="0 0 64 48" aria-hidden="true">
      <circle cx="14" cy="25" r="8" />
      <ellipse cx="31" cy="24" rx="9" ry="7" />
      <ellipse cx="49" cy="23" rx="11" ry="9" />
      <path d="M9 18 4 11M14 17l2-9M25 19l-7-8M26 28l-8 9M36 19l7-10M37 28l7 10M52 14l5-8M55 17l7-4M55 29l6 6" />
    </svg>
  );
}

function Brand() {
  return (
    <span className="brand-lockup">
      <span className="brand-copy">
        <AntMark />
        <span className="brand-name">BLACK<span>ANTS</span></span>
        <span className="brand-tag">Cleaner cities. Stronger communities.</span>
      </span>
    </span>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggleTheme() {
    const nextTheme = dark ? "light" : "dark";
    setDark(!dark);
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("blackants-theme", nextTheme);
  }

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 36 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="BlackAnts home">
          <Brand />
        </a>
        <nav aria-label="Main navigation">
          <a href="#model">Our model</a>
          <a href="#impact">Impact</a>
          <a href="#partners">Partners</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="button button-small" href="#contact">Partner with us</a>
      </header>

      <motion.section className="hero" id="top" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.85, delay: 0.15 }}>
          <p className="eyebrow">Waste infrastructure for growing cities</p>
          <h1>Cleaner cities start with empowered people.</h1>
          <p className="hero-intro">
            We equip local waste entrepreneurs with the vehicles, technology,
            and support they need to build reliable collection businesses.
          </p>
          <div className="hero-actions">
            <a className="button" href="#contact">Build with us</a>
            <a className="text-link" href="#model">Explore our model</a>
          </div>
        </motion.div>
        <motion.div className="hero-image" initial={reduceMotion ? false : { scale: 1.04, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
          <Image
            src="/blackants-hero.png"
            alt="A modern green and black waste collection vehicle on a clean city street"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 58vw"
          />
          <p className="image-note">Built for local streets. Designed for lasting impact.</p>
        </motion.div>
      </motion.section>

      <motion.section className="statement" aria-label="Our mission" {...reveal}>
        <p className="eyebrow">Our purpose</p>
        <h2>Waste collection should be reliable for every community and a real opportunity for every entrepreneur.</h2>
      </motion.section>

      <motion.section className="model section-shell" id="model" {...reveal}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">The BlackAnts model</p>
            <h2>One connected system.<br />Built to scale.</h2>
          </div>
          <p>
            We bring physical infrastructure, practical technology, and strong
            local partnerships together in one operating platform.
          </p>
        </div>
        <div className="value-grid">
          {values.map((value, index) => (
            <motion.article
              className="value-card"
              key={value.number}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
            >
              <div className="value-image">
                <Image src={value.image} alt={value.alt} fill sizes="(max-width: 640px) 100vw, 50vw" />
                <p className="card-number">{value.number}</p>
              </div>
              <div className="value-content">
                <h3>{value.title}</h3>
                <p>{value.copy}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section className="impact" id="impact" {...reveal}>
        <Image
          className="impact-background"
          src="/impact-background.jpg"
          alt=""
          fill
          sizes="100vw"
        />
        <div className="impact-overlay" />
        <div className="impact-content">
          <div className="impact-heading">
            <p className="eyebrow">Our 2028 ambition</p>
            <h2>Growth you can measure.<br />Change you can feel.</h2>
          </div>
          <div className="impact-grid">
            {impact.map(([figure, label], index) => (
              <motion.div
                className="impact-stat"
                key={figure}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <strong>{figure}</strong>
                <span>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section className="voices section-shell" {...reveal}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">From the community</p>
            <h2>Progress, in their words.</h2>
          </div>
        </div>
        <div className="voice-grid">
          {voices.map((voice, index) => (
            <motion.figure
              className="voice-card"
              key={voice.name}
              initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
            >
              <span className="voice-number">0{index + 1}</span>
              <blockquote>{voice.quote}</blockquote>
              <figcaption>
                <strong>{voice.name}</strong>
                <span>{voice.role}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.section>

      <section className="partners section-shell" id="partners">
        <p className="eyebrow">Who we work with</p>
        <div className="partner-list" aria-label="Partner groups">
          <span>Municipalities</span>
          <span>Investors</span>
          <span>Development partners</span>
          <span>Technology providers</span>
        </div>
      </section>

      <motion.section className="contact section-shell" id="contact" {...reveal}>
        <div className="contact-copy">
          <p className="eyebrow">Start the conversation</p>
          <h2>Let&apos;s build a cleaner future together.</h2>
          <p>
            If you share our ambition for cleaner, healthier cities, we would
            like to hear from you.
          </p>
          <a href="mailto:info@blackantsproject.com">info@blackantsproject.com</a>
        </div>
        <form className="contact-form">
          <div className="field-row">
            <label>
              Name
              <input type="text" name="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" required />
            </label>
          </div>
          <label>
            Organization
            <input type="text" name="organization" />
          </label>
          <label>
            Tell us what you have in mind
            <textarea name="message" rows={4} required />
          </label>
          <button className="button button-light" type="submit">Send message</button>
        </form>
      </motion.section>

      <footer>
        <div className="footer-main">
          <div className="brand footer-brand">
            <Brand />
          </div>
          <p>Kumasi, Ghana<br />+233 24 123 4567</p>
          <div className="footer-links">
            <a href="#model">Our model</a>
            <a href="#impact">Impact</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 BlackAnts Project</span>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
              </svg>
            )}
          </button>
          <span className="footer-mission">Building cleaner communities across Africa.</span>
        </div>
      </footer>
    </main>
  );
}

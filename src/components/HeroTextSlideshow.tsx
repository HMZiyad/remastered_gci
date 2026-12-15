"use client";

import React, { useEffect, useState, useCallback } from "react";
import styles from "./HeroTextSlideshow.module.css";

interface HeroSlide {
  num: string;
  shortLabel: string;
  eyebrow: string;
  line1Prefix: string;
  line1Bold: string;
  line2Prefix: string;
  line2Accent: string;
  subtitle: string;
  meta: string;
}

const SLIDE_DURATION_MS = 3500;

const HERO_STATS = [
  { value: "150,000+", label: "Weekly Japan Auction Listings" },
  { value: "100%", label: "Verified Auction Sheets" },
  { value: "Up to 80%", label: "Bangladesh Bank Loan Support" },
  { value: "Port to Dhaka", label: "Customs, BRTA & Covered Delivery" },
];

const HERO_SLIDES: HeroSlide[] = [
  {
    num: "01",
    shortLabel: "Japan to BD",
    eyebrow: "DIRECT FROM JAPAN TO BANGLADESH",
    line1Prefix: "Driven by ",
    line1Bold: "Precision.",
    line2Prefix: "Built for ",
    line2Accent: "Dhaka.",
    subtitle:
      "Hand-selected Japanese reconditioned sedans, hybrids, and flagship SUVs — curated for Bangladesh's roads and discerning drivers.",
    meta: "Toyota • Lexus • Honda • Nissan • Mazda",
  },
  {
    num: "02",
    shortLabel: "Verified",
    eyebrow: "100% VERIFIED AUCTION SHEETS",
    line1Prefix: "Genuine ",
    line1Bold: "Grade.",
    line2Prefix: "Zero ",
    line2Accent: "Guesswork.",
    subtitle:
      "Every vehicle arrives with original, unedited auction sheets from USS, TAA, CAA & JU — guaranteed authentic mileage and accident-free history.",
    meta: "Grade 4.0 to 5A • Authentic Odometer • Direct Inspection",
  },
  {
    num: "03",
    shortLabel: "Ready Stock",
    eyebrow: "READY STOCK & BESPOKE PRE-ORDER",
    line1Prefix: "Hybrid ",
    line1Bold: "Efficiency.",
    line2Prefix: "Executive ",
    line2Accent: "Presence.",
    subtitle:
      "From city-smart Corolla Cross & Prius hybrids to commanding Land Cruiser Prados — explore Dhaka ready stock or bid live in Japan.",
    meta: "150,000+ Weekly Japan Auctions • Custom Trim & Color",
  },
  {
    num: "04",
    shortLabel: "Delivery",
    eyebrow: "CHITTAGONG PORT TO YOUR DRIVEWAY",
    line1Prefix: "Cleared & ",
    line1Bold: "Registered.",
    line2Prefix: "Delivered ",
    line2Accent: "Effortlessly.",
    subtitle:
      "Insured maritime shipping, fast-track Chittagong port clearance, full BRTA smart card formalities, and covered carrier delivery straight to Dhaka.",
    meta: "End-to-End Customs • Complete BRTA Registration",
  },
  {
    num: "05",
    shortLabel: "Finance",
    eyebrow: "TRUSTED AUTOMOTIVE PARTNER",
    line1Prefix: "Drive ",
    line1Bold: "Today.",
    line2Prefix: "Finance with ",
    line2Accent: "Confidence.",
    subtitle:
      "Seamless partnerships with Bangladesh's leading banks for up to 80% auto loan support, transparent BDT pricing, and dedicated guidance.",
    meta: "Up to 70–80% Bank Loan • Transparent BDT Pricing",
  },
];

export function HeroTextSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(goNext, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, goNext]);

  const slide = HERO_SLIDES[activeIndex];

  return (
    <div
      className={styles.wrapper}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Good Car Imports Highlights"
    >
      <div className={styles.slideStage} aria-live="polite">
        <div key={slide.num} className={styles.slideContent}>
          <div className={styles.eyebrowRow}>
            <span className={styles.accentRule} aria-hidden="true" />
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowIndex}>{slide.num}</span> / 0{HERO_SLIDES.length}
              {"  •  "}
              {slide.eyebrow}
            </span>
          </div>

          <h1 className={styles.headline}>
            <span className={styles.headlineLight}>{slide.line1Prefix}</span>
            {slide.line1Bold && <span>{slide.line1Bold}</span>}
            <br />
            <span className={styles.headlineLight}>{slide.line2Prefix}</span>
            <span className={styles.headlineAccent}>{slide.line2Accent}</span>
          </h1>

          <p className={styles.subtitle}>{slide.subtitle}</p>

          <div className={styles.metaPill}>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>{slide.meta}</span>
          </div>
        </div>
      </div>

      <div className={styles.bottomDeck}>
        <div className={styles.statsStrip} aria-label="Good Car Imports Highlights">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className={styles.statItem}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.controlsBar}>
          <div className={styles.progressGrid} role="tablist" aria-label="Slide selector">
            {HERO_SLIDES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${item.num}: ${item.shortLabel}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`${styles.progressItem} ${isActive ? styles.progressItemActive : ""}`}
                >
                  <span className={styles.progressLabel}>
                    <span className={styles.progressNum}>{item.num}</span>
                    <span className={styles.progressLabelText}>{item.shortLabel}</span>
                  </span>
                  <span className={styles.progressTrack}>
                    {isActive && (
                      <span
                        key={`fill-${activeIndex}`}
                        className={`${styles.progressFill} ${paused ? styles.progressFillPaused : ""}`}
                        style={{ "--slide-duration": `${SLIDE_DURATION_MS}ms` } as React.CSSProperties}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className={styles.arrowGroup}>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className={styles.arrowBtn}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className={styles.arrowBtn}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
                chevron_right
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

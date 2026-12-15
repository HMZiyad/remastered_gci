"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface VideoHeroProps {
  /** HTML id for the section */
  id?: string;
  /** Accessible aria-label for the section */
  ariaLabel?: string;
  /** Path or URL to the hero MP4 video */
  videoSrc?: string;
  /** Optional WebM video source for smaller payloads */
  webmSrc?: string;
  /** Poster image shown while loading or if the video file is not yet present */
  posterSrc?: string;
  /** Whether to show the brand headline, subtitle, and CTA buttons overlay */
  showOverlay?: boolean;
  /** Heading tag used when showOverlay is true */
  headingAs?: "h1" | "h2";
  /** Optional custom overlay content (e.g. slideshow text) rendered when showOverlay is false */
  children?: React.ReactNode;
  /** Top fade color to blend seamlessly with the section above */
  topFadeColor?: string;
  /** Bottom fade color to blend seamlessly with the section below */
  bottomFadeColor?: string;
  /** Primary CTA target */
  ctaInventoryHref?: string;
  /** Secondary CTA target */
  ctaContactHref?: string;
  /** Tertiary CTA target */
  ctaPreOrderHref?: string;
}

export function VideoHero({
  id = "hero-video-section",
  ariaLabel = "Good Car Imports Hero",
  videoSrc = "/videos/hero.mp4",
  webmSrc,
  posterSrc,
  showOverlay = true,
  headingAs = "h1",
  children,
  topFadeColor = "rgba(0, 0, 0, 0.68)",
  bottomFadeColor = "#050505",
  ctaInventoryHref = "/inventory",
  ctaContactHref = "/contact",
  ctaPreOrderHref = "/pre-order",
}: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const HeadingTag = headingAs;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Ignore autoplay rejection (e.g., power-saving mode or missing source)
      });
    }
  }, [videoSrc, webmSrc, videoFailed]);

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className="gci-video-hero"
      style={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        minHeight: "620px",
        maxHeight: "1080px",
        overflow: "hidden",
        backgroundColor: "#0b0c0f",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Optional Static Poster Fallback Layer */}
      {posterSrc && (
        <img
          src={posterSrc}
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            transform: "scale(1.015)",
            pointerEvents: "none",
            userSelect: "none",
          }}
        />
      )}

      {/* Still Full-Bleed Background Video (no scroll-scrubbing) */}
      {!videoFailed && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={posterSrc}
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setVideoFailed(true)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            transform: "scale(1.015)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          <source
            src={videoSrc}
            type="video/mp4"
            onError={() => setVideoFailed(true)}
          />
          Your browser does not support the video tag.
        </video>
      )}

      {/* Moody Darkish Cinematic Gradient Overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(6, 7, 10, 0.72) 0%, rgba(8, 9, 12, 0.48) 38%, rgba(8, 9, 12, 0.64) 74%, rgba(5, 5, 5, 0.96) 100%), radial-gradient(ellipse at center, rgba(0, 0, 0, 0.22) 0%, rgba(0, 0, 0, 0.68) 100%)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Top Seamless Blend / Navbar Shade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "180px",
          background: `linear-gradient(180deg, ${topFadeColor} 0%, rgba(0, 0, 0, 0) 100%)`,
          pointerEvents: "none",
          zIndex: 3,
        }}
      />

      {/* Bottom Seamless Fade into Next Section */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "260px",
          background: `linear-gradient(180deg, rgba(5, 5, 5, 0) 0%, rgba(5, 5, 5, 0.65) 55%, ${bottomFadeColor} 100%)`,
          pointerEvents: "none",
          zIndex: 3,
        }}
      />

      {/* Centered Overlay Content */}
      {showOverlay ? (
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "96px clamp(20px, 4vw, 48px) 64px",
            maxWidth: "1200px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              borderRadius: "4px",
              backgroundColor: "rgba(0, 0, 0, 0.48)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.95)",
              marginBottom: "20px",
            }}
          >
            <span>PREMIUM JAPANESE IMPORTS • BANGLADESH</span>
          </div>

          <HeadingTag
            style={{
              fontFamily: "var(--font-headline, 'Hanken Grotesk', sans-serif)",
              fontSize: "clamp(42px, 8.2vw, 108px)",
              fontWeight: 900,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
              color: "#ffffff",
              textTransform: "uppercase",
              margin: "0 0 20px 0",
              textShadow: "0 12px 48px rgba(0, 0, 0, 0.65)",
            }}
          >
            GOOD CAR IMPORTS
          </HeadingTag>

          <p
            style={{
              fontFamily: "var(--font-body, 'Inter', sans-serif)",
              fontSize: "clamp(15px, 1.8vw, 22px)",
              color: "rgba(255, 255, 255, 0.92)",
              maxWidth: "640px",
              margin: "0 0 36px 0",
              lineHeight: 1.5,
              textShadow: "0 2px 14px rgba(0, 0, 0, 0.5)",
            }}
          >
            Direct Japanese auction access. Verified inspection grading. Delivered straight to Dhaka.
          </p>

          <div
            className="gci-video-hero-actions"
            style={{
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Link href={ctaInventoryHref} className="gci-hero-btn gci-hero-btn-white">
              <span>View Stocks</span>
              <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
                arrow_forward
              </span>
            </Link>

            <Link href={ctaContactHref} className="gci-hero-btn gci-hero-btn-dark">
              <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
                call
              </span>
              <span>Contact Us</span>
            </Link>

            <Link href={ctaPreOrderHref} className="gci-hero-btn gci-hero-btn-crimson">
              <span>Pre-Order</span>
            </Link>
          </div>
        </div>
      ) : (
        children && (
          <div
            style={{
              position: "relative",
              zIndex: 10,
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "stretch",
              justifyContent: "flex-start",
              padding: "clamp(112px, 13vh, 148px) var(--margin-desktop, clamp(24px, 4vw, 64px)) clamp(28px, 4vh, 44px)",
              boxSizing: "border-box",
            }}
          >
            {children}
          </div>
        )
      )}

      <style>{`
        .gci-hero-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 17px 38px;
          border-radius: 4px;
          font-weight: 800;
          font-size: 15px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
        }
        .gci-hero-btn:hover {
          transform: translateY(-3px);
        }
        .gci-hero-btn-white {
          background-color: #ffffff;
          color: #bc001f;
          border: 2px solid #ffffff;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.4);
        }
        .gci-hero-btn-white:hover {
          background-color: #f0f0f0;
          box-shadow: 0 18px 44px rgba(0, 0, 0, 0.55);
        }
        .gci-hero-btn-dark {
          background-color: #111418;
          color: #ffffff;
          border: 2px solid rgba(255, 255, 255, 0.7);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.5);
        }
        .gci-hero-btn-dark:hover {
          background-color: #20252c;
          border-color: #ffffff;
          box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65);
        }
        .gci-hero-btn-crimson {
          background-color: #7f1214;
          color: #ffffff;
          border: 2px solid rgba(255, 255, 255, 0.35);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.4);
        }
        .gci-hero-btn-crimson:hover {
          background-color: #98171a;
          box-shadow: 0 18px 44px rgba(0, 0, 0, 0.55);
        }
        @media (max-width: 640px) {
          .gci-video-hero {
            min-height: 560px !important;
          }
          .gci-video-hero-actions {
            width: 100%;
            flex-direction: column;
            gap: 12px !important;
          }
          .gci-hero-btn {
            width: 100%;
            max-width: 300px;
            padding: 15px 28px;
          }
        }
      `}</style>
    </section>
  );
}

"use client";

import React, { useRef, useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { formatBDT } from "@/lib/utils";

export interface FeaturedVehicleItem {
  id: number;
  slug: string | null;
  car_name: string;
  package_trim: string | null;
  year_of_manufacture: number | null;
  price_bdt: string | number | null;
  cover_photo: string | null;
  badge_text: string | null;
  auction_grade: string | null;
  engine_cc: number | null;
  fuel_type: string | null;
  mileage_km: number | null;
}

interface FeaturedCarouselProps {
  vehicles: FeaturedVehicleItem[];
}

/** Continuous circular roll speed in pixels per second */
const ROLL_SPEED_PX_PER_SEC = 72;

function formatMileage(km: number | null | undefined) {
  if (km == null) return "N/A";
  if (km >= 1000) {
    return `${Math.round(km / 1000)}k KM`;
  }
  return `${km} KM`;
}

function getLayoutConfig(width: number): { visibleCount: number; gap: number } {
  if (width >= 1280) return { visibleCount: 4, gap: 24 };
  if (width >= 1024) return { visibleCount: 3, gap: 24 };
  if (width >= 640) return { visibleCount: 2, gap: 20 };
  return { visibleCount: 1, gap: 16 };
}

function VehicleCard({
  vehicle,
  cardWidthStyle,
}: {
  vehicle: FeaturedVehicleItem;
  cardWidthStyle: string;
}) {
  const [imgError, setImgError] = useState(false);

  const rawPhoto = vehicle.cover_photo;
  let imageSrc: string | null = null;
  if (rawPhoto && !imgError) {
    if (
      rawPhoto.startsWith("http://") ||
      rawPhoto.startsWith("https://") ||
      rawPhoto.startsWith("/")
    ) {
      imageSrc = rawPhoto;
    } else {
      imageSrc = `/uploads/${rawPhoto}`;
    }
  }

  const vehicleHref = `/vehicles/${vehicle.slug || vehicle.id}`;

  return (
    <div
      className="featured-carousel-card"
      style={{ flex: `0 0 ${cardWidthStyle}`, width: cardWidthStyle }}
    >
      <Link
        href={vehicleHref}
        className="featured-card-img-placeholder"
        style={{
          display: "block",
          position: "relative",
          height: "220px",
          overflow: "hidden",
        }}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={vehicle.car_name}
            draggable={false}
            onError={() => setImgError(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.4s ease",
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0, 0, 0, 0.4)",
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: "52px", color: "rgba(255, 255, 255, 0.35)" }}
            >
              directions_car
            </span>
          </div>
        )}

        {vehicle.badge_text && (
          <span
            style={{
              position: "absolute",
              top: "12px",
              left: "12px",
              backgroundColor:
                vehicle.badge_text === "BEST VALUE"
                  ? "var(--tertiary, #ff8c00)"
                  : "var(--primary, #bc001f)",
              color: "#ffffff",
              padding: "4px 9px",
              borderRadius: "6px",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
            }}
          >
            {vehicle.badge_text}
          </span>
        )}

        {vehicle.auction_grade && (
          <span
            style={{
              position: "absolute",
              bottom: "12px",
              right: "12px",
              backgroundColor: "rgba(0,0,0,0.78)",
              color: "#ffffff",
              padding: "4px 9px",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: 700,
              backdropFilter: "blur(6px)",
              border: "1px solid rgba(255,255,255,0.18)",
            }}
          >
            ☆ {vehicle.auction_grade} Grade
          </span>
        )}
      </Link>

      <div
        style={{
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: "8px",
              gap: "8px",
            }}
          >
            <p
              className="featured-card-subtitle"
              style={{
                fontSize: "13px",
                fontWeight: 600,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                margin: 0,
              }}
            >
              {vehicle.year_of_manufacture || "—"} • {vehicle.package_trim || "Standard"}
            </p>
            <div
              className="text-price-bdt featured-card-price"
              style={{
                fontSize: "18px",
                fontWeight: 800,
                whiteSpace: "nowrap",
              }}
            >
              {formatBDT(vehicle.price_bdt, true)}
            </div>
          </div>

          <h3
            className="featured-card-title"
            style={{
              fontSize: "17px",
              fontWeight: 700,
              lineHeight: 1.35,
              marginBottom: "16px",
              minHeight: "44px",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {vehicle.car_name}
          </h3>

          <div
            className="featured-card-divider"
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "18px",
              paddingTop: "12px",
            }}
          >
            {vehicle.engine_cc ? (
              <span
                className="featured-card-spec"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  fontSize: "12px",
                  fontWeight: 500,
                }}
              >
                <span
                  className="material-symbols-outlined featured-card-spec-icon"
                  style={{ fontSize: "16px" }}
                >
                  settings
                </span>
                {vehicle.engine_cc.toLocaleString()}cc
              </span>
            ) : null}

            {vehicle.fuel_type ? (
              <span
                className="featured-card-spec"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  fontSize: "12px",
                  fontWeight: 500,
                }}
              >
                <span
                  className="material-symbols-outlined featured-card-spec-icon"
                  style={{ fontSize: "16px" }}
                >
                  local_gas_station
                </span>
                {vehicle.fuel_type}
              </span>
            ) : null}

            <span
              className="featured-card-spec"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "12px",
                fontWeight: 500,
              }}
            >
              <span
                className="material-symbols-outlined featured-card-spec-icon"
                style={{ fontSize: "16px" }}
              >
                speed
              </span>
              {formatMileage(vehicle.mileage_km)}
            </span>
          </div>
        </div>

        <Link
          href={vehicleHref}
          className="featured-view-link"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontWeight: 700,
            fontSize: "14px",
            textDecoration: "none",
            marginTop: "auto",
          }}
        >
          <span>View Details</span>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "18px", transition: "transform 0.2s ease" }}
          >
            arrow_forward
          </span>
        </Link>
      </div>
    </div>
  );
}

export function FeaturedCarousel({ vehicles }: FeaturedCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [layout, setLayout] = useState<{ visibleCount: number; gap: number }>({
    visibleCount: 4,
    gap: 24,
  });
  const [viewportWidth, setViewportWidth] = useState<number>(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Continuous animation refs (zero React re-renders per frame)
  const offsetRef = useRef<number>(0);
  const nudgeRemainingRef = useRef<number>(0);
  const lastActiveRef = useRef<number>(0);
  const touchStartXRef = useRef<number | null>(null);

  const total = vehicles.length;
  const { visibleCount, gap } = layout;
  const shouldRotate = total > visibleCount;

  // Measure viewport width & responsive card count
  useEffect(() => {
    const updateMetrics = () => {
      const next = getLayoutConfig(window.innerWidth);
      setLayout((prev) =>
        prev.visibleCount === next.visibleCount && prev.gap === next.gap ? prev : next
      );
      if (viewportRef.current) {
        setViewportWidth(viewportRef.current.clientWidth);
      }
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && viewportRef.current) {
      ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (entry.contentRect.width > 0) {
            setViewportWidth(entry.contentRect.width);
          }
        }
      });
      ro.observe(viewportRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateMetrics);
      ro?.disconnect();
    };
  }, []);

  const cardWidthPx =
    viewportWidth > 0 ? (viewportWidth - (visibleCount - 1) * gap) / visibleCount : 0;
  const stepPx = cardWidthPx > 0 ? cardWidthPx + gap : 0;
  const cycleWidthPx = stepPx * total;

  // Duplicate list for seamless continuous infinite circular roll
  const renderVehicles = useMemo(() => {
    if (!shouldRotate) return vehicles;
    return [...vehicles, ...vehicles];
  }, [vehicles, shouldRotate]);

  // Non-stop 60fps circular billboard roll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (!shouldRotate || cycleWidthPx <= 0) {
      offsetRef.current = 0;
      nudgeRemainingRef.current = 0;
      track.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      // Clamp dt to avoid huge jumps when switching browser tabs
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      // Constant continuous roll + smooth ease for any manual arrow/dot nudge
      let delta = ROLL_SPEED_PX_PER_SEC * dt;
      if (Math.abs(nudgeRemainingRef.current) > 0.25) {
        const easeStep = nudgeRemainingRef.current * Math.min(1, dt * 10);
        delta += easeStep;
        nudgeRemainingRef.current -= easeStep;
      } else {
        nudgeRemainingRef.current = 0;
      }

      // Wrap seamlessly in [0, cycleWidthPx)
      let nextOffset = (offsetRef.current + delta) % cycleWidthPx;
      if (nextOffset < 0) nextOffset += cycleWidthPx;
      offsetRef.current = nextOffset;

      track.style.transform = `translate3d(${-nextOffset.toFixed(2)}px, 0, 0)`;

      // Update active dot indicator only when the leading card changes
      if (stepPx > 0) {
        const nextIdx = Math.floor((nextOffset + stepPx * 0.35) / stepPx) % total;
        if (nextIdx !== lastActiveRef.current) {
          lastActiveRef.current = nextIdx;
          setActiveIndex(nextIdx);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [shouldRotate, cycleWidthPx, stepPx, total]);

  const handleStep = useCallback(
    (direction: -1 | 1) => {
      if (!shouldRotate || stepPx <= 0) return;
      nudgeRemainingRef.current += direction * stepPx;
    },
    [shouldRotate, stepPx]
  );

  const jumpToIndex = useCallback(
    (targetIdx: number) => {
      if (!shouldRotate || stepPx <= 0 || cycleWidthPx <= 0) return;
      const targetOffset = targetIdx * stepPx;
      let diff = targetOffset - offsetRef.current;
      // Pick shortest circular direction
      if (diff > cycleWidthPx / 2) diff -= cycleWidthPx;
      if (diff < -cycleWidthPx / 2) diff += cycleWidthPx;
      nudgeRemainingRef.current = diff;
    },
    [shouldRotate, stepPx, cycleWidthPx]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current !== null) {
      const dx = e.changedTouches[0].clientX - touchStartXRef.current;
      if (Math.abs(dx) > 40) {
        handleStep(dx < 0 ? 1 : -1);
      }
      touchStartXRef.current = null;
    }
  };

  if (!vehicles || vehicles.length === 0) {
    return (
      <div style={{ textAlign: "center", color: "rgba(255, 255, 255, 0.8)", padding: "48px 0" }}>
        No featured vehicles available at the moment. Check back soon!
      </div>
    );
  }

  const cardWidthStyle =
    cardWidthPx > 0
      ? `${cardWidthPx}px`
      : `calc((100% - ${(visibleCount - 1) * gap}px) / ${visibleCount})`;

  return (
    <div
      className="featured-carousel-wrapper"
      style={{ position: "relative", width: "100%" }}
      aria-roledescription={shouldRotate ? "carousel" : undefined}
      aria-label="Featured Inventory Showcase"
    >
      {/* Header with Title, Badge, Controls & View All */}
      <div
        className="gci-reveal"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "32px",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "5px 13px",
              borderRadius: "9999px",
              backgroundColor: "rgba(255, 255, 255, 0.14)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#ffffff",
              marginBottom: "10px",
              backdropFilter: "blur(6px)",
            }}
          >
            {shouldRotate && <span aria-hidden="true" className="billboard-live-dot" />}
            <span>
              AUCTION GRADED IMPORTS
              {shouldRotate
                ? ` • ${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`
                : ""}
            </span>
          </div>
          <h2
            className="text-headline-lg"
            style={{
              marginBottom: "8px",
              color: "#ffffff",
              fontWeight: 800,
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.2)",
            }}
          >
            Featured Inventory
          </h2>
          <p className="text-body-lg" style={{ color: "rgba(255, 255, 255, 0.92)", margin: 0 }}>
            Our hand-picked selection of high-grade Japanese and European imports.
          </p>
        </div>

        {/* Action Controls: Circular Prev / Next Buttons + View All Button */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {shouldRotate && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                padding: "4px",
                borderRadius: "9999px",
                border: "1px solid rgba(255, 255, 255, 0.22)",
                backdropFilter: "blur(8px)",
              }}
            >
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Roll backward"
                className="featured-arrow-btn"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
                  chevron_left
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Roll forward"
                className="featured-arrow-btn"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
                  chevron_right
                </span>
              </button>
            </div>
          )}

          <Link
            href="/inventory"
            className="gci-btn-shine"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#ffffff",
              color: "#bc001f",
              fontWeight: 700,
              fontSize: "14px",
              padding: "12px 24px",
              borderRadius: "9999px",
              textDecoration: "none",
              boxShadow: "0 10px 28px rgba(0, 0, 0, 0.3)",
              transition:
                "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <span>View All</span>
            <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>
              arrow_forward
            </span>
          </Link>
        </div>
      </div>

      {/* Continuous Circular Billboard Viewport */}
      <div
        ref={viewportRef}
        className="featured-billboard-viewport"
        onTouchStart={shouldRotate ? handleTouchStart : undefined}
        onTouchEnd={shouldRotate ? handleTouchEnd : undefined}
        style={{
          width: "100%",
          overflow: "hidden",
          paddingTop: "8px",
          paddingBottom: "2px",
          marginTop: "-8px",
        }}
      >
        <div
          ref={trackRef}
          className="featured-carousel-track"
          style={{
            display: "flex",
            width: "max-content",
            gap: `${gap}px`,
            willChange: shouldRotate ? "transform" : "auto",
          }}
        >
          {renderVehicles.map((v, idx) => (
            <VehicleCard
              key={`${v.id}-${idx}`}
              vehicle={v}
              cardWidthStyle={cardWidthStyle}
            />
          ))}
        </div>
      </div>

      {/* Circular Position Indicator Dots (only when rolling) */}
      {shouldRotate && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
            marginTop: "18px",
          }}
          role="tablist"
          aria-label="Featured vehicles position"
        >
          {vehicles.map((v, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => jumpToIndex(idx)}
                aria-label={`Jump to ${v.car_name}`}
                className={`billboard-dot ${isActive ? "active" : ""}`}
              />
            );
          })}
        </div>
      )}

      {/* Embedded CSS for Theme (Light vs Dark) & Billboard Styling */}
      <style jsx global>{`
        :root {
          --feat-card-bg: #ffffff;
          --feat-card-border: rgba(255, 255, 255, 0.9);
          --feat-card-shadow: none;
          --feat-card-shadow-hover: none;
          --feat-card-title: #181c20;
          --feat-card-subtitle: #6b7280;
          --feat-card-price: #ea081c;
          --feat-card-divider: #f0f0f2;
          --feat-card-spec-text: #4b5563;
          --feat-card-spec-icon: #9ca3af;
          --feat-card-link: #181c20;
          --feat-card-link-hover: #bc001f;
          --feat-card-img-placeholder: #f3f4f5;
          --feat-arrow-bg: #ffffff;
          --feat-arrow-color: #bc001f;
          --feat-arrow-border: rgba(255, 255, 255, 0.3);
        }

        [data-theme="dark"] {
          --feat-card-bg: #121417;
          --feat-card-border: rgba(255, 255, 255, 0.12);
          --feat-card-shadow: none;
          --feat-card-shadow-hover: none;
          --feat-card-title: #ffffff;
          --feat-card-subtitle: #9ca3af;
          --feat-card-price: #ff4d5e;
          --feat-card-divider: rgba(255, 255, 255, 0.1);
          --feat-card-spec-text: #c2c7d2;
          --feat-card-spec-icon: #8b92a0;
          --feat-card-link: #ffffff;
          --feat-card-link-hover: #ff4d5e;
          --feat-card-img-placeholder: #1a1c22;
          --feat-arrow-bg: #16181d;
          --feat-arrow-color: #ffffff;
          --feat-arrow-border: rgba(255, 255, 255, 0.16);
        }

        .featured-carousel-card {
          min-width: 0;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          background-color: var(--feat-card-bg);
          border: 1px solid var(--feat-card-border);
          box-shadow: var(--feat-card-shadow);
          border-radius: 18px;
          overflow: hidden;
          position: relative;
          transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.25s ease;
        }

        .billboard-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #25d366;
          box-shadow: 0 0 8px rgba(37, 211, 102, 0.9);
          animation: billboardPulse 2s ease-in-out infinite;
        }

        @keyframes billboardPulse {
          0%,
          100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.45;
            transform: scale(0.85);
          }
        }

        .billboard-dot {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background-color: rgba(255, 255, 255, 0.32);
          border: none;
          cursor: pointer;
          padding: 0;
          transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease;
        }

        .billboard-dot:hover {
          background-color: rgba(255, 255, 255, 0.65);
        }

        .billboard-dot.active {
          width: 28px;
          background: linear-gradient(90deg, #e6192e 0%, #ffffff 100%);
        }

        .featured-card-title {
          color: var(--feat-card-title);
          transition: color 0.3s ease;
        }

        .featured-card-subtitle {
          color: var(--feat-card-subtitle);
          transition: color 0.3s ease;
        }

        .featured-card-price {
          color: var(--feat-card-price);
          transition: color 0.3s ease;
        }

        .featured-card-divider {
          border-top: 1px solid var(--feat-card-divider);
          transition: border-color 0.3s ease;
        }

        .featured-card-spec {
          color: var(--feat-card-spec-text);
          transition: color 0.3s ease;
        }

        .featured-card-spec-icon {
          color: var(--feat-card-spec-icon);
          transition: color 0.3s ease;
        }

        .featured-card-img-placeholder {
          background-color: var(--feat-card-img-placeholder);
          transition: background-color 0.3s ease;
        }

        .featured-arrow-btn {
          background-color: var(--feat-arrow-bg);
          color: var(--feat-arrow-color);
          border: 1px solid var(--feat-arrow-border);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
          transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, transform 0.2s ease;
        }

        .featured-arrow-btn:hover {
          transform: scale(1.06);
        }

        .featured-view-link {
          color: var(--feat-card-link) !important;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .featured-carousel-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--feat-card-shadow-hover) !important;
        }

        .featured-carousel-card:hover img {
          transform: scale(1.05);
        }

        .featured-carousel-card:hover .featured-view-link {
          color: var(--feat-card-link-hover) !important;
        }

        .featured-carousel-card:hover .featured-view-link span.material-symbols-outlined {
          transform: translateX(4px);
        }
      `}</style>
    </div>
  );
}

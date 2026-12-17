import { connection } from "next/server";
import prisma from "@/lib/prisma";
import { VideoHero } from "@/components/VideoHero";
import { HeroTextSlideshow } from "@/components/HeroTextSlideshow";
import { HomeShowcaseSections } from "@/components/HomeShowcaseSections";
import { FeaturedCarousel, FeaturedVehicleItem } from "@/components/FeaturedCarousel";

export const dynamic = "force-dynamic";

export default async function Home() {
  await connection();

  const rawFeaturedVehicles = await prisma.vehicle.findMany({
    where: {
      is_featured: true,
      status: { not: "sold" },
    },
    include: {
      photos: {
        orderBy: [{ is_cover: "desc" }, { sort_order: "asc" }],
      },
    },
    orderBy: { created_at: "desc" },
    take: 24,
  });

  const featuredVehicles: FeaturedVehicleItem[] = rawFeaturedVehicles.map((v) => {
    const coverPhotoPath =
      v.cover_photo ||
      v.photos.find((p) => p.is_cover)?.file_path ||
      v.photos[0]?.file_path ||
      null;

    return {
      id: v.id,
      slug: v.slug,
      car_name: v.car_name,
      package_trim: v.package_trim,
      year_of_manufacture: v.year_of_manufacture,
      price_bdt: v.price_bdt ? v.price_bdt.toString() : null,
      cover_photo: coverPhotoPath,
      badge_text: v.badge_text,
      auction_grade: v.auction_grade,
      engine_cc: v.engine_cc,
      fuel_type: v.fuel_type,
      mileage_km: v.mileage_km,
    };
  });

  return (
    <div style={{ backgroundColor: "var(--stock-card-bg, #0b0c0f)", color: "#ffffff", minHeight: "100vh" }}>
      {/* ===== STILL FULL-VIEWPORT LOOPING VIDEO HERO WITH EDITORIAL SLIDESHOW ===== */}
      <div style={{ marginTop: "-80px" }}>
        <VideoHero
          id="hero-video-section"
          ariaLabel="Good Car Imports Showcase Video"
          videoSrc="/videos/hero.mp4"
          posterSrc="/videos/hero-poster.jpg"
          showOverlay={false}
        >
          <HeroTextSlideshow />
        </VideoHero>
      </div>

      {/* ===== BRANDS, COMMITMENTS & PRE-ORDER PROCESS ===== */}
      <HomeShowcaseSections />

      {/* ===== FEATURED INVENTORY (Background Video + Dark Cinematic Scrim) ===== */}
      <section
        id="featured-inventory-section"
        style={{
          position: "relative",
          marginTop: "-2px",
          padding: "110px 0 130px 0",
          backgroundColor: "#050505",
          color: "#ffffff",
          overflow: "hidden",
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/videos/gci_vid_4-poster.jpg"
          aria-hidden="true"
          tabIndex={-1}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            transform: "scale(1.015)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          <source src="/videos/gci_vid_4.mp4" type="video/mp4" />
        </video>

        {/* Darkish Cinematic Gradient Scrim & Top/Bottom Blends */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.90) 0%, rgba(6, 7, 10, 0.30) 16%, rgba(10, 8, 10, 0.18) 50%, rgba(6, 7, 10, 0.34) 84%, #050505 100%), radial-gradient(ellipse at center, rgba(0, 0, 0, 0.04) 0%, rgba(0, 0, 0, 0.28) 100%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <FeaturedCarousel vehicles={featuredVehicles} />
        </div>
      </section>

      {/* ===== SECOND VIDEO SECTION (Brand Statement & Action Buttons) ===== */}
      <div style={{ marginTop: "-2px" }}>
        <VideoHero
          id="closing-video-section"
          ariaLabel="Good Car Imports Call to Action"
          videoSrc="/videos/hero2.mp4"
          posterSrc="/videos/hero2-poster.jpg"
          showOverlay={true}
          headingAs="h2"
          topFadeColor="#050505"
          bottomFadeColor="#050505"
        />
      </div>
    </div>
  );
}

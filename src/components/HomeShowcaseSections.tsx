import Link from "next/link";
import styles from "./HomeShowcaseSections.module.css";

interface CarBrandItem {
  name: string;
  logo: string;
  tagline: string;
}

interface CommitmentItem {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
}

interface PreOrderProcessStep {
  step: string;
  label: string;
  title: string;
  desc: string;
}

const CAR_BRANDS: CarBrandItem[] = [
  { name: "Lexus", logo: "/car_brand_logo/lexus-logo.png", tagline: "Bespoke Luxury & Executive Craft" },
  { name: "Toyota", logo: "/car_brand_logo/toyota-logo.png", tagline: "Hybrid Benchmark & Resale King" },
  { name: "Nissan", logo: "/car_brand_logo/nissan-logo.svg", tagline: "Innovation that Excites & e-POWER" },
  { name: "Honda", logo: "/car_brand_logo/honda-logo.png", tagline: "VTEC Precision & Earth Dreams" },
  { name: "Mitsubishi", logo: "/car_brand_logo/mitsubishi-logo.png", tagline: "Rally-Bred Super All-Wheel Control" },
  { name: "Mazda", logo: "/car_brand_logo/mazda-logo.svg", tagline: "KODO Design & Skyactiv Dynamics" },
  { name: "Subaru", logo: "/car_brand_logo/subaru-logo.svg", tagline: "Symmetrical AWD & Boxer Precision" },
  { name: "Daihatsu", logo: "/car_brand_logo/daihatsu-logo.svg", tagline: "Compact Agility & Smart Efficiency" },
  { name: "Suzuki", logo: "/car_brand_logo/suzuki-logo.svg", tagline: "Lightweight Durability & 4WD Spirit" },
  { name: "Isuzu", logo: "/car_brand_logo/isuzu-logo.svg", tagline: "Heavy-Duty Diesel Reliability" },
  { name: "Hino", logo: "/car_brand_logo/hino-logo.png", tagline: "Commercial Grade Japanese Transport" },
];

const COMMITMENTS: CommitmentItem[] = [
  {
    icon: "verified",
    title: "100% Verified Auction Sheets",
    subtitle: "USS • TAA • CAA • JU Certified",
    description:
      "Direct inspection reports translated from Japanese auction houses. Guaranteed zero odometer tampering.",
  },
  {
    icon: "account_balance",
    title: "Bank Loan Assistance",
    subtitle: "Up to 70–80% Financing",
    description:
      "Full partnership with premier local banks in Bangladesh for fast-track auto financing approval with minimal paperwork.",
  },
  {
    icon: "assignment",
    title: "Comprehensive BRTA Support",
    subtitle: "Hassle-Free Formalities",
    description:
      "We manage all bureaucratic paperwork: registration number, fitness certificates, tax tokens, and official smart cards.",
  },
  {
    icon: "local_shipping",
    title: "Port-to-Door Delivery",
    subtitle: "Chittagong Port to Dhaka",
    description:
      "Insured customs clearance at Chittagong port and dedicated covered carrier delivery straight to your driveway in Dhaka.",
  },
];

const PRE_ORDER_PROCESS_STEPS: PreOrderProcessStep[] = [
  {
    step: "01",
    label: "Step 01",
    title: "Choose Car",
    desc: "Select from over 150,000 live Japanese auction listings weekly with verified translation reports.",
  },
  {
    step: "02",
    label: "Step 02",
    title: "Auction/Bidding",
    desc: "We secure your car at genuine wholesale auction prices on USS, TAA, CAA and JU auction halls.",
  },
  {
    step: "03",
    label: "Step 03",
    title: "Shipping",
    desc: "Full maritime insurance with end-to-end containerized vessel tracking straight to Chittagong port.",
  },
  {
    step: "04",
    label: "Step 04",
    title: "Delivery",
    desc: "Fast-track customs clearance, BRTA smart card registration, and covered carrier delivery to Dhaka.",
  },
];

export function HomeShowcaseSections() {
  return (
    <>
      {/* ===== BRANDS & COMMITMENTS ===== */}
      <section id="brands-commitments-section" className={styles.brandsSection}>
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/videos/new_gci-poster.jpg"
          aria-hidden="true"
          tabIndex={-1}
          className={styles.brandsVideoBg}
        >
          <source src="/videos/new_gci.mp4" type="video/mp4" />
        </video>
        <div aria-hidden="true" className={styles.brandsVideoScrim} />

        <div className={`container ${styles.brandsContent}`}>
          <div className={styles.sectionHeader}>
            <div className={styles.pill}>
              <span className={styles.pillDot} />
              <span>GLOBAL AUCTION NETWORK • {CAR_BRANDS.length} PREMIER MARQUES</span>
            </div>
            <h2 className={styles.heading}>All Available Brands &amp; Our Commitments</h2>
            <p className={styles.subtitle}>
              Browse verified Japanese marques direct from Japan auctions, backed by our 4 core buyer guarantees.
            </p>
          </div>

          <div className={styles.brandsGrid}>
            {CAR_BRANDS.map((brand) => (
              <Link
                key={brand.name}
                href={`/inventory?brand=${encodeURIComponent(brand.name)}`}
                className={styles.brandCard}
                title={`Browse ${brand.name} Inventory — ${brand.tagline}`}
              >
                <img
                  src={brand.logo}
                  alt={`${brand.name} Logo`}
                  className={styles.brandLogo}
                  loading="lazy"
                />
                <span className={styles.brandName}>{brand.name}</span>
              </Link>
            ))}
          </div>

          <div className={styles.commitmentsGrid}>
            {COMMITMENTS.map((item) => (
              <div key={item.title} className={styles.commitmentCard}>
                <div className={styles.commitmentTop}>
                  <div className={styles.commitmentIcon}>
                    <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className={styles.commitmentTitle}>{item.title}</h3>
                    <span className={styles.commitmentSubtitle}>{item.subtitle}</span>
                  </div>
                </div>
                <p className={styles.commitmentDesc}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRE-ORDER PROCESS ===== */}
      <section id="preorder-process-section" className={styles.processSection}>
        <div className="container">
          <div className={styles.processHeaderRow}>
            <div>
              <div className={styles.pill}>
                <span>DIRECT JAPAN AUCTION PIPELINE</span>
              </div>
              <h2 className={styles.heading}>Our Seamless Pre-Order Process</h2>
              <p className={styles.subtitle}>
                From selecting your vehicle at Japanese auction houses to covered delivery in Dhaka — 4 transparent steps.
              </p>
            </div>

            <Link href="/pre-order" className={styles.processCta}>
              <span>Start Pre-Order</span>
              <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>
                arrow_forward
              </span>
            </Link>
          </div>

          <div className={styles.stepsGrid}>
            {PRE_ORDER_PROCESS_STEPS.map((item) => (
              <div key={item.step} className={styles.stepCard}>
                <div className={styles.stepBadgeRow}>
                  <span className={styles.stepNumber}>{item.step}</span>
                  <span className={styles.stepPill}>{item.label}</span>
                </div>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

'use client';

import { useState, useEffect } from "react";
import styles from "./page.module.css";

/** Teal circle + white line icon (stats row) */
function StatIconCircle({ children }) {
  return (
    <div className={styles.statIconWrap} aria-hidden>
      <svg
        viewBox="0 0 24 24"
        width="26"
        height="26"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </div>
  );
}

const PRODUCTS_PER_PAGE = 3;

function FooterFactoryIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
      <rect x="2" y="11" width="20" height="11" rx="0.5" fill="currentColor" />
      <rect x="14" y="5" width="4" height="7" rx="0.5" fill="currentColor" />
    </svg>
  );
}

function ContactIcon({ type }) {
  const s = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.65,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };
  if (type === 'map') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" {...s} />
        <circle cx="12" cy="10" r="3" {...s} />
      </svg>
    );
  }
  if (type === 'mail') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" {...s} />
        <polyline points="22,6 12,13 2,6" {...s} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        {...s}
      />
    </svg>
  );
}

const products = [
    {
      id: 1,
      name: "A4 Copier Sheeter Machine",
      category: "FLAGSHIP PRODUCT",
      categoryTag: "PAPER MACHINE",
      description: "High-speed A3/A4 copier sheeter with 2 unwind, 4-packet automatic stacking. Ideal for high-volume paper converting operations.",
      features: ["High cutting accuracy", "Automatic stacking", "Continuous operation"],
      image: "https://5.imimg.com/data5/SELLER/Default/2024/7/438158159/YE/IE/JD/226360675/a3-a4-copier-sheeter-2-unwind-4-packet-automatic-500x500.jpeg"
    },
    {
      id: 2,
      name: "Single Color Flexo Printing Machine",
      category: "INDUSTRIAL GRADE",
      categoryTag: "FLEXOGRAPHIC PRINTING MACHINE",
      description: "Advanced single-color flexographic printing for high-volume packaging and label production with precision registration.",
      features: ["Exceptional print quality", "Fast changeover times", "Energy efficient"],
      image: "https://5.imimg.com/data5/SELLER/Default/2024/9/454368662/LO/NQ/EW/226360675/single-color-flexo-printing-machine-500x500.jpg"
    },
    {
      id: 3,
      name: "Paper Cutting Machine",
      category: "HIGH DEMAND",
      categoryTag: "PAPER MACHINE",
      description: "Precision paper cutting machine engineered for consistent, clean cuts across a wide variety of paper grades and sizes.",
      features: ["Precision blade system", "Adjustable cutting width", "Low maintenance"],
      image: "https://5.imimg.com/data5/SELLER/Default/2024/7/438193513/MQ/WE/LF/226360675/paper-cutting-machine-500x500.jpg"
    },
    {
      id: 4,
      name: "Computer Stationery Printing Machine",
      category: "POPULAR",
      categoryTag: "STATIONERY PRINTING",
      description: "Specialized printing machine for continuous computer stationery, fanfold forms, and multi-part business documents.",
      features: ["Multi-part printing", "High-speed output", "Consistent alignment"],
      image: "https://5.imimg.com/data5/SELLER/Default/2024/7/437298150/YZ/MF/KT/226360675/computer-stationery-printing-machine-500x500.jpg"
    },
    {
      id: 5,
      name: "Medical Chart Printing Machine",
      category: "SPECIALIZED",
      categoryTag: "MEDICAL CHART PRINTING",
      description: "Specialized printing machine designed for medical charts, ECG paper, and thermal medical recording applications.",
      features: ["Medical-grade precision", "Thermal compatible", "Reliable output"],
      image: "https://5.imimg.com/data5/SELLER/Default/2024/7/438178451/ZB/AE/HG/226360675/medical-chart-printing-machine-500x500.png"
    },
    {
      id: 6,
      name: "ATM / POS Roll Making Machine",
      category: "TRENDING",
      categoryTag: "PAPER MACHINE",
      description: "Efficient ATM and POS thermal roll slitting and rewinding machine for banking and retail receipt paper production.",
      features: ["Compact thermal rolls", "Precise roll diameter control", "High throughput"],
      image: "https://5.imimg.com/data5/SELLER/Default/2024/7/437332223/DL/XN/UK/226360675/atm-pos-roll-making-machine-500x500.jpg"
    },
    {
      id: 7,
      name: "Paper Baling Press Machine",
      category: "HEAVY DUTY",
      categoryTag: "PAPER MACHINE",
      description: "Heavy-duty hydraulic paper baling press for compressing and baling paper waste, scrap, and recyclable materials.",
      features: ["High compression force", "Durable steel construction", "Easy operation"],
      image: "https://5.imimg.com/data5/SELLER/Default/2024/7/438234345/YV/AK/YI/226360675/paper-baling-press-machine-500x500.jpg"
    },
    {
      id: 8,
      name: "Duplex Slitter Rewinder",
      category: "PRECISION",
      categoryTag: "PAPER MACHINE",
      description: "Duplex slitter rewinder for precisely slitting large master rolls into multiple smaller rolls with controlled tension.",
      features: ["Dual-shaft rewinding", "Tension control system", "Multiple slit widths"],
      image: "https://5.imimg.com/data5/SELLER/Default/2024/7/437332037/AS/GZ/BS/226360675/duplex-splitter-rewinder-500x500.jpg"
    },
    {
      id: 9,
      name: "Paper Slitting Machine",
      category: "INDUSTRIAL",
      categoryTag: "PAPER CUTTING MACHINE",
      description: "High-performance surface cum center slitter rewinder for converting wide rolls to narrow rolls with high accuracy.",
      features: ["Surface & center winding", "Sharp slitting blades", "Programmable settings"],
      image: "https://5.imimg.com/data5/SELLER/Default/2024/7/437297326/GT/UI/YO/226360675/surface-cum-center-slitter-rewinder-500x500.jpg"
    }
];

export default function Home() {
  const [productPage, setProductPage] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    machine: '',
    message: ''
  });

  const totalProductPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const visibleProducts = products.slice(
    productPage * PRODUCTS_PER_PAGE,
    productPage * PRODUCTS_PER_PAGE + PRODUCTS_PER_PAGE
  );

  const nextProductPage = () => {
    setProductPage((p) =>
      Math.min(p + 1, Math.ceil(products.length / PRODUCTS_PER_PAGE) - 1)
    );
  };

  const prevProductPage = () => {
    setProductPage((p) => Math.max(p - 1, 0));
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will contact you soon.');
    setFormData({ name: '', company: '', email: '', machine: '', message: '' });
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  return (
    <div className={styles.container} id="top">
      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navContent}>
          <a href="#top" className={styles.logoLink}>
            <div className={styles.logoContainer}>
              <span className={styles.industryIcon}>⚙️</span>
              <h1 className={styles.logo}>KHAGI ENGINEERS</h1>
            </div>
          </a>
          <ul className={styles.navLinks}>
            <li><a href="#about">About</a></li>
            <li><a href="#team">Team</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#info">Info</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#contact" className={styles.quoteBtn}>Get Quote</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section — full-width light band */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <p className={styles.heroSubtitle}>Precision Engineering Since 2020</p>
            <h1>INDUSTRIAL MACHINERY BUILT TO LAST.</h1>
            <p>Leading manufacturer of A4 Copier Sheeter Machines, Flexographic Printing Machines and more — based in Faridabad, Haryana, India. We deliver robust solutions for your manufacturing needs.</p>
            <div className={styles.heroCTA}>
              <a href="#products" className={styles.primaryBtn}>View Our Machines</a>
              <a href="#contact" className={styles.secondaryBtn}>Contact Us</a>
            </div>
          </div>
          <div className={styles.heroImages}>
            <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1920&q=80" alt="Industrial machinery 1" />
            <img src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1920&q=80" alt="Industrial machinery 2" />
            <img src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?w=1920&q=80" alt="Industrial machinery 3" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.about} id="about">
        <h2>DRIVING INDUSTRIAL INNOVATION</h2>
        <div className={styles.aboutMain}>
          <div className={styles.aboutCopy}>
            <div className={styles.aboutText}>
              <p>Established in 2020 under the leadership of CEO Rama Shankar Singh, Khagi Engineers is headquartered in Faridabad, Haryana, India. We are a trusted sole proprietorship manufacturer specializing in high-performance paper converting, printing, and industrial machinery.</p>
              <p>We maintain strict quality control over every machine that leaves our facility — from A4 Copier Sheeter Machines and Flexographic Printers to ATM Roll Machines and Medical Chart Printers. Rated 4.0 on IndiaMART, our commitment to precision engineering, durability, and customer support sets us apart.</p>
            </div>
            <div className={styles.aboutFeatures}>
              <div className={styles.feature}>
                <h3>Precision</h3>
                <p>Engineered to exact specifications</p>
              </div>
              <div className={styles.feature}>
                <h3>Reliability</h3>
                <p>Built for continuous operation</p>
              </div>
            </div>
          </div>
          <img src="https://khagi-engineers-website--10shivanisingh.replit.app/assets/facility-BcvWlRRH.png" alt="Khagi Engineers Factory Floor" className={styles.aboutImage} />
        </div>
      </section>

      {/* Team Section */}
      <section className={styles.team} id="team">
        <h2>THE PEOPLE BEHIND THE MACHINES</h2>
        <p>
          A dedicated team of engineers and craftsmen who pour precision and passion
          <br />
          into every machine we build.
        </p>
        <div className={styles.teamGrid}>
          <div className={styles.teamCard}>
            <img src="https://images.unsplash.com/photo-1530099486328-e021101a494a?w=600&q=80" alt="CEO Rama Shankar Singh" />
            <span className={styles.teamRole}>CEO & FOUNDER</span>
            <h3>Rama Shankar Singh</h3>
            <p>Leading Khagi Engineers since 2020 with a vision for precision, quality, and industrial innovation in paper machinery manufacturing.</p>
          </div>
          <div className={styles.teamCard}>
            <img src="https://images.unsplash.com/photo-1530099486328-e021101a494a?w=600&q=80" alt="Khagi Engineers Team" />
            <span className={styles.teamRole}>OUR CRAFTSMEN</span>
            <h3>Our Workshop Team</h3>
            <p>Skilled technicians and fabricators who bring years of hands-on experience to every build — from cutting and welding to final assembly.</p>
          </div>
        </div>
      </section>

      {/* Products Section — full-width grey band */}
      <section className={styles.products} id="products">
        <div className={styles.productsInner}>
        <h2>OUR CORE MACHINERY</h2>
        <p>
          Robust, high-efficiency equipment designed to streamline your production process
          <br />
          and maximize output.
        </p>
        
        <div className={styles.machineryWrap}>
          <div className={styles.machineryGrid}>
            {visibleProducts.map((product) => (
              <article key={product.id} className={styles.machineryCard}>
                <div className={styles.machineryCardImage}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className={styles.machineryCardImg}
                    onClick={() => setLightbox({ src: product.image, name: product.name })}
                  />
                  <span className={styles.machineryBadge}>{product.category}</span>
                </div>
                <div className={styles.machineryCardBody}>
                  <p className={styles.machineryCategory}>{product.categoryTag}</p>
                  <h3 className={styles.machineryTitle}>{product.name}</h3>
                  <p className={styles.machineryDesc}>{product.description}</p>
                  <ul className={styles.machineryFeatures}>
                    {product.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                  <a
                    href="#quote-form"
                    className={styles.machineryInquireBtn}
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, machine: product.name }))
                    }
                  >
                    Inquire Specifications
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.machineryPagination}>
            <button
              type="button"
              className={styles.machineryPageBtn}
              onClick={prevProductPage}
              disabled={productPage === 0}
              aria-label="Previous products"
            >
              ←
            </button>
            <span className={styles.machineryPageLabel}>{products.length} Products</span>
            <button
              type="button"
              className={styles.machineryPageBtn}
              onClick={nextProductPage}
              disabled={productPage >= totalProductPages - 1}
              aria-label="Next products"
            >
              →
            </button>
          </div>
        </div>
        </div>

        {/* Stats + company — full viewport width band */}
        <div className={styles.statsCompanyPanel} id="info">
          <div className={styles.statsCompanyInner}>
          <div className={styles.statsRow}>
            <div className={styles.statCell}>
              <StatIconCircle>
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </StatIconCircle>
              <h3 className={styles.statValue}>2020</h3>
              <p className={styles.statLabel}>Year Established</p>
            </div>
            <div className={styles.statCell}>
              <StatIconCircle>
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </StatIconCircle>
              <h3 className={styles.statValue}>11-25</h3>
              <p className={styles.statLabel}>Skilled Employees</p>
            </div>
            <div className={styles.statCell}>
              <StatIconCircle>
                <circle cx="12" cy="8" r="7" />
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
              </StatIconCircle>
              <h3 className={styles.statValue}>Sole</h3>
              <p className={styles.statLabel}>Proprietorship</p>
            </div>
            <div className={styles.statCell}>
              <StatIconCircle>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </StatIconCircle>
              <h3 className={`${styles.statValue} ${styles.statValueGst}`}>06BBGPS0004Q1ZJ</h3>
              <p className={styles.statLabel}>GST No.</p>
            </div>
          </div>

          <div className={styles.companyInfoBox}>
            <div className={styles.companyInfoTop}>
              <div className={styles.companyInfoItem}>
                <span className={styles.companyInfoLabel}>CEO</span>
                <span className={styles.companyInfoValue}>Rama Shankar Singh</span>
              </div>
              <div className={styles.companyInfoItem}>
                <span className={styles.companyInfoLabel}>IEC Code</span>
                <span className={styles.companyInfoValue}>BBGPS0004Q</span>
              </div>
              <div className={styles.companyInfoItem}>
                <span className={styles.companyInfoLabel}>Banker</span>
                <span className={styles.companyInfoValue}>Canara Bank</span>
              </div>
              <div className={styles.companyInfoItem}>
                <span className={styles.companyInfoLabel}>Annual Turnover</span>
                <span className={styles.companyInfoValue}>0-40 Lakh</span>
              </div>
            </div>
            <div className={styles.companyInfoBottom}>
              <div className={styles.companyInfoItem}>
                <span className={styles.companyInfoLabel}>Headquarters</span>
                <span className={styles.companyInfoValue}>Faridabad, Haryana, India</span>
              </div>
              <div className={styles.indiamartBadge} aria-label="4.0 on IndiaMART">
                <span className={styles.indiamartStars}>★★★★</span>
                <span>4.0 on indiaMART</span>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.contact} id="contact">
        <div className={styles.contactInner}>
          <div className={styles.contactIntroCol}>
            <h2 className={styles.contactHeading}>
              <span className={styles.contactHeadingAccent}>PARTNER</span>
              <span className={styles.contactHeadingRest}> WITH US</span>
            </h2>
            <p className={styles.contactLead}>
              Ready to upgrade your manufacturing capabilities? Contact Khagi Engineers today for inquiries, quotes, or detailed specifications about our machinery.
            </p>
            <div className={styles.contactInfo}>
              <div className={styles.contactRow}>
                <div className={styles.contactIconBox}>
                  <ContactIcon type="map" />
                </div>
                <div className={styles.contactRowBody}>
                  <h3 className={styles.contactRowTitle}>Headquarters</h3>
                  <p>Faridabad, Haryana, India</p>
                  <p className={styles.contactRowMeta}>GST: 06BBGPS0004Q1ZJ</p>
                </div>
              </div>
              <div className={styles.contactRow}>
                <div className={styles.contactIconBox}>
                  <ContactIcon type="mail" />
                </div>
                <div className={styles.contactRowBody}>
                  <h3 className={styles.contactRowTitle}>Email Us</h3>
                  <p>
                    <a href="mailto:10shivanisingh@gmail.com">10shivanisingh@gmail.com</a>
                  </p>
                </div>
              </div>
              <div className={styles.contactRow}>
                <div className={styles.contactIconBox}>
                  <ContactIcon type="phone" />
                </div>
                <div className={styles.contactRowBody}>
                  <h3 className={styles.contactRowTitle}>Call Us</h3>
                  <p>+91 (Inquiry Number Available Upon Request)</p>
                </div>
              </div>
            </div>
          </div>

          <form id="quote-form" className={styles.contactForm} onSubmit={handleFormSubmit}>
            <h3 className={styles.contactFormTitle}>Request a Quote</h3>
            <div className={styles.contactFormRow2}>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleFormChange}
                required
              />
              <input
                type="text"
                name="company"
                placeholder="Acme Corp"
                value={formData.company}
                onChange={handleFormChange}
                required
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleFormChange}
              required
            />
            <select
              name="machine"
              value={formData.machine}
              onChange={handleFormChange}
              required
            >
              <option value="">Select a product...</option>
              {products.map((product) => (
                <option key={product.id} value={product.name}>
                  {product.name}
                </option>
              ))}
            </select>
            <textarea
              name="message"
              placeholder="Please provide details about your requirements..."
              rows="5"
              value={formData.message}
              onChange={handleFormChange}
            ></textarea>
            <button type="submit" className={styles.submitBtn}>
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <span className={styles.footerIcon} aria-hidden>
              <FooterFactoryIcon />
            </span>
            <span className={styles.footerName}>KHAGI ENGINEERS</span>
          </div>
          <p className={styles.footerCopyright}>
            © {new Date().getFullYear()} Khagi Engineers. All rights reserved. Haryana, India.
          </p>
        </div>
      </footer>

      {lightbox ? (
        <div
          className={styles.imageLightboxBackdrop}
          role="presentation"
          onClick={() => setLightbox(null)}
        >
          <div
            className={styles.imageLightboxContent}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.name}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.imageLightboxClose}
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              ×
            </button>
            <img src={lightbox.src} alt={lightbox.name} className={styles.imageLightboxImg} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

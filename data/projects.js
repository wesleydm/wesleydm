(function () {
  'use strict';

  // Screenshot paths are relative to the portfolio root and extensions match
  // the files as received. null embedding status means it has not been verified.
  var shots = {
    mahpsHeroDesktop: { src: 'images/projects/mahps-technologies-hero-desktop.PNG', alt: 'Mahps Technologies home page with the heading Integrated Power & Technology Solutions', width: 1366, height: 768 },
    mahpsHeroMobile: { src: 'images/projects/mahps-technologies-hero-mobile.PNG', alt: 'Mobile Mahps Technologies home page with the heading Integrated Power & Technology Solutions', width: 1290, height: 2796 },
    mahpsCalculatorDesktop: { src: 'images/projects/mahps-technologies-calculator-desktop.PNG', alt: 'Mahps solar calculator showing Load Summary and a 4.2kVA Solar Package', width: 1366, height: 768 },
    mahpsCalculatorMobile: { src: 'images/projects/mahps-technologies-calculator-mobile.PNG', alt: 'Mobile Mahps solar calculator showing Load Summary and a 4.2kVA Solar Package', width: 1290, height: 2796 },
    jolamartDesktop: { src: 'images/projects/jolamart-feed-desktop.PNG', alt: 'JolaMart marketplace feed showing a 40kg Digital Computing Scale and latest products', width: 1366, height: 768 },
    jolamartMobile: { src: 'images/projects/jolamart-feed-mobile.PNG', alt: 'Mobile JolaMart marketplace feed showing a 40kg Digital Computing Scale and latest products', width: 1290, height: 2796 },
    brightspotHeroDesktop: { src: 'images/projects/brightspot-lighting-hero-desktop.PNG', alt: 'Brightspot Lighting home page with the heading Illuminate Your World, Inside and Out.', width: 1366, height: 768 },
    brightspotHeroMobile: { src: 'images/projects/brightspot-lighting-hero-mobile.PNG', alt: 'Mobile Brightspot Lighting home page with the heading Illuminate Your World, Inside and Out.', width: 1290, height: 2796 },
    brightspotCatalogDesktop: { src: 'images/projects/brightspot-lighting-catalog-desktop.PNG', alt: 'Brightspot Lighting product catalog showing All Products 16 and a Royal Cascade Crystal Chandelier', width: 1366, height: 768 },
    brightspotCatalogMobile: { src: 'images/projects/brightspot-lighting-catalog-mobile.PNG', alt: 'Mobile Brightspot Lighting product catalog showing All Products 16 and a Royal Cascade Crystal Chandelier', width: 1290, height: 2796 },
    dukiyaDesktop: { src: 'images/projects/dukiya-investments-hero-desktop.PNG', alt: 'Dukiya Investments home page with the heading Come home to what’s possible.', width: 1366, height: 768 },
    dukiyaMobile: { src: 'images/projects/dukiya-investments-hero-mobile.PNG', alt: 'Mobile Dukiya Investments home page with the heading Come home to what’s possible.', width: 1290, height: 2796 },
    bookdDesktop: { src: 'images/projects/bookd-apartments-hero-desktop.PNG', alt: 'Book’d Serviced Apartments home page with Premium Serviced Apartments in Lagos', width: 1366, height: 768 },
    bookdMobile: { src: 'images/projects/bookd-apartments-hero-mobile.PNG', alt: 'Mobile Book’d Serviced Apartments home page with Premium Serviced Apartments in Lagos', width: 1290, height: 2796 }
  };

  function gallery(title, desktop, mobile) {
    return { title: title, desktop: desktop, mobile: mobile };
  }

  window.PROJECTS = [
    {
      id: 'mahps-technologies', title: 'Mahps Technologies Ltd', category: 'Solar & Business', type: 'Client Site', year: null,
      shortSummary: 'Multi-service solar, smart automation, CCTV, ICT networks, and ELV contracting website with an interactive solar load calculator (estimates wattage load and recommends packages with promo pricing) and direct quote flow.',
      highlights: [], stack: [], liveUrl: 'https://mahps.tech', embeddable: null,
      desktopScreenshot: shots.mahpsHeroDesktop, mobileScreenshot: shots.mahpsHeroMobile,
      gallery: [gallery('Hero', shots.mahpsHeroDesktop, shots.mahpsHeroMobile), gallery('Solar Load Calculator', shots.mahpsCalculatorDesktop, shots.mahpsCalculatorMobile)],
      whatsappText: 'Hi Wesley, I saw Mahps Technologies Ltd and would like a similar build.'
    },
    {
      id: 'jolamart', title: 'JolaMart', category: 'E-Commerce & Marketplace', type: 'Live Marketplace', year: null,
      shortSummary: 'Nigerian peer-to-peer marketplace for buying and selling across all 36 states, featuring featured/highlighted listings, category search, saved items, and verified sellers.',
      highlights: [], stack: ['React', 'TypeScript', 'Supabase', 'Paystack'], liveUrl: 'https://jolamart.ng', embeddable: null,
      desktopScreenshot: shots.jolamartDesktop, mobileScreenshot: shots.jolamartMobile,
      gallery: [gallery('Marketplace Feed', shots.jolamartDesktop, shots.jolamartMobile)],
      whatsappText: 'Hi Wesley, I saw JolaMart and would like a similar build.'
    },
    {
      id: 'brightspot-lighting', title: 'Brightspot Lighting', category: 'E-Commerce & Marketplace', type: 'Live Web Build', year: null,
      shortSummary: 'Lighting catalog and order-builder storefront for Alaba International Market, Lagos, featuring category filters (Crystal Chandeliers, Nordic Lights, Wall Brackets, Switches & Sockets), order cart, and pay-on-confirmation flow.',
      highlights: [], stack: [], liveUrl: 'https://brightspot-lighting-aa3d.bolt.host', embeddable: null,
      desktopScreenshot: shots.brightspotHeroDesktop, mobileScreenshot: shots.brightspotHeroMobile,
      gallery: [gallery('Hero', shots.brightspotHeroDesktop, shots.brightspotHeroMobile), gallery('Product Catalog', shots.brightspotCatalogDesktop, shots.brightspotCatalogMobile)],
      whatsappText: 'Hi Wesley, I saw Brightspot Lighting and would like a similar build.'
    },
    {
      id: 'dukiya-investments', title: 'Dukiya Investments', category: 'Real Estate & Booking', type: 'Live Web Build', year: null,
      shortSummary: 'Real estate and property investment website showcasing estates, short-let bookings, site inspection booking, and direct contact options.',
      highlights: [], stack: [], liveUrl: 'https://dukiya-investments-r-fle8.bolt.host', embeddable: null,
      desktopScreenshot: shots.dukiyaDesktop, mobileScreenshot: shots.dukiyaMobile,
      gallery: [gallery('Hero', shots.dukiyaDesktop, shots.dukiyaMobile)],
      whatsappText: 'Hi Wesley, I saw Dukiya Investments and would like a similar build.'
    },
    {
      id: 'bookd-serviced-apartments', title: 'Book\'d Serviced Apartments', category: 'Real Estate & Booking', type: 'Live Web Build', year: null,
      shortSummary: 'Lagos serviced apartment and short-let booking website featuring check-in/check-out date selection, guest count search, and direct booking navigation.',
      highlights: [], stack: [], liveUrl: 'https://bookd-apartment-webs-qqcu.bolt.host', embeddable: null,
      desktopScreenshot: shots.bookdDesktop, mobileScreenshot: shots.bookdMobile,
      gallery: [gallery('Hero & Search', shots.bookdDesktop, shots.bookdMobile)],
      whatsappText: 'Hi Wesley, I saw Book\'d Serviced Apartments and would like a similar build.'
    }
  ];
})();

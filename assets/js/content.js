/* ============================================================
   EDIT YOUR CONTENT HERE. No other file needs to change.
   Put image files in /assets/images/ and write their path below.
   An empty "" keeps the labelled placeholder.
   ============================================================ */
window.SITE = {
  portrait: {
    photo: "/assets/images/siddhi.webp",   // 4:5 portrait
    sketch: ""   // e.g. "/assets/images/siddhi-sketch.webp" (same size and crop)
  },

  // Each project: image is 4:3, ideally 1600 x 1200px.
  projects: [
    {
      slug: "altimacrm",
      fill: "#003B7A",   // accent shown in the details panel (decorative)
      company: "DeltaFX Technologies",
      title: "AltimaCRM",
      type: "Software product",
      category: "Software product, Forex and SaaS",
      description: "Worked on an all-in-one operational platform designed for high-volume trading firms and brokerages. The system unifies complex workflows, including KYC and compliance, client onboarding, retention, and real-time trading account tracking, to improve operational efficiency.",
      role: "UX/UI Designer",
      nda: true,         // true shows "Under NDA" instead of a View Project button
      image: "/assets/images/altimacrm.webp",
      alt: "Angled collage of dashboard cards: trading volume, performance, commission charts and a commission table"
    },
    {
      slug: "altimaib-client-portal",
      fill: "#12161E",
      company: "DeltaFX Technologies",
      title: "AltimaIB Client Portal",
      type: "Software product",
      category: "Software product, Forex and SaaS",
      description: "Designed a multi-device, self-service trader portal for Forex/CFD brokerages and prop firms. Integrated with AltimaCRM, the platform streamlines registration, KYC verification, deposits and withdrawals, account management, and support tickets into one seamless user experience.",
      role: "UX/UI Designer",
      nda: true,
      image: "/assets/images/altimaib-client-portal.webp",
      alt: "Angled collage of portal screens: sign-up form, product introduction and a dark dashboard with navigation"
    },
    {
      slug: "forex-brokerage-website",
      wide: true,
      fill: "#000000",
      title: "Forex Brokerage Website",
      type: "Website",
      category: "Informational website, Forex",
      description: "Designed an informative Forex brokerage website that helps beginners and experienced traders understand the company's services, explore trading opportunities and navigate account registration.",
      url: "https://www.behance.net/gallery/251721291/Fintech-Web-Onboarding",
      image: "/assets/images/forex-brokerage-website.webp",
      alt: "Dark and lime-green Forex brokerage website shown on a laptop and a phone, with the headline Unlock Global Forex Markets with Precision and Speed"
    },
    {
      slug: "hr-hiring-portal",
      wide: true,
      fill: "#FFF7F7",
      title: "HR Hiring Portal",
      type: "Web app",
      category: "Internal Web App, HR Portal",
      description: "A web portal for HR operations and hiring, covering job posting, candidates, interviews and analytics.",
      role: "UI/UX Designer",
      url: "https://www.behance.net/gallery/259632919/HR-Recruitment-Portal-UIUX-Case-Study",
      image: "/assets/images/hr-hiring-portal.webp",
      alt: "Hiring Tech dashboard shown on a laptop and a phone, with application totals, recent jobs and interview calendar"
    }
  ]
};

/**
 * Asset Preloader for Lamin H. Datau Portfolio
 * Preloads critical images and vector mockups for instant rendering
 */
"use strict";

const createPreload = (hrefs, as = "image") => {
  hrefs.forEach((href) => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = as;
    link.href = href;
    if (as === "font") {
      link.crossOrigin = "anonymous";
    }
    link.fetchpriority = "high";
    document.head.appendChild(link);
  });
};

// Portfolio critical assets
const portfolioImages = [
  "assets/profile.png",
  "assets/kyacodetech-logo.svg",
  "assets/project-clinic.svg",
  "assets/project-csai.svg"
];

// Execute preload
if (typeof document !== "undefined") {
  createPreload(portfolioImages, "image");
}

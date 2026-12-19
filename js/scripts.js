"use strict";

const menu = document.querySelector("#menu-toggle");
const nav = document.querySelector("#navigation");
const header = document.querySelector(".site-header");
const backToTop = document.querySelector("#backToTopBtn");
const contact = document.querySelector("#contact");
const links = [...document.querySelectorAll("#navigation a, .contact-button")];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.querySelector("img").src = open ? "assets/icons/x.svg" : "assets/icons/menu.svg";
}

menu.hidden = false;
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target) && menu.getAttribute("aria-expanded") === "true") setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!header.contains(event.target) && menu.getAttribute("aria-expanded") === "true") setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
matchMedia("(max-width: 920px)").addEventListener("change", () => setMenu(false));

function updateNavigation() {
  const marker = header.offsetHeight + 70;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= marker || atBottom) active = index;
  });
  links.forEach((link, index) => {
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  backToTop.hidden = window.scrollY < 600 || contact.getBoundingClientRect().top < window.innerHeight;
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();

// Filtering enhances the static list. All work is readable without JavaScript.
const projectSection = document.querySelector("#projects");
const projectHeading = document.querySelector("#projects-title span");
const allButton = document.querySelector("#all-projects");
const moreButton = document.querySelector("#more-projects");
const filters = document.querySelector("#filters");
const projects = [...projectSection.querySelectorAll("[data-category]")];
const picks = projects.filter(item => item.matches(".featured, [data-pick]"));

function filterWork(filter) {
  let count = 0;
  for (const item of projects) {
    const match = filter === "all" || item.dataset.category.split(" ").includes(filter);
    item.hidden = filter === "picks" ? !picks.includes(item) : !match;
    if (!item.hidden) count++;
  }
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
  document.querySelector("#result-count").textContent = count + " karya ditampilkan.";
}

function showCollection(expanded) {
  allButton.hidden = false;
  allButton.setAttribute("aria-expanded", String(expanded));
  allButton.querySelector("span").textContent = expanded
    ? "Kembali ke pilihan"
    : "Lihat semua karya (" + projects.length + ")";
  projectHeading.textContent = expanded ? "Semua karya" : "Karya pilihan";
  filters.hidden = !expanded;
  moreButton.hidden = expanded;
  filterWork(expanded ? "all" : "picks");
}

allButton.addEventListener("click", () => {
  showCollection(filters.hidden);
  projectSection.scrollIntoView();
});
moreButton.addEventListener("click", () => {
  showCollection(true);
  filters.firstElementChild.focus({ preventScroll: true });
  projectSection.scrollIntoView();
});
filters.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (button) filterWork(button.dataset.filter);
});
showCollection(false);

// The gallery and inline preview share the same two screenshots and captions.
const previews = [...document.querySelectorAll(".preview-link")];
const tabs = [...document.querySelectorAll(".switch button")];
const gallery = document.querySelector("#gallery");
const viewer = gallery.querySelector(".gallery-view");
const fullImage = viewer.querySelector("img");
const zoom = document.querySelector("#zoom");
let current = 0;

function setZoom(zoomed) {
  viewer.classList.toggle("zoomed", zoomed);
  zoom.setAttribute("aria-pressed", String(zoomed));
  zoom.querySelector("span").textContent = zoomed ? "Sesuaikan layar" : "Ukuran asli";
  zoom.querySelector("img").src = zoomed ? "assets/icons/zoom-out.svg" : "assets/icons/zoom-in.svg";
  viewer.scrollTo(0, 0);
}

function showSlide(index) {
  current = (index + previews.length) % previews.length;
  previews.forEach((link, i) => {
    link.hidden = i !== current;
    tabs[i].setAttribute("aria-pressed", String(i === current));
  });
  gallery.querySelector("h2").textContent = "KYAPOS3 · " + tabs[current].textContent.trim();
  const image = previews[current].querySelector("img");
  fullImage.src = image.src;
  fullImage.alt = image.alt;
  setZoom(false);
}

document.querySelector(".preview-tools").hidden = false;
tabs.forEach((button, index) => button.addEventListener("click", () => showSlide(index)));
document.querySelector("#expand").addEventListener("click", () => previews[current].click());
previews.forEach(link => link.addEventListener("click", event => {
  if (typeof gallery.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  gallery.showModal();
}));
gallery.addEventListener("close", () => {
  setZoom(false);
  if (document.activeElement === document.body) previews[current].focus({ preventScroll: true });
});
document.querySelector("#close-gallery").addEventListener("click", () => gallery.close());
document.querySelector("#prev").addEventListener("click", () => showSlide(current - 1));
document.querySelector("#next").addEventListener("click", () => showSlide(current + 1));
zoom.addEventListener("click", () => setZoom(!viewer.classList.contains("zoomed")));
fullImage.addEventListener("click", () => zoom.click());
gallery.addEventListener("keydown", event => {
  if (viewer.classList.contains("zoomed")) return;
  if (event.key === "ArrowLeft") showSlide(current - 1);
  if (event.key === "ArrowRight") showSlide(current + 1);
});
showSlide(0);

// Set the topic without replacing anything the visitor already typed.
const form = document.querySelector("#directContactForm");
const topic = document.querySelector("#formServiceType");
const projectOption = [...topic.options].find(option => option.value === "Proyek portofolio");
const message = document.querySelector("#formMessage");
form.hidden = false;
document.querySelectorAll(".project a").forEach(link => {
  link.addEventListener("click", () => {
    const name = link.closest(".project").querySelector("h3").textContent;
    projectOption.textContent = "Proyek " + name;
    projectOption.selected = true;
  });
});
message.addEventListener("input", () => message.setCustomValidity(""));
form.addEventListener("submit", event => {
  if (!message.value.trim()) {
    event.preventDefault();
    message.setCustomValidity("Tuliskan pesan Anda.");
    message.reportValidity();
    return;
  }
  const name = document.querySelector("#formName").value.trim();
  const email = document.querySelector("#formEmail").value.trim();
  document.querySelector("#whatsapp-text").value =
    `Halo Lamin, saya ${name}.\nEmail: ${email}\nTopik: ${topic.value}\n\n${message.value.trim()}`;
});

const copyEmail = document.querySelector("#copyEmailBtn");
const copyStatus = document.querySelector("#copy-status");
let copyTimer;
copyEmail.hidden = false;
copyEmail.addEventListener("click", async () => {
  const email = document.querySelector("#email").textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    copyEmail.querySelector("img").src = "assets/icons/check.svg";
    copyStatus.textContent = "Alamat email disalin.";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyEmail.querySelector("img").src = "assets/icons/copy.svg";
      copyStatus.textContent = "";
    }, 2600);
  } catch {
    window.prompt("Salin alamat email ini", email);
  }
});
document.querySelector("#year").textContent = new Date().getFullYear().toString();

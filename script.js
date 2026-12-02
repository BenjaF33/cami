"use strict";

const slides = Array.from(document.querySelectorAll(".slide"));
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.querySelector(".progress-track");
const stepLabel = document.getElementById("step-label");
const dots = Array.from(document.querySelectorAll(".nav-dots i"));
const celebrationDialog = document.getElementById("celebration-dialog");
const confettiLayer = document.getElementById("confetti-layer");
const photoViewer = document.getElementById("photo-viewer");
const photoViewerImage = document.getElementById("photo-viewer-image");

let currentSlide = 0;

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === currentSlide;
    slide.classList.toggle("active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });

  previousButton.disabled = currentSlide === 0;
  nextButton.hidden = currentSlide === slides.length - 1;
  progressFill.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(currentSlide + 1));
  stepLabel.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  dots.forEach((dot, dotIndex) => dot.classList.toggle("current", dotIndex === currentSlide));
}

previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
document.querySelector("[data-next]").addEventListener("click", () => showSlide(currentSlide + 1));
restartButton.addEventListener("click", () => showSlide(0));
document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  showSlide(0);
});

document.querySelectorAll(".photo-open").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    photoViewerImage.src = image.src;
    photoViewerImage.alt = image.alt;
    photoViewer.showModal();
  });
});

document.getElementById("close-photo-viewer").addEventListener("click", () => photoViewer.close());
photoViewer.addEventListener("click", (event) => {
  if (event.target === photoViewer) photoViewer.close();
});

document.getElementById("yes-button").addEventListener("click", () => {
  confettiLayer.replaceChildren();
  const symbols = ["♥", "♡", "✦", "✿"];
  const colors = ["#cf747b", "#e7a28e", "#d9b16f", "#c78ca1", "#e5c4a4"];

  for (let index = 0; index < 48; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--piece-color", colors[Math.floor(Math.random() * colors.length)]);
    piece.style.setProperty("--piece-size", `${12 + Math.random() * 17}px`);
    piece.style.setProperty("--fall-time", `${2.3 + Math.random() * 2.2}s`);
    piece.style.setProperty("--fall-delay", `${Math.random() * 1.2}s`);
    piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    confettiLayer.append(piece);
  }

  celebrationDialog.showModal();
});

document.getElementById("close-celebration").addEventListener("click", () => celebrationDialog.close());
celebrationDialog.addEventListener("close", () => confettiLayer.replaceChildren());

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && photoViewer.open) {
    event.preventDefault();
    photoViewer.close();
    return;
  }
  if (celebrationDialog.open || event.altKey || event.ctrlKey || event.metaKey) return;
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName))) return;
  if (event.key === "ArrowRight" && currentSlide < slides.length - 1) showSlide(currentSlide + 1);
  if (event.key === "ArrowLeft" && currentSlide > 0) showSlide(currentSlide - 1);
});

showSlide(0);

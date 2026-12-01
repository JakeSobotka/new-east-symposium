// Progressive enhancement for the archive: links work on their own without JavaScript.
const photoLinks = [...document.querySelectorAll(".photo-link[data-full]")];
const dialog = document.getElementById("photo-lightbox");
const largeImage = document.getElementById("lightbox-image");
const position = document.getElementById("lightbox-position");
const caption = document.getElementById("lightbox-caption");
const closeButton = document.querySelector(".lightbox-close");
let currentIndex = 0;
let lastTrigger = null;
function showPhoto(index) {
  currentIndex = (index + photoLinks.length) % photoLinks.length;
  const item = photoLinks[currentIndex];
  largeImage.src = item.dataset.full;
  largeImage.alt = item.dataset.label;
  position.textContent = `PHOTO ${String(currentIndex+1).padStart(2,"0")} / ${photoLinks.length}`;
  caption.textContent = item.dataset.label;
}
if (dialog && typeof dialog.showModal === "function") {
  photoLinks.forEach((link, index) => link.addEventListener("click", event => {
    event.preventDefault();
    lastTrigger = link;
    showPhoto(index);
    dialog.showModal();
    closeButton.focus();
  }));
  closeButton.addEventListener("click", () => dialog.close());
  document.getElementById("lightbox-prev").addEventListener("click", () => showPhoto(currentIndex-1));
  document.getElementById("lightbox-next").addEventListener("click", () => showPhoto(currentIndex+1));
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    largeImage.removeAttribute("src");
    if (lastTrigger) lastTrigger.focus();
  });
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") { event.preventDefault(); showPhoto(currentIndex-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); showPhoto(currentIndex+1); }
  });
}
document.querySelectorAll(".photo-card img[data-fallback]").forEach(img => {
  img.addEventListener("error", () => {
    if (img.dataset.fallbackUsed) return;
    img.dataset.fallbackUsed = "true";
    img.src = img.dataset.fallback;
  });
});

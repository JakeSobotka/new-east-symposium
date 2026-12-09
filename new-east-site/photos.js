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
  largeImage.alt = item.dataset.label;
  largeImage.src = item.dataset.full;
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
  largeImage.addEventListener("error", () => {
    if (!dialog.open) return;
    largeImage.removeAttribute("src");
    largeImage.alt = "Original archival image unavailable";
    caption.textContent = `${photoLinks[currentIndex].dataset.label} — original image unavailable from the source site.`;
  });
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
  function unavailable() {
    if (img.dataset.unavailable) return;
    img.dataset.unavailable = "true";
    img.hidden = true;
    const notice = document.createElement("span");
    notice.className = "photo-unavailable";
    notice.textContent = "Original photo unavailable";
    img.parentElement.appendChild(notice);
  }
  img.addEventListener("error", unavailable);
  if (img.complete && !img.naturalWidth) unavailable();
});

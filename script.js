const button = document.querySelector(".newPaper");
const popup = document.querySelector(".popup");
const closeIcon = document.querySelector(".close-icon");
const overlay = document.querySelector(".overlay");
const subscribeBtn = document.querySelector(".subscribeBtn");

button.addEventListener("click", (e) => {
  popup.classList.remove("close-icon-click");
  popup.classList.add("open");
  overlay.classList.add("overlay-style");
});

closeIcon.addEventListener("click", (e) => {
  popup.classList.remove("open");
  popup.classList.add("close-icon-click");
  overlay.classList.remove("overlay-style");
});

// removing the overlay when clicked outside the popup
overlay.addEventListener("click", (e) => {
  popup.classList.remove("open");
  popup.classList.add("close-icon-click");
  overlay.classList.remove("overlay-style");
});
// End of the code

subscribeBtn.addEventListener("click", (e) => {
  popup.classList.remove("open");
  popup.classList.add("close-icon-click");
  overlay.classList.remove("overlay-style");
});

const menuIcon = document.querySelector(".menu-icon");
const menuClose = document.querySelector(".menu-close");
const nav = document.querySelector("#show-Nav");
const overlay = document.getElementById("overlay");

menuIcon.addEventListener("click", () => {
  nav.style.display = "flex";
  menuIcon.style.display = "none";
  menuClose.style.display = "block";
  overlay.style.display = "block";  // show overlay

});

menuClose.addEventListener("click", () => {
  nav.style.display = "none";
  menuIcon.style.display = "block";
  menuClose.style.display = "none";
  overlay.style.display = "none";  // hide overlay

});

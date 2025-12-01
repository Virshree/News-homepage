const menuIcon = document.querySelector(".menu-icon");
const menuClose = document.querySelector(".menu-close");
const showNav = document.querySelector("#show-Nav");

let showMenu = false;

//menuicon-open
//shownav-open

menuIcon.addEventListener("click", () => {
 showMenu=!showMenu;
 showNav.style.display="block";
 menuIcon.style.display="none"
    menuClose.style.display="block"
});
menuClose.addEventListener("click",()=>{
    showMenu=false;
    menuIcon.style.display="block";
    showNav.style.display="none";
    menuClose.style.display="none";
})
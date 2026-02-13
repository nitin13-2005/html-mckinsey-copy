new Swiper(".feature-swiper", {
  slidesPerView: 1,
  spaceBetween: 20,
  pagination: {
    el: ".feature-swiper .swiper-pagination",
    clickable: true,
  },
});


  new Swiper(".podcast-swiper", {
    loop: true,
    spaceBetween: 30,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });

    const menuIcon = document.querySelector(".menu-icon");
  const sideDrawer = document.getElementById("sideDrawer");
  const closeDrawer = document.getElementById("closeDrawer");
  const overlay = document.getElementById("overlay");

  menuIcon.addEventListener("click", () => {
    sideDrawer.classList.add("active");
    overlay.classList.add("active");
  });

  closeDrawer.addEventListener("click", () => {
    sideDrawer.classList.remove("active");
    overlay.classList.remove("active");
  });

  overlay.addEventListener("click", () => {
    sideDrawer.classList.remove("active");
    overlay.classList.remove("active");
  });
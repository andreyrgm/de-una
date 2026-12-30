
// =====================================
// DE UNA - INTERACTIONS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

  // Close mobile navbar after selecting a link
  const navbar = document.querySelector("#mainNavbar");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navbar.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navbar).hide();
      }
    });
  });

  // Update active navigation link
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(item => item.classList.remove("active"));
      link.classList.add("active");
    });
  });

});

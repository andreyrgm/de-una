
// =====================================
// DE UNA - CANDIDATE DASHBOARD
// =====================================

document.addEventListener("DOMContentLoaded", () => {

  const menuLinks = document.querySelectorAll(".dashboard-menu-link");

  menuLinks.forEach(link => {
    link.addEventListener("click", () => {
      menuLinks.forEach(item => item.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Update active menu based on visible section
  const sections = document.querySelectorAll(
    "#resumen, #postulaciones, #guardadas"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          menuLinks.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    }, {
      rootMargin: "-20% 0px -65% 0px"
    });

    sections.forEach(section => observer.observe(section));
  }

  // Smooth scrolling
  menuLinks.forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

});

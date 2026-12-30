
// =====================================
// DE UNA - PUBLISH VACANCY
// =====================================

document.addEventListener("DOMContentLoaded", () => {

  const form = document.querySelector("#vacancyForm");
  const feedback = document.querySelector("#publishFeedback");
  const closingDate = document.querySelector("#closingDate");

  if (!form) return;

  // Prevent selecting a past closing date
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  closingDate.min = localToday;

  form.addEventListener("submit", event => {
    event.preventDefault();

    feedback.className = "publish-feedback d-none";
    feedback.textContent = "";

    let valid = true;

    const requiredFields = form.querySelectorAll("[required]");

    requiredFields.forEach(field => {
      field.classList.remove("is-invalid");

      if (!field.checkValidity()) {
        field.classList.add("is-invalid");
        valid = false;
      }
    });

    // Validate closing date
    if (closingDate.value && closingDate.value < localToday) {
      closingDate.classList.add("is-invalid");
      valid = false;
    }

    if (!valid) {
      feedback.textContent =
        "Revisa los campos obligatorios y corrige la información antes de continuar.";

      feedback.className = "publish-feedback error";
      return;
    }

    // Prototype confirmation only
    const jobTitle = document.querySelector("#jobTitle").value.trim();

    feedback.textContent =
      `¡La vacante "${jobTitle}" está lista! En una versión conectada al backend, aquí se guardaría y publicaría la oferta.`;

    feedback.className = "publish-feedback success";

    feedback.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });

  // Clear invalid state when the user edits a field
  form.querySelectorAll("input, select, textarea").forEach(field => {
    field.addEventListener("input", () => {
      field.classList.remove("is-invalid");
    });

    field.addEventListener("change", () => {
      field.classList.remove("is-invalid");
    });
  });

});

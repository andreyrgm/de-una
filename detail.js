
document.addEventListener("DOMContentLoaded", () => {
  const saveButton = document.querySelector("#saveJob");

  if (!saveButton) return;

  const storageKey = "deUna_savedJobs";
  const jobId = "tienda-la-esquina-auxiliar-tienda";

  function getSavedJobs() {
    return JSON.parse(localStorage.getItem(storageKey) || "[]");
  }

  function updateButton() {
    const saved = getSavedJobs().includes(jobId);

    saveButton.classList.toggle("saved", saved);
    saveButton.querySelector("i").className =
      saved ? "bi bi-bookmark-fill" : "bi bi-bookmark";

    saveButton.querySelector("span").textContent =
      saved ? "Oferta guardada" : "Guardar oferta";
  }

  saveButton.addEventListener("click", () => {
    let savedJobs = getSavedJobs();

    if (savedJobs.includes(jobId)) {
      savedJobs = savedJobs.filter(id => id !== jobId);
    } else {
      savedJobs.push(jobId);
    }

    localStorage.setItem(storageKey, JSON.stringify(savedJobs));
    updateButton();
  });

  updateButton();
});

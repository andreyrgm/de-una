
// =====================================
// DE UNA - JOB OFFERS FILTERS
// =====================================

document.addEventListener("DOMContentLoaded", () => {
  const jobList = document.querySelector("#jobList");

  if (!jobList) return;

  const jobs = [...jobList.querySelectorAll(".job-result")];

  const sortSelect = document.querySelector("#sortOffers");
  const resultsCount = document.querySelector("#resultsCount");
  const emptyResults = document.querySelector("#emptyResults");

  function getCheckedValues(selector) {
    return [...document.querySelectorAll(selector + ":checked")]
      .map(input => input.value);
  }

  function filterJobs() {
    const modalities = getCheckedValues(".filter-modality");
    const contracts = getCheckedValues(".filter-contract");
    const cities = getCheckedValues(".filter-city");
    const durations = getCheckedValues(".filter-duration");

    let visibleJobs = jobs.filter(job => {
      const modality = job.dataset.modality;
      const contract = job.dataset.contract;
      const duration = job.dataset.duration;

      const matchesModality =
        modalities.length === 0 || modalities.includes(modality);

      const matchesContract =
        contracts.length === 0 || contracts.includes(contract);

      const matchesCity =
        cities.length === 0 || cities.includes(job.dataset.city);

      const matchesDuration =
        durations.length === 0 || durations.includes(duration);

      return matchesModality && matchesContract && matchesCity && matchesDuration;
    });

    // Sorting
    if (sortSelect.value === "recent") {
      visibleJobs.sort((a, b) =>
        b.dataset.date.localeCompare(a.dataset.date)
      );
    } else {
      visibleJobs.sort((a, b) =>
        a.dataset.title.localeCompare(b.dataset.title)
      );
    }

    // Render filtered results
    jobs.forEach(job => job.classList.add("d-none"));

    visibleJobs.forEach(job => {
      job.classList.remove("d-none");
      jobList.insertBefore(job, emptyResults);
    });

    resultsCount.textContent =
      `Mostrando ${visibleJobs.length} de ${jobs.length} ofertas`;

    emptyResults.classList.toggle("d-none", visibleJobs.length > 0);
  }

  // Filters
  document.querySelectorAll(
    ".filter-modality, .filter-contract, .filter-city, .filter-duration"
  ).forEach(input => {
    input.addEventListener("change", filterJobs);
  });

  // Sorting
  sortSelect.addEventListener("change", filterJobs);

  // Clear filters
  function resetFilters() {
    document.querySelectorAll(
      ".filter-modality, .filter-contract, .filter-city, .filter-duration"
    ).forEach(input => input.checked = false);

    sortSelect.value = "recent";
    filterJobs();
  }

  document.querySelector("#clearFilters").addEventListener("click", resetFilters);
  const resetSearchButton = document.querySelector("#resetSearch");
  if (resetSearchButton) {
    resetSearchButton.addEventListener("click", resetFilters);
  }

  filterJobs();
});

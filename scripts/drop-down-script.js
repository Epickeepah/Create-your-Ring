document.querySelectorAll(".custom-dropdown").forEach((dropdown) => {
  const button = dropdown.querySelector(".drop-down");
  const options = dropdown.querySelectorAll(".dropdown-option");
  const selected = dropdown.querySelector(".selected-option");
  const arrow = dropdown.querySelector(".dropdown-arrow");

  button.addEventListener("click", () => {
    const isOpening = !dropdown.classList.contains("active");

    document.querySelectorAll(".custom-dropdown").forEach((other) => {
      other.classList.remove("active");
      other.querySelector(".dropdown-arrow").textContent = "▼";
    });

    if (isOpening) {
      dropdown.classList.add("active");
      arrow.textContent = "▲";
    }
  });

  options.forEach((option) => {
    option.addEventListener("click", () => {
      selected.textContent = option.textContent;
      dropdown.dataset.value = option.dataset.value;

      dropdown.classList.remove("active");
      arrow.textContent = "▼";
    });
  });
});

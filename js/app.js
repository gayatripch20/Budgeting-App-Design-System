// PennyWise Design System: small interactions for the demo page.
document.addEventListener("DOMContentLoaded", () => {
  const amountInput = document.getElementById("amount");
  const categorySelect = document.getElementById("category");

  if (amountInput) {
    amountInput.addEventListener("input", () => {
      amountInput.setAttribute("aria-label", amountInput.value ? `Amount ${amountInput.value} rupees` : "Amount");
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      categorySelect.dataset.selectedCategory = categorySelect.value;
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});

// /script.js
document.addEventListener("DOMContentLoaded", () => {
  const listProducts = document.querySelector(".list-products");
  const totalEl = document.querySelector(".total");

  if (!listProducts || !totalEl) return;

  // Helper: parse unit price from text like "100 $" or "19.95 $" -> 100 or 19.95
  function parsePrice(text) {
    if (!text) return 0;
    const num = parseFloat(text.replace(/[^\d.]/g, ""));
    return isNaN(num) ? 0 : num;
  }

  // Format total as "123.45 $" (two decimals)
  function formatTotal(n) {
    return n.toFixed(2) + " $";
  }

  // Recalculate total across all (remaining) products
  function updateTotal() {
    const productCards = listProducts.querySelectorAll(".card-body");
    let total = 0;
    productCards.forEach((cardBody) => {
      const unitPriceEl = cardBody.querySelector(".unit-price");
      const qtyEl = cardBody.querySelector(".quantity");
      const unit = parsePrice(unitPriceEl ? unitPriceEl.textContent : "");
      const qty = qtyEl ? parseInt(qtyEl.textContent, 10) || 0 : 0;
      total += unit * qty;
    });
    totalEl.textContent = formatTotal(total);
  }

  // Event delegation for clicks inside the products list
  listProducts.addEventListener("click", (e) => {
    const target = e.target;

    // Plus button (fa-plus-circle)
    if (target.classList.contains("fa-plus-circle")) {
      const cardBody = target.closest(".card-body");
      if (!cardBody) return;
      const qtyEl = cardBody.querySelector(".quantity");
      let qty = parseInt(qtyEl.textContent, 10) || 0;
      qty += 1;
      qtyEl.textContent = qty;
      updateTotal();
      return;
    }

    // Minus button (fa-minus-circle)
    if (target.classList.contains("fa-minus-circle")) {
      const cardBody = target.closest(".card-body");
      if (!cardBody) return;
      const qtyEl = cardBody.querySelector(".quantity");
      let qty = parseInt(qtyEl.textContent, 10) || 0;
      qty = Math.max(0, qty - 1); // don't go below 0
      qtyEl.textContent = qty;
      updateTotal();
      return;
    }

    // Delete button (fa-trash-alt)
    if (target.classList.contains("fa-trash-alt")) {
      const cardBody = target.closest(".card-body");
      if (!cardBody) return;
      cardBody.remove(); // remove the whole product block
      updateTotal();
      return;
    }

    // Heart button (fa-heart) — toggle like
    if (target.classList.contains("fa-heart")) {
      // toggle a 'liked' class which you can style in CSS, and update aria-pressed
      const isLiked = target.classList.toggle("liked");
      target.setAttribute("aria-pressed", isLiked ? "true" : "false");

      // quick inline visual: color red when liked, empty when not
      target.style.color = isLiked ? "#e0245e" : "";
      return;
    }
  });

  // Initial calculation in case quantities are pre-filled
  updateTotal();
});

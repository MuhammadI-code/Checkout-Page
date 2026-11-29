const checkoutForm = document.querySelector(".checkout-layout");
const promoInput = document.querySelector("#promo-code");
const applyPromoButton = document.querySelector(".apply-button");
const promoMessage = document.querySelector("#promo-message");
const discountRow = document.querySelector(".promo-discount");
const totalRow = document.querySelector(".price-row.total");
const totalAmount = totalRow.querySelector("strong:last-child");

const subtotal = 48;
const promoCode = "NORTHSTAR10";
let promoApplied = false;

function applyPromo() {
  const code = promoInput.value.trim().toUpperCase();

  if (!code) {
    promoMessage.textContent = "Enter a promo code.";
    promoMessage.className = "promo-message error";
    promoInput.focus();
    return;
  }

  if (code !== promoCode) {
    promoMessage.textContent = "That promo code is not valid.";
    promoMessage.className = "promo-message error";
    return;
  }

  promoApplied = true;
  promoInput.disabled = true;
  applyPromoButton.disabled = true;
  discountRow.hidden = false;
  totalAmount.textContent = `£${(subtotal * 0.9).toFixed(2)}`;
  promoMessage.textContent = "NORTHSTAR10 applied — you saved £4.80.";
  promoMessage.className = "promo-message success";
}

applyPromoButton.addEventListener("click", applyPromo);

promoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    applyPromo();
  }
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!checkoutForm.reportValidity()) return;

  alert("Thanks! Your order details are ready.");
});

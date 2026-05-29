let cartCount = 0;

const cartNumber = document.querySelector(".cart-icon span span");

const addButtons = document.querySelectorAll(".btn-add-cart");

addButtons.forEach(button => {
    button.addEventListener("click", () => {
        cartCount++;
        cartNumber.textContent = cartCount;
    });
});
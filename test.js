// ------- FONCTION POUR METTRE À JOUR LE TOTAL -------
function updateTotal() {
    let items = document.querySelectorAll(".cart-item");
    let total = 0;

    items.forEach(item => {
        let price = parseFloat(item.querySelector(".unit-price").textContent);
        let quantity = parseInt(item.querySelector(".quantity").textContent);
        total += price * quantity;
    });

    document.querySelector("#total-price").textContent = total.toFixed(2);
}



// ------- GESTION DES BOUTONS + ET - -------
let plusButtons = document.querySelectorAll(".plus");
let minusButtons = document.querySelectorAll(".minus");

plusButtons.forEach(btn => {
    btn.addEventListener("click", function () {
        let quantitySpan = this.parentElement.querySelector(".quantity");
        quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;

        updateTotal();
    });
});

minusButtons.forEach(btn => {
    btn.addEventListener("click", function () {
        let quantitySpan = this.parentElement.querySelector(".quantity");
        let current = parseInt(quantitySpan.textContent);

        if (current > 1) {
            quantitySpan.textContent = current - 1;
            updateTotal();
        }
    });
});



// ------- SUPPRESSION D’UN ARTICLE -------
let deleteButtons = document.querySelectorAll(".delete");

deleteButtons.forEach(btn => {
    btn.addEventListener("click", function () {
        this.closest(".cart-item").remove();
        updateTotal();
    });
});



// ------- BOUTON LIKE (CŒUR) -------
let likeButtons = document.querySelectorAll(".like");

likeButtons.forEach(btn => {
    btn.addEventListener("click", function () {
        this.classList.toggle("liked");
    });
});


// Select all the necessary elements
const plusButtons = document.querySelectorAll(".fa-plus-circle");
const minusButtons = document.querySelectorAll(".fa-minus-circle");
const deleteButtons = document.querySelectorAll(".fa-trash-alt");
const heartButtons = document.querySelectorAll(".fa-heart");
const quantities = document.querySelectorAll(".quantity");
const total = document.querySelector(".total");

// Function to calculate the total price
function updateTotal() {
    let totalPrice = 0;

    const cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        const price = parseFloat(
            card.querySelector(".unit-price").textContent
        );

        const quantity = parseInt(
            card.querySelector(".quantity").textContent
        );

        totalPrice += price * quantity;
    });

    total.textContent = totalPrice + " $";
}

// Increase quantity
plusButtons.forEach(function(button, index) {
    button.addEventListener("click", function() {
        let quantity = parseInt(quantities[index].textContent);

        quantity++;

        quantities[index].textContent = quantity;

        updateTotal();
    });
});

// Decrease quantity
minusButtons.forEach(function(button, index) {
    button.addEventListener("click", function() {
        let quantity = parseInt(quantities[index].textContent);

        if (quantity > 0) {
            quantity--;
            quantities[index].textContent = quantity;
        }

        updateTotal();
    });
});

// Delete products
deleteButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.closest(".card-body").remove();

        updateTotal();
    });
});

// Like products
heartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.classList.toggle("liked");
    });
});

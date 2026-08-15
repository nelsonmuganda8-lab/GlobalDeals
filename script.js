// =========================
// PRODUCT SEARCH
// =========================

const searchInput = document.getElementById("productSearch");
const searchButton = document.getElementById("searchButton");

const productCards = document.querySelectorAll(".product-card");

function searchProducts() {

    const searchTerm = searchInput.value
        .toLowerCase()
        .trim();

    let foundProducts = 0;

    productCards.forEach(function(card) {

        const productName =
            card.querySelector("h3").textContent.toLowerCase();

        const productDescription =
            card.querySelector("p").textContent.toLowerCase();

        const productText =
            productName + " " + productDescription;

        if (productText.includes(searchTerm)) {

            card.classList.remove("hidden");

            foundProducts++;

        } else {

            card.classList.add("hidden");

        }

    });

    // Scroll to products when searching
    if (searchTerm !== "") {

        document.getElementById("deals").scrollIntoView({
            behavior: "smooth"
        });

    }
}


// Search button
searchButton.addEventListener("click", searchProducts);


// Search while typing
searchInput.addEventListener("input", searchProducts);


// Press Enter to search
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchProducts();
    }

});
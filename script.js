const searchBar = document.querySelector(".searchBar");
const shoppingTable = document.querySelector(".shopping");
const nav = document.querySelector(".navbar");

const searchButton = document.querySelector(".searchBtn");
const shopButton = document.querySelector(".shopBtn");
const barButton = document.querySelector(".bar");

searchButton.addEventListener("click", () => {
    searchBar.classList.toggle("active");
    document.addEventListener("click", (e) => {
        if (
            !e.composedPath().includes(searchBar) && 
            !e.composedPath().includes(searchButton)
        ) {
            searchBar.classList.remove("active")
        }
    });
});

shopButton.addEventListener("click", () => {
    shoppingTable.classList.toggle("active");
    document.addEventListener("click", (e) =>{
        if (
            !e.composedPath().includes(shopButton) && 
            !e.composedPath().includes(shoppingTable)
        ) {
            shoppingTable.classList.remove("active")
        }
    });
});

barButton.addEventListener("click", () => {
    nav.classList.toggle("active");
    document.addEventListener("click", (e) => {
        if (!e.composedPath().includes(barButton) && 
            !e.composedPath().includes(nav)
        ) {
            nav.classList.remove("active")
        }
    });
});


document.addEventListener("DOMContentLoaded", function() {
    const darkModeBtn = document.getElementById("darkModeBtn");

    darkModeBtn.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const deleteBtn = document.querySelectorAll(".cartBtn");

    deleteBtn.forEach(btn => {
        btn.addEventListener("click", () => {
            const carts = btn.closest(".cart");
            if (carts) {
                carts.style.display = "none";
            }
        });
    });
});
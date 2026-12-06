
// The Daily Dish - JavaScript

// Mobile navigation menu

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });
}

// Generate recipe cards

const recipeGrid = document.querySelector("#recipe-grid");

if (recipeGrid) {

    recipes.forEach(function (recipe) {

        const card = document.createElement("article");

        card.className = "recipe-card";

        card.innerHTML = `
            <img class="recipe-image"
                src="${recipe.image}"
                alt="${recipe.alt}"
                loading="lazy">

            <div class="recipe-card-content">

                <p class="recipe-category">
                    ${recipe.category}
                </p>

                <h3>${recipe.title}</h3>

                <p class="recipe-description">
                    ${recipe.description}
                </p>

                <p class="recipe-meta">
                    ${recipe.time} min ·
                    ${recipe.servings}
                    ${recipe.servings === 1 ? "serving" : "servings"}
                </p>

                <div class="recipe-buttons">

                    <a href="detail.html?id=${recipe.id}"
                        class="primary-button">
                        View Recipe
                    </a>

                    <button class="secondary-button save-button"
                        data-id="${recipe.id}"
                        aria-pressed="false">
                        Save
                    </button>

                </div>

            </div>
        `;

        recipeGrid.appendChild(card);

    });

}

// =================================
// DARK MODE
// =================================

const darkModeButton = document.querySelector("#dark-mode");

// Apply the saved theme when the page loads
function applyTheme() {

    const savedTheme = localStorage.getItem("theme");

    const isDark = savedTheme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    if (darkModeButton) {
        darkModeButton.textContent = isDark
            ? "light mode"
            : "dark mode";

        darkModeButton.setAttribute("aria-pressed", isDark);
    }

}

applyTheme();

// Change theme when the button is clicked
if (darkModeButton) {

    darkModeButton.addEventListener("click", function () {

        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem("theme", isDark ? "light" : "dark");

        applyTheme();

    });

}

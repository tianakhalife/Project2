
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

// =================================
// SAVED RECIPES
// =================================

// Retrieve previously saved recipes
let savedRecipes = JSON.parse(
    localStorage.getItem("savedRecipes") || "[]"
);

// Update the saved counter and buttons
function updateSavedRecipes() {

    const savedCount = document.querySelector("#saved-count");

    if (savedCount) {
        savedCount.textContent = savedRecipes.length;
    }

    document.querySelectorAll(".save-button").forEach(function (button) {

        const recipeId = Number(button.dataset.id);

        const isSaved = savedRecipes.includes(recipeId);

        button.textContent = isSaved ? "Saved" : "Save";

        button.classList.toggle("is-saved", isSaved);

        button.setAttribute("aria-pressed", isSaved);

    });

}

// Save or remove a recipe
function toggleSavedRecipe(recipeId) {

    if (savedRecipes.includes(recipeId)) {

        savedRecipes = savedRecipes.filter(function (id) {
            return id !== recipeId;
        });

    } else {

        savedRecipes.push(recipeId);

    }

    localStorage.setItem(
        "savedRecipes",
        JSON.stringify(savedRecipes)
    );

    updateSavedRecipes();

}

// Listen for Save button clicks
document.addEventListener("click", function (event) {

    const saveButton = event.target.closest(".save-button");

    if (saveButton) {

        const recipeId = Number(saveButton.dataset.id);

        toggleSavedRecipe(recipeId);

    }

});

// Update saved recipes when the page loads
updateSavedRecipes();

// =================================
// FILTER SAVED RECIPES
// =================================

const savedButton = document.querySelector("#saved-button");

let showingSavedOnly = false;

function filterSavedRecipes() {

    if (!recipeGrid) {
        return;
    }

    const cards = recipeGrid.querySelectorAll(".recipe-card");

    let visibleCount = 0;

    cards.forEach(function (card) {

        const button = card.querySelector(".save-button");

        const recipeId = Number(button.dataset.id);

        const shouldShow = !showingSavedOnly ||
            savedRecipes.includes(recipeId);

        card.hidden = !shouldShow;

        if (shouldShow) {
            visibleCount++;
        }

    });

    const emptyMessage = document.querySelector("#empty-message");

    if (emptyMessage) {
        emptyMessage.hidden = visibleCount !== 0;
    }

}

if (savedButton && recipeGrid) {

    savedButton.setAttribute("aria-pressed", "false");

    savedButton.addEventListener("click", function () {

        showingSavedOnly = !showingSavedOnly;

        savedButton.classList.toggle(
            "filter-active",
            showingSavedOnly
        );

        savedButton.setAttribute(
            "aria-pressed",
            showingSavedOnly
        );

        filterSavedRecipes();

        document.querySelector("#recipes").scrollIntoView({
            behavior: "smooth"
        });

    });

}

// Update the filter when a recipe is saved or removed
document.addEventListener("click", function (event) {

    if (event.target.closest(".save-button")) {
        filterSavedRecipes();
    }

});

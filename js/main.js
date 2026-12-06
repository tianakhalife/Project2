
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
    document.documentElement.setAttribute(
    "data-bs-theme",
    isDark ? "dark" : "light"
);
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

// =================================
// RECIPE DETAIL PAGE
// =================================

const recipeDetail = document.querySelector("#recipe-detail");

if (recipeDetail) {

    // Get the recipe ID from the URL
    const params = new URLSearchParams(window.location.search);

    const recipeId = Number(params.get("id"));

    // Find the matching recipe
    const recipe = recipes.find(function (item) {
        return item.id === recipeId;
    });

    if (recipe) {

        document.title = recipe.title + " | The Daily Dish";

        recipeDetail.innerHTML = `

            <section class="detail-hero">

                <img class="detail-image"
                    src="${recipe.image}"
                    alt="${recipe.alt}">

                <div class="detail-info">

                    <p class="recipe-category">
                        ${recipe.category}
                    </p>

                    <h1>${recipe.title}</h1>

                    <p class="detail-description">
                        ${recipe.description}
                    </p>

                    <div class="detail-meta">

                        <span>${recipe.time} minutes</span>

                        <span>
                            ${recipe.servings}
                            ${recipe.servings === 1 ? "serving" : "servings"}
                        </span>

                    </div>

                    <button class="primary-button save-button"
                        data-id="${recipe.id}"
                        aria-pressed="false">
                        Save
                    </button>

                </div>

            </section>

            <div class="detail-columns">

                <section class="ingredients-panel">

                    <h2>Ingredients</h2>

                    <ul class="ingredient-list">

                        ${recipe.ingredients.map(function (ingredient) {

                            return `
                                <li>
                                    <label>
                                        <input type="checkbox"
                                            class="ingredient-checkbox">
                                        <span>${ingredient}</span>
                                    </label>
                                </li>
                            `;

                        }).join("")}

                    </ul>

                </section>

                <section class="instructions-panel">

                    <h2>Instructions</h2>

                    <ol class="instruction-list">

                        ${recipe.instructions.map(function (instruction) {

                            return `<li>${instruction}</li>`;

                        }).join("")}

                    </ol>

                </section>
                <section class="cooking-tips">

                     <h2>Cooking tips</h2>

                     <p>
                          Prepare all your ingredients before you begin.
                    </p>

                     <div id="extra-tips" hidden>

                    <p>
                         Read through the entire recipe before cooking.
                         Measure your ingredients in advance and
                         taste as you go.
                     </p>

                     <p>
                         Adjust the seasoning to your preference
                        and enjoy your freshly prepared meal.
                    </p>

                     </div>

                    <button type="button"
                         id="read-more"
                         class="secondary-button"
                         aria-expanded="false"
                         aria-controls="extra-tips">
                        Read more
                     </button>

</section>

            </div>

        `;

        // Synchronize the Save button
        updateSavedRecipes();

    } else {

        recipeDetail.innerHTML = `
            <section class="recipe-not-found">
                <h1>Recipe not found</h1>
                <p>Sorry, we couldn't find this recipe.</p>
                <a href="index.html#recipes" class="primary-button">
                    Browse Recipes
                </a>
            </section>
        `;

    }

}

// Open saved recipes from other pages

if (savedButton && !recipeGrid) {

    savedButton.addEventListener("click", function () {

        window.location.href = "index.html?saved=true#recipes";

    });

}

// Automatically show saved recipes when requested

if (recipeGrid && savedButton) {

    const pageParams = new URLSearchParams(window.location.search);

    if (pageParams.get("saved") === "true") {

        showingSavedOnly = true;

        savedButton.classList.add("filter-active");

        savedButton.setAttribute("aria-pressed", "true");

        filterSavedRecipes();

    }

}

// =================================
// CONTACT FORM VALIDATION
// =================================

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    const nameInput = document.querySelector("#full-name");
    const emailInput = document.querySelector("#email");
    const subjectInput = document.querySelector("#subject");
    const messageInput = document.querySelector("#message");
    const successMessage = document.querySelector("#form-success");

    // Display or remove a validation error
    function validateField(field, isValid) {

        field.classList.toggle("is-invalid", !isValid);

        field.setAttribute("aria-invalid", !isValid);

        return isValid;

    }

    // Validate the form when submitted
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        successMessage.hidden = true;

        const nameValid = validateField(
            nameInput,
            nameInput.value.trim().length > 0
        );

        const emailValid = validateField(
            emailInput,
            emailInput.value.trim() !== "" &&
            emailInput.validity.valid
        );

        const subjectValid = validateField(
            subjectInput,
            subjectInput.value !== ""
        );

        const messageValid = validateField(
            messageInput,
            messageInput.value.trim().length >= 10
        );

        // Stop submission if any field is invalid
        if (!nameValid || !emailValid ||
            !subjectValid || !messageValid) {

            const firstInvalid = contactForm.querySelector(".is-invalid");

            if (firstInvalid) {
                firstInvalid.focus();
            }

            return;

        }

        // Display confirmation
        successMessage.textContent =
            "Thank you, " + nameInput.value.trim() +
            "! Your form was completed successfully. " +
            "This is a demo, so no message was sent.";

        successMessage.hidden = false;

        // Clear the form
        contactForm.reset();

        contactForm.querySelectorAll(".form-control, .form-select")
            .forEach(function (field) {

                field.classList.remove("is-invalid");

                field.removeAttribute("aria-invalid");

            });

    });

    // Revalidate fields as the user corrects them
    contactForm.addEventListener("input", function (event) {

        const field = event.target;

        successMessage.hidden = true;

        if (!field.classList.contains("is-invalid")) {
            return;
        }

        if (field === nameInput) {
            validateField(field, field.value.trim().length > 0);
        }

        if (field === emailInput) {
            validateField(field,
                field.value.trim() !== "" && field.validity.valid);
        }

        if (field === subjectInput) {
            validateField(field, field.value !== "");
        }

        if (field === messageInput) {
            validateField(field, field.value.trim().length >= 10);
        }

    });

}

// =================================
// LIVE CHARACTER COUNTER
// =================================

const messageField = document.querySelector("#message");
const characterCount = document.querySelector("#character-count");

if (messageField && characterCount) {

    // Update the number of characters entered
    function updateCharacterCount() {

        const count = messageField.value.length;

        characterCount.textContent =
            count + " / 500 characters";

        characterCount.classList.toggle(
            "limit-reached",
            count >= 500
        );

    }

    messageField.addEventListener(
        "input",
        updateCharacterCount
    );

    messageField.form.addEventListener("reset", function () {

        characterCount.textContent = "0 / 500 characters";

        characterCount.classList.remove("limit-reached");

    });

    updateCharacterCount();

}

// =================================
// READ MORE / SHOW LESS
// =================================

const readMoreButton = document.querySelector("#read-more");
const extraTips = document.querySelector("#extra-tips");

if (readMoreButton && extraTips) {

    // Toggle the additional cooking tips
    readMoreButton.addEventListener("click", function () {

        const isExpanded =
            readMoreButton.getAttribute("aria-expanded") === "true";

        extraTips.hidden = isExpanded;

        readMoreButton.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        readMoreButton.textContent =
            isExpanded ? "Read more" : "Show less";

    });

}

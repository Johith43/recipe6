const RecipeApp = (() => {

    // -----------------------
    // DATA
    // -----------------------

    const recipes = [
        {
            id: 1,
            title: "Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "Creamy Italian pasta.",
            ingredients: ["Spaghetti", "Eggs", "Cheese", "Bacon", "Pepper"],
            steps: ["Boil water", "Cook pasta", "Prepare sauce", "Mix everything"]
        },
        {
            id: 2,
            title: "Chicken Curry",
            time: 45,
            difficulty: "medium",
            description: "Spicy chicken curry.",
            ingredients: ["Chicken", "Onion", "Tomato", "Spices"],
            steps: ["Cut chicken", "Cook onions", "Add spices", "Simmer"]
        },
        {
            id: 3,
            title: "Chocolate Cake",
            time: 60,
            difficulty: "hard",
            description: "Rich chocolate cake.",
            ingredients: ["Flour", "Cocoa", "Eggs", "Sugar"],
            steps: ["Preheat oven", "Mix ingredients", "Bake", "Cool"]
        }
    ];

    // -----------------------
    // STATE
    // -----------------------

    let currentFilter = "all";
    let currentSort = "none";
    let searchQuery = "";
    let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];

    let debounceTimer;

    // -----------------------
    // DOM
    // -----------------------

    const recipeContainer = document.querySelector("#recipe-container");
    const searchInput = document.querySelector("#search-input");
    const clearSearchBtn = document.querySelector("#clear-search");
    const recipeCounter = document.querySelector("#recipe-counter");

    // -----------------------
    // CREATE CARD
    // -----------------------

    const createRecipeCard = (recipe) => `
        <div class="recipe-card">
            <h3>${recipe.title}</h3>
            <button 
                class="favorite-btn ${favorites.includes(recipe.id) ? "active" : ""}"
                data-recipe-id="${recipe.id}">
                ❤️
            </button>

            <p>⏱ ${recipe.time} min</p>
            <p>Difficulty: ${recipe.difficulty}</p>
            <p>${recipe.description}</p>
        </div>
    `;

    const renderRecipes = (data) => {
        recipeContainer.innerHTML = data.map(createRecipeCard).join("");
    };

    // -----------------------
    // SEARCH FILTER
    // -----------------------

    const applySearch = (data, query) => {
        if (!query) return data;

        const lowerQuery = query.toLowerCase().trim();

        return data.filter(recipe => {
            const titleMatch = recipe.title.toLowerCase().includes(lowerQuery);

            const ingredientMatch = recipe.ingredients.some(ingredient =>
                ingredient.toLowerCase().includes(lowerQuery)
            );

            const descriptionMatch =
                recipe.description.toLowerCase().includes(lowerQuery);

            return titleMatch || ingredientMatch || descriptionMatch;
        });
    };

    // -----------------------
    // FAVORITES FILTER
    // -----------------------

    const applyFavoritesFilter = (data) =>
        data.filter(recipe => favorites.includes(recipe.id));

    // -----------------------
    // NORMAL FILTER
    // -----------------------

    const applyFilter = (data, filter) => {
        switch (filter) {
            case "easy":
                return data.filter(r => r.difficulty === "easy");
            case "medium":
                return data.filter(r => r.difficulty === "medium");
            case "hard":
                return data.filter(r => r.difficulty === "hard");
            case "quick":
                return data.filter(r => r.time < 30);
            case "favorites":
                return applyFavoritesFilter(data);
            default:
                return data;
        }
    };

    // -----------------------
    // SORT
    // -----------------------

    const applySort = (data, sort) => {
        const copied = [...data];

        switch (sort) {
            case "name":
                return copied.sort((a, b) => a.title.localeCompare(b.title));
            case "time":
                return copied.sort((a, b) => a.time - b.time);
            default:
                return copied;
        }
    };

    // -----------------------
    // COUNTER
    // -----------------------

    const updateCounter = (shown, total) => {
        recipeCounter.textContent = `Showing ${shown} of ${total} recipes`;
    };

    // -----------------------
    // UPDATE DISPLAY
    // -----------------------

    const updateDisplay = () => {
        let result = recipes;

        result = applySearch(result, searchQuery);
        result = applyFilter(result, currentFilter);
        result = applySort(result, currentSort);

        updateCounter(result.length, recipes.length);
        renderRecipes(result);
    };

    // -----------------------
    // FAVORITES MANAGEMENT
    // -----------------------

    const saveFavorites = () => {
        localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
    };

    const toggleFavorite = (id) => {
        if (favorites.includes(id)) {
            favorites = favorites.filter(favId => favId !== id);
        } else {
            favorites.push(id);
        }

        saveFavorites();
        updateDisplay();
    };

    // -----------------------
    // EVENT HANDLERS
    // -----------------------

    const handleSearch = () => {
        clearTimeout(debounceTimer);

        debounceTimer = setTimeout(() => {
            searchQuery = searchInput.value;
            updateDisplay();
        }, 300);

        clearSearchBtn.style.display =
            searchInput.value.length > 0 ? "inline-block" : "none";
    };

    const handleClearSearch = () => {
        searchInput.value = "";
        searchQuery = "";
        clearSearchBtn.style.display = "none";
        updateDisplay();
    };

    const handleClick = (e) => {
        const filter = e.target.dataset.filter;
        const sort = e.target.dataset.sort;
        const favId = e.target.dataset.recipeId;

        if (filter) {
            currentFilter = filter;
            updateDisplay();
        }

        if (sort) {
            currentSort = sort;
            updateDisplay();
        }

        if (favId) {
            toggleFavorite(Number(favId));
        }
    };

    // -----------------------
    // INIT
    // -----------------------

    const init = () => {
        document.querySelector(".controls")
            .addEventListener("click", handleClick);

        recipeContainer.addEventListener("click", handleClick);

        searchInput.addEventListener("input", handleSearch);
        clearSearchBtn.addEventListener("click", handleClearSearch);

        updateDisplay();

        console.log("RecipeApp Part 4 Ready 🚀");
    };

    return { init };

})();

document.addEventListener("DOMContentLoaded", RecipeApp.init);

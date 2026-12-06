
// The Daily Dish - Recipe Data

const recipes = [
    {
        id: 1,
        title: "Avocado Toast",
        category: "Breakfast",
        image: "images/avocado-toast.webp",
        alt: "Avocado toast topped with poached eggs",
        description: "Creamy avocado on crispy sourdough for a fresh and easy breakfast.",
        time: 10,
        servings: 2,
        ingredients: [
            "2 slices of sourdough bread",
            "1 ripe avocado",
            "2 eggs",
            "1 tsp lemon juice",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Toast the sourdough bread until golden.",
            "Mash the avocado with lemon juice, salt and pepper.",
            "Poach the eggs until cooked to your preference.",
            "Spread the avocado onto the toast.",
            "Top with the eggs and serve."
        ]
    },
    {
        id: 2,
        title: "Blueberry Pancakes",
        category: "Breakfast",
        image: "images/blueberry-pancakes.webp",
        alt: "Stack of blueberry pancakes with maple syrup",
        description: "Fluffy pancakes filled with juicy blueberries and topped with maple syrup.",
        time: 20,
        servings: 2,
        ingredients: [
            "1 cup all-purpose flour",
            "1 tbsp sugar",
            "2 tsp baking powder",
            "3/4 cup milk",
            "1 egg",
            "1/2 cup blueberries",
            "Maple syrup"
        ],
        instructions: [
            "Mix the flour, sugar and baking powder.",
            "Whisk in the milk and egg.",
            "Gently fold in the blueberries.",
            "Pour small portions of batter into a heated pan.",
            "Cook until golden on both sides.",
            "Serve with maple syrup."
        ]
    },
    {
        id: 3,
        title: "Creamy Garlic Pasta",
        category: "Lunch",
        image: "images/garlic-pasta.webp",
        alt: "Creamy garlic pasta garnished with fresh basil",
        description: "A comforting pasta tossed in a rich garlic and parmesan sauce.",
        time: 25,
        servings: 1,
        ingredients: [
            "100 g pasta",
            "2 cloves garlic",
            "1 tbsp butter",
            "1/2 cup heavy cream",
            "1/4 cup parmesan cheese",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Cook the pasta according to the package instructions.",
            "Melt the butter in a pan.",
            "Add minced garlic and cook until fragrant.",
            "Stir in the cream and parmesan.",
            "Add the cooked pasta and toss until coated.",
            "Season and serve warm."
        ]
    },
    {
        id: 4,
        title: "Mediterranean Bowl",
        category: "Lunch",
        image: "images/mediterranean-bowl.webp",
        alt: "Mediterranean quinoa bowl with vegetables and feta",
        description: "A colourful quinoa bowl with fresh vegetables, olives and feta.",
        time: 20,
        servings: 2,
        ingredients: [
            "1/2 cup dry quinoa",
            "1 cucumber",
            "1 cup cherry tomatoes",
            "1/2 cup feta cheese",
            "1/4 cup olives",
            "2 tbsp olive oil",
            "1 tbsp lemon juice"
        ],
        instructions: [
            "Cook the quinoa according to the package instructions.",
            "Chop the cucumber and tomatoes.",
            "Combine the quinoa, vegetables, olives and feta.",
            "Mix the olive oil and lemon juice.",
            "Pour the dressing over the bowl and serve."
        ]
    },
    {
        id: 5,
        title: "Honey Garlic Salmon",
        category: "Dinner",
        image: "images/honey-garlic-salmon.webp",
        alt: "Honey garlic glazed salmon served over rice",
        description: "Tender salmon coated in a sweet and savoury honey garlic glaze.",
        time: 30,
        servings: 2,
        ingredients: [
            "2 salmon fillets",
            "2 tbsp honey",
            "2 tbsp soy sauce",
            "3 cloves garlic",
            "1 tbsp olive oil",
            "1 cup cooked rice"
        ],
        instructions: [
            "Mix the honey, soy sauce and minced garlic.",
            "Heat olive oil in a pan.",
            "Add the salmon and cook on both sides.",
            "Pour the honey garlic sauce over the salmon.",
            "Cook until the salmon reaches 70°C internally.",
            "Serve over warm rice."
        ]
    },
    {
        id: 6,
        title: "Chicken Tacos",
        category: "Dinner",
        image: "images/chicken-tacos.webp",
        alt: "Chicken tacos with fresh vegetables and lime",
        description: "Crispy chicken with fresh vegetables and creamy avocado in soft tortillas.",
        time: 30,
        servings: 2,
        ingredients: [
            "2 chicken breasts",
            "4 small tortillas",
            "1 avocado",
            "1 tomato",
            "1 cup shredded lettuce",
            "1 tbsp taco seasoning",
            "1 lime"
        ],
        instructions: [
            "Season the chicken with taco seasoning.",
            "Cook the chicken until it reaches 74°C internally.",
            "Slice the cooked chicken into strips.",
            "Warm the tortillas.",
            "Fill with chicken, vegetables and avocado.",
            "Finish with fresh lime juice."
        ]
    },
    {
        id: 7,
        title: "Chocolate Chip Cookies",
        category: "Dessert",
        image: "images/chocolate-chip-cookies.webp",
        alt: "Freshly baked chocolate chip cookies",
        description: "Golden cookies with soft centres and delicious chocolate chips.",
        time: 25,
        servings: 6,
        ingredients: [
            "1 cup all-purpose flour",
            "1/2 cup softened butter",
            "1/2 cup brown sugar",
            "1 egg",
            "1/2 tsp baking soda",
            "1/2 cup chocolate chips"
        ],
        instructions: [
            "Preheat the oven to 350°F (175°C).",
            "Cream together the butter and sugar.",
            "Mix in the egg.",
            "Add the flour and baking soda.",
            "Fold in the chocolate chips.",
            "Scoop onto a baking tray.",
            "Bake for 10 to 12 minutes."
        ]
    },
    {
        id: 8,
        title: "Strawberry Smoothie",
        category: "Drink",
        image: "images/strawberry-smoothie.webp",
        alt: "Pink strawberry smoothie in a glass",
        description: "A refreshing blend of strawberries and bananas.",
        time: 5,
        servings: 1,
        ingredients: [
            "1 cup strawberries",
            "1 banana",
            "1/2 cup milk",
            "1/4 cup yogurt",
            "1 tsp honey"
        ],
        instructions: [
            "Wash the strawberries and peel the banana.",
            "Add all ingredients to a blender.",
            "Blend until smooth.",
            "Pour into a glass and enjoy."
        ]
    }
];

var recipes = [
  {
    id: 1,
    name: "Creamy Spaghetti Carbonara",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=1000&auto=format&fit=crop",
    emoji: "🍝",
    color: "#f4d58d",
    rating: 4.8,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    category: "Italian",
    description: "Classic creamy pasta with eggs, cheese, and pancetta.",
    ingredients: ["spaghetti", "eggs", "pecorino", "pancetta", "garlic"],
    instructions: ["Boil pasta", "Cook pancetta", "Mix eggs & cheese", "Combine all"],
    tips: [
      "Use room temp eggs",
      "Take the pan off the heat before adding the egg mixture",
      "Save a cup of pasta water to loosen the sauce",
      "Freshly grate the pecorino for a smoother sauce",
    ],
    nutrition: { calories: "650 kcal", protein: "25g", carbs: "70g", fat: "28g" },
  },
  {
    id: 2,
    name: "Chicken Tikka Masala",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSYmHe5BG-hixuxxcEZfpIaqPIcnf3SPxInD__bG0ATsG1ZZE6V4KTUByazrUmkHBcgtcCyaf-IuE1iKl8",
    emoji: "🍛",
    color: "#f2a65a",
    rating: 4.7,
    prepTime: "25 min",
    cookTime: "35 min",
    servings: "4 people",
    category: "Indian",
    description: "Tender grilled chicken in a spiced tomato cream sauce.",
    ingredients: ["chicken breast", "yogurt", "tomato puree", "cream", "garam masala", "onion"],
    instructions: ["Marinate chicken in yogurt and spices", "Grill or pan-sear chicken", "Simmer sauce with tomato and cream", "Add chicken and cook 10 min"],
    tips: [
      "Marinate overnight for best flavor",
      "Char the chicken well for a smoky taste",
      "Add the cream at the end so it doesn't split",
      "Finish with a pinch of dried fenugreek leaves",
    ],
    nutrition: { calories: "520 kcal", protein: "38g", carbs: "22g", fat: "30g" },
  },
  {
    id: 3,
    name: "Veggie Tacos",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcR6x4urfdMGjz1AGyRBiPW2e-7KJhobBoKUTCKleQkEKrFI0gRumVPGtLSv5p-EDMrXYEVr8kQgOvMKmkE",
    emoji: "🌮",
    color: "#9ad27a",
    rating: 4.5,
    prepTime: "15 min",
    cookTime: "10 min",
    servings: "3 people",
    category: "Mexican",
    description: "Quick tacos packed with peppers, beans, and fresh lime.",
    ingredients: ["tortillas", "black beans", "bell pepper", "avocado", "lime", "cilantro"],
    instructions: ["Sauté peppers", "Warm beans and tortillas", "Assemble tacos", "Top with avocado and lime"],
    tips: [
      "Char the tortillas over a flame",
      "Season the beans with cumin and a little chili",
      "Add avocado last so it stays fresh",
      "Squeeze extra lime for a bright taste",
    ],
    nutrition: { calories: "380 kcal", protein: "12g", carbs: "52g", fat: "14g" },
  },
  {
    id: 4,
    name: "Greek Salad",
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTGfesSdiEQw2cfMXrWTeW1DWQutEM4FMtcc5asAeMA2RHLO-3ibu9tmC9WKIEn60Cind-qfduBJRGpD_0",
    emoji: "🥗",
    color: "#8fd1b0",
    rating: 4.6,
    prepTime: "10 min",
    cookTime: "0 min",
    servings: "2 people",
    category: "Greek",
    description: "Crisp cucumber, tomato, olives, and feta with olive oil.",
    ingredients: ["cucumber", "tomatoes", "red onion", "olives", "feta", "olive oil", "oregano"],
    instructions: ["Chop vegetables", "Add olives and feta", "Dress with oil and oregano"],
    tips: [
      "Use ripe, in-season tomatoes",
      "Serve feta in a block on top instead of crumbling it",
      "Use good extra virgin olive oil",
      "Soak the sliced onion in cold water to mellow it",
    ],
    nutrition: { calories: "290 kcal", protein: "9g", carbs: "14g", fat: "23g" },
  },
  {
    id: 5,
    name: "Fluffy Pancakes",
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQLv0B8LqFoyPq0VEUgUcmJ6LyPRuA-oAtgaxlV2rQ-5po0QqY6JSNBpSmPimhrv1gQiUB3QHpsWChkb3I",
    emoji: "🥞",
    color: "#f7c59f",
    rating: 4.9,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "4 people",
    category: "Breakfast",
    description: "Light, golden pancakes perfect for a lazy morning.",
    ingredients: ["flour", "milk", "eggs", "baking powder", "sugar", "butter"],
    instructions: ["Whisk dry ingredients", "Mix in milk, eggs, and melted butter", "Cook on a medium griddle until bubbly", "Flip and cook until golden"],
    tips: [
      "Don't overmix the batter",
      "Rest it 5 minutes",
      "Flip only when bubbles form on the surface",
      "Keep finished pancakes warm in a low oven",
    ],
    nutrition: { calories: "340 kcal", protein: "9g", carbs: "48g", fat: "12g" },
  },
  {
    id: 6,
    name: "Egyptian Koshari",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQMcAGftiENJLQz51W3bEdnRZZPbZFziukOlkYTuCycdGh1Xff2b8nA2uQvRyT-QLlgfp9Xi7lV0ZxnKn8",
    emoji: "🍚",
    color: "#e8b4b8",
    rating: 4.8,
    prepTime: "20 min",
    cookTime: "40 min",
    servings: "6 people",
    category: "Egyptian",
    description: "Rice, lentils, pasta, and chickpeas with spicy tomato sauce.",
    ingredients: ["rice", "brown lentils", "macaroni", "chickpeas", "tomato sauce", "fried onions", "garlic", "vinegar"],
    instructions: ["Cook lentils, rice, and pasta separately", "Make a garlicky tomato sauce", "Layer the grains and chickpeas", "Top with sauce and crispy onions"],
    tips: [
      "Add a splash of garlic vinegar",
      "Fry the onions slowly until deep golden and crispy",
      "Cook each component separately so they stay distinct",
      "Add a little cumin to the lentils",
    ],
    nutrition: { calories: "590 kcal", protein: "18g", carbs: "96g", fat: "13g" },
  },
  {
    id: 7,
    name: "Margherita Pizza",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSZcxznWi7CJyiThj4QUtI4xrScmyAVQf-ChKtf5PdNcN2xT90XLguBW4-6Wy4-dsfPqN3sxlUZv35tQnI",
    emoji: "🍕",
    color: "#f28b82",
    rating: 4.7,
    prepTime: "20 min",
    cookTime: "12 min",
    servings: "2 people",
    category: "Italian",
    description: "Thin crust pizza with tomato, mozzarella, and fresh basil.",
    ingredients: ["pizza dough", "tomato sauce", "mozzarella", "fresh basil", "olive oil"],
    instructions: ["Preheat oven to the highest setting", "Stretch the dough", "Add sauce and mozzarella", "Bake until bubbly, then add basil"],
    tips: [
      "Use a preheated baking stone or tray",
      "Don't overload the pizza with toppings",
      "Tear the mozzarella and pat it dry first",
      "Add basil after baking so it stays fresh",
    ],
    nutrition: { calories: "720 kcal", protein: "30g", carbs: "88g", fat: "26g" },
  },
  {
    id: 8,
    name: "Classic Beef Burger",
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTFtAUnZZIhJXBo2jx6Na0wOjZpGh5WjLn1OJipZVrzKrbVAcDelYSR3__7x9OK0pvHYKe0Cy0QwLTZBxw",
    emoji: "🍔",
    color: "#e0a458",
    rating: 4.6,
    prepTime: "15 min",
    cookTime: "10 min",
    servings: "4 people",
    category: "American",
    description: "Juicy beef patty with cheese, lettuce, and tomato in a soft bun.",
    ingredients: ["ground beef", "burger buns", "cheddar", "lettuce", "tomato", "onion", "pickles"],
    instructions: ["Shape beef into patties", "Season with salt and pepper", "Grill 4 min per side", "Melt cheese on top and assemble"],
    tips: [
      "Don't press the patty while cooking",
      "Use beef with about 20% fat for juicy results",
      "Make a small dimple in the center so patties stay flat",
      "Toast the buns for extra crunch",
    ],
    nutrition: { calories: "680 kcal", protein: "36g", carbs: "42g", fat: "38g" },
  },
  {
    id: 9,
    name: "Salmon Sushi Bowl",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRgH4FcED9BzJ5jfGkS2NNld_zthlaM0iv0bYqQAxjk7jwx32AcOvRE2TibMpQxYf3GbBE-8IbCvTfqo24",
    emoji: "🍣",
    color: "#ffb4a2",
    rating: 4.7,
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "2 people",
    category: "Japanese",
    description: "Sushi rice topped with salmon, avocado, cucumber, and soy.",
    ingredients: ["sushi rice", "fresh salmon", "avocado", "cucumber", "soy sauce", "rice vinegar", "nori"],
    instructions: ["Cook rice and season with vinegar", "Slice salmon, avocado, and cucumber", "Arrange over rice", "Drizzle with soy sauce and add nori"],
    tips: [
      "Use sushi-grade salmon",
      "Rinse the rice until the water runs clear",
      "Slice the salmon with a sharp, wet knife",
      "Add sesame seeds and pickled ginger for extra flavor",
    ],
    nutrition: { calories: "540 kcal", protein: "28g", carbs: "62g", fat: "19g" },
  },
  {
    id: 10,
    name: "Chicken Caesar Salad",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSlW-8iJQoFPgkLiNDidCkynS-TUs0PEGzcXwWOL_zxTWudISEDpXEKJGM_3mp0TZJkBaWi7rRoT6ITa0U",
    emoji: "🥬",
    color: "#a7d676",
    rating: 4.4,
    prepTime: "15 min",
    cookTime: "12 min",
    servings: "2 people",
    category: "Salad",
    description: "Crisp romaine with grilled chicken, parmesan, and croutons.",
    ingredients: ["romaine lettuce", "chicken breast", "parmesan", "croutons", "caesar dressing"],
    instructions: ["Grill the chicken and slice it", "Chop the lettuce", "Toss with dressing", "Top with chicken, parmesan, and croutons"],
    tips: [
      "Add a squeeze of lemon",
      "Dry the lettuce well so the dressing sticks",
      "Let the chicken rest before slicing",
      "Make homemade croutons with olive oil and garlic",
    ],
    nutrition: { calories: "430 kcal", protein: "35g", carbs: "20g", fat: "24g" },
  },
  {
    id: 11,
    name: "Shakshuka",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSvFGRn1vELtYlIlXJsNOc2jRZPRNY6pQzdOqLrnZIWVZltaroADW4-BD_XPmLgUSItMKovuvgTXLjL5-M",
    emoji: "🍳",
    color: "#f4845f",
    rating: 4.8,
    prepTime: "10 min",
    cookTime: "25 min",
    servings: "3 people",
    category: "Middle Eastern",
    description: "Eggs poached in a spicy tomato and pepper sauce.",
    ingredients: ["eggs", "tomatoes", "bell pepper", "onion", "garlic", "cumin", "paprika"],
    instructions: ["Sauté onion, pepper, and garlic", "Add tomatoes and spices and simmer", "Make wells and crack in the eggs", "Cover and cook until set"],
    tips: [
      "Serve with warm bread",
      "Let the sauce thicken before adding the eggs",
      "Cook the eggs on low heat so the yolks stay runny",
      "Top with feta and fresh parsley",
    ],
    nutrition: { calories: "310 kcal", protein: "16g", carbs: "20g", fat: "18g" },
  },
  {
    id: 12,
    name: "Falafel Wrap",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQX1lalWZ-rlNmOUQP3sA4Kytj6zcpeeoOuZVXCJa_gkLZT1aHbF2dzsEaNqLydRvaorGmBiY6gTWL4LNU",
    emoji: "🌯",
    color: "#c9b458",
    rating: 4.5,
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "4 people",
    category: "Middle Eastern",
    description: "Crispy chickpea falafel in a wrap with tahini sauce.",
    ingredients: ["chickpeas", "parsley", "garlic", "cumin", "flatbread", "tahini", "tomato", "cucumber"],
    instructions: ["Blend chickpeas, herbs, and spices", "Shape into balls", "Fry until golden", "Wrap with vegetables and tahini"],
    tips: [
      "Use soaked, not canned, chickpeas for crispness",
      "Chill the mixture for 30 minutes before shaping",
      "Fry at a steady medium-high heat",
      "Add pickled turnips for a tangy crunch",
    ],
    nutrition: { calories: "480 kcal", protein: "15g", carbs: "58g", fat: "21g" },
  },
  {
    id: 13,
    name: "Chicken Ramen",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQXLeaSpGdDW5v1WmxM6nI9U1aOE0lavmhzAbJJXl9QpeM57lwuZZ1VTFnZzcE4WVDFNYOTXgr_4SfhzXo",
    emoji: "🍜",
    color: "#f6c177",
    rating: 4.7,
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "2 people",
    category: "Japanese",
    description: "Warm noodle soup with chicken, egg, and green onions.",
    ingredients: ["ramen noodles", "chicken broth", "soy sauce", "boiled eggs", "chicken", "green onions", "ginger"],
    instructions: ["Simmer broth with ginger and soy", "Cook noodles separately", "Slice chicken and halve the eggs", "Assemble the bowl"],
    tips: [
      "Marinate the eggs in soy for extra flavor",
      "Cook noodles separately so the broth stays clear",
      "Serve immediately so the noodles don't get soggy",
      "Add a drizzle of sesame oil at the end",
    ],
    nutrition: { calories: "560 kcal", protein: "32g", carbs: "64g", fat: "17g" },
  },
  {
    id: 14,
    name: "Beef Stir Fry",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQuQf3F49kN7r8Ic7LSdhJeQ0wNvpBzCC7P_A6jePtYTjY0KRmlf0UwB69FBpvJ7KKSPrG8V1LrDJrNsY4",
    emoji: "🥘",
    color: "#d98c5f",
    rating: 4.5,
    prepTime: "15 min",
    cookTime: "10 min",
    servings: "3 people",
    category: "Asian",
    description: "Quick beef and vegetables in a savory garlic soy sauce.",
    ingredients: ["beef strips", "broccoli", "carrots", "soy sauce", "garlic", "ginger", "sesame oil"],
    instructions: ["Slice beef thinly", "Stir fry beef on high heat", "Add vegetables and sauce", "Serve over rice"],
    tips: [
      "Keep the pan very hot",
      "Slice the beef against the grain for tenderness",
      "Don't crowd the pan, cook in batches",
      "Have all ingredients prepped before you start",
    ],
    nutrition: { calories: "450 kcal", protein: "34g", carbs: "28g", fat: "22g" },
  },
  {
    id: 15,
    name: "Red Lentil Soup",
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcT4-RVcaY9MW-R20cDOrkTiQ0ZjPd6pjgTn2Jp_yB07Uw5LNtnTtQslDsPCIVuzz5zUBV9tBsI-eMJ263A",
    emoji: "🍲",
    color: "#e9a35b",
    rating: 4.6,
    prepTime: "10 min",
    cookTime: "30 min",
    servings: "4 people",
    category: "Soup",
    description: "Smooth, warming soup with red lentils, carrots, and cumin.",
    ingredients: ["red lentils", "carrots", "onion", "garlic", "cumin", "vegetable stock", "lemon"],
    instructions: ["Sauté onion, carrot, and garlic", "Add lentils, cumin, and stock", "Simmer until soft", "Blend and add lemon juice"],
    tips: [
      "Serve with crusty bread",
      "Rinse the lentils before cooking",
      "Add lemon juice at the end for brightness",
      "Top with a drizzle of olive oil and chili flakes",
    ],
    nutrition: { calories: "290 kcal", protein: "16g", carbs: "46g", fat: "5g" },
  },
  {
    id: 16,
    name: "Lemon Grilled Salmon",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQlTE1KG2nimgovhfA55hHo3MqbRDGMazCFrMnhL8Mmnm2turu9MyqRkbRDNIOvbN2SMI9kvg4Eu9AI3LU",
    emoji: "🐟",
    color: "#ff9f8a",
    rating: 4.7,
    prepTime: "10 min",
    cookTime: "12 min",
    servings: "2 people",
    category: "Seafood",
    description: "Salmon fillets grilled with lemon, garlic, and herbs.",
    ingredients: ["salmon fillets", "lemon", "garlic", "olive oil", "dill", "black pepper"],
    instructions: ["Marinate salmon in oil, garlic, and lemon", "Heat the grill or pan", "Cook 5-6 min per side", "Finish with dill"],
    tips: [
      "Don't overcook, salmon should flake easily",
      "Pat the fillets dry for a better sear",
      "Start skin-side down for crispy skin",
      "Don't marinate in lemon for more than 30 minutes",
    ],
    nutrition: { calories: "410 kcal", protein: "36g", carbs: "3g", fat: "28g" },
  },
  {
    id: 17,
    name: "Mushroom Risotto",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSBLNOYmJUWGVpf1rGjwVvB39hSZJS8KoVqrzaIl1cOcBfHPTwaUugq8BgKkKMu2VhMHOp1T2GoHtzMzRE",
    emoji: "🍄",
    color: "#c8b79a",
    rating: 4.6,
    prepTime: "10 min",
    cookTime: "35 min",
    servings: "4 people",
    category: "Italian",
    description: "Creamy arborio rice with sautéed mushrooms and parmesan.",
    ingredients: ["arborio rice", "mushrooms", "onion", "white wine", "vegetable stock", "parmesan", "butter"],
    instructions: ["Sauté mushrooms and set aside", "Toast rice with onion", "Add wine, then stock one ladle at a time", "Stir in mushrooms, butter, and parmesan"],
    tips: [
      "Keep the stock warm while cooking",
      "Use good quality white wine for best flavor",
      "Stir often to release the starch for creaminess",
      "Let it rest 2 minutes before serving",
    ],
    nutrition: { calories: "520 kcal", protein: "14g", carbs: "72g", fat: "18g" },
  },
  {
    id: 18,
    name: "Chicken Shawarma",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSr1TkYokRa7q4d7p9-CgM0vhH0MvxT-3QgAb43PeCCaN5a9l6mR9jhpvSIDXUDtU79qM_eiDy3PLhPzZM",
    emoji: "🥙",
    color: "#e6a15c",
    rating: 4.8,
    prepTime: "20 min",
    cookTime: "25 min",
    servings: "4 people",
    category: "Middle Eastern",
    description: "Spiced marinated chicken served in pita with garlic sauce.",
    ingredients: ["chicken thighs", "pita bread", "yogurt", "garlic", "paprika", "cumin", "turmeric", "pickles"],
    instructions: ["Marinate chicken in yogurt and spices", "Roast or grill until charred", "Slice thinly", "Serve in pita with garlic sauce"],
    tips: [
      "Marinate for at least 2 hours",
      "Use chicken thighs for juicier meat",
      "Cook on high heat to get charred edges",
      "Warm the pita before filling",
    ],
    nutrition: { calories: "560 kcal", protein: "40g", carbs: "44g", fat: "24g" },
  },
  {
    id: 19,
    name: "Avocado Toast with Egg",
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcR6_ue891sD9GCzoE1MwFf7MYX8H3c4AANEsc_RIq1Ry9nmU5XeOzuJqqKMvFqPe6WJcHEhXyMqxPbZJa8",
    emoji: "🥑",
    color: "#b5d99c",
    rating: 4.3,
    prepTime: "5 min",
    cookTime: "5 min",
    servings: "1 person",
    category: "Breakfast",
    description: "Smashed avocado on toasted bread topped with a fried egg.",
    ingredients: ["bread", "avocado", "egg", "lemon", "chili flakes", "salt"],
    instructions: ["Toast the bread", "Smash avocado with lemon and salt", "Fry the egg", "Assemble and add chili flakes"],
    tips: [
      "Use a ripe avocado",
      "Toast the bread until really crisp",
      "Add lemon juice to keep the avocado green",
      "Finish with flaky salt and black pepper",
    ],
    nutrition: { calories: "380 kcal", protein: "13g", carbs: "30g", fat: "24g" },
  },
  {
    id: 20,
    name: "Chocolate Brownies",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSzOUio7zDiysu4k-OwIgePrPEs3nopU69X0ICbJi3SFMg4ZbZ_8MRpG41kgez2NUyXGpCYTuVtDCQul5w",
    emoji: "🍫",
    color: "#a67c6d",
    rating: 4.9,
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "12 pieces",
    category: "Dessert",
    description: "Rich, fudgy brownies with a crackly top.",
    ingredients: ["dark chocolate", "butter", "sugar", "eggs", "flour", "cocoa powder"],
    instructions: ["Melt chocolate and butter", "Whisk in sugar and eggs", "Fold in flour and cocoa", "Bake at 180°C for 25 min"],
    tips: [
      "Let them cool fully before cutting",
      "Don't overbake, the center should be slightly soft",
      "Whisk the eggs and sugar well for a crackly top",
      "Add a pinch of salt to boost the chocolate flavor",
    ],
    nutrition: { calories: "280 kcal", protein: "4g", carbs: "34g", fat: "15g" },
  },
];

var oldValue;
var newValue;
function getRecipe(){
    while(newValue === oldValue){
   newValue = Math.floor(Math.random() * recipes.length);
    }

  oldValue = newValue;
  var meal =recipes[newValue];




  // ================= INGREDIENTS =================

    var ingredientsHTML = "";

    for (let i = 0; i < meal.ingredients.length; i++) {
        ingredientsHTML += `
            <div class="ingredient">
                <span>${i + 1}</span>
                <p>${meal.ingredients[i]}</p>
            </div>
        `;
    }


    // ================= INSTRUCTIONS =================

    var instructionsHTML = "";

    for (let i = 0; i < meal.instructions.length; i++) {
        instructionsHTML += `
            <div class="instruction-item">
                <span>${i + 1}</span>
                <p>${meal.instructions[i]}</p>
            </div>
        `;
    }


    // ================= CHEF'S TIPS =================

    var tipsHTML = "";

    for (let i = 0; i < meal.tips.length; i++) {
        tipsHTML += `
            <div class="tip-item">
                <i class="bi bi-check-circle-fill"></i>
                <p>${meal.tips[i]}</p>
            </div>
        `;
    }


    // ================= NUTRITION =================

    var nutritionHTML = `
        <div class="nutrition-item">
            <div class="nutrition-icon calories">
                <i class="bi bi-fire"></i>
            </div>
            <p>Calories</p>
            <h5>${meal.nutrition.calories}</h5>
        </div>

        <div class="nutrition-item">
            <div class="nutrition-icon protein">
                <i class="bi bi-activity"></i>
            </div>
            <p>Protein</p>
            <h5>${meal.nutrition.protein}</h5>
        </div>

        <div class="nutrition-item">
            <div class="nutrition-icon carbs">
                <i class="bi bi-basket-fill"></i>
            </div>
            <p>Carbohydrates</p>
            <h5>${meal.nutrition.carbs}</h5>
        </div>

        <div class="nutrition-item">
            <div class="nutrition-icon fat">
                <i class="bi bi-droplet-fill"></i>
            </div>
            <p>Fat</p>
            <h5>${meal.nutrition.fat}</h5>
        </div>
    `;

    document.getElementById("meals-section").innerHTML=`
      <section class="main-section" id="meals-section">
    
      <div class="recipe-card row g-0">

        <!-- ================= LEFT SIDE ================= -->
        <div class="col-lg-5 recipe-image">
          <img src="${meal.image}" alt="${meal.name}">

          <div class="rating">
            <i class="bi bi-star-fill"></i>
            <strong>${meal.rating}</strong>
            <span>(356 reviews)</span>
          </div>

          <div class="recipe-stats">
            <div class="stat-item">
              <i class="bi bi-clock-fill orange"></i>
              <p>Prep Time</p>
              <h5>${meal.prepTime}</h5>
            </div>
            <div class="stat-item">
              <i class="bi bi-fire red"></i>
              <p>Cook Time</p>
              <h5>${meal.cookTime}</h5>
            </div>
            <div class="stat-item">
              <i class="bi bi-people-fill blue"></i>
              <p>Servings</p>
              <h5>${meal.servings}</h5>
            </div>
          </div>
        </div>

        <!-- ================= RIGHT SIDE ================= -->
        <div class="col-lg-7 recipe-content">

          <div class="recipe-header">
            <div class="d-flex gap-2 mb-2">
              <span class="badge easy">Easy</span>
              <span class="badge seafood">Seafood</span>
            </div>

            <div class="d-flex justify-content-between align-items-center">
              <div>
                <h1>${meal.name}</h1>
                <p>${meal.description}</p>
              </div>
              <div class="recipe-actions d-flex gap-2">
                <button type="button"><i class="bi bi-bookmark-fill"></i></button>
                <button type="button"><i class="bi bi-share-fill"></i></button>
              </div>
            </div>
          </div>

          <!-- ================= TABS ================= -->
          <ul class="nav nav-tabs recipe-tabs" id="recipeTabs">
            <li class="nav-item">
              <button class="nav-link" data-bs-toggle="tab" data-bs-target="#ingredients" type="button">
                <i class="bi bi-list-check"></i> Ingredients
              </button>
            </li>
            <li class="nav-item">
              <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#instructions" type="button">
                <i class="bi bi-book-half"></i> Instructions
              </button>
            </li>
            <li class="nav-item">
              <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nutrition" type="button">
                <i class="bi bi-pie-chart-fill"></i> Nutrition
              </button>
            </li>
            <li class="nav-item">
              <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tips" type="button">
                <i class="bi bi-lightbulb-fill"></i> Chef's Tips
              </button>
            </li>
          </ul>

          <!-- ================= TAB CONTENT ================= -->
          <div class="tab-content">

            <!-- INGREDIENTS -->
            <div class="tab-pane fade" id="ingredients">
              <div class="ingredients-box">
                 ${ingredientsHTML}
              </div>
            </div>

            <!-- INSTRUCTIONS -->
            <div class="tab-pane fade show active" id="instructions">
              <div class="instructions-box">
                     ${instructionsHTML}
              </div>
            </div>

            <!-- NUTRITION -->
            <div class="tab-pane fade" id="nutrition">
              <div class="nutrition-box">
                ${nutritionHTML}
              </div>
            </div>
            

            <!-- CHEF'S TIPS -->
            <div class="tab-pane fade" id="tips">
              <div class="tips-box">
               ${tipsHTML}
              </div>
            </div>

          </div>

          <!-- ================= BOTTOM BUTTON ================= -->
          <div class="bottom-action">
            <button class="try-btn" type="button" onclick="getRecipe()">
              <i class="bi bi-arrow-repeat"></i> Try Another Recipe
            </button>
          </div>

        </div>
      </div>
   
  </section>
    
    `
    
}
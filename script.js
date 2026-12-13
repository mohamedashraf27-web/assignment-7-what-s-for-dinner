
const meals = [
  {
    name: "Margherita Pizza", description: "Classic Italian pizza with fresh mozzarella and basil",
    level: "Intermediate", cuisine: "Italian", rating: 4.9, reviews: 512, prepTime: 50, cookTime: 10, servings: 2,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900",
    ingredients: ["300g pizza dough", "200g crushed tomatoes", "250g fresh mozzarella", "Fresh basil leaves", "2 tablespoons olive oil", "2 cloves garlic, minced"],
    instructions: ["Let pizza dough come to room temperature and rest for 1 hour.", "Preheat oven to maximum temperature (usually 250°C/480°F).", "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.", "Roll out dough on a floured surface to desired thickness.", "Spread sauce, add mozzarella, and bake for 8-10 minutes."],
    nutrition: { Calories: "580 kcal", Protein: "24g", Carbohydrates: "68g", Fat: "22g", Fiber: "4g", Sodium: "920mg" },
    tips: ["Use a pizza stone for crispier crust", "Don't overload with toppings - less is more", "Add basil after baking to keep it fresh"]
  },
  {
    name: "Chicken Alfredo Pasta", description: "Creamy fettuccine tossed in a rich parmesan sauce",
    level: "Easy", cuisine: "Italian", rating: 4.7, reviews: 389, prepTime: 15, cookTime: 20, servings: 3,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
    ingredients: ["250g fettuccine", "2 chicken breasts", "200ml heavy cream", "100g grated parmesan", "2 tablespoons butter", "3 cloves garlic, minced"],
    instructions: ["Boil the fettuccine in salted water until al dente.", "Season and pan-fry the chicken until golden, then slice.", "Melt butter, sauté garlic, then add cream and simmer.", "Stir in parmesan until the sauce thickens.", "Toss pasta and chicken in the sauce and serve hot."],
    nutrition: { Calories: "720 kcal", Protein: "42g", Carbohydrates: "65g", Fat: "32g", Fiber: "3g", Sodium: "840mg" },
    tips: ["Save a cup of pasta water to loosen the sauce", "Use freshly grated parmesan for a smoother sauce", "Don't let the cream boil hard"]
  },
  {
    name: "Beef Burger", description: "Juicy homemade beef patty with cheese and fresh veggies",
    level: "Easy", cuisine: "American", rating: 4.8, reviews: 441, prepTime: 15, cookTime: 15, servings: 4,
    image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=900",
    ingredients: ["500g ground beef", "4 burger buns", "4 slices cheddar cheese", "1 tomato, sliced", "Lettuce leaves", "1 onion, sliced"],
    instructions: ["Season the beef and shape into 4 patties.", "Heat a skillet or grill over high heat.", "Cook patties 4 minutes per side, adding cheese at the end.", "Toast the buns lightly.", "Assemble with lettuce, tomato, onion, and sauce."],
    nutrition: { Calories: "650 kcal", Protein: "38g", Carbohydrates: "42g", Fat: "36g", Fiber: "3g", Sodium: "780mg" },
    tips: ["Use 80/20 beef for the juiciest patty", "Press a dimple in the center to avoid puffing", "Don't press the patty while cooking"]
  },
  {
    name: "Chicken Shawarma", description: "Spiced marinated chicken wrapped in warm pita with garlic sauce",
    level: "Intermediate", cuisine: "Middle Eastern", rating: 4.9, reviews: 603, prepTime: 60, cookTime: 15, servings: 4,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900",
    ingredients: ["600g chicken thighs", "4 pita breads", "1 cup plain yogurt", "3 cloves garlic, minced", "2 tablespoons shawarma spice", "1 cucumber and 2 tomatoes"],
    instructions: ["Mix yogurt, garlic, spices, and oil to make the marinade.", "Marinate the chicken for at least 1 hour.", "Cook the chicken in a hot pan or oven until charred.", "Slice the chicken thinly.", "Fill pita with chicken, veggies, and garlic sauce."],
    nutrition: { Calories: "540 kcal", Protein: "40g", Carbohydrates: "45g", Fat: "20g", Fiber: "4g", Sodium: "860mg" },
    tips: ["Marinate overnight for the best flavor", "Use thighs, not breasts, to stay juicy", "Warm the pita before wrapping"]
  },
  {
    name: "Greek Salad Bowl", description: "Fresh, crunchy vegetables with feta and olives",
    level: "Easy", cuisine: "Greek", rating: 4.6, reviews: 238, prepTime: 15, cookTime: 0, servings: 2,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900",
    ingredients: ["2 tomatoes, chopped", "1 cucumber, sliced", "1 red onion, sliced", "150g feta cheese", "Handful of kalamata olives", "3 tablespoons olive oil"],
    instructions: ["Chop the tomatoes, cucumber, and onion.", "Combine the vegetables and olives in a bowl.", "Drizzle with olive oil, lemon juice, salt, and oregano.", "Top with feta and serve immediately."],
    nutrition: { Calories: "320 kcal", Protein: "10g", Carbohydrates: "14g", Fat: "26g", Fiber: "4g", Sodium: "710mg" },
    tips: ["Use ripe, in-season tomatoes", "Add the dressing right before serving", "Keep the feta in a block, not crumbled"]
  },
  {
    name: "Caprese Sandwich", description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    level: "Easy", cuisine: "Italian", rating: 4.5, reviews: 189, prepTime: 10, cookTime: 5, servings: 2,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900",
    ingredients: ["4 slices ciabatta bread", "200g fresh mozzarella, sliced", "2 large tomatoes, sliced", "Fresh basil leaves", "3 tablespoons pesto", "2 tablespoons balsamic glaze", "Olive oil", "Salt and pepper"],
    instructions: ["Slice the ciabatta and brush the insides with olive oil.", "Spread pesto on both halves.", "Layer mozzarella, tomatoes, and basil; season with salt and pepper.", "Drizzle with balsamic glaze and close the sandwich.", "Toast on a grill pan for 2-3 minutes per side."],
    nutrition: { Calories: "480 kcal", Protein: "22g", Carbohydrates: "46g", Fat: "24g", Fiber: "3g", Sodium: "690mg" },
    tips: ["Pat tomato slices dry so the bread stays crisp", "Use room-temperature tomatoes for more flavor", "Tear the basil instead of cutting it"]
  }
];
const $ = id => document.getElementById(id);
let current, lastIndex = -1, activeTab = "ingredients";
const tabs = {
  ingredients: m => `<div class="list-box p-4">${m.ingredients.map((x, i) =>
    `<div class="d-flex align-items-center gap-3 py-2"><span class="num rounded-circle d-flex align-items-center justify-content-center">${i + 1}</span>${x}</div>`).join("")}</div>`,
  instructions: m => m.instructions.map((x, i) =>
    `<div class="d-flex align-items-center gap-3 mb-3"><span class="num rounded-4 d-flex align-items-center justify-content-center" style="width:48px;height:48px;font-size:1.2rem">${i + 1}</span>${x}</div>`).join(""),
  nutrition: m => `<div class="row g-3">${Object.entries(m.nutrition).map(([k, v]) =>
    `<div class="col-md-6"><div class="stat p-3 d-flex justify-content-between"><span class="fw-semibold">${k}</span><b>${v}</b></div></div>`).join("")}</div>`,
  tips: m => m.tips.map(x => `<div class="tip p-3 mb-3"><i class="fa-solid fa-circle-check me-2"></i>${x}</div>`).join("")
};
function showTab(name) {
  activeTab = name;
  document.querySelectorAll("#tabs .nav-link").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
  $("tabContent").innerHTML = tabs[name](current);
}
function randomMeal() {
  let i;
  do { i = Math.floor(Math.random() * meals.length); } while (i === lastIndex && meals.length > 1); // never repeat the same meal twice
  lastIndex = i;
  current = meals[i];
  $("mealImage").src = current.image;
  $("mealImage").alt = current.name;
  $("mealName").textContent = current.name;
  $("mealDesc").textContent = current.description;
  $("mealLevel").textContent = current.level;
  $("mealCuisine").textContent = current.cuisine;
  $("mealRating").textContent = current.rating;
  $("mealReviews").textContent = `(${current.reviews} reviews)`;
  $("prepTime").textContent = `${current.prepTime} min`;
  $("cookTime").textContent = `${current.cookTime} min`;
  $("servings").textContent = `${current.servings} ${current.servings === 1 ? "person" : "people"}`;
  $("timeAlert").classList.toggle("d-none", current.prepTime + current.cookTime <= 45);
  showTab("ingredients");
}
document.querySelectorAll("#tabs .nav-link").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));
$("newRecipe").addEventListener("click", randomMeal);
randomMeal();
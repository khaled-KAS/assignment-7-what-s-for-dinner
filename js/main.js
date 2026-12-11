var arrlist = [
 {
  name: "Chicken Stir-Fry",
  description: "Quick and healthy stir-fry with colorful vegetables",
  difficulty: "Easy",
  category: "Asian",
  alert: true,

  ingredients: [
   "300g pizza dough",
   "200g crushed tomatoes",
   "250g fresh mozzarella",
   "Fresh basil leaves",
   "2 tablespoons olive oil",
   "2 cloves garlic, minced",
   "Salt and pepper to taste",
   "Parmesan cheese for topping"
  ],

  instructions: [
   "Let pizza dough come to room temperature and rest for 1 hour.",
   "Preheat oven to maximum temperature (usually 250°C/480°F).",
   "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
   "Roll out dough on a floured surface to desired thickness.",
   "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil."
  ],


  tips: [
   "Use a pizza stone for crispier crust",
   "Don't overload with toppings - less is more",
   "Add basil after baking to keep it fresh",
   "Let dough rest properly for best texture"
  ]
 },

 {
  name: "French Onion Soup",
  description: "Rich beef broth with caramelized onions and melted cheese",
  difficulty: "Intermediate",
  category: "Mediterranean",
  alert: true,

  ingredients: [
   "4 large onions, thinly sliced",
   "4 tablespoons butter",
   "1 liter beef broth",
   "1/2 cup white wine",
   "2 bay leaves",
   "Fresh thyme",
   "Baguette slices",
   "200g Gruyère cheese, grated"
  ],

  instructions: [
   "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
   "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
   "Meanwhile, steam broccoli and carrots until tender-crisp.",
   "Divide rice between bowls.",
   "Top with teriyaki chicken and steamed vegetables.",
   "Garnish with sesame seeds and green onions. Serve hot."

  ],
  tips: [
   "Don't overcook shrimp - they cook very quickly",
   "Use good quality white wine for best flavor",
   "Toss pasta in sauce for maximum flavor absorption",
   "Add extra lemon for bright, fresh taste"
  ]
 },
 {
  name: "Thai Green Curry",
  description: "Vibrant and aromatic curry with vegetables and coconut milk",
  difficulty: "Intermediate",
  category: "Asian",
  alert: false,

  ingredients: [
   "4 large onions, thinly sliced",
   "4 tablespoons butter",
   "1 liter beef broth",
   "1/2 cup white wine",
   "2 bay leaves",
   "Fresh thyme",
   "Baguette slices",
   "Baguette slices",
   "Baguette slices",
   "Baguette slices",
   "Baguette slices",
   "200g Gruyère cheese, grated"
  ],
  instructions: [
   "Let pizza dough come to room temperature and rest for 1 hour.",
   "Preheat oven to maximum temperature (usually 250°C/480°F).",
   "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
   "Roll out dough on a floured surface to desired thickness.",
   "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil."
  ],

  tips: [
   "Adjust spice level by using more or less curry paste",
   "Add vegetables in stages based on cooking time needed",
   "Fresh Thai basil is essential for authentic flavor",
   "Use full-fat coconut milk for richest, creamiest sauce"
  ]
 },
 {
  name: "Mediterranean Quinoa Bowl",
  description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
  difficulty: "Easy",
  category: "Mediterranean",
  alert: true,

  ingredients: [
   "1 cup quinoa",
   "Cherry tomatoes, halved",
   "Cucumber, diced",
   "Red onion, sliced",
   "Kalamata olives",
   "Feta cheese, crumbled",
   "Fresh parsley",
   "Tahini dressing",
  ],
  instructions: [
   "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
   "While quinoa cooks, prepare all vegetables and set aside.",
   "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth",
   "Fluff cooked quinoa with a fork and let cool slightly.",
   "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives."
  ],

  tips: [
   "Rinse quinoa well to remove bitter coating",
   "Let quinoa cool before adding fresh ingredients",
   "Make extra tahini dressing - it keeps well in the fridge",
   "Add grilled chicken or chickpeas for extra protein"
  ]
 }
];

var n = 0;
function change() {
 n = Math.trunc(Math.random() * arrlist.length)
 changehead()
 alerts()
 ingChange()
 instChange()
 tipChange()
}

function changehead() {
 document.getElementById("name").innerHTML = arrlist[n].name
 document.getElementById("difficulty").innerHTML = arrlist[n].difficulty
 document.getElementById("category").innerHTML = arrlist[n].category
 document.getElementById("description").innerHTML = arrlist[n].description
}
changehead()


function alerts() {
 if (arrlist[n].alert == true) {
  document.getElementById("alerts").style.visibility = "visible";
 } else {
  document.getElementById("alerts").style.visibility = "hidden";
 }
}
alerts()


function ingChange() {
 var cartton = ''
 for (var i = 0; i < arrlist[n].ingredients.length; i++) {
  cartton += `
                <div class="ingredient-item m-2 d-flex align-items-center gap-3  text-muted">
                  <span
                    class="item-number p-1 rounded-circle d-flex align-items-center text-white  justify-content-center  ">${i + 1}</span>
                  <p>${arrlist[n].ingredients[i]}</p>
                </div>
  `
 }
 document.getElementById("ingredient").innerHTML = cartton
}
ingChange()



function instChange() {
 var cartton = ''
 for (var i = 0; i < arrlist[n].instructions.length; i++) {
  cartton += `
                <div class="instruction-item d-flex  align-items-center justify-content-start gap-1 my-3">
                  <span
                    class="item-number p-3 d-flex align-items-center justify-content-center text-white rounded-3 me-3">${i + 1}</span>
                  <p class="text-muted">${arrlist[n].instructions[i]}</p>
                </div>
  `
 }
 document.getElementById("instruction").innerHTML = cartton
}
instChange()


function tipChange() {
 var cartton = ''
 for (var i = 0; i < arrlist[n].tips.length; i++) {
  cartton += `
                <div class="tip-item my-2 d-flex align-items-center gap-2 rounded-2">
                  <i
                    class="fas fa-check d-flex justify-content-center align-items-center rounded-circle text-white "></i>
                  <p class="text-muted">${arrlist[n].tips[i]}</p>
                </div>

  `
 }
 document.getElementById("tip").innerHTML = cartton
}
tipChange()


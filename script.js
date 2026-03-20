function parseUserInput(text) {
  // Split by commas to guess ingredients; if there is only one chunk, treat it as a dish idea.
  const raw = text.trim();
  if (!raw) return { type: "empty", idea: "", ingredients: [] };

  const parts = raw
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length >= 2) {
    return { type: "ingredients", idea: "", ingredients: parts };
  }

  return { type: "idea", idea: raw, ingredients: [] };
}

function titleCase(text) {
  return text
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function pickCookingStyle() {
  const styles = [
    { name: "Skillet", time: "20 min", difficulty: "Easy" },
    { name: "Sheet Pan", time: "30 min", difficulty: "Easy" },
    { name: "One-Pot", time: "25 min", difficulty: "Easy" },
    { name: "No-Cook", time: "10 min", difficulty: "Very Easy" },
  ];

  return styles[Math.floor(Math.random() * styles.length)];
}

function makeSampleRecipe(userText) {
  // Placeholder generator: creates a friendly sample recipe from the user's input.
  const parsed = parseUserInput(userText);
  if (parsed.type === "empty") {
    return { error: "Please type ingredients or a dish idea first." };
  }

  const style = pickCookingStyle();

  let title = "";
  let ingredients = [];
  let steps = [];

  if (parsed.type === "ingredients") {
    const main = parsed.ingredients[0];
    title = `${style.name} ${titleCase(main)} Recipe`;

    ingredients = [
      ...parsed.ingredients.map((i) => `1 portion ${i}`),
      "1 tbsp olive oil (or butter)",
      "1/2 tsp salt",
      "1/4 tsp black pepper",
      "Optional: lemon juice or herbs",
    ];

    steps = [
      "Prep: wash/chop anything that needs it. Keep ingredients near the stove.",
      `Heat a pan over medium heat. Add olive oil (or butter).`,
      `Add ${parsed.ingredients.join(", ")}. Cook and stir until heated through.`,
      "Season with salt and pepper. Taste and adjust.",
      "Finish with an optional squeeze of lemon or a sprinkle of herbs. Serve warm.",
    ];
  } else {
    const idea = parsed.idea;
    const ideaTitle = titleCase(idea);
    title = `${ideaTitle} (Quick Sample)`;

    ingredients = [
      "1 main ingredient (protein or veggies)",
      "1 quick carb (rice, pasta, bread, or tortillas)",
      "1 sauce or seasoning (soy sauce, salsa, pesto, etc.)",
      "1-2 add-ins (onion, garlic, spinach, tomatoes)",
      "Salt and pepper",
    ];

    steps = [
      `Decide the vibe: what does "${idea}" taste like (spicy, savory, fresh)?`,
      "Cook your main ingredient until done (or heat it if it's ready-to-eat).",
      "Cook/prepare your carb (or use a ready option like bread or tortillas).",
      "Mix in your sauce/seasoning and add-ins. Stir and taste as you go.",
      "Serve and add a final topping (herbs, cheese, yogurt, or a squeeze of citrus).",
    ];
  }

  return {
    title,
    meta: { style: style.name, time: style.time, difficulty: style.difficulty },
    ingredients,
    steps,
  };
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderRecipe(outputEl, recipe) {
  if (recipe.error) {
    outputEl.innerHTML = `<div class="error">${escapeHtml(recipe.error)}</div>`;
    return;
  }

  const ingredientsHtml = recipe.ingredients
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  const stepsHtml = recipe.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");

  outputEl.innerHTML = `
    <article>
      <h2>${escapeHtml(recipe.title)}</h2>
      <div class="meta">
        <span class="pill">${escapeHtml(recipe.meta.style)}</span>
        <span class="pill">${escapeHtml(recipe.meta.time)}</span>
        <span class="pill">${escapeHtml(recipe.meta.difficulty)}</span>
      </div>

      <h3>Ingredients</h3>
      <ul>${ingredientsHtml}</ul>

      <h3>Instructions</h3>
      <ol>${stepsHtml}</ol>
    </article>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("ideaInput");
  const button = document.getElementById("generateBtn");
  const output = document.getElementById("recipeOutput");

  function generate() {
    const recipe = makeSampleRecipe(input.value);
    renderRecipe(output, recipe);
  }

  button.addEventListener("click", generate);

  // Press Enter in the input to generate too (nice for beginners).
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") generate();
  });
});

// Fridge Raid Breakfast — entry program.
// Writes one complete 10-minute, high-protein student breakfast recipe
// to /output/entry.txt. Deterministic: the same text on every run.
// Pure Node.js stdlib; no network, no external binaries.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `The Fridge-Raid Power Pan — Cheesy Spinach Scramble on Toast

Serves 1 · Ready in 10 minutes · One pan + hob · ~35 g protein per serving

Ingredients
- 3 eggs
- 30 g grated cheddar
- 2 slices bread
- 60 g frozen spinach (a good handful)
- 1 tsp butter or oil
- Salt and black pepper
- Pinch of chilli flakes

Method
1. Crack the eggs into a mug, beat with a fork and season with salt and pepper.
2. Toast the bread in a dry pan over medium heat, 1 minute a side, then set aside.
3. Melt the butter in the same pan. Tip in the frozen spinach and cook 1 minute until wilted and the water has bubbled away, so the eggs stay creamy.
4. Pour in the eggs. Stir slowly with a spatula; when just starting to set, fold in the cheddar and take the pan off the heat while the eggs are still glossy — they finish in the pan's heat.
5. Pile the scramble onto the toast, scatter over the chilli flakes and eat straight away.

Protein per serving: ~35 g (eggs ~18 g, cheddar ~7 g, bread ~8 g, spinach ~2 g).
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);

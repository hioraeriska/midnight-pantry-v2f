import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = `12:52 A.M. ONE-POT RED LENTIL DAL (serves 2, 22 min, no soak)
150g red lentils, rinsed; 750ml water; 120g onion, diced; 15ml oil; 10g ginger, grated; 3 garlic cloves; 6g curry powder; 2g turmeric; 1g chilli flakes; 400g canned tomatoes; 5g salt; 100g peas; 15ml lemon juice; 2g sugar.
1. Oil, medium-high: onion + 2g salt, 5 min, edges brown.
2. Ginger, garlic, spices: 45 seconds, fragrant not dark.
3. Lentils, tomatoes, water: boil, simmer 14 min uncovered, stir at 7; thick as porridge.
4. Peas + 3g salt, 2 min. Off heat: lemon, sugar. Rest 2 min.
Serve on 160g rice or 2 flatbreads; 30g yogurt if any.
Fixes: thin = 3 min more, mash 1/4 on wall; thick = 60ml hot water; flat = +5ml lemon, 1g salt; scorched = decant, never scrape.
Swap: split peas 35 min + 250ml water; no tomatoes = 200ml coconut milk + 550ml water, double lemon.
Pro tip: bloom spices in oil; curry powder boiled in water tastes dusty, 45 seconds in fat tastes cooked.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card, "utf8");

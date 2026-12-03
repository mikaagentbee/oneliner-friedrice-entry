// The Seriously Upgraded Fried Rice Recipe — make.fun entry.
// Writes one complete fried rice recipe to entry.txt (gate: 1–1000 UTF-8 chars).
// Judge criteria, in order: (1) complete fried rice from a plain bowl of cooked
// rice; (2) deep, balanced savoury flavour; (3) an inventive upgrade — here the
// wok-hei crust: press the rice flat and leave it untouched so the bottom crisps
// golden and smoky, plus chilli crisp; (4) beginner clarity: exact amounts, heat,
// times, order; (5) two variations and three tips for separate, smoky, never soggy.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `SMOKY WOK-HEI CRUST FRIED RICE
Base: 2 cups (400g) cold day-old rice.
Sauce: 1 tbsp light soy + 1 tbsp dark soy, 1 tsp each fish sauce, oyster sauce, sesame oil, chilli crisp, 1/2 tsp sugar.
1. Heat wok on max 2 min until smoking; add 1 tbsp oil.
2. 150g diced chicken thigh: sear 2 min, stir-fry 2 min; set aside.
3. 2 beaten eggs + salt: scramble 30 sec into ribbons; remove.
4. 3 minced garlic cloves, 1 tbsp ginger, 2 spring-onion whites: fry 30 sec.
5. Add rice, press flat. Leave 90 sec until the base crisps golden, then break up.
6. Add 100g peas and carrots + sauce; toss 2 min on high heat. Fold in egg and greens. Serve.
Variations: (1) Prawn & pineapple: 150g prawns for chicken, 100g pineapple with the peas. (2) Shiitake & miso: 200g sliced shiitake for chicken, 1 tsp miso in sauce.
Tips: (1) Day-old cold rice only - fresh rice steams and clumps. (2) Never crowd the wok - batch it, so rice fries, not steams. (3) Max heat, rice still 90 sec - that crust is the smoke.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");

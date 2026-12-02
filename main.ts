import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Honey-Butter Crunch Toast

One thick slice of white bread, toasted golden. Spread salted butter while it is still hot so it melts into every crumb. Drizzle honey in slow zigzags, then shower with cinnamon sugar. Finish with a pinch of flaky sea salt — the salty-sweet crunch is the twist that makes 2 a.m. taste like a bakery at dawn.

1. Toast the bread until golden and crisp at the edges.
2. Butter it hot, straight out of the toaster.
3. Drizzle honey, dust cinnamon sugar, add the salt.
4. Eat it standing in the kitchen, still warm. No plates, no fuss.`;

mkdirSync("/output", { recursive: true });
// Gate guard: the sealed scorer only accepts 1-600 characters.
if (recipe.length < 1 || recipe.length > 600) {
  throw new Error(`recipe is ${recipe.length} chars, outside the 1-600 gate`);
}
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);

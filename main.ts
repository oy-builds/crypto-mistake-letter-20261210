import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Hey,

I know how tonight feels. Your stomach drops, your face gets hot, and you keep replaying that one click like if you stare at it long enough, it might undo itself. It won't. I know because I've done the same staring.

You're not an idiot, and this doesn't mean you're bad with money forever. It means your first lesson arrived the expensive way, like it does for most of us.

Here's the one rule I kept from mine: never put in an amount that would steal your sleep. If losing it would ruin your week, it's too big, no matter how sure it feels.

Eat something. Sleep. The shame gets quieter. You get to keep going, just smaller and wiser.

I'm here.
- Me
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter);
console.log(letter.length);

// Four stars, reviewed from floor level: strict on grapes, fair on fries.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "★★★★☆: He drops one grape and retrieves it in 0.8 seconds; the dropped french fry, however, is legally mine. I respect the system.";

if (review.length < 1 || review.length > 199) {
  throw new Error(`the review ran ${review.length} characters; the limit is 199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review);

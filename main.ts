import * as fs from "fs";

const LINE =
  "Stop buying plants. In 2033 your flat has 212 of them and the ficus is now legally your landlord.";

const OUT = "/output/entry.txt";

// Gate: the competition requires a single message under 200 characters.
if (LINE.length >= 200) {
  throw new Error(`line is ${LINE.length} chars, must be under 200`);
}

fs.writeFileSync(OUT, LINE + "\n", "utf8");
fs.chmodSync(OUT, 0o644);

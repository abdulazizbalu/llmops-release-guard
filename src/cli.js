const fs = require("node:fs");
const { validateReleasePlan } = require("./guard");

const file = process.argv[2];
if (!file) {
  console.error("Usage: node src/cli.js <release-plan.json>");
  process.exit(1);
}

const plan = JSON.parse(fs.readFileSync(file, "utf8"));
const result = validateReleasePlan(plan);

console.log(JSON.stringify(result, null, 2));
process.exit(result.status === "ready" ? 0 : 1);


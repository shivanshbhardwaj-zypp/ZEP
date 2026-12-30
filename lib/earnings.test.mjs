import assert from "node:assert";
import { dailyEarning } from "./earnings.js";
assert.equal(dailyEarning(1), 15);
assert.equal(dailyEarning(50), 750);
assert.equal(dailyEarning(51), 770);
assert.equal(dailyEarning(100), 1750);
assert.equal(dailyEarning(101), 1775);
assert.equal(dailyEarning(500), 11750);
console.log("ok");

import assert from "node:assert";
import { ageFrom } from "./age.js";
const today = new Date(2026, 11, 30);
assert.equal(ageFrom("2008-12-30", today), 18); // birthday today
assert.equal(ageFrom("2008-12-31", today), 17); // birthday tomorrow
assert.equal(ageFrom("2008-01-31", today), 18);
assert.equal(ageFrom("2027-01-01", today), -1);
console.log("ok");

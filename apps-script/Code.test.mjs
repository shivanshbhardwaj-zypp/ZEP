// Runs Code.gs against a fake Sheet: npm test
import assert from "node:assert";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const rows = [];
const sheet = {
  getLastRow: () => rows.length,
  appendRow: (r) => rows.push(r),
  createTextFinder: (t) => ({ matchEntireCell: () => ({ findNext: () => rows.flat().find((c) => c === t) ?? null }) }),
};
const ctx = vm.createContext({
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  SpreadsheetApp: { openById: () => ({ getSheetByName: () => sheet }), flush() {} },
  ContentService: { MimeType: {}, createTextOutput: (t) => ({ setMimeType: () => JSON.parse(t) }) },
});
vm.runInContext(readFileSync(new URL("./Code.gs", import.meta.url), "utf8"), ctx);

const good = {
  name: "A", phone: "9000000000", email: "a@b.co", city: "X", age: "30", riders: "Under 25", network: "n",
  experience: "e", investment: "Yes", video: "https://x.co/v", consent: "on", source: "reel1", id: "z1",
};
const post = (over) => ctx.doPost({ parameter: { ...good, ...over } });

assert.deepEqual(post({}), { ok: true });
assert.equal(rows.length, 2); // heading + application
assert.deepEqual(post({}), { ok: true });
assert.equal(rows.length, 2); // same id again: confirmed, not saved twice
assert.deepEqual(post({ id: "z2", phone: "123", video: "javascript:x" }), { ok: false, fields: ["phone", "video"] });
assert.equal(rows.length, 2);
for (const v of ["=1+1", " =1+1", "\t=1+1", "\n+1+1", "@x", "-=1"]) {
  post({ id: "f" + v, name: v });
  assert.match(rows.at(-1)[1], /^[^\s=+\-@]/);
}
post({ id: "z3", zep_ref: "bot" });
assert.equal(rows.at(-1)[12], "SPAM? reel1");
console.log("ok");

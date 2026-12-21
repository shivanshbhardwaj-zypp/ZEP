// Paste into Apps Script (script.google.com, or the Sheet: Extensions → Apps Script). Deploy → New deployment → Web app,
// Execute as: Me, Who has access: Anyone. Copy the /exec URL into NEXT_PUBLIC_SHEET_URL.
const SHEET_ID = "PASTE_SPREADSHEET_ID"; // from the Sheet URL: /spreadsheets/d/<ID>/edit
const FIELDS = ["name", "phone", "email", "city", "age", "riders", "network", "experience", "investment", "video", "consent", "source", "id"];
const RULES = {
  name: /\S/, phone: /^[6-9]\d{9}$/, email: /^\S+@\S+$/, city: /\S/, age: /^(1[89]|[2-6]\d|70)$/, riders: /\S/,
  network: /\S/, experience: /\S/, investment: /\S/, video: /^https:\/\/\S+$/, consent: /^on$/,
};

const reply = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
// Dropping leading = + - @ stops typed text running as a formula, in Sheets and in a CSV opened in Excel.
const clean = (v) => String(v || "").replace(/^[\s=+\-@]+/, "").slice(0, 2000);

// Replies ok:true only once the row is really in the Sheet. The form retries on anything else.
function doPost(e) {
  const p = e.parameter;
  const fields = Object.keys(RULES).filter((f) => !RULES[f].test(p[f] || ""));
  if (fields.length) return reply({ ok: false, fields });

  const lock = LockService.getScriptLock();
  lock.waitLock(30000); // stops two submissions writing the same row
  try {
    const book = SpreadsheetApp.openById(SHEET_ID);
    const sheet = book.getSheetByName("Applications") || book.insertSheet("Applications");
    if (sheet.getLastRow() === 0) sheet.appendRow(["timestamp", ...FIELDS]);
    const id = clean(p.id);
    // A retry after a lost reply carries the same id, so it is not saved twice.
    if (id && sheet.createTextFinder(id).matchEntireCell(true).findNext()) return reply({ ok: true });
    // zep_ref is hidden from people; only bots fill it. Flagged rather than dropped, so no real applicant is lost.
    const source = (p.zep_ref ? "SPAM? " : "") + clean(p.source);
    sheet.appendRow([new Date(), ...FIELDS.map((f) => (f === "source" ? source : clean(p[f])))]);
    SpreadsheetApp.flush();
    return reply({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

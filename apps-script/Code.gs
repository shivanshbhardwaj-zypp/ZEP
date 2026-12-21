// Paste into Apps Script (script.google.com, or the Sheet: Extensions → Apps Script). Deploy → New deployment → Web app,
// Execute as: Me, Who has access: Anyone. Copy the /exec URL into NEXT_PUBLIC_SHEET_URL.
const SHEET_ID = "PASTE_SPREADSHEET_ID"; // from the Sheet URL: /spreadsheets/d/<ID>/edit
const FIELDS = ["name", "phone", "email", "city", "age", "riders", "network", "experience", "investment", "video", "consent", "source"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // stops two submissions writing the same row
  try {
    const book = SpreadsheetApp.openById(SHEET_ID);
    const sheet = book.getSheetByName("Applications")
      || book.insertSheet("Applications");
    if (sheet.getLastRow() === 0) sheet.appendRow(["timestamp", ...FIELDS]);
    const p = e.parameter;
    // Leading ' stops Sheets running anything a visitor types as a formula.
    const clean = (v) => { v = String(v || "").slice(0, 2000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
    sheet.appendRow([new Date(), ...FIELDS.map((f) => clean(p[f]))]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

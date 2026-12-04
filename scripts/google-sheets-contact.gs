/**
 * Nextwisdom Tech — contact form → Google Sheets
 *
 * SETUP (about 5 minutes)
 * 1. Create a new Google Sheet (e.g. "Website enquiries") in the company Google account.
 * 2. In the sheet: Extensions → Apps Script. Delete the sample code and paste this whole file.
 * 3. Change SECRET below to a long random string (e.g. 32+ letters and numbers). Save.
 * 4. Click Deploy → New deployment → type "Web app".
 *      Execute as:      Me
 *      Who has access:  Anyone
 *    Click Deploy, approve the permissions, and copy the Web app URL (it ends in /exec).
 * 5. In the website's environment (a .env.local file locally, and the hosting provider's
 *    environment variables in production) set:
 *      GOOGLE_SHEETS_WEBHOOK_URL=<the /exec URL>
 *      GOOGLE_SHEETS_SECRET=<the same SECRET as below>
 * 6. Restart / redeploy the website and send a test message from /contact.
 *
 * If you edit this script later, use Deploy → Manage deployments → Edit → New version,
 * so the /exec URL stays the same.
 *
 * Optional: to get an email for every new enquiry, set NOTIFY_EMAIL below.
 */

const SECRET = "CHANGE-ME-to-a-long-random-string";
const SHEET_NAME = "Enquiries";
const NOTIFY_EMAIL = ""; // e.g. "info@nextwisdomtech.com"

const HEADERS = ["Submitted at", "Name", "Email", "Company", "Needs", "Message", "Page", "User agent"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return json_({ ok: false, error: "unauthorized" });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    // Prefix values that start with = + - @ so the sheet never treats them as formulas.
    const safe = (v) => {
      const s = String(v == null ? "" : v);
      return /^[=+\-@]/.test(s) ? "'" + s : s;
    };

    sheet.appendRow([
      new Date(data.submittedAt || Date.now()),
      safe(data.name),
      safe(data.email),
      safe(data.company),
      safe(data.needs),
      safe(data.message),
      safe(data.page),
      safe(data.userAgent),
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: data.email,
        subject: "New website enquiry from " + data.name,
        body:
          "Name: " + data.name + "\nEmail: " + data.email + "\nCompany: " + (data.company || "-") +
          "\nNeeds: " + (data.needs || "-") + "\n\n" + data.message,
      });
    }

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

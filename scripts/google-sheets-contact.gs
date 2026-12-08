/**
 * Nextwisdom Tech — contact form → Google Sheets
 *
 * Every message sent from the website's contact form is added as a new row in this sheet.
 *
 * SETUP (about 5 minutes)
 * 1. Create a new Google Sheet (e.g. "Website enquiries"). Any Google account works.
 * 2. In the sheet: Extensions → Apps Script. Delete the sample code and paste this whole file.
 * 3. Change SECRET below to the GOOGLE_SHEETS_SECRET value from the website's .env.local. Save (Ctrl + S).
 * 4. Click Deploy → New deployment → gear icon → Web app.
 *      Execute as:      Me
 *      Who has access:  Anyone
 *    Click Deploy, approve the permissions (Advanced → Go to … if Google warns the app is unverified),
 *    and copy the Web app URL (it ends in /exec).
 * 5. In the website's environment (.env.local locally, and Vercel → Settings → Environment Variables
 *    in production) set:
 *      GOOGLE_SHEETS_WEBHOOK_URL=<the /exec URL>
 *      GOOGLE_SHEETS_SECRET=<the same SECRET as below>
 * 6. Redeploy the website and send a test message from /contact. A new "Enquiries" tab appears
 *    in the sheet with the message.
 *
 * To see new enquiries on your phone, install the Google Sheets app and open this sheet.
 *
 * If you edit this script later, use Deploy → Manage deployments → Edit → Version: New version,
 * so the /exec URL stays the same.
 */

const SECRET = "CHANGE-ME-to-a-long-random-string";
const SHEET_NAME = "Enquiries";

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

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

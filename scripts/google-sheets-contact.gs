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
 * NOTIFICATIONS: every enquiry is also emailed to NOTIFY_EMAIL (change it to the inbox you read).
 * Install the Gmail app (or your mail app) on your phone and keep notifications on, and you get
 * an alert on your phone and laptop within seconds. Press "Reply" in that email to answer the
 * visitor directly. Gmail allows about 100 of these emails per day on a free Google account.
 *
 * After deploying, run the function testNotification once from the editor
 * (choose it in the toolbar drop-down, click Run) to check the email arrives.
 */

const SECRET = "CHANGE-ME-to-a-long-random-string";
const SHEET_NAME = "Enquiries";
const NOTIFY_EMAIL = "info@nextwisdomtech.com"; // several: "a@x.com,b@y.com". Empty = no email.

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

    // The row is already saved; a mail problem must not make the visitor see an error.
    try {
      notify_(data, ss.getUrl());
    } catch (mailErr) {
      console.error("Notification email failed: " + mailErr);
    }

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function notify_(data, sheetUrl) {
  if (!NOTIFY_EMAIL) return;
  const esc = (v) =>
    String(v == null ? "" : v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const row = (k, v) =>
    '<tr><td style="padding:6px 14px 6px 0;color:#5b6b75;vertical-align:top">' + k +
    '</td><td style="padding:6px 0;font-weight:600">' + (esc(v) || "—") + "</td></tr>";
  const who = data.company ? data.name + " (" + data.company + ")" : data.name;

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    replyTo: data.email,
    name: "Nextwisdom Tech website",
    subject: "New enquiry: " + who,
    body:
      "New enquiry from the website\n\nName: " + data.name + "\nEmail: " + data.email +
      "\nCompany: " + (data.company || "-") + "\nNeeds: " + (data.needs || "-") +
      "\n\n" + data.message + "\n\nReply to this email to answer " + data.name + " directly.\nAll enquiries: " + sheetUrl,
    htmlBody:
      '<div style="font-family:Arial,sans-serif;font-size:15px;color:#0c1a24;max-width:560px">' +
      '<h2 style="margin:0 0 12px">New enquiry from the website</h2>' +
      "<table>" + row("Name", data.name) + row("Email", data.email) + row("Company", data.company) +
      row("Needs", data.needs) + "</table>" +
      '<p style="margin:16px 0;padding:14px;background:#f3f5f6;border-radius:8px;white-space:pre-wrap">' +
      esc(data.message) + "</p>" +
      '<p style="color:#5b6b75">Press <b>Reply</b> to answer ' + esc(data.name) + " directly. " +
      '<a href="' + sheetUrl + '">See all enquiries</a></p></div>',
  });
}

/** Run once from the Apps Script editor to check that notification emails arrive. */
function testNotification() {
  notify_(
    {
      name: "Test Visitor",
      email: "test@example.com",
      company: "Test Co",
      needs: "Web app",
      message: "This is a test enquiry. If you can read this, notifications work.",
    },
    SpreadsheetApp.getActiveSpreadsheet().getUrl()
  );
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

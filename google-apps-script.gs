/**
 * Lumen Optics — Google Sheets User & Order History Sync (Google Apps Script)
 * Target Spreadsheet: https://docs.google.com/spreadsheets/d/102ODIOTjmgur1X0BOqOLD5vhilOrsqBODb7-f-VAgjU/edit
 * Target Sheet Tabs:
 *   1. "User info"
 *   2. "Order History"
 *
 * Setup:
 * 1. Open the Google Sheet above -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and save.
 * 3. Click Deploy -> Manage deployments -> Edit (or New deployment) -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Ensure GOOGLE_SHEETS_WEBAPP_URL in script.js matches the deployed Web App URL.
 */

const SPREADSHEET_ID = '102ODIOTjmgur1X0BOqOLD5vhilOrsqBODb7-f-VAgjU';
const SHEET_NAME = 'User info';
const ORDER_SHEET_NAME = 'Order history';

const HEADERS = [
  'user ID',
  'name ',
  'surname',
  'date of birdth',
  'age',
  'gender',
  'phone number',
  'address',
  'mail address'
];

const ORDER_HEADERS = [
  'user ID',
  'name',
  'address',
  'mail address',
  'Product_ID',
  'Product_name ',
  'date',
  'price',
  'Payment Methods',
  'status',
  'Qty'
];

function getSpreadsheet_() {
  return SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
}

function getOrCreateSheet_(sheetName, headers) {
  const ss = getSpreadsheet_();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getUsersSheet_() {
  return getOrCreateSheet_(SHEET_NAME, HEADERS);
}

function getOrdersSheet_() {
  return getOrCreateSheet_(ORDER_SHEET_NAME, ORDER_HEADERS);
}

function findUserRow_(sheet, userId, email) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;

  // Columns A (1: user ID) through I (9: mail address)
  const rows = sheet.getRange(2, 1, lastRow - 1, 9).getValues();
  const normalizedId = String(userId || '').trim();
  const normalizedEmail = String(email || '').trim().toLowerCase();

  for (let i = 0; i < rows.length; i++) {
    const rowId = String(rows[i][0] || '').trim();
    const rowEmail = String(rows[i][8] || '').trim().toLowerCase();
    // Match by unique email first so a fresh browser with A00001 doesn't overwrite another user
    if (normalizedEmail) {
      if (rowEmail === normalizedEmail) return i + 2;
    } else if (normalizedId && rowId === normalizedId) {
      return i + 2;
    }
  }
  return -1;
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      ok: true,
      service: 'Lumen Optics Users & Order History Sync',
      sheets: [SHEET_NAME, ORDER_SHEET_NAME]
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

function handleCreateOrder_(data) {
  const sheet = getOrdersSheet_();
  const items = Array.isArray(data.items) && data.items.length > 0
    ? data.items
    : [{ productId: '', name: 'Order', price: data.total || 0, qty: data.itemCount || 1 }];

  const orderDate = String(data.timestamp || new Date().toISOString());
  const statusText = data.paymentStatus
    ? `${data.orderStatus || 'Placed'} (${data.paymentStatus})`
    : String(data.orderStatus || 'Placed');

  items.forEach((item) => {
    const rowValues = [
      String(data.userId || ''),
      String(data.customerName || ''),
      String(data.address || ''),
      String(data.email || '').trim().toLowerCase(),
      String(item.productId || item.id || ''),
      String(item.name || ''),
      orderDate,
      Number(item.price || 0),
      String(data.paymentMethod || ''),
      statusText,
      Number(item.qty || 1)
    ];
    sheet.appendRow(rowValues);
  });

  return jsonResponse_({
    ok: true,
    action: 'createOrder',
    sheet: ORDER_SHEET_NAME,
    orderId: String(data.orderId || ''),
    rowsAdded: items.length
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const action = String(data.action || 'upsert').toLowerCase();
    const targetSheet = String(data.sheet || '').trim().toLowerCase();

    if (action === 'createorder' || action === 'order' || targetSheet === 'order history') {
      return handleCreateOrder_(data);
    }

    const sheet = getUsersSheet_();
    const rowIndex = findUserRow_(sheet, data.userId, data.email);

    if (action === 'delete') {
      if (rowIndex !== -1) {
        sheet.deleteRow(rowIndex);
      }
      return jsonResponse_({ ok: true, action: 'delete' });
    }

    const fullName = String(data.name || '').trim();
    const nameParts = fullName ? fullName.split(/\s+/) : [];
    const firstName = String(data.firstName || nameParts[0] || '').trim();
    const surname = String(data.surname || nameParts.slice(1).join(' ') || '').trim();

    const rowValues = [
      data.userId || '',
      firstName,
      surname,
      data.dob || '',
      data.age || '',
      data.gender || '',
      data.phone || '',
      data.address || '',
      String(data.email || '').trim().toLowerCase()
    ];

    if (rowIndex === -1) {
      sheet.appendRow(rowValues);
    } else {
      sheet.getRange(rowIndex, 1, 1, HEADERS.length).setValues([rowValues]);
    }

    return jsonResponse_({ ok: true, action: 'upsert' });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

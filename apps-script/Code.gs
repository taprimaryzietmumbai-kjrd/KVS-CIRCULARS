/**
 * KVS Circulars — hyperlink-aware read-only data endpoint.
 * Deploy as a Web App: Execute as Me; access Anyone.
 * Only publish a sheet containing information approved for public viewing.
 */
const SPREADSHEET_ID = '1G7Cxnuz28rDpXmOMxAqUDXu-JxmlQXrHIc1k0W-60Z4';

function doGet(e) {
  const callback = String((e && e.parameter && e.parameter.callback) || '');
  if (!/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput('Invalid callback')
      .setMimeType(ContentService.MimeType.TEXT);
  }

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheets()[0]; // Sheet1 / first worksheet
  const range = sheet.getDataRange();
  const values = range.getDisplayValues();
  const rich = range.getRichTextValues();
  const formulas = range.getFormulas();

  if (values.length < 2) return jsonp_(callback, []);

  const headers = values[0].map(normalize_);
  const rows = [];

  for (let r = 1; r < values.length; r++) {
    const row = values[r];
    if (row.every(v => !String(v).trim())) continue;

    const get = (...names) => {
      for (const name of names) {
        const i = headers.indexOf(normalize_(name));
        if (i >= 0) return String(row[i] || '').trim();
      }
      return '';
    };

    const urlIndex = headers.findIndex(h =>
      ['documenturl', 'pdfurl', 'link', 'url'].includes(h));
    let url = '';
    if (urlIndex >= 0) {
      const richText = rich[r][urlIndex];
      if (richText) {
        url = richText.getLinkUrl() || '';
        if (!url && richText.getRuns) {
          const runs = richText.getRuns();
          for (const run of runs) {
            if (run.getLinkUrl()) { url = run.getLinkUrl(); break; }
          }
        }
      }
      if (!url) {
        const formula = formulas[r][urlIndex] || '';
        const match = formula.match(/HYPERLINK\s*\(\s*"([^"]+)"/i);
        if (match) url = match[1];
      }
      if (!url) url = String(row[urlIndex] || '').trim();
    }

    rows.push({
      date: get('Date', 'Circular Date'),
      number: get('Circular No', 'Circular Number', 'Reference No', 'Reference Number'),
      title: get('Subject', 'Title', 'Circular Subject'),
      category: get('Category'),
      issuer: get('Issuing Authority', 'Issued By', 'Authority'),
      summary: get('Summary', 'Description', 'Action Required'),
      url: url,
      deadline: get('Deadline', 'Last Date'),
      priority: get('Priority') || 'Normal'
    });
  }
  return jsonp_(callback, rows);
}

function normalize_(value) {
  return String(value || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
}

function jsonp_(callback, data) {
  return ContentService.createTextOutput(callback + '(' + JSON.stringify(data) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

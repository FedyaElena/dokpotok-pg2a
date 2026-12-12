// Google Apps Script: приём журнала действий демо-стенда ДокПоток.
// Развёртывание:
// 1. Создайте Google Таблицу (например, «ДокПоток журнал») и лист с именем "log".
//    В первую строку листа впишите заголовки:
//    participant | condition | session | time_ms | timestamp | event | details
// 2. Скопируйте ID таблицы из URL (docs.google.com/spreadsheets/d/<ID>/edit) и вставьте в SHEET_ID ниже.
// 3. На script.google.com создайте новый проект и вставьте этот код.
// 4. Deploy → New deployment → Web app → Execute as: Me → Who has access: Anyone → Deploy.
// 5. Скопируйте URL вида https://script.google.com/macros/s/<...>/exec
// 6. Вставьте этот URL в js/config.js в поле logEndpoint.

var SHEET_ID = 'ВСТАВЬТЕ_ID_ТАБЛИЦЫ';

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName('log');
    var events = JSON.parse(e.postData.contents);
    var rows = [];
    for (var i = 0; i < events.length; i++) {
      var r = events[i];
      rows.push([r.p || '', r.c || '', r.sid || '', r.t, r.ts || '', r.e || '', JSON.stringify(r.d || {})]);
    }
    if (rows.length) sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, 7).setValues(rows);
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('err: ' + err);
  }
}

function doGet() {
  return ContentService.createTextOutput('DokPotok log endpoint. POST events as JSON array.');
}

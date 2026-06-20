/** @OnlyCurrentDoc */
const SHEET_NAME = '訂單';
const HEADERS = ['時間戳記','姓名','餐點','規格','甜度','冰量','備註','價格'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    getSheet_().appendRow([new Date(), data.name, data.item, data.variant, data.sugar, data.ice, data.note, Number(data.price)]);
    return output_({ok:true});
  } catch (err) {
    return output_({ok:false,error:String(err)});
  }
}

function doGet() {
  const values = getSheet_().getDataRange().getDisplayValues();
  const orders = values.slice(1).filter(r => r[1]).map(r => ({timestamp:r[0],name:r[1],item:r[2],variant:r[3],sugar:r[4],ice:r[5],note:r[6],price:Number(String(r[7]).replace(/[^0-9.-]/g,''))||0}));
  return output_({orders});
}

function output_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

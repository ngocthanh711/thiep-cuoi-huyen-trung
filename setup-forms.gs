/**
 * TẠO GOOGLE FORM + GOOGLE SHEET CHO THIỆP CƯỚI NGỌC ÁNH & ĐẠI NGHĨA
 * Cách dùng: chọn hàm setupThiepCuoi ở thanh trên → bấm Run (Chạy) → cho phép quyền.
 * Chỉ cần chạy 1 lần. Kết quả được ghi vào file "wedding-config.json" trong Drive.
 */
function setupThiepCuoi() {
  // ---------- 1. Form SỔ LƯU BÚT ----------
  var wf = FormApp.create('Sổ lưu bút — Ngọc Ánh & Đại Nghĩa');
  wf.setDescription('Gửi lời chúc tới cô dâu chú rể Ngọc Ánh & Đại Nghĩa');
  var wName = wf.addTextItem().setTitle('Tên').setRequired(true);
  var wMsg = wf.addParagraphTextItem().setTitle('Lời chúc').setRequired(true);
  openForm(wf);

  var ws = SpreadsheetApp.create('Lời chúc — Ngọc Ánh & Đại Nghĩa');
  wf.setDestination(FormApp.DestinationType.SPREADSHEET, ws.getId());

  // ---------- 2. Form XÁC NHẬN THAM DỰ ----------
  var rf = FormApp.create('Xác nhận tham dự — Ngọc Ánh & Đại Nghĩa');
  rf.setDescription('Xác nhận tham dự đám cưới Ngọc Ánh & Đại Nghĩa');
  var rName = rf.addTextItem().setTitle('Họ tên').setRequired(true);
  var rAttend = rf.addMultipleChoiceItem().setTitle('Tham dự')
    .setChoiceValues(['Có, tôi sẽ đến', 'Rất tiếc, không thể đến']).setRequired(true);
  var rGuests = rf.addTextItem().setTitle('Số người');
  var rSide = rf.addMultipleChoiceItem().setTitle('Khách bên nào')
    .setChoiceValues(['Khách nhà gái', 'Khách nhà trai']);
  openForm(rf);

  var rs = SpreadsheetApp.create('Xác nhận tham dự — Ngọc Ánh & Đại Nghĩa');
  rf.setDestination(FormApp.DestinationType.SPREADSHEET, rs.getId());

  SpreadsheetApp.flush();
  Utilities.sleep(3000);

  // ---------- 3. Cho phép xem Sheet lời chúc bằng link (để thiệp hiển thị lời chúc) ----------
  var shareNote = 'ok';
  try {
    DriveApp.getFileById(ws.getId()).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (e) { shareNote = 'Không chia sẻ được: ' + e; }

  var wishGid = responseSheetGid(ws);
  cleanDefaultSheet(ws); cleanDefaultSheet(rs);

  // ---------- 4. Ghi kết quả ----------
  var out = {
    wishForm: {
      actionUrl: wf.getPublishedUrl().replace(/\/viewform.*$/, '/formResponse'),
      nameEntry: entryOf(wf, wName, 'a'),
      messageEntry: entryOf(wf, wMsg, 'a')
    },
    wishesCsvUrl: 'https://docs.google.com/spreadsheets/d/' + ws.getId() + '/gviz/tq?tqx=out:csv&gid=' + wishGid,
    rsvpForm: {
      actionUrl: rf.getPublishedUrl().replace(/\/viewform.*$/, '/formResponse'),
      nameEntry: entryOf(rf, rName, 'a'),
      attendEntry: entryOf(rf, rAttend, 'Có, tôi sẽ đến'),
      guestsEntry: entryOf(rf, rGuests, '1'),
      sideEntry: entryOf(rf, rSide, 'Khách nhà gái')
    },
    links: {
      wishFormEdit: wf.getEditUrl(),
      rsvpFormEdit: rf.getEditUrl(),
      wishSheet: ws.getUrl(),
      rsvpSheet: rs.getUrl()
    },
    shareNote: shareNote,
    requireLogin: String(safe(function () { return wf.requiresLogin(); }))
  };
  DriveApp.createFile('wedding-config.json', JSON.stringify(out, null, 2), MimeType.PLAIN_TEXT);
  Logger.log(JSON.stringify(out, null, 2));
}

function openForm(form) {
  form.setCollectEmail(false);
  form.setAcceptingResponses(true);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  safe(function () { form.setRequireLogin(false); });   // chỉ có ở tài khoản Google Workspace
  safe(function () { form.setPublished(true); });        // Form mới cần "Xuất bản"
}

function entryOf(form, item, value) {
  var url = form.createResponse().withItemResponse(item.createResponse(value)).toPrefilledUrl();
  var m = url.match(/entry\.\d+/);
  return m ? m[0] : '';
}

function responseSheetGid(ss) {
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getFormUrl()) return sheets[i].getSheetId();
  }
  return sheets[0].getSheetId();
}

function cleanDefaultSheet(ss) {
  safe(function () {
    var sheets = ss.getSheets();
    if (sheets.length < 2) return;
    sheets.forEach(function (s) {
      if (!s.getFormUrl() && s.getLastRow() === 0) ss.deleteSheet(s);
    });
  });
}

function safe(fn) { try { return fn(); } catch (e) { return 'ERR ' + e; } }

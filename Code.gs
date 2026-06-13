function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('QL Văn bản - Hệ thống quản lý văn bản đơn vị');
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

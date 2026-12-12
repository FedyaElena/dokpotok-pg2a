// Настройки прототипа. Меняйте значения здесь.
window.DP_CONFIG = {
  // Сколько миллисекунд "обрабатывается" загруженный счет (имитация работы модели)
  processingMs: 2600,
  // Открывать карточку документа сразу после загрузки
  autoOpenAfterUpload: true,
  // Куда отправлять журнал действий (адрес Google Apps Script или другого сервиса).
  // Пусто = журнал хранится только в браузере (скачать: Ctrl+Shift+L).
  logEndpoint: "https://script.google.com/macros/s/AKfycbxT-MfnDNCXQWmxuBPLrCXEIxHdtt8FSbbhYfwdwt1Nw1UjFyCrd87skvL6DBH2jClRiQ/exec",
  // Параметр условия эксперимента ПГ2 в URL: ?c=a или ?c=b
  condParam: "c",
  // Название стенда (отображается в заголовке вкладки)
  standName: "ПГ2А",
  // Яндекс Метрика: номер счетчика лендинга. Пусто = Метрика не подключается.
  ymId: 113996900,
  // Адреса лендинга (для кнопки «Запросить пилот» и ссылки на политику)
  landingUrl: "https://dokpotok.tech/",
  privacyUrl: "https://dokpotok.tech/privacy.html",
  // Файлы для скачивания лежат в папке invoices/
  zipFile: "invoices/DokPotok_demo_invoices.zip",
  version: "0.2"
};

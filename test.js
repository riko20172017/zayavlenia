const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const XlsxPopulate = require("xlsx-populate");

const inputDir = path.join(__dirname, "files");
const convertedDir = path.join(__dirname, "converted-files");
const updatedDir = path.join(__dirname, "updated-files");

// Убедимся, что папки существуют
for (const dir of [convertedDir, updatedDir]) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
}

// 1. Конвертация .xls → .xlsx через LibreOffice
function convertXlsToXlsx(filePath) {
  try {
    const command = `soffice --headless --convert-to xlsx "${filePath}" --outdir "${convertedDir}"`;
    execSync(command);
    console.log("Сконвертирован:", path.basename(filePath));
  } catch (err) {
    console.error("Ошибка конвертации:", filePath, err.message);
  }
}

// 2. Изменение высоты второй строки
async function updateXlsx(filePath, outputFilePath) {
  try {
    const workbook = await XlsxPopulate.fromFileAsync(filePath);
    const sheet = workbook.sheet(0);
    sheet.row(2).height(30);
    await workbook.toFileAsync(outputFilePath);
    console.log("Обновлен:", path.basename(outputFilePath));
  } catch (err) {
    console.error("Ошибка обработки:", filePath, err.message);
  }
}

// Основной процесс
(async () => {
  const files = fs.readdirSync(inputDir);

  for (const file of files) {
    if (path.extname(file).toLowerCase() === ".xls") {
      const fullPath = path.join(inputDir, file);
      convertXlsToXlsx(fullPath);
    }
  }

  const convertedFiles = fs.readdirSync(convertedDir);
  for (const file of convertedFiles) {
    if (path.extname(file).toLowerCase() === ".xlsx") {
      const fullPath = path.join(convertedDir, file);
      const outputFilePath = path.join(updatedDir, "updated_" + file);
      await updateXlsx(fullPath, outputFilePath);
    }
  }

  console.log("Готово.");
})();

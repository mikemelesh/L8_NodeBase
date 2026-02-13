const fs = require('./filesystem');
const path = require('path');

console.log('=== Демонстрация работы с файловой системой ===\n');

const testDir = path.join(__dirname, 'test-files');
const testFile = path.join(testDir, 'example.txt');
const copyFile = path.join(testDir, 'example-copy.txt');

console.log('1. Создание тестовой папки');
fs.createFolder(testDir);

console.log('\n2. Запись в файл');
fs.writeToFile(testFile, 'Hello World 123 TEST');

console.log('\n3. Чтение из файла');
const content = fs.readFromFile(testFile);
console.log('Содержимое:', content);

console.log('\n4. Копирование файла');
fs.copyFile(testFile, copyFile);

console.log('\n5. Удаление "шума" из файла (цифры и заглавные буквы)');
fs.removeNoise(testFile);
console.log('Новое содержимое:', fs.readFromFile(testFile));

console.log('\n6. Обновление файла');
fs.updateFile(testFile, 'Updated content');
console.log('Обновленное содержимое:', fs.readFromFile(testFile));

console.log('\n7. Получение списка всех файлов проекта');
const allFiles = fs.getAllFilePaths(__dirname);
console.log('Найдено файлов:', allFiles.length);
allFiles.forEach(file => console.log('  -', file));

console.log('\n=== Демонстрация завершена ===');

const os = require('./os');
const fs = require('./filesystem');
const sortStrings = require('./modules/string-sorter');
const loadData = require('./modules/data-loader');

console.log('=== ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ МОДУЛЕЙ ===\n');

console.log('--- 1. Модуль OS ---');
os.getOSInfo();
console.log();
os.checkFreeMemory();
console.log();
os.getOSInfoWithAccess();

console.log('\n--- 2. Модуль сортировки строк ---');
const names = ['John Doe', 'Alice Bob', 'Charlie Brown', 'Bob Alice'];
console.log('До сортировки:', names);
const sorted = sortStrings([...names]);
console.log('После сортировки:', sorted);

console.log('\n--- 3. Модуль файловой системы ---');
const testFile = './test-example.txt';

console.log('\nСоздание файла...');
fs.writeToFile(testFile, 'Hello World 2024!');

console.log('\nЧтение файла...');
const content = fs.readFromFile(testFile);
console.log('Содержимое:', content);

console.log('\nУдаление шума...');
fs.removeNoise(testFile);
console.log('После удаления шума:', fs.readFromFile(testFile));

console.log('\n--- 4. Модуль загрузки данных ---');
console.log('Для теста загрузки данных запустите: node use.js');


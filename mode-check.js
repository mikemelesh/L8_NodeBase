require('dotenv').config();

console.log('=== Текущий режим работы приложения ===');
console.log('MODE:', process.env.MODE);

switch(process.env.MODE) {
    case 'production':
        console.log('Приложение запущено в production режиме');
        break;
    case 'development':
        console.log('Приложение запущено в development режиме');
        break;
    case 'domain':
        console.log('Приложение запущено в domain режиме');
        break;
    default:
        console.log('Режим работы не определен или имеет нестандартное значение');
}

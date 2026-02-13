const { writeToFileAsync, readFromFileAsync } = require('./filesystem');

async function asyncDemo() {
    console.log('=== Демонстрация асинхронных операций ===\n');
    
    const testFile = './async-test.txt';
    
    try {
        console.log('1. Асинхронная запись в файл...');
        await writeToFileAsync(testFile, 'Async content test');
        
        console.log('\n2. Асинхронное чтение из файла...');
        const content = await readFromFileAsync(testFile);
        console.log('Прочитанное содержимое:', content);
        
        console.log('\n3. Последовательные асинхронные операции...');
        await writeToFileAsync(testFile, 'First write');
        console.log('Первая запись завершена');
        
        await writeToFileAsync(testFile, 'Second write');
        console.log('Вторая запись завершена');
        
        const finalContent = await readFromFileAsync(testFile);
        console.log('Финальное содержимое:', finalContent);
        
        console.log('\n=== Асинхронные операции завершены успешно ===');
    } catch (error) {
        console.error('Ошибка:', error.message);
    }
}

asyncDemo();

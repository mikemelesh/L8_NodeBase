const loadData = require('./modules/data-loader');
const sortStringsIgnoreSpaces = require('./modules/string-sorter');
const { createDirectory, writeFile } = require('./filesystem');

async function main() {
    
    const result = await loadData('https://jsonplaceholder.typicode.com/users');
    
    if (result.error) {
        console.error('Error loading data:', result.error);
        return;
    }
    
    console.log('Data loaded successfully. Total users:', result.data.length);
    
    const userNames = result.data.map(user => user.name);
    console.log('\n=== ORIGINAL NAMES ===');
    console.log(userNames);
    
    const sortedNames = sortStringsIgnoreSpaces([...userNames]);
    console.log('\n=== SORTED NAMES (ignoring spaces) ===');
    console.log(sortedNames);
    
    createDirectory('./users');
    
    const namesContent = result.data.map(user => user.name).join('\n');
    const emailsContent = result.data.map(user => user.email).join('\n');
    
    writeFile('./users/names.txt', namesContent);
    writeFile('./users/emails.txt', emailsContent);
    
    console.log('Files created successfully:');
    console.log('- users/names.txt');
    console.log('- users/emails.txt');
}

if (require.main === module) {
    main().catch(console.error);
}

module.exports = main;

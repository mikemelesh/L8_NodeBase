require('dotenv').config();

console.log('=== STUDENT INFORMATION ===');
console.log('First Name:', process.env.FIRST_NAME);
console.log('Last Name:', process.env.LAST_NAME);
console.log('Group Number:', process.env.GROUP_NUMBER);
console.log('List Number:', process.env.LIST_NUMBER);
console.log('\n=== APPLICATION MODE ===');
console.log('Current Mode:', process.env.MODE);

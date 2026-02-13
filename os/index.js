const os = require('os');

function getSystemInfo() {
    console.log('=== SYSTEM INFORMATION ===');
    console.log('Platform:', os.platform());
    console.log('Free Memory:', (os.freemem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
    console.log('Home Directory:', os.homedir());
    console.log('Host Name:', os.hostname());
    console.log('Network Interfaces:', JSON.stringify(os.networkInterfaces(), null, 2));
}

function checkFreeMemory() {
    const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
    const hasEnoughMemory = freeMemoryGB > 4;
    console.log('\n=== MEMORY CHECK ===');
    console.log('Free Memory:', freeMemoryGB.toFixed(2), 'GB');
    console.log('Has more than 4GB:', hasEnoughMemory);
    return hasEnoughMemory;
}

function checkAccessAndShowInfo() {
    const mode = process.env.MODE;
    console.log('\n=== ACCESS CHECK ===');
    console.log('Current MODE:', mode);
    
    if (mode === 'admin') {
        console.log('Access granted. Showing system info...\n');
        getSystemInfo();
    } else {
        console.log('Access denied. Admin mode required.');
    }
}

module.exports = {
    getSystemInfo,
    checkFreeMemory,
    checkAccessAndShowInfo
};

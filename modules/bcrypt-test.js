const bcrypt = require('bcrypt');

async function hashPasswords() {
    const passwords = [
        'password1', 'password2', 'password3', 'password4',
        'password5', 'password6', 'password7', 'password8',
        'password9', 'password10', 'password11', 'password12',
        'password13'
    ];

    console.log('=== BCRYPT PASSWORD HASHING ===\n');

    const promises = passwords.map(async (password, index) => {
        const startTime = Date.now();
        const hash = await bcrypt.hash(password, 10);
        const endTime = Date.now();
        const duration = endTime - startTime;
        
        console.log(`Password ${index + 1}: ${duration}ms`);
        
        return { password, hash, duration };
    });

    const results = await Promise.all(promises);
    
    const totalTime = results.reduce((sum, r) => sum + r.duration, 0);
    const avgTime = totalTime / results.length;
    
    console.log(`\nTotal time: ${totalTime}ms`);
    console.log(`Average time: ${avgTime.toFixed(2)}ms`);
    console.log('\n=== ANALYSIS ===');
    console.log('Время шифрования зависит от сложности алгоритма bcrypt и количества раундов (saltRounds = 10).');
    console.log('Bcrypt использует CPU-интенсивные вычисления для защиты от brute-force атак.');
    console.log('Параллельное выполнение позволяет оптимизировать общее время выполнения.');
}

if (require.main === module) {
    hashPasswords().catch(console.error);
}

module.exports = hashPasswords;

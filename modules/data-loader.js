const https = require('https');

async function loadData(url) {
    const result = {
        data: [],
        isLoading: true,
        error: null
    };

    return new Promise((resolve) => {
        https.get(url, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                try {
                    result.data = JSON.parse(data);
                    result.isLoading = false;
                    resolve(result);
                } catch (error) {
                    result.isLoading = false;
                    result.error = error;
                    resolve(result);
                }
            });
        }).on('error', (error) => {
            result.isLoading = false;
            result.error = error;
            resolve(result);
        });
    });
}

module.exports = loadData;

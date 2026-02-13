const fs = require('fs');
const path = require('path');

function writeFile(filepath, content) {
    fs.writeFileSync(filepath, content, 'utf-8');
}

function readFile(filepath) {
    return fs.readFileSync(filepath, 'utf-8');
}

function updateFile(filepath, newContent) {
    fs.writeFileSync(filepath, newContent, 'utf-8');
}

function deleteFileContent(filepath) {
    fs.writeFileSync(filepath, '', 'utf-8');
}

function removeNoise(filepath) {
    let content = fs.readFileSync(filepath, 'utf-8');
    content = content.replace(/\d/g, '');
    content = content.toLowerCase();
    fs.writeFileSync(filepath, content, 'utf-8');
}

function copyFile(sourcePath, destPath) {
    fs.copyFileSync(sourcePath, destPath);
}

function createDirectory(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function deleteDirectory(dirPath) {
    if (fs.existsSync(dirPath)) {
        fs.rmSync(dirPath, { recursive: true, force: true });
    }
}

function getAllFilePaths(dir, filesList = []) {
    const serviceFiles = ['node_modules', '.git', '.env', 'package.json', 'package-lock.json'];
    
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
        const filePath = path.join(dir, file);
        
        if (serviceFiles.some(sf => filePath.includes(sf))) {
            return;
        }
        
        if (fs.statSync(filePath).isDirectory()) {
            getAllFilePaths(filePath, filesList);
        } else {
            filesList.push(filePath);
        }
    });
    
    return filesList;
}

function deleteAllNonServiceFiles(dir) {
    const serviceFiles = ['node_modules', '.git', '.env', 'package.json', 'package-lock.json', '.gitignore'];
    
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
        const filePath = path.join(dir, file);
        
        if (serviceFiles.some(sf => file.includes(sf))) {
            return;
        }
        
        if (fs.existsSync(filePath)) {
            if (fs.statSync(filePath).isDirectory()) {
                fs.rmSync(filePath, { recursive: true, force: true });
            } else {
                fs.unlinkSync(filePath);
            }
        }
    });
}

async function writeFileAsync(filepath, content) {
    return new Promise((resolve, reject) => {
        fs.writeFile(filepath, content, 'utf-8', (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
}

async function readFileAsync(filepath) {
    return new Promise((resolve, reject) => {
        fs.readFile(filepath, 'utf-8', (err, data) => {
            if (err) reject(err);
            else resolve(data);
        });
    });
}

async function updateFileAsync(filepath, newContent) {
    return writeFileAsync(filepath, newContent);
}

async function deleteFileContentAsync(filepath) {
    return writeFileAsync(filepath, '');
}

async function removeNoiseAsync(filepath) {
    const content = await readFileAsync(filepath);
    const cleaned = content.replace(/\d/g, '').toLowerCase();
    return writeFileAsync(filepath, cleaned);
}

async function copyFileAsync(sourcePath, destPath) {
    return new Promise((resolve, reject) => {
        fs.copyFile(sourcePath, destPath, (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
}

async function createDirectoryAsync(dirPath) {
    return new Promise((resolve, reject) => {
        fs.mkdir(dirPath, { recursive: true }, (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
}

async function deleteDirectoryAsync(dirPath) {
    return new Promise((resolve, reject) => {
        fs.rm(dirPath, { recursive: true, force: true }, (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
}

module.exports = {
    writeFile,
    readFile,
    updateFile,
    deleteFileContent,
    removeNoise,
    copyFile,
    createDirectory,
    deleteDirectory,
    getAllFilePaths,
    deleteAllNonServiceFiles,
    writeFileAsync,
    readFileAsync,
    updateFileAsync,
    deleteFileContentAsync,
    removeNoiseAsync,
    copyFileAsync,
    createDirectoryAsync,
    deleteDirectoryAsync
};

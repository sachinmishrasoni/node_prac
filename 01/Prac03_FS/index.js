const http = require('http');
const fs = require('fs');
const path = require('path');
const dirPath = path.join(__dirname,'files');

// http.createServer((req, res) => {
//     res.end('This is Sachin')
// }).listen(8001, () => console.log('Server Started'))


// for(a = 1; a <= 5; a++){
//     fs.writeFileSync(`${dirPath}/demo_${a}.txt` ,`Hello Sam, This is Demo File${a}`)
// }

// fs.readdir(dirPath, (err, file) => console.log(file));

// Create File in File System
// fs.writeFileSync(`${dirPath}/myFile.txt`, 'Hello Sam, This is my file.');

// Read File in File System
// fs.readFile(`${dirPath}/myFile.txt`, 'utf8', (err, text) => {
//     if(!err) console.log(text)
// });

// Update File
// fs.appendFile(`${dirPath}/myFile.txt`, ' Only read', (err) => {
//     if(!err) console.log('File Update.')
// });

// Rename File
// fs.rename(`${dirPath}/myFile.txt`, `${dirPath}/ourFile.txt`, (err) => {
//     if(!err) console.log('File name Change.')
// });

// Delete File
fs.unlink(`${dirPath}/ourFile.txt`, (err) => {
    if(!err) console.log('File Delete.')
    else console.log('File not Found.')
})
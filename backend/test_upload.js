const fs = require('fs');
const path = require('path');
const http = require('http');

// Create a dummy PDF file
const filePath = path.join(__dirname, 'test.pdf');
fs.writeFileSync(filePath, 'dummy pdf content');

const boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW';

const postDataStart = [
    `--${boundary}`,
    'Content-Disposition: form-data; name="file"; filename="test.pdf"',
    'Content-Type: application/pdf',
    '',
    fs.readFileSync(filePath)
].join('\r\n');

const postDataEnd = `\r\n--${boundary}--`;

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/paper/upload',
    method: 'POST',
    headers: {
        'Content-Type': `multipart/form-data; boundary=${boundary}`,
        'Content-Length': Buffer.byteLength(postDataStart) + Buffer.byteLength(postDataEnd)
    }
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.setEncoding('utf8');
    res.on('data', (chunk) => {
        console.log(`BODY: ${chunk}`);
    });
    res.on('end', () => {
        console.log('No more data in response.');
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

req.write(postDataStart);
req.write(postDataEnd);
req.end();

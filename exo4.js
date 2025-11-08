const fs = require('fs');
const fileName = process.argv[2];
const text = process.argv.slice(3).join(" ");

fs.writeFileSync(fileName, text);
console.log("The file has been saved!");
console.log(fs.readFileSync(fileName, 'utf-8'));

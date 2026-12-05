const fs=require('fs');
const R=p=>fs.readFileSync(p,'utf8');
const css=R('src/style.css');
const dataFiles=['data-a','data-b','data-c','data-d','data-e','data-e2','data-e3','data-e4','data-f','data-g','data-h','data-i','data-i2'].map(f=>R('src/'+f+'.js')).join('\n\n');
const app=R('src/app.js');
let html=R('src/shell.html');
html=html.replace('/*CSS*/',()=>css).replace('/*DATA*/',()=>dataFiles).replace('/*APP*/',()=>app);
fs.writeFileSync('index.html',html);
console.log('index.html written:',(html.length/1024).toFixed(1)+' KB');

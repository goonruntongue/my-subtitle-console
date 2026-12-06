const {app, BrowserWindow, shell} = require('electron');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..', 'app');
let server;
function createWindow(port) {
 const win = new BrowserWindow({width:1200,height:850,minWidth:500,minHeight:450,webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true}});
 win.webContents.setWindowOpenHandler(({url})=>{const u=new URL(url);if(u.hostname==='127.0.0.1' && u.port===String(port))return {action:'allow',overrideBrowserWindowOptions:{webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true}}};if(u.protocol==='https:')shell.openExternal(url);return {action:'deny'}});
 win.loadURL(`http://127.0.0.1:${port}/`);
}
app.whenReady().then(()=>{
 server=http.createServer((req,res)=>{const url=new URL(req.url,'http://127.0.0.1');let name=url.pathname==='/'?'index.html':url.pathname.slice(1);if(!['index.html','sources.js','manifest.webmanifest','assets/icon-192.png','assets/icon-512.png','assets/qr.png','assets/flashmelody-logo.svg'].includes(name)){res.writeHead(404);return res.end()}res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type',name.endsWith('.js')?'text/javascript; charset=utf-8':name.endsWith('.png')?'image/png':name.endsWith('.svg')?'image/svg+xml':name.endsWith('.webmanifest')?'application/manifest+json':'text/html; charset=utf-8');fs.createReadStream(path.join(root,name)).on('error',()=>{res.writeHead(404);res.end()}).pipe(res)});
 server.listen(0,'127.0.0.1',()=>createWindow(server.address().port));
});
app.on('window-all-closed',()=>{server?.close();app.quit()});

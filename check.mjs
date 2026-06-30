import fs from 'node:fs';
const required=['index.html','live.html','dashboard.html','api/health.js','api/hira-response.js','api/hira-tts.js','api/tiktok-bridge.js','public/hira-x-character.png','vercel.json','package.json'];
let ok=true;for(const f of required){if(!fs.existsSync(f)){console.error('missing',f);ok=false}else console.log('ok',f)}process.exit(ok?0:1);

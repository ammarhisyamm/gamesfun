// node tools/build.mjs -> dist/index.html (one self-contained page)
import fs from 'node:fs'; const r = f => fs.readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const js = ['art.js', 'story.js', 'desa.js', 'hidup.js', 'jauh.js', 'babad.js', 'rumah8.js', 'audio.js', 'game.js'].map(r).join('\n').replace('/*KOTA*/', () => r('kota.js') + '\n' + r('jelajah.js') + '\n' + r('babad_run.js') + '\n' + r('masuk.js')); fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', r('index.html').replace('/*CSS*/', () => r('style.css')).replace('/*JS*/', () => js)); console.log('dist/index.html', fs.statSync('dist/index.html').size / 1024 | 0, 'KB');

import fs from 'node:fs'
import {build} from 'esbuild'
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
const mark=read('mark.svg')
const css=read('theme.css').replace('FONTDATA',fs.readFileSync('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2').toString('base64'))
const js=(await build({entryPoints:['app.js'],write:false,bundle:true,minify:true,format:'iife'})).outputFiles[0].text
const licenses=['three/LICENSE','@fontsource-variable/inter/LICENSE'].map(f=>read('node_modules/'+f)).join('\n')
fs.writeFileSync('../Briefing.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Forescout and Cisco Catalyst 9000 | Incident assessment</title><style>'+css+'</style><body><header>'+mark+'<span>Campus network investigation</span><em>Independent technical assessment</em><button id="screen">Full screen</button></header><div id="art" aria-hidden="true"></div><main id="book" aria-live="polite"></main><nav><button id="list">Contents</button><span class="hint">Arrow keys to navigate &nbsp; / &nbsp; F for full screen</span><span id="page"></span><button id="prev" aria-label="Previous slide">←</button><button id="next" aria-label="Next slide">→</button></nav><div id="line"></div><dialog id="menu"><button id="close">Close ×</button><h2>Contents</h2><div id="items"></div></dialog><script>'+js+'</script><!--'+licenses+'--></body></html>')

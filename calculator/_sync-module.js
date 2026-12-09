// Replaces ONLY the BEGIN..END AACALC block in dashboard-replica/index.html with
// calculator/module.html. Internal tool: do not push.  node calculator/_sync-module.js
const fs = require('fs'), path = require('path');
const f = path.join(__dirname, '..', 'dashboard-replica', 'index.html');
const dash = fs.readFileSync(f, 'utf8');
const mod = fs.readFileSync(path.join(__dirname, 'module.html'), 'utf8').replace(/\s+$/, '');
const re = /<!-- ═+ BEGIN AACALC MODULE[\s\S]*?<!-- ═+ END AACALC MODULE ═+ -->/;
const hits = dash.match(new RegExp(re.source, 'g')) || [];
if (hits.length !== 1) throw new Error('Expected exactly one AACALC block, found ' + hits.length);
fs.writeFileSync(f, dash.replace(re, () => mod)); // function form: module contains "$"
console.log('synced; dashboard', dash.length, '->', fs.readFileSync(f, 'utf8').length, 'chars');

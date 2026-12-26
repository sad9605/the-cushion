const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const fields=new Map();
function node(){return {innerHTML:'',textContent:'',value:'',style:{setProperty(){}},classList:{toggle(){}},addEventListener(){}}}
const document={querySelector(s){if(!fields.has(s))fields.set(s,node());return fields.get(s)},body:node(),documentElement:node(),addEventListener(){}};
const mem=new Map();const ctx={console,document,localStorage:{getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v),get length(){return mem.size},key:i=>[...mem.keys()][i]},history:{replaceState(){}},location:{hash:'',protocol:'file:'},navigator:{},window:{scrollTo(){},addEventListener(){}},setTimeout(){},setInterval(){},clearTimeout(){},indexedDB:{open(){return {}}},URL,Date,Math,JSON,Map,Set,globalThis:{}};
vm.createContext(ctx);const manual=fs.readFileSync('manual.md','utf8');const art=Object.fromEntries(fs.readdirSync('assets').map(f=>[f.split('.')[0],'data:image/jpeg;base64,fake']));
const books=JSON.parse(fs.readFileSync('books/catalog.json','utf8')).map(b=>({...b,text:fs.readFileSync('books/'+b.id+'.txt','utf8')}));
const mantras=JSON.parse(fs.readFileSync('mantras.json','utf8'));
vm.runInContext('const MANUAL='+JSON.stringify(manual)+';const ART='+JSON.stringify(art)+';const BOOKS='+JSON.stringify(books)+';const MANTRA_LIBRARY='+JSON.stringify(mantras)+';'+fs.readFileSync('app.js','utf8'),ctx);
function run(s){return vm.runInContext(s,ctx)}
assert.equal(run('sections.length'),10);assert.equal(run('guide="morning"; mode="full"; guideSteps().length'),13);assert.equal(run('mode="short"; guideSteps().length'),9);assert.equal(run('guide="evening"; guideSteps().length'),9);assert.equal(run('artwork.length'),9);assert.equal(run('terms.length'),41);
for(let p of ['home','morning','evening','timer','mala','prayers','daily','calendar','journal','library','gallery','glossary','codicil','manual','settings']){run('go('+JSON.stringify(p)+')');assert(fields.get('#app').innerHTML.includes('<h1>'),p);}
assert(run('galleryId="78194"; gallery().includes("White Tara and Green Tara")'));
assert(run('normalize("Taṇhā")')==='tanha');console.log('PASS: 15 route render functions, 13 full/9 condensed/9 evening steps, 9 museum objects, 41 glossary entries, and normalized search.');

assert.equal(run('BOOKS.length'),7);assert.equal(run('MANTRA_LIBRARY.length'),13);assert.equal(run('Object.keys(mantras).length'),14);
assert(run('BOOKS.every(b=>b.text.includes("PROJECT GUTENBERG EBOOK")&&textPages(b.text).map(p=>p.text).join("")===b.text)'));
run('go("library");openClassical("64623")');assert(fields.get('#app').innerHTML.includes("Diamond Sutra"));
run('chapter=2;showBook();openClassical("64623")');assert.equal(run('chapter'),2);
run('go("morning");step=3;savePractice();go("mala");go("morning")');assert.equal(run('step'),3);
run('prayerTab="mantras";go("prayers")');assert(fields.get('#app').innerHTML.includes('Karmapa Khyenno'));assert(fields.get('#app').innerHTML.includes('Heart Sutra'));
assert(run('stateKey("cushion-public.bookmark.classical-2017")&& !stateKey("unrelated")'));
assert(run('validateState("cushion-public.mala",{count:21,target:108,mantra:"Karmapa Khyenno"})'));
assert(!run('validateState("cushion-public.mala",{count:-1,target:108,mantra:"Karmapa Khyenno"})'));
assert(run('validateState("cushion-public.journal",[{id:"test",date:"2026-12-25",text:"Test",updated:1}])'));
console.log('PASS: all seven complete books, pagination roundtrip, bookmarks, practice resume, thirteen mantras, and backup state validation.');

assert(run('validDate("2024-02-29")&&!validDate("2025-02-29")'));
assert.equal(run('localDate(nextAnniversary("2024-02-29",new Date(2025,0,1)))'),'2028-02-29');
assert(run('validSacred({id:"demo-id",date:"2024-02-29",label:"Retreat"})'));
assert(!run('validSacred({id:"demo-id",date:"2025-02-29",label:"Retreat"})'));
assert(run('stateKey("cushion-public.sacred")&&!stateKey("cushion.journal")&&!stateKey("cushion.prefs")'));
assert(run('validateState("cushion-public.sacred",[{id:"demo-id",date:"2024-02-29",label:"Retreat"}])'));
assert.equal(run('read("sacred",[]).length'),0);
run('go("calendar")');assert(fields.get('#app').innerHTML.includes("No sacred dates added yet."));
mem.set("cushion.journal",JSON.stringify([{id:"fixture",text:"PRIVATE_TEST_FIXTURE"}]));
assert(!run('journal()').includes("PRIVATE_TEST_FIXTURE"));
assert(run('guide="morning";mode="short";guideSteps().every(x=>typeof x.text==="string"&&x.text.length>0)'));
console.log('PASS: public namespace, empty calendar, valid annual dates, leap-day handling, private-state exclusion, condensed guide content.');

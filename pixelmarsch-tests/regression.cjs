// Deterministic game-logic regression tests. No browser profile or real save is touched.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, '../PIXELMARSCH — Die letzte Diskette.html'), 'utf8');
let code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const tests = `
window.testApi = {
 reset(i=0) { levelIndex=i; makeWorld(); }, start, update,
 state() { return {phase,saved,lost,spawned, progress, skillLeft:{...skillLeft}, musicTimer, musicOn, soundOn, storageState}; },
 spawn() { spawn(); return units[units.length-1]; }, assign:assignSkill,
 sound() { UI.sound.click(); }, music() { UI.music.click(); }, speed() { UI.speed.click(); }, release() { UI.release.click(); }, volume() { UI.volume.click(); }, hint() { UI.hint.click(); }, secret() { UI.hint.click({shiftKey:true}); },
 unitStep:updateUnit, terrain:fillTerrain, endLevel,
 setSaved(n) { saved=n; }, setSpeed(n) { speedMode=n; },
 getUnit(n) { return units[n]; },
 setSave(p) { progress=p; }, save:saveProgress,
 status() { return $('saveStatus').textContent; }, overlay() { return UI.ovTitle.innerHTML; }
};
`;
code = code.replace('        initLevelSelector();\n        makeWorld();', tests + '        initLevelSelector();\n        makeWorld();');
assert.ok(code.includes('window.testApi'), 'test instrumentation anchor missing');
function makeApp({initial=null, failWrite=false}={}) {
 const elements = new Map(), storage = new Map(), audioEvents=[];
 if(initial!==null) storage.set('pixelmarsch-save',initial);
 const context2d = new Proxy({}, {get(target,key){if(!(key in target)) target[key]=()=>{}; return target[key]},set(t,k,v){t[k]=v;return true}});
 function element(id){ if(elements.has(id))return elements.get(id); const listeners={}; const el={id,dataset:{},style:{},options:[],value:'',textContent:'',disabled:false,attrs:{},classList:{add(){},remove(){},toggle(){}},addEventListener(k,f){listeners[k]=f},click(e={}){listeners.click?.(e)},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},appendChild(){},getContext(){return context2d},getBoundingClientRect(){return {left:0,top:0,width:960,height:560}}}; Object.defineProperty(el,'innerHTML',{get(){return this._html||''},set(v){this._html=v;if(id==='levelSelect')this.options=Array.from(v.matchAll(/<option /g),()=>({disabled:false}))}});elements.set(id,el);return el; }
 const document={getElementById:element,createElement:()=>element('created-'+Math.random()),addEventListener(){},hidden:false};
 const localStorage={getItem:k=>storage.has(k)?storage.get(k):null,setItem(k,v){if(failWrite)throw Error('quota'); storage.set(k,v)}};
 class AudioContext {constructor(){this.state='running';this.currentTime=0;this.destination={}} createOscillator(){return {frequency:{setValueAtTime(){}},connect(){},start(){},stop(){}}}createGain(){return {gain:{setValueAtTime(v,t){audioEvents.push(['set',v,t])},linearRampToValueAtTime(v,t){audioEvents.push(['ramp',v,t])},exponentialRampToValueAtTime(v,t){audioEvents.push(['decay',v,t])}},connect(){}}}resume(){}}
 const window={AudioContext,addEventListener(){}};
 const sandbox={document,window,localStorage,AudioContext,performance:{now:()=>1},requestAnimationFrame(){},setTimeout(){return 1},clearTimeout(){},setInterval(){return 1},clearInterval(){},console};
 vm.runInNewContext(code,sandbox,{timeout:5000});return {api:window.testApi,storage,elements,audioEvents};
}
const cases=[]; function test(name, fn){cases.push([name,fn])}
test('Level 1: Rettung und Fortschritt',()=>{let {api}=makeApp();api.start();for(let i=0;i<8000&&api.state().phase==='running';i++)api.update(.016);assert.equal(api.state().phase,'won');assert.equal(api.state().saved,10);assert.equal(api.state().lost,0);assert.equal(api.state().progress.unlocked,2)});
test('Soundeffekte und Musik unabhängig',()=>{let {api}=makeApp();api.start();assert.equal(api.state().musicTimer,1);api.sound();assert.equal(api.state().soundOn,false);assert.equal(api.state().musicOn,true);assert.equal(api.state().musicTimer,1);api.music();assert.equal(api.state().musicTimer,0)});
test('Kletterer nicht doppelt verbrauchen',()=>{let {api}=makeApp();api.reset(3);const u=api.spawn();assert.equal(api.assign(u,'climb'),true);let count=api.state().skillLeft.climb;assert.equal(api.assign(u,'climb'),false);assert.equal(api.state().skillLeft.climb,count)});
test('Fallschirm nicht doppelt verbrauchen',()=>{let {api}=makeApp();api.reset(9);const u=api.spawn();assert.equal(api.assign(u,'float'),true);let count=api.state().skillLeft.float;assert.equal(api.assign(u,'float'),false);assert.equal(api.state().skillLeft.float,count)});
test('Schreibfehler wird angezeigt',()=>{let {api}=makeApp({failWrite:true});assert.equal(api.save(),false);assert.match(api.status(),/NICHT MÖGLICH/)});
test('Beschädigter Spielstand bleibt erhalten',()=>{let {api,storage}=makeApp({initial:'{"unlocked":false}'});assert.match(api.status(),/UNGÜLTIG/);assert.equal(api.save(),false);assert.equal(storage.get('pixelmarsch-save'),'{"unlocked":false}')});
test('Finale hat eigenen Abspann',()=>{let {api}=makeApp();api.reset(14);api.setSaved(16);api.endLevel(true);assert.match(api.overlay(),/DISKETTE LEBT/)});
test('Neues Level zeigt wieder 1× Tempo',()=>{const {api,elements}=makeApp();api.speed();api.speed();api.reset(1);assert.equal(elements.get('speedBtn').textContent,'1× TEMPO')});
test('Ausgabe beschleunigt den Nachschub unabhängig vom Spieltempo',()=>{const slow=makeApp().api,fast=makeApp().api;slow.start();fast.start();fast.release();for(let i=0;i<60;i++){slow.update(.016);fast.update(.016)}assert.ok(fast.state().spawned>slow.state().spawned)});
test('Lautstärke ist in Stufen einstellbar',()=>{const {api,elements}=makeApp();api.volume();assert.equal(elements.get('volumeBtn').textContent,'70% VOL');api.volume();assert.equal(elements.get('volumeBtn').textContent,'40% VOL')});
test('Levelhinweis lässt sich im Spiel erneut aufrufen',()=>{const {api,elements}=makeApp();api.start();api.hint();assert.match(elements.get('toast').textContent,/./)});
test('Perfekte Rettung bekommt eigene Auszeichnung',()=>{const {api,elements}=makeApp();api.setSaved(10);api.endLevel(true);assert.match(elements.get('overlayText').innerHTML,/ALLE.*GERETTET/)});
test('Geheimes Amt ist erreichbar',()=>{const {api,elements}=makeApp();api.secret();assert.match(elements.get('toast').textContent,/ANTRAG/)});
test('Synthesizer beginnt sanft statt mit einem harten Sprung',()=>{const {api,audioEvents}=makeApp();api.start();assert.ok(audioEvents.some(e=>e[0]==='ramp'&&e[1]>0));assert.equal(audioEvents[0][1],0)});
test('Vierfachtempo bleibt bei langsamen Frames konsistent',()=>{const normal=makeApp().api,fast=makeApp().api;normal.start();fast.start();fast.setSpeed(4);for(let n=0;n<17;n++){fast.update(.035);for(let i=0;i<4;i++)normal.update(.035)}assert.equal(fast.state().spawned,normal.state().spawned)});
test('Kristallhöhle: Kletterer erreichen das Ziel',()=>{const {api}=makeApp();api.reset(5);api.start();for(let n=0;n<12000&&api.state().phase==='running';n++){api.update(.016);for(let i=0;i<api.state().spawned;i++){const u=api.getUnit(i);if(u&&!u.climber)api.assign(u,'climb')}}assert.equal(api.state().phase,'won',JSON.stringify(api.state()))});
test('Luftpost: Fallschirme retten die erforderliche Mannschaft',()=>{const {api}=makeApp();api.reset(9);api.start();for(let n=0;n<14000&&api.state().phase==='running';n++){api.update(.016);for(let i=0;i<api.state().spawned;i++){const u=api.getUnit(i);if(u&&!u.floater&&api.state().skillLeft.float>0)api.assign(u,'float')}}assert.equal(api.state().phase,'won',JSON.stringify(api.state()))});
for (const speed of [1,4]) {
 test(`Langer Fall bei ${speed}× ohne und mit Fallschirm`,()=>{
  const {api}=makeApp();api.reset(12);
  const ordinary=api.spawn();Object.assign(ordinary,{x:300,y:348,state:'fall',fall:0,vy:0});
  for(let n=0;n<1000&&ordinary.state==='fall';n++)api.unitStep(ordinary,.016*speed);
  assert.equal(ordinary.state,'dead');
  const protectedUnit=api.spawn();Object.assign(protectedUnit,{x:300,y:348,state:'fall',fall:0,vy:0});
  assert.equal(api.assign(protectedUnit,'float'),true);
  for(let n=0;n<1000&&protectedUnit.state==='fall';n++)api.unitStep(protectedUnit,.016*speed);
  assert.equal(protectedUnit.state,'walk');
 });
 test(`Brücke trägt Bauer und Nachläufer bei ${speed}×`,()=>{
  const {api}=makeApp();api.reset(1);api.setSpeed(speed);api.start();let assigned=false;
  for(let n=0;n<14000&&api.state().phase==='running';n++){
   api.update(.016);const u=api.getUnit(0);
   if(!assigned&&u&&u.x>=316&&u.state==='walk'){assert.equal(api.assign(u,'build'),true);assigned=true}
  }
  assert.equal(assigned,true);assert.equal(api.state().phase,'won');assert.ok(api.state().saved>=8,JSON.stringify(api.state()));
 });
}
let failed=0;for(const [name,fn] of cases){try{fn();console.log('PASS',name)}catch(e){failed++;console.error('FAIL',name,e.stack)}}console.log(`${cases.length-failed}/${cases.length} bestanden`);process.exitCode=failed?1:0;

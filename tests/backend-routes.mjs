import fs from 'node:fs';import path from 'node:path';import {pathToFileURL,fileURLToPath}from'node:url';import vm from 'node:vm';import assert from 'node:assert/strict';import {createRequire}from'node:module';import{webcrypto}from'node:crypto';
if(process.argv.length!==4)throw Error('Usage: node tests/backend-routes.mjs /absolute/dashboard-checkout /absolute/request-checkout');
const base=pathToFileURL(path.resolve(process.argv[2])+'/'),forward=pathToFileURL(path.resolve(process.argv[3])+'/');
const publicRoot=fileURLToPath(new URL('../',import.meta.url));
const require=createRequire(new URL('package.json',base));const ts=require('typescript');
const policy=await import(new URL('lib/ordering-policy.mjs',base));const catalog=JSON.parse(fs.readFileSync(new URL('lib/menu-catalog.json',base)));
assert.deepEqual(JSON.parse(fs.readFileSync(new URL('lib/menu-catalog.json',forward))),catalog,'Both backend catalogs must match');
let clock,stored=0,email=0,push=0,forwardCalls=0;const secret='local-test-only';
class Clock extends Date {constructor(...args){super(...(args.length?args:[clock]));}static now(){return clock;}}
const env={INTAKE_SECRET:secret,DASHBOARD_SERVICE_TOKEN:'local-test-only',DB:{prepare:()=>({bind(){return this},first:async()=>({count:1}),run:async()=>({})}),batch:async()=>{stored++;}}};
function load(route,isIntake){const exports={};const dependencies={'cloudflare:workers':{env},'../../../lib/ordering-policy.mjs':{...policy,validateMealRequest:(o,c)=>policy.validateMealRequest(o,c,clock)},'../../../lib/menu-catalog.json':JSON.parse(fs.readFileSync(new URL('lib/menu-catalog.json',isIntake?base:forward))),'../../notifications':{emailPayload:o=>o,sendPending:async()=>{email++;}},'../../pushover-notifications':{pushoverDestination:()=>true,pushoverPayload:o=>o,sendPushoverPending:async()=>{push++;}}};
const js=ts.transpileModule(fs.readFileSync(route,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
const context={exports,require:n=>{assert(n in dependencies,n);return dependencies[n]},Date:Clock,Response,Request,TextDecoder,TextEncoder,AbortSignal,crypto:webcrypto,fetch:async(url,init)=>{forwardCalls++;return intake.POST(new Request(url,init));}};vm.createContext(context);vm.runInContext(js,context);return exports;}
const intake=load(new URL('app/api/intake/route.ts',base),true),service=load(new URL('app/api/submit/route.ts',forward));
const label=week=>new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'long',day:'numeric',year:'numeric'}).format(new Date(week+'T12:00:00Z'));
const make=(week,legacy=false,ala=false)=>({id:'00000000-0000-4000-8000-000000000001',customer:'Local Test',contact:'3135550100',type:'Bundle',details:(ala?'A LA CARTE ONLY — no four-entree meal bundle\n':'')+'Week of '+label(week)+'\nChicken',quantity:1,guests:0,total:6500,notes:'',website:'',...(legacy?{}:{menuWeeks:[week]})});
async function call(handler,payload){return handler.POST(new Request('https://local.test/api/submit',{method:'POST',headers:{Origin:'https://www.platedbypatrice.com','Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1',Authorization:`Bearer ${secret}`},body:JSON.stringify(payload)}));}
const active=catalog.bundleWeeks.slice().sort(), ala=catalog.aLaCarteWeeks.slice().sort();
assert(active.length,'A menu release requires active bundle weeks');
const first=active[0], next=active[1], cutoff=policy.cutoffAt(first);
for(const handler of [service,intake]){
 for(const week of active)for(const legacy of [false,true]){
   clock=policy.cutoffAt(week)-60000;let r=await call(handler,make(week,legacy));assert.equal(r.status,200);assert.equal((await r.json()).ok,true);
   clock=policy.cutoffAt(week)-1;assert.equal((await call(handler,make(week,legacy))).status,200);
   const before=[stored,email,push,forwardCalls];clock=policy.cutoffAt(week);r=await call(handler,make(week,legacy));assert.equal(r.status,409);assert.deepEqual([stored,email,push,forwardCalls],before);
 }
 clock=cutoff;
 if(next){assert.equal((await call(handler,make(next))).status,200);
 const mixed=make(next);mixed.menuWeeks.push(first);mixed.details+='\nWeek of '+label(first);assert.equal((await call(handler,mixed)).status,409);
 const tampered=make(first);tampered.menuWeeks=[next];assert.equal((await call(handler,tampered)).status,409);}
 const missing=make(first);missing.details='No menu label';assert.equal((await call(handler,missing)).status,409);
 const unknown=make('2099-01-05');assert.equal((await call(handler,unknown)).status,409);
 assert.equal((await call(handler,{...make(first),type:'Catering',details:'Catering event',menuWeeks:undefined})).status,200);
 if(ala.length){for(const week of ala){clock=policy.cutoffAt(week)-60000;assert.equal((await call(handler,make(week,true,true))).status,200);
 const before=[stored,email,push,forwardCalls];clock=policy.cutoffAt(week);assert.equal((await call(handler,make(week,true,true))).status,409);assert.deepEqual([stored,email,push,forwardCalls],before);}}
 else {clock=cutoff-60000;const before=[stored,email,push,forwardCalls];assert.equal((await call(handler,make(first,true,true))).status,409);assert.deepEqual([stored,email,push,forwardCalls],before);}
}
const browserCore=fs.readFileSync(path.join(publicRoot,'assets/js/ordering-policy.js'),'utf8');
const expectedCore=browserCore.slice('(() => {\n'.length).split('window.PatriceOrdering =')[0]+'export { TIME_ZONE, cutoffAt, isOpen, weeksFromDetails, validateMealRequest };\n';
for(const root of [base,forward])assert.equal(fs.readFileSync(new URL('lib/ordering-policy.mjs',root),'utf8'),expectedCore);
assert.equal(browserCore,'(() => {\n'+expectedCore.split('export {')[0]+'window.PatriceOrdering = {TIME_ZONE, cutoffAt, isOpen, weeksFromDetails, validateMealRequest};\n})();\n');
console.log('PASS: actual public POST and private intake handlers; 1:59/2:00; legacy and structured weeks; future/mixed/tampered requests; a la carte availability or rejection; catering; zero storage/alerts/forwarding for expired orders; all three policy copies match. No production orders sent.');

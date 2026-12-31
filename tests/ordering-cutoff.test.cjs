const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'); const vm=require('node:vm'); const path=require('node:path');
const root=path.resolve(__dirname,'..');
const policyContext={window:{},Intl,Date};vm.createContext(policyContext);vm.runInContext(fs.readFileSync(path.join(root,'assets/js/ordering-policy.js'),'utf8'),policyContext);const p=policyContext.window.PatriceOrdering;
const catalog={bundleWeeks:['2026-12-07','2026-12-14','2026-12-21'],aLaCarteWeeks:['2026-12-21']};
const bundle=(weeks=['2026-12-14'])=>({type:'Bundle',menuWeeks:weeks,details:weeks.map(w=>'Week of December '+Number(w.slice(-2))+', 2026\nBundle 1:\nChicken').join('\n\n')});
test('winter, summer and both sides of DST changes close precisely at local Saturday 14:00',()=>{
 const cases=[['2026-12-14','2026-12-19T19:00:00Z'],['2026-06-08','2026-06-13T18:00:00Z'],['2026-03-02','2026-03-07T19:00:00Z'],['2026-03-09','2026-03-14T18:00:00Z'],['2026-10-26','2026-10-31T18:00:00Z'],['2026-11-02','2026-11-07T19:00:00Z'],['2027-03-08','2027-03-13T19:00:00Z'],['2027-03-15','2027-03-20T18:00:00Z']];
 for(const [week,cutoff]of cases){const t=Date.parse(cutoff);assert.equal(p.cutoffAt(week),t);assert(p.isOpen(week,t-60000),'1:59 p.m. is open');assert(p.isOpen(week,t-1),'last millisecond is open');assert(!p.isOpen(week,t),'2:00 p.m. is closed');assert(!p.isOpen(week,t+1));}
});
test('invalid dates, missing/unknown weeks and metadata mismatches fail closed',()=>{
 for(const w of ['2026-02-30','2026-12-15','bad','2026-13-01'])assert(!p.isOpen(w,0));
 const before=Date.parse('2026-12-19T18:59:00Z');
 assert.equal(p.validateMealRequest(bundle(),catalog,before),null);
 assert(p.validateMealRequest({type:'Bundle',details:'no menu'},catalog,before));
 assert(p.validateMealRequest({...bundle(),menuWeeks:['2026-12-21']},catalog,before));
 assert(p.validateMealRequest(bundle(['2026-12-28']),catalog,before));
});
test('old pages, mixed requests, separate soup/chili and catering',()=>{
 const t=Date.parse('2026-12-19T19:00:00Z');
 const old=bundle();delete old.menuWeeks;
 assert(p.validateMealRequest(old,catalog,t));
 assert(p.validateMealRequest(bundle(['2026-12-14','2026-12-21']),catalog,t));
 assert.equal(p.validateMealRequest(bundle(['2026-12-21']),catalog,t),null);
 const ala={...bundle(['2026-12-21']),details:'A LA CARTE ONLY — no four-entree meal bundle\nWeek of December 21, 2026\nSoup'};
 assert.equal(p.validateMealRequest(ala,catalog,Date.parse('2026-12-26T18:59:00Z')),null);
 assert(p.validateMealRequest(ala,catalog,Date.parse('2026-12-26T19:00:00Z')));
 assert.equal(p.validateMealRequest({type:'Catering',details:'Event in a past or future week'},catalog,t),null);
});
function availabilityHarness(at){
 let clock=Date.parse(at),scheduled,callback;const events=[];const nodes=new Map();
 const node=id=>{if(!nodes.has(id))nodes.set(id,{hidden:false,textContent:''});return nodes.get(id);};
 class TestDate extends Date {static now(){return clock;}}
 const listeners={};const window={PatriceOrdering:p,PATRICE_MENUS:catalog.bundleWeeks.map(week=>({week,label:week})),PATRICE_A_LA_CARTE:{week:'2026-12-21'},addEventListener:(name,fn)=>listeners[name]=fn,dispatchEvent:e=>events.push(e.type)};
 const context={window,document:{getElementById:node,addEventListener:()=>{}},Date:TestDate,performance:{now:()=>0},CustomEvent:class{constructor(type){this.type=type;}},fetch:()=>new Promise(()=>{}),AbortSignal:{timeout:()=>null},setTimeout:(fn,ms)=>{callback=fn;scheduled=ms;return 1;},clearTimeout:()=>{}};
 vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(root,'assets/js/availability.js'),'utf8'),context);
 return {window,nodes,events,delay:()=>scheduled,advance:iso=>{clock=Date.parse(iso);callback();}};
}
test('already-open page expires at boundary; upcoming menus remain',()=>{
 const h=availabilityHarness('2026-12-19T18:59:00Z');
 assert.deepEqual(Array.from(h.window.PATRICE_MENUS,m=>m.week),['2026-12-14','2026-12-21']);assert.equal(h.delay(),60000);
 h.advance('2026-12-19T19:00:00Z');assert.deepEqual(Array.from(h.window.PATRICE_MENUS,m=>m.week),['2026-12-21']);assert(h.events.includes('patrice:availability'));
 assert.equal(h.nodes.get('bundleBuilder').hidden,false);
});
test('last week and a la carte disappear, empty state replaces builder',()=>{
 const h=availabilityHarness('2026-12-26T18:59:00Z');assert(h.window.PATRICE_A_LA_CARTE);h.advance('2026-12-26T19:00:00Z');
 assert.equal(h.window.PATRICE_MENUS.length,0);assert.equal(h.window.PATRICE_A_LA_CARTE,null);assert.equal(h.nodes.get('a-la-carte').hidden,true);assert.equal(h.nodes.get('bundleBuilder').hidden,true);assert.equal(h.nodes.get('menuAvailability').textContent,'New menus coming soon');
});

test('January 2027 archived menu data, prices and deadlines match release catalog',()=>{
 const w={}; const context={window:w}; vm.createContext(context);
 vm.runInContext(fs.readFileSync(path.join(root,'menus/2027/01-January/menu-data.js'),'utf8'),context);
 const jan=JSON.parse(fs.readFileSync(path.join(root,'menus/2027/01-January/menu-catalog.json'),'utf8'));
 assert.deepEqual(Array.from(w.PATRICE_MENUS,m=>m.week),jan.bundleWeeks);
 assert.equal(w.PATRICE_A_LA_CARTE,null);
 for(const menu of w.PATRICE_MENUS){
  assert.equal(menu.priceCents,6500);assert.equal(menu.mealCount,4);assert.equal(menu.entrees.length,3);
  const t=p.cutoffAt(menu.week),req={type:'Bundle',menuWeeks:[menu.week],details:menu.label+'\nBundle 1'};
  assert.equal(new Date(t).toISOString().slice(11,19),'19:00:00');
  assert.equal(p.validateMealRequest(req,jan,t-60000),null);
  assert.equal(p.validateMealRequest(req,jan,t-1),null);
  assert(p.validateMealRequest(req,jan,t));
  assert(p.validateMealRequest({...req,details:'A LA CARTE ONLY\n'+req.details},jan,t-1));
 }
});

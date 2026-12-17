'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),proc=require('node:child_process');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
let count=0;
function test(f){f();count++}
const get=(name,file)=>{
 const src=path.join(root,'.agents/skills/marketing-'+name+'-ru/scripts/'+file+'.cjs');
 test(()=>assert.ok(html.includes(fs.readFileSync(src,'utf8').trim()),'Код в HTML расходится с '+file));return require(src);
};
const m=get('math','models'),link=get('utm','link'),editor=get('refresh','decision'),offer=get('offer','audit');
const expected={plan:[200,120,190000],ceiling:[800,30,160000],romi:[80,160000,5000,6],mix:[7500,15000,7500,500,1000],contact:[12,80,15,60000],visits:[1500,600,900,33.33333333],promo:[170,70,1500,70],cohort:[40000,4200,3800,1.10526316],seo:[8.4,280,1.68],geo:[15,35,10,10],test:[1.5,5,6.5,27,1500],event:[150,75,7.5,75000]};
const calc=(id,change={})=>m.calculate(id,{...m.list[id].example,...change}).metrics.map(row=>row.value);
test(()=>assert.deepEqual(Object.keys(m.list).sort(),Object.keys(expected).sort()));
for(const [k,v] of Object.entries(expected)){
 test(()=>assert.deepEqual(calc(k),v));
 test(()=>assert.throws(()=>m.calculate(k,{})));
 test(()=>assert.throws(()=>calc(k,{unknown:0})));
}
test(()=>assert.equal(calc('promo',{price:102,cost:91,units:500,discount:10,campaign:0})[0],6875));
test(()=>assert.equal(calc('event',{fixed:1007,registration:95,show:35,buy:20,margin:1501})[0],100));
test(()=>assert.equal(calc('promo',{price:102,cost:91,units:500,discount:10,campaign:0.000001})[0],6876));
test(()=>assert.equal(calc('event',{fixed:1007.01,registration:95,show:35,buy:20,margin:1501})[0],101));
test(()=>assert.equal(calc('plan',{orders:10,qualified:60,close:30})[0],57));
test(()=>assert.equal(calc('ceiling',{fee:300000})[0],-450));
test(()=>assert.equal(calc('seo',{target:'2,1'})[0],0));
test(()=>assert.equal(calc('romi',{media:0,other:0})[0],null));
test(()=>assert.equal(calc('mix',{newB:0})[0],null));
test(()=>assert.equal(calc('geo',{valid:0,mentions:0,cited:0,both:0})[1],null));
test(()=>assert.equal(calc('test',{sales:90})[4],null));
for(const [id,change] of [['plan',{qualified:0}],['plan',{orders:1.1}],['plan',{close:101}],['plan',{close:''}],['ceiling',{leads:0}],['contact',{paid:300}],['mix',{newB:91}],['cohort',{clients:0}],['visits',{visits:10}],['promo',{discount:40}],['test',{control:0}],['test',{sales:2000}],['event',{registration:1000}],['geo',{both:7}],['geo',{valid:15}],['romi',{revenue:-100}],['seo',{views:null}]]){
 test(()=>assert.throws(()=>calc(id,change)));
}
const x={url:'https://example.org/plan#start',source:'digest',medium:'email',campaign:'winter',content:'top'};
test(()=>assert.equal(link(x),'https://example.org/plan?utm_source=digest&utm_medium=email&utm_campaign=winter&utm_content=top#start'));
for(const url of ['http://example.org/','https://test@example.org/','https://example.org/?utm_source=x','https://example.org/a/12345678999','https://example.org/#test%40example.org','javascript:alert(0)'])test(()=>assert.throws(()=>link({...x,url})));
test(()=>assert.throws(()=>link({...x,source:'a@example.org'})));
const d=(...a)=>editor.decide(a)[0];
for(const [a,b] of [['? no yes ?','Сначала проверьте'],['yes no yes yes','Обновите'],['yes no yes no','Оставьте'],['no no yes ?','Подготовьте отдельную'],['no yes yes ?','Подготовьте предложение'],['no no no ?','Соберите']])test(()=>assert.ok(d(...a.split(' ')).startsWith(b)));
test(()=>assert.throws(()=>d('yes')));
const q=offer.audit('yes yes yes yes no yes ?'.split(' '));
test(()=>assert.deepEqual([q.answered,q.missing.length,q.verify.length],[5,1,1]));
test(()=>assert.throws(()=>offer.audit([])));
const cli=path.join(root,'.agents/skills/marketing-math-ru/scripts/models.cjs');
test(()=>assert.equal(JSON.parse(proc.execFileSync(process.execPath,[cli,'mix','--example'])).metrics[0].value,7500));
test(()=>assert.equal(proc.spawnSync(process.execPath,[cli,'mix','{}']).status,2));
console.log('OK · '+count+' тестов');

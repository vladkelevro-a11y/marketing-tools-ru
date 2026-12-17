'use strict';
const ok = require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),proc=require('node:child_process');
const r=path.join(__dirname,'..'), html=fs.readFileSync(path.join(r,'strategy.html'),'utf8');
let count=0;
function test(action){action();count++}
function load(name){
 const src=path.join(r,'.agents/skills/marketing-'+name+'-ru/scripts/model.cjs');
 const m=require(src);
 test(()=>ok.ok(html.includes(fs.readFileSync(src,'utf8'))));
 test(()=>ok.deepEqual(JSON.parse(proc.execFileSync(process.execPath,[src,'--example'])).metrics,m.calculate(m.example)));
 test(()=>ok.equal(proc.spawnSync(process.execPath,[src,'{}']).status,2));
 test(()=>ok.deepEqual(JSON.parse(proc.execFileSync(process.execPath,[src,'--fields'])),m.fields));
 function calc(x={}){return Object.fromEntries(Object.entries(m.calculate({...m.example,...x})).map(([k,v])=>[k,v.value]))}
 for(const [k] of m.fields){
  test(()=>ok.throws(()=>calc({[k]:''})));
  test(()=>ok.throws(()=>calc({[k]:-1})));
 }
 test(()=>ok.throws(()=>calc({excess:0})));
 return calc;
}
const p=load('media-plan'),u=load('unit-economics'),s=load('sales-team');
function eq(v,expected){test(()=>ok.deepEqual(v,expected))}
eq(p(),{paid:10,gap:0,leads:70,cost:150000,cac:15000,conversion:14.285714,clicksA:600,leadsA:30,paidA:6,cplA:2000,cacA:10000,clicksB:400,leadsB:40,paidB:4,cplB:1500,cacB:15000});
eq(p({target:12}).gap,2);eq(p({target:12}).paid,10);eq(p({payB:5}).paid,8);
eq(p({payA:0,payB:0}).cac,null);eq(p({budgetA:0,budgetB:0}).conversion,null);
eq(p({budgetA:0,cpcA:0}).cacA,null);eq(p({payB:'5,5'}).paid,8.2);
test(()=>ok.throws(()=>p({cpcA:0})));test(()=>ok.throws(()=>p({leadB:101})));
eq(u(),{net:10000,gross:500000,margin:20000,cac:15000,per:5000,after:50000,threshold:10,ceiling:16000,oneLess:-10000});
eq(u({paid:0}).net,-190000);eq(u({paid:0}).cac,null);eq(u({paid:0}).oneLess,null);
eq(u({cost:1007,price:105.07,direct:95,extra:0,fixed:0}).threshold,100);
eq(u({price:30000}).threshold,null);eq(u({price:25000}).margin,-5000);
eq(s(),{balance:20,demand:70,time:3600,limit:90,load:77.777778,needed:1,deficit:0});
eq(s({debt:21}).balance,-1);eq(s({debt:21}).deficit,40);
eq(s({people:0}).needed,1);eq(s({share:0}).needed,null);eq(s({share:0,leads:0}).needed,0);
test(()=>ok.throws(()=>s({people:1.5})));test(()=>ok.throws(()=>s({hours:25})));
eq(s({leads:49.5,debt:12,days:18,hours:4,share:50,minutes:35}),{balance:-1,demand:62,time:2160,limit:61,load:100.462963,needed:2,deficit:10});
const a=p({budgetA:30000,cpcA:50,leadA:10,payA:10,budgetB:0,shared:10000,target:8});
eq([a.leads,a.paid,a.gap],[60,6,2]);
eq(u({paid:a.paid,cost:a.cost,price:12000,direct:4000,extra:1000,fixed:5000}).net,-3000);
eq(s({leads:a.leads,debt:12,days:18,hours:4,share:50,minutes:35}).deficit,360);
eq(JSON.parse(fs.readFileSync(path.join(r,'catalog.json'))).skills.length,17);
console.log('OK · '+count+' тестов')


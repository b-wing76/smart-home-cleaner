import test from "node:test";
import assert from "node:assert/strict";
import {normalize,filterRows,freshSelection,verifiedSupportCount} from "../extension/core.mjs";
const item=(id,name,status,mfr="Loxone",extra=[])=>({friendlyName:name,legacyAppliance:{applianceId:id,manufacturerName:mfr},features:[...(status?[{name:"Reachability",properties:[{reachabilityStatusValue:status}]}]:[]),...extra]});
test("status, native protection, duplicate name, scene protection",()=>{
  const d=normalize([item("SKILL_a","Küche","UNREACHABLE"),item("SKILL_b","Küche","REACHABLE"),item("native","Echo","UNREACHABLE","Amazon"),item("SKILL_unknown","Flur",null),item("SKILL_scene","Szene","UNREACHABLE","Loxone",[{name:"SCENE_TRIGGER"}])]);
  assert.equal(d[0].status,"offline");assert.equal(d[1].status,"online");assert.equal(d[3].status,"unknown");
  assert.equal(d[0].duplicate,true);assert.ok(d[2].protection);assert.ok(d[4].protection);
  assert.deepEqual(filterRows(d,{status:"offline",duplicates:true}).map(x=>x.id),["SKILL_a"]);
});
test("ambiguous IDs are protected; missing IDs are protected",()=>{
  const d=normalize([item("SKILL_a","A","UNREACHABLE"),item("SKILL_a","B","REACHABLE"),item(null,"N","UNREACHABLE")]);
  assert.equal(d.length,2);assert.ok(d.every(x=>x.protection));
});
test("preflight skips changed or protected devices; preserves remaining",()=>{
  const old=normalize([item("SKILL_a","A","UNREACHABLE"),item("SKILL_b","B","UNREACHABLE"),item("SKILL_c","C","UNREACHABLE")]);
  const fresh=normalize([item("SKILL_a","A","REACHABLE"),item("SKILL_b","B","UNREACHABLE")]);
  const result=freshSelection(old,fresh);
  assert.deepEqual(result.ready.map(x=>x.id),["SKILL_b"]);assert.equal(result.skipped.length,2);
});

test("non-SKILL legacy IDs are selectable; genuine protection remains",()=>{
  const d=normalize([item("AAA_123","Steckdose","UNREACHABLE"),item("550e8400-e29b-41d4-a716-446655440000","Lampe","UNREACHABLE","Philips"),item("native_2","Echo","UNREACHABLE",""),item("AAA_scene","Szene","UNREACHABLE","Loxone",[{name:"SCENE_TRIGGER"}]),item("..","Ungültig","UNREACHABLE"),item("AAA_ambiguous","Erster","UNREACHABLE"),item("AAA_ambiguous","Zweiter","UNREACHABLE")]);
  assert.deepEqual(d.filter(x=>!x.protection).map(x=>x.id),["AAA_123","550e8400-e29b-41d4-a716-446655440000"]);
  assert.ok(d[0].caution);assert.equal(d[0].skill,false);
  assert.deepEqual(freshSelection(d.slice(0,2),d).ready.map(x=>x.id),d.slice(0,2).map(x=>x.id));
});

test("support is offered only for fully verified real removals",()=>{
  const marked=[{id:"A"},{id:"B"}], attempted=[{id:"A",accepted:true},{id:"B",accepted:true}];
  assert.equal(verifiedSupportCount(marked,attempted,[],false),2);
  assert.equal(verifiedSupportCount(marked,attempted,[],true),0);
  assert.equal(verifiedSupportCount(marked,attempted,[{id:"A"}],false),0);
  assert.equal(verifiedSupportCount(marked,[{id:"A",accepted:true}],[],false),0);
  assert.equal(verifiedSupportCount(marked,[{id:"A",accepted:true},{id:"B",accepted:false}],[],false),0);
  assert.equal(verifiedSupportCount([],[],[],false),0);
  assert.equal(verifiedSupportCount(marked,attempted,null,false),0);
});

test("ASCII search finds real device names with umlauts without mutating them",()=>{
  const d=normalize([item("AAA_1","Küche Müller","UNREACHABLE")]);
  assert.equal(d[0].name,"Küche Müller");
  assert.equal(filterRows(d,{status:"all",search:"Kueche"}).length,1);
  assert.equal(filterRows(d,{status:"all",search:"Müller"}).length,1);
});

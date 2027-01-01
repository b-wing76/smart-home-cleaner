import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
class Element {
  constructor(tag="div"){this.tag=tag;this.children=[];this.listeners={};this.textContent="";this.className="";this.disabled=false;this.checked=false;this.hidden=false;this.value="";this.classList={add:(s)=>{this.className+=" "+s}}}
  append(...e){this.children.push(...e)}
  replaceChildren(...e){this.children=[...e]}
  addEventListener(name,fn){this.listeners[name]=fn}
  setAttribute(){}
  showModal(){this.open=true}
  close(){this.open=false}
  focus(){}
  async emit(event){return this.listeners[event]?.({preventDefault(){}})}
}
const ids="language supportPanel supportCount dismissSupport host login load demo search status duplicates message total offline online unknown selected visibleCount review export selectNone selectOffline selectVisible rows confirm confirmtext confirmList confirmWarning confirmInput confirmDelete logpanel logsummary logrows exportLog".split(" ");
const dom=Object.fromEntries(ids.map(id=>[id,new Element()]));
dom.host.value="https://alexa.amazon.de";dom.status.value="offline";dom.language.value="de";dom.supportPanel.hidden=true;dom.logpanel.hidden=true;
const $=id=>dom[id];
const item=(id,name,status,mfr="Loxone")=>({friendlyName:name,legacyAppliance:{applianceId:id,manufacturerName:mfr},features:[{name:"Reachability",properties:[{reachabilityStatusValue:status}]}]});
let inventory=[item("SKILL_a#x","Alt 1","UNREACHABLE"),item("AAA_other-id","Alt 2","UNREACHABLE"),item("native","Echo","UNREACHABLE","Amazon"),item("SKILL_live","Aktiv","REACHABLE")];
const deletes=[];
let deleteMode="noop";
globalThis.document={getElementById:$,createElement:t=>new Element(t),cookie:"notcsrf=OTHER; csrf=TEST_ONLY=; session=SECRET_NOT_FOR_HEADERS",querySelectorAll:()=>[],documentElement:{lang:"de"}};
globalThis.location={origin:"https://alexa.amazon.de"};
globalThis.fetch=async (path,options)=>{
  assert.equal(options.credentials,"same-origin");
  assert.equal(options.headers.csrf,"TEST_ONLY=");
  assert.equal(options.headers["anti-csrftoken-a2z"],"TEST_ONLY=");
  assert.ok(!JSON.stringify(options.headers).includes("SECRET_NOT_FOR_HEADERS"));
  assert.ok(!JSON.stringify(options.headers).includes("OTHER"));
  if(path==="/nexus/v1/graphql"&&options.method==="POST")return {status:200,ok:true,json:async()=>({data:{endpoints:{items:structuredClone(inventory)}}})};
  if(path.startsWith("/api/phoenix/appliance/")&&options.method==="DELETE"){
    const id=decodeURIComponent(path.split("/api/phoenix/appliance/")[1]);deletes.push(id);if(deleteMode==="success")inventory=inventory.filter(x=>x.legacyAppliance.applianceId!==id);
    return {status:200,ok:true};
  }
  throw Error("Unexpected request");
};
const tab={id:1,url:"https://alexa.amazon.de/api/behaviors/entities"};
globalThis.chrome={tabs:{get:async()=>tab,query:async()=>[tab],create:async()=>tab},scripting:{executeScript:async({func,args})=>[{result:await func(...args)}]}};
const wait=async(fn)=>{for(let i=0;i<80;i++){if(fn())return;await new Promise(r=>setTimeout(r,50));}throw Error("timeout")};
test("UI demo, confirmation, mock Amazon preflight/delete/verify, protection",async()=>{
  await import("../extension/dashboard.mjs");
  await $("demo").emit("click");
  assert.equal($("total").textContent,6);
  assert.equal($("offline").textContent,4);
  $("status").value="all";await $("status").emit("change");
  await $("selectVisible").emit("click");assert.equal($("selected").textContent,5);
  await $("selectNone").emit("click");
  $("status").value="offline";await $("status").emit("change");
  await $("selectOffline").emit("click");
  assert.equal($("selected").textContent,3);
  await $("review").emit("click");
  assert.equal($("confirmDelete").disabled,true);
  $("confirmInput").value="LÖSCHEN";await $("confirmInput").emit("input");assert.equal($("confirmDelete").disabled,true);
  $("confirmInput").value="DELETE";await $("confirmInput").emit("input");assert.equal($("confirmDelete").disabled,false);await $("confirmDelete").emit("click");
  await wait(()=>$("total").textContent===3);
  assert.equal($("logrows").children.length,3);assert.equal(deletes.length,0);
  assert.equal($("supportPanel").hidden,true);
  $("language").value="en";await $("language").emit("change");assert.equal(document.documentElement.lang,"en");
  assert.match($("visibleCount").textContent,/shown/);
  $("language").value="de";await $("language").emit("change");
  await $("login").emit("click");await $("load").emit("click");
  assert.equal($("total").textContent,4);
  await $("selectOffline").emit("click");assert.equal($("selected").textContent,2);
  await $("review").emit("click");
  assert.match($("confirmWarning").textContent,/andere Smart-Home-ID/);
  $("confirmInput").value="LÖSCHEN";await $("confirmInput").emit("input");assert.equal($("confirmDelete").disabled,true);
  $("confirmInput").value="DELETE";await $("confirmInput").emit("input");assert.equal($("confirmDelete").disabled,false);await $("confirmDelete").emit("click");
  await wait(()=>$("selected").textContent===0&&!$("load").disabled);
  assert.equal($("total").textContent,4);
  assert.deepEqual(deletes,["SKILL_a#x","AAA_other-id"]);
  assert.equal($("supportPanel").hidden,true); // 200 OK without removal is not success
  deleteMode="success";deletes.length=0;
  await $("selectOffline").emit("click");
  $("language").value="en";await $("language").emit("change");
  await $("review").emit("click");
  $("confirmInput").value="LÖSCHEN";await $("confirmInput").emit("input");assert.equal($("confirmDelete").disabled,true);
  $("confirmInput").value="delete";await $("confirmInput").emit("input");assert.equal($("confirmDelete").disabled,false);
  await $("confirmDelete").emit("click");
  await wait(()=>$("total").textContent===2);
  assert.equal($("supportPanel").hidden,false);
  assert.match($("supportCount").textContent,/2 device/);
  $("language").value="de";await $("language").emit("change");
  assert.match($("supportCount").textContent,/2 Geraet/);
  await $("dismissSupport").emit("click");assert.equal($("supportPanel").hidden,true);
  assert.deepEqual(deletes,["SKILL_a#x","AAA_other-id"]);
  assert.equal($("selected").textContent,0);
  assert.ok($("logrows").children.some(r=>r.children[1].textContent==="Nicht mehr gelistet"));
  assert.equal(inventory.length,2);
});

test("PayPal options include 3, 5, 10 EUR and custom amount; each opens only on an explicit click without a referrer",()=>{
  const html=readFileSync(new URL("../extension/dashboard.html",import.meta.url),"utf8");
  assert.match(html,/id="supportPanel" hidden/);
  assert.match(html,/id="persistentSupportLink"[^>]+href="https:\/\/paypal.me\/bjoernfluegel"[^>]+target="_blank"[^>]+rel="noopener noreferrer"/);
  assert.match(html,/id="helpLink"[^>]+href="guide.html"/);
  assert.match(html,/placeholder="DELETE"/);
  assert.ok(!/[äöüÄÖÜß]/.test(html));
  assert.match(html,/id="supportLink"[^>]+href="https:\/\/paypal.me\/bjoernfluegel"[^>]+target="_blank"[^>]+rel="noopener noreferrer"/);
  const urls = ["https://paypal.me/bjoernfluegel/3EUR","https://paypal.me/bjoernfluegel/5EUR","https://paypal.me/bjoernfluegel/10EUR","https://paypal.me/bjoernfluegel"];
  const header=html.match(/<div class="support-header-group"[^>]*>(.*?)<\/div>/s)[1];
  const success=html.match(/<div class="support-actions"[^>]*>(.*?)<\/div>/s)[1];
  const guide=readFileSync(new URL("../extension/guide.html",import.meta.url),"utf8");
  for(const section of [header,success,guide]){
    const links=[...section.matchAll(/<a [^>]*href="(https:\/\/paypal.me\/bjoernfluegel[^"]*)"[^>]*target="_blank"[^>]*rel="noopener noreferrer"[^>]*>/g)].map(m=>m[1]);
    assert.deepEqual(links,urls);
  }
  assert.ok(!html.includes('<script src="https://'));
});

test("legal information and third-party notices are packaged and linked without a fake imprint",()=>{
  const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
  for(const name of ["dashboard","guide"]){
    assert.match(read("extension/"+name+".html"),/href="legal.html"/);
  }
  const legal=read("extension/legal.html");
  assert.match(legal,/Bjoern Fluegel/);
  assert.match(legal,/https:\/\/github.com\/b-wing76/);
  assert.match(legal,/kein als vollstaendig ausgewiesenes Impressum/);
  assert.ok(!/[äöüÄÖÜß]/.test(legal));
  for(const [name,owner] of [["VikiCore","VikiCore"],["EGulinsky","Eugen Gulinsky"]]){
    const path="third-party-licenses/"+name+"-MIT.txt";
    assert.ok(legal.includes(path));
    const licence=read("extension/"+path);
    assert.match(licence,/MIT License/);
    assert.ok(licence.includes("Copyright (c) 2026 "+owner));
    assert.match(licence,/permission notice shall be included/);
  }
});

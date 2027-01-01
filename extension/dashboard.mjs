// Copyright (c) 2027 Bjoern Fluegel | Freeware; see LICENSE.md and NOTICE.md.
import {hosts,loginPath,queries,normalize,filterRows,label,freshSelection,delay,verifiedSupportCount} from "./core.mjs";
import {localize,localizeStatic} from "./i18n.mjs";
const $=id=>document.getElementById(id);
let lang="de", supportOffered=false, supportCount=0;
const t=(de,en)=>lang==="en"?en:de;
const loc=value=>localize(value,lang);
const displayName=name=>name==="(ohne Namen)"?loc(name):name;
const confirmWord=()=>"DELETE";
const validConfirmation=()=>$("confirmInput").value.trim().toUpperCase()===confirmWord();
let devices=[], selected=new Set(), log=[], busy=false, demo=false, loaded=false, tabId=null;
let loadedHost=null;
const controls=["host","login","load","demo","search","status","duplicates","language"];
const make=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e;};
let lastNotice={de:"Noch keine Geraete geladen. Es werden keine Zugangsdaten an den Entwickler uebertragen.",en:"No devices loaded. No account credentials are sent to the developer.",cls:""};
const showNotice=()=>{$("message").textContent=t(lastNotice.de,lastNotice.en);$("message").className="notice"+(lastNotice.cls?" "+lastNotice.cls:"");};
const notice=(de,cls="",en=de)=>{lastNotice={de,en,cls};showNotice();};
const errorText=e=>loc(String(e?.message||e).slice(0,350));
const currentHost=()=>{const h=$("host").value;if(!hosts.includes(h))throw Error(t("Ungueltige Amazon-Region.","Invalid Amazon region."));return h;};
function setBusy(on){busy=on;for(const id of controls) $(id).disabled=on;render();}
function hideSupport(){supportCount=0;$("supportPanel").hidden=true;}
function updateSupportCount(){if(supportCount>0)$("supportCount").textContent=t(supportCount+(supportCount===1?" Geraet":" Geraete")+" bei der Kontrolle nicht mehr gelistet.",supportCount+(supportCount===1?" device":" devices")+" no longer listed after verification.");}
function offerSupport(count){
  if(!count||demo||supportOffered)return;
  supportCount=count;supportOffered=true;updateSupportCount();$("supportPanel").hidden=false;
}
$("dismissSupport").addEventListener("click",hideSupport);
function clear(){devices=[];selected.clear();loaded=false;demo=false;loadedHost=null;hideSupport();render();}
function visible(){return filterRows(devices,{search:$("search").value,status:$("status").value,duplicates:$("duplicates").checked});}
function render(){
  const rows=visible(), body=$("rows");body.replaceChildren();
  $("total").textContent=loaded?devices.length:"-";
  for(const s of ["offline","online","unknown"]) $(s).textContent=loaded?devices.filter(d=>d.status===s).length:"-";
  $("selected").textContent=selected.size;
  $("visibleCount").textContent=rows.length+t(" angezeigt"," shown")+(demo?" | DEMO":"");
  $("review").disabled=busy||!selected.size;
  $("export").disabled=busy||!loaded;
  $("selectNone").disabled=busy||!selected.size;
  $("selectVisible").disabled=busy||!rows.some(d=>!d.protection&&!selected.has(d.id));
  $("selectOffline").disabled=busy||!rows.some(d=>d.status==="offline"&&!d.protection&&!selected.has(d.id));
  if(!rows.length){const tr=make("tr",""),td=make("td",loaded?t("Keine passenden Geraete. Aendere ggf. den Filter.","No matching devices. Try changing the filter."):t("Lade deine Geraete, um zu beginnen.","Load your devices to get started."),"empty");td.colSpan=6;tr.append(td);body.append(tr);return;}
  for(const d of rows){
    const tr=document.createElement("tr");if(selected.has(d.id))tr.classList.add("checked");
    const td=document.createElement("td"), cb=document.createElement("input");cb.type="checkbox";cb.checked=selected.has(d.id);cb.disabled=busy||!!d.protection;
    cb.setAttribute("aria-label",displayName(d.name)+t(" auswaehlen"," - select"));
    cb.addEventListener("change",()=>{if(cb.checked)selected.add(d.id);else selected.delete(d.id);render();});td.append(cb);tr.append(td);
    const name=make("td",displayName(d.name));if(d.id)name.title=d.id;tr.append(name);
    const st=document.createElement("td");st.append(make("span",label(d,lang),"badge "+d.status));tr.append(st);
    tr.append(make("td",d.manufacturer||"-"),make("td",d.added||"-"),make("td",[loc(d.protection||d.caution),d.duplicate?t("Doppelter Name","Duplicate name"):"",d.status==="unknown"&&d.hint?t("Alter Status: ","Previous state: ")+d.hint:"",d.via].filter(Boolean).join(" | ")||"-"));
    body.append(tr);
  }
}
// Executed inside the user's Amazon tab's isolated world. Credentials and
// the optional CSRF cookie stay in that tab and are never returned or logged.
async function amazonRequest({host,method,path,query}){
  if(location.origin!==host || !["POST","DELETE"].includes(method))return {error:"Falscher Amazon-Tab."};
  if(method==="POST" && path!=="/nexus/v1/graphql")return {error:"Unzulaessige Anfrage."};
  if(method==="DELETE" && !path.startsWith("/api/phoenix/appliance/"))return {error:"Unzulaessiges Loeschziel."};
  try{
    const headers={"Accept":"application/json","Content-Type":"application/json"};
    let token="";
    for(const entry of document.cookie.split(";")){
      const separator=entry.indexOf("=");
      if(separator<0 || entry.slice(0,separator).trim()!=="csrf")continue;
      token=entry.slice(separator+1).trim();
      break;
    }
    if(token){headers.csrf=token;headers["anti-csrftoken-a2z"]=token;}
    const r=await fetch(path,{method,headers,credentials:"same-origin",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(20000),...(query?{body:JSON.stringify({query})}:{})});
    if(method==="DELETE")return {status:r.status,ok:r.ok};
    let data;
    try{data=await r.json();}catch{return {status:r.status,error:"Keine JSON-Antwort; Anmeldung oder Schnittstelle pruefen."};}
    return {status:r.status,ok:r.ok,data};
  }catch(e){return {error:"Amazon-Anfrage fehlgeschlagen (Anmeldung, Netzwerk oder Schnittstelle pruefen)."};}
}
async function findTab(host){
  if(tabId!==null){try{const t=await chrome.tabs.get(tabId);if(t.url&&new URL(t.url).origin===host)return tabId;}catch{}}
  const tabs=await chrome.tabs.query({url:host+"/*"});
  const found=tabs.find(t=>t.url&&new URL(t.url).origin===host);
  if(!found)throw Error(t("Kein Amazon-Tab fuer diese Region gefunden. Klicke auf 'Amazon oeffnen', melde dich ggf. an und lade erneut.","No Amazon tab for this region. Click Open Amazon, sign in if needed and reload."));
  tabId=found.id;return tabId;
}
async function api(host,method,path,query=null){
  const id=await findTab(host);
  const response=await chrome.scripting.executeScript({target:{tabId:id},func:amazonRequest,args:[{host,method,path,query}]});
  const result=response[0]?.result;
  if(!result)throw Error(t("Keine Antwort aus dem Amazon-Tab. Lass ihn waehrend der Bereinigung geoeffnet.","No response from the Amazon tab. Keep it open during cleanup."));
  return result;
}
async function getDevices(host){
  let last="";
  for(const query of queries){
    const result=await api(host,"POST","/nexus/v1/graphql",query);
    if(result.error)throw Error(loc(result.error));
    if(!result.ok)throw Error(t("Amazon meldet HTTP "+result.status+". Anmeldung bzw. Region pruefen.","Amazon returned HTTP "+result.status+". Check your sign-in or region."));
    if(result.data?.errors?.length){last=t("GraphQL-Felder nicht verfuegbar","GraphQL fields unavailable");continue;}
    const items=result.data?.data?.endpoints?.items;
    if(Array.isArray(items))return normalize(items);
    last=t("Unerwartete Antwortstruktur","Unexpected response structure");
  }
  throw Error(t("Geraeteliste konnte nicht gelesen werden: "+last+". Moeglicherweise hat Amazon seine Schnittstelle geaendert.","Could not read the devices: "+last+". Amazon may have changed its interface."));
}
$("login").addEventListener("click",async()=>{
  try{const t=await chrome.tabs.create({url:currentHost()+loginPath});tabId=t.id;notice("Melde dich bei Amazon an, falls erforderlich. Wenn JSON oder eine Alexa-Seite angezeigt wird, kehre zu diesem Tab zurueck und klicke 'Geraete laden'.","","Sign in to Amazon if needed. If JSON or an Alexa page is shown, return to this tab and click Load devices.");}
  catch(e){notice(errorText(e),"error");}
});
$("host").addEventListener("change",()=>{tabId=null;clear();notice("Region geaendert. Amazon oeffnen und Geraete laden.","","Region changed. Open Amazon and load devices.");});
$("load").addEventListener("click",async()=>{
  clear();setBusy(true);notice("Geraeteliste wird gelesen ...","","Reading the device list ...");
  try{const host=currentHost();devices=await getDevices(host);loaded=true;loadedHost=host;
    notice(devices.length+" Geraete geladen, "+devices.filter(d=>!d.protection).length+" auswaehlbar. Auch Geraete mit anderen Smart-Home-IDs sind waehlbar. Pruefe bei Bedarf 'Alle Geraete'.","",devices.length+" devices loaded, "+devices.filter(d=>!d.protection).length+" selectable. Other smart-home IDs can be selected. Check All devices if needed.");
  }catch(e){notice(errorText(e),"error");}
  finally{setBusy(false);}
});
const demoItems=[
  {friendlyName:"Wohnzimmer Licht (alt)",legacyAppliance:{applianceId:"SKILL_demo_old1",manufacturerName:"Loxone"},features:[{name:"Reachability",properties:[{reachabilityStatusValue:"UNREACHABLE"}]}]},
  {friendlyName:"Terrasse Steckdose",legacyAppliance:{applianceId:"AAA_demo_old2",manufacturerName:"Smart Life"},features:[{name:"Reachability",properties:[{reachabilityStatusValue:"UNREACHABLE"}]}]},
  {friendlyName:"Kueche Licht",legacyAppliance:{applianceId:"SKILL_demo_old3",manufacturerName:"Loxone"},features:[{name:"Reachability",properties:[{reachabilityStatusValue:"UNREACHABLE"}]}]},
  {friendlyName:"Kueche Licht",legacyAppliance:{applianceId:"SKILL_demo_ok",manufacturerName:"Philips Hue"},features:[{name:"Reachability",properties:[{reachabilityStatusValue:"REACHABLE"}]}]},
  {friendlyName:"Flur Sensor",legacyAppliance:{applianceId:"SKILL_demo_unknown",manufacturerName:"Shelly"}},
  {friendlyName:"Echo Show",legacyAppliance:{applianceId:"native_demo",manufacturerName:"Amazon"},features:[{name:"Reachability",properties:[{reachabilityStatusValue:"UNREACHABLE"}]}]}
];
$("demo").addEventListener("click",()=>{clear();demo=true;loaded=true;devices=normalize(demoItems);notice("DEMO: Fiktive Geraete. Es werden keine Amazon-Anfragen und keine echten Loeschungen durchgefuehrt.","demo","DEMO: Fictional devices. No Amazon requests or real removals are performed.");render();});
for(const id of ["search","status","duplicates"])$(id).addEventListener(id==="search"?"input":"change",render);
$("selectOffline").addEventListener("click",()=>{for(const d of visible())if(d.status==="offline"&&!d.protection)selected.add(d.id);render();});
$("selectVisible").addEventListener("click",()=>{for(const d of visible())if(!d.protection)selected.add(d.id);render();});
$("selectNone").addEventListener("click",()=>{selected.clear();render();});
function download(name,data){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
$("export").addEventListener("click",()=>download("Alexa-Inventar-"+new Date().toISOString().slice(0,10)+".json",{demo,host:loadedHost,createdAt:new Date().toISOString(),devices}));
$("exportLog").addEventListener("click",()=>download("Alexa-Loeschprotokoll-"+new Date().toISOString().slice(0,10)+".json",log));
$("review").addEventListener("click",()=>{
  const marked=devices.filter(d=>selected.has(d.id)&&!d.protection);if(!marked.length)return;
  $("confirmtext").textContent=marked.length+t(" Geraet(e) wurden ausgewaehlt."," device(s) selected.")+(demo?t(" Nur Simulation."," Simulation only."):"");
  $("confirmList").replaceChildren(...marked.map(d=>make("div",displayName(d.name)+" | "+label(d,lang)+" | "+(d.manufacturer||t("Hersteller unbekannt","Unknown manufacturer"))+(d.caution?" | "+loc(d.caution):""))));
  const nonOffline=marked.filter(d=>d.status!=="offline").length;
  const nonSkill=marked.filter(d=>!d.skill).length;
  $("confirmWarning").textContent=(nonSkill?nonSkill+t(" ausgewaehlte Geraete haben eine andere Smart-Home-ID als SKILL_. Pruefe, ob sie wirklich entfernt werden sollen. "," selected devices have another smart-home ID. Check that you really want to remove them. "):"")+(nonOffline?nonOffline+t(" markierte Geraete sind erreichbar oder haben einen unbekannten Status. Pruefe diese besonders sorgfaeltig. "," selected devices are reachable or have an unknown status. Check them particularly carefully. "):"")+t("Die Liste wird vor dem Entfernen erneut geprueft. Die Loeschung kann nicht rueckgaengig gemacht werden.","The list will be checked again before removal. Removing devices cannot be undone.");
  $("confirmInput").value="";$("confirmDelete").disabled=true;$("confirm").showModal();$("confirmInput").focus();
});
$("confirmInput").addEventListener("input",()=>{$("confirmDelete").disabled=!validConfirmation();});
$("confirmDelete").addEventListener("click",e=>{e.preventDefault();if(!validConfirmation()||busy)return;$("confirm").close();removeSelected();});
function record(d,result,detail){log.push({time:new Date().toISOString(),demo,name:d.name,id:d.id,result,detail});}
function showLog(){
  $("logpanel").hidden=false;
  $("logsummary").textContent=log.length+t(" Eintraege in dieser Sitzung. 'Nicht mehr gelistet' bedeutet, dass der Eintrag bei der Kontrolle fehlte."," entries in this session. No longer listed means the entry was absent during verification.");
  $("logrows").replaceChildren(...log.map(d=>{const tr=document.createElement("tr");tr.append(make("td",displayName(d.name)),make("td",loc(d.result)),make("td",loc(d.detail)));return tr;}));
}
async function removeSelected(){
  const marked=devices.filter(d=>selected.has(d.id)&&!d.protection), isDemo=demo, host=loadedHost;
  if(!marked.length)return;
  hideSupport();setBusy(true);notice(isDemo?"Simuliere Bereinigung ...":"Pruefe ausgewaehlte Geraete vor dem Entfernen ...",isDemo?"demo":"",isDemo?"Simulating cleanup ...":"Checking selected devices before removal ...");
  const attempted=[];
  try{
    const latest=isDemo?devices:await getDevices(host);
    const {ready,skipped}=freshSelection(marked,latest);
    for(const d of skipped)record(d,d.result,d.detail);
    devices=latest;
    for(let i=0;i<ready.length;i++){
      const d=ready[i];notice((isDemo?"Demo: ":"")+"Bearbeite "+(i+1)+" von "+ready.length+": "+d.name,isDemo?"demo":"",(isDemo?"Demo: ":"")+"Processing "+(i+1)+" of "+ready.length+": "+d.name);
      if(isDemo){attempted.push(d);continue;}
      let r;
      try{r=await api(host,"DELETE","/api/phoenix/appliance/"+encodeURIComponent(d.id));}
      catch(e){r={error:errorText(e)};}
      attempted.push({...d,http:r.status||null,accepted:!!r.ok&&r.status>=200&&r.status<300});
      // Stop after auth, transport and rate-limit errors, do not repeat deletes.
      if(r.error||[401,403,429].includes(r.status)||r.status>=500){
        for(const x of ready.slice(i+1))record(x,"Uebersprungen","Abbruch nach Amazon- oder Netzwerkfehler");
        break;
      }
      await delay(500);
    }
    if(isDemo){
      const ids=new Set(attempted.map(d=>d.id));devices=devices.filter(d=>!ids.has(d.id));
      for(const d of attempted)record(d,"Simuliert entfernt","Keine Verbindung zu Amazon");
    }else if(attempted.length){
      let final;
      try{await delay(900);final=await getDevices(host);}
      catch(e){for(const d of attempted)record(d,"Nicht verifiziert",d.http?"HTTP "+d.http+"; Kontrollabfrage fehlgeschlagen":"Anfrage unklar; Kontrollabfrage fehlgeschlagen");throw e;}
      devices=final;
      const ids=new Set(final.map(d=>d.id));
      for(const d of attempted)record(d,ids.has(d.id)?"Noch gelistet":"Nicht mehr gelistet",d.http?"HTTP "+d.http:"Anfrage unklar; Liste kontrolliert");
      offerSupport(verifiedSupportCount(marked,attempted,final,isDemo));
    }
    notice(isDemo?"Demo abgeschlossen. Es wurden keine echten Geraete geloescht.":"Bereinigung abgeschlossen. Kontrolliere die Ergebnisse im Loeschprotokoll.",isDemo?"demo":"",isDemo?"Demo completed. No real devices were removed.":"Cleanup completed. Review the results in the removal log.");
  }catch(e){notice("Vorgang gestoppt: "+errorText(e),"error","Process stopped: "+errorText(e));}
  finally{selected.clear();setBusy(false);showLog();}
}
function applyLanguage(){
  lang=$("language").value==="en"?"en":"de";
  localizeStatic(document,lang);
  showNotice();updateSupportCount();
  if(!$("logpanel").hidden && log.length)showLog();
  render();
}
$("language").addEventListener("change",applyLanguage);
applyLanguage();

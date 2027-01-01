// Copyright (c) 2027 Bjoern Fluegel | Freeware; see LICENSE.md and NOTICE.md.
export const hosts = [
  "https://alexa.amazon.de", "https://layla.amazon.com",
  "https://alexa.amazon.com", "https://pitangui.amazon.com"
];
export const loginPath = "/api/behaviors/entities?skillId=amzn1.ask.1p.smarthome";
const str = v => typeof v === "string" ? v : "";
const key = s => str(s).trim().toLocaleLowerCase("de");
// Permit searching actual umlauted device names from an international keyboard.
const searchKey = s => key(s).replace(/\u00e4/g,"ae").replace(/\u00f6/g,"oe").replace(/\u00fc/g,"ue").replace(/\u00df/g,"ss");
export const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
// These selection sets express the device fields required by this application.
// A narrower selection is attempted only when the server does not expose a field.
function deviceSelection(legacyFields, withReachability) {
  const legacy = ["applianceId", ...legacyFields].join(" ");
  const parts = ["friendlyName", `legacyAppliance { ${legacy} }`];
  if(withReachability) {
    parts.push("features { name properties { ... on Reachability { reachabilityStatusValue } } }");
  }
  return `{ endpoints { items { ${parts.join(" ")} } } }`;
}
export const queries = [
  deviceSelection(["manufacturerName", "connectedVia", "applianceNetworkState"], true),
  deviceSelection(["manufacturerName"], true),
  deviceSelection([], true),
  deviceSelection(["manufacturerName", "applianceNetworkState"], false),
  deviceSelection([], false)
];
export function normalize(items) {
  if (!Array.isArray(items)) throw Error("Keine gueltige Geraeteliste erhalten.");
  return items.filter(x => x && typeof x === "object").map((x,i) => {
    const a = x.legacyAppliance || {};
    const id = str(a.applianceId), manufacturer = str(a.manufacturerName);
    const features = Array.isArray(x.features) ? x.features : [];
    const states = features.flatMap(f => Array.isArray(f?.properties) ? f.properties : [])
      .map(p => str(p?.reachabilityStatusValue).toUpperCase()).filter(Boolean);
    let status = "unknown";
    if (states.length && states.every(x => x === "UNREACHABLE")) status = "offline";
    if (states.length && states.every(x => x === "REACHABLE")) status = "online";
    const legacy = a.applianceNetworkState;
    const hint = str(legacy?.reachability);
    const name = str(x.friendlyName).trim() || "(ohne Namen)";
    // Alexa's smart-home list can contain legacy appliance IDs without SKILL_.
    // These are eligible for explicit selection, never an automatic deletion.
    // Keep unambiguous no-ID, scene and recognizable Amazon hardware guards.
    const skill = /^SKILL_.+/i.test(id);
    const scene = features.some(f => /scene|activity.trigger/i.test(str(f?.name)));
    const amazonHardware = /^(amazon|amazon\.com|amazon technologies)(\b|$)/i.test(manufacturer) ||
      /\becho(?:\s*(dot|show|studio|pop|plus|spot|auto|flex|hub))?\b|\bfire\s*tv\b/i.test(name);
    const validId = !!id.trim() && id===id.trim() && id!== "." && id!== ".." && !/[\u0000-\u001f\u007f]/.test(id);
    let protection = !validId ? "Keine gueltige Loesch-ID" :
      scene ? "Szene geschuetzt" : amazonHardware ? "Amazon-Geraet geschuetzt" : "";
    const caution = !skill && !protection ? "Weitere Smart-Home-ID - Geraet pruefen" : "";
    const via = typeof a.connectedVia === "string" ? a.connectedVia : "";
    const created = legacy?.createdAt;
    let added = "";
    if ((typeof created === "number" || typeof created === "string") && created) {
      const dt = new Date(typeof created === "string" && /^\d+$/.test(created) ? Number(created) : created);
      if (Number.isFinite(dt.valueOf())) added = dt.toLocaleString("de-DE");
    }
    return {row:i, id, name, manufacturer, via, added, status, hint, protection, caution, skill, duplicate:false};
  }).reduce((arr,d)=>{
    // A duplicated ID must never be sent twice.
    if(d.id && arr.some(a=>a.id===d.id)) {
      const a=arr.find(a=>a.id===d.id);
      a.protection = "Mehrdeutige Loesch-ID"; a.caution=""; return arr;
    }
    arr.push(d); return arr;
  },[]).map((d,i,all) => ({...d, duplicate:all.some((x,j)=>i!==j && key(x.name)===key(d.name) && d.name!=="(ohne Namen)")}));
}
export const label = (d,lang="de") => lang==="en"?(({offline:"Unreachable",online:"Reachable",unknown:"Unknown"})[d.status]||"Unknown"):(({offline:"Nicht erreichbar",online:"Erreichbar",unknown:"Unbekannt"})[d.status] || "Unbekannt");
export function filterRows(devices, {search="", status="offline", duplicates=false} = {}) {
  const q = searchKey(search);
  return devices.filter(d => (status==="all" || d.status===status || (status==="protected" && !!d.protection)) &&
    (!duplicates || d.duplicate) &&
    (!q || [d.name,d.manufacturer,d.via,d.added,d.id].some(x=>searchKey(x).includes(q))));
}
export function freshSelection(selected, current) {
  const map = new Map(current.filter(x=>x.id).map(d=>[d.id,d]));
  const ready=[], skipped=[];
  for(const old of selected) {
    const now=map.get(old.id);
    let reason="";
    if(!now) reason="Nicht mehr gelistet";
    else if(now.protection) reason=now.protection;
    else if(old.protection) reason=old.protection;
    else if(old.name!==now.name || old.manufacturer!==now.manufacturer) reason="Geraetedaten geaendert";
    else if(old.status!==now.status) reason="Status geaendert - erneut auswaehlen";
    if(reason) skipped.push({name:old.name,id:old.id,result:"Uebersprungen",detail:reason});
    else ready.push(now);
  }
  return {ready, skipped};
}

// A verified result requires both a successful DELETE response and absence
// from the fresh device inventory. A demo, skipped or partially unsuccessful
// run must never display a solicitation.
export function verifiedSupportCount(marked, attempted, final, demo=false) {
  if(demo || !Array.isArray(marked) || !Array.isArray(attempted) || !Array.isArray(final) ||
      !marked.length || marked.length!==attempted.length)return 0;
  const ids=new Set(final.map(d=>d.id));
  const tried=new Map(attempted.map(d=>[d.id,d]));
  if(marked.some(d=>!d.id || !tried.get(d.id)?.accepted || ids.has(d.id)))return 0;
  if(tried.size!==marked.length)return 0;
  return marked.length;
}

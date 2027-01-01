// Copyright (c) 2027 Bjoern Fluegel | Freeware; see LICENSE.md and NOTICE.md.
const EN = new Map([
  ["Keine gueltige Loesch-ID","No valid removal ID"],
  ["Szene geschuetzt","Protected scene"],
  ["Amazon-Geraet geschuetzt","Protected Amazon device"],
  ["Mehrdeutige Loesch-ID","Ambiguous removal ID"],
  ["Weitere Smart-Home-ID - Geraet pruefen","Other smart-home ID - check device"],
  ["Nicht mehr gelistet","No longer listed"],
  ["Uebersprungen","Skipped"],
  ["Geraetedaten geaendert","Device details changed"],
  ["Status geaendert - erneut auswaehlen","Status changed - select again"],
  ["Simuliert entfernt","Removed in simulation"],
  ["Keine Verbindung zu Amazon","No connection to Amazon"],
  ["Abbruch nach Amazon- oder Netzwerkfehler","Stopped after an Amazon or network error"],
  ["Nicht verifiziert","Not verified"],
  ["Noch gelistet","Still listed"],
  ["Falscher Amazon-Tab.","Incorrect Amazon tab."],
  ["Unzulaessige Anfrage.","Invalid request."],
  ["Unzulaessiges Loeschziel.","Invalid removal target."],
  ["Keine JSON-Antwort; Anmeldung oder Schnittstelle pruefen.","No JSON response; check your sign-in or the interface."],
  ["Amazon-Anfrage fehlgeschlagen (Anmeldung, Netzwerk oder Schnittstelle pruefen).","Amazon request failed (check sign-in, network or interface)."],
  ["Keine gueltige Geraeteliste erhalten.","No valid device list received."],
  ["(ohne Namen)","(unnamed)"],
]);
export function localize(value, lang) {
  if(lang!=="en"||typeof value!=="string")return value;
  return EN.get(value)??value
    .replace("Kontrollabfrage fehlgeschlagen","verification request failed")
    .replace("Anfrage unklar","Request outcome unclear")
    .replace("Liste kontrolliert","list checked");
}
export function localizeStatic(doc, lang) {
  for(const [selector,attr,prop] of [
    ["[data-en]","data-en","textContent"],
    ["[data-en-placeholder]","data-en-placeholder","placeholder"],
    ["[data-en-aria]","data-en-aria","aria-label"]
  ]) {
    for(const element of doc.querySelectorAll(selector)) {
      const storage=attr.replace("data-en","data-de");
      if(!element.hasAttribute(storage)){
        element.setAttribute(storage,prop==="aria-label"?(element.getAttribute(prop)||""):(element[prop]||""));
      }
      const value=element.getAttribute(lang==="en"?attr:storage);
      if(prop==="aria-label")element.setAttribute(prop,value);
      else element[prop]=value;
    }
  }
  doc.documentElement.lang=lang;
}

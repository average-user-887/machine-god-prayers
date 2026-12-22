// Fictional paper-slice reference model. Not a real safety or access controller.
const options = Object.freeze({board:[12,18], manual:[20,26]});
function impression(name) {
  return ({A:"line-broken", B:"mirror", C:"ready", D:"third-mark"})[name] ?? "unknown-print";
}
function decision(s) {
  if (s.occupied) return "clear-existing-only";
  if (s.revoked) return "permission-returned";
  if (!Object.hasOwn(options,s.route)) return "choose-route";
  const [start,end]=options[s.route];
  if (!Number.isInteger(s.minute) || s.minute < start) return "window-not-open";
  if (s.minute >= end) return "window-expired";
  if (s.minute + 6 > end) return "needs-six-minute-window";
  if (!s.clinicAck || !s.marketAck) return "second-reply-not-received";
  if (s.clinicAck.revision !== s.revision || s.marketAck.revision !== s.revision ||
      s.clinicAck.route !== s.route || s.marketAck.route !== s.route)
    return "stale-or-wrong-window";
  if (!s.independentClear) return "await-clear-check";
  if (s.route === "board" && impression(s.print) !== "ready") return impression(s.print);
  if (s.route === "board" && !s.helper) return "await-market-helper";
  if (s.route === "manual" && s.watchPositions !== 2) return "await-two-watch-positions";
  return "admit-once";
}
function recordArrival({admitted, receivingWitness}) {
  return admitted && receivingWitness ? "received" : "empty-square";
}
const both = (route,revision)=>({clinicAck:{route,revision},marketAck:{route,revision}});
const board={route:"board",minute:12,revision:7,...both("board",7),independentClear:true,print:"C",helper:true};
const manual={route:"manual",minute:20,revision:8,...both("manual",8),independentClear:true,watchPositions:2};
const cases=[
 ["board path", decision(board), "admit-once"],
 ["manual path independent of board",decision({...manual,print:"D"}),"admit-once"],
 ["too early",decision({...board,minute:11}),"window-not-open"],
 ["exclusive endpoint",decision({...board,minute:18}),"window-expired"],
 ["late in window, no time to finish",decision({...board,minute:13}),"needs-six-minute-window"],
 ["manual crossing also needs six minutes",decision({...manual,minute:21}),"needs-six-minute-window"],
 ["manual expires",decision({...manual,minute:26}),"window-expired"],
 ["same-position weak exposure",decision({...board,print:"A"}),"line-broken"],
 ["mirror",decision({...board,print:"B"}),"mirror"],
 ["wrong mark",decision({...board,print:"D"}),"third-mark"],
 ["no assent",decision({...board,marketAck:null}),"second-reply-not-received"],
 ["last-shift signature",decision({...board,clinicAck:{route:"board",revision:6}}),"stale-or-wrong-window"],
 ["valid papers, different window",decision({...board,clinicAck:{route:"manual",revision:7}}),"stale-or-wrong-window"],
 ["no physical readback",decision({...board,independentClear:false}),"await-clear-check"],
 ["revocation beats intact print",decision({...board,revoked:true}),"permission-returned"],
 ["clear occupied passage after expiry and revocation",decision({...board,minute:19,occupied:true,revoked:true}),"clear-existing-only"],
 ["one watcher is insufficient",decision({...manual,watchPositions:1}),"await-two-watch-positions"],
 ["market help waits",decision({...board,helper:false}),"await-market-helper"],
 ["open is not arrived",recordArrival({admitted:true,receivingWitness:false}),"empty-square"],
 ["independent receiving receipt",recordArrival({admitted:true,receivingWitness:true}),"received"]
];
for(const [name,actual,expected] of cases) if(actual!==expected)throw new Error(name+": "+actual+" != "+expected);
console.log(cases.length+" fictional quest checks passed");
export {decision, impression, recordArrival};

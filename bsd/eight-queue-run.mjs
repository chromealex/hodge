import {readFileSync,writeFileSync} from "node:fs";
import {plan,magmaInput,audit,selftest} from "./eight-queue.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const queue=plan(read("./stage11.json"),read("./stage14.json"));
if(JSON.stringify(queue)!==JSON.stringify(read("./stage15.json")))throw Error("queue mismatch");
selftest(queue);
const mode=process.argv[2]||"test";
if(mode==="prepare"){
  writeFileSync(new URL("./eight-queue-input.m",import.meta.url),magmaInput(queue));
  console.log(JSON.stringify({targets:queue.targets.length,cases:queue.caseCount,externalRun:"NOT_RUN",fixtureTests:"PASS"},null,2));
}else if(mode==="audit"){
  if(!process.argv[3])throw Error("supply external log path");
  const report=audit(queue,readFileSync(process.argv[3],"utf8"));
  console.log(JSON.stringify({externalRun:"AUDITED_BACKEND_OUTPUT",...report},null,2));
  if(report.inconsistent.length||report.orderAtLeast64)process.exitCode=2;
}else if(mode==="test"){
  console.log(JSON.stringify({targets:queue.targets.length,cases:queue.caseCount,externalRun:"NOT_RUN",fixtureTests:"PASS"},null,2));
}else throw Error("usage: node bsd/eight-queue-run.mjs [test|prepare|audit LOG]");

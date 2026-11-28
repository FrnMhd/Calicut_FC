import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const report=JSON.parse(readFileSync(process.argv[2],"utf8"));
const targets={performance:.90,accessibility:.95,"best-practices":.90,seo:1};
for(const [key,min] of Object.entries(targets)){
 const score=report.categories[key]?.score;
 console.log(key,score,"target",min);
 assert.ok(typeof score==="number"&&score>=min,key+" below target");
}

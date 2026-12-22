import assert from "node:assert/strict";
const base=process.env.TEST_URL||"http://127.0.0.1:3000";
for(const route of ["/","/utilitarian-ware","/houses","/about","/contact","/privacy","/collections/blue-mug","/collections/cup-and-saucer","/collections/bowls","/collections/plates","/collections/lizards","/collections/shopfront","/collections/arched-house","/robots.txt","/sitemap.xml","/missing"]){
 const res=await fetch(base+route); assert.equal(res.status,route==="/missing"?404:200,route);console.log(res.status,route);
}
for(const [label,data,origin,wanted] of [
 ["valid without mail credentials",{name:"Test User",email:"test@example.com",subject:"Test subject",collection:"houses",message:"Test message with enough characters",website:""},base,503],
 ["invalid",{email:"x"},base,400],
 ["cross origin",{},"https://example.com",403]
]){
 const res=await fetch(base+"/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json",origin},body:JSON.stringify(data)});assert.equal(res.status,wanted,label);console.log(res.status,label,await res.json());
}

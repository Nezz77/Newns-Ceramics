import {chromium} from "@playwright/test";
import assert from "node:assert/strict";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try{
 const page=await browser.newPage({colorScheme:"light"});
 const origin=process.env.TEST_URL||"http://127.0.0.1:3892";
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 await page.goto(origin);
 await page.getByRole("button",{name:"Switch to dark mode"}).click();
 await page.waitForFunction(()=>document.getAnimations().some(a=>a.animationName==="water-drop"),null,{polling:30,timeout:3000});
 await page.waitForTimeout(140);
 await page.screenshot({path:"/private/tmp/newns-wave.jpg"});
 await page.waitForTimeout(850);
 await page.reload({waitUntil:"domcontentloaded"});
 await page.getByRole("button",{name:"Switch to light mode"}).waitFor();
 for(const width of [320,390,760,761,800,961,1024,1440]){
   await page.setViewportSize({width,height:800});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width));
   if(width===390)await page.screenshot({path:"/private/tmp/newns-dark.jpg"});
 }
 await page.evaluate(()=>window.scrollTo({top:(document.documentElement.scrollHeight-innerHeight)/2,behavior:"instant"}));
 await page.waitForFunction(()=>Math.abs(document.querySelector(".reading-progress").getBoundingClientRect().width/innerWidth-.5)<.01);
 await page.getByRole("button",{name:"Back to top"}).click();
 await page.waitForFunction(()=>scrollY===0);
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.getByRole("button",{name:"Switch to light mode"}).click();
 assert(await page.evaluate(()=>document.documentElement.dataset.theme==="light"&&!document.getAnimations().some(a=>a.animationName==="water-drop")));
 assert.deepEqual(errors,[]);
 console.log("PASS ripple, persistence, eight widths, scroll position, back to top, reduced motion");
}finally{await browser.close()}

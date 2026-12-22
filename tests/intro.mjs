import {chromium} from "@playwright/test";
import assert from "node:assert/strict";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try{
 const origin=process.env.TEST_URL||"http://127.0.0.1:3892";
 for(const width of [390,1280]){
  const p=await browser.newPage({viewport:{width,height:800},colorScheme:width===390?"dark":"light"});
  const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  p.setDefaultTimeout(8500);
  await p.goto(origin,{waitUntil:"domcontentloaded"});
  await p.locator(".logo-intro.dissolving").waitFor();
  await p.waitForTimeout(350);
  await p.screenshot({path:"/private/tmp/intro-"+width+".jpg"});
  assert(await p.locator(".logo-intro canvas").evaluate(c=>c.getContext("2d").getImageData(0,0,c.width,c.height).data.some(x=>x>0)));
  await p.locator(".logo-intro").waitFor({state:"hidden"});
  assert.equal(await p.locator(".header-logo").evaluate(e=>getComputedStyle(e).opacity),"1");
  await p.locator(".artist-links a").first().click();
  await p.waitForURL("**/about");
  assert(await p.locator(".logo-intro").isHidden());
  await p.reload({waitUntil:"domcontentloaded"});
  await p.locator(".logo-intro.dissolving").waitFor();
  await p.keyboard.press("Escape");
  assert(await p.locator(".logo-intro").isHidden());
  await p.emulateMedia({reducedMotion:"reduce"});
  await p.reload({waitUntil:"domcontentloaded"});
  assert(await p.locator(".logo-intro").isHidden());
  assert.deepEqual(errors,[]);
  console.log(width,"passed");
 }
}finally{await browser.close()}

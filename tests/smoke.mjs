import {chromium} from "@playwright/test";
import assert from "node:assert/strict";
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on("pageerror",e=>errors.push(e.message));
 const origin=process.env.TEST_URL||"http://127.0.0.1:3000";
 const routes=["/","/utilitarian-ware","/houses","/about","/contact","/privacy","/collections/stoneware-mug","/collections/earth-glazed-bowl","/collections/glazed-plate","/collections/rustic-pitcher","/collections/cottage","/collections/townhouses"];
 for(const route of routes){
  const response=await page.goto(origin+route);assert.equal(response.status(),200,route);await page.locator("h1").waitFor();
  assert.equal(await page.locator("h1").count(),1,route+" h1");
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,route+" horizontal overflow");
 }
 assert.equal((await page.goto(origin+"/not-a-page")).status(),404);
 await page.goto(origin+"/");await page.evaluate(()=>document.fonts.ready);await page.locator("img").first().waitFor();await page.waitForTimeout(1000);
 await page.screenshot({path:"../home-desktop.png",fullPage:true});
 for(const width of [320,375,390,768,1024,1440,1920]){
   await page.setViewportSize({width,height:900});await page.goto(origin+"/");assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,"width "+width);
 }
 await page.setViewportSize({width:390,height:844});await page.goto(origin+"/");await page.waitForTimeout(400);await page.screenshot({path:"../home-mobile.png",fullPage:true});
 await page.getByRole("button",{name:"Open navigation"}).click();await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Utilitarian Ware"}).click();await page.waitForURL("**/utilitarian-ware");
 assert.equal(await page.locator(".piece").count(),4);await page.getByRole("button",{name:"Bowls",exact:true}).click();assert.equal(await page.locator(".piece").count(),1);await page.getByRole("button",{name:"Vessels",exact:true}).click();await page.getByRole("heading",{name:"No pieces listed here yet"}).waitFor();
 await page.getByRole("button",{name:"Show all pieces"}).click();assert.equal(await page.locator(".piece").count(),4);
 await page.getByRole("link",{name:"Speckled stoneware mug",exact:true}).click();await page.waitForURL("**/collections/stoneware-mug");
 await page.getByRole("button",{name:"View enlarged ceramic photograph"}).click();assert.equal(await page.locator("dialog").evaluate(e=>e.open),true);await page.keyboard.press("Escape");assert.equal(await page.locator("dialog").evaluate(e=>e.open),false);
 await page.getByRole("link",{name:"Enquire About This Piece"}).click();assert.match(await page.locator('[name="subject"]').inputValue(),/Speckled stoneware mug/);assert.equal(await page.locator('[name="collection"]').inputValue(),"utilitarian-ware");
 await page.getByRole("textbox",{name:"Full name"}).fill("Test Visitor");await page.getByRole("textbox",{name:"Email address"}).fill("test@example.com");await page.getByRole("textbox",{name:"Message"}).fill("I would like to enquire about this illustrative example.");
 await page.getByRole("button",{name:"Send Enquiry"}).click();await page.getByRole("alert").filter({hasText:"Email delivery is not configured yet"}).waitFor();
 const invalid=await page.request.post(origin+"/api/enquiry",{data:{email:"invalid"}});assert.equal(invalid.status(),400);
 const cross=await page.request.post(origin+"/api/enquiry",{headers:{origin:"https://example.com"},data:{}});assert.equal(cross.status(),403);
 assert.deepEqual(errors,[]);
 console.log("PASS: 12 routes, 404, 7 responsive widths, mobile navigation, gallery filtering and empty state, lightbox, enquiry prefill, unconfigured-email failure, invalid and cross-origin requests; no page errors.");
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

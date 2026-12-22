import {chromium} from "@playwright/test";
import assert from "node:assert/strict";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try {
  const page=await browser.newPage();
  const base=process.env.TEST_URL||"http://127.0.0.1:3000";
  for(const [route,width] of [["/",390],["/about",1440]]){
    await page.setViewportSize({width,height:850});
    await page.goto(base+route);
    const video=page.locator("video");
    await video.scrollIntoViewIfNeeded();
    await video.evaluate(v=>v.play());
    await page.waitForFunction(()=>document.querySelector("video").currentTime>0.35);
    assert.deepEqual(await video.evaluate(v=>[v.videoWidth,v.videoHeight,Math.round(v.duration)]),[720,1280,29]);
    await video.evaluate(v=>{v.currentTime=24});
    await page.waitForFunction(()=>document.querySelector("video").currentTime>24.2);
  }
  await page.goto(base+"/collections/arched-house");
  await page.locator(".image-button").click();
  for(let i=0;i<5;i++){
    const photo=page.locator("dialog img");
    await photo.evaluate(img=>img.decode());
    await page.keyboard.press("ArrowRight");
    await page.locator(".lightbox-controls span").getByText(((i+1)%5+1)+" of 5").waitFor();
  }
  console.log("PASS mobile and desktop playback, seeking, five gallery photos");
} finally {await browser.close()}

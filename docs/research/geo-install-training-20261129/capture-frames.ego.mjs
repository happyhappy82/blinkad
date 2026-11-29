// Run with ego-browser nodejs. Replays the functional HTML through real DOM clicks.
const fs = await import('node:fs/promises');
const task=await taskSpace(4),page=task.page('p1');
await page.goto('http://127.0.0.1:18956/sample.html?capture=1');
await page.cdp('Emulation.setDeviceMetricsOverride',{width:960,height:600,deviceScaleFactor:1,mobile:false});
await page.waitForFunction(()=>document.fonts.status==='loaded'&&[...document.images].every(i=>i.complete&&i.naturalWidth));
const output='/tmp/coffee-install-training-frames-20261129';
await fs.mkdir(output,{recursive:true});
for(let i=0;i<90;i++){
 const destination=`${output}/frame-${String(i).padStart(3,'0')}.png`;
 if(i>0&&i<11)await fs.copyFile(`${output}/frame-000.png`,destination);
 else if(i>52)await fs.copyFile(`${output}/frame-052.png`,destination);
 else{
  await page.evaluate(ms=>{window.setDemoTime(ms);void document.body.offsetHeight},i*50);
  await page.screenshot({path:destination});
 }
 if(i%20===0)console.log({captured:i+1,total:90});
}
console.log({frames:90,fps:20,duration:4.5,output,state:await page.evaluate(()=>window.demoState)});

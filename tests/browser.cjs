const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/field-rule-press/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[],requests=[];
  p.on("pageerror",e=>errors.push(e.message));
  p.on("request",r=>requests.push(r));
  assert.equal((await p.goto(url)).status(),200);
  await p.getByRole("link",{name:"Enter the rule bench ↗"}).click();
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.querySelector("#proof [data-specimen]"));
  const shapes=()=>p.locator("#proof [data-specimen]").evaluateAll(els=>
    els.map(el=>["x","y","fill"].map(k=>el.getAttribute(k))));
  const nativeValid=()=>p.locator("#form").evaluate(el=>el.checkValidity());
  const orig=await shapes();
  assert.deepEqual(orig,[["16","22","#fff9ec"],["96","22","#fff9ec"]]);
  assert.equal(await read("applied-receipt"),"cotton / ink / 2 / no foil / flat");
  assert.ok(await p.locator("#tone").isDisabled());
  assert.ok(await nativeValid());
  await p.locator("#finish").selectOption("foil");
  assert.ok(await p.locator("#tone").isEnabled());
  assert.ok(await p.locator("#tone").evaluate(el=>el.required));
  assert.equal(await read("error-tone"),"Choose a foil tone.");
  assert.equal(await nativeValid(),false);
  await click("apply");
  assert.equal(await p.locator("#summary").evaluate(el=>el===document.activeElement),true);
  assert.deepEqual(await shapes(),orig);
  assert.equal(await read("history"),"0");
  await p.locator("#tone").selectOption("copper");
  assert.ok(await nativeValid());
  await click("apply");
  assert.equal(await read("history"),"1");
  assert.equal(await p.locator("#proof [data-finish]").first().getAttribute("fill"),"#a45137");
  await click("undo");assert.deepEqual(await shapes(),orig);
  assert.ok(await p.locator("#tone").isDisabled());
  await p.locator("#count").focus();await p.keyboard.press("ArrowUp");
  assert.equal(await value("count"),"3");
  assert.deepEqual(await shapes(),orig);
  await click("preset-2");
  assert.equal(await read("error-count-total"),"4 rule violations");
  assert.equal(await p.locator("#error-list li").count(),4);
  assert.equal(await nativeValid(),false);
  await click("apply");assert.deepEqual(await shapes(),orig);
  await p.locator("#error-list a").first().click();
  assert.equal(await p.locator("#stock").evaluate(el=>el===document.activeElement),true);
  await click("preset-1");assert.equal(await read("error-count-total"),"All draft rules satisfied");
  await click("apply");assert.equal((await shapes()).length,4);
  assert.deepEqual((await shapes())[3],["256","22","#fff9ec"]);
  await p.locator("#fold").selectOption("folded");await click("apply");
  assert.equal(await p.locator("#proof [data-fold]").count(),4);
  await p.locator("#finish").selectOption("ink");
  assert.equal(await value("tone"),"");assert.ok(await p.locator("#tone").isDisabled());
  await p.locator("#count").fill("9");assert.equal(await nativeValid(),false);
  await p.locator("#count").fill("");assert.equal(await nativeValid(),false);
  await p.locator("#count").fill("8");assert.ok(await nativeValid());await click("apply");
  assert.equal((await shapes()).length,8);
  assert.deepEqual((await shapes())[7],["256","113","#fff9ec"]);
  await click("preset-3");assert.equal(await read("error-count-total"),"1 rule violation");
  await click("apply");assert.equal((await shapes()).length,8);
  await click("reset");assert.equal(await read("history"),"0");assert.deepEqual(await shapes(),orig);
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  for(const route of ["","work.html","notes.html"]){
    assert.equal((await p.goto(url+route)).status(),200);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  assert.ok(requests.every(r=>r.method()==="GET"&&r.url().startsWith(url)));
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});

import {test} from "node:test";
import assert from "node:assert/strict";
import {initial,presets,assess,receipt,change} from "../site/model.mjs";
test("all 192 complete bounded tuples agree with independently enumerated accepted set",()=>{
  const accepted=new Set();
  for(const stock of ["cotton","vellum"]){
    for(let count=1;count<=8;count++){
      for(const fold of count%2?["flat"]:["flat","folded"]){
        accepted.add([stock,"ink",count,"",fold].join("|"));
        if(stock==="cotton"&&count<=4){
          for(const tone of ["copper","silver"])accepted.add([stock,"foil",count,tone,fold].join("|"));
        }
      }
    }
  }
  let n=0,valid=0;
  for(const stock of ["cotton","vellum"])for(const finish of ["ink","foil"]){
    for(let count=1;count<=8;count++)for(const tone of ["","copper","silver"]){
      for(const fold of ["flat","folded"]){
        const s={stock,finish,count,tone,fold},ok=Object.keys(assess(s)).length===0;
        assert.equal(ok,accepted.has([stock,finish,count,tone,fold].join("|")));
        if(ok)valid++;n++;
      }
    }
  }
  assert.equal(n,192);assert.equal(valid,36);
});
test("exact conflict fields and domain validation",()=>{
  assert.deepEqual(assess(initial),{});
  assert.deepEqual(assess(presets[1]),{});
  assert.deepEqual(Object.keys(assess(presets[2])).sort(),["count","fold","stock","tone"]);
  assert.deepEqual(Object.keys(assess(presets[3])),["fold"]);
  for(const count of [null,0,9,1.5,NaN,Infinity,"2"]){
    assert.deepEqual(Object.keys(assess({...initial,count})),["count"]);
  }
  assert.deepEqual(Object.keys(assess(null)),["schema"]);
  assert.deepEqual(Object.keys(assess([])),["schema"]);
  for(const key of ["stock","finish","tone","fold"]){
    assert.deepEqual(Object.keys(assess({...initial,[key]:"unknown"})),[key]);
  }
});
test("draft change clears inactive foil without modifying source",()=>{
  const old=presets[1],n=change(old,"finish","ink");
  assert.equal(old.tone,"copper");assert.equal(n.tone,"");
  assert.deepEqual(assess(n),{});
  assert.equal(receipt(initial),"cotton / ink / 2 / no foil / flat");
  assert.throws(()=>change(old,"unknown","x"),RangeError);
});

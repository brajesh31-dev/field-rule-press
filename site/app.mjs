import {initial,presets,assess,receipt,change} from "./model.mjs";
const $=id=>document.getElementById(id);
const keys=["stock","finish","count","tone","fold"];
let applied={...initial},draft={...initial},history=[];
const svgNS="http://www.w3.org/2000/svg";
function node(tag,attrs){
  const el=document.createElementNS(svgNS,tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
  return el;
}
function proof(){
  const g=$("proof");
  g.replaceChildren(node("rect",{x:0,y:0,width:340,height:220,fill:"#f5e9d4"}));
  for(let i=0;i<applied.count;i++){
    const x=16+(i%4)*80,y=22+Math.floor(i/4)*91;
    const paper=node("rect",{x,y,width:70,height:78,rx:2,
      fill:applied.stock==="cotton"?"#fff9ec":"#c8d9d0",
      stroke:"#443b32","data-specimen":i});
    const ink=applied.finish==="ink"?"#233e58":applied.tone==="copper"?"#a45137":"#757d8a";
    g.append(paper,node("rect",{x:x+8,y:y+9,width:54,height:19,fill:ink,"data-finish":i}));
    if(applied.fold==="folded")g.append(node("line",{x1:x+35,y1:y,x2:x+35,y2:y+78,
      stroke:"#443b32","stroke-dasharray":"4 3","data-fold":i}));
  }
}
function sync(){
  for(const k of keys)$(k).value=draft[k]??"";
  const foil=draft.finish==="foil";
  $("tone").disabled=!foil;$("tone").required=foil;
  $("tone-label").textContent=foil?"Foil tone (required)":"Foil tone (not used for ink)";
}
function feedback(){
  const errors=assess(draft),entries=Object.entries(errors);
  for(const k of keys){
    const field=$(k),msg=errors[k]||"";
    field.setCustomValidity(msg);field.setAttribute("aria-invalid",msg?"true":"false");
    $("error-"+k).textContent=msg;
  }
  $("error-list").replaceChildren();
  for(const [key,msg] of entries){
    const li=document.createElement("li"),a=document.createElement("a");
    a.href="#"+key;a.textContent=msg;li.append(a);$("error-list").append(li);
    a.addEventListener("click",e=>{e.preventDefault();$(key).focus();});
  }
  $("error-count-total").textContent=entries.length?
    entries.length+(entries.length===1?" rule violation":" rule violations"):"All draft rules satisfied";
  $("draft-receipt").textContent=receipt(draft);
  return entries.length===0;
}
function render(){
  sync();const ok=feedback();proof();
  $("applied-receipt").textContent=receipt(applied);
  $("history").textContent=String(history.length);
  $("undo").disabled=!history.length;
  return ok;
}
for(const k of keys)$(k).addEventListener("input",()=>{
  const field=$(k),value=k==="count"?
    (field.value===""?null:field.valueAsNumber):field.value;
  draft=change(draft,k,value);
  if(k==="finish")sync();
  feedback();$("status").textContent="Draft changed.";
});
$("form").addEventListener("submit",e=>{
  e.preventDefault();
  const ok=feedback(),nativeOK=$("form").checkValidity();
  if(!ok||!nativeOK){
    $("status").textContent="Draft rejected. Applied proof unchanged.";
    $("summary").focus();return;
  }
  if(receipt(draft)===receipt(applied)){
    $("status").textContent="No applied change.";return;
  }
  history.push({...applied});applied={...draft};render();
  $("status").textContent="Valid draft applied.";
});
$("undo").addEventListener("click",()=>{
  if(!history.length)return;
  applied=history.pop();draft={...applied};render();$("status").textContent="Applied proof restored.";
});
$("reset").addEventListener("click",()=>{
  applied={...initial};draft={...initial};history=[];render();
  $("status").textContent="Initial proof restored.";
});
presets.forEach((preset,i)=>$("preset-"+i).addEventListener("click",()=>{
  draft={...preset};sync();feedback();$("status").textContent="Study loaded into draft.";
}));
render();

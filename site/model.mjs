export const initial=Object.freeze({stock:"cotton",finish:"ink",count:2,tone:"",fold:"flat"});
export const presets=Object.freeze([
  initial,
  Object.freeze({stock:"cotton",finish:"foil",count:4,tone:"copper",fold:"flat"}),
  Object.freeze({stock:"vellum",finish:"foil",count:7,tone:"",fold:"folded"}),
  Object.freeze({stock:"vellum",finish:"ink",count:3,tone:"",fold:"folded"}),
]);
const choices={
  stock:["cotton","vellum"], finish:["ink","foil"],
  tone:["","copper","silver"], fold:["flat","folded"]
};
export function assess(s){
  if(!s||typeof s!=="object"||Array.isArray(s))return {schema:"Missing specimen choices."};
  const errors={};
  for(const [key,options] of Object.entries(choices)){
    if(!options.includes(s[key]))errors[key]="Choose a listed specimen option.";
  }
  if(!Number.isInteger(s.count)||s.count<1||s.count>8)errors.count="Choose 1–8 specimens.";
  if(Object.keys(errors).length)return errors;
  if(s.finish==="foil"&&s.stock==="vellum")errors.stock="The foil study uses cotton only.";
  if(s.finish==="foil"&&s.tone==="")errors.tone="Choose a foil tone.";
  if(s.finish==="ink"&&s.tone!=="")errors.tone="Ink has no foil tone.";
  if(s.finish==="foil"&&s.count>4)errors.count="The foil study allows at most four specimens.";
  if(s.fold==="folded"&&s.count%2!==0)errors.fold="Folded studies require an even specimen count.";
  return errors;
}
export function receipt(s){
  return [s.stock,s.finish,String(s.count),s.tone||"no foil",s.fold].join(" / ");
}
export function change(s,key,value){
  if(!["stock","finish","count","tone","fold"].includes(key))throw new RangeError("Unknown field");
  const n={...s,[key]:value};
  if(key==="finish"&&value==="ink")n.tone="";
  return n;
}

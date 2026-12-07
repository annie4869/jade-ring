export const shouldAutoHint=(lastCleared,now)=>now-lastCleared>=10000;
export const delta=(a,b)=>((b-a+540)%360)-180;
export const crossed=(start,step,target,tol=12)=>{const d=delta(start,target); return Math.abs(d)<=tol || (step>=0 ? d>=0&&d<=step+tol : d<=0&&d>=step-tol);};
export const available=(c,s)=>c.requires.every(id=>s.removed.includes(id));
export function initial(l){return {angles:Object.fromEntries(l.rings.map(r=>[r.id,r.angle])),removed:[],cleared:[],moves:0,history:[],seconds:0};}
export function move(l,s,id,step,record=true){const before={angles:{...s.angles},removed:[...s.removed],cleared:[...s.cleared],moves:s.moves}; const start=s.angles[id]; let removed=[...s.removed]; for(const c of l.clips){if(removed.includes(c.id)||!available(c,{...s,removed})||(c.releaseRingId&&c.releaseRingId!==id))continue; const target=c.a===id?c.angleA:c.b===id?c.angleB:null; if(target!==null&&crossed(start,step,target,12))removed.push(c.id); } const cleared=l.rings.filter(r=>l.clips.filter(c=>c.a===r.id||c.b===r.id).every(c=>removed.includes(c.id))).map(r=>r.id);return {...s,angles:{...s.angles,[id]:(start+step+360)%360},removed,cleared,moves:s.moves+(record?1:0),history:record?[...s.history,before]:s.history};}
export function undo(s){if(!s.history.length)return s; const prev=s.history.at(-1);return {...s,...prev,history:s.history.slice(0,-1)};}

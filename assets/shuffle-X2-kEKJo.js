function a(n){if(!Array.isArray(n))return[];const r=[...n];for(let t=r.length-1;t>0;t--){const o=Math.floor(Math.random()*(t+1));[r[t],r[o]]=[r[o],r[t]]}return r}export{a as s};

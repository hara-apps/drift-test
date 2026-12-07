let e=0;const o=new Set,r={get:()=>e,set(t,n={}){e=Math.max(0,t|0);for(const s of o)s(e,n);return e},on(t){return o.add(t),()=>o.delete(t)}};export{r as voidStep};

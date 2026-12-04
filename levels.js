const specs=[
 {name:'初见',hint:'轻触玉环，沿环身转动',points:[[145,200],[255,200],[200,295]],edges:[[0,1],[1,2]]},
 {name:'相扣',hint:'先解开没有菱纹的玉扣',points:[[145,160],[255,160],[145,270],[255,270]],edges:[[0,1],[0,2],[1,3],[2,3]]},
 {name:'玉结',hint:'留意玉扣上的菱纹',points:[[200,110],[105,205],[200,205],[295,205],[200,300]],edges:[[0,2],[1,2],[2,3],[2,4]]},
 {name:'回纹',hint:'由外向内，循序解环',points:[[145,120],[255,120],[95,215],[200,215],[305,215],[200,310]],edges:[[0,1],[0,2],[1,4],[2,3],[4,3],[3,5]]},
 {name:'环佩',hint:'观察相连的玉扣，慢慢解开',points:[[145,115],[255,115],[95,210],[200,210],[305,210],[200,305]],edges:[[0,1],[0,2],[1,4],[0,3],[1,3],[2,3],[3,4],[3,5]]}
];
export const levels=specs.map((s,i)=>{const xs=s.points.map(p=>p[0]), ys=s.points.map(p=>p[1]); const dx=200-(Math.min(...xs)+Math.max(...xs))/2, dy=198-(Math.min(...ys)+Math.max(...ys))/2; const rings=s.points.map(([x,y],n)=>({id:`r${n}`,x:x+dx,y:y+dy,r:47,angle:(200+n*53+i*17)%360,color:n%3}));const clips=s.edges.map(([a,b],n)=>{const A=rings[a],B=rings[b],angleA=(Math.atan2(B.y-A.y,B.x-A.x)*180/Math.PI+360)%360;return {id:`c${n}`,a:A.id,b:B.id,angleA,angleB:(angleA+180)%360,requires:i===0?[]:n===0?[]:[`c${n-1}`]};});return {id:i+1,...s,rings,clips};});



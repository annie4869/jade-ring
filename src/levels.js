const specs=[
 {name:'初见',hint:'轻触玉环，沿环身转动',points:[[145,200],[255,200],[200,295]],edges:[[0,1],[1,2]]},
 {name:'相扣',hint:'先解开没有菱纹的玉扣',points:[[145,160],[255,160],[145,270],[255,270]],edges:[[0,1],[0,2],[1,3],[2,3]]},
 {name:'玉结',hint:'留意玉扣上的菱纹',points:[[200,110],[105,205],[200,205],[295,205],[200,300]],edges:[[0,2],[1,2],[2,3],[2,4]]},
 {name:'回纹',hint:'由外向内，循序解环',points:[[145,120],[255,120],[95,215],[200,215],[305,215],[200,310]],edges:[[0,1],[0,2],[1,4],[2,3],[4,3],[3,5]]},
 {name:'环佩',hint:'观察相连的玉扣，慢慢解开',points:[[145,115],[255,115],[95,210],[200,210],[305,210],[200,305]],edges:[[0,1],[0,2],[1,4],[0,3],[1,3],[2,3],[3,4],[3,5]]}
];
// 六角错列布局以相邻环的间距保持玉扣连接，逐关扩展外缘。
const formation=[[0,0],[105,0],[52.5,91],[-52.5,91],[-105,0],[-52.5,-91],[52.5,-91],[157.5,-91],[210,0],[157.5,91],[105,182],[0,182],[-105,182],[-157.5,91],[-210,0],[-157.5,-91],[-105,-182],[0,-182],[105,-182],[210,-182]];
const names=['云岫','流岚','青冥','照影','鸣珮','翠微','映月','琼枝','九叠','归璞'];
for(let i=0;i<10;i++){
 const tilt=(8+(i%4)*5)*Math.PI/180; const points=formation.slice(0,[7,8,10,11,13,14,16,17,19,20][i]).map(([x,y])=>[x*Math.cos(tilt)-y*Math.sin(tilt),x*Math.sin(tilt)+y*Math.cos(tilt)]);
 // 每个新环先连接一个已有环，再补充相邻连接构成多分支。
 const edges=[];for(let j=1;j<points.length;j++){const k=points.findIndex(([x,y],n)=>n<j&&Math.hypot(x-points[j][0],y-points[j][1])<110);if(k<0)throw new Error('孤立玉环');edges.push([k,j]);}
 const extra=[];for(let a=0;a<points.length;a++)for(let b=a+1;b<points.length;b++){const d=Math.hypot(points[a][0]-points[b][0],points[a][1]-points[b][1]);if(d<110&&!edges.some(([x,y])=>x===a&&y===b))extra.push([a,b]);}
 edges.push(...extra.slice(0,Math.min(extra.length,2+i)));
 specs.push({name:names[i],hint:'由外向内，先转动外围玉环',points,edges,advanced:true});
}
export const levels=specs.map((s,i)=>{const xs=s.points.map(p=>p[0]), ys=s.points.map(p=>p[1]); const dx=200-(Math.min(...xs)+Math.max(...xs))/2, dy=198-(Math.min(...ys)+Math.max(...ys))/2; const rings=s.points.map(([x,y],n)=>({id:`r${n}`,x:x+dx,y:y+dy,r:s.radius||47,angle:(200+n*53+i*17)%360,color:n%3}));const clips=s.edges.map(([a,b],n)=>{const A=rings[a],B=rings[b],angleA=(Math.atan2(B.y-A.y,B.x-A.x)*180/Math.PI+360)%360;return {id:`c${n}`,a:A.id,b:B.id,angleA,angleB:(angleA+180)%360,requires:i===0?[]:s.advanced?(n===0?['c1']:n===1?[]:n>4&&n%3===0?[`c${n-2}`,`c${n-3}`]:[`c${n-2}`]):n===0?[]:[`c${n-1}`]};});const outerOrder=[...rings].sort((a,b)=>Math.hypot(b.x-200,b.y-198)-Math.hypot(a.x-200,a.y-198)); let previous=[]; for(const ring of outerOrder){const group=clips.filter(c=>!c.releaseRingId&&(c.a===ring.id||c.b===ring.id));for(const c of group){c.releaseRingId=ring.id;c.requires=[...previous];}previous.push(...group.map(c=>c.id));} const plateRadius=s.advanced?Math.max(186,...rings.map(r=>Math.hypot(r.x-200,r.y-198)+r.r+32)):186;return {id:i+1,...s,rings,clips,plateRadius};});





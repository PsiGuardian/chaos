// Arnold cat map on a finite torus. Exact integer arithmetic, no history.
const mod=(x,n)=>(x%n+n)%n;
const matrix=[2n,1n,1n,1n],inverse=[1n,-1n,-1n,2n];
function modulus(n){if(!Number.isSafeInteger(n)||n<2||n>65536)throw RangeError('side');return BigInt(n);}
function multiply(a,b,n){return [mod(a[0]*b[0]+a[1]*b[2],n),mod(a[0]*b[1]+a[1]*b[3],n),mod(a[2]*b[0]+a[3]*b[2],n),mod(a[2]*b[1]+a[3]*b[3],n)];}
export function power(side,steps){
 const n=modulus(side);if(typeof steps!=='bigint')throw RangeError('steps must be BigInt');
 let a=steps<0n?inverse:matrix,k=steps<0n?-steps:steps,r=[1n,0n,0n,1n],products=0;
 while(k){if(k&1n){r=multiply(r,a,n);products++;}k>>=1n;if(k){a=multiply(a,a,n);products++;}}
 return {matrix:r,products};
}
export function evolve(points,side,steps){
 const n=modulus(side),p=power(side,steps),a=p.matrix;
 if(!Array.isArray(points))throw RangeError('points');
 const result=points.map(v=>{
  if(!Array.isArray(v)||v.length!==2||!v.every(x=>Number.isSafeInteger(x)&&x>=0&&x<side))throw RangeError('point');
  const [x,y]=v.map(BigInt);return [Number(mod(a[0]*x+a[1]*y,n)),Number(mod(a[2]*x+a[3]*y,n))];
 });return {points:result,matrixProducts:p.products};
}
// Equal weights, distinct microscopic points. Entropy is an observation,
// not a thermodynamic quantity, and does not measure computational hardness.
export function observe(points,side,bin){
 modulus(side);if(!Number.isSafeInteger(bin)||bin<1||side%bin||!Array.isArray(points)||!points.length)throw RangeError('observation');
 const bins=new Map(),seen=new Set();
 for(const v of points){if(!Array.isArray(v)||v.length!==2||!v.every(x=>Number.isSafeInteger(x)&&x>=0&&x<side))throw RangeError('point');const [x,y]=v,k=x+side*y;if(seen.has(k))throw RangeError('duplicate microstate');seen.add(k);const b=Math.floor(x/bin)+side/bin*Math.floor(y/bin);bins.set(b,(bins.get(b)||0)+1);}
 const count=points.length,microBits=Math.log2(count);let conditionalBits=0;
 for(const c of bins.values())conditionalBits+=c/count*Math.log2(c);
 return {bin,occupied:bins.size,microBits,observedBits:microBits-conditionalBits,conditionalBits};
}
export function ordoExperiment(){
 const side=256,initial=Array.from({length:256},(_,i)=>[i%16,Math.floor(i/16)]);
 const rows=[0,2,4,6,12,21,30,192].map(step=>{const e=evolve(initial,side,BigInt(step));return {step,observations:[1,4,16,64,256].map(bin=>observe(e.points,side,bin)),returned:JSON.stringify(evolve(e.points,side,-BigInt(step)).points)===JSON.stringify(initial)};});
 const steps=10n**18n,e=evolve(initial,side,steps),back=evolve(e.points,side,-steps);
 return {side,points:initial.length,rows,jump:{steps:String(steps),matrixProducts:e.matrixProducts,returnMatrixProducts:back.matrixProducts,returned:JSON.stringify(back.points)===JSON.stringify(initial)}};
}

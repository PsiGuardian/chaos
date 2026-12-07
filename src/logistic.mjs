// CHAOS: numerical experiment for x -> 4*x*(1-x), x in [0,1].
// Binary64 pairs extend precision but are not exact or arbitrary precision.
export function twoSum(a,b){const s=a+b,v=s-a;return [s,(a-(s-v))+(b-v)];}
function twoProduct(a,b){
 const p=a*b,c=134217729*a,d=134217729*b;
 const ah=c-(c-a),al=a-ah,bh=d-(d-b),bl=b-bh;
 return [p,((ah*bh-p)+ah*bl+al*bh)+al*bl];
}
function add(a,b){const [s,e]=twoSum(a[0],b[0]);return twoSum(s,e+a[1]+b[1]);}
function mul(a,b){const [p,e]=twoProduct(a[0],b[0]);return twoSum(p,e+a[0]*b[1]+a[1]*b[0]+a[1]*b[1]);}
export const binary64=x=>4*x*(1-x);
export function compensated(x){const p=mul(x,add([1,0],[-x[0],-x[1]]));return [4*p[0],4*p[1]];}
// Exact encoding of a binary64 on a sufficiently fine dyadic grid.
export function encode(x,bits){
 if(!Number.isFinite(x)||!Number.isInteger(bits)||bits<0||bits>4096)throw RangeError('encoding');
 const v=new DataView(new ArrayBuffer(8));v.setFloat64(0,x);const w=v.getBigUint64(0),e=Number((w>>52n)&2047n),m=(w&((1n<<52n)-1n))+(e?1n<<52n:0n);
 const shift=bits+(e?e-1023-52:-1074);let q;
 if(shift>=0)q=m<<BigInt(shift);else{const d=1n<<BigInt(-shift);if(m%d!==0n)throw RangeError('dyadic grid too coarse');q=m/d;}
 return w>>63n?-q:q;
}
export const decode=(x,bits)=>Number(x)/2**bits;
// Exact integer interval arithmetic: endpoints scaled by 2^bits.
// Logistic is increasing then decreasing; include its maximum at 1/2.
export function intervalStep([lo,hi],bits){
 if(!Number.isInteger(bits)||bits<1||bits>1023)throw RangeError('bits');
 const s=1n<<BigInt(bits);if(lo<0n||hi>s||lo>hi)throw RangeError('interval');
 const f=x=>4n*x*(s-x),a=f(lo),b=f(hi),min=a<b?a:b,max=lo<=s/2n&&hi>=s/2n?s*s:a>b?a:b;
 return [min/s,(max+s-1n)/s];
}
function integerError(q,[lo,hi]){const abs=x=>x<0n?-x:x;return [q<lo?lo-q:q>hi?q-hi:0n,abs(q-lo)>abs(q-hi)?abs(q-lo):abs(q-hi)];}
export function errorBounds(q,interval,bits){return integerError(q,interval).map(x=>decode(x,bits));}
export function experiment({steps=160,bits=512,initial=.125,threshold=1e-6}={}){
 if(!Number.isSafeInteger(steps)||steps<1||steps>10000||!Number.isInteger(bits)||bits<128||bits>1023||!(initial>0&&initial<1)||!(threshold>0&&threshold<1))throw RangeError('experiment options');
 let x=initial,y=[initial,0],ref=[encode(initial,bits),encode(initial,bits)],lyap=0;
 const rows=[],first={binary64:null,compensated:null},s=1n<<BigInt(bits),limit=encode(threshold,bits);
 let budgetX=0n,budgetY=0n;
 for(let n=1;n<=steps;n++){
  const mid=decode((ref[0]+ref[1])/2n,bits);lyap+=Math.log(Math.abs(4*(1-2*mid)));
  const px=encode(x,bits),py=encode(y[0],bits)+encode(y[1],bits);
  x=binary64(x);y=compensated(y);ref=intervalStep(ref,bits);
  const qx=encode(x,bits),qy=encode(y[0],bits)+encode(y[1],bits);
  if(qx<0n||qx>s||qy<0n||qy>s)throw RangeError('orbit outside domain');
  const ex=integerError(qx,ref),ey=integerError(qy,ref);
  // Upper bounds on the local arithmetic defect and global propagation.
  const dx=integerError(qx,intervalStep([px,px],bits))[1],dy=integerError(qy,intervalStep([py,py],bits))[1];
  budgetX=4n*budgetX+dx;budgetY=4n*budgetY+dy;
  if(budgetX>s)budgetX=s;if(budgetY>s)budgetY=s;
  if(first.binary64===null&&ex[0]>limit)first.binary64=n;
  if(first.compensated===null&&ey[0]>limit)first.compensated=n;
  rows.push({n,binary64Error:ex.map(v=>decode(v,bits)),compensatedError:ey.map(v=>decode(v,bits)),localDefectUpper:[decode(dx,bits),decode(dy,bits)],propagatedErrorUpper:[decode(budgetX,bits),decode(budgetY,bits)],referenceWidth:decode(ref[1]-ref[0],bits),lyapunovEstimate:lyap/n});
 }
 return {steps,bits,initial,threshold,firstCertifiedExceedance:first,finalReferenceWidth:decode(ref[1]-ref[0],bits),lyapunovEstimate:lyap/steps,rows};
}
// Reflection equivariance on the rational circle, with EXACT integer dynamics.
// x0=1/3 and y0=x0+2^-k, common denominator 3*2^k.
export function exactSymmetricExpansion(k){
 if(!Number.isInteger(k)||k<2||k>1023)throw RangeError('k');
 const den=3n<<BigInt(k),mod=x=>(x%den+den)%den;
 let x=den/3n,y=x+3n;const rows=[];
 for(let n=0;n<k;n++){
  const d=mod(y-x),dist=d<den-d?d:den-d;
  rows.push({n,distanceNumerator:dist.toString(),reflectionEquivariant:mod(2n*mod(-x))===mod(-2n*x)});
  x=mod(2n*x);y=mod(2n*y);
 }
 return {k,denominator:den.toString(),rows};
}

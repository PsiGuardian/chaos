// Unit mass and spring constant: q'=p, p'=-q; energy=(q^2+p^2)/2.
// Signed steps test inverse maps without saving the trajectory.
export const energy=([q,p])=>(q*q+p*p)/2;
export const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const exact=([q,p],t)=>[q*Math.cos(t)+p*Math.sin(t),p*Math.cos(t)-q*Math.sin(t)];
export const methods=Object.freeze({
 euler:([q,p],h)=>[q+h*p,p-h*q],
 symplecticEuler:([q,p],h)=>{p-=h*q;return [q+h*p,p];},
 verlet:([q,p],h)=>{p-=h*q/2;q+=h*p;return [q,p-h*q/2];},
 midpoint:([q,p],h)=>{const d=1+h*h/4,c=(1-h*h/4)/d,s=h/d;return [c*q+s*p,c*p-s*q];},
 rotation:exact
});
// Round an exact rational to nearest integer, ties away from zero.
function roundRatio(n,d){const a=n<0n?-n:n,r=(2n*a+d)/(2n*d);return n<0n?-r:r;}
/** Fixed-point Verlet: integer shears are bijections for any signed step.
 * h = numerator / denominator; state in units 2^-bits. No history required. */
export function integerVerlet([q,p],numerator,denominator){
 if(typeof q!=='bigint'||typeof p!=='bigint'||typeof numerator!=='bigint'||typeof denominator!=='bigint'||denominator<=0n)throw RangeError('integer state or step');
 p-=roundRatio(numerator*q,2n*denominator);
 q+=roundRatio(numerator*p,denominator);
 p-=roundRatio(numerator*q,2n*denominator);
 return [q,p];
}
function experimentOne(name,step,initial,observe,h,steps){
 const original=observe(initial),e0=energy(original);let x=initial,peak=0,peakError=0;
 for(let i=1;i<=steps;i++){
  x=step(x,1);const y=observe(x);peak=Math.max(peak,Math.abs(energy(y)-e0)/e0);peakError=Math.max(peakError,distance(y,exact(original,i*h)));
 }
 const final=observe(x),forwardError=distance(final,exact(original,steps*h));
 for(let i=0;i<steps;i++)x=step(x,-1);
 const returned=observe(x);
 return {name,forwardError,peakTrajectoryError:peakError,peakRelativeEnergyError:peak,finalRelativeEnergyError:(energy(final)-e0)/e0,returnError:distance(returned,original),exactStateReturn:x.every((v,i)=>Object.is(v,initial[i])),final,returned};
}
export function reversibilityExperiment({steps=1024,stepDenominator=8,integerBits=[12,40]}={}){
 if(!Number.isSafeInteger(steps)||steps<1||steps>100000||!Number.isSafeInteger(stepDenominator)||stepDenominator<2||stepDenominator>1024||!Array.isArray(integerBits)||integerBits.some(b=>!Number.isInteger(b)||b<2||b>52))throw RangeError('experiment options');
 const h=1/stepDenominator,initial=[1,.25],observe=x=>x;
 const rows=Object.entries(methods).map(([name,f])=>experimentOne(name,(x,d)=>f(x,d*h),initial,observe,h,steps));
 for(const bits of integerBits){const scale=1n<<BigInt(bits),start=[scale,scale/4n];rows.push(experimentOne('integerVerlet-'+bits,(x,d)=>integerVerlet(x,BigInt(d),BigInt(stepDenominator)),start,x=>x.map(v=>Number(v)/Number(scale)),h,steps));}
 if(rows.some(r=>!Number.isFinite(r.returnError)||!Number.isFinite(r.peakRelativeEnergyError)))throw RangeError('nonfinite orbit');
 return {steps,h,initial,initialEnergy:energy(initial),rows};
}

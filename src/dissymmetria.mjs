import {encode,decode} from './logistic.mjs';

// Odd tent map on [-1,1]: F_a(x)=a sign(x) min(|x|,1-|x|).
// a = numerator / 2, restricted to [1/2,2].
function validateSlope(numerator){if(![1,2,3,4].includes(numerator))throw RangeError('slope');}
export function centered(x,numerator){
 validateSlope(numerator);if(!Number.isFinite(x)||Math.abs(x)>1)throw RangeError('state');
 const u=Math.abs(x);return Math.sign(x)*(numerator/2)*(u<=.5?u:1-u);
}
export function exactTent(q,numerator,bits){
 validateSlope(numerator);if(!Number.isInteger(bits)||bits<1||bits>1023||typeof q!=='bigint')throw RangeError('grid');
 const s=1n<<BigInt(bits),u=q<0n?-q:q;if(u>s)throw RangeError('state');
 const v=BigInt(numerator)*(u<=s/2n?u:s-u);if(v%2n!==0n)throw RangeError('grid too coarse');
 return q<0n?-v/2n:v/2n;
}
const abs=q=>q<0n?-q:q;
// Exact errors on a sufficiently fine dyadic grid, numeric observations only.
export function symmetryExperiment({numerator=3,steps=160,bits=512,initial=.125,threshold=1e-6}={}){
 validateSlope(numerator);
 if(!Number.isSafeInteger(steps)||steps<1||steps>512||!Number.isInteger(bits)||bits<128||bits>1023||!(initial>0&&initial<1)||!(threshold>0&&threshold<1))throw RangeError('options');
 const limit=encode(threshold,bits),s=1n<<BigInt(bits),ref=[encode(initial,bits),encode(-initial,bits)];
 const direct=[initial,-initial],shifted=[1+initial,1-initial],rows=[];
 const first={centered:null,shifted:null,reflectionDefect:null};
 let budgets=[0n,0n,0n,0n];
 const state=()=>[...direct,...shifted.map(z=>z-1)].map(x=>encode(x,bits));
 let previous=state();budgets=previous.map((q,i)=>abs(q-ref[i%2]));
 for(let n=1;n<=steps;n++){
  for(let i=0;i<2;i++){ref[i]=exactTent(ref[i],numerator,bits);direct[i]=centered(direct[i],numerator);shifted[i]=1+centered(shifted[i]-1,numerator);}
  const q=state(),errors=q.map((v,i)=>abs(v-ref[i%2])),defects=q.map((v,i)=>abs(v-exactTent(previous[i],numerator,bits)));
  budgets=budgets.map((b,i)=>{const u=(BigInt(numerator)*b+1n)/2n+defects[i];return u>2n*s?2n*s:u;});
  const ce=errors[0]>errors[1]?errors[0]:errors[1],se=errors[2]>errors[3]?errors[2]:errors[3],sd=abs(q[2]+q[3]);
  if(first.centered===null&&ce>limit)first.centered=n;
  if(first.shifted===null&&se>limit)first.shifted=n;
  if(first.reflectionDefect===null&&sd>limit)first.reflectionDefect=n;
  rows.push({n,reference:decode(ref[0],bits),centeredError:decode(ce,bits),shiftedError:decode(se,bits),centeredReflection:decode(abs(q[0]+q[1]),bits),shiftedReflection:decode(sd,bits),localDefects:defects.map(v=>decode(v,bits)),errorUpper:budgets.map(v=>decode(v,bits)),budgetValid:errors.every((e,i)=>e<=budgets[i])});
  previous=q;
 }
 return {numerator,slope:numerator/2,steps,bits,initial,threshold,first,rows};
}

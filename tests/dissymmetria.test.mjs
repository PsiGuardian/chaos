import test from 'node:test';
import assert from 'node:assert/strict';
import {centered,exactTent,symmetryExperiment} from '../src/dissymmetria.mjs';

test('exact map commutes with reflection on a dyadic grid',()=>{
 for(const a of [1,2,3,4])for(let i=-1024;i<=1024;i++)assert.equal(exactTent(BigInt(i)*2n,a,11),-exactTent(BigInt(-i)*2n,a,11));
});
test('centered binary64 reflection holds exactly',()=>{
 for(const a of [1,2,3,4])for(let i=1;i<=1000;i++){const x=i/1001;assert.equal(centered(x,a),-centered(-x,a));}
});
test('contraction loses small translated state without symmetry defect',()=>{
 const r=symmetryExperiment({numerator:1});assert.equal(r.first.shifted,null);assert.equal(r.rows.at(-1).centeredError,0);assert.ok(r.rows.at(-1).shiftedError>0);assert.equal(r.rows.at(-1).shiftedReflection,0);
});
test('neutral regime remains exact for the chosen initial state',()=>{
 assert.ok(symmetryExperiment({numerator:2}).rows.every(r=>r.centeredError===0&&r.shiftedError===0));
});
test('expansive regime separates trajectory error from symmetry error',()=>{
 const r=symmetryExperiment();assert.deepEqual(r.first,{centered:109,shifted:107,reflectionDefect:106});assert.ok(r.rows.every(x=>x.centeredReflection===0));assert.ok(r.rows.at(-1).centeredError>.1);assert.ok(r.rows.at(-1).shiftedReflection>.1);
});
test('integer propagation budget encloses every error in all four regimes',()=>{
 for(const numerator of [1,2,3,4])assert.ok(symmetryExperiment({numerator}).rows.every(r=>r.budgetValid));
});
test('exact dyadic orbit can remain exact in an expansive map',()=>{
 assert.ok(symmetryExperiment({numerator:4}).rows.every(r=>r.centeredError===0&&r.shiftedError===0));
});
test('invalid grid and state refuse rather than round exact reference',()=>{
 assert.throws(()=>exactTent(1n,3,8),RangeError);assert.throws(()=>exactTent(257n,3,8),RangeError);assert.throws(()=>centered(1.1,3),RangeError);assert.throws(()=>symmetryExperiment({numerator:5}),RangeError);
});

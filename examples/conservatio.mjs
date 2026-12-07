import {reversibilityExperiment} from '../src/conservatio.mjs';
console.log(JSON.stringify({main:reversibilityExperiment(),refinement:[8,16,32,64].map(stepDenominator=>reversibilityExperiment({stepDenominator,steps:16*stepDenominator,integerBits:[40]}))},null,2));

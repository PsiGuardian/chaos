import {experiment,exactSymmetricExpansion} from '../src/logistic.mjs';
const result=experiment();const exact=exactSymmetricExpansion(80);
console.log(JSON.stringify({logistic:result,exactCircle:exact},null,2));

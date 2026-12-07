import {symmetryExperiment} from '../src/dissymmetria.mjs';
console.log(JSON.stringify([1,2,3,4].map(numerator=>symmetryExperiment({numerator})),null,2));

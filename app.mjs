import `./globalConfig.mjs`;

import { capitalize, toKebabCase, add, clamp, isEven } from `./utils/index.mjs`;

console.log(capitalize(`springboard`));
console.log(toKebabCase(`Hello Springboard Modules`));
console.log(add(10, 5));
console.log(clamp(999, 0, 100));
console.log(isEven(42));

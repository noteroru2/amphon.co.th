// Smoke test for the dependency overrides used by the static asset pipeline.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {optimize}=require('svgo');
const svg='<svg xmlns="http://www.w3.org/2000/svg"><style>g>rect{fill:#f00}</style><g><rect width="20" height="10"/></g></svg>';
const result=optimize(svg).data;
assert.match(result,/<svg/);
assert.match(result,/fill(?:="|:)(?:red|#f00)"/);
assert.equal(typeof require('tar').extract,'function');
assert.equal(typeof require('cross-spawn').sync,'function');
console.log('PASS build tool imports and SVG stylesheet processing');

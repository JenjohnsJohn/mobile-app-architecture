import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
let state=api.reduce({data:'old'},{kind:'load',id:1});
state=api.reduce(state,{kind:'load',id:2});
assert.equal(api.reduce(state,{kind:'result',id:1,data:'wrong'}),state);
assert.equal(api.reduce(state,{kind:'cancel',id:2}).data,'old');
assert.equal(api.reduce(state,{kind:'result',id:2,data:'new'}).data,'new');

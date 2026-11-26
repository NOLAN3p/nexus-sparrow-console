import test from 'node:test';
import assert from 'node:assert/strict';
import {parse,commands,fixture} from '../src/commands.js';
test('known commands accepted',()=>{for(const cmd of commands)assert.equal(parse(cmd),cmd);});
test('normalization',()=>assert.equal(parse(' RUN '),'run'));
test('unknown and compound commands refused',()=>{for(const value of ['','dir','run; status','https://example.com','../file'])assert.equal(parse(value),null);});
test('fixture marked offline',()=>assert.equal(fixture.mode,'offline_fixture'));
test('fixture safe',()=>{assert.equal(fixture.external_actions,0);assert.equal(fixture.review_required,true);assert.equal(fixture.digest,null);});

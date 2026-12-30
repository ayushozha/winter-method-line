import test from "node:test"
import assert from "node:assert/strict"
import {solve} from './model.mjs'
test('link, scope, deduplication',()=>{
 const s='BERT trained on MNIST. BERT trained on MNIST. F1. T5 tested on SQuAD with BLEU.'
 const r=solve(s).rows
 assert.equal(r.length,3)
 assert.equal(solve(s,'Metrics').rows[0].to,'BLEU')
 assert.equal(solve('accuracy only').rows.length,0)
})

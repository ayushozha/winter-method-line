const $=q=>document.querySelector(q)
import {solve} from './model.mjs'
const fields=["paper","view"]
let result
function esc(text){const t=document.createElement('span');t.textContent=String(text);return t.innerHTML}
function draw(){
 try{
 result=solve(...fields.map(id=>$('#'+id).value))
 $('#headline').textContent=result.title
 $('#output').innerHTML=result.rows.map(r=>'<div class="link"><span>'+esc(r.from)+'</span><i>'+r.relation+' →</i><span>'+esc(r.to)+'</span></div>').join('')||'Try a model such as BERT and a dataset such as SQuAD.'
 $('#export').disabled=false
 }catch(e){$('#headline').textContent='Check the input';$('#output').textContent=e.message;$('#export').disabled=true}
}
for(const id of fields)$('#'+id).oninput=draw
$('#reset').onclick=()=>{
 for(const id of fields){const field=$('#'+id);field.value=field.tagName==='SELECT'?field.options[0].value:field.defaultValue}
 draw()
}
$('#change').onclick=()=>{$('#paper').value+='\nRoBERTa was tested on SQuAD using accuracy.';draw()}
$('#export').onclick=()=>{
 const a=document.createElement('a');a.download='method-line.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
draw()

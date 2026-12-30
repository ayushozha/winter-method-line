export function solve(text,view='All links'){
 const rows=[]
 for(const sentence of text.split(/[.!?\n]+/)){
  const model=sentence.match(/\b(BERT|RoBERTa|T5|ResNet(?:-\d+)?|SVM|ViT|LSTM|Random Forest)\b/i)
  if(!model)continue
  const training=/\btrain(ed|ing)?\b/i.test(sentence)
  for(const m of sentence.matchAll(/\b(MNIST|ImageNet|SQuAD|GLUE|CIFAR-10|CoNLL-2003|F1|accuracy|BLEU|precision|recall)\b/gi)){
   const metric=/^(F1|accuracy|BLEU|precision|recall)$/i.test(m[0])
   if(view!=='All links'&&view!==(metric?'Metrics':'Benchmarks'))continue
   const relation=metric?'measured by':training?'trained on':'tested on'
   const row={from:model[0],relation,to:m[0],evidence:sentence.trim()}
   if(!rows.some(r=>r.from===row.from&&r.relation===relation&&r.to===row.to))rows.push(row)
  }
 }
 return {title:rows.length?rows.length+' extracted links':'No known links',rows}
}

// Run from the Parole app checkout: node --import tsx ../parole-skill/scripts/validate-examples.mjs .
import {readFile,readdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const app=resolve(process.argv[2]||process.cwd());
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const load=file=>import(pathToFileURL(resolve(app,file)).href);
const {parseHandoutJSON}=await load('frontend/src/library/handout-json.ts');
const {handoutTemplateIssues,validateDocument}=await load('shared/card-document.ts');
const {toValues,findInteractive,gradeCard,cardCloze,KNOWN_COMPONENTS}=await load('shared/card-template.ts');
let total=0,graded=0;
for(const file of (await readdir(resolve(root,'examples'))).filter(f=>f.endsWith('.json')).sort()){
  const parsed=parseHandoutJSON(await readFile(resolve(root,'examples',file),'utf8'));
  const template=parsed.handout.cardTemplate;
  if(template){
    assert.deepEqual(handoutTemplateIssues(template,parsed.cards),[],file+' must import without errors');
    const cards=parsed.cards.map((card,index)=>({id:String(index),values:toValues(template,card)}));
    const checked=validateDocument({template,cards});
    assert.equal(checked.ok,true,file+': '+JSON.stringify(checked.issues));
    const interactive=findInteractive(template.front);
    for(const card of cards)if(interactive){
      const answer=template.fields.find(f=>f.source==='fr');
      const values=interactive.element.type==='Cloze'?cardCloze(interactive.element,card).answers:[card.values[answer.id]];
      assert.equal(gradeCard(template,card,values),true,file+' correct answer');
      assert.equal(gradeCard(template,card,values.map(()=> 'not a correct answer')),false,file+' wrong answer');
      graded++;
    }
    for(const side of ['front','back'])for(const element of Object.values(template[side].elements))assert(KNOWN_COMPONENTS.includes(element.type),file+' unsupported type');
  }
  total+=parsed.cards.length;
  console.log('PASS '+file+' ('+parsed.cards.length+' cards)');
}
console.log('Validated '+total+' cards; '+graded+' correct/wrong grading pairs.');

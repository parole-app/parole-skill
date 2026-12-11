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
const {toValues,findInteractive,gradeCard,cardCloze,cardTemplateFor,KNOWN_COMPONENTS}=await load('shared/card-template.ts');
let total=0,graded=0;
for(const file of (await readdir(resolve(root,'examples'))).filter(f=>f.endsWith('.json')).sort()){
  const parsed=parseHandoutJSON(await readFile(resolve(root,'examples',file),'utf8'));
  const set=parsed.handout,template=set.cardTemplate;
  if(template){
    // A card uses the named template it asks for (`template`), otherwise the default cardTemplate.
    assert.deepEqual(handoutTemplateIssues(template,parsed.cards,set.cardTemplates),[],file+' must import without errors');
    const byTemplate=new Map();
    parsed.cards.forEach((raw,index)=>{
      const own=cardTemplateFor(set,raw);
      assert(own,file+' card '+index+' names a template the handout does not have');
      if(!byTemplate.has(own))byTemplate.set(own,[]);
      byTemplate.get(own).push({id:String(index),values:toValues(own,raw)});
    });
    for(const [own,cards] of byTemplate){
      const checked=validateDocument({template:own,cards});
      assert.equal(checked.ok,true,file+': '+JSON.stringify(checked.issues));
      const interactive=findInteractive(own.front);
      for(const card of cards)if(interactive){
        const answer=own.fields.find(f=>f.source==='fr');
        const values=interactive.element.type==='Cloze'?cardCloze(interactive.element,card).answers:[card.values[answer.id]];
        assert.equal(gradeCard(own,card,values),true,file+' correct answer');
        assert.equal(gradeCard(own,card,values.map(()=> 'not a correct answer')),false,file+' wrong answer');
        graded++;
      }
    }
    for(const own of [template,...Object.values(set.cardTemplates||{})])for(const side of ['front','back'])for(const element of Object.values(own[side].elements))assert(KNOWN_COMPONENTS.includes(element.type),file+' unsupported type');
  }
  total+=parsed.cards.length;
  console.log('PASS '+file+' ('+parsed.cards.length+' cards)');
}
console.log('Validated '+total+' cards; '+graded+' correct/wrong grading pairs.');

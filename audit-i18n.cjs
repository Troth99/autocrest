const ts=require('typescript'),fs=require('fs');
function walk(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(p+'/'+e.name):[p+'/'+e.name]);}
const files=walk('src').filter(p=>/\.tsx$/.test(p)&&!p.includes('/ui/'));
for(const p of files){let findings=[];const s=fs.readFileSync(p,'utf8'),sf=ts.createSourceFile(p,s,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
function visit(n,translated=false){const isTrans=ts.isJsxElement(n)&&/^(Trans|Plural|Select)$/.test(n.openingElement.tagName.getText(sf));const inside=translated||isTrans;
if(!inside&&ts.isJsxText(n)&&/[A-Za-z]{2}/.test(n.text.trim()))findings.push([sf.getLineAndCharacterOfPosition(n.getStart(sf)).line+1,n.text.trim().replace(/\s+/g,' ')]);
if(ts.isJsxAttribute(n)&&/^(placeholder|title|aria-label|alt)$/.test(n.name.getText(sf))&&n.initializer&&ts.isStringLiteral(n.initializer)&&/[A-Za-z]{2}/.test(n.initializer.text))findings.push([sf.getLineAndCharacterOfPosition(n.getStart(sf)).line+1,n.getText(sf)]);
ts.forEachChild(n,c=>visit(c,inside));}visit(sf);if(findings.length)console.log(p+'\n'+findings.map(([l,t])=>'  '+l+': '+t).join('\n'));}
console.log('\nCATALOGS');
for(const locale of ['en','bg','de','ro','tr','it','es','fr','sv','nb'])for(const cat of ['home','navigation','auth','garage','profile']){
const s=fs.readFileSync(`src/locales/${locale}/${cat}.po`,'utf8');const blocks=s.split(/\n\n/).filter(b=>/^msgid "[^"\n]/m.test(b)&&!b.startsWith('#~'));const missing=blocks.filter(b=>/\nmsgstr ""\s*$/.test(b));console.log(locale+'/'+cat+': '+blocks.length+' entries, '+missing.length+' missing'+(missing.length?' '+missing.map(b=>b.match(/^msgid (.*)/m)?.[1]).join(', '):''));}

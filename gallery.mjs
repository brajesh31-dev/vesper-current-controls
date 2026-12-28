const items=[...document.querySelectorAll('main article')];
const input=document.querySelector('#gallery-search'),cats=document.querySelector('#gallery-category'),reset=document.querySelector('#gallery-reset'),out=document.querySelector('#gallery-count');
const anchors=new Map();
for(const card of items){
 const element=[...card.children].find(n=>n.localName.startsWith("vesper-"));
 if(!element)continue;
 const id="control-"+element.localName.slice(7);
 card.id=id;card.tabIndex=-1;anchors.set(id,card);
 const link=document.createElement("a");link.href="#"+id;link.className="permalink";
 link.textContent="Direct control link";link.setAttribute("aria-label","Direct link to "+card.querySelector("h3").textContent);
 card.querySelector("details").append(document.createTextNode(" · "),link);
}
const categories=[...new Set(items.map(card=>card.querySelector('.meta span').textContent.trim()))].sort();
for(const category of categories){const option=document.createElement('option');option.value=category;option.textContent=category;cats.append(option)}
function update(){
 const q=input.value.trim().toLocaleLowerCase(),category=cats.value;
 let count=0;
 for(const card of items){
  const text=[card.querySelector('h3').textContent,card.querySelector('.meta span').textContent,card.querySelector('p').textContent].join(' ').toLocaleLowerCase();
  card.hidden=!(text.includes(q)&&(!category||card.querySelector('.meta span').textContent.trim()===category));
  if(!card.hidden)count++;
 }
 out.value=count+' of '+items.length+' controls visible';
}
function revealAnchor(){
 const id=location.hash.slice(1),card=anchors.get(id);if(!card)return;
 if(card.hidden){input.value="";cats.value="";update()}
 requestAnimationFrame(()=>{card.scrollIntoView({block:"start"});card.focus({preventScroll:true})});
}
window.addEventListener("hashchange",revealAnchor);
input.addEventListener('input',update);cats.addEventListener('change',update);reset.addEventListener('click',()=>{input.value='';cats.value='';update();input.focus()});update();revealAnchor();

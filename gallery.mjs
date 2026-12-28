const items=[...document.querySelectorAll('main article')];
const input=document.querySelector('#gallery-search'),cats=document.querySelector('#gallery-category'),reset=document.querySelector('#gallery-reset'),out=document.querySelector('#gallery-count');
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
input.addEventListener('input',update);cats.addEventListener('change',update);reset.addEventListener('click',()=>{input.value='';cats.value='';update();input.focus()});update();

const query=document.querySelector('input');
const buttons=document.querySelectorAll('button');
const cards=document.querySelectorAll('article');
let selected='All';
function update(){
  let count=0;
  const term=query.value.trim().toLowerCase();
  for(const card of cards){
    const text=card.textContent+' '+card.dataset.search;
    card.hidden=!(selected==='All'||card.dataset.category===selected)||!text.toLowerCase().includes(term);
    if(!card.hidden)count++;
  }
  document.querySelector('.count').textContent=count+' / '+cards.length;
  document.getElementById('empty').hidden=count>0;
}
for(const button of buttons)button.onclick=()=>{
  selected=button.dataset.cat;
  for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
  update();
};
query.oninput=update;
update();

(()=>{const btn=document.querySelector('.menu'),nav=document.querySelector('.header nav');if(btn&&nav){btn.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
const photos=[
['.hero-photo','assets/grocery-aisle.svg','Bright, well-stocked grocery aisle'],
['.mini-photo','assets/fresh-fruit.svg','Fresh tropical fruit display'],
['.tall','assets/grocery-aisle.svg','Grocery shelves'],
['.round','assets/fresh-produce.svg','Fresh vegetables'],
['.square','assets/market-produce.svg','Fresh market produce'],
['.oval','assets/fresh-fruit.svg','Fresh fruit selection'],
['.feature-photo','assets/fresh-produce.svg','Fresh produce market'],
['.g1','assets/grocery-aisle.svg','Grocery aisle'],
['.g2','assets/fresh-fruit.svg','Tropical fruits'],
['.g3','assets/market-produce.svg','Fresh market produce'],
['.g4','assets/fresh-produce.svg','Vegetable selection']];
photos.forEach(([selector,src,alt])=>{const el=document.querySelector(selector);if(!el)return;const img=document.createElement('img');img.src=src;img.alt=alt;img.loading=selector==='.hero-photo'?'eager':'lazy';img.decoding='async';img.onerror=()=>{img.remove();el.classList.remove('has-photo')};el.prepend(img);el.classList.add('has-photo')});
document.querySelectorAll('.photo-slot').forEach(p=>p.setAttribute('role','img'));
})();
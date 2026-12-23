(()=>{const btn=document.querySelector('.menu'),nav=document.querySelector('.header nav');if(btn&&nav){btn.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
const photos=[
['.hero-photo','https://images.unsplash.com/photo-1791359677724-c18b1f76feb0?auto=format&fit=crop&w=1400&q=85','Bright, well-stocked grocery aisle'],
['.mini-photo','https://images.unsplash.com/photo-1793148272903-d430300585d3?auto=format&fit=crop&w=700&q=85','Fresh tropical fruit display'],
['.tall','https://images.unsplash.com/photo-1791359677724-c18b1f76feb0?auto=format&fit=crop&w=1000&q=85','Grocery shelves'],
['.round','https://images.unsplash.com/photo-1545269041-30215d6eef33?auto=format&fit=crop&w=900&q=85','Fresh vegetables'],
['.square','https://images.unsplash.com/photo-1775830443507-2a047e6eb49a?auto=format&fit=crop&w=900&q=85','Fresh market produce'],
['.oval','https://images.unsplash.com/photo-1793148272903-d430300585d3?auto=format&fit=crop&w=900&q=85','Fresh fruit selection'],
['.feature-photo','https://images.unsplash.com/photo-1545269041-30215d6eef33?auto=format&fit=crop&w=1400&q=85','Fresh produce market'],
['.g1','https://images.unsplash.com/photo-1791359677724-c18b1f76feb0?auto=format&fit=crop&w=1000&q=85','Grocery aisle'],
['.g2','https://images.unsplash.com/photo-1793148272903-d430300585d3?auto=format&fit=crop&w=900&q=85','Tropical fruits'],
['.g3','https://images.unsplash.com/photo-1775830443507-2a047e6eb49a?auto=format&fit=crop&w=1200&q=85','Fresh market produce'],
['.g4','https://images.unsplash.com/photo-1545269041-30215d6eef33?auto=format&fit=crop&w=900&q=85','Vegetable selection']];
photos.forEach(([selector,src,alt])=>{const el=document.querySelector(selector);if(!el)return;const img=document.createElement('img');img.src=src;img.alt=alt;img.loading=selector==='.hero-photo'?'eager':'lazy';img.decoding='async';img.onerror=()=>{img.remove();el.classList.remove('has-photo')};el.prepend(img);el.classList.add('has-photo')});
document.querySelectorAll('.photo-slot').forEach(p=>p.setAttribute('role','img'));
})();
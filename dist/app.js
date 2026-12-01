const opaquePhotos = new Set(["assets/KatsuDon.webp", "assets/ShangSilog.webp", "assets/TapSilog.webp", "assets/FishFillet.webp", "assets/CornedBeefSilog.webp", "assets/ChowMein.webp", "assets/Bopis.webp", "assets/ParesStyle Beef Stew.webp", "assets/BopisComboMeal.webp"]);
const categories=['All dishes',...new Set(window.MENU.map(item=>item.category))];
let selected='All dishes';
const filters=document.querySelector('.filters'),grid=document.querySelector('#menu-grid'),search=document.querySelector('#search');
for(const category of categories){const button=document.createElement('button');button.textContent=category;button.type='button';button.setAttribute('aria-pressed',String(category===selected));button.addEventListener('click',()=>{selected=category;render()});filters.append(button)}
function render(){for(const button of filters.children)button.setAttribute('aria-pressed',String(button.textContent===selected));const query=search.value.trim().toLowerCase();const items=window.MENU.filter(item=>(selected==='All dishes'||item.category===selected)&&`${item.name} ${item.category}`.toLowerCase().includes(query));grid.replaceChildren();for(const item of items){const card=document.createElement('article');card.className='card'+(item.price===null?' unverified':'');card.innerHTML=`<div class="plate-photo${opaquePhotos.has(item.originalImage||item.image)?' plate-photo-solid':''}"><img src="${encodeURI(item.image)}" alt="${item.name}" loading="lazy" width="800" height="640"></div><div class="card-content"><span class="category">${item.category}</span><h3>${item.name}</h3><p class="portion">${item.portion||'Portion to confirm'}</p><div class="price-row"><span class="price">${item.price===null?'Price to confirm':`AED ${item.price}`}</span><span class="status">${item.price===null?'Unverified':'Indicative price'}</span></div></div>`;card.style.setProperty("--delay",`${Math.min(grid.children.length,5)*45}ms`);grid.append(card)}document.querySelector('#results').textContent=`${items.length} ${items.length===1?'dish':'dishes'}${selected==='All dishes'?'':` · ${selected}`}`;document.querySelector('#empty').hidden=items.length!==0}
search.addEventListener('input',render);document.querySelector('#reset').addEventListener('click',()=>{selected='All dishes';search.value='';render();search.focus()});render();

// Reveal content once; preserve full visibility for reduced motion and older browsers.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
   entry.target.classList.remove('reveal-pending'); observer.unobserve(entry.target);
  }
 }, {threshold: 0.08});
 document.querySelectorAll('.section-heading, .about-section').forEach(section => {
  section.classList.add('reveal-section', 'reveal-pending'); observer.observe(section);
 });
 window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', event => {
  if(event.matches){observer.disconnect();document.querySelectorAll('.reveal-pending').forEach(el=>el.classList.remove('reveal-pending'));}
 });
}

/* ================= Config boutique ================= */
const WHATSAPP_NUMBER = '221788988476'; // 78 898 84 76 (Sénégal)
function waLink(text){
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/* ---------------- Loader ---------------- */
window.addEventListener('load', ()=>{
  const loader = document.getElementById('loader');
  setTimeout(()=> loader.classList.add('done'), 500);
});

/* ---------------- Scroll progress ---------------- */
const progress = document.getElementById('progress');
window.addEventListener('scroll', ()=>{
  const h = document.documentElement;
  const pct = (h.scrollTop)/(h.scrollHeight - h.clientHeight)*100;
  progress.style.width = pct+'%';
});

/* ---------------- Liens WhatsApp génériques (bulle, bannière, footer, badge) ---------------- */
const genericMsg = "Bonjour XIV 👋, je viens de votre site et j'aimerais avoir des renseignements sur vos articles.";
['whatsappFloat','whatsappBannerBtn','payBadgeWhatsapp','footerWhatsapp','footerWhatsapp2'].forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.href = waLink(genericMsg);
});

/* ---------------- Mobile menu ---------------- */
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');

function openMobileMenu(){
  mobileMenu.classList.add('open');
  mobileMenuBackdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeMobileMenu(){
  mobileMenu.classList.remove('open');
  mobileMenuBackdrop.classList.remove('show');
  document.body.style.overflow = '';
}
burgerBtn.addEventListener('click', openMobileMenu);
mobileMenuClose.addEventListener('click', closeMobileMenu);
mobileMenuBackdrop.addEventListener('click', closeMobileMenu);
document.querySelectorAll('.mobile-nav a').forEach(a=> a.addEventListener('click', closeMobileMenu));

/* ---------------- Reveal on scroll ---------------- */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  });
},{threshold:.15});

/* ================= Catalogue produits =================
   Chaque article démarre avec 10 unités disponibles.
   Ce nombre n'est jamais affiché au client : il sert seulement
   en interne pour basculer automatiquement en "SOLD OUT" une fois épuisé. */
const SIZES = ['S','M','L','XL','2XL','3XL'];

const products = [
  // ---- New This Week (carrousel) — avec prix promotionnels ----
  {id:'p1', name:'Chemise Fleurs Brodées', cat:'Manches courtes, coton premium', price:15000, promoPrice:11900, stock:10, tag:'Promo', img:'image10.jpg', section:'newWeek'},
  {id:'p2', name:'T-shirt Rayé Signature', cat:'Coupe droite, 100% coton', price:12500, promoPrice:9900, stock:10, img:'image11.jpg', section:'newWeek'},
  {id:'p3', name:'Chemise Chill Vibe', cat:'Print exclusif au dos', price:14500, promoPrice:11500, stock:10, tag:'Promo', img:'image12.jpg', section:'newWeek'},
  {id:'p4', name:'Chemise Carreaux RC', cat:'Set carreaux, coupe boxy', price:19900, stock:10, img:'image13.jpg', section:'newWeek'},
  
  // ---- Collections 25-26 ----
  {id:'c1', name:'Chemise Line Art Portrait', cat:'Coton léger, motif dessiné main', price:19900, stock:10, img:'imgmen3.jpg', section:'collections', gender:'men'},
  {id:'c2', name:'Chemise Brodée Fleur Olive', cat:'Broderie artisanale', price:29900, stock:10, img:'imgmen4.jpg', section:'collections', gender:'men'},
  {id:'c3', name:'T-shirt Vintage Print', cat:'Coupe oversize femme', price:19900, stock:10, img:'imgwomen3.jpg', section:'collections', gender:'women'},
  {id:'c4', name:'Veste Denim Casquette Kids', cat:'Ensemble streetwear enfant', price:17500, stock:10, img:'kids1.jpg', section:'collections', gender:'kids'},
  {id:'c5', name:'Chemise Print Abstrait', cat:'Col camp, coupe relax', price:15000, stock:10, img:'imgmen5.jpg', section:'collections', gender:'men'},
  {id:'c6', name:'Veste Coton Femme', cat:'Zippée, coupe cintrée', price:34900, stock:10, img:'imgwomen2.jpg', section:'collections', gender:'women'},
  {id:'c7', name:'Pantalon Cargo Homme', cat:'Coupe droite', price:24900, stock:10, img:'imgmen6.jpg', section:'collections', gender:'men'},
  {id:'c8', name:'T-shirt Enfant Imprimé', cat:'100% coton doux', price:9900, stock:10, img:'kid2.jpg', section:'collections', gender:'kids'},
];

function formatFCFA(n){
  return n.toLocaleString('fr-FR').replace(/,/g,' ') + ' F CFA';
}

/* ---------------- Rendu des cartes produit ---------------- */
function cardHTML(p, i){
  const soldOut = p.stock <= 0;
  const hasPromo = !!p.promoPrice;
  const displayPrice = hasPromo ? p.promoPrice : p.price;
  const sizeChips = SIZES.map(s=>`<button type="button" class="size-chip" data-size="${s}">${s}</button>`).join('');

  return `
  <div class="card reveal ${soldOut?'is-soldout':''}" style="transition-delay:${(i%4)*0.08}s" data-gender="${p.gender||'all'}" data-id="${p.id}">
    <div class="card-media">
      <img src="${p.img}" alt="${p.name} — ${p.cat}" loading="lazy">
      ${p.tag ? `<span class="card-tag ${p.tag==='Promo'?'promo':''}">${p.tag}</span>`:''}
      ${soldOut ? `<span class="card-soldout-badge">SOLD OUT</span>` : ''}
    </div>
    <div class="card-info">
      <div class="card-info-top">
        <div>
          <div class="card-name">${p.name}</div>
          <div class="card-cat">${p.cat}</div>
        </div>
        <div class="card-price-wrap">
          ${hasPromo ? `<span class="card-price-old">${formatFCFA(p.price)}</span>` : ''}
          <span class="card-price ${hasPromo?'promo':''}">${formatFCFA(displayPrice)}</span>
        </div>
      </div>
      <div class="size-chips">${sizeChips}</div>
      <div class="card-order-row">
        <div class="qty-stepper" data-qty="1">
          <button type="button" class="qty-btn qty-minus" aria-label="Diminuer la quantité">−</button>
          <span class="qty-value">1</span>
          <button type="button" class="qty-btn qty-plus" aria-label="Augmenter la quantité">+</button>
        </div>
        <button class="card-add ${soldOut?'disabled':''}" ${soldOut?'disabled':''}
          data-id="${p.id}" data-name="${p.name}" data-cat="${p.cat}" data-price="${displayPrice}">
          ${soldOut ? 'Épuisé' : `Ajouter
          <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`}
        </button>
      </div>
    </div>
  </div>`;
}

function renderGrids(){
  document.getElementById('newWeekGrid').innerHTML = products.filter(p=>p.section==='newWeek').map(cardHTML).join('');
  document.getElementById('collectionsGrid').innerHTML = products.filter(p=>p.section==='collections').map(cardHTML).join('');
  document.querySelectorAll('.reveal').forEach(el=>{
    if(!el.classList.contains('in')) io.observe(el);
  });
  // Réapplique le filtre actif après un re-rendu (ex: après une commande)
  const activeFilter = document.querySelector('.filter-pill.active');
  if(activeFilter && activeFilter.dataset.filter !== 'all'){
    document.querySelectorAll('#collectionsGrid .card').forEach(card=>{
      if(card.dataset.gender !== activeFilter.dataset.filter){
        card.style.display='none';
      }
    });
  }
}
renderGrids();

/* ---------------- Sélection de taille sur chaque carte ---------------- */
document.body.addEventListener('click', (e)=>{
  const chip = e.target.closest('.size-chip');
  if(!chip) return;
  const card = chip.closest('.card');
  if(card.classList.contains('is-soldout')) return;
  card.querySelectorAll('.size-chip').forEach(c=>c.classList.remove('selected'));
  chip.classList.add('selected');
});

/* ---------------- Sélecteur de quantité ---------------- */
document.body.addEventListener('click', (e)=>{
  const minus = e.target.closest('.qty-minus');
  const plus = e.target.closest('.qty-plus');
  if(!minus && !plus) return;
  const stepper = e.target.closest('.qty-stepper');
  const card = e.target.closest('.card');
  if(card.classList.contains('is-soldout')) return;

  const productId = card.dataset.id;
  const product = products.find(p=>p.id===productId);
  let qty = Number(stepper.dataset.qty);

  if(plus) qty = Math.min(qty + 1, product.stock);
  if(minus) qty = Math.max(qty - 1, 1);

  stepper.dataset.qty = qty;
  stepper.querySelector('.qty-value').textContent = qty;
});

/* ---------------- Filters (Collections) ---------------- */
document.body.addEventListener('click', (e)=>{
  const btn = e.target.closest('.filter-pill');
  if(!btn) return;
  document.querySelectorAll('.filter-pill').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  document.querySelectorAll('#collectionsGrid .card').forEach(card=>{
    const match = f==='all' || card.dataset.gender===f;
    card.style.transition = 'opacity .4s var(--ease-fluid), transform .4s var(--ease-fluid)';
    if(match){
      card.style.display='';
      requestAnimationFrame(()=>{card.style.opacity='1'; card.style.transform='scale(1)';});
    } else {
      card.style.opacity='0'; card.style.transform='scale(.92)';
      setTimeout(()=>{ if(card.style.opacity==='0') card.style.display='none'; }, 380);
    }
  });
});

/* ================= Panier cumulé → une seule commande WhatsApp ================= */
let cart = []; // { id, name, cat, size, qty, unitPrice }

const cartCountEl = document.getElementById('cartCount');
const cartBar = document.getElementById('cartBar');
const cartBarCount = document.getElementById('cartBarCount');
const cartBarTotal = document.getElementById('cartBarTotal');
const cartBarBtn = document.getElementById('cartBarBtn');
const whatsappFloat = document.getElementById('whatsappFloat');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');
let toastTimer;

function cartTotalQty(){ return cart.reduce((sum,i)=> sum + i.qty, 0); }
function cartTotalPrice(){ return cart.reduce((sum,i)=> sum + i.qty*i.unitPrice, 0); }

function renderCartBar(){
  const totalQty = cartTotalQty();
  cartCountEl.textContent = totalQty;

  if(totalQty > 0){
    cartBar.classList.add('show');
    whatsappFloat.classList.add('lifted');
    cartBarCount.textContent = `${totalQty} article${totalQty>1?'s':''}`;
    cartBarTotal.textContent = formatFCFA(cartTotalPrice());
  } else {
    cartBar.classList.remove('show');
    whatsappFloat.classList.remove('lifted');
  }
}

function showToast(msg){
  toastText.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toast.classList.remove('show'), 2200);
}

/* Ajout d'un article (avec taille + quantité choisies) dans la commande */
document.body.addEventListener('click', (e)=>{
  const btn = e.target.closest('.card-add');
  if(!btn || btn.disabled) return;

  const card = btn.closest('.card');
  const stepper = card.querySelector('.qty-stepper');
  const qty = Number(stepper.dataset.qty);
  const selectedChip = card.querySelector('.size-chip.selected');
  const size = selectedChip ? selectedChip.dataset.size : 'à préciser';

  const id = btn.dataset.id;
  const name = btn.dataset.name;
  const cat = btn.dataset.cat;
  const unitPrice = Number(btn.dataset.price);

  const existing = cart.find(i=> i.id===id && i.size===size);
  if(existing){
    existing.qty += qty;
  } else {
    cart.push({ id, name, cat, size, qty, unitPrice });
  }

  renderCartBar();
  showToast(`${name} ×${qty} (${size}) ajouté à votre commande ✅`);

  btn.style.transform = 'scale(.92)';
  setTimeout(()=> btn.style.transform = '', 180);

  stepper.dataset.qty = 1;
  stepper.querySelector('.qty-value').textContent = 1;
});

/* Envoi de la commande groupée sur WhatsApp + mise à jour du stock (sold out auto) */
function sendCartToWhatsapp(){
  if(!cart.length){
    window.open(waLink(genericMsg), '_blank');
    return;
  }

  const lines = cart.map(i=>
    `🛍️ ${i.name} (${i.cat})\n   Taille : ${i.size} · Quantité : ${i.qty} · ${formatFCFA(i.qty*i.unitPrice)}`
  ).join('\n\n');

  const message = `Bonjour XIV 👋\n\nJe souhaite commander :\n\n${lines}\n\n💰 Total : ${formatFCFA(cartTotalPrice())}\n\nMerci de me confirmer la disponibilité et la livraison à Dakar 🙏`;

  window.open(waLink(message), '_blank');

  cart.forEach(item=>{
    const product = products.find(p=>p.id===item.id);
    if(product){
      product.stock = Math.max(0, product.stock - item.qty);
    }
  });

  cart = [];
  renderCartBar();
  renderGrids();
}

cartBarBtn.addEventListener('click', sendCartToWhatsapp);
document.getElementById('cartBtn').addEventListener('click', sendCartToWhatsapp);

/* ---------------- Hero carousel (auto + manuel + swipe) ---------------- */
(function heroCarousel(){
  const track = document.getElementById('heroTrack');
  const slides = Array.from(track.children);
  const dotsWrap = document.getElementById('heroDots');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  let index = 0;
  let autoTimer;

  slides.forEach((_, i)=>{
    const dot = document.createElement('button');
    if(i===0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Aller à l'image ${i+1}`);
    dot.addEventListener('click', ()=> goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function render(){
    track.style.transform = `translateX(-${index*100}%)`;
    dots.forEach((d,i)=> d.classList.toggle('active', i===index));
  }
  function goTo(i){
    index = (i+slides.length)%slides.length;
    render();
    restartAuto();
  }
  function next(){ goTo(index+1); }
  function prev(){ goTo(index-1); }

  function restartAuto(){
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 4500);
  }

  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  let startX = 0, dragging = false;
  track.addEventListener('pointerdown', e=>{ dragging=true; startX=e.clientX; });
  track.addEventListener('pointerup', e=>{
    if(!dragging) return;
    dragging=false;
    const diff = e.clientX - startX;
    if(diff > 40) prev();
    else if(diff < -40) next();
  });

  render();
  restartAuto();
})();

/* ---------------- Product carousel arrows (New This Week) ---------------- */
document.body.addEventListener('click', (e)=>{
  const btn = e.target.closest('.carousel-arrow');
  if(!btn) return;
  const target = document.getElementById(btn.dataset.target);
  if(!target) return;
  const card = target.querySelector('.card');
  const step = card ? card.getBoundingClientRect().width + 22 : 300;
  target.scrollBy({ left: Number(btn.dataset.dir) * step, behavior:'smooth' });
});

/* ================= Recherche liée aux produits → commande WhatsApp ================= */
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const searchSendCustom = document.getElementById('searchSendCustom');

function openSearch(){
  searchOverlay.classList.add('open');
  setTimeout(()=> searchInput.focus(), 200);
  renderSearchResults('');
}
function closeSearch(){
  searchOverlay.classList.remove('open');
  searchInput.value='';
}
searchBtn.addEventListener('click', openSearch);
searchClose.addEventListener('click', closeSearch);
searchOverlay.addEventListener('click', (e)=>{ if(e.target===searchOverlay) closeSearch(); });
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeSearch(); });

function normalize(str){
  return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}

function renderSearchResults(query){
  const q = normalize(query.trim());
  let matches = products;
  if(q.length){
    matches = products.filter(p=>
      normalize(p.name).includes(q) ||
      normalize(p.cat).includes(q) ||
      (p.gender && normalize(p.gender).includes(q))
    );
  }
  matches = matches.slice(0, 6);

  if(!matches.length){
    searchResults.innerHTML = `<div class="search-empty">Aucun article trouvé pour "${query}". Envoyez votre recherche directement sur WhatsApp ci-dessous 👇</div>`;
    return;
  }

  searchResults.innerHTML = matches.map(p=>{
    const soldOut = p.stock <= 0;
    const displayPrice = p.promoPrice || p.price;
    return `
    <div class="search-result-item">
      <img src="${p.img}" alt="${p.name}">
      <div class="search-result-info">
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-cat">${p.cat}</div>
        <div class="search-result-price">${formatFCFA(displayPrice)}</div>
      </div>
      ${soldOut
        ? `<span class="card-soldout-badge" style="position:static;">SOLD OUT</span>`
        : `<a class="search-result-order" data-name="${p.name}" data-cat="${p.cat}" data-price="${displayPrice}" href="#" target="_blank" rel="noopener">
             Commander
             <svg viewBox="0 0 24 24" width="12" height="12"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
           </a>`
      }
    </div>`;
  }).join('');

  searchResults.querySelectorAll('.search-result-order').forEach(link=>{
    const name = link.dataset.name, cat = link.dataset.cat, price = Number(link.dataset.price);
    const msg = `Bonjour XIV 👋\n\nJe souhaite commander :\n🛍️ ${name} (${cat})\n💰 Prix : ${formatFCFA(price)}\n📏 Merci de me proposer les tailles disponibles (S à 3XL).\n\nMerci de me confirmer la disponibilité 🙏`;
    link.href = waLink(msg);
  });
}

searchInput.addEventListener('input', ()=> renderSearchResults(searchInput.value));

searchSendCustom.addEventListener('click', ()=>{
  const q = searchInput.value.trim();
  const msg = q
    ? `Bonjour XIV 👋, je recherche : "${q}". Merci de me dire si vous l'avez en stock et dans quelles tailles (S à 3XL) 🙏`
    : `Bonjour XIV 👋, je souhaite être aidé(e) pour trouver un article sur votre boutique.`;
  window.open(waLink(msg), '_blank');
});

searchInput.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter') searchSendCustom.click();
});
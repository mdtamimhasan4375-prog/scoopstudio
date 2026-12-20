/* ScoopStudio — small-batch ice cream parlour. All state lives in the browser. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+n.toFixed(2);
const store={get(k,d){try{const v=localStorage.getItem('ss_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('ss_'+k,JSON.stringify(v))}};

const ITEMS=[
{id:'vanilla-bean',name:'Madagascar Vanilla Bean',cat:'Scoops',price:4.50,kcal:210,rating:4.9,reviews:412,color:'#f7e7c3',img:'images/9227761.jpg',tags:['gluten-free'],desc:'Slow-steeped Madagascar vanilla pods folded into Jersey cream. Our founding flavour since 2016.',notes:'Vanilla pod, sweet cream, a whisper of sea salt.'},
{id:'dark-choc',name:'70% Dark Chocolate',cat:'Scoops',price:4.90,kcal:240,rating:4.9,reviews:388,color:'#5c3317',img:'images/5060300.jpg',tags:['gluten-free'],desc:'Single-origin Ecuadorian cacao churned dense and fudgy, finished with cocoa-nib crunch.',notes:'Dark cacao, espresso depth, cocoa nib.'},
{id:'strawberry',name:'Roasted Strawberry',cat:'Scoops',price:4.70,kcal:195,rating:4.8,reviews:356,color:'#ff8fab',img:'images/7761650.jpg',tags:['gluten-free'],desc:'Strawberries roasted until jammy, swirled through sweet cream with a balsamic lift.',notes:'Roasted berries, cream, balsamic sparkle.'},
{id:'pistachio',name:'Sicilian Pistachio',cat:'Scoops',price:5.60,kcal:260,rating:5.0,reviews:501,color:'#a7c957',img:'images/1352249.jpg',tags:['gluten-free','nuts'],desc:'Bronte pistachios stone-ground into a paste, churned silky with toasted pistachio pieces.',notes:'Pistachio paste, toasted nut, sweet milk.'},
{id:'mango-sorbet',name:'Alphonso Mango Sorbet',cat:'Scoops',price:4.60,kcal:150,rating:4.8,reviews:298,color:'#ffb703',img:'images/1352245.jpg',tags:['vegan','gluten-free','dairy-free'],desc:'Alphonso mangoes at peak ripeness, a squeeze of lime, nothing else. Sunshine by the scoop.',notes:'Alphonso mango, lime zest.'},
{id:'mint-chip',name:'Fresh Mint Choc Chip',cat:'Scoops',price:4.80,kcal:225,rating:4.7,reviews:274,color:'#7fd8be',img:'images/325451.jpg',tags:['gluten-free'],desc:'Real mint leaves steeped overnight — never extract — with shards of dark chocolate.',notes:'Garden mint, dark chocolate shards.'},
{id:'salted-caramel',name:'Salted Caramel Swirl',cat:'Scoops',price:5.10,kcal:255,rating:4.9,reviews:443,color:'#d68c45',img:'images/9227955.jpg',tags:['gluten-free'],desc:'Copper-pot caramel ribboned through brown-butter ice cream, flaked sea salt on top.',notes:'Burnt caramel, brown butter, sea salt.'},
{id:'cookies-cream',name:'Cookies & Cream',cat:'Scoops',price:4.90,kcal:265,rating:4.8,reviews:365,color:'#e8e3d9',img:'images/5108030.jpg',tags:[],desc:'Double-chocolate sandwich cookies crushed coarse so every bite crunches.',notes:'Cocoa cookie, sweet cream.'},
{id:'ube',name:'Ube Coconut',cat:'Scoops',price:5.40,kcal:230,rating:4.9,reviews:231,color:'#9d6bc9',img:'images/7761792.jpg',tags:['vegan','gluten-free','dairy-free'],desc:'Purple yam and coconut cream — earthy, vanilla-like, unmistakably violet.',notes:'Ube, coconut, vanilla.'},
{id:'lemon-sorbet',name:'Amalfi Lemon Sorbet',cat:'Scoops',price:4.50,kcal:130,rating:4.7,reviews:189,color:'#f9e784',img:'images/8850795.jpg',tags:['vegan','gluten-free','dairy-free'],desc:'Amalfi lemons, zest and all, churned bright and palate-cleansing.',notes:'Lemon zest, citrus brightness.'},
{id:'brownie-sundae',name:'Warm Brownie Sundae',cat:'Sundaes',price:9.80,kcal:640,rating:5.0,reviews:522,color:'#6f4518',img:'images/6025810.jpg',tags:[],desc:'A warm fudge brownie under two scoops, hot fudge, toasted hazelnuts and whipped cream.',notes:'Fudge brownie, hot fudge, hazelnut.'},
{id:'banana-split',name:'Classic Banana Split',cat:'Sundaes',price:10.50,kcal:720,rating:4.9,reviews:407,color:'#ffd6a5',img:'images/30648974.jpg',tags:['nuts'],desc:'Vanilla, chocolate and strawberry over a split banana with three sauces and a cherry.',notes:'Three scoops, three sauces, cherry on top.'},
{id:'affogato',name:'Espresso Affogato',cat:'Sundaes',price:7.20,kcal:290,rating:4.8,reviews:256,color:'#8a5a33',img:'images/6463660.jpg',tags:['gluten-free'],desc:'A double shot of single-origin espresso poured over vanilla bean gelato, amaretti crumb.',notes:'Espresso, vanilla gelato, amaretti.'},
{id:'berry-pavlova',name:'Berry Pavlova Sundae',cat:'Sundaes',price:9.40,kcal:480,rating:4.9,reviews:198,color:'#ffc2d4',img:'images/6432364.jpg',tags:['gluten-free'],desc:'Roasted strawberry scoops, crushed meringue, macerated berries and mascarpone cream.',notes:'Strawberry, meringue, mascarpone.'},
{id:'strawberry-shake',name:'Strawberry Cloud Shake',cat:'Shakes & Floats',price:7.90,kcal:520,rating:4.8,reviews:311,color:'#ffafcc',img:'images/3625372.jpg',tags:['gluten-free'],desc:'Roasted strawberry ice cream blended thick with fresh berries and a cloud of cream.',notes:'Strawberry, vanilla cream.'},
{id:'choc-shake',name:'Midnight Chocolate Shake',cat:'Shakes & Floats',price:7.90,kcal:580,rating:4.9,reviews:342,color:'#4a2c14',img:'images/5108033.jpg',tags:['gluten-free'],desc:'Dark chocolate scoops, malted milk and a fudge-lined glass. Spoon first, straw second.',notes:'Dark chocolate, malt, fudge.'},
{id:'mango-float',name:'Mango Soda Float',cat:'Shakes & Floats',price:6.80,kcal:340,rating:4.7,reviews:176,color:'#ffcf56',img:'images/6200447.jpg',tags:['vegan','gluten-free','dairy-free'],desc:'Mango sorbet floating in sparkling passionfruit soda with mint.',notes:'Mango sorbet, passionfruit soda.'},
{id:'coffee-float',name:'Cold Brew Float',cat:'Shakes & Floats',price:6.90,kcal:310,rating:4.8,reviews:203,color:'#7f5539',img:'images/1383787.jpg',tags:['gluten-free'],desc:'18-hour cold brew over salted caramel scoops — dessert and coffee in one glass.',notes:'Cold brew, salted caramel.'},
{id:'pint-vanilla',name:'Vanilla Bean Pint 473ml',cat:'Pints & Cakes',price:11.00,kcal:840,rating:4.9,reviews:289,color:'#f7e7c3',img:'images/7761791.jpg',tags:['gluten-free'],desc:'Our founding flavour, hand-packed. Keeps the freezer honest for two weeks — if it lasts.',notes:'Madagascar vanilla, Jersey cream.'},
{id:'pint-pistachio',name:'Pistachio Pint 473ml',cat:'Pints & Cakes',price:13.50,kcal:1040,rating:5.0,reviews:334,color:'#a7c957',img:'images/1132348.jpg',tags:['gluten-free','nuts'],desc:'The scoop everyone queues for, in take-home form with extra toasted pistachio.',notes:'Bronte pistachio, toasted nut.'},
{id:'pint-mango',name:'Mango Sorbet Pint 473ml',cat:'Pints & Cakes',price:10.50,kcal:600,rating:4.8,reviews:167,color:'#ffb703',img:'images/8724096.jpg',tags:['vegan','gluten-free','dairy-free'],desc:'Alphonso mango sorbet packed fresh every Friday morning.',notes:'Alphonso mango, lime.'},
{id:'icecream-cake',name:'Celebration Ice Cream Cake',cat:'Pints & Cakes',price:42.00,kcal:3200,rating:5.0,reviews:421,color:'#ff8fab',img:'images/4146877.jpg',tags:[],desc:'Two layers of your choice, cookie-crumb middle, torched meringue. Serves 10–12, message piped free.',notes:'Custom layers, meringue, cookie crumb.'},
{id:'sandwich-box',name:'Ice Cream Sandwich Box ×6',cat:'Pints & Cakes',price:24.00,kcal:2100,rating:4.9,reviews:258,color:'#c08552',img:'images/6660135.jpg',tags:[],desc:'Six brown-butter cookie sandwiches — vanilla, chocolate and strawberry, two of each.',notes:'Brown-butter cookie, three flavours.'},
{id:'popsicle-box',name:'Fruit Popsicle Box ×8',cat:'Pints & Cakes',price:18.00,kcal:960,rating:4.7,reviews:143,color:'#ff9770',img:'images/12018686.jpg',tags:['vegan','gluten-free','dairy-free'],desc:'Mango, strawberry, lemon and ube-coconut popsicles made from whole fruit.',notes:'Whole fruit, no refined sugar.'}
];
const byId=id=>ITEMS.find(i=>i.id===id);
const LOCATIONS=[
{name:'ScoopStudio — Old Town',addr:'14 Creamery Lane, Old Town',phone:'+1 (555) 014-2200',open:10,close:23,img:'images/1383787.jpg',note:'Flagship parlour, 40 seats, sundae counter.'},
{name:'ScoopStudio — Riverside',addr:'2 Boardwalk, Riverside',phone:'+1 (555) 014-2214',open:11,close:22,img:'images/5108030.jpg',note:'Terrace seating facing the river walk.'},
{name:'ScoopStudio — University',addr:'88 College Street',phone:'+1 (555) 014-2227',open:10,close:24,img:'images/5108033.jpg',note:'Late-night scoops until midnight, study corner.'},
{name:'ScoopStudio — Market Hall',addr:'Stall 7, Central Market Hall',phone:'+1 (555) 014-2231',open:9,close:21,img:'images/7761792.jpg',note:'Pints, cakes and grab-and-go cups.'}];
const PROMOS={FIRSTSCOOP:.20,SCOOP10:.10,SUNDAE15:.15,PARTY25:.25};

/* ---------- session / cart ---------- */
const session=()=>store.get('session',null);
const users=()=>store.get('users',{});
function saveUser(u){const all=users();all[u.email]=u;store.set('users',all)}
const cart=()=>store.get('cart',[]);
function setCart(c){store.set('cart',c);renderCartBadge()}
function cartCount(){return cart().reduce((a,l)=>a+l.qty,0)}
function cartTotal(){return cart().reduce((a,l)=>a+l.price*l.qty,0)}
function addToCart(line){const c=cart();const key=line.key;const ex=c.find(l=>l.key===key);if(ex)ex.qty+=line.qty;else c.push(line);setCart(c);toast(line.name+' added to your order');openDrawer()}
const favs=()=>store.get('favs',[]);
function toggleFav(id){let f=favs();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];store.set('favs',f);return f.includes(id)}

function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3200)}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function hashPw(pw,salt){const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pw));return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}

/* ---------- chrome ---------- */
function chrome(){
 const page=document.body.dataset.page;const u=session();
 const links=[['index.html','Home','home'],['menu.html','Menu','menu'],['builder.html','Sundae Builder','builder'],['parties.html','Parties','parties'],['locations.html','Locations','locations'],['about.html','About','about']];
 document.body.insertAdjacentHTML('afterbegin',`
 <header class="site"><div class="wrap nav">
  <a class="logo" href="index.html">Scoop<span>Studio</span><small>SMALL-BATCH ICE CREAM</small></a>
  <nav id="mainNav">${links.map(l=>`<a href="${l[0]}" class="${page===l[2]?'active':''}">${l[1]}</a>`).join('')}</nav>
  <button class="iconbtn" id="themeBtn" title="Toggle theme" aria-label="Toggle theme">◐</button>
  <a class="iconbtn" href="${u?'dashboard.html':'login.html'}">${u?esc(u.name.split(' ')[0]):'Sign in'}</a>
  <button class="iconbtn" id="cartBtn">Order <span class="badge" id="cartBadge">0</span></button>
  <button class="iconbtn burger" id="burger" aria-label="Menu">☰</button>
 </div></header>
 <div class="scrim" id="scrim"></div>
 <aside class="drawer" id="drawer" aria-label="Your order">
  <div class="drawer-head"><h3 style="margin:0">Your order</h3><button class="iconbtn" id="drawerClose">✕</button></div>
  <div class="drawer-body" id="drawerBody"></div>
  <div class="drawer-foot" id="drawerFoot"></div>
 </aside>`);
 document.body.insertAdjacentHTML('beforeend',`
 <footer class="site"><div class="wrap">
  <div class="foot-grid">
   <div><div class="logo" style="color:#fff">Scoop<span>Studio</span></div>
   <p style="opacity:.85;max-width:300px">Small-batch ice cream churned every morning in Old Town since 2016. Real fruit, Jersey cream, no shortcuts.</p>
   <p>hello@scoopstudio.example<br>+1 (555) 014-2200</p></div>
   <div><h4>Explore</h4><a href="menu.html">Menu & flavours</a><a href="builder.html">Sundae Builder</a><a href="parties.html">Parties & catering</a><a href="locations.html">Locations</a></div>
   <div><h4>Your account</h4><a href="login.html">Sign in</a><a href="signup.html">Create account</a><a href="dashboard.html">Dashboard</a><a href="checkout.html">Checkout</a></div>
   <div><h4>Help</h4><a href="about.html">Our story</a><a href="contact.html">Contact us</a><a href="faq.html">FAQ</a><a href="policies.html">Policies & allergens</a></div>
  </div>
  <div class="copy"><span>© ${new Date().getFullYear()} ScoopStudio Creamery. All flavours original.</span><span>Open daily · Old Town until 11pm</span></div>
 </div></footer>`);
 const theme=store.get('theme','light');document.documentElement.dataset.theme=theme;
 $('#themeBtn').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;store.set('theme',t);toast(t==='dark'?'Evening parlour mode on':'Daylight mode on')};
 $('#burger').onclick=()=>$('#mainNav').classList.toggle('open');
 $('#cartBtn').onclick=openDrawer;$('#drawerClose').onclick=closeDrawer;$('#scrim').onclick=closeDrawer;
 renderCartBadge();renderDrawer();
}
function renderCartBadge(){const b=$('#cartBadge');if(b)b.textContent=cartCount()}
function openDrawer(){renderDrawer();$('#drawer').classList.add('open');$('#scrim').classList.add('on')}
function closeDrawer(){$('#drawer').classList.remove('open');$('#scrim').classList.remove('on')}
function renderDrawer(){
 const body=$('#drawerBody'),foot=$('#drawerFoot');if(!body)return;const c=cart();
 if(!c.length){body.innerHTML='<div class="empty"><div class="big">🍦</div><p>Your order is empty.<br>The case is full, though.</p><a class="btn" href="menu.html">Browse flavours</a></div>';foot.innerHTML='';return}
 const total=cartTotal(),free=25,left=Math.max(0,free-total);
 body.innerHTML=`<p class="small muted">${left>0?`Add <b>${money(left)}</b> more for free delivery`:'🎉 Free delivery unlocked'}</p>
 <div class="progress"><i style="width:${Math.min(100,total/free*100)}%"></i></div>`+
 c.map((l,i)=>`<div class="cart-line"><img src="${l.img}" alt=""><div style="flex:1"><b>${esc(l.name)}</b><div class="small muted">${esc(l.detail||'')}</div>
 <div class="row between" style="margin-top:6px"><span class="qty"><button data-dec="${i}">−</button>${l.qty}<button data-inc="${i}">+</button></span><b>${money(l.price*l.qty)}</b></div></div>
 <button class="iconbtn" data-del="${i}" aria-label="Remove">✕</button></div>`).join('');
 foot.innerHTML=`<div class="row between" style="margin-bottom:12px"><span class="muted">Subtotal</span><b class="price">${money(total)}</b></div>
 <a class="btn" style="display:block;text-align:center" href="checkout.html">Checkout</a>
 <button class="btn ghost small" style="width:100%;margin-top:10px" id="clearCart">Clear order</button>`;
 body.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{const c2=cart();c2[+b.dataset.inc].qty++;setCart(c2);renderDrawer()});
 body.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{const c2=cart();const i=+b.dataset.dec;c2[i].qty--;if(c2[i].qty<1)c2.splice(i,1);setCart(c2);renderDrawer()});
 body.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const c2=cart();c2.splice(+b.dataset.del,1);setCart(c2);renderDrawer()});
 const cc=$('#clearCart');if(cc)cc.onclick=()=>{setCart([]);renderDrawer();toast('Order cleared')};
}
function itemCard(it){
 const f=favs().includes(it.id);
 return `<article class="card"><div class="thumb"><a href="product.html?id=${it.id}"><img src="${it.img}" alt="${esc(it.name)}" loading="lazy"></a>
 <button class="fav ${f?'on':''}" data-fav="${it.id}" aria-label="Favourite">${f?'♥':'♡'}</button></div>
 <div class="body"><span class="tag">${it.cat}</span> ${it.tags.includes('vegan')?'<span class="tag mint">Vegan</span>':''} ${it.tags.includes('gluten-free')?'<span class="tag sky">Gluten-free</span>':''}
 <h3 style="margin-top:10px"><a href="product.html?id=${it.id}">${esc(it.name)}</a></h3>
 <p class="muted small">${esc(it.desc)}</p>
 <div class="row between"><span class="price">${money(it.price)}</span><span class="small muted">★ ${it.rating.toFixed(1)} (${it.reviews}) · ${it.kcal} kcal</span></div>
 <div class="row" style="margin-top:14px"><button class="btn small" data-add="${it.id}">Add to order</button><a class="btn ghost small" href="product.html?id=${it.id}">Details</a></div>
 </div></article>`;
}
function wireCards(root=document){
 root.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const it=byId(b.dataset.add);addToCart({key:it.id,name:it.name,detail:it.cat,price:it.price,qty:1,img:it.img})});
 root.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>{const on=toggleFav(b.dataset.fav);b.classList.toggle('on',on);b.textContent=on?'♥':'♡';toast(on?'Saved to favourites':'Removed from favourites')});
}

/* ---------- pages ---------- */
function pageHome(){
 const best=[...ITEMS].sort((a,b)=>b.reviews-a.reviews).slice(0,4);
 const seasonal=ITEMS.filter(i=>['ube','mango-sorbet','berry-pavlova','lemon-sorbet'].includes(i.id));
 $('#bestGrid').innerHTML=best.map(itemCard).join('');
 $('#seasonGrid').innerHTML=seasonal.map(itemCard).join('');
 wireCards();
 $('#flavourDots').innerHTML=ITEMS.filter(i=>i.cat==='Scoops').map(i=>`<a href="product.html?id=${i.id}" title="${esc(i.name)}"><span class="scoop-dot" style="background:${i.color}"></span></a>`).join(' ');
 const form=$('#newsForm');
 if(form)form.onsubmit=e=>{e.preventDefault();const em=$('#newsEmail').value.trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){$('#newsErr').style.display='block';return}
  $('#newsErr').style.display='none';store.set('newsletter',em);form.reset();toast('Welcome to First Scoop — 20% code FIRSTSCOOP is yours')};
}
function pageMenu(){
 let cat='All',diet='all',sort='popular',max=45,q='';
 const cats=['All','Scoops','Sundaes','Shakes & Floats','Pints & Cakes'];
 $('#catChips').innerHTML=cats.map(c=>`<button class="chip ${c==='All'?'on':''}" data-cat="${c}">${c}</button>`).join('');
 function render(){
  let list=ITEMS.filter(i=>(cat==='All'||i.cat===cat)&&(diet==='all'||i.tags.includes(diet))&&i.price<=max&&(i.name+' '+i.desc+' '+i.notes).toLowerCase().includes(q));
  if(sort==='price-low')list.sort((a,b)=>a.price-b.price);else if(sort==='price-high')list.sort((a,b)=>b.price-a.price);
  else if(sort==='rating')list.sort((a,b)=>b.rating-a.rating);else if(sort==='kcal')list.sort((a,b)=>a.kcal-b.kcal);
  else list.sort((a,b)=>b.reviews-a.reviews);
  $('#menuGrid').innerHTML=list.length?list.map(itemCard).join(''):'<div class="empty" style="grid-column:1/-1"><div class="big">🍨</div><p>No flavours match that craving. Try widening the filters.</p></div>';
  $('#menuCount').textContent=list.length+' of '+ITEMS.length+' items';
  wireCards($('#menuGrid'));
 }
 $$('#catChips .chip').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;$$('#catChips .chip').forEach(x=>x.classList.toggle('on',x===b));render()});
 $('#dietSel').onchange=e=>{diet=e.target.value;render()};
 $('#sortSel').onchange=e=>{sort=e.target.value;render()};
 $('#priceRange').oninput=e=>{max=+e.target.value;$('#priceLabel').textContent='Up to '+money(max);render()};
 $('#menuSearch').oninput=e=>{q=e.target.value.trim().toLowerCase();render()};
 render();
}
function pageProduct(){
 const id=new URLSearchParams(location.search).get('id');const it=byId(id)||ITEMS[0];
 document.title=it.name+' — ScoopStudio';
 let size='single',qty=1;const sizes={single:{label:'Single scoop',mult:1},double:{label:'Double scoop',mult:1.7},triple:{label:'Triple stack',mult:2.3}};
 const toppings=[['Hot fudge',1.20],['Toasted hazelnuts',1.00],['Rainbow sprinkles',.60],['Whipped cream',.80],['Cherry on top',.50],['Crushed meringue',.90]];
 let chosen=new Set();
 function price(){return it.price*sizes[size].mult+[...chosen].reduce((a,t)=>a+toppings.find(x=>x[0]===t)[1],0)}
 function draw(){
  $('#pPrice').textContent=money(price()*qty);
  $('#pDetail').textContent=sizes[size].label+(chosen.size?' + '+[...chosen].join(', '):'');
 }
 $('#pImg').src=it.img;$('#pImg').alt=it.name;$('#pName').textContent=it.name;$('#pDesc').textContent=it.desc;
 $('#pNotes').textContent=it.notes;$('#pMeta').innerHTML=`<span class="tag">${it.cat}</span> ${it.tags.map(t=>`<span class="tag mint">${t}</span>`).join(' ')}
 <p class="muted" style="margin-top:12px">★ ${it.rating.toFixed(1)} from ${it.reviews} reviews · ${it.kcal} kcal per single serving</p>`;
 $('#sizeOpts').innerHTML=Object.entries(sizes).map(([k,v])=>`<button type="button" class="opt ${k===size?'on':''}" data-size="${k}">${v.label}<small>${money(it.price*v.mult)}</small></button>`).join('');
 $('#topOpts').innerHTML=toppings.map(([n,p])=>`<button type="button" class="opt" data-top="${n}">${n}<small>+${money(p)}</small></button>`).join('');
 $$('#sizeOpts .opt').forEach(b=>b.onclick=()=>{size=b.dataset.size;$$('#sizeOpts .opt').forEach(x=>x.classList.toggle('on',x===b));draw()});
 $$('#topOpts .opt').forEach(b=>b.onclick=()=>{const t=b.dataset.top;chosen.has(t)?chosen.delete(t):chosen.add(t);b.classList.toggle('on',chosen.has(t));draw()});
 $('#qtyMinus').onclick=()=>{qty=Math.max(1,qty-1);$('#qtyVal').textContent=qty;draw()};
 $('#qtyPlus').onclick=()=>{qty=Math.min(12,qty+1);$('#qtyVal').textContent=qty;draw()};
 const favBtn=$('#pFav');const syncFav=()=>{const on=favs().includes(it.id);favBtn.textContent=on?'♥ Favourited':'♡ Save to favourites'};
 favBtn.onclick=()=>{toggleFav(it.id);syncFav()};syncFav();
 $('#pAdd').onclick=()=>addToCart({key:it.id+'|'+size+'|'+[...chosen].sort().join(','),name:it.name,detail:$('#pDetail').textContent,price:+price().toFixed(2),qty,img:it.img});
 const rel=ITEMS.filter(i=>i.cat===it.cat&&i.id!==it.id).slice(0,3);
 $('#relGrid').innerHTML=rel.map(itemCard).join('');wireCards($('#relGrid'));
 draw();
}
function pageBuilder(){
 const scoops=ITEMS.filter(i=>i.cat==='Scoops');
 const vessels=[['Waffle cone',0.90],['Chocolate-dipped cone',1.40],['Sundae glass',0],['Take-home cup',0.30]];
 const extras=[['Hot fudge',1.20],['Salted caramel sauce',1.20],['Toasted hazelnuts',1.00],['Rainbow sprinkles',.60],['Whipped cream',.80],['Fresh berries',1.50],['Brownie pieces',1.60],['Cherry on top',.50]];
 let picked=[],vessel=vessels[0],chosen=new Set();
 $('#scoopOpts').innerHTML=scoops.map(s=>`<button type="button" class="opt" data-scoop="${s.id}"><span class="scoop-dot" style="background:${s.color};width:20px;height:20px"></span> ${esc(s.name)}<small>${money(s.price)} · ${s.kcal} kcal</small></button>`).join('');
 $('#vesselOpts').innerHTML=vessels.map((v,i)=>`<button type="button" class="opt ${i===0?'on':''}" data-vessel="${i}">${v[0]}<small>${v[1]?'+'+money(v[1]):'Included'}</small></button>`).join('');
 $('#extraOpts').innerHTML=extras.map(([n,p])=>`<button type="button" class="opt" data-extra="${n}">${n}<small>+${money(p)}</small></button>`).join('');
 function totals(){const price=picked.reduce((a,id)=>a+byId(id).price,0)+vessel[1]+[...chosen].reduce((a,t)=>a+extras.find(x=>x[0]===t)[1],0);
  const kcal=picked.reduce((a,id)=>a+byId(id).kcal,0)+chosen.size*45;return{price,kcal}}
 function draw(){
  const t=totals();
  $('#buildPreview').innerHTML=picked.length?picked.slice().reverse().map(id=>`<div style="width:150px;height:86px;margin:0 auto -34px;border-radius:50%;background:${byId(id).color};border:4px solid #fff;box-shadow:0 8px 18px rgba(0,0,0,.15);position:relative"></div>`).join('')+
   `<div style="width:0;height:0;margin:26px auto 0;border-left:52px solid transparent;border-right:52px solid transparent;border-top:150px solid #d9a05b"></div>`
   :'<div class="empty"><div class="big">🍦</div><p>Pick your first scoop to start stacking.</p></div>';
  $('#buildSummary').innerHTML=picked.length?`<b>${picked.map(id=>byId(id).name).join(' + ')}</b><br><span class="muted">${vessel[0]}${chosen.size?' · '+[...chosen].join(', '):''}</span>`:'Nothing stacked yet — up to 3 scoops.';
  $('#buildPrice').textContent=money(t.price);$('#buildKcal').textContent=t.kcal+' kcal';
  $('#scoopCount').textContent=picked.length+' / 3 scoops';
 }
 $$('#scoopOpts .opt').forEach(b=>b.onclick=()=>{const id=b.dataset.scoop;
  if(picked.includes(id))picked=picked.filter(x=>x!==id);
  else{if(picked.length>=3){toast('Three scoops is the house maximum — gravity rules');return}picked.push(id)}
  b.classList.toggle('on',picked.includes(id));draw()});
 $$('#vesselOpts .opt').forEach(b=>b.onclick=()=>{vessel=vessels[+b.dataset.vessel];$$('#vesselOpts .opt').forEach(x=>x.classList.toggle('on',x===b));draw()});
 $$('#extraOpts .opt').forEach(b=>b.onclick=()=>{const t=b.dataset.extra;chosen.has(t)?chosen.delete(t):chosen.add(t);b.classList.toggle('on',chosen.has(t));draw()});
 $('#buildAdd').onclick=()=>{if(!picked.length){toast('Pick at least one scoop first');return}
  const name=$('#buildName').value.trim()||'My Studio Stack';
  addToCart({key:'build|'+name+'|'+picked.join(',')+'|'+vessel[0]+'|'+[...chosen].join(','),name,detail:picked.map(id=>byId(id).name).join(' + ')+' · '+vessel[0],price:+totals().price.toFixed(2),qty:1,img:'images/6025810.jpg'})};
 $('#buildSave').onclick=()=>{if(!picked.length){toast('Pick at least one scoop first');return}
  const name=$('#buildName').value.trim()||'My Studio Stack';
  const saved=store.get('creations',[]);saved.unshift({name,scoops:picked.map(id=>byId(id).name),vessel:vessel[0],extras:[...chosen],price:+totals().price.toFixed(2),at:new Date().toISOString()});
  store.set('creations',saved);toast('“'+name+'” saved to your dashboard')};
 draw();
}
function pageParties(){
 const pkgs=[{id:'cart',name:'Scoop Cart',per:8.50,min:20,desc:'Our vintage cart, two flavours, cones and cups, one scooper for 2 hours.'},
 {id:'sundae-bar',name:'Sundae Bar',per:12.00,min:30,desc:'Three flavours, six toppings, hot fudge station and two scoopers for 3 hours.'},
 {id:'full-parlour',name:'Full Parlour',per:16.50,min:50,desc:'Five flavours, sundae bar, shakes, cake cutting and the whole Old Town parlour to yourselves.'}];
 let pkg=pkgs[1];
 $('#pkgGrid').innerHTML=pkgs.map(p=>`<article class="card"><div class="body"><span class="tag">${p.min}+ guests</span>
 <h3 style="margin-top:10px">${p.name}</h3><p class="muted">${p.desc}</p>
 <p><span class="price">${money(p.per)}</span> <span class="muted">per guest</span></p>
 <button class="btn small ${p.id===pkg.id?'':'ghost'}" data-pkg="${p.id}">${p.id===pkg.id?'Selected':'Choose package'}</button></div></article>`).join('');
 function estimate(){const g=Math.max(1,+$('#guests').value||0);const extra=$('#cakeAdd').checked?42:0;
  $('#estimate').textContent=money(g*pkg.per+extra);$('#perGuest').textContent=pkg.name+' · '+g+' guests'+(extra?' · + celebration cake':'')}
 $$('#pkgGrid [data-pkg]').forEach(b=>b.onclick=()=>{pkg=pkgs.find(p=>p.id===b.dataset.pkg);
  $$('#pkgGrid [data-pkg]').forEach(x=>{const on=x===b;x.classList.toggle('ghost',!on);x.textContent=on?'Selected':'Choose package'});estimate()});
 $('#guests').oninput=estimate;$('#cakeAdd').onchange=estimate;estimate();
 const d=$('#partyDate');d.min=new Date(Date.now()+864e5).toISOString().slice(0,10);
 $('#partyForm').onsubmit=e=>{e.preventDefault();
  const name=$('#partyName').value.trim(),email=$('#partyEmail').value.trim(),g=+$('#guests').value;
  let ok=true;
  const mark=(id,bad)=>{$(id).style.display=bad?'block':'none';if(bad)ok=false};
  mark('#eName',name.length<2);mark('#eEmail',!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email));
  mark('#eDate',!d.value);mark('#eGuests',!(g>=pkg.min));
  if(g<pkg.min)$('#eGuests').textContent=pkg.name+' needs at least '+pkg.min+' guests.';
  if(!ok){toast('A few details need attention');return}
  const booking={id:'PTY-'+Math.random().toString(36).slice(2,8).toUpperCase(),pkg:pkg.name,guests:g,date:d.value,total:$('#estimate').textContent,name,email,notes:$('#partyNotes').value.trim(),at:new Date().toISOString()};
  const all=store.get('parties',[]);all.unshift(booking);store.set('parties',all);
  $('#partyDone').innerHTML=`<h3>🎉 Party request received</h3><p>Booking <b>${booking.id}</b> — ${booking.pkg} for ${g} guests on ${d.value}, estimated <b>${booking.total}</b>. We will confirm within one working day at ${esc(email)}. A 25% deposit secures the date; code <b>PARTY25</b> takes 25% off your first party.</p>`;
  $('#partyDone').style.display='block';e.target.reset();estimate();toast('Party booking '+booking.id+' saved')};
}
function pageLocations(){
 const now=new Date(),h=now.getHours()+now.getMinutes()/60;
 $('#locGrid').innerHTML=LOCATIONS.map(l=>{const open=h>=l.open&&h<l.close;
  return `<article class="card"><div class="thumb"><img src="${l.img}" alt="${esc(l.name)}"></div><div class="body">
  <div class="row between"><h3>${esc(l.name)}</h3><span class="tag ${open?'mint':'gold'}">${open?'Open now':'Closed'}</span></div>
  <p class="muted">${esc(l.note)}</p><p>📍 ${esc(l.addr)}<br>🕙 ${l.open}:00 – ${l.close===24?'midnight':l.close+':00'} daily<br>📞 <a href="tel:${l.phone.replace(/[^+\d]/g,'')}">${l.phone}</a></p>
  <div class="row"><a class="btn small" href="menu.html">Order pickup</a><a class="btn ghost small" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(l.addr)}">Directions</a></div>
  </div></article>`}).join('');
}
function pageCheckout(){
 const c=cart();let promo=0,promoCode='';
 if(!c.length){$('#checkoutMain').innerHTML='<div class="empty panel"><div class="big">🍦</div><h2>Your order is empty</h2><p>Add a scoop or two first.</p><a class="btn" href="menu.html">Browse the menu</a></div>';return}
 let method='pickup';
 function totals(){const sub=cartTotal();const disc=sub*promo;const fee=method==='delivery'?(sub-disc>=25?0:3.95):0;
  return{sub,disc,fee,total:sub-disc+fee}}
 function draw(){
  const t=totals();
  $('#sumLines').innerHTML=cart().map(l=>`<div class="row between" style="padding:7px 0;border-bottom:1px dashed var(--border)"><span>${esc(l.name)} <span class="muted">× ${l.qty}</span><br><span class="small muted">${esc(l.detail||'')}</span></span><b>${money(l.price*l.qty)}</b></div>`).join('');
  $('#sumTotals').innerHTML=`<div class="row between"><span class="muted">Subtotal</span><b>${money(t.sub)}</b></div>
  ${t.disc?`<div class="row between"><span class="muted">Promo ${promoCode}</span><b style="color:var(--pink)">−${money(t.disc)}</b></div>`:''}
  <div class="row between"><span class="muted">${method==='delivery'?'Delivery':'Pickup'}</span><b>${t.fee?money(t.fee):'Free'}</b></div>
  <div class="row between" style="margin-top:8px"><span>Total</span><span class="price">${money(t.total)}</span></div>`;
  $('#addrField').style.display=method==='delivery'?'block':'none';
 }
 $$('input[name=method]').forEach(r=>r.onchange=()=>{method=r.value;draw()});
 $('#promoBtn').onclick=()=>{const code=$('#promoInput').value.trim().toUpperCase();
  if(PROMOS[code]){promo=PROMOS[code];promoCode=code;toast(code+' applied — '+Math.round(promo*100)+'% off')}
  else{promo=0;promoCode='';toast('That code is not in the recipe book')}
  draw()};
 const u=session();if(u){$('#coName').value=u.name;$('#coEmail').value=u.email}
 const timeSel=$('#coTime');const slots=[];for(let hr=10;hr<=22;hr++){slots.push(hr+':00',hr+':30')}
 timeSel.innerHTML=slots.map(s=>`<option>${s}</option>`).join('');
 $('#coDate').min=new Date().toISOString().slice(0,10);$('#coDate').value=new Date().toISOString().slice(0,10);
 $('#checkoutForm').onsubmit=e=>{e.preventDefault();
  const name=$('#coName').value.trim(),email=$('#coEmail').value.trim(),phone=$('#coPhone').value.trim();
  let ok=true;const mark=(id,bad)=>{$(id).style.display=bad?'block':'none';if(bad)ok=false};
  mark('#eCoName',name.length<2);mark('#eCoEmail',!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email));
  mark('#eCoPhone',phone.replace(/\D/g,'').length<7);
  mark('#eCoAddr',method==='delivery'&&$('#coAddr').value.trim().length<8);
  if(!ok){toast('Please check the highlighted fields');return}
  const t=totals();
  const order={id:'SS-'+Math.random().toString(36).slice(2,8).toUpperCase(),items:cart(),total:+t.total.toFixed(2),method,
   when:$('#coDate').value+' '+timeSel.value,location:$('#coLoc').value,name,email,stage:1,at:new Date().toISOString()};
  const key='orders_'+email.toLowerCase();const all=store.get(key,[]);all.unshift(order);store.set(key,all);
  const stamps=store.get('stamps_'+email.toLowerCase(),0)+cartCount();store.set('stamps_'+email.toLowerCase(),stamps);
  setCart([]);
  $('#checkoutMain').innerHTML=`<div class="panel" style="text-align:center"><div style="font-size:3.4rem">🍨</div>
  <h2>Order confirmed, ${esc(name.split(' ')[0])}!</h2>
  <p>Order <b>${order.id}</b> · ${method==='delivery'?'Delivery to '+esc($('#coAddr').value.trim()):'Pickup at '+esc(order.location)}<br>
  Ready ${esc(order.when)} · Total <b>${money(order.total)}</b></p>
  <div class="steps"><div class="step done">Received</div><div class="step done">Churning</div><div class="step">Packing</div><div class="step">${method==='delivery'?'On its way':'Ready'}</div></div>
  <p class="muted">You earned ${order.items.reduce((a,l)=>a+l.qty,0)} Scoop Club stamp(s) — every 10th scoop is free. Track this order in your dashboard.</p>
  <a class="btn" href="dashboard.html">Go to dashboard</a> <a class="btn ghost" href="menu.html">Order more</a></div>`;
  window.scrollTo({top:0,behavior:'smooth'})};
 draw();
}
function fieldErr(id,bad){const e=$(id);if(e)e.style.display=bad?'block':'none';return !bad}
function pageSignup(){
 $('#signupForm').onsubmit=async e=>{e.preventDefault();
  const name=$('#suName').value.trim(),email=$('#suEmail').value.trim().toLowerCase(),pw=$('#suPw').value,pw2=$('#suPw2').value;
  let ok=true;
  ok=fieldErr('#eSuName',name.length<2)&&ok;
  ok=fieldErr('#eSuEmail',!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))&&ok;
  ok=fieldErr('#eSuPw',pw.length<8)&&ok;
  ok=fieldErr('#eSuPw2',pw!==pw2)&&ok;
  if(users()[email]){fieldErr('#eSuEmail',true);$('#eSuEmail').textContent='An account with this email already exists — sign in instead.';ok=false}
  if(!ok)return;
  const salt=Math.random().toString(36).slice(2,12);
  saveUser({name,email,salt,hash:await hashPw(pw,salt),joined:new Date().toISOString()});
  store.set('session',{name,email});toast('Welcome to Scoop Club, '+name.split(' ')[0]+'!');
  setTimeout(()=>location.href='dashboard.html',600)};
}
function pageLogin(){
 const next=new URLSearchParams(location.search).get('next')||'dashboard.html';
 $('#loginForm').onsubmit=async e=>{e.preventDefault();
  const email=$('#liEmail').value.trim().toLowerCase(),pw=$('#liPw').value;
  const u=users()[email];
  if(!u||(await hashPw(pw,u.salt))!==u.hash){fieldErr('#eLi',true);return}
  fieldErr('#eLi',false);store.set('session',{name:u.name,email:u.email});
  toast('Welcome back, '+u.name.split(' ')[0]+'!');setTimeout(()=>location.href=next,600)};
}
function pageForgot(){
 $('#forgotForm').onsubmit=e=>{e.preventDefault();
  const email=$('#fpEmail').value.trim().toLowerCase();
  if(!fieldErr('#eFp',!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)))return;
  if(!users()[email]){toast('No account found for that email — create one instead');return}
  const code=String(Math.floor(100000+Math.random()*900000));
  store.set('reset_'+email,code);
  $('#resetBox').style.display='block';
  $('#resetHint').innerHTML='We sent a 6-digit reset code to <b>'+esc(email)+'</b>. <span class="muted">(Parlour counter copy: <b>'+code+'</b>)</span>'};
 $('#resetForm').onsubmit=async e=>{e.preventDefault();
  const email=$('#fpEmail').value.trim().toLowerCase(),code=$('#fpCode').value.trim(),pw=$('#fpPw').value;
  let ok=true;ok=fieldErr('#eFpCode',store.get('reset_'+email,'')!==code)&&ok;
  ok=fieldErr('#eFpPw',pw.length<8)&&ok;if(!ok)return;
  const u=users()[email];u.salt=Math.random().toString(36).slice(2,12);u.hash=await hashPw(pw,u.salt);saveUser(u);
  localStorage.removeItem('ss_reset_'+email);
  toast('Password updated — sign in with your new one');setTimeout(()=>location.href='login.html',700)};
}
function pageDashboard(){
 const u=session();
 if(!u){location.href='login.html?next=dashboard.html';return}
 const orders=store.get('orders_'+u.email,[]);
 const stamps=store.get('stamps_'+u.email,0);
 const creations=store.get('creations',[]),parties=store.get('parties',[]);
 const favItems=favs().map(byId).filter(Boolean);
 $('#dashName').textContent=u.name;$('#dashEmail').textContent=u.email;
 $('#kpiOrders').textContent=orders.length;
 $('#kpiSpent').textContent=money(orders.reduce((a,o)=>a+o.total,0));
 $('#kpiStamps').textContent=stamps;
 const inCard=stamps%10,free=Math.floor(stamps/10);
 $('#stampRow').innerHTML=Array.from({length:10},(_,i)=>`<span class="stamp ${i<inCard?'filled':''}">${i<inCard?'🍦':i+1}</span>`).join('');
 $('#stampNote').textContent=free>0?`You have ${free} free scoop${free>1?'s':''} ready — mention Scoop Club at the counter or add FREE SCOOP to your order notes.`:`${10-inCard} more stamp${10-inCard>1?'s':''} until a free scoop. Every item ordered earns one stamp.`;
 const stageNames=['Received','Churning','Packing','Ready'];
 $('#orderList').innerHTML=orders.length?orders.map(o=>`<div class="panel" style="margin-bottom:16px">
  <div class="row between"><b>${o.id}</b><span class="tag">${o.method}</span></div>
  <p class="small muted">${new Date(o.at).toLocaleString()} · ${esc(o.when)} · ${esc(o.location||'')}</p>
  ${o.items.map(l=>`<div class="row between small"><span>${esc(l.name)} × ${l.qty}</span><span>${money(l.price*l.qty)}</span></div>`).join('')}
  <div class="steps">${stageNames.map((s,i)=>`<div class="step ${i<=o.stage?'done':''}">${s}</div>`).join('')}</div>
  <div class="row between"><b>Total ${money(o.total)}</b><button class="btn ghost small" data-reorder="${o.id}">Reorder</button></div></div>`).join('')
  :'<div class="empty"><div class="big">🍨</div><p>No orders yet. Your first scoop is waiting.</p><a class="btn" href="menu.html">Browse the menu</a></div>';
 $$('#orderList [data-reorder]').forEach(b=>b.onclick=()=>{const o=orders.find(x=>x.id===b.dataset.reorder);
  o.items.forEach(l=>{const c=cart();const ex=c.find(x=>x.key===l.key);if(ex)ex.qty+=l.qty;else c.push({...l});setCart(c)});
  toast('Order '+o.id+' added back to your basket');openDrawer()});
 $('#favGrid').innerHTML=favItems.length?favItems.map(itemCard).join(''):'<p class="muted">Tap the ♡ on any flavour to keep it here.</p>';
 wireCards($('#favGrid'));
 $('#creationList').innerHTML=creations.length?creations.map((c,i)=>`<div class="row between" style="padding:12px 0;border-bottom:1px dashed var(--border)">
  <div><b>${esc(c.name)}</b><div class="small muted">${esc(c.scoops.join(' + '))} · ${esc(c.vessel)}${c.extras.length?' · '+esc(c.extras.join(', ')):''}</div></div>
  <div class="row"><b>${money(c.price)}</b><button class="btn small" data-creation="${i}">Add</button>
  <button class="iconbtn" data-delcreation="${i}" aria-label="Delete">✕</button></div></div>`).join('')
  :'<p class="muted">No saved stacks yet — <a href="builder.html" style="color:var(--pink);font-weight:700">build your first sundae</a>.</p>';
 $$('#creationList [data-creation]').forEach(b=>b.onclick=()=>{const c=creations[+b.dataset.creation];
  addToCart({key:'creation|'+c.name+'|'+c.scoops.join(','),name:c.name,detail:c.scoops.join(' + ')+' · '+c.vessel,price:c.price,qty:1,img:'images/6025810.jpg'})});
 $$('#creationList [data-delcreation]').forEach(b=>b.onclick=()=>{creations.splice(+b.dataset.delcreation,1);store.set('creations',creations);pageDashboard()});
 $('#partyList').innerHTML=parties.length?parties.map(p=>`<div class="row between" style="padding:12px 0;border-bottom:1px dashed var(--border)">
  <div><b>${p.id} — ${esc(p.pkg)}</b><div class="small muted">${p.guests} guests · ${esc(p.date)}</div></div><b>${esc(p.total)}</b></div>`).join('')
  :'<p class="muted">No party bookings yet — <a href="parties.html" style="color:var(--pink);font-weight:700">plan a party</a>.</p>';
 $('#profileForm').onsubmit=e=>{e.preventDefault();const name=$('#pfName').value.trim();
  if(!fieldErr('#ePfName',name.length<2))return;
  const rec=users()[u.email];rec.name=name;saveUser(rec);store.set('session',{name,email:u.email});
  toast('Profile updated');setTimeout(()=>location.reload(),500)};
 $('#pfName').value=u.name;
 $('#logoutBtn').onclick=()=>{localStorage.removeItem('ss_session');toast('Signed out — see you at the counter');setTimeout(()=>location.href='index.html',600)};
}
function pageContact(){
 $('#contactForm').onsubmit=e=>{e.preventDefault();
  const name=$('#ctName').value.trim(),email=$('#ctEmail').value.trim(),msg=$('#ctMsg').value.trim();
  let ok=true;ok=fieldErr('#eCtName',name.length<2)&&ok;
  ok=fieldErr('#eCtEmail',!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))&&ok;
  ok=fieldErr('#eCtMsg',msg.length<10)&&ok;if(!ok)return;
  const all=store.get('messages',[]);all.unshift({name,email,topic:$('#ctTopic').value,msg,at:new Date().toISOString()});store.set('messages',all);
  e.target.reset();toast('Message sent — we reply within one working day')};
}
function pageFaq(){
 $$('.faq-q').forEach(q=>q.onclick=()=>{const item=q.parentElement;const was=item.classList.contains('open');
  $$('.faq-item').forEach(i=>i.classList.remove('open'));if(!was)item.classList.add('open')});
}
document.addEventListener('DOMContentLoaded',()=>{
 chrome();
 const page=document.body.dataset.page;
 ({home:pageHome,menu:pageMenu,product:pageProduct,builder:pageBuilder,parties:pageParties,
   locations:pageLocations,checkout:pageCheckout,signup:pageSignup,login:pageLogin,
   forgot:pageForgot,dashboard:pageDashboard,contact:pageContact,faq:pageFaq}[page]||(()=>{}))();
});

const DEF=[
{id:1,n:'Baby tee mariposa',c:'Tops',p:249,s:['XS','S','M','L'],e:'🦋',h:195,st:8,f:1,w:1,d:'Top ajustado de algodón con estampado de mariposa brillante.'},
{id:2,n:'Halter azul glitter',c:'Tops',p:289,s:['S','M','L'],e:'💎',h:205,st:3,f:1,off:20,d:'Halter con brillo sutil, ideal para fiestas y salidas.'},
{id:3,n:'Jeans low rise',c:'Pantalones',p:599,s:['S','M','L','XL'],e:'👖',h:215,st:10,f:1,d:'Mezclilla de tiro bajo con corte ligeramente acampanado.'},
{id:4,n:'Pantalón cargo plata',c:'Pantalones',p:649,s:['S','M','L'],e:'🪩',h:180,st:5,w:1,d:'Cargo metalizado con bolsillos laterales y cintura baja.'},
{id:5,n:'Mini falda plisada',c:'Faldas',p:379,s:['XS','S','M'],e:'🎀',h:320,st:6,f:1,d:'Falda plisada a cuadros, perfecta con calcetas altas.'},
{id:6,n:'Falda denim con strass',c:'Faldas',p:459,s:['S','M','L'],e:'✨',h:200,st:0,off:15,d:'Mini falda de mezclilla con detalles de strass en la bastilla.'},
{id:7,n:'Bolso baguette transparente',c:'Accesorios',p:329,s:['Única'],e:'👜',h:170,st:12,w:1,d:'Bolso translúcido con cadena y cierre magnético.'},
{id:8,n:'Lentes tiny shades',c:'Accesorios',p:159,s:['Única'],e:'🕶️',h:280,st:15,off:10,d:'Lentes pequeños con micas de colores, estilo 2002.'},
{id:9,n:'Collar de cuentas butterfly',c:'Accesorios',p:129,s:['Única'],e:'📿',h:160,st:20,w:1,d:'Collar de cuentas acrílicas con dije de mariposa.'},
{id:10,n:'Tenis plataforma blancos',c:'Calzado',p:899,s:['23','24','25','26'],e:'👟',h:190,st:4,f:1,d:'Tenis con suela gruesa y detalles en azul aqua.'},
{id:11,n:'Sandalias gloss',c:'Calzado',p:549,s:['23','24','25'],e:'👡',h:330,st:7,off:25,d:'Sandalias de tacón bajo con acabado brillante tipo gloss.'},
{id:12,n:'Chamarra puffer rosa',c:'Tops',p:999,s:['M','L','XL'],e:'🧥',h:315,st:2,w:1,d:'Chamarra corta acolchada con acabado satinado.'}];
const $=(s,r=document)=>r.querySelector(s),pid=id=>P.find(x=>x.id==id);
const money=n=>'$'+n.toLocaleString('es-MX')+' MXN',fin=p=>Math.round(p.p*(100-(p.off||0))/100);
const L=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const P=L('y2kprods')||window.PRODUCTOS||DEF;
const img=p=>p.img?`<img src="${p.img}" alt="">`:p.e;
const cart=()=>L('y2kcart')||[],save=c=>{S('y2kcart',c);badge()};
const badge=()=>{const b=$('#cnt');if(b)b.textContent=cart().reduce((a,i)=>a+i.q,0)};
const avail=p=>p.st==0?'Agotado':p.st<=3?'Últimas piezas ('+p.st+')':'Disponible';
function toast(t){const d=document.createElement('div');d.id='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),1800)}
function add(id,s){const c=cart(),i=c.find(x=>x.id==id&&x.s==s);i?i.q++:c.push({id:+id,s,q:1});save(c);toast('Producto agregado al carrito')}
const card=p=>`<article class="card glass"><a class="pic" href="producto.html?id=${p.id}" style="--h:${p.h}" aria-label="${p.n}">${img(p)}${p.off?`<b class="tag">-${p.off}%</b>`:''}</a><h3>${p.n}</h3><p class="cat">${p.c} · ${avail(p)}</p><p class="pr">${p.off?`<s>${money(p.p)}</s> `:''}${money(fin(p))}</p><a class="btn sm" href="producto.html?id=${p.id}">Ver detalle</a></article>`;
const show=(sel,arr)=>{$(sel).innerHTML=arr.length?arr.map(card).join(''):'<p>No hay productos con esos filtros. Prueba quitando alguno.</p>'};
const page=document.body.dataset.page,u=L('y2kuser'),ses=localStorage.getItem('y2ksesion');
const nav=[['home','index.html','Inicio'],['catalogo','catalogo.html','Catálogo'],['ofertas','ofertas.html','Ofertas'],['filosofia','filosofia.html','Filosofía'],['nosotros','nosotros.html','Nosotros'],['contacto','contacto.html','Contacto'],['login','login.html',ses?'Hola, '+ses:'Ingresar'],['carrito','carrito.html','🛒 <span id="cnt">0</span>']];
$('#hdr').className='glass';$('#hdr').innerHTML=`<a class="logo" href="index.html">Y2K VIBES</a><nav aria-label="Principal">${nav.map(n=>`<a href="${n[1]}" class="${n[0]==page?'on':''}">${n[2]}</a>`).join('')}</nav>`;
$('#ftr').innerHTML='© 2026 Y2K VIBES · Proyecto académico ITSM, Taller de Ingeniería de Software, grupo 507. Los pagos son una simulación.<br><a href="admin.html" style="color:#888">Administrar</a>';badge();
const R={
home(){show('#feat',P.filter(p=>p.f))},
catalogo(){const cats=[...new Set(P.map(p=>p.c))],sz=[...new Set(P.flatMap(p=>p.s))];
$('#cat').innerHTML='<option value="">Todas</option>'+cats.map(c=>`<option>${c}</option>`).join('');
$('#sz').innerHTML='<option value="">Todas</option>'+sz.map(c=>`<option>${c}</option>`).join('');
const go=()=>{const q=$('#q').value.toLowerCase(),c=$('#cat').value,s=$('#sz').value,m=+$('#max').value;$('#mv').textContent=money(m);
show('#list',P.filter(p=>p.n.toLowerCase().includes(q)&&(!c||p.c==c)&&(!s||p.s.includes(s))&&fin(p)<=m))};
document.querySelectorAll('.bar input,.bar select').forEach(e=>e.oninput=go);go()},
ofertas(){show('#off',P.filter(p=>p.off));show('#nov',P.filter(p=>p.w))},
producto(){const p=pid(new URLSearchParams(location.search).get('id'));const el=$('#det');
if(!p){el.innerHTML='<p>No encontramos esa prenda. <a href="catalogo.html">Volver al catálogo</a></p>';return}
document.title=p.n+' | Y2K VIBES';
el.innerHTML=`<div class="pic" style="--h:${p.h}">${img(p)}${p.off?`<b class="tag">-${p.off}%</b>`:''}</div><div><p class="cat">${p.c}</p><h1>${p.n}</h1><p>${p.d}</p><p class="pr">${p.off?`<s>${money(p.p)}</s> `:''}${money(fin(p))}</p><p><b>${avail(p)}</b></p><p class="cat">Talla</p><div class="sizes">${p.s.map((s,i)=>`<label><input type="radio" name="t" value="${s}" ${i?'':'checked'}><span>${s}</span></label>`).join('')}</div>${p.st?'':'<p class="msg err">Esta prenda está agotada por ahora.</p>'}</div>${p.st?`<div class="buy"><b>${p.n}<br>${money(fin(p))}</b><button class="btn" id="ad">Agregar a la bolsa</button></div>`:''}`;
$('#dl').innerHTML=[p.d,...(p.l?p.l.split('\n'):[])].filter(Boolean).map(t=>`<p>${t}</p>`).join('');
$('#sp').innerHTML='<table>'+[...(p.sp||[]),['Categoría',p.c],['Tallas disponibles',p.s.join(', ')],['Disponibilidad',avail(p)]].map(a=>`<tr><th>${a[0]}</th><td>${a[1]}</td></tr>`).join('')+'</table>';
const b=$('#ad');if(b)b.onclick=()=>add(p.id,$('input[name=t]:checked').value)},
carrito(){const draw=()=>{const c=cart(),el=$('#items');
if(!c.length){el.innerHTML='<p>Tu carrito está vacío. <a href="catalogo.html">Explora el catálogo</a></p>';$('#tot').textContent='';$('#go').style.display='none';return}
$('#go').style.display='';let t=0;el.innerHTML=c.map((i,k)=>{const p=pid(i.id);t+=fin(p)*i.q;return`<div class="row"><div class="pic" style="--h:${p.h}">${img(p)}</div><div><b>${p.n}</b><br>Talla ${i.s} · ${money(fin(p))}</div><div class="q"><button data-k="${k}" data-d="-1" aria-label="Quitar uno">−</button>${i.q}<button data-k="${k}" data-d="1" aria-label="Agregar uno">+</button></div><button class="btn pink sm" data-k="${k}" data-d="x">Eliminar</button></div>`}).join('');
$('#tot').textContent='Total: '+money(t)};
$('#items').onclick=e=>{const k=e.target.dataset.k;if(k==null)return;const c=cart(),d=e.target.dataset.d;d=='x'?c.splice(k,1):(c[k].q+=+d,c[k].q<1&&c.splice(k,1));save(c);draw()};draw()},
checkout(){const c=cart(),sub=c.reduce((a,i)=>a+fin(pid(i.id))*i.q,0),env=sub>=999||!sub?0:99;
$('#res').innerHTML=c.length?c.map(i=>`<div class="row"><div>${pid(i.id).n} (${i.s}) × ${i.q}</div><b>${money(fin(pid(i.id))*i.q)}</b></div>`).join('')+`<p>Subtotal: ${money(sub)}<br>Envío: ${env?money(env):'Gratis'}</p><p class="tot">Total: ${money(sub+env)}</p>`:'<p>No tienes productos. <a href="catalogo.html">Ir al catálogo</a></p>';
$('#form').onsubmit=e=>{e.preventDefault();if(!c.length){toast('Agrega productos primero');return}
const folio='Y2K-'+Math.floor(Math.random()*900000+100000);save([]);$('#flow').innerHTML=`<div class="glass"><h2>¡Pedido confirmado!</h2><p>Gracias, ${$('#nom').value}. Tu folio es <b>${folio}</b>. Enviaremos el resumen a ${$('#mail').value}.</p><p>Esta es una simulación: no se realizó ningún cobro.</p><a class="btn" href="index.html">Volver al inicio</a></div>`}},
login(){const m=(t,e)=>$('#out').innerHTML=`<p class="msg ${e?'err':''}">${t}</p>`;
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{$('#reg').hidden=b.dataset.t!='reg';$('#log').hidden=b.dataset.t!='log'});
if(ses)m('Sesión iniciada como '+ses+'. <a href="#" id="x">Cerrar sesión</a>');
const x=$('#x');if(x)x.onclick=()=>{localStorage.removeItem('y2ksesion');location.reload()};
$('#reg').onsubmit=e=>{e.preventDefault();S('y2kuser',{n:$('#rn').value,m:$('#rm').value,p:$('#rp').value});localStorage.setItem('y2ksesion',$('#rn').value);location.href='index.html'};
$('#log').onsubmit=e=>{e.preventDefault();const a=L('y2kuser');a&&a.m==$('#lm').value&&a.p==$('#lp').value?(localStorage.setItem('y2ksesion',a.n),location.href='index.html'):m('Correo o contraseña incorrectos, o aún no tienes cuenta. Revisa los datos o regístrate.',1)}},
admin(){const PW='admin2026',F=id=>$('#'+id);
if(!sessionStorage.getItem('y2kadm')){F('gate').onsubmit=e=>{e.preventDefault();F('pw').value===PW?(sessionStorage.setItem('y2kadm',1),location.reload()):toast('Contraseña incorrecta')};return}
F('gate').hidden=true;F('panel').hidden=false;let list=P.map(x=>({...x})),b64='';
F('cl').innerHTML=[...new Set(list.map(p=>p.c))].map(c=>`<option>${c}</option>`).join('');
const draw=()=>{F('tb').innerHTML=list.map(p=>`<div class="row"><div class="pic">${img(p)}</div><div><b>${p.n}</b><br><span class="cat">${p.c} · ${money(p.p)} · stock ${p.st}</span></div><button class="btn sm" data-e="${p.id}">Editar</button><button class="btn pink sm" data-x="${p.id}">Eliminar</button></div>`).join('')};
const fill=p=>{F('fid').value=p.id||'';F('fn').value=p.n||'';F('fc').value=p.c||'';F('fp').value=p.p||'';F('fo').value=p.off||0;F('fs').value=p.st??5;F('fz').value=(p.s||[]).join(', ');F('fe').value=p.e||'🛍️';F('fd').value=p.d||'';F('fl').value=p.l||'';F('fsp').value=(p.sp||[]).map(a=>a.join(': ')).join('\n');F('ff').checked=!!p.f;F('fw').checked=!!p.w;
const d=(p.img||'').startsWith('data:');b64=d?p.img:'';F('fu').value=d?'':p.img||'';F('fim').value='';F('prev').innerHTML=p.img?`<img src="${p.img}" alt="Imagen actual">`:'';F('ft').textContent=p.id?'Editar producto':'Nuevo producto'};
const keep=m=>{try{S('y2kprods',list);draw();toast(m);return 1}catch(e){toast('No hay espacio: usa una imagen más pequeña o una ruta')}};
F('fim').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,700/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);b64=c.toDataURL('image/jpeg',.82);F('prev').innerHTML=`<img src="${b64}" alt="Vista previa">`};i.src=r.result};r.readAsDataURL(f)};
F('pf').onsubmit=e=>{e.preventDefault();const id=+F('fid').value||Math.max(0,...list.map(x=>x.id))+1,old=list.find(x=>x.id==id)||{};
const o={id,n:F('fn').value,c:F('fc').value,p:+F('fp').value,off:+F('fo').value,st:+F('fs').value,s:F('fz').value.split(',').map(x=>x.trim()).filter(Boolean),e:F('fe').value,d:F('fd').value,l:F('fl').value,f:F('ff').checked,w:F('fw').checked,img:b64||F('fu').value.trim(),h:old.h||200,
sp:F('fsp').value.split('\n').map(l=>l.split(':')).filter(a=>a[1]).map(a=>[a[0].trim(),a.slice(1).join(':').trim()])};
if(!o.s.length)o.s=['Única'];const k=list.findIndex(x=>x.id==id);k<0?list.push(o):list[k]=o;keep('Producto guardado')&&fill({})};
F('tb').onclick=e=>{const t=e.target.dataset;if(t.e)fill(list.find(x=>x.id==t.e));if(t.x&&confirm('¿Eliminar este producto?')){list=list.filter(x=>x.id!=t.x);keep('Producto eliminado')}};
F('nw').onclick=()=>fill({});F('pl').value=PL;
F('plf').onsubmit=e=>{e.preventDefault();if(!SP(F('pl').value)){toast('Enlace no válido: usa el enlace de Compartir de Spotify');return}S('y2kpl',F('pl').value.trim());toast('Playlist guardada. Recarga la página para escucharla')};
F('exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['window.PRODUCTOS='+JSON.stringify(list,null,1)+';\nwindow.PLAYLIST='+JSON.stringify(SP(F('pl').value)?F('pl').value.trim():PL)+';'],{type:'text/javascript'}));a.download='productos.js';a.click()};
F('rst').onclick=()=>{if(confirm('Se borrarán tus cambios locales y volverá el catálogo original. ¿Continuar?')){localStorage.removeItem('y2kprods');location.reload()}};
F('out').onclick=()=>{sessionStorage.removeItem('y2kadm');location.reload()};draw();fill({})},
contacto(){$('#cf').onsubmit=e=>{e.preventDefault();$('#cf').outerHTML='<p class="msg">¡Mensaje recibido! (simulación) Te responderemos pronto.</p>'}}};
const SP=u=>{const m=String(u||'').match(/(?:open\.spotify\.com\/(?:intl-[a-z]+\/)?|spotify:)(playlist|album|track|artist|show|episode)[\/:]([A-Za-z0-9]+)/);return m?`https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0`:''};
const PL=L('y2kpl')||window.PLAYLIST||'https://open.spotify.com/playlist/37i9dQZF1DX4o1oenSJRJd',src=SP(PL);
if(src){const d=document.createElement('aside'),mn=localStorage.getItem('y2kmp')=='1';d.className='mp'+(mn?' min':'');d.setAttribute('aria-label','Reproductor de música');
d.innerHTML=`<button class="mph" aria-expanded="${!mn}"><span>♫ Y2K Radio</span><i>▾</i></button><iframe title="Playlist de Spotify" src="${src}" width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
document.body.append(d);const bt=$('.mph',d);bt.onclick=()=>{const m=d.classList.toggle('min');localStorage.setItem('y2kmp',m?1:0);bt.setAttribute('aria-expanded',!m)}}
R[page]&&R[page]();

(()=>{'use strict';
const status=document.getElementById('status'),video=document.getElementById('video'),videoWrap=document.getElementById('videoWrap'),start=document.getElementById('start'),stop=document.getElementById('stop'),input=document.getElementById('codeInput'),result=document.getElementById('result');
const items=window.ABIGAIL_CATALOG.products;let controls=null,reader=null,lastValue='',lastTime=0;
const fmt=n=>new Intl.NumberFormat('es-AR').format(Number(n)||0);
function find(value){let raw=String(value||'').trim();if(!raw){status.textContent='Ingresá un código o escanealo.';return}let item=items.find(x=>x.code.toLowerCase()===raw.toLowerCase());if(!item){const match=raw.match(/CARLA-FOTO-\d{2}/i);if(match)item=items.find(x=>x.code.toLowerCase()===match[0].toLowerCase())}
 if(!item){item=items.find(x=>x.barcode===raw||x.qrUrl===raw)}
 if(!item && /^https?:/i.test(raw)){try{const u=new URL(raw);const q=u.searchParams.get('producto');if(q)item=items.find(x=>x.code===q);if(!item){const p=u.pathname.split('/').filter(Boolean).pop();if(p)item=items.find(x=>x.code===p)}}catch{}}
 if(!item){result.hidden=true;status.textContent='Código leído: '+raw+'. No hay una ficha asociada a ese código en este catálogo todavía.';return}
 document.getElementById('productName').textContent=item.name;
 document.getElementById('productMeta').textContent=[item.brand,item.category].filter(Boolean).join(' · ');
 let main='Precio: $'+fmt(item.price);if(item.unitPrice&&item.bulkPrice&&item.bulkPrice!==item.unitPrice){main='Unidad: $'+fmt(item.unitPrice);document.getElementById('productExtra').textContent=(item.bulkLabel||('Pack x'+item.bulkQty))+': $'+fmt(item.bulkPrice)+' total'}else{document.getElementById('productExtra').textContent=item.bulkLabel&&item.bulkLabel!==''?item.bulkLabel:''}
 document.getElementById('productPrice').textContent=main;
 document.getElementById('productDescription').textContent=item.description||'';
 document.getElementById('productCode').textContent='Código interno: '+item.code;
 const photo=document.getElementById('productImage');if(item.image){photo.src=item.image;photo.hidden=false;result.classList.add('with-image')}else{photo.hidden=true;result.classList.remove('with-image')}
 const link=document.getElementById('openProduct');link.href='https://articulos-limpieza-abigail.onrender.com/?producto='+encodeURIComponent(item.code);
 result.hidden=false;status.textContent='Producto encontrado. Precio según el catálogo de Abigail.';result.scrollIntoView({behavior:'smooth',block:'nearest'});
}
document.getElementById('search').addEventListener('click',()=>find(input.value));input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();find(input.value)}});
function stopScan(){if(controls){try{controls.stop()}catch{}controls=null}if(reader){try{reader.reset()}catch{}}video.pause();video.srcObject=null;videoWrap.hidden=true;start.hidden=false;stop.hidden=true}
stop.addEventListener('click',stopScan);
start.addEventListener('click',async()=>{if(!window.ZXingBrowser){status.textContent='No cargó el módulo lector. Revisá tu conexión a internet y recargá.';return}try{status.textContent='Solicitando permiso de cámara…';videoWrap.hidden=false;reader=new ZXingBrowser.BrowserMultiFormatReader();controls=await reader.decodeFromConstraints({video:{facingMode:{ideal:'environment'}},audio:false},video,(res,err)=>{if(res){const value=res.getText();const now=Date.now();if(value!==lastValue||now-lastTime>1800){lastValue=value;lastTime=now;input.value=value;find(value);navigator.vibrate?.(80);stopScan()}}});start.hidden=true;stop.hidden=false;status.textContent='Cámara activa. Enfocá el QR o el código de barras.'}catch(e){stopScan();status.textContent=e&&e.name==='NotAllowedError'?'Permiso de cámara denegado. Habilitalo en el navegador y volvé a intentar.':'No se pudo abrir la cámara. Revisá los permisos o ingresá el código manualmente.'}});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
let installPrompt=null;const install=document.getElementById('install');window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;install.style.display='inline-block'});install.addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;install.style.display='none'});window.addEventListener('appinstalled',()=>{install.style.display='none';status.textContent='App instalada. La vas a encontrar en la pantalla de inicio.'});
})();

/* copia de seguridad: un archivo con todo el libro */
$('copia').onclick=()=>descargas.save({filename:'presupuesto-copia-'+hoy()+'.json',data:JSON.stringify({app:'presupuesto-en-calma',version:1,datos:real?real.D:D})}).catch(()=>{$('dlg').close();tostar('No se pudo guardar la copia.')});
$('recu').onclick=()=>$('recuf').click();
$('recuf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('dlg').close();if(real)return tostar('Sal primero del mes de ejemplo.');
try{const x=JSON.parse(await f.text());if(x.app!=='presupuesto-en-calma'||!x.datos||typeof x.datos!=='object'||Array.isArray(x.datos))throw 0;
const lim=v=>typeof v==='string'?v.replace(/[<>]/g,''):Array.isArray(v)?v.map(lim):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>/^[\w-]+$/.test(k)).map(([k,y])=>[k,lim(y)])):v,n=lim(x.datos),a=D;if(Object.values(n).some(v=>!v||typeof v!=='object'))throw 0;
const pon=d=>{D=d;firma='';if(!local())avisar('No se pudo guardar en este aparato.');pintar()};try{pon(n)}catch(y){pon(a);throw y}tostar('Copia recuperada. Sustituye a lo que había.','Deshacer',()=>pon(a))}catch{tostar('Ese archivo no es una copia de esta aplicación.')}};
navigator.storage?.persist?.().catch(()=>{});

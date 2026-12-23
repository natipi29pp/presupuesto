/* copia de seguridad: un archivo con todo el libro */
let avC=0;const marcaC=()=>{try{localStorage.setItem('calma-copia',hoy())}catch{}};
const copiar=()=>descargas.save({filename:'presupuesto-copia-'+hoy()+'.json',data:JSON.stringify({app:'presupuesto-en-calma',version:1,datos:real?real.D:D,...(laFoto()?{foto:laFoto()}:{})})}).then(()=>{marcaC();if(avC){avC=0;avisar('')}}).catch(()=>{$('dlg').close();tostar('No se pudo guardar la copia.')});
$('copia').onclick=copiar;
$('recu').onclick=()=>$('recuf').click();
$('recuf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('dlg').close();if(real)return tostar('Sal primero del mes de ejemplo.');
try{const x=JSON.parse(await f.text());if(x.app!=='presupuesto-en-calma'||!x.datos||typeof x.datos!=='object'||Array.isArray(x.datos))throw 0;
const lim=v=>typeof v==='string'?v.replace(/[<>]/g,''):Array.isArray(v)?v.map(lim):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>/^[\w-]+$/.test(k)).map(([k,y])=>[k,lim(y)])):v,n=lim(x.datos),a=D;if(Object.values(n).some(v=>!v||typeof v!=='object'))throw 0;
const pon=d=>{D=d;firma='';if(!local())avisar('No se pudo guardar en este aparato.');unirEpm();pintar()};try{pon(n)}catch(y){pon(a);throw y}if(FO.test(x.foto||''))ponerFoto(x.foto);tostar('Copia recuperada. Sustituye a lo que había.','Deshacer',()=>pon(a))}catch{tostar('Ese archivo no es una copia de esta aplicación.')}};
navigator.storage?.persist?.().catch(()=>{});
/* recordatorio: un mes sin guardar copia */
setTimeout(()=>{let f='';try{f=localStorage.getItem('calma-copia')}catch{return}if(!f)return marcaC();if(real||!$('aviso').hidden||!de('mov').length&&!de('plan').length||dia(hoy())-dia(f)<30*864e5)return;avC=1;avisar('Hace un mes que no guardas una copia de tus cuentas.','Guardar copia',copiar)},1500);
/* al llegar una versión nueva con la app abierta */
window.hayNueva=()=>avisar('Hay una versión nueva de la aplicación.','Actualizar',()=>location.reload());

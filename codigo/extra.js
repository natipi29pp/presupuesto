/* añade un archivo a lo que ya hay: conserva lo anotado y une categorías y planes */
function juntar(a,b){const r={...a},hj=Object.keys(a).some(k=>k.startsWith('hijo-'));for(const[k,v]of Object.entries(b)){if(hj&&/^(hijo|clase)-/.test(k)&&!a[k])continue;if(k==='ajustes'){const c=a.ajustes?.cats||CATS.map(([id,n,t,g])=>({id,n,t,g})),m=new Map(c.map(x=>[x.id,x]));for(const x of v.cats||[])m.set(x.id,{...(m.get(x.id)||{}),...x,arch:false});r[k]={...(a.ajustes||{}),moneda:v.moneda||a.ajustes?.moneda||'COP',cats:[...m.values()]}}else if(/^plan-/.test(k)&&a[k])r[k]={...a[k],ing:v.ing||a[k].ing,ah:v.ah||a[k].ah,m:{...a[k].m,...v.m}};else r[k]=v}return r}
/* copia de seguridad: un archivo con todo el libro */
let avC=0;const marcaC=()=>{try{localStorage.setItem('calma-copia',hoy())}catch{}};
const copiar=()=>descargas.save({filename:'presupuesto-copia-'+hoy()+'.json',data:JSON.stringify({app:'presupuesto-en-calma',version:1,datos:real?real.D:D,...(laFoto()?{foto:laFoto()}:{})})}).then(()=>{marcaC();if(avC){avC=0;avisar('')}}).catch(()=>{$('dlg').close();tostar('No se pudo guardar la copia.')});
$('copia').onclick=copiar;
$('recu').onclick=()=>$('recuf').click();
$('recuf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('dlg').close();if(real)return tostar('Sal primero del mes de ejemplo.');
try{const x=JSON.parse(await f.text());const sumar=x.app==='presupuesto-en-calma-sumar';if(!sumar&&x.app!=='presupuesto-en-calma'||!x.datos||typeof x.datos!=='object'||Array.isArray(x.datos))throw 0;
const lim=v=>typeof v==='string'?v.replace(/[<>]/g,''):Array.isArray(v)?v.map(lim):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>/^[\w-]+$/.test(k)).map(([k,y])=>[k,lim(y)])):v,n0=lim(x.datos),a=D;let n=n0;if(Object.values(n0).some(v=>!v||typeof v!=='object'))throw 0;if(sumar)n=juntar(a,n0);
const pon=d=>{D=d;firma='';if(!local())avisar('No se pudo guardar en este aparato.');unirEpm();pintar()};try{pon(n)}catch(y){pon(a);throw y}if(FO.test(x.foto||''))ponerFoto(x.foto);tostar(sumar?'Datos añadidos a lo que ya tenías.':'Copia recuperada. Sustituye a lo que había.','Deshacer',()=>pon(a))}catch{tostar('Ese archivo no es una copia de esta aplicación.')}};
navigator.storage?.persist?.().catch(()=>{});
/* recordatorio: un mes sin guardar copia */
setTimeout(()=>{let f='';try{f=localStorage.getItem('calma-copia')}catch{return}if(!f)return marcaC();if(real||!$('aviso').hidden||!de('mov').length&&!de('plan').length||dia(hoy())-dia(f)<30*864e5)return;avC=1;avisar('Hace un mes que no guardas una copia de tus cuentas.','Guardar copia',copiar)},1500);
/* al llegar una versión nueva con la app abierta */
window.hayNueva=()=>avisar('Hay una versión nueva de la aplicación.','Actualizar',()=>location.reload());

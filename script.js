const boton=document.getElementById("mostrar");

const resultado=document.getElementById("resultado");

boton.onclick=()=>{

let datos="";

datos+="<b>Idioma:</b> "+navigator.language+"<br>";

datos+="<b>Navegador:</b> "+navigator.userAgent+"<br>";

datos+="<b>Sistema:</b> "+navigator.platform+"<br>";

datos+="<b>Resolución:</b> "+screen.width+" x "+screen.height+"<br>";

datos+="<b>Zona Horaria:</b> "+Intl.DateTimeFormat().resolvedOptions().timeZone+"<br>";

datos+="<b>Cookies:</b> "+navigator.cookieEnabled+"<br>";

datos+="<b>Procesadores:</b> "+navigator.hardwareConcurrency+"<br>";

if(navigator.deviceMemory){

datos+="<b>RAM aproximada:</b> "+navigator.deviceMemory+" GB<br>";

}

resultado.innerHTML=datos;

}
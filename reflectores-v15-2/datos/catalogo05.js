/* R15.2: el catálogo completo (2.57 MB) supera el límite de subida por archivo; se divide en 3 partes (<1.4 MB) dentro de reflectores-v15-2/datos y se cargan en orden, sin depender de otras versiones. */
(function(){
  var partes=['catalogo05.parte1.js','catalogo05.parte2.js','catalogo05.parte3.js'];
  var base=(document.currentScript&&document.currentScript.src)||location.href;
  var texto='';
  for(var i=0;i<partes.length;i++){
    var x=new XMLHttpRequest();
    x.open('GET',new URL(partes[i],base).href,false);
    x.send();
    if((x.status>=200&&x.status<300)||(x.status===0&&x.responseText)){texto+=x.responseText;}
    else{throw new Error('No se pudo cargar el catálogo ('+partes[i]+': '+x.status+')');}
  }
  (0,eval)(texto);
})();

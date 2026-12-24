/* R15.1.5: el catálogo es idéntico al de reflectores-v15-1-4; se carga desde esa carpeta publicada porque el archivo completo supera el límite de subida de esta herramienta. */
(function(){
  var x=new XMLHttpRequest();
  x.open('GET','../reflectores-v15-1-4/datos/catalogo05.js',false);
  x.send();
  if(x.status>=200&&x.status<300){(0,eval)(x.responseText);}
  else{throw new Error('No se pudo cargar el catálogo ('+x.status+')');}
})();

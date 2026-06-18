document.addEventListener("DOMContentLoaded", function () {

    ```
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menuLateral");
const overlay = document.getElementById("overlay");

menuBtn.addEventListener("click", function(){

    menu.classList.toggle("activo");
    overlay.classList.toggle("activo");

});

overlay.addEventListener("click", function(){

    menu.classList.remove("activo");
    overlay.classList.remove("activo");

});

const botonTemas = document.getElementById("mostrarTemas");
const listaTemas = document.getElementById("listaTemas");

botonTemas.addEventListener("click", function(){

    listaTemas.classList.toggle("activo");

});
```

});

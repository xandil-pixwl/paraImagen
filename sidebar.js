//Este solo funciona para el elemento del media en el telefono u otras funciones que no sean pc completo
//Esta parte funciona para identificar el elemento sidebar
const sidebar = document.querySelector(".sidebar");
let expanded = false; //utiliza una función de falso y verdadero, indentifica si el elemento esta extendido

sidebar.addEventListener("click", () => { //al hacer click en el elemento del sidebar este se extiende e igualmente si se da click se esconde
sidebar.classList.toggle("expandido"); //se asegura de mantener los elementos de la misma forma que el original
expanded = !expanded; //se asegura de que la funsión se cumpla
});

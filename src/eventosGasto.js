import { abrirFormularioGasto } from "./eventoBtnFormularioGasto";
import cargarGastos from './cargarGastos.js';
import cargarTotalGastado from "./cargarTotalGastado.js";

// hacemos referencia al contenedor completo
const contenedorGastos = document.getElementById('gastos');

// Agregamos unevento al contenedor
contenedorGastos.addEventListener('click', (e) => {

// Por cada click buscaremos mediante el metodo closest el padre del elemento con la clase 'gasto'    
const gasto = e.target.closest('.gasto');

// Si? el gasto existe, entonces: reliza lo siguiente.
// De esa forma comprobamos que estamos dando click sobre un elemento con el elemento padre con clase 'gasto'
if(gasto){
    // scrollLeft Nos permite conocer la posición del scroll
    if (gasto.scrollLeft > 0){
gasto.querySelector('.gasto__info').scrollIntoView({
// Transición
behavior: 'smooth',
// Mover el scrool lo mas que pueda al inicio o final 
inLine: 'start',
// Que elemento va a recibir el scrool
block: 'nearest',
});
    }else {

// El querySelector selecciona al elemento que se encuentra dentro de gasto y que tenga la clase '.gasto__acciones'
//scrollIntoview recibe un objeto con 3 propiedades    
// Esto solo es para abrir la animación¡¡¡
gasto.querySelector('.gasto__acciones').scrollIntoView({
// Transición
behavior: 'smooth',
// Mover el scrool lo mas que pueda al inicio o final 
inLine: 'start',
// Que elemento va a recibir el scrool
block: 'nearest',
})
}
}
// Editar gasto
if (e.target.closest('[data-accion="editar-gasto"]')){
    // Con lo anterior decimos: detecta si es que le dio click sobre un elemento que contenga un elemento padre con la data-acción "editar-gasto"
    
// obtener el id del gasto a editar
const id = gasto.dataset.id;

// obtener los gastos guardados (JSON.parse para convertirlos a objeto)
const gastosGuardados = JSON.parse(window.localStorage.getItem('gastos'));

// Variables para editar
let precio = ''
let descripcion = '';

// Comprobar si hay gastos guardados
if(gastosGuardados && gastosGuardados.length > 0){
    gastosGuardados.forEach((gasto) =>{
if(gasto.id === id){
    precio = gasto.precio
    descripcion = gasto.descripcion
    
        }
    });

    // Le ponemos la descripcion y el precio a los inputs del formulario
// Busca el id de formulario-gasto y dentro de el, el id de descripcion
    document.querySelector('#formulario-gasto #descripcion').value = descripcion;
    document.querySelector('#formulario-gasto #precio').value = precio;

    // colocamos el id del elemento que obtivimos arriba y lo colocamos en el input a editar
    document.querySelector('#formulario-gasto').dataset.id = id;

    // Al llamar a la funcion podemos pasarle valores, en este caso sera un a cadena de texto para identificar en que modo estamos abriendo el formulario
    abrirFormularioGasto('editarGasto');
        }
    }
// Borrar gasto
if (e.target.closest('[data-accion="eliminar-gasto"]')){
// Identificar el gasto que queremos borrar obteniendo su id
const id = e.target.closest('.gasto').dataset.id;

// Obtener los gastos guardados
const gastosGuardados = JSON.parse(window.localStorage.getItem('gastos'));

// Comprobar si existen gastos guardados
if(gastosGuardados){

   // El metodo filter es parecido al forEach y lo que hace es que ejecuta una funcion por cada iteracuo 
  const nuevosGastos =  gastosGuardados.filter((gasto) => {

    // Creamos un condicional para solo devolver los elementos que queremos retornar
    if(gasto.id !== id){
// Podemos retornar los gastos que cumpla con una condicion y estos se guardaran en la variable nuevosGastos      
   return gasto;
    }
});

//Reemplazamos los gastos en localStorage (sobre escribir) (convirtiendolas a cadenas de texto)
window.localStorage.setItem('gastos', JSON.stringify(nuevosGastos));

}
cargarGastos();
cargarTotalGastado();

};
});

// libreria uuid para crear identificadores unicos
import { v4 as uuidv4 } from 'uuid';

// Importamos las funciones para abrir y cerrar formularios
import { cerrarFormularioGasto } from './eventoBtnFormularioGasto';
import { abrirFormularioGasto } from './eventoBtnFormularioGasto';
import cargarGastos from './cargarGastos';
import cargarTotalGastado from './cargarTotalGastado';

// Referencia al formulario (Se usa  querySelector para acceder a más de un elemento a la vez:
// el formulario dentro de la etiqueta (form))
const formulario = document.querySelector('#formulario-gasto form');

// Referencia a la descripción
// EL campo descripcion es una referenica al imput para acceder facilmente
const descripcion = formulario.descripcion;

// Referencia al precio
const precio = formulario.precio;

const expRegDescripcion = /^[a-zA-Z0-9\_\- ]{4,30}$/;
const expRegPrecio = /^\d+(\.\d+)?$/;

// La validación se hace en 2 situaciones, cuando se da click fuera del input y cuando se da click en el
// boton de agregar gasto por lo cual esta logica va dentro de una función

// Esta función realizara dos funciones 1- 
const comprobarDescripcion = () => {
if (!expRegDescripcion.test(descripcion.value)){

// Agregamos la clase de error    
descripcion.classList.add('formulario-gasto__input--error')


// Accedemos al elemento padre (parentElement) y despues al elemento que tiene la clase (.formulario-gasto__leyenda)
formulario.descripcion.parentElement.querySelector('.formulario-gasto__leyenda').classList.add('formulario-gasto__leyenda--active')
    return false;
} else{
    descripcion.classList.remove('formulario-gasto__input--error')
formulario.descripcion.parentElement.querySelector('.formulario-gasto__leyenda').classList.remove('formulario-gasto__leyenda--active')
    return true;
}
};

const comprobarPrecio = () => {
if (!expRegPrecio.test(precio.value)){

// Agregamos la clase de error    
precio.classList.add('formulario-gasto__input--error')


// Accedemos al elemento padre (parentElement) y despues al elemento que tiene la clase (.formulario-gasto__leyenda)
formulario.precio.parentElement.querySelector('.formulario-gasto__leyenda').classList.add('formulario-gasto__leyenda--active')
    return false;
} else{
    precio.classList.remove('formulario-gasto__input--error')
formulario.precio.parentElement.querySelector('.formulario-gasto__leyenda').classList.remove('formulario-gasto__leyenda--active')
    return true;
}
};


// referencia para la validación de descripción
// blur refiere a perder el foco del input d edescripción
descripcion.addEventListener('blur',  (e) =>{
    comprobarDescripcion();
})
descripcion.addEventListener('keyup',  (e) =>{
  if([...e.target.classList].includes('formulario-gasto__input--error')){
comprobarDescripcion();
  }    
})


// referencia para la validación de precio
precio.addEventListener('blur',  (e) =>{
    comprobarPrecio();
})
precio.addEventListener('keyup',  (e) =>{
  if([...e.target.classList].includes('formulario-gasto__input--error')){
comprobarPrecio();
  }    
})

// Evento de tipo submit para detectar cuando se intenta enviar el formulario
// EL navegador por default pide la validación del formulario porque en el input del HTML tiene el atributo required

formulario.addEventListener('submit', (e) =>{
e.preventDefault();

// Agregar la funcionalidad de editarGasto
// Con el metodo closest vamos de abajo hacia arriba para llegar al elemento que tenga el id formulario-gasto (este es el que tiene el dataset que agregamos previamente)
// el ?.dataset sirve para preguntar (tiene el dataset agregarGasto?)

// Una vez obteniendo el modo 
const modo = formulario.closest('#formulario-gasto')?.dataset?.modo;

// Como ambas funciones retornan falso o verdadero en caso de que se cumplan o no basta con destinarlas en el if
// Y comprobamos que la descripcion y el precio son correctos.
if (comprobarDescripcion() && comprobarPrecio()){
const nuevoGasto = {
id: uuidv4(),
fecha: new Date(),
descripcion: descripcion.value,
precio: precio.value,
};
 
// Aqui accedemos a la lista de gastos guardados pero al guardarlos el metodo setItem lo convierte a cadena de texto
// Para convertirlo en un objeto nuevamente usamos JSON.parse() y lo que este dentro de los parentesis se convertira en un objeto
const gastosGuardados = JSON.parse(window.localStorage.getItem('gastos'));


if(modo === 'agregarGasto'){

// El condicional refiere a comprobar si hay gastos previamente guardados, con el fin de crear una lista nueva que incluya el nuevo gasto
if(gastosGuardados){
// Creamos una variable con con la nueva lista de gastos que tambien incluya el nuevo y usamos el spreet para convertirlos en un arreglo
const nuevosGastos = [...gastosGuardados,nuevoGasto];
window.localStorage.setItem('gastos', JSON.stringify(nuevosGastos));
}else {
  // Agregamos el primer gasto 

// localStorage accede al guardado del navegador pero solo puede guardar cadenas de texto
// setItem requiere que le pasemos dos valores, el primero el nombre que le daremos y el segundo aquello que queremos guardar
// Como localStorage solo guarda cadenas de texto convertimos el objeto de arriba a una caena de texto
// JSON.stringify convierte a cadena de texto el objeto que se le pase
// Luego lo transformamos  en un arreglo y le agregamos los sprets y luego lo haga un objeto.
window.localStorage.setItem('gastos', JSON.stringify([{...nuevoGasto}]));
}

}else if (modo === 'editarGasto'){
// Obtener el id
const id = document.getElementById('formulario-gasto').dataset?.id;

// Obtener los valores de la descripcion y precio
// aqui podemos llavar a value de cada uno pero seria redundante

// Obtener el index del elemento a editar
// la variable estara vacia
let indexGastoAEditar;

// gastosGuardados es un arreglo que ya teniamos
if(id && gastosGuardados ){
gastosGuardados.forEach((gasto, index) =>{
    if(gasto.id === id){
indexGastoAEditar =index;
    };
});
};
// hacemos una copia de los gastos guardados para poder editarla y esa misma sera la que reemplacemos
const nuevosGastos = [...gastosGuardados];
nuevosGastos[indexGastoAEditar] = {
...gastosGuardados[indexGastoAEditar],
descripcion: descripcion.value,
precio: precio.value
}

// Sobreescribimos en local storage, los dos valores son: como lo llamaremos y que es lo que queremos guardar
// nuevosGastos es un arreglo y debemos convertirlo a una cadena de texto 
window.localStorage.setItem('gastos', JSON.stringify(nuevosGastos));

}





// Una vez que se guardo el valor vamos a reiniciar los valores de la descripción y el precio
descripcion.value = '';
precio.value = '';
// Tambien cerraremos el formulario reutilizando la funcion cerrar formulario hecha hace unos capitulos
cargarGastos();
cerrarFormularioGasto();
cargarTotalGastado();

}
});


// Referencia al boton de agregar gasto
const btnGasto = document.getElementById('toggle-form-gasto')

// Referencia al formulario Gasto
const formularioGasto = document.getElementById('formulario-gasto')

// Referencia para abrir el formulario en diferentes circustancias (reutilizaremos este código)
// en esta funcion rota el boton y muestra el formulario
// El valor modo nos sirve para saber si el formulario se abre en modo agregar gasto (nuevo) o editar gasto (ya existente)
const abrirFormularioGasto = (modo = 'agregarGasto') =>{
btnGasto.classList.add('agregar-gasto__btn--active');
formularioGasto.classList.add('formulario-gasto--active')

if(modo === 'editarGasto'){
document.querySelector('.formulario-gasto__titulo').innerText = 'Editar Gasto';
document.querySelector('.formulario-gasto__btn').innerText = 'Editar Gasto';
document.getElementById('formulario-gasto').dataset.modo ='editarGasto'


}else {

    // Reiniciar los valores cada vez que abrimos el formulario en modo agregar gasto
document.getElementById('descripcion').value = '';
document.getElementById('precio').value = '';

document.querySelector('.formulario-gasto__titulo').innerText = 'Agregar Gasto';
document.querySelector('.formulario-gasto__btn').innerText = 'Agregar Gasto';
document.getElementById('formulario-gasto').dataset.modo ='agregarGasto'
}
}


// Referencia para cerar el formulario 
// en esta funcion vuelve a rotar el boton y cerrar el formulario
const cerrarFormularioGasto = () =>{
btnGasto.classList.remove('agregar-gasto__btn--active');
formularioGasto.classList.remove('formulario-gasto--active')
}

    btnGasto.addEventListener('click', (e)=> {
    // necesitamos saber si el formulario tiene la clase activa para decirle al boton que lo tiene que cerrar
        // Encrramos entre llaves para convertir todas las clases en un arreglo
        // De ese modo podemos usar el metodo includes (que es un condicional que nos devuelve true / false)
        // En caso de tener la clase o no
    if ([...formularioGasto.classList].includes('formulario-gasto--active')){
        cerrarFormularioGasto();
    }else{
    abrirFormularioGasto();
    }
    })

    // Exportamos las funciones para usarlas en otras paginas
export {cerrarFormularioGasto, abrirFormularioGasto}
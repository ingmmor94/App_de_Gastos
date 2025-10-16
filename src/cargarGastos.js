// Formatear fechas (libreria date-fns ) para convertir fehca tipo JS a español
import format from 'date-fns/format'

// libreria para convertir cadena de texto a formato fecha tipo JS
import parseISO from 'date-fns/parseISO'

// Libreria para convertir en idioma
import { es } from 'date-fns/locale'

// Libreria para solo recibir con la condición del mes
import { isThisMonth } from "date-fns";

// Esta variable accede a la lista de todos los gastos primero accedemos al elemento gastos y luego al elemento que tiene la clase gastos__lista
const contenedorGastos = document.querySelector('#gastos .gastos__lista')

// Aqui haremos la función para cargar gastos en lo visual
const cargarGastos = () => {
// Refernecia de los gastos guardados en local storage
// 'gastos' es la referencia de como se llama el elemento que guarda los elementos en el local storage
const gastos = JSON.parse(window.localStorage.getItem('gastos'));

// Debemos comprobar que existe el arreglo gastos dentro de localStorage y si su cantidad es mayor a 0
// Esto con el proposito de verificar si debemos colocar la leyenda de "Sin gastos"
// Como convertimos gastos a un array con el metodo JSON.parse() podemos usar el metodo length
// El primer gastos es para verificar que existe y el segundo es para verificar que es mayor a 0
if (gastos && gastos.length > 0){
// Filtrar los gastos solo del mes, el metodo filter es parecido al ForEach (nos devuelve una serie de iteraciones tambien)
// Y este nos devuelve un arreglo con los nuevos gastos
const gastosDelMes = gastos.filter((gasto) =>{
	if(isThisMonth(parseISO(gasto.fecha))){
	return gasto;	
	}

});




document.querySelector('#gastos .gastos__mensaje').classList.remove('gastos__mensaje--active');

//Reiniciamos el control de gastos
contenedorGastos.innerHTML = '';


// Formato moneda, style: (¿que formato?) currency: Formato moneda, 
const formatoMoneda = new Intl.NumberFormat('es-MX', { style: 'currency' , currency: 'MXN'});

// Recorremos con el ForEach el array de gastos y por cada uno vamos a hacer una plantilla HTML como la de abajo donde reemplazarmos sus atributos con el uso de backdicks
gastosDelMes.forEach((gasto) => {

	// Antes de comenzar la iteración se le dara el formato a la moneda	
const precio = formatoMoneda.format(gasto.precio);
	// Cambiar de cadena de texto a formato fecha (Formato tipo Javascript)



// Para que cree más de una ventana de gasto (es decir que no reemplace la misma) debemos colocar contenedorGastos.innerHTML +=, el simbolo de + hace que agrege uno nuevo
		// la variable usada para el precio es la que ya esta formateada
contenedorGastos.innerHTML += `<div class="gasto" data-id="${gasto.id}"> 
							<div class="gasto__info">
								<div>
									<p class="gasto__nombre">${gasto.descripcion}</p>
									<p class="gasto__cantidad">${precio}</p>
								</div>
								<!-- CAMBIAR A FORMATO DE TIPO FECHA -->
								<p class="gasto__fecha">${format(parseISO(gasto.fecha), "d 'de' MMMM 'de' yyyy", {locale: es})}</p>
							</div>
							<div class="gasto__acciones">
								<button class="gasto__btn" data-accion="editar-gasto">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="16"
										height="16"
										fill="currentColor"
										class="bi bi-pencil-square"
										viewBox="0 0 16 16"
									>
										<path
											d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"
										/>
										<path
											fill-rule="evenodd"
											d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z"
										/>
									</svg>
									<span>Editar</span>
								</button>
								<button class="gasto__btn gasto__btn--rojo" data-accion="eliminar-gasto">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="16"
										height="16"
										fill="currentColor"
										class="bi bi-trash3-fill"
										viewBox="0 0 16 16"
									>
										<path
											d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5Zm-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5ZM4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06Zm6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528ZM8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5Z"
										/>
									</svg>
									<span>Eliminar</span>
								</button>
							</div>
						</div>`
});


}else {
    // Nos aseguramos que no haya gastos en el DOM
contenedorGastos.innerHTML = '';

    // Si no hay gastos activamos el mensaje de que no hay gastos
document.querySelector('#gastos .gastos__mensaje').classList.add('gastos__mensaje--active');
    }
};

// Cuando exportamos una funcion no lleva parentesis
export default cargarGastos;
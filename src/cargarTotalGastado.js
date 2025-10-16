// libreria para convertir cadena de texto a formato fecha tipo JS
import parseISO from 'date-fns/parseISO'

// Libreria para solo recibir con la condición del mes
import { isThisMonth } from "date-fns";


const cargarTotalGastado = () =>{
// Acceder a local storage, 'gastos' es el elemento que contiene todos los gastos, (nos devuelve una cadena de texto), lo convertimos a objeto con JSON.parse 
const gastos = JSON.parse(window.localStorage.getItem('gastos'));
let total = 0;


// Tambien se debe hacer el filtrado por mes, lo primero es preguntar si existen gastos del mes
if(gastos){
    // gasto es el identificador
const gastoDelMes= gastos.filter((gasto) =>{
    if(isThisMonth(parseISO(gasto.fecha))){
    return gasto;	
    }
});

if(gastoDelMes){
    gastoDelMes.forEach((gasto) => {
        total += parseFloat(gasto.precio);
            });
         }
// agregamos la cantidad gastado poniendo el nuevo formato
const formatoMoneda = new Intl.NumberFormat('en-MX',  {style: 'currency', currency: 'MXN'});

const contenedorTotalGastado = document.getElementById('total-gastado').innerText = formatoMoneda.format(total);
     };
};

export default cargarTotalGastado;
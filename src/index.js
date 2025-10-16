import './eventoBtnFormularioGasto';
import './agregarGasto.js';
import cargarGastos from './cargarGastos.js';
import cargarTotalGastado from './cargarTotalGastado.js';
import './eventosGasto.js';

cargarGastos();

// Aqui se importan todas las funciones que queremos que se ejecuten al iniciar la pagina, pero hay que llamarla
// nuevamente tras realizar una acción (segun lo requiera).
cargarTotalGastado();
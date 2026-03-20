// Cl_cEquipo.ts
import Cl_mEquipo from "../models/Cl_mEquipo.js";
import Cl_vEquipo from "../views/Cl_vEquipo.js";
export default class Cl_cEquipo {
    vista = new Cl_vEquipo();
    callback;
    constructor({ callback, }) {
        this.callback = callback;
        this.vista.btCancelar.onclick = () => this.btCancelarOnclick();
        this.vista.btAceptar.onclick = () => this.btAceptarOnclick();
    }
    btCancelarOnclick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnclick() {
        this.callback(new Cl_mEquipo({ nombre: this.vista.nombre, victorias: this.vista.victorias, derrotas: this.vista.derrotas }));
        this.vista.ocultar();
    }
}

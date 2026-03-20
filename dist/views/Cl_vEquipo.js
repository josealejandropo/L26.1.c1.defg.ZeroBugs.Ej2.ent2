// Cl_vEquipo.ts
export default class Cl_vEquipo {
    inNombre;
    inVictorias;
    inDerrotas;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("team");
        this.inNombre = document.getElementById("team_inNombre");
        this.inVictorias = document.getElementById("team_inVictorias");
        this.inDerrotas = document.getElementById("team_inDerrotas");
        this.btCancelar = document.getElementById("team_btCancelar");
        this.btAceptar = document.getElementById("team_btAceptar");
        this.mostrar();
    }
    get nombre() {
        return this.inNombre.value;
    }
    get victorias() {
        return +this.inVictorias.value;
    }
    get derrotas() {
        return +this.inDerrotas.value;
    }
    // Metodos que Mostraran o Ocultaran los Datos del Equipo
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}

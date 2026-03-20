// Cl_vTorneo.ts
export default class Cl_vTorneo {
    lblMayorNombre;
    lblMenorNombre;
    lblPorcentaje;
    lblVictorias;
    lblDerrotas;
    lblJuegos;
    btProcesar1Team;
    constructor() {
        this.lblMayorNombre = document.getElementById("body_lblMayorNombre");
        this.lblMenorNombre = document.getElementById("body_lblMenorNombre");
        this.lblPorcentaje = document.getElementById("body_lblPorcentaje");
        this.lblVictorias = document.getElementById("body_lblVictorias");
        this.lblDerrotas = document.getElementById("body_lblDerrotas");
        this.lblJuegos = document.getElementById("body_lblJuegos");
        this.btProcesar1Team = document.getElementById("body_btProcesar1Team");
    }
    reportar({ equipo, torneo }) {
        this.lblMayorNombre.innerHTML = `${torneo.mayorNombre()}`;
        this.lblMenorNombre.innerHTML = `${torneo.menorNombre()}`;
        this.lblPorcentaje.innerHTML = `${torneo.mayorPorcent().toFixed(2)}%`;
        this.lblVictorias.innerHTML = `${torneo.nVictorias()}`;
        this.lblDerrotas.innerHTML = `${torneo.nDerrotas()}`;
        this.lblJuegos.innerHTML = `${torneo.nJuegos()}`;
    }
}

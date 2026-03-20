// Cl_vTorneo.ts

import Cl_mEquipo from "../models/Cl_mEquipo.js"
import Cl_mTorneo from "../models/Cl_mTorneo.js"

export default class Cl_vTorneo {
    lblMayorNombre: HTMLElement;
    lblMenorNombre: HTMLElement;
    lblPorcentaje: HTMLElement;
    lblVictorias: HTMLElement;
    lblDerrotas: HTMLElement;
    lblJuegos: HTMLElement;
    btProcesar1Team: HTMLButtonElement;

        constructor() {
            this.lblMayorNombre = document.getElementById("body_lblMayorNombre") as HTMLLabelElement;
            this.lblMenorNombre = document.getElementById("body_lblMenorNombre") as HTMLLabelElement;
            this.lblPorcentaje = document.getElementById("body_lblPorcentaje") as HTMLLabelElement;
            this.lblVictorias = document.getElementById("body_lblVictorias") as HTMLLabelElement;
            this.lblDerrotas = document.getElementById("body_lblDerrotas") as HTMLLabelElement;
            this.lblJuegos = document.getElementById("body_lblJuegos") as HTMLLabelElement;
            this.btProcesar1Team = document.getElementById("body_btProcesar1Team") as HTMLButtonElement;
        }

        reportar({equipo, torneo}: {equipo: Cl_mEquipo, torneo: Cl_mTorneo}): void {
            this.lblMayorNombre!.innerHTML = `${torneo.mayorNombre()}`;
            this.lblMenorNombre!.innerHTML = `${torneo.menorNombre()}`;
            this.lblPorcentaje!.innerHTML = `${torneo.mayorPorcent().toFixed(2)}%`;
            this.lblVictorias!.innerHTML = `${torneo.nVictorias()}`;
            this.lblDerrotas!.innerHTML = `${torneo.nDerrotas()}`;
            this.lblJuegos!.innerHTML = `${torneo.nJuegos()}`;
        }

}
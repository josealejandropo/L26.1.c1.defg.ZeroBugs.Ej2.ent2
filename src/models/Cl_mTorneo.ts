// Cl_mTorneo.ts

import Cl_mEquipo from "./Cl_mEquipo.js"

export default class Cl_mTorneo {

    private acVictorias: number;
    private acDerrotas: number;
    private mayorPorcentaje: number;
    private mayor: number;
    private menor: number;
    private auxMayorNombre: string;
    private auxMenorNombre: string;

    constructor() {
        this.acVictorias = 0;
        this.acDerrotas = 0;
        this.mayorPorcentaje = 0;
        this.mayor = 0;
        this.menor = Infinity;
        this.auxMayorNombre = "";
        this.auxMenorNombre = "";
    }

        procesarEquipo(e: Cl_mEquipo): void {

            // Acumulador de Victorias
                this.acVictorias += e.victorias

            // Acumulador de Derrotas
                this.acDerrotas += e.derrotas
            
            // Mayor Porcentaje de Victorias
                if(e.porcentaje() > this.mayorPorcentaje) {
                    this.mayorPorcentaje = e.porcentaje()  }
            
            // Equipo Con Mayor Cantidad de Victorias
                if (e.victorias > this.mayor) {
                    this.mayor = e.victorias
                    this.auxMayorNombre = e.nombre  }

            // Equipo Con Menor Numero de Victorias
                if (e.derrotas < this.menor) {
                    this.menor = e.derrotas
                    this.auxMenorNombre = e.nombre  }
        }

        mayorPorcent(): number {
            return this.mayorPorcentaje }

        mayorNombre(): string {
            return this.auxMayorNombre  }

        menorNombre(): string {
            return this.auxMenorNombre  }

        nVictorias(): number {
            return this.acVictorias }
        
        nDerrotas(): number {
            return this.acDerrotas  }

        nJuegos(): number {
            return this.nVictorias() + this.nDerrotas()    }

}
// Cl_mTorneo.ts
export default class Cl_mTorneo {
    acVictorias;
    acDerrotas;
    mayorPorcentaje;
    mayor;
    menor;
    auxMayorNombre;
    auxMenorNombre;
    constructor() {
        this.acVictorias = 0;
        this.acDerrotas = 0;
        this.mayorPorcentaje = 0;
        this.mayor = 0;
        this.menor = Infinity;
        this.auxMayorNombre = "";
        this.auxMenorNombre = "";
    }
    procesarEquipo(e) {
        // Acumulador de Victorias
        this.acVictorias += e.victorias;
        // Acumulador de Derrotas
        this.acDerrotas += e.derrotas;
        // Mayor Porcentaje de Victorias
        if (e.porcentaje() > this.mayorPorcentaje) {
            this.mayorPorcentaje = e.porcentaje();
        }
        // Equipo Con Mayor Cantidad de Victorias
        if (e.victorias > this.mayor) {
            this.mayor = e.victorias;
            this.auxMayorNombre = e.nombre;
        }
        // Equipo Con Menor Numero de Victorias
        if (e.derrotas < this.menor) {
            this.menor = e.derrotas;
            this.auxMenorNombre = e.nombre;
        }
    }
    mayorPorcent() {
        return this.mayorPorcentaje;
    }
    mayorNombre() {
        return this.auxMayorNombre;
    }
    menorNombre() {
        return this.auxMenorNombre;
    }
    nVictorias() {
        return this.acVictorias;
    }
    nDerrotas() {
        return this.acDerrotas;
    }
    nJuegos() {
        return this.nVictorias() + this.nDerrotas();
    }
}

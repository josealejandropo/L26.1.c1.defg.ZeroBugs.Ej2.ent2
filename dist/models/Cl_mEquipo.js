// Cl_mEquipo.ts
export default class Cl_mEquipo {
    _nombre = "";
    _victorias = 0;
    _derrotas = 0;
    constructor({ nombre, victorias, derrotas }) {
        this.nombre = nombre;
        this.victorias = victorias;
        this.derrotas = derrotas;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set victorias(v) {
        this._victorias = +v;
    }
    get victorias() {
        return this._victorias;
    }
    set derrotas(d) {
        this._derrotas = +d;
    }
    get derrotas() {
        return this._derrotas;
    }
    totalJuegos() {
        return this.victorias + this.derrotas;
    }
    porcentaje() {
        // Validación
        if (this.totalJuegos() > 0) {
            return (this.victorias / this.totalJuegos()) * 100;
        }
        else
            return 0;
    }
}

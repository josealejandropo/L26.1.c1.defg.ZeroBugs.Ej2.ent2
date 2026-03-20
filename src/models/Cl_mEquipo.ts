// Cl_mEquipo.ts

export default class Cl_mEquipo {

    private _nombre: string = "";
    private _victorias: number = 0;
    private _derrotas: number = 0;

    constructor({nombre, victorias, derrotas}: {nombre: string, victorias: number, derrotas: number}) {
        this.nombre = nombre;
        this.victorias = victorias;
        this.derrotas = derrotas;
    }

    set nombre (n: string) {
        this._nombre = n        }

    get nombre (): string {
        return this._nombre     }

    set victorias (v: number) {
        this._victorias = +v      }

    get victorias (): number {
        return this._victorias    }

    set derrotas (d: number) {
        this._derrotas = +d     }

    get derrotas (): number {
        return this._derrotas   }

        totalJuegos(): number {
            return this.victorias + this.derrotas   }

        porcentaje(): number {

            // Validación
                if( this.totalJuegos() > 0) {
                    return (this.victorias/this.totalJuegos() ) *100 }

                else return 0    }

}
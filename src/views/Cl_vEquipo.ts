// Cl_vEquipo.ts

export default class Cl_vEquipo {
    inNombre: HTMLInputElement;
    inVictorias: HTMLInputElement;
    inDerrotas: HTMLInputElement;
    btCancelar: any;
    btAceptar: any;
    vista: HTMLElement;

        constructor () {
            this.vista = document.getElementById("team") as HTMLElement;
            this.inNombre = document.getElementById("team_inNombre") as HTMLInputElement;
            this.inVictorias = document.getElementById("team_inVictorias") as HTMLInputElement;
            this.inDerrotas = document.getElementById("team_inDerrotas") as HTMLInputElement;
            this.btCancelar = document.getElementById("team_btCancelar");
            this.btAceptar = document.getElementById("team_btAceptar");

            this.mostrar();
        }
     
        get nombre(): string {
            return this.inNombre.value  }

        get victorias(): number {
            return +this.inVictorias.value    }

        get derrotas(): number {
            return +this.inDerrotas.value   }

        // Metodos que Mostraran o Ocultaran los Datos del Equipo

            mostrar(): void {
                if(this.vista === null) return;
                    this.vista.hidden = false;       }

            ocultar(): void {
                if(this.vista === null) return;
                    this.vista.hidden = true;       }

}
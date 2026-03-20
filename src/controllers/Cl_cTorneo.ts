// Cl_cTorneo.ts

import Cl_mTorneo from "../models/Cl_mTorneo.js";
import Cl_vTorneo from "../views/Cl_vTorneo.js";
import Cl_cEquipo from "./Cl_cEquipo.js";

export default class Cl_cTorneo {
    private mTorneo: Cl_mTorneo = new Cl_mTorneo();
    private vTorneo: Cl_vTorneo = new Cl_vTorneo();

    constructor () {
        this.vTorneo.btProcesar1Team.onclick = () => this.procesar1Team();
    }

    procesar1Team(): void {
        new Cl_cEquipo ({
            callback: (equipo) => {
                if (equipo !== null) {
                    this.mTorneo.procesarEquipo(equipo);
                    this.vTorneo.reportar({ torneo: this.mTorneo, equipo});
                }
            }
        })
    }
}



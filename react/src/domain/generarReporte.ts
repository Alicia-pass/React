
import type { estadoMatricula } from "./types/estadoMatricula";

export function generarReporte(estado : estadoMatricula) {

    switch (estado.tipo){

        case "ACTIVA" :
            return `Matrícula activa con ${estado.asignaturas.length} asignaturas.`;

        case "SUSPENDIDA":
            return `Matrícula suspendida. Motivos:${estado.motivo}`;

        case "FINALIZADA":
            return `Matrícula finalizada con nota media de ${estado.notaMedia}`;
        
        default: {

            const estadoNoContemplado : never = estado;
            return estadoNoContemplado;
        }


    }

}
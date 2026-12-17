
import type { Asignatura } from './asignaturas';

export interface matriculaActiva {

    tipo : "ACTIVA";
    asignaturas : Asignatura[];

}

export interface matriculaSuspendida {

    tipo : "SUSPENDIDA";
    motivo : string;
}

export interface matriculaFinalizada {

    tipo : "FINALIZADA";
    notaMedia : number;
}

export type estadoMatricula =

    | matriculaActiva
    | matriculaSuspendida
    | matriculaFinalizada;

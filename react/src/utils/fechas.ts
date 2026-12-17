import { differenceInCalendarDays } from "date-fns";

export function diferenciaEnDias(

    fechaInicial : Date,
    fechaFinal : Date,
) : number {

    return differenceInCalendarDays (fechaFinal, fechaInicial);
}

export interface RespuestaAPI<T> {
  codigoEstado: number;
  exito: boolean;
  datos: T;
  errores?: string[];
}

const baseDeDatosSimulada: Record<string, unknown> = {

    "/estudiantes": [
        {id: "EST-001", nombre: "Alicia", apellido: "Pastor", correoElectronico: "alicia.pas.cam@gmail.com"}   
    ],

    "/asignaturas": [
        {id: "ASIG-001", nombre: "Matemáticas", codigo: "MAT-01", profesor: "Jorge Santos" }
    ],
};

export class ApiClient {
  
    // Devuelve una promesa tipada, con el formato común de una respuesta
    obtenerRecurso<T>(endpoint: string): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      setTimeout(() => {
        // Comprueba si el endpoint esta vacío o no exixte y resuelve con el código
        if (endpoint.trim() === "") {
          reject(new Error("El endpoint no puede estar vacío."));
          return;
        }

        // Simula la base de datos
        if (!Object.hasOwn(baseDeDatosSimulada, endpoint)) {
          reject(new Error(`No se encontró el recurso: ${endpoint}`));
          return;
        }

        // Comprobamos que la respuesta sea completa
        const respuesta: RespuestaAPI<unknown> = {
          codigoEstado: 200,
          exito: true,
          datos: baseDeDatosSimulada[endpoint],
        };

        if ( typeof respuesta.codigoEstado !== "number" || 
             typeof respuesta.exito !== "boolean" || !("datos" in respuesta)
            ) 
            { reject(new Error("La respuesta recibida no tiene el formato esperado."));
                return;
            }

        resolve(respuesta as T);
      }, 500);
    });
  }
}
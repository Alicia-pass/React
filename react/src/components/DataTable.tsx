import { useState, type ReactNode } from "react";

export interface Columna<T> {
  clave: keyof T;
  titulo: string;
  renderizar?: (valor: T[keyof T], fila: T) => ReactNode;
}

interface DataTableProps<T> {
    datos: T[];
    columnas: Columna<T>[];
    claveId: keyof T;
    alGuardar?: (fila: T) => void;
} 

export function DataTable<T>(
    {datos, columnas, claveId, alGuardar,}: DataTableProps<T>) {
 
        // Comprueba si la fila se esta editando, los campos de la fila y las propiedades
        const [filaEditando, setFilaEditando] = useState<T | null>(null);
        const [cambios, setCambios] = useState<Partial<T>>({});

     // Coge la fila que se está editando y vacía los campos para editar   
    function iniciarEdicion(fila: T): void {
    setFilaEditando(fila);
    setCambios({});
  }

  // Actualiza un cambio parcial y guarda los campos sin modificar
  function actualizarCampo<K extends keyof T>(
    clave: K,
    valor: T[K],
  ): void {
    setCambios((actuales) => ({ ...actuales, [clave]: valor }));
  }

  // Guarda los cambios nuevos y lo combina con las propiedades guardadas
  function guardar(): void {
    // Comprueba si hay cambios
    if (filaEditando === null) return;

    const filaActualizada = { ...filaEditando, ...cambios };
    alGuardar?.(filaActualizada);
    setFilaEditando(null);
    setCambios({});
  }

  // Cancela toda la edición sin guardar los cambios, se queda como estaba antes
  function cancelar(): void {
    setFilaEditando(null);
    setCambios({});
  }

  // Estructura de la tabala 
 return (
    <table>
      <thead> 
        <tr>
            {/*Recorre las columnas y crea los encabezados*/}
            {columnas.map((columna) => (
            <th key={String(columna.clave)}>{columna.titulo}</th>
          ))}
          <th>Acciones</th>
        </tr>
      </thead>

        <tbody>
            {/*Crea las filas de datos y comprueba si se está editando*/}
            {datos.map((fila) => {
            const estaEditando = filaEditando != null && filaEditando[claveId] === fila[claveId];

            // Mostrar las celdas de cada fila
            return (
            <tr key={String(fila[claveId])}>
                {columnas.map((columna) => {
                
                const valor = estaEditando
                  ? (cambios[columna.clave] ?? fila[columna.clave])
                  : fila[columna.clave];

                // Crea la celda de datos  
                return (
                    <td key={String(columna.clave)}>
                        {/*Comprueba si se esta editando o es el contenido que había y muestra el valor*/}
                        {estaEditando ? (
                            <input
                                value={String(valor ?? "")}
                                onChange={(evento) => actualizarCampo(
                                columna.clave, evento.target.value as T[keyof T],)}
                            />
                        ) : columna.renderizar ? (columna.renderizar(fila[columna.clave], fila,)) 
                        : (String(valor ?? ""))}
                    </td>
                );
                })}

                <td>
                    {/*Muestra los botones según el estado de la fila*/}
                    {estaEditando ? (
                    <>
                        <button onClick={guardar}>Guardar</button>
                        <button onClick={cancelar}>Cancelar</button>
                    </>
                    ) : (
                        <button onClick={() => iniciarEdicion(fila)}>Editar</button>
                    )}
                </td>
            </tr>
            );
        })}
        </tbody>
    </table>
 );
}
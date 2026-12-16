import { useState } from 'react'
import { DataTable, type Columna } from "./components/DataTable";

// Crear contenido de cada fila
interface Usuario {
  id: string;
  nombre: string;
  correo: string;
}

// Escribe las columnas y comprueba los valores
const columnas: Columna<Usuario>[] = [
  { clave: "id", titulo: "ID" },
  { clave: "nombre", titulo: "Nombre" },
  { clave: "correo", titulo: "Correo electrónico" },
];

// Guarda la lista de usuarios
export default function App() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([
    { id: "EST-001", nombre: "Ana García", correo: "ana@example.com" },
    { id: "EST-002", nombre: "Luis Pérez", correo: "luis@example.com" },
  ]);

  // Comprueba las filas editadas y las guarda
  function guardarUsuario(usuarioActualizado: Usuario): void {
      setUsuarios((actuales) =>
        actuales.map((usuario) =>
        usuario.id === usuarioActualizado.id ? usuarioActualizado
        : usuario,),
      );
  }

  // Escribe la tabla con los datos
  return (
  <DataTable
    datos={usuarios}
    columnas={columnas}
    claveId="id"
    alGuardar={guardarUsuario}
  />
  );
}


import { useState } from 'react'
import { DataTable, type Columna } from "./components/DataTable";
import type { Estudiante } from './domain/types/estudiantes';

// Escribe las columnas y comprueba los valores
const columnas: Columna<Estudiante>[] = [
  { clave: "id", titulo: "ID" },
  { clave: "nombre", titulo: "Nombre" },
  { clave: "apellido", titulo: "Apellido" },
  { clave: "correoElectronico", titulo: "Correo electrónico" },
];

// Guarda la lista de usuarios
export default function App() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([
    { id: "EST-001", nombre: "Ana", apellido: "García", correoElectronico: "anaGarcia@example.com" },
    { id: "EST-002", nombre: "Luis", apellido: "Pérez", correoElectronico: "luisPerez@example.com" },
  ]);

  // Comprueba las filas editadas y las guarda
  function guardarEstudiantes(estudianteActualizado: Estudiante): void {
      setEstudiantes((actuales) =>
        actuales.map((estudiante) =>
        estudiante.id === estudianteActualizado.id ? estudianteActualizado
        : estudiante,),
      );
  }

  // Escribe la tabla con los datos
  return (
  <DataTable
    datos={estudiantes}
    columnas={columnas}
    claveId="id"
    alGuardar={guardarEstudiantes}
  />
  );
}


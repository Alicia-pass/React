# Laboratorio práctico 3: Aplicación con Typescript y React

Creación de una aplicación universitaria de prueba creada con Typescript, React y Vite. 

# Instalación 

Ejecuta npm install en la terminal

# Ejecución

Inicia el servidor: npx run dev
Comprueba los tipos: npx tsc --noEmit

# Tecnologías utilizadas

- React: construcción de la interfaz.
- Typescript: tipado de entidades, estados y funciones.
- Vite: creación y ejecución del entorno de desarrollo.
- date-fns: cálculo de diferencias entre fechas.
- HTML y CSS: estructura y presentación de la interfaz.
- Node.js y npm: ejecución de herramientas e instalación de dependencias.

# Arquitectura

```text
react/
├── src/
│   ├── components/
│   │   └── DataTable.tsx              # Creación de una tabla genérica con DataTable<T>
│   ├── domain/                        
│   │   ├── generarReporte.ts           # Procesa estados con una unión discriminada
│   │   └── types/                      # Define entidades y estados de la matrícula
│   │       ├── estudiantes.ts
│   │       ├── asignaturas.ts
│   │       └── estadoMatricula.ts
│   ├── services/                       # Reúne los accesos a los datos
│   │   └── api-client.ts
│   ├── utils/                          # Contiene funciones reutilizables
│   │   └── fechas.ts
│   ├── App.tsx
│   └── main.tsx
└── docs/
    └── arquitectura-final.md
```
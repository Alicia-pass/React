# Arquitectura final del proyecto

# Objetivo

En este proyecto hemos combinado Typescrip y React para modelar datos universitarios, simular una API y mostrar toda la información en una tabla editable.

También hemos añadido comprobaciones estáticas para comprobar la forma que tienen los datos y detectar si hay incompatibilidad antes de ejecutar la aplicación. 

# Interfaces

Hemos descrito dos interfaces: "Estudiante" y "Asignatura" que representan una estructura de objetos y que utilizaremos en varias ocasiones. 

# Genéricos

Hemos usado "DataTable<T>" para reutilizar la tabla con diferentes tipos de filas. Para las columnas usamos las claves de "T" asi nos indica si hay alguna propiedad que no existe. También utilizamos  la clave kpof T en cada columna para limitar a una propiedad existente el tipo de fila.

Utilizamos esta distribución porque así evitamos tener que crear una tabla para cada entidad, con una podemos mostrar todas las propiedades y así también conservamos las comprobaciones de cada tipo.


# Uniones discriminadas

En "estadoMatrícula" combinamos tres variantes de una matrícula: activa, suspendida y finalizada que tienen su propia propiedad "type" y cada una tiene unas propiedades concretas. 

Utilizando este modelo evitamos representar todos los estados como un objeto con muchos campos que puede generar más confusión y combinaciones incompletas. 

# never y comprobaciónes

En la función "generarReporte" se evalúan los posibles estados de la patrícula mediante un switch; en el últim bloque, default, asignamos una variable tipo never para verificar que hemos cubierto todos los estados y si no lanzar un error.

# Tipos de utilidad

Usamos "Partial<T>" en la edición de la tabla, ya que convierte en opcionales todas las propiedades de T.

Por ejemplo: si el usuario esta editando una fila y solo ha cambiado el nombre con "Partial<T>" pdemos guardar los cambios sin que exijir que el objeto temporal incluya todos los cambios, al guardar los cambios se combinan con el ojeto original.

Emula mejor lo que es un formulario incompleto y evita la edidión como si se tuvieran todos los campos. Aunque solo se usa para las comprobaciones estáticas, no durante la ejecución.

# Efecto en los posibles errores de ejecución

Estas herramientas nos han permitido detectar errores antes de ejecutar el programa. Algunos de los errores que podemos detectar son: nombres de propiedades incorrectas en columnas, datos incompatibles, actualizaciones parciales que no corresponden con el modelo. La detección de estos errores durante el desarrollo evita que estos problemas lleguen a manifestarse en nuestra aplicación.

# Comparación con Java


| Aspectos | Proyecto en Typescript | JavaScript estándar |
| --- | --- | --- |
| Interfaces (Estudiante, Asignatura) | Define las propiedades y tipos de cada una | La forma de los objetos queda implícita |
| Unión discriminada (estadoMatricula) | "type" distingue los estados y comprueba dónde corresponde | No se puede verficar de manera estática que se acceden a los campos indicados |
| never en generarReporte | Avisa si hay un estado que no se contempla | No hay equivalente |
| DataTable<T> y RespuestaApi<T> | Reutiliza la tabla y las respuestas conservando la relación de datos y detecta valosres incorrectos | La reutilización si es posible pero no detectan valores incorrectos |
| Partial<T> | Representa los cambios incompletos durante la edición | Se puede crear un objeto parcial pero no se comprueba su estructura de forma automática |
| Errores | Se detectan muchos más errores mientras se escribe el código | Muchos errores solo aparecen cuando se ejecuta |


# Conclusión

El pryecto utiliza generícos para mantener la unión entre los datos y las columnas de la tabla; con las uniones discriminadas representamos varias vasriables cada una con si propio estado; gracias a never comprobamos todas las variantes posibles y Con "Partial<T>" podemos editar parcialmente de manera segura.

Todas estas comprobaciones estáticas nos permiten comprobar una gran cantidad de errores antes de la ejecución de la aplicación, cosa que con JavaScript estándar no sería posible. Aunque uitlizando ambos es necesaria una verificación durante la ejecución. 








MicroServicioMarketing — Frontend
Descripción del proyecto

MicroServicioMarketing es un microservicio web desarrollado como parte de un sistema de gestión de estudiantes.
El frontend, construido en React, permite a los usuarios interactuar con la base de datos de estudiantes mediante un formulario dinámico y una tabla de registro.
<img width="2535" height="1102" alt="image" src="https://github.com/user-attachments/assets/c6bec0ce-08b1-4e69-b416-ff69198d5b91" />

Con esta interfaz, los usuarios pueden:

Registrar nuevos estudiantes ingresando su nombre, celular y email.

Visualizar la lista de estudiantes ordenada por nombre.

Editar los datos de cualquier estudiante directamente desde la tabla.

Eliminar estudiantes con un clic.

La aplicación está diseñada para ser ligera y responsiva, con un fondo visual atractivo que refleja la identidad del proyecto (SAADS) y facilita la interacción del usuario.

Tecnologías utilizadas

React.js: Para la construcción de la interfaz dinámica.

Axios: Para consumir la API REST del backend.

CSS: Para estilos personalizados, incluyendo imagen de fondo y efectos de overlay.

JavaScript moderno (ES6+): Para manejo de estado y lógica de los formularios.

Nota: El frontend no incluye Docker; solo consume el microservicio backend a través de la API.

Cómo se desarrolló

Estructura de componentes:

App.js contiene todo el formulario de registro, la lógica de edición y eliminación, y la tabla de estudiantes.

index.js se encarga de renderizar la aplicación en el DOM.

Estado y datos:

Se utiliza useState para manejar el formulario y la lista de estudiantes.

useEffect obtiene los datos iniciales del backend al cargar la página.

Comunicación con el backend:

GET: Obtiene todos los estudiantes.

POST: Crea un nuevo estudiante.

PUT: Actualiza los datos de un estudiante.

DELETE: Elimina un estudiante.

Validación mínima:

Se verifica que el nombre no esté vacío antes de enviar el formulario.

El frontend actualiza automáticamente la tabla al crear, editar o eliminar registros.

Cómo ejecutar la aplicación

Clonar el repositorio y moverse a la carpeta del frontend:

git clone https://github.com/tuusuario/MicroServicioMarketing-Frontend.git
cd MicroServicioMarketing


Instalar dependencias:

npm install


Iniciar la aplicación en modo desarrollo:

npm start


Abrir la aplicación en el navegador:

http://localhost:3000


Importante: el backend debe estar corriendo en http://localhost:5272 para que la aplicación funcione correctamente.

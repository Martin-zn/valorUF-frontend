# Solución: Test Técnico - Consulta UF

[cite_start]Este repositorio contiene la solución al Test Técnico para Desarrollador Fullstack[cite: 1]. [cite_start]El objetivo es una aplicación web que permite a un usuario autenticarse y consultar el valor de la UF (Unidad de Fomento) para una fecha específica, consumiendo la API pública de `mindicador.cl`[cite: 2, 17].

## ✨ Características Implementadas

La aplicación cumple con todos los requerimientos funcionales solicitados:

### [cite_start]1. Pantalla de Login [cite: 6]
* [cite_start]Formulario con campos de usuario y contraseña[cite: 7].
* [cite_start]Validación de credenciales "hardcoded"[cite: 9]:
    * [cite_start]**Usuario:** `admin` [cite: 10]
    * [cite_start]**Contraseña:** `1234` [cite: 10]
* [cite_start]Muestra un mensaje de error si las credenciales son incorrectas[cite: 11].
* [cite_start]Redirige a la pantalla de consulta si las credenciales son correctas[cite: 11].
* **Persistencia de Sesión:** La sesión se mantiene activa. [cite_start]Si el usuario cierra y vuelve a abrir el navegador, no se le solicita iniciar sesión nuevamente[cite: 11].

### [cite_start]2. Pantalla de Consulta de UF [cite: 12]
* [cite_start]Incluye un selector de fecha (`date picker`) y un botón de consulta[cite: 13].
* [cite_start]Consume la API de `mindicador.cl` al presionar el botón "Consultar UF"[cite: 15].
* [cite_start]Muestra el resultado en el formato solicitado: "El valor de la UF para el DDMMYYYY es: $XX.XXX,XX"[cite: 15].
* [cite_start]**Validaciones Implementadas**[cite: 16]:
    * La fecha seleccionada no puede estar vacía.
    * La fecha seleccionada no puede ser futura.
    * Manejo de errores de la API (por ejemplo, si la API no responde o la fecha consultada no tiene datos).

## 🛠️ Stack Tecnológico

El stack utilizado para esta solución es el siguiente:

### Requerido
* [cite_start]**Frontend:** React [cite: 19]
* [cite_start]**Lenguaje:** [Indica aquí si usaste JavaScript o TypeScript] [cite: 19]

### Opcional (Stack Elegido)
* **Estilos:** [Indica la librería/metodología usada: Ej. [cite_start]Tailwind CSS, CSS Puro, MaterialUI, etc.] [cite: 20]
* [cite_start]**Backend:** [Indica si se desarrolló un backend y con qué tecnología (Ej. Node.js/Express) o "N/A - Solución Frontend-only"] [cite: 20, 21]
* **Manejo de Sesión:** [Indica cómo manejaste la sesión: Ej. localStorage, Context API, etc.]
* **Fetching de Datos:** [Indica la librería usada: Ej. Axios, Fetch API nativa, React Query, etc.]
* [cite_start]**Otras Librerías:** [Indica cualquier otra librería que consideraste necesaria] [cite: 20]

## 🚀 Ejecución Local

[cite_start]Para ejecutar la aplicación localmente y prepararla para la presentación[cite: 22, 23]:

1.  Clonar el repositorio:
    ```bash
    git clone [URL-DE-TU-REPOSITORIO]
    cd [NOMBRE-DE-LA-CARPETA]
    ```

2.  Instalar dependencias (Frontend):
    ```bash
    # Si tienes carpetas separadas, navega a la carpeta del frontend
    # cd frontend
    npm install
    ```

3.  [Opcional] Instalar dependencias (Backend):
    ```bash
    # Si tienes carpetas separadas, navega a la carpeta del backend
    # cd backend
    npm install
    ```

4.  Ejecutar la aplicación:
    ```bash
    # Ejecutar el frontend
    npm run dev
    ```

5.  [Opcional] Ejecutar el backend (en una terminal separada):
    ```bash
    # Ejecutar el backend
    # npm run dev
    ```

6.  Abrir `http://localhost:3000` (o el puerto que hayas configurado) en el navegador.

## 🧠 Decisiones de Diseño y Asunciones

*(Esta sección es muy valorada en las presentaciones. Úsala para justificar tus decisiones)*

* [cite_start]**Manejo de Sesión:** [Explica brevemente cómo implementaste la persistencia de sesión (localStorage, sessionStorage, Context API, etc.) para cumplir el requisito [cite: 11]].
* [cite_start]**Manejo de Errores:** [Explica cómo manejaste los errores de validación (fecha vacía/futura) y los errores de la API[cite: 16]. Ej: "Se utiliza un estado para almacenar el mensaje de error y mostrarlo condicionalmente..."].
* [cite_start]**Formato de Moneda y Fecha:** [Explica cómo lograste el formato "DDMMYYYY" y "$XX.XXX,XX"[cite: 15]. Ej: "Se usó 'Intl.NumberFormat' para el formato de moneda y una librería como 'date-fns' (o JavaScript nativo) para el formato de fecha"].
* [cite_start]**[Otra Decisión]**: [Ej: "Se decidió usar React Query para manejar el cacheo de las peticiones a la API..." o "Se optó por una solución frontend-only [cite: 21] ya que..."]
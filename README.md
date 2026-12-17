# Danville Chat

¡Ya sé qué vamos a hacer hoy!

Danville Chat es una Single Page Application (SPA) que permite mantener conversaciones interactivas con personajes de la serie animada Phineas y Ferb mediante inteligencia artificial.

El proyecto fue desarrollado como una prueba de concepto (POC) para ComicSansCon, con el objetivo de ofrecer una experiencia interactiva, responsive y segura mediante la integración de Google Gemini AI.

## Demo

[Acceder a Danville Chat](https://danville-chat.vercel.app/)

## Personajes

La aplicación permite elegir entre cuatro personajes, cada uno con su propia personalidad y system prompt:

- **Phineas Flynn:** optimista, creativo y entusiasta. Siempre está buscando una nueva aventura.
- **Ferb Fletcher:** tranquilo, inteligente y reservado. Apasionado por la ingeniería y los inventos.
- **Candace Flynn:** expresiva, dramática y decidida a descubrir los inventos de sus hermanos.
- **Dr. Heinz Doofenshmirtz:** científico extravagante, creador de inventos absurdos y archienemigo de Perry el Ornitorrinco.

## Funcionalidades

- Diseño responsive con enfoque mobile-first.
- Navegación SPA mediante History API.
- Galería interactiva de personajes.
- Conversaciones generadas mediante Google Gemini AI.
- System prompts personalizados para cada personaje.
- Historial de conversación independiente por personaje durante la sesión.
- Diferenciación visual entre mensajes del usuario y del personaje.
- Indicador animado de escritura.
- Scroll automático al último mensaje.
- Envío de mensajes mediante el botón o la tecla Enter.
- Validación de mensajes y manejo de errores.
- Integración segura mediante Vercel Serverless Functions.
- Tests unitarios con Vitest y mocking de Fetch API.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES Modules)
- Flexbox y CSS Grid
- History API
- Fetch API
- Google Gemini AI
- Node.js
- Vercel Serverless Functions
- Vitest
- Git y GitHub

## Estructura del proyecto

```text
danville-chat/
├── api/
│   └── functions.js
├── src/
│   ├── assets/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── chat.js
│   └── utils.js
├── tests/
│   ├── app.test.js
│   └── utils.test.js
├── docs/
│   └── screenshots/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── vercel.json
└── README.md
```

## Instalación y ejecución local

### Requisitos

- Node.js
- npm
- Git
- Una API key de Google Gemini.
- Una cuenta en Vercel.

### 1. Clonar el repositorio

```bash
git clone https://github.com/juan-cruz96/danville-chat.git
cd danville-chat
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Configurar las variables de entorno

Crear un archivo `.env` a partir del archivo `.env.example`:

```bash
cp .env.example .env
```

Completar las siguientes variables:

```env
GEMINI_API_KEY=tu_api_key
GEMINI_MODEL=tu_modelo_gemini
```

La API key puede obtenerse desde [Google AI Studio](https://aistudio.google.com/).

Las credenciales se utilizan exclusivamente desde la función serverless y nunca se exponen en el código del cliente.

### 4. Ejecutar el proyecto

```bash
npx vercel dev
```

Abrir en el navegador:

```text
http://localhost:3000
```

## Routing

La aplicación utiliza History API para gestionar la navegación entre vistas sin recargar la página.

| Ruta | Descripción |
| --- | --- |
| `/` | Página de bienvenida |
| `/home` | Página de inicio |
| `/characters` | Galería y selección de personajes |
| `/chat` | Interfaz de conversación |
| `/about` | Información sobre el proyecto |

La navegación se implementa mediante `pushState` y el evento `popstate`, permitiendo utilizar los botones de navegación hacia atrás y adelante del navegador.

La configuración de `vercel.json` permite acceder directamente a las rutas de la aplicación.

## Diseño responsive

La interfaz fue desarrollada siguiendo un enfoque mobile-first, utilizando Flexbox, CSS Grid, unidades relativas y media queries.

Se contemplan tres tamaños de pantalla:

- **Mobile:** dispositivos con un ancho inferior a 768 px.
- **Tablet:** dispositivos desde 768 px.
- **Desktop:** dispositivos desde 1024 px.

El diseño adapta la navegación, las tarjetas de personajes, la distribución del contenido y la interfaz del chat según el tamaño de pantalla.

La identidad visual está inspirada en el universo de Phineas y Ferb, utilizando una estética neobrutalista, colores vibrantes, bordes definidos y sombras sólidas.

## Integración con inteligencia artificial

La comunicación con Gemini se realiza mediante una Vercel Serverless Function que actúa como intermediaria entre el frontend y la API de Google.

### Flujo de comunicación

```text
Usuario
   ↓
Frontend
   ↓
Vercel Serverless Function
   ↓
Google Gemini API
   ↓
Respuesta del personaje
   ↓
Interfaz del chat
```

Cada personaje cuenta con un system prompt específico que define:

- Personalidad.
- Tono de comunicación.
- Conocimientos.
- Comportamiento.
- Limitaciones.
- Estilo y extensión de las respuestas.

El historial de conversación se envía junto con cada petición para mantener el contexto de los mensajes anteriores.

Las operaciones asíncronas se gestionan mediante Fetch API, async/await y bloques try/catch para controlar posibles errores.

## Seguridad

- Las credenciales se almacenan en variables de entorno.
- La API key nunca se expone en el frontend.
- Las solicitudes a Gemini se realizan desde el servidor.
- Se validan los datos recibidos antes de realizar las peticiones.
- Se implementa manejo de errores tanto en el cliente como en el servidor.
- Los archivos con credenciales reales se excluyen del repositorio mediante `.gitignore`.
- El archivo `.env.example` documenta las variables necesarias sin incluir credenciales reales.

## Testing

El proyecto incluye nueve tests unitarios implementados con Vitest, que cubren funciones de validación, transformación de datos y comunicación asíncrona.

Para ejecutar los tests:

```bash
npm test
```

Se utiliza mocking de Fetch API para verificar el comportamiento de las solicitudes sin realizar peticiones reales a Gemini.

## Deployment

La aplicación se encuentra desplegada en Vercel.

### Pasos para realizar el deployment

1. Subir el proyecto a un repositorio de GitHub.
2. Iniciar sesión en Vercel.
3. Importar el repositorio desde GitHub.
4. Configurar el proyecto utilizando la configuración incluida en `vercel.json`.
5. Agregar las variables de entorno `GEMINI_API_KEY` y `GEMINI_MODEL`.
6. Realizar el deployment.
7. Verificar la navegación y el funcionamiento del chat en producción.

### URL de producción

https://danville-chat.vercel.app/

## Capturas de pantalla

### Desktop

#### Inicio

![Inicio desktop](docs/screenshots/desktop1.png)

#### Galería de personajes

![Personajes desktop](docs/screenshots/desktop2.png)

#### Chat

![Chat desktop](docs/screenshots/desktop3.png)

### Tablet

#### Inicio

![Inicio tablet](docs/screenshots/tablet1.png)

#### Galería de personajes

![Personajes tablet](docs/screenshots/tablet%202.png)

#### Chat

![Chat tablet](docs/screenshots/tablet3.png)

### Mobile

#### Inicio

![Inicio mobile](docs/screenshots/mobile1.png)

#### Galería de personajes

![Personajes mobile](docs/screenshots/mobile2.png)

#### Chat

![Chat mobile](docs/screenshots/mobile3.png)

#### Menú de navegación y About

![Menú mobile](docs/screenshots/mobile4.png)

## Funcionalidades adicionales (Extra Credit)

Además de los requerimientos mínimos, se implementaron las siguientes funcionalidades:

### Selección de múltiples personajes

- Galería con cuatro personajes diferentes.
- Tarjetas visuales personalizadas.
- Selección interactiva del personaje.
- System prompts independientes.
- Historial de conversación separado por personaje.

### Mejoras en la experiencia de usuario

- Indicador animado de escritura.
- Envío de mensajes mediante Enter.
- Menú hamburguesa en dispositivos móviles.
- Estados visuales de carga y error.

## Uso de inteligencia artificial durante el desarrollo

Durante el desarrollo del proyecto se utilizó ChatGPT como herramienta de asistencia y aprendizaje.

| Etapa | Uso de inteligencia artificial |
| --- | --- |
| Planificación | Organización de la estructura y separación de responsabilidades. |
| Desarrollo | Comprensión de conceptos de JavaScript, History API y programación asíncrona. |
| Diseño | Asistencia en la implementación de estilos y diseño responsive. |
| Integración | Comprensión de la API de Gemini y las Serverless Functions. |
| Debugging | Identificación y resolución de errores. |
| Testing | Asistencia en la implementación y comprensión de tests unitarios. |
| Documentación | Revisión de requerimientos y elaboración del README. |

### Ejemplos de consultas realizadas

#### 1. Comprensión de History API

> ¿Podrías explicarme la diferencia entre pushState y replaceState, y cómo se relacionan con el evento popstate? Quiero entender cómo implementar la navegación de una SPA sin recargar la página.

#### 2. Seguridad y variables de entorno

> ¿Por qué no es recomendable realizar una petición a Gemini directamente desde el frontend utilizando mi API key? Explicame cómo una Serverless Function puede actuar como intermediaria y qué ventajas tiene esta arquitectura.

#### 3. Debugging y manejo de estados

> Estoy teniendo un problema al navegar hacia atrás y adelante en el navegador. La ruta cambia correctamente, pero el personaje seleccionado no se corresponde con la conversación anterior. ¿Qué conceptos debería revisar para identificar el origen del problema?

#### 4. Testing y mocking

> ¿Cómo funciona el mocking de Fetch API en Vitest y por qué es conveniente utilizarlo en tests unitarios? ¿Qué casos de éxito y error debería contemplar al testear una función asíncrona?

### Evaluación de las sugerencias

Las respuestas obtenidas fueron analizadas y contrastadas con los contenidos del módulo y el comportamiento de la aplicación.

Las sugerencias se adaptaron a las necesidades del proyecto y su funcionamiento se verificó mediante pruebas manuales y tests unitarios.

La inteligencia artificial también se utilizó como apoyo para la revisión de los requerimientos, la identificación de errores y la elaboración de la documentación.

## Autor

**Juan Cruz**

Proyecto académico — SoyHenry.

## Aviso legal

Danville Chat es un proyecto educativo sin fines comerciales y no tiene afiliación oficial con Disney.

Los personajes y recursos gráficos pertenecen a sus respectivos propietarios.
# 🏋️ GymForge

App móvil para **crear rutinas de gimnasio personalizadas**, aprender la técnica correcta de cada ejercicio en video, y **llevar registro de tus marcas para superarlas cada semana**.

Construida con **React Native + Expo (Expo Router)** y **TypeScript**. Todos los datos se guardan **localmente en el teléfono** (AsyncStorage): funciona sin internet, sin cuentas ni servidor.

---

## ✨ Funciones

- **Personalización por objetivo** — Bajar de peso, ganar músculo (bulk), fuerza, condición física o mantenerte en forma. Cada objetivo ajusta los rangos de repeticiones y descanso sugeridos.
- **Biblioteca de +35 ejercicios** con búsqueda y filtro por grupo muscular. Cada ejercicio incluye:
  - 🎥 **Video tutorial** de cómo hacerlo correctamente.
  - 💪 **Músculo trabajado** (principales y secundarios).
  - 📋 **Instrucciones paso a paso** y consejos clave.
  - 🔀 **Variaciones** del mismo ejercicio.
- **Crear, editar, duplicar y reordenar rutinas** eligiendo ejercicios y definiendo series y repeticiones.
- **Plantillas listas** (Push, Pull, Piernas, Full Body, Quema grasa) para empezar con un tap.
- **Entrenamiento en vivo** — Registra peso, repeticiones y series set por set, con:
  - ⏱️ **Cronómetro de sesión** y duración guardada en el historial.
  - ⏳ **Temporizador de descanso automático** al completar cada serie (con vibración, +15s y saltar). Te avisa con una **notificación** aunque el teléfono esté bloqueado, y la pantalla se mantiene encendida mientras entrenas.
  - ⚖️ Pesos con **decimales** (ej. 22.5) y **descanso y peso objetivo por ejercicio** en cada rutina.
  - 💾 **Sesión persistente**: si la app se cierra a media rutina, continúas donde ibas desde Inicio.
- **Seguimiento de metas** — Si esta semana hiciste *135 lb en press de banca por 3×12*, la app lo guarda y te muestra esa marca como **objetivo a superar** la próxima vez.
- **Progreso y récords personales** — Historial navegable con detalle de cada sesión, gráfica de evolución por ejercicio, racha semanal 🔥 y volumen total.
- **Peso corporal** — Registra tu peso y ve la tendencia (ideal para bajar de peso o bulk).
- **Respaldo** — Exporta tus datos como **archivo .json** (Drive, Archivos, WhatsApp…) y restáuralos en otro teléfono desde el archivo.
- **Cambio de unidad lb ↔ kg** con conversión opcional de todo tu historial.
- **Interfaz moderna** en modo oscuro, pensada para usarse fácil en el gym.

---

## 🚀 Cómo correr la app

Necesitas [Node.js](https://nodejs.org) 20+ y la app **Expo Go** (la app usa **Expo SDK 58**; Expo Go de la tienda solo abre proyectos del SDK más reciente) en tu teléfono (App Store / Google Play).

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo
npm start
```

Luego **escanea el código QR** que aparece en la terminal con:
- **Android:** la app Expo Go.
- **iOS:** la cámara del iPhone (abre Expo Go).

También puedes correr en un emulador:

```bash
npm run android   # Emulador de Android
npm run ios       # Simulador de iOS (solo en Mac)
```

Revisar el código:

```bash
npm run typecheck   # Tipos de TypeScript
npm run lint        # ESLint
npm test            # Pruebas (récords, racha, conversión de unidades…)
npm run check       # Las tres anteriores
```

---

## 📁 Estructura del proyecto

```
app/                      # Pantallas (Expo Router, navegación por archivos)
├── _layout.tsx           # Layout raíz + proveedores (estado, tema)
├── index.tsx             # Punto de entrada (onboarding o app)
├── onboarding.tsx        # Bienvenida: nombre, objetivo y unidad
├── settings.tsx          # Editar perfil / objetivo
├── (tabs)/               # Navegación por pestañas
│   ├── index.tsx         #   Inicio / Panel (racha, continuar sesión)
│   ├── routines.tsx      #   Mis rutinas + plantillas
│   ├── library.tsx       #   Biblioteca de ejercicios
│   └── progress.tsx      #   Progreso, récords y peso corporal
├── exercise/[id].tsx     # Detalle del ejercicio (video, músculos, variaciones, gráfica)
├── routine/new.tsx       # Crear / editar rutina (con reordenamiento)
├── routine/[id].tsx      # Detalle de rutina
├── history/[id].tsx      # Detalle de un entrenamiento del historial
└── workout/[id].tsx      # Entrenamiento en vivo (series, descanso, cronómetro)

src/
├── theme.ts              # Sistema de diseño (colores, espaciado, tipografía)
├── types.ts              # Modelos de datos (TypeScript)
├── utils/
│   ├── dates.ts          # Fechas: semana, racha, formato de duración
│   ├── records.ts        # Cálculo de récords personales
│   ├── units.ts          # Conversión lb ↔ kg
│   ├── format.ts         # Formato de series, metas y números
│   ├── backup.ts         # Respaldo como archivo
│   ├── restTimer.ts      # Notificación de fin de descanso
│   └── __tests__/        # Pruebas con Jest
├── data/
│   ├── exercises.ts      # Base de datos de ejercicios
│   ├── goals.ts          # Objetivos de entrenamiento
│   └── templates.ts      # Plantillas de rutinas predefinidas
├── storage/store.tsx     # Estado global + persistencia + récords + respaldo
└── components/
    ├── ui.tsx            # Componentes de interfaz reutilizables
    └── chart.tsx         # Mini gráfica de barras (sin dependencias)
```

---

## 🗺️ Ideas para siguientes versiones

- Reproducir el video tutorial **embebido** dentro de la app.
- Diagrama del cuerpo resaltando el músculo trabajado.
- Cuentas y sincronización en la nube.
- Notificaciones de recordatorio de entrenamiento.
- Registro de duración/distancia para ejercicios de cardio.

---

> Nota: los videos tutoriales se abren como una búsqueda en YouTube con el nombre del ejercicio, para siempre mostrar contenido relevante y actualizado sin depender de enlaces que puedan caducar.

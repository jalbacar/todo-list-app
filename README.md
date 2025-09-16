# Lista de Tareas - Angular 17

Una aplicación moderna de lista de tareas construida con Angular 17 utilizando componentes standalone y el nuevo sistema de signals.

## 🚀 Características

- **Angular 17** con componentes standalone (sin NgModules)
- **TypeScript en modo estricto** para mayor seguridad de tipos
- **Signals** para manejo reactivo del estado
- **LocalStorage** para persistencia de datos
- **Diseño responsive** y moderno
- **Filtros** para ver todas, pendientes o completadas
- **Estadísticas** en tiempo real
- **Interfaz intuitiva** con animaciones suaves

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── task-item/
│   │   │   └── task-item.component.ts
│   │   └── tasklist/
│   │       └── tasklist.component.ts
│   ├── models/
│   │   └── task.interface.ts
│   ├── services/
│   │   └── task.service.ts
│   ├── app.component.ts
│   └── app.routes.ts
├── main.ts
├── index.html
└── styles.css
```

## 🛠️ Instalación y Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar la aplicación:**
   ```bash
   npm start
   ```

3. **Abrir en el navegador:**
   ```
   http://localhost:4200
   ```

## 💡 Funcionalidades

### ✅ Gestión de Tareas
- Añadir nuevas tareas
- Marcar tareas como completadas
- Eliminar tareas
- Limpiar todas las tareas completadas

### 🔍 Filtros
- **Todas**: Muestra todas las tareas
- **Pendientes**: Solo tareas sin completar
- **Completadas**: Solo tareas completadas

### 📊 Estadísticas
- Total de tareas
- Tareas completadas
- Tareas pendientes

### 💾 Persistencia
- Los datos se guardan automáticamente en localStorage
- Las tareas persisten entre sesiones del navegador

## 🏗️ Arquitectura

### Componentes Standalone
- **AppComponent**: Componente raíz con routing
- **TasklistComponent**: Componente principal con lista y formulario
- **TaskItemComponent**: Componente individual para cada tarea

### Servicios
- **TaskService**: Manejo del estado global usando signals y localStorage

### Modelos
- **Task Interface**: Define la estructura de una tarea (id, title, completed)

## 🎨 Tecnologías Utilizadas

- **Angular 17**: Framework principal
- **TypeScript**: Lenguaje de programación
- **Signals**: Sistema reactivo de Angular 17
- **CSS3**: Estilos con gradientes y animaciones
- **LocalStorage API**: Persistencia de datos

## 📱 Diseño Responsive

La aplicación está optimizada para:
- Dispositivos móviles (< 768px)
- Tablets
- Escritorio

## 🔧 Configuración

### TypeScript Strict Mode
El proyecto utiliza TypeScript en modo estricto con las siguientes configuraciones:
- `strict: true`
- `noImplicitReturns: true`
- `noFallthroughCasesInSwitch: true`
- `strictTemplates: true`

### Angular Configuration
- Componentes standalone por defecto
- Routing configurado para SPA
- Build optimizado para producción

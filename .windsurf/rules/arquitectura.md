---
trigger: always_on
---

## Stack Tecnologico
- **Framework:** Angular (versión 17 o superior). 
- **Lenguaje:** TypeScript (en modo estricto). 
- **Build Tool:** Vite (según la configuración por defecto de la CLI de Angular). 
- **Package Manager:** npm. 

## Arquitectura y patrones de diseño
- **Componentes `standalone`:** Todos los componentes, directivas y pipes deben ser 
`standalone`. No se utilizarán `NgModules`. 
- **Servicio para el Estado:** La lógica de negocio y la gestión del estado deben estar 
centralizadas en un único servicio inyectable (`TaskService`). 
- **Gestión de Estado Reactiva:** El estado dentro de los servicios se gestionará 
exclusivamente con **Signals de Angular**. Los componentes consumirán estas señales para 
reaccionar a los cambios. 
- **Inyección de Dependencias:** Se utilizará el sistema de inyección de dependencias de 
Angular para proveer servicios a los componentes. 
- **Enrutamiento:** Se usará el sistema de enrutamiento de Angular (`provideRouter`) para la 
navegación.  

## Modelo de datos y persistencia
- **Interfaz `Task`:** El modelo de datos principal para una tarea es: 
```typescript 
export interface Task { 
id: number; 
title: string; 
completed: boolean; 
}
```



 
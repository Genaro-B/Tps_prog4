# Proyecto: Registro de Eventos - Evolución por TPs

## Contexto
Este proyecto es parte de la materia **Programación 4** (Tecnicatura Universitaria en Programación - UTN). El objetivo es construir una aplicación completa de gestión de participantes para eventos, evolucionando el código en cada Trabajo Práctico (TP) para incorporar nuevas tecnologías, patrones y buenas prácticas.

## Evolución por TPs

### TP1 a TP3
- **Base del CRUD**: Primeras versiones con manejo de estado local, componentes funcionales y props.
- **Persistencia simple**: Uso de localStorage para guardar participantes.

### TP4
- **useReducer + Context API**: Refactorización para manejar el estado global con useReducer y Context, facilitando la escalabilidad y el manejo centralizado de participantes y filtros.

### TP5
- **Separación de lógica y componentes**: Mejor organización del código, separación de lógica de negocio, componentes reutilizables y mejoras en la estructura de carpetas.

### TP6 (actual)
- **Multipágina con React Router**: La app se convierte en multipágina usando React Router v6.
- **CRUD conectado a backend**: Integración con FastAPI y PostgreSQL para persistencia real.
- **Navbar responsive**: Menú burger para navegación en mobile.
- **Estructura profesional**: Separación clara en componentes, contextos, páginas y tipos.

## Tecnologías principales
- React + TypeScript
- Context API + useReducer
- React Router DOM v6
- FastAPI (Python)
- PostgreSQL
- TailwindCSS (estilos)

## Objetivo final
Construir una aplicación profesional, escalable y mantenible, aplicando patrones modernos de desarrollo frontend y backend, y cumpliendo con las consignas de cada TP.

---

## Autores
- Genaro
- Lucas
- Tecnicatura Universitaria en Programación - UTN

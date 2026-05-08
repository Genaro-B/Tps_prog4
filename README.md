# TP6 - Registro de Eventos (React + FastAPI)

## Descripción

Este proyecto implementa un CRUD multipágina de participantes para un evento, usando React (con TypeScript, Context API, useReducer y React Router v6) en el frontend y FastAPI + PostgreSQL en el backend.

### Modificaciones principales
- Separación de la app en páginas: HomePage, NuevoParticipantePage, EditarParticipantePage.
- Navegación multipágina con React Router v6.
- Navbar global con menú burger responsive (mobile friendly).
- CRUD completo: alta, baja, edición y listado de participantes.
- Context API y useReducer para manejo de estado global.
- Integración con backend FastAPI (http://localhost:8000/participantes).
- Estructura de carpetas y nombres de archivos ajustados a la consigna.
- Componentes reutilizables en `src/components` (Navbar, Formulario, ParticipanteCard).
- Hooks obligatorios usados: useNavigate, useParams, useContext, useReducer, useEffect.

---

## Estructura principal

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── Formulario.tsx
│   └── ParticipanteCard.tsx
├── context/
│   ├── ParticipantesContext.tsx
│   └── FiltrosContext.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── NuevoParticipantePage.tsx
│   └── EditarParticipantePage.tsx
├── types/
│   └── Participante.ts
├── App.tsx
└── main.tsx
```

---

## Autores:
- Lucas
- Genaro
- Tecnicatura Universitaria en Programación - UTN

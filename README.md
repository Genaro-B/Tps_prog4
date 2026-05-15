# TP7 - Rutas Publicas y Privadas (Role Based Access Control)

## Descripción

Este proyecto implementa un CRUD multipágina de participantes para un evento, usando React (con TypeScript, Context API, useReducer y React Router v6) en el frontend y FastAPI + PostgreSQL en el backend. Controla que las rutas no sean accessibles por usuarios cuyo rol no es competente.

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
- Se ha agregado la entidad Usuarios, para verificar los roles.
- Se ha implementado manejo de JWT, que se guarda en una cookie.
- Se verifica que el usuario tenga el rol adecuado antes de brindar la posibilidad de acceder a un endpoint.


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
- Luca Gómez 52655
- Genaro Busto
- Tecnicatura Universitaria en Programación - UTN


## Usuarios Seedeados para testing 
admin - admin123
consulta - consulta123
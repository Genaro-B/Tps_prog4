# Instrucciones para correr el proyecto

## Requisitos
- Node.js >= 18
- npm >= 9
- Python >= 3.10
- PostgreSQL corriendo localmente

---

## 1. Backend (FastAPI)

### 1.1. Variables y dependencias
- Crea un entorno virtual en la carpeta Backend:
  ```
  cd Backend
  python -m venv .venv
  .venv\Scripts\activate  # En Windows
  pip install -r requirements.txt
  pip install uvicorn
  ```
- Configura la variable de entorno DATABASE_URL en un archivo `.env`:
  ```
  DATABASE_URL=postgresql://postgres:1234@localhost:5432/tps_prog4
  ```
- Asegúrate de tener la base creada y migraciones aplicadas si corresponde.

### 1.2. Ejecutar el backend
  ```
  uvicorn main:app --reload
  ```
- El backend debe estar disponible en http://localhost:8000

---

## 2. Frontend (React)

### 2.1. Instalar dependencias
  ```
  cd Frontend
  npm install
  ```

### 2.2. Ejecutar la app
  ```
  npm run dev
  ```
- El frontend estará en http://localhost:5173

---

## 3. Notas
- Si tienes problemas con dependencias, elimina `node_modules` y `package-lock.json` y ejecuta `npm install` de nuevo.
- Si el backend no responde, revisa CORS y la conexión a la base de datos.
- El menú burger es visible en mobile.

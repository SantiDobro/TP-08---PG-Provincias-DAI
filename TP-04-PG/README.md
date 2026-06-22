# TP-04-PG - Node js - express - pg

## Instalación

```
npm install
```

## Configuración

Copiar `.env-template` a `.env` y completar los datos de conexión a la base de datos.

## Base de datos

Ejecutar `database/script.sql` en PostgreSQL.

## Ejecución

```
npm run dev
```

Servidor disponible en `http://localhost:3000`

## Endpoints

- GET    /api/province
- GET    /api/province/{id}
- POST   /api/province
- PUT    /api/province
- DELETE /api/province/{id}

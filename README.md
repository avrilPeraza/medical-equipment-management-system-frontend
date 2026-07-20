# Sistema de Gestión de Equipamiento Médico - MediTracker

Este repositorio contiene el frontend del Sistema de Gestión de Equipamiento Clínico-Hospitalario. La aplicación proporciona una interfaz web moderna para la administración de usuarios, equipos médicos, intervenciones, movimientos, ubicaciones y auditorías. Su objetivo es ofrecer una experiencia de uso eficiente e intuitiva, asegurando la trazabilidad de las operaciones, el control de accesos y una interacción fluida con los servicios expuestos por el backend.

## Tecnologías utilizadas

- Next.js
- Tailwind CSS
- Backend (Java)
- OAuth (Autenticación)

## Estructura del proyecto

```text
app/
├── actions/        # Server Actions para autenticación y operaciones del servidor
├── api/            # Endpoints de la API (Route Handlers)
├── components/     # Componentes específicos del directorio app
├── equipos/        # Páginas y funcionalidades del módulo de equipos
├── intervencion/   # Páginas y funcionalidades del módulo de intervenciones
├── movimiento/     # Páginas y funcionalidades del módulo de movimientos
├── ubicacion/      # Páginas y funcionalidades del módulo de ubicaciones
├── fonts/          # Configuración y carga de fuentes globales
├── schemas/        # Esquemas de validación (Zod)
├── services/       # Servicios para comunicación con la API y lógica de negocio
├── styles/         # Estilos globales y configuración visual
├── types/          # Tipos e interfaces compartidas

components/         # Componentes reutilizables compartidos por toda la aplicación

hooks/              # Hooks personalizados para encapsular y reutilizar lógica

lib/                # Utilidades, funciones auxiliares y consultas compartidas

public/             # Recursos estáticos (imágenes, íconos, fuentes, etc.)
```

## Instalación

1. Clonar el repositorio:

    ```bash
    git clone https://github.com/avrilPeraza/medical-equipment-management-system-frontend.git
    cd equipmentManagementFrontend
    ```

2. Instalar dependencias:

    ```bash
    npm install
    ```

3. Configurar variables de entorno:

    ```bash
    cp .env.example .env.local
    ```

4. Ejecutar en desarrollo:

    ```bash
    npm run dev
    ```

## Variables de entorno

El proyecto requiere configurar las siguientes variables

```bash
NEXT_PUBLIC_BACKEND_URL=

AUTH_TRUST_HOST=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

AUTH_SECRET=
```

No subir archivos .env con claves reales al repositorio.

## Funcionalidades principales

- Sitio web responsive
- Gestión de equipamiento médico
- Gestión y autenticación de usuarios
- Gestión de movimiento de equipamiento médico
- Renderizado dinámico de contenido

## Servicios externos

Este proyecto utiliza:

- Backend (Java EE)
- OAuth 2.0 (Auth)

## Mantenimiento

- Revisar dependencias periódicamente (npm audit)
- Verificar funcionamiento del formulario

## Acceso

El acceso al proyecto se gestiona mediante:

- Repositorio (GitHub)

## Autor

Avril Peraza
Equipo de Desarrollo y Testing – Licenciatura en Tecnologías de la Información, Generación 2023.

# Migración visual del frontend de Recluta Pronto

## Alcance aplicado

Se sustituyó el marco visual del área de staff por la composición de Shadcn Admin: sidebar colapsable con bandeja móvil, shell de contenido, barra superior, componentes shadcn y selector de tema claro/oscuro/sistema. La navegación conserva el acceso por rol. Se mantiene el color de marca dinámico y el logotipo configurado en el sistema; en ausencia de un nombre configurado, se muestra Recluta Pronto como texto, sin inventar una imagen de marca.

Se conservaron páginas, enlaces, permisos, consultas y operaciones existentes. No se añadieron pantallas que dependan de contratos ausentes.

## Matriz de rutas y acceso preservado

| Ruta | Vista o contrato existente | Acceso del router |
| --- | --- | --- |
| `/auth`, `/reset-password` | Autenticación, MFA y recuperación | Flujos existentes de Auth/Supabase |
| `/` | Inicio y métricas calculadas por consultas/hooks actuales | Staff; navegación para admin, HR y reclutador |
| `/jobs` | Vacantes y operaciones actuales | Staff; RLS/backend determina las operaciones |
| `/hiring` | Gestión y pipeline de candidatos | Staff protegido |
| `/candidates` | Redirección heredada a lista de contratación | Staff protegido |
| `/database` | Base de candidatos | Staff protegido; RLS/backend |
| `/assessments`, `/assessments/:id` | Evaluaciones y editor | Entrevistador bloqueado por RoleRestrictedRoute |
| `/evaluations`, `/evaluations/:id` | Evaluaciones y detalle | Staff protegido; permisos backend |
| `/analytics` | Analítica existente | Entrevistador bloqueado |
| `/settings`, `/settings/:tab` | Configuración y redirección a pestaña | Staff protegido; navegación limita a admin/HR |
| `/pipeline` | Redirección al tablero heredado | Staff protegido |
| `/calendar`, `/my-interviews` | Calendario y entrevistas propias | Staff; acceso de entrevistas verificado por hook |
| `/reports` | Reportes por vacante, reclutador, proveedor y velocidad | Entrevistador bloqueado; backend conserva alcance |
| `/features`, `/help`, `/help/:guideId` | Funciones y guías | Staff protegido |
| `/exam`, `/exam/:assessmentId` | Portal de evaluación por enlace/flujo actual | Público con controles del portal |
| `/applicant/login` | Acceso OTP de candidato | Portal existente |
| `/applicant`, `/applicant/dashboard`, `/applicant/profile` | Portal y perfil | ApplicantRoute |
| `/applicant/applications/:id`, `/applicant/applications/:id/form` | Solicitud y formulario | ApplicantRoute |
| `/applicant/jobs/:id` | Vacante para candidato | ApplicantRoute |
| `/careers`, `/careers/:id` | Vacantes públicas | Consulta y función existentes |
| `*` | Página no encontrada | Sin cambios |

Se mantienen AuthProvider, ApplicantAuthProvider, ProtectedRoute, ApplicantRoute, RoleRestrictedRoute, sesión Supabase, MFA, RLS, React Query, guard de feedback, búsqueda global, notificaciones, push, PWA y redirección de confirmación de correo.

## Cambios realizados

- Se migró el componente Sidebar de Shadcn Admin al shell actual y se mantuvo su API usada por el repositorio.
- Se incorporó el selector de tema de la referencia, traducido y persistido localmente.
- Se adaptaron los tokens de color de la referencia a las variables HSL existentes para conservar la marca dinámica del backend.
- Se mantuvieron logo y nombre de la configuración de negocio. No se copiaron cuentas, avatares, estadísticas ni contenido demo.
- Se tradujeron las etiquetas principales de navegación y algunos controles de cabecera. La traducción integral de páginas sigue pendiente.
- Chitra legado queda apagado por omisión. El widget, su acceso y llamadas solo se montan si `VITE_RITA_PREVIEW_ENABLED=true`. RITA 3 no se reactivó ni se declara probado.

## Contratos y bloqueos

Se revisaron las rutas de `src/App.tsx`, navegación, shell, hooks, páginas y tipos Supabase. El contrato visible incluye vacantes, candidatos, solicitudes, asignaciones de reclutadores, entrevistas, evaluaciones, perfiles, proveedores, reportes, notificaciones y configuración.

Los tipos Supabase no contienen `rp_job_catalog`, `rp_job_assets` ni una relación de multimedia ligada a vacantes. Tampoco exponen una tabla/servicio de mensajería. No se agregó galería, carga/aprobación de documentos por vacante, desglose comercial nuevo ni mensajería. Se mantienen las páginas de vacantes y operaciones que ya existen; no se fabrican campos. El esquema visible contiene `jobs`, `job_recruiters` y `vendors`, no se añadió una entidad ficticia de empresas.

No se consultaron servicios ni registros de producción o candidatos y no se leyeron archivos de entorno. No se modificaron Supabase, migraciones, funciones, API, workflows, infraestructura, dependencias o lockfile.

## Referencia y licencia

El checkout local disponible de Shadcn Admin está en SHA `de00d9aecf83d50a2aba9770fdf25c4811b39281`. No se encontró `RP_SHADCN_REFERENCE` en el workspace inspeccionable para confirmar que coincida con el pin solicitado. La licencia MIT original se conserva en [SHADCN-ADMIN-LICENSE.txt](./SHADCN-ADMIN-LICENSE.txt). Referencia: Shadcn Admin, copyright 2024 Sat Naing.

## Verificación

- `git diff --check`: aprobado, sin errores de whitespace.
- `npm.cmd run typecheck`: bloqueado; no hay `node_modules` y `tsc` no está instalado.
- `npm.cmd run build`: pendiente por la misma ausencia de dependencias.
- Pruebas existentes: no ejecutadas. No se afirma validación autenticada.
- No se instalaron paquetes, no se accedió a red y no se modificaron scripts ni lockfile.

La verificación local no equivale al pipeline posterior ni a pruebas contra producción.

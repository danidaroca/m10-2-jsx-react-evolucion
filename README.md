# M10.2. JSX con React — Evolución de Aplicación React

**Autor:** Daniel Daroca  
**Módulo:** Desarrollo de Interfaces (DAM2)  
**Repositorio GitHub:** [https://github.com/danidaroca/m10-2-jsx-react-evolucion](https://github.com/danidaroca/m10-2-jsx-react-evolucion)  
**Enlace en producción (Vercel):** [https://m10-2-jsx-react-evolucion.vercel.app](https://m10-2-jsx-react-evolucion.vercel.app)

## Resumen de mejoras implementadas (Tickets 01–10)

1. **Ticket 01 — Identidad Corporativa y Selector de Tema:** Selector interactivo de tema claro/oscuro en el `<header>` y pie de página (`<footer>`) con año dinámico.
2. **Ticket 02 — Validación Reactiva de Formulario (`01_SintaxisYFragmentos.jsx`):** Input controlado con `useState`, validación inmediata de longitud mínima (`role="alert"`) y saludo dinámico.
3. **Ticket 03 — Calculadora Fiscal (`02_ExpresionesYEstilos.jsx`):** Selector de IVA (21%, 10%, 4%), descuento comercial (0–50%), desglose completo con 2 decimales y total resaltado en verde mediante `style={{ ... }}`.
4. **Ticket 04 — Corrección "La Trampa del 0" (`03_RenderizadoCondicional.jsx`):** Expresión booleana segura `notificaciones > 0 && ...`, botón `"Marcar todas como leídas"` deshabilitado cuando no hay avisos y mensaje de estado vacío.
5. **Ticket 05 — Buscador y Control de Duplicados (`04_ListasYKeys.jsx`):** Prevención de módulos duplicados (sin distinguir mayúsculas/minúsculas), filtro en tiempo real por nombre o código y contador dinámico `"Mostrando X de Y módulos"`.
6. **Ticket 06 — Auditoría de Eventos y Banco XSS (`05_EventosYSeguridadXSS.jsx`):** Historial de los últimos 5 eventos con `.map()` y `key` única, botón `"Limpiar historial"` y 3 botones de payloads XSS de prueba.
7. **Ticket 07 — Buscador y Ordenación de Expedientes (`06_DemoIntegradora.jsx`):** Filtro por nombre combinable con `"Solo aprobados"`, ordenación por nota o nombre (A–Z) y estado vacío informativo.
8. **Ticket 08 — Alta Dinámica de Expedientes (`06_DemoIntegradora.jsx`):** Gestión en estado con `useState` y formulario controlado para añadir nuevos alumnos con ID único.
9. **Ticket 09 — Cuadro de Mando KPIs (`ResumenKPIs.jsx`):** Componente reutilizable que muestra Total de alumnos, Nota media del grupo y Porcentaje de aprobados sobre la lista filtrada.
10. **Ticket 10 — Persistencia y Calidad de Producción (`06_DemoIntegradora.jsx`):** Guardado automático en `localStorage`, botón `"Restablecer datos iniciales"` y build limpio con `npm run build`.

## Puesta en marcha

```bash
npm install
npm run dev
npm run build
```

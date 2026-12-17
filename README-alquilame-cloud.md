# alquilaME 1.1 — puesta en marcha

GitHub Pages sirve el frontend estático; Supabase Auth y PostgreSQL proporcionan autenticación real y persistencia remota. No hay contraseña ni datos personales en el repositorio.

1. Crear un proyecto en Supabase (https://supabase.com/dashboard).
2. SQL Editor > New query: ejecutar el contenido de `supabase/schema.sql` de esta rama. La tabla queda protegida por RLS: cada usuario autenticado sólo puede consultar o modificar su propio registro.
3. Authentication > Users > Add user: crear un usuario con tu correo real y una contraseña fuerte, confirmar automáticamente el correo si la interfaz lo permite. Desactivar registros públicos en Authentication > Sign In / Providers. La pantalla de alquilaME usa el nombre de usuario **admin**, que se traduce al correo configurado. La contraseña se comprueba en Supabase, no en el frontend. No usar contraseñas débiles en producción.
4. Copiar Project URL (https://<project-ref>.supabase.co) y Publishable key (o legacy anon key). **Nunca service_role ni secret key**.
5. Abrir la web publicada, desplegar Conexión y completar URL, clave pública y correo del administrador. Guardar conexión. Para evitar configurar cada navegador, también se pueden introducir esos tres valores en `docs/cloud-config.js`; son parámetros de conexión públicos (el correo quedará visible en el repositorio si se incluye).
6. Entrar con admin y la contraseña elegida. En el primer acceso se crea el estado vacío, o se ofrece importar los datos que ya estaban en el navegador de v1.0. También se puede importar un respaldo JSON. No se importa ninguna planilla histórica.
7. Probar alta, edición, PDF y configuración; iniciar sesión desde otro dispositivo y comprobar los mismos registros.

## Comportamiento

- Los cambios sólo se muestran como guardados después de la confirmación de PostgreSQL. Si hay un conflicto entre dispositivos, pulsar Actualizar y volver a aplicar los cambios. No hay sincronización automática en tiempo real.
- Sesión en memoria de la pestaña: al recargar hay que iniciar sesión nuevamente. El cierre de sesión descarta los datos de memoria. La configuración de conexión pública se conserva localmente; la contraseña no.
- Los respaldos JSON contienen datos personales, información bancaria y WiFi; mantenerlos privados. No subirlos al repositorio.
- Los PDF se descargan al dispositivo; no se guardan los archivos PDF en la nube, pero pueden regenerarse desde los datos remotos.
- Este MVP guarda un documento JSON por cuenta; es suficiente para un administrador y pocas propiedades. Una futura versión puede normalizar las tablas de reservas y propiedades.

## Seguridad y verificación

Comprobar que una solicitud sin sesión a la tabla sea rechazada y que una segunda cuenta no pueda leer la fila del administrador. Cambiar la contraseña en Supabase Auth. No usar cuentas compartidas si se necesita auditoría individual.

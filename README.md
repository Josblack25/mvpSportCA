# Guía de Demostración del MVP — Mercado Sport

¡Bienvenido al MVP de **Mercado Sport**, la plataforma premium líder de intermediación de equipo deportivo de segunda mano con inspección física certificada! 

Este MVP está estructurado en Next.js (App Router), Tailwind CSS y Context API. Cuenta con persistencia automática en `localStorage` y un widget flotante de simulación (**Demo Controller**) que te permite cambiar de rol de forma instantánea para demostrar el flujo operativo completo de principio a fin.

---

## 👥 Personajes y Roles Pre-Cargados

Para facilitar las presentaciones y demostraciones, el sistema cuenta con tres cuentas clave pre-configuradas en el portal de inicio de sesión:

| Personaje | Correo Electrónico | Rol | Estado Inicial | Propósito en la Demo |
| :--- | :--- | :--- | :--- | :--- |
| **Diego Rivera** | `comprador@mercadosport.com` | Comprador | Autenticado / Compras Activas | Explorar el catálogo, comprar equipo e iniciar disputas. |
| **Sofía Martínez** | `vendedor@mercadosport.com` | Vendedor | Pendiente de Verificación | Cargar documentos de identidad, publicar productos y enviar ventas a inspección. |
| **Mauricio Díaz** | `admin@mercadosport.com` | Administrador / Inspector | Panel Completo de Control | Aprobar identidades, inspeccionar estructuralmente equipos y arbitrar disputas. |

---

## 🚀 Flujo Paso a Paso para la Demostración

Sigue estos 8 pasos sencillos para realizar una demostración completa a inversionistas, clientes o socios comerciales:

### Paso 1: Exploración del Catálogo 🚴‍♂️
1. Ingresa a la página principal.
2. Navega por el **Catálogo Elite** y experimenta los filtros dinámicos (Estado físico, rangos de precio, factura o caja original).
3. Haz clic en un producto (ej. la bicicleta de ruta) para ver su ficha de detalles con su bitácora técnica de mantenimiento y lista de accesorios.

### Paso 2: Autenticación Rápida 🔑
1. Haz clic en **Ingresar** en el menú superior o en el botón "Iniciar Compra Protegida" de cualquier producto.
2. En la pantalla de login, haz clic en el botón de acceso rápido **"1. Comprador (Diego)"**.
3. El sistema cargará el perfil del comprador Diego y te redirigirá a su **Dashboard de Compras**.

### Paso 3: Simulación de Compra Segura (Stripe/SPEI) 💳
1. Regresa al catálogo y selecciona el producto que deseas comprar.
2. Haz clic en **Iniciar Compra Protegida**.
3. Se abrirá el modal de pago simulado. Selecciona **Tarjeta** (completa datos ficticios) o **SPEI** (copia la cuenta CLABE generada).
4. Presiona **Autorizar y Pagar**.
5. Los fondos ingresarán en custodia del Fideicomiso Mercado Sport. El producto cambiará su estado a `pending_seller_shipment`.

### Paso 4: Publicación e Identidad del Vendedor 📝
1. Usa el **Demo Controller** (esquina inferior derecha) y selecciona el rol de **Vendedor**.
2. Al ingresar al panel de Sofía, verás una advertencia indicando que se requiere verificar su identidad.
3. Haz clic en **Completar Verificación Oficial**:
   - Simula la carga de INE Frente, INE Reverso y Selfie con ID.
   - Ingresa su número celular y presiona **Enviar SMS**. Copia el código OTP que se muestra en la alerta del simulador y valida su teléfono.
   - Ingresa los datos bancarios para retiros (CLABE de 18 dígitos) y envía la solicitud. El estado cambiará a `pending`.
4. Ve a **Publicar Nuevo Equipo**, rellena los datos de un artículo deportivo premium de ciclismo u outdoor, carga una foto de alta fidelidad con el botón y publícalo. Verás cómo aparece de inmediato en el catálogo de Mercado Sport.

### Paso 5: Envío del Equipo a la Sede 📦
1. Aún en el panel de Sofía (Vendedor), ve a la pestaña **Mis Ventas en Fideicomiso**.
2. Verás el producto comprado por Diego con el estado `pending_seller_shipment`.
3. Haz clic en **Imprimir Guía y Enviar**.
4. Esto simula el despacho físico del equipo y su arribo a nuestros laboratorios de diagnóstico en la sede central (el estado cambia a `received_at_hq`).

### Paso 6: Inspección Estructural en Laboratorio 🔬
1. Abre el **Demo Controller** y selecciona el rol de **Administrador**.
2. Ve al menú superior y presiona **Laboratorio de Inspección Física**.
3. Selecciona el artículo en fila de espera.
4. Completa la bitácora interactiva del inspector:
   - *¿Fisuras o fatiga? ¿Número de serie cotejado? ¿Accesorios correctos?*
5. Haz clic en **Aprobar Inspección y Despachar al Comprador**. El estado cambiará de inmediato a `delivered_to_buyer` (entregado al comprador).
   - *(Opcional)*: Puedes probar a presionar **Rechazar / Declarar Desgaste Mismatch** ingresando un precio de renegociación para ver cómo se notifica al comprador sobre diferencias cosméticas.

### Paso 7: Recepción y Periodo de Pruebas ⏳
1. Cambia el rol a **Comprador** mediante el controlador de simulación.
2. Ingresa a **Mis Compras**. Verás el artículo marcado como **Entregado** y una barra indicando que la garantía de 48 horas se encuentra activa.
3. Diego tiene dos opciones:
   - **Confirmar Recepción y Liberar Fondos** (Paso 8A).
   - **Iniciar Disputa / Diferencia** (Paso 8B).

### Paso 8A: Cierre del Negocio (Liberación SPEI) 🏁
1. Si Diego hace clic en **Confirmar y Liberar Fondos**, el estado de la transacción pasará a `completed`.
2. Cambia tu rol a **Vendedor**.
3. Ve a la pestaña **Bitácora de Retiros**. Verás reflejado el retiro de fondos SPEI de la venta, con la respectiva retención de la comisión del 10% del Fideicomiso.
4. ¡El flujo operativo de la plataforma se ha completado satisfactoriamente en su totalidad!

### Paso 8B: Protección contra Defectos (Disputas) 🛡️
1. Si Diego hace clic en **Iniciar Disputa**, el Fideicomiso se congelará de inmediato para salvaguardar su dinero.
2. Cambia tu rol a **Administrador** y ve a la pestaña **Resolución de Disputas**.
3. Como administrador, lee el reporte y presiona **Reembolsar Comprador** (para regresar los fondos a Diego) o **Liberar Fondos Vendedor** (si la disputa es improcedente).

---

## 🛠️ Controles de Simulación Adicionales

En la esquina inferior derecha dispones de la consola de desarrollo:
- **Cambio de Rol Rápido**: Cambia instantáneamente de rol sin pasar por pantallas de login.
- **Restablecer Fideicomiso (Reset DB)**: Borra el almacenamiento local (`localStorage`) y restaura los productos semilla originales a su estado inicial. ¡Ideal para reiniciar tu presentación al instante!

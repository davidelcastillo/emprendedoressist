## **1\. Resumen Ejecutivo**

Punto Rosa opera bajo un modelo de negocio innovador y colaborativo, actuando como un espacio de venta físico donde múltiples emprendedores pueden exhibir y comercializar sus productos. Dado que Punto Rosa asume la responsabilidad de la atención al cliente, la venta y la recaudación financiera, surge una complejidad logística y contable significativa: la necesidad de consolidar el inventario de múltiples marcas y asegurar la correcta liquidación de fondos a cada emprendedor.  
Esta propuesta detalla el diseño y desarrollo de un Sistema de Gestión a Medida (ERP multitenant) enfocado en centralizar las operaciones de venta en caja, descentralizar la gestión de inventario hacia los propios emprendedores, y preparar el terreno para una futura expansión omnicanal mediante un módulo de E-commerce.

## **2\. Alcance**

El alcance de esta propuesta (Fase 1\) comprende el diseño, desarrollo, pruebas y puesta en producción de los Módulos de "Portal de Emprendedores" y "Punto de Venta (POS)", incluyendo la configuración de la infraestructura en la nube. Queda excluido de esta fase inicial el desarrollo del Módulo de E-Commerce (Fase 2\) y la integración con hardware físico específico no estándar (como impresoras fiscales Bluetooth o lectores de códigos de barras, a menos que operen como teclado estándar). 

## **3\. Arquitectura de la Solución**

El sistema será desarrollado bajo una arquitectura moderna web, accesible desde cualquier dispositivo, y dividido en áreas de acceso seguro según el perfil del usuario:

### 3.1. Módulo 1: Portal de Emprendedores (Inventario)

Cada emprendedor contará con credenciales únicas para gestionar exclusivamente su catálogo dentro de Punto Rosa.

1. Gestión de Catálogo: Altas, bajas y modificaciones (CRUD) de productos (Nombre,Código Único, Descripción, Cantidad).  
2. Generación de SKU Único (Anti-Colisión): El sistema generará automáticamente un código unificado en la base de datos combinando un identificador del correo del emprendedor con su código interno (ej. feriaconexx-UTL001). El emprendedor solo interactúa con su código amigable, garantizando integridad global tras bambalinas.  
3. Auditoría y Trazabilidad: Un registro (log) donde se visualizan todos los movimientos manuales de stock, accesible para el emprendedor y la administración de Punto Rosa.  
4. Notificaciones Automáticas: Alertas de stock bajo o agotado notificadas vía Email o WhatsApp al emprendedor, lo cual es crítico para piezas artesanales o de stock único.

### 3.2. Módulo 2: Punto de Venta (POS) Punto Rosa

Exclusivo para el personal de ventas del local, optimizado para velocidad y precisión en caja.

1. Control de Turnos: Registro de sesiones (login/logout) por vendedor para auditar cada transacción.  
2. Flujo de Venta Guiado:  
   1. Selección rápida del Emprendimiento (Buscador).  
   2. Selección del tipo de venta (Producto individual o "Combo" promocional).  
   3. Ingreso del código interno del emprendedor.  
   4. Asignación de cantidades y precios de venta.  
3. Multi-marca en un Ticket: Capacidad de registrar múltiples productos de distintos emprendimientos en una sola transacción unificada para el cliente final.

### 3.3. Módulo 3: E-Commerce Omnicanal (Fase 2 \- Futura )

Una vez estabilizada la operatoria física, el sistema estará preparado arquitectónicamente para exponer el inventario en internet.

1. Futuro Integración del catálogo de múltiples emprendedores en una tienda online unificada.  
2. Futuro Sincronización de stock en tiempo real entre el mostrador físico y la tienda virtual para evitar sobreventas.

## **4\. Valor Agregado y Beneficios Directos**

La implementación de este ERP transformará la operación en un ecosistema altamente escalable:

| Área de Impacto | Beneficio Inmediato |
| :---- | :---- |
| Transparencia y Confianza | Los emprendedores confían en Punto Rosa al tener visibilidad de sus productos y alertas de reposición sin intermediarios. |
| Prevención de Pérdidas | La trazabilidad de stock erradica los "ajustes invisibles" o pérdidas de mercadería no justificadas por los empleados. |
| Liquidación Financiera | El cálculo de ganancias para el reparto a cada emprendedor a fin de mes se automatiza a un simple reporte. |

## **5\. Especificaciones de la Arquitectura Tecnológica**

Para garantizar que el sistema sea extremadamente rápido, robusto y escalable, se utilizará un stack de tecnología de última generación utilizado por las principales empresas de la industria de software. La aplicación se mantendrá operativa de forma continua en la nube, eliminando la necesidad de que el local compre servidores físicos o hardware costoso.  
• Frontend y Capa de Servidor: Next.js 16 (App Router) optimizado con carga asíncrona diferida (Lazy Loading) y Skeletons de UI para tiempos de respuesta instantáneos en dispositivos móviles Android.  
• Motor de Base de Datos relacional: PostgreSQL alojado en la infraestructura dedicada de Supabase Pro.  
• Capa de Mapeo de Datos (ORM): Prisma con índices optimizados en claves foráneas para búsquedas complejas en milisegundos.  
• Alojamiento y Red de Distribución (CDN): Vercel Pro con licencias comerciales y ancho de banda empresarial garantizado.

## **6\. Cotización Económica**

Considerando el volumen de operaciones del negocio y la necesidad de un entorno de producción seguro y respaldado, la estructura financiera se divide en un pago único de configuración y un abono mensual recurrente de mantenimiento y licencias en la nube.

### 6.1. Costo de Configuración e Implementación Inicial 

Este es un pago único que cubre el desarrollo de la solución, adaptaciones de diseño de marca, migración inicial del catálogo de emprendedores y puesta en producción en la caja del local comercial.

| Concepto / Entregable | Monto (USD) |
| :---- | ----- |
| **Arquitectura y Configuración del Entorno de Producción:** Despliegue de los servicios empresariales en la nube, modelado del esquema de datos relacional y configuración de las directivas de seguridad RLS (Row Level Security) para blindaje de información. | \$60.00 |
| **Desarrollo de Módulos Core y Pruebas:** Programación del Portal de Inventario, POS móvil adaptativo para Android, lógica transaccional de stock y auditorías. Incluye suite de pruebas unitarias y de integración para asegurar que las matemáticas del negocio sean infalibles. | \$275.00 |
| **Puesta en Marcha y Capacitación:** Carga inicial de los primeros emprendimientos activos, pruebas en el mostrador del local físico y sesión de capacitación práctica al personal de ventas. | \$40.00 |
| **TOTAL DE IMPLEMENTACIÓN (PAGO ÚNICO)** | **\$375.000** |

### 6.2. Abono Mensual de Servicio y Licencias SaaS

Suscripción mensual recurrente necesaria para mantener la plataforma en línea, procesando transacciones y resguardada contra pérdidas.

| Servicio Incluido en el Abono | Monto Mensual (USD) |
| :---- | ----- |
| **Costos Directos de Infraestructura en la Nube:** • Licencia comercial e infraestructura de ejecución rápida en Vercel Pro (\$20 USD). • Base de datos PostgreSQL dedicada en Supabase Pro con copias de seguridad automatizadas diarias y retención de logs (\$25 USD). | \$45.00 |
| **Soporte Técnico Operativo y Garantía:** Resolución de dudas técnicas, soporte directo ante caídas del sistema, gestión de credenciales de nuevos emprendedores y optimizaciones periódicas de rendimiento del backend. | \$10.00 |
| **TOTAL ABONO MENSUAL RECURRENTE (SaaS)** | **\$55.00 / mes** |

## **7\. Términos y Condiciones Comerciales**

1. Moneda y Modalidad de Pago: Los valores expresados en este documento están fijados en Dólares Estadounidenses (USD) para preservar el valor de la propuesta de ingeniería. Las liquidaciones efectivas se realizarán en Pesos Argentinos (ARS), aplicando el tipo de cambio financiero libre (Dólar MEP / Blue de referencia) correspondiente al día hábil exacto de efectuarse el pago.  
2. Esquema de Pago del Setup: El pago único de desarrollo se podrá realizar de 1 a 3 cuotas, esto queda a acordar con el local.  
3. Facturación del Abono Recurrente: El abono de \$55 USD mensuales comenzará a devengarse a partir del primer día del mes siguiente a la puesta en marcha en el local.   
4. Propiedad Intelectual y Escalabilidad: El software es provisto bajo la modalidad de licenciamiento SaaS. La propiedad intelectual del código fuente base pertenece al desarrollador, otorgando a Punto Rosa una licencia de uso exclusiva, perpetua e intransferible para su local. El backend queda estructurado arquitectónicamente para permitir futuras ampliaciones (como el módulo de e-commerce o la apertura de nuevas sucursales físicas).  
5. Continuidad del Servicio: Las copias de seguridad diarias automatizadas garantizan que, en caso de fallos catastróficos del hardware físico del local (pérdida o rotura del teléfono/tablet de caja), la administración puede abrir el sistema desde cualquier otro dispositivo con internet y continuar vendiendo en menos de 5 minutos sin pérdida de datos históricos de dinero o stock.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
David Leonel Del Castillo Chavarría  
Consultor y Desarrollador de Software ERP  
Salta, Argentina


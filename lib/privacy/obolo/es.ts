import type { OboloPrivacyPolicy } from "../obolo-policy";

export const policy: OboloPrivacyPolicy = {
  title: "Política de privacidad de Obolo",
  description: "Cómo guarda Obolo tus datos en el Mac y el iPhone, lee los correos y archivos que importas, usa la sincronización opcional con iCloud y solicita logotipos y tipos de cambio.",
  intro: [
    "Obolo es una app de Anguria Studio para gestionar suscripciones en el Mac y el iPhone. Tu biblioteca se crea en tu dispositivo. Obolo no requiere una cuenta de Obolo ni envía datos de análisis o informes de fallos a Anguria Studio. Anguria Studio no usa los datos de Obolo para publicidad ni seguimiento y no los vende.",
  ],
  sections: {
    "on-your-mac": {
      heading: "En tu Mac",
      blocks: [
        "Obolo guarda las suscripciones y categorías que introduces o importas, junto con sus precios, fechas de renovación, notas, enlaces y etiquetas de los métodos de pago. También guarda las imágenes de los logotipos, los tipos de cambio y las preferencias. Lleva un registro de la información que introduces sin conectarse a cuentas de pago ni procesar pagos.",
        { kind: "p", runs: [
          "Obolo programa notificaciones de renovación en tu Mac. Pueden mostrar el nombre de la suscripción y el importe. Cuando ejecutas ",
          { kind: "strong", text: "Show Next Renewal" },
          " en Atajos, Obolo devuelve a tu atajo el nombre, la fecha de renovación y el importe.",
        ] },
        { kind: "p", runs: [
          "Activa ",
          { kind: "strong", text: "Add payments to a calendar" },
          " en ",
          { kind: "strong", text: "Settings → Reminders" },
          " para añadir los eventos de renovación al calendario que elijas. Obolo solicita acceso total a Calendario para poder actualizar y eliminar más adelante los eventos que ha creado. Los eventos incluyen el nombre de la suscripción, el importe y la moneda, las fechas, la frecuencia de repetición, las notas y los avisos que configures. Tu proveedor de calendario y las personas con las que lo compartes pueden ver esos detalles aunque la sincronización de Obolo con iCloud esté desactivada. Usa ",
          { kind: "strong", text: "Remove calendar reminders" },
          " en el mismo panel para eliminar los eventos de Obolo y desactivar la sincronización con el calendario. También puedes gestionar los permisos del calendario y de las notificaciones en Ajustes del Sistema de macOS.",
        ] },
        { kind: "p", runs: [
          "Obolo lee los archivos CSV y las copias de seguridad que eliges en tu Mac. En ",
          { kind: "strong", text: "Settings → Data" },
          " puedes exportar un CSV o guardar una copia de seguridad en formato JSON en la ubicación que elijas. La copia de seguridad en JSON no incluye las imágenes de los logotipos. Las exportaciones y copias de seguridad son copias independientes que puedes gestionar en el Finder.",
        ] },
      ],
    },
    "email-and-file-import": {
      heading: "Importación de correos y archivos",
      blocks: [
        { kind: "p", runs: [
          "Cuando inicias un análisis del correo en el Mac o el iPhone, Obolo se conecta a tu proveedor de correo mediante IMAP en modo de solo lectura. La configuración de la cuenta puede usar el DNS para encontrar tu servidor de correo. Si eliges recordar una cuenta, Obolo guarda sus datos de inicio de sesión en el Llavero de ese dispositivo. En el Mac, puedes eliminar una cuenta en ",
          { kind: "strong", text: "Settings → Data" },
          ". En el iPhone, puedes eliminarla en la pantalla ",
          { kind: "strong", text: "Import" },
          ".",
        ] },
        { kind: "p", runs: [
          "Obolo analiza mensajes, archivos PDF, extractos y capturas de pantalla en el dispositivo donde los importas, con Apple Intelligence cuando está disponible. Guarda los resultados del último análisis en ese dispositivo. Pueden incluir datos del remitente y de la cuenta, asuntos de los mensajes, fragmentos breves, fechas, importes y nombres de archivo. Obolo no incluye en los resultados los mensajes completos ni los documentos de origen. En el Mac, ",
          { kind: "strong", text: "Settings → Data → Last scan → Clear" },
          " elimina los resultados guardados. En el iPhone, un nuevo análisis del correo sustituye los resultados anteriores del correo y eliminar la app borra todos los resultados guardados. Al borrar o sustituir los resultados, se conservan las suscripciones que ya hayas añadido.",
        ] },
      ],
    },
    "icloud-sync": {
      heading: "Sincronización opcional con iCloud",
      blocks: [
        { kind: "p", runs: [
          { kind: "strong", text: "Sync with iCloud" },
          " está desactivada inicialmente en cada dispositivo. Selecciona ",
          { kind: "strong", text: "Turn on" },
          " en la pantalla Home vacía o usa ",
          { kind: "strong", text: "Settings → Data" },
          " en el Mac o ",
          { kind: "strong", text: "Settings → Sync with iCloud" },
          " en el iPhone. La sincronización usa la misma cuenta de Apple en cada dispositivo. Antes de la primera fusión de datos, Obolo crea una copia de seguridad local. Si ambas bibliotecas contienen suscripciones, Obolo muestra los cambios propuestos. Selecciona ",
          { kind: "strong", text: "Continue" },
          " para aplicarlos o ",
          { kind: "strong", text: "Cancel" },
          " para desactivar la sincronización en este dispositivo.",
        ] },
        "Obolo usa CloudKit de Apple para guardar estos datos en tu base de datos privada de iCloud:",
        { kind: "ul", items: [
          "Datos de las suscripciones, incluidos los precios y su historial, los detalles de las renovaciones y los recordatorios, las etiquetas de los métodos de pago, las notas y los enlaces",
          "Categorías e imágenes de los logotipos de las suscripciones, incluidas las que elijas",
          "Tipos de cambio introducidos manualmente, moneda base y antelación predeterminada de los recordatorios",
        ] },
        { kind: "p", runs: [
          "Obolo también usa un identificador de la cuenta de iCloud en tu dispositivo para detectar cambios de cuenta. La sincronización de Obolo con iCloud no incluye la apariencia, los ajustes de inicio, la hora de las notificaciones, el calendario elegido, el ajuste ",
          { kind: "strong", text: "Fetch logos" },
          ", los tipos de cambio automáticos, las variantes oscuras de los logotipos ni los archivos de copia de seguridad. Anguria Studio no puede ver los registros de tu base de datos privada. Apple gestiona el almacenamiento de iCloud de acuerdo con su ",
          { kind: "link", text: "política de privacidad", href: "https://www.apple.com/legal/privacy/" },
          ".",
        ] },
        { kind: "p", runs: [
          "Al desactivar ",
          { kind: "strong", text: "Sync with iCloud" },
          ", Obolo deja de sincronizarse en ese dispositivo. Tu biblioteca local y los registros que ya estén en iCloud se conservan. Los demás dispositivos con la sincronización activada pueden seguir sincronizándose. Si vuelves a activarla, Obolo puede combinar los registros conservados en iCloud con tu biblioteca local.",
        ] },
      ],
    },
    "network-requests": {
      heading: "Solicitudes de logotipos y tipos de cambio",
      blocks: [
        { kind: "p", runs: [
          { kind: "strong", text: "Iconos de sitios web." },
          " Obolo parte de la página de inicio del dominio indicado en el campo Website de la suscripción. En el Mac, si ese campo está vacío, usa el nombre de host del enlace de gestión. Sigue las redirecciones, busca enlaces a iconos en la página y prueba rutas habituales como ",
          { kind: "code", text: "/favicon.ico" },
          ". El sitio web puede dirigir a Obolo a otro host, como su red de distribución de contenidos. Esos hosts pueden ver tu dirección IP, la dirección solicitada y las cabeceras estándar de la solicitud. Obolo envía las solicitudes directamente desde tu dispositivo y sin cookies. Anguria Studio no recibe ninguna copia de tus solicitudes de iconos. Obolo lee la página y los archivos de iconos sin ejecutar los scripts del sitio.",
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Obtención de logotipos." },
          " Obolo solo solicita logotipos cuando ",
          { kind: "strong", text: "Fetch logos from websites" },
          " está activada. La encontrarás en ",
          { kind: "strong", text: "Settings → General" },
          " en el Mac o en ",
          { kind: "strong", text: "Settings → Import & export" },
          " en el iPhone. En la edición del Mac App Store y en las bibliotecas nuevas del iPhone, este ajuste está desactivado inicialmente. En las bibliotecas del iPhone que ya contienen suscripciones y en las ediciones de GitHub y Homebrew, está activado inicialmente. También puedes permitir las solicitudes de logotipos en la pantalla Home vacía o en el selector de icono de una suscripción. Al activarlo, Obolo obtiene los logotipos que faltan en toda tu biblioteca. El ajuste se aplica a un solo dispositivo y no se incluye en la sincronización con iCloud ni en las copias de seguridad en JSON. Al desactivarlo, ese dispositivo deja de enviar nuevas solicitudes de logotipos, incluidas las del catálogo y la importación. Las solicitudes ya enviadas pueden completarse. Los logotipos ya descargados se conservan y las suscripciones sin logotipo muestran su inicial.",
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Iconos del catálogo." },
          " En el iPhone y en la edición directa para Mac de GitHub o Homebrew, abrir New Subscription o Import puede iniciar en segundo plano la descarga de los logotipos del catálogo público de servicios, aunque canceles. La lista no depende de tu correo, tus archivos ni tu biblioteca. En el iPhone, ",
          { kind: "strong", text: "Fetch logos from websites" },
          " controla estas descargas. La edición directa para Mac también tiene una opción independiente, ",
          { kind: "strong", text: "Settings → General → Prefetch catalog logos" },
          ". La edición del Mac App Store no realiza estas descargas.",
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Resultados de la importación." },
          " En el iPhone, cuando ",
          { kind: "strong", text: "Fetch logos from websites" },
          " está activada, Import puede contactar con los sitios web de los comercios sugeridos y de los proveedores de correo antes de que añadas una suscripción. Estas solicitudes pueden revelar qué servicios aparecieron en un análisis. Para evitarlas en el iPhone, desactiva ",
          { kind: "strong", text: "Fetch logos from websites" },
          " antes de abrir Import. La edición directa para Mac tiene una opción independiente, ",
          { kind: "strong", text: "Settings → General → Fetch logos for import results" },
          ", desactivada inicialmente. Si la búsqueda con Google está activada en esa edición, también se aplica a las solicitudes del catálogo y la importación. En Import, la edición del Mac App Store usa los logotipos guardados en caché. En el iPhone, Obolo nunca recurre a Google.",
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Iconos de la biblioteca." },
          " Cuando ",
          { kind: "strong", text: "Fetch logos" },
          " está activada, Obolo puede obtener un logotipo al guardar una suscripción en modo logotipo fuera de Import, usar ",
          { kind: "strong", text: "Fetch logos" },
          " o dejar seleccionada la opción ",
          { kind: "strong", text: "Fetch logos after import" },
          " en las importaciones de CSV. Si el logotipo ya existe o acaba de sincronizarse, Obolo también puede buscar una variante oscura en el sitio. Un nombre de host puede incluir un subdominio específico de tu organización. Los sitios que reciben estas solicitudes aplican sus propias políticas de privacidad y pueden conservar registros del servidor. Para evitar búsquedas basadas en una suscripción, deja vacíos el campo del sitio web y el enlace de gestión, y mantén desactivadas las búsquedas automáticas durante la importación.",
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Búsqueda de iconos con Google en la edición de descarga directa." },
          " Si el icono del sitio no existe o es pequeño, la edición de descarga directa también puede enviar a Google el dominio del servicio y el tamaño de icono solicitado. Google recibe los datos habituales de conexión, incluida tu dirección IP. Esta opción de búsqueda alternativa está activada de forma predeterminada. Puedes cambiarla incluso cuando la obtención de logotipos está desactivada. Desactívala en ",
          { kind: "strong", text: "Settings → General → Look up missing logos with Google" },
          " para usar solo los iconos de los sitios web. La edición del Mac App Store usa la búsqueda en sitios web descrita anteriormente y no recurre a Google. ",
          { kind: "link", text: "Política de privacidad de Google", href: "https://policies.google.com/privacy" },
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Tipos de cambio." },
          " Las actualizaciones automáticas de los tipos de cambio están activadas de forma predeterminada. Cuando Obolo necesita un tipo de cambio, envía a Frankfurter los códigos de la moneda base y de la moneda de destino. El servicio afirma que no conserva registros de direcciones IP ni de URL solicitadas. Desactiva ",
          { kind: "strong", text: "Update rates automatically" },
          " en ",
          { kind: "strong", text: "Settings → Currencies" },
          " para detener las solicitudes. Puedes introducir los tipos de cambio manualmente. ",
          { kind: "link", text: "Información de privacidad de Frankfurter", href: "https://frankfurter.dev/#faq" },
        ] },
      ],
    },
    "retention-and-deletion": {
      heading: "Conservación y eliminación",
      blocks: [
        { kind: "p", runs: [
          "Puedes eliminar suscripciones individuales en Obolo. Con la sincronización con iCloud activada, los cambios y las eliminaciones se sincronizan cuando tu Mac se conecta. La opción ",
          { kind: "strong", text: "Settings → Data → Stored at" },
          " muestra en el Finder la ubicación de la biblioteca local y de sus archivos asociados. Cierra Obolo antes de eliminar esos datos locales. Las copias de seguridad y las copias que hayas exportado o guardado por separado se conservan hasta que las elimines.",
        ] },
        { kind: "p", runs: [
          "Eliminar la app o desactivar la sincronización conserva la copia de iCloud. Para comprobar si macOS permite eliminar los datos de Obolo de iCloud, abre ",
          { kind: "strong", text: "Ajustes del Sistema" },
          ", haz clic en tu nombre y después en ",
          { kind: "strong", text: "iCloud → Gestionar" },
          ". Guarda las copias que quieras conservar y desactiva la sincronización en tus Mac antes de eliminar los datos de iCloud. Apple explica las opciones en ",
          { kind: "link", text: "Gestionar el almacenamiento de iCloud en el Mac", href: "https://support.apple.com/guide/mac-help/manage-icloud-storage-mh36833/mac" },
          ".",
        ] },
      ],
    },
    "contact": {
      heading: "Actualizaciones de la app y contacto",
      blocks: [
        { kind: "p", runs: [
          "Apple gestiona las actualizaciones de la edición del Mac App Store. La edición de descarga directa contacta con GitHub para buscar y descargar actualizaciones. GitHub recibe los datos habituales de la solicitud, como la dirección IP. Puedes desactivar la búsqueda automática de actualizaciones en ",
          { kind: "strong", text: "Settings → Updates" },
          ". ",
          { kind: "link", text: "Declaración de privacidad de GitHub", href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" },
        ] },
        { kind: "p", runs: [
          "Para solicitudes relacionadas con la privacidad o la eliminación de datos, escribe a Anguria Studio a ",
          { kind: "email" },
          ". Usamos la información que decidas enviarnos para gestionar tu solicitud.",
        ] },
      ],
    },
  },
};

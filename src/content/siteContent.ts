/**
 * ARCHIVO CENTRAL DE TEXTOS DE GOOSS
 * Editá cualquier título, descripción, precio, enlace o pregunta desde acá
 * sin tener que tocar el diseño ni los componentes.
 */

export const SITE_LINKS = {
  escuelas: 'https://escuelas.geooss.com.ar',
  profesionales: 'https://profesionales.geooss.com.ar',
  soporteEmail: 'soporte@geooss.com.ar',
  consultaGestionMailto:
    'mailto:soporte@geooss.com.ar?subject=Consulta%20Servicio%20de%20Facturaci%C3%B3n%20y%20Gesti%C3%B3n%20Geooss',
};

export const HERO_CONTENT = {
  kicker: 'Obras sociales para escuelas y profesionales',
  title: 'Ordená tus obras sociales sin perder tardes armando presupuestos y planillas',
  subtitle:
    'Geooss ya viene listo para usar, sin renegar: tenés al día los datos y vencimientos de cada alumno o paciente, completás las casillas del presupuesto en dos minutos (o sumás tu propio modelo si preferís) e imprimís las planillas del año de una sola vez.',
  ctaEscuelas: 'Ingresar a Escuelas',
  ctaProfesionales: 'Ingresar a Profesionales',
  highlights: [
    'Listo para usar, completando casillas',
    'Planillas a 10 y 12 meses',
    'Opción de delegar facturación y carga',
  ],
};

export const SHARED_FEATURES = {
  kicker: 'Qué resolvés con Geooss',
  title: 'Menos trabajo repetitivo, más tiempo para trabajar tranquilo',
  description:
    'Se terminaron los Excel desparramados, los presupuestos copiados a mano y las planillas armadas a las apuradas. Todo queda prolijo para que presentar cada mes sea mucho más liviano.',
  items: [
    {
      number: '01',
      title: 'Todos los datos de cada alumno o paciente en un solo lugar',
      description:
        'Tenés cargados en una sola ficha los datos clave, estados y vencimientos (CUD, órdenes, credencial, obra social, escuela/grado o días, horarios y sesiones mensuales), sin revolver mails, chats ni planillas sueltas.',
    },
    {
      number: '02',
      title: 'Presupuestos listos para completar casillas, sin renegar',
      description:
        'Los formatos por obra social ya vienen preparados para que solo completes los datos y los descargues. Y si tu institución o tu consultorio ya usa un modelo propio, también lo podés sumar o ajustar cuando quieras.',
    },
    {
      number: '03',
      title: 'Planillas de asistencia listas para imprimir',
      description:
        'Sacás las planillas de a una o todas juntas (a 10 meses para escuelas y a 12 meses para profesionales), con los feriados de GBA ya marcados y fáciles de editar según tu provincia.',
    },
    {
      number: '04',
      title: 'Cada cual en su espacio, y opción de delegar el mes a mes',
      description:
        'Escuelas y profesionales entran por separado y nadie ve los datos del otro. Y si preferís sacarte de encima la carga administrativa, también podés sumar nuestro servicio de facturación y gestión.',
    },
  ],
};

export const PROFILES_CONTENT = {
  kicker: 'Dos espacios pensados para tu día a día',
  title: 'Un lugar para instituciones y otro para consultorios',
  description:
    'En una institución no se llenan los mismos formularios ni se trabaja con el mismo calendario que en un consultorio. Por eso cada perfil tiene su propio ingreso, con lo que de verdad necesita.',
  escuelas: {
    domain: 'escuelas.geooss.com.ar',
    tag: 'Planillas · 10 meses',
    title: 'Para Escuelas e Instituciones',
    lead:
      'Pensado para la administración de centros educativos, instituciones especiales u hogares de día que necesitan tener los legajos al día, sin vencimientos pasados ni datos sueltos.',
    features: [
      'Legajo por alumno con obra social, CUD, órdenes y aviso de vencimientos.',
      'Datos de escuela común o especial, dirección, sala o grado y nivel de escolaridad.',
      'Accesos para dirección, administración y secretaría trabajando sobre la misma base.',
      'Presupuestos listos para completar casillas rápido, con opción de usar o ajustar tu propio modelo.',
      'Planillas de asistencia a 10 meses (de a una o todas juntas) con calendario de GBA editable por jurisdicción.',
    ],
    cta: 'Ingresar a Escuelas',
  },
  profesionales: {
    domain: 'profesionales.geooss.com.ar',
    tag: 'Planillas · 12 meses',
    title: 'Para Profesionales Independientes',
    lead:
      'Hecho para cuando atendés todo el día y querés tener pacientes, vencimientos, horarios, evoluciones, informes y planillas resueltos sin llevarte trabajo de más a casa.',
    features: [
      'Ficha de cada paciente con datos clave, obra social, vencimientos al día, días y horarios de atención y sesiones mensuales.',
      'Presupuestos preparados para completar casillas rápido, o con tu propio modelo ajustable si preferís.',
      'Registro evolutivo con notas cortas durante el período + borrador de informe semestral armado con IA.',
      'Planillas de asistencia a 12 meses listas para imprimir (de a una o todas juntas) con calendario de GBA ajustable a tu provincia.',
    ],
    cta: 'Ingresar a Profesionales',
  },
};

export interface PlanTier {
  id: string;
  profileLabel: string;
  badgeText?: string;
  name: string;
  description: string;
  monthlyPrice: string;
  annualPrice: string;
  monthlyNote: string;
  annualNote: string;
  ctaLabel: string;
  ctaHref: string;
  isExternal: boolean;
  variant: 'primary' | 'secondary' | 'service';
  features: string[];
}

export const PRICING_CONTENT = {
  kicker: 'Suscripciones y servicios',
  title: 'Elegí tu plan o dejá la parte administrativa en nuestras manos',
  description:
    'Te suscribís al espacio que va con tu trabajo y empezás a usarlo en el día. Y si preferís que nos ocupemos de facturar y presentar todo por vos, también tenés esa opción.',
  footnote:
    'Precios de referencia en pesos argentinos. Pagás con Mercado Pago o transferencia y te das de baja cuando quieras, sin ataduras ni letra chica.',
  plans: [
    {
      id: 'profesional',
      profileLabel: 'profesionales.geooss.com.ar',
      name: 'Plan Profesional',
      description:
        'Para cuando atendés todo el día y no querés perder la tarde armando presupuestos ni planillas a mano.',
      monthlyPrice: '$ 18.900',
      annualPrice: '$ 15.750',
      monthlyNote: 'Abono mensual · Te das de baja cuando quieras',
      annualNote: 'Abono anual · 2 meses bonificados',
      ctaLabel: 'Empezar en Profesionales',
      ctaHref: SITE_LINKS.profesionales,
      isExternal: true,
      variant: 'secondary',
      features: [
        'Ficha de cada paciente con datos clave, vencimientos al día, días, horarios y sesiones del mes.',
        'Presupuestos listos para completar casillas rápido (o con tu propio modelo ajustable cuando lo necesites).',
        'Registro evolutivo con notas del período + borrador de informe semestral armado con IA.',
        'Planillas de asistencia a 12 meses (individuales o masivas) con feriados editables según tu provincia.',
        'Espacio privado e independiente solo para vos.',
      ],
    },
    {
      id: 'institucion',
      profileLabel: 'escuelas.geooss.com.ar',
      badgeText: 'Para equipos institucionales',
      name: 'Plan Escuela / Institución',
      description:
        'Para centros educativos, instituciones especiales u hogares de día que quieren tener los datos y el ciclo ordenados de verdad.',
      monthlyPrice: '$ 49.900',
      annualPrice: '$ 41.580',
      monthlyNote: 'Abono mensual · Te das de baja cuando quieras',
      annualNote: 'Abono anual · 2 meses bonificados',
      ctaLabel: 'Empezar en Escuelas',
      ctaHref: SITE_LINKS.escuelas,
      isExternal: true,
      variant: 'primary',
      features: [
        'Accesos para el equipo (dirección, administración y secretaría) trabajando sobre la misma base.',
        'Ficha ordenada con datos de escuela común o especial, dirección, grado o sala, nivel, obra social y control de vencimientos.',
        'Presupuestos listos para completar casillas o con tu propio modelo editable.',
        'Planillas de asistencia a 10 meses (individuales o masivas) con calendario de GBA editable por jurisdicción.',
      ],
    },
    {
      id: 'gestion-facturacion',
      profileLabel: 'Servicio mensual opcional',
      name: 'Facturación y Gestión',
      description:
        'Si ya tenés bastante con el laburo diario y preferís que nos encarguemos nosotros mes a mes.',
      monthlyPrice: 'A consultar',
      annualPrice: 'A consultar',
      monthlyNote: 'Para instituciones y profesionales · Según volumen',
      annualNote: 'Para instituciones y profesionales · Según volumen',
      ctaLabel: 'Consultar este servicio',
      ctaHref: SITE_LINKS.consultaGestionMailto,
      isExternal: false,
      variant: 'service',
      features: [
        'Emisión mensual de facturas y armado de planillas de asistencia.',
        'Carga en portales de obras sociales o envío por mail según pida cada una.',
        'Ayuda con los presupuestos y presentaciones ordenadas para evitar rechazos por formato.',
        'Contacto directo por WhatsApp o mail cuando necesitás resolver algo con una obra social.',
      ],
    },
  ] as PlanTier[],
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'presupuestos-casillas',
    question: '¿Tengo que configurar plantillas o etiquetas difíciles para empezar?',
    answer:
      'Para nada. Geooss ya trae los presupuestos armados por obra social para que solo completes las casillas con los datos y los descargues en minutos. Si más adelante querés usar o ajustar un modelo propio de tu institución o consultorio, también podés hacerlo sin problema.',
  },
  {
    id: 'datos-ficha-afiliado',
    question: '¿Qué datos y controles puedo llevar en la ficha de cada alumno o paciente?',
    answer:
      'Tenés toda la información clave ordenada en un solo lugar, sin andar revolviendo chats ni planillas sueltas: datos personales, obra social, estado y fecha de vencimiento de CUD, orden médica y credencial, escuela, sala o grado (o días, horarios y sesiones mensuales en consultorio) y los presupuestos que vas generando.',
  },
  {
    id: 'evolucion-informe',
    question: '¿Cómo funciona el registro evolutivo y el informe semestral en Profesionales?',
    answer:
      'Durante el período autorizado vas anotando en pocas líneas cómo viene trabajando el paciente. Cuando toca entregar el informe semestral, la IA junta esas notas reales y te arma un borrador prolijo y claro para que lo revises, le des tu toque y lo firmes.',
  },
  {
    id: 'escuela-usuarios',
    question: '¿Cómo se organiza una escuela o institución? ¿Puede entrar más de una persona?',
    answer:
      'Sí. La institución tiene un solo espacio donde están todas las fichas y vencimientos, y adentro podés dar acceso a dirección, administración o secretaría según lo que haga cada uno. Todo queda ordenado en el mismo lugar y nunca se cruza con otras instituciones ni con cuentas de profesionales.',
  },
  {
    id: 'servicio-facturacion',
    question: '¿Qué incluye el servicio de Facturación y Gestión si prefiero delegarlo?',
    answer:
      'Nos ocupamos del circuito de todos los meses: emitimos facturas y planillas de asistencia, subimos todo a los portales de las obras sociales o lo mandamos por mail según corresponda, te ayudamos con los presupuestos y te respondemos directo por WhatsApp o mail si surge algún ida y vuelta.',
  },
  {
    id: 'planillas-calendario',
    question: '¿Cómo salen las planillas a 10 y 12 meses y cómo se cambian los feriados?',
    answer:
      'Las podés imprimir de a una o sacar todas juntas en bloque: a 10 meses para Escuelas y a 12 meses para Profesionales. Vienen con el calendario de feriados de GBA cargado, pero podés sumar o sacar fechas en segundos según tu provincia, localidad o calendario escolar.',
  },
];

export const CLOSING_CTA = {
  kicker: 'Cuando quieras arrancar',
  title: 'Elegí tu espacio y sacate de encima el trabajo repetitivo de fin de mes',
  description:
    'Entrá al perfil que va con tu trabajo o escribinos si preferís que nos encarguemos de la facturación y las cargas.',
};

export const FOOTER_CONTENT = {
  description:
    'Pensado para que centros educativos, instituciones y profesionales independientes ordenen fichas, vencimientos, presupuestos y planillas de obras sociales sin renegar.',
  supportLead:
    '¿Querés activar tu cuenta, preguntar por el servicio de facturación o sacarte una duda? Escribinos a',
  copyright: '© 2026 Geooss (geooss.com.ar). Todos los derechos reservados.',
};

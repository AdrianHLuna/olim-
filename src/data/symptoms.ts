import type { Symptom } from "@/types/schema";

export const symptoms: Symptom[] = [
  {
    id: "sy-lineas-expresion",
    slug: "lineas-expresion-arrugas",
    name: "Líneas de Expresión y Arrugas",
    colloquialNames: ["Patas de gallo", "Líneas de marioneta", "Surco nasogeniano", "Jowls"],
    description:
      "Las líneas de expresión aparecen con los gestos repetidos del rostro (sonreír, fruncir el ceño, entrecerrar los ojos) y, con el tiempo, pueden volverse visibles incluso con el rostro en reposo.",
    causes: ["Contracción repetida de los músculos faciales", "Pérdida de colágeno y elastina", "Exposición solar acumulada"],
    alarmSigns: [
      "Asimetría facial súbita o de aparición reciente",
      "Debilidad muscular en un solo lado del rostro",
      "Aparición repentina junto con dolor o alteración de la sensibilidad",
    ],
    whyConsult:
      "La mayoría de las líneas de expresión son un cambio estético progresivo y esperado, pero una asimetría o debilidad facial de aparición súbita requiere valoración médica general antes que un tratamiento estético.",
    faqs: [
      { question: "¿A qué edad empiezan a notarse?", answer: "Varía mucho según la genética y la gestualidad de cada persona; algunas las notan desde los 20 años en zonas de mucho movimiento como el entrecejo." },
      { question: "¿El maquillaje las disimula bien?", answer: "Puede atenuarlas visualmente, pero no trata la causa; el tratamiento médico actúa sobre el músculo o la piel, no solo sobre la apariencia superficial." },
    ],
    relatedConditions: ["d-cronoenvejecimiento", "d-arrugas", "d-envejecimiento-periocular", "d-envejecimiento-perioral"],
    image: "/images/symptoms/lineas-expresion-arrugas.jpeg",
    seo: {
      title: "Líneas de Expresión: Causas y Tratamiento",
      description: "Qué causa las líneas de expresión y arrugas dinámicas, y cómo tratarlas en Olimé Advanced Beauty Lab, Ciudad de México.",
      keywords: ["líneas de expresión", "patas de gallo", "arrugas"],
    },
  },
  {
    id: "sy-flacidez-facial",
    slug: "flacidez-facial-perdida-firmeza",
    name: "Flacidez Facial y Pérdida de Firmeza",
    description: "Sensación de que la piel del rostro ya no se siente tensa ni firme al tacto, con menor definición de los contornos faciales.",
    causes: ["Disminución de colágeno y elastina", "Pérdida de volumen graso de soporte", "Exposición solar acumulada"],
    alarmSigns: [
      "Flacidez de aparición muy rápida en días o semanas",
      "Acompañada de pérdida de peso no buscada",
      "Asociada a cambios hormonales sin diagnosticar",
    ],
    whyConsult:
      "La flacidez gradual relacionada con la edad es esperable y tratable con medicina estética; una flacidez de instalación muy rápida merece descartar primero una causa médica general.",
    faqs: [
      { question: "¿La flacidez se puede revertir sin cirugía?", answer: "En muchos casos sí, con tratamientos como HIFU, hilos tensores o bioestimuladores de colágeno, dependiendo del grado y la zona." },
      { question: "¿El ejercicio facial ayuda?", answer: "Puede tonificar la musculatura superficial, pero no sustituye tratamientos médicos dirigidos a la calidad y tensión de la piel." },
    ],
    relatedConditions: ["d-cronoenvejecimiento", "d-arrugas", "d-laxitud-facial", "d-perdida-volumen-facial", "d-elastosis-solar"],
    image: "/images/symptoms/flacidez-facial-perdida-firmeza.jpeg",
    seo: {
      title: "Flacidez Facial: Causas y Tratamiento Sin Cirugía",
      description: "Qué causa la pérdida de firmeza del rostro y cómo tratarla con HIFU, hilos tensores y bioestimuladores en Olimé Advanced Beauty Lab.",
      keywords: ["flacidez facial", "pérdida de firmeza", "piel caída"],
    },
  },
  {
    id: "sy-ojeras-oscuras",
    slug: "ojeras-oscuras-pigmentadas",
    name: "Ojeras Oscuras o Pigmentadas",
    colloquialNames: ["Bolsas en los ojos"],
    description: "Coloración oscura o azulada bajo los ojos que da aspecto de cansancio, incluso después de dormir bien.",
    causes: ["Piel delgada del párpado inferior", "Mayor visibilidad de los vasos sanguíneos", "Predisposición genética"],
    alarmSigns: [
      "Hinchazón súbita y dolorosa junto con la ojera",
      "Cambio de color unilateral abrupto",
      "Asociada a fiebre o malestar general",
    ],
    whyConsult:
      "La mayoría de las ojeras son un rasgo genético o de cansancio acumulado, tratable estéticamente; una hinchazón dolorosa y súbita requiere descartar primero una causa infecciosa o inflamatoria.",
    faqs: [
      { question: "¿Dormir más las quita por completo?", answer: "Puede mejorarlas si el componente es solo de cansancio, pero si hay un componente vascular o estructural de fondo, dormir mejor no las elimina." },
      { question: "¿Qué tratamiento es más efectivo?", answer: "El relleno dirigido con ácido hialurónico suele dar los resultados más notorios cuando hay un componente estructural o vascular marcado." },
    ],
    relatedConditions: ["d-ojeras-vasculares", "d-ojeras-pigmentarias"],
    image: "/images/symptoms/ojeras-oscuras-pigmentadas.jpeg",
    seo: {
      title: "Ojeras Oscuras: Causas y Tratamiento",
      description: "Por qué aparecen las ojeras oscuras o pigmentadas y cómo tratarlas en Olimé Advanced Beauty Lab, Ciudad de México.",
      keywords: ["ojeras oscuras", "ojeras moradas", "bolsas en los ojos"],
    },
  },
  {
    id: "sy-hundimiento-ojeras",
    slug: "hundimiento-ojeras",
    name: "Hundimiento de Ojeras",
    colloquialNames: ["Ojeras hundidas", "Surco bajo el ojo"],
    description: "Un surco o hueco visible bajo el ojo que proyecta una sombra, dando aspecto de ojera profunda independientemente del tono de piel.",
    causes: ["Pérdida de grasa orbitaria con la edad", "Reabsorción ósea del reborde orbitario", "Delgadez facial marcada"],
    alarmSigns: ["Hundimiento asociado a dolor ocular", "Cambios súbitos en la visión", "Hinchazón acompañante que no mejora"],
    whyConsult:
      "El hundimiento gradual relacionado con la pérdida de volumen es un hallazgo estético tratable; cualquier cambio visual o dolor ocular asociado debe valorarse primero por un oftalmólogo.",
    faqs: [
      { question: "¿Se corrige con relleno de ácido hialurónico?", answer: "Sí, es el tratamiento de elección para difuminar la sombra del surco y restituir el volumen perdido en esa zona." },
      { question: "¿El resultado es inmediato?", answer: "El efecto de suavizado del surco suele ser visible desde la misma sesión, con un acomodo final en los días siguientes." },
    ],
    relatedConditions: ["d-ojeras-estructurales"],
    image: "/images/symptoms/hundimiento-ojeras.jpeg",
    seo: {
      title: "Hundimiento de Ojeras: Tratamiento con Relleno",
      description: "Por qué se hunden las ojeras (surco nasoyugal) y cómo corregirlas con ácido hialurónico en Olimé Advanced Beauty Lab, CDMX.",
      keywords: ["hundimiento de ojeras", "surco nasoyugal", "ojeras hundidas"],
    },
  },
  {
    id: "sy-mirada-cansada",
    slug: "mirada-cansada-periocular",
    name: "Envejecimiento de la Región Periocular (Mirada Cansada)",
    colloquialNames: ["Mirada cansada", "Párpado caído"],
    description: "Conjunto de cambios alrededor de los ojos (arrugas finas, pérdida de volumen, ojeras) que dan una expresión de cansancio permanente.",
    causes: ["Piel periocular delgada y de rápido envejecimiento", "Pérdida de volumen y colágeno en la zona", "Gestualidad repetida"],
    alarmSigns: [
      "Párpado caído que interfiere con el campo visual",
      "Aparición súbita y unilateral",
      "Acompañada de visión doble o alteración neurológica",
    ],
    whyConsult:
      "El cansancio estético de la mirada relacionado con la edad es tratable con medicina estética; un párpado caído que afecta la visión o aparece de forma súbita y unilateral requiere valoración oftalmológica o neurológica antes que un tratamiento cosmético.",
    faqs: [
      { question: "¿Esto es lo mismo que una blefaroplastía?", answer: "No necesariamente; la blefaroplastía es un procedimiento quirúrgico, mientras que aquí se abordan alternativas médicas no quirúrgicas para mejorar la zona periocular." },
      { question: "¿Qué combinación de tratamientos es más común?", answer: "Suele combinarse toxina botulínica para las patas de gallo con mesoterapia o microneedling para mejorar la calidad general de la piel periocular." },
    ],
    relatedConditions: ["d-ojeras-vasculares", "d-ojeras-estructurales", "d-envejecimiento-periocular"],
    image: "/images/symptoms/mirada-cansada-periocular.jpeg",
    seo: {
      title: "Mirada Cansada: Tratamiento de la Región Periocular",
      description: "Qué causa la mirada cansada y el envejecimiento periocular, y cómo tratarlos en Olimé Advanced Beauty Lab, Ciudad de México.",
      keywords: ["mirada cansada", "envejecimiento periocular", "párpado caído"],
    },
  },
  {
    id: "sy-manchas-faciales",
    slug: "manchas-faciales-hiperpigmentacion",
    name: "Manchas Faciales e Hiperpigmentación",
    colloquialNames: ["Manchas en la cara", "Manchas solares", "Tono de piel irregular"],
    description: "Zonas de la piel con coloración más oscura que el resto del rostro, ya sea por melasma, daño solar o marcas residuales de inflamación.",
    causes: ["Exposición solar sin protección", "Cambios hormonales", "Hiperpigmentación postinflamatoria tras lesiones de la piel"],
    alarmSigns: [
      "Mancha con bordes irregulares, varios colores o crecimiento rápido",
      "Sangrado o ulceración en la lesión",
      "Cambio reciente en una mancha presente desde hace años",
    ],
    whyConsult:
      "La mayoría de las manchas faciales son melasma o daño solar, tratables estéticamente; cualquier mancha con bordes irregulares, varios colores o cambios recientes debe valorarse médicamente para descartar otras causas antes de cualquier tratamiento cosmético.",
    faqs: [
      { question: "¿Todas las manchas se tratan igual?", answer: "No; el melasma, los léntigos solares y las marcas postinflamatorias tienen causas distintas y requieren protocolos específicos, por eso la valoración previa es importante." },
      { question: "¿El protector solar es indispensable durante el tratamiento?", answer: "Sí, es indispensable: sin fotoprotección estricta, las manchas tienden a reaparecer incluso después de un tratamiento exitoso." },
    ],
    relatedConditions: ["d-fotoenvejecimiento", "d-melasma", "d-lentigos-solares", "d-hiperpigmentacion-postinflamatoria", "d-discromias-cutaneas"],
    image: "/images/symptoms/manchas-faciales-hiperpigmentacion.jpeg",
    seo: {
      title: "Manchas Faciales: Causas y Tratamiento",
      description: "Qué causa las manchas en la cara y la hiperpigmentación, y cómo tratarlas en Olimé Advanced Beauty Lab, Ciudad de México.",
      keywords: ["manchas en la cara", "hiperpigmentación", "manchas faciales"],
    },
  },
  {
    id: "sy-acne-brotes",
    slug: "acne-brotes-cicatrices",
    name: "Acné, Brotes y Cicatrices de Acné",
    colloquialNames: ["Puntos negros y comedones", "Marcas de acné"],
    description: "Presencia de granos, puntos negros, comedones o cicatrices residuales relacionadas con episodios de acné actual o pasado.",
    causes: ["Exceso de producción de sebo", "Obstrucción folicular", "Factores hormonales", "Cicatrización irregular de lesiones previas"],
    alarmSigns: [
      "Lesiones muy dolorosas con fiebre o malestar general",
      "Acné de aparición súbita en la edad adulta sin causa clara",
      "Sospecha de reacción alérgica o infección cutánea extensa",
    ],
    whyConsult:
      "El acné leve a moderado y sus cicatrices se benefician de un plan de medicina estética; un cuadro súbito, muy doloroso o con signos de infección extensa requiere valoración médica general antes de iniciar tratamientos cosméticos.",
    faqs: [
      { question: "¿Se puede tratar el acné activo y las cicatrices al mismo tiempo?", answer: "Generalmente se prioriza primero controlar el acné activo, y una vez estable se avanza hacia el tratamiento específico de las cicatrices residuales." },
      { question: "¿El microneedling es seguro con acné activo?", answer: "Depende del grado de inflamación; la valoración determina si conviene esperar a controlar el brote antes de iniciar el microneedling." },
    ],
    relatedConditions: ["d-hiperpigmentacion-postinflamatoria", "d-acne-inflamatorio", "d-seborrea-facial", "d-cicatrices-acne", "d-acne-comedoniano"],
    image: "/images/symptoms/acne-brotes-cicatrices.jpeg",
    seo: {
      title: "Acné y Cicatrices: Tratamiento Integral",
      description: "Cómo tratar el acné activo, los brotes y las cicatrices residuales en Olimé Advanced Beauty Lab, Ciudad de México.",
      keywords: ["acné", "cicatrices de acné", "brotes de acné"],
    },
  },
  {
    id: "sy-piel-opaca",
    slug: "piel-opaca-deshidratada",
    name: "Piel Opaca, Apagada o Deshidratada",
    description: "Piel que ha perdido su luminosidad natural, con aspecto apagado, seco o sin brillo saludable, incluso con una rutina de cuidado básica.",
    causes: ["Deshidratación cutánea", "Acumulación de células muertas en la superficie", "Disminución de la renovación celular con la edad"],
    alarmSigns: ["Resequedad extrema con grietas o sangrado", "Picazón intensa persistente", "Cambios acompañados de otros síntomas generales"],
    whyConsult:
      "La opacidad relacionada con deshidratación o edad mejora con tratamientos estéticos; una resequedad extrema con grietas, sangrado o picazón intensa debe valorarse médicamente para descartar una condición dermatológica de fondo.",
    faqs: [
      { question: "¿Qué tratamiento da más luminosidad de forma rápida?", answer: "La mesoterapia facial y los skinboosters son de los tratamientos con efecto más notorio en la hidratación y luminosidad de la piel." },
      { question: "¿Es solo un problema de hidratación tópica?", answer: "No siempre; también influye la renovación celular y la calidad estructural de la piel, por lo que tratamientos médicos complementan el cuidado tópico diario." },
    ],
    relatedConditions: ["d-cronoenvejecimiento", "d-fotoenvejecimiento", "d-xerosis-cutanea", "d-barrera-cutanea"],
    image: "/images/symptoms/piel-opaca-deshidratada.jpeg",
    seo: {
      title: "Piel Opaca y Deshidratada: Tratamiento",
      description: "Por qué la piel pierde luminosidad y cómo recuperarla con mesoterapia y skinboosters en Olimé Advanced Beauty Lab, CDMX.",
      keywords: ["piel opaca", "piel deshidratada", "luminosidad de la piel"],
    },
  },
  {
    id: "sy-armonizacion-facial",
    slug: "armonizacion-facial-definicion",
    name: "Armonización Facial y Definición del Rostro",
    colloquialNames: ["Marcaje mandibular", "Rejuvenecimiento facial", "Lifting facial"],
    description: "Búsqueda de un rostro más definido y armónico, mejorando la línea mandibular, el óvalo facial y el equilibrio general de las proporciones del rostro.",
    causes: ["Pérdida de volumen y definición con la edad", "Laxitud cutánea", "Predisposición anatómica individual"],
    alarmSigns: ["Asimetría facial de aparición súbita", "Dolor articular mandibular intenso asociado", "Antecedente de cirugía facial reciente sin valorar"],
    whyConsult:
      "La armonización facial es un objetivo estético electivo y seguro cuando se planea tras una valoración médica completa; una asimetría de aparición súbita o dolor articular requiere descartar primero una causa médica.",
    faqs: [
      { question: "¿Qué tratamientos se combinan para armonizar el rostro?", answer: "Suele combinarse rellenos de ácido hialurónico, hilos tensores y HIFU, según el objetivo y la anatomía de cada paciente." },
      { question: "¿Es un procedimiento quirúrgico?", answer: "No necesariamente; en Olimé se abordan principalmente técnicas no quirúrgicas para lograr definición y armonía facial." },
    ],
    relatedConditions: ["d-laxitud-facial", "d-perdida-volumen-facial", "d-contorno-ovalo-facial", "d-papada", "d-asimetrias-faciales-labiales"],
    image: "/images/symptoms/armonizacion-facial-definicion.jpeg",
    seo: {
      title: "Armonización Facial: Definición del Rostro",
      description: "Qué es la armonización facial y cómo lograr un rostro más definido con tratamientos no quirúrgicos en Olimé Advanced Beauty Lab.",
      keywords: ["armonización facial", "definición del rostro", "lifting facial sin cirugía"],
    },
  },
  {
    id: "sy-poros-dilatados",
    slug: "poros-dilatados",
    name: "Poros Dilatados",
    colloquialNames: ["Poros abiertos"],
    description: "Poros visiblemente más grandes de lo habitual, generalmente en la zona central del rostro, que dan una apariencia de textura irregular.",
    causes: ["Exceso de producción de sebo", "Pérdida de elasticidad alrededor del poro con la edad", "Daño solar acumulado"],
    alarmSigns: ["Cambio muy súbito en la textura de toda la piel", "Asociado a dolor o secreción", "Aparición junto con otras lesiones inflamatorias extensas"],
    whyConsult:
      "Los poros dilatados relacionados con el tipo de piel o la edad se benefician de tratamientos estéticos; un cambio muy súbito con dolor o secreción debe valorarse médicamente primero.",
    faqs: [
      { question: "¿Los poros se pueden 'cerrar' por completo?", answer: "No se cierran de forma permanente, pero los tratamientos pueden mejorar notablemente su apariencia al mejorar la firmeza y textura de la piel circundante." },
      { question: "¿Qué tratamiento ayuda más con esto?", answer: "El biomicroneedling con espículas SQT y el peeling químico suelen dar buenos resultados en la mejora de la textura y el aspecto de los poros." },
    ],
    relatedConditions: ["d-fotoenvejecimiento", "d-acne-inflamatorio", "d-dilatacion-poros", "d-acne-comedoniano"],
    image: "/images/symptoms/poros-dilatados.jpeg",
    seo: {
      title: "Poros Dilatados: Cómo Mejorar su Apariencia",
      description: "Por qué se dilatan los poros del rostro y cómo mejorarlos con microneedling y peeling químico en Olimé Advanced Beauty Lab, CDMX.",
      keywords: ["poros dilatados", "poros abiertos", "poros de la cara"],
    },
  },
  {
    id: "sy-labios-volumen",
    slug: "perdida-volumen-labial",
    name: "Pérdida de Volumen y Asimetría Labial",
    colloquialNames: ["Labios delgados", "Arco de cupido poco definido"],
    description: "Disminución del volumen natural de los labios o asimetrías entre ambos lados, afectando la proporción y definición del contorno labial.",
    causes: ["Pérdida natural de colágeno con la edad", "Predisposición anatómica individual", "Asimetrías congénitas leves"],
    alarmSigns: ["Hinchazón labial súbita sin causa aparente", "Dolor intenso o lesiones abiertas en el labio", "Reacción alérgica tras un procedimiento previo"],
    whyConsult:
      "La pérdida de volumen gradual o la asimetría leve es un motivo estético común y tratable; una hinchazón súbita, dolor intenso o signos de reacción alérgica requieren valoración médica inmediata.",
    faqs: [
      { question: "¿El relleno de labios se ve natural?", answer: "Cuando se dosifica con técnica médica y respetando la anatomía individual, el objetivo es realzar la proporción natural del labio, no cambiar su forma por completo." },
      { question: "¿Cuánto dura el relleno labial?", answer: "En promedio entre 6 y 12 meses, dependiendo del producto utilizado y del metabolismo de cada paciente." },
    ],
    relatedConditions: ["d-perdida-volumen-facial", "d-hipotrofia-labial", "d-asimetrias-faciales-labiales"],
    image: "/images/symptoms/perdida-volumen-labial.jpeg",
    seo: {
      title: "Pérdida de Volumen Labial: Tratamiento",
      description: "Por qué los labios pierden volumen o definición, y cómo tratarlo con ácido hialurónico en Olimé Advanced Beauty Lab, CDMX.",
      keywords: ["volumen de labios", "labios delgados", "relleno de labios"],
    },
  },
  {
    id: "sy-papada-flacida",
    slug: "papada-flacida",
    name: "Papada y Acumulación Submentoniana",
    colloquialNames: ["Lifting de papada", "Papada flácida", "Endolifting"],
    description: "Acumulación de volumen o flacidez bajo el mentón que altera la definición del óvalo facial, con o sin cambios en el peso corporal general.",
    causes: ["Acumulación localizada de grasa submentoniana", "Laxitud cutánea asociada", "Predisposición genética"],
    alarmSigns: ["Aumento de volumen muy rápido junto con dolor", "Dificultad para tragar o respirar asociada", "Ganglios inflamados en la misma zona"],
    whyConsult:
      "La papada estética relacionada con grasa o flacidez es tratable con medicina estética; un aumento de volumen rápido y doloroso, o con dificultad para tragar, requiere valoración médica general antes de cualquier tratamiento cosmético.",
    faqs: [
      { question: "¿Qué diferencia hay entre papada por grasa y por flacidez?", answer: "La de origen graso se trata mejor con lipólisis, mientras que la de origen principalmente cutáneo responde mejor a hilos tensores o HIFU; muchas pacientes presentan ambos componentes." },
      { question: "¿Hay tiempo de recuperación?", answer: "La mayoría de los tratamientos para esta zona tienen un tiempo de recuperación corto, permitiendo retomar actividades cotidianas en poco tiempo." },
    ],
    relatedConditions: ["d-contorno-ovalo-facial", "d-papada"],
    image: "/images/symptoms/papada-flacida.jpeg",
    seo: {
      title: "Papada: Tratamiento de la Zona Submentoniana",
      description: "Cómo tratar la papada por grasa o flacidez con lipólisis, hilos tensores o HIFU en Olimé Advanced Beauty Lab, Ciudad de México.",
      keywords: ["papada", "doble mentón", "lifting de papada"],
    },
  },
  {
    id: "sy-grasa-localizada-corporal",
    slug: "grasa-localizada-corporal",
    name: "Acumulación de Grasa Localizada Corporal",
    description: "Depósitos de grasa en zonas específicas del cuerpo (abdomen, flancos, brazos) que persisten a pesar de una alimentación balanceada y ejercicio regular.",
    causes: ["Predisposición genética a la distribución de grasa", "Factores hormonales", "Resistencia localizada a la pérdida de grasa con dieta y ejercicio"],
    alarmSigns: ["Aumento de volumen muy rápido y doloroso en una zona", "Enrojecimiento o calor local asociado", "Pérdida de peso no intencionada y acelerada"],
    whyConsult:
      "La grasa localizada resistente a dieta y ejercicio es un motivo estético frecuente y seguro de tratar; un aumento de volumen rápido, doloroso o con signos inflamatorios requiere valoración médica general primero.",
    faqs: [
      { question: "¿Estos tratamientos sustituyen la dieta y el ejercicio?", answer: "No; están diseñados para depósitos de grasa localizada resistentes, no como método de pérdida de peso general, que siempre depende de hábitos de vida saludables." },
      { question: "¿Cuántas zonas se pueden tratar a la vez?", answer: "Se define según la valoración individual, priorizando la seguridad y los objetivos realistas de cada paciente." },
    ],
    relatedConditions: ["d-celulitis", "d-adiposidad-corporal"],
    image: "/images/symptoms/grasa-localizada-corporal.jpeg",
    seo: {
      title: "Grasa Localizada Corporal: Tratamiento",
      description: "Cómo tratar la grasa localizada resistente a dieta y ejercicio en Olimé Advanced Beauty Lab, Ciudad de México.",
      keywords: ["grasa localizada", "eliminar grasa corporal", "lipólisis corporal"],
    },
  },
  {
    id: "sy-flacidez-celulitis",
    slug: "flacidez-corporal-celulitis",
    name: "Flacidez Corporal y Celulitis",
    colloquialNames: ["Piel de naranja"],
    description: "Combinación de pérdida de firmeza en la piel del cuerpo y una textura irregular tipo 'piel de naranja', frecuente en glúteos, muslos y abdomen.",
    causes: ["Alteración de la distribución del tejido graso y conectivo", "Pérdida de colágeno cutáneo", "Factores hormonales y genéticos"],
    alarmSigns: ["Cambios de textura muy localizados y dolorosos", "Enrojecimiento o calor en la zona", "Aparición súbita en una sola zona del cuerpo"],
    whyConsult:
      "La celulitis y la flacidez corporal relacionadas con la genética y la edad son un motivo estético común; cambios localizados, dolorosos o con signos inflamatorios deben valorarse médicamente antes de iniciar un tratamiento estético.",
    faqs: [
      { question: "¿El ejercicio elimina la celulitis?", answer: "El ejercicio mejora la circulación y el tono muscular, pero no elimina por completo la celulitis porque su origen incluye factores estructurales y hormonales." },
      { question: "¿Qué tan seguido se necesita el tratamiento?", answer: "Suele requerir un plan de mantenimiento periódico para sostener los resultados a lo largo del tiempo." },
    ],
    relatedConditions: ["d-celulitis", "d-laxitud-corporal"],
    image: "/images/symptoms/flacidez-corporal-celulitis.jpeg",
    seo: {
      title: "Flacidez Corporal y Celulitis: Tratamiento",
      description: "Cómo tratar la flacidez corporal y la celulitis en Olimé Advanced Beauty Lab, Ciudad de México.",
      keywords: ["celulitis", "flacidez corporal", "piel de naranja"],
    },
  },
  {
    id: "sy-textura-irregular",
    slug: "textura-irregular-piel",
    name: "Textura Irregular de la Piel",
    description: "Piel que al tacto o a la vista presenta irregularidades: zonas ásperas, cicatrices leves, poros marcados o relieve desigual.",
    causes: ["Daño solar acumulado", "Secuelas de acné previo", "Acumulación de células muertas en la superficie"],
    alarmSigns: ["Cambio de textura muy localizado y de aparición reciente", "Sangrado o ulceración en la zona", "Crecimiento progresivo de una lesión"],
    whyConsult:
      "La textura irregular generalizada suele responder bien a tratamientos estéticos; una lesión localizada que sangra, crece o cambia debe valorarse médicamente para descartar otras causas antes de cualquier tratamiento cosmético.",
    faqs: [
      { question: "¿Qué tratamiento mejora más la textura en general?", answer: "El biomicroneedling con espículas SQT y el peeling químico son de los tratamientos más efectivos para mejorar la textura general de la piel." },
      { question: "¿Es necesario combinar varios procedimientos?", answer: "Con frecuencia sí; un plan combinado y escalonado suele dar mejores resultados que un solo tratamiento aislado." },
    ],
    relatedConditions: ["d-fotoenvejecimiento", "d-melasma", "d-acne-inflamatorio", "d-cicatrices-acne", "d-elastosis-solar", "d-discromias-cutaneas", "d-barrera-cutanea", "d-textura-cutanea"],
    image: "/images/symptoms/textura-irregular-piel.jpeg",
    seo: {
      title: "Textura Irregular de la Piel: Tratamiento",
      description: "Cómo mejorar la textura irregular de la piel con microneedling y peeling químico en Olimé Advanced Beauty Lab, Ciudad de México.",
      keywords: ["textura irregular de la piel", "piel áspera", "mejorar textura de la piel"],
    },
  },
];

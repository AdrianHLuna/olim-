import type { DoctorProfile } from "@/types/schema";

const address = "Insurgentes Sur 1677, Consultorio 401, Guadalupe Inn, Álvaro Obregón, C.P. 01020, Ciudad de México";

export const doctor: DoctorProfile = {
  // Sin nombre personal de médico en el intake: la marca/razón social ES la
  // identidad del sitio ("Nombre completo: Olimé Advance Beauty Lab" en el
  // intake original — "Advanced" es la grafía real del logo). Nunca se
  // inventa un nombre de doctora para rellenar el campo.
  title: "",
  name: "Olimé Advanced Beauty Lab",
  specialty: "Medicina Estética y Antienvejecimiento",
  specialistTitle: "Máster en Medicina Estética, Nutrición y Antienvejecimiento",
  subspecialty: "Oftalmología",
  cedula: "9149046",
  cedulaInstitucion: "UNAM",
  cedulaEspecialidad: "11507373",
  cedulaEspecialidadInstitucion: "UNAM",
  // cofepris: no confirmado en el intake — formatCredentials() ya muestra
  // "cofepris:En trámite" en vez de omitir el segmento.
  phone: "+525580053060",
  whatsapp: "+525580053060",
  locations: [
    {
      name: "Olimé Advanced Beauty Lab",
      address,
      city: "Ciudad de México",
      state: "Ciudad de México",
      googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
      schedule: "Jueves 4pm–8pm · Viernes 5pm–9pm · Sábado 10am–8pm · Domingo 10am–3pm",
      consultationPrice: 1100,
    },
  ],
  address,
  city: "Ciudad de México",
  state: "Ciudad de México",
  country: "México",
  googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  consultationPrice: 1100,
  paymentMethods: ["Efectivo", "Transferencia", "Tarjeta de débito", "Tarjeta de crédito", "Pagos móviles NFC"],
  financing: {
    maxMonths: 12,
    note: "Meses sin intereses con todas las tarjetas bancarias, de 3 a 12 meses según la entidad",
  },
  schedule: "Jueves 4pm–8pm · Viernes 5pm–9pm · Sábado 10am–8pm · Domingo 10am–3pm",
  acceptingNewPatients: true,
  // photo: sin foto real todavía — el Hero/About reservan igual el espacio.
  bio: "Olimé Advanced Beauty Lab es un laboratorio de belleza boutique en la Ciudad de México, fundado y dirigido por una médica con amplia trayectoria en atención clínica, quirúrgica y en medicina estética. Con aproximadamente 8,000 pacientes atendidos y más de 3,100 procedimientos médicos y quirúrgicos realizados, integra conocimiento especializado de la anatomía facial y periocular, manejo de tejidos delicados y técnicas de alta precisión. Actualmente es médica adscrita y profesora del Hospital de la Luz, donde participa en la formación clínica y quirúrgica de especialistas. En Olimé combina esa experiencia médica y académica con un enfoque de medicina estética personalizada, basado en evidencia científica, seguridad del paciente y resultados naturales y armónicos.",
  experience: [
    {
      year: "Actualidad",
      title: "Médica adscrita y profesora",
      description: "Hospital de la Luz — formación académica, clínica y quirúrgica de médicos especialistas y de alta especialidad.",
    },
    {
      year: "Actualidad",
      title: "Fundadora y Responsable Sanitaria",
      description: "Olimé Advanced Beauty Lab — medicina estética personalizada con enfoque quirúrgico, basada en evidencia científica.",
    },
  ],
  stats: [
    { label: "Pacientes atendidos", value: "+8,000" },
    { label: "Procedimientos realizados", value: "+3,100" },
  ],
  certifications: [
    { name: "Curso de Rellenos Faciales Nivel Básico y Avanzado", institution: "CEEI — Centro Educativo en Estética Interdisciplinaria", logo: "/brand/institutions/ceei.png" },
    { name: "Curso de Bioestimuladores de Colágeno", institution: "CEEI — Centro Educativo en Estética Interdisciplinaria", logo: "/brand/institutions/ceei.png" },
    { name: "Prestación de servicios estéticos faciales y corporales con aparatología", institution: "CAMIEF — Cámara Mexicana de la Industria del Embellecimiento Físico", logo: "/brand/institutions/camief.png" },
    { name: "Prestación de servicios de cosmeatría estética", institution: "CAMIEF — Cámara Mexicana de la Industria del Embellecimiento Físico", logo: "/brand/institutions/camief.png" },
    { name: "Técnicas para el mejoramiento de la apariencia cutánea facial mediante dermapen", institution: "CAMIEF — Cámara Mexicana de la Industria del Embellecimiento Físico", logo: "/brand/institutions/camief.png" },
    { name: "Biomicroneedling con espículas SQT", institution: "Formación complementaria" },
    { name: "HIFU (Ultrasonido de alta frecuencia focalizado)", institution: "Formación complementaria" },
  ],
  education: [
    { degree: "Médico Cirujano", institution: "UNAM", logo: "/brand/institutions/unam.svg" },
    { degree: "Especialidad en Oftalmología", institution: "UNAM", logo: "/brand/institutions/unam.svg" },
    {
      degree: "Máster en Medicina Estética, Nutrición y Antienvejecimiento",
      institution: "AMIR/UDIMA — Universidad a Distancia de Madrid",
      logo: "/brand/institutions/udima.jpg",
    },
  ],
};

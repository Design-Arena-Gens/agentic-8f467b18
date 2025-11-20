import {
  CANVAS_BASE,
  KPI_OBJETIVOS,
  KPI_SUGERIDOS,
  MODELO_ESTRATEGIAS,
  OBJETIVO_PLANTILLAS,
  RECURSOS_HABILITADORES,
  SECTOR_TRENDS,
} from "@/lib/data";
import { BusinessProfile, Recommendation, RecommendationEngine, RoadmapStep } from "@/lib/types";

const EFFORT_ORDER = new Map([
  ["bajo", 1],
  ["medio", 2],
  ["alto", 3],
]);

function uniqueByTitle(items: Recommendation[]): Recommendation[] {
  const map = new Map<string, Recommendation>();
  items.forEach((item) => {
    if (!map.has(item.titulo)) {
      map.set(item.titulo, item);
    }
  });
  return Array.from(map.values());
}

function orderRecommendations(items: Recommendation[]): Recommendation[] {
  return [...items].sort((a, b) => {
    if (a.impacto === b.impacto) {
      return (EFFORT_ORDER.get(a.esfuerzo) ?? 0) - (EFFORT_ORDER.get(b.esfuerzo) ?? 0);
    }
    if (a.impacto === "alto") return -1;
    if (b.impacto === "alto") return 1;
    if (a.impacto === "medio" && b.impacto === "bajo") return -1;
    if (a.impacto === "bajo" && b.impacto === "medio") return 1;
    return 0;
  });
}

function computeMadurez(perfil: BusinessProfile): number {
  const traficoScore = Math.min(perfil.traficoMensual / 5000, 1.5);
  const ticketScore = Math.min(perfil.ticketPromedio / 100, 1);
  const objetivosScore = perfil.objetivos.length * 0.3;
  const recursosScore = perfil.recursosDisponibles.length * 0.4;
  const base = 35;
  const total = base + traficoScore * 20 + ticketScore * 15 + objetivosScore * 10 + recursosScore * 8;
  return Math.min(Math.round(total), 95);
}

function buildResumen(perfil: BusinessProfile, madurez: number): string {
  if (madurez < 45) {
    return `Modelo en etapa inicial: prioriza validar la propuesta de valor de ${perfil.nombre} con pruebas enfocadas en ${perfil.publicoObjetivo}.`;
  }
  if (madurez < 70) {
    return `Modelo con tracción moderada: hay espacio para escalar monetización y mejorar retención antes de acelerar el crecimiento agresivo.`;
  }
  return `Modelo estable listo para escalar: enfócate en profundizar monetización y abrir nuevas líneas sin perder la experiencia base.`;
}

function buildPalancas(perfil: BusinessProfile): string[] {
  const palancas = new Set<string>();

  perfil.objetivos.forEach((objetivo) => {
    if (objetivo === "Monetización") palancas.add("Optimizar pricing y carriles de upsell");
    if (objetivo === "Crecimiento") palancas.add("Acelerar adquisición con loops orgánicos");
    if (objetivo === "Retención") palancas.add("Diseñar journeys y playbooks de valor continuo");
    if (objetivo === "Expansión") palancas.add("Testear mercados y alianzas estratégicas");
    if (objetivo === "Reducir costos") palancas.add("Automatizar operaciones clave");
  });

  if (perfil.traficoMensual > 20000) palancas.add("Implementar segmentación avanzada");
  if (perfil.ticketPromedio < 30) palancas.add("Elevar ticket con bundles y cross-sell");

  return Array.from(palancas);
}

function buildPosicionamiento(perfil: BusinessProfile): string {
  if (perfil.traficoMensual > 50000) {
    return "Juega en una liga de escala: necesitas sofisticar monetización y fidelización";
  }
  if (perfil.ticketPromedio > 120) {
    return "Enfócate en experiencias premium y retención de alto valor";
  }
  if (perfil.objetivos.includes("Crecimiento")) {
    return "Apuesta por growth loops y contenido educativo que genere demanda";
  }
  return "Refuerza la propuesta de valor y los diferenciales del producto";
}

function buildQuickWins(perfil: BusinessProfile, base: Recommendation[]): Recommendation[] {
  const quickWins = base.filter((rec) => rec.esfuerzo !== "alto");

  if (perfil.traficoMensual > 15000) {
    quickWins.push({
      titulo: "Implementar retargeting dinámico",
      descripcion: "Recupera usuarios activos con mensajes personalizados basados en comportamiento reciente.",
      impacto: "medio",
      esfuerzo: "bajo",
      categoria: "Marketing",
      etiquetas: ["retargeting", "personalización"],
    });
  }

  if (perfil.dolores.toLowerCase().includes("conversión")) {
    quickWins.push({
      titulo: "Test A/B en etapas críticas",
      descripcion: "Experimenta con copys y ofertas en páginas de alto tráfico para mejorar conversión inmediata.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Producto",
      etiquetas: ["experimentos", "conversion"],
    });
  }

  return orderRecommendations(uniqueByTitle(quickWins)).slice(0, 6);
}

function buildStrategic(perfil: BusinessProfile, base: Recommendation[]): Recommendation[] {
  const estrategias = [...base];

  perfil.objetivos.forEach((objetivo) => {
    const libs = OBJETIVO_PLANTILLAS[objetivo];
    if (libs) estrategias.push(...libs);
  });

  perfil.recursosDisponibles.forEach((recurso) => {
    const bloques = RECURSOS_HABILITADORES[recurso];
    if (bloques) estrategias.push(...bloques);
  });

  return orderRecommendations(uniqueByTitle(estrategias)).slice(0, 8);
}

function buildMonetizacion(perfil: BusinessProfile): Recommendation[] {
  const ideas = [...MODELO_ESTRATEGIAS[perfil.modeloActual]];

  if (perfil.ticketPromedio < 40) {
    ideas.push({
      titulo: "Estrategia de bundles escalonados",
      descripcion: "Agrupa productos/servicios en paquetes temáticos con margen saludable para elevar el ticket promedio.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Monetización",
      etiquetas: ["bundles", "margen"],
    });
  }

  if (perfil.objetivos.includes("Monetización")) {
    ideas.push({
      titulo: "Modelo de ingresos híbrido",
      descripcion: "Combina la fuente actual con al menos dos líneas nuevas (ads, suscripción, servicios premium).",
      impacto: "alto",
      esfuerzo: "alto",
      categoria: "Estrategia",
      etiquetas: ["diversificación", "modelo de negocio"],
    });
  }

  return orderRecommendations(uniqueByTitle(ideas)).slice(0, 6);
}

function buildRetencion(perfil: BusinessProfile): Recommendation[] {
  const iniciativas: Recommendation[] = [];

  if (perfil.objetivos.includes("Retención")) {
    iniciativas.push({
      titulo: "Programa de valor recurrente",
      descripcion: "Define rituales de entrega de valor (reportes, sesiones, perks) que mantengan a la audiencia activa.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Retención",
      etiquetas: ["rituales", "valor continuo"],
    });
  }

  if (perfil.modeloActual === "Suscripción" || perfil.modeloActual === "Freemium") {
    iniciativas.push({
      titulo: "Health score predictivo",
      descripcion: "Construye un indicador de salud para anticipar churn y activar playbooks preventivos.",
      impacto: "alto",
      esfuerzo: "alto",
      categoria: "Customer Success",
      etiquetas: ["health score", "churn"],
    });
  }

  iniciativas.push({
    titulo: "Mapa de lifecycle completo",
    descripcion: "Documenta cada etapa de la experiencia del cliente e identifica gaps de comunicación o valor.",
    impacto: "medio",
    esfuerzo: "medio",
    categoria: "Experiencia",
    etiquetas: ["customer journey", "experiencia"],
  });

  return orderRecommendations(uniqueByTitle(iniciativas)).slice(0, 5);
}

function buildExperimentos(perfil: BusinessProfile): Recommendation[] {
  const ideas: Recommendation[] = [
    {
      titulo: "Prueba de pricing",
      descripcion: "Testea variaciones de precio/paquete con cohortes pequeñas para entender elasticidad.",
      impacto: "medio",
      esfuerzo: "bajo",
      categoria: "Experimentación",
      etiquetas: ["pricing", "test"],
    },
    {
      titulo: "Campañas de valor percibido",
      descripcion: "Valida qué beneficios los usuarios consideran diferenciales mediante campañas de mensajería A/B.",
      impacto: "medio",
      esfuerzo: "bajo",
      categoria: "Marketing",
      etiquetas: ["messaging", "percepción"],
    },
  ];

  if (perfil.objetivos.includes("Expansión")) {
    ideas.push({
      titulo: "Landings localizadas",
      descripcion: "Levanta landing pages con propuesta localizada para medir interés en nuevos mercados.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Expansión",
      etiquetas: ["landing", "mercados"],
    });
  }

  if (perfil.traficoMensual < 8000) {
    ideas.push({
      titulo: "Colaboraciones con microinfluencers",
      descripcion: "Lanza campañas coprotagonizadas con voces nicho para validar adquisición coste-efectiva.",
      impacto: "medio",
      esfuerzo: "bajo",
      categoria: "Growth",
      etiquetas: ["influencers", "co-marketing"],
    });
  }

  return uniqueByTitle(ideas);
}

function buildKPIs(perfil: BusinessProfile): string[] {
  const base = KPI_SUGERIDOS[perfil.modeloActual] ?? [];
  const objetivos = perfil.objetivos.flatMap((objetivo) => KPI_OBJETIVOS[objetivo] ?? []);
  const extras: string[] = [];

  if (perfil.traficoMensual > 20000) extras.push("Tasa de retorno orgánico");
  if (perfil.ticketPromedio > 120) extras.push("Margen por cliente premium");

  return Array.from(new Set([...base, ...objetivos, ...extras]));
}

function buildCanvas(perfil: BusinessProfile) {
  const base = CANVAS_BASE[perfil.modeloActual];
  const clone = JSON.parse(JSON.stringify(base)) as typeof base;

  if (SECTOR_TRENDS[perfil.sector]) {
    const { tendencias, palancas } = SECTOR_TRENDS[perfil.sector];
    clone.valueProposition = Array.from(new Set([...clone.valueProposition, ...palancas]));
    clone.channels = Array.from(new Set([...clone.channels, ...palancas]));
    clone.customerSegments = Array.from(
      new Set([...clone.customerSegments, `${perfil.publicoObjetivo} con alta intención digital`]),
    );
    clone.keyActivities = Array.from(new Set([...clone.keyActivities, ...tendencias]));
  }

  clone.customerSegments = Array.from(
    new Set([...clone.customerSegments, perfil.publicoObjetivo.trim()]),
  ).filter(Boolean);

  clone.valueProposition = Array.from(
    new Set([...clone.valueProposition, perfil.propuestaValor.trim()]),
  ).filter(Boolean);

  return clone;
}

function buildRoadmap(perfil: BusinessProfile, bundle: {
  quickWins: Recommendation[];
  palancasEstratégicas: Recommendation[];
  monetizacion: Recommendation[];
}): RoadmapStep[] {
  const { quickWins, palancasEstratégicas, monetizacion } = bundle;
  const early = quickWins.slice(0, 3);
  const mid = palancasEstratégicas.slice(0, 3);
  const late = monetizacion.slice(0, 3);

  const ordenarPorImpacto = (list: Recommendation[]) =>
    [...list].sort((a, b) => (a.impacto === "alto" ? -1 : b.impacto === "alto" ? 1 : 0));

  return [
    {
      horizonte: "0-6 semanas",
      foco: "Despegar quick wins y validar mensajes",
      iniciativas: ordenarPorImpacto(early),
    },
    {
      horizonte: "6-12 semanas",
      foco: "Implementar palancas estratégicas priorizadas",
      iniciativas: ordenarPorImpacto(mid),
    },
    {
      horizonte: "12-24 semanas",
      foco: "Consolidar monetización y escalar",
      iniciativas: ordenarPorImpacto(late),
    },
  ];
}

function buildDiagnostico(perfil: BusinessProfile) {
  const madurez = computeMadurez(perfil);
  return {
    madurez,
    resumen: buildResumen(perfil, madurez),
    palancasClave: buildPalancas(perfil),
    posicionamiento: buildPosicionamiento(perfil),
  };
}

export const generarRecomendaciones: RecommendationEngine = (perfil) => {
  const baseModel = MODELO_ESTRATEGIAS[perfil.modeloActual];
  const quickWins = buildQuickWins(perfil, baseModel);
  const palancasEstratégicas = buildStrategic(perfil, baseModel);
  const monetizacion = buildMonetizacion(perfil);
  const retencion = buildRetencion(perfil);
  const experimentos = buildExperimentos(perfil);
  const kpis = buildKPIs(perfil);
  const canvas = buildCanvas(perfil);
  const diagnostico = buildDiagnostico(perfil);
  const roadmap = buildRoadmap(perfil, { quickWins, palancasEstratégicas, monetizacion });

  return {
    diagnostico,
    quickWins,
    palancasEstratégicas,
    monetizacion,
    retencion,
    experimentos,
    kpis,
    canvas,
    roadmap,
  };
};

export type BusinessModel =
  | "Publicidad"
  | "Suscripción"
  | "Ecommerce"
  | "Consultoría"
  | "Marketplace"
  | "Freemium"
  | "Servicios Digitales"
  | "Contenido";

export interface BusinessProfile {
  nombre: string;
  sector: string;
  publicoObjetivo: string;
  propuestaValor: string;
  modeloActual: BusinessModel;
  traficoMensual: number;
  ticketPromedio: number;
  kpisClaves: string;
  canalesActuales: string;
  recursosDisponibles: string[];
  objetivos: string[];
  dolores: string;
}

export interface Recommendation {
  titulo: string;
  descripcion: string;
  impacto: "alto" | "medio" | "bajo";
  esfuerzo: "alto" | "medio" | "bajo";
  categoria: string;
  etiquetas: string[];
}

export interface CanvasBlock {
  valueProposition: string[];
  customerSegments: string[];
  channels: string[];
  revenueStreams: string[];
  keyActivities: string[];
  keyResources: string[];
  keyPartners: string[];
  customerRelationships: string[];
  costStructure: string[];
}

export interface RoadmapStep {
  horizonte: string;
  foco: string;
  iniciativas: Recommendation[];
}

export interface RecommendationBundle {
  diagnostico: {
    madurez: number;
    resumen: string;
    palancasClave: string[];
    posicionamiento: string;
  };
  quickWins: Recommendation[];
  palancasEstratégicas: Recommendation[];
  monetizacion: Recommendation[];
  retencion: Recommendation[];
  experimentos: Recommendation[];
  kpis: string[];
  canvas: CanvasBlock;
  roadmap: RoadmapStep[];
}

export type RecommendationEngine = (
  perfil: BusinessProfile,
) => RecommendationBundle;

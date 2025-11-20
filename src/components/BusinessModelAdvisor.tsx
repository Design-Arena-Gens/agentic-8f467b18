"use client";

import { useMemo, useState } from "react";
import { generarRecomendaciones } from "@/lib/engine";
import { BusinessProfile, RecommendationBundle } from "@/lib/types";
import { BusinessModelForm } from "@/components/BusinessModelForm";
import { RecommendationBoard } from "@/components/RecommendationBoard";
import { CanvasView } from "@/components/CanvasView";
import { RoadmapView } from "@/components/RoadmapView";
import styles from "./business-model-advisor.module.css";

const DEFAULT_PROFILE: BusinessProfile = {
  nombre: "NeoMarketing",
  sector: "Servicios",
  publicoObjetivo: "Startups B2B en etapa de crecimiento",
  propuestaValor: "Combinamos marketing de rendimiento con automatización de datos para crecer más rápido",
  modeloActual: "Servicios Digitales",
  traficoMensual: 12000,
  ticketPromedio: 75,
  kpisClaves: "Leads calificados, CAC, ingresos recurrentes",
  canalesActuales: "SEO, newsletters, LinkedIn, referidos",
  recursosDisponibles: ["Capacidades tech", "Contenido"],
  objetivos: ["Monetización", "Crecimiento"],
  dolores: "Dependemos de pocos clientes grandes y nuestro margen se diluye con horas operativas",
};

export function BusinessModelAdvisor() {
  const [perfil, setPerfil] = useState<BusinessProfile>(DEFAULT_PROFILE);
  const [resultado, setResultado] = useState<RecommendationBundle>(() => generarRecomendaciones(DEFAULT_PROFILE));
  const [ultimaActualizacion, setUltimaActualizacion] = useState<Date>(new Date());

  const diagnosticoMemo = useMemo(() => {
    return {
      ...resultado.diagnostico,
      timestamp: ultimaActualizacion?.toLocaleString("es-ES", {
        hour12: false,
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };
  }, [resultado, ultimaActualizacion]);

  const handleAnalyze = (input: BusinessProfile) => {
    setPerfil(input);
    setResultado(generarRecomendaciones(input));
    setUltimaActualizacion(new Date());
  };

  return (
    <div className={styles.wrapper}>
      <section className={styles.hero}>
        <div>
          <span className={styles.badge}>Inteligencia de negocio</span>
          <h1>Mejora el modelo de negocio de tu web</h1>
          <p>
            Evalúa tu propuesta digital, detecta palancas de crecimiento y recibe un plan accionable para mejorar
            monetización, retención y expansión. Diseñado para equipos que quieren resultados medibles sin perder el foco.
          </p>
        </div>
        {diagnosticoMemo && (
          <div className={styles.diagnosticoCard}>
            <header>
              <h2>Diagnóstico actual</h2>
              <span className={styles.score}>{diagnosticoMemo.madurez}/100</span>
            </header>
            <p className={styles.summary}>{diagnosticoMemo.resumen}</p>
            <ul>
              {diagnosticoMemo.palancasClave.map((palanca) => (
                <li key={palanca}>{palanca}</li>
              ))}
            </ul>
            <footer>
              <span>{diagnosticoMemo.posicionamiento}</span>
              {diagnosticoMemo.timestamp && <small>Actualizado: {diagnosticoMemo.timestamp}</small>}
            </footer>
          </div>
        )}
      </section>

      <BusinessModelForm initialProfile={perfil} onAnalyze={handleAnalyze} />

      <div className={styles.resultsGrid}>
        <RecommendationBoard resultado={resultado} perfil={perfil} />
        <aside className={styles.sidebar}>
          <CanvasView canvas={resultado.canvas} />
          <RoadmapView roadmap={resultado.roadmap} />
        </aside>
      </div>
    </div>
  );
}

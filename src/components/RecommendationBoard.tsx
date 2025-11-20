import { BusinessProfile, RecommendationBundle } from "@/lib/types";
import styles from "./recommendation-board.module.css";

interface Props {
  resultado: RecommendationBundle;
  perfil: BusinessProfile;
}

export function RecommendationBoard({ resultado, perfil }: Props) {
  const sections = [
    {
      id: "quickwins",
      title: "Quick wins críticos",
      description: "Acciones inmediatas para desbloquear valor en las próximas semanas.",
      items: resultado.quickWins,
    },
    {
      id: "palancas",
      title: "Palancas estratégicas",
      description: "Iniciativas estructurales para fortalecer el modelo de negocio.",
      items: resultado.palancasEstratégicas,
    },
    {
      id: "monetizacion",
      title: "Monetización avanzada",
      description: "Caminos para diversificar y optimizar ingresos considerando el modelo actual.",
      items: resultado.monetizacion,
    },
    {
      id: "retencion",
      title: "Retención y lealtad",
      description: "Diseño de experiencias que elevan el LTV y reducen el churn.",
      items: resultado.retencion,
    },
    {
      id: "experimentos",
      title: "Experimentación priorizada",
      description: "Ensayos rápidos para validar hipótesis y ajustar con datos reales.",
      items: resultado.experimentos,
    },
  ];

  return (
    <section className={styles.board}>
      <header className={styles.header}>
        <div>
          <h2>Plan maestro para {perfil.nombre}</h2>
          <p>
            Personalizado para un modelo <strong>{perfil.modeloActual}</strong> en el sector <strong>{perfil.sector}</strong> con foco en {perfil.objetivos.join(", ") || "impacto"}.
          </p>
        </div>
        <div className={styles.kpiCard}>
          <h3>KPIs a monitorear</h3>
          <ul>
            {resultado.kpis.map((kpi) => (
              <li key={kpi}>{kpi}</li>
            ))}
          </ul>
        </div>
      </header>

      <div className={styles.sections}>
        {sections.map((section) => (
          <article key={section.id} className={styles.section}>
            <div className={styles.sectionHeader}>
              <h3>{section.title}</h3>
              <p>{section.description}</p>
            </div>
            <ul className={styles.list}>
              {section.items.map((item) => (
                <li key={item.titulo} className={styles.card}>
                  <header>
                    <span className={styles.badge}>{item.categoria}</span>
                    <h4>{item.titulo}</h4>
                  </header>
                  <p>{item.descripcion}</p>
                  <footer>
                    <span className={styles.impact}>Impacto {item.impacto}</span>
                    <span className={styles.effort}>Esfuerzo {item.esfuerzo}</span>
                    <div className={styles.tags}>
                      {item.etiquetas.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </footer>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

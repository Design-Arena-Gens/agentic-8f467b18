import { RoadmapStep } from "@/lib/types";
import styles from "./roadmap-view.module.css";

interface Props {
  roadmap: RoadmapStep[];
}

export function RoadmapView({ roadmap }: Props) {
  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <h3>Roadmap 24 semanas</h3>
        <p>Implementa de forma escalonada para capturar quick wins y construir ventajas sostenibles.</p>
      </header>
      <ol className={styles.timeline}>
        {roadmap.map((step) => (
          <li key={step.horizonte}>
            <div className={styles.meta}>
              <span className={styles.horizon}>{step.horizonte}</span>
              <h4>{step.foco}</h4>
            </div>
            <ul className={styles.actions}>
              {step.iniciativas.map((item) => (
                <li key={item.titulo}>
                  <span className={styles.tag}>{item.categoria}</span>
                  <strong>{item.titulo}</strong>
                  <p>{item.descripcion}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

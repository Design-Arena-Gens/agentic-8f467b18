import { CanvasBlock } from "@/lib/types";
import styles from "./canvas-view.module.css";

interface Props {
  canvas: CanvasBlock;
}

const BLOCK_LABELS: Record<keyof CanvasBlock, string> = {
  valueProposition: "Propuesta de valor",
  customerSegments: "Segmentos de cliente",
  channels: "Canales",
  revenueStreams: "Flujos de ingresos",
  keyActivities: "Actividades clave",
  keyResources: "Recursos clave",
  keyPartners: "Socios clave",
  customerRelationships: "Relación con clientes",
  costStructure: "Estructura de costos",
};

export function CanvasView({ canvas }: Props) {
  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <h3>Canvas del modelo</h3>
        <p>Resumen de cómo tu web genera, entrega y captura valor.</p>
      </header>
      <div className={styles.grid}>
        {(Object.keys(canvas) as (keyof CanvasBlock)[]).map((key) => (
          <div key={key} className={styles.block}>
            <h4>{BLOCK_LABELS[key]}</h4>
            <ul>
              {canvas[key].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

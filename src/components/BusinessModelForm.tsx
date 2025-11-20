"use client";

import { useEffect, useState } from "react";
import { BusinessModel, BusinessProfile } from "@/lib/types";
import styles from "./business-model-form.module.css";

const SECTORES = ["Ecommerce", "SaaS", "Contenido / Medios", "Servicios", "Educación", "Salud", "Fintech", "Viajes"];
const MODELOS: BusinessModel[] = [
  "Publicidad",
  "Suscripción",
  "Ecommerce",
  "Consultoría",
  "Marketplace",
  "Freemium",
  "Servicios Digitales",
  "Contenido",
];
const OBJETIVOS = ["Crecimiento", "Monetización", "Retención", "Expansión", "Reducir costos"];
const RECURSOS = ["Equipo comercial", "Capacidades tech", "Comunidad", "Contenido", "Datos", "Canales pagados"];

interface Props {
  initialProfile: BusinessProfile;
  onAnalyze: (perfil: BusinessProfile) => void;
}

export function BusinessModelForm({ initialProfile, onAnalyze }: Props) {
  const [profile, setProfile] = useState<BusinessProfile>(initialProfile);
  const [autoupdate, setAutoupdate] = useState(false);

  useEffect(() => {
    setProfile(initialProfile);
  }, [initialProfile]);

  const handleChange = (key: keyof BusinessProfile, value: string | string[] | number) => {
    const nextProfile = {
      ...profile,
      [key]: value,
    } as BusinessProfile;

    setProfile(nextProfile);

    if (autoupdate) {
      queueMicrotask(() =>
        onAnalyze({
          ...nextProfile,
          traficoMensual: Number(nextProfile.traficoMensual) || 0,
          ticketPromedio: Number(nextProfile.ticketPromedio) || 0,
        }),
      );
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onAnalyze({
      ...profile,
      traficoMensual: Number(profile.traficoMensual) || 0,
      ticketPromedio: Number(profile.ticketPromedio) || 0,
    });
  };

  const toggleArrayValue = (key: "recursosDisponibles" | "objetivos", value: string) => {
    const current = new Set(profile[key]);
    if (current.has(value)) {
      current.delete(value);
    } else {
      current.add(value);
    }
    handleChange(key, Array.from(current));
  };

  return (
    <section className={styles.formSection}>
      <header className={styles.header}>
        <div>
          <h2>Configura tu contexto</h2>
          <p>Comparte información clave para generar un plan preciso y accionable.</p>
        </div>
        <label className={styles.autoUpdate}>
          <input type="checkbox" checked={autoupdate} onChange={(event) => setAutoupdate(event.target.checked)} />
          Actualizar automáticamente
        </label>
      </header>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label htmlFor="nombre">Nombre del proyecto</label>
            <input
              id="nombre"
              value={profile.nombre}
              onChange={(event) => handleChange("nombre", event.target.value)}
              placeholder="Ej. Plataforma Aurora"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="sector">Sector</label>
            <select
              id="sector"
              value={profile.sector}
              onChange={(event) => handleChange("sector", event.target.value)}
              required
            >
              {SECTORES.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="modelo">Modelo actual</label>
            <select
              id="modelo"
              value={profile.modeloActual}
              onChange={(event) => handleChange("modeloActual", event.target.value as BusinessModel)}
              required
            >
              {MODELOS.map((modelo) => (
                <option key={modelo} value={modelo}>
                  {modelo}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="trafico">Tráfico mensual</label>
            <input
              id="trafico"
              type="number"
              min={0}
              value={profile.traficoMensual}
              onChange={(event) => handleChange("traficoMensual", Number(event.target.value))}
              placeholder="Ej. 15000"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="ticket">Ticket promedio (€)</label>
            <input
              id="ticket"
              type="number"
              min={0}
              value={profile.ticketPromedio}
              onChange={(event) => handleChange("ticketPromedio", Number(event.target.value))}
              placeholder="Ej. 85"
            />
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="publico">Público objetivo</label>
          <textarea
            id="publico"
            value={profile.publicoObjetivo}
            onChange={(event) => handleChange("publicoObjetivo", event.target.value)}
            rows={2}
            placeholder="Describe brevemente el segmento principal"
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="valor">Propuesta de valor</label>
          <textarea
            id="valor"
            value={profile.propuestaValor}
            onChange={(event) => handleChange("propuestaValor", event.target.value)}
            rows={2}
            placeholder="¿Qué hace única tu propuesta?"
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="canales">Canales actuales</label>
          <textarea
            id="canales"
            value={profile.canalesActuales}
            onChange={(event) => handleChange("canalesActuales", event.target.value)}
            rows={2}
            placeholder="SEO, Ads, newsletters, partnerships..."
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="kpis">KPIs clave</label>
          <textarea
            id="kpis"
            value={profile.kpisClaves}
            onChange={(event) => handleChange("kpisClaves", event.target.value)}
            rows={2}
            placeholder="MRR, CAC, conversión, etc."
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="dolores">Dolores / retos actuales</label>
          <textarea
            id="dolores"
            value={profile.dolores}
            onChange={(event) => handleChange("dolores", event.target.value)}
            rows={3}
            placeholder="Describe los puntos de fricción principales"
          />
        </div>

        <fieldset className={styles.fieldset}>
          <legend>Objetivos prioritarios</legend>
          <div className={styles.tags}>
            {OBJETIVOS.map((objetivo) => {
              const active = profile.objetivos.includes(objetivo);
              return (
                <button
                  key={objetivo}
                  type="button"
                  className={active ? styles.tagActive : styles.tag}
                  onClick={() => toggleArrayValue("objetivos", objetivo)}
                >
                  {objetivo}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend>Recursos disponibles</legend>
          <div className={styles.tags}>
            {RECURSOS.map((recurso) => {
              const active = profile.recursosDisponibles.includes(recurso);
              return (
                <button
                  key={recurso}
                  type="button"
                  className={active ? styles.tagActive : styles.tag}
                  onClick={() => toggleArrayValue("recursosDisponibles", recurso)}
                >
                  {recurso}
                </button>
              );
            })}
          </div>
        </fieldset>

        <footer className={styles.actions}>
          <button type="submit" className={styles.primary}>
            Generar plan personalizado
          </button>
          <button type="button" className={styles.secondary} onClick={() => onAnalyze(initialProfile)}>
            Restaurar ejemplo
          </button>
        </footer>
      </form>
    </section>
  );
}

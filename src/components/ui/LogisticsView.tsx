import { useState } from 'react';
import {
  AlertTriangle,
  Bus,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  PlaneLanding,
  Ship,
  Smartphone,
  Star,
  Wifi,
} from 'lucide-react';
import {
  AIRPORT_ARRIVAL_STEPS,
  EGYPT_SIM_OPERATORS,
  NILE_TRAVEL_MODES,
} from '../../data/survival';

function RatingGauge({
  label,
  score,
  accent,
}: {
  label: string;
  score: number;
  accent: 'nile' | 'gold';
}) {
  const starColor = accent === 'nile' ? 'text-nile-400' : 'text-gold-400';
  const barColor =
    accent === 'nile'
      ? 'from-nile-500 to-nile-300'
      : 'from-gold-500 to-gold-300';

  return (
    <div className="p-3 rounded-2xl bg-obsidian-950/75 border border-gold-400/20 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-papyrus-200">
          {label}
        </span>
        <span className={`font-mono text-base font-bold whitespace-nowrap shrink-0 ${starColor}`}>
          {score} / 5
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 transition ${
              i < score
                ? `${starColor} fill-current drop-shadow`
                : 'text-papyrus-400/25'
            }`}
          />
        ))}
      </div>
      <div className="h-1.5 w-full rounded-full bg-obsidian-800 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${barColor}`}
          style={{ width: `${(score / 5) * 100}%` }}
        />
      </div>
    </div>
  );
}

function SimOperatorMenu() {
  const [selectedId, setSelectedId] = useState(EGYPT_SIM_OPERATORS[0].id);
  const currentOp =
    EGYPT_SIM_OPERATORS.find((o) => o.id === selectedId) ?? EGYPT_SIM_OPERATORS[0];

  return (
    <div className="p-4 sm:p-5 bg-obsidian-950/75 flex flex-col justify-between gap-3 h-full">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-mono uppercase tracking-wider text-gold-300 flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5" />
            Menu Opérateurs SIM & eSIM
          </div>
          <span className="px-2 py-0.5 rounded-full bg-gold-400 text-obsidian-950 font-mono text-[10px] font-bold">
            Étape 4 / 4
          </span>
        </div>

        {/* Onglets opérateurs */}
        <div className="flex flex-wrap gap-1.5">
          {EGYPT_SIM_OPERATORS.map((op) => {
            const active = op.id === currentOp.id;
            return (
              <button
                key={op.id}
                type="button"
                onClick={() => setSelectedId(op.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition ${
                  active
                    ? 'bg-obsidian-800 text-papyrus-100 border-gold-400 shadow-gold'
                    : 'bg-obsidian-900/70 text-papyrus-300 border-gold-400/20 hover:border-gold-400/50'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: op.accentColor }}
                />
                <span>{op.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Détail de l'opérateur sélectionné */}
        <div className="p-3.5 rounded-2xl bg-obsidian-900/90 border border-gold-400/25 space-y-2">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <div className="font-display font-bold text-sm text-papyrus-100">
                {currentOp.name}
              </div>
              <div className="text-[10px] font-mono text-nile-300">
                {currentOp.type} • {currentOp.badge}
              </div>
            </div>
            <a
              href={currentOp.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-nile-500/15 border border-nile-400/40 text-[11px] font-semibold text-nile-300 hover:bg-nile-500/25 transition"
            >
              <span>Site</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="text-[11px] text-papyrus-200 leading-relaxed space-y-1">
            <div>
              <strong className="text-gold-300">Où :</strong> {currentOp.whereToBuy}
            </div>
            <div>
              <strong className="text-gold-300">Réseau :</strong> {currentOp.coverageNote}
            </div>
            <div>
              <strong className="text-gold-300">Budget :</strong> {currentOp.priceTip}
            </div>
          </div>
        </div>
      </div>

      {/* Raccourcis VTC */}
      <div className="pt-2 border-t border-gold-400/15 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-mono text-papyrus-300 flex items-center gap-1">
          <Car className="w-3.5 h-3.5 text-gold-400" />
          Applis VTC :
        </span>
        <div className="flex items-center gap-1.5">
          {[
            { label: 'Uber', url: 'https://www.uber.com/eg/en/' },
            { label: 'Careem', url: 'https://www.careem.com/' },
            { label: 'inDrive', url: 'https://indrive.com/' },
          ].map((app) => (
            <a
              key={app.label}
              href={app.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-obsidian-900 border border-gold-400/30 text-[11px] font-semibold text-gold-300 hover:border-gold-400 transition"
            >
              <span>{app.label}</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LogisticsView() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [showAllSteps, setShowAllSteps] = useState(false);

  const currentStep = AIRPORT_ARRIVAL_STEPS[activeStepIdx];

  return (
    <div className="fixed inset-0 z-30 pt-[4.25rem] md:pt-[4.75rem] pb-24 md:pb-8 px-3 sm:px-6 overflow-y-auto bg-obsidian-950/[0.97] kemet-pattern-bg backdrop-blur-md">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* En-tête */}
        <div className="kemet-panel rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/15 border border-gold-400/35 text-gold-300 text-xs font-mono uppercase">
              <PlaneLanding className="w-3.5 h-3.5" />
              Logistique à l’arrivée & Transports
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-papyrus-100">
              Arriver et se déplacer en Égypte — étape par étape
            </h1>
            <p className="text-sm text-papyrus-200 leading-relaxed">
              Désorganisé en apparence, mais tout finit toujours par se faire ! Suivez ce parcours
              visuel dès votre descente d’avion et comparez facilement les modes de voyage.
            </p>
          </div>
          <img
            src="images/nile-cruise-dahabiya.jpg"
            alt="Croisière et navigation sur le Nil"
            className="w-full md:w-64 h-36 rounded-2xl object-cover border border-gold-400/30 shrink-0"
          />
        </div>

        {/* Section 1 : Parcours visuel Aéroport (Stepper 1 -> 2 -> 3 -> 4) */}
        <section className="kemet-panel rounded-3xl p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-gold-300 flex items-center gap-2">
                <PlaneLanding className="w-5 h-5" />
                Arrivée à l’aéroport du Caire (4 étapes simples)
              </h2>
              <p className="text-xs text-papyrus-300 mt-0.5">
                Cliquez sur chaque étape dans l’ordre de votre passage au terminal.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllSteps((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-obsidian-900 border border-gold-400/30 text-gold-300 hover:border-gold-400 transition"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              {showAllSteps ? 'Vue pas-à-pas' : 'Voir les 4 étapes'}
            </button>
          </div>

          {!showAllSteps ? (
            <>
              {/* Barre horizontale interactive */}
              <div className="relative grid grid-cols-4 gap-2 sm:gap-4">
                <div className="hidden sm:block absolute top-6 left-[12%] right-[12%] h-0.5 bg-gold-400/25" />
                {AIRPORT_ARRIVAL_STEPS.map((step, idx) => {
                  const active = idx === activeStepIdx;
                  const done = idx < activeStepIdx;
                  return (
                    <button
                      key={step.stepNumber}
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      className="relative z-10 flex flex-col items-center text-center gap-2 group"
                    >
                      <span
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl border transition ${
                          active
                            ? 'bg-gold-400 text-obsidian-950 border-gold-300 shadow-gold scale-105'
                            : done
                              ? 'bg-nile-500/20 text-nile-300 border-nile-400/50'
                              : 'bg-obsidian-900 text-papyrus-200 border-gold-400/25 group-hover:border-gold-400/60'
                        }`}
                      >
                        {step.emoji}
                      </span>
                      <span
                        className={`text-[11px] sm:text-xs font-semibold leading-tight ${
                          active ? 'text-gold-300' : 'text-papyrus-300'
                        }`}
                      >
                        {step.stepNumber}. {step.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Grande carte visuelle de l'étape active */}
              <div className="rounded-2xl bg-obsidian-900/75 border border-gold-400/25 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 relative min-h-[220px]">
                  {currentStep.useOperatorMenu ? (
                    <SimOperatorMenu />
                  ) : (
                    <>
                      <img
                        src={currentStep.image}
                        alt={currentStep.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-obsidian-950/85 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-gold-400 text-obsidian-950 font-mono text-xs font-bold">
                          Étape {currentStep.stepNumber} / 4
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-papyrus-100">
                      {currentStep.emoji} {currentStep.title}
                    </h3>
                    <p className="text-sm text-papyrus-200 leading-relaxed">
                      {currentStep.summary}
                    </p>
                    <ul className="space-y-2 pt-1">
                      {currentStep.proTips.map((tip, i) => (
                        <li
                          key={i}
                          className="text-xs sm:text-sm text-papyrus-100 flex items-start gap-2.5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                    {currentStep.warning && (
                      <div className="p-3 rounded-xl bg-coral-500/12 border border-coral-400/35 text-xs sm:text-sm text-papyrus-100 flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-coral-400 shrink-0 mt-0.5" />
                        <span>{currentStep.warning}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gold-400/15">
                    <button
                      type="button"
                      disabled={activeStepIdx === 0}
                      onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-obsidian-800 text-papyrus-100 disabled:opacity-35 hover:border-gold-400 border border-gold-400/20 transition"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Étape précédente
                    </button>
                    <button
                      type="button"
                      disabled={activeStepIdx === AIRPORT_ARRIVAL_STEPS.length - 1}
                      onClick={() =>
                        setActiveStepIdx((i) =>
                          Math.min(AIRPORT_ARRIVAL_STEPS.length - 1, i + 1),
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-gold-400 text-obsidian-950 disabled:opacity-35 hover:bg-gold-300 transition"
                    >
                      Étape suivante
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {AIRPORT_ARRIVAL_STEPS.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-4 rounded-2xl bg-obsidian-900/75 border border-gold-400/20 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-gold-400 text-obsidian-950 font-mono font-bold flex items-center justify-center">
                      {step.stepNumber}
                    </span>
                    <h3 className="font-display font-bold text-sm sm:text-base text-papyrus-100">
                      {step.emoji} {step.title}
                    </h3>
                  </div>
                  <p className="text-xs text-papyrus-200 leading-relaxed">{step.summary}</p>
                  {step.proTips.map((t, i) => (
                    <div key={i} className="text-xs text-papyrus-100 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </div>
                  ))}
                  {step.warning && (
                    <div className="text-xs text-coral-300 flex items-start gap-2 pt-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-coral-400 shrink-0 mt-0.5" />
                      <span>{step.warning}</span>
                    </div>
                  )}
                  {step.useOperatorMenu && (
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {EGYPT_SIM_OPERATORS.map((op) => (
                        <a
                          key={op.id}
                          href={op.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-obsidian-950 border border-nile-400/35 text-[11px] text-nile-300 hover:bg-nile-500/15"
                        >
                          <Wifi className="w-3 h-3" />
                          <span>{op.name.split(' ')[0]}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section 2 : Comparateur Louxor & Assouan avec photos et GROSSES jauges étoiles */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-nile-300 flex items-center gap-2">
                <Ship className="w-5 h-5" />
                Louxor & Assouan : comment voyager sur le Nil ?
              </h2>
              <p className="text-xs text-papyrus-300 mt-0.5">
                Comparez en un coup d’œil l’authenticité et le confort de chaque formule.
              </p>
            </div>
            <a
              href="https://fr.luxorandaswan.com/Egypt/croisi%C3%A8res-sur-le-nil/croisi%C3%A8res-sur-le-nil-louxor-assouan"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-nile-500/15 border border-nile-400/40 text-xs font-semibold text-nile-300 hover:bg-nile-500/25 transition"
            >
              <span>Comparer les croisières Louxor ↔ Assouan</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {NILE_TRAVEL_MODES.map((mode) => (
              <div
                key={mode.id}
                className="kemet-panel rounded-3xl overflow-hidden flex flex-col"
              >
                {/* Bandeau photo */}
                <div className="relative h-40">
                  <img
                    src={mode.image}
                    alt={mode.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/35 to-transparent" />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-obsidian-950/85 border border-gold-400/40 text-xs font-mono font-semibold text-gold-300">
                    {mode.budgetLevel}
                  </span>
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="font-display font-bold text-lg text-papyrus-100">
                      {mode.name}
                    </h3>
                    <p className="text-xs text-papyrus-200">{mode.tagline}</p>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col gap-4">
                  {/* Gros blocs visuels Authenticité & Confort */}
                  <div className="grid grid-cols-2 gap-3">
                    <RatingGauge
                      label="Authenticité"
                      score={mode.authenticity}
                      accent="nile"
                    />
                    <RatingGauge
                      label="Confort"
                      score={mode.comfort}
                      accent="gold"
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-papyrus-200 leading-relaxed">
                    {mode.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-2xl bg-obsidian-900/80 border border-emerald-400/25 space-y-1.5">
                      <div className="font-semibold text-emerald-400">✅ Points forts</div>
                      {mode.pros.map((p, i) => (
                        <div key={i} className="text-papyrus-200 leading-snug">
                          • {p}
                        </div>
                      ))}
                    </div>
                    <div className="p-3 rounded-2xl bg-obsidian-900/80 border border-coral-400/30 space-y-1.5">
                      <div className="font-semibold text-coral-400">⚠️ À savoir</div>
                      {mode.consOrWarnings.map((c, i) => (
                        <div key={i} className="text-papyrus-200 leading-snug">
                          • {c}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-3 border-t border-gold-400/15 text-xs text-gold-300">
                    <span className="font-semibold">Verdict Routard :</span> {mode.verdict}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3 : Repères clés transports interurbains */}
        <section className="kemet-panel rounded-3xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-gold-300 flex items-center gap-2">
            <Bus className="w-5 h-5" />
            Se déplacer entre les villes : 3 repères essentiels
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-obsidian-900/75 border border-gold-400/20 space-y-2">
              <div className="font-mono text-2xl font-bold text-nile-300">10 – 11h</div>
              <h3 className="font-semibold text-sm text-papyrus-100">
                Bus longue distance (Go Bus / We Bus)
              </h3>
              <p className="text-xs text-papyrus-200 leading-relaxed">
                Vers Siwa (départ 22h30) ou Dahab. Prenez <strong>habits très chauds</strong> pour
                la clim glaciale, mouchoirs et gel hydroalcoolique pour les arrêts toutes les 3h.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-obsidian-900/75 border border-gold-400/20 space-y-2">
              <div className="font-mono text-2xl font-bold text-gold-300">3 à 4</div>
              <h3 className="font-semibold text-sm text-papyrus-100">
                Checkpoints : Passeport obligatoire
              </h3>
              <p className="text-xs text-papyrus-200 leading-relaxed">
                3 contrôles vers Siwa, 4 vers Dahab + option « Ville en ville » disponible sur
                Uber, Careem et inDrive pour réserver un chauffeur entre deux villes.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-obsidian-900/75 border border-coral-400/35 space-y-2">
              <div className="font-mono text-2xl font-bold text-coral-400">À éviter</div>
              <h3 className="font-semibold text-sm text-papyrus-100">
                Trains & Minibus low-cost
              </h3>
              <p className="text-xs text-papyrus-200 leading-relaxed">
                Évitez les trains vers Louxor/Assouan (lignes vétustes, accidents fréquents) et les
                minibus trop bon marché vers Dahab (conducteurs qui s’endorment).
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

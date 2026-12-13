import { useEffect, useState } from 'react';
import {
  AlertOctagon,
  Backpack,
  Check,
  CheckCircle2,
  ExternalLink,
  HeartPulse,
  ShieldAlert,
  Smartphone,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  DRESS_CODE_ZONES,
  FORBIDDEN_OR_AVOID,
  HEALTH_AND_SAFETY,
  PACKING_CHECKLIST,
  SCAM_CATEGORIES,
  USEFUL_LINK_GROUPS,
} from '../../data/survival';

type SurvivalTab = 'scams' | 'health' | 'packing' | 'apps';

const STORAGE_KEY = 'kemet3d_packing_checked_v1';

export default function SurvivalView() {
  const [subTab, setSubTab] = useState<SurvivalTab>('scams');
  const [activeScamId, setActiveScamId] = useState<string>(SCAM_CATEGORIES[0].id);
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // Ignore storage errors
    }
  }, [checked]);

  const toggleItem = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedCount = PACKING_CHECKLIST.filter((item) => checked[item.id]).length;
  const activeScam =
    SCAM_CATEGORIES.find((c) => c.id === activeScamId) ?? SCAM_CATEGORIES[0];

  return (
    <div className="fixed inset-0 z-30 pt-[4.25rem] md:pt-[4.75rem] pb-24 md:pb-8 px-3 sm:px-6 overflow-y-auto bg-obsidian-950/[0.97] kemet-pattern-bg backdrop-blur-md">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* En-tête + sous-onglets */}
        <div className="kemet-panel rounded-3xl p-5 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/15 border border-gold-400/35 text-gold-300 text-xs font-mono uppercase mb-2">
                <ShieldAlert className="w-3.5 h-3.5" />
                Manuel de Survie & Préparation
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-papyrus-100">
                Anti-arnaques, Santé, Valise & Applis utiles
              </h1>
            </div>
            <div className="text-xs font-mono px-3 py-2 rounded-xl bg-obsidian-900/90 border border-gold-400/25 text-gold-300 w-fit whitespace-nowrap shrink-0">
              Valise prête : {checkedCount} / {PACKING_CHECKLIST.length}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'scams', label: 'Anti-Arnaques & Bakchiche', icon: ShieldAlert },
              { id: 'health', label: 'Santé & Sécurité', icon: HeartPulse },
              { id: 'packing', label: 'Checklist Valise & Tenues', icon: Backpack },
              { id: 'apps', label: 'Applis & Liens Utiles', icon: Smartphone },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setSubTab(id as SurvivalTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                  subTab === id
                    ? 'bg-gold-400 text-obsidian-950 border-gold-300 shadow-gold'
                    : 'bg-obsidian-900/70 text-papyrus-200 border-gold-400/20 hover:border-gold-400/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 1. Anti-Arnaques & Bakchiche — Visuel, sobre, 2 colonnes ✅ À faire / ❌ À éviter */}
        {subTab === 'scams' && (
          <div className="space-y-5">
            {/* Sélecteur visuel avec vignettes photo */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {SCAM_CATEGORIES.map((cat) => {
                const active = cat.id === activeScam.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveScamId(cat.id)}
                    className={`group rounded-2xl overflow-hidden border text-left transition ${
                      active
                        ? 'border-gold-400 shadow-gold bg-obsidian-800/90'
                        : 'border-gold-400/20 bg-obsidian-900/70 hover:border-gold-400/50'
                    }`}
                  >
                    <div className="relative h-24">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent" />
                      <div
                        className={`absolute bottom-2 left-3 right-3 text-xs sm:text-sm font-bold leading-tight ${
                          active ? 'text-gold-300' : 'text-papyrus-100'
                        }`}
                      >
                        {cat.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Fiche illustrée du thème sélectionné */}
            <div className="kemet-panel rounded-3xl overflow-hidden">
              <div className="relative h-44 sm:h-52">
                <img
                  src={activeScam.image}
                  alt={activeScam.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/55 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 space-y-1">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-gold-300">
                    {activeScam.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-papyrus-100">{activeScam.subtitle}</p>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div className="p-4 rounded-2xl bg-obsidian-900 border border-gold-400/30 text-xs sm:text-sm text-papyrus-100">
                  <span className="font-semibold text-gold-300">Règle d’or :</span>{' '}
                  {activeScam.goldenRule}
                </div>

                {/* Double colonne claire et unifiée : ✅ À faire / ❌ À ne pas faire */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-4 sm:p-5 rounded-2xl bg-obsidian-900/80 border border-emerald-400/30 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Ce qu’il faut faire</span>
                    </div>
                    <div className="space-y-3">
                      {activeScam.dos.map((item, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-obsidian-950/75 border border-emerald-400/20 space-y-1"
                        >
                          <div className="text-xs sm:text-sm font-semibold text-papyrus-100">
                            {item.title}
                          </div>
                          <p className="text-xs text-papyrus-300 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 rounded-2xl bg-obsidian-900/80 border border-coral-400/35 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-coral-400">
                      <XCircle className="w-5 h-5" />
                      <span>Ce qu’il ne faut PAS faire</span>
                    </div>
                    <div className="space-y-3">
                      {activeScam.donts.map((item, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-obsidian-950/75 border border-coral-400/25 space-y-1"
                        >
                          <div className="text-xs sm:text-sm font-semibold text-papyrus-100">
                            {item.title}
                          </div>
                          <p className="text-xs text-papyrus-300 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-xs text-papyrus-300 pt-1">
                  💡 <strong className="text-papyrus-100">Astuce générale :</strong> demandez
                  toujours les prix à plusieurs endroits avant de réserver, et posez vos questions
                  sur les groupes Facebook des Français au Caire avant le départ.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. Santé & Sécurité — Charte apaisée et illustrée (2 codes couleur seulement) */}
        {subTab === 'health' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Santé */}
            <div className="kemet-panel rounded-3xl overflow-hidden">
              <div className="relative h-40">
                <img
                  src="images/aswan-philae-cataract.jpg"
                  alt="Le Nil à Assouan"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/45 to-transparent" />
                <h2 className="absolute bottom-3 left-5 font-display text-xl font-bold text-gold-300 flex items-center gap-2">
                  <HeartPulse className="w-5 h-5" />
                  Santé, Eau, Vaccins & Animaux
                </h2>
              </div>

              <div className="p-5 space-y-3">
                {HEALTH_AND_SAFETY.health.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border flex items-start gap-3 ${
                      item.doRule
                        ? 'bg-obsidian-900/80 border-emerald-400/25'
                        : 'bg-obsidian-900/80 border-coral-400/35'
                    }`}
                  >
                    <span className="text-2xl leading-none shrink-0 mt-0.5">{item.emoji}</span>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-sm text-papyrus-100">{item.title}</h3>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                            item.doRule
                              ? 'text-emerald-400 border-emerald-400/35 bg-emerald-500/10'
                              : 'text-coral-400 border-coral-400/40 bg-coral-500/10'
                          }`}
                        >
                          {item.doRule ? 'À faire' : 'Interdit / Danger'}
                        </span>
                      </div>
                      <p className="text-xs text-papyrus-300 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sécurité */}
            <div className="kemet-panel rounded-3xl overflow-hidden">
              <div className="relative h-40">
                <img
                  src="images/cairo-islamic.jpg"
                  alt="Vie quotidienne au Caire"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/45 to-transparent" />
                <h2 className="absolute bottom-3 left-5 font-display text-xl font-bold text-gold-300 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5" />
                  Sécurité & Place des Touristes
                </h2>
              </div>

              <div className="p-5 space-y-3">
                {HEALTH_AND_SAFETY.safety.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border flex items-start gap-3 ${
                      item.doRule
                        ? 'bg-obsidian-900/80 border-emerald-400/25'
                        : 'bg-obsidian-900/80 border-coral-400/35'
                    }`}
                  >
                    <span className="text-2xl leading-none shrink-0 mt-0.5">{item.emoji}</span>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-sm text-papyrus-100">{item.title}</h3>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                            item.doRule
                              ? 'text-emerald-400 border-emerald-400/35 bg-emerald-500/10'
                              : 'text-coral-400 border-coral-400/40 bg-coral-500/10'
                          }`}
                        >
                          {item.doRule ? 'Bon à savoir' : 'Prudence'}
                        </span>
                      </div>
                      <p className="text-xs text-papyrus-300 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. Checklist Valise Interactive + Dress Code + Interdits (CONSERVÉ TEL QUEL) */}
        {subTab === 'packing' && (
          <div className="space-y-6">
            <div className="kemet-panel rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-gold-300">
                    Checklist interactive à emporter
                  </h2>
                  <p className="text-xs text-papyrus-300">
                    Cochez vos affaires au fur et à mesure (sauvegardé automatiquement dans votre
                    navigateur).
                  </p>
                </div>
                <div className="w-48 h-2.5 rounded-full bg-obsidian-900 overflow-hidden border border-gold-400/25">
                  <div
                    className="h-full bg-gradient-to-r from-gold-400 to-nile-400 transition-all duration-300"
                    style={{ width: `${(checkedCount / PACKING_CHECKLIST.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PACKING_CHECKLIST.map((item) => {
                  const isDone = Boolean(checked[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className={`text-left p-3.5 rounded-2xl border transition flex items-start gap-3 ${
                        isDone
                          ? 'bg-nile-500/15 border-nile-400/50'
                          : 'kemet-card hover:border-gold-400/45'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 mt-0.5 transition ${
                          isDone
                            ? 'bg-nile-400 border-nile-300 text-obsidian-950'
                            : 'border-gold-400/40 bg-obsidian-950/60'
                        }`}
                      >
                        {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`text-sm font-semibold ${
                              isDone ? 'line-through text-papyrus-300' : 'text-papyrus-100'
                            }`}
                          >
                            {item.label}
                          </span>
                          {item.essential && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-gold-400/15 text-gold-300">
                              Essentiel
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-papyrus-300 leading-relaxed">{item.reason}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Où s'habiller à l'européenne */}
              <div className="kemet-panel rounded-2xl p-5 space-y-3">
                <h3 className="font-display text-lg font-bold text-nile-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Où peut-on s’habiller à l’européenne ?
                </h3>
                <div className="space-y-2.5">
                  {DRESS_CODE_ZONES.map((z) => (
                    <div key={z.zone} className="p-3 rounded-xl kemet-card space-y-1">
                      <div className="font-semibold text-xs text-gold-300">{z.zone}</div>
                      <p className="text-xs text-papyrus-200 leading-relaxed">{z.rule}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interdits & À éviter */}
              <div className="kemet-panel rounded-2xl p-5 border-coral-400/40 space-y-3">
                <h3 className="font-display text-lg font-bold text-coral-400 flex items-center gap-2">
                  <AlertOctagon className="w-5 h-5" />
                  À ne surtout PAS emmener
                </h3>
                <div className="space-y-3">
                  {FORBIDDEN_OR_AVOID.map((f) => (
                    <div
                      key={f.item}
                      className="p-3.5 rounded-xl bg-coral-500/12 border border-coral-400/40 space-y-1"
                    >
                      <div className="font-bold text-sm text-coral-400">{f.item}</div>
                      <p className="text-xs text-papyrus-200 leading-relaxed">{f.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. Applications & Carnet de liens (liens directs sur chaque appli) */}
        {subTab === 'apps' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {USEFUL_LINK_GROUPS.map((group) => (
              <div key={group.category} className="kemet-panel rounded-2xl p-5 space-y-3">
                <h2 className="font-display text-lg font-bold text-gold-300">{group.category}</h2>
                <div className="space-y-2.5">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="p-3.5 rounded-2xl bg-obsidian-900/75 border border-gold-400/15 hover:border-gold-400/40 transition flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-sm text-papyrus-100">
                            {item.name}
                          </span>
                          {item.tag && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-gold-400/15 text-gold-300">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-papyrus-300 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-nile-500/15 border border-nile-400/40 text-xs font-semibold text-nile-300 hover:bg-nile-500/25 transition"
                          title={`Ouvrir ${item.name}`}
                        >
                          <span>Ouvrir</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { Compass, Map, ShieldAlert, Sparkles, X } from 'lucide-react';

interface WelcomeModalProps {
  onStartExplore: () => void;
  onOpenItineraries: () => void;
  onOpenSurvival: () => void;
}

export default function WelcomeModal({
  onStartExplore,
  onOpenItineraries,
  onOpenSurvival,
}: WelcomeModalProps) {
  return (
    <div className="fixed inset-0 z-50 bg-obsidian-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="kemet-panel rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-panel relative">
        <button
          type="button"
          onClick={onStartExplore}
          aria-label="Fermer l'accueil"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-obsidian-950/70 text-papyrus-200 hover:text-gold-300 border border-gold-400/30 transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Visuel Hero Gizeh */}
        <div className="relative h-40 sm:h-64 overflow-hidden shrink-0">
          <img
            src="images/hero-giza.jpg"
            alt="Pyramides de Gizeh au lever du soleil"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/45 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/20 border border-gold-400/40 text-gold-300 text-xs font-mono uppercase tracking-widest mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Guide Futuriste 3D • Édition Routard
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-papyrus-100 tracking-wide">
              KEMET 3D — Voyager en Égypte
            </h1>
          </div>
        </div>

        <div className="p-6 sm:p-7 space-y-5">
          <p className="text-papyrus-200 text-sm sm:text-base leading-relaxed">
            De l’agitation magnétique du Caire au silence irréel du Désert Blanc, de la croisière
            sur le Nil aux eaux turquoise de Dahab : explorez la carte 3D interactive pour
            visualiser l’histoire de chaque site, choisir votre itinéraire selon votre durée de
            séjour et connaître toutes les astuces terrain avant même d’atterrir.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={onStartExplore}
              className="group flex flex-col items-start gap-2 p-4 rounded-2xl bg-gold-400 text-obsidian-950 font-semibold hover:bg-gold-300 transition shadow-gold text-left"
            >
              <Compass className="w-5 h-5" />
              <div>
                <div className="text-sm font-bold">Explorer la Carte 3D</div>
                <div className="text-xs opacity-80 font-normal">
                  Zoomer sur les 12 destinations
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenItineraries}
              className="group flex flex-col items-start gap-2 p-4 rounded-2xl kemet-card hover:border-nile-400 text-left"
            >
              <Map className="w-5 h-5 text-nile-400" />
              <div>
                <div className="text-sm font-bold text-papyrus-100">
                  Itinéraires 7 à 21 jours
                </div>
                <div className="text-xs text-papyrus-300">
                  Tracer votre parcours idéal
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenSurvival}
              className="group flex flex-col items-start gap-2 p-4 rounded-2xl kemet-card hover:border-gold-400 text-left"
            >
              <ShieldAlert className="w-5 h-5 text-gold-400" />
              <div>
                <div className="text-sm font-bold text-papyrus-100">
                  Logistique & Anti-Arnaques
                </div>
                <div className="text-xs text-papyrus-300">
                  Visa, valise, santé & bons plans
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

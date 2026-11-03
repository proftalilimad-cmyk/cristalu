import { useState } from 'react'
import { ArrowUpRight, MapPin, Layers, Sparkles } from 'lucide-react'
import { Eyebrow } from '@/components/ui/SectionHeading'
import { Reveal, RevealText } from '@/components/ui/Reveal'
import { SmartImage, type ImageBase } from '@/components/ui/SmartImage'
import { cn } from '@/lib/utils'

type PortfolioItem = {
  id: string
  category: string
  title: string
  location: string
  year: string
  image: ImageBase
  imagePos?: string
  description: string
  materials: string[]
  architect?: string
}

const portfolio: PortfolioItem[] = [
  {
    id: 'villa-piscine',
    category: 'Villa Contemporaine',
    title: 'Villa de prestige — Baies XXL & piscine',
    location: 'Marrakech · Palmeraie',
    year: '2024',
    image: 'real-piscine-villa',
    imagePos: 'center 45%',
    description: 'Baies coulissantes aluminium grand format ouvrant le séjour sur la piscine et le jardin paysager. Continuité intérieur/extérieur totale.',
    materials: ['Aluminium anthracite', 'Double vitrage', 'Coulissant 3 vantaux'],
    architect: 'Architecture contemporaine',
  },
  {
    id: 'facade-bardage',
    category: 'Façade Commerciale',
    title: 'Bardage composite & menuiseries noires',
    location: 'Casablanca · Centre d’affaires',
    year: '2024',
    image: 'real-facade-bardage-noir',
    imagePos: 'center 38%',
    description: 'Habillage façade en bardage noir mat avec menuiseries aluminium affleurantes. Élégance urbaine et performance thermique.',
    materials: ['Bardage composite', 'Aluminium noir mat', 'Vitrage teinté'],
    architect: 'Rénovation commerciale',
  },
  {
    id: 'facade-vitree',
    category: 'Immeuble Haut Standing',
    title: 'Façade vitrée — Tour d’habitation',
    location: 'Tanger · Marina',
    year: '2023',
    image: 'real-facade-vitree',
    imagePos: 'center 30%',
    description: 'Rideau de verre teinté et fenêtres aluminium sur plusieurs étages. Pose en phase chantier, étanchéité et alignement millimétrés.',
    materials: ['Rideau de verre', 'Aluminium laqué', 'Rupture pont thermique'],
  },
  {
    id: 'garde-corps',
    category: 'Résidence Sécurisée',
    title: 'Garde-corps verre & aluminium',
    location: 'Rabat · Hay Riad',
    year: '2024',
    image: 'real-garde-corps-4',
    imagePos: 'center 42%',
    description: 'Balcons filants en verre trempé feuilleté avec main courante aluminium. Transparence, sécurité et vue dégagée.',
    materials: ['Verre trempé 10mm', 'Aluminium anodisé', 'Fixation latérale'],
  },
  {
    id: 'habillage',
    category: 'Architecture d’Intérieur',
    title: 'Habillage façade & loggias',
    location: 'Kénitra · Quartier résidentiel',
    year: '2023',
    image: 'real-habillage-1',
    imagePos: 'center 50%',
    description: 'Encadrements aluminium sur mesure pour loggias et baies. Finition blanc pur, lignes épurées, intégration au gros œuvre.',
    materials: ['Aluminium blanc', 'Joint EPDM', 'Pose applique'],
  },
  {
    id: 'portes',
    category: 'Entrée Prestige',
    title: 'Portes décoratives & vitrage',
    location: 'Fès · Villa privée',
    year: '2024',
    image: 'real-portes-4',
    imagePos: 'center 50%',
    description: 'Portes d’entrée aluminium avec vitrage décoratif et imposte. Isolation, sécurité et cachet pour l’entrée principale.',
    materials: ['Aluminium thermolaqué', 'Vitrage sablé', 'Serrure 5 points'],
  },
]

const filters = ['Tous', ...Array.from(new Set(portfolio.map((p) => p.category)))] as const

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>('Tous')
  const [selected, setSelected] = useState<PortfolioItem | null>(null)

  const filtered = activeFilter === 'Tous' ? portfolio : portfolio.filter((p) => p.category === activeFilter)

  return (
    <section id="portfolio" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-[0.04]" aria-hidden />

      <div className="container-x relative">
        {/* En-tête — très propre, aéré */}
        <div className="mx-auto max-w-[52rem] text-center">
          <Reveal y={14} duration={0.7}>
            <Eyebrow index="05B" tone="light" className="justify-center">
              Portfolio d’architectures
            </Eyebrow>
          </Reveal>
          <RevealText
            text="Des réalisations pensées pour durer"
            className="mx-auto mt-6 max-w-[28ch] text-[clamp(2rem,5vw,3.6rem)] leading-[0.96] tracking-[-0.03em] text-ink-900"
          />
          <Reveal y={16} delay={0.08}>
            <p className="mx-auto mt-6 max-w-[42rem] text-[0.95rem] leading-relaxed text-ink-500">
              Chaque projet est cadré pour révéler proportions, lumière et matériaux — sans artifice. Du verre à l’aluminium, du gros œuvre au détail de pose.
            </p>
          </Reveal>
        </div>

        {/* Filtres — design m9ad w bayen */}
        <Reveal y={12} delay={0.1} className="mt-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveFilter(f)}
              className={cn(
                'rounded-full border px-4 py-2 text-[0.78rem] font-medium tracking-wide transition-all duration-500',
                activeFilter === f
                  ? 'border-ink-900 bg-ink-900 text-white shadow-sm'
                  : 'border-ink-900/12 bg-white text-ink-600 hover:border-ink-900/25 hover:text-ink-900',
              )}
            >
              {f}
            </button>
          ))}
        </Reveal>

        {/* Grille — tsawr m9adin mezyan */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {filtered.map((item, i) => {
            // Alternance de formats pour un portfolio aéré et premium
            const isLarge = i === 0
            const span = isLarge ? 'md:col-span-12' : i % 3 === 1 ? 'md:col-span-7' : 'md:col-span-5'
            return (
              <Reveal key={item.id} y={24} delay={i * 0.06} className={cn('group', span)}>
                <article
                  onClick={() => setSelected(item)}
                  className="flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.6rem] border border-ink-900/8 bg-white shadow-[0_8px_30px_-20px_rgba(0,0,0,0.15)] transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.18)]"
                >
                  {/* Image m9ada — bien cadrée, pas de crop bizarre */}
                  <div className="relative overflow-hidden bg-alu-100">
                    <SmartImage
                      name={item.image}
                      alt={item.title}
                      sizes={isLarge ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
                      objectPosition={item.imagePos}
                      className={cn('w-full', isLarge ? 'aspect-[16/7.5] md:aspect-[16/7]' : 'aspect-[4/3.1]')}
                      imgClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    {/* Badge catégorie + année — très lisible */}
                    <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-full bg-white/95 px-3 py-1.5 text-[0.68rem] font-medium tracking-widest text-ink-900 shadow-sm backdrop-blur">
                        {item.category.toUpperCase()}
                      </span>
                      <span className="hidden rounded-full bg-ink-900/85 px-2.5 py-1.5 text-[0.68rem] font-medium text-white backdrop-blur sm:inline-flex">
                        {item.year}
                      </span>
                    </div>
                    {/* Flèche hover */}
                    <span className="absolute bottom-4 right-4 flex size-9 items-center justify-center rounded-full bg-white text-ink-900 opacity-0 shadow-md transition-all duration-500 group-hover:opacity-100">
                      <ArrowUpRight className="size-4" />
                    </span>
                    {/* Dégradé subtil pour lisibilité si besoin */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-60" />
                  </div>

                  {/* Texte — n9i w bayen */}
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[1.05rem] leading-tight tracking-tight text-ink-900 md:text-[1.15rem]">
                        {item.title}
                      </h3>
                    </div>

                    <div className="mt-2 flex items-center gap-1.5 text-[0.78rem] text-ink-500">
                      <MapPin className="size-3.5 shrink-0 text-accent-600" />
                      {item.location}
                    </div>

                    <p className="mt-3 line-clamp-2 text-[0.88rem] leading-relaxed text-ink-500">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.materials.map((m) => (
                        <span
                          key={m}
                          className="inline-flex items-center gap-1 rounded-full border border-ink-900/10 bg-alu-100/70 px-2.5 py-1 text-[0.68rem] text-ink-600"
                        >
                          <Layers className="size-3 opacity-60" /> {m}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-ink-900/6 pt-4">
                      <span className="flex items-center gap-1.5 text-[0.72rem] uppercase tracking-[0.14em] text-ink-400">
                        <Sparkles className="size-3 text-accent-500" /> {item.architect}
                      </span>
                      <span className="text-[0.78rem] font-medium text-ink-900 underline decoration-ink-900/15 underline-offset-4 group-hover:decoration-ink-900/40">
                        Voir le projet
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Lightbox minimal — image kbira m9ada */}
        {selected && (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/85 p-4 backdrop-blur-xl md:p-8"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-[64rem] overflow-auto rounded-[1.2rem] bg-white shadow-2xl"
            >
              <SmartImage
                name={selected.image}
                alt={selected.title}
                sizes="100vw"
                priority
                objectPosition={selected.imagePos}
                className="aspect-[16/9] w-full"
              />
              <div className="p-6 md:p-8">
                <p className="text-[0.7rem] uppercase tracking-[0.18em] text-accent-600">{selected.category}</p>
                <h3 className="mt-2 font-display text-[1.4rem] leading-none text-ink-900">{selected.title}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-[0.84rem] text-ink-500">
                  <MapPin className="size-4 text-accent-600" /> {selected.location} · {selected.year}
                </p>
                <p className="mt-4 text-[0.92rem] leading-relaxed text-ink-600">{selected.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {selected.materials.map((m) => (
                    <span key={m} className="rounded-full bg-alu-100 px-3 py-1 text-[0.74rem] text-ink-700">
                      {m}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="mt-6 rounded-full border border-ink-900/15 px-5 py-2.5 text-[0.84rem] font-medium text-ink-900 hover:bg-ink-900 hover:text-white"
                >
                  Fermer
                </button>
              </div>
              <button
                aria-label="Fermer"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

import { Factory, Users, MapPin, ArrowUpRight } from 'lucide-react'
import { Eyebrow } from '@/components/ui/SectionHeading'
import { Reveal, RevealText } from '@/components/ui/Reveal'
import { SmartImage } from '@/components/ui/SmartImage'
import { LinkButton } from '@/components/ui/Button'
import { machines, capacities, team } from '@/data/usine'
import { useCountUp, useInView } from '@/hooks'

function Capacity({ value, label, unit }: { value: number; label: string; unit: string }) {
  const { ref, inView } = useInView<HTMLDivElement>({ once: true, threshold: 0.3 })
  const anim = useCountUp(value, inView, 1400)
  return (
    <div ref={ref} className="rounded-[1.4rem] border border-ink-900/8 bg-white p-6 shadow-sm">
      <p className="font-display text-[2.2rem] leading-none text-ink-900">
        {Math.round(anim)}
        <span className="text-accent-600">{unit}</span>
      </p>
      <p className="mt-2 text-[0.78rem] tracking-wide text-ink-500">{label}</p>
    </div>
  )
}

export function Usine() {
  return (
    <section id="usine" className="relative overflow-hidden bg-alu-100 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-40" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Reveal y={14} duration={0.7}>
              <Eyebrow index="09">Usine · Kénitra</Eyebrow>
            </Reveal>
            <RevealText
              text="Gestion d’usine à Kénitra — du profilé à la pose"
              className="mt-6 max-w-xl text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.05] text-ink-900"
            />
            <Reveal y={16} delay={0.08}>
              <p className="mt-6 max-w-lg text-[0.95rem] leading-relaxed text-ink-500">
                Atelier intégré à Kénitra : usinage CNC, soudage PVC, montage verre et contrôle qualité. Vitrine publique de notre capacité — le pilotage fin se fait dans le dashboard privé.
              </p>
            </Reveal>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-[0.78rem] text-ink-500">
              <span className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-3 py-1.5 text-white">
                <MapPin className="size-3.5" /> Kénitra — Siège & atelier
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white px-3 py-1.5">
                <Factory className="size-3.5 text-accent-600" /> Centre : Kénitra
              </span>
            </div>
            <Reveal y={16} delay={0.12} className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="#admin" variant="primary" size="sm" iconRight={<ArrowUpRight className="size-4" />}>
                Accéder à l’administration
              </LinkButton>
              <LinkButton href="#contact" variant="ghost" size="sm">
                Demander une visite usine
              </LinkButton>
            </Reveal>
          </div>

          <Reveal y={24} duration={1}>
            <div className="overflow-hidden rounded-[1.6rem] border border-ink-900/10 bg-white shadow-[0_20px_60px_-30px_rgba(0,0,0,0.3)]">
              <SmartImage name="usine" alt="Atelier CRISTALU Kénitra" sizes="(max-width:768px) 100vw, 50vw" className="aspect-[4/2.6] w-full" />
              <div className="flex items-center justify-between gap-4 bg-ink-900 px-5 py-3 text-[0.72rem] text-alu-300">
                <span className="inline-flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-400" /> Atelier opérationnel
                </span>
                <span className="opacity-70">Kénitra · 06h–18h</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Capacités */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {capacities.map((c) => (
            <Capacity key={c.label} value={c.value} label={c.label} unit={c.unit} />
          ))}
        </div>

        {/* Machines + équipe */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.6rem] border border-ink-900/10 bg-white p-6 md:p-8">
            <h3 className="font-display text-[1.1rem] text-ink-900">Parc machines</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {machines.map(({ name, role, icon: Icon, capacity }) => (
                <div key={name} className="flex gap-3 rounded-2xl border border-ink-900/8 bg-alu-100/60 p-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-ink-900">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-[0.86rem] font-medium text-ink-900">{name}</p>
                    <p className="text-[0.76rem] text-ink-500">{role}</p>
                    <p className="mt-1 text-[0.72rem] font-medium text-accent-600">{capacity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.6rem] border border-ink-900/10 bg-white p-6 md:p-8">
            <h3 className="flex items-center gap-2 font-display text-[1.1rem] text-ink-900">
              <Users className="size-5 text-accent-600" /> Équipes
            </h3>
            <ul className="mt-6 space-y-4">
              {team.map((t) => (
                <li key={t.role} className="flex items-center justify-between border-b border-ink-900/6 pb-4 last:border-0">
                  <div>
                    <p className="text-[0.86rem] font-medium text-ink-900">{t.role}</p>
                    <p className="text-[0.76rem] text-ink-500">{t.name}</p>
                  </div>
                  <span className="rounded-full bg-alu-100 px-3 py-1 text-[0.72rem] font-medium text-ink-700">{t.count}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.74rem] text-ink-500">Aucun prix affiché — gestion sur devis personnalisé uniquement.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

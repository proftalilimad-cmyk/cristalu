import { useEffect, useState } from 'react'
import { Package, ListOrdered, Users, Truck, Gauge, LogOut, Lock, FileText } from 'lucide-react'
import { ordersMock, stockFamilies, capacities } from '@/data/usine'
import { LinkButton } from '@/components/ui/Button'

const LS_KEY = 'cristalu_admin_auth'

function useAuth() {
  const [authed, setAuthed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LS_KEY) === '1'
    } catch {
      return false
    }
  })
  const login = (u: string, p: string) => {
    if (u === 'admin' && p === 'admin') {
      localStorage.setItem(LS_KEY, '1')
      setAuthed(true)
      return true
    }
    return false
  }
  const logout = () => {
    localStorage.removeItem(LS_KEY)
    setAuthed(false)
  }
  return { authed, login, logout }
}

export function Admin() {
  const { authed, login, logout } = useAuth()
  const [user, setUser] = useState('admin')
  const [pass, setPass] = useState('admin')
  const [err, setErr] = useState('')
  const [tab, setTab] = useState<'commandes' | 'stock' | 'prod' | 'equipe'>('commandes')

  useEffect(() => {
    document.body.style.overflow = authed ? '' : ''
  }, [authed])

  if (!authed) {
    return (
      <div className="min-h-[70vh] bg-alu-100 py-16">
        <div className="container-x max-w-[28rem]">
          <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-white">
                <Lock className="size-5" />
              </span>
              <div>
                <h1 className="font-display text-[1.2rem] text-ink-900">Administration — Usine Kénitra</h1>
                <p className="text-[0.8rem] text-ink-500">Accès privé (démo)</p>
              </div>
            </div>
            <p className="mt-4 text-[0.82rem] text-ink-500">
              Vitrine publique + espace admin complet. Identifiants démo : <code className="rounded bg-alu-100 px-1.5 py-0.5">admin / admin</code>
            </p>
            <div className="mt-6 grid gap-3">
              <label className="text-[0.78rem] text-ink-600">
                Utilisateur
                <input
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-ink-900/15 bg-white px-3 py-2.5 text-[0.9rem] outline-none focus:border-ink-900/30"
                />
              </label>
              <label className="text-[0.78rem] text-ink-600">
                Mot de passe
                <input
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-ink-900/15 bg-white px-3 py-2.5 text-[0.9rem] outline-none focus:border-ink-900/30"
                />
              </label>
              {err && <p className="text-[0.78rem] text-red-600">{err}</p>}
              <button
                type="button"
                onClick={() => {
                  const ok = login(user, pass)
                  if (!ok) setErr('Identifiants invalides (utilise admin / admin pour la démo)')
                }}
                className="mt-2 rounded-full bg-ink-900 px-5 py-3 text-[0.9rem] font-medium text-white hover:bg-black"
              >
                Se connecter
              </button>
              <a href="#usine" className="text-center text-[0.78rem] text-ink-500 underline">
                Retour à l’usine
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-alu-100">
      <div className="sticky top-0 z-20 border-b border-ink-900/10 bg-white/90 backdrop-blur">
        <div className="container-x flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-ink-900 px-3 py-1 text-[0.68rem] font-medium tracking-widest text-white">ADMIN · KÉNITRA CENTRE</span>
            <span className="hidden text-[0.76rem] text-ink-500 md:inline">Gestion d’usine — tout (commandes, stock, prod, équipe)</span>
          </div>
          <div className="flex items-center gap-2">
            <a href="#usine" className="rounded-full border border-ink-900/15 bg-white px-3 py-1.5 text-[0.78rem] text-ink-700">
              Vitrine usine
            </a>
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-3 py-1.5 text-[0.78rem] text-white">
              <LogOut className="size-4" /> Déconnexion
            </button>
          </div>
        </div>
      </div>

      <div className="container-x py-6">
        <div className="grid gap-6 lg:grid-cols-[14rem_1fr]">
          <nav className="h-fit rounded-[1.2rem] border border-ink-900/10 bg-white p-2">
            {[
              { id: 'commandes', label: 'Commandes / Devis', icon: ListOrdered },
              { id: 'stock', label: 'Stock & matières', icon: Package },
              { id: 'prod', label: 'Production & planning', icon: Gauge },
              { id: 'equipe', label: 'Équipes', icon: Users },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id as any)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[0.84rem] ${tab === id ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-alu-100'}`}
              >
                <Icon className="size-4" /> {label}
              </button>
            ))}
            <div className="mt-3 rounded-xl bg-alu-100 p-3 text-[0.72rem] text-ink-500">
              <p className="font-medium text-ink-700">Centre : Kénitra</p>
              <p className="mt-1">11 villes · Royaume du Maroc · Tous devis sans prix affiché</p>
              <p className="mt-2 inline-flex items-center gap-1">
                <FileText className="size-3" /> Google Drive lié (apps activées)
              </p>
            </div>
          </nav>

          <div className="space-y-6">
            {tab === 'commandes' && (
              <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-[1.1rem] text-ink-900">Commandes & devis</h2>
                  <span className="text-[0.72rem] text-ink-500">{ordersMock.length} dossiers</span>
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[34rem] text-left text-[0.82rem]">
                    <thead className="text-[0.72rem] uppercase tracking-widest text-ink-400">
                      <tr>
                        <th className="py-2 font-medium">Réf</th>
                        <th className="py-2 font-medium">Client</th>
                        <th className="py-2 font-medium">Ville</th>
                        <th className="py-2 font-medium">Type</th>
                        <th className="py-2 font-medium">Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ordersMock.map((o) => (
                        <tr key={o.id} className="border-t border-ink-900/6">
                          <td className="py-3 font-medium text-ink-900">{o.id}</td>
                          <td className="py-3">{o.client}</td>
                          <td className="py-3">{o.ville}</td>
                          <td className="py-3">{o.type}</td>
                          <td className="py-3">
                            <span
                              className={`rounded-full px-2.5 py-1 text-[0.72rem] ${o.statut === 'En production' ? 'bg-amber-100 text-amber-800' : o.statut === 'Prêt' ? 'bg-emerald-100 text-emerald-800' : o.statut === 'Livré' ? 'bg-ink-900 text-white' : 'bg-alu-100 text-ink-700'}`}
                            >
                              {o.statut}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-[0.72rem] text-ink-500">Jamais de prix affiché publiquement — devis personnalisé uniquement.</p>
              </div>
            )}

            {tab === 'stock' && (
              <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                <h2 className="font-display text-[1.1rem] text-ink-900">Stock & matières</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {stockFamilies.map((s) => (
                    <div key={s.name} className="flex items-center justify-between rounded-2xl border border-ink-900/10 bg-alu-100/60 px-4 py-3">
                      <div>
                        <p className="text-[0.86rem] font-medium text-ink-900">{s.name}</p>
                        <p className={`text-[0.72rem] ${s.alert ? 'text-red-600' : 'text-ink-500'}`}>{s.alert ? 'Alerte réappro' : 'Niveau OK'}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-[1.2rem] text-ink-900">{s.stock}%</p>
                        <div className="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-ink-900/10">
                          <div className={`h-full ${s.alert ? 'bg-red-500' : 'bg-ink-900'}`} style={{ width: `${s.stock}%` }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'prod' && (
              <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                <h2 className="font-display text-[1.1rem] text-ink-900">Production & planning</h2>
                <div className="mt-4 grid gap-3 md:grid-cols-4">
                  {capacities.map((c) => (
                    <div key={c.label} className="rounded-2xl bg-ink-900 p-4 text-white">
                      <p className="text-[0.72rem] uppercase tracking-widest opacity-70">{c.label}</p>
                      <p className="mt-2 font-display text-[1.6rem]">{c.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <LinkButton href="#contact" size="sm" variant="primary">
                    Planifier une fabrication
                  </LinkButton>
                  <span className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-alu-100 px-3 py-1.5 text-[0.72rem] text-ink-600">
                    <Truck className="size-4" /> Centre logistique : Kénitra
                  </span>
                </div>
              </div>
            )}

            {tab === 'equipe' && (
              <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                <h2 className="font-display text-[1.1rem] text-ink-900">Équipes</h2>
                <ul className="mt-4 divide-y divide-ink-900/8">
                  <li className="flex items-center justify-between py-3">
                    <span className="text-[0.86rem] text-ink-700">Atelier Kénitra — 12 personnes</span>
                    <span className="text-[0.72rem] text-ink-500">Chef d’atelier</span>
                  </li>
                  <li className="flex items-center justify-between py-3">
                    <span className="text-[0.86rem] text-ink-700">Pose & SAV — 8 poseurs</span>
                    <span className="text-[0.72rem] text-ink-500">Terrain</span>
                  </li>
                  <li className="flex items-center justify-between py-3">
                    <span className="text-[0.86rem] text-ink-700">Bureau d’études — 3 techniciens</span>
                    <span className="text-[0.72rem] text-ink-500">Conception</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

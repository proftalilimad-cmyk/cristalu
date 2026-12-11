import { useMemo, useState } from 'react'
import {
  LayoutDashboard, FileText, ListOrdered, Receipt, Package, Factory, Users, Truck, LogOut, Lock, Search, Plus, Download, FilePlus, ArrowUpRight,
  AlertTriangle, Check, Clock3, Wallet, TrendingUp,
} from 'lucide-react'
import {
  ordersMock, devisMock, facturesMock, stockMock, clientsMock, fournisseursMock, productionMock, capacities,
} from '@/data/usine'

// ── Auth minimal (démo) ───────────────────────────────────────────
const LS_KEY = 'cristalu_admin_auth'
function useAuth() {
  const [authed, setAuthed] = useState<boolean>(() => {
    try { return localStorage.getItem(LS_KEY) === '1' } catch { return false }
  })
  const login = (u: string, p: string) => {
    if (u === 'admin' && p === 'admin') { localStorage.setItem(LS_KEY, '1'); setAuthed(true); return true }
    return false
  }
  const logout = () => { localStorage.removeItem(LS_KEY); setAuthed(false) }
  return { authed, login, logout }
}

type TabId = 'dashboard' | 'devis' | 'commandes' | 'factures' | 'stock' | 'production' | 'clients'
const TABS: { id: TabId; label: string; icon: any }[] = [
  { id: 'dashboard', label: 'Vue d’ensemble', icon: LayoutDashboard },
  { id: 'devis', label: 'Devis', icon: FileText },
  { id: 'commandes', label: 'Commandes', icon: ListOrdered },
  { id: 'factures', label: 'Factures', icon: Receipt },
  { id: 'stock', label: 'Stock', icon: Package },
  { id: 'production', label: 'Production', icon: Factory },
  { id: 'clients', label: 'Clients & fournisseurs', icon: Users },
]

function fmtDH(n: number) { return new Intl.NumberFormat('fr-MA').format(n) + ' DH' }
function ttc(ht: number, tva: number) { return ht * (1 + tva / 100) }

// ── Petits badges statut ─────────────────────────────────────────
function Badge({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'neutral' | 'ok' | 'warn' | 'bad' | 'dark' }) {
  const cls = tone === 'ok' ? 'bg-emerald-100 text-emerald-800'
    : tone === 'warn' ? 'bg-amber-100 text-amber-800'
    : tone === 'bad' ? 'bg-red-100 text-red-700'
    : tone === 'dark' ? 'bg-ink-900 text-white'
    : 'bg-alu-100 text-ink-700'
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.72rem] ${cls}`}>{children}</span>
}

// ── Page ─────────────────────────────────────────────────────────
export function Admin() {
  const { authed, login, logout } = useAuth()
  const [user, setUser] = useState('admin')
  const [pass, setPass] = useState('admin')
  const [err, setErr] = useState('')
  const [tab, setTab] = useState<TabId>('dashboard')
  const [q, setQ] = useState('')

  // Filtres globaux (recherche simple sur le tab actif)
  const filteredDevis = useMemo(() => {
    if (!q) return devisMock
    const s = q.toLowerCase()
    return devisMock.filter(d => [d.id, d.client, d.ville, d.objet, d.statut].join(' ').toLowerCase().includes(s))
  }, [q])
  const filteredOrders = useMemo(() => {
    if (!q) return ordersMock
    const s = q.toLowerCase()
    return ordersMock.filter(o => [o.id, o.client, o.ville, o.type, o.statut].join(' ').toLowerCase().includes(s))
  }, [q])
  const filteredFactures = useMemo(() => {
    if (!q) return facturesMock
    const s = q.toLowerCase()
    return facturesMock.filter(f => [f.id, f.commandeId, f.client, f.ville, f.statut].join(' ').toLowerCase().includes(s))
  }, [q])
  const filteredStock = useMemo(() => {
    if (!q) return stockMock
    const s = q.toLowerCase()
    return stockMock.filter(st => [st.ref, st.designation, st.famille, st.fournisseur].join(' ').toLowerCase().includes(s))
  }, [q])

  // Totaux dashboard
  const kpiDevisEnCours = devisMock.filter(d => d.statut === 'Envoyé' || d.statut === 'Brouillon').length
  const kpiProd = ordersMock.filter(o => o.statut === 'En production').length
  const kpiAlertStock = stockMock.filter(s => s.qte <= s.seuil).length
  const totalFacturesHT = facturesMock.reduce((a, f) => a + f.totalHT, 0)

  if (!authed) {
    return (
      <div className="min-h-[72vh] bg-alu-100 py-16">
        <div className="container-x max-w-[26rem]">
          <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-white"><Lock className="size-5" /></span>
              <div><h1 className="font-display text-[1.15rem] text-ink-900">Administration — Usine Kénitra</h1><p className="text-[0.78rem] text-ink-500">Accès privé — démo</p></div>
            </div>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-ink-500">Identifiants démo : <code className="rounded bg-alu-100 px-1.5 py-0.5">admin / admin</code> · Données d’exemple, centre Kénitra (11 villes · jamais de prix côté vitrine).</p>
            <div className="mt-6 grid gap-3">
              <label className="text-[0.78rem] text-ink-600">Utilisateur<input value={user} onChange={e => setUser(e.target.value)} className="mt-1 w-full rounded-xl border border-ink-900/15 bg-white px-3 py-2.5 text-[0.9rem] outline-none focus:border-ink-900/30" /></label>
              <label className="text-[0.78rem] text-ink-600">Mot de passe<input type="password" value={pass} onChange={e => setPass(e.target.value)} className="mt-1 w-full rounded-xl border border-ink-900/15 bg-white px-3 py-2.5 text-[0.9rem] outline-none focus:border-ink-900/30" /></label>
              {err && <p className="text-[0.78rem] text-red-600">{err}</p>}
              <button type="button" onClick={() => { const ok = login(user, pass); if (!ok) setErr('Identifiants invalides — essaie admin / admin') }} className="mt-1 rounded-full bg-ink-900 px-5 py-3 text-[0.9rem] font-medium text-white hover:bg-black">Se connecter</button>
              <a href="#usine" className="text-center text-[0.78rem] text-ink-500 underline">Retour à l’usine</a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-alu-100">
      {/* Top bar */}
      <div className="sticky top-0 z-20 border-b border-ink-900/10 bg-white/90 backdrop-blur">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-ink-900 px-3 py-1 text-[0.68rem] font-medium tracking-widest text-white">ADMIN · KÉNITRA CENTRE</span>
            <span className="hidden text-[0.76rem] text-ink-500 md:inline">Usine — stock · devis · commandes · factures · production · clients</span>
          </div>
          <div className="flex items-center gap-2">
            <a href="#usine" className="rounded-full border border-ink-900/15 bg-white px-3 py-1.5 text-[0.78rem] text-ink-700">Vitrine usine</a>
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-3.5 py-1.5 text-[0.78rem] text-white"><LogOut className="size-4" /> Quitter</button>
          </div>
        </div>
      </div>

      <div className="container-x py-6">
        <div className="grid gap-6 lg:grid-cols-[15rem_1fr]">
          {/* Sidebar */}
          <aside className="h-fit rounded-[1.2rem] border border-ink-900/10 bg-white p-2 lg:sticky lg:top-[4.5rem]">
            <nav className="grid gap-1">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => { setTab(id); setQ('') }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[0.84rem] ${tab === id ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-alu-100'}`}>
                  <Icon className="size-4 shrink-0" /> <span className="truncate">{label}</span>
                </button>
              ))}
            </nav>
            <div className="mt-3 rounded-xl bg-alu-100 p-3 text-[0.72rem] leading-relaxed text-ink-500">
              <p className="font-medium text-ink-700">Centre logistique : Kénitra</p>
              <p className="mt-1">Royaume du Maroc — 11 villes desservies · Siège & usine</p>
              <p className="mt-2 inline-flex items-center gap-1.5"><Wallet className="size-3.5" /> Google Drive & Docs activés (export devis/factures)</p>
              <div className="mt-3 flex gap-2">
                <a href="#contact" className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[0.72rem] text-ink-700 ring-1 ring-ink-900/10">Support <ArrowUpRight className="size-3" /></a>
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className="min-w-0 space-y-6">
            {/* Search bar (sauf dashboard/clients-production qui ont leurs propres filtres) */}
            {(tab === 'devis' || tab === 'commandes' || tab === 'factures' || tab === 'stock') && (
              <div className="flex flex-wrap items-center gap-3 rounded-[1.2rem] border border-ink-900/10 bg-white px-3 py-3">
                <div className="flex min-w-[16rem] flex-1 items-center gap-2 rounded-full border border-ink-900/10 bg-alu-100 px-3 py-2">
                  <Search className="size-4 text-ink-400" />
                  <input value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher (réf, client, ville, statut)…" className="w-full bg-transparent text-[0.84rem] outline-none placeholder:text-ink-400" />
                </div>
                <span className="text-[0.78rem] text-ink-500">{tab === 'devis' ? `${filteredDevis.length} devis` : tab === 'commandes' ? `${filteredOrders.length} commandes` : tab === 'factures' ? `${filteredFactures.length} factures` : `${filteredStock.length} articles`}</span>
                <div className="ml-auto flex gap-2">
                  <button type="button" className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-[0.78rem] text-white"><Plus className="size-4" /> Nouveau</button>
                </div>
              </div>
            )}

            {tab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid gap-3 md:grid-cols-4">
                  <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5"><p className="text-[0.72rem] uppercase tracking-widest text-ink-400">Devis en cours</p><p className="mt-2 flex items-center gap-2 font-display text-[1.9rem] text-ink-900">{kpiDevisEnCours} <FileText className="size-5 text-ink-400" /></p><p className="mt-1 text-[0.72rem] text-ink-500">Brouillon + Envoyé</p></div>
                  <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5"><p className="text-[0.72rem] uppercase tracking-widest text-ink-400">En production</p><p className="mt-2 flex items-center gap-2 font-display text-[1.9rem] text-ink-900">{kpiProd} <Factory className="size-5 text-amber-500" /></p><p className="mt-1 text-[0.72rem] text-ink-500">Atelier Kénitra</p></div>
                  <div className="rounded-[1.4rem] bg-ink-900 p-5 text-white"><p className="text-[0.72rem] uppercase tracking-widest opacity-60">Facturation HT</p><p className="mt-2 font-display text-[1.6rem]">{fmtDH(totalFacturesHT)}</p><p className="mt-1 text-[0.72rem] opacity-70">4 factures · {facturesMock.filter(f => f.statut === 'Payée').length} payées</p></div>
                  <div className={`rounded-[1.4rem] border p-5 ${kpiAlertStock ? 'border-red-200 bg-red-50' : 'border-ink-900/10 bg-white'}`} ><p className="text-[0.72rem] uppercase tracking-widest text-ink-400">Alertes stock</p><p className={`mt-2 flex items-center gap-2 font-display text-[1.9rem] ${kpiAlertStock ? 'text-red-600' : 'text-ink-900'}`}>{kpiAlertStock} <AlertTriangle className={`size-5 ${kpiAlertStock ? 'text-red-500' : 'text-ink-400'}`} /></p><p className="mt-1 text-[0.72rem] text-ink-500">Seuil bas · réappro à prévoir</p></div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5">
                    <div className="flex items-center justify-between"><h2 className="font-display text-[1.05rem] text-ink-900">Flux récent</h2><a href="#contact" className="inline-flex items-center gap-1 text-[0.72rem] text-ink-500">Ouvrir planning <ArrowUpRight className="size-3.5" /></a></div>
                    <ul className="mt-4 space-y-3">
                      {ordersMock.slice(0, 3).map(o => (
                        <li key={o.id} className="flex items-center justify-between rounded-2xl bg-alu-100 px-4 py-3">
                          <div><p className="text-[0.84rem] font-medium text-ink-900">{o.id} · {o.client}</p><p className="text-[0.72rem] text-ink-500">{o.ville} · {o.type}</p></div>
                          <Badge tone={o.statut === 'En production' ? 'warn' : o.statut === 'Prêt' ? 'ok' : o.statut === 'Livré' ? 'dark' : 'neutral'}>{o.statut}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5">
                    <h2 className="font-display text-[1.05rem] text-ink-900">Capacités usine</h2>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {capacities.map(c => (
                        <div key={c.label} className="rounded-2xl bg-ink-900 p-4 text-white"><p className="text-[0.68rem] uppercase tracking-widest opacity-60">{c.label}</p><p className="mt-1 font-display text-[1.35rem]">{c.value}{c.unit}</p></div>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2 text-[0.72rem] text-ink-500"><span className="inline-flex items-center gap-1"><Check className="size-3.5 text-emerald-500" /> CNC 0.1 mm</span><span className="inline-flex items-center gap-1"><Check className="size-3.5 text-emerald-500" /> Contrôle qualité</span><span className="inline-flex items-center gap-1"><TrendingUp className="size-3.5" /> SAV 2.1 %</span></div>
                  </div>
                </div>

                <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5">
                  <h2 className="font-display text-[1.05rem] text-ink-900">Actions rapides</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button onClick={() => setTab('devis')} className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-[0.82rem] text-white"><FilePlus className="size-4" /> Créer un devis</button>
                    <button onClick={() => setTab('factures')} className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 bg-white px-4 py-2 text-[0.82rem] text-ink-700"><Receipt className="size-4" /> Émettre une facture</button>
                    <button onClick={() => setTab('stock')} className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 bg-white px-4 py-2 text-[0.82rem] text-ink-700"><Package className="size-4" /> Mouvement stock</button>
                  </div>
                  <p className="mt-3 text-[0.72rem] text-ink-500">Export PDF / Google Docs possible depuis Devis & Factures (icône <Download className="inline size-3" />).</p>
                </div>
              </div>
            )}

            {tab === 'devis' && (
              <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-[1.1rem] text-ink-900">Devis</h2><span className="text-[0.72rem] text-ink-500">{filteredDevis.length} dossiers · Centre Kénitra</span></div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[44rem] border-collapse text-left text-[0.82rem]">
                    <thead className="text-[0.70rem] uppercase tracking-widest text-ink-400"><tr><th className="py-2 font-medium">Réf</th><th className="py-2 font-medium">Client</th><th className="py-2 font-medium">Ville</th><th className="py-2 font-medium">Objet</th><th className="py-2 font-medium">Échéance</th><th className="py-2 font-medium">Total TTC</th><th className="py-2 font-medium">Statut</th><th className="py-2 font-medium">Actions</th></tr></thead>
                    <tbody>
                      {filteredDevis.map(d => (
                        <tr key={d.id} className="border-t border-ink-900/6">
                          <td className="py-3 font-medium text-ink-900">{d.id}</td>
                          <td className="py-3">{d.client}</td>
                          <td className="py-3">{d.ville}</td>
                          <td className="py-3 max-w-[16rem] truncate" title={d.objet}>{d.objet}</td>
                          <td className="py-3 text-ink-500">{d.echeance}</td>
                          <td className="py-3 font-medium">{fmtDH(ttc(d.totalHT, d.tva))}</td>
                          <td className="py-3"><Badge tone={d.statut === 'Accepté' ? 'ok' : d.statut === 'Envoyé' ? 'warn' : d.statut === 'Refusé' ? 'bad' : 'neutral'}>{d.statut}</Badge></td>
                          <td className="py-3"><div className="flex gap-1"><button className="rounded-full border border-ink-900/10 p-1.5 hover:bg-alu-100" title="Télécharger PDF"><Download className="size-3.5" /></button><button className="rounded-full border border-ink-900/10 p-1.5 hover:bg-alu-100" title="Envoyer"><FilePlus className="size-3.5" /></button></div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-[0.72rem] leading-relaxed text-ink-500">Devis internes — jamais affichés côté vitrine. Conversion en commande en 1 clic quand Accepté.</p>
              </div>
            )}

            {tab === 'commandes' && (
              <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between"><h2 className="font-display text-[1.1rem] text-ink-900">Commandes</h2><span className="text-[0.72rem] text-ink-500">{filteredOrders.length} dossiers</span></div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[36rem] text-left text-[0.82rem]">
                    <thead className="text-[0.70rem] uppercase tracking-widest text-ink-400"><tr><th className="py-2 font-medium">Réf</th><th className="py-2 font-medium">Client</th><th className="py-2 font-medium">Ville</th><th className="py-2 font-medium">Type</th><th className="py-2 font-medium">Devis lié</th><th className="py-2 font-medium">Statut</th></tr></thead>
                    <tbody>{filteredOrders.map(o => (
                      <tr key={o.id} className="border-t border-ink-900/6">
                        <td className="py-3 font-medium text-ink-900">{o.id}</td><td className="py-3">{o.client}</td><td className="py-3">{o.ville}</td><td className="py-3">{o.type}</td><td className="py-3 text-ink-500">{o.devisId ?? '—'}</td>
                        <td className="py-3"><Badge tone={o.statut === 'En production' ? 'warn' : o.statut === 'Prêt' ? 'ok' : o.statut === 'Livré' || o.statut === 'Facturé' ? 'dark' : 'neutral'}>{o.statut}</Badge></td>
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === 'factures' && (
              <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-[1.1rem] text-ink-900">Factures</h2><span className="inline-flex items-center gap-2 text-[0.72rem] text-ink-500"><Clock3 className="size-4" /> Échéances · {facturesMock.filter(f => f.statut === 'En retard').length} en retard</span></div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[42rem] text-left text-[0.82rem]">
                    <thead className="text-[0.70rem] uppercase tracking-widest text-ink-400"><tr><th className="py-2 font-medium">Facture</th><th className="py-2 font-medium">Commande</th><th className="py-2 font-medium">Client</th><th className="py-2 font-medium">Échéance</th><th className="py-2 font-medium">Total TTC</th><th className="py-2 font-medium">Acompte</th><th className="py-2 font-medium">Statut</th><th className="py-2 font-medium">PDF</th></tr></thead>
                    <tbody>{filteredFactures.map(f => (
                      <tr key={f.id} className="border-t border-ink-900/6">
                        <td className="py-3 font-medium text-ink-900">{f.id}</td><td className="py-3 text-ink-600">{f.commandeId}</td><td className="py-3">{f.client} <span className="text-ink-400">· {f.ville}</span></td><td className="py-3">{f.echeance}</td><td className="py-3 font-medium">{fmtDH(ttc(f.totalHT, f.tva))}</td><td className="py-3">{f.acompte ? fmtDH(f.acompte) : '—'}</td>
                        <td className="py-3"><Badge tone={f.statut === 'Payée' ? 'ok' : f.statut === 'Émise' ? 'warn' : f.statut === 'En retard' ? 'bad' : 'neutral'}>{f.statut}</Badge></td>
                        <td className="py-3"><button className="rounded-full border border-ink-900/10 p-1.5 hover:bg-alu-100"><Download className="size-3.5" /></button></td>
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-[0.72rem]"><span className="rounded-full bg-ink-900 px-3 py-1.5 text-white">Total HT facturé : {fmtDH(totalFacturesHT)}</span><span className="rounded-full border border-ink-900/10 bg-alu-100 px-3 py-1.5 text-ink-600">TVA 20 % incluse · Export Drive possible</span></div>
              </div>
            )}

            {tab === 'stock' && (
              <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between"><h2 className="font-display text-[1.1rem] text-ink-900">Stock & matières</h2><span className="text-[0.72rem] text-ink-500">Kénitra · {stockMock.length} références · {stockMock.filter(s => s.qte <= s.seuil).length} alertes</span></div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[40rem] text-left text-[0.82rem]">
                    <thead className="text-[0.70rem] uppercase tracking-widest text-ink-400"><tr><th className="py-2 font-medium">Réf</th><th className="py-2 font-medium">Désignation</th><th className="py-2 font-medium">Famille</th><th className="py-2 font-medium">Qté</th><th className="py-2 font-medium">Seuil</th><th className="py-2 font-medium">État</th><th className="py-2 font-medium">Fournisseur</th></tr></thead>
                    <tbody>{filteredStock.map(s => {
                      const low = s.qte <= s.seuil
                      return (
                        <tr key={s.id} className="border-t border-ink-900/6">
                          <td className="py-3 font-medium text-ink-900">{s.ref}</td><td className="py-3">{s.designation}</td><td className="py-3 text-ink-500">{s.famille}</td><td className="py-3 font-medium">{s.qte} {s.unite}</td><td className="py-3 text-ink-500">{s.seuil} {s.unite}</td>
                          <td className="py-3">{low ? <Badge tone="bad">Réappro</Badge> : <Badge tone="ok">OK</Badge>}</td><td className="py-3 text-ink-500">{s.fournisseur}</td>
                        </tr>
                      )
                    })}</tbody>
                  </table>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-alu-100 px-3 py-1.5 text-[0.72rem] text-ink-600"><Truck className="size-4" /> Centre : Kénitra — délais 3–15 j</span>
                </div>
              </div>
            )}

            {tab === 'production' && (
              <div className="space-y-6">
                <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-[1.1rem] text-ink-900">Planning production</h2><span className="text-[0.72rem] text-ink-500">Atelier Kénitra · suivi par étape</span></div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[34rem] text-left text-[0.82rem]">
                      <thead className="text-[0.70rem] uppercase tracking-widest text-ink-400"><tr><th className="py-2 font-medium">Tâche</th><th className="py-2 font-medium">Commande</th><th className="py-2 font-medium">Étape</th><th className="py-2 font-medium">Atelier</th><th className="py-2 font-medium">Prévu</th><th className="py-2 font-medium">Statut</th></tr></thead>
                      <tbody>{productionMock.map(p => (
                        <tr key={p.id} className="border-t border-ink-900/6">
                          <td className="py-3 font-medium text-ink-900">{p.id}</td><td className="py-3">{p.commandeId}</td><td className="py-3">{p.etape}</td><td className="py-3">{p.atelier}</td><td className="py-3">{p.datePrev}</td>
                          <td className="py-3"><Badge tone={p.statut === 'Fait' ? 'ok' : p.statut === 'En cours' ? 'warn' : 'neutral'}>{p.statut}</Badge></td>
                        </tr>
                      ))}</tbody>
                    </table>
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-4">
                  {capacities.map(c => (
                    <div key={c.label} className="rounded-2xl bg-ink-900 p-4 text-white"><p className="text-[0.68rem] uppercase tracking-widest opacity-60">{c.label}</p><p className="mt-2 font-display text-[1.4rem]">{c.value}{c.unit}</p></div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'clients' && (
              <div className="space-y-6">
                <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between"><h2 className="font-display text-[1.1rem] text-ink-900">Clients</h2><span className="text-[0.72rem] text-ink-500">{clientsMock.length} clients · 11 villes</span></div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[30rem] text-left text-[0.82rem]">
                      <thead className="text-[0.70rem] uppercase tracking-widest text-ink-400"><tr><th className="py-2 font-medium">ID</th><th className="py-2 font-medium">Nom</th><th className="py-2 font-medium">Ville</th><th className="py-2 font-medium">Type</th><th className="py-2 font-medium">Téléphone</th></tr></thead>
                      <tbody>{clientsMock.map(c => (
                        <tr key={c.id} className="border-t border-ink-900/6"><td className="py-3 font-medium text-ink-900">{c.id}</td><td className="py-3">{c.nom}</td><td className="py-3">{c.ville}</td><td className="py-3"><Badge>{c.type}</Badge></td><td className="py-3">{c.tel}</td></tr>
                      ))}</tbody>
                    </table>
                  </div>
                </div>
                <div className="rounded-[1.4rem] border border-ink-900/10 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between"><h2 className="font-display text-[1.1rem] text-ink-900">Fournisseurs</h2><span className="text-[0.72rem] text-ink-500">{fournisseursMock.length} fournisseurs</span></div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[32rem] text-left text-[0.82rem]">
                      <thead className="text-[0.70rem] uppercase tracking-widest text-ink-400"><tr><th className="py-2 font-medium">ID</th><th className="py-2 font-medium">Nom</th><th className="py-2 font-medium">Catégorie</th><th className="py-2 font-medium">Contact</th><th className="py-2 font-medium">Délai</th></tr></thead>
                      <tbody>{fournisseursMock.map(f => (
                        <tr key={f.id} className="border-t border-ink-900/6"><td className="py-3 font-medium text-ink-900">{f.id}</td><td className="py-3">{f.nom}</td><td className="py-3">{f.categorie}</td><td className="py-3 text-ink-500">{f.contact}</td><td className="py-3">{f.delai}</td></tr>
                      ))}</tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            <p className="text-center text-[0.72rem] text-ink-400">Dashboard privé · données d’exemple · centre Kénitra · export Drive/Docs disponible sur devis & factures (apps activées).</p>
          </div>
        </div>
      </div>
    </div>
  )
}

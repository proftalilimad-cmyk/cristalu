import type { LucideIcon } from 'lucide-react'
import { Cog, ShieldCheck, Gauge, Factory } from 'lucide-react'

export type Machine = {
  name: string
  role: string
  icon: LucideIcon
  capacity: string
}

export const machines: Machine[] = [
  { name: 'Centre d’usinage CNC', role: 'Découpe & usinage profilés alu/PVC', icon: Cog, capacity: '0.1 mm précision' },
  { name: 'Soudage PVC 4 têtes', role: 'Assemblage huisseries PVC', icon: Factory, capacity: '120 cadres / jour' },
  { name: 'Table de montage verre', role: 'Vitrage double & feuilleté', icon: ShieldCheck, capacity: '80 vitrages / j' },
  { name: 'Plieuse & cintreuse', role: 'Profilés cintrés & sur-mesure', icon: Gauge, capacity: 'Rayon 40 cm' },
]

export const capacities = [
  { label: 'Fenêtres / mois', value: 450, unit: '' },
  { label: 'Baies coulissantes', value: 120, unit: '' },
  { label: 'm² vitrage / mois', value: 800, unit: '' },
  { label: 'Taux SAV', value: 2.1, unit: '%' },
]

export const stockFamilies = [
  { name: 'Profilés aluminium', stock: 82, alert: false },
  { name: 'Profilés PVC', stock: 64, alert: false },
  { name: 'Verre & vitrage', stock: 45, alert: true },
  { name: 'Quincaillerie', stock: 91, alert: false },
]

export type Order = {
  id: string
  client: string
  ville: string
  type: string
  statut: 'Devis' | 'En production' | 'Prêt' | 'Livré'
  date: string
  montant: string
}

export const ordersMock: Order[] = [
  { id: 'CMD-2024-118', client: 'Villa Palmeraie', ville: 'Marrakech', type: '8 baies XXL + volets', statut: 'En production', date: '2024-11-20', montant: '—' },
  { id: 'DEV-2024-412', client: 'Immeuble Marina', ville: 'Tanger', type: 'Façade vitrée 4 niveaux', statut: 'Devis', date: '2024-11-18', montant: '—' },
  { id: 'CMD-2024-115', client: 'Résidence Hay Riad', ville: 'Rabat', type: '12 garde-corps verre', statut: 'Prêt', date: '2024-11-15', montant: '—' },
  { id: 'CMD-2024-103', client: 'Villa privée', ville: 'Fès', type: 'Portes + habillage', statut: 'Livré', date: '2024-11-10', montant: '—' },
]

export const team = [
  { role: 'Chef d’atelier', name: 'Atelier Kénitra', count: '12 personnes' },
  { role: 'Pose & SAV', name: 'Équipes terrain', count: '8 poseurs' },
  { role: 'Bureau d’études', name: 'Conception', count: '3 techniciens' },
]

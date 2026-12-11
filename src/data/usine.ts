import type { LucideIcon } from 'lucide-react'
import { Cog, ShieldCheck, Gauge, Factory } from 'lucide-react'

// ── Vitrine publique ───────────────────────────────────────────────
export type Machine = { name: string; role: string; icon: LucideIcon; capacity: string }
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
export const team = [
  { role: 'Chef d’atelier', name: 'Atelier Kénitra', count: '12 personnes' },
  { role: 'Pose & SAV', name: 'Équipes terrain', count: '8 poseurs' },
  { role: 'Bureau d’études', name: 'Conception', count: '3 techniciens' },
]

// ── Dashboard pro — modèles complets ──────────────────────────────
export type Client = { id: string; nom: string; ville: string; tel: string; type: 'Particulier' | 'Promoteur' | 'Architecte' | 'Entreprise' }
export const clientsMock: Client[] = [
  { id: 'CLI-001', nom: 'Villa Palmeraie', ville: 'Marrakech', tel: '06 12 34 56 78', type: 'Particulier' },
  { id: 'CLI-002', nom: 'Immeuble Marina', ville: 'Tanger', tel: '06 98 76 54 32', type: 'Promoteur' },
  { id: 'CLI-003', nom: 'Cabinet Atlas Archi', ville: 'Rabat', tel: '05 37 11 22 33', type: 'Architecte' },
  { id: 'CLI-004', nom: 'Résidence Hay Riad', ville: 'Rabat', tel: '06 55 44 33 22', type: 'Promoteur' },
  { id: 'CLI-005', nom: 'Villa privée Agdal', ville: 'Fès', tel: '06 77 88 99 00', type: 'Particulier' },
  { id: 'CLI-006', nom: 'Hôtel Mazagan', ville: 'El Jadida', tel: '05 23 99 88 77', type: 'Entreprise' },
]

export type Fournisseur = { id: string; nom: string; categorie: string; contact: string; delai: string }
export const fournisseursMock: Fournisseur[] = [
  { id: 'FOUR-01', nom: 'AluProfil Maroc', categorie: 'Profilés aluminium', contact: 'contact@aluprofil.ma', delai: '7 j' },
  { id: 'FOUR-02', nom: 'PVC Tech Europe', categorie: 'Profilés PVC', contact: 'supply@pvctech.eu', delai: '15 j' },
  { id: 'FOUR-03', nom: 'Verre du Nord', categorie: 'Vitrage & verre', contact: 'vente@verredunord.ma', delai: '5 j' },
  { id: 'FOUR-04', nom: 'Quinca Pro', categorie: 'Quincaillerie', contact: 'hello@quincapro.ma', delai: '3 j' },
  { id: 'FOUR-05', nom: 'IsoSystems', categorie: 'Joints & étanchéité', contact: 'info@isosys.ma', delai: '10 j' },
]

export type StockItem = { id: string; ref: string; designation: string; famille: string; qte: number; unite: string; seuil: number; fournisseur: string }
export const stockMock: StockItem[] = [
  { id: 'ST-001', ref: 'ALU-60A-BLANC', designation: 'Profilé ALU dormant 60A blanc', famille: 'Profilés aluminium', qte: 340, unite: 'ml', seuil: 100, fournisseur: 'AluProfil Maroc' },
  { id: 'ST-002', ref: 'PVC-70-GRIS', designation: 'Profilé PVC ouvrant 70 anthracite', famille: 'Profilés PVC', qte: 62, unite: 'ml', seuil: 80, fournisseur: 'PVC Tech Europe' },
  { id: 'ST-003', ref: 'V-DV-28-CL', designation: 'Double vitrage 28mm clair', famille: 'Verre & vitrage', qte: 18, unite: 'm²', seuil: 30, fournisseur: 'Verre du Nord' },
  { id: 'ST-004', ref: 'Q-PAUM-CR-16', designation: 'Paumelle alu chromée 16mm', famille: 'Quincaillerie', qte: 420, unite: 'pce', seuil: 50, fournisseur: 'Quinca Pro' },
  { id: 'ST-005', ref: 'JT-EPDM-NOIR', designation: 'Joint EPDM noir', famille: 'Joints & étanchéité', qte: 880, unite: 'ml', seuil: 200, fournisseur: 'IsoSystems' },
  { id: 'ST-006', ref: 'ALU-COUV-APV-70', designation: 'Couvre-joint alu APV 70', famille: 'Profilés aluminium', qte: 155, unite: 'ml', seuil: 100, fournisseur: 'AluProfil Maroc' },
]

export type DevisStatut = 'Brouillon' | 'Envoyé' | 'Accepté' | 'Refusé' | 'Expiré'
export type Devis = { id: string; clientId: string; client: string; ville: string; objet: string; date: string; echeance: string; statut: DevisStatut; totalHT: number; tva: number }
export const devisMock: Devis[] = [
  { id: 'DEV-2024-412', clientId: 'CLI-002', client: 'Immeuble Marina', ville: 'Tanger', objet: 'Façade vitrée 4 niveaux — 42 châssis', date: '2024-11-18', echeance: '2024-12-18', statut: 'Envoyé', totalHT: 184500, tva: 20 },
  { id: 'DEV-2024-409', clientId: 'CLI-003', client: 'Cabinet Atlas Archi', ville: 'Rabat', objet: '8 portes coulissantes galandage', date: '2024-11-14', echeance: '2024-12-14', statut: 'Accepté', totalHT: 67200, tva: 20 },
  { id: 'DEV-2024-405', clientId: 'CLI-001', client: 'Villa Palmeraie', ville: 'Marrakech', objet: 'Villa — 14 fenêtres + pergola', date: '2024-11-08', echeance: '2024-12-08', statut: 'Brouillon', totalHT: 93500, tva: 20 },
  { id: 'DEV-2024-401', clientId: 'CLI-006', client: 'Hôtel Mazagan', ville: 'El Jadida', objet: 'Rénovation 36 baies hôtel', date: '2024-11-02', echeance: '2024-12-02', statut: 'Accepté', totalHT: 248900, tva: 20 },
]

export type OrderStatut = 'Devis' | 'En production' | 'Prêt' | 'Livré' | 'Facturé'
export type Order = { id: string; clientId?: string; client: string; ville: string; type: string; statut: OrderStatut; date: string; montant: string; devisId?: string }
export const ordersMock: Order[] = [
  { id: 'CMD-2024-118', clientId: 'CLI-001', client: 'Villa Palmeraie', ville: 'Marrakech', type: '8 baies XXL + volets', statut: 'En production', date: '2024-11-20', montant: '—', devisId: 'DEV-2024-405' },
  { id: 'CMD-2024-115', clientId: 'CLI-004', client: 'Résidence Hay Riad', ville: 'Rabat', type: '12 garde-corps verre', statut: 'Prêt', date: '2024-11-15', montant: '—', devisId: 'DEV-2024-409' },
  { id: 'CMD-2024-103', clientId: 'CLI-005', client: 'Villa privée', ville: 'Fès', type: 'Portes + habillage entrée', statut: 'Livré', date: '2024-11-10', montant: '—' },
  { id: 'CMD-2024-099', clientId: 'CLI-006', client: 'Hôtel Mazagan', ville: 'El Jadida', type: '36 baies hôtel — phase 1', statut: 'Facturé', date: '2024-11-05', montant: '—', devisId: 'DEV-2024-401' },
]

export type FactureStatut = 'Brouillon' | 'Émise' | 'Payée' | 'En retard' | 'Partiel'
export type Facture = { id: string; commandeId: string; client: string; ville: string; date: string; echeance: string; statut: FactureStatut; totalHT: number; tva: number; acompte?: number }
export const facturesMock: Facture[] = [
  { id: 'FAC-2024-088', commandeId: 'CMD-2024-099', client: 'Hôtel Mazagan', ville: 'El Jadida', date: '2024-11-22', echeance: '2024-12-22', statut: 'Émise', totalHT: 248900, tva: 20, acompte: 74670 },
  { id: 'FAC-2024-086', commandeId: 'CMD-2024-103', client: 'Villa privée', ville: 'Fès', date: '2024-11-18', echeance: '2024-11-30', statut: 'Payée', totalHT: 54200, tva: 20 },
  { id: 'FAC-2024-082', commandeId: 'CMD-2024-115', client: 'Résidence Hay Riad', ville: 'Rabat', date: '2024-11-10', echeance: '2024-12-10', statut: 'En retard', totalHT: 128000, tva: 20, acompte: 38400 },
  { id: 'FAC-2024-079', commandeId: 'CMD-2024-118', client: 'Villa Palmeraie', ville: 'Marrakech', date: '2024-11-02', echeance: '2024-12-02', statut: 'Partiel', totalHT: 93500, tva: 20, acompte: 28050 },
]

export type ProductionTask = { id: string; commandeId: string; etape: 'Découpe' | 'Usinage' | 'Soudage' | 'Vitrage' | 'Contrôle' | 'Pose'; statut: 'À faire' | 'En cours' | 'Fait'; atelier: string; datePrev: string }
export const productionMock: ProductionTask[] = [
  { id: 'PRD-118-1', commandeId: 'CMD-2024-118', etape: 'Découpe', statut: 'Fait', atelier: 'CNC #1', datePrev: '2024-11-21' },
  { id: 'PRD-118-2', commandeId: 'CMD-2024-118', etape: 'Usinage', statut: 'Fait', atelier: 'CNC #1', datePrev: '2024-11-22' },
  { id: 'PRD-118-3', commandeId: 'CMD-2024-118', etape: 'Soudage', statut: 'En cours', atelier: 'Soudage PVC', datePrev: '2024-11-25' },
  { id: 'PRD-118-4', commandeId: 'CMD-2024-118', etape: 'Vitrage', statut: 'À faire', atelier: 'Table verre', datePrev: '2024-11-27' },
  { id: 'PRD-115-3', commandeId: 'CMD-2024-115', etape: 'Contrôle', statut: 'Fait', atelier: 'CQ', datePrev: '2024-11-18' },
]

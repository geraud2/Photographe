// src/pages/Paiements/Paiements.tsx
import { useState } from 'react';
import { 
  CreditCard, TrendingUp, Clock, CheckCircle, Download, 
  FileText, Upload, Filter, Calendar, DollarSign, 
  Eye, X, AlertCircle, Printer, PieChart, ArrowUp,
  ArrowDown, Search, User, Building2
} from 'lucide-react';
import './Paiements.css';

// Types
interface Facture {
  id: number;
  numero: string;
  missionId: number;
  missionTitre: string;
  agenceNom: string;
  agenceAdresse: string;
  photographeNom: string;
  photographeAdresse: string;
  photographeSiret: string;
  dateEmission: string;
  datePaiement?: string;
  montantHT: number;
  tva: number;
  montantTTC: number;
  statut: 'payee' | 'en_attente' | 'envoyee';
  pdfUrl?: string;
  notes?: string;
}

interface Paiement {
  id: number;
  missionId: number;
  mission: string;
  agence: string;
  agenceId: number;
  date: string;
  montant: number;
  statut: 'paye' | 'en_attente' | 'en_retard';
  type: 'mission' | 'deplacement' | 'acompte';
  methode?: 'virement' | 'cheque' | 'especes';
  reference?: string;
}

// Données mockées enrichies
const mockPaiements: Paiement[] = [
  { id: 1, missionId: 1, mission: 'Shooting immobilier - Marais', agence: 'Agence Horizon', agenceId: 1, date: '15 mai 2026', montant: 180, statut: 'paye', type: 'mission', methode: 'virement', reference: 'VIR-2026-001' },
  { id: 2, missionId: 2, mission: 'Photos corporate - Portrait équipe', agence: 'Studio Vision', agenceId: 2, date: '10 mai 2026', montant: 320, statut: 'en_attente', type: 'mission' },
  { id: 3, missionId: 3, mission: 'Reportage architecture', agence: 'Agence Lumière', agenceId: 3, date: '2 mai 2026', montant: 450, statut: 'paye', type: 'mission', methode: 'virement', reference: 'VIR-2026-002' },
  { id: 4, missionId: 4, mission: 'Visite virtuelle appartement', agence: 'Agence Horizon', agenceId: 1, date: '28 avr. 2026', montant: 220, statut: 'paye', type: 'mission', methode: 'cheque', reference: 'CHQ-001' },
  { id: 5, missionId: 5, mission: 'Mariage Château Versailles', agence: 'Agence Horizon', agenceId: 1, date: '20 juin 2026', montant: 1200, statut: 'en_attente', type: 'mission' },
];

// Factures mockées
const mockFactures: Facture[] = [
  {
    id: 1,
    numero: 'FAC-2026-001',
    missionId: 1,
    missionTitre: 'Shooting immobilier - Marais',
    agenceNom: 'Agence Horizon',
    agenceAdresse: '12 rue des Arts, 75001 Paris',
    photographeNom: 'Jean Dupont',
    photographeAdresse: '5 rue de la Photo, 75010 Paris',
    photographeSiret: '123 456 789 00012',
    dateEmission: '16 mai 2026',
    datePaiement: '20 mai 2026',
    montantHT: 150,
    tva: 30,
    montantTTC: 180,
    statut: 'payee',
  },
  {
    id: 2,
    numero: 'FAC-2026-002',
    missionId: 3,
    missionTitre: 'Reportage architecture',
    agenceNom: 'Agence Lumière',
    agenceAdresse: '8 boulevard Haussmann, 75009 Paris',
    photographeNom: 'Jean Dupont',
    photographeAdresse: '5 rue de la Photo, 75010 Paris',
    photographeSiret: '123 456 789 00012',
    dateEmission: '3 mai 2026',
    datePaiement: '10 mai 2026',
    montantHT: 375,
    tva: 75,
    montantTTC: 450,
    statut: 'payee',
  },
];

type PeriodeFiltre = 'mois' | 'trimestre' | 'annee' | 'tout';

export default function Paiements() {
  const [paiements, setPaiements] = useState<Paiement[]>(mockPaiements);
  const [factures, setFactures] = useState<Facture[]>(mockFactures);
  const [selectedFacture, setSelectedFacture] = useState<Facture | null>(null);
  const [showFactureModal, setShowFactureModal] = useState(false);
  const [showUploadFacture, setShowUploadFacture] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [filtrePeriode, setFiltrePeriode] = useState<PeriodeFiltre>('mois');
  const [filtreAgence, setFiltreAgence] = useState<number | 'toutes'>('toutes');
  const [showStatsDetail, setShowStatsDetail] = useState(false);

  // Statistiques
  const totalPaye = paiements.filter(p => p.statut === 'paye').reduce((sum, p) => sum + p.montant, 0);
  const totalEnAttente = paiements.filter(p => p.statut === 'en_attente').reduce((sum, p) => sum + p.montant, 0);
  const totalGeneral = totalPaye + totalEnAttente;
  
  const paiementsParAgence = paiements.reduce((acc, p) => {
    if (!acc[p.agence]) acc[p.agence] = 0;
    acc[p.agence] += p.montant;
    return acc;
  }, {} as Record<string, number>);

  const paiementsParMois = paiements.reduce((acc, p) => {
    const mois = p.date.split(' ')[1] + ' ' + p.date.split(' ')[2];
    if (!acc[mois]) acc[mois] = 0;
    acc[mois] += p.montant;
    return acc;
  }, {} as Record<string, number>);

  // Filtrage des paiements
  const paiementsFiltres = paiements.filter(p => {
    if (filtreAgence !== 'toutes' && p.agenceId !== filtreAgence) return false;
    return true;
  });

  // Agences uniques pour le filtre
  const agencesUniques = Array.from(new Map(paiements.map(p => [p.agenceId, p.agence])).entries())
    .map(([id, nom]) => ({ id, nom }));

  const voirFacture = (paiement: Paiement) => {
    let facture = factures.find(f => f.missionId === paiement.missionId);
    if (!facture && paiement.statut === 'paye') {
      // Créer une facture factice si elle n'existe pas
      facture = {
        id: Date.now(),
        numero: `FAC-${new Date().getFullYear()}-${String(factures.length + 1).padStart(3, '0')}`,
        missionId: paiement.missionId,
        missionTitre: paiement.mission,
        agenceNom: paiement.agence,
        agenceAdresse: 'Adresse non renseignée',
        photographeNom: 'Jean Dupont',
        photographeAdresse: '5 rue de la Photo, 75010 Paris',
        photographeSiret: '123 456 789 00012',
        dateEmission: paiement.date,
        datePaiement: paiement.statut === 'paye' ? paiement.date : undefined,
        montantHT: Math.round(paiement.montant / 1.2),
        tva: paiement.montant - Math.round(paiement.montant / 1.2),
        montantTTC: paiement.montant,
        statut: paiement.statut === 'paye' ? 'payee' : 'en_attente',
      };
    }
    if (facture) {
      setSelectedFacture(facture);
      setShowFactureModal(true);
    }
  };

  const telechargerFacture = (facture: Facture) => {
    // Simulation de téléchargement PDF
    alert(`Téléchargement de la facture ${facture.numero}`);
  };

  const imprimerFacture = () => {
    window.print();
  };

  const handleUploadFacture = () => {
    if (uploadFile) {
      alert(`Facture ${uploadFile.name} téléchargée avec succès !`);
      setUploadFile(null);
      setShowUploadFacture(false);
    }
  };

  const getStatutIcon = (statut: string) => {
    switch (statut) {
      case 'paye': return <CheckCircle size={16} className="text-green-500" />;
      case 'en_attente': return <Clock size={16} className="text-orange-500" />;
      default: return <AlertCircle size={16} className="text-red-500" />;
    }
  };

  const getStatutLabel = (statut: string) => {
    switch (statut) {
      case 'paye': return 'Payé';
      case 'en_attente': return 'En attente';
      default: return 'En retard';
    }
  };

  return (
    <div className="page-paiements">
      {/* Header */}
      <header className="page-header-paiements">
        <div className="header-content">
          <div>
            <h1>Paiements</h1>
            <p className="page-subtitle-paiements">Suivi de vos revenus et facturation</p>
          </div>
          <button 
            className="btn-upload-facture"
            onClick={() => setShowUploadFacture(true)}
          >
            <Upload size={18} />
            Uploader une facture
          </button>
        </div>
      </header>

      {/* Statistiques principales */}
      <div className="paiements-stats">
        <div className="stat-card stat-card--total">
          <div className="stat-icon stat-icon--green">
            <DollarSign size={22} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{totalPaye} €</div>
            <div className="stat-label">Revenus totaux</div>
          </div>
          <div className="stat-trend positive">
            <ArrowUp size={14} />
            <span>+12%</span>
          </div>
        </div>
        
        <div className="stat-card stat-card--pending">
          <div className="stat-icon stat-icon--orange">
            <Clock size={22} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{totalEnAttente} €</div>
            <div className="stat-label">En attente</div>
          </div>
        </div>
        
        <div className="stat-card stat-card--average">
          <div className="stat-icon stat-icon--blue">
            <TrendingUp size={22} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{Math.round(totalPaye / (paiements.filter(p => p.statut === 'paye').length || 1))} €</div>
            <div className="stat-label">Moyenne/mission</div>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="filters-section-paiements">
        <div className="filters-row">
          <div className="filter-group">
            <Filter size={16} />
            <select 
              value={filtrePeriode} 
              onChange={(e) => setFiltrePeriode(e.target.value as PeriodeFiltre)}
              className="filter-select"
            >
              <option value="mois">Ce mois-ci</option>
              <option value="trimestre">Ce trimestre</option>
              <option value="annee">Cette année</option>
              <option value="tout">Toute la période</option>
            </select>
          </div>
          
          <div className="filter-group">
            <Building2 size={16} />
            <select 
              value={filtreAgence} 
              onChange={(e) => setFiltreAgence(e.target.value === 'toutes' ? 'toutes' : Number(e.target.value))}
              className="filter-select"
            >
              <option value="toutes">Toutes les agences</option>
              {agencesUniques.map(agence => (
                <option key={agence.id} value={agence.id}>{agence.nom}</option>
              ))}
            </select>
          </div>
          
          <button className="btn-stats" onClick={() => setShowStatsDetail(!showStatsDetail)}>
            <PieChart size={16} />
            Statistiques
          </button>
        </div>
      </div>

      {/* Statistiques détaillées */}
      {showStatsDetail && (
        <div className="stats-detail">
          <div className="stats-grid">
            <div className="stats-card">
              <h4>Par agence</h4>
              <div className="stats-list">
                {Object.entries(paiementsParAgence).map(([nom, montant]) => (
                  <div key={nom} className="stats-item">
                    <span>{nom}</span>
                    <strong>{montant} €</strong>
                  </div>
                ))}
              </div>
            </div>
            <div className="stats-card">
              <h4>Évolution mensuelle</h4>
              <div className="stats-list">
                {Object.entries(paiementsParMois).slice(0, 6).map(([mois, montant]) => (
                  <div key={mois} className="stats-item">
                    <span>{mois}</span>
                    <strong>{montant} €</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Liste des paiements */}
      <div className="paiements-section">
        <div className="section-header">
          <div className="section-label-paiements">Historique des paiements</div>
          <div className="section-count">{paiementsFiltres.length} transactions</div>
        </div>
        
        <div className="paiements-list">
          {paiementsFiltres.map((p) => (
            <div key={p.id} className="paiement-item">
              <div className={`paiement-status-icon ${p.statut === 'paye' ? 'status--paye' : 'status--attente'}`}>
                {getStatutIcon(p.statut)}
              </div>
              
              <div className="paiement-body">
                <div className="paiement-mission">{p.mission}</div>
                <div className="paiement-meta">
                  {p.agence} · {p.date}
                  {p.type === 'deplacement' && <span className="badge-type">Frais déplacement</span>}
                </div>
              </div>
              
              <div className="paiement-right">
                <div className={`paiement-montant ${p.statut === 'paye' ? 'montant--paye' : 'montant--attente'}`}>
                  {p.statut === 'paye' ? '+' : ''}{p.montant} €
                </div>
                <div className="paiement-actions">
                  {p.statut === 'paye' && (
                    <button 
                      className="btn-facture" 
                      onClick={() => voirFacture(p)}
                      title="Voir la facture"
                    >
                      <Eye size={14} />
                    </button>
                  )}
                  {p.statut === 'paye' && (
                    <button 
                      className="btn-download" 
                      onClick={() => voirFacture(p)}
                      title="Télécharger"
                    >
                      <Download size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Facture */}
      {showFactureModal && selectedFacture && (
        <div className="modal-overlay-paiements" onClick={() => setShowFactureModal(false)}>
          <div className="modal-facture" onClick={(e) => e.stopPropagation()}>
            <div className="facture-header">
              <div className="facture-title">
                <FileText size={24} />
                <h2>Facture {selectedFacture.numero}</h2>
              </div>
              <button className="modal-close" onClick={() => setShowFactureModal(false)}>✕</button>
            </div>

            <div className="facture-content">
              {/* En-tête facture */}
              <div className="facture-entreprise">
                <div className="entreprise-info">
                  <h3>{selectedFacture.photographeNom}</h3>
                  <p>{selectedFacture.photographeAdresse}</p>
                  <p>SIRET: {selectedFacture.photographeSiret}</p>
                </div>
                <div className="facture-badge">
                  <span className={`badge-facture ${selectedFacture.statut}`}>
                    {selectedFacture.statut === 'payee' ? 'Payée' : 'En attente'}
                  </span>
                </div>
              </div>

              {/* Infos client */}
              <div className="facture-client">
                <h4>Facturé à :</h4>
                <p><strong>{selectedFacture.agenceNom}</strong></p>
                <p>{selectedFacture.agenceAdresse}</p>
              </div>

              {/* Détails facture */}
              <div className="facture-details">
                <div className="detail-row">
                  <span>Date d'émission :</span>
                  <strong>{selectedFacture.dateEmission}</strong>
                </div>
                {selectedFacture.datePaiement && (
                  <div className="detail-row">
                    <span>Date de paiement :</span>
                    <strong>{selectedFacture.datePaiement}</strong>
                  </div>
                )}
                <div className="detail-row">
                  <span>Mission :</span>
                  <strong>{selectedFacture.missionTitre}</strong>
                </div>
              </div>

              {/* Tableau des montants */}
              <table className="facture-table">
                <thead>
                  <tr>
                    <th>Désignation</th>
                    <th>Montant HT</th>
                    <th>TVA (20%)</th>
                    <th>Total TTC</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Prestation photographique - {selectedFacture.missionTitre}</td>
                    <td>{selectedFacture.montantHT} €</td>
                    <td>{selectedFacture.tva} €</td>
                    <td><strong>{selectedFacture.montantTTC} €</strong></td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} className="text-right"><strong>Total à payer :</strong></td>
                    <td><strong className="total-ttc">{selectedFacture.montantTTC} € TTC</strong></td>
                  </tr>
                </tfoot>
              </table>

              {/* Notes */}
              {selectedFacture.notes && (
                <div className="facture-notes">
                  <p><em>{selectedFacture.notes}</em></p>
                </div>
              )}

              {/* Actions */}
              <div className="facture-actions">
                <button className="btn-imprimer" onClick={imprimerFacture}>
                  <Printer size={16} />
                  Imprimer
                </button>
                <button className="btn-telecharger" onClick={() => telechargerFacture(selectedFacture)}>
                  <Download size={16} />
                  Télécharger PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Upload Facture */}
      {showUploadFacture && (
        <div className="modal-overlay-paiements" onClick={() => setShowUploadFacture(false)}>
          <div className="modal-upload" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-upload">
              <h3>Uploader une facture</h3>
              <button className="modal-close" onClick={() => setShowUploadFacture(false)}>✕</button>
            </div>
            
            <div className="modal-body-upload">
              <div className="upload-area-paiements">
                <input
                  type="file"
                  accept=".pdf,.jpg,.png"
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                  id="facture-upload"
                  style={{ display: 'none' }}
                />
                <label htmlFor="facture-upload" className="upload-label-paiements">
                  <Upload size={32} />
                  <span>Cliquez pour sélectionner</span>
                  <span className="upload-hint">PDF, JPG, PNG (max 5MB)</span>
                </label>
              </div>
              
              {uploadFile && (
                <div className="selected-file">
                  <FileText size={20} />
                  <span>{uploadFile.name}</span>
                  <button onClick={() => setUploadFile(null)} className="remove-file">✕</button>
                </div>
              )}
              
              <div className="upload-actions">
                <button className="btn-cancel-upload" onClick={() => setShowUploadFacture(false)}>
                  Annuler
                </button>
                <button 
                  className="btn-confirm-upload" 
                  onClick={handleUploadFacture}
                  disabled={!uploadFile}
                >
                  Uploader la facture
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
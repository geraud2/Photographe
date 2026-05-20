// src/pages/MesDisponibilites/MesDisponibilites.tsx
import { useState } from 'react';
import { 
  CalendarDays, Plus, Trash2, Clock, Filter, 
  X, Check, Sun, Moon, Briefcase, Laptop,
  ChevronLeft, ChevronRight, AlertCircle, Save,
  Edit2, Calendar, MapPin, User
} from 'lucide-react';
import './MesDisponibilites.css';

// Types
interface Creneau {
  id: number;
  date: string; // YYYY-MM-DD
  jour: string; // Affichage
  heureDebut: string;
  heureFin: string;
  type: 'libre' | 'occupe';
  categorie?: 'matin' | 'apres-midi' | 'soiree' | 'journee';
  notes?: string;
  recurring?: boolean;
}

interface JourDispo {
  date: string;
  jourSemaine: string;
  jourNum: number;
  estDisponible: boolean;
  estOccupe: boolean;
  creneaux: Creneau[];
}

const joursSemaine = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const moisNoms = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

// Mock données
const mockCreneaux: Creneau[] = [
  { id: 1, date: '2026-05-20', jour: 'Lundi 20 mai', heureDebut: '09:00', heureFin: '12:00', type: 'libre', categorie: 'matin' },
  { id: 2, date: '2026-05-20', jour: 'Lundi 20 mai', heureDebut: '14:00', heureFin: '18:00', type: 'libre', categorie: 'apres-midi' },
  { id: 3, date: '2026-05-22', jour: 'Mercredi 22 mai', heureDebut: '09:00', heureFin: '18:00', type: 'libre', categorie: 'journee' },
  { id: 4, date: '2026-05-25', jour: 'Samedi 25 mai', heureDebut: '10:00', heureFin: '17:00', type: 'occupe', categorie: 'matin', notes: 'Mariage - Château Versailles' },
  { id: 5, date: '2026-05-26', jour: 'Dimanche 26 mai', heureDebut: '14:00', heureFin: '18:00', type: 'occupe', categorie: 'apres-midi', notes: 'Shooting produit' },
  { id: 6, date: '2026-06-01', jour: 'Lundi 1 juin', heureDebut: '13:00', heureFin: '17:00', type: 'libre', categorie: 'apres-midi' },
];

type FiltreType = 'tous' | 'libre' | 'occupe';

export default function MesDisponibilites() {
  const [creneaux, setCreneaux] = useState<Creneau[]>(mockCreneaux);
  const [filtreType, setFiltreType] = useState<FiltreType>('tous');
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 4)); // Mai 2026
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCreneau, setSelectedCreneau] = useState<Creneau | null>(null);
  const [formData, setFormData] = useState({
    date: '',
    heureDebut: '09:00',
    heureFin: '17:00',
    type: 'libre' as 'libre' | 'occupe',
    notes: '',
  });
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Génération du calendrier
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startOffset = firstDay.getDay() - 1; // Lundi = 1
    const days: (JourDispo | null)[] = [];
    
    // Jours du mois précédent
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = 0; i < (startOffset === -1 ? 6 : startOffset); i++) {
      days.push(null);
    }
    
    // Jours du mois
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const jourSemaine = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'][(new Date(year, month, i).getDay() + 6) % 7];
      const creneauxJour = creneaux.filter(c => c.date === dateStr);
      const estLibre = creneauxJour.some(c => c.type === 'libre');
      const estOccupe = creneauxJour.some(c => c.type === 'occupe');
      
      days.push({
        date: dateStr,
        jourSemaine,
        jourNum: i,
        estDisponible: estLibre && !estOccupe,
        estOccupe: estOccupe,
        creneaux: creneauxJour,
      });
    }
    
    return days;
  };

  const days = getDaysInMonth(currentMonth);
  const monthName = moisNoms[currentMonth.getMonth()];
  const year = currentMonth.getFullYear();

  // Filtrer les créneaux
  const creneauxFiltres = creneaux.filter(c => {
    if (filtreType === 'libre') return c.type === 'libre';
    if (filtreType === 'occupe') return c.type === 'occupe';
    return true;
  });

  // Ajouter un créneau
  const ajouterCreneau = () => {
    if (!formData.date || !formData.heureDebut || !formData.heureFin) return;
    
    const dateObj = new Date(formData.date);
    const jourFormatted = dateObj.toLocaleDateString('fr-FR', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long' 
    }).replace(/^\w/, c => c.toUpperCase());
    
    const newCreneau: Creneau = {
      id: Date.now(),
      date: formData.date,
      jour: jourFormatted,
      heureDebut: formData.heureDebut,
      heureFin: formData.heureFin,
      type: formData.type,
      notes: formData.notes || undefined,
    };
    
    setCreneaux([...creneaux, newCreneau]);
    setShowAddModal(false);
    resetForm();
  };

  // Supprimer un créneau
  const supprimerCreneau = (id: number) => {
    setCreneaux(creneaux.filter(c => c.id !== id));
  };

  // Modifier un créneau
  const modifierCreneau = () => {
    if (!selectedCreneau) return;
    
    setCreneaux(creneaux.map(c => 
      c.id === selectedCreneau.id 
        ? { ...c, ...formData, jour: new Date(formData.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^\w/, c => c.toUpperCase()) }
        : c
    ));
    setShowEditModal(false);
    setSelectedCreneau(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      date: '',
      heureDebut: '09:00',
      heureFin: '17:00',
      type: 'libre',
      notes: '',
    });
  };

  const ouvrirEdition = (creneau: Creneau) => {
    setSelectedCreneau(creneau);
    setFormData({
      date: creneau.date,
      heureDebut: creneau.heureDebut,
      heureFin: creneau.heureFin,
      type: creneau.type,
      notes: creneau.notes || '',
    });
    setShowEditModal(true);
  };

  const moisPrecedent = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const moisSuivant = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const getTypeIcon = (type: string) => {
    return type === 'libre' ? <Sun size={14} /> : <Moon size={14} />;
  };

  const getTypeLabel = (type: string) => {
    return type === 'libre' ? 'Disponible' : 'Occupé';
  };

  return (
    <div className="page-dispos">
      {/* Header */}
      <header className="page-header-dispos">
        <div className="header-dispos-content">
          <div>
            <h1>Mes Disponibilités</h1>
            <p className="page-subtitle-dispos">Gérez vos créneaux libres et occupés</p>
          </div>
          <button className="btn-add-creneau-main" onClick={() => setShowAddModal(true)}>
            <Plus size={18} />
            Ajouter un créneau
          </button>
        </div>
      </header>

      {/* Calendrier */}
      <div className="calendar-container">
        <div className="calendar-header">
          <button className="calendar-nav" onClick={moisPrecedent}>
            <ChevronLeft size={20} />
          </button>
          <h2>{monthName} {year}</h2>
          <button className="calendar-nav" onClick={moisSuivant}>
            <ChevronRight size={20} />
          </button>
        </div>
        
        <div className="calendar-grid">
          {/* Jours semaine */}
          {joursSemaine.map(jour => (
            <div key={jour} className="calendar-weekday">{jour}</div>
          ))}
          
          {/* Jours du mois */}
          {days.map((day, index) => {
            if (!day) {
              return <div key={`empty-${index}`} className="calendar-day empty"></div>;
            }
            
            return (
              <div 
                key={day.date} 
                className={`calendar-day ${day.estDisponible ? 'has-dispo' : ''} ${day.estOccupe ? 'has-occupe' : ''}`}
                onClick={() => setSelectedDate(day.date)}
              >
                <span className="day-number">{day.jourNum}</span>
                <div className="day-indicators">
                  {day.estDisponible && <div className="indicator-dispo" title="Disponible"></div>}
                  {day.estOccupe && <div className="indicator-occupe" title="Occupé"></div>}
                </div>
                {day.creneaux.length > 0 && (
                  <div className="day-creneaux-preview">
                    {day.creneaux.slice(0, 2).map(c => (
                      <span key={c.id} className={`preview-badge ${c.type}`}>
                        {c.heureDebut}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Filtres */}
      <div className="dispos-filters">
        <div className="filter-group">
          <Filter size={16} />
          <button 
            className={`filter-chip ${filtreType === 'tous' ? 'active' : ''}`}
            onClick={() => setFiltreType('tous')}
          >
            Tous
          </button>
          <button 
            className={`filter-chip ${filtreType === 'libre' ? 'active' : ''}`}
            onClick={() => setFiltreType('libre')}
          >
            <Sun size={12} />
            Disponibles
          </button>
          <button 
            className={`filter-chip ${filtreType === 'occupe' ? 'active' : ''}`}
            onClick={() => setFiltreType('occupe')}
          >
            <Moon size={12} />
            Occupés
          </button>
        </div>
        <div className="filter-stats">
          <span className="stat-badge-dispo">
            <Sun size={12} />
            {creneaux.filter(c => c.type === 'libre').length} libres
          </span>
          <span className="stat-badge-occupe">
            <Moon size={12} />
            {creneaux.filter(c => c.type === 'occupe').length} occupés
          </span>
        </div>
      </div>

      {/* Liste des créneaux */}
      <div className="dispos-section">
        <div className="dispos-section-header">
          <div className="section-label-dispos">Créneaux planifiés</div>
          <div className="section-count">{creneauxFiltres.length} créneaux</div>
        </div>

        <div className="creneaux-list">
          {creneauxFiltres.length === 0 ? (
            <div className="empty-state">
              <CalendarDays size={48} />
              <p>Aucun créneau pour le moment</p>
              <button className="btn-add-empty" onClick={() => setShowAddModal(true)}>
                + Ajouter votre premier créneau
              </button>
            </div>
          ) : (
            creneauxFiltres.map((creneau) => (
              <div key={creneau.id} className={`creneau-item ${creneau.type}`}>
                <div className={`creneau-badge ${creneau.type === 'libre' ? 'creneau--libre' : 'creneau--occupe'}`}>
                  {getTypeIcon(creneau.type)}
                </div>
                <div className="creneau-body">
                  <div className="creneau-jour">{creneau.jour}</div>
                  <div className="creneau-horaire">
                    <Clock size={12} />
                    {creneau.heureDebut} - {creneau.heureFin}
                  </div>
                  {creneau.notes && (
                    <div className="creneau-notes">
                      <Briefcase size={10} />
                      {creneau.notes}
                    </div>
                  )}
                </div>
                <div className="creneau-actions">
                  <button className="btn-edit-creneau" onClick={() => ouvrirEdition(creneau)}>
                    <Edit2 size={14} />
                  </button>
                  <button className="btn-delete-creneau" onClick={() => supprimerCreneau(creneau.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal Ajout Créneau */}
      {showAddModal && (
        <div className="modal-overlay-dispos" onClick={() => setShowAddModal(false)}>
          <div className="modal-dispos" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-dispos">
              <h3>
                <Plus size={18} />
                Ajouter un créneau
              </h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            
            <div className="modal-body-dispos">
              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="form-input"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Heure début</label>
                  <input 
                    type="time" 
                    value={formData.heureDebut}
                    onChange={(e) => setFormData({ ...formData, heureDebut: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Heure fin</label>
                  <input 
                    type="time" 
                    value={formData.heureFin}
                    onChange={(e) => setFormData({ ...formData, heureFin: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Type de créneau</label>
                <div className="type-selector">
                  <button 
                    className={`type-option ${formData.type === 'libre' ? 'active-libre' : ''}`}
                    onClick={() => setFormData({ ...formData, type: 'libre' })}
                  >
                    <Sun size={16} />
                    Disponible
                  </button>
                  <button 
                    className={`type-option ${formData.type === 'occupe' ? 'active-occupe' : ''}`}
                    onClick={() => setFormData({ ...formData, type: 'occupe' })}
                  >
                    <Moon size={16} />
                    Occupé
                  </button>
                </div>
              </div>
              
              <div className="form-group">
                <label>Notes (optionnel)</label>
                <textarea 
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="form-textarea"
                  placeholder="Ex: Mariage, Shooting, Réunion..."
                  rows={2}
                />
              </div>
            </div>
            
            <div className="modal-footer-dispos">
              <button className="btn-cancel" onClick={() => setShowAddModal(false)}>
                Annuler
              </button>
              <button 
                className="btn-save" 
                onClick={ajouterCreneau}
                disabled={!formData.date || !formData.heureDebut || !formData.heureFin}
              >
                <Check size={16} />
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Édition Créneau */}
      {showEditModal && selectedCreneau && (
        <div className="modal-overlay-dispos" onClick={() => setShowEditModal(false)}>
          <div className="modal-dispos" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-dispos">
              <h3>
                <Edit2 size={18} />
                Modifier le créneau
              </h3>
              <button className="modal-close" onClick={() => setShowEditModal(false)}>✕</button>
            </div>
            
            <div className="modal-body-dispos">
              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="form-input"
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Heure début</label>
                  <input 
                    type="time" 
                    value={formData.heureDebut}
                    onChange={(e) => setFormData({ ...formData, heureDebut: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Heure fin</label>
                  <input 
                    type="time" 
                    value={formData.heureFin}
                    onChange={(e) => setFormData({ ...formData, heureFin: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Type de créneau</label>
                <div className="type-selector">
                  <button 
                    className={`type-option ${formData.type === 'libre' ? 'active-libre' : ''}`}
                    onClick={() => setFormData({ ...formData, type: 'libre' })}
                  >
                    <Sun size={16} />
                    Disponible
                  </button>
                  <button 
                    className={`type-option ${formData.type === 'occupe' ? 'active-occupe' : ''}`}
                    onClick={() => setFormData({ ...formData, type: 'occupe' })}
                  >
                    <Moon size={16} />
                    Occupé
                  </button>
                </div>
              </div>
              
              <div className="form-group">
                <label>Notes (optionnel)</label>
                <textarea 
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="form-textarea"
                  placeholder="Ex: Mariage, Shooting, Réunion..."
                  rows={2}
                />
              </div>
            </div>
            
            <div className="modal-footer-dispos">
              <button className="btn-cancel" onClick={() => setShowEditModal(false)}>
                Annuler
              </button>
              <button className="btn-save" onClick={modifierCreneau}>
                <Save size={16} />
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
// src/pages/Profil/Profil.tsx
import { useState } from 'react';
import { 
  MapPin, Mail, Phone, Star, Camera, ChevronRight, LogOut, 
  Settings, Bell, User, Edit2, CheckCircle, Eye, EyeOff,
  TrendingUp, Calendar, Award, Shield, Car, CreditCard,
  Save, X, Globe, Lock
} from 'lucide-react';
import { useUser } from '../../context/UserContext';
import './Profil.css';

interface FraisDeplacement {
  id: number;
  ville: string;
  tarifKm: number;
}

const menuItems = [
  { icon: Settings, label: 'Paramètres du compte' },
  { icon: Bell, label: 'Notifications' },
  { icon: Camera, label: 'Mon portfolio' },
  { icon: Shield, label: 'Vérification KYC' },
  { icon: Car, label: 'Frais de déplacement' },
  { icon: CreditCard, label: 'Coordonnées bancaires' },
];

export default function Profil() {
  const { user, updateUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [publicVisible, setPublicVisible] = useState(true);
  const [showKYCModal, setShowKYCModal] = useState(false);
  const [showFraisModal, setShowFraisModal] = useState(false);
  const [kycVerified, setKycVerified] = useState(false);
  
  const [editForm, setEditForm] = useState({
    prenom: user?.prenom || '',
    nom: user?.nom || '',
    email: user?.email || '',
    telephone: user?.telephone || '',
    ville: user?.ville || '',
  });

  const [fraisDeplacement, setFraisDeplacement] = useState<FraisDeplacement[]>([
    { id: 1, ville: 'Paris (75)', tarifKm: 0.50 },
    { id: 2, ville: 'Petite Couronne (92,93,94)', tarifKm: 0.60 },
    { id: 3, ville: 'Grande Couronne (77,78,91,95)', tarifKm: 0.70 },
  ]);

  const handleSaveProfile = () => {
    if (updateUser) {
      updateUser({
        prenom: editForm.prenom,
        nom: editForm.nom,
        email: editForm.email,
        telephone: editForm.telephone,
        ville: editForm.ville,
      });
    }
    setIsEditing(false);
  };

  const toggleVisibility = () => {
    setPublicVisible(!publicVisible);
    if (updateUser) {
      updateUser({ publicVisible: !publicVisible });
    }
  };

  const handleKYCSubmit = () => {
    setKycVerified(true);
    setShowKYCModal(false);
    if (updateUser) {
      updateUser({ kycVerified: true });
    }
  };

  if (!user) {
    return (
      <div className="page-profil">
        <div className="loading-state">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="page-profil">
      {/* Header */}
      <div className="profil-cover">
        <div className="profil-cover-bg"></div>
        <div className="profil-avatar-wrap">
          <img 
            src={user.avatar || 'https://via.placeholder.com/100'} 
            alt={`${user.prenom} ${user.nom}`} 
            className="profil-avatar" 
          />
          <button className="profil-avatar-badge" onClick={() => setIsEditing(true)}>
            <Camera size={14} />
          </button>
        </div>
      </div>

      {/* Infos principales */}
      <div className="profil-header-info">
        <div className="profil-name-section">
          <h1 className="profil-nom">{user.prenom} {user.nom}</h1>
          <button className="btn-edit-profile" onClick={() => setIsEditing(true)}>
            <Edit2 size={14} />
            Modifier
          </button>
        </div>
        
        <div className="profil-note">
          <Star size={14} fill="#fbbf24" stroke="#fbbf24" />
          <span>{user.noteGlobale || 4.8}</span>
          <span className="profil-note-sep">·</span>
          <span>{user.missionsRealisees || 142} missions</span>
          <span className="profil-note-sep">·</span>
          <span className={`kyc-badge ${kycVerified || user.kycVerified ? 'verified' : 'pending'}`}>
            {kycVerified || user.kycVerified ? '✓ Vérifié' : '⏳ En attente'}
          </span>
        </div>
      </div>

      {/* Visibilité */}
      <div className="profil-visibility-card">
        <div className="visibility-info">
          {publicVisible ? <Globe size={18} /> : <Lock size={18} />}
          <div>
            <h4>Visibilité publique</h4>
            <p>Les agences peuvent vous trouver dans leurs recherches</p>
          </div>
        </div>
        <label className="toggle-switch-profil">
          <input 
            type="checkbox" 
            checked={publicVisible}
            onChange={toggleVisibility}
          />
          <span className="toggle-slider-profil"></span>
        </label>
      </div>

      {/* Spécialités */}
      <div className="profil-specialites">
        {(user.specialites || ['Photographie', 'Vidéo']).map((s: string) => (
          <span key={s} className="specialite-tag">{s}</span>
        ))}
      </div>

      {/* Stats */}
      <div className="profil-stats-grid">
        <div className="stat-item-profil">
          <TrendingUp size={20} />
          <div>
            <div className="stat-value">+23%</div>
            <div className="stat-label">Activité 2026</div>
          </div>
        </div>
        <div className="stat-item-profil">
          <Calendar size={20} />
          <div>
            <div className="stat-value">12</div>
            <div className="stat-label">Missions</div>
          </div>
        </div>
        <div className="stat-item-profil">
          <Award size={20} />
          <div>
            <div className="stat-value">Top 5%</div>
            <div className="stat-label">Classement</div>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="profil-section">
        <div className="section-label-profil">Informations de contact</div>
        <div className="profil-info-card">
          <div className="profil-info-item">
            <Mail size={16} className="profil-info-icon" />
            <span>{user.email}</span>
          </div>
          <div className="profil-info-item">
            <Phone size={16} className="profil-info-icon" />
            <span>{user.telephone}</span>
          </div>
          <div className="profil-info-item">
            <MapPin size={16} className="profil-info-icon" />
            <span>{user.ville}</span>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="profil-section">
        <div className="section-label-profil">Paramètres</div>
        <div className="profil-menu-card">
          <button className="profil-menu-item" onClick={() => setShowKYCModal(true)}>
            <div className="profil-menu-icon"><Shield size={17} /></div>
            <span>Vérification KYC</span>
            <ChevronRight size={16} className="profil-menu-chevron" />
          </button>
          <button className="profil-menu-item" onClick={() => setShowFraisModal(true)}>
            <div className="profil-menu-icon"><Car size={17} /></div>
            <span>Frais de déplacement</span>
            <ChevronRight size={16} className="profil-menu-chevron" />
          </button>
          <button className="profil-menu-item">
            <div className="profil-menu-icon"><Settings size={17} /></div>
            <span>Paramètres du compte</span>
            <ChevronRight size={16} className="profil-menu-chevron" />
          </button>
          <button className="profil-menu-item">
            <div className="profil-menu-icon"><Bell size={17} /></div>
            <span>Notifications</span>
            <ChevronRight size={16} className="profil-menu-chevron" />
          </button>
          <button className="profil-menu-item">
            <div className="profil-menu-icon"><Camera size={17} /></div>
            <span>Mon portfolio</span>
            <ChevronRight size={16} className="profil-menu-chevron" />
          </button>
          <button className="profil-menu-item">
            <div className="profil-menu-icon"><CreditCard size={17} /></div>
            <span>Coordonnées bancaires</span>
            <ChevronRight size={16} className="profil-menu-chevron" />
          </button>
        </div>
      </div>

      {/* Déconnexion */}
      <div className="profil-section">
        <button className="btn-logout">
          <LogOut size={16} />
          Se déconnecter
        </button>
      </div>

      {/* MODAL ÉDITION */}
      {isEditing && (
        <div className="modal-overlay-profil" onClick={() => setIsEditing(false)}>
          <div className="modal-profil" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-profil">
              <h3>Modifier mon profil</h3>
              <button className="modal-close" onClick={() => setIsEditing(false)}>✕</button>
            </div>
            <div className="modal-body-profil">
              <div className="form-group">
                <label>Prénom</label>
                <input 
                  type="text" 
                  value={editForm.prenom}
                  onChange={(e) => setEditForm({ ...editForm, prenom: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Nom</label>
                <input 
                  type="text" 
                  value={editForm.nom}
                  onChange={(e) => setEditForm({ ...editForm, nom: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Téléphone</label>
                <input 
                  type="tel" 
                  value={editForm.telephone}
                  onChange={(e) => setEditForm({ ...editForm, telephone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Ville</label>
                <input 
                  type="text" 
                  value={editForm.ville}
                  onChange={(e) => setEditForm({ ...editForm, ville: e.target.value })}
                />
              </div>
            </div>
            <div className="modal-footer-profil">
              <button className="btn-cancel" onClick={() => setIsEditing(false)}>Annuler</button>
              <button className="btn-save" onClick={handleSaveProfile}>
                <Save size={16} />
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL KYC */}
      {showKYCModal && (
        <div className="modal-overlay-profil" onClick={() => setShowKYCModal(false)}>
          <div className="modal-profil" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-profil">
              <h3>Vérification d'identité (KYC)</h3>
              <button className="modal-close" onClick={() => setShowKYCModal(false)}>✕</button>
            </div>
            <div className="modal-body-profil">
              <div className="kyc-status-badge">
                {kycVerified || user.kycVerified ? (
                  <>
                    <CheckCircle size={48} color="#10b981" />
                    <p>✓ Votre compte est vérifié</p>
                  </>
                ) : (
                  <>
                    <Shield size={48} color="#f59e0b" />
                    <p>Vérifiez votre identité pour débloquer toutes les fonctionnalités</p>
                  </>
                )}
              </div>
              {!kycVerified && !user.kycVerified && (
                <button className="btn-kyc-submit" onClick={handleKYCSubmit}>
                  Commencer la vérification
                </button>
              )}
            </div>
            <div className="modal-footer-profil">
              <button className="btn-cancel" onClick={() => setShowKYCModal(false)}>Fermer</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL FRAIS */}
      {showFraisModal && (
        <div className="modal-overlay-profil" onClick={() => setShowFraisModal(false)}>
          <div className="modal-profil" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-profil">
              <h3>Frais de déplacement</h3>
              <button className="modal-close" onClick={() => setShowFraisModal(false)}>✕</button>
            </div>
            <div className="modal-body-profil">
              {fraisDeplacement.map(f => (
                <div key={f.id} className="frais-item">
                  <span className="frais-ville">{f.ville}</span>
                  <span className="frais-tarif">{f.tarifKm} €/km</span>
                </div>
              ))}
              <p className="frais-note">Les frais s'appliquent automatiquement sur chaque mission</p>
            </div>
            <div className="modal-footer-profil">
              <button className="btn-save" onClick={() => setShowFraisModal(false)}>Fermer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}